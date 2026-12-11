// Ventry backend: serves the app and stores its data in MongoDB.
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { MongoClient } = require("mongodb");

// Read settings from .env (on a hosting service they come from its dashboard).
const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const { MONGODB_URI, APP_PASSWORD, SESSION_SECRET, PORT = 3000 } = process.env;
// The shop password screen is optional: leave APP_PASSWORD out to turn it off.
if (!MONGODB_URI || (APP_PASSWORD && !SESSION_SECRET)) {
  console.error("Missing MONGODB_URI (or SESSION_SECRET). See .env.example");
  process.exit(1);
}

const PUBLIC = path.join(__dirname, "public");
// Only these files can ever be downloaded.
const FILES = {
  "/favicon.ico": "image/x-icon",
  "/shoppilot-favicon.png": "image/png",
  "/style.css": "text/css",
  "/script.js": "text/javascript",
  "/themes.js": "text/javascript",
  "/dashboardCharts.js": "text/javascript",
  "/backend-boot.js": "text/javascript",
  "/backend-sync.js": "text/javascript",
};
const WEEK = 7 * 24 * 60 * 60 * 1000;
let store; // MongoDB collection

// ---------- login protection ----------
const sign = (text) => crypto.createHmac("sha256", SESSION_SECRET + APP_PASSWORD).update(text).digest("hex");
const same = (a, b) =>
  crypto.timingSafeEqual(
    crypto.createHash("sha256").update(a).digest(),
    crypto.createHash("sha256").update(b).digest(),
  );

function loggedIn(req) {
  if (!APP_PASSWORD) return true;
  const m = (req.headers.cookie || "").match(/(?:^|;\s*)ventry=(\d+)\.([a-f0-9]+)/);
  return !!m && Number(m[1]) > Date.now() && same(m[2], sign(m[1]));
}

const loginPage = (message = "") => `<!doctype html><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Ventry login</title>
<style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:90vh;margin:0 16px}
form{display:grid;gap:12px;width:100%;max-width:300px}input,button{font-size:16px;padding:10px}p{color:#b00;margin:0}</style>
<form method="post" action="/login"><h2>Ventry</h2><input type="password" name="password" placeholder="Shop password" required autofocus>
<button>Enter</button><p>${message}</p></form>`;

const fails = new Map(); // slows down password guessing

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("Body too large"));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function send(res, status, type, body, headers = {}) {
  res.writeHead(status, { "Content-Type": type + "; charset=utf-8", "Cache-Control": "no-store", ...headers });
  res.end(body);
}
const json = (res, status, obj) => send(res, status, "application/json", JSON.stringify(obj));

async function handle(req, res) {
  const url = req.url.split("?")[0];

  if (url === "/login" && APP_PASSWORD) {
    if (req.method !== "POST") return send(res, 200, "text/html", loginPage());
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress).split(",").pop().trim();
    const f = fails.get(ip) || { count: 0, until: 0 };
    if (f.until > Date.now()) return send(res, 429, "text/html", loginPage("Too many tries. Wait a minute."));
    const password = new URLSearchParams(await readBody(req, 2000)).get("password") || "";
    if (!same(password, APP_PASSWORD)) {
      f.count++;
      if (f.count >= 5) Object.assign(f, { count: 0, until: Date.now() + 60000 });
      fails.set(ip, f);
      return send(res, 401, "text/html", loginPage("Wrong password."));
    }
    fails.delete(ip);
    const expires = String(Date.now() + WEEK);
    const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
    res.writeHead(302, {
      "Set-Cookie": `ventry=${expires}.${sign(expires)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${WEEK / 1000}${secure}`,
      Location: "/",
    });
    return res.end();
  }

  if (!loggedIn(req)) {
    if (url.startsWith("/api/")) return json(res, 401, { error: "Please log in" });
    res.writeHead(302, { Location: "/login" });
    return res.end();
  }

  // ---------- data ----------
  if (url === "/api/version" && req.method === "GET") {
    const doc = await store.findOne({ _id: "main" }, { projection: { version: 1 } });
    return json(res, 200, { version: doc ? doc.version : 0 });
  }
  if (url === "/api/state" && req.method === "GET") {
    const doc = await store.findOne({ _id: "main" });
    return json(res, 200, doc ? { version: doc.version, data: doc.data } : { version: 0, data: null });
  }
  if (url === "/api/state" && req.method === "PUT") {
    let body;
    try {
      body = JSON.parse(await readBody(req, 15 * 1024 * 1024));
    } catch {
      return json(res, 400, { error: "Bad request" });
    }
    const { version, data } = body || {};
    if (!Number.isInteger(version) || !data || !Array.isArray(data.DrinkData) || !Array.isArray(data.OrderData)) {
      return json(res, 400, { error: "Bad data" });
    }
    // The version check stops one device from silently overwriting another.
    if (version === 0) {
      try {
        await store.insertOne({ _id: "main", version: 1, data, updatedAt: new Date() });
      } catch (err) {
        if (err.code === 11000) return json(res, 409, { error: "Out of date" });
        throw err;
      }
    } else {
      const result = await store.updateOne(
        { _id: "main", version },
        { $set: { data, version: version + 1, updatedAt: new Date() } },
      );
      if (result.matchedCount === 0) return json(res, 409, { error: "Out of date" });
    }
    return json(res, 200, { version: version + 1 });
  }

  // ---------- your app files ----------
  if (url === "/" || url === "/index.html") {
    // The two backend scripts are added here, so index.html itself is not edited.
    const html = fs
      .readFileSync(path.join(PUBLIC, "index.html"), "utf8")
      .replace('<script src="script.js">', '<script src="backend-boot.js"></script>\n<script src="script.js">')
      .replace("</body>", '<script src="backend-sync.js"></script>\n</body>');
    return send(res, 200, "text/html", html);
  }
  if (Object.prototype.hasOwnProperty.call(FILES, url)) {
    return send(res, 200, FILES[url], fs.readFileSync(path.join(PUBLIC, url)));
  }
  send(res, 404, "text/plain", "Not found");
}

async function start() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  store = client.db("ventry").collection("state");
  http
    .createServer((req, res) =>
      handle(req, res).catch((err) => {
        console.error(err);
        if (!res.headersSent) json(res, 500, { error: "Server error" });
        else res.end();
      }),
    )
    .listen(PORT, () => console.log(`Ventry running at http://localhost:${PORT}`));
}

start().catch((err) => {
  console.error("Could not connect to MongoDB:", err.message);
  process.exit(1);
});