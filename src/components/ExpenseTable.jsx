import { formatCurrency, formatDate } from "../utils/date";
import { getCategoryMeta } from "../constants/categories";
import CategoryIcon from "./CategoryIcon";

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

function EmptyIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

export default function ExpenseTable({
  expenses,
  onDelete,
  showDate = true,
  emptyMessage = "No expenses found.",
}) {
  if (!expenses.length) {
    return (
      <div className="table-empty">
        <div className="table-empty-icon">
          <EmptyIcon />
        </div>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="expense-table">
        <thead>
          <tr>
            {showDate && <th className="th-date">Date</th>}
            <th>Description</th>
            <th className="text-right">Amount</th>
            <th>Category</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp, i) => {
            const meta = getCategoryMeta(exp.category);
            return (
              <tr
                key={exp.id}
                className="expense-row slide-in-right"
                style={{ "--delay": `${i * 0.03}s` }}
              >
                {showDate && (
                  <td className="td-date">{formatDate(exp.date)}</td>
                )}
                <td className="td-name">{exp.name}</td>
                <td className="td-amount text-right">
                  {formatCurrency(exp.amount)}
                </td>
                <td className="td-category">
                  <span
                    className="cat-badge"
                    style={{ "--cat-color": meta.color }}
                  >
                    <span className="cat-badge-icon">
                      <CategoryIcon value={exp.category || "Uncategorized"} size={12} />
                    </span>
                    {meta.label}
                  </span>
                </td>
                <td className="td-action">
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(exp.id)}
                    title="Delete expense"
                    aria-label="Delete expense"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
