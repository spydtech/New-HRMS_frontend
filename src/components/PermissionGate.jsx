// src/components/PermissionGate.jsx
import React from "react";
import { usePermissionsContext } from "../context/PermissionsContext";

export default function PermissionGate({
  permission, anyOf, fallback = null, children,
}) {
  const { loading, isFullAccess, permissions } = usePermissionsContext();

  if (loading) return null;
  if (isFullAccess) return children;

  const allowed = (() => {
    if (Array.isArray(permission)) return permission.every((k) => permissions[k]);
    if (permission)               return !!permissions[permission];
    if (Array.isArray(anyOf))     return anyOf.some((k) => permissions[k]);
    return true;
  })();

  return allowed ? children : fallback;
}