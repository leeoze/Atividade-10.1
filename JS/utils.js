export function isValidExpense(description, value, category) {
    return description.trim() !== "" && value > 0 && category !== "";
}

export function clearForm(form) {
    form.reset();
}

export function formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
