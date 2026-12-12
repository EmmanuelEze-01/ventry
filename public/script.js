let navbar = document.getElementById("navbar");
let logo = document.getElementById("logo");
let navLink1 = document.getElementById("nav-links");
let navLink2 = document.getElementById("nav-links-two");
let navLink3 = document.getElementById("nav-links-three");
let navLink4 = document.getElementById("nav-links-four");
let navLink5 = document.getElementById("nav-links-five");
let navLink6 = document.getElementById("nav-links-six");
let navLink7 = document.getElementById("nav-links-seven");

function increaseNavbarWidth() {
  navbar.style.width = "250px";
  navLink1.innerHTML = ` <i class="ri-dashboard-line"></i>Dashboard`;
  navLink2.innerHTML = `<i class="ri-file-list-3-line"></i> Orders`;
  navLink3.innerHTML = `<i class="ri-price-tag-3-line"></i>Price`;
  navLink4.innerHTML = `<i class="ri-box-1-line"></i>Inventory`;
  navLink5.innerHTML = `<i class="ri-add-large-fill"></i>Purchase Order`;
  navLink6.innerHTML = `<i class="ri-wallet-line"></i>Finance`;
  navLink7.innerHTML = `<i class="ri-user-line"></i>Customers`;
}

function decreaseNavbarWidth() {
  navbar.style.width = "50px";
  logo.innerHTML = `<i class="ri-dashboard-line"></i>`;
  navLink1.innerHTML = ` <i class="ri-dashboard-line"></i>`;
  navLink2.innerHTML = `<i class="ri-file-list-3-line"></i>`;
  navLink3.innerHTML = `<i class="ri-price-tag-3-line"></i>`;
  navLink4.innerHTML = `<i class="ri-box-1-line"></i>`;
  navLink5.innerHTML = `<i class="ri-add-large-fill"></i>`;
  navLink6.innerHTML = `<i class="ri-wallet-line"></i>`;
  navLink7.innerHTML = `<i class="ri-user-line"></i>`;
}

//navlink hover effect
// navLink1.addEventListener("mouseenter", increaseNavbarWidth);
// navLink1.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink2.addEventListener("mouseenter", increaseNavbarWidth);
// navLink2.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink3.addEventListener("mouseenter", increaseNavbarWidth);
// navLink3.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink4.addEventListener("mouseenter", increaseNavbarWidth);
// navLink4.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink5.addEventListener("mouseenter", increaseNavbarWidth);
// navLink5.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink6.addEventListener("mouseenter", increaseNavbarWidth);
// navLink6.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink7.addEventListener("mouseenter", increaseNavbarWidth);
// navLink7.addEventListener("mouseleave", decreaseNavbarWidth);

increaseNavbarWidth();
navbar.addEventListener("mouseenter", increaseNavbarWidth);
navbar.addEventListener("mouseleave", decreaseNavbarWidth);

function displayDateinDashboard() {
  const now = new Date();

  const dayName = now.toLocaleDateString("en-US", { weekday: "short" });
  const daynum = now.getDate();
  const monthName = now.toLocaleDateString("en-US", { month: "long" });
  const year = now.getFullYear();

  let dateDisplay = document.getElementById("dateDisplay");
  todayDateText = `${dayName}, ${daynum} ${monthName} ${year}`;
  dateDisplay.textContent = todayDateText;
}
displayDateinDashboard();

// this javascript file contains the code for the navbar hover effect
// that makes it increase the width by 250px from 50px.
//
// and also the date time code on the dashboard.
//

// Switching the main content
// from dashboard to orders and so on like that
function switchMainContent(link, container) {
  let navLinks = document.querySelectorAll(".nav-link");
  let containers = document.querySelectorAll(".content-container");
  let currentLink = document.getElementsByClassName(link);
  let containerToBeOpened = document.getElementById(container);
  let containerName = document.getElementById("content-name");
  navLinks.forEach((nav) => {
    nav.className = "";
  });
  containers.forEach((con) => {
    con.style.display = "none";
  });

  if (link == ".dashboard-link") {
    containerName.textContent = "Dashboard";
  } else if (link == ".orders-link") {
    containerName.textContent = "Orders";
  } else if (link == ".price-link") {
    containerName.textContent = "Price";
  } else if (link == ".inventory-link") {
    containerName.textContent = "Inventory";
  } else if (link == ".purchase-orders-link") {
    containerName.textContent = "Purchase";
  } else if (link == ".finance-link") {
    containerName.textContent = "Finance";
  } else if (link == ".manage-account-link") {
    containerName.textContent = "Manage Account";
  } else if (link == ".customer-link") {
    containerName.textContent = "Customers";
  } else if (link == ".note-link") {
    containerName.textContent = "Notes";
  } else {
    containerName.textContent = "Create Order";
  }

  // currentLink.className = "nav-link-active";
  containerToBeOpened.style.display = "grid";
}

// FOR NOW I'VE ADDED TWO FUNCTIONS generateReceipt() AND closeGeneratedReceipt() THE GENERATE RECIPTS FOR NOW JUST POPS UP THE RECEIPT CONTAINER, WHILE THE CLOSE REMVES IT, TMRW I'LL ADD OBJECTS THAT'LL MAKE IT THAT WHICH EVER LIST ON THE ORDERS LIST I CLICK ON, THE RECEPT GENERATED WILL MATCH THE INFO ON THE LIST OUTSIDE, I'VE DONE RESEARCH AND I'LL USE AN OBEJCT, THEN LATER, WHEN I CONNECT IT TO MY BACKEND JUST LIKE THE CHARTS DAATM, I'LL STRUCTURE THE DATA IN THE BACKENED SO IT'LL MATCH IT EXCATLY. I'M USING THE LINK: https://www.google.com/search?q=I+have+an+object%2C+with+multiple+name+and+email%2C+and+I+want+it+ot+be+in+each+list+in+html&sca_esv=9e40641db8ba5a4c&sxsrf=AKL5yDiup8QUYGbdmd3C_D3DKlzr-G7LDg%3A1794865431416&ei=F3n7aqX1GMmbhbIPhO7voAk&biw=1280&bih=585&uact=5&oq=I+have+an+object%2C+with+multiple+name+and+email%2C+and+I+want+it+ot+be+in+each+list+in+html&gs_lp=Egxnd3Mtd2l6LXNlcnAiWEkgaGF2ZSBhbiBvYmplY3QsIHdpdGggbXVsdGlwbGUgbmFtZSBhbmQgZW1haWwsIGFuZCBJIHdhbnQgaXQgb3QgYmUgaW4gZWFjaCBsaXN0IGluIGh0bWxIvosCUPkFWLOHAnAEeACQAQCYAagCoAHWJqoBBDItMjC4AQPIAQD4AQGYAgagAsEEwgIHECMYsAMYJ8ICBBAhGAqYAwCIBgGQBgGSBwU0LjAuMqAHn0KyBwMyLTK4B6wEwgcFMC41LjHIBw-ACAE&sclient=gws-wiz-serp&mstk=AUtExfBIQIog6djC7Kr2CNl1Wcz9I_W3OO_yfvOP18I4--UkfvTgRph7na9UrUkH7uenGqbVPUfzd__grwwrCWdZl7CKWlt1Q2zVc4J559LcknfDplF4GTELOVpYmrbpKWVxvO6AwJvHeLzsYUWYoYJ8ncDlxdJL8WOrm2zDhuzfepBFjJgk3LWHU-tdBWQu4bSVMeHX5MHKO148YlhvepUk9Om6z-h9OM0JfrqUFt2s_h2WjJWqxFn4Iypa7-upPWQiNvfbUg1QLRUXmN74c-ZnvNlO_8ryQrJb2NjURtXp0IBulkI6JA&csuir=1&udm=50&aioh=3&mtid=R3n7auquHueshbIPxavEaQ#aof=1
//  AS A GUIDE. SEE U TMRW

// =======
// this javascript file contains the code for the navbar hover effect
// ans also the date time code on the dashboard.
// >>>>>>> 3f558d515020005bd0bca898717feb1fe6f95b38

// DrinkData = [
//   {
//     id: "001",
//     name: "Heineken 60cl",
//     costPrice: 13000,
//     firstPrice: 16500,
//     secondPrice: 16000,
//     thridPrice: 15500,
//     amountAvailable: 126,
//   },
//   {
//     id: "002",
//     name: "Legend",
//     costPrice: 13000,
//     firstPrice: 14000,
//     secondPrice: 14500,
//     thridPrice: 13500,
//     amountAvailable: 98,
//   },
//   {
//     id: "003",
//     name: "Amstel Malta",
//     costPrice: 12250,
//     firstPrice: 16000,
//     secondPrice: 16500,
//     thridPrice: 15900,
//     amountAvailable: 60,
//   },
// ];

// function showPrices() {
//   const cnt = document.getElementById("itb");

//   cnt.innerHTML += DrinkData.map(
//     (dd) => `
//     <div class="tl">
//       <div>
//       <span>${dd.name}</span>
//       <span>${dd.id}</span>
//       <span>${dd.firstPrice}</span>
//       <span>${dd.secondPrice}</span>
//       <span>${dd.thridPrice}</span>
//       </div>
//       <div class="change-price-cnt">
//         <input type="number" placeholder="Price One (₦)">
//         <input type="number" placeholder="Price Two (₦)">
//         <input type="number" placeholder="Price Three (₦)">
//         <button>Save Changes</button>
//       </div>
//     </div>
//     `,
//   ).join("");

//   // cnt.appendChild(apx);
// }
// showPrices();

let DrinkData = [
  {
    id: "001",
    name: "Heineken 60cl",
    costPrice: 13000,
    firstPrice: 16500,
    secondPrice: 16000,
    thridPrice: 15500,
    amountAvailable: 20,
  },
  {
    id: "002",
    name: "Legend",
    costPrice: 13000,
    firstPrice: 14000,
    secondPrice: 14500,
    thridPrice: 13500,
    amountAvailable: 20,
  },
  {
    id: "003",
    name: "Amstel Malta",
    costPrice: 12250,
    firstPrice: 16000,
    secondPrice: 16500,
    thridPrice: 15900,
    amountAvailable: 20,
  },
];

function showAddDrinkForm() {
  let drinkForm = document.getElementById("add-new-drink-form");
  drinkForm.style.display = "flex";
  let btn = document.getElementById("shdfrm");
  btn.style.display = "none";
}

function AddDrinks() {
  let drinkname = document.getElementById("add-drink-drink-name-input").value;
  let drinkAmt = document.getElementById("add-drink-drink-amt-input").value;
  let drinkCp = document.getElementById("add-drink-drink-cp-input").value;
  let drinkSpO = document.getElementById("add-drink-drink-sp-one-input").value;
  let drinkSpT = document.getElementById("add-drink-drink-sp-two-input").value;
  let drinkSpTt = document.getElementById(
    "add-drink-drink-sp-three-input",
  ).value;
  let id = String(DrinkData.length + 1).padStart(3, "0");

  if (
    !drinkname ||
    !drinkAmt ||
    !drinkCp ||
    !drinkCp ||
    !drinkSpO ||
    !drinkSpT ||
    !drinkSpTt
  ) {
    alert("fill all fields!");
    return;
  }

  DrinkData.push({
    id: id,
    name: drinkname,
    costPrice: drinkCp,
    firstPrice: drinkSpO,
    secondPrice: drinkSpT,
    thridPrice: drinkSpTt,
    amountAvailable: drinkAmt,
  });

  showPrices();
  showInventoryItems();
  PURShowDrink();
  COShowDrink();
  CheckLowStock();
  CheckDrinks();

  let drinknamei = document.getElementById("add-drink-drink-name-input");
  let drinkAmti = document.getElementById("add-drink-drink-amt-input");
  let drinkCpi = document.getElementById("add-drink-drink-cp-input");
  let drinkSpOi = document.getElementById("add-drink-drink-sp-one-input");
  let drinkSpTi = document.getElementById("add-drink-drink-sp-two-input");
  let drinkSpTti = document.getElementById("add-drink-drink-sp-three-input");
  drinknamei.value = "";
  drinkAmti.value = "";
  drinkCpi.value = "";
  drinkSpOi.value = "";
  drinkSpTi.value = "";
  drinkSpTti.value = "";
  let drinkForm = document.getElementById("add-new-drink-form");
  drinkForm.style.display = "none";
  let btn = document.getElementById("shdfrm");
  btn.style.display = "inline-block";
  alert("Drink Added");
}

function showPrices() {
  // Find the HTML element that will contain the price table.
  const cnt = document.getElementById("itb");

  // Convert each DrinkData item into editable HTML and join all items
  // into one string before replacing the container's contents.
  cnt.innerHTML = DrinkData.map(
    (dd) => `

    <div class="tl">

      <div>
        <span>${dd.name}</span>
        <span>${dd.id}</span>
        <span>${dd.firstPrice}</span>
        <span>${dd.secondPrice}</span>
        <span>${dd.thridPrice}</span>
      </div>

      <div class="change-price-cnt">

        <input 
          type="number" 
          id="price1-${dd.id}"
          value="${dd.firstPrice}"
          placeholder="Price One (₦)"
        >

        <input 
          type="number" 
          id="price2-${dd.id}"
          value="${dd.secondPrice}"
          placeholder="Price Two (₦)"
        >

        <input 
          type="number" 
          id="price3-${dd.id}"
          value="${dd.thridPrice}"
          placeholder="Price Three (₦)"
        >
        <input 
          type="number" 
          id="costprice-${dd.id}"
          value="${dd.costPrice}"
          placeholder="Cost Price (₦)"
          style="color: #000; font-weight: 700;"
        >

        <button onclick="savePrice('${dd.id}')">
          Save Changes
        </button>

      </div>

    </div>

  `,
  ).join("");
}

// Combined price-saving function
function savePrice(id) {
  if(!isLoggedin){
    alert("Login to chane the price.")
    return;
  }
  // Find the product whose Save Changes button was clicked.
  const product = DrinkData.find((dd) => dd.id === id);

  // Stop safely if no product with this ID exists.
  if (!product) return;

  // Read the three edited prices and convert their text values to numbers.
  const price1 = Number(document.getElementById(`price1-${id}`).value);
  const price2 = Number(document.getElementById(`price2-${id}`).value);
  const price3 = Number(document.getElementById(`price3-${id}`).value);
  const costPrice = Number(document.getElementById(`costprice-${id}`).value);

  // Validate that all prices are positive, finite numbers.
  if (
    price1 <= 0 ||
    price2 <= 0 ||
    price3 <= 0 ||
    costPrice <= 0 ||
    !Number.isFinite(price1) ||
    !Number.isFinite(price2) ||
    !Number.isFinite(price3) ||
    !Number.isFinite(costPrice)
  ) {
    alert("Please enter valid prices.");
    return;
  }

  // Update product prices
  product.firstPrice = price1;
  product.secondPrice = price2;
  product.thridPrice = price3;
  product.costPrice = costPrice;
  // console.log(product);

  // Refresh the product display
  showPrices();

  alert("Prices updated successfully!");
}

showPrices();

function showInventoryItems() {
  const inventoryItemsCnt = document.getElementById("inventory-container");
  inventoryItemsCnt.innerHTML = DrinkData.map(
    (dd) =>
      `
    <div class="tl">                                 
        <span>${dd.name}</span>
        <span></span>
        <span></span>
        <span></span>
        <span>${dd.amountAvailable}</span>
    </div>     
    `,
  ).join("");
}

showInventoryItems();

// CUSTOMER SECTION SCRIPT
// this section contiains the script for displaying the customers records and adding new customers
let customersData = [
  {
    CustomerID: "CUS001",
    CustomerName: "Blake Resort",
    CustomerPhoneNumber: "080XXXXXXXXX",
    CutomerAdress: "1346 Ahmadu Bello Way, Garki 2, Federal Capital Territory",
    CutomerRevenue: 0,
    CutomerOrder: 0,
  },
];

function showCustomers() {
  let customerContainer = document.getElementById("customer-table-cnt");

  customerContainer.innerHTML = customersData
    .map(
      (cus) =>
        `
  <div class="cit-row" >
                                    <div class="cit-row-l">
                                        <span>${cus.CustomerName}</span>
                                        <p>${cus.CustomerPhoneNumber}</p>
                                        <p><i class="fa-solid fa-location-dot"></i> ${cus.CutomerAdress}</p>
                                    </div>
                                    <div class="cit-row-r">
                                        <span>₦ ${cus.CutomerRevenue.toLocaleString("en-US")}</span>
                                        <span>${cus.CutomerOrder} Orders</span>
                                    </div>
                                </div>

  `,
    )
    .join(" ");
}

function totalCustomers() {
  let cusLength = customersData.length;
  let cusText = document.getElementById("customer-number-text");
  cusText.innerText = cusLength;
}

let CustomersCount = {
  month: [0],
};

function CustomersMontlyCount() {
  let CustomerThisMonth = CustomersCount.month[0];
  let CusMonthText = document.getElementById("cmc-text");
  CusMonthText.textContent = CustomerThisMonth;
}

CustomersMontlyCount();

totalCustomers();

// Add Customers Form
document.getElementById("customer-content").addEventListener("submit", (e) => {
  if (e.target.id !== "customer-form") return;

  e.preventDefault();

  let cName = document.getElementById("cus-name-input").value.trim();
  let cPhoneNumber = document.getElementById("cus-phone-input").value;
  let cAddress = document.getElementById("cus-address-input").value;
  let id = "CUS" + String(customersData.length + 1).padStart(3, "0");
  let rv = 0;
  let odr = 0;

  let Cusns = customersData.find((c) => c.CustomerName === cName);
  if (Cusns) {
    alert(`${cName} already exits!`);
    return;
  }

  customersData.push({
    CustomerID: id,
    CustomerName: cName,
    CustomerPhoneNumber: cPhoneNumber,
    CutomerAdress: cAddress,
    CutomerRevenue: rv,
    CutomerOrder: odr,
  });

  alert(`${cName} added to Customers.`);

  CustomersCount.month[0]++;
  CustomersMontlyCount();
  e.target.reset();
  showCustomers();
  COShowCustomers();
  // console.log(customersData);
  totalCustomers();
});

showCustomers();

// document.getElementById("sales-btn").addEventListener('click', () => {
//   document.body.style.backgroundColor = "red";
// })
// Sales Button
document.querySelectorAll(".sales-btn").forEach((sb) => {
  sb.addEventListener("click", () => {
    switchMainContent(".sales-bt", "create-order-content");
  });
});

// Show Cutomer  in the create orders container select
function COShowCustomers() {
  const selectorElement = document.getElementsByClassName("sc-select")[0];

  selectorElement.innerHTML = `
    <option value=""> Select Customer</option>
  `;

  selectorElement.innerHTML += customersData.map(
    (c) =>
      `
    <option value="${c.CustomerID}">${c.CustomerName}</option>
    `,
  );
}

function PURShowDrink() {
  const selectorElementPurchase = document.getElementById("pur-dnk-sel");

  selectorElementPurchase.innerHTML = `
    <option value="">Select Drink</option>
  `;

  selectorElementPurchase.innerHTML += DrinkData.map(
    (d) =>
      `
    <option value="${d.name}">${d.name}</option>
    `,
  );
}

function COShowDrink() {
  const selectorElementOrder =
    document.getElementsByClassName("drnk-select")[0];
  selectorElementOrder.innerHTML = `
    <option value=""> Select Drink</option>
  `;

  selectorElementOrder.innerHTML += DrinkData.map(
    (d) =>
      `
    <option value="${d.id}">${d.name}</option>
    `,
  );
}

COShowDrink(); // Shows the drinks in the create drinks page NOTE: WHEN YOU ADD THE ABILITY FOR THE USER TO ADD NEW DRINKS, ADD THIS FUCNTION IN IT!
PURShowDrink(); // Shows the drinks in the create drinks page NOTE: WHEN YOU ADD THE ABILITY FOR THE USER TO ADD NEW DRINKS, ADD THIS FUCNTION IN IT!
COShowCustomers(); // Shows the Customers in the create order page

function getCurrentDate() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const year = now.getFullYear();

  return `${day}-${month}-${year}`;
}

// Function 2: Returns the current local time
function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString();
}

//  Order data Array
let OrderData = [];

// current Order, this s the array that contains the customer name, order id and items that we're currently wokring on in teh make sales page, once were through adn click on the confirm btn it pushes the valuse to orderData, and empties the array.
let currentOrder = [];

let OrdersCount = {
  today: [0],
  thisMonth: [0],
  thisWeek: [0],
  thisyear: [0],
  yesterday: [0],
  lastWeek: [0],
  lastMonth: [0],
  lastYear: [0],
};

let SalesCount = {
  today: [0],
  thisMonth: [0],
  thisWeek: [0],
  thisyear: [0],
  yesterday: [0],
  lastWeek: [0],
  lastMonth: [0],
  lastYear: [0],
};

let PurchasesCount = {
  today: [0],
  thisMonth: [0],
  thisWeek: [0],
  thisyear: [0],
  yesterday: [0],
  lastWeek: [0],
  lastMonth: [0],
  lastYear: [0],
};

let RevenueCount = {
  today: [0],
  thisMonth: [0],
  thisWeek: [0],
  thisyear: [0],
  yesterday: [0],
  lastWeek: [0],
  lastMonth: [0],
  lastYear: [0],
};

let ProfitCount = {
  today: [0],
  thisMonth: [0],
  thisWeek: [0],
  thisyear: [0],
  yesterday: [0],
  lastWeek: [0],
  lastMonth: [0],
  lastYear: [0],
};

function CreateOrder() {
  let cusSelctor = document.getElementsByClassName("sc-select")[0].value;
  let Pmth = document.getElementsByClassName("pmsl")[0].value;
  let DnkNme = document.getElementsByClassName("drnk-select")[0].value;
  let DnkQty = document.getElementsByClassName("dk-qnty")[0].value;
  let DnkPri = document.getElementsByClassName("drnk-prc")[0].value;

  if (!cusSelctor || !Pmth || !DnkNme || !DnkQty || !DnkPri) {
    alert("Fill all inputs before making an order!");
    return;
  }

  if (DnkQty <= 0) {
    alert("input a valid quantity for the drink!");
    return;
  }

  // Getting the selected drink name
  let dnFinder = DrinkData.find((d) => d.id === DnkNme);
  //    The actual drink name
  let dnName = dnFinder.name;

  // Getting the selected Customer  name
  let csFinder = customersData.find((c) => c.CustomerID === cusSelctor);

  //  the actual customer name
  let Csname = csFinder.CustomerName;
  // console.log(Csname);

  // Order button
  let ordBtn = document.getElementById("create-order-btn");

  //creating order ID
  let oID = "ORD" + "-" + String(OrderData.length + 1).padStart(13, "0");

  // console.log(oID);
  // alert(
  //   `Cutomer name: ${cusSelctor}, Payment Method: ${Pmth}, Drink name: ${DnkNme}, Drink Price: ${DnkPri}, Drink Qty: ${DnkQty}, Extra Item: ${Xtritem}, Amount: ${Xtramnt}`,
  // );

  currentOrder.push({
    id: oID,
    cName: Csname,
    pMethod: Pmth,
    date: getCurrentDate(),
    time: getCurrentTime(),
    item: [
      {
        itemID: "001",
        itemName: dnName,
        price: DnkPri,
        qty: DnkQty,
        tt() {
          return Number(this.price * this.qty);
        },
      },
    ],
  });
  // clear the drinks quantity input
  let Dty = document.getElementsByClassName("dk-qnty")[0];
  Dty.value = " ";

  // enable the extra Item inputs
  let exI = document.getElementsByClassName("extra-input")[0];
  let Exa = document.getElementsByClassName("extra-input-prc")[0];
  exI.disabled = false;
  Exa.disabled = false;

  // Customer name Text
  let customerNameText = document.getElementById("CusNameText");
  // Payment Method Text
  let payMthText = document.getElementById("PMText");
  // Order ID text
  let orderIdtext = document.getElementById("CusOrderIDText");

  customerNameText.textContent = Csname;
  payMthText.textContent = Pmth;
  orderIdtext.textContent = oID;

  let btn = document.querySelectorAll(".dBtn");
  btn.forEach((b) => {
    b.disabled = false;
  });
  // console.log(currentOrder);
  ordBtn.disabled = true;
  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

document
  .getElementsByClassName("drnk-select")[0]
  .addEventListener("click", () => {
    let id = document.getElementsByClassName("drnk-select")[0].value;

    let dnk = DrinkData.find((idd) => idd.id === id);
    if (!dnk) return;
    let prSel = document.getElementsByClassName("drnk-prc")[0];

    prSel.innerHTML = `
    <option>${dnk.firstPrice}</option>
    <option>${dnk.secondPrice}</option>
    <option>${dnk.thridPrice}</option>
    `;
  });

// This function adds drinks to the current order item when I click on the button add that's next to the drinks name, price and quantity.
function addDrinktoCurrentOrder() {
  let DnkNme = document.getElementsByClassName("drnk-select")[0].value;
  let DnkQty = document.getElementsByClassName("dk-qnty")[0].value;
  let DnkPri = document.getElementsByClassName("drnk-prc")[0].value;

  if (!DnkQty || DnkQty <= 0) {
    alert("input a valid quantity for the drinks!");
    return;
  }

  // Generate order item Id
  let oItemId = String(currentOrder[0].item.length + 1).padStart(3, "0");

  // Get the item name
  let ddnt = DrinkData.find((d) => d.id === DnkNme);
  let dnm = ddnt.name;

  let dds = currentOrder[0].item.find((d) => d.itemName === dnm);
  if (dds) {
    alert(`You have already selected ${dds.itemName}`);
    return;
  }

  // console.log(oItemId);
  // alert(`Added ${DnkQty} Crates of ${DnkNme} to cart at ${DnkPri} per crate`);

  currentOrder[0].item.push({
    itemID: oItemId,
    itemName: dnm,
    price: DnkPri,
    qty: DnkQty,
    tt() {
      return Number(this.price * this.qty);
    },
  });

  let dty = document.getElementsByClassName("dk-qnty")[0];
  dty.value = " ";
  // console.log(currentOrder);
  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

// This function adds extra items  to the current order item when I click on the button add that's next to the extra name and price.
function addExtratoCurrentOrder() {
  let extraName = document.getElementsByClassName("extra-input")[0].value;
  let ExtraPri = document.getElementsByClassName("extra-input-prc")[0].value;
  if (!extraName || !ExtraPri) {
    alert("Input a value");
    return;
  }

  // Generate order item Id
  let oItemId = String(currentOrder[0].item.length + 1).padStart(3, "0");

  currentOrder[0].item.push({
    itemID: oItemId,
    itemName: extraName,
    price: ExtraPri,
    qty: 0,
    tt() {
      return Number(this.price);
    },
  });

  // console.log(currentOrder);
  let extri = document.getElementsByClassName("extra-input")[0];
  let xtraty = document.getElementsByClassName("extra-input-prc")[0];
  extri.value = " ";
  xtraty.value = " ";
  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

function removeItemFromCurrentOrdersList(id) {
  currentOrder[0].item = currentOrder[0].item.filter((o) => {
    return o.itemID !== id;
  });

  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

function showCurrentOrdersList() {
  let recepitCnt = document.getElementById("currentOrderListCnt");
  let items = currentOrder.length > 0 ? currentOrder[0].item : [];

  recepitCnt.innerHTML = items
    .map(
      (co) =>
        `
                                    <div class="coc-r">
                                    <div>
                                        <h4>${co.itemName}</h4>
                                        <span>${co.qty} x ₦ ${co.price}</span>
                                    </div>
                                    <div>
                                        <i class="fa-solid fa-trash" onclick="removeItemFromCurrentOrdersList('${co.itemID}')"></i>
                                        <span style="font-weight: 700; font-size: 16px !important ;">₦ ${co.tt().toLocaleString("en-US")}</span>
                                        <input type="checkbox" class="cb">
                                    </div>
                                </div>
  `,
    )
    .join("");
}

function showTotalinCurrentOrders() {
  let totalText = document.getElementById("ttl-amt");
  let items = currentOrder.length > 0 ? currentOrder[0].item : [];
  let total = items.reduce((sum, p) => {
    return sum + p.tt();
  }, 0);

  let fTotal = total.toLocaleString("en-US");
  totalText.textContent = `₦ ${fTotal}`;
}

function cancelCurrentOrder() {
  currentOrder = [];
  showTotalinCurrentOrders();
  showCurrentOrdersList();
  window.location.reload();
}

function ConfirmCurrentOrder() {
  if (!isLoggedin) {
    alert("Please sign in before confirming an order.");
    return;
  }

  if (currentOrder.length === 0) {
    alert("Create an order before confirming.");
    return;
  }

  // Get the newly created order
  const newOrder = currentOrder[0];

  // Check total requested quantities before confirming or changing any data.
  const requestedQuantities = new Map();
  for (const item of newOrder.item) {
    const drink = DrinkData.find((dd) => dd.name === item.itemName);
    if (!drink) continue;

    const quantity = Number(item.qty);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      alert(`Enter a valid quantity for ${item.itemName}.`);
      return;
    }

    const totalRequested = (requestedQuantities.get(drink) || 0) + quantity;
    if (totalRequested > drink.amountAvailable) {
      alert(
        `${item.itemName} quantity in stock is less than the order. There are ${drink.amountAvailable} crates left.`,
      );
      return;
    }
    requestedQuantities.set(drink, totalRequested);
  }

  OrderData.push(currentOrder[0]);

  generateReceipt(newOrder.id, "print");

  alert("Sales Made, Thank you!");
  // console.log(OrderData);

  let totalSalesCrate = currentOrder[0].item.reduce(
    (sum, c) => sum + Number(c.qty),
    0,
  );

  //Update ordersNum
  OrdersCount.today[0]++;
  OrdersCount.thisWeek[0]++;
  OrdersCount.thisMonth[0]++;
  OrdersCount.thisyear[0]++;

  //Update SalesNum
  SalesCount.today[0] += totalSalesCrate;
  SalesCount.thisWeek[0] += totalSalesCrate;
  SalesCount.thisMonth[0] += totalSalesCrate;
  SalesCount.thisyear[0] += totalSalesCrate;

  // Order button
  let ordBtn = document.getElementById("create-order-btn");
  ordBtn.disabled = false;
  //Add btns
  let adBTN = document.querySelectorAll(".dBtn");
  adBTN.forEach((b) => {
    b.disabled = true;
  });
  // Drinks and Extra Item Input
  let dnkqty = document.getElementsByClassName("dk-qnty")[0];
  let extri = document.getElementsByClassName("extra-input")[0];
  let xtraty = document.getElementsByClassName("extra-input-prc")[0];

  dnkqty.value = " ";
  extri.value = " ";
  xtraty.value = " ";

  //Adding the revenue and order to the Customer
  let cusName = currentOrder[0].cName;
  let CusData = customersData.find((cd) => cd.CustomerName === cusName);
  CusData.CutomerRevenue += currentOrder[0].item.reduce(
    (sum, t) => sum + t.tt(),
    0,
  );
  CusData.CutomerOrder += 1;
  showCustomers();
  // console.log(
  //   `Customer revenue: ${CusData.CutomerRevenue} Customer Orders${CusData.CutomerOrder}`,
  // );

  // removing the Items from the inventory and updating the inventory
  currentOrder[0].item.forEach((d) => {
    Dnme = DrinkData.find((dd) => dd.name === d.itemName);
    if (!Dnme) return;
    Dnme.amountAvailable -= d.qty;
  });

  let totalOrdersAmt = currentOrder[0].item.reduce((sum, t) => sum + t.tt(), 0);

  //Update RevenueNum
  RevenueCount.today[0] += totalOrdersAmt;
  RevenueCount.thisWeek[0] += totalOrdersAmt;
  RevenueCount.thisMonth[0] += totalOrdersAmt;
  RevenueCount.thisyear[0] += totalOrdersAmt;

  const Dprofit = currentOrder[0].item.reduce((totalProfit, item) => {
    const drink = DrinkData.find((d) => d.name === item.itemName);
    if (!drink) return totalProfit;

    const itemProfit =
      (Number(item.price) - Number(drink.costPrice)) * Number(item.qty);
    return totalProfit + itemProfit;
  }, 0);

  //Update ProfitNum
  ProfitCount.today[0] += Dprofit;
  ProfitCount.thisWeek[0] += Dprofit;
  ProfitCount.thisMonth[0] += Dprofit;
  ProfitCount.thisyear[0] += Dprofit;
  // console.log(ProfitCount);
  // NOW ADD A FUNCTION JUST LIKE UPDATEORDERSCOUNT OR UPDATESALES COUNT, SO YOU'LL DISPLAY THE PROFIT IN THE FINANCES SECTION.

  // console.log(
  //   `Total profit for this order: ₦${Dprofit.toLocaleString("en-US")}`,
  // );

  // console.log(`Total crate(s) sold: ${totalSalesCrate}`);
  updateRevenueChart(totalOrdersAmt);
  updateSalesChart(totalSalesCrate);
  updateOrdersChart(1);
  showInventoryItems();
  // console.log(DrinkData);

  currentOrder = [];
  showOrdersListinDashboardCnt();
  ShowOrdersListinOrdersCnt();
  showTotalinCurrentOrders();
  showCurrentOrdersList();
  updateSalesCrates();
  UpdateOrdersCount();
  totalEarning();
  UpdateProfits();
  CheckLowStock();
  CheckDrinks();
}
showOrdersListinDashboardCnt();

// This function updates the orders count for ordersToday, OrdersThisMonth, and OrdersThisYear;
function UpdateOrdersCount() {
  let OrdToday = OrdersCount.today[0];
  let OrdThisWeek = OrdersCount.thisWeek[0];
  let OrdThisMonth = OrdersCount.thisMonth[0];
  let OrdThisYear = OrdersCount.thisyear[0];
  let OrdYesterday = OrdersCount.yesterday[0];
  let OrdLastWeek = OrdersCount.lastWeek[0];
  let OrdLastMonth = OrdersCount.lastMonth[0];
  let OrdLastYear = OrdersCount.lastYear[0];

  // to calculate percentage
  let percentage;
  if (OrdLastWeek === 0) {
    percentage = OrdThisWeek === 0 ? "0.00%" : "N/A";
  } else {
    let difference = OrdThisWeek - OrdLastWeek;
    let per = (difference / OrdLastWeek) * 100;
    let sign = per > 0 ? "+" : "";
    percentage = `${sign}${per.toFixed(2)}%`;
  }
  let perT = document.getElementById("ord-per");
  perT.textContent = percentage;
  let OrdersCntTodayText = document.getElementById("ord-cnt-tdd-ord");
  let OrdersCntMonthText = document.getElementById("ord-cnt-mth-ord");
  let OrdersCntYearText = document.getElementById("ord-cnt-yr-ord");
  let DashCntTodayText = document.getElementById("dash-order-ttd-text");
  let CustomerCntText = document.getElementById("cuscntordtxr");
  let finThisWeek = document.getElementById("fin-ord-twk");
  let finLastWeek = document.getElementById("fin-ord-lwk");
  let finThisMonth = document.getElementById("fin-ord-tmth");
  let finLastMonth = document.getElementById("fin-ord-lmth");
  let finThisYear = document.getElementById("fin-ord-tyr");
  let finLastYear = document.getElementById("fin-ord-lyr");
  OrdersCntTodayText.textContent = OrdToday;
  CustomerCntText.textContent = OrdToday;
  DashCntTodayText.textContent = OrdThisWeek;
  OrdersCntMonthText.textContent = OrdThisMonth;
  OrdersCntYearText.textContent = OrdThisYear;
  finThisWeek.textContent = OrdThisWeek;
  finThisMonth.textContent = OrdThisMonth;
  finThisYear.textContent = OrdThisYear;

  finLastWeek.textContent = OrdLastWeek;
  finLastMonth.textContent = OrdLastMonth;
  finLastYear.textContent = OrdLastYear;
}

UpdateOrdersCount();

function totalEarning() {
  let revToday = RevenueCount.today[0];
  let revYesterday = RevenueCount.yesterday[0];
  let revThisWeek = RevenueCount.thisWeek[0];
  let revThisMonth = RevenueCount.thisMonth[0];
  let revThisYear = RevenueCount.thisyear[0];
  let revLastWeek = RevenueCount.lastWeek[0];
  let revLastMonth = RevenueCount.lastMonth[0];
  let revLastYear = RevenueCount.lastYear[0];

  // to calculate percentage
  let percentage;
  if (revLastWeek === 0) {
    percentage = revThisWeek === 0 ? "0.00%" : "N/A";
  } else {
    let difference = revThisWeek - revLastWeek;
    let per = (difference / revLastWeek) * 100;
    let sign = per > 0 ? "+" : "";
    percentage = `${sign}${per.toFixed(2)}%`;
  }

  let perT = document.getElementById("rev-per");
  perT.textContent = percentage;
  let rvToday = document.getElementById("rev-rev-ttd");
  let rvYesterday = document.getElementById("rev-rev-yst");
  let rvThisWeek = document.getElementById("rev-rev-twk");
  let rvLastWeek = document.getElementById("rev-rev-lwk");
  let rvThisMonth = document.getElementById("rev-rev-tmth");
  let rvLastMonth = document.getElementById("rev-rev-lmth");
  let rvThisYear = document.getElementById("rev-rev-tyr");
  let rvLastYear = document.getElementById("rev-rev-lyr");
  let totalEarningText = document.getElementById("revText");

  totalEarningText.textContent = `₦ ${revThisWeek.toLocaleString("en-US")}`;

  rvToday.textContent = `₦ ${revToday.toLocaleString("en-US")}`;
  rvThisWeek.textContent = `₦ ${revThisWeek.toLocaleString("en-US")}`;
  rvThisMonth.textContent = `₦ ${revThisMonth.toLocaleString("en-US")}`;
  rvThisYear.textContent = `₦ ${revThisYear.toLocaleString("en-US")}`;

  rvYesterday.textContent = `₦ ${revYesterday.toLocaleString("en-US")}`;
  rvLastWeek.textContent = `₦ ${revLastWeek.toLocaleString("en-US")}`;
  rvLastMonth.textContent = `₦ ${revLastMonth.toLocaleString("en-US")}`;
  rvLastYear.textContent = `₦ ${revLastYear.toLocaleString("en-US")}`;
}

function UpdateProfits() {
  let profitsToday = ProfitCount.today[0];
  let profitsYesterday = ProfitCount.yesterday[0];
  let profitsThisWeek = ProfitCount.thisWeek[0];
  let profitsThisMonth = ProfitCount.thisMonth[0];
  let profitsThisYear = ProfitCount.thisyear[0];
  let profitsLastWeek = ProfitCount.lastWeek[0];
  let profitsLastMonth = ProfitCount.lastMonth[0];
  let profitsLastYear = ProfitCount.lastYear[0];

  let prfToday = document.getElementById("prf-prf-ttd");
  let prfYesterday = document.getElementById("prf-prf-yst");
  let prfThisWeek = document.getElementById("prf-prf-twk");
  let prfLastWeek = document.getElementById("prf-prf-lwk");
  let prfThisMonth = document.getElementById("prf-prf-tmth");
  let prfLastMonth = document.getElementById("prf-prf-lmth");
  let prfThisYear = document.getElementById("prf-prf-tyr");
  let prfLastYear = document.getElementById("prf-prf-lyr");

  prfToday.textContent = `₦ ${profitsToday.toLocaleString("en-US")}`;
  prfThisWeek.textContent = `₦ ${profitsThisWeek.toLocaleString("en-US")}`;
  prfThisMonth.textContent = `₦ ${profitsThisMonth.toLocaleString("en-US")}`;
  prfThisYear.textContent = `₦ ${profitsThisYear.toLocaleString("en-US")}`;

  prfYesterday.textContent = `₦ ${profitsYesterday.toLocaleString("en-US")}`;
  prfLastWeek.textContent = `₦ ${profitsLastWeek.toLocaleString("en-US")}`;
  prfLastMonth.textContent = `₦ ${profitsLastMonth.toLocaleString("en-US")}`;
  prfLastYear.textContent = `₦ ${profitsLastYear.toLocaleString("en-US")}`;
}

UpdateProfits();
totalEarning();

function updateSalesCrates() {
  let slToday = SalesCount.today[0];
  let slYesterday = SalesCount.yesterday[0];
  let slThisWeek = SalesCount.thisWeek[0];
  let slThisMonth = SalesCount.thisMonth[0];
  let slThisYear = SalesCount.thisyear[0];
  let slLastWeek = SalesCount.lastWeek[0];
  let slLastMonth = SalesCount.lastMonth[0];
  let slLastYear = SalesCount.lastYear[0];

  // to calculate percentage
  let percentage;
  if (slLastWeek === 0) {
    percentage = slThisWeek === 0 ? "0.00%" : "N/A";
  } else {
    let difference = slThisWeek - slLastWeek;
    let per = (difference / slLastWeek) * 100;
    let sign = per > 0 ? "+" : "";
    percentage = `${sign}${per.toFixed(2)}%`;
  }

  let perT = document.getElementById("sal-per");
  perT.textContent = percentage;
  let finThisWeek = document.getElementById("fin-sl-twk");
  let finLastWeek = document.getElementById("fin-sl-lwk");
  let finThisMonth = document.getElementById("fin-sl-tmth");
  let finLastMonth = document.getElementById("fin-sl-lmth");
  let finThisYear = document.getElementById("fin-sl-tyr");
  let finLastYear = document.getElementById("fin-sl-lyr");
  let totalSalesText = document.getElementById("dashcnttotalsalestext");
  totalSalesText.textContent = slThisWeek;

  finThisWeek.textContent = `${slThisWeek} Crates`;
  finThisMonth.textContent = `${slThisMonth} Crates`;
  finThisYear.textContent = `${slThisYear} Crates`;

  finLastWeek.textContent = `${slLastWeek} Crates`;
  finLastMonth.textContent = `${slLastMonth} Crates`;
  finLastYear.textContent = `${slLastYear} Crates`;
}

updateSalesCrates();

function generateReceipt(id, action = null) {
  const receiptCnt = document.getElementById("overlay");
  receiptCnt.style.display = "flex";
  setTimeout(() => {
    receiptCnt.style.top = 0;
  }, 70);

  let ord = OrderData.find((od) => od.id === id);
  let ttlCrates = ord.item.reduce((sum, p) => sum + Number(p.qty), 0);
  let ttlAmt = ord.item.reduce((sum, tl) => {
    return sum + tl.tt();
  }, 0);

  receiptCnt.innerHTML = `
  <div class="order-receipt"> 
                            <div class="shop-info">
                              <h1>JESUS NEVER FAIL</h1>
                              <p>No. 45 Lagos street, Gaiki 2, Abuja.</p>
                              <p>Phone: 08038444720 08033492764</p>
                            </div>
                            <div>
                                <h3>ORDER ID:</h3>
                                <span class="oid">${ord.id}</span>
                            </div>

                            <div class="cus-info-cnt">
                                <div class="or-left">
                                    <div>
                                        <h3>Customer name:</h3>
                                        <span>${ord.cName}</span>
                                    </div>
                                    <div>
                                        <h3>Crates Total:</h3>
                                        <span>${ttlCrates} Crates<span>
                                    </div>
                                </div>
                            
                                <div class="or-right">
                                    <div>
                                        <h3>Payment method:</h3>
                                        <span>${ord.pMethod}</span>
                                    </div>
                                    <div>
                                        <h3>Order time:</h3>
                                        <span>${ord.date}, ${ord.time}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="recepit-items">
                                <h2>Purchased Drinks</h2>
                                ${ord.item
                                  .map(
                                    (oi) =>
                                      `
                                    <li>
                                        <div>
                                        <span>${oi.itemName}</span>
                                        <h3>Qty: ${oi.qty} x ₦${oi.price}</h3>
                                        </div>
                                        <span>₦ ${oi.tt().toLocaleString("en-US")}</span>
                                    </li>    
                                  `,
                                  )
                                  .join("")}
                                                             
                            </div>

                            <div class="receipt-total-area">
                                <h2>Total Amount:</h2>
                                <span>₦ ${ttlAmt.toLocaleString("en-US")}</span>
                            </div>

                            <div class="dp-act-btns">
                                 <button onclick="receiptPDF('print', '${ord.id}')">
                                    <i class="fa-solid fa-print"></i>
                                    <span>Print receipt</span>
                                </button>
                                <button onclick="receiptPDF('download', '${ord.id}')">
                                    <i class="fa-solid fa-download"></i>
                                    <span>Download PDF</span>
                                </button>
                                <button  onclick="closeGeneratedReceipt()">
                                    <i class="fa-solid fa-xmark"></i>
                                    <span>Close</span>
                                </button>
                                
                            </div>
                        </div>
  `;

  if (action === "print") {
    receiptPDF("print", id);
  }
}

function closeGeneratedReceipt() {
  const receiptCnt = document.getElementById("overlay");
  receiptCnt.style.top = "-100%";
  setTimeout(() => {
    receiptCnt.style.display = "none";
  }, 300);
}

function ShowOrdersListinOrdersCnt() {
  let orderListcnt = document.getElementById("order-list-container");

  orderListcnt.innerHTML = OrderData.map(
    (order) =>
      `
            <div class="tl" onclick="generateReceipt('${order.id}')">
                                    <span>${order.id}</span>
                                    <span>${order.cName}</span>
                                    <span>${order.item.reduce((sum, d) => sum + Number(d.qty), 0)}</span>
                                    <span>₦ ${order.item.reduce((sum, c) => sum + c.tt(), 0).toLocaleString("en-US")}</span>
                                    <span><span class="payment-method">${order.pMethod}</span></span>
                                    <span>${order.time}</span>
                                </div>
    `,
  ).join("");
}
// added comma to the orderscnt, add it to the runction below, then in the receipt

function showOrdersListinDashboardCnt() {
  let orderListCnt = document.getElementById("odlistdasboard");

  orderListCnt.innerHTML = OrderData.map(
    (order) =>
      `
       <div class="tl">
                            <span>${order.id}</span>
                            <span>${order.cName}</span>
                            <span>${order.item.reduce((sum, c) => sum + Number(c.qty), 0)}</span>
                            <span>₦ ${order.item.reduce((sum, t) => sum + t.tt(), 0).toLocaleString("en-US")}</span>
                            <span><span class="payment-method">${order.pMethod}</span></span>
                            <span>${order.time}</span>
                        </div>
    `,
  ).join("");
}

ShowOrdersListinOrdersCnt();
showOrdersListinDashboardCnt();

async function receiptPDF(action, id) {
  const receipt = document.querySelector(".order-receipt");

  if (!receipt) {
    console.error("Receipt element not found.");
    return;
  }

  let printWindow = null;

  // Open the print tab immediately to avoid popup blocking.
  if (action === "print") {
    printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups in your browser.");
      return;
    }

    printWindow.document.write(`
            <html>
                <head><title>Preparing Receipt</title></head>
                <body>Preparing your receipt...</body>
            </html>
        `);

    printWindow.document.close();
  }

  try {
    if (typeof html2pdf === "undefined") {
      throw new Error("html2pdf.js is not loaded.");
    }

    // Apply PDF-only styling.
    receipt.classList.add("pdf-mode");
    // Temporarily give the receipt a definite layout width.
    receipt.style.width = "74mm";
    receipt.style.height = "auto";
    receipt.style.minHeight = "0";
    receipt.style.position = "relative";

    // Wait for fonts to finish loading.
    if (document.fonts) {
      await document.fonts.ready;
    }

    // Wait for images inside the receipt, if any.
    const images = Array.from(receipt.querySelectorAll("img"));

    await Promise.all(
      images.map((img) => {
        if (img.complete) return Promise.resolve();

        return new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        });
      }),
    );

    // Allow the browser to finish rendering the receipt.
    await new Promise((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(resolve);
      });
    });

    // Capture the receipt.
    const worker = html2pdf()
      .set({
        margin: 0,

        html2canvas: {
          scale: 1.5,
          useCORS: true,
          backgroundColor: "#ffffff",
        },

        image: {
          type: "jpeg",
          quality: 0.9,
        },

        jsPDF: {
          unit: "mm",
          orientation: "portrait",
          format: [80, 200],
        },

        pagebreak: {
          mode: [],
        },
      })
      .from(receipt);

    const canvas = await worker.toCanvas().get("canvas");
    // console.log("Receipt rect:", receipt.getBoundingClientRect());

    // console.log("Receipt parent:", receipt.parentElement);

    // console.log(
    //   "Parent height:",
    //   receipt.parentElement.getBoundingClientRect().height,
    // );

    // console.log("Receipt computed height:", getComputedStyle(receipt).height);

    // console.log("Receipt children:", receipt.children.length);
    // console.log("Receipt display:", getComputedStyle(receipt).display);
    // console.log("Receipt visibility:", getComputedStyle(receipt).visibility);
    // console.log("Receipt position:", receipt.getBoundingClientRect());
    // console.log("Receipt offset height:", receipt.offsetHeight);
    // console.log(
    //   "Overlay top:",
    //   getComputedStyle(document.getElementById("overlay")).top,
    // );
    // console.log("Receipt height:", receipt.scrollHeight);
    // console.log("Canvas height:", canvas.height);
    // console.log("Canvas width:", canvas.width);
    // console.log(
    //   "Receipt items:",
    //   receipt.querySelectorAll(".recepit-items li").length,
    // );

    // Calculate the actual receipt height.
    const pageWidth = 80;
    const margin = 3;
    const contentWidth = pageWidth - margin * 2;

    const contentHeight = (canvas.height * contentWidth) / canvas.width;

    const pageHeight = contentHeight + margin * 2;

    // Set the PDF to one continuous page.
    worker.set({
      margin: 0,

      jsPDF: {
        unit: "mm",
        orientation: "portrait",
        format: [pageWidth, pageHeight],
      },
    });

    const pdf = await worker.toPdf().get("pdf");

    // Download.
    if (action === "download") {
      pdf.save(`Order-${id}.pdf`);
    }

    // Print.
    else if (action === "print") {
      pdf.autoPrint();

      const pdfBlob = pdf.output("blob");
      const pdfURL = URL.createObjectURL(pdfBlob);

      printWindow.location.href = pdfURL;
    }
  } catch (error) {
    console.error("PDF generation error:", error);

    if (printWindow && !printWindow.closed) {
      printWindow.close();
    }

    alert("Unable to generate receipt. Check the browser console.");
  } finally {
    // Restore the original website styling.
    receipt.classList.remove("pdf-mode");

    receipt.style.width = "";
    receipt.style.height = "";
    receipt.style.minHeight = "";
    receipt.style.position = "";
  }
}

// =================PURCHASE==========================

let PurchaseData = [];

let currentPurchaseOrder = [];

function createPurchase() {
  let disName = document.getElementById("disName").value;
  let drink = document.getElementById("pur-dnk-sel").value;
  let drinkQuantity = document.getElementById("pur-dk-qty").value;

  if (!disName || !drink || !drinkQuantity) {
    alert("Fill all fields!");
    return;
  }

  if (drinkQuantity <= 0) {
    alert(`${drinkQuantity} is not a valid number!`);
    return;
  }

  //Generating ID
  let pID = "PUR-" + String(PurchaseData.length + 1).padStart(13, "0");

  currentPurchaseOrder.push({
    id: pID,
    distributorName: disName,
    date: getCurrentDate(),
    time: getCurrentTime(),
    item: [
      {
        itemID: "001",
        itemName: drink,
        amt: drinkQuantity,
      },
    ],
  });

  let addItemsbtn = document.getElementsByClassName("pdqbtn")[0];
  addItemsbtn.disabled = false;
  let disNameInput = document.getElementById("disName");
  disNameInput.disabled = true;
  let createPurchaseBtn = document.getElementById("pur-order-btn");
  createPurchaseBtn.disabled = true;
  let drinkQty = document.getElementById("pur-dk-qty");
  drinkQty.value = " ";
  let distributorNameText = document.getElementById("DisNameText");
  let purchaseIDText = document.getElementById("DisOrderIDText");
  distributorNameText.textContent = disName;
  purchaseIDText.textContent = pID;
  let confirmPurchaseBtn = document.getElementById("cpbtn");
  confirmPurchaseBtn.disabled = false;
  showCurrentPurchase();
  showTotalPurchaseAMT();
}

function additemtoCurrentPurchase() {
  let drink = document.getElementById("pur-dnk-sel").value;
  let drinkQuantity = document.getElementById("pur-dk-qty").value;
  //Generate ID
  let PID = String(currentPurchaseOrder[0].item.length + 1).padStart(3, "0");

  if (!drink || !drinkQuantity) {
    alert("Fill all fields!!");
    return;
  }

  let drinkI = currentPurchaseOrder[0].item.find((i) => i.itemName === drink);

  if (drinkI) {
    alert(`You have selected ${drink} already.`);
    return;
  }

  if (drinkQuantity <= 0) {
    alert(`${drinkQuantity} is not a valid number!`);
    return;
  }

  currentPurchaseOrder[0].item.push({
    itemID: PID,
    itemName: drink,
    amt: drinkQuantity,
  });

  let drinkQutity = document.getElementById("pur-dk-qty");
  drinkQuantity.value = " ";
  showTotalPurchaseAMT();
  showCurrentPurchase();
}

function deleteItemFromCurrentPurchase(id) {
  currentPurchaseOrder[0].item = currentPurchaseOrder[0].item.filter((p) => {
    return p.itemID !== id;
  });

  showCurrentPurchase();
  showTotalPurchaseAMT();
}

function showCurrentPurchase() {
  const listContainer = document.getElementById("currentPurcaseList");
  let items =
    currentPurchaseOrder.length > 0 ? currentPurchaseOrder[0].item : [];

  listContainer.innerHTML = items
    .map(
      (pur) =>
        `
       <div class="coc-r">
                                    <div>
                                        <h4>${pur.itemName}</h4>
                                    </div>
                                    <div>
                                        <i class="fa-solid fa-trash" onclick="deleteItemFromCurrentPurchase('${pur.itemID}')"></i>
                                        <span style="font-weight: 700; font-size: 16px !important ;">${pur.amt} Crates</span>
                                    </div>
                                </div>
  `,
    )
    .join("");
}

function showTotalPurchaseAMT() {
  let ttlText = document.getElementById("ttl-crt-amt");
  let items =
    currentPurchaseOrder.length > 0 ? currentPurchaseOrder[0].item : [];
  ttlText.textContent = `${items.reduce((sum, i) => sum + Number(i.amt), 0)} Crates`;
}

function PurchaseList() {
  let PurchaseListCnt = document.getElementById("purchase-list-container");

  PurchaseListCnt.innerHTML = PurchaseData.map(
    (pd) =>
      `
            <div class="tl" onclick="generatePurReceipt('${pd.id}')" style="grid-template-columns: 2fr 1.5fr 1fr 1fr;">
                                    <span>${pd.id}</span>
                                    <span>${pd.distributorName}</span>
                                    <span>${pd.item.reduce((sum, i) => sum + Number(i.amt), 0)}</span>
                                    <span>${pd.time}</span>
                                </div>
    `,
  ).join("");
}

function cancelPurchase() {
  currentPurchaseOrder = [];
  showTotalPurchaseAMT();
  showCurrentPurchase();
  hidePurchaseForm();
  PurchaseList();
  window.location.reload();
}

function confirmPurchase() {
  let disName = document.getElementById("disName");
  let drinkQuantity = document.getElementById("pur-dk-qty");
  let createPurBtn = document.getElementById("pur-order-btn");
  let addBtn = document.getElementsByClassName("pdqbtn")[0];
  let disNameInput = document.getElementById("disName");
  disName.value = " ";
  drinkQuantity.value = " ";
  createPurBtn.disabled = false;
  addBtn.disabled = true;
  disNameInput.disabled = false;

  //Adding drinks to the inventory
  currentPurchaseOrder[0].item.forEach((i) => {
    let Dname = DrinkData.find((dd) => dd.name == i.itemName);
    Dname.amountAvailable += Number(i.amt);
  });

  //Getting the total Crates
  let ttlPurchase = currentPurchaseOrder[0].item.reduce(
    (sum, i) => sum + Number(i.amt),
    0,
  );

  //Update SalesNum
  PurchasesCount.today[0] += ttlPurchase;
  PurchasesCount.thisWeek[0] += ttlPurchase;
  PurchasesCount.thisMonth[0] += ttlPurchase;
  PurchasesCount.thisyear[0] += ttlPurchase;
  updatePurchasedCrates();

  showInventoryItems();
  alert("Items added to Inventory!");

  PurchaseData.push(currentPurchaseOrder[0]);
  currentPurchaseOrder = [];
  showTotalPurchaseAMT();
  showCurrentPurchase();
  hidePurchaseForm();
  PurchaseList();
  CheckLowStock();
  CheckDrinks();
}

function generatePurReceipt(id) {
  const PurchasereceiptCnt = document.getElementById("pur-overlay");
  PurchasereceiptCnt.style.display = "flex";
  setTimeout(() => {
    PurchasereceiptCnt.style.top = 0;
  }, 300);

  let pur = PurchaseData.find((od) => od.id === id);

  PurchasereceiptCnt.innerHTML = `
      <div class="pur-receipt"> 
                           

                            <div class="dis-info-cnt">
                                <div>
                                    <h3>Purchase ID:</h3>
                                    <span class="oid">${pur.id}</span>
                                </div>
                                <div>
                                    <h3>Distributor name:</h3>
                                    <span>${pur.distributorName}</span>
                                </div>
                                <div>
                                    <h3>Crates Total:</h3>
                                    <span><b>${pur.item.reduce((sum, i) => sum + Number(i.amt), 0)}</b> Crates<span>
                                </div>
                                
                                <div>
                                    <h3>Purchase time:</h3>
                                    <span>${pur.time}, ${pur.date}</span>
                                </div>
                                
                            </div>
                            
                            <div class="recepit-items">
                            <h2>Purchased Drinks</h2>
                            ${pur.item
                              .map(
                                (pi) =>
                                  `
                                <li>
                                        <div>
                                        <span>${pi.itemName}</span>
                                        </div>
                                        <span>${pi.amt} Crates</span>
                                    </li>
                                `,
                              )
                              .join("")}
                            </div>

                            <div class="pur-act-btns" style="margin-top: 10px;">
                                <button  onclick="closeGeneratedPurReceipt()">
                                    <i class="fa-solid fa-xmark"></i>
                                    <span>Close</span>
                                </button>
                                
                            </div>
                        </div>  
  `;
}

function closeGeneratedPurReceipt() {
  const receiptCnt = document.getElementById("pur-overlay");
  receiptCnt.style.top = "-100%";
  setTimeout(() => {
    receiptCnt.style.display = "none";
  }, 300);
}

function showPurchaseFrom() {
  let purchaseFrom = document.getElementsByClassName(
    "generate-purchase-form",
  )[0];
  let purchaseCheckoutCnt = document.getElementById("pur-checkout-cnt");
  let makePurBtn = document.getElementById("mp-btn");
  purchaseFrom.style.display = "flex";
  purchaseCheckoutCnt.style.display = "flex";
  makePurBtn.style.display = "none";
}

function hidePurchaseForm() {
  let purchaseFrom = document.getElementsByClassName(
    "generate-purchase-form",
  )[0];
  let purchaseCheckoutCnt = document.getElementById("pur-checkout-cnt");
  let makePurBtn = document.getElementById("mp-btn");
  purchaseFrom.style.display = "none";
  purchaseCheckoutCnt.style.display = "none";
  makePurBtn.style.display = "flex";
}

function updatePurchasedCrates() {
  let PurToday = PurchasesCount.today[0];
  let PurYesterday = PurchasesCount.yesterday[0];
  let PurThisWeek = PurchasesCount.thisWeek[0];
  let PurThisMonth = PurchasesCount.thisMonth[0];
  let PurThisYear = PurchasesCount.thisyear[0];
  let PurLastWeek = PurchasesCount.lastWeek[0];
  let PurLastMonth = PurchasesCount.lastMonth[0];
  let PurLastYear = PurchasesCount.lastYear[0];

  // to calculate percentage
  let percentage;
  if (PurLastWeek === 0) {
    percentage = PurThisWeek === 0 ? "0.00%" : "N/A";
  } else {
    let difference = PurThisWeek - PurLastWeek;
    let per = (difference / PurLastWeek) * 100;
    let sign = per > 0 ? "+" : "";
    percentage = `${sign}${per.toFixed(2)}%`;
  }
  // fix the

  let perT = document.getElementById("pur-per");
  perT.textContent = percentage;
  let finThisWeek = document.getElementById("fin-pur-twk");
  let finLastWeek = document.getElementById("fin-pur-lwk");
  let finThisMonth = document.getElementById("fin-pur-tmth");
  let finLastMonth = document.getElementById("fin-pur-lmth");
  let finThisYear = document.getElementById("fin-pur-tyr");
  let finLastYear = document.getElementById("fin-pur-lyr");
  let totalpurchaseText = document.getElementById("dashcnttotalpurchasetext");
  totalpurchaseText.textContent = PurThisWeek;

  finThisWeek.textContent = `${PurThisWeek} Crates`;
  finThisMonth.textContent = `${PurThisMonth} Crates`;
  finThisYear.textContent = `${PurThisYear} Crates`;

  finLastWeek.textContent = `${PurLastWeek} Crates`;
  finLastMonth.textContent = `${PurLastMonth} Crates`;
  finLastYear.textContent = `${PurLastYear} Crates`;
}

updatePurchasedCrates();

// ========================Low Stocks functionality in the dashboard===========================
let lowDrinks = [];
function CheckLowStock() {
  lowDrinks = [];
  DrinkData.forEach((e) => {
    if (e.amountAvailable <= 10) {
      lowDrinks.push({ Drinkname: e.name, amt: e.amountAvailable });
    }
  });

  lowDrinks.forEach((ld) => {
    if (ld.amt <= 5) {
      ld.bcolor = "--tag-out-bg";
      ld.tcolor = "--tag-out-text";
    } else {
      ld.bcolor = "--tag-low-stock-bg";
      ld.tcolor = "--tag-low-stock-text";
    }
  });

  // console.log(lowDrinks);
  // return lowDrinks; // Added return in case you use this data in your UI
  showLowStock();
}

function showLowStock() {
  let lowStockcnt = document.getElementById("low-stock-card");
  if (lowDrinks.length === 0) {
    lowStockcnt.innerHTML = `<p>All drinks are high!</p>`;
  } else {
    lowStockcnt.innerHTML = lowDrinks
      .map(
        (s) =>
          `
          <div class="ls-card-cnt">
                                <span>${s.Drinkname}</span>
                                <span style="background-color: var(${s.bcolor}); color: var(${s.tcolor});">${s.amt} Crates</span>
                        </div>
  `,
      )
      .join("");
  }
}

CheckLowStock();

//===============Drinks Availability===========================
let highDrinksamt = 0;
let lowDrinksamt = 0;
let OutDrinksamt = 0;

function CheckDrinks() {
  highDrinksamt = 0;
  lowDrinksamt = 0;
  OutDrinksamt = 0;

  DrinkData.forEach((d) => {
    if (d.amountAvailable > 10) {
      highDrinksamt++;
    } else if (d.amountAvailable <= 10 && d.amountAvailable > 5) {
      lowDrinksamt++;
    } else if (d.amountAvailable <= 5) {
      OutDrinksamt++;
    }
  });

  // console.log(`High:${highDrinksamt} Low:${lowDrinksamt} Out:${OutDrinksamt}`);
  drinksChart.data.datasets[0].data = [
    highDrinksamt,
    lowDrinksamt,
    OutDrinksamt,
  ];
  drinksChart.update();

  let totalDrinks = DrinkData.length;
  document.getElementById("totaldrinksText").textContent = totalDrinks;
}

const bodyStyles = getComputedStyle(document.body);
const highColor = bodyStyles.getPropertyValue("--status-high").trim();
const lowColor = bodyStyles.getPropertyValue("--status-low").trim();
const outColor = bodyStyles.getPropertyValue("--status-out").trim();
const drinksChart = new Chart(document.getElementById("drinksChart"), {
  type: "doughnut",
  data: {
    datasets: [
      {
        data: [highDrinksamt, lowDrinksamt, OutDrinksamt],
        backgroundColor: [highColor, lowColor, outColor],
        borderWidth: 0,
        spacing: 0,
      },
    ],
    labels: ["High", "Low", "Out"],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "58%",
    plugins: {
      legend: {
        align: "center",
        position: "bottom",
        labels: { padding: 15, usePointStyle: true, pointStyle: "rectRounded" },
      },
    },
  },
});

CheckDrinks();

// =================Revenue chart===================
let RevenueChartData = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    thisWeek: [0, 0, 0, 0, 0, 0, 0],
    lastWeek: [0, 0, 0, 0, 0, 0, 0],
  },
};

const Cn = getComputedStyle(document.body);
const colr = (n) => Cn.getPropertyValue("--" + n).trim();

const revenueChart = new Chart(document.getElementById("revenueChart"), {
  type: "line",
  data: {
    labels: RevenueChartData.week.labels,
    datasets: [
      {
        label: "This week",
        data: RevenueChartData.week.thisWeek,
        borderColor: colr("chart-revenue-line-1"),
        tension: 0.45,
        pointRadius: 0,
        borderWidth: 3,
      },
      {
        label: "Last week",
        data: RevenueChartData.week.lastWeek,
        borderColor: colr("chart-revenue-line-2"),
        tension: 0.45,
        pointRadius: 0,
        borderWidth: 3,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          display: true,
          color: colr("card-revenue-muted"),
          padding: 10,
        },
      },
      y: {
        grid: { color: colr("card-revenue-line") },
        border: { display: false },
        ticks: {
          display: true,
          color: colr("card-revenue-muted"),
          padding: 10,
          callback: function (value) {
            return "₦" + value.toLocaleString();
          },
        },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ₦${context.parsed.y.toLocaleString()}`;
          },
        },
      },
      legend: {
        align: "center",
        position: "bottom",
        labels: { usePointStyle: true, pointStyle: "line", padding: 10 },
      },
    },
  },
});

// this function adds the purchase you've made to the purchase for that day
function updateRevenueChart(amount) {
  // Get today's day
  const today = new Date().getDay();

  // Convert JavaScript's day number to your chart's index
  const dayIndex = today === 0 ? 6 : today - 1;

  // Add the sales amount to today's revenue
  RevenueChartData.week.thisWeek[dayIndex] += Number(amount);
  revenueChart.update();
}

// this function resets the data for this week to zero and for last week to this week
// When you create a function that happens every week add this function!!!
// IMPORTANT!!!
function resetWeeklyRevenue() {
  RevenueChartData.week.lastWeek = [...RevenueChartData.week.thisWeek];
  RevenueChartData.week.thisWeek = [0, 0, 0, 0, 0, 0, 0];
  revenueChart.data.datasets[0].data = RevenueChartData.week.thisWeek;
  revenueChart.data.datasets[1].data = RevenueChartData.week.lastWeek;
  revenueChart.update();

  return RevenueChartData.week.thisWeek;
}

// ========================================================================================

// --------------------------Sales chart---------------------------------------------------
let SalesChartData = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    thisWeek: [0, 0, 0, 0, 0, 0, 0],
    lastWeek: [0, 0, 0, 0, 0, 0, 0],
  },
};

const SalesChart = new Chart(document.getElementById("salesChart"), {
  type: "line",
  data: {
    labels: SalesChartData.week.labels,
    datasets: [
      {
        label: "This week",
        data: SalesChartData.week.thisWeek,
        borderColor: colr("chart-revenue-line-1"),
        tension: 0.5,
        pointRadius: 0,
        borderWidth: 3,
      },
      {
        label: "Last week",
        data: SalesChartData.week.lastWeek,
        borderColor: colr("chart-revenue-line-2"),
        tension: 0.45,
        pointRadius: 0,
        borderWidth: 3,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          display: true,
          color: colr("card-revenue-muted"),
          padding: 10,
        },
      },
      y: {
        grid: { color: colr("card-revenue-line") },
        border: { display: false },
        ticks: {
          display: true,
          color: colr("card-revenue-muted"),
          padding: 10,
          callback: function (value) {
            return value + " Crates";
          },
        },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.parsed.y + " Crates"}`;
          },
        },
      },
      legend: {
        align: "center",
        position: "bottom",
        labels: { usePointStyle: true, pointStyle: "dash", padding: 10 },
      },
    },
  },
});

function updateSalesChart(amount) {
  // Get today's day
  const today = new Date().getDay();

  // Convert JavaScript's day number to your chart's index
  const dayIndex = today === 0 ? 6 : today - 1;

  // Add the sales amount to today's revenue
  SalesChartData.week.thisWeek[dayIndex] += Number(amount);
  SalesChart.update();
}

function resetWeeklySales() {
  SalesChartData.week.lastWeek = [...SalesChartData.week.thisWeek];
  SalesChartData.week.thisWeek = [0, 0, 0, 0, 0, 0, 0];
  SalesChart.data.datasets[0].data = SalesChartData.week.thisWeek;
  SalesChart.data.datasets[1].data = SalesChartData.week.lastWeek;
  SalesChart.update();

  return SalesChartData.week.thisWeek;
}

// ========================================================================================

// ----------------------Orders Chart------------------------------------------------------
let OrdersChartData = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    thisWeek: [0, 0, 0, 0, 0, 0, 0],
  },
};

const ordersPageChart = new Chart(
  document.getElementById("orders-page-chart"),
  {
    type: "line",
    data: {
      labels: OrdersChartData.week.labels,
      datasets: [
        {
          label: "This week",
          data: OrdersChartData.week.thisWeek,
          borderColor: colr("chart-revenue-line-1"),
          tension: 0.45,
          pointRadius: 0,
          borderWidth: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            display: true,
            color: colr("card-orders-text"),
            padding: 10,
          },
        },
        y: {
          grid: { color: colr("card-revenue-line") },
          border: { display: true, color: colr("card-revenue-line") },
          ticks: { display: false },
        },
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (c) => c.raw + " Orders",
          },
        },
        legend: {
          labels: {
            usePointStyle: true,
            pointStyle: "line",
            padding: 10,
            color: colr("card-orders-text"),
          },
        },
      },
    },
  },
);

function updateOrdersChart(amount) {
  // Get today's day
  const today = new Date().getDay();

  // Convert JavaScript's day number to your chart's index
  const dayIndex = today === 0 ? 6 : today - 1;

  // Add the sales amount to today's revenue
  OrdersChartData.week.thisWeek[dayIndex] += Number(amount);
  ordersPageChart.update();
}

function resetWeeklyOrders() {
  OrdersChartData.week.thisWeek = [0, 0, 0, 0, 0, 0, 0];
  ordersPageChart.data.datasets[0].data = OrdersChartData.week.thisWeek;
  ordersPageChart.update();

  return OrdersChartData.week.thisWeek;
}

// ========================================================================================

// -------------------Notes------------------------------------------
let notes = [
  {
    id: "note-0001",
    message:
      "I was just thinking about you the other day and realized it has been way too long since we last properly caught up. Life seems to move at double speed lately, and between work, daily routines, and everything else going on, weeks can easily slip by before we even notice. I wanted to drop a quick note just to say hello and see how you have been doing. On my end, things have been busy in a good way. I have been trying to find a better balance between staying on top of my responsibilities and making time to actually relax and recharge. Lately, I have been getting back into a few old hobbies and trying to spend a bit more time outdoors whenever the weather cooperates. It has definitely helped keep things feeling fresh and grounded",
    timeInfo: "30-12-2026, 11:23:17",
  },];

function showNoteinNotesCnt() {
  let notesCnt = document.getElementById("cnt-nts");

  notesCnt.innerHTML = notes
    .map(
      (n) =>
        `
  <div class="notes-content-cnt">
                        <div class="ni">
                            <span>${n.id}</span>
                            <p>${n.message}</p>
                        </div>
                        <div class="n-btns-cnt">
                            <i class="fa-solid fa-trash" onclick="deleteNote('${n.id}')"></i>
                            <span>${n.timeInfo}</span>
                        </div>
                    </div>
  `,
    )
    .join("");
}

function addNewNote() {
  let messageInput = document.getElementById("add-note-ta").value;
  let id = "note-" + String(notes.length + 1).padStart(4, 0);
  const now = new Date();
  const pad = (num) => String(num).padStart(2, "0");
  const currentTime = `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}, ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  if (!messageInput) {
    alert("fill all fields!");
    return;
  }

  notes.push({
    id: id,
    message: messageInput,
    timeInfo: currentTime,
  });

  alert("Note added.");

  let mInput = document.getElementById("add-note-ta");
  mInput.value = " ";

  showNoteinDashboardCnt();
  showNoteinNotesCnt();
}

function cancelNote() {
  let mInput = document.getElementById("add-note-ta");
  mInput.value = " ";
}

function showNoteinDashboardCnt() {
  let notesCnt = document.getElementById("notes-container");

  notesCnt.innerHTML = notes
    .map(
      (n) =>
        `
          <div class="notes-list">
                            <span>${n.timeInfo}</span>
                            <p>${n.message}</p>
                        </div>
  `,
    )
    .join("");
}

showNoteinNotesCnt();
showNoteinDashboardCnt();

function deleteNote(id) {
  notes = notes.filter((n) => {
    return n.id !== id;
  });

  alert(`Deleted note ${id}`);
  showNoteinNotesCnt();
  showNoteinDashboardCnt();
}
//==================================================================

// THIS IS THE CHECK NEW WEEK FUNCTION, THAT RUNS ONCE EVERY WEEK
// ONCE YOU ADD EBRYTING THAT NEEDS TO BE ADDED, REMOVE THIS LINE
// Checks if a new week has started and resets the weekly revenue chart data once per week.
function getCurrentWeek() {
  const date = new Date();

  // Get Monday of the current week
  const day = date.getDay();
  const difference = day === 0 ? -6 : 1 - day;

  date.setDate(date.getDate() + difference);

  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function checkForNewWeek() {
  const currentWeek = getCurrentWeek();

  const lastResetWeek = localStorage.getItem("revenueLastResetWeek");

  if (!lastResetWeek) {
    localStorage.setItem("revenueLastResetWeek", currentWeek);
    return;
  }

  if (lastResetWeek !== currentWeek) {
    // Functions to execute on a new week
    resetWeeklyRevenue();
    resetWeeklySales();
    resetWeeklyOrders();
    //reseting the orders count for the week
    OrdersCount.lastWeek[0] = OrdersCount.thisWeek[0];
    OrdersCount.thisWeek[0] = 0;
    UpdateOrdersCount();
    //reseting the sales count for the week
    SalesCount.lastWeek[0] = SalesCount.thisWeek[0];
    SalesCount.thisWeek[0] = 0;
    updateSalesCrates();
    //reseting the purchase count for the week
    PurchasesCount.lastWeek[0] = PurchasesCount.thisWeek[0];
    PurchasesCount.thisWeek[0] = 0;
    updatePurchasedCrates();
    //reseting the Revenue count for the week
    RevenueCount.lastWeek[0] = RevenueCount.thisWeek[0];
    RevenueCount.thisWeek[0] = 0;
    totalEarning();
    //reseting the Profits count for the week
    ProfitCount.lastWeek[0] = ProfitCount.thisWeek[0];
    ProfitCount.thisWeek[0] = 0;
    UpdateProfits();
    alert("New Week!!");

    // Remember that this week's reset has happened
    localStorage.setItem("revenueLastResetWeek", currentWeek);
  }
}

checkForNewWeek();

function checkForNewDay() {
  const date = new Date();

  const currentDay = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

  const lastResetDay = localStorage.getItem("lastResetDay");

  if (!lastResetDay) {
    localStorage.setItem("lastResetDay", currentDay);
    return;
  }

  if (lastResetDay !== currentDay) {
    // Functions to execute on a new day
    //resetting the date in the Dashboard
    displayDateinDashboard();
    //reseting the orders count for the day
    OrdersCount.yesterday[0] = OrdersCount.today[0];
    OrdersCount.today[0] = 0;
    UpdateOrdersCount();
    //reseting the sales count for the day
    SalesCount.yesterday[0] = SalesCount.today[0];
    SalesCount.today[0] = 0;
    updateSalesCrates();
    //reseting the purchases count for the day
    PurchasesCount.yesterday[0] = PurchasesCount.today[0];
    PurchasesCount.today[0] = 0;
    updatePurchasedCrates();
    //reseting the revenue count for the day
    RevenueCount.yesterday[0] = RevenueCount.today[0];
    RevenueCount.today[0] = 0;
    totalEarning();
    //reseting the profit count for the day
    ProfitCount.yesterday[0] = ProfitCount.today[0];
    ProfitCount.today[0] = 0;
    UpdateProfits();
    alert("New Day!!");

    localStorage.setItem("lastResetDay", currentDay);
  }
}

checkForNewDay();

function checkForNewMonth() {
  const date = new Date();

  const currentMonth = `${date.getFullYear()}-${date.getMonth() + 1}`;

  const lastResetMonth = localStorage.getItem("lastResetMonth");

  if (!lastResetMonth) {
    localStorage.setItem("lastResetMonth", currentMonth);
    return;
  }

  if (lastResetMonth !== currentMonth) {
    // Functions to execute on a new month
    //reseting the orders count for the month
    OrdersCount.lastMonth[0] = OrdersCount.thisMonth[0];
    OrdersCount.thisMonth[0] = 0;
    UpdateOrdersCount();
    //reseting the sales count for the month
    SalesCount.lastMonth[0] = SalesCount.thisMonth[0];
    SalesCount.thisMonth[0] = 0;
    updateSalesCrates();
    //reseting the orders count for the month
    PurchasesCount.lastMonth[0] = PurchasesCount.thisMonth[0];
    PurchasesCount.thisMonth[0] = 0;
    updatePurchasedCrates();
    //reseting the orders count for the month
    RevenueCount.lastMonth[0] = RevenueCount.thisMonth[0];
    RevenueCount.thisMonth[0] = 0;
    totalEarning();
    //reseting the orders count for the month
    ProfitCount.lastMonth[0] = ProfitCount.thisMonth[0];
    ProfitCount.thisMonth[0] = 0;
    UpdateProfits();
    //Resetting the customers count for the month
    CustomersCount.month[0] = 0;
    CustomersMontlyCount();
    alert("New month!!");

    localStorage.setItem("lastResetMonth", currentMonth);
  }
}

checkForNewMonth();

function checkForNewSixMonths() {
  const date = new Date();

  const currentPeriod = `${date.getFullYear()}-${date.getMonth() < 6 ? "H1" : "H2"}`;

  const lastResetPeriod = localStorage.getItem("lastResetSixMonths");

  if (!lastResetPeriod) {
    localStorage.setItem("lastResetSixMonths", currentPeriod);
    return;
  }

  if (lastResetPeriod !== currentPeriod) {
    // Functions to execute every six months

    localStorage.setItem("lastResetSixMonths", currentPeriod);
  }
}

function checkForNewYear() {
  const date = new Date();

  const currentYear = date.getFullYear().toString();

  const lastResetYear = localStorage.getItem("lastResetYear");

  if (!lastResetYear) {
    localStorage.setItem("lastResetYear", currentYear);
    return;
  }

  if (lastResetYear !== currentYear) {
    // Functions to execute on a new year
    //reseting the orders count for the year
    OrdersCount.lastYear[0] = OrdersCount.thisyear[0];
    OrdersCount.thisyear[0] = 0;
    UpdateOrdersCount();
    //reseting the orders count for the year
    SalesCount.lastYear[0] = SalesCount.thisyear[0];
    SalesCount.thisyear[0] = 0;
    updateSalesCrates();
    //reseting the orders count for the year
    PurchasesCount.lastYear[0] = PurchasesCount.thisyear[0];
    PurchasesCount.thisyear[0] = 0;
    updatePurchasedCrates();
    //reseting the orders count for the year
    RevenueCount.lastYear[0] = RevenueCount.thisyear[0];
    RevenueCount.thisyear[0] = 0;
    totalEarning();
    //reseting the orders count for the year
    ProfitCount.lastYear[0] = ProfitCount.thisyear[0];
    ProfitCount.thisyear[0] = 0;
    UpdateProfits();
    alert("New Year!!");

    localStorage.setItem("lastResetYear", currentYear);
  }
}
checkForNewYear();
// OPTIONAL, but still under CONSIDERATION!
// function checkAllDatePeriods() {
//   checkForNewDay();
//   checkForNewWeek();
//   checkForNewMonth();
//   checkForNewSixMonths();
//   checkForNewYear();
// }

// Fix the updateEarnings fuction
// For now it calculates the total amount in the order data, so if you create and order for an entire year, it'll be showing the total you've made over the year
// Fix it, so that it'll show the orders taotal for this week there, but in financial area, it should show the revenue made this year, past 6 month, past month, and past week, and today, just like the revenue chart, but no chart just text like(card) like the orders today in the orders section.
// ==================================End!===============================

// This code is for the checking passowrd. NO CODE SHOULD BE WRITTEN UNDER IT
// Manage account area
// it'll ask for passwords, so that anyone cannot just go there and look at sensitive information, like finance, customers, and orders.
const manageAccountForm = document.getElementById("signInForm");
const manageAccountFormInnerHtml = manageAccountForm.innerHTML;
let isLoggedin = false; // I made it true here so i won't have to login everytime
let UserData = [
  {
    name: "Emmanuel",
    pasword: "e",
  },
  {
    name: "Juliet",
    pasword: "j",
  },
  {
    name: "Victor",
    pasword: "v",
  },
  {
    name: "Stephen",
    pasword: "s",
  },
  {
    name: "Emmanuella",
    pasword: "e",
  },
  {
    name: "Faith",
    pasword: "g",
  },
  {
    name: "Williams",
    pasword: "w",
  },
];

// console.log(isLoggedin);
let nm;
manageAccountForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameEntry = document.getElementById("SignInInputName").value.trim();
  const passwordEntry = document.getElementById("SignInInputPassword").value;
  const message = document.getElementById("signInMessage");
  //=========
  let findName = UserData.find((u) => u.name === nameEntry);
  if (!findName) {
    message.textContent = `${nameEntry} is not a User`;
    message.style.color = "red";
    manageAccountForm.reset();
    return;
  }

  if (findName.pasword != passwordEntry) {
    message.textContent = `Incorrect password!`;
    message.style.color = "red";
    manageAccountForm.reset();
    return;
  }

  if (findName.pasword === passwordEntry) {
    message.textContent = `Signed in Successfully as ${nameEntry}`;
    message.style.color = "green";
    nm = String(findName.name);
    manageAccountForm.reset();
    setTimeout(() => {
      manageAccountForm.innerHTML = ``;
      manageAccountForm.innerHTML = `Signed In as ${nameEntry}`;
    }, 500);
    document.getElementById("logOutBtn").style.display = "inline-block";
    isLoggedin = true;
    UsernamendRole();
  }

  //==========
});

function logOut() {
  isLoggedin = false;
  UsernamendRole();
  manageAccountForm.innerHTML = manageAccountFormInnerHtml;
  document.getElementById("logOutBtn").style.display = "none";
}

const usernametext = document.getElementById("usrnm");
const UsernameTextinDashboard = document.getElementById(
  "user-name-text-dashboard",
);
const usernameRole = document.getElementById("usrle");
const purCnt = document.getElementById("purchase-orders-content");
const finCnt = document.getElementById("finance-content");
const Crcnt = document.getElementById("customer-content");
const ctcntInnerHtml = Crcnt.innerHTML;
const purCntInnerHtml = purCnt.innerHTML;
const finCntInnerHtml = finCnt.innerHTML;

function UsernamendRole() {
  if (isLoggedin) {
    usernametext.textContent = nm;
    UsernameTextinDashboard.textContent = nm;
    usernameRole.textContent = "Admin";
    purCnt.innerHTML = purCntInnerHtml;
    finCnt.innerHTML = finCntInnerHtml;
    Crcnt.innerHTML = ctcntInnerHtml;
    PURShowDrink(); //This code shows the drinks in the purchase section after logging in to prevent an error
    showCurrentPurchase(); //This code shows the current purchase items in the purchase section, to prevent an error.
    PurchaseList(); //Also this code
  } else {
    usernametext.textContent = "Guest";
    UsernameTextinDashboard.textContent = "Guest";
    usernameRole.textContent = "guest";
    finCnt.innerHTML = `<h2>Login to view this page</h2>`;
    purCnt.innerHTML = `<h2>Login to view this page</h2>`;
    Crcnt.innerHTML = `<h2>Login to view this page</h2>`;
  }
}

UsernamendRole();
