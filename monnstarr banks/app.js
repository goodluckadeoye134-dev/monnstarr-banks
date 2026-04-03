const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

// Load from localStorage (DATA PERSISTENCE)
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

/* =========================
   SAVE TO LOCAL STORAGE
========================= */
function saveToStorage(){
localStorage.setItem("transactions", JSON.stringify(transactions));
}

/* =========================
   ADD TRANSACTION
========================= */
form.addEventListener("submit", function(e){
e.preventDefault();

// FORM VALIDATION
const textValue = text.value.trim();
const amountValue = amount.value.trim();

if(textValue === "" || amountValue === ""){
alert("Please fill all fields!");
return;
}

if(isNaN(amountValue)){
alert("Amount must be a valid number!");
return;
}

const transaction = {
id: Date.now(),
text: textValue,
amount: +amountValue
};

transactions.push(transaction);

saveToStorage();
updateUI();

text.value = "";
amount.value = "";
});

/* =========================
   DELETE TRANSACTION
========================= */
function deleteTransaction(id){
transactions = transactions.filter(t => t.id !== id);
saveToStorage();
updateUI();
}

/* =========================
   CALCULATIONS (FILTER + REDUCE)
========================= */
function calculateIncome(){
return transactions
.filter(t => t.amount > 0)
.reduce((sum, t) => sum + t.amount, 0);
}

function calculateExpense(){
return transactions
.filter(t => t.amount < 0)
.reduce((sum, t) => sum + t.amount, 0);
}

function calculateBalance(){
return transactions
.reduce((sum, t) => sum + t.amount, 0);
}

/* =========================
   UPDATE UI (DOM MANIPULATION)
========================= */
function updateUI(){

// CLEAR LIST
listEl.innerHTML = "";

// RENDER TRANSACTIONS
transactions.forEach(t => {
const li = document.createElement("li");

li.innerHTML = `
<span>${t.text}</span>
<span>${t.amount}</span>
<button class="delete" onclick="deleteTransaction(${t.id})">X</button>
`;

listEl.appendChild(li);
});

// UPDATE NUMBERS (LIVE CALCULATION)
incomeEl.innerText = calculateIncome();
expenseEl.innerText = Math.abs(calculateExpense());
balanceEl.innerText = calculateBalance();
}

/* =========================
   INIT APP
========================= */
updateUI();


//*🧠 FINANCE DASHBOARD — LOGIC EXPLANATION (SIMPLE & CLEAR)
🔷 1. MAIN IDEA LOGIC

The whole system follows this rule:

“Every transaction updates the balance and is saved for future reference.”

So the system has 3 core actions:

➕ Add money (Deposit)
➖ Remove money (Withdraw)
📜 Store and display history
🔷 2. DATA LOGIC (MOST IMPORTANT)

Everything revolves around one thing:

transactions = []

This is an array that stores all money activities.

Each transaction looks like:

{
  id: "T001",
  text: "Salary",
  type: "deposit",
  amount: 5000
}
🔷 3. DEPOSIT LOGIC (MONEY IN)
Step-by-step:
User selects Deposit
Enters amount (e.g 5000)
System creates transaction:
amount = +5000
Add to transactions array
Save in localStorage
Update balance:
Balance = Balance + 5000
SIMPLE RULE:

Deposit always increases balance

🔷 4. WITHDRAW LOGIC (MONEY OUT)
Step-by-step:
User selects Withdraw
Enters amount (e.g 2000)
System creates transaction:
amount = -2000
Save to transactions array
Update balance:
Balance = Balance - 2000
SIMPLE RULE:

Withdraw always decreases balance

🔷 5. BALANCE CALCULATION LOGIC

This is the CORE of your system:

balance = 0

for each transaction:
    balance += transaction.amount
Example:
Type	Amount	Balance
Deposit	+5000	5000
Withdraw	-2000	3000
Deposit	+1000	4000
SIMPLE RULE:

Balance = Sum of all transactions

🔷 6. HISTORY PAGE LOGIC

History page does NOT create data.

It only:

Step-by-step:
Reads localStorage:
get transactions
Loops through data:
for each transaction
Displays it in a table:
Description
Type
Amount
ID
SIMPLE RULE:

History = Read-only view of saved transactions

🔷 7. LOCALSTORAGE LOGIC

This replaces a database.

How it works:
SAVE:
localStorage.setItem("transactions", JSON.stringify(transactions))
LOAD:
JSON.parse(localStorage.getItem("transactions"))
SIMPLE RULE:

LocalStorage = Browser memory that never deletes data unless cleared

🔷 8. ID GENERATION LOGIC

Each transaction gets a unique ID:

Example:

T001
T002
T003

Purpose:

Track each transaction
Avoid confusion
Show history clearly
🔷 9. UI UPDATE LOGIC

After every action:

System updates:

Balance card
Income total
Expense total
Transaction list
SIMPLE RULE:

Every change in data = instant update in UI

🔷 10. FULL SYSTEM FLOW (VERY IMPORTANT FOR EXPLANATION)

You can say this in front of people:

🔁 FULL FLOW:
User enters transaction
JavaScript captures data
Transaction is created
Stored in array
Saved in localStorage
Balance recalculated
UI updates instantly
History page reads same data
🔷 11. SIMPLE REAL-WORLD COMPARISON
System Part	Real Life Meaning
Dashboard	Bank App Home
Deposit	Cash In
Withdraw	Cash Out
LocalStorage	Bank Database
History Page	Bank Statement
🔷 12. ONE-LINE LOGIC SUMMARY (MEMORIZE THIS)

“Every transaction is stored, used to calculate balance, and displayed in history.”//*