// // src/components/hr/hr_management/org/OrgManagement.jsx
// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import {
//   FaSitemap, FaBuilding, FaUsers, FaIdBadge, FaMapMarkerAlt, FaUserCog, FaSyncAlt,
// } from "react-icons/fa";
// import { GlassCard, GlassButton, Spinner } from "../../../common/GlassUI";
// import OrgTreeView from "./OrgTreeView";
// import DepartmentsTab from "./DepartmentsTab";
// import TeamsTab from "./TeamsTab";
// import DesignationsTab from "./DesignationsTab";
// import BranchesTab from "./BranchesTab";
// import AssignEmployeeTab from "./AssignEmployeeTab";

// const TABS = [
//   { key: "tree", label: "Org Tree", icon: <FaSitemap /> },
//   { key: "departments", label: "Departments", icon: <FaBuilding /> },
//   { key: "teams", label: "Teams", icon: <FaUsers /> },
//   { key: "designations", label: "Designations", icon: <FaIdBadge /> },
//   { key: "branches", label: "Branches", icon: <FaMapMarkerAlt /> },
//   { key: "assignments", label: "Assignments", icon: <FaUserCog /> },
// ];

// export default function OrgManagement() {
//   const [tab, setTab] = useState("tree");
//   const [refreshing, setRefreshing] = useState(false);
//   const [refreshToken, setRefreshToken] = useState(0);

//   const refresh = async () => {
//     setRefreshing(true);
//     setRefreshToken((n) => n + 1);
//     setTimeout(() => setRefreshing(false), 400);
//   };

//   return (
//     <div className="space-y-4">
//       <GlassCard className="p-5">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-lg font-bold">Organization</h1>
//             <p className="text-xs mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//               Manage departments, teams, designations, branches and reporting.
//             </p>
//           </div>
//           <div className="flex items-center gap-2">
//             <GlassButton variant="ghost" onClick={refresh} disabled={refreshing}>
//               <span className="inline-flex items-center gap-2">
//                 {refreshing ? <Spinner size={14} /> : <FaSyncAlt size={12} />} Refresh
//               </span>
//             </GlassButton>
//           </div>
//         </div>

//         <div className="mt-4 flex flex-wrap gap-2">
//           {TABS.map((t) => {
//             const active = tab === t.key;
//             return (
//               <button
//                 key={t.key}
//                 onClick={() => setTab(t.key)}
//                 className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all"
//                 style={{
//                   background: active ? "var(--glass-active)" : "var(--glass-hover)",
//                   borderColor: active ? "rgba(var(--primary-rgb),0.4)" : "var(--glass-border)",
//                   color: active ? "var(--primary)" : "var(--glass-text)",
//                 }}
//               >
//                 {t.icon}
//                 {t.label}
//               </button>
//             );
//           })}
//         </div>
//       </GlassCard>

//       <div>
//         {tab === "tree" && <OrgTreeView refreshToken={refreshToken} />}
//         {tab === "departments" && <DepartmentsTab refreshToken={refreshToken} />}
//         {tab === "teams" && <TeamsTab refreshToken={refreshToken} />}
//         {tab === "designations" && <DesignationsTab refreshToken={refreshToken} />}
//         {tab === "branches" && <BranchesTab refreshToken={refreshToken} />}
//         {tab === "assignments" && <AssignEmployeeTab refreshToken={refreshToken} />}
//       </div>
//     </div>
//   );
// }









// src/components/hr/hr_management/org/OrgManagement.jsx
/* eslint-disable react/prop-types */
import React, { useState } from "react";
import {
  FaSitemap, FaBuilding, FaUsers, FaIdBadge, FaMapMarkerAlt, FaUserCog, FaSyncAlt,
} from "react-icons/fa";
import { GlassCard, GlassButton, Spinner } from "../../../common/GlassUI";
import OrgTreeView from "./OrgTreeView";
import DepartmentsTab from "./DepartmentsTab";
import TeamsTab from "./TeamsTab";
import DesignationsTab from "./DesignationsTab";
import BranchesTab from "./BranchesTab";
import AssignEmployeeTab from "./AssignEmployeeTab";

const TABS = [
  { key: "tree", label: "Org Tree", icon: <FaSitemap /> },
  { key: "departments", label: "Departments", icon: <FaBuilding /> },
  { key: "teams", label: "Teams", icon: <FaUsers /> },
  { key: "designations", label: "Designations", icon: <FaIdBadge /> },
  { key: "branches", label: "Branches", icon: <FaMapMarkerAlt /> },
  { key: "assignments", label: "Assignments", icon: <FaUserCog /> },
];

export default function OrgManagement({ readOnly = false }) {
  const [tab, setTab] = useState("tree");
  const [refreshing, setRefreshing] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);

  const refresh = async () => {
    setRefreshing(true);
    setRefreshToken((n) => n + 1);
    setTimeout(() => setRefreshing(false), 400);
  };

  // Employees (readOnly) can only view the org tree
  const visibleTabs = readOnly
    ? TABS.filter((t) => t.key === "tree")
    : TABS;

  return (
    <div className="space-y-4">
      <GlassCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold">Organization</h1>
            <p className="text-xs mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
              {readOnly
                ? "View the company organization structure and reporting hierarchy."
                : "Manage departments, teams, designations, branches and reporting."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <GlassButton variant="ghost" onClick={refresh} disabled={refreshing}>
              <span className="inline-flex items-center gap-2">
                {refreshing ? <Spinner size={14} /> : <FaSyncAlt size={12} />} Refresh
              </span>
            </GlassButton>
          </div>
        </div>

        {!readOnly && (
          <div className="mt-4 flex flex-wrap gap-2">
            {visibleTabs.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all"
                  style={{
                    background: active ? "var(--glass-active)" : "var(--glass-hover)",
                    borderColor: active ? "rgba(var(--primary-rgb),0.4)" : "var(--glass-border)",
                    color: active ? "var(--primary)" : "var(--glass-text)",
                  }}
                >
                  {t.icon}
                  {t.label}
                </button>
              );
            })}
          </div>
        )}
      </GlassCard>

      <div>
        {tab === "tree" && <OrgTreeView refreshToken={refreshToken} />}
        {!readOnly && tab === "departments" && <DepartmentsTab refreshToken={refreshToken} />}
        {!readOnly && tab === "teams" && <TeamsTab refreshToken={refreshToken} />}
        {!readOnly && tab === "designations" && <DesignationsTab refreshToken={refreshToken} />}
        {!readOnly && tab === "branches" && <BranchesTab refreshToken={refreshToken} />}
        {!readOnly && tab === "assignments" && <AssignEmployeeTab refreshToken={refreshToken} />}
      </div>
    </div>
  );
}