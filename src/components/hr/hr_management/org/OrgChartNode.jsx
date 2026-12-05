
/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";

import {
  FaChevronDown,
  FaChevronRight,
  FaEnvelope,
  FaBriefcase,
  FaUsers,
  FaMapMarkerAlt,
  FaSitemap,
} from "react-icons/fa";

const initialsOf = (name = "") => {
  const safeName = String(name || "").trim();

  return (
    safeName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "?"
  );
};

export default function OrgChartNode({
  node = {},
  isRoot = false,
  searchTerm = "",
  forceExpand = null,
}) {
  const children = Array.isArray(node?.children)
    ? node.children
    : [];

  const hasChildren = children.length > 0;

  const [open, setOpen] = useState(isRoot);

  const name = String(
    node?.name || node?.full_name || "Unknown Employee"
  );

  const role = String(
    node?.designation ||
    node?.position ||
    node?.title ||
    "Employee"
  );

  const email = node?.email || "";
  const department = node?.department || "";
  const team = node?.team || "";
  const branch = node?.branch || "";

  const rootLabel =
    node?.organization_level ||
    node?.org_level ||
    (isRoot ? "Company Leadership" : "");

  // Expand/collapse synchronization
  useEffect(() => {
    if (forceExpand !== null) {
      setOpen(forceExpand);
    } else if (searchTerm.trim()) {
      setOpen(true);
    } else {
      setOpen(isRoot);
    }
  }, [forceExpand, searchTerm, isRoot]);

  // Search matching
  const query = searchTerm.trim().toLowerCase();

  const searchableFields = [
    name,
    email,
    role,
    department,
    team,
    branch,
    node?.employee_id,
    node?.employee_code,
  ];

  const isMatch =
    query.length > 0 &&
    searchableFields.some((value) =>
      String(value || "").toLowerCase().includes(query)
    );

  const toggle = (event) => {
    event.stopPropagation();
    setOpen((previous) => !previous);
  };

  const employeeImage =
    node?.profile_image || node?.avatar || "";

  return (
    <li
      className={`org-tree-node ${
        open ? "is-open" : "is-closed"
      }`}
    >
      <div className="org-node-content">

        {/* EMPLOYEE CARD */}
        <div
          className={`org-chart-node ${
            isRoot ? "is-root" : ""
          } ${isMatch ? "is-match" : ""}`}
        >
          {/* AVATAR */}
          <div className="org-chart-avatar">
            {employeeImage ? (
              <img
                src={employeeImage}
                alt={name}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              initialsOf(name)
            )}
          </div>

          {/* EMPLOYEE NAME */}
          <div className="org-chart-name" title={name}>
            {name}
          </div>

          {/* DESIGNATION */}
          <div className="org-chart-role" title={role}>
            {role}
          </div>

          {/* EMPLOYEE ID */}
          {(node?.employee_code || node?.employee_id) && (
            <div className="org-chart-employee-id">
              ID: {node.employee_code || node.employee_id}
            </div>
          )}

          {/* EMPLOYEE DETAILS */}
          <div className="org-chart-meta">
            {email && (
              <div className="org-meta-row">
                <FaEnvelope />
                <span title={email}>{email}</span>
              </div>
            )}

            {department && (
              <div className="org-meta-row">
                <FaBriefcase />
                <span title={department}>{department}</span>
              </div>
            )}

            {team && (
              <div className="org-meta-row">
                <FaUsers />
                <span title={team}>{team}</span>
              </div>
            )}

            {branch && (
              <div className="org-meta-row">
                <FaMapMarkerAlt />
                <span title={branch}>{branch}</span>
              </div>
            )}
          </div>

          {/* EMPLOYMENT BADGES */}
          {(node?.employment_type ||
            node?.designation_level) && (
            <div className="org-chart-badges">
              {node?.employment_type && (
                <span className="org-chart-badge org-chart-badge--type">
                  {node.employment_type}
                </span>
              )}

              {node?.designation_level && (
                <span className="org-chart-badge org-chart-badge--level">
                  {node.designation_level}
                </span>
              )}
            </div>
          )}

          {/* ROOT INDICATOR */}
          {isRoot && (
            <div className="org-root-indicator">
              <FaSitemap />
              <span>{rootLabel || "Top Level"}</span>
            </div>
          )}
        </div>

        {/* EXPAND / COLLAPSE BUTTON */}
        {hasChildren && (
          <button
            type="button"
            className="org-chart-toggle"
            onClick={toggle}
            title={
              open
                ? "Collapse direct reports"
                : "Expand direct reports"
            }
            aria-label={
              open
                ? "Collapse direct reports"
                : "Expand direct reports"
            }
            aria-expanded={open}
          >
            {open ? <FaChevronDown /> : <FaChevronRight />}
            <span>{children.length}</span>
          </button>
        )}

      </div>

      {/* REPORTING EMPLOYEES */}
      {hasChildren && open && (
        <ul className="org-tree-children">
          {children.map((child, index) => (
            <OrgChartNode
              key={
                child?.employee_id ??
                child?.user_id ??
                child?.id ??
                `child-${index}`
              }
              node={child}
              isRoot={false}
              searchTerm={searchTerm}
              forceExpand={forceExpand}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
