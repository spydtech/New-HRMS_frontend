// import React, { useState } from "react";
// import Select from "react-select";
// import LeaveAndHolidaysPolicies from "./Leaves&HolidaysPolicy";
// import Employee from "./employee/EmployeeNavigation";
// import Shifts from "./Shifts";
// import WorkSchedule from "./WorkShedule";
// import Notification from "../company_settings/notifications/NotificationNavigation";
// import TimeSheet from "./TimeSheet";
// import Company from "./company/Company";

// function CompanySettingsNavigation() {
//   const [activeTab, setActiveTab] = useState("Company");

//   const renderComponent = () => {
//     switch (activeTab) {
//       case "Company":
//         return <Company />;
//       case "LeaveAndHolidaysPolicies":
//         return <LeaveAndHolidaysPolicies />;
//       case "Employee":
//         return <Employee />;
//       case "Shifts":
//         return <Shifts />;
//       case "WorkSchedule":
//         return <WorkSchedule />;
//       case "Notification":
//         return <Notification />;
//       case "TimeSheet":
//         return <TimeSheet />;
//       default:
//         return <LeaveAndHolidaysPolicies />;
//     }
//   };
//   const options = [
//     { value: "Company", label: "Company" },
//     { value: "LeaveAndHolidaysPolicies", label: "Leave & Holidays Policies" },
//     { value: "Employee", label: "Employee" },
//     { value: "Shifts", label: "Shifts" },
//     { value: "WorkSchedule", label: "Work Schedule" },
//     { value: "Notification", label: "Notification" },
//     { value: "TimeSheet", label: "TimeSheet" },
//   ];
//   return (
//     <>
//       <div
//         id="main"
//         className="text-[15px] w-auto h-auto text-nowrap p-4 mt-4  "
//       >
//         <div className="  flex flex-col md:flex-row justify-between">
//           <div>
//             <span className="text-[#E65F2B] text-sm lg:text-lg font-medium">
//               Admin / Company Settings
//             </span>
//           </div>
//         </div>
//         <div className="lg:hidden w-auto  mb-4 flex justify-center items-center">
//           <Select
//             value={options.find((option) => option.value === activeTab)}
//             onChange={(selectedOption) => setActiveTab(selectedOption.value)}
//             options={options}
//             className="w-full"
//             classNamePrefix="react-select"
//             isSearchable={false}
//           />
//         </div>
//         <div className="hidden lg:flex text-lg h-16 px-4 pr-6 justify-between items-center">
//           <div
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === "Company" ? "text-[#e65f2b]" : "text-black"
//             }`}
//             onClick={() => setActiveTab("Company")}
//           >
//             <span
//               className={`${
//                 activeTab === "Company"
//                   ? "border-b-2 border-[#e65f2b]"
//                   : "border-none"
//               }`}
//             >
//               Company
//             </span>
//           </div>
//           <div
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === "LeaveAndHolidaysPolicies"
//                 ? "text-[#e65f2b]"
//                 : "text-black"
//             }`}
//             onClick={() => setActiveTab("LeaveAndHolidaysPolicies")}
//           >
//             <span
//               className={`${
//                 activeTab === "LeaveAndHolidaysPolicies"
//                   ? "border-b-2 border-[#e65f2b]"
//                   : "border-none"
//               }`}
//             >
//               Leave & Holidays Policies
//             </span>
//           </div>
//           <div
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === "Employee" ? "text-[#e65f2b]" : "text-black"
//             }`}
//             onClick={() => setActiveTab("Employee")}
//           >
//             <span
//               className={`${
//                 activeTab === "Employee"
//                   ? "border-b-2 border-[#e65f2b]"
//                   : "border-none"
//               }`}
//             >
//               Employee
//             </span>
//           </div>
//           <div
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === "Shifts" ? "text-[#e65f2b]" : "text-black"
//             }`}
//             onClick={() => setActiveTab("Shifts")}
//           >
//             <span
//               className={`${
//                 activeTab === "Shifts"
//                   ? "border-b-2 border-[#e65f2b]"
//                   : "border-none"
//               }`}
//             >
//               Shifts
//             </span>
//           </div>
//           <div
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === "WorkSchedule" ? "text-[#e65f2b]" : "text-black"
//             }`}
//             onClick={() => setActiveTab("WorkSchedule")}
//           >
//             <span
//               className={`${
//                 activeTab === "WorkSchedule"
//                   ? "border-b-2 border-[#e65f2b]"
//                   : "border-none"
//               }`}
//             >
//               Work Schedule
//             </span>
//           </div>
//           <div
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === "Notification" ? "text-[#e65f2b]" : "text-black"
//             }`}
//             onClick={() => setActiveTab("Notification")}
//           >
//             <span
//               className={`${
//                 activeTab === "Notification"
//                   ? "border-b-2 border-[#e65f2b]"
//                   : "border-none"
//               }`}
//             >
//               Notification
//             </span>
//           </div>
//           <div
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === "TimeSheet" ? "text-[#e65f2b]" : "text-black"
//             }`}
//             onClick={() => setActiveTab("TimeSheet")}
//           >
//             <span
//               className={`${
//                 activeTab === "TimeSheet"
//                   ? "border-b-2 border-[#e65f2b]"
//                   : "border-none"
//               }`}
//             >
//               TimeSheet
//             </span>
//           </div>
//         </div>
//         <div className="mt-4">{renderComponent()}</div>
//       </div>
//     </>
//   );
// }

// export default CompanySettingsNavigation;





// // src/admin/options/company_settings/CompanySettingsNavigation.jsx
// import React, { useMemo, useRef, useState } from "react";
// import Select from "react-select";
// import LeaveAndHolidaysPolicies from "./Leaves&HolidaysPolicy";
// import Employee from "./employee/EmployeeNavigation";
// import Shifts from "./Shifts";
// import WorkSchedule from "./WorkShedule";
// import Notification from "../company_settings/notifications/NotificationNavigation";
// import TimeSheet from "./TimeSheet";
// import Company from "./company/Company";

// const TABS = [
//   { value: "Company", label: "Company", Component: Company },
//   {
//     value: "LeaveAndHolidaysPolicies",
//     label: "Leave & Holidays Policies",
//     shortLabel: "Leave & Holidays",
//     Component: LeaveAndHolidaysPolicies,
//   },
//   { value: "Employee", label: "Employee", Component: Employee },
//   { value: "Shifts", label: "Shifts", Component: Shifts },
//   { value: "WorkSchedule", label: "Work Schedule", Component: WorkSchedule },
//   { value: "Notification", label: "Notification", Component: Notification },
//   { value: "TimeSheet", label: "TimeSheet", Component: TimeSheet },
// ];

// const VALID_TABS = new Set(TABS.map((t) => t.value));

// const resolveInitialTab = () => {
//   try {
//     const saved = localStorage.getItem("COMPANY_SETTINGS_TAB");
//     if (saved && VALID_TABS.has(saved)) return saved;
//   } catch {
//     /* ignore */
//   }
//   return "Company";
// };

// const selectStyles = {
//   control: (base, state) => ({
//     ...base,
//     minHeight: 42,
//     borderRadius: 12,
//     borderColor: state.isFocused
//       ? "var(--primary)"
//       : "var(--primary-border, #e2e8f0)",
//     boxShadow: state.isFocused
//       ? "0 0 0 3px var(--primary-ring, rgba(230,95,43,0.15))"
//       : "none",
//     backgroundColor: "#fff",
//     fontSize: 14,
//     fontWeight: 500,
//     "&:hover": { borderColor: "var(--primary)" },
//   }),
//   option: (base, state) => ({
//     ...base,
//     fontSize: 14,
//     backgroundColor: state.isSelected
//       ? "var(--primary)"
//       : state.isFocused
//       ? "var(--primary-soft, #fff3ec)"
//       : "#fff",
//     color: state.isSelected ? "#fff" : "#0f172a",
//     cursor: "pointer",
//     "&:active": { backgroundColor: "var(--primary-soft, #fff3ec)" },
//   }),
//   singleValue: (base) => ({ ...base, color: "var(--primary)" }),
//   placeholder: (base) => ({ ...base, color: "#94a3b8" }),
//   indicatorSeparator: () => ({ display: "none" }),
//   menu: (base) => ({
//     ...base,
//     borderRadius: 12,
//     overflow: "hidden",
//     boxShadow: "0 10px 30px -10px rgba(0,0,0,0.15)",
//     border: "1px solid var(--primary-border, #e2e8f0)",
//   }),
//   menuList: (base) => ({ ...base, padding: 4 }),
// };

// function CompanySettingsNavigation() {
//   const [activeTab, setActiveTab] = useState(resolveInitialTab);
//   const [indicator, setIndicator] = useState({ left: 0, width: 0 });
//   const [hoveredTab, setHoveredTab] = useState(null);
//   const navRef = useRef(null);

//   const active = useMemo(
//     () => TABS.find((t) => t.value === activeTab) ?? TABS[0],
//     [activeTab]
//   );

//   const handleTabChange = (value) => {
//     if (!VALID_TABS.has(value)) return;
//     setActiveTab(value);
//     try {
//       localStorage.setItem("COMPANY_SETTINGS_TAB", value);
//     } catch {
//       /* ignore */
//     }
//   };

//   const handleEnter = (e) => {
//     const el = e.currentTarget;
//     setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
//   };

//   const handleLeave = () => {
//     const container = navRef.current;
//     if (!container) return;
//     const el = container.querySelector(`[data-value="${activeTab}"]`);
//     if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
//   };

//   const ActiveComponent = active.Component;

//   return (
//     <div className="w-full">
//       {/* Header / breadcrumb */}
//       <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
//         <div>
//           <nav
//             aria-label="Breadcrumb"
//             className="flex items-center gap-1.5 text-xs font-medium text-slate-400"
//           >
//             <span>Admin</span>
//             <span className="text-slate-300">/</span>
//             <span className="text-slate-500">Company Settings</span>
//             <span className="text-slate-300">/</span>
//             <span
//               className="font-semibold"
//               style={{ color: "var(--primary)" }}
//             >
//               {active.label}
//             </span>
//           </nav>
//           <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
//             Company Settings
//           </h1>
//           <p className="mt-0.5 text-[13px] text-slate-500">
//             Configure your organization's policies, people and preferences.
//           </p>
//         </div>
//       </div>

//       {/* Tab bar card */}
//       <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//         {/* Mobile select */}
//         <div className="p-3 lg:hidden">
//           <Select
//             aria-label="Select settings section"
//             value={TABS.find((o) => o.value === activeTab)}
//             onChange={(opt) => opt && handleTabChange(opt.value)}
//             options={TABS}
//             isSearchable={false}
//             styles={selectStyles}
//             classNamePrefix="cs-select"
//           />
//         </div>

//         {/* Desktop tabs */}
//         <div
//           ref={navRef}
//           role="tablist"
//           aria-label="Company settings sections"
//           onMouseLeave={handleLeave}
//           className="relative hidden lg:flex items-center gap-1 overflow-x-auto px-3 pt-2 pb-0 scrollbar-thin"
//         >
//           {TABS.map((tab) => {
//             const isActive = tab.value === activeTab;
//             return (
//               <button
//                 key={tab.value}
//                 role="tab"
//                 data-value={tab.value}
//                 aria-selected={isActive}
//                 onClick={() => handleTabChange(tab.value)}
//                 onMouseEnter={handleEnter}
//                 onFocus={handleEnter}
//                 className={`relative shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none ${
//                   isActive ? "" : "text-slate-500 hover:text-slate-800"
//                 }`}
//                 style={isActive ? { color: "var(--primary)" } : undefined}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}

//           {/* Animated underline */}
//           <span
//             aria-hidden="true"
//             className="pointer-events-none absolute bottom-0 h-[2.5px] rounded-full transition-all duration-300 ease-out"
//             style={{
//               left: indicator.left + 6,
//               width: Math.max(indicator.width - 12, 0),
//               background:
//                 "linear-gradient(to right, var(--primary), var(--primary-hover, var(--primary)))",
//               opacity: indicator.width ? 1 : 0,
//             }}
//           />
//         </div>
//       </div>

//       {/* Content */}
//       <div className="mt-4 min-w-0">
//         <div
//           key={activeTab}
//           className="animate-in fade-in slide-in-from-bottom-1 duration-200"
//         >
//           <ActiveComponent />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CompanySettingsNavigation;


// src/admin/options/company_settings/CompanySettingsNavigation.jsx
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Select from "react-select";
import {
  AiOutlineBank,
  AiOutlineCalendar,
  AiOutlineTeam,
  AiOutlineClockCircle,
  AiOutlineSchedule,
  AiOutlineBell,
  AiOutlineFieldTime,
} from "react-icons/ai";

// ✅ Using the correct import matching your file name
import Leaves_HolidaysPolicy from "./Leaves&HolidaysPolicy"; 
import Employee from "./employee/EmployeeNavigation";
import Shifts from "./Shifts";
import WorkSchedule from "./WorkShedule";
import Notification from "../company_settings/notifications/NotificationNavigation";
import TimeSheet from "./TimeSheet";
import Company from "./company/Company";
import { companySettingsAPI } from "../../../services/api";

function InboxSettings() {
  const [enabled, setEnabled] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setError("");
    try {
      const { data } = await companySettingsAPI.getInboxSetting();
      setEnabled(data.enabled);
    } catch (err) {
      setError(err?.response?.data?.detail || "Could not load Inbox settings.");
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const { data } = await companySettingsAPI.updateInboxSetting(!enabled);
      setEnabled(data.enabled);
      window.dispatchEvent(new Event("hrms:inbox-settings-changed"));
    } catch (err) {
      setError(err?.response?.data?.detail || "Could not save Inbox settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Company Inbox</h2>
      <p className="mt-2 text-sm text-slate-600">
        Choose whether employees see the external mail Inbox link. Disabling it does not
        delete mailboxes or revoke access at the mail provider.
      </p>
      {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
      {enabled === null ? (
        <button type="button" onClick={load} className="mt-4 text-sm font-semibold text-blue-700 underline">Reload settings</button>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium">{enabled ? "Enabled" : "Disabled"}</span>
          <button type="button" onClick={save} disabled={saving}
            className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {saving ? "Saving..." : enabled ? "Disable Inbox" : "Enable Inbox"}
          </button>
        </div>
      )}
    </section>
  );
}

// Theme tokens with safe fallbacks
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.2))",
  primaryBorder: "var(--primary-border, #e2e8f0)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const TABS = [
  {
    value: "Company",
    label: "Company",
    Icon: AiOutlineBank,
    Component: Company,
  },
  {
    value: "LeaveAndHolidaysPolicies",
    label: "Leave & Holidays Policies",
    shortLabel: "Leave & Holidays",
    Icon: AiOutlineCalendar,
    // ✅ FIXED: Changed to match the exact variable name imported above
    Component: Leaves_HolidaysPolicy, 
  },
  {
    value: "Employee",
    label: "Employee",
    Icon: AiOutlineTeam,
    Component: Employee,
  },
  {
    value: "Shifts",
    label: "Shifts",
    Icon: AiOutlineClockCircle,
    Component: Shifts,
  },
  {
    value: "WorkSchedule",
    label: "Work Schedule",
    Icon: AiOutlineSchedule,
    Component: WorkSchedule,
  },
  {
    value: "Notification",
    label: "Notification",
    Icon: AiOutlineBell,
    Component: Notification,
  },
  {
    value: "TimeSheet",
    label: "TimeSheet",
    Icon: AiOutlineFieldTime,
    Component: TimeSheet,
  },
  {
    value: "Inbox",
    label: "Inbox",
    Icon: AiOutlineBell,
    Component: InboxSettings,
  },
];

const VALID_TABS = new Set(TABS.map((t) => t.value));
const STORAGE_KEY = "COMPANY_SETTINGS_TAB";

const resolveInitialTab = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && VALID_TABS.has(saved)) return saved;
  } catch {
    /* ignore */
  }
  return "Company";
};

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 12,
    borderColor: state.isFocused ? T.primary : T.primaryBorder,
    boxShadow: state.isFocused ? `0 0 0 3px ${T.primaryRing}` : "none",
    backgroundColor: "#fff",
    fontSize: 14,
    fontWeight: 500,
    "&:hover": { borderColor: T.primary },
  }),
  option: (base, state) => ({
    ...base,
    fontSize: 14,
    borderRadius: 8,
    backgroundColor: state.isSelected
      ? T.primary
      : state.isFocused
      ? T.primarySoft
      : "#fff",
    color: state.isSelected ? "#fff" : "#0f172a",
    cursor: "pointer",
    "&:active": { backgroundColor: T.primarySoft },
  }),
  singleValue: (base) => ({ ...base, color: T.primary, fontWeight: 600 }),
  placeholder: (base) => ({ ...base, color: "#94a3b8" }),
  indicatorSeparator: () => ({ display: "none" }),
  menu: (base) => ({
    ...base,
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.15)",
    border: `1px solid ${T.primaryBorder}`,
  }),
  menuList: (base) => ({ ...base, padding: 6 }),
};

function CompanySettingsNavigation() {
  const [activeTab, setActiveTab] = useState(resolveInitialTab);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);

  const active = useMemo(
    () => TABS.find((t) => t.value === activeTab) ?? TABS[0],
    [activeTab]
  );

  const updateIndicatorToElement = useCallback((el) => {
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, []);

  const syncActiveIndicator = useCallback(() => {
    const container = navRef.current;
    if (!container) return;
    const el = container.querySelector(`[data-value="${activeTab}"]`);
    updateIndicatorToElement(el);
  }, [activeTab, updateIndicatorToElement]);

  // Sync underline on mount, activeTab change, and window resize
  useEffect(() => {
    syncActiveIndicator();
    window.addEventListener("resize", syncActiveIndicator);
    return () => window.removeEventListener("resize", syncActiveIndicator);
  }, [syncActiveIndicator]);

  const handleTabChange = (value) => {
    if (!VALID_TABS.has(value)) return;
    setActiveTab(value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
  };

  const handleEnter = (e) => updateIndicatorToElement(e.currentTarget);

  const handleKeyDown = (e, index) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight"
        ? (index + 1) % TABS.length
        : (index - 1 + TABS.length) % TABS.length;
    const nextTab = TABS[nextIndex];
    handleTabChange(nextTab.value);
    const btn = navRef.current?.querySelector(`[data-value="${nextTab.value}"]`);
    btn?.focus();
  };

  const ActiveComponent = active.Component;

  return (
    <div className="w-full space-y-5">
      {/* Header / Breadcrumb */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-400"
          >
            <span>Admin</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500">Company Settings</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold" style={{ color: T.primary }}>
              {active.label}
            </span>
          </nav>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Company Settings
          </h1>
          <p className="mt-0.5 text-[13px] text-slate-500">
            Configure your organization&apos;s policies, people, and preferences.
          </p>
        </div>
      </div>

      {/* Navigation Card */}
      <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
        {/* Mobile Select */}
        <div className="p-3 lg:hidden">
          <Select
            aria-label="Select settings section"
            value={TABS.find((o) => o.value === activeTab)}
            onChange={(opt) => opt && handleTabChange(opt.value)}
            options={TABS}
            isSearchable={false}
            styles={selectStyles}
            classNamePrefix="cs-select"
          />
        </div>

        {/* Desktop Tabs */}
        <div
          ref={navRef}
          role="tablist"
          aria-label="Company settings sections"
          onMouseLeave={syncActiveIndicator}
          className="relative hidden items-center gap-1 overflow-x-auto px-3 py-2 scrollbar-thin lg:flex"
        >
          {TABS.map((tab, index) => {
            const isActive = tab.value === activeTab;
            const Icon = tab.Icon;
            return (
              <button
                key={tab.value}
                id={`tab-${tab.value}`}
                type="button"
                role="tab"
                tabIndex={isActive ? 0 : -1}
                data-value={tab.value}
                aria-selected={isActive}
                aria-controls={`panel-${tab.value}`}
                onClick={() => handleTabChange(tab.value)}
                onMouseEnter={handleEnter}
                onFocus={handleEnter}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-[13.5px] font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] ${
                  isActive
                    ? "font-semibold"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
                style={
                  isActive
                    ? { color: T.primary, backgroundColor: T.primarySoft }
                    : undefined
                }
              >
                <Icon className="text-base shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}

          {/* Animated Active Underline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 h-[2.5px] rounded-full transition-all duration-300 ease-out"
            style={{
              left: indicator.left + 8,
              width: Math.max(indicator.width - 16, 0),
              background: T.gradient,
              opacity: indicator.width ? 1 : 0,
            }}
          />
        </div>
      </div>

      {/* Tab Content */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="min-w-0"
      >
        <div
          key={activeTab}
          className="animate-in fade-in slide-in-from-bottom-1 duration-200"
        >
          <ActiveComponent />
        </div>
      </div>
    </div>
  );
}

export default CompanySettingsNavigation;