// import React, { useState } from "react";
// import { FaPlusCircle } from "react-icons/fa";
// import { LuMessagesSquare } from "react-icons/lu";
// import {
//   AiOutlineEnvironment,
//   AiOutlineAppstore,
//   AiOutlineTeam,
//   AiOutlineUser,
//   AiOutlineMessage,
// } from "react-icons/ai"; // Icons for small screens
// import WorkLocations from "./WorkLocations";
// import Departments from "./Departments";
// import CostCenters from "./CostCenters";
// import CompanyLogo from "./CompanyLogo";
// import EmployeeFeedback from "./EmployeeFeedback";
// import { format } from "date-fns";

// const NavigationItem = ({ item, isActive, onClick, icon }) => (
//   <div
//     onClick={onClick}
//     className={`flex items-center  justify-center h-12  cursor-pointer ${
//       isActive
//         ? "bg-gradient-to-r from-[#E65F2B] w-auto to-[#FFC252] rounded-lg text-white text-center"
//         : "bg-white rounded-lg text-[#e65f2b]"
//     } sm:flex-col sm:items-center sm:justify-center`}
//     role="button"
//     aria-label={item}
//     aria-selected={isActive}
//   >
//     {/* Show text labels on large screens */}
//     <span className="hidden sm:inline sm:text-center   sm:w-full">{item}</span>
//     {/* Show icons on small screens */}
//     <span className="flex sm:hidden text-xl p-2 items-center justify-center w-full h-full">
//       {icon}
//     </span>
//   </div>
// );

// const Company = () => {
//   const [activeLeftItem, setActiveLeftItem] = useState("Work Locations");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [activities, setActivities] = useState({
//     "Work Locations": [],
//     Departments: [],
//     "Cost Centers": [],
//     "Company Logo": [],
//     "Employee Feedback": [],
//   });

//   const adminName = "Mounika";

//   const handleLeftItemClick = (item) => {
//     setActiveLeftItem(item);
//   };

//   const handleModalClose = () => {
//     setIsModalOpen(false);
//   };

//   const logActivity = (section, updatedMessage) => {
//     const now = new Date();
//     const date = format(now, "dd/MM/yyyy");
//     const time = format(now, "hh:mm:ss a");

//     setActivities((prevActivities) => ({
//       ...prevActivities,
//       [section]: [
//         {
//           adminName,
//           updated: updatedMessage,
//           date,
//           time,
//         },
//         ...prevActivities[section],
//       ],
//     }));
//   };

//   return (
//     <div className="min-h-screen   flex flex-col ">
//       {/* Conditionally render the Add button */}
//       {(activeLeftItem === "Work Locations" ||
//         activeLeftItem === "Departments" ||
//         activeLeftItem === "Cost Centers") && (
//         <div className="flex justify-end mb-4">
//           <button
//             onClick={() => setIsModalOpen(true)}
//             className="flex items-center text-sm md:text-lg bg-[#E65F2B] to-[#FFC252] text-white p-2  px-3 justify-center rounded-lg hover:from-[#d4551a] hover:to-[#ffc107] focus:outline-none focus:ring-2 focus:ring-[#E65F2B]"
//           >
//             <FaPlusCircle
//               className="md:text-xl text-lg mr-2"
//               aria-hidden="true"
//             />
//             Add New
//           </button>
//         </div>
//       )}

//       <div className="flex flex-1 flex-col sm:flex-row">
//         {/* Left Navigation Panel */}
//         <div className="w-full sm:w-1/4 p-4   h-auto sm:p-0 flex flex-col">
//           <div className="relative flex-grow">
//             {/* Navigation items */}
//             <div className="flex flex-row flex-wrap justify-between sm:flex-col sm:space-y-2">
//               {[
//                 { name: "Work Locations", icon: <AiOutlineEnvironment /> },
//                 { name: "Departments", icon: <AiOutlineAppstore /> },
//                 { name: "Cost Centers", icon: <AiOutlineTeam /> },
//                 { name: "Company Logo", icon: <AiOutlineUser /> },
//                 { name: "Employee Feedback", icon: <AiOutlineMessage /> },
//               ].map(({ name, icon }) => (
//                 <NavigationItem
//                   key={name}
//                   item={name}
//                   isActive={activeLeftItem === name}
//                   onClick={() => handleLeftItemClick(name)}
//                   icon={icon}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="w-full sm:w-3/4  p-4 flex flex-col flex-grow">
//           {activeLeftItem === "Work Locations" && (
//             <WorkLocations
//               isModalOpen={isModalOpen}
//               setIsModalOpen={setIsModalOpen}
//               logActivity={(message) => logActivity("Work Locations", message)}
//             />
//           )}
//           {activeLeftItem === "Departments" && (
//             <Departments
//               isModalOpen={isModalOpen}
//               setIsModalOpen={setIsModalOpen}
//               logActivity={(message) => logActivity("Departments", message)}
//             />
//           )}
//           {activeLeftItem === "Cost Centers" && (
//             <CostCenters
//               isModalOpen={isModalOpen}
//               setIsModalOpen={setIsModalOpen}
//               logActivity={(message) => logActivity("Cost Centers", message)}
//             />
//           )}
//           {activeLeftItem === "Company Logo" && (
//             <CompanyLogo
//               isModalOpen={isModalOpen}
//               setIsModalOpen={setIsModalOpen}
//               logActivity={(message) => logActivity("Company Logo", message)}
//             />
//           )}
//           {activeLeftItem === "Employee Feedback" && (
//             <EmployeeFeedback
//               logActivity={(message) =>
//                 logActivity("Employee Feedback", message)
//               }
//             />
//           )}
//         </div>
//       </div>

//       <div className="mt-8">
//         <h1 className="flex items-center text-[#E65F2B] text-xl font-semibold ml-4">
//           <LuMessagesSquare className="text-2xl mr-2" aria-hidden="true" />
//           Activities
//         </h1>
//         <hr className="my-2 border-t-1 border-[#E65F2B]" />
//         <div className="p-4 text-gray-700">
//           {activities[activeLeftItem].length === 0 ? (
//             <p>No recent activities.</p>
//           ) : (
//             <ul>
//               {activities[activeLeftItem].map((activity, index) => (
//                 <li key={index} className="mb-4 flex items-start space-x-3">
//                   <div className="flex-shrink-0">
//                     {/* Placeholder logo with an 'S' */}
//                     <div className="w-8 h-8 flex items-center justify-center bg-[#E65F2B] text-white rounded-full">
//                       <span className="text-xl font-semibold">S</span>
//                     </div>
//                   </div>
//                   <div className="flex-grow">
//                     <p className="font-semibold text-[#E65F2B]">
//                       {activity.adminName}
//                     </p>
//                     <p>{activity.updated}</p>
//                     <p className="text-gray-500 text-sm">
//                       {activity.date} | {activity.time}
//                     </p>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Company;



// src/admin/options/company_settings/company/Company.jsx
import React, { useMemo, useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { LuMessagesSquare } from "react-icons/lu";
import {
  AiOutlineEnvironment,
  AiOutlineAppstore,
  AiOutlineTeam,
  AiOutlineUser,
  AiOutlineMessage,
} from "react-icons/ai";
import WorkLocations from "./WorkLocations";
import Departments from "./Departments";
import CostCenters from "./CostCenters";
import CompanyLogo from "./CompanyLogo";
import EmployeeFeedback from "./EmployeeFeedback";
import { format } from "date-fns";

const NAV_ITEMS = [
  {
    name: "Work Locations",
    Icon: AiOutlineEnvironment,
    description: "Manage offices and branches",
  },
  {
    name: "Departments",
    Icon: AiOutlineAppstore,
    description: "Organize teams into departments",
  },
  {
    name: "Cost Centers",
    Icon: AiOutlineTeam,
    description: "Allocate and track cost centers",
  },
  {
    name: "Company Logo",
    Icon: AiOutlineUser,
    description: "Upload your brand identity",
  },
  {
    name: "Employee Feedback",
    Icon: AiOutlineMessage,
    description: "Review feedback from your team",
  },
];

const ADD_BUTTON_SECTIONS = ["Work Locations", "Departments", "Cost Centers"];

// Theme tokens with safe fallbacks (in case a theme omits one)
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
  gradientBr:
    "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const NavigationItem = ({ item, description, Icon, isActive, onClick }) => (
  <button
    type="button"
    onClick={onClick}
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
      <span className="block truncate">{item}</span>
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

const Company = () => {
  const [activeLeftItem, setActiveLeftItem] = useState("Work Locations");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activities, setActivities] = useState({
    "Work Locations": [],
    Departments: [],
    "Cost Centers": [],
    "Company Logo": [],
    "Employee Feedback": [],
  });

  const adminName = "Mounika";

  const handleLeftItemClick = (item) => setActiveLeftItem(item);

  const logActivity = (section, updatedMessage) => {
    const now = new Date();
    const date = format(now, "dd/MM/yyyy");
    const time = format(now, "hh:mm:ss a");

    setActivities((prev) => ({
      ...prev,
      [section]: [
        { adminName, updated: updatedMessage, date, time },
        ...prev[section],
      ],
    }));
  };

  const showAddButton = ADD_BUTTON_SECTIONS.includes(activeLeftItem);

  const activeNav = useMemo(
    () => NAV_ITEMS.find((n) => n.name === activeLeftItem),
    [activeLeftItem]
  );
  const ActiveIcon = activeNav?.Icon;

  const renderContent = () => {
    switch (activeLeftItem) {
      case "Work Locations":
        return (
          <WorkLocations
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            logActivity={(message) => logActivity("Work Locations", message)}
          />
        );
      case "Departments":
        return (
          <Departments
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            logActivity={(message) => logActivity("Departments", message)}
          />
        );
      case "Cost Centers":
        return (
          <CostCenters
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            logActivity={(message) => logActivity("Cost Centers", message)}
          />
        );
      case "Company Logo":
        return (
          <CompanyLogo
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            logActivity={(message) => logActivity("Company Logo", message)}
          />
        );
      case "Employee Feedback":
        return (
          <EmployeeFeedback
            logActivity={(message) => logActivity("Employee Feedback", message)}
          />
        );
      default:
        return null;
    }
  };

  const currentActivities = activities[activeLeftItem] ?? [];

  return (
    <div className="w-full">
      {/* Page header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-400"
          >
            <span>Admin</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500">Company Settings</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-[var(--primary)]">Company</span>
          </nav>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Company
          </h1>
          <p className="mt-0.5 text-[13px] text-slate-500">
            Manage your organization's structure, branding and feedback.
          </p>
        </div>

        {showAddButton && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] md:text-base"
            style={{
              background: T.gradient,
              boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
            }}
          >
            <FaPlusCircle className="mr-2 text-lg" aria-hidden="true" />
            Add New
          </button>
        )}
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar / mobile tab bar */}
        <aside className="lg:w-1/4">
          <nav
            aria-label="Company sections"
            className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-20"
          >
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
              {NAV_ITEMS.map(({ name, Icon, description }) => (
                <NavigationItem
                  key={name}
                  item={name}
                  description={description}
                  Icon={Icon}
                  isActive={activeLeftItem === name}
                  onClick={() => handleLeftItemClick(name)}
                />
              ))}
            </div>
          </nav>
        </aside>

        {/* Content + activities */}
        <main className="min-w-0 flex-1 lg:w-3/4">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
            <header className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">
              {ActiveIcon && (
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <ActiveIcon className="text-lg" aria-hidden="true" />
                </span>
              )}
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-slate-900">
                  {activeLeftItem}
                </h2>
                <p className="truncate text-xs text-slate-500">
                  {activeNav?.description}
                </p>
              </div>
            </header>
            {renderContent()}
          </section>

          <section className="mt-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <LuMessagesSquare className="text-base" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-900">Activities</h2>
                  <p className="text-[11px] text-slate-400">
                    Recent changes in {activeLeftItem}
                  </p>
                </div>
              </div>
              {currentActivities.length > 0 && (
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  {currentActivities.length}
                </span>
              )}
            </div>

            <div className="p-4 sm:p-6">
              {currentActivities.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div
                    className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: T.primarySoft, color: T.primary }}
                  >
                    <LuMessagesSquare className="text-2xl" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    No recent activities
                  </p>
                  <p className="text-xs text-slate-400">
                    Changes made in {activeLeftItem} will appear here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {currentActivities.map((activity, index) => (
                    <li key={index} className="relative flex gap-3">
                      {index !== currentActivities.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-4 top-10 bottom-0 w-px bg-slate-200"
                        />
                      )}
                      <div
                        className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ring-4 ring-white"
                        style={{ background: T.gradientBr }}
                      >
                        {activity.adminName?.charAt(0) ?? "S"}
                      </div>
                      <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-[var(--primary)]">
                            {activity.adminName}
                          </p>
                          <p className="text-xs text-slate-400">
                            {activity.date} · {activity.time}
                          </p>
                        </div>
                        <p className="mt-1 text-sm text-slate-700">
                          {activity.updated}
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
    </div>
  );
};

export default Company;