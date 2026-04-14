import { useMemo } from "react";
import { Line } from "react-chartjs-2";

function getThemeColors() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  return {
    grid: isDark ? "rgba(251,146,60,0.08)" : "rgba(0,0,0,0.06)",
    tick: isDark ? "rgba(254,242,242,0.6)" : "rgba(31,41,55,0.6)",
    tooltipBg: isDark ? "rgba(20,10,10,0.95)" : "rgba(15,15,15,0.92)",
  };
}

export default function LineChartView({ expenses }) {
  const { grid, tick, tooltipBg } = getThemeColors();

  const { labels, values } = useMemo(() => {
    const ls = [];
    const vs = [];
    const byDate = {};
    const sorted = [...expenses].sort((a, b) => a.date.localeCompare(b.date));
    
    sorted.forEach((e) => {
      byDate[e.date] = (byDate[e.date] || 0) + Number(e.amount || 0);
    });
    
    Object.keys(byDate).sort().forEach((d) => {
      ls.push(d);
      vs.push(parseFloat(byDate[d].toFixed(2)));
    });
    return { labels: ls, values: vs };
  }, [expenses]);

  if (!labels.length) {
    return <div className="chart-empty">No data for this period</div>;
  }

  const data = {
    labels,
    datasets: [{
      label: "Daily (₹)",
      data: values,
      borderColor: "rgba(251,113,133,1)",
      backgroundColor: (ctx) => {
        const chart = ctx.chart;
        const { ctx: c, chartArea } = chart;
        if (!chartArea) return "rgba(251,113,133,0.15)";
        const gradient = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
        gradient.addColorStop(0, "rgba(251,113,133,0.35)");
        gradient.addColorStop(1, "rgba(251,113,133,0.01)");
        return gradient;
      },
      tension: 0.4,
      fill: true,
      pointRadius: 4,
      pointHoverRadius: 7,
      pointBackgroundColor: "#fb7185",
      pointBorderColor: "rgba(255,255,255,0.9)",
      pointBorderWidth: 2,
      borderWidth: 2.5,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 700, easing: "easeOutQuart" },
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
        borderColor: "rgba(251,113,133,0.4)",
        borderWidth: 1,
        cornerRadius: 10,
        padding: 10,
        callbacks: { label: (ctx) => " ₹" + ctx.parsed.y.toLocaleString("en-IN", { minimumFractionDigits: 2 }) },
      },
    },
  };

  return <Line data={data} options={options} />;
}
