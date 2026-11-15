import React, { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useTheme } from "../../../context/ThemeContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const originalData = [
  [400, 500, 300], [600, 700, 400], [800, 600, 500],
  [1200, 800, 700], [900, 1000, 600], [1100, 900, 800],
  [1400, 1200, 1000], [1300, 1100, 900], [1200, 1300, 1100],
  [1500, 1400, 1200], [1600, 1500, 1300], [1800, 1600, 1400],
];

const normalizedData = originalData.map((monthData) => {
  const total = monthData.reduce((acc, value) => acc + value, 0);
  return monthData.map((value) => (value / total) * 2500);
});

// Convert hex → rgba with given opacity
const hexToRgba = (hex, alpha = 1) => {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || "#0098F1");
  if (!m) return `rgba(0, 152, 241, ${alpha})`;
  return `rgba(${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}, ${alpha})`;
};

const SocialStatistics = () => {
  const { theme, themes } = useTheme();
  const primary = themes[theme]?.primary || "#0098F1";

  const data = useMemo(() => ({
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ],
    datasets: [
      {
        label: "LinkedIn",
        data: normalizedData.map((m) => m[0]),
        backgroundColor: hexToRgba(primary, 1),
        stack: "Stack 0",
        borderRadius: 8,
        barThickness: 17,
      },
      {
        label: "Facebook",
        data: normalizedData.map((m) => m[1]),
        backgroundColor: hexToRgba(primary, 0.65),
        stack: "Stack 0",
        borderRadius: 8,
        barThickness: 17,
      },
      {
        label: "Instagram",
        data: normalizedData.map((m) => m[2]),
        backgroundColor: hexToRgba(primary, 0.35),
        stack: "Stack 0",
        borderRadius: 8,
        barThickness: 17,
      },
    ],
  }), [primary]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: { size: 12 },
          padding: 14,
          boxWidth: 12,
          boxHeight: 12,
          usePointStyle: true,
          pointStyle: "rectRounded",
          color: "#64748b",
        },
      },
      title: { display: false },
    },
    scales: {
      x: { stacked: true, grid: { display: false }, border: { display: false } },
      y: { stacked: true, grid: { display: false }, border: { display: false }, max: 2500 },
    },
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 my-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 bg-brand-gradient rounded-full" />
        <h2 className="text-base font-bold text-slate-900">Social Statistics</h2>
      </div>
      <div style={{ height: "320px", width: "100%" }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default SocialStatistics;