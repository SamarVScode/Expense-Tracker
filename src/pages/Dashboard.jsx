import { useState, useMemo } from "react";
import { useDebounce } from "../hooks/useDebounce";
import SummaryCard from "../components/SummaryCard";
import FilterBar from "../components/FilterBar";
import ExpenseTable from "../components/ExpenseTable";
import ChartCard from "../components/ChartCard";
import BarChartView from "../components/charts/BarChartView";
import DoughnutChartView from "../components/charts/DoughnutChartView";
import LineChartView from "../components/charts/LineChartView";
import { getFilteredExpenses } from "../utils/filter";
import {
  parseISODate,
  getStartOfToday,
  getStartOfWeek,
  getStartOfMonth,
  isSameDay,
  formatCurrency,
} from "../utils/date";
import { useToast } from "../hooks/useToast";

const ChevronIcon = ({ open }) => (
  <svg
    width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
    style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6"  y1="20" x2="6"  y2="14" />
  </svg>
);

export default function Dashboard({ expenses, deleteExpense }) {
  const toast = useToast();

  // Filter state
  const [quickFilter, setQuickFilter] = useState("month");
  const [fromDate,    setFromDate]    = useState("");
  const [toDate,      setToDate]      = useState("");
  const [category,    setCategory]    = useState("");
  const [search,      setSearch]      = useState("");
  const debouncedSearch = useDebounce(search, 300);

  // Charts collapsed by default
  const [chartsOpen, setChartsOpen] = useState(false);

  // Fixed summary cards — always all-time context
  const { todaySum, weekSum, monthSum } = useMemo(() => {
    const today = getStartOfToday();
    const week  = getStartOfWeek();
    const month = getStartOfMonth();
    let ts = 0, ws = 0, ms = 0;
    expenses.forEach((e) => {
      const d   = parseISODate(e.date);
      const amt = Number(e.amount || 0);
      if (isSameDay(d, today)) ts += amt;
      if (d >= week)           ws += amt;
      if (d >= month)          ms += amt;
    });
    return { todaySum: ts, weekSum: ws, monthSum: ms };
  }, [expenses]);

  // Filtered expenses for table
  const filtered = useMemo(
    () => getFilteredExpenses(expenses, { quickFilter, fromDate, toDate, category, search: debouncedSearch }),
    [expenses, quickFilter, fromDate, toDate, category, debouncedSearch]
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      await deleteExpense(id);
      toast("Expense deleted");
    } catch {
      toast("Could not delete", "error");
    }
  };

  const barIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
  const donutIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />
    </svg>
  );
  const lineIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );

  return (
    <div className="page dashboard-page">

      {/* Summary cards */}
      <div className="summary-grid">
        <SummaryCard type="today" label="Today"      value={todaySum} delay={0}    />
        <SummaryCard type="week"  label="This Week"  value={weekSum}  delay={0.05} />
        <SummaryCard type="month" label="This Month" value={monthSum} delay={0.1} accent />
      </div>

      {/* Filter bar */}
      <FilterBar
        quickFilter={quickFilter} setQuickFilter={setQuickFilter}
        fromDate={fromDate}       setFromDate={setFromDate}
        toDate={toDate}           setToDate={setToDate}
        category={category}       setCategory={setCategory}
        search={search}           setSearch={setSearch}
        resultCount={filtered.length}
      />

      {/* Charts — collapsible, closed by default */}
      <div className="collapsible-card slide-up" style={{ "--delay": "0.12s" }}>
        <button
          className="collapsible-trigger"
          onClick={() => setChartsOpen((o) => !o)}
          aria-expanded={chartsOpen}
        >
          <div className="collapsible-trigger-left">
            <span className="collapsible-trigger-icon"><AnalyticsIcon /></span>
            <span className="collapsible-trigger-title">Charts &amp; Analytics</span>
          </div>
          <ChevronIcon open={chartsOpen} />
        </button>

        {chartsOpen && (
          <div className="collapsible-body">
            <div className="charts-grid-2">
              <ChartCard
                title="Daily Totals"
                icon={barIcon}
                expenses={expenses}
                defaultFilter="month"
                renderChart={(data) => <BarChartView expenses={data} />}
              />
              <ChartCard
                title="Category Share"
                icon={donutIcon}
                expenses={expenses}
                defaultFilter="month"
                renderChart={(data) => <DoughnutChartView expenses={data} />}
              />
            </div>
            <ChartCard
              title="Daily Spend Trend"
              icon={lineIcon}
              expenses={expenses}
              defaultFilter="month"
              renderChart={(data) => <LineChartView expenses={data} />}
            />
          </div>
        )}
      </div>

      {/* Expenses Table */}
      <div className="card slide-up" style={{ "--delay": "0.17s" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">All Expenses</h2>
            <p className="card-subtitle">
              {filtered.length} {filtered.length === 1 ? "entry" : "entries"} · Total{" "}
              <strong>
                {formatCurrency(filtered.reduce((s, e) => s + Number(e.amount || 0), 0))}
              </strong>
            </p>
          </div>
        </div>
        <ExpenseTable
          expenses={filtered}
          onDelete={handleDelete}
          showDate
          emptyMessage="No expenses match your filters."
        />
      </div>
    </div>
  );
}
