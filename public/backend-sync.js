// Runs after your own scripts. It loads data from MongoDB into the variables in
// script.js, and saves them back whenever they change.
(() => {
  const MARKERS = ["revenueLastResetWeek", "lastResetDay", "lastResetMonth", "lastResetSixMonths", "lastResetYear"];
  let version = 0;
  let lastSaved = "";
  let ready = false;
  let busy = false;

  // ---------- small status message ----------
  const status = document.createElement("div");
  status.style.cssText =
    "position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:rgba(0,0,0,.75);color:#fff;font:16px system-ui;text-align:center;padding:16px";
  status.textContent = "Loading your data...";
  document.body.appendChild(status);

  function warn(text) {
    status.style.cssText =
      "position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;background:#a11;color:#fff;font:14px system-ui;padding:10px;border-radius:8px;text-align:center";
    status.textContent = text;
    if (!status.isConnected) document.body.appendChild(status);
  }

  async function api(url, options) {
    const res = await fetch(url, options);
    if (res.status === 401) {
      location.href = "/login";
      throw new Error("Logged out");
    }
    if (!res.ok && res.status !== 409) throw new Error("HTTP " + res.status);
    return { status: res.status, body: await res.json() };
  }

  // ---------- app variables <-> plain data ----------
  function collect() {
    // Values typed into inputs are text. Store drink figures as numbers,
    // otherwise adding stock to a new drink would join text ("20" + 5 = "205").
    DrinkData.forEach((d) => {
      ["costPrice", "firstPrice", "secondPrice", "thridPrice", "amountAvailable"].forEach((k) => {
        d[k] = Number(d[k]);
      });
    });
    return JSON.stringify({
      DrinkData,
      customersData,
      CustomersCount,
      OrderData,
      OrdersCount,
      SalesCount,
      PurchasesCount,
      RevenueCount,
      ProfitCount,
      PurchaseData,
      notes,
      charts: {
        revenue: RevenueChartData.week,
        sales: SalesChartData.week,
        orders: OrdersChartData.week,
      },
      markers: Object.fromEntries(MARKERS.map((k) => [k, localStorage.getItem(k)])),
    });
  }

  function assign(data) {
    DrinkData = data.DrinkData;
    customersData = data.customersData;
    CustomersCount = data.CustomersCount;
    OrdersCount = data.OrdersCount;
    SalesCount = data.SalesCount;
    PurchasesCount = data.PurchasesCount;
    RevenueCount = data.RevenueCount;
    ProfitCount = data.ProfitCount;
    PurchaseData = data.PurchaseData;
    notes = data.notes;
    OrderData = data.OrderData;
    // Functions can't be stored in a database, so put tt() back on each item.
    OrderData.forEach((order) =>
      order.item.forEach((item) => {
        item.tt = function () {
          return Number(this.qty) === 0 ? Number(this.price) : Number(this.price * this.qty);
        };
      }),
    );
    [
      [RevenueChartData, revenueChart, data.charts.revenue],
      [SalesChartData, SalesChart, data.charts.sales],
      [OrdersChartData, ordersPageChart, data.charts.orders],
    ].forEach(([target, chart, week]) => {
      target.week = week;
      chart.data.datasets[0].data = week.thisWeek;
      if (chart.data.datasets[1]) chart.data.datasets[1].data = week.lastWeek;
      chart.update();
    });
    MARKERS.forEach((k) => {
      if (data.markers[k]) localStorage.setItem(k, data.markers[k]);
    });
  }

  function render() {
    showPrices();
    showInventoryItems();
    showCustomers();
    totalCustomers();
    CustomersMontlyCount();
    COShowCustomers();
    PURShowDrink();
    COShowDrink();
    ShowOrdersListinOrdersCnt();
    showOrdersListinDashboardCnt();
    UpdateOrdersCount();
    totalEarning();
    UpdateProfits();
    updateSalesCrates();
    updatePurchasedCrates();
    CheckLowStock();
    CheckDrinks();
    showNoteinNotesCnt();
    showNoteinDashboardCnt();
    PurchaseList();
    showCurrentPurchase();
    showTotalPurchaseAMT();
  }

  // When logged out, script.js removes the finance, purchase and customer
  // sections. Put them back briefly so they can be updated, then hide again.
  const originalRole = UsernamendRole;
  function withAllSections(work) {
    if (!isLoggedin) {
      purCnt.innerHTML = purCntInnerHtml;
      finCnt.innerHTML = finCntInnerHtml;
      Crcnt.innerHTML = ctcntInnerHtml;
    }
    work();
    if (!isLoggedin) originalRole();
  }

  // After signing in, show the current figures in the restored sections.
  UsernamendRole = function () {
    originalRole();
    if (isLoggedin) render();
  };

  // Number each order/purchase from the latest list at the moment of confirming.
  const originalConfirmOrder = ConfirmCurrentOrder;
  ConfirmCurrentOrder = function () {
    if (currentOrder.length) currentOrder[0].id = "ORD-" + String(OrderData.length + 1).padStart(13, "0");
    originalConfirmOrder();
  };
  const originalConfirmPurchase = confirmPurchase;
  confirmPurchase = function () {
    if (currentPurchaseOrder.length) {
      currentPurchaseOrder[0].id = "PUR-" + String(PurchaseData.length + 1).padStart(13, "0");
    }
    originalConfirmPurchase();
  };

  // ---------- load and save ----------
  function apply(server) {
    version = server.version;
    withAllSections(() => {
      assign(server.data);
      lastSaved = collect();
      checkForNewWeek();
      checkForNewDay();
      checkForNewMonth();
      checkForNewSixMonths();
      checkForNewYear();
      render();
    });
  }

  async function save() {
    if (!ready || busy) return;
    const snapshot = collect();
    if (snapshot === lastSaved) return;
    busy = true;
    try {
      const res = await api("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: `{"version":${version},"data":${snapshot}}`,
      });
      if (res.status === 409) {
        const latest = await api("/api/state");
        alert("The data was changed on another device, so your last change was NOT saved. The latest data will now show. Please do it again.");
        apply(latest.body);
      } else {
        version = res.body.version;
        lastSaved = snapshot;
      }
      status.remove();
    } catch (err) {
      console.error(err);
      warn("Not saved yet. Check your internet; retrying...");
    } finally {
      busy = false;
    }
  }

  // Pick up changes made on other devices.
  async function refresh() {
    if (!ready || busy || document.hidden || collect() !== lastSaved) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    try {
      const { body } = await api("/api/version");
      if (body.version === version) return;
      const latest = await api("/api/state");
      if (!busy && collect() === lastSaved) apply(latest.body);
    } catch (err) {
      console.warn("Could not check for updates:", err);
    }
  }

  async function load() {
    try {
      const { body } = await api("/api/state");
      if (body.data) apply(body);
      ready = true;
      status.remove();
      save(); // first ever run: stores your starting data
    } catch (err) {
      console.error(err);
      status.textContent = "Could not load your data. Retrying...";
      setTimeout(load, 3000);
    }
  }

  ["click", "submit"].forEach((type) => document.addEventListener(type, () => setTimeout(save, 0)));
  setInterval(save, 2000);
  setInterval(refresh, 5000);
  window.addEventListener("beforeunload", (e) => {
    if (ready && collect() !== lastSaved) e.preventDefault();
  });

  load();
})();
