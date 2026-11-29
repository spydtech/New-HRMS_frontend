// src/hooks/usePermissions.js
import { useEffect, useState } from "react";
import { rolesAPI } from "../services/api";

// Map React-Redux / localStorage user -> seeded role name in the roles table
const ROLE_NAME_MAP = {
  super_admin: "Super Admin",
  admin: "Admin",
  hr_admin: "HR Admin",   // ✅ fixed: was "HR Manager"
  manager: "Manager",
  employee: "Employee",
};

// Must match backend FULL_ACCESS_ROLES in app/core/permissions.py
const FULL_ACCESS_ROLES = new Set([
  "super_admin",
  "admin",
  "hr_admin",
  "hr",
  "hr_manager",
]);

/**
 * Reads the current user's role and returns:
 *   { loading, roleName, permissions, has(key), hasAny(keys), hasAll(keys) }
 *
 * Admin / Super Admin / HR Admin always return "true" for every key — full access.
 */
export function usePermissions() {
  const [state, setState] = useState({
    loading: true,
    roleName: null,
    permissions: {},
    isFullAccess: false,
  });

  useEffect(() => {
    let alive = true;

    const load = async () => {
      // 1) determine current user
      let user = null;
      try {
        const raw = localStorage.getItem("user");
        user = raw ? JSON.parse(raw) : null;
      } catch {
        user = null;
      }

      const roleKey = user?.role || "employee";
      const roleName = ROLE_NAME_MAP[roleKey] || "Employee";
      const isFullAccess = FULL_ACCESS_ROLES.has(roleKey);

      if (isFullAccess) {
        if (alive) {
          setState({
            loading: false,
            roleName,
            permissions: {},
            isFullAccess: true,
          });
        }
        return;
      }

      // 2) fetch the role's permissions
      try {
        const res = await rolesAPI.list();
        const roles = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
        const match = roles.find((r) => r.name === roleName);
        if (alive) {
          setState({
            loading: false,
            roleName,
            permissions: match?.permissions || {},
            isFullAccess: false,
          });
        }
      } catch {
        if (alive) {
          setState({
            loading: false,
            roleName,
            permissions: {},
            isFullAccess: false,
          });
        }
      }
    };

    load();
    return () => {
      alive = false;
    };
  }, []);

  const has = (key) => state.isFullAccess || !!state.permissions[key];
  const hasAny = (keys) =>
    state.isFullAccess || keys.some((k) => state.permissions[k]);
  const hasAll = (keys) =>
    state.isFullAccess || keys.every((k) => state.permissions[k]);

  return { ...state, has, hasAny, hasAll };
}