// import React from "react";
// import { IoIosInformationCircleOutline } from "react-icons/io";

// function TimeSheet() {
//   return (
//     <div className="flex gap-2 ml-4 min-h-screen ">
//       <IoIosInformationCircleOutline className="text-[#E65F2B] text-[26px]" />
//       <p className="text-[#E65F2B] text-wrap">
//         Here you can configure timesheet notifications, Department based
//         Timesheet, Project Based Timesheets and Type of Hours.
//         <a className="text-blue-600">Click here</a> to subscribe Timesheet
//         Management Service.
//       </p>
//     </div>
//   );
// }

// export default TimeSheet;




// // src/admin/options/company_settings/TimeSheet.jsx
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { BsCheck2Circle } from "react-icons/bs";
// import { TiMessages } from "react-icons/ti";
// import {
//   AiOutlineBell,
//   AiOutlineAppstore,
//   AiOutlineProject,
//   AiOutlineClockCircle,
//   AiOutlinePlus,
//   AiOutlineEdit,
//   AiOutlineDelete,
//   AiOutlineClose,
// } from "react-icons/ai";

// // Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   primaryBorder: "var(--primary-border, #fed7aa)",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
//   gradientBr:
//     "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const STORAGE_KEY = "COMPANY_TIMESHEET_SETTINGS";

// const NAV_ITEMS = [
//   {
//     id: "notifications",
//     label: "Timesheet Notifications",
//     description: "Reminders, alerts & submission rules",
//     Icon: AiOutlineBell,
//   },
//   {
//     id: "departments",
//     label: "Department Based",
//     description: "Approval & weekly hour limits by team",
//     Icon: AiOutlineAppstore,
//   },
//   {
//     id: "projects",
//     label: "Project Based",
//     description: "Billable tracking & project budgets",
//     Icon: AiOutlineProject,
//   },
//   {
//     id: "hourTypes",
//     label: "Type of Hours",
//     description: "Regular, overtime & multiplier rates",
//     Icon: AiOutlineClockCircle,
//   },
// ];

// const DEFAULT_STATE = {
//   notifications: {
//     dailyReminder: true,
//     reminderTime: "17:30",
//     weeklySummary: true,
//     weeklyDay: "Friday",
//     overdueAlert: true,
//     notifyManager: true,
//   },
//   departments: [
//     {
//       id: "d1",
//       department: "Engineering",
//       approver: "Reporting Manager",
//       maxWeeklyHours: "40",
//       requireApproval: true,
//       status: "Active",
//     },
//     {
//       id: "d2",
//       department: "Human Resources",
//       approver: "HR Admin",
//       maxWeeklyHours: "40",
//       requireApproval: true,
//       status: "Active",
//     },
//   ],
//   projects: [
//     {
//       id: "p1",
//       projectName: "HRMS Platform",
//       projectCode: "PRJ-101",
//       billingType: "Billable",
//       budgetHours: "320",
//       status: "Active",
//     },
//     {
//       id: "p2",
//       projectName: "Internal Operations",
//       projectCode: "PRJ-102",
//       billingType: "Non-Billable",
//       budgetHours: "160",
//       status: "Active",
//     },
//   ],
//   hourTypes: [
//     {
//       id: "h1",
//       name: "Regular Hours",
//       code: "REG",
//       multiplier: "1.0x",
//       billable: true,
//       status: "Active",
//     },
//     {
//       id: "h2",
//       name: "Overtime",
//       code: "OT",
//       multiplier: "1.5x",
//       billable: true,
//       status: "Active",
//     },
//     {
//       id: "h3",
//       name: "Holiday / Weekend",
//       code: "HOL",
//       multiplier: "2.0x",
//       billable: false,
//       status: "Active",
//     },
//   ],
// };

// const loadInitialSettings = () => {
//   try {
//     const saved = localStorage.getItem(STORAGE_KEY);
//     if (saved) {
//       return { ...DEFAULT_STATE, ...JSON.parse(saved) };
//     }
//   } catch {
//     /* ignore storage errors */
//   }
//   return DEFAULT_STATE;
// };

// function TimeSheet() {
//   const [activeTab, setActiveTab] = useState("notifications");
//   const [settings, setSettings] = useState(loadInitialSettings);
//   const [activities, setActivities] = useState([]);

//   // Modal state for Department, Project, and Hour Type
//   const [modalMode, setModalMode] = useState(null); // "department" | "project" | "hourType" | null
//   const [editingItem, setEditingItem] = useState(null);
//   const [formData, setFormData] = useState({});

//   // Toast
//   const [toastMessage, setToastMessage] = useState("");
//   const [showToast, setShowToast] = useState(false);
//   const toastTimerRef = useRef(null);

//   useEffect(() => {
//     try {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
//     } catch {
//       /* ignore storage errors */
//     }
//   }, [settings]);

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     };
//   }, []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape" && modalMode) {
//         closeModal();
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [modalMode]);

//   const triggerToast = (msg) => {
//     setToastMessage(msg);
//     setShowToast(true);
//     if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     toastTimerRef.current = setTimeout(() => setShowToast(false), 2500);
//   };

//   const logActivity = (description) => {
//     setActivities((prev) => [
//       {
//         id: Date.now(),
//         description,
//         timestamp: new Date().toLocaleString(),
//       },
//       ...prev,
//     ]);
//   };

//   const closeModal = () => {
//     setModalMode(null);
//     setEditingItem(null);
//     setFormData({});
//   };

//   // --- Notifications Handlers ---
//   const handleToggleNotification = (key) => {
//     setSettings((prev) => ({
//       ...prev,
//       notifications: {
//         ...prev.notifications,
//         [key]: !prev.notifications[key],
//       },
//     }));
//   };

//   const handleNotificationField = (key, value) => {
//     setSettings((prev) => ({
//       ...prev,
//       notifications: {
//         ...prev.notifications,
//         [key]: value,
//       },
//     }));
//   };

//   const handleSaveNotifications = (e) => {
//     e.preventDefault();
//     logActivity("Updated timesheet notification preferences");
//     triggerToast("Notification settings saved!");
//   };

//   // --- Generic CRUD Modal Openers ---
//   const openAddModal = (mode) => {
//     setModalMode(mode);
//     setEditingItem(null);
//     if (mode === "department") {
//       setFormData({
//         department: "",
//         approver: "Reporting Manager",
//         maxWeeklyHours: "40",
//         requireApproval: true,
//         status: "Active",
//       });
//     } else if (mode === "project") {
//       setFormData({
//         projectName: "",
//         projectCode: "",
//         billingType: "Billable",
//         budgetHours: "160",
//         status: "Active",
//       });
//     } else if (mode === "hourType") {
//       setFormData({
//         name: "",
//         code: "",
//         multiplier: "1.0x",
//         billable: true,
//         status: "Active",
//       });
//     }
//   };

//   const openEditModal = (mode, item) => {
//     setModalMode(mode);
//     setEditingItem(item);
//     setFormData({ ...item });
//   };

//   const handleModalSubmit = (e) => {
//     e.preventDefault();

//     if (modalMode === "department") {
//       const dept = formData.department?.trim();
//       if (!dept) return;
//       if (editingItem) {
//         setSettings((prev) => ({
//           ...prev,
//           departments: prev.departments.map((d) =>
//             d.id === editingItem.id ? { ...formData, department: dept } : d
//           ),
//         }));
//         logActivity(`Updated department timesheet rule: ${dept}`);
//         triggerToast("Department rule updated!");
//       } else {
//         const newItem = {
//           ...formData,
//           id: `d-${Date.now()}`,
//           department: dept,
//         };
//         setSettings((prev) => ({
//           ...prev,
//           departments: [...prev.departments, newItem],
//         }));
//         logActivity(`Added department timesheet rule: ${dept}`);
//         triggerToast("Department rule added!");
//       }
//     }

//     if (modalMode === "project") {
//       const name = formData.projectName?.trim();
//       if (!name) return;
//       if (editingItem) {
//         setSettings((prev) => ({
//           ...prev,
//           projects: prev.projects.map((p) =>
//             p.id === editingItem.id ? { ...formData, projectName: name } : p
//           ),
//         }));
//         logActivity(`Updated project timesheet: ${name}`);
//         triggerToast("Project timesheet updated!");
//       } else {
//         const newItem = {
//           ...formData,
//           id: `p-${Date.now()}`,
//           projectName: name,
//         };
//         setSettings((prev) => ({
//           ...prev,
//           projects: [...prev.projects, newItem],
//         }));
//         logActivity(`Added project timesheet: ${name}`);
//         triggerToast("Project timesheet added!");
//       }
//     }

//     if (modalMode === "hourType") {
//       const name = formData.name?.trim();
//       if (!name) return;
//       if (editingItem) {
//         setSettings((prev) => ({
//           ...prev,
//           hourTypes: prev.hourTypes.map((h) =>
//             h.id === editingItem.id ? { ...formData, name } : h
//           ),
//         }));
//         logActivity(`Updated hour type: ${name}`);
//         triggerToast("Hour type updated!");
//       } else {
//         const newItem = {
//           ...formData,
//           id: `h-${Date.now()}`,
//           name,
//         };
//         setSettings((prev) => ({
//           ...prev,
//           hourTypes: [...prev.hourTypes, newItem],
//         }));
//         logActivity(`Added hour type: ${name}`);
//         triggerToast("Hour type added!");
//       }
//     }

//     closeModal();
//   };

//   const handleToggleItemStatus = (sectionKey, item, labelKey) => {
//     const nextStatus = item.status === "Active" ? "Inactive" : "Active";
//     setSettings((prev) => ({
//       ...prev,
//       [sectionKey]: prev[sectionKey].map((row) =>
//         row.id === item.id ? { ...row, status: nextStatus } : row
//       ),
//     }));
//     logActivity(`Marked ${item[labelKey]} as ${nextStatus}`);
//     triggerToast(`${item[labelKey]} marked ${nextStatus}`);
//   };

//   const handleDeleteItem = (sectionKey, item, labelKey) => {
//     setSettings((prev) => ({
//       ...prev,
//       [sectionKey]: prev[sectionKey].filter((row) => row.id !== item.id),
//     }));
//     logActivity(`Deleted ${item[labelKey]}`);
//     triggerToast(`${item[labelKey]} deleted`);
//   };

//   const activeNav = useMemo(
//     () => NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0],
//     [activeTab]
//   );
//   const ActiveIcon = activeNav.Icon;

//   const renderStatusPill = (status, onClick) => {
//     const isActive = status === "Active";
//     return (
//       <button
//         type="button"
//         onClick={onClick}
//         title="Click to toggle status"
//         className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition hover:opacity-80 ${
//           isActive
//             ? "bg-emerald-50 text-emerald-700"
//             : "bg-rose-50 text-rose-700"
//         }`}
//       >
//         <span
//           className={`h-1.5 w-1.5 rounded-full ${
//             isActive ? "bg-emerald-500" : "bg-rose-500"
//           }`}
//         />
//         {status}
//       </button>
//     );
//   };

//   const renderSwitch = (checked, onChange, label) => (
//     <button
//       type="button"
//       role="switch"
//       aria-checked={checked}
//       aria-label={label}
//       onClick={onChange}
//       className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//       style={{ background: checked ? T.gradient : "#cbd5e1" }}
//     >
//       <span
//         className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
//           checked ? "translate-x-5" : "translate-x-0"
//         }`}
//       />
//     </button>
//   );

//   return (
//     <div className="w-full">
//       <div className="flex flex-col gap-6 lg:flex-row">
//         {/* Sidebar / Mobile Tab Bar */}
//         <aside className="lg:w-1/4">
//           <nav
//             aria-label="Timesheet configuration sections"
//             className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-20"
//           >
//             <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
//               {NAV_ITEMS.map(({ id, label, description, Icon }) => {
//                 const isActive = activeTab === id;
//                 return (
//                   <button
//                     key={id}
//                     type="button"
//                     onClick={() => setActiveTab(id)}
//                     aria-current={isActive ? "page" : undefined}
//                     className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] lg:w-full ${
//                       isActive
//                         ? "text-white shadow-md"
//                         : "text-slate-600 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
//                     }`}
//                     style={
//                       isActive
//                         ? {
//                             background: T.gradient,
//                             boxShadow: `0 6px 18px -8px ${T.primaryRing}`,
//                           }
//                         : undefined
//                     }
//                   >
//                     <span
//                       className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
//                         isActive
//                           ? "bg-white/25 text-white"
//                           : "bg-[var(--primary-soft)] text-[var(--primary)] group-hover:bg-white"
//                       }`}
//                     >
//                       <Icon className="text-base" aria-hidden="true" />
//                     </span>
//                     <span className="min-w-0 flex-1">
//                       <span className="block truncate">{label}</span>
//                       <span
//                         className={`mt-0.5 hidden truncate text-[11px] font-normal lg:block ${
//                           isActive ? "text-white/75" : "text-slate-400"
//                         }`}
//                       >
//                         {description}
//                       </span>
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>
//           </nav>
//         </aside>

//         {/* Main Content + Activity */}
//         <main className="min-w-0 flex-1 lg:w-3/4">
//           <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
//             <header className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <ActiveIcon className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div className="min-w-0">
//                   <h2 className="truncate text-base font-semibold text-slate-900">
//                     {activeNav.label}
//                   </h2>
//                   <p className="truncate text-xs text-slate-500">
//                     {activeNav.description}
//                   </p>
//                 </div>
//               </div>

//               {activeTab !== "notifications" && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     openAddModal(
//                       activeTab === "departments"
//                         ? "department"
//                         : activeTab === "projects"
//                         ? "project"
//                         : "hourType"
//                     )
//                   }
//                   className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//                   style={{
//                     background: T.gradient,
//                     boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                   }}
//                 >
//                   <AiOutlinePlus className="text-base" aria-hidden="true" />
//                   Add New
//                 </button>
//               )}
//             </header>

//             {/* Tab 1: Notifications */}
//             {activeTab === "notifications" && (
//               <form onSubmit={handleSaveNotifications} className="space-y-4">
//                 <div className="space-y-3">
//                   {/* Daily Reminder */}
//                   <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
//                     <div>
//                       <h3 className="text-sm font-semibold text-slate-900">
//                         Daily Submission Reminder
//                       </h3>
//                       <p className="text-xs text-slate-500">
//                         Send an automated reminder to employees to log daily hours.
//                       </p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       {settings.notifications.dailyReminder && (
//                         <input
//                           type="time"
//                           value={settings.notifications.reminderTime}
//                           onChange={(e) =>
//                             handleNotificationField(
//                               "reminderTime",
//                               e.target.value
//                             )
//                           }
//                           className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                         />
//                       )}
//                       {renderSwitch(
//                         settings.notifications.dailyReminder,
//                         () => handleToggleNotification("dailyReminder"),
//                         "Daily submission reminder"
//                       )}
//                     </div>
//                   </div>

//                   {/* Weekly Summary */}
//                   <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
//                     <div>
//                       <h3 className="text-sm font-semibold text-slate-900">
//                         Weekly Approval Summary
//                       </h3>
//                       <p className="text-xs text-slate-500">
//                         Send a weekly digest of pending timesheets to managers.
//                       </p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       {settings.notifications.weeklySummary && (
//                         <select
//                           value={settings.notifications.weeklyDay}
//                           onChange={(e) =>
//                             handleNotificationField("weeklyDay", e.target.value)
//                           }
//                           className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                         >
//                           {["Monday", "Wednesday", "Friday", "Saturday"].map(
//                             (d) => (
//                               <option key={d} value={d}>
//                                 {d}
//                               </option>
//                             )
//                           )}
//                         </select>
//                       )}
//                       {renderSwitch(
//                         settings.notifications.weeklySummary,
//                         () => handleToggleNotification("weeklySummary"),
//                         "Weekly approval summary"
//                       )}
//                     </div>
//                   </div>

//                   {/* Overdue Alert */}
//                   <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
//                     <div>
//                       <h3 className="text-sm font-semibold text-slate-900">
//                         Overdue Timesheet Alerts
//                       </h3>
//                       <p className="text-xs text-slate-500">
//                         Alert employees and managers when a timesheet misses the
//                         deadline.
//                       </p>
//                     </div>
//                     {renderSwitch(
//                       settings.notifications.overdueAlert,
//                       () => handleToggleNotification("overdueAlert"),
//                       "Overdue timesheet alerts"
//                     )}
//                   </div>

//                   {/* Notify Manager */}
//                   <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
//                     <div>
//                       <h3 className="text-sm font-semibold text-slate-900">
//                         Notify Manager on Submission
//                       </h3>
//                       <p className="text-xs text-slate-500">
//                         Immediately notify the assigned approver when a timesheet
//                         is submitted.
//                       </p>
//                     </div>
//                     {renderSwitch(
//                       settings.notifications.notifyManager,
//                       () => handleToggleNotification("notifyManager"),
//                       "Notify manager on submission"
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex justify-end pt-2">
//                   <button
//                     type="submit"
//                     className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                     style={{
//                       background: T.gradient,
//                       boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                     }}
//                   >
//                     Save Notification Settings
//                   </button>
//                 </div>
//               </form>
//             )}

//             {/* Tab 2: Department Based Timesheets */}
//             {activeTab === "departments" && (
//               <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//                 <div className="overflow-x-auto scrollbar-thin">
//                   <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//                     <thead className="bg-slate-50/80">
//                       <tr>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Department
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Approver
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Max Hrs / Week
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Approval
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Status
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Actions
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-slate-100 bg-white">
//                       {settings.departments.map((dept) => (
//                         <tr
//                           key={dept.id}
//                           className="transition-colors hover:bg-slate-50/70"
//                         >
//                           <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
//                             {dept.department}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
//                             {dept.approver}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                             <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
//                               {dept.maxWeeklyHours} hrs
//                             </span>
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-medium text-slate-600">
//                             {dept.requireApproval ? "Required" : "Auto-Approved"}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                             {renderStatusPill(dept.status, () =>
//                               handleToggleItemStatus(
//                                 "departments",
//                                 dept,
//                                 "department"
//                               )
//                             )}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                             <div className="inline-flex items-center gap-1">
//                               <button
//                                 type="button"
//                                 onClick={() => openEditModal("department", dept)}
//                                 aria-label={`Edit ${dept.department}`}
//                                 className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600"
//                               >
//                                 <AiOutlineEdit className="text-base" />
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   handleDeleteItem(
//                                     "departments",
//                                     dept,
//                                     "department"
//                                   )
//                                 }
//                                 aria-label={`Delete ${dept.department}`}
//                                 className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
//                               >
//                                 <AiOutlineDelete className="text-base" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* Tab 3: Project Based Timesheets */}
//             {activeTab === "projects" && (
//               <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//                 <div className="overflow-x-auto scrollbar-thin">
//                   <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//                     <thead className="bg-slate-50/80">
//                       <tr>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Project
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Billing Type
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Budget Hours
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Status
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Actions
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-slate-100 bg-white">
//                       {settings.projects.map((proj) => (
//                         <tr
//                           key={proj.id}
//                           className="transition-colors hover:bg-slate-50/70"
//                         >
//                           <td className="whitespace-nowrap px-4 py-3.5">
//                             <span className="block font-medium text-slate-900">
//                               {proj.projectName}
//                             </span>
//                             <span className="block font-mono text-[11px] text-slate-400">
//                               {proj.projectCode || "—"}
//                             </span>
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                             <span
//                               className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
//                               style={
//                                 proj.billingType === "Billable"
//                                   ? {
//                                       backgroundColor: T.primarySoft,
//                                       color: T.primary,
//                                     }
//                                   : {
//                                       backgroundColor: "#f1f5f9",
//                                       color: "#475569",
//                                     }
//                               }
//                             >
//                               {proj.billingType}
//                             </span>
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center text-slate-700">
//                             {proj.budgetHours} hrs
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                             {renderStatusPill(proj.status, () =>
//                               handleToggleItemStatus(
//                                 "projects",
//                                 proj,
//                                 "projectName"
//                               )
//                             )}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                             <div className="inline-flex items-center gap-1">
//                               <button
//                                 type="button"
//                                 onClick={() => openEditModal("project", proj)}
//                                 aria-label={`Edit ${proj.projectName}`}
//                                 className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600"
//                               >
//                                 <AiOutlineEdit className="text-base" />
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   handleDeleteItem(
//                                     "projects",
//                                     proj,
//                                     "projectName"
//                                   )
//                                 }
//                                 aria-label={`Delete ${proj.projectName}`}
//                                 className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
//                               >
//                                 <AiOutlineDelete className="text-base" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* Tab 4: Type of Hours */}
//             {activeTab === "hourTypes" && (
//               <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//                 <div className="overflow-x-auto scrollbar-thin">
//                   <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//                     <thead className="bg-slate-50/80">
//                       <tr>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Hour Type
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Code
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Rate Multiplier
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Billable
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Status
//                         </th>
//                         <th className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
//                           Actions
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-slate-100 bg-white">
//                       {settings.hourTypes.map((ht) => (
//                         <tr
//                           key={ht.id}
//                           className="transition-colors hover:bg-slate-50/70"
//                         >
//                           <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">
//                             {ht.name}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center font-mono text-xs font-semibold text-slate-600">
//                             {ht.code}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                             <span
//                               className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
//                               style={{
//                                 backgroundColor: T.primarySoft,
//                                 color: T.primary,
//                               }}
//                             >
//                               {ht.multiplier}
//                             </span>
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-medium text-slate-600">
//                             {ht.billable ? "Yes" : "No"}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                             {renderStatusPill(ht.status, () =>
//                               handleToggleItemStatus("hourTypes", ht, "name")
//                             )}
//                           </td>
//                           <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                             <div className="inline-flex items-center gap-1">
//                               <button
//                                 type="button"
//                                 onClick={() => openEditModal("hourType", ht)}
//                                 aria-label={`Edit ${ht.name}`}
//                                 className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600"
//                               >
//                                 <AiOutlineEdit className="text-base" />
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   handleDeleteItem("hourTypes", ht, "name")
//                                 }
//                                 aria-label={`Delete ${ht.name}`}
//                                 className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
//                               >
//                                 <AiOutlineDelete className="text-base" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}
//           </section>

//           {/* Activity Timeline */}
//           <section className="mt-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//             <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
//               <div className="flex items-center gap-2.5">
//                 <span
//                   className="flex h-8 w-8 items-center justify-center rounded-lg"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <TiMessages className="text-base" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h2 className="font-semibold text-slate-900">Activities</h2>
//                   <p className="text-[11px] text-slate-400">
//                     Recent changes in TimeSheet settings
//                   </p>
//                 </div>
//               </div>
//               {activities.length > 0 && (
//                 <span
//                   className="rounded-full px-2.5 py-1 text-[11px] font-bold"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   {activities.length}
//                 </span>
//               )}
//             </div>

//             <div className="p-4 sm:p-6">
//               {activities.length === 0 ? (
//                 <div className="flex flex-col items-center justify-center py-8 text-center">
//                   <div
//                     className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//                     style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                   >
//                     <TiMessages className="text-2xl" aria-hidden="true" />
//                   </div>
//                   <p className="text-sm font-medium text-slate-700">
//                     No recent activities
//                   </p>
//                   <p className="text-xs text-slate-400">
//                     Timesheet configuration updates will appear here.
//                   </p>
//                 </div>
//               ) : (
//                 <ul className="space-y-4">
//                   {activities.map((act, index) => (
//                     <li key={act.id} className="relative flex gap-3">
//                       {index !== activities.length - 1 && (
//                         <span
//                           aria-hidden="true"
//                           className="absolute bottom-0 left-4 top-10 w-px bg-slate-200"
//                         />
//                       )}
//                       <div
//                         className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white"
//                         style={{ background: T.gradientBr }}
//                       >
//                         A
//                       </div>
//                       <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
//                         <p className="text-sm font-medium text-slate-800">
//                           {act.description}
//                         </p>
//                         <p className="mt-1 text-xs text-slate-400">
//                           {act.timestamp}
//                         </p>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </section>
//         </main>
//       </div>

//       {/* Add / Edit Modal */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           onClick={closeModal}
//         >
//           <form
//             onSubmit={handleModalSubmit}
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <ActiveIcon className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h3 className="text-base font-bold text-slate-900">
//                     {editingItem ? "Edit" : "Add"}{" "}
//                     {modalMode === "department"
//                       ? "Department Rule"
//                       : modalMode === "project"
//                       ? "Project Timesheet"
//                       : "Hour Type"}
//                   </h3>
//                   <p className="text-xs text-slate-500">
//                     Configure timesheet tracking parameters.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" />
//               </button>
//             </div>

//             <div className="mt-5 space-y-4">
//               {modalMode === "department" && (
//                 <>
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                       Department Name *
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       value={formData.department || ""}
//                       onChange={(e) =>
//                         setFormData({ ...formData, department: e.target.value })
//                       }
//                       placeholder="e.g. Marketing"
//                       className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     />
//                   </div>
//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                         Approver Role
//                       </label>
//                       <select
//                         value={formData.approver || "Reporting Manager"}
//                         onChange={(e) =>
//                           setFormData({ ...formData, approver: e.target.value })
//                         }
//                         className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                       >
//                         <option value="Reporting Manager">
//                           Reporting Manager
//                         </option>
//                         <option value="Department Head">Department Head</option>
//                         <option value="HR Admin">HR Admin</option>
//                       </select>
//                     </div>
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                         Max Hrs / Week
//                       </label>
//                       <input
//                         type="number"
//                         min="1"
//                         max="168"
//                         value={formData.maxWeeklyHours || "40"}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             maxWeeklyHours: e.target.value,
//                           })
//                         }
//                         className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                       />
//                     </div>
//                   </div>
//                   <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-700">
//                     <span>Require Manager Approval</span>
//                     <input
//                       type="checkbox"
//                       checked={Boolean(formData.requireApproval)}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           requireApproval: e.target.checked,
//                         })
//                       }
//                       className="h-4 w-4 accent-[var(--primary)]"
//                     />
//                   </label>
//                 </>
//               )}

//               {modalMode === "project" && (
//                 <>
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                       Project Name *
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       value={formData.projectName || ""}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           projectName: e.target.value,
//                         })
//                       }
//                       placeholder="e.g. Client Portal"
//                       className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     />
//                   </div>
//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                         Project Code
//                       </label>
//                       <input
//                         type="text"
//                         value={formData.projectCode || ""}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             projectCode: e.target.value,
//                           })
//                         }
//                         placeholder="e.g. PRJ-103"
//                         className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                       />
//                     </div>
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                         Budget Hours
//                       </label>
//                       <input
//                         type="number"
//                         min="1"
//                         value={formData.budgetHours || "160"}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             budgetHours: e.target.value,
//                           })
//                         }
//                         className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                       Billing Type
//                     </label>
//                     <select
//                       value={formData.billingType || "Billable"}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           billingType: e.target.value,
//                         })
//                       }
//                       className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     >
//                       <option value="Billable">Billable</option>
//                       <option value="Non-Billable">Non-Billable</option>
//                     </select>
//                   </div>
//                 </>
//               )}

//               {modalMode === "hourType" && (
//                 <>
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                       Hour Type Name *
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       value={formData.name || ""}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       placeholder="e.g. Weekend Shift"
//                       className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     />
//                   </div>
//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                         Code
//                       </label>
//                       <input
//                         type="text"
//                         value={formData.code || ""}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             code: e.target.value.toUpperCase(),
//                           })
//                         }
//                         placeholder="e.g. WKD"
//                         className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm uppercase outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                       />
//                     </div>
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                         Multiplier
//                       </label>
//                       <select
//                         value={formData.multiplier || "1.0x"}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             multiplier: e.target.value,
//                           })
//                         }
//                         className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                       >
//                         <option value="1.0x">1.0x</option>
//                         <option value="1.25x">1.25x</option>
//                         <option value="1.5x">1.5x</option>
//                         <option value="2.0x">2.0x</option>
//                       </select>
//                     </div>
//                   </div>
//                   <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-700">
//                     <span>Billable Hours</span>
//                     <input
//                       type="checkbox"
//                       checked={Boolean(formData.billable)}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           billable: e.target.checked,
//                         })
//                       }
//                       className="h-4 w-4 accent-[var(--primary)]"
//                     />
//                   </label>
//                 </>
//               )}
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="rounded-xl px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 {editingItem ? "Save Changes" : "Add"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Success Toast */}
//       {showToast && (
//         <div
//           role="status"
//           aria-live="polite"
//           className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100"
//         >
//           <span
//             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <BsCheck2Circle className="text-lg" aria-hidden="true" />
//           </span>
//           <p className="text-sm font-medium text-slate-800">{toastMessage}</p>
//           <button
//             type="button"
//             onClick={() => setShowToast(false)}
//             aria-label="Dismiss notification"
//             className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//           >
//             <AiOutlineClose className="text-sm" aria-hidden="true" />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default TimeSheet;





// src/admin/options/company_settings/TimeSheet.jsx
import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { BsCheck2Circle } from "react-icons/bs";
import { TiMessages } from "react-icons/ti";
import {
  AiOutlineBell, AiOutlineAppstore, AiOutlineProject,
  AiOutlineClockCircle, AiOutlinePlus, AiOutlineEdit,
  AiOutlineDelete, AiOutlineClose, AiOutlineLoading3Quarters,
} from "react-icons/ai";
import { orgService } from "../../../services/api";
import { timesheetService } from "../../../services/api";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  primaryBorder: "var(--primary-border, #fed7aa)",
  gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
  gradientBr: "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const NAV_ITEMS = [
  { id: "notifications", label: "Timesheet Notifications", description: "Reminders, alerts & submission rules", Icon: AiOutlineBell },
  { id: "departments", label: "Department Based", description: "Approval & weekly hour limits by team", Icon: AiOutlineAppstore },
  { id: "projects", label: "Project Based", description: "Billable tracking & project budgets", Icon: AiOutlineProject },
  { id: "hourTypes", label: "Type of Hours", description: "Regular, overtime & multiplier rates", Icon: AiOutlineClockCircle },
];

const DEFAULT_NOTIF = {
  daily_reminder: true, reminder_time: "17:30",
  weekly_summary: true, weekly_day: "Friday",
  overdue_alert: true, notify_manager: true,
};

function TimeSheet() {
  const [activeTab, setActiveTab] = useState("notifications");
  const [notifications, setNotifications] = useState(DEFAULT_NOTIF);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [hourTypes, setHourTypes] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingNotif, setSavingNotif] = useState(false);

  // lookup data for modals
  const [allDepartments, setAllDepartments] = useState([]);
  const [allProjects, setAllProjects] = useState([]);

  // modal state
  const [modalMode, setModalMode] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);

  // toast
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimerRef = useRef(null);

  const triggerToast = useCallback((msg) => {
    setToastMessage(msg);
    setShowToast(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setShowToast(false), 2500);
  }, []);

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  // ── load ─────────────────────────────────────────────
  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      // seed defaults if fresh company, then load bundle
      let bundle;
      try {
        bundle = await timesheetService.getBundle();
        if (!bundle?.hourTypes?.length) {
          bundle = await timesheetService.seedDefaults();
        }
      } catch (e) {
        console.warn("bundle failed, seeding:", e?.message);
        bundle = await timesheetService.seedDefaults();
      }

      setNotifications({ ...DEFAULT_NOTIF, ...(bundle.notifications || {}) });
      setDepartments(bundle.departments || []);
      setProjects(bundle.projects || []);
      setHourTypes(bundle.hourTypes || []);
      setActivities(bundle.activities || []);

      // org lookups (for adding rules)
      const [dRes, pRes] = await Promise.allSettled([
        orgService.listDepartments(),
        // If you don't have a projects listing in orgService, fall back to api.get("/projects")
        Promise.resolve([]),
      ]);
      if (dRes.status === "fulfilled") setAllDepartments(dRes.value || []);
      if (pRes.status === "fulfilled") setAllProjects(pRes.value || []);
    } catch (err) {
      console.error(err);
      triggerToast("Failed to load timesheet settings");
    } finally {
      setLoading(false);
    }
  }, [triggerToast]);

  useEffect(() => { loadAll(); }, [loadAll]);

  // ── notifications ────────────────────────────────────
  const saveNotifications = async (e) => {
    e.preventDefault();
    setSavingNotif(true);
    try {
      const updated = await timesheetService.updateNotifications(notifications);
      setNotifications({ ...DEFAULT_NOTIF, ...updated });
      triggerToast("Notification settings saved!");
      const fresh = await timesheetService.listActivities(30);
      setActivities(fresh);
    } catch (err) {
      triggerToast(err?.response?.data?.detail || "Failed to save");
    } finally {
      setSavingNotif(false);
    }
  };

  const toggleNotif = (key) =>
    setNotifications((n) => ({ ...n, [key]: !n[key] }));
  const setNotifField = (key, value) =>
    setNotifications((n) => ({ ...n, [key]: value }));

  // ── modals ───────────────────────────────────────────
  const closeModal = () => {
    setModalMode(null);
    setEditingItem(null);
    setFormData({});
    setSaving(false);
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape" && modalMode) closeModal(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalMode]);

  const openAddModal = (mode) => {
    setModalMode(mode);
    setEditingItem(null);
    if (mode === "department") {
      setFormData({
        department_id: "", approver: "Reporting Manager",
        max_weekly_hours: 40, require_approval: true, status: "Active",
      });
    } else if (mode === "project") {
      setFormData({
        project_id: "", project_code: "", billing_type: "Billable",
        budget_hours: 160, status: "Active",
      });
    } else if (mode === "hourType") {
      setFormData({
        name: "", code: "", multiplier: "1.0x",
        billable: true, status: "Active",
      });
    }
  };

  const openEditModal = (mode, item) => {
    setModalMode(mode);
    setEditingItem(item);
    setFormData({ ...item });
  };

  const submitModal = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (modalMode === "department") {
        const payload = {
          department_id: Number(formData.department_id),
          approver: formData.approver,
          max_weekly_hours: Number(formData.max_weekly_hours),
          require_approval: !!formData.require_approval,
          status: formData.status,
        };
        if (editingItem) {
          await timesheetService.updateDepartment(editingItem.id, {
            approver: payload.approver,
            max_weekly_hours: payload.max_weekly_hours,
            require_approval: payload.require_approval,
            status: payload.status,
          });
          triggerToast("Department rule updated!");
        } else {
          await timesheetService.createDepartment(payload);
          triggerToast("Department rule added!");
        }
      } else if (modalMode === "project") {
        const payload = {
          project_id: Number(formData.project_id),
          project_code: formData.project_code || null,
          billing_type: formData.billing_type,
          budget_hours: Number(formData.budget_hours),
          status: formData.status,
        };
        if (editingItem) {
          await timesheetService.updateProject(editingItem.id, {
            project_code: payload.project_code,
            billing_type: payload.billing_type,
            budget_hours: payload.budget_hours,
            status: payload.status,
          });
          triggerToast("Project timesheet updated!");
        } else {
          await timesheetService.createProject(payload);
          triggerToast("Project timesheet added!");
        }
      } else if (modalMode === "hourType") {
        const payload = {
          name: formData.name.trim(),
          code: formData.code.trim().toUpperCase(),
          multiplier: formData.multiplier,
          billable: !!formData.billable,
          status: formData.status,
        };
        if (editingItem) {
          await timesheetService.updateHourType(editingItem.id, payload);
          triggerToast("Hour type updated!");
        } else {
          await timesheetService.createHourType(payload);
          triggerToast("Hour type added!");
        }
      }

      const [d, p, h, a] = await Promise.all([
        timesheetService.listDepartments(),
        timesheetService.listProjects(),
        timesheetService.listHourTypes(),
        timesheetService.listActivities(30),
      ]);
      setDepartments(d); setProjects(p); setHourTypes(h); setActivities(a);
      closeModal();
    } catch (err) {
      triggerToast(err?.response?.data?.detail || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  // ── toggle / delete ──────────────────────────────────
  const toggleStatus = async (section, item) => {
    try {
      if (section === "departments") await timesheetService.toggleDepartment(item.id);
      else if (section === "projects") await timesheetService.toggleProject(item.id);
      else if (section === "hourTypes") await timesheetService.toggleHourType(item.id);

      const [d, p, h, a] = await Promise.all([
        timesheetService.listDepartments(),
        timesheetService.listProjects(),
        timesheetService.listHourTypes(),
        timesheetService.listActivities(30),
      ]);
      setDepartments(d); setProjects(p); setHourTypes(h); setActivities(a);
      triggerToast("Status updated");
    } catch (err) {
      triggerToast(err?.response?.data?.detail || "Failed to update");
    }
  };

  const deleteItem = async (section, item) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      if (section === "departments") await timesheetService.deleteDepartment(item.id);
      else if (section === "projects") await timesheetService.deleteProject(item.id);
      else if (section === "hourTypes") await timesheetService.deleteHourType(item.id);

      const [d, p, h, a] = await Promise.all([
        timesheetService.listDepartments(),
        timesheetService.listProjects(),
        timesheetService.listHourTypes(),
        timesheetService.listActivities(30),
      ]);
      setDepartments(d); setProjects(p); setHourTypes(h); setActivities(a);
      triggerToast("Deleted");
    } catch (err) {
      triggerToast(err?.response?.data?.detail || "Failed to delete");
    }
  };

  // ── derived ──────────────────────────────────────────
  const activeNav = useMemo(
    () => NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0],
    [activeTab]
  );
  const ActiveIcon = activeNav.Icon;

  const renderStatusPill = (status, onClick) => {
    const isActive = status === "Active";
    return (
      <button
        type="button"
        onClick={onClick}
        title="Click to toggle status"
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition hover:opacity-80 ${
          isActive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-rose-500"}`} />
        {status}
      </button>
    );
  };

  const renderSwitch = (checked, onChange, label) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
      style={{ background: checked ? T.gradient : "#cbd5e1" }}
    >
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <AiOutlineLoading3Quarters className="animate-spin text-3xl text-[var(--primary)]" />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar / Mobile Tab Bar */}
        <aside className="lg:w-1/4">
          <nav aria-label="Timesheet configuration sections" className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-20">
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
              {NAV_ITEMS.map(({ id, label, description, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] lg:w-full ${
                      isActive ? "text-white shadow-md" : "text-slate-600 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                    }`}
                    style={isActive ? { background: T.gradient, boxShadow: `0 6px 18px -8px ${T.primaryRing}` } : undefined}
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isActive ? "bg-white/25 text-white" : "bg-[var(--primary-soft)] text-[var(--primary)] group-hover:bg-white"
                    }`}>
                      <Icon className="text-base" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{label}</span>
                      <span className={`mt-0.5 hidden truncate text-[11px] font-normal lg:block ${isActive ? "text-white/75" : "text-slate-400"}`}>
                        {description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        <main className="min-w-0 flex-1 lg:w-3/4">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
            <header className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                  <ActiveIcon className="text-lg" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-slate-900">{activeNav.label}</h2>
                  <p className="truncate text-xs text-slate-500">{activeNav.description}</p>
                </div>
              </div>
              {activeTab !== "notifications" && (
                <button
                  type="button"
                  onClick={() => openAddModal(activeTab === "departments" ? "department" : activeTab === "projects" ? "project" : "hourType")}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm"
                  style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}
                >
                  <AiOutlinePlus className="text-base" /> Add New
                </button>
              )}
            </header>

            {/* Notifications tab */}
            {activeTab === "notifications" && (
              <form onSubmit={saveNotifications} className="space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Daily Submission Reminder</h3>
                      <p className="text-xs text-slate-500">Send an automated reminder to employees to log daily hours.</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {notifications.daily_reminder && (
                        <input
                          type="time"
                          value={notifications.reminder_time}
                          onChange={(e) => setNotifField("reminder_time", e.target.value)}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                        />
                      )}
                      {renderSwitch(notifications.daily_reminder, () => toggleNotif("daily_reminder"), "Daily reminder")}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Weekly Approval Summary</h3>
                      <p className="text-xs text-slate-500">Send a weekly digest of pending timesheets to managers.</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {notifications.weekly_summary && (
                        <select
                          value={notifications.weekly_day}
                          onChange={(e) => setNotifField("weekly_day", e.target.value)}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none"
                        >
                          {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      )}
                      {renderSwitch(notifications.weekly_summary, () => toggleNotif("weekly_summary"), "Weekly summary")}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Overdue Timesheet Alerts</h3>
                      <p className="text-xs text-slate-500">Alert employees and managers when a timesheet misses the deadline.</p>
                    </div>
                    {renderSwitch(notifications.overdue_alert, () => toggleNotif("overdue_alert"), "Overdue alerts")}
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Notify Manager on Submission</h3>
                      <p className="text-xs text-slate-500">Immediately notify the assigned approver when a timesheet is submitted.</p>
                    </div>
                    {renderSwitch(notifications.notify_manager, () => toggleNotif("notify_manager"), "Notify manager")}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={savingNotif}
                    className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                    style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}
                  >
                    {savingNotif ? "Saving…" : "Save Notification Settings"}
                  </button>
                </div>
              </form>
            )}

            {/* Departments tab */}
            {activeTab === "departments" && (
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                    <thead className="bg-slate-50/80">
                      <tr>
                        {["Department","Approver","Max Hrs / Week","Approval","Status","Actions"].map((h) => (
                          <th key={h} className={`whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 ${h === "Actions" ? "text-right" : h === "Max Hrs / Week" || h === "Approval" || h === "Status" ? "text-center" : ""}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {departments.length === 0 ? (
                        <tr><td colSpan={6} className="py-12 text-center text-sm text-slate-400">No department rules yet.</td></tr>
                      ) : departments.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3.5 font-medium text-slate-900">{row.department_name}</td>
                          <td className="px-4 py-3.5 text-slate-600">{row.approver}</td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">{row.max_weekly_hours} hrs</span>
                          </td>
                          <td className="px-4 py-3.5 text-center text-xs font-medium text-slate-600">
                            {row.require_approval ? "Required" : "Auto-Approved"}
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            {renderStatusPill(row.status, () => toggleStatus("departments", row))}
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button onClick={() => openEditModal("department", row)} className="rounded-lg p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600">
                                <AiOutlineEdit className="text-base" />
                              </button>
                              <button onClick={() => deleteItem("departments", row)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600">
                                <AiOutlineDelete className="text-base" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Projects tab */}
            {activeTab === "projects" && (
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                    <thead className="bg-slate-50/80">
                      <tr>
                        {["Project","Billing Type","Budget Hours","Status","Actions"].map((h) => (
                          <th key={h} className={`whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 ${h === "Actions" ? "text-right" : "text-center"}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {projects.length === 0 ? (
                        <tr><td colSpan={5} className="py-12 text-center text-sm text-slate-400">No project rules yet.</td></tr>
                      ) : projects.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3.5">
                            <span className="block font-medium text-slate-900">{row.project_name}</span>
                            <span className="block font-mono text-[11px] text-slate-400">{row.project_code || "—"}</span>
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={row.billing_type === "Billable" ? { backgroundColor: T.primarySoft, color: T.primary } : { backgroundColor: "#f1f5f9", color: "#475569" }}>
                              {row.billing_type}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-center text-slate-700">{row.budget_hours} hrs</td>
                          <td className="px-4 py-3.5 text-center">{renderStatusPill(row.status, () => toggleStatus("projects", row))}</td>
                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button onClick={() => openEditModal("project", row)} className="rounded-lg p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600">
                                <AiOutlineEdit className="text-base" />
                              </button>
                              <button onClick={() => deleteItem("projects", row)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600">
                                <AiOutlineDelete className="text-base" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Hour Types tab */}
            {activeTab === "hourTypes" && (
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                    <thead className="bg-slate-50/80">
                      <tr>
                        {["Hour Type","Code","Rate Multiplier","Billable","Status","Actions"].map((h) => (
                          <th key={h} className={`whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 ${h === "Actions" ? "text-right" : "text-center"}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {hourTypes.length === 0 ? (
                        <tr><td colSpan={6} className="py-12 text-center text-sm text-slate-400">No hour types yet.</td></tr>
                      ) : hourTypes.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3.5 font-medium text-slate-900">{row.name}</td>
                          <td className="px-4 py-3.5 text-center font-mono text-xs font-semibold text-slate-600">{row.code}</td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ backgroundColor: T.primarySoft, color: T.primary }}>{row.multiplier}</span>
                          </td>
                          <td className="px-4 py-3.5 text-center text-xs font-medium text-slate-600">{row.billable ? "Yes" : "No"}</td>
                          <td className="px-4 py-3.5 text-center">{renderStatusPill(row.status, () => toggleStatus("hourTypes", row))}</td>
                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button onClick={() => openEditModal("hourType", row)} className="rounded-lg p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600">
                                <AiOutlineEdit className="text-base" />
                              </button>
                              <button onClick={() => deleteItem("hourTypes", row)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600">
                                <AiOutlineDelete className="text-base" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          {/* Activity timeline */}
          <section className="mt-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                  <TiMessages className="text-base" />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-900">Activities</h2>
                  <p className="text-[11px] text-slate-400">Recent changes in TimeSheet settings</p>
                </div>
              </div>
              {activities.length > 0 && (
                <span className="rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                  {activities.length}
                </span>
              )}
            </div>
            <div className="p-4 sm:p-6">
              {activities.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                    <TiMessages className="text-2xl" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">No recent activities</p>
                  <p className="text-xs text-slate-400">Timesheet configuration updates will appear here.</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {activities.map((act, index) => (
                    <li key={act.id} className="relative flex gap-3">
                      {index !== activities.length - 1 && (
                        <span className="absolute bottom-0 left-4 top-10 w-px bg-slate-200" />
                      )}
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white" style={{ background: T.gradientBr }}>
                        {(act.actor_name || "A").charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
                        <p className="text-sm font-medium text-slate-800">{act.description}</p>
                        <p className="mt-1 text-xs text-slate-400">
                          {new Date(act.created_at).toLocaleString()}
                          {act.actor_name && ` · ${act.actor_name}`}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={closeModal}>
          <form onSubmit={submitModal} onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                  <ActiveIcon className="text-lg" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {editingItem ? "Edit" : "Add"} {modalMode === "department" ? "Department Rule" : modalMode === "project" ? "Project Timesheet" : "Hour Type"}
                  </h3>
                  <p className="text-xs text-slate-500">Configure timesheet tracking parameters.</p>
                </div>
              </div>
              <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                <AiOutlineClose className="text-base" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {modalMode === "department" && (
                <>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Department *</label>
                    <select
                      required
                      disabled={!!editingItem}
                      value={formData.department_id || ""}
                      onChange={(e) => setFormData({ ...formData, department_id: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)] disabled:opacity-60"
                    >
                      <option value="">Select department</option>
                      {allDepartments.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Approver Role</label>
                      <select
                        value={formData.approver || "Reporting Manager"}
                        onChange={(e) => setFormData({ ...formData, approver: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                      >
                        <option>Reporting Manager</option>
                        <option>Department Head</option>
                        <option>HR Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Max Hrs / Week</label>
                      <input
                        type="number" min="1" max="168"
                        value={formData.max_weekly_hours || 40}
                        onChange={(e) => setFormData({ ...formData, max_weekly_hours: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-700">
                    <span>Require Manager Approval</span>
                    <input type="checkbox" checked={!!formData.require_approval} onChange={(e) => setFormData({ ...formData, require_approval: e.target.checked })} className="h-4 w-4 accent-[var(--primary)]" />
                  </label>
                </>
              )}

              {modalMode === "project" && (
                <>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Project *</label>
                    <select
                      required
                      disabled={!!editingItem}
                      value={formData.project_id || ""}
                      onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none disabled:opacity-60"
                    >
                      <option value="">Select project</option>
                      {allProjects.map((p) => (
                        <option key={p.id} value={p.id}>{p.project_name || p.projectName}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Project Code</label>
                      <input type="text" value={formData.project_code || ""} onChange={(e) => setFormData({ ...formData, project_code: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Budget Hours</label>
                      <input type="number" min="1" value={formData.budget_hours || 160} onChange={(e) => setFormData({ ...formData, budget_hours: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Billing Type</label>
                    <select value={formData.billing_type || "Billable"} onChange={(e) => setFormData({ ...formData, billing_type: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none">
                      <option>Billable</option>
                      <option>Non-Billable</option>
                    </select>
                  </div>
                </>
              )}

              {modalMode === "hourType" && (
                <>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Hour Type Name *</label>
                    <input type="text" required value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Code</label>
                      <input type="text" value={formData.code || ""} onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm uppercase outline-none" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Multiplier</label>
                      <select value={formData.multiplier || "1.0x"} onChange={(e) => setFormData({ ...formData, multiplier: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none">
                        {["1.0x","1.25x","1.5x","2.0x"].map((m) => <option key={m}>{m}</option>)}
                      </select>
                    </div>
                  </div>
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-700">
                    <span>Billable Hours</span>
                    <input type="checkbox" checked={!!formData.billable} onChange={(e) => setFormData({ ...formData, billable: e.target.checked })} className="h-4 w-4 accent-[var(--primary)]" />
                  </label>
                </>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" disabled={saving} className="rounded-xl px-5 py-2 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60" style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}>
                {saving ? "Saving…" : editingItem ? "Save Changes" : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {showToast && (
        <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
            <BsCheck2Circle className="text-lg" />
          </span>
          <p className="text-sm font-medium text-slate-800">{toastMessage}</p>
          <button type="button" onClick={() => setShowToast(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <AiOutlineClose className="text-sm" />
          </button>
        </div>
      )}
    </div>
  );
}

export default TimeSheet;