
var onlineServices = ["Netflix", "Spotify", "Amazon Prime"];

var serviceListDiv = document.getElementById("serviceList");

var serviceHeading = document.createElement("p");
serviceHeading.textContent = "Online services considered for this analysis:";
serviceListDiv.appendChild(serviceHeading);

var serviceUl = document.createElement("ul");
onlineServices.forEach(function (service) {
  var li = document.createElement("li");
  li.textContent = service;
  serviceUl.appendChild(li);
});
serviceListDiv.appendChild(serviceUl);


function classifySpending(expense, subscriptions) {
  // Using arithmetic operators to compute a combined spending score
  var spendingScore = expense + (subscriptions * 100);

  if (spendingScore < 500) {
    return { score: spendingScore, level: "Low Digital Spender: Your online expenses are well controlled." };
  } else if (spendingScore >= 500 && spendingScore <= 1500) {
    return { score: spendingScore, level: "Moderate Digital Spender: Keep an eye on your subscriptions." };
  } else {
    return { score: spendingScore, level: "High Digital Spender: Consider reviewing unused subscriptions." };
  }
}


function showError(fieldId, message) {
  document.getElementById("err-" + fieldId).textContent = message;
}


function validateForm() {
  var valid = true;

  var name = document.getElementById("name").value.trim();
  if (name === "" || /[^a-zA-Z ]/.test(name)) {
    showError("name", "Enter a valid name (letters only).");
    valid = false;
  } else {
    showError("name", "");
  }

  var roll = document.getElementById("roll").value.trim();
  var rollPattern = /^[A-Z][0-9]{2,3}$/;
  if (!rollPattern.test(roll)) {
    showError("roll", "Roll number must be one uppercase letter followed by 2-3 digits (e.g. C60).");
    valid = false;
  } else {
    showError("roll", "");
  }

  var expense = Number(document.getElementById("expense").value.trim());
  if (isNaN(expense) || expense < 0 || expense > 10000) {
    showError("expense", "Enter a monthly expense between 0 and 10000.");
    valid = false;
  } else {
    showError("expense", "");
  }

  var subscriptions = Number(document.getElementById("subscriptions").value.trim());
  if (isNaN(subscriptions) || subscriptions < 0 || subscriptions > 20) {
    showError("subscriptions", "Enter a number of subscriptions between 0 and 20.");
    valid = false;
  } else {
    showError("subscriptions", "");
  }

  return {
    valid: valid,
    name: name,
    roll: roll,
    expense: expense,
    subscriptions: subscriptions
  };
}


function displayResult(data) {
  document.getElementById("resName").textContent = data.name;
  document.getElementById("resRoll").textContent = data.roll;
  document.getElementById("resExpense").textContent = data.expense;
  document.getElementById("resSubscriptions").textContent = data.subscriptions;

  var result = classifySpending(data.expense, data.subscriptions);
  document.getElementById("resScore").textContent = result.score;

  var statusEl = document.getElementById("statusMessage");
  statusEl.classList.remove("status-low", "status-moderate", "status-high");
  statusEl.textContent = result.level;

  if (result.level.indexOf("Low") === 0) {
    statusEl.classList.add("status-low");
  } else if (result.level.indexOf("Moderate") === 0) {
    statusEl.classList.add("status-moderate");
  } else {
    statusEl.classList.add("status-high");
  }

  var resServiceListEl = document.getElementById("resServiceList");
  resServiceListEl.innerHTML = "";
  onlineServices.forEach(function (service) {
    var li = document.createElement("li");
    li.textContent = service;
    resServiceListEl.appendChild(li);
  });
}


document.getElementById("expenseForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var result = validateForm();
  var statusEl = document.getElementById("formStatus");

  if (result.valid) {
    statusEl.textContent = "Form submitted successfully! Report generated below.";
    statusEl.style.color = "green";
    displayResult(result);
  } else {
    statusEl.textContent = "Please correct the errors above.";
    statusEl.style.color = "#c0392b";
  }
});

document.getElementById("resetBtn").addEventListener("click", function () {
  document.getElementById("expenseForm").reset();
  var errorFields = ["name", "roll", "expense", "subscriptions"];
  errorFields.forEach(function (field) {
    showError(field, "");
  });
  document.getElementById("formStatus").textContent = "";

  document.getElementById("resName").textContent = "-";
  document.getElementById("resRoll").textContent = "-";
  document.getElementById("resExpense").textContent = "-";
  document.getElementById("resSubscriptions").textContent = "-";
  document.getElementById("resScore").textContent = "-";

  var statusEl = document.getElementById("statusMessage");
  statusEl.textContent = "Fill the form and click \"Analyze Spending\".";
  statusEl.classList.remove("status-low", "status-moderate", "status-high");

  document.getElementById("resServiceList").innerHTML = "";
});
