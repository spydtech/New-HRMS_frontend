// // src/components/hr/hr_management/org/OrgTreeView.jsx
// /* eslint-disable react/prop-types */
// import React, { useEffect, useState } from "react";
// import {
//   FaChevronDown, FaChevronRight, FaUser, FaEnvelope, FaUserTie, FaSearch,
// } from "react-icons/fa";
// import { orgService } from "../../../../services/api";
// import { GlassCard, Spinner, GlassBadge } from "../../../common/GlassUI";

// const NodeCard = ({ node, depth = 0 }) => {
//   const [open, setOpen] = useState(depth < 1);
//   const hasChildren = node.children?.length > 0;
//   return (
//     <div className="relative">
//       <div
//         className="flex items-center gap-3 p-3 rounded-xl border transition-all hover:translate-x-0.5"
//         style={{
//           background: "var(--glass-hover)",
//           borderColor: "var(--glass-border)",
//           marginLeft: depth * 22,
//         }}
//       >
//         <button
//           onClick={() => setOpen((o) => !o)}
//           className="w-6 h-6 flex items-center justify-center rounded-md shrink-0"
//           style={{
//             color: hasChildren ? "var(--primary)" : "var(--glass-text-muted)",
//             opacity: hasChildren ? 1 : 0.25,
//             cursor: hasChildren ? "pointer" : "default",
//           }}
//         >
//           {hasChildren ? (open ? <FaChevronDown size={10} /> : <FaChevronRight size={10} />) : "•"}
//         </button>

//         <div
//           className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-bold overflow-hidden"
//           style={{ background: "rgba(var(--primary-rgb),0.15)", color: "var(--primary)" }}
//         >
//           {node.profile_image ? (
//             <img src={node.profile_image} alt="" className="w-full h-full object-cover" />
//           ) : (
//             (node.name || "?").slice(0, 2).toUpperCase()
//           )}
//         </div>

//         <div className="flex-1 min-w-0">
//           <div className="flex items-center gap-2 flex-wrap">
//             <span className="text-sm font-semibold truncate">{node.name}</span>
//             {node.designation && <GlassBadge tone="primary">{node.designation}</GlassBadge>}
//             {node.employment_type && <GlassBadge>{node.employment_type}</GlassBadge>}
//           </div>
//           <div
//             className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-[11px]"
//             style={{ color: "var(--glass-text-muted)" }}
//           >
//             {node.email && (
//               <span className="inline-flex items-center gap-1">
//                 <FaEnvelope size={9} /> {node.email}
//               </span>
//             )}
//             {node.department && (
//               <span className="inline-flex items-center gap-1">
//                 <FaUser size={9} /> {node.department}
//               </span>
//             )}
//             {node.team && <span>· {node.team}</span>}
//             {node.branch && <span>· {node.branch}</span>}
//           </div>
//         </div>
//       </div>

//       {open && hasChildren && (
//         <div className="mt-2 space-y-2">
//           {node.children.map((c) => (
//             <NodeCard key={c.id} node={c} depth={depth + 1} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// const filterTree = (nodes, term) => {
//   const q = term.toLowerCase();
//   return nodes
//     .map((n) => {
//       const children = filterTree(n.children || [], term);
//       const selfMatch =
//         (n.name || "").toLowerCase().includes(q) ||
//         (n.email || "").toLowerCase().includes(q) ||
//         (n.designation || "").toLowerCase().includes(q) ||
//         (n.department || "").toLowerCase().includes(q);
//       if (selfMatch || children.length) return { ...n, children };
//       return null;
//     })
//     .filter(Boolean);
// };

// export default function OrgTreeView({ refreshToken }) {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [tree, setTree] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const data = await orgService.getTree();
//         if (!cancelled) setTree(Array.isArray(data) ? data : []);
//       } catch (e) {
//         if (!cancelled) setError(e?.response?.data?.detail || "Failed to load org tree");
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [refreshToken]);

//   const shownTree = search.trim() ? filterTree(tree, search) : tree;

//   return (
//     <GlassCard className="p-5">
//       <div className="flex items-center justify-between gap-3 mb-4">
//         <h2 className="text-sm font-bold">Reporting Tree</h2>
//         <div
//           className="flex items-center gap-2 rounded-xl px-3 py-1.5 border"
//           style={{ background: "var(--input-bg)", borderColor: "var(--glass-border)" }}
//         >
//           <FaSearch size={12} style={{ color: "var(--glass-text-muted)" }} />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search people…"
//             className="bg-transparent outline-none text-xs w-40"
//             style={{ color: "var(--glass-text)" }}
//           />
//         </div>
//       </div>

//       {loading && (
//         <div className="flex justify-center py-16">
//           <Spinner size={26} />
//         </div>
//       )}

//       {!loading && error && (
//         <div className="text-center py-10 text-sm text-rose-500">{error}</div>
//       )}

//       {!loading && !error && shownTree.length === 0 && (
//         <div className="text-center py-12">
//           <FaUserTie size={26} style={{ color: "var(--glass-text-muted)", margin: "0 auto" }} />
//           <p className="mt-3 text-sm" style={{ color: "var(--glass-text-muted)" }}>
//             No reporting relationships yet. Assign a manager from the <b>Assignments</b> tab.
//           </p>
//         </div>
//       )}

//       {!loading && !error && shownTree.length > 0 && (
//         <div className="space-y-3">
//           {shownTree.map((n) => (
//             <NodeCard key={n.id} node={n} />
//           ))}
//         </div>
//       )}
//     </GlassCard>
//   );
// }







/* eslint-disable react/prop-types */
import React, { useEffect, useMemo, useState } from "react";
import {
  FaSearch,
  FaUsers,
  FaExpandAlt,
  FaCompressAlt,
  FaSyncAlt,
  FaSitemap,
} from "react-icons/fa";

import { orgService } from "../../../../services/api";
import OrgChartNode from "./OrgChartNode";
import "../../../../styles/orgChart.css";

/* =========================================================
   EMPLOYEE ID HELPERS
========================================================= */

const getEmployeeId = (node) =>
  node?.employee_id ?? node?.user_id ?? node?.id;

const getManagerId = (node) =>
  node?.manager_employee_id ??
  node?.manager_id ??
  node?.reporting_to ??
  node?.reports_to ??
  node?.parent_id ??
  null;

/* =========================================================
   BUILD HIERARCHY FROM FLAT EMPLOYEE DATA
========================================================= */

function buildTreeFromFlat(list = []) {
  if (!Array.isArray(list)) return [];

  const map = new Map();
  const roots = [];

  list.forEach((employee) => {
    const id = getEmployeeId(employee);

    if (id == null) return;

    map.set(String(id), {
      ...employee,
      id,
      children: [],
    });
  });

  map.forEach((node) => {
    const managerId = getManagerId(node);
    const ownId = getEmployeeId(node);

    if (
      managerId != null &&
      String(managerId) !== String(ownId) &&
      map.has(String(managerId))
    ) {
      map.get(String(managerId)).children.push(node);
    } else {
      roots.push(node);
    }
  });

  return roots;
}

/* =========================================================
   API RESPONSE NORMALIZATION
========================================================= */

function normalizeTree(payload) {
  let data = payload;

  if (data?.data !== undefined) data = data.data;
  if (data?.items !== undefined) data = data.items;
  if (data?.employees !== undefined) data = data.employees;

  if (!Array.isArray(data)) return [];

  if (data.length === 0) return [];

  const isNested = data.some(
    (item) =>
      Array.isArray(item?.children) &&
      item.children.length > 0
  );

  if (isNested) return data;

  const hasManagerIds = data.some(
    (item) => getManagerId(item) != null
  );

  if (hasManagerIds) {
    return buildTreeFromFlat(data);
  }

  return data.map((item) => ({
    ...item,
    children: item.children || [],
  }));
}

/* =========================================================
   SEARCH FILTER
Keep the employee and the path leading to that employee.
========================================================= */

function filterTree(nodes, search) {
  const q = search.trim().toLowerCase();

  if (!q) return nodes;

  return nodes
    .map((node) => {
      const children = filterTree(node.children || [], q);

      const match = [
        node.name,
        node.full_name,
        node.email,
        node.designation,
        node.position,
        node.department,
        node.team,
        node.branch,
        node.employee_id,
        node.employee_code,
      ].some((value) =>
        String(value || "").toLowerCase().includes(q)
      );

      if (match || children.length > 0) {
        return {
          ...node,
          children,
        };
      }

      return null;
    })
    .filter(Boolean);
}

/* =========================================================
   TREE COUNT
========================================================= */

function countTree(nodes = []) {
  return nodes.reduce(
    (count, node) =>
      count + 1 + countTree(node.children || []),
    0
  );
}

/* =========================================================
   COMPONENT
========================================================= */

export default function OrgTreeView({ refreshToken }) {
  const [tree, setTree] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  /*
    null = default expansion
    true = expand all
    false = collapse all
  */
  const [forceExpand, setForceExpand] = useState(null);

  /* =========================================================
     LOAD ORGANIZATION
  ========================================================= */

  useEffect(() => {
    let mounted = true;

    async function loadOrganization() {
      setLoading(true);
      setError("");

      try {
        const response = await orgService.getTree();

        if (!mounted) return;

        const normalized = normalizeTree(response);

        setTree(normalized);
        setForceExpand(null);
      } catch (err) {
        if (!mounted) return;

        setError(
          err?.response?.data?.detail ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to load organization structure."
        );
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadOrganization();

    return () => {
      mounted = false;
    };
  }, [reloadKey, refreshToken]);

  /* =========================================================
     SEARCH
  ========================================================= */

  const filteredTree = useMemo(
    () => filterTree(tree, search),
    [tree, search]
  );

  const employeeCount = useMemo(
    () => countTree(filteredTree),
    [filteredTree]
  );

  const rootCount = filteredTree.length;

  /* =========================================================
     ACTIONS
  ========================================================= */

  const handleExpandAll = () => setForceExpand(true);

  const handleCollapseAll = () => setForceExpand(false);

  const handleReset = () => {
    setForceExpand(null);
    setSearch("");
  };

  const handleRefresh = () => {
    setReloadKey((prev) => prev + 1);
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <div className="org-chart-wrapper">
      {/* HEADER */}
      <div className="org-chart-header">
        <div className="org-chart-heading">
          <div className="org-chart-heading-icon">
            <FaSitemap />
          </div>

          <div>
            <h2>Organization Structure</h2>
            <p>Company leadership and reporting hierarchy</p>
          </div>
        </div>

        <button
          type="button"
          className="org-chart-btn org-refresh-btn"
          onClick={handleRefresh}
        >
          <FaSyncAlt />
          <span>Refresh</span>
        </button>
      </div>

      {/* TOOLBAR */}
      <div className="org-chart-toolbar">
        <div className="org-search-box">
          <FaSearch className="org-search-icon" />

          <input
            type="text"
            value={search}
            placeholder="Search employee, designation, department..."
            onChange={(e) => {
              setSearch(e.target.value);
              setForceExpand(null);
            }}
          />

          {search && (
            <button
              type="button"
              className="org-search-clear"
              onClick={() => setSearch("")}
            >
              Clear
            </button>
          )}
        </div>

        <div className="org-chart-toolbar-actions">
          <button
            type="button"
            className="org-chart-btn"
            onClick={handleExpandAll}
          >
            <FaExpandAlt />
            <span>Expand all</span>
          </button>

          <button
            type="button"
            className="org-chart-btn"
            onClick={handleCollapseAll}
          >
            <FaCompressAlt />
            <span>Collapse all</span>
          </button>

          <button
            type="button"
            className="org-chart-btn org-reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      {!loading && !error && (
        <div className="org-chart-stats">
          <FaUsers />

          <span>
            {employeeCount}{" "}
            {employeeCount === 1 ? "employee" : "employees"}
          </span>

          <span className="org-stat-divider">|</span>

          <span>
            {rootCount} {rootCount === 1 ? "root" : "roots"}
          </span>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="org-chart-state">
          <div className="org-loading-spinner" />
          <p>Loading organization hierarchy...</p>
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="org-chart-error">
          <FaSitemap />
          <h3>Unable to load organization chart</h3>
          <p>{error}</p>

          <button className="org-chart-btn" onClick={handleRefresh}>
            <FaSyncAlt />
            Retry
          </button>
        </div>
      )}

      {/* EMPTY */}
      {!loading && !error && filteredTree.length === 0 && (
        <div className="org-chart-empty">
          <FaSitemap />
          <h3>{search ? "No matching employees" : "No organization data"}</h3>
          <p>
            {search
              ? "Try another search term."
              : "Assign employees and reporting managers to create the company hierarchy."}
          </p>
        </div>
      )}

      {/* TREE */}
      {!loading && !error && filteredTree.length > 0 && (
        <div className="org-chart-viewport">
          <div className="org-chart-canvas">
            <ul className="org-tree">
              {filteredTree.map((node) => (
                <OrgChartNode
                  key={getEmployeeId(node)}
                  node={node}
                  isRoot
                  searchTerm={search}
                  forceExpand={forceExpand}
                />
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
