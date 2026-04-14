import { useState } from "react";
import { todayStr } from "../utils/date";
import { CATEGORIES } from "../constants/categories";
import CategoryIcon from "./CategoryIcon";

const QUICK_FILTERS = [
  { id: "today",  label: "Today" },
  { id: "week",   label: "This Week" },
  { id: "month",  label: "This Month" },
  { id: "all",    label: "All Time" },
  { id: "custom", label: "Custom" },
];

export default function FilterBar({
  quickFilter, setQuickFilter,
  fromDate, setFromDate,
  toDate, setToDate,
  category, setCategory,
  search, setSearch,
  resultCount,
}) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <div className="filter-bar slide-up" style={{ "--delay": "0.05s" }}>
      {/* Quick filter pills */}
      <div className="filter-quick-row">
        <div className="quick-filter-pills">
          {QUICK_FILTERS.map((f) => (
            <button
              key={f.id}
              className={`quick-pill ${quickFilter === f.id ? "active" : ""}`}
              onClick={() => setQuickFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="filter-count-badge">
          <span>{resultCount}</span>
          <span className="filter-count-label">
            {resultCount === 1 ? "result" : "results"}
          </span>
        </div>
      </div>

      {/* Custom date pickers */}
      {quickFilter === "custom" && (
        <div className="filter-custom-dates slide-up" style={{ "--delay": "0s" }}>
          <div className="filter-date-group">
            <label className="filter-label">From</label>
            <input
              type="date"
              className="filter-date-input"
              value={fromDate}
              max={toDate || todayStr()}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div className="filter-date-sep">→</div>
          <div className="filter-date-group">
            <label className="filter-label">To</label>
            <input
              type="date"
              className="filter-date-input"
              value={toDate}
              min={fromDate}
              max={todayStr()}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Category + Search */}
      <div className="filter-secondary-row">
        {/* Category select with SVG icon */}
        <div className="filter-select-wrap">
          <span className="filter-select-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
          </span>
          <select
            className="filter-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
            <option value="Uncategorized">Uncategorized</option>
          </select>
        </div>

        {/* Search */}
        <div className={`filter-search-wrap ${searchFocused ? "focused" : ""}`}>
          <span className="filter-search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="text"
            className="filter-search-input"
            placeholder="Search expenses…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          {search && (
            <button
              className="filter-search-clear"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
