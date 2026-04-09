const API = "http://localhost:5000/expenses";

// Add Expense
async function addExpense() {

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    await fetch(API + "/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            amount,
            category
        })
    });

    loadExpenses();
}

// Load Expenses
async function loadExpenses() {

    const res = await fetch(API);
    const data = await res.json();

    const list = document.getElementById("expenseList");
    list.innerHTML = "";

    let total = 0;

    data.forEach(expense => {

        total += Number(expense.amount);

        const li = document.createElement("li");

        li.innerHTML = `
            <span>
            ${expense.title} - ₹${expense.amount} (${expense.category})
            </span>

            <button onclick="deleteExpense('${expense._id}')">
            Delete
            </button>
        `;

        list.appendChild(li);
    });

    document.getElementById("totalAmount").innerText = "₹" + total;
    document.getElementById("totalCount").innerText = data.length;
}

// Delete Expense
async function deleteExpense(id) {

    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    loadExpenses();
}

loadExpenses();