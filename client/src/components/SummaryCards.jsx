const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const cards = [
  { key: "totalIncome", label: "Total Income", accent: "income" },
  { key: "totalExpense", label: "Total Expense", accent: "expense" },
  { key: "balance", label: "Current Balance", accent: "balance" },
];

function SummaryCards({ summary }) {
  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <article className={`summary-card ${card.accent}`} key={card.key}>
          <span>{card.label}</span>
          <strong>{currency.format(summary[card.key] || 0)}</strong>
        </article>
      ))}
    </section>
  );
}

export default SummaryCards;
