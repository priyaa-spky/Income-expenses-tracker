// Get HTML elements
const form = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");
const transactionList = document.getElementById("transaction-list");

// Get summary elements
const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");

// Load saved transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Display money in Indian Rupees
function formatMoney(value) {
    return "₹" + value.toFixed(2);
}

// Add a new transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get entered values
    const transaction = {
        id: Date.now(),
        description: description.value.trim(),
        amount: Number(amount.value),
        type: type.value,
        category: category.value,
        date: date.value
    };

    // Validate input
    if (
        transaction.description === "" ||
        transaction.amount <= 0 ||
        !Number.isFinite(transaction.amount) ||
        transaction.type === "" ||
        transaction.category === "" ||
        transaction.date === ""
    ) {
        alert("Please enter valid transaction details.");
        return;
    }

    // Add transaction
    transactions.push(transaction);

    // Save transactions
    saveTransactions();

    // Update screen
    displayTransactions();
    updateSummary();

    // Clear form
    form.reset();
});

// Save data in localStorage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = "<p>No transactions added yet.</p>";
        return;
    }

    transactions.forEach(function(item) {

        const div = document.createElement("div");

        div.className = "transaction-item";

        div.innerHTML = `
            <div>
                <strong>${escapeHTML(item.description)}</strong>
                <p>${escapeHTML(item.category)} | ${escapeHTML(item.date)}</p>
            </div>

            <div>
                <span>
                    ${item.type === "income" ? "+" : "-"}
                    ${formatMoney(item.amount)}
                </span>

                <button onclick="deleteTransaction(${item.id})">
                    Delete
                </button>
            </div>
        `;

        transactionList.appendChild(div);
    });
}

// Prevent user-entered text from being treated as HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}

// Calculate income, expenses and balance
function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(item) {

        if (item.type === "income") {
            totalIncome += item.amount;
        } else {
            totalExpense += item.amount;
        }
    });

    const balance = totalIncome - totalExpense;

    // Update HTML
    incomeDisplay.textContent = formatMoney(totalIncome);
    expenseDisplay.textContent = formatMoney(totalExpense);
    balanceDisplay.textContent = formatMoney(balance);
}

// Delete a transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function(item) {
        return item.id !== id;
    });

    saveTransactions();
    displayTransactions();
    updateSummary();
}

// Display saved data when page opens
displayTransactions();
updateSummary();

