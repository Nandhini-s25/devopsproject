import { useEffect, useState } from "react";

const initialState = {
  title: "",
  amount: "",
  category: "",
  type: "expense",
  date: new Date().toISOString().slice(0, 10),
  notes: "",
};

function ExpenseForm({ editingExpense, onCancelEdit, onSubmit, submitting }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        type: editingExpense.type,
        date: editingExpense.date.slice(0, 10),
        notes: editingExpense.notes || "",
      });
      return;
    }

    setForm(initialState);
  }, [editingExpense]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      amount: Number(form.amount),
    });
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Expense Entry</p>
          <h2>{editingExpense ? "Update transaction" : "Add a transaction"}</h2>
        </div>
        {editingExpense && (
          <button className="ghost-button" onClick={onCancelEdit} type="button">
            Cancel Edit
          </button>
        )}
      </div>

      <form className="expense-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Groceries"
            required
          />
        </label>

        <label>
          Amount
          <input
            min="0"
            name="amount"
            onChange={handleChange}
            step="0.01"
            type="number"
            value={form.amount}
            required
          />
        </label>

        <label>
          Category
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Food"
            required
          />
        </label>

        <label>
          Type
          <select name="type" onChange={handleChange} value={form.type}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label>
          Date
          <input name="date" onChange={handleChange} type="date" value={form.date} required />
        </label>

        <label className="full-width">
          Notes
          <textarea
            name="notes"
            onChange={handleChange}
            placeholder="Optional description"
            rows="4"
            value={form.notes}
          />
        </label>

        <button className="primary-button full-width" disabled={submitting} type="submit">
          {submitting ? "Saving..." : editingExpense ? "Update Transaction" : "Save Transaction"}
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
