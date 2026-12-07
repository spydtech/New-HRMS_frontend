// import React, { useEffect, useState } from "react";
// import { TiMessages } from "react-icons/ti";
// import Types from "./Types";
// import IDGeneration from "./IDgeneration";

// const EmployeeNavigation = () => {
//   const [activeCard, setActiveCard] = useState("card1");
//   const [storedData, setStoredData] = useState([]);
//   const [activities, setActivities] = useState([]);

//   useEffect(() => {
//     const storedActivities =
//       JSON.parse(localStorage.getItem("activities")) || [];
//     setActivities(storedActivities);
//   }, []);

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("generatedEmployeeIDs")) || [];
//     setStoredData(data);
//   }, []);

//   const data = [
//     {
//       id: "card1",
//       title: "Types", // Title for Leave Types
//     },
//     {
//       id: "card2",
//       title: "Employee Id Generation", // Title for ID Generation
//     },
//   ];

//   const handleCardClick = (cardId) => {
//     setActiveCard(cardId);
//   };

//   const renderActiveComponent = () => {
//     switch (activeCard) {
//       case "card1":
//         return <Types />;
//       case "card2":
//         return <IDGeneration />;
//       default:
//         return <div>Select a leave type to see details.</div>;
//     }
//   };

//   // Combine storedData and activities, and sort by timestamp
//   const combinedData = [...storedData, ...activities].sort(
//     (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
//   );

//   return (
//     <div className="p-2 h-auto">
//       {/* Responsive Layout */}
//       <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
//         <div className="col-span-1 p-4 mt-4 flex flex-col items-center lg:items-start">
//           <div className="flex  flex-col gap-4 w-auto lg:w-64">
//             {data.map(({ id, title }) => (
//               <div
//                 key={id}
//                 className={` px-2 w-60 h-12  text-center cursor-pointer flex items-center justify-center ${
//                   activeCard === id
//                     ? "text-white rounded-lg  bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                     : "text-[#E65F2B] rounded-lg  bg-white"
//                 }`}
//                 onClick={() => handleCardClick(id)}
//               >
//                 <p className=" ">{title}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="h-auto col-span-4  lg:col-span-4">
//           {renderActiveComponent()}
//         </div>
//       </div>

//       <div className="mt-10">
//         <div className="flex px-4">
//           <p>
//             <TiMessages className="w-6 text-[#e65f2b] h-6" />
//           </p>
//           <p className="flex pl-1 font-medium text-lg text-[#e65f2b]">
//             Activity
//           </p>
//         </div>
//         <hr className="border border-[#e65f2b]" />
//       </div>

//       <div className="mt-4 text-[#e65f2b] space-y-1">
//         {combinedData.length > 0 ? (
//           combinedData.map((item, index) => (
//             <div key={index} className="border-b border-[#e65f2b] pb-4 mb-4">
//               {item.adminName && (
//                 <>
//                   <p>
//                     <strong>Admin Name:</strong> {item.adminName}
//                   </p>
//                   <p>
//                     <strong>Prefix:</strong> {item.prefix}
//                   </p>
//                   <p>
//                     <strong>Employee ID:</strong> {item.employeeId}
//                   </p>
//                   <p>
//                     <strong>Suffix:</strong> {item.suffix}
//                   </p>
//                   <p>
//                     <strong>Combined ID:</strong> {item.combinedId}
//                   </p>
//                 </>
//               )}
//               {item.admin && (
//                 <>
//                   <p>
//                     <strong>Admin:</strong> {item.admin}
//                   </p>
//                   <p>
//                     <strong>Action:</strong> {item.action}
//                   </p>
//                   <p>
//                     <strong>Details:</strong> {item.details}
//                   </p>
//                 </>
//               )}
//               <p className="text-sm pt-2">
//                 <strong>Timestamp:</strong> {item.timestamp}
//               </p>
//             </div>
//           ))
//         ) : (
//           <p className="text-[#e65f2b] text-center pt-10">
//             No recent activities
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default EmployeeNavigation;





// src/admin/options/company_settings/employee/EmployeeNavigation.jsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { TiMessages } from "react-icons/ti";
import { AiOutlineTags, AiOutlineIdcard } from "react-icons/ai";
import Types from "./Types";
import IDGeneration from "./IDgeneration";
import { companySettingsAPI } from "../../../../services/api";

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
    title: "Types",
    description: "Manage employee employment types",
    Icon: AiOutlineTags,
  },
  {
    id: "card2",
    title: "Employee ID & Card",
    description: "ID numbering, templates & custom colors",
    Icon: AiOutlineIdcard,
  },
];

const safeReadStorage = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const EmployeeNavigation = () => {
  const [activeCard, setActiveCard] = useState("card1");
  const [storedData, setStoredData] = useState(() =>
    safeReadStorage("generatedEmployeeIDs")
  );
  const [activities, setActivities] = useState(() =>
    safeReadStorage("activities")
  );

  const [serverLogs, setServerLogs] = useState([]);

  const refreshActivities = useCallback(() => {
    setStoredData(safeReadStorage("generatedEmployeeIDs"));
    setActivities(safeReadStorage("activities"));
    Promise.all(
      ["employee_type", "id_card_setting"].map((entity_type) =>
        companySettingsAPI
          .getActivityLogs({ entity_type, limit: 50 })
          .then((r) => (Array.isArray(r.data) ? r.data : []))
          .catch(() => [])
      )
    ).then((lists) =>
      setServerLogs(
        lists.flat().map((l) => ({
          admin: l.diff?.actor_name || `User #${l.actor_id ?? "?"}`,
          action: l.diff?.title || l.action,
          details: l.diff?.description || "",
          timestamp: l.created_at
            ? new Date(l.created_at).toLocaleString()
            : "",
          _ts: l.created_at,
        }))
      )
    );
  }, []);

  useEffect(() => {
    refreshActivities();
  }, [refreshActivities]);

  const activeNav = useMemo(
    () => NAV_ITEMS.find((item) => item.id === activeCard) ?? NAV_ITEMS[0],
    [activeCard]
  );
  const ActiveIcon = activeNav.Icon;

  const combinedData = useMemo(() => {
    const ts = (x) => new Date(x._ts || x.timestamp).getTime() || 0;
    return [...storedData, ...activities, ...serverLogs].sort(
      (a, b) => ts(b) - ts(a)
    );
  }, [storedData, activities, serverLogs]);

  return (
    <div className="w-full">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar / Mobile Tab Bar */}
        <aside className="lg:w-1/4">
          <nav
            aria-label="Employee settings sections"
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

        {/* Content + Activity */}
        <main className="min-w-0 flex-1 lg:w-3/4">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
            <header className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">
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

            {activeCard === "card1" ? (
              <Types onActivityLogged={refreshActivities} />
            ) : (
              <IDGeneration onActivityLogged={refreshActivities} />
            )}
          </section>

          {/* Activity Timeline */}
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
                    Recent employee type and ID card updates
                  </p>
                </div>
              </div>
              {combinedData.length > 0 && (
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  {combinedData.length}
                </span>
              )}
            </div>

            <div className="p-4 sm:p-6">
              {combinedData.length === 0 ? (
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
                    Changes in Employee Types or ID Generation will appear here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {combinedData.map((item, index) => {
                    const actor = item.adminName || item.admin || "Admin";
                    return (
                      <li key={index} className="relative flex gap-3">
                        {index !== combinedData.length - 1 && (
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
                            <p
                              className="text-sm font-semibold"
                              style={{ color: T.primary }}
                            >
                              {actor}
                            </p>
                            <p className="text-xs text-slate-400">
                              {item.timestamp}
                            </p>
                          </div>

                          {item.adminName && (
                            <div className="mt-1.5 space-y-1 text-xs text-slate-600 sm:text-sm">
                              <p>
                                Generated ID{" "}
                                <span className="font-mono font-semibold text-slate-900">
                                  {item.combinedId || "—"}
                                </span>
                                {item.employeeName
                                  ? ` for ${item.employeeName}`
                                  : ""}
                                {item.templateName
                                  ? ` (${item.templateName} template)`
                                  : ""}
                              </p>
                              <p className="text-xs text-slate-400">
                                Prefix: {item.prefix || "—"} · ID:{" "}
                                {item.employeeId || "—"} · Suffix:{" "}
                                {item.suffix || "—"}
                              </p>
                            </div>
                          )}

                          {item.admin && (
                            <p className="mt-1 text-sm text-slate-700">
                              <span className="font-medium text-slate-900">
                                {item.action}:
                              </span>{" "}
                              {item.details}
                            </p>
                          )}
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

export default EmployeeNavigation;