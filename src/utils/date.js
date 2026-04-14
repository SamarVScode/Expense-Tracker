export function parseISODate(dateStr) {
  return new Date(dateStr + "T00:00:00");
}

export function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function getStartOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function getStartOfWeek() {
  const d = getStartOfToday();
  const day = d.getDay();
  const diff = (day + 6) % 7; // Monday start
  d.setDate(d.getDate() - diff);
  return d;
}

export function getStartOfMonth() {
  const d = getStartOfToday();
  d.setDate(1);
  return d;
}

export function isSameDay(d1, d2) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export function formatCurrency(amt) {
  return "₹" + Number(amt || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatDate(dateStr) {
  const d = parseISODate(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
