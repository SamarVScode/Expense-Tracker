import { useState, useMemo } from "react";
import { todayStr } from "../utils/date";
import { CATEGORIES } from "../constants/categories";
import { useToast } from "../hooks/useToast";
import ExpenseTable from "../components/ExpenseTable";

export default function AddExpense({ expenses, addExpense, deleteExpense }) {
  const toast = useToast();

  const [name,       setName]       = useState("");
  const [amount,     setAmount]     = useState("");
  const [date,       setDate]       = useState(todayStr());
  const [category,   setCategory]   = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Last 5 recent entries across all dates
  const recentFive = useMemo(
    () => [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [expenses]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!name.trim() || !date || isNaN(amt) || amt <= 0) {
      toast("Please fill in all fields correctly", "error");
      return;
    }
    setSubmitting(true);
    try {
      await addExpense({
        name: name.trim(),
        amount: amt,
        date,
        category: category || "Uncategorized",
      });
      setName(""); setAmount(""); setDate(todayStr()); setCategory("");
      toast("Expense added");
    } catch {
      toast("Could not add expense", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      await deleteExpense(id);
      toast("Expense deleted");
    } catch {
      toast("Could not delete", "error");
    }
  };

  return (
    <div className="page add-page">

      {/* Add form card */}
      <div className="card slide-up" style={{ "--delay": "0s" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Add Expense</h2>
            <p className="card-subtitle">Log a new expense quickly</p>
          </div>
        </div>

        <form className="expense-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            {/* Description */}
            <div className="form-field slide-up" style={{ "--delay": "0.04s" }}>
              <label className="form-label" htmlFor="exp-name">Description</label>
              <input
                id="exp-name"
                className="form-input"
                type="text"
                placeholder="e.g. Coffee, Electricity bill…"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="off"
              />
            </div>

            {/* Amount */}
            <div className="form-field slide-up" style={{ "--delay": "0.07s" }}>
              <label className="form-label" htmlFor="exp-amount">Amount (₹)</label>
              <div className="input-with-prefix">
                <span className="input-prefix">₹</span>
                <input
                  id="exp-amount"
                  className="form-input has-prefix"
                  type="number"
                  placeholder="0.00"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Date */}
            <div className="form-field slide-up" style={{ "--delay": "0.10s" }}>
              <label className="form-label" htmlFor="exp-date">Date</label>
              <input
                id="exp-date"
                className="form-input"
                type="date"
                value={date}
                max={todayStr()}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            {/* Category — dropdown */}
            <div className="form-field slide-up" style={{ "--delay": "0.13s" }}>
              <label className="form-label" htmlFor="exp-category">Category</label>
              <div className="filter-select-wrap">
                <span className="filter-select-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                </span>
                <select
                  id="exp-category"
                  className="filter-select form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Uncategorized</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary slide-up"
            style={{ "--delay": "0.16s" }}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <div className="btn-spinner-sm" />
                Adding…
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5"  y1="12" x2="19" y2="12" />
                </svg>
                Add Expense
              </>
            )}
          </button>
        </form>
      </div>

      {/* Last 5 recent entries */}
      <div className="card slide-up" style={{ "--delay": "0.2s" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Recent Entries</h2>
            <p className="card-subtitle">Your last 5 expenses</p>
          </div>
        </div>
        <ExpenseTable
          expenses={recentFive}
          onDelete={handleDelete}
          showDate={false}
          emptyMessage="No expenses logged yet."
        />
      </div>
    </div>
  );
}
