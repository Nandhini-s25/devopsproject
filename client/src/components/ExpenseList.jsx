const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function ExpenseList({ expenses, onDelete, onEdit }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">History</p>
          <h2>Recent transactions</h2>
        </div>
        <span className="count-badge">{expenses.length} items</span>
      </div>

      <div className="expense-list">
        {expenses.length === 0 ? (
          <div className="empty-state">
            <h3>No transactions found</h3>
            <p>Add a new income or expense to see it here.</p>
          </div>
        ) : (
          expenses.map((expense) => (
            <article className="expense-item" key={expense._id}>
              <div>
                <div className="expense-title-row">
                  <h3>{expense.title}</h3>
                  <span className={`type-pill ${expense.type}`}>{expense.type}</span>
                </div>
                <p className="expense-meta">
                  {expense.category} • {new Date(expense.date).toLocaleDateString("en-IN")}
                </p>
                {expense.notes && <p className="expense-notes">{expense.notes}</p>}
              </div>

              <div className="expense-actions">
                <strong>{currency.format(expense.amount)}</strong>
                <div>
                  <button className="ghost-button" onClick={() => onEdit(expense)} type="button">
                    Edit
                  </button>
                  <button
                    className="danger-button"
                    onClick={() => onDelete(expense._id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default ExpenseList;
