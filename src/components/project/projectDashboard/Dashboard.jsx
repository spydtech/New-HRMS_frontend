import React, { useMemo, useState } from "react";
import { Line, Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import {
  AiOutlineInbox, AiOutlineArrowUp,
} from "react-icons/ai";
import { BsEye } from "react-icons/bs";
import { FaBookmark } from "react-icons/fa";
import { MdCall, MdMessage, MdNotifications } from "react-icons/md";
import { RiProjectorFill } from "react-icons/ri";
import { FiCheck } from "react-icons/fi";
import { useTheme } from "../../../context/ThemeContext";

import profilepic from "../../../assets/project/projectDashboard/profilepic.png";
import TeamList from "./TeamList";

const hexToRgb = (hex) => {
  const h = (hex || "#0098F1").replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) || 0;
  const g = parseInt(h.slice(2, 4), 16) || 0;
  const b = parseInt(h.slice(4, 6), 16) || 0;
  return `${r}, ${g}, ${b}`;
};

const Dashboard = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";
  const primaryRgb = hexToRgb(primaryHex);

  const [items, setItems] = useState([
    { text: "New Logo Design", checked: false },
    { text: "Update Dashboard UI", checked: true },
    { text: "Fix Chart.js rendering", checked: false },
    { text: "Client Meeting Prep", checked: false },
    { text: "Review PRs", checked: false },
    { text: "Deploy to Staging", checked: false },
  ]);

  const handleChange = (index) => {
    const newItems = [...items];
    newItems[index].checked = !newItems[index].checked;
    setItems(newItems);
  };

  const cardsData = [
    { color: "from-blue-500 to-blue-400", count: 19, label: "Today's Work" },
    { color: "from-indigo-500 to-indigo-400", count: 15, label: "Today's Tasks" },
    { color: "from-teal-500 to-teal-400", count: 125, label: "Statistics" },
    { color: "from-violet-500 to-violet-400", count: 318, label: "Analytics" },
  ];

  // ─── Line chart data (theme-reactive) ───
  const lineData = useMemo(() => ({
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Work Report",
        data: [500, 1000, 750, 1500, 1200, 1800, 2200, 1700, 2000, 2300, 2100, 2500],
        fill: true,
        backgroundColor: `rgba(${primaryRgb}, 0.10)`,
        borderColor: primaryHex,
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: primaryHex,
        tension: 0.4,
      },
    ],
  }), [primaryHex, primaryRgb]);

  const lineOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#64748b", font: { size: 11 } },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        grid: { color: "#f1f5f9" },
        ticks: { color: "#64748b", font: { size: 11 }, stepSize: 500 },
        border: { display: false },
      },
    },
  }), []);

  // ─── Doughnut (theme-reactive, 4 shades of primary) ───
  const incomeData = useMemo(() => ({
    labels: ["Income"],
    datasets: [
      {
        data: [25, 25, 25, 25],
        backgroundColor: [
          primaryHex,
          `rgba(${primaryRgb}, 0.75)`,
          `rgba(${primaryRgb}, 0.50)`,
          `rgba(${primaryRgb}, 0.25)`,
        ],
        hoverBackgroundColor: [
          primaryHex,
          `rgba(${primaryRgb}, 0.75)`,
          `rgba(${primaryRgb}, 0.50)`,
          `rgba(${primaryRgb}, 0.25)`,
        ],
        borderWidth: 0,
      },
    ],
  }), [primaryHex, primaryRgb]);

  const incomeOptions = useMemo(() => ({
    cutout: "75%",
    plugins: { tooltip: { enabled: false }, legend: { display: false } },
  }), []);

  // ─── Project Table (static demo) ───
  const ProjectListTable = Array(6).fill({
    team: [profilepic, profilepic, profilepic, profilepic, profilepic],
    change: "up",
    sales: 11200,
    price: 12400,
    total: 12400,
  });

  const itemsData = [
    { icon: <AiOutlineInbox />, label: "Inbox", color: "bg-emerald-100 text-emerald-600", count: 654 },
    { icon: <BsEye />, label: "Profile Visits", color: "bg-rose-100 text-rose-600", count: 342 },
    { icon: <FaBookmark />, label: "Bookmarks", color: "bg-amber-100 text-amber-600", count: 128 },
    { icon: <MdCall />, label: "Calls", color: "bg-primary-soft text-primary", count: 890 },
    { icon: <MdMessage />, label: "Messages", color: "bg-purple-100 text-purple-600", count: 230 },
    { icon: <MdNotifications />, label: "Notifications", color: "bg-orange-100 text-orange-600", count: 45 },
    { icon: <RiProjectorFill />, label: "New Projects", color: "bg-orange-100 text-orange-600", count: 12 },
  ];

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto pb-20">

      {/* Page Header */}
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">Project · Dashboard</p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Overview</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cardsData.map((card, index) => (
          <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${card.color}`} />
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{card.label}</p>
            <div className="flex items-end gap-3 mt-2">
              <span className="text-3xl font-black text-slate-800">{card.count}</span>
              <span className="flex items-center text-xs font-bold text-emerald-500 mb-1">
                <AiOutlineArrowUp className="mr-0.5" /> 12%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Work Report */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-base font-bold text-slate-800">Work Report</h2>
          <select className="text-sm border border-slate-200 rounded-lg px-2 py-1 outline-none text-slate-600 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all">
            <option>This Year</option>
            <option>Last Year</option>
          </select>
        </div>
        <div className="h-[350px] w-full">
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>

      {/* Row: Quick Stats / Income / To-Do */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-base font-bold text-slate-800 mb-4">Quick Stats</h2>
          <div className="space-y-4">
            {itemsData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${item.color}`}>
                    {item.icon}
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                </div>
                <span className="text-sm font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Income Analysis */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col items-center justify-center relative">
          <h2 className="text-base font-bold text-slate-800 mb-1">Income Analysis</h2>
          <p className="text-xs text-emerald-600 font-semibold mb-6 bg-emerald-50 px-2 py-1 rounded-md">
            8% Higher than last month
          </p>

          <div className="relative w-48 h-48 flex items-center justify-center">
            <Doughnut data={incomeData} options={incomeOptions} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-slate-800">₹85k</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Total</span>
            </div>
          </div>
        </div>

        {/* To-Do List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-bold text-slate-800">To-Do List</h2>
            <span className="text-xs font-bold text-primary bg-primary-soft px-2 py-1 rounded-md">
              {items.filter(i => !i.checked).length} Pending
            </span>
          </div>
          <ul className="space-y-3">
            {items.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                onClick={() => handleChange(index)}
              >
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                  item.checked ? "bg-primary border-primary" : "border-slate-300 bg-white"
                }`}>
                  {item.checked && <FiCheck size={12} className="text-primary-foreground" />}
                </div>
                <span className={`text-sm ${item.checked ? "line-through text-slate-400" : "text-slate-700 font-medium"}`}>
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Row: Project Table + Sales Income */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Project List Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-base font-bold text-slate-800">Project List</h2>
            <button className="text-xs font-bold text-primary hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {["Team", "Trend", "Sales", "Price", "Total"].map((h) => (
                    <th key={h} className="py-3 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ProjectListTable.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-5">
                      <div className="flex -space-x-3">
                        {item.team.map((img, imgIdx) => (
                          <img
                            key={imgIdx}
                            src={img}
                            alt="Avatar"
                            className="w-8 h-8 rounded-full border-2 border-white shadow-sm object-cover"
                            style={{ zIndex: 10 - imgIdx }}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-5">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                        <AiOutlineArrowUp /> Up
                      </span>
                    </td>
                    <td className="py-3 px-5 text-slate-600 font-medium">{item.sales.toLocaleString()}</td>
                    <td className="py-3 px-5 text-slate-600 font-medium">{item.price.toLocaleString()}</td>
                    <td className="py-3 px-5 font-bold text-primary">{item.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sales Income */}
        <div className="bg-primary rounded-2xl shadow-lg p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full pointer-events-none"></div>

          <div>
            <h2 className="text-lg font-bold text-primary-foreground">Sales Income</h2>
            <p className="text-sm text-primary-foreground/80 mt-1">Overall performance</p>
            <p className="text-3xl font-black text-primary-foreground mt-2">₹7,000</p>
          </div>

          <div className="mt-8 flex items-end justify-between h-40 gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => {
              const heights = ["30%", "50%", "70%", "90%", "60%"];
              const opacities = ["bg-white/20", "bg-white/40", "bg-white/60", "bg-white", "bg-white/50"];
              return (
                <div
                  key={day}
                  className={`w-full ${opacities[i]} rounded-t-md relative group transition-colors ${
                    i === 3 ? "shadow-[0_0_15px_rgba(255,255,255,0.3)]" : ""
                  }`}
                  style={{ height: heights[i] }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs text-primary-foreground font-bold transition-opacity">
                    {day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Team List */}
      <div className="mt-6">
        <TeamList />
      </div>
    </div>
  );
};

export default Dashboard;