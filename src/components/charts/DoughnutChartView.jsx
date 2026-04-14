import { useMemo } from "react";
import { Doughnut } from "react-chartjs-2";
import { CAT_COLOR_MAP, getCategoryMeta } from "../../constants/categories";

function getThemeColors() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  return {
    tick: isDark ? "rgba(254,242,242,0.6)" : "rgba(31,41,55,0.65)",
    tooltipBg: isDark ? "rgba(20,10,10,0.95)" : "rgba(15,15,15,0.92)",
    border: isDark ? "rgba(15,10,10,0.9)" : "rgba(255,255,255,0.95)",
  };
}

export default function DoughnutChartView({ expenses }) {
  const { tick, tooltipBg } = getThemeColors();

  const { labels, values, colors } = useMemo(() => {
    const byCat = {};
    expenses.forEach((e) => {
      const cat = e.category || "Uncategorized";
      byCat[cat] = (byCat[cat] || 0) + Number(e.amount || 0);
    });
    const sorted = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
    return {
      // Labels use only text (no emoji)
      labels: sorted.map(([k]) => getCategoryMeta(k).label),
      values: sorted.map(([, v]) => v),
      colors: sorted.map(([k]) => CAT_COLOR_MAP[k] || "#9ca3af"),
    };
  }, [expenses]);

  if (!labels.length) {
    return <div className="chart-empty">No data for this period</div>;
  }

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors.map((c) => c + "cc"),
        borderColor: colors,
        borderWidth: 2,
        hoverBackgroundColor: colors,
        hoverOffset: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 700, easing: "easeOutQuart" },
    cutout: "62%",
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          color: tick,
          boxWidth: 12,
          boxHeight: 12,
          borderRadius: 4,
          padding: 12,
          font: { size: 11, family: "'Inter', sans-serif", weight: "500" },
        },
      },
      tooltip: {
        backgroundColor: tooltipBg,
        titleColor: "#fef2f2",
        bodyColor: "#fed7aa",
        borderColor: "rgba(251,146,60,0.4)",
        borderWidth: 1,
        cornerRadius: 10,
        padding: 10,
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = Math.round((ctx.parsed / total) * 100);
            return ` ₹${ctx.parsed.toLocaleString("en-IN", { minimumFractionDigits: 2 })} (${pct}%)`;
          },
        },
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}
