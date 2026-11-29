// src/components/HomeDashboard.jsx
/* eslint-disable react/prop-types */
import React, { useMemo, useState, useEffect } from "react";
import {
  FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
  FaMoneyCheckAlt, FaFileAlt, FaUsers, FaUserFriends,
  FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
  FaEnvelopeOpenText, FaShieldAlt, FaClock, FaProjectDiagram,
  FaInbox, FaComments, FaTicketAlt, FaGavel, FaUser,
  FaCog, FaInfoCircle, FaGraduationCap, FaMoneyBillWave,
  FaPlaneDeparture, FaArrowRight, FaBolt, FaFire, FaBullhorn,
} from "react-icons/fa";
import { MdSpaceDashboard, MdOutlineSocialDistance, MdManageAccounts } from "react-icons/md";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { TbMoneybag } from "react-icons/tb";
import { ImProfile } from "react-icons/im";
import { usePermissionsContext } from "../context/PermissionsContext";
import { useSelector } from "react-redux";

/* Helper to compute greeting */
const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

/* A small animated stat card */
const StatCard = ({ icon, label, value, accent = "var(--primary)" }) => (
  <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-3">
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
      style={{ background: accent }}
    >
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">{label}</p>
      <p className="text-lg font-bold text-slate-800 truncate">{value}</p>
    </div>
  </div>
);

/* A large clickable section card */
const SectionCard = ({ title, subtitle, icon, items, onOpen, gradient }) => (
  <div className="rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col">
    <div
      className="px-5 py-4 flex items-center gap-3"
      style={{ background: gradient }}
    >
      <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white text-lg shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="text-white font-bold text-sm truncate">{title}</h3>
        <p className="text-white/80 text-[11px] truncate">{subtitle}</p>
      </div>
    </div>
    <div className="p-3 flex-1">
      <div className="grid grid-cols-2 gap-2">
        {items.slice(0, 6).map((it) => (
          <button
            key={it.title}
            onClick={() => onOpen(it.title)}
            className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12px] font-medium text-slate-700 hover:bg-[rgba(var(--primary-rgb),0.08)] hover:text-[var(--primary)] transition-colors text-left"
          >
            <span className="text-slate-400 shrink-0">{it.icon}</span>
            <span className="truncate">{it.title}</span>
          </button>
        ))}
      </div>
    </div>
    <button
      onClick={() => onOpen(items[0]?.title)}
      className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-[var(--primary)] flex items-center gap-1 justify-end border-t border-slate-100/60"
    >
      Explore <FaArrowRight size={10} />
    </button>
  </div>
);

/* A wide quick-actions strip */
const QuickAction = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-white/70 border border-white/60 hover:border-[var(--primary)] hover:shadow-md transition-all min-w-[88px]"
  >
    <div className="w-10 h-10 rounded-xl bg-[rgba(var(--primary-rgb),0.1)] text-[var(--primary)] flex items-center justify-center text-lg">
      {icon}
    </div>
    <span className="text-[11px] font-semibold text-slate-600 text-center leading-tight">{label}</span>
  </button>
);

export default function HomeDashboard({ onNavigate, visibleSections = [] }) {
  const user = useSelector((s) => s.auth?.user);
  const { activeView } = usePermissionsContext();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const displayName = useMemo(() => {
    const fromParts = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
    return fromParts || user?.name || user?.email?.split("@")[0] || "there";
  }, [user]);

  // Build section lookup from visibleSections (already permission-filtered)
  const byLabel = useMemo(() => {
    const map = {};
    visibleSections.forEach((s) => (map[s.label] = s.items));
    return map;
  }, [visibleSections]);

  const isEmployee = activeView === "employee";

  const statCards = [
    { icon: <FaCalendarCheck />, label: "Leave Balance", value: "12 days", accent: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
    { icon: <FaClock />, label: "This Month Attendance", value: "18 / 22", accent: "linear-gradient(135deg,#10b981,#14b8a6)" },
    { icon: <RiMoneyRupeeCircleFill />, label: "Last Payslip", value: "₹ 62,500", accent: "linear-gradient(135deg,#f59e0b,#ef4444)" },
    { icon: <FaTicketAlt />, label: "Open Tickets", value: "3", accent: "linear-gradient(135deg,#3b82f6,#06b6d4)" },
  ];

  const sectionCards = [
    {
      label: "My Workspace",
      icon: <FaUser />,
      subtitle: "Profile, attendance, leaves & more",
      gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    },
    {
      label: "My Payroll",
      icon: <TbMoneybag />,
      subtitle: "Payslips, salary & declarations",
      gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
    },
    {
      label: "Core HR",
      icon: <FaUsers />,
      subtitle: "Employees, leaves & compensation",
      gradient: "linear-gradient(135deg,#10b981,#14b8a6)",
    },
    {
      label: "Hiring",
      icon: <FaGraduationCap />,
      subtitle: "Job openings & applications",
      gradient: "linear-gradient(135deg,#3b82f6,#06b6d4)",
    },
    {
      label: "Payroll",
      icon: <FaMoneyBillWave />,
      subtitle: "Run payroll & settlements",
      gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)",
    },
    {
      label: "Projects",
      icon: <FaProjectDiagram />,
      subtitle: "Projects, teams & tickets",
      gradient: "linear-gradient(135deg,#0ea5e9,#22d3ee)",
    },
    {
      label: "Social",
      icon: <MdOutlineSocialDistance />,
      subtitle: "Posts, events & activities",
      gradient: "linear-gradient(135deg,#ec4899,#f97316)",
    },
    {
      label: "Administration",
      icon: <MdManageAccounts />,
      subtitle: "Company, roles & users",
      gradient: "linear-gradient(135deg,#475569,#1e293b)",
    },
  ];

  // Only show section cards that have visible items
  const visibleSectionCards = sectionCards.filter((c) => (byLabel[c.label] || []).length > 0);

  const quickActions = [
    { icon: <ImProfile />, label: "My Profile", target: "My Profile" },
    { icon: <FaCalendarCheck />, label: "Apply Leave", target: "Apply Leave" },
    { icon: <FaClock />, label: "Attendance", target: "Attendance" },
    { icon: <RiMoneyRupeeCircleFill />, label: "Payslips", target: "Payslips" },
    { icon: <FaInbox />, label: "Inbox", target: "Inbox" },
    { icon: <FaComments />, label: "Chat", target: "Chat" },
  ].filter((q) => {
    // keep only if target exists in any visible section
    return Object.values(byLabel).some((items) => items.some((i) => i.title === q.target));
  });

  const dateStr = now.toLocaleDateString(undefined, {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="space-y-10 pt-12">
      {/* Hero greeting */}
      <div
        className="rounded-3xl p-6 sm:p-8 text-white shadow-lg overflow-hidden relative "
        style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-hover))" }}
      >
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute -right-4 top-16 w-24 h-24 rounded-full bg-white/10" />
        <div className="relative">
          <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-1">
            {dateStr}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">
            {greeting()}, {displayName} 👋
          </h1>
          <p className="text-white/85 text-sm max-w-xl">
            {isEmployee
              ? "Here's a quick overview of your workspace, payroll, and everything happening around you."
              : "Here's your workspace overview. Jump into any module to get started."}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold">
              <FaBolt size={10} /> {activeView === "employee" ? "Employee View" : "HR View"}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold">
              <FaFire size={10} /> All systems operational
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold">
              <FaBullhorn size={10} /> Welcome back!
            </span>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Quick actions */}
      {quickActions.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
            <FaBolt size={12} className="text-[var(--primary)]" /> Quick Actions
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {quickActions.map((q) => (
              <QuickAction key={q.label} icon={q.icon} label={q.label} onClick={() => onNavigate(q.target)} />
            ))}
          </div>
        </div>
      )}

      {/* Section cards */}
      <div>
        <h2 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
          <MdSpaceDashboard size={14} className="text-[var(--primary)]" /> All Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleSectionCards.map((c) => (
            <SectionCard
              key={c.label}
              title={c.label}
              subtitle={c.subtitle}
              icon={c.icon}
              gradient={c.gradient}
              items={byLabel[c.label] || []}
              onOpen={onNavigate}
            />
          ))}
        </div>
        {visibleSectionCards.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 text-sm">
            No modules available for your role yet.
          </div>
        )}
      </div>
    </div>
  );
}