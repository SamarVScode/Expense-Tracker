import { useState } from "react";
import { applyQuickFilter } from "../utils/filter";

const CHART_QUICK = [
  { id: "week",  label: "Week" },
  { id: "month", label: "Month" },
  { id: "all",   label: "All" },
];

export default function ChartCard({ title, icon, children, expenses, defaultFilter = "month", renderChart }) {
  const [chartFilter, setChartFilter] = useState(defaultFilter);

  const chartData = applyQuickFilter(expenses, chartFilter);

  return (
    <div className="chart-card slide-up">
      <div className="chart-card-header">
        <div className="chart-card-title">
          {icon && <span className="chart-card-icon">{icon}</span>}
          <span>{title}</span>
        </div>
        <div className="chart-quick-pills">
          {CHART_QUICK.map((f) => (
            <button
              key={f.id}
              className={`chart-quick-pill ${chartFilter === f.id ? "active" : ""}`}
              onClick={() => setChartFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="chart-canvas-wrap">
        {renderChart(chartData)}
      </div>
    </div>
  );
}
