// // src/context/PermissionsContext.jsx
// import React, {
//   createContext, useCallback, useContext, useEffect, useState,
// } from "react";
// import { rolesAPI } from "../services/api";

// const PermissionsCtx = createContext(null);

// const EMPTY = {
//   loading: true,
//   role: null,
//   roleName: null,
//   isFullAccess: false,
//   permissions: {},
// };

// // Must match backend FULL_ACCESS_ROLES in app/core/permissions.py
// const FULL_ACCESS_ROLES = new Set([
//   "super_admin",
//   "admin",
//   "hr_admin",
//   "hr",
//   "hr_manager",
// ]);

// export function PermissionsProvider({ children }) {
//   const [state, setState] = useState(EMPTY);

//   const reload = useCallback(async () => {
//     setState((s) => ({ ...s, loading: true }));

//     // 1) read local user for fallback / role detection
//     let user = {};
//     try {
//       user = JSON.parse(localStorage.getItem("user") || "{}") || {};
//     } catch {
//       user = {};
//     }
//     const roleKey = user?.role || null;
//     const fallbackFullAccess = roleKey ? FULL_ACCESS_ROLES.has(roleKey) : false;

//     // 2) ask the server
//     try {
//       const res = await rolesAPI.myPermissions();
//       const d = res.data?.data ?? res.data ?? {};
//       const serverFullAccess = !!d?.full_access;
//       // Trust the server, but never downgrade a full-access role to false
//       const isFullAccess = serverFullAccess || fallbackFullAccess;

//       setState({
//         loading: false,
//         role: d?.role ?? roleKey ?? null,
//         roleName: d?.role_name ?? null,
//         isFullAccess,
//         permissions: isFullAccess ? {} : (d?.permissions || {}),
//       });
//     } catch {
//       setState({
//         loading: false,
//         role: roleKey,
//         roleName: null,
//         isFullAccess: fallbackFullAccess,
//         permissions: {},
//       });
//     }
//   }, []);

//   useEffect(() => {
//     reload();
//   }, [reload]);

//   const has = (k) => state.isFullAccess || !!state.permissions[k];
//   const hasAny = (keys) =>
//     state.isFullAccess ||
//     (Array.isArray(keys) && keys.some((k) => state.permissions[k]));
//   const hasAll = (keys) =>
//     state.isFullAccess ||
//     (Array.isArray(keys) && keys.every((k) => state.permissions[k]));

//   return (
//     <PermissionsCtx.Provider
//       value={{ ...state, reload, has, hasAny, hasAll }}
//     >
//       {children}
//     </PermissionsCtx.Provider>
//   );
// }

// export function usePermissionsContext() {
//   const v = useContext(PermissionsCtx);
//   if (!v) {
//     throw new Error(
//       "usePermissionsContext must be used inside <PermissionsProvider>"
//     );
//   }
//   return v;
// }





// src/context/PermissionsContext.jsx
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { rolesAPI } from "../services/api";

const PermissionsCtx = createContext(null);

const EMPTY = {
  loading: true,
  role: null,
  roleName: null,
  isFullAccess: false,
  permissions: {},
  activeServices: null,
  activeView: "hr", // "hr" | "employee"
};

// Must match backend FULL_ACCESS_ROLES in app/core/permissions.py
const FULL_ACCESS_ROLES = new Set([
  "super_admin",
  "admin",
  "hr_admin",
  "hr",
  "hr_manager",
]);

export function PermissionsProvider({ children }) {
  const [state, setState] = useState(EMPTY);

  // Determine initial view mode based on role and stored preference
  const getInitialView = (role) => {
    const isAdmin = role === "admin" || role === "hr_admin" || role === "super_admin";
    if (!isAdmin) return "employee"; // Regular employees are locked to employee view
    
    const saved = localStorage.getItem("view_mode");
    return saved === "employee" ? "employee" : "hr";
  };

  const reload = useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));

    let user = {};
    try { user = JSON.parse(localStorage.getItem("user") || "{}") || {}; } catch { user = {}; }
    const roleKey = user?.role || null;
    const storedServices = Array.isArray(user?.active_services) ? user.active_services : null;
    const fallbackFullAccess = roleKey ? FULL_ACCESS_ROLES.has(roleKey) : false;

    try {
      const res = await rolesAPI.myPermissions();
      const d = res.data?.data ?? res.data ?? {};
      const serverFullAccess = !!d?.full_access;
      const isFullAccess = serverFullAccess || fallbackFullAccess;

      setState({
        loading: false,
        role: d?.role ?? roleKey ?? null,
        roleName: d?.role_name ?? null,
        isFullAccess,
        permissions: isFullAccess ? {} : (d?.permissions || {}),
        activeServices: Array.isArray(d?.active_services) ? d.active_services : storedServices,
        activeView: getInitialView(roleKey),
      });
    } catch {
      setState({
        loading: false,
        role: roleKey,
        roleName: null,
        isFullAccess: fallbackFullAccess,
        permissions: {},
        activeServices: storedServices,
        activeView: getInitialView(roleKey),
      });
    }
  }, []);

  const setView = (view) => {
    if (view === "employee") {
      localStorage.setItem("view_mode", "employee");
    } else {
      localStorage.removeItem("view_mode");
    }
    setState((s) => ({ ...s, activeView: view }));
  };

  useEffect(() => {
    reload();
  }, [reload]);

  const has = (k) => state.isFullAccess || !!state.permissions[k];
  const hasAny = (keys) => state.isFullAccess || (Array.isArray(keys) && keys.some((k) => state.permissions[k]));
  const hasAll = (keys) => state.isFullAccess || (Array.isArray(keys) && keys.every((k) => state.permissions[k]));
  const hasService = (code) =>
    !Array.isArray(state.activeServices) || state.activeServices.includes(code);

  return (
    <PermissionsCtx.Provider value={{ ...state, reload, has, hasAny, hasAll, hasService, setView }}>
      {children}
    </PermissionsCtx.Provider>
  );
}

PermissionsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// eslint-disable-next-line react-refresh/only-export-components
export function usePermissionsContext() {
  const v = useContext(PermissionsCtx);
  if (!v) throw new Error("usePermissionsContext must be used inside <PermissionsProvider>");
  return v;
}