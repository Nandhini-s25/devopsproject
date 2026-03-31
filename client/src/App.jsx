import { useEffect, useState } from "react";
import ExpenseFilters from "./components/ExpenseFilters";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseCharts from "./components/ExpenseCharts";
import ExpenseList from "./components/ExpenseList";
import SummaryCards from "./components/SummaryCards";
import { useAuth } from "./context/AuthContext";
import {
  createExpense,
  deleteExpense,
  fetchExpenses,
  updateExpense,
} from "./services/expenseService";

const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  month: "",
};

function App() {
  const { token, user, logout } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  });
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [editingExpense, setEditingExpense] = useState(null);

  const loadExpenses = async (activeFilters = filters) => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchExpenses(activeFilters, token);
      setExpenses(data.expenses);
      setCategories(data.categories);
      setSummary(data.summary);
    } catch (requestError) {
      setError("Unable to connect to the backend. Please start the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadExpenses(filters);
    }
  }, [filters, token]);

  const handleFilterChange = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
  };

  const handleSubmit = async (payload) => {
    try {
      setSubmitting(true);
      setError("");

      if (editingExpense) {
        await updateExpense(editingExpense._id, payload, token);
        setEditingExpense(null);
      } else {
        await createExpense(payload, token);
      }

      await loadExpenses(filters);
    } catch (requestError) {
      setError("Unable to save the transaction. Check the entered values and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteExpense(id, token);
      if (editingExpense?._id === id) {
        setEditingExpense(null);
      }
      await loadExpenses(filters);
    } catch (requestError) {
      setError("Unable to delete the transaction right now.");
    }
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">MERN Expense Manager</p>
          <h1>Track spending, income, and your monthly balance in one place.</h1>
          <p className="hero-copy">
            A full-stack dashboard for managing personal finances with filters, transaction
            history, and real-time totals.
          </p>
        </div>
        <div className="hero-actions">
          <div className="user-pill">
            <span>Signed in as</span>
            <strong>{user?.name}</strong>
          </div>
          <button className="ghost-button" onClick={logout} type="button">
            Logout
          </button>
        </div>
      </header>

      {error && <div className="alert-banner">{error}</div>}

      <SummaryCards summary={summary} />

      <ExpenseCharts expenses={expenses} />

      <main className="content-grid">
        <div className="sidebar-stack">
          <ExpenseForm
            editingExpense={editingExpense}
            onCancelEdit={() => setEditingExpense(null)}
            onSubmit={handleSubmit}
            submitting={submitting}
          />
          <ExpenseFilters
            categories={categories}
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>

        <section>
          {loading ? (
            <section className="panel">
              <div className="empty-state">
                <h3>Loading transactions...</h3>
              </div>
            </section>
          ) : (
            <ExpenseList expenses={expenses} onDelete={handleDelete} onEdit={setEditingExpense} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
