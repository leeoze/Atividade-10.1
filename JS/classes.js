export class Expense {
    constructor(id, description, value, category) {
        this.id = id;
        this.description = description;
        this.value = value;
        this.category = category;
    }
}

export class ExpenseManager {
    constructor() {
        this.expenses = [];
    }

    addExpense(expense) {
        this.expenses.push(expense);
    }

    removeExpense(id) {
        this.expenses = this.expenses.filter(expense => expense.id !== id);
    }

    getAllExpenses() {
        return this.expenses;
    }

    getTotalsByCategory() {
        return this.expenses.reduce((totals, expense) => {
            totals[expense.category] =
                (totals[expense.category] || 0) + expense.value;
            return totals;
        }, {});
    }
}
