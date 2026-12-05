// import React, { useState } from "react";
// import { RiArrowDownSLine } from "react-icons/ri";
// import RolesDetails from "./RolesDetails";

// const listOfRoles = [
//   {
//     name: "Employee",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
//   {
//     name: "HR Manager",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
//   {
//     name: "Payroll Manager",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
//   {
//     name: "Super Admin",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
// ];

// const Roles = () => {
//   const [addCustomerBtn, setAddCustomerBtn] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [rolesList, setRolesList] = useState(listOfRoles);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const handleRoleSelect = (role) => {
//     setSelectedRole(role);
//     setShowDropdown(false);
//   };

//   const handleSave = () => {
//     if (name.trim() === "" || description.trim() === "") {
//       alert("Please fill out both the role name and description.");
//       return;
//     }
//     const newRole = {
//       name: name,
//       description: description,
//     };
//     setRolesList([...rolesList, newRole]);
//     setName("");
//     setDescription("");
//   };

//   const handleCancel = () => {
//     setName("");
//     setDescription("");
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className="text-[#E65F2B] text-sm lg:text-lg font-medium">
//             Admin / Roles
//           </span>
//         </div>
//       </div>
//       <div className="flex flex-col md:flex-row gap-5 my-5 mx-auto">
//         <button
//           type="button"
//           onClick={() => setAddCustomerBtn(false)}
//           className="border max-md:w-44 px-3 py-1 rounded-md text-white bg-[#E65F2B]"
//         >
//           Select Role
//         </button>
//         <button
//           type="button"
//           onClick={() => setAddCustomerBtn(true)}
//           className="border-2 max-md:w-44 text-[#E65F2B] border-[#E65F2B] px-3 py-1 rounded-md"
//         >
//           Add Customer Role
//         </button>
//       </div>

//       {addCustomerBtn ? (
//         <div className="flex flex-col gap-5 md:items-center">
//           <div className="flex flex-col md:flex-row md:items-center md:space-x-20 mr-3">
//             <label className="font-semibold text-[#E65F2B]">Role Name</label>
//             <input
//               type="text"
//               className="md:w-80 py-1 border-2 rounded-md border-[#E65F2B] outline-none pl-1"
//               onChange={(e) => setName(e.target.value)}
//               value={name}
//             />
//           </div>
//           <div className="flex flex-col md:flex-row md:items-center md:space-x-10 mr-3">
//             <label className="font-semibold text-[#E65F2B]">
//               Role Description
//             </label>
//             <input
//               type="text"
//               className="md:w-80 py-1 border-2 rounded-md border-[#E65F2B] outline-none pl-1"
//               onChange={(e) => setDescription(e.target.value)}
//               value={description}
//             />
//           </div>
//           <div className="space-x-3 md:space-x-8 font-semibold">
//             <button
//               onClick={handleSave}
//               className="px-4 py-2 md:w-32 rounded-lg bg-gradient-to-r from-[#E65F2B] to-[#FFC252] text-white"
//             >
//               Save
//             </button>
//             <button
//               onClick={handleCancel}
//               className="px-4 py-2 md:w-32 rounded-lg border-2 border-[#E65F2B] text-[#E65F2B]"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       ) : (
//         <div className="flex flex-col md:items-center mr-2">
//           <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:space-x-5">
//             <label className="font-semibold text-[#E65F2B]">Role Name</label>
//             <div className="md:w-80">
//               <div className="rounded-sm flex justify-between items-center bg-[#E65F2B] border-2 border-[#E65F2B] cursor-pointer">
//                 <input
//                   type="text"
//                   className="w-full py-1 bg-transparent text-[#E65F2B] pl-2 outline-none bg-white"
//                   value={selectedRole ? selectedRole.name : ""}
//                   placeholder="Select Role"
//                   readOnly
//                 />
//                 <button
//                   className="px-1"
//                   onClick={() => setShowDropdown(!showDropdown)}
//                 >
//                   <RiArrowDownSLine className="text-3xl text-white" />
//                 </button>
//               </div>

//               {showDropdown && (
//                 <div className="absolute max-sm:w-56 md:w-80 z-10 bg-white border border-[#E65F2B] mt-1 mix-h-48">
//                   {rolesList.map((role, index) => (
//                     <div
//                       key={index}
//                       className="px-4 py-2 cursor-pointer text-[#E65F2B] hover:bg-[#E65F2B] hover:text-white"
//                       onClick={() => handleRoleSelect(role)}
//                     >
//                       {role.name}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//           {selectedRole && (
//             <div className="pl-10 md:pl-0 mt-5 flex flex-col md:flex-row md:space-x-5 md:w-96 -ml-9">
//               <h1 className="text-[#E65F2B] font-semibold">Description</h1>
//               <p className="text-gray-700 text-xs mt-1">
//                 {selectedRole.description}
//               </p>
//             </div>
//           )}
//           {selectedRole && <RolesDetails selectedRole={selectedRole.name} />}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Roles;






// // src/admin/options/roles/Roles.jsx
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { RiArrowDownSLine } from "react-icons/ri";
// import { FiCheck, FiPlusCircle, FiSearch, FiX } from "react-icons/fi";
// import { BsShieldCheck } from "react-icons/bs";
// import RolesDetails from "./RolesDetails";

// const INITIAL_ROLES = [
//   {
//     name: "Employee",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
//   {
//     name: "HR Manager",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
//   {
//     name: "Payroll Manager",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
//   {
//     name: "Super Admin",
//     description:
//       "This role is a basic role which allows users to enter time and expenses and also submit HR requests.",
//   },
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const RoleAvatar = ({ name }) => (
//   <span
//     className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold uppercase tracking-wider text-white"
//     style={{ background: T.gradient }}
//   >
//     {name?.charAt(0) ?? "?"}
//   </span>
// );

// const Roles = () => {
//   const [mode, setMode] = useState("select"); // 'select' | 'add'
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [rolesList, setRolesList] = useState(INITIAL_ROLES);

//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [query, setQuery] = useState("");
//   const [toast, setToast] = useState(null);

//   const dropdownRef = useRef(null);
//   const searchRef = useRef(null);

//   const showToast = (message, type = "success") => {
//     setToast({ message, type });
//     setTimeout(() => setToast(null), 2200);
//   };

//   // Close dropdown on outside click or Escape
//   useEffect(() => {
//     if (!showDropdown) return;
//     const onClick = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setShowDropdown(false);
//       }
//     };
//     const onKey = (e) => e.key === "Escape" && setShowDropdown(false);
//     document.addEventListener("mousedown", onClick);
//     window.addEventListener("keydown", onKey);
//     return () => {
//       document.removeEventListener("mousedown", onClick);
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [showDropdown]);

//   // Focus search when opening dropdown
//   useEffect(() => {
//     if (showDropdown) setTimeout(() => searchRef.current?.focus(), 30);
//     else setQuery("");
//   }, [showDropdown]);

//   const filteredRoles = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return rolesList;
//     return rolesList.filter((r) => r.name.toLowerCase().includes(q));
//   }, [rolesList, query]);

//   const handleRoleSelect = (role) => {
//     setSelectedRole(role);
//     setShowDropdown(false);
//   };

//   const handleSave = () => {
//     if (!name.trim() || !description.trim()) {
//       showToast("Please fill out both the role name and description.", "error");
//       return;
//     }
//     if (
//       rolesList.some(
//         (r) => r.name.toLowerCase() === name.trim().toLowerCase()
//       )
//     ) {
//       showToast("A role with this name already exists.", "error");
//       return;
//     }

//     const newRole = { name: name.trim(), description: description.trim() };
//     setRolesList((prev) => [...prev, newRole]);
//     setName("");
//     setDescription("");
//     setSelectedRole(newRole);
//     setMode("select");
//     showToast(`Role "${newRole.name}" created`);
//   };

//   const handleCancel = () => {
//     setName("");
//     setDescription("");
//   };

//   return (
//     <div className="w-full space-y-5">
//       {/* Header */}
//       <div>
//         <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
//           Admin · Roles
//         </p>
//         <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
//           Roles & Permissions
//         </h1>
//         <p className="mt-1 text-sm text-slate-500">
//           Manage roles that define what your team can access and do.
//         </p>
//       </div>

//       {/* Mode toggle (segmented pill) */}
//       <div className="inline-flex rounded-full bg-slate-100/80 p-1 ring-1 ring-slate-200/60">
//         <button
//           type="button"
//           onClick={() => setMode("select")}
//           className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
//             mode === "select"
//               ? "bg-white text-slate-900 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_-2px_rgba(0,0,0,0.08)]"
//               : "text-slate-500 hover:text-slate-700"
//           }`}
//         >
//           Select Role
//         </button>
//         <button
//           type="button"
//           onClick={() => setMode("add")}
//           className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
//             mode === "add"
//               ? "bg-white text-slate-900 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_-2px_rgba(0,0,0,0.08)]"
//               : "text-slate-500 hover:text-slate-700"
//           }`}
//         >
//           Add Custom Role
//         </button>
//       </div>

//       {/* Select mode */}
//       {mode === "select" && (
//         <div className="space-y-4">
//           {/* Role picker card */}
//           <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70 sm:p-5">
//             <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
//               Role
//             </label>

//             <div ref={dropdownRef} className="relative">
//               <button
//                 type="button"
//                 onClick={() => setShowDropdown((v) => !v)}
//                 aria-haspopup="listbox"
//                 aria-expanded={showDropdown}
//                 className="flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 text-left text-[13.5px] text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               >
//                 <span className="flex min-w-0 items-center gap-2.5">
//                   {selectedRole ? (
//                     <>
//                       <RoleAvatar name={selectedRole.name} />
//                       <span className="truncate font-medium text-slate-900">
//                         {selectedRole.name}
//                       </span>
//                     </>
//                   ) : (
//                     <span className="text-slate-400">Select a role…</span>
//                   )}
//                 </span>
//                 <RiArrowDownSLine
//                   className={`shrink-0 text-xl text-slate-400 transition-transform duration-200 ${
//                     showDropdown ? "rotate-180" : ""
//                   }`}
//                   aria-hidden="true"
//                 />
//               </button>

//               {showDropdown && (
//                 <div
//                   role="listbox"
//                   className="absolute z-20 mt-1.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_16px_40px_-20px_rgba(0,0,0,0.25)]"
//                 >
//                   <div className="relative border-b border-slate-100">
//                     <FiSearch
//                       size={13}
//                       className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />
//                     <input
//                       ref={searchRef}
//                       type="text"
//                       value={query}
//                       onChange={(e) => setQuery(e.target.value)}
//                       placeholder="Search roles…"
//                       className="h-9 w-full bg-transparent pl-9 pr-3 text-[13px] text-slate-700 placeholder:text-slate-400 outline-none"
//                     />
//                   </div>

//                   <div className="max-h-60 overflow-y-auto py-1">
//                     {filteredRoles.length === 0 ? (
//                       <p className="px-3 py-3 text-center text-xs text-slate-400">
//                         No roles match "{query}"
//                       </p>
//                     ) : (
//                       filteredRoles.map((role) => {
//                         const isActive =
//                           selectedRole?.name === role.name;
//                         return (
//                           <button
//                             key={role.name}
//                             role="option"
//                             aria-selected={isActive}
//                             onClick={() => handleRoleSelect(role)}
//                             className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[13px] transition-colors hover:bg-[var(--primary-soft)] ${
//                               isActive ? "text-[var(--primary)]" : "text-slate-700"
//                             }`}
//                           >
//                             <span className="flex items-center gap-2.5">
//                               <RoleAvatar name={role.name} />
//                               <span className="font-medium">{role.name}</span>
//                             </span>
//                             {isActive && (
//                               <FiCheck
//                                 className="shrink-0 text-base"
//                                 style={{ color: T.primary }}
//                               />
//                             )}
//                           </button>
//                         );
//                       })
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Description + details */}
//           {selectedRole && (
//             <div className="space-y-4">
//               <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
//                 <div className="flex items-start gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
//                   <span
//                     className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                     style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                   >
//                     <BsShieldCheck className="text-lg" aria-hidden="true" />
//                   </span>
//                   <div className="min-w-0">
//                     <h2 className="truncate text-[15px] font-bold text-slate-900">
//                       {selectedRole.name}
//                     </h2>
//                     <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
//                       {selectedRole.description}
//                     </p>
//                   </div>
//                 </div>
//                 <div
//                   className="px-4 py-2.5 text-[11.5px] font-medium sm:px-5"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   Permissions for this role are shown below.
//                 </div>
//               </div>

//               <RolesDetails selectedRole={selectedRole.name} />
//             </div>
//           )}

//           {!selectedRole && (
//             <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-6 py-12 text-center">
//               <div
//                 className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <BsShieldCheck className="text-xl" aria-hidden="true" />
//               </div>
//               <p className="text-sm font-semibold text-slate-800">
//                 No role selected
//               </p>
//               <p className="mt-1 text-xs text-slate-500">
//                 Choose a role above to view its description and permissions.
//               </p>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Add mode */}
//       {mode === "add" && (
//         <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
//           <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
//             <span
//               className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               <FiPlusCircle className="text-lg" aria-hidden="true" />
//             </span>
//             <div>
//               <h2 className="text-[15px] font-bold text-slate-900">
//                 Create a new role
//               </h2>
//               <p className="text-xs text-slate-500">
//                 Give it a clear name and short description.
//               </p>
//             </div>
//           </div>

//           <div className="space-y-4 p-4 sm:p-5">
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//                 Role name
//               </label>
//               <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="e.g. Finance Manager"
//                 className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//             </div>

//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//                 Role description
//               </label>
//               <textarea
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 rows={3}
//                 placeholder="What can this role do?"
//                 className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//             </div>
//           </div>

//           <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3 sm:px-5">
//             <button
//               type="button"
//               onClick={handleCancel}
//               className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
//             >
//               Cancel
//             </button>
//             <button
//               type="button"
//               onClick={handleSave}
//               className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//               style={{ background: T.gradient }}
//             >
//               Save Role
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Toast */}
//       {toast && (
//         <div
//           role="status"
//           className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-xl ${
//             toast.type === "error" ? "bg-rose-600" : "bg-emerald-600"
//           }`}
//         >
//           {toast.type === "error" ? (
//             <FiX className="text-base" />
//           ) : (
//             <FiCheck className="text-base" />
//           )}
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Roles;





// src/admin/options/roles/Roles.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
import { FiCheck, FiPlusCircle, FiSearch, FiX, FiRefreshCw, FiTrash2 } from "react-icons/fi";
import { BsShieldCheck } from "react-icons/bs";
import RolesDetails from "./RolesDetails";
import { emptyPermissions } from "./permissionsCatalog";
import { rolesAPI } from "../../../services/api";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient: "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const PROTECTED = ["Admin", "Super Admin"];

const RoleAvatar = ({ name }) => (
  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold uppercase tracking-wider text-white"
        style={{ background: T.gradient }}>
    {name?.charAt(0) ?? "?"}
  </span>
);

const Roles = () => {
  const [mode, setMode] = useState("select");
  const [showDropdown, setShowDropdown] = useState(false);
  const [rolesList, setRolesList] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  const [draftPermissions, setDraftPermissions] = useState(emptyPermissions());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [toast, setToast] = useState(null);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2200);
  };

  const selectedRole = useMemo(
    () => rolesList.find((r) => r.id === selectedRoleId) || null,
    [rolesList, selectedRoleId]
  );

  const isProtected = selectedRole && PROTECTED.includes(selectedRole.name);

  const fetchRoles = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const res = await rolesAPI.list();
      const list = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      setRolesList(list);
      if (list.length > 0 && !selectedRoleId) {
        setSelectedRoleId(list[0].id);
        setDraftPermissions({ ...emptyPermissions(), ...list[0].permissions });
      }
    } catch (e) {
      setError(e?.response?.data?.detail || e?.message || "Could not load roles");
    } finally { setLoading(false); }
  }, [selectedRoleId]);

  useEffect(() => { fetchRoles(); /* eslint-disable-next-line */ }, []);

  useEffect(() => {
    if (selectedRole) {
      setDraftPermissions({ ...emptyPermissions(), ...selectedRole.permissions });
    }
  }, [selectedRole]);

  useEffect(() => {
    if (!showDropdown) return;
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setShowDropdown(false);
    };
    const onKey = (e) => e.key === "Escape" && setShowDropdown(false);
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [showDropdown]);

  useEffect(() => {
    if (showDropdown) setTimeout(() => searchRef.current?.focus(), 30);
    else setQuery("");
  }, [showDropdown]);

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rolesList;
    return rolesList.filter((r) => r.name.toLowerCase().includes(q));
  }, [rolesList, query]);

  const handleRoleSelect = (role) => { setSelectedRoleId(role.id); setShowDropdown(false); };

  const handleSavePermissions = async () => {
    if (!selectedRole) return;
    if (PROTECTED.includes(selectedRole.name)) {
      showToast("Admin role is protected and cannot be changed", "error");
      return;
    }
    setSaving(true);
    try {
      const res = await rolesAPI.update(selectedRole.id, { permissions: draftPermissions });
      const updated = res.data?.data ?? res.data;
      setRolesList((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      showToast("Permissions saved");
    } catch (e) {
      showToast(e?.response?.data?.detail || e?.message || "Save failed", "error");
    } finally { setSaving(false); }
  };

  const handleCreate = async () => {
    if (!newName.trim()) return showToast("Role name is required", "error");
    setSaving(true);
    try {
      const res = await rolesAPI.create({
        name: newName.trim(),
        description: newDescription.trim() || null,
        permissions: emptyPermissions(),
      });
      const created = res.data?.data ?? res.data;
      setRolesList((prev) => [...prev, created]);
      setSelectedRoleId(created.id);
      setNewName(""); setNewDescription(""); setMode("select");
      showToast(`Role "${created.name}" created`);
    } catch (e) {
      showToast(e?.response?.data?.detail || e?.message || "Create failed", "error");
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!selectedRole) return;
    if (PROTECTED.includes(selectedRole.name)) {
      showToast("Admin role cannot be deleted", "error");
      return;
    }
    if (selectedRole.kind === "system") {
      showToast("System roles cannot be deleted", "error");
      return;
    }
    if (!window.confirm(`Delete role "${selectedRole.name}"?`)) return;
    setSaving(true);
    try {
      await rolesAPI.remove(selectedRole.id);
      setRolesList((prev) => prev.filter((r) => r.id !== selectedRole.id));
      setSelectedRoleId(null);
      showToast(`Role "${selectedRole.name}" deleted`);
    } catch (e) {
      showToast(e?.response?.data?.detail || e?.message || "Delete failed", "error");
    } finally { setSaving(false); }
  };

  const handleMakeCopy = async () => {
    if (!selectedRole) return;
    const name = window.prompt("New role name:", `${selectedRole.name} Copy`);
    if (!name) return;
    setSaving(true);
    try {
      const res = await rolesAPI.create({
        name: name.trim(),
        description: selectedRole.description || null,
        permissions: draftPermissions,
      });
      const created = res.data?.data ?? res.data;
      setRolesList((prev) => [...prev, created]);
      setSelectedRoleId(created.id);
      showToast(`Role "${created.name}" created`);
    } catch (e) {
      showToast(e?.response?.data?.detail || e?.message || "Copy failed", "error");
    } finally { setSaving(false); }
  };

  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Admin · Roles</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            Roles &amp; Permissions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Admin has full access to every module and cannot be modified.
          </p>
        </div>
        <button type="button" onClick={fetchRoles} disabled={loading}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60">
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Mode toggle */}
      <div className="inline-flex rounded-full bg-slate-100/80 p-1 ring-1 ring-slate-200/60">
        {[{ k: "select", label: "Select Role" }, { k: "add", label: "Add Custom Role" }].map(({ k, label }) => (
          <button key={k} type="button" onClick={() => setMode(k)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                    mode === k
                      ? "bg-white text-slate-900 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_-2px_rgba(0,0,0,0.08)]"
                      : "text-slate-500 hover:text-slate-700"
                  }`}>
            {label}
          </button>
        ))}
      </div>

      {/* Select mode */}
      {mode === "select" && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70 sm:p-5">
            <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Role
            </label>
            <div ref={dropdownRef} className="relative">
              <button type="button" onClick={() => setShowDropdown((v) => !v)}
                      className="flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 text-left text-[13.5px] text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]">
                <span className="flex min-w-0 items-center gap-2.5">
                  {selectedRole ? (
                    <>
                      <RoleAvatar name={selectedRole.name} />
                      <span className="truncate font-medium text-slate-900">{selectedRole.name}</span>
                      {PROTECTED.includes(selectedRole.name) && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                          🔒 protected
                        </span>
                      )}
                      {selectedRole.kind === "system" && !PROTECTED.includes(selectedRole.name) && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">system</span>
                      )}
                    </>
                  ) : (
                    <span className="text-slate-400">Select a role…</span>
                  )}
                </span>
                <RiArrowDownSLine className={`shrink-0 text-xl text-slate-400 transition-transform duration-200 ${showDropdown ? "rotate-180" : ""}`} />
              </button>

              {showDropdown && (
                <div className="absolute z-20 mt-1.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_16px_40px_-20px_rgba(0,0,0,0.25)]">
                  <div className="relative border-b border-slate-100">
                    <FiSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input ref={searchRef} type="text" value={query}
                           onChange={(e) => setQuery(e.target.value)}
                           placeholder="Search roles…"
                           className="h-9 w-full bg-transparent pl-9 pr-3 text-[13px] outline-none" />
                  </div>
                  <div className="max-h-60 overflow-y-auto py-1">
                    {filteredRoles.length === 0 ? (
                      <p className="px-3 py-3 text-center text-xs text-slate-400">No roles match "{query}"</p>
                    ) : filteredRoles.map((role) => {
                      const isActive = selectedRoleId === role.id;
                      return (
                        <button key={role.id} onClick={() => handleRoleSelect(role)}
                                className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[13px] hover:bg-[var(--primary-soft)] ${
                                  isActive ? "text-[var(--primary)]" : "text-slate-700"
                                }`}>
                          <span className="flex items-center gap-2.5">
                            <RoleAvatar name={role.name} />
                            <span className="font-medium">{role.name}</span>
                          </span>
                          {isActive && <FiCheck className="shrink-0 text-base" style={{ color: T.primary }} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-slate-200/70">
              <FiRefreshCw className="mx-auto mb-2 animate-spin text-slate-400" />
              <p className="text-sm text-slate-500">Loading roles…</p>
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-rose-50 p-6 text-center text-sm text-rose-700 ring-1 ring-rose-200">{error}</div>
          ) : selectedRole ? (
            <>
              <div className="rounded-2xl bg-white ring-1 ring-slate-200/70">
                <div className="flex items-start gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                    <BsShieldCheck className="text-lg" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-[15px] font-bold text-slate-900">
                      {selectedRole.name}
                      {PROTECTED.includes(selectedRole.name) && (
                        <span className="ml-2 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 align-middle">
                          🔒 protected
                        </span>
                      )}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-slate-600">{selectedRole.description || "No description"}</p>
                  </div>
                </div>
              </div>

              <RolesDetails permissions={draftPermissions} onChange={setDraftPermissions}
                            onMakeCopy={handleMakeCopy} readOnly={isProtected} />

              {!isProtected && (
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {selectedRole.kind !== "system" && (
                    <button type="button" onClick={handleDelete} disabled={saving}
                            className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-60">
                      <FiTrash2 /> Delete role
                    </button>
                  )}
                  <button type="button" onClick={handleSavePermissions} disabled={saving}
                          className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                          style={{ background: T.gradient }}>
                    {saving ? "Saving…" : "Save permissions"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-6 py-12 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                   style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                <BsShieldCheck className="text-xl" />
              </div>
              <p className="text-sm font-semibold text-slate-800">No role selected</p>
              <p className="mt-1 text-xs text-slate-500">Choose a role above to view its description and permissions.</p>
            </div>
          )}
        </div>
      )}

      {/* Add mode */}
      {mode === "add" && (
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}>
              <FiPlusCircle className="text-lg" />
            </span>
            <div>
              <h2 className="text-[15px] font-bold text-slate-900">Create a new role</h2>
              <p className="text-xs text-slate-500">Give it a clear name and short description. You can set permissions after.</p>
            </div>
          </div>
          <div className="space-y-4 p-4 sm:p-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">Role name</label>
              <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)}
                     placeholder="e.g. Finance Manager"
                     className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">Role description</label>
              <textarea value={newDescription} onChange={(e) => setNewDescription(e.target.value)}
                        rows={3} placeholder="What can this role do?"
                        className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]" />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3 sm:px-5">
            <button type="button" onClick={() => { setNewName(""); setNewDescription(""); }}
                    className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200">
              Cancel
            </button>
            <button type="button" onClick={handleCreate} disabled={saving}
                    className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                    style={{ background: T.gradient }}>
              {saving ? "Creating…" : "Save Role"}
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-xl ${
          toast.type === "error" ? "bg-rose-600" : "bg-emerald-600"
        }`}>
          {toast.type === "error" ? <FiX /> : <FiCheck />}
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Roles;