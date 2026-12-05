// // src/admin/options/roles/RolesDetails.jsx
// import React from "react";
// import Payroll from "./Payroll";
// import Attendance from "./Attendance";
// import Etds from "./Etds";
// import Employees from "./Employees";
// import HrRequests from "./HrRequests";
// import Administration from "./Administration";

// const RolesDetails = ({ selectedRole }) => {
//   const role = (selectedRole || "").trim().toLowerCase();

//   // ✅ Super Admin: everything on
//   const isSuperAdminSelected = role === "super admin" || role === "superadmin";

//   // ✅ Admin: HR + Payroll (but NOT necessarily eTDS/Administration — adjust if you want)
//   const isAdminSelected = role === "admin";

//   // ✅ HR Manager: HR side + payroll-view side (as you already had)
//   const isHrManagerSelected =
//     isAdminSelected || role === "hr manager" || isSuperAdminSelected;

//   // ✅ Payroll Manager: payroll side + attendance
//   const isPayrollManagerSelected =
//     isAdminSelected || role === "payroll manager" || isSuperAdminSelected;

//   return (
//     <div>
//       <div className="flex justify-end mr-5 my-3">
//         <button
//           type="button"
//           className="bg-green-600 px-3 py-2 text-white text-xs"
//         >
//           Make Copy
//         </button>
//       </div>
//       <div className="my-5 grid grid-cols-1 gap-y-4 md:grid-cols-2 md:gap-x-20 md:gap-y-8 lg:grid-cols-3 lg:gap-x-32 md:mr-5">
//         <Payroll
//           isHrManagerSelected={isHrManagerSelected}
//           isPayrollManagerSelected={isPayrollManagerSelected}
//           isSuperAdminSelected={isSuperAdminSelected}
//         />
//         <Attendance
//           isHrManagerSelected={isHrManagerSelected}
//           isPayrollManagerSelected={isPayrollManagerSelected}
//           isSuperAdminSelected={isSuperAdminSelected}
//         />
//         <Etds isSuperAdminSelected={isSuperAdminSelected} />
//         <Employees
//           isHrManagerSelected={isHrManagerSelected}
//           isPayrollManagerSelected={isPayrollManagerSelected}
//           isSuperAdminSelected={isSuperAdminSelected}
//         />
//         <HrRequests
//           isHrManagerSelected={isHrManagerSelected}
//           selectedRole={selectedRole}
//           isPayrollManagerSelected={isPayrollManagerSelected}
//           isSuperAdminSelected={isSuperAdminSelected}
//         />
//         <Administration isSuperAdminSelected={isSuperAdminSelected} />
//       </div>
//     </div>
//   );
// };

// export default RolesDetails;




// src/admin/options/roles/RolesDetails.jsx
import React from "react";
import PermissionGroup from "./PermissionGroup";
import { PERMISSION_GROUPS, PERMISSION_LABELS } from "./permissionsCatalog";

const RolesDetails = ({ permissions = {}, onChange, readOnly = false, onMakeCopy }) => {
  const setGroup = (groupKeys, nextGroupValue) => {
    const next = { ...permissions };
    groupKeys.forEach((k) => (next[k] = !!nextGroupValue[k]));
    onChange?.(next);
  };

  const groups = [
    { title: "Payroll",        keys: PERMISSION_GROUPS.Payroll },
    { title: "Attendance",     keys: PERMISSION_GROUPS.Attendance },
    { title: "eTDS",           keys: PERMISSION_GROUPS.eTDS },
    { title: "Employees",      keys: PERMISSION_GROUPS.Employees },
    { title: "HR Requests",    keys: PERMISSION_GROUPS["HR Requests"] },
    { title: "Administration", keys: PERMISSION_GROUPS.Administration },
  ];

  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Permissions</p>
        {onMakeCopy && (
          <button type="button" onClick={onMakeCopy}
                  className="rounded-lg px-3 py-1.5 text-[12px] font-semibold text-white transition hover:brightness-110"
                  style={{ background: "linear-gradient(135deg, var(--primary,#E65F2B), var(--primary-hover,#FFC252))" }}>
            Make Copy
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ title, keys }) => (
          <PermissionGroup key={title} title={title} keys={keys}
                           labels={PERMISSION_LABELS}
                           value={permissions}
                           onChange={(next) => setGroup(keys, next)}
                           disabled={readOnly} />
        ))}
      </div>
    </div>
  );
};

export default RolesDetails;