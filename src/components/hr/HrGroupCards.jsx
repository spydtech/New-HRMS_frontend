// /* eslint-disable react/prop-types */
// // src/components/hr/HrGroupCards.jsx
// import React, { useMemo, useState } from "react";
// import { FaArrowLeft, FaSearch } from "react-icons/fa";
// import { usePermissionsContext } from "../../context/PermissionsContext";

// /* ─────────────── DATA ─────────────── */
// const GROUP_ITEMS = {
//   "HR Management": [
//     { title: "All Employees",        icon: "👥", category: "People",      description: "Browse, search and manage every employee in your company.", required: "employees.list" },
//     { title: "Compensation",         icon: "📄", category: "Pay",         description: "View and edit salary structures and revisions.", required: "employees.compensation" },
//     { title: "IT Declarations",      icon: "📎", category: "Compliance",  description: "Collect and review employee investment declarations.", required: "employees.it_declarations" },
//     { title: "Leaves",               icon: "📅", category: "Requests",    description: "Approve or reject leave requests from the company.", anyOf: ["hr.my_requests", "hr.company_requests"] },
//     { title: "Emp password Request", icon: "🔑", category: "Security",    description: "Handle employee password reset requests.", required: "admin.users" },
//     { title: "Emp Attendance",       icon: "🗓️", category: "Time",        description: "View attendance reports and import records.", required: "attendance.report" },
//     { title: "Department",           icon: "🏢", category: "Structure",   description: "Organize employees into departments and teams.", required: "employees.list" },
//     { title: "Onboarding",           icon: "🚪", category: "Lifecycle",   description: "Manage new-hire onboarding tasks and documents.", required: "employees.onboarding" },
//   ],
//   Hiring: [
//     { title: "Job Openings", icon: "💼", category: "Recruiting", description: "Create and publish job openings for candidates.", required: "employees.onboarding" },
//     { title: "Applications", icon: "📋", category: "Pipeline",   description: "Review incoming applications and schedule interviews.", required: "employees.list" },
//     { title: "Automation",   icon: "🤖", category: "Tools",      description: "Configure hiring automation and candidate communication.", required: "employees.broadcast_notification" },
//   ],
//   PayRoll: [
//     { title: "DashBoard",        icon: "💰", category: "Overview",      description: "Payroll overview, totals and upcoming runs.", anyOf: ["payroll.create", "payroll.summary"] },
//     { title: "Run payroll",      icon: "💸", category: "Process",       description: "Start a new payroll cycle for the month.", required: "payroll.create" },
//     { title: "Payroll Summary",  icon: "📊", category: "Reports",       description: "Detailed summary of payroll components and deductions.", required: "payroll.summary" },
//     { title: "Payroll settings", icon: "⚙️", category: "Configuration", description: "Configure salary components, taxes and compliance.", required: "payroll.settings" },
//     { title: "Payslips",         icon: "🧾", category: "Documents",     description: "Generate, download and email employee payslips.", required: "payroll.payslips" },
//     { title: "Settlements",      icon: "🔄", category: "Exit",          description: "Full & final settlements for exiting employees.", required: "payroll.settlements" },
//     { title: "Payroll Forms",    icon: "📝", category: "Compliance",    description: "Statutory and tax forms ready for filing.", required: "payroll.forms" },
//   ],
//   Reports: [
//     { title: "Report Invoice",  icon: "🧾", category: "Finance", description: "Cash reports and payroll invoices.", required: "payroll.cash_report" },
//     { title: "Report Expenses", icon: "✅", category: "Finance", description: "Deduction and expense reports.", required: "payroll.deductions_report" },
//   ],
//   Accounts: [
//     { title: "Account Payment",  icon: "💳", category: "Payments", description: "Record and reconcile outgoing payments.", required: "payroll.cash_report" },
//     { title: "Account Expenses", icon: "💵", category: "Expenses", description: "Track allowances and company expenses.", required: "payroll.allowances_report" },
//     { title: "Account Invoice",  icon: "📑", category: "Invoices", description: "Issue and manage account invoices.", required: "payroll.settlements" },
//   ],
//   Authentication: [
//     { title: "Logout",          icon: "🚪", category: "Session",  description: "Sign out of your HRMS account.", action: "logout" },
//     { title: "Register",        icon: "🪪", category: "Account",  description: "Create a new user account.", link: "/register" },
//     { title: "Forgot Password", icon: "🔒", category: "Security", description: "Reset your password via email.", link: "/forget-password" },
//     { title: "Page 404",        icon: "❓", category: "Utility",  description: "Preview the not-found page.", link: "/404" },
//   ],
//   Projects: [
//     { title: "Dashboard",      icon: "📈", category: "Overview", description: "Project performance and workload overview." },
//     { title: "Inbox",          icon: "📥", category: "Messages", description: "Messages and notifications." },
//     { title: "Chat",           icon: "💬", category: "Messages", description: "Team conversations and DMs." },
//     { title: "Add Project",    icon: "➕", category: "Create",   description: "Start a new project from scratch." },
//     { title: "Project List",   icon: "📃", category: "Browse",   description: "All projects in list view." },
//     { title: "Project Grid",   icon: "🧩", category: "Browse",   description: "Projects displayed as visual cards." },
//     { title: "Project Detail", icon: "🔍", category: "Detail",   description: "Open a specific project's details." },
//   ],
//   Clients: [
//     { title: "Clients", icon: "🤝", category: "CRM", description: "Manage client companies and contacts." },
//   ],
//   Teams: [
//     { title: "Teams", icon: "👨‍👩‍👧", category: "People", description: "Organize people into working teams." },
//   ],
//   Tickets: [
//     { title: "Tickets", icon: "🎫", category: "Support", description: "Support tickets and issue tracking." },
//   ],
// };

// /* ─────────────── CARD ─────────────── */
// function ItemCard({ item, onClick, index }) {
//   return (
//     <button
//       onClick={onClick}
//       className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-2xl"
//       style={{
//         animation: `cardEnter 0.45s cubic-bezier(.22,.9,.3,1.3) ${index * 0.035}s both`,
//       }}
//     >
//       {/* hover glow */}
//       <span
//         aria-hidden
//         className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-60"
//         style={{
//           background:
//             "radial-gradient(circle, rgba(var(--primary-rgb), 0.55), transparent 70%)",
//         }}
//       />

//       <div className="relative mb-3 flex items-start justify-between">
//         <span
//           className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
//           style={{
//             background:
//               "linear-gradient(135deg, rgba(var(--primary-rgb), 0.16), rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.16))",
//             color: "var(--primary)",
//           }}
//         >
//           {item.icon}
//         </span>
//         {item.category && (
//           <span
//             className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
//             style={{
//               background: "rgba(var(--primary-rgb), 0.10)",
//               color: "var(--primary)",
//             }}
//           >
//             {item.category}
//           </span>
//         )}
//       </div>

//       <span className="relative text-[15px] font-bold leading-tight text-slate-800 transition-colors group-hover:text-[var(--primary)]">
//         {item.title}
//       </span>

//       <span className="relative mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-slate-500">
//         {item.description}
//       </span>

//       <span className="relative mt-auto flex items-center justify-between pt-4">
//         <span className="text-[11px] font-semibold text-slate-400">
//           {item.action === "logout" ? "Secure" : item.link ? "External" : "Open"}
//         </span>
//         <span
//           className="flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1"
//           style={{
//             background: "rgba(var(--primary-rgb), 0.10)",
//             color: "var(--primary)",
//           }}
//         >
//           →
//         </span>
//       </span>
//     </button>
//   );
// }

// /* ─────────────── BACK BUTTON ─────────────── */
// function BackButton({ onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className="group inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 transition-all hover:-translate-x-0.5 hover:shadow-md hover:ring-[var(--primary)]"
//     >
//       <FaArrowLeft size={12} className="transition-transform group-hover:-translate-x-0.5" />
//       Back
//     </button>
//   );
// }

// /* ─────────────── MAIN ─────────────── */
// export default function HrGroupCards({ group, onBack, onSelect, onAction }) {
//   const { isFullAccess, permissions } = usePermissionsContext();
//   const [query, setQuery] = useState("");

//   const items = useMemo(() => {
//     const all = GROUP_ITEMS[group] || [];
//     if (isFullAccess) return all;
//     return all.filter((it) => {
//       if (it.required) return !!permissions[it.required];
//       if (it.anyOf) return it.anyOf.some((k) => permissions[k]);
//       return true;
//     });
//   }, [group, isFullAccess, permissions]);

//   const filtered = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return items;
//     return items.filter(
//       (it) =>
//         it.title.toLowerCase().includes(q) ||
//         (it.description || "").toLowerCase().includes(q) ||
//         (it.category || "").toLowerCase().includes(q)
//     );
//   }, [items, query]);

//   const handleClick = (item) => {
//     if (item.action) return onAction?.(item.action, item);
//     if (item.link) return onAction?.("navigate", item);
//     onSelect?.(item.title);
//   };

//   return (
//     <div className="app-bg-tint min-h-screen p-6 md:p-8">
//       {/* Header */}
//       <div className="mb-8 flex flex-wrap items-center gap-3">
//         <BackButton onClick={onBack} />

//         <div className="min-w-0 flex-1">
//           <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 md:text-3xl">
//             {group}
//           </h1>
//           <p className="mt-1 text-xs text-slate-500 md:text-sm">
//             {filtered.length} {filtered.length === 1 ? "section" : "sections"} available
//           </p>
//         </div>

//         {/* Search */}
//         <div className="relative hidden md:block" style={{ minWidth: 220 }}>
//           <FaSearch
//             size={11}
//             className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//           />
//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search…"
//             className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs font-medium text-slate-700 shadow-sm outline-none transition-all focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/30"
//           />
//         </div>
//       </div>

//       {/* Empty */}
//       {filtered.length === 0 ? (
//         <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
//           <p className="text-base font-semibold text-[var(--primary)]">
//             {items.length === 0 ? "No access" : "Nothing matches"}
//           </p>
//           <p className="mt-1 text-xs text-slate-500">
//             {items.length === 0
//               ? "Your role doesn't include any item in this group."
//               : "Try a different search term."}
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//           {filtered.map((item, idx) => (
//             <ItemCard
//               key={item.title}
//               item={item}
//               index={idx}
//               onClick={() => handleClick(item)}
//             />
//           ))}
//         </div>
//       )}

//       <style>{`
//         @keyframes cardEnter {
//           from { opacity: 0; transform: translateY(10px) scale(0.98); }
//           to   { opacity: 1; transform: translateY(0) scale(1); }
//         }
//       `}</style>
//     </div>
//   );
// }




/* eslint-disable react/prop-types */
// src/components/hr/HrGroupCards.jsx
import React, { useMemo, useState } from "react";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import { usePermissionsContext } from "../../context/PermissionsContext";

const GROUP_ITEMS = {
  "HR Management": [
    { title: "All Employees",        icon: "👥", category: "People",      description: "Browse, search and manage every employee in your company.", required: "employees.list" },
    { title: "Compensation",         icon: "📄", category: "Pay",         description: "View and edit salary structures and revisions.", required: "employees.compensation" },
    { title: "IT Declarations",      icon: "📎", category: "Compliance",  description: "Collect and review employee investment declarations.", required: "employees.it_declarations" },
    { title: "Leaves",               icon: "📅", category: "Requests",    description: "Approve or reject leave requests from the company.", anyOf: ["hr.my_requests", "hr.company_requests"] },
    { title: "Emp password Request", icon: "🔑", category: "Security",    description: "Handle employee password reset requests.", required: "admin.users" },
    { title: "Emp Attendance",       icon: "🗓️", category: "Time",        description: "View attendance reports and import records.", required: "attendance.report" },
    { title: "Department",           icon: "🏢", category: "Structure",   description: "Organize employees into departments and teams.", required: "employees.list" },
    { title: "Onboarding",           icon: "🚪", category: "Lifecycle",   description: "Manage new-hire onboarding tasks and documents.", required: "employees.onboarding" },
  ],
  Hiring: [
    { title: "Job Openings", icon: "💼", category: "Recruiting", description: "Create and publish job openings for candidates.", required: "employees.onboarding" },
    { title: "Applications", icon: "📋", category: "Pipeline",   description: "Review incoming applications and schedule interviews.", required: "employees.list" },
    { title: "Automation",   icon: "🤖", category: "Tools",      description: "Configure hiring automation and candidate communication.", required: "employees.broadcast_notification" },
  ],
  PayRoll: [
    { title: "DashBoard",        icon: "💰", category: "Overview",      description: "Payroll overview, totals and upcoming runs.", anyOf: ["payroll.create", "payroll.summary"] },
    { title: "Run payroll",      icon: "💸", category: "Process",       description: "Start a new payroll cycle for the month.", required: "payroll.create" },
    { title: "Payroll Summary",  icon: "📊", category: "Reports",       description: "Detailed summary of payroll components and deductions.", required: "payroll.summary" },
    { title: "Payroll settings", icon: "⚙️", category: "Configuration", description: "Configure salary components, taxes and compliance.", required: "payroll.settings" },
    { title: "Payslips",         icon: "🧾", category: "Documents",     description: "Generate, download and email employee payslips.", required: "payroll.payslips" },
    { title: "Settlements",      icon: "🔄", category: "Exit",          description: "Full & final settlements for exiting employees.", required: "payroll.settlements" },
    { title: "Payroll Forms",    icon: "📝", category: "Compliance",    description: "Statutory and tax forms ready for filing.", required: "payroll.forms" },
  ],
  Reports: [
    { title: "Report Invoice",  icon: "🧾", category: "Finance", description: "Review client invoices and outstanding balances.", required: "payroll.cash_report" },
    { title: "Report Expenses", icon: "✅", category: "Finance", description: "Review recorded company expenses.", required: "payroll.deductions_report" },
  ],
  Accounts: [
    { title: "Account Payment",  icon: "💳", category: "Payments", description: "Record payments received for client invoices.", required: "payroll.cash_report" },
    { title: "Account Expenses", icon: "💵", category: "Expenses", description: "Record company expenses.", required: "payroll.allowances_report" },
    { title: "Account Invoice",  icon: "📑", category: "Invoices", description: "Issue and manage account invoices.", required: "payroll.settlements" },
  ],
  Authentication: [
    { title: "Logout",          icon: "🚪", category: "Session",  description: "Sign out of your HRMS account.", action: "logout" },
    { title: "Register",        icon: "🪪", category: "Account",  description: "Create a new user account.", link: "/register" },
    { title: "Forgot Password", icon: "🔒", category: "Security", description: "Reset your password via email.", link: "/forget-password" },
    { title: "Page 404",        icon: "❓", category: "Utility",  description: "Preview the not-found page.", link: "/404" },
  ],
  Projects: [
    { title: "Dashboard",      icon: "📈", category: "Overview", description: "Project performance and workload overview." },
    { title: "Inbox",          icon: "📥", category: "Messages", description: "Messages and notifications." },
    { title: "Chat",           icon: "💬", category: "Messages", description: "Team conversations and DMs." },
    { title: "Add Project",    icon: "➕", category: "Create",   description: "Start a new project from scratch." },
    { title: "Project List",   icon: "📃", category: "Browse",   description: "All projects in list view." },
    { title: "Project Grid",   icon: "🧩", category: "Browse",   description: "Projects displayed as visual cards." },
    { title: "Project Detail", icon: "🔍", category: "Detail",   description: "Open a specific project's details." },
  ],
  Clients: [
    { title: "Clients", icon: "🤝", category: "CRM", description: "Manage client companies and contacts." },
  ],
  Teams: [
    { title: "Teams", icon: "👨‍👩‍👧", category: "People", description: "Organize people into working teams." },
  ],
  Tickets: [
    { title: "Tickets", icon: "🎫", category: "Support", description: "Support tickets and issue tracking." },
  ],
};

function GlassItemCard({ item, onClick, index }) {
  return (
    <button
      onClick={onClick}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 text-left shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{
        animation: `cardEnter 0.45s cubic-bezier(.22,.9,.3,1.3) ${index * 0.035}s both`,
        background: "var(--glass-bg)",
        borderColor: "var(--glass-border)",
        color: "var(--glass-text)",
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "radial-gradient(circle at top left, rgba(var(--primary-rgb), 0.08), transparent 60%)",
        }}
      />

      <div className="relative mb-4 flex items-start justify-between">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.4))",
            color: "var(--primary)",
            border: "1px solid rgba(255,255,255,0.6)",
            boxShadow: "0 4px 12px rgba(var(--primary-rgb), 0.10)",
          }}
        >
          {item.icon}
        </span>
        {item.category && (
          <span
            className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm"
            style={{
              background: "rgba(255,255,255,0.6)",
              color: "var(--primary)",
              border: "1px solid rgba(255,255,255,0.8)",
            }}
          >
            {item.category}
          </span>
        )}
      </div>

      <span className="relative text-[15px] font-bold leading-tight transition-colors group-hover:text-[var(--primary)]">
        {item.title}
      </span>

      <span className="relative mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed opacity-80">
        {item.description}
      </span>

      <span className="relative mt-auto flex items-center justify-between pt-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider opacity-60">
          {item.action === "logout" ? "Secure" : item.link ? "External" : "Open"}
        </span>
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition-all duration-300 group-hover:translate-x-1"
          style={{
            background: "rgba(255,255,255,0.8)",
            color: "var(--primary)",
            border: "1px solid rgba(255,255,255,0.9)",
          }}
        >
          →
        </span>
      </span>
    </button>
  );
}

function GlassBackButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur-xl transition-all hover:-translate-x-0.5 hover:shadow-md"
      style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
    >
      <FaArrowLeft size={12} className="transition-transform group-hover:-translate-x-0.5" />
      Back
    </button>
  );
}

export default function HrGroupCards({ group, onBack, onSelect, onAction }) {
  const { isFullAccess, permissions, role } = usePermissionsContext();
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const all = GROUP_ITEMS[group] || [];
    if (["Reports", "Accounts"].includes(group) &&
        !["super_admin", "company_admin", "admin", "hr_admin"].includes(String(role || "").toLowerCase())) return [];
    if (isFullAccess) return all;
    return all.filter((it) => {
      if (it.required) return !!permissions[it.required];
      if (it.anyOf) return it.anyOf.some((k) => permissions[k]);
      return true;
    });
  }, [group, isFullAccess, permissions, role]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        (it.description || "").toLowerCase().includes(q) ||
        (it.category || "").toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleClick = (item) => {
    if (item.action) return onAction?.(item.action, item);
    if (item.link) return onAction?.("navigate", item);
    onSelect?.(item.title);
  };

  return (
    <div className="app-bg-tint min-h-screen p-6 md:p-8">
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <GlassBackButton onClick={onBack} />

        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl" style={{ color: "var(--glass-text)" }}>
            {group}
          </h1>
          <p className="mt-1 text-xs md:text-sm" style={{ color: "var(--glass-text-muted)" }}>
            {filtered.length} {filtered.length === 1 ? "section" : "sections"} available
          </p>
        </div>

        <div className="relative hidden md:block" style={{ minWidth: 220 }}>
          <FaSearch
            size={11}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "var(--glass-text-muted)" }}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            className="w-full rounded-xl border py-2 pl-8 pr-3 text-xs font-medium shadow-sm outline-none backdrop-blur-xl transition-all focus:ring-2 focus:ring-[var(--primary)]/20"
            style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border p-12 text-center shadow-sm backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
          <p className="text-base font-semibold text-[var(--primary)]">
            {items.length === 0 ? "No access" : "Nothing matches"}
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--glass-text-muted)" }}>
            {items.length === 0
              ? "Your role doesn't include any item in this group."
              : "Try a different search term."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item, idx) => (
            <GlassItemCard
              key={item.title}
              item={item}
              index={idx}
              onClick={() => handleClick(item)}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}