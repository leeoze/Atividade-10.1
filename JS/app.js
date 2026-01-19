import { Expense, ExpenseManager } from "./classes.js";
import { isValidExpense, clearForm, formatCurrency } from "./utils.js";

const form = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const valueInput = document.getElementById("value");
const categorySelect = document.getElementById("category");
const expenseList = document.getElementById("expense-list");
const totalsList = document.getElementById("totals");

const manager = new ExpenseManager();

function renderExpenses() {
    expenseList.innerHTML = "";

    manager.getAllExpenses().map(expense => {
        const li = document.createElement("li");

        const spanDesc = document.createElement("span");
        spanDesc.textContent = expense.description;

        const spanValue = document.createElement("span");
        spanValue.textContent = formatCurrency(expense.value);

        const spanCategory = document.createElement("span");
        spanCategory.textContent = expense.category;

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Excluir item";

        btnDelete.addEventListener("click", () => {
            const confirmDelete = confirm("Deseja mesmo excluir esse item?");
            if (confirmDelete) {
                manager.removeExpense(expense.id);
                renderExpenses();
                renderTotals();
            }
        });

        li.append(spanDesc, spanValue, spanCategory, btnDelete);
        expenseList.appendChild(li);
    });
}

function renderTotals() {
    totalsList.innerHTML = "";

    const totals = manager.getTotalsByCategory();

    Object.entries(totals).map(([category, total]) => {
        const li = document.createElement("li");

        const spanCategory = document.createElement("span");
        spanCategory.textContent = category;

        const spanValue = document.createElement("span");
        spanValue.textContent = formatCurrency(total);

        li.append(spanCategory, spanValue);
        totalsList.appendChild(li);
    });
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const description = descriptionInput.value;
    const value = parseFloat(valueInput.value);
    const category = categorySelect.value;

    if (!isValidExpense(description, value, category)) {
        alert("Preencha todos os campos corretamente.");
        return;
    }

    const expense = new Expense(
        Date.now(),
        description,
        value,
        category
    );

    manager.addExpense(expense);
    renderExpenses();
    renderTotals();
    clearForm(form);
});
