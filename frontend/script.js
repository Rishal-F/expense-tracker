// handle form submission and send data to backend
const form = document.getElementById("expenseForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  await fetch("http://localhost:5000/expenses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount, category, date }),
  });

  loadExpenses();
});



// fetch all expenses from backend and display them in list and calculate total
async function loadExpenses() {
  const response = await fetch("http://localhost:5000/expenses");
  const expenses = await response.json();

  const expenseList = document.getElementById("expenseList");
  expenseList.innerHTML = "";

  let total = 0;

  expenses.forEach((expense) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${expense.category}</strong> - ₹${expense.amount} (${expense.date})
    `;
    expenseList.appendChild(li);
    total += parseFloat(expense.amount);
  });

  document.getElementById("total").textContent = total.toFixed(2);
}

// Load expenses when the page is loaded
loadExpenses();

// fetch and display all expenses from backend
async function loadExpenses() {
  const res = await fetch("http://localhost:5000/expenses");
  const data = await res.json();

  const list = document.getElementById("expenseList");
  const totalEl = document.getElementById("total");

  list.innerHTML = "";
  let total = 0;

  data.forEach(exp => {
    total += Number(exp.amount);

    const li = document.createElement("li");

    li.innerHTML = `
      ${exp.category} - ₹${exp.amount} 
      (${new Date(exp.date).toLocaleDateString()})
      <button onclick="deleteExpense('${exp._id}')">Delete</button>
    `;

    list.appendChild(li);
  });

  totalEl.innerText = total;
}
loadExpenses();

// delete expense by id
async function deleteExpense(id) {
  await fetch(`http://localhost:5000/expenses/${id}`, {
    method: "DELETE",
  });

  loadExpenses(); // refresh list
}