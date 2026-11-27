// DOM ELEMENTS
const accountNumberInput = document.querySelector("#accountNumber");
const barcodeInput = document.querySelector("#barcode");
const patientNameInput = document.querySelector("#patientName");
const itemSelect = document.querySelector("#itemSelect");
const quantityInput = document.querySelector("#quantity");
const submitButton = document.querySelector("#submitButton");
const statusMessage = document.querySelector("#statusMessage");
const orderHistory = document.querySelector("#orderHistory");

// Starting order number for generating references
let orderNumber = 1001;

// Stores submitted orders
let orders = [];

// stock items / availability
const stock = [
  {
    name: "Medical Bandage",
    quantity: 30,
  },
  {
    name: "Medical Adhesive Tape",
    quantity: 100,
  },
  {
    name: "Medical Cream",
    quantity: 0,
  },
  {
    name: "Sodium Chloride Solution",
    quantity: 25,
  },
  {
    name: "Lymphoedema Garment",
    quantity: 50,
  },
];

// create order reference
function generateOrderReference() {
  const reference = "RX" + orderNumber;

  orderNumber = orderNumber + 1;

  return reference;
}

// reset form after a successful order
function clearForm() {
  accountNumberInput.value = "";
  barcodeInput.value = "";
  patientNameInput.value = "";
  itemSelect.value = "";
  quantityInput.value = "";
}

// shows submitted orders
function displayOrders() {
  orderHistory.innerHTML = "";

  for (let i = 0; i < orders.length; i++) {
    const orderItem = document.createElement("li");
    orderItem.textContent =
      orders[i].reference +
      " - " +
      orders[i].patientName +
      " - " +
      orders[i].item;
    orderHistory.append(orderItem);
  }
}

// show items in the select/dropdown menu

for (let i = 0; i < stock.length; i++) {
  const option = document.createElement("option");
  option.value = stock[i].name;
  option.textContent = stock[i].name;
  itemSelect.append(option);
}

// Submit function
function submitOrder() {
  // Read form values
  const accountNumber = accountNumberInput.value;
  const barcode = barcodeInput.value;
  const patientName = patientNameInput.value;
  const item = itemSelect.value;
  const quantity = Number(quantityInput.value);

  // Validate account number
  if (!accountNumber) {
    statusMessage.textContent = "Please enter a pharmacy account number";
    return;
  }
  // Validate patient name
  if (!patientName) {
    statusMessage.textContent = "Please enter a patient name";
    return;
  }
  // Validate barcode length
  if (barcode.length !== 18) {
    statusMessage.textContent = "Invalid barcode. Must be 18 characters.";
    return;
  }
  // Validate item selection
  if (!item) {
    statusMessage.textContent = "Please select an item";
    return;
  }
  // Validate quantity
  if (quantity <= 0) {
    statusMessage.textContent = "Please enter a valid quantity";
    return;
  }

  // Find selected item in stock
  let stockItem = {};
  console.log(stock);
  for (let i = 0; i < stock.length; i++) {
    if (stock[i].name === item) {
      stockItem = stock[i];
    }
  }

  // Check stock availability
  if (stockItem.quantity < quantity) {
    statusMessage.textContent = "Insufficient stock available.";

    return;
  }

  // Reduce stock quantity
  stockItem.quantity = stockItem.quantity - quantity;

  // Create order reference
  const orderReference = generateOrderReference();

  // Store order in history
  orders.push({
    reference: orderReference,
    patientName: patientName,
    item: item,
  });

  // update order history
  displayOrders();

  // success message
  statusMessage.textContent = "Order successful. Reference: " + orderReference;

  // reset form
  clearForm();
}

// EVENT LISTENERS

submitButton.addEventListener("click", submitOrder);
