# Ventry: setup and deployment

Your own files are in `public/` and are unchanged. New files: `server.js`,
`package.json`, `.env.example`, `public/backend-boot.js`, `public/backend-sync.js`.

## Part 1: Create the online database (MongoDB Atlas)
1. Sign up at https://www.mongodb.com/atlas and create a **Free** cluster.
2. Under **Database Access**, add a database user. Use a password with only
   letters and numbers (symbols need special encoding in the connection string).
3. Under **Network Access**, add your current IP address.
4. On the cluster, click **Connect > Drivers** and copy the connection string.

## Part 2: Run it on your laptop
1. Unzip the folder and open a terminal inside `ventry`.
2. Run `npm install`
3. Copy `.env.example` to a new file named `.env` and fill it in:
   - `MONGODB_URI`: your connection string, with the real username and password
   - `APP_PASSWORD`: the shop password people type to open the app
   - `SESSION_SECRET`: any long random text
4. Run `npm start`
5. Open http://localhost:3000 (not index.html directly, which skips the database).

## Part 3: Put it online (Render)
1. Create a **private** repository on GitHub (script.js contains staff passwords).
2. In the `ventry` folder:

       git init
       git add .
       git commit -m "Ventry with backend"
       git branch -M main
       git remote add origin https://github.com/YOUR-NAME/ventry.git
       git push -u origin main

   `.gitignore` keeps `.env` and `node_modules` out of the upload.
3. Sign up at https://render.com, choose **New > Web Service**, connect the repo.
4. Set: Language **Node**, Build Command `npm install`, Start Command `npm start`,
   Instance type **Free**.
5. Add the environment variables `MONGODB_URI`, `APP_PASSWORD`, `SESSION_SECRET`.
6. In Atlas **Network Access**, allow Render to connect: add Render's outbound IP
   ranges (shown on your service page under **Connect > Outbound**). If you can't,
   `0.0.0.0/0` (any address) works, but then use a strong database password.
7. Deploy, then open the `https://....onrender.com` link on any device.

The free plan sleeps after 15 minutes without visitors, so the first visit after
that takes about a minute.

## Good to know
- On the first run, the sample drinks, orders, notes and chart figures in
  script.js are saved to the database as your starting data.
- Other devices pick up changes within a few seconds. If two devices save at the
  same moment, the second one is told to redo its change.
- All data is kept in one database record (MongoDB's limit is 16 MB). That is
  plenty to start with, but a busy shop should later split orders into their own
  collection.
- You need an internet connection to save.
