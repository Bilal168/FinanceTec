let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let income = 0;
let expense = 0;

transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
});

const ctx = document.getElementById('financeChart');

new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Income', 'Expense'],
        datasets: [{
            data: [income, expense],
            backgroundColor: ['green', 'red']
        }]
    }
});