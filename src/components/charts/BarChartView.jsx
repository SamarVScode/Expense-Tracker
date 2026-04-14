import { useMemo } from "react";
import { Bar } from "react-chartjs-2";

function getThemeColors() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  return {
    grid: isDark ? "rgba(251,146,60,0.08)" : "rgba(0,0,0,0.06)",
    tick: isDark ? "rgba(254,242,242,0.6)" : "rgba(31,41,55,0.6)",
    tooltipBg: isDark ? "rgba(20,10,10,0.95)" : "rgba(15,15,15,0.92)",
  };
}

export default function BarChartView({ expenses }) {
  const { grid, tick, tooltipBg } = getThemeColors();

  const { labels, values } = useMemo(() => {
    const byDate = {};
    expenses.forEach((e) => {
      byDate[e.date] = (byDate[e.date] || 0) + Number(e.amount || 0);
    });
    const sorted = Object.keys(byDate).sort();
    return { labels: sorted, values: sorted.map((d) => byDate[d]) };
  }, [expenses]);

  if (!labels.length) {
    return <div className="chart-empty">No data for this period</div>;
  }

  const data = {
    labels,
    datasets: [{
      label: "Daily (₹)",
      data: values,
      backgroundColor: "rgba(249,115,22,0.75)",
      borderColor: "rgba(249,115,22,1)",
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
      hoverBackgroundColor: "rgba(249,115,22,0.95)",
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 600, easing: "easeOutQuart" },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: tick, font: { size: 10, family: "'JetBrains Mono', monospace" }, maxRotation: 45 },
      },
      y: {
        grid: { color: grid },
        ticks: {
          color: tick,
          font: { size: 10, family: "'JetBrains Mono', monospace" },
          callback: (v) => "₹" + v.toLocaleString("en-IN"),
        },
        beginAtZero: true,
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: tooltipBg,
        titleColor: "#fef2f2",
        bodyColor: "#fed7aa",
        borderColor: "rgba(251,146,60,0.4)",
        borderWidth: 1,
        cornerRadius: 10,
        padding: 10,
        callbacks: { label: (ctx) => " ₹" + ctx.parsed.y.toLocaleString("en-IN", { minimumFractionDigits: 2 }) },
      },
    },
  };

  return <Bar data={data} options={options} />;
}
