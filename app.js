let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    let data = { desc, amount, type };

    transactions.push(data);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    alert("Transaction Added!");
}
const fintechThemes = {
  "Digital Payments": "#0EA5E9",
  "InsurTech": "#10B981",
  "RegTech": "#F59E0B",
  "WealthTech": "#8B5CF6",
  "Blockchain": "#6366F1",
  "Crowdfunding": "#EC4899",
  "Financial Inclusion": "#22D3EE",
  "Personal Finance": "#4F46E5",
  "Embedded Finance": "#14B8A6"
};