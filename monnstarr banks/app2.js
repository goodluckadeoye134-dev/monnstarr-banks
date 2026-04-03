const form = document.getElementById("form");
const typeInput = document.getElementById("type");
const category = document.getElementById("category");
const method = document.getElementById("method");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const list = document.getElementById("list");

const incomeBtn = document.getElementById("incomeBtn");
const expenseBtn = document.getElementById("expenseBtn");

const loader = document.getElementById("loader");

/* DATA */
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

/* TXN ID */
function generateTXN(){
return "TXN-" + Math.random().toString(16).toUpperCase().slice(2,10);
}

/* GLOBAL LOADER */
function showLoader(){
loader.classList.remove("hidden");
}

function hideLoader(){
loader.classList.add("hidden");
}

/* MASTER FUNCTION */
function runWithLoader(action, delay = 900){
showLoader();

setTimeout(() => {
action();
hideLoader();
}, delay);
}

/* OPEN FORM */
function openForm(type){
form.style.display = "grid";
typeInput.value = type;

category.innerHTML = `<option value="">Select Category</option>`;

if(type === "deposit"){
category.innerHTML += `

<option value="salary">Salary</option>
<option value="bonus">Bonus</option>
<option value="transfer">Bank Transfer</option>
`;
}

if(type === "withdraw"){
category.innerHTML += `

<option value="goods">Goods</option>
<option value="card">Card Payment</option>
<option value="food">Food</option>
<option value="transport">Transport</option>
<option value="utilities">Utilities</option>
<option value="others">Others</option>
`;
}
}

/* BUTTONS (ALL WITH LOADER) */
incomeBtn.onclick = () => runWithLoader(() => openForm("deposit"));
expenseBtn.onclick = () => runWithLoader(() => openForm("withdraw"));

/* CALCULATE */
function calculate(){
let income = 0;
let expense = 0;

transactions.forEach(t => {
if(t.type === "deposit") income += Number(t.amount);
if(t.type === "withdraw") expense += Number(t.amount);
});

return {
income,
expense,
balance: income - expense
};
}

/* UI */
function updateUI(){

const {income, expense, balance} = calculate();

balanceEl.textContent = balance < 0 ? 0 : balance;
incomeEl.textContent = income;
expenseEl.textContent = expense;

list.innerHTML = "";

transactions.forEach(t => {

const isIncome = t.type === "deposit";

const li = document.createElement("li");

li.innerHTML = `

<div>
<strong>${t.text}</strong><br>
<small style="color:#8aa0b6">
${t.id} • ${t.category} • ${t.method}
</small>
</div>

<span style="color:${isIncome ? '#00d38a' : '#ffb020'}">
${isIncome ? '+' : '-'}₦${t.amount}
</span>
`;

list.appendChild(li);

});

localStorage.setItem("transactions", JSON.stringify(transactions));
}

/* SUBMIT (FULL LOADER CONTROL) */
form.addEventListener("submit", e => {
e.preventDefault();

const amt = Number(amount.value);

if(amt <= 0){
alert("Enter valid amount");
return;
}

runWithLoader(() => {

const {balance} = calculate();

if(typeInput.value === "withdraw" && amt > balance){
alert("Insufficient funds!");
return;
}

const newTransaction = {
id: generateTXN(),
text: text.value,
amount: amt,
type: typeInput.value,
category: category.value,
method: method.value,
date: new Date().toISOString()
};

transactions.push(newTransaction);

form.reset();
form.style.display = "none";

updateUI();

}, 1300);

});

updateUI();
