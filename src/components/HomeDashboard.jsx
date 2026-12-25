// // src/components/HomeDashboard.jsx
// /* eslint-disable react/prop-types */
// import React, { useMemo, useState, useEffect } from "react";
// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaFileAlt, FaUsers, FaUserFriends,
//   FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
//   FaEnvelopeOpenText, FaShieldAlt, FaClock, FaProjectDiagram,
//   FaInbox, FaComments, FaTicketAlt, FaGavel, FaUser,
//   FaCog, FaInfoCircle, FaGraduationCap, FaMoneyBillWave,
//   FaPlaneDeparture, FaArrowRight, FaBolt, FaFire, FaBullhorn,
// } from "react-icons/fa";
// import { MdSpaceDashboard, MdOutlineSocialDistance, MdManageAccounts } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { HiOutlineDocumentReport } from "react-icons/hi";
// import { TbMoneybag } from "react-icons/tb";
// import { ImProfile } from "react-icons/im";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import { useSelector } from "react-redux";

// /* Helper to compute greeting */
// const greeting = () => {
//   const h = new Date().getHours();
//   if (h < 12) return "Good morning";
//   if (h < 17) return "Good afternoon";
//   return "Good evening";
// };

// /* A small animated stat card */
// const StatCard = ({ icon, label, value, accent = "var(--primary)" }) => (
//   <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-3">
//     <div
//       className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
//       style={{ background: accent }}
//     >
//       {icon}
//     </div>
//     <div className="min-w-0">
//       <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">{label}</p>
//       <p className="text-lg font-bold text-slate-800 truncate">{value}</p>
//     </div>
//   </div>
// );

// /* A large clickable section card */
// const SectionCard = ({ title, subtitle, icon, items, onOpen, gradient }) => (
//   <div className="rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col">
//     <div
//       className="px-5 py-4 flex items-center gap-3"
//       style={{ background: gradient }}
//     >
//       <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white text-lg shrink-0">
//         {icon}
//       </div>
//       <div className="min-w-0">
//         <h3 className="text-white font-bold text-sm truncate">{title}</h3>
//         <p className="text-white/80 text-[11px] truncate">{subtitle}</p>
//       </div>
//     </div>
//     <div className="p-3 flex-1">
//       <div className="grid grid-cols-2 gap-2">
//         {items.slice(0, 6).map((it) => (
//           <button
//             key={it.title}
//             onClick={() => onOpen(it.title)}
//             className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12px] font-medium text-slate-700 hover:bg-[rgba(var(--primary-rgb),0.08)] hover:text-[var(--primary)] transition-colors text-left"
//           >
//             <span className="text-slate-400 shrink-0">{it.icon}</span>
//             <span className="truncate">{it.title}</span>
//           </button>
//         ))}
//       </div>
//     </div>
//     <button
//       onClick={() => onOpen(items[0]?.title)}
//       className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-[var(--primary)] flex items-center gap-1 justify-end border-t border-slate-100/60"
//     >
//       Explore <FaArrowRight size={10} />
//     </button>
//   </div>
// );

// /* A wide quick-actions strip */
// const QuickAction = ({ icon, label, onClick }) => (
//   <button
//     onClick={onClick}
//     className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-white/70 border border-white/60 hover:border-[var(--primary)] hover:shadow-md transition-all min-w-[88px]"
//   >
//     <div className="w-10 h-10 rounded-xl bg-[rgba(var(--primary-rgb),0.1)] text-[var(--primary)] flex items-center justify-center text-lg">
//       {icon}
//     </div>
//     <span className="text-[11px] font-semibold text-slate-600 text-center leading-tight">{label}</span>
//   </button>
// );

// export default function HomeDashboard({ onNavigate, visibleSections = [] }) {
//   const user = useSelector((s) => s.auth?.user);
//   const { activeView } = usePermissionsContext();
//   const [now, setNow] = useState(new Date());

//   useEffect(() => {
//     const t = setInterval(() => setNow(new Date()), 60000);
//     return () => clearInterval(t);
//   }, []);

//   const displayName = useMemo(() => {
//     const fromParts = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
//     return fromParts || user?.name || user?.email?.split("@")[0] || "there";
//   }, [user]);

//   // Build section lookup from visibleSections (already permission-filtered)
//   const byLabel = useMemo(() => {
//     const map = {};
//     visibleSections.forEach((s) => (map[s.label] = s.items));
//     return map;
//   }, [visibleSections]);

//   const isEmployee = activeView === "employee";

//   const statCards = [
//     { icon: <FaCalendarCheck />, label: "Leave Balance", value: "12 days", accent: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
//     { icon: <FaClock />, label: "This Month Attendance", value: "18 / 22", accent: "linear-gradient(135deg,#10b981,#14b8a6)" },
//     { icon: <RiMoneyRupeeCircleFill />, label: "Last Payslip", value: "₹ 62,500", accent: "linear-gradient(135deg,#f59e0b,#ef4444)" },
//     { icon: <FaTicketAlt />, label: "Open Tickets", value: "3", accent: "linear-gradient(135deg,#3b82f6,#06b6d4)" },
//   ];

//   const sectionCards = [
//     {
//       label: "My Workspace",
//       icon: <FaUser />,
//       subtitle: "Profile, attendance, leaves & more",
//       gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)",
//     },
//     {
//       label: "My Payroll",
//       icon: <TbMoneybag />,
//       subtitle: "Payslips, salary & declarations",
//       gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
//     },
//     {
//       label: "Core HR",
//       icon: <FaUsers />,
//       subtitle: "Employees, leaves & compensation",
//       gradient: "linear-gradient(135deg,#10b981,#14b8a6)",
//     },
//     {
//       label: "Hiring",
//       icon: <FaGraduationCap />,
//       subtitle: "Job openings & applications",
//       gradient: "linear-gradient(135deg,#3b82f6,#06b6d4)",
//     },
//     {
//       label: "Payroll",
//       icon: <FaMoneyBillWave />,
//       subtitle: "Run payroll & settlements",
//       gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)",
//     },
//     {
//       label: "Projects",
//       icon: <FaProjectDiagram />,
//       subtitle: "Projects, teams & tickets",
//       gradient: "linear-gradient(135deg,#0ea5e9,#22d3ee)",
//     },
//     {
//       label: "Social",
//       icon: <MdOutlineSocialDistance />,
//       subtitle: "Posts, events & activities",
//       gradient: "linear-gradient(135deg,#ec4899,#f97316)",
//     },
//     {
//       label: "Administration",
//       icon: <MdManageAccounts />,
//       subtitle: "Company, roles & users",
//       gradient: "linear-gradient(135deg,#475569,#1e293b)",
//     },
//   ];

//   // Only show section cards that have visible items
//   const visibleSectionCards = sectionCards.filter((c) => (byLabel[c.label] || []).length > 0);

//   const quickActions = [
//     { icon: <ImProfile />, label: "My Profile", target: "My Profile" },
//     { icon: <FaCalendarCheck />, label: "Apply Leave", target: "Apply Leave" },
//     { icon: <FaClock />, label: "Attendance", target: "Attendance" },
//     { icon: <RiMoneyRupeeCircleFill />, label: "Payslips", target: "Payslips" },
//     { icon: <FaInbox />, label: "Inbox", target: "Inbox" },
//     { icon: <FaComments />, label: "Chat", target: "Chat" },
//   ].filter((q) => {
//     // keep only if target exists in any visible section
//     return Object.values(byLabel).some((items) => items.some((i) => i.title === q.target));
//   });

//   const dateStr = now.toLocaleDateString(undefined, {
//     weekday: "long", year: "numeric", month: "long", day: "numeric",
//   });

//   return (
//     <div className="space-y-10 pt-12">
//       {/* Hero greeting */}
//       <div
//         className="rounded-3xl p-6 sm:p-8 text-white shadow-lg overflow-hidden relative "
//         style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-hover))" }}
//       >
//         <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
//         <div className="absolute -right-4 top-16 w-24 h-24 rounded-full bg-white/10" />
//         <div className="relative">
//           <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-1">
//             {dateStr}
//           </p>
//           <h1 className="text-2xl sm:text-3xl font-bold mb-1">
//             {greeting()}, {displayName} 👋
//           </h1>
//           <p className="text-white/85 text-sm max-w-xl">
//             {isEmployee
//               ? "Here's a quick overview of your workspace, payroll, and everything happening around you."
//               : "Here's your workspace overview. Jump into any module to get started."}
//           </p>

//           <div className="flex flex-wrap gap-2 mt-4">
//             <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold">
//               <FaBolt size={10} /> {activeView === "employee" ? "Employee View" : "HR View"}
//             </span>
//             <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold">
//               <FaFire size={10} /> All systems operational
//             </span>
//             <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold">
//               <FaBullhorn size={10} /> Welcome back!
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Stat cards */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
//         {statCards.map((s) => (
//           <StatCard key={s.label} {...s} />
//         ))}
//       </div>

//       {/* Quick actions */}
//       {quickActions.length > 0 && (
//         <div>
//           <h2 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
//             <FaBolt size={12} className="text-[var(--primary)]" /> Quick Actions
//           </h2>
//           <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
//             {quickActions.map((q) => (
//               <QuickAction key={q.label} icon={q.icon} label={q.label} onClick={() => onNavigate(q.target)} />
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Section cards */}
//       <div>
//         <h2 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
//           <MdSpaceDashboard size={14} className="text-[var(--primary)]" /> All Services
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//           {visibleSectionCards.map((c) => (
//             <SectionCard
//               key={c.label}
//               title={c.label}
//               subtitle={c.subtitle}
//               icon={c.icon}
//               gradient={c.gradient}
//               items={byLabel[c.label] || []}
//               onOpen={onNavigate}
//             />
//           ))}
//         </div>
//         {visibleSectionCards.length === 0 && (
//           <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 text-sm">
//             No modules available for your role yet.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }









// // src/components/HomeDashboard.jsx
// /* eslint-disable react/prop-types */
// import React, { useMemo, useState, useEffect } from "react";
// import {
//   FaCalendarCheck, FaUsers, FaClock, FaProjectDiagram,
//   FaInbox, FaComments, FaTicketAlt, FaUser, FaGraduationCap,
//   FaMoneyBillWave, FaArrowRight, FaBolt, FaFire, FaBullhorn,
// } from "react-icons/fa";
// import { MdSpaceDashboard, MdOutlineSocialDistance, MdManageAccounts } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { TbMoneybag } from "react-icons/tb";
// import { ImProfile } from "react-icons/im";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import { useSelector } from "react-redux";
// import {
//   leavesAPI, attendanceAPI, payrollAPI, ticketsAPI,
// } from "../services/api";

// /* ───────── helpers ───────── */
// const greeting = () => {
//   const h = new Date().getHours();
//   if (h < 12) return "Good morning";
//   if (h < 17) return "Good afternoon";
//   return "Good evening";
// };

// const num = (v) => {
//   const n = Number(v);
//   return Number.isFinite(n) ? n : 0;
// };

// const formatINR = (v) =>
//   v != null && Number.isFinite(Number(v))
//     ? `₹ ${Number(v).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`
//     : "—";

// /* Glass container utility classes (kept in one place so it’s tweakable) */
// const glass =
//   "bg-white/55 backdrop-blur-2xl border border-white/70 " +
//   "ring-1 ring-inset ring-white/40 " +
//   "shadow-[0_8px_32px_-12px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.6)]";

// /* ───────── small presentational pieces ───────── */
// const StatCard = ({ icon, label, value, accent, loading }) => {
//   if (loading) {
//     return (
//       <div className={`rounded-2xl ${glass} p-4 flex items-center gap-3`}>
//         <div className="w-10 h-10 rounded-xl bg-slate-200/70 animate-pulse shrink-0" />
//         <div className="flex-1 space-y-2 min-w-0">
//           <div className="h-2 w-16 rounded bg-slate-200/70 animate-pulse" />
//           <div className="h-4 w-20 rounded bg-slate-200/70 animate-pulse" />
//         </div>
//       </div>
//     );
//   }
//   return (
//     <div
//       className={`rounded-2xl ${glass} p-4 flex items-center gap-3 transition-all duration-300
//                   hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-16px_rgba(var(--primary-rgb),0.35)]`}
//     >
//       <div
//         className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0
//                    shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_16px_-6px_rgba(15,23,42,0.35)]"
//         style={{ background: accent }}
//       >
//         {icon}
//       </div>
//       <div className="min-w-0">
//         <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
//           {label}
//         </p>
//         <p className="text-lg font-bold text-slate-800 truncate">{value}</p>
//       </div>
//     </div>
//   );
// };

// const SectionCard = ({ title, subtitle, icon, items, onOpen, gradient }) => {
//   const hasItems = items.length > 0;
//   return (
//     <div
//       className={`group relative rounded-3xl overflow-hidden flex flex-col ${glass}
//                   transition-all duration-300 hover:-translate-y-0.5
//                   hover:shadow-[0_22px_60px_-20px_rgba(var(--primary-rgb),0.4)]
//                   hover:border-white/90`}
//     >
//       {/* gradient header */}
//       <div className="relative px-5 py-4 flex items-center gap-3" style={{ background: gradient }}>
//         <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(255,255,255,0.25),transparent_55%)]" />
//         <div className="relative w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white text-lg shrink-0 ring-1 ring-inset ring-white/30">
//           {icon}
//         </div>
//         <div className="relative min-w-0 flex-1">
//           <h3 className="text-white font-bold text-sm truncate">{title}</h3>
//           <p className="text-white/80 text-[11px] truncate">{subtitle}</p>
//         </div>
//         {hasItems && (
//           <span className="relative text-[10px] font-bold text-white/90 bg-white/20 ring-1 ring-inset ring-white/30 px-2 py-0.5 rounded-full">
//             {items.length}
//           </span>
//         )}
//       </div>

//       {/* items */}
//       <div className="p-3 flex-1">
//         <div className="grid grid-cols-2 gap-2">
//           {items.slice(0, 6).map((it) => (
//             <button
//               key={it.title}
//               onClick={() => onOpen(it.title)}
//               className="group/it flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12px] font-medium
//                          text-slate-700 hover:bg-[rgba(var(--primary-rgb),0.08)]
//                          hover:text-[var(--primary)] transition-colors text-left"
//             >
//               <span className="text-slate-400 group-hover/it:text-[var(--primary)] transition-colors shrink-0">
//                 {it.icon}
//               </span>
//               <span className="truncate">{it.title}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {hasItems && (
//         <button
//           onClick={() => onOpen(items[0].title)}
//           className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500
//                      hover:text-[var(--primary)] flex items-center gap-1 justify-end
//                      border-t border-white/60 bg-white/20 hover:bg-white/40 transition-colors"
//         >
//           Explore <FaArrowRight size={10} />
//         </button>
//       )}
//     </div>
//   );
// };

// const QuickAction = ({ icon, label, onClick }) => (
//   <button
//     onClick={onClick}
//     className={`flex flex-col items-center justify-center gap-2 p-3 rounded-2xl min-w-[88px] ${glass}
//                 hover:-translate-y-0.5 hover:border-[var(--primary)]/40
//                 hover:shadow-[0_14px_32px_-16px_rgba(var(--primary-rgb),0.5)]
//                 transition-all`}
//   >
//     <div className="relative w-10 h-10 rounded-xl bg-[rgba(var(--primary-rgb),0.12)] text-[var(--primary)] flex items-center justify-center text-lg">
//       <span className="absolute inset-0 rounded-xl bg-[radial-gradient(80%_80%_at_50%_0%,rgba(var(--primary-rgb),0.25),transparent)]" />
//       <span className="relative">{icon}</span>
//     </div>
//     <span className="text-[11px] font-semibold text-slate-600 text-center leading-tight">
//       {label}
//     </span>
//   </button>
// );

// /* ───────── main component ───────── */
// export default function HomeDashboard({ onNavigate, visibleSections = [] }) {
//   const user = useSelector((s) => s.auth?.user);
//   const { activeView } = usePermissionsContext();
//   const [now, setNow] = useState(new Date());

//   /* live stats */
//   const [stats, setStats] = useState({
//     leaveBalance: "—",
//     attendance: "—",
//     payslip: "—",
//     openTickets: "—",
//   });
//   const [statsLoading, setStatsLoading] = useState(true);

//   useEffect(() => {
//     const t = setInterval(() => setNow(new Date()), 60_000);
//     return () => clearInterval(t);
//   }, []);

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       setStatsLoading(true);
//       const results = await Promise.allSettled([
//         leavesAPI.myBalance(),
//         attendanceAPI.getAll(),
//         payrollAPI.listPayslips(),
//         ticketsAPI.stats(),
//       ]);
//       if (cancelled) return;

//       /* ── leave balance ── */
//       let leaveBalance = "—";
//       const lb = results[0];
//       if (lb.status === "fulfilled") {
//         const raw = lb.value?.data?.data ?? lb.value?.data ?? lb.value;
//         const total = Array.isArray(raw)
//           ? raw.reduce((s, x) => s + num(x?.balance ?? x?.remaining ?? x?.available), 0)
//           : num(raw?.balance ?? raw?.remaining ?? raw?.available);
//         if (total > 0) leaveBalance = `${total} days`;
//       }

//       /* ── attendance this month ── */
//       let attendance = "—";
//       const at = results[1];
//       if (at.status === "fulfilled") {
//         const list = at.value?.data?.data ?? at.value?.data ?? [];
//         if (Array.isArray(list) && list.length) {
//           const d = new Date();
//           const present = list.filter((r) => {
//             const when = new Date(r?.date ?? r?.attendance_date ?? r?.created_at ?? r?.check_in);
//             if (Number.isNaN(when.getTime())) return false;
//             const status = String(r?.status ?? "").toLowerCase();
//             const isPresent = ["present", "p", "on-time", "late", "wfh", "work_from_home"].includes(status);
//             return (
//               isPresent &&
//               when.getMonth() === d.getMonth() &&
//               when.getFullYear() === d.getFullYear()
//             );
//           }).length;
//           if (present > 0) attendance = `${present} days`;
//         }
//       }

//       /* ── last payslip ── */
//       let payslip = "—";
//       const ps = results[2];
//       if (ps.status === "fulfilled") {
//         const list = ps.value?.data?.data ?? ps.value?.data ?? [];
//         if (Array.isArray(list) && list.length) {
//           const latest = [...list].sort(
//             (a, b) =>
//               new Date(b?.created_at ?? b?.pay_date ?? 0) -
//               new Date(a?.created_at ?? a?.pay_date ?? 0)
//           )[0];
//           const amt = latest?.net_pay ?? latest?.net_salary ?? latest?.amount ?? latest?.net;
//           if (amt != null) payslip = formatINR(amt);
//         }
//       }

//       /* ── open tickets ── */
//       let openTickets = "—";
//       const tk = results[3];
//       if (tk.status === "fulfilled") {
//         const s = tk.value?.data?.data ?? tk.value?.data ?? tk.value ?? {};
//         const open =
//           num(s.open) + num(s.pending) + num(s.in_progress) + num(s.reopened);
//         if (Object.keys(s).length) openTickets = String(open);
//       }

//       setStats({ leaveBalance, attendance, payslip, openTickets });
//       setStatsLoading(false);
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const displayName = useMemo(() => {
//     const fromParts = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
//     return fromParts || user?.name || user?.email?.split("@")[0] || "there";
//   }, [user]);

//   const byLabel = useMemo(() => {
//     const map = {};
//     visibleSections.forEach((s) => (map[s.label] = s.items));
//     return map;
//   }, [visibleSections]);

//   const isEmployee = activeView === "employee";

//   const statCards = useMemo(
//     () => [
//       {
//         icon: <FaCalendarCheck />,
//         label: "Leave Balance",
//         value: stats.leaveBalance,
//         accent: "linear-gradient(135deg,#6366f1,#8b5cf6)",
//       },
//       {
//         icon: <FaClock />,
//         label: "This Month Attendance",
//         value: stats.attendance,
//         accent: "linear-gradient(135deg,#10b981,#14b8a6)",
//       },
//       {
//         icon: <RiMoneyRupeeCircleFill />,
//         label: "Last Payslip",
//         value: stats.payslip,
//         accent: "linear-gradient(135deg,#f59e0b,#ef4444)",
//       },
//       {
//         icon: <FaTicketAlt />,
//         label: "Open Tickets",
//         value: stats.openTickets,
//         accent: "linear-gradient(135deg,#3b82f6,#06b6d4)",
//       },
//     ],
//     [stats]
//   );

//   const sectionCards = [
//     { label: "My Workspace", icon: <FaUser />, subtitle: "Profile, attendance, leaves & more", gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
//     { label: "My Payroll", icon: <TbMoneybag />, subtitle: "Payslips, salary & declarations", gradient: "linear-gradient(135deg,#f59e0b,#ef4444)" },
//     { label: "Core HR", icon: <FaUsers />, subtitle: "Employees, leaves & compensation", gradient: "linear-gradient(135deg,#10b981,#14b8a6)" },
//     { label: "Hiring", icon: <FaGraduationCap />, subtitle: "Job openings & applications", gradient: "linear-gradient(135deg,#3b82f6,#06b6d4)" },
//     { label: "Payroll", icon: <FaMoneyBillWave />, subtitle: "Run payroll & settlements", gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)" },
//     { label: "Projects", icon: <FaProjectDiagram />, subtitle: "Projects, teams & tickets", gradient: "linear-gradient(135deg,#0ea5e9,#22d3ee)" },
//     { label: "Social", icon: <MdOutlineSocialDistance />, subtitle: "Posts, events & activities", gradient: "linear-gradient(135deg,#ec4899,#f97316)" },
//     { label: "Administration", icon: <MdManageAccounts />, subtitle: "Company, roles & users", gradient: "linear-gradient(135deg,#475569,#1e293b)" },
//   ];

//   const visibleSectionCards = sectionCards.filter((c) => (byLabel[c.label] || []).length > 0);

//   const quickActions = [
//     { icon: <ImProfile />, label: "My Profile", target: "My Profile" },
//     { icon: <FaCalendarCheck />, label: "Apply Leave", target: "Apply Leave" },
//     { icon: <FaClock />, label: "Attendance", target: "Attendance" },
//     { icon: <RiMoneyRupeeCircleFill />, label: "Payslips", target: "Payslips" },
//     { icon: <FaInbox />, label: "Inbox", target: "Inbox" },
//     { icon: <FaComments />, label: "Chat", target: "Chat" },
//   ].filter((q) =>
//     Object.values(byLabel).some((items) =>
//       items.some((i) => String(i.title).toLowerCase() === q.target.toLowerCase())
//     )
//   );

//   const dateStr = now.toLocaleDateString(undefined, {
//     weekday: "long", year: "numeric", month: "long", day: "numeric",
//   });

//   return (
//     <div className="space-y-10 pt-12">
//       {/* ── Hero greeting ── */}
//       <div
//         className="relative rounded-3xl p-6 sm:p-8 text-white overflow-hidden
//                    shadow-[0_24px_60px_-24px_rgba(var(--primary-rgb),0.55)]
//                    ring-1 ring-inset ring-white/15"
//         style={{
//           background:
//             "linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 60%, var(--primary) 100%)",
//         }}
//       >
//         {/* ambient orbs */}
//         <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/15 blur-3xl" />
//         <div className="pointer-events-none absolute -left-16 -bottom-24 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_100%_0%,rgba(255,255,255,0.18),transparent_55%)]" />

//         <div className="relative">
//           <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-1">
//             {dateStr}
//           </p>
//           <h1 className="text-2xl sm:text-3xl font-bold mb-1">
//             {greeting()}, {displayName} 👋
//           </h1>
//           <p className="text-white/85 text-sm max-w-xl">
//             {isEmployee
//               ? "Here's a quick overview of your workspace, payroll, and everything happening around you."
//               : "Here's your workspace overview. Jump into any module to get started."}
//           </p>

//           <div className="flex flex-wrap gap-2 mt-4">
//             <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold ring-1 ring-inset ring-white/25">
//               <FaBolt size={10} /> {isEmployee ? "Employee View" : "HR View"}
//             </span>
//             <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold ring-1 ring-inset ring-white/25">
//               <FaFire size={10} /> All systems operational
//             </span>
//             <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-semibold ring-1 ring-inset ring-white/25">
//               <FaBullhorn size={10} /> Welcome back!
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* ── Stat cards ── */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
//         {statCards.map((s) => (
//           <StatCard key={s.label} {...s} loading={statsLoading} />
//         ))}
//       </div>

//       {/* ── Quick actions ── */}
//       {quickActions.length > 0 && (
//         <div>
//           <h2 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
//             <FaBolt size={12} className="text-[var(--primary)]" /> Quick Actions
//           </h2>
//           <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
//             {quickActions.map((q) => (
//               <QuickAction
//                 key={q.label}
//                 icon={q.icon}
//                 label={q.label}
//                 onClick={() => onNavigate(q.target)}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       {/* ── Section cards ── */}
//       <div>
//         <h2 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
//           <MdSpaceDashboard size={14} className="text-[var(--primary)]" /> All Services
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//           {visibleSectionCards.map((c) => (
//             <SectionCard
//               key={c.label}
//               title={c.label}
//               subtitle={c.subtitle}
//               icon={c.icon}
//               gradient={c.gradient}
//               items={byLabel[c.label] || []}
//               onOpen={onNavigate}
//             />
//           ))}
//         </div>
//         {visibleSectionCards.length === 0 && (
//           <div className={`rounded-2xl ${glass} p-10 text-center text-slate-500 text-sm`}>
//             No modules available for your role yet.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }





// src/components/HomeDashboard.jsx
/* eslint-disable react/prop-types */
import { useMemo, useState, useEffect } from "react";
import {
  FaCalendarCheck, FaUsers, FaClock, FaProjectDiagram,
  FaInbox, FaComments, FaTicketAlt, FaUser, FaGraduationCap,
  FaMoneyBillWave, FaArrowRight, FaBolt, FaFire, FaChevronDown, FaChevronUp, FaTasks, FaSearch,
} from "react-icons/fa";
import { MdSpaceDashboard, MdOutlineSocialDistance, MdManageAccounts } from "react-icons/md";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { TbMoneybag } from "react-icons/tb";
import { ImProfile } from "react-icons/im";
import { usePermissionsContext } from "../context/PermissionsContext";
import { useSelector } from "react-redux";
import {
  leavesAPI, attendanceAPI, payrollAPI, ticketsAPI,
} from "../services/api";

/* ───────── helpers ───────── */
const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

const formatINR = (v) =>
  v != null && Number.isFinite(Number(v))
    ? `₹ ${Number(v).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`
    : "—";

/* ───────── robust response parsers ───────── */

/** Recursively unwrap axios + common API wrappers. */
const unwrap = (v, depth = 0) => {
  if (depth > 5 || v == null) return v;
  if (Array.isArray(v)) return v;
  if (typeof v !== "object") return v;
  for (const k of ["data", "payload", "result", "response", "body"]) {
    if (v[k] !== undefined && v[k] !== null) return unwrap(v[k], depth + 1);
  }
  return v;
};

/** Find the first array anywhere in the payload (preferring given keys). */
const findArray = (payload, preferredKeys = []) => {
  const u = unwrap(payload);
  if (Array.isArray(u)) return u;
  if (u && typeof u === "object") {
    for (const k of preferredKeys) if (Array.isArray(u[k])) return u[k];
    for (const k of Object.keys(u)) if (Array.isArray(u[k])) return u[k];
  }
  return [];
};

/**
 * Recursively sum leave balance. Handles:
 *  - number
 *  - [{ balance }]
 *  - { casual: { balance }, sick: { remaining } }
 *  - { data: {...} } / { balances: [...] } wrappers
 * Returns { total, found } so `0` is distinguishable from "no data".
 */
const sumLeaveBalance = (v, depth = 0) => {
  if (depth > 6 || v == null) return { total: 0, found: false };
  if (Array.isArray(v)) {
    let total = 0, found = false;
    for (const x of v) {
      const r = sumLeaveBalance(x, depth + 1);
      total += r.total;
      if (r.found) found = true;
    }
    return { total, found };
  }
  if (typeof v === "number") return { total: v, found: true };
  if (typeof v === "string" && !Number.isNaN(Number(v))) return { total: Number(v), found: true };
  if (typeof v !== "object") return { total: 0, found: false };

  if (v.balance != null || v.remaining != null || v.available != null) {
    return { total: num(v.balance ?? v.remaining ?? v.available), found: true };
  }
  for (const k of [
    "data", "payload", "result", "response",
    "balances", "leave_balances", "leave_types", "items", "rows",
  ]) {
    if (v[k] !== undefined && v[k] !== null && v[k] !== v) {
      const r = sumLeaveBalance(v[k], depth + 1);
      if (r.found) return r;
    }
  }
  // Last resort: any child object
  for (const k of Object.keys(v)) {
    const r = sumLeaveBalance(v[k], depth + 1);
    if (r.found) return r;
  }
  return { total: 0, found: false };
};

/** Sum a set of ticket-status numbers from any nested shape. */
const pickStatusCount = (payload, keys) => {
  const u = unwrap(payload);
  if (u == null) return null;
  if (typeof u === "number") return u;
  if (typeof u === "object" && !Array.isArray(u)) {
    for (const wrap of [null, "by_status", "stats", "status", "counts", "status_counts"]) {
      const target = wrap ? u[wrap] : u;
      if (target && typeof target === "object") {
        let sum = 0, found = false;
        for (const k of keys) {
          if (target[k] != null) { sum += num(target[k]); found = true; }
        }
        if (found) return sum;
      }
    }
  }
  return null;
};

/** Parse a date-only string as LOCAL midnight (avoids UTC rollback bugs). */
const parseDate = (s) => {
  if (!s) return null;
  if (typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
};

/** Attach a timeout so Promise.allSettled can't hang forever. */
const withTimeout = (p, ms = 12000) =>
  Promise.race([
    p,
    new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms)),
  ]);

const glass = "bento-cell";

/* ───────── small presentational pieces ───────── */
const StatCard = ({ icon, label, value, accent, loading }) => {
  if (loading) {
    return (
      <div className={`${glass} p-6 flex items-center gap-4`}>
        <div className="w-12 h-12 rounded-2xl bg-slate-200/70 animate-pulse shrink-0" />
        <div className="flex-1 space-y-2 min-w-0">
          <div className="h-2 w-16 rounded bg-slate-200/70 animate-pulse" />
          <div className="h-4 w-20 rounded bg-slate-200/70 animate-pulse" />
        </div>
      </div>
    );
  }
  return (
    <div
      className={`${glass} p-6 flex items-center gap-4`}
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0"
        style={{ background: accent }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
          {label}
        </p>
        <p className="text-lg font-bold text-slate-800 truncate">{value}</p>
      </div>
    </div>
  );
};

const SectionCard = ({ title, subtitle, icon, items, onOpen, accent = "blue" }) => {
  const hasItems = items.length > 0;
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? items : items.slice(0, 3);
  return (
    <div
      className={`${glass} home-service-card flex min-w-0 flex-col overflow-hidden`}
    >
      <div className="flex items-start gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
        <div className={`home-service-icon home-service-icon--${accent} flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base`}>
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold leading-snug text-[var(--glass-text)]">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-[var(--glass-text-muted)]">{subtitle}</p>
        </div>
        {hasItems && (
          <span className="shrink-0 text-xs font-medium text-[var(--glass-text-muted)]">
            {items.length}
          </span>
        )}
      </div>

      <div className="flex-1 px-4 py-3 sm:px-5">
        <div className="grid grid-cols-1 gap-0.5">
          {visibleItems.map((it) => (
            <button
              key={it.title}
              onClick={() => onOpen(it.title)}
              title={it.title}
              className="group/it flex min-w-0 items-center gap-2 rounded-lg px-2 py-2 text-left text-[13px] font-medium
                         text-[var(--glass-text)] hover:bg-[rgba(var(--primary-rgb),0.08)]
                         hover:text-[var(--primary)] transition-colors"
            >
              <span className="shrink-0 text-[var(--glass-text-muted)] transition-colors group-hover/it:text-[var(--primary)]">
                {it.icon}
              </span>
              <span className="min-w-0 break-words">{it.title}</span>
              <FaArrowRight size={10} className="ml-auto shrink-0 opacity-0 transition group-hover/it:opacity-100 group-focus-visible/it:opacity-100" />
            </button>
          ))}
        </div>
      </div>

      {hasItems && (
        <button
          onClick={() => items.length > 3 ? setExpanded(!expanded) : onOpen(items[0].title)}
          aria-expanded={items.length > 3 ? expanded : undefined}
          className="flex items-center justify-between gap-2 border-t border-[var(--glass-border)] px-5 py-3 text-xs font-semibold text-[var(--glass-text-muted)] transition-colors hover:text-[var(--primary)] sm:px-6"
        >
          <span>{items.length > 3 ? expanded ? "Show fewer" : `View all ${items.length} services` : "Open service"}</span>
          {items.length > 3 ? expanded ? <FaChevronUp size={10} /> : <FaChevronDown size={10} /> : <FaArrowRight size={10} />}
        </button>
      )}
    </div>
  );
};

const QuickAction = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="bento-action"
  >
    <span aria-hidden="true">{icon}</span>
    <span>{label}</span>
  </button>
);

/* ───────── main component ───────── */
export default function HomeDashboard({ onNavigate, visibleSections = [] }) {
  const user = useSelector((s) => s.auth?.user);
  const { activeView } = usePermissionsContext();
  const [now, setNow] = useState(new Date());

  const [stats, setStats] = useState({
    leaveBalance: "—",
    attendance: "—",
    payslip: "—",
    openTickets: "—",
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [serviceSearch, setServiceSearch] = useState("");

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setStatsLoading(true);
      const results = await Promise.allSettled([
        withTimeout(leavesAPI.myBalance()),
        withTimeout(attendanceAPI.getAll()),
        withTimeout(payrollAPI.listPayslips()),
        withTimeout(ticketsAPI.stats()),
      ]);
      if (cancelled) return;

      /* ── dev-only diagnostics ── */
      if (import.meta.env.DEV) {
        console.debug("[HomeDashboard] raw stats responses:", {
          leaveBalance: results[0],
          attendance: results[1],
          payslip: results[2],
          openTickets: results[3],
        });
      }

      /* ────────────────── LEAVE BALANCE ────────────────── */
      let leaveBalance = "—";
      const lb = results[0];
      if (lb.status === "fulfilled") {
        const { total, found } = sumLeaveBalance(lb.value?.data);
        if (found) leaveBalance = `${total} days`; // show 0 too, not just > 0
      } else if (import.meta.env.DEV) {
        console.warn("[HomeDashboard] leave balance failed:", lb.reason);
      }

      /* ────────────────── ATTENDANCE THIS MONTH ────────────────── */
      let attendance = "—";
      const at = results[1];
      if (at.status === "fulfilled") {
        const raw = unwrap(at.value?.data);

        // Some backends return a pre-computed number instead of an array
        if (typeof raw === "number") {
          attendance = `${raw} days`;
        } else {
          const list = findArray(at.value?.data, [
            "records", "attendance", "items", "list", "rows", "entries", "data",
          ]);
          const ref = new Date();
          const refMonth = ref.getMonth();
          const refYear = ref.getFullYear();

          const presentStatuses = new Set([
            "present", "p", "on-time", "on_time", "ontime", "late",
            "wfh", "work_from_home", "work from home", "punched in", "punched-in",
            "completed", "approved", "half_day", "half-day",
          ]);

          const present = list.filter((r) => {
            const when = parseDate(
              r?.date ?? r?.attendance_date ?? r?.check_in_date ??
              r?.day ?? r?.check_in ?? r?.check_in_time ?? r?.created_at
            );
            if (!when) return false;
            const status = String(
              r?.status ?? r?.attendance_status ?? r?.state ?? ""
            ).toLowerCase().trim().replace(/\s+/g, " ");
            return (
              presentStatuses.has(status) &&
              when.getMonth() === refMonth &&
              when.getFullYear() === refYear
            );
          }).length;

          attendance = `${present} days`; // show 0 too
        }
      } else if (import.meta.env.DEV) {
        console.warn("[HomeDashboard] attendance failed:", at.reason);
      }

      /* ────────────────── LAST PAYSLIP ────────────────── */
      let payslip = "—";
      const ps = results[2];
      if (ps.status === "fulfilled") {
        const raw = unwrap(ps.value?.data);

        // Single payslip object?
        const singleAmt =
          raw && typeof raw === "object" && !Array.isArray(raw)
            ? raw.net_pay ?? raw.net_salary ?? raw.net_amount ??
              raw.take_home ?? raw.total_net ?? raw.amount ?? raw.net
            : null;

        if (singleAmt != null) {
          payslip = formatINR(singleAmt);
        } else {
          const list = findArray(ps.value?.data, [
            "payslips", "items", "list", "rows", "records", "data",
          ]);
          if (list.length) {
            const latest = [...list].sort(
              (a, b) =>
                (parseDate(b?.created_at ?? b?.pay_date ?? b?.period_end ?? 0)?.getTime() || 0) -
                (parseDate(a?.created_at ?? a?.pay_date ?? a?.period_end ?? 0)?.getTime() || 0)
            )[0];
            const amt =
              latest?.net_pay ?? latest?.net_salary ?? latest?.net_amount ??
              latest?.take_home ?? latest?.total_net ?? latest?.amount ?? latest?.net;
            if (amt != null) payslip = formatINR(amt);
          }
        }
      } else if (import.meta.env.DEV) {
        console.warn("[HomeDashboard] payslip failed:", ps.reason);
      }

      /* ────────────────── OPEN TICKETS ────────────────── */
      let openTickets = "—";
      const tk = results[3];
      if (tk.status === "fulfilled") {
        const open = pickStatusCount(tk.value?.data, [
          "open", "pending", "in_progress", "inprogress", "in-progress",
          "reopened", "assigned",
        ]);
        if (open != null) openTickets = String(open);
      } else if (import.meta.env.DEV) {
        console.warn("[HomeDashboard] tickets failed:", tk.reason);
      }

      setStats({ leaveBalance, attendance, payslip, openTickets });
      setStatsLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const displayName = useMemo(() => {
    const fromParts = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
    return fromParts || user?.name || user?.email?.split("@")[0] || "there";
  }, [user]);

  const byLabel = useMemo(() => {
    const map = {};
    visibleSections.forEach((s) => (map[s.label] = s.items));
    return map;
  }, [visibleSections]);

  const isEmployee = activeView === "employee";
  const canManagePeople = ["super_admin", "company_admin", "admin", "hr_admin", "hr"]
    .includes(String(user?.role || "").toLowerCase().replace(/\s+/g, "_"));
  const openAssistant = () => {
    window.dispatchEvent(new CustomEvent("hrms:open-ai-assistant", {
      detail: {
        question: isEmployee
          ? "How many leaves do I have?"
          : "Show attrition by department.",
      },
    }));
  };

  const statCards = useMemo(
    () => [
      { icon: <FaCalendarCheck />, label: "Leave Balance", value: stats.leaveBalance, accent: "var(--color-sky)" },
      { icon: <FaClock />, label: "This Month Attendance", value: stats.attendance, accent: "var(--color-sky)" },
      { icon: <RiMoneyRupeeCircleFill />, label: "Last Payslip", value: stats.payslip, accent: "var(--color-sky)" },
      { icon: <FaTicketAlt />, label: "Open Tickets", value: stats.openTickets, accent: "var(--color-sky)" },
    ],
    [stats]
  );

  const sectionCards = [
    { label: "Tasks", icon: <FaTasks />, subtitle: "Assign and track individual tasks", accent: "blue" },
    { label: "My Workspace", icon: <FaUser />, subtitle: "Profile, attendance, leaves & more", accent: "teal" },
    { label: "My Payroll", icon: <TbMoneybag />, subtitle: "Payslips, salary & declarations", accent: "violet" },
    { label: "Core HR", icon: <FaUsers />, subtitle: "Employees, leaves & compensation", accent: "blue" },
    { label: "Hiring", icon: <FaGraduationCap />, subtitle: "Job openings & applications", accent: "violet" },
    { label: "Payroll", icon: <FaMoneyBillWave />, subtitle: "Run payroll & settlements", accent: "teal" },
    { label: "Projects", icon: <FaProjectDiagram />, subtitle: "Projects, teams & tickets", accent: "blue" },
    { label: "Social", icon: <MdOutlineSocialDistance />, subtitle: "Posts, events & activities", accent: "rose" },
    { label: "Administration", icon: <MdManageAccounts />, subtitle: "Company, roles & users", accent: "slate" },
    { label: "Talent & Growth", icon: <FaGraduationCap />, subtitle: "Skills, learning and performance", accent: "violet" },
    { label: "Recognition", icon: <FaBolt />, subtitle: "Recognize and appreciate colleagues", accent: "amber" },
    { label: "Reports & Accounts", icon: <FaMoneyBillWave />, subtitle: "Reports, invoices and accounts", accent: "teal" },
    { label: "Support", icon: <FaTicketAlt />, subtitle: "Tickets, assets and support", accent: "rose" },
  ];

  const visibleSectionCards = visibleSections.filter((section) => section.label !== "Overview" && section.items.length).map((section) =>
    sectionCards.find((card) => card.label === section.label) || { label: section.label, icon: <MdSpaceDashboard />, subtitle: "Explore services available to you" }
  );
  const filteredSectionCards = visibleSectionCards.filter((card) => !serviceSearch.trim() || `${card.label} ${card.subtitle} ${(byLabel[card.label] || []).map((item) => item.title).join(" ")}`.toLowerCase().includes(serviceSearch.trim().toLowerCase()));
  const searchTerm = serviceSearch.trim().toLowerCase();
  const matchingItems = (card) => {
    const items = byLabel[card.label] || [];
    if (!searchTerm || `${card.label} ${card.subtitle}`.toLowerCase().includes(searchTerm)) return items;
    return items.filter((item) => item.title.toLowerCase().includes(searchTerm));
  };

  const quickActions = [
    { icon: <ImProfile />, label: "My Profile", target: "My Profile" },
    { icon: <FaCalendarCheck />, label: "Apply Leave", target: "Apply Leave" },
    { icon: <FaClock />, label: "Attendance", target: "Attendance" },
    { icon: <RiMoneyRupeeCircleFill />, label: "Payslips", target: "Payslips" },
    { icon: <FaInbox />, label: "Inbox", target: "Inbox" },
    { icon: <FaComments />, label: "Chat", target: "Chat" },
  ].filter((q) =>
    Object.values(byLabel).some((items) =>
      items.some((i) => String(i.title).toLowerCase() === q.target.toLowerCase())
    )
  );

  const dateStr = now.toLocaleDateString(undefined, {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="mx-auto max-w-[1152px] space-y-16 pt-8">
      {/* ── Primary Bento grid ── */}
      <div className="bento-grid">
        <div
          className="bento-anchor bento-span-2 bento-row-span-2 flex flex-col justify-center"
        >
          <p className="text-[var(--glass-text-soft)] text-xs font-semibold uppercase tracking-[0.02em] mb-3">
            {dateStr}
          </p>
          <h1 className="text-2xl sm:text-[32px] leading-[1.15] tracking-[-0.02em] font-bold mb-3">
            {greeting()}, {displayName} 👋
          </h1>
          <p className="text-[var(--glass-text-muted)] text-sm leading-relaxed max-w-xl">
            {isEmployee
              ? "Here's a quick overview of your workspace, payroll, and everything happening around you."
              : "Here's your workspace overview. Jump into any module to get started."}
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/30 border border-white/40 text-[var(--glass-text)] text-xs font-medium">
              <FaBolt size={12} /> {isEmployee ? "Employee View" : "HR View"}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/30 border border-white/40 text-[var(--glass-text)] text-xs font-medium">
              <FaFire size={12} /> All systems operational
            </span>
          </div>
        </div>
        {statCards.map((s) => (
          <StatCard key={s.label} {...s} loading={statsLoading} />
        ))}
      </div>

      {/* ── Quick actions ── */}
      {quickActions.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <FaBolt size={12} className="text-[var(--primary)]" /> Quick Actions
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {quickActions.map((q) => (
              <QuickAction
                key={q.label}
                icon={q.icon}
                label={q.label}
                onClick={() => onNavigate(q.target)}
              />
            ))}
          </div>
        </div>
      )}

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900">
              <FaGraduationCap className="text-[var(--primary)]" /> People Intelligence
            </h2>
            <p className="mt-1 text-sm text-slate-500">Build skills, grow with measurable goals, and ask HR questions in plain language.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <button type="button" onClick={openAssistant} className="group rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><MdManageAccounts size={20} /></span>
            <span className="mt-3 block font-semibold text-slate-900">AI HR assistant</span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">{isEmployee ? "Ask about leave, attendance, and payslips." : "Ask workforce questions or review company HR data."}</span>
          </button>
          <button type="button" onClick={() => onNavigate("Talent & Growth")} className="group rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white"><FaGraduationCap /></span>
            <span className="mt-3 block font-semibold text-slate-900">Skills & talent marketplace</span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">Map skills, discover internal roles, and track learning interests.</span>
          </button>
          <button type="button" onClick={() => onNavigate("Performance & OKRs")} className="group rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white"><FaBolt /></span>
            <span className="mt-3 block font-semibold text-slate-900">Performance & OKRs</span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">Set objectives, update key results, and share feedback.</span>
          </button>
          {canManagePeople && (
            <button type="button" onClick={() => onNavigate("People Analytics")} className="group rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white"><FaFire /></span>
              <span className="mt-3 block font-semibold text-slate-900">Predictive people analytics</span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">Review hiring pace, department data, and workload signals.</span>
            </button>
          )}
        </div>
      </section>

      {/* ── Section cards ── */}
      <section className="home-services" aria-label="All services">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="flex items-center gap-2 text-xl font-semibold text-[var(--glass-text)]"><MdSpaceDashboard size={19} className="text-[var(--primary)]" /> All Services</h2><p className="mt-1 text-sm text-[var(--glass-text-muted)]">Access the tools available to your role.</p></div>
          <label className="flex w-full items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-2 sm:w-64"><FaSearch className="text-[var(--glass-text-muted)]" /><input aria-label="Search services" placeholder="Search services..." value={serviceSearch} onChange={(e) => setServiceSearch(e.target.value)} className="w-full bg-transparent text-sm text-[var(--glass-text)] outline-none" /></label>
        </div>
        <div className="bento-service-grid">
          {filteredSectionCards.map((c) => (
            <SectionCard
              key={c.label}
              title={c.label}
              subtitle={c.subtitle}
              icon={c.icon}
              accent={c.accent}
              items={matchingItems(c)}
              onOpen={onNavigate}
            />
          ))}
        </div>
        {filteredSectionCards.length === 0 && (
          <div className={`rounded-2xl ${glass} p-10 text-center text-sm text-[var(--glass-text-muted)]`}>
            {serviceSearch ? "No services match your search." : "No modules available for your role yet."}
          </div>
        )}
      </section>
    </div>
  );
}