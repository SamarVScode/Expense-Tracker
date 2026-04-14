import {
  parseISODate,
  getStartOfToday,
  getStartOfWeek,
  getStartOfMonth,
} from "./date";

export function applyQuickFilter(expenses, quickFilter) {
  if (quickFilter === "all") return expenses;
  let start;
  if (quickFilter === "today") start = getStartOfToday();
  else if (quickFilter === "week")  start = getStartOfWeek();
  else if (quickFilter === "month") start = getStartOfMonth();
  if (!start) return expenses;
  return expenses.filter((e) => parseISODate(e.date) >= start);
}

export function getFilteredExpenses(expenses, { quickFilter, fromDate, toDate, category, search }) {
  let filtered = [...expenses];

  if (quickFilter !== "custom") {
    filtered = applyQuickFilter(filtered, quickFilter);
  } else {
    if (fromDate) {
      const fd = parseISODate(fromDate);
      filtered = filtered.filter((e) => parseISODate(e.date) >= fd);
    }
    if (toDate) {
      const td = parseISODate(toDate);
      td.setHours(23, 59, 59, 999);
      filtered = filtered.filter((e) => parseISODate(e.date) <= td);
    }
  }

  if (category && category !== "") {
    filtered =
      category === "Uncategorized"
        ? filtered.filter((e) => !e.category || e.category === "Uncategorized")
        : filtered.filter((e) => e.category === category);
  }

  if (search && search.trim()) {
    const s = search.trim().toLowerCase();
    filtered = filtered.filter((e) =>
      (e.name || "").toLowerCase().includes(s)
    );
  }

  return filtered;
}
