// import React, { useEffect, useState } from "react";
// import { TiMessages } from "react-icons/ti";

// import HRRequestNotification from "./HrRequestNotification";
// import PayrollNotifications from "./PayrollNotification";
// import BillingNotification from "./BillingNotification";
// import ReplyToEmail from "./ReplyToEmail";
// import BirthdayReminder from "./BirthdayRemainder";
// import WorkAnniversaries from "./WorkAnniversaries";

// const NotificationNavigation = () => {
//   const [activeCard, setActiveCard] = useState("card1");
//   const [HrRequestActivityLog, HrRequestSetActivityLog] = useState([]);
//   const [PayrollActivityLog, SetPayrollActivityLog] = useState([]);
//   const [BillingActivityLog, SetBillingPayrollActivityLog] = useState([]);
//   const [ReplyMailActivityLog, SetReplyMailActivityLog] = useState([]);
//   const [WorkAnniversaryMailActivityLog, SetWorkAnniversaryMailActivityLog] =
//     useState([]);
//   const [
//     BirthDayRemainderMailActivityLog,
//     SetBirthDayRemainderMailActivityLog,
//   ] = useState([]);

//   // Function to fetch and sort logs from local storage
//   const fetchAndSortLogs = (key, setLog) => {
//     const log = JSON.parse(localStorage.getItem(key)) || [];
//     const sortedLog = log.sort(
//       (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
//     );
//     setLog(sortedLog);
//   };

//   useEffect(() => {
//     fetchAndSortLogs("activityLogHrRequest", HrRequestSetActivityLog);
//   }, []);
//   useEffect(() => {
//     fetchAndSortLogs("activityLogPayrollRequest", SetPayrollActivityLog);
//   }, []);
//   useEffect(() => {
//     fetchAndSortLogs("activityLogBilling", SetBillingPayrollActivityLog);
//   }, []);
//   useEffect(() => {
//     fetchAndSortLogs("activityLogReplyMail", SetReplyMailActivityLog);
//   }, []);
//   useEffect(() => {
//     fetchAndSortLogs(
//       "activityLogWorkAnniversaryMail",
//       SetWorkAnniversaryMailActivityLog
//     );
//   }, []);
//   useEffect(() => {
//     fetchAndSortLogs(
//       "activityLogBirthDayRemainderMail",
//       SetBirthDayRemainderMailActivityLog
//     );
//   }, []);

//   const data = [
//     { id: "card1", title: "HR Request Notification" },
//     { id: "card2", title: "Payroll Notifications" },
//     { id: "card3", title: "Billing Notification" },
//     { id: "card4", title: "Reply To Email" },
//     { id: "card5", title: "Birthday Reminder" },
//     { id: "card6", title: "Work Anniversaries" },
//   ];

//   const handleCardClick = (cardId) => {
//     setActiveCard(cardId);
//   };

//   const renderActiveComponent = () => {
//     switch (activeCard) {
//       case "card1":
//         return <HRRequestNotification />;
//       case "card2":
//         return <PayrollNotifications />;
//       case "card3":
//         return <BillingNotification />;
//       case "card4":
//         return <ReplyToEmail />;
//       case "card5":
//         return <BirthdayReminder />;
//       case "card6":
//         return <WorkAnniversaries />;
//       default:
//         return <div>Select a leave type to see details.</div>;
//     }
//   };

//   return (
//     <div className="p-2 h-auto">
//       <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
//         <div className="md:col-span-1 p-4 mt-4">
//           <div className="flex flex-col  gap-4">
//             {data.map(({ id, title }) => (
//               <div
//                 key={id}
//                 className={`bg-white w-60  h-12 rounded text-center cursor-pointer flex items-center justify-center ${
//                   activeCard === id
//                     ? "text-white bg-gradient-to-r rounded-lg from-[#E65F2B] to-[#FFC252]"
//                     : "text-[#E65F2B] rounded-lg bg-white"
//                 }`}
//                 onClick={() => handleCardClick(id)}
//               >
//                 <div className="w-full md:w-64 h-[60px] text-center justify-center items-center flex">
//                   <h3 className="">{title}</h3>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="h-auto md:col-span-4 p-4">
//           {renderActiveComponent()}
//         </div>
//       </div>

//       <div className="mt-10 text-sm lg:text-lg h-screen overflow-y-scroll">
//         <div className="flex px-4">
//           <p className="">
//             <TiMessages className="w-6 text-[#e65f2b] h-6" />
//           </p>
//           <p className="flex pl-1 font-medium text-lg text-[#e65f2b]">
//             Activity
//           </p>
//         </div>
//         <hr className="border border-[#e65f2b]" />
//         <div className="mt-2   p-5 text-[#e65f2b]">
//           {HrRequestActivityLog.length === 0 ? (
//             <p></p>
//           ) : (
//             <>
//               <p>HR Request activity</p>
//               <ul className="list-disc list-inside">
//                 {HrRequestActivityLog.map((entry, index) => (
//                   <li key={index} className="mb-2">
//                     <strong>{entry.timestamp}:</strong> {entry.admin} -{" "}
//                     {entry.action}
//                   </li>
//                 ))}
//               </ul>
//               <hr className="border border-[#e65f2b]" />
//             </>
//           )}
//         </div>

//         <div className="p-5  text-[#e65f2b]">
//           {PayrollActivityLog.length === 0 ? (
//             <p></p>
//           ) : (
//             <>
//               <p>Payroll activity</p>
//               <ul className="list-disc list-inside">
//                 {PayrollActivityLog.map((entry, index) => (
//                   <li key={index} className="mb-2">
//                     <strong>{entry.timestamp}:</strong> {entry.admin} -{" "}
//                     {entry.action}
//                   </li>
//                 ))}
//               </ul>
//               <hr className="border border-[#e65f2b]" />
//             </>
//           )}
//         </div>
//         <div className="p-5   text-[#e65f2b]">
//           {BillingActivityLog.length === 0 ? (
//             <p></p>
//           ) : (
//             <>
//               <p>Billing activity</p>
//               <ul className="list-disc list-inside">
//                 {BillingActivityLog.map((entry, index) => (
//                   <li key={index} className="mb-2">
//                     <strong>{entry.timestamp}:</strong> {entry.admin} -{" "}
//                     {entry.action}
//                   </li>
//                 ))}
//               </ul>
//               <hr className="border border-[#e65f2b]" />
//             </>
//           )}
//         </div>

//         <div className="p-5   text-[#e65f2b]">
//           {ReplyMailActivityLog.length === 0 ? (
//             <p></p>
//           ) : (
//             <>
//               <p>Reply Mail Activity</p>
//               <ul className="list-disc list-inside">
//                 {ReplyMailActivityLog.map((entry, index) => (
//                   <li key={index} className="mb-2">
//                     <strong>{entry.timestamp}:</strong> {entry.admin} -{" "}
//                     {entry.action}
//                   </li>
//                 ))}
//               </ul>
//               <hr className="border border-[#e65f2b]" />
//             </>
//           )}
//         </div>

//         <div className="p-5  text-[#e65f2b]">
//           {WorkAnniversaryMailActivityLog.length === 0 ? (
//             <p></p>
//           ) : (
//             <>
//               <p>Work Anniversary Mail Activity</p>
//               <ul className="list-disc list-inside">
//                 {WorkAnniversaryMailActivityLog.map((entry, index) => (
//                   <li key={index} className="mb-2">
//                     <strong>{entry.timestamp}:</strong> {entry.admin} -{" "}
//                     {entry.action}
//                   </li>
//                 ))}
//               </ul>
//               <hr className="border border-[#e65f2b]" />
//             </>
//           )}
//         </div>

//         <div className="p-5   text-[#e65f2b]">
//           {BirthDayRemainderMailActivityLog.length === 0 ? (
//             <p></p>
//           ) : (
//             <>
//               <p>Birthday Remainder Mail Activity</p>
//               <ul className="list-disc list-inside">
//                 {BirthDayRemainderMailActivityLog.map((entry, index) => (
//                   <li key={index} className="mb-2">
//                     <strong>{entry.timestamp}:</strong> {entry.admin} -{" "}
//                     {entry.action}
//                   </li>
//                 ))}
//               </ul>
//               <hr className="border border-[#e65f2b]" />
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NotificationNavigation;








// src/admin/options/company_settings/notifications/NotificationNavigation.jsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { TiMessages } from "react-icons/ti";
import {
  AiOutlineUsergroupAdd,
  AiOutlineDollarCircle,
  AiOutlineFileText,
  AiOutlineMail,
  AiOutlineGift,
  AiOutlineTrophy,
} from "react-icons/ai";

import HRRequestNotification from "./HrRequestNotification";
import PayrollNotifications from "./PayrollNotification";
import BillingNotification from "./BillingNotification";
import ReplyToEmail from "./ReplyToEmail";
import BirthdayReminder from "./BirthdayRemainder";
import WorkAnniversaries from "./WorkAnniversaries";

// Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
  gradientBr:
    "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const NAV_ITEMS = [
  {
    id: "card1",
    title: "HR Request Notification",
    description: "Manage HR request recipients",
    Icon: AiOutlineUsergroupAdd,
  },
  {
    id: "card2",
    title: "Payroll Notifications",
    description: "Configure payroll alert recipients",
    Icon: AiOutlineDollarCircle,
  },
  {
    id: "card3",
    title: "Billing Notification",
    description: "Invoice & billing contact alerts",
    Icon: AiOutlineFileText,
  },
  {
    id: "card4",
    title: "Reply To Email",
    description: "Default reply-to address settings",
    Icon: AiOutlineMail,
  },
  {
    id: "card5",
    title: "Birthday Reminder",
    description: "Automated employee birthday wishes",
    Icon: AiOutlineGift,
  },
  {
    id: "card6",
    title: "Work Anniversaries",
    description: "Milestone & anniversary alerts",
    Icon: AiOutlineTrophy,
  },
];

const LOG_SOURCES = [
  { key: "activityLogHrRequest", category: "HR Request" },
  { key: "activityLogPayrollRequest", category: "Payroll" },
  { key: "activityLogBilling", category: "Billing" },
  { key: "activityLogReplyMail", category: "Reply Mail" },
  { key: "activityLogWorkAnniversaryMail", category: "Work Anniversary" },
  { key: "activityLogBirthDayRemainderMail", category: "Birthday Reminder" },
];

const safeReadLogs = (key, category) => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.map((entry) => ({ ...entry, category }))
      : [];
  } catch {
    return [];
  }
};

const NotificationNavigation = () => {
  const [activeCard, setActiveCard] = useState("card1");
  const [allLogs, setAllLogs] = useState([]);

  const refreshAllLogs = useCallback(() => {
    const merged = LOG_SOURCES.flatMap(({ key, category }) =>
      safeReadLogs(key, category)
    ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    setAllLogs(merged);
  }, []);

  useEffect(() => {
    refreshAllLogs();
  }, [refreshAllLogs]);

  const activeNav = useMemo(
    () => NAV_ITEMS.find((item) => item.id === activeCard) ?? NAV_ITEMS[0],
    [activeCard]
  );
  const ActiveIcon = activeNav.Icon;

  const renderActiveComponent = () => {
    switch (activeCard) {
      case "card1":
        return <HRRequestNotification onActivityLogged={refreshAllLogs} />;
      case "card2":
        return <PayrollNotifications onActivityLogged={refreshAllLogs} />;
      case "card3":
        return <BillingNotification onActivityLogged={refreshAllLogs} />;
      case "card4":
        return <ReplyToEmail onActivityLogged={refreshAllLogs} />;
      case "card5":
        return <BirthdayReminder onActivityLogged={refreshAllLogs} />;
      case "card6":
        return <WorkAnniversaries onActivityLogged={refreshAllLogs} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar / Mobile Tab Bar */}
        <aside className="lg:w-1/4">
          <nav
            aria-label="Notification sections"
            className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-20"
          >
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
              {NAV_ITEMS.map(({ id, title, description, Icon }) => {
                const isActive = activeCard === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveCard(id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] lg:w-full ${
                      isActive
                        ? "text-white shadow-md"
                        : "text-slate-600 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                    }`}
                    style={
                      isActive
                        ? {
                            background: T.gradient,
                            boxShadow: `0 6px 18px -8px ${T.primaryRing}`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? "bg-white/25 text-white"
                          : "bg-[var(--primary-soft)] text-[var(--primary)] group-hover:bg-white"
                      }`}
                    >
                      <Icon className="text-base" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{title}</span>
                      <span
                        className={`mt-0.5 hidden truncate text-[11px] font-normal lg:block ${
                          isActive ? "text-white/75" : "text-slate-400"
                        }`}
                      >
                        {description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content + Activity */}
        <main className="min-w-0 flex-1 lg:w-3/4">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
            <header className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <ActiveIcon className="text-lg" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-slate-900">
                  {activeNav.title}
                </h2>
                <p className="truncate text-xs text-slate-500">
                  {activeNav.description}
                </p>
              </div>
            </header>

            {renderActiveComponent()}
          </section>

          {/* Unified Activity Timeline */}
          <section className="mt-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <TiMessages className="text-base" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-900">Activities</h2>
                  <p className="text-[11px] text-slate-400">
                    Recent changes across notification settings
                  </p>
                </div>
              </div>
              {allLogs.length > 0 && (
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  {allLogs.length}
                </span>
              )}
            </div>

            <div className="max-h-96 overflow-y-auto p-4 sm:p-6">
              {allLogs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div
                    className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: T.primarySoft, color: T.primary }}
                  >
                    <TiMessages className="text-2xl" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    No recent activities
                  </p>
                  <p className="text-xs text-slate-400">
                    Updates to roles, emails, and templates will appear here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {allLogs.map((entry, index) => {
                    const actor = entry.admin || "Admin";
                    return (
                      <li key={index} className="relative flex gap-3">
                        {index !== allLogs.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-4 top-10 w-px bg-slate-200"
                          />
                        )}
                        <div
                          className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white"
                          style={{ background: T.gradientBr }}
                        >
                          {actor.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="text-sm font-semibold"
                                style={{ color: T.primary }}
                              >
                                {actor}
                              </span>
                              <span
                                className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                                style={{
                                  backgroundColor: T.primarySoft,
                                  color: T.primary,
                                }}
                              >
                                {entry.category}
                              </span>
                            </div>
                            <span className="text-xs text-slate-400">
                              {entry.timestamp}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-slate-700">
                            {entry.action}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default NotificationNavigation;