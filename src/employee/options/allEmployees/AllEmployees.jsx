// /* eslint-disable react/prop-types */
// import { useState, useEffect } from "react";
// import axios from "axios";
// //import { API_BASE_URL } from "../../../Config/api";

// const EmployeeCard = ({ teamname, name, position, img, employeeId }) => (
//   <div className="bg-white text-center p-5 rounded-2xl shadow-md flex flex-col items-center relative">
//     <div className="absolute top-2 left-2 bg-[#2a546d] text-white text-xs font-bold px-2 py-1 rounded">
//       ID: {employeeId}
//     </div>
//     <h1 className=" text-[#2a546d] font-bold text-lg mb-2 mt-5">{teamname}</h1>
//     <img
//       src={img}
//       className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-[#2a546d] shadow-md mx-auto"
//       alt=""
//     />
//     <div className="mt-2">
//       <h1 className="text-lg font-semibold text-black">{name}</h1>
//       <h1 className="text-lg text-black">{position}</h1>
//     </div>
//   </div>
// );

// const AllEmployees = () => {
//   const [searchId, setSearchId] = useState("");
//   const [searchName, setSearchName] = useState("");
//   const [filteredData, setFilteredData] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   useEffect(() => {
//     handleSearch();
//   }, [searchId, searchName]); // Trigger filtering when either input changes

//   const fetchEmployees = async () => {
//     try {
//       const response = await axios.get(
//         `${API_BASE_URL}/employee/getAllEmployee`
//       );
//       setEmployees(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//       setErrorMessage("Error fetching employees");
//       setLoading(false);
//     }
//   };

//   const handleSearch = () => {
//     const lowerCaseSearchId = searchId.toLowerCase();
//     const lowerCaseSearchName = searchName.toLowerCase();

//     if (!searchId && !searchName) {
//       setFilteredData([]); // Show no cards when no input is provided
//     } else {
//       const filtered = employees.filter((employee) => {
//         const idMatch = searchId
//           ? employee.employeeId
//               .toString()
//               .toLowerCase()
//               .includes(lowerCaseSearchId)
//           : true;
//         const nameMatch = searchName
//           ? (employee.firstName + " " + employee.lastName)
//               .toLowerCase()
//               .includes(lowerCaseSearchName)
//           : true;
//         return idMatch && nameMatch;
//       });

//       setFilteredData(filtered);
//     }
//   };

//   const handleInputChange = (e, setInput) => {
//     setInput(e.target.value);
//   };

//   return (
//     <div id="main" className="p-4 mt-4 min-h-screen">
//       <div className=" flex flex-col md:flex-row justify-between">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / All Employee
//           </span>
//         </div>
//       </div>

//       <div className="flex flex-col md:flex-row justify-between gap-4 mt-6 mb-6">
//         <div className="flex flex-col md:flex-row gap-4">
//           <input
//             type="search"
//             placeholder="Employee ID"
//             value={searchId}
//             onChange={(e) => handleInputChange(e, setSearchId)}
//             className="bg-transparent border border-[#2A546D] focus:outline-[#2a546d] p-2 rounded text-[16px] font-semibold placeholder-[#2A546D] h-[45px] w-full"
//           />
//           <input
//             type="search"
//             placeholder="Employee Name"
//             value={searchName}
//             onChange={(e) => handleInputChange(e, setSearchName)}
//             className="bg-transparent border border-[#2A546D] p-2 focus:outline-[#2a546d] rounded text-[16px] font-semibold placeholder-[#2A546D] h-[45px] w-full"
//           />
//         </div>
//       </div>

//       {loading ? (
//         <div>Loading...</div>
//       ) : errorMessage ? (
//         <div>{errorMessage}</div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {filteredData.length > 0 ? (
//             filteredData.map((employee) => (
//               <EmployeeCard
//                 key={employee.employeeId}
//                 teamname={employee.designation}
//                 name={employee.firstName + " " + employee.lastName}
//                 position={employee.role}
//                 img={employee.img}
//                 employeeId={employee.employeeId}
//               />
//             ))
//           ) : (
//             <div className="text-center col-span-full text-gray-500">
//               Enter ID / Name to view Employees
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllEmployees;





// /* eslint-disable react/prop-types */
// import { useEffect, useMemo, useState } from "react";
// import { authAPI } from "../../../services/api"; // ← 3 levels, not 4

// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?name=?&background=2A546D&color=fff";

// const EmployeeCard = ({ teamname, name, position, img, employeeId }) => (
//   <div className="bg-white text-center p-5 rounded-2xl shadow-md flex flex-col items-center relative">
//     <div className="absolute top-2 left-2 bg-[#2a546d] text-white text-xs font-bold px-2 py-1 rounded">
//       ID: {employeeId}
//     </div>
//     <h1 className="text-[#2a546d] font-bold text-lg mb-2 mt-5">{teamname}</h1>
//     <img
//       src={img}
//       className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-[#2a546d] shadow-md mx-auto object-cover"
//       alt=""
//       onError={(e) => {
//         e.currentTarget.src = FALLBACK_AVATAR;
//       }}
//     />
//     <div className="mt-2">
//       <h1 className="text-lg font-semibold text-black">{name}</h1>
//       <h1 className="text-lg text-black">{position}</h1>
//     </div>
//   </div>
// );

// const AllEmployees = () => {
//   const [searchId, setSearchId] = useState("");
//   const [searchName, setSearchName] = useState("");
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     let cancelled = false;

//     (async () => {
//       setLoading(true);
//       setErrorMessage("");
//       try {
//         const res = await authAPI.getAllUsers();

//         // /auth/all-users returns SuccessResponse[list[UserRead]] →
//         // res.data = { data: [...] } → unwrap one level.
//         const raw = res?.data;
//         const list = Array.isArray(raw) ? raw : raw?.data ?? [];

//         if (!cancelled) setEmployees(list);
//       } catch (err) {
//         if (!cancelled) {
//           setErrorMessage(
//             err?.response?.data?.detail ||
//               err?.response?.data?.message ||
//               "Error fetching employees"
//           );
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const normalized = useMemo(
//     () =>
//       (employees || []).map((e) => {
//         const firstName = e.firstName || "";
//         const lastName = e.lastName || "";
//         return {
//           employeeId: e.employeeId || e.employee_id || `EMP-${e.id}`,
//           fullName:
//             e.name ||
//             [firstName, lastName].filter(Boolean).join(" ") ||
//             "Unknown",
//           designation: e.designation || "—",
//           role: e.role || "employee",
//           img: e.profileImage || e.profile_image || FALLBACK_AVATAR,
//         };
//       }),
//     [employees]
//   );

//   const filteredData = useMemo(() => {
//     if (!searchId && !searchName) return [];
//     const idQ = searchId.trim().toLowerCase();
//     const nameQ = searchName.trim().toLowerCase();
//     return normalized.filter((e) => {
//       const idMatch = idQ
//         ? String(e.employeeId).toLowerCase().includes(idQ)
//         : true;
//       const nameMatch = nameQ ? e.fullName.toLowerCase().includes(nameQ) : true;
//       return idMatch && nameMatch;
//     });
//   }, [normalized, searchId, searchName]);

//   return (
//     <div id="main" className="p-4 mt-4 min-h-screen">
//       <div className="flex flex-col md:flex-row justify-between">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / All Employee
//           </span>
//         </div>
//       </div>

//       <div className="flex flex-col md:flex-row justify-between gap-4 mt-6 mb-6">
//         <div className="flex flex-col md:flex-row gap-4">
//           <input
//             type="search"
//             placeholder="Employee ID"
//             value={searchId}
//             onChange={(e) => setSearchId(e.target.value)}
//             className="bg-transparent border border-[#2A546D] focus:outline-[#2a546d] p-2 rounded text-[16px] font-semibold placeholder-[#2A546D] h-[45px] w-full"
//           />
//           <input
//             type="search"
//             placeholder="Employee Name"
//             value={searchName}
//             onChange={(e) => setSearchName(e.target.value)}
//             className="bg-transparent border border-[#2A546D] p-2 focus:outline-[#2a546d] rounded text-[16px] font-semibold placeholder-[#2A546D] h-[45px] w-full"
//           />
//         </div>
//       </div>

//       {loading ? (
//         <div className="text-center text-gray-500 py-8">Loading…</div>
//       ) : errorMessage ? (
//         <div className="text-center text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {errorMessage}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {filteredData.length > 0 ? (
//             filteredData.map((employee) => (
//               <EmployeeCard
//                 key={employee.employeeId}
//                 teamname={employee.designation}
//                 name={employee.fullName}
//                 position={employee.role}
//                 img={employee.img}
//                 employeeId={employee.employeeId}
//               />
//             ))
//           ) : (
//             <div className="text-center col-span-full text-gray-500">
//               Enter ID / Name to view Employees
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllEmployees;




// /* eslint-disable react/prop-types */
// import { useEffect, useMemo, useState, useCallback } from "react";
// import {
//   FiSearch, FiCopy, FiMail, FiUser, FiUsers, FiGrid, FiList,
//   FiBriefcase, FiX, FiRefreshCw, FiPhone, FiAward, FiCheckCircle,
//   FiFilter,
// } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { authAPI } from "../../../services/api";
// import { useTheme } from "../../../context/ThemeContext";

// // ─── helper: theme-aware avatar ──────────────────────────────────
// const avatarUrl = (name, primaryHex = "#0098F1") => {
//   const hex = (primaryHex || "#0098F1").replace("#", "");
//   return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
//     name || "?"
//   )}`;
// };

// const fallbackAvatar = avatarUrl("?");

// // ─── employee card (grid view) ───────────────────────────────────
// const EmployeeCard = ({ employee, primaryHex, onViewProfile, index }) => {
//   const { employeeId, fullName, designation, role, img, email, phone } = employee;

//   const copyId = useCallback(
//     (e) => {
//       e.stopPropagation();
//       if (!employeeId) return;
//       navigator.clipboard.writeText(employeeId).then(
//         () => toast.success(`Copied: ${employeeId}`),
//         () => toast.error("Failed to copy")
//       );
//     },
//     [employeeId]
//   );

//   return (
//     <div
//       className="group relative backdrop-blur-md bg-white/60 border border-white/60 rounded-2xl p-5
//                  shadow-md shadow-black/5 hover:shadow-xl hover:-translate-y-1
//                  transition-all duration-300 flex flex-col emp-enter"
//       style={{ animationDelay: `${Math.min(index * 40, 500)}ms` }}
//     >
//       <button
//         onClick={copyId}
//         title="Copy employee ID"
//         className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold
//                    text-primary bg-primary-soft border border-primary-border px-2 py-1 rounded-md
//                    hover:bg-primary hover:text-primary-foreground transition-colors z-10"
//       >
//         {employeeId}
//       </button>

//       <div className="flex justify-center mt-4">
//         <div className="p-[3px] rounded-full bg-gradient-to-br from-primary/40 to-primary/10 backdrop-blur-md shadow-md">
//           <img
//             src={img || fallbackAvatar}
//             alt={fullName}
//             className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-white shadow-sm"
//             onError={(e) => {
//               e.currentTarget.onerror = null;
//               e.currentTarget.src = avatarUrl(fullName, primaryHex);
//             }}
//           />
//         </div>
//       </div>

//       <div className="text-center mt-4">
//         <h3 className="text-[17px] font-bold text-slate-800 truncate">
//           {fullName}
//         </h3>
//         <p className="text-[13px] text-slate-500 truncate mt-0.5">
//           {designation}
//         </p>
//       </div>

//       <div className="flex justify-center mt-2.5">
//         <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft border border-primary-border px-2.5 py-1 rounded-full">
//           <FiBriefcase size={10} />
//           {role}
//         </span>
//       </div>

//       {(email || phone) && (
//         <div className="mt-3 space-y-1 text-[11px] text-slate-500">
//           {email && (
//             <p className="flex items-center gap-1.5 truncate">
//               <FiMail size={10} className="text-primary flex-shrink-0" />
//               <span className="truncate">{email}</span>
//             </p>
//           )}
//           {phone && (
//             <p className="flex items-center gap-1.5">
//               <FiPhone size={10} className="text-primary flex-shrink-0" />
//               <span className="truncate">{phone}</span>
//             </p>
//           )}
//         </div>
//       )}

//       <div className="mt-4 pt-3 border-t border-white/50 flex items-center justify-between gap-1">
//         <button
//           onClick={copyId}
//           className="flex-1 flex items-center justify-center gap-1 text-[11px] font-bold text-slate-600 hover:text-primary transition-colors py-1"
//         >
//           <FiCopy size={12} /> Copy
//         </button>
//         {email && (
//           <a
//             href={`mailto:${email}`}
//             onClick={(e) => e.stopPropagation()}
//             className="flex-1 flex items-center justify-center gap-1 text-[11px] font-bold text-slate-600 hover:text-primary transition-colors py-1"
//           >
//             <FiMail size={12} /> Mail
//           </a>
//         )}
//         {onViewProfile && (
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               onViewProfile(employee);
//             }}
//             className="flex-1 flex items-center justify-center gap-1 text-[11px] font-bold text-primary hover:text-primary-hover transition-colors py-1"
//           >
//             <FiUser size={12} /> View
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// // ─── employee row (list view) ────────────────────────────────────
// const EmployeeRow = ({ employee, primaryHex, onViewProfile, index }) => {
//   const { employeeId, fullName, designation, role, img, email } = employee;

//   const copyId = useCallback(
//     (e) => {
//       e.stopPropagation();
//       if (!employeeId) return;
//       navigator.clipboard.writeText(employeeId).then(
//         () => toast.success(`Copied: ${employeeId}`),
//         () => toast.error("Failed to copy")
//       );
//     },
//     [employeeId]
//   );

//   return (
//     <div
//       className="backdrop-blur-md bg-white/60 border border-white/60 rounded-xl px-4 py-3
//                  shadow-sm shadow-black/5 hover:shadow-md hover:bg-white/75
//                  transition-all duration-200 flex items-center gap-4 emp-enter"
//       style={{ animationDelay: `${Math.min(index * 25, 400)}ms` }}
//     >
//       <img
//         src={img || fallbackAvatar}
//         alt={fullName}
//         className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
//         onError={(e) => {
//           e.currentTarget.onerror = null;
//           e.currentTarget.src = avatarUrl(fullName, primaryHex);
//         }}
//       />

//       <div className="flex-1 min-w-0">
//         <p className="text-[14px] font-bold text-slate-800 truncate">{fullName}</p>
//         <p className="text-[12px] text-slate-500 truncate">{designation}</p>
//       </div>

//       <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft border border-primary-border px-2 py-0.5 rounded-full flex-shrink-0">
//         <FiBriefcase size={9} /> {role}
//       </span>

//       <span className="hidden md:block text-[11px] text-slate-500 font-mono flex-shrink-0">
//         {employeeId}
//       </span>

//       <div className="flex items-center gap-1 flex-shrink-0">
//         <button
//           onClick={copyId}
//           className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
//           title="Copy ID"
//         >
//           <FiCopy size={13} />
//         </button>
//         {email && (
//           <a
//             href={`mailto:${email}`}
//             className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
//             title="Send email"
//           >
//             <FiMail size={13} />
//           </a>
//         )}
//         {onViewProfile && (
//           <button
//             onClick={() => onViewProfile(employee)}
//             className="w-8 h-8 rounded-lg flex items-center justify-center text-primary hover:bg-primary-soft transition-colors"
//             title="View profile"
//           >
//             <FiUser size={13} />
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// // ─── loading skeleton ────────────────────────────────────────────
// const LoadingSkeleton = () => (
//   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//     {Array.from({ length: 8 }).map((_, i) => (
//       <div
//         key={i}
//         className="backdrop-blur-md bg-white/40 border border-white/40 rounded-2xl p-5 animate-pulse"
//       >
//         <div className="w-24 h-24 rounded-full bg-slate-200/60 mx-auto mt-4" />
//         <div className="h-4 bg-slate-200/60 rounded w-3/4 mx-auto mt-4" />
//         <div className="h-3 bg-slate-200/40 rounded w-1/2 mx-auto mt-2" />
//         <div className="h-6 bg-slate-200/40 rounded-full w-24 mx-auto mt-3" />
//       </div>
//     ))}
//   </div>
// );

// // ─── main component ─────────────────────────────────────────────
// const AllEmployees = ({ onViewProfile }) => {
//   const { themes, theme } = useTheme();
//   const primaryHex = themes[theme]?.primary || "#0098F1";

//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMessage, setErrorMessage] = useState("");

//   const [searchQuery, setSearchQuery] = useState("");
//   const [roleFilter, setRoleFilter] = useState("all");
//   const [designationFilter, setDesignationFilter] = useState("all");
//   const [sortBy, setSortBy] = useState("name-asc");
//   const [viewMode, setViewMode] = useState("grid");

//   useEffect(() => {
//     let cancelled = false;

//     (async () => {
//       setLoading(true);
//       setErrorMessage("");
//       try {
//         const res = await authAPI.getAllUsers();
//         const raw = res?.data;
//         const list = Array.isArray(raw) ? raw : raw?.data ?? [];
//         if (!cancelled) setEmployees(list);
//       } catch (err) {
//         if (!cancelled) {
//           setErrorMessage(
//             err?.response?.data?.detail ||
//               err?.response?.data?.message ||
//               "Error fetching employees"
//           );
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const normalized = useMemo(
//     () =>
//       (employees || []).map((e) => {
//         const firstName = e.firstName || "";
//         const lastName = e.lastName || "";
//         const fullName =
//           e.name ||
//           [firstName, lastName].filter(Boolean).join(" ") ||
//           "Unknown";

//         return {
//           raw: e,
//           employeeId: e.employeeId || e.employee_id || `EMP-${e.id}`,
//           fullName,
//           designation: e.designation || "—",
//           role: e.role || "employee",
//           img:
//             e.profileImage ||
//             e.profile_image ||
//             avatarUrl(fullName, primaryHex),
//           email: e.email || "",
//           phone: e.mobile || e.phone || "",
//         };
//       }),
//     [employees, primaryHex]
//   );

//   const roleOptions = useMemo(() => {
//     const set = new Set(normalized.map((e) => e.role).filter(Boolean));
//     return ["all", ...Array.from(set).sort()];
//   }, [normalized]);

//   const designationOptions = useMemo(() => {
//     const set = new Set(
//       normalized.map((e) => e.designation).filter((d) => d && d !== "—")
//     );
//     return ["all", ...Array.from(set).sort()];
//   }, [normalized]);

//   const filtered = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();

//     let list = normalized.filter((e) => {
//       const matchesQuery = q
//         ? e.fullName.toLowerCase().includes(q) ||
//           String(e.employeeId).toLowerCase().includes(q) ||
//           (e.designation || "").toLowerCase().includes(q)
//         : true;
//       const matchesRole = roleFilter === "all" || e.role === roleFilter;
//       const matchesDesignation =
//         designationFilter === "all" || e.designation === designationFilter;
//       return matchesQuery && matchesRole && matchesDesignation;
//     });

//     const sorted = [...list];
//     switch (sortBy) {
//       case "name-asc":
//         sorted.sort((a, b) => a.fullName.localeCompare(b.fullName));
//         break;
//       case "name-desc":
//         sorted.sort((a, b) => b.fullName.localeCompare(a.fullName));
//         break;
//       case "id-asc":
//         sorted.sort((a, b) =>
//           String(a.employeeId).localeCompare(String(b.employeeId))
//         );
//         break;
//       case "role":
//         sorted.sort((a, b) => a.role.localeCompare(b.role));
//         break;
//       default:
//         break;
//     }
//     return sorted;
//   }, [normalized, searchQuery, roleFilter, designationFilter, sortBy]);

//   const stats = useMemo(
//     () => ({
//       total: normalized.length,
//       roles: new Set(normalized.map((e) => e.role)).size,
//       designations: new Set(
//         normalized.map((e) => e.designation).filter((d) => d && d !== "—")
//       ).size,
//     }),
//     [normalized]
//   );

//   const hasActiveFilters =
//     searchQuery.trim() !== "" ||
//     roleFilter !== "all" ||
//     designationFilter !== "all";

//   const resetFilters = () => {
//     setSearchQuery("");
//     setRoleFilter("all");
//     setDesignationFilter("all");
//     setSortBy("name-asc");
//   };

//   return (
//     <div id="main" className="p-4 mt-4 min-h-screen pb-10">
//       <style>{`
//         @keyframes emp-enter-fade {
//           0% { opacity: 0; transform: translateY(10px); }
//           100% { opacity: 1; transform: translateY(0); }
//         }
//         .emp-enter {
//           animation: emp-enter-fade 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
//         }
//       `}</style>

//       {/* Page Header */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-5 emp-enter">
//         <div>
//           <p className="text-[11px] uppercase tracking-[0.15em] text-slate-400 font-semibold">
//             Employee · Directory
//           </p>
//           <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1 tracking-tight">
//             All Employees
//           </h1>
//           <p className="text-sm text-slate-500 mt-1">
//             Browse the team directory, filter by role, and search by name or ID.
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <div className="flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md bg-white/70 border border-white/60 shadow-sm">
//             <div className="w-7 h-7 rounded-lg bg-primary-soft flex items-center justify-center">
//               <FiUsers className="text-primary text-[12px]" />
//             </div>
//             <div>
//               <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Total</p>
//               <p className="text-[13px] font-bold text-slate-800 -mt-0.5">{stats.total}</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md bg-white/70 border border-white/60 shadow-sm">
//             <div className="w-7 h-7 rounded-lg bg-primary-soft flex items-center justify-center">
//               <FiBriefcase className="text-primary text-[12px]" />
//             </div>
//             <div>
//               <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Roles</p>
//               <p className="text-[13px] font-bold text-slate-800 -mt-0.5">{stats.roles}</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md bg-white/70 border border-white/60 shadow-sm">
//             <div className="w-7 h-7 rounded-lg bg-primary-soft flex items-center justify-center">
//               <FiAward className="text-primary text-[12px]" />
//             </div>
//             <div>
//               <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Designations</p>
//               <p className="text-[13px] font-bold text-slate-800 -mt-0.5">{stats.designations}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Toolbar */}
//       <div className="emp-enter backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-lg shadow-black/5 p-4 mb-5">
//         <div className="flex flex-col lg:flex-row gap-3">
//           <div className="relative flex-1">
//             <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
//             <input
//               type="search"
//               placeholder="Search by name, ID or designation…"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full h-11 pl-10 pr-10 bg-white/70 border border-white/60 rounded-xl text-sm text-slate-800
//                          placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
//                          focus:ring-2 focus:ring-primary-ring transition-all"
//             />
//             {searchQuery && (
//               <button
//                 onClick={() => setSearchQuery("")}
//                 className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center
//                            text-slate-400 hover:text-primary hover:bg-primary-soft transition-colors"
//                 title="Clear search"
//               >
//                 <FiX size={14} />
//               </button>
//             )}
//           </div>

//           <div className="flex flex-wrap items-center gap-2">
//             <div className="relative">
//               <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={12} />
//               <select
//                 value={roleFilter}
//                 onChange={(e) => setRoleFilter(e.target.value)}
//                 className={`h-11 pl-8 pr-8 bg-white/70 border rounded-xl text-[13px] font-semibold cursor-pointer
//                            focus:outline-none focus:ring-2 focus:ring-primary-ring transition-all appearance-none
//                            ${roleFilter !== "all" ? "border-primary text-primary" : "border-white/60 text-slate-700"}`}
//               >
//                 {roleOptions.map((r) => (
//                   <option key={r} value={r}>
//                     {r === "all" ? "All Roles" : r}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <select
//               value={designationFilter}
//               onChange={(e) => setDesignationFilter(e.target.value)}
//               className={`h-11 px-3 bg-white/70 border rounded-xl text-[13px] font-semibold cursor-pointer
//                          focus:outline-none focus:ring-2 focus:ring-primary-ring transition-all max-w-[180px]
//                          ${designationFilter !== "all" ? "border-primary text-primary" : "border-white/60 text-slate-700"}`}
//             >
//               {designationOptions.map((d) => (
//                 <option key={d} value={d}>
//                   {d === "all" ? "All Designations" : d}
//                 </option>
//               ))}
//             </select>

//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//               className="h-11 px-3 bg-white/70 border border-white/60 rounded-xl text-[13px] font-semibold text-slate-700
//                          cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-ring transition-all"
//             >
//               <option value="name-asc">Name A–Z</option>
//               <option value="name-desc">Name Z–A</option>
//               <option value="id-asc">ID</option>
//               <option value="role">Role</option>
//             </select>

//             <div className="flex items-center bg-white/70 border border-white/60 rounded-xl p-1 h-11">
//               <button
//                 onClick={() => setViewMode("grid")}
//                 className={`h-full px-2.5 rounded-lg flex items-center justify-center transition-all ${
//                   viewMode === "grid"
//                     ? "bg-primary text-primary-foreground shadow-sm"
//                     : "text-slate-500 hover:text-primary"
//                 }`}
//                 title="Grid view"
//               >
//                 <FiGrid size={14} />
//               </button>
//               <button
//                 onClick={() => setViewMode("list")}
//                 className={`h-full px-2.5 rounded-lg flex items-center justify-center transition-all ${
//                   viewMode === "list"
//                     ? "bg-primary text-primary-foreground shadow-sm"
//                     : "text-slate-500 hover:text-primary"
//                 }`}
//                 title="List view"
//               >
//                 <FiList size={14} />
//               </button>
//             </div>

//             {hasActiveFilters && (
//               <button
//                 onClick={resetFilters}
//                 className="h-11 px-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-[13px] font-bold
//                            hover:bg-rose-100 transition-colors flex items-center gap-1.5"
//               >
//                 <FiRefreshCw size={12} /> Reset
//               </button>
//             )}
//           </div>
//         </div>

//         <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-white/50">
//           <p className="text-[12px] text-slate-500 font-medium">
//             Showing <span className="text-primary font-bold">{filtered.length}</span> of{" "}
//             <span className="font-bold text-slate-700">{normalized.length}</span> employees
//             {hasActiveFilters && <span className="ml-1 text-slate-400">(filtered)</span>}
//           </p>

//           {hasActiveFilters && (
//             <div className="flex flex-wrap items-center gap-1.5">
//               {searchQuery && (
//                 <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary-soft border border-primary-border px-2 py-0.5 rounded-md">
//                   "<span className="truncate max-w-[120px]">{searchQuery}</span>"
//                   <button onClick={() => setSearchQuery("")} className="hover:opacity-70">
//                     <FiX size={10} />
//                   </button>
//                 </span>
//               )}
//               {roleFilter !== "all" && (
//                 <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary-soft border border-primary-border px-2 py-0.5 rounded-md">
//                   {roleFilter}
//                   <button onClick={() => setRoleFilter("all")} className="hover:opacity-70">
//                     <FiX size={10} />
//                   </button>
//                 </span>
//               )}
//               {designationFilter !== "all" && (
//                 <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary-soft border border-primary-border px-2 py-0.5 rounded-md">
//                   <span className="truncate max-w-[120px]">{designationFilter}</span>
//                   <button onClick={() => setDesignationFilter("all")} className="hover:opacity-70">
//                     <FiX size={10} />
//                   </button>
//                 </span>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Content */}
//       {loading ? (
//         <LoadingSkeleton />
//       ) : errorMessage ? (
//         <div className="backdrop-blur-md bg-rose-50/80 border border-rose-200 rounded-2xl px-5 py-6 text-center">
//           <p className="text-rose-600 font-semibold text-sm">{errorMessage}</p>
//         </div>
//       ) : filtered.length === 0 ? (
//         <div className="backdrop-blur-md bg-white/60 border border-white/60 rounded-2xl py-16 px-6 text-center">
//           <div className="w-16 h-16 rounded-full bg-primary-soft border border-primary-border flex items-center justify-center mx-auto mb-4">
//             <FiUsers className="text-primary" size={26} />
//           </div>
//           <h3 className="text-slate-800 font-bold text-base mb-1">
//             {hasActiveFilters ? "No matching employees" : "No employees yet"}
//           </h3>
//           <p className="text-slate-500 text-sm mb-4">
//             {hasActiveFilters
//               ? "Try adjusting your search or filters."
//               : "Employees will appear here once added."}
//           </p>
//           {hasActiveFilters && (
//             <button
//               onClick={resetFilters}
//               className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-[13px] font-bold shadow-sm shadow-primary/30 hover:bg-primary-hover transition-colors"
//             >
//               <FiRefreshCw size={12} /> Reset filters
//             </button>
//           )}
//         </div>
//       ) : viewMode === "grid" ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//           {filtered.map((employee, idx) => (
//             <EmployeeCard
//               key={employee.employeeId}
//               employee={employee}
//               primaryHex={primaryHex}
//               onViewProfile={onViewProfile}
//               index={idx}
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="flex flex-col gap-2">
//           {filtered.map((employee, idx) => (
//             <EmployeeRow
//               key={employee.employeeId}
//               employee={employee}
//               primaryHex={primaryHex}
//               onViewProfile={onViewProfile}
//               index={idx}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllEmployees;




/* eslint-disable react/prop-types */
import { useEffect, useMemo, useState, useCallback } from "react";
import {
  FiSearch, FiCopy, FiMail, FiUser, FiUsers, FiGrid, FiList,
  FiBriefcase, FiX, FiRefreshCw, FiPhone, FiAward, FiFilter,
  FiLayers, FiMapPin, FiUserCheck,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { authAPI, orgService } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

// ─── helpers ─────────────────────────────────────────────────────
const avatarUrl = (name, primaryHex = "#0098F1") => {
  const hex = (primaryHex || "#0098F1").replace("#", "");
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
    name || "?"
  )}`;
};
const fallbackAvatar = avatarUrl("?");

// friendly role label
const prettifyRole = (role) => {
  if (!role) return "Employee";
  const s = String(role).replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

// ─── employee card (grid view) ───────────────────────────────────
const EmployeeCard = ({
  employee, primaryHex, onViewProfile, onAssignOrg, index,
}) => {
  const { employeeId, fullName, designation, role, img, email, phone,
          department, team, branch, employment_type } = employee;

  const copyId = useCallback(
    (e) => {
      e.stopPropagation();
      if (!employeeId) return;
      navigator.clipboard.writeText(employeeId).then(
        () => toast.success(`Copied: ${employeeId}`),
        () => toast.error("Failed to copy")
      );
    },
    [employeeId]
  );

  return (
    <div
      className="group relative backdrop-blur-md bg-white/60 border border-white/60 rounded-2xl p-5
                 shadow-md shadow-black/5 hover:shadow-xl hover:-translate-y-1
                 transition-all duration-300 flex flex-col emp-enter"
      style={{ animationDelay: `${Math.min(index * 40, 500)}ms` }}
    >
      <button
        onClick={copyId}
        title="Copy employee ID"
        className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold
                   text-primary bg-primary-soft border border-primary-border px-2 py-1 rounded-md
                   hover:bg-primary hover:text-primary-foreground transition-colors z-10"
      >
        {employeeId}
      </button>

      <div className="flex justify-center mt-4">
        <div className="p-[3px] rounded-full bg-gradient-to-br from-primary/40 to-primary/10 backdrop-blur-md shadow-md">
          <img
            src={img || fallbackAvatar}
            alt={fullName}
            className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-white shadow-sm"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = avatarUrl(fullName, primaryHex);
            }}
          />
        </div>
      </div>

      <div className="text-center mt-4">
        <h3 className="text-[17px] font-bold text-slate-800 truncate">{fullName}</h3>
        <p className="text-[13px] text-slate-500 truncate mt-0.5">{designation}</p>
      </div>

      <div className="flex justify-center mt-2.5 flex-wrap gap-1.5">
        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft border border-primary-border px-2.5 py-1 rounded-full">
          <FiBriefcase size={10} /> {prettifyRole(role)}
        </span>
        {employment_type && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
            {employment_type}
          </span>
        )}
      </div>

      {(department || team || branch) && (
        <div className="mt-3 space-y-1 text-[11px] text-slate-500">
          {department && (
            <p className="flex items-center gap-1.5 truncate">
              <FiLayers size={10} className="text-primary flex-shrink-0" />
              <span className="truncate">{department}</span>
            </p>
          )}
          {team && (
            <p className="flex items-center gap-1.5 truncate">
              <FiUsers size={10} className="text-primary flex-shrink-0" />
              <span className="truncate">{team}</span>
            </p>
          )}
          {branch && (
            <p className="flex items-center gap-1.5 truncate">
              <FiMapPin size={10} className="text-primary flex-shrink-0" />
              <span className="truncate">{branch}</span>
            </p>
          )}
        </div>
      )}

      {(email || phone) && (
        <div className="mt-3 space-y-1 text-[11px] text-slate-500">
          {email && (
            <p className="flex items-center gap-1.5 truncate">
              <FiMail size={10} className="text-primary flex-shrink-0" />
              <span className="truncate">{email}</span>
            </p>
          )}
          {phone && (
            <p className="flex items-center gap-1.5">
              <FiPhone size={10} className="text-primary flex-shrink-0" />
              <span className="truncate">{phone}</span>
            </p>
          )}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-white/50 flex items-center justify-between gap-1">
        <button
          onClick={copyId}
          className="flex-1 flex items-center justify-center gap-1 text-[11px] font-bold text-slate-600 hover:text-primary transition-colors py-1"
        >
          <FiCopy size={12} /> Copy
        </button>
        {onAssignOrg && (
          <button
            onClick={(e) => { e.stopPropagation(); onAssignOrg(employee); }}
            className="flex-1 flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 transition-colors py-1"
            title="Assign org"
          >
            <FiUserCheck size={12} /> Org
          </button>
        )}
        {onViewProfile && (
          <button
            onClick={(e) => { e.stopPropagation(); onViewProfile(employee); }}
            className="flex-1 flex items-center justify-center gap-1 text-[11px] font-bold text-primary hover:text-primary-hover transition-colors py-1"
          >
            <FiUser size={12} /> View
          </button>
        )}
      </div>
    </div>
  );
};

// ─── employee row (list view) ────────────────────────────────────
const EmployeeRow = ({ employee, primaryHex, onViewProfile, onAssignOrg, index }) => {
  const { employeeId, fullName, designation, role, img, email,
          department, team, branch } = employee;

  const copyId = useCallback(
    (e) => {
      e.stopPropagation();
      if (!employeeId) return;
      navigator.clipboard.writeText(employeeId).then(
        () => toast.success(`Copied: ${employeeId}`),
        () => toast.error("Failed to copy")
      );
    },
    [employeeId]
  );

  return (
    <div
      className="backdrop-blur-md bg-white/60 border border-white/60 rounded-xl px-4 py-3
                 shadow-sm shadow-black/5 hover:shadow-md hover:bg-white/75
                 transition-all duration-200 flex items-center gap-4 emp-enter"
      style={{ animationDelay: `${Math.min(index * 25, 400)}ms` }}
    >
      <img
        src={img || fallbackAvatar}
        alt={fullName}
        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = avatarUrl(fullName, primaryHex);
        }}
      />

      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-bold text-slate-800 truncate">{fullName}</p>
        <p className="text-[12px] text-slate-500 truncate">
          {designation}
          {department ? ` · ${department}` : ""}
        </p>
      </div>

      <div className="hidden md:flex flex-col items-start gap-0.5 flex-shrink-0 max-w-[180px]">
        {team && (
          <span className="text-[10px] text-slate-500 flex items-center gap-1 truncate">
            <FiUsers size={9} /> {team}
          </span>
        )}
        {branch && (
          <span className="text-[10px] text-slate-500 flex items-center gap-1 truncate">
            <FiMapPin size={9} /> {branch}
          </span>
        )}
      </div>

      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft border border-primary-border px-2 py-0.5 rounded-full flex-shrink-0">
        <FiBriefcase size={9} /> {prettifyRole(role)}
      </span>

      <span className="hidden lg:block text-[11px] text-slate-500 font-mono flex-shrink-0">
        {employeeId}
      </span>

      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={copyId}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
          title="Copy ID"
        >
          <FiCopy size={13} />
        </button>
        {email && (
          <a
            href={`mailto:${email}`}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
            title="Send email"
          >
            <FiMail size={13} />
          </a>
        )}
        {onAssignOrg && (
          <button
            onClick={() => onAssignOrg(employee)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-emerald-600 hover:bg-emerald-50 transition-colors"
            title="Assign org"
          >
            <FiUserCheck size={13} />
          </button>
        )}
        {onViewProfile && (
          <button
            onClick={() => onViewProfile(employee)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-primary hover:bg-primary-soft transition-colors"
            title="View profile"
          >
            <FiUser size={13} />
          </button>
        )}
      </div>
    </div>
  );
};

// ─── loading skeleton ────────────────────────────────────────────
const LoadingSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
    {Array.from({ length: 8 }).map((_, i) => (
      <div
        key={i}
        className="backdrop-blur-md bg-white/40 border border-white/40 rounded-2xl p-5 animate-pulse"
      >
        <div className="w-24 h-24 rounded-full bg-slate-200/60 mx-auto mt-4" />
        <div className="h-4 bg-slate-200/60 rounded w-3/4 mx-auto mt-4" />
        <div className="h-3 bg-slate-200/40 rounded w-1/2 mx-auto mt-2" />
        <div className="h-6 bg-slate-200/40 rounded-full w-24 mx-auto mt-3" />
      </div>
    ))}
  </div>
);

// ─── main component ─────────────────────────────────────────────
const AllEmployees = ({ onViewProfile }) => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [designationFilter, setDesignationFilter] = useState("all");
  const [teamFilter, setTeamFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [viewMode, setViewMode] = useState("grid");

  // assign-org drawer
  const [assignTarget, setAssignTarget] = useState(null);

  // ── load: merge org + users ──
  const load = async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const [orgRes, usersRes] = await Promise.allSettled([
        orgService.getFlat(),       // array of org nodes
        authAPI.getAllUsers(),      // { data: [...] } (kept for fallback)
      ]);

      const orgList =
        orgRes.status === "fulfilled" && Array.isArray(orgRes.value)
          ? orgRes.value
          : [];

      const usersRaw =
        usersRes.status === "fulfilled"
          ? (Array.isArray(usersRes.value?.data)
              ? usersRes.value.data
              : usersRes.value?.data?.data ?? [])
          : [];

      // Build a quick lookup by user_id
      const orgByUser = new Map(orgList.map((o) => [o.user_id, o]));

      // Merge: prefer users list (full profile), overlay org info
      const merged = usersRaw.map((u) => {
        const o = orgByUser.get(u.id) || {};
        return {
          ...u,
          department: o.department || null,
          team: o.team || null,
          branch: o.branch || null,
          org_designation: o.designation || null,
          org_designation_level: o.designation_level || null,
          employment_type: o.employment_type || null,
          manager_id: o.manager_id || null,
          org_id: o.id || null,
          org_user_id: o.user_id || u.id,
        };
      });

      // Include any org users missing from users list (defensive)
      const knownIds = new Set(merged.map((m) => m.id));
      orgList.forEach((o) => {
        if (!knownIds.has(o.user_id)) {
          merged.push({
            id: o.user_id,
            name: o.name,
            email: o.email,
            employee_id: o.employee_id,
            profile_image: o.profile_image,
            designation: o.designation,
            role: "employee",
            department: o.department,
            team: o.team,
            branch: o.branch,
            employment_type: o.employment_type,
            manager_id: o.manager_id,
            org_id: o.id,
            org_user_id: o.user_id,
          });
        }
      });

      setEmployees(merged);
    } catch (err) {
      setErrorMessage(
        err?.response?.data?.detail ||
          err?.response?.data?.message ||
          "Error fetching employees"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // ── normalise ──
  const normalized = useMemo(
    () =>
      (employees || []).map((e) => {
        const firstName = e.firstName || "";
        const lastName = e.lastName || "";
        const fullName =
          e.name ||
          [firstName, lastName].filter(Boolean).join(" ") ||
          "Unknown";

        return {
          raw: e,
          userId: e.id,
          employeeId: e.employeeId || e.employee_id || `EMP-${e.id}`,
          fullName,
          designation: e.org_designation || e.designation || "—",
          role: e.role || "employee",
          img:
            e.profileImage ||
            e.profile_image ||
            avatarUrl(fullName, primaryHex),
          email: e.email || "",
          phone: e.mobile || e.phone || e.contact_no || "",
          department: e.department || "",
          team: e.team || "",
          branch: e.branch || "",
          employment_type: e.employment_type || "",
          manager_id: e.manager_id || null,
        };
      }),
    [employees, primaryHex]
  );

  // ── filter option lists ──
  const roleOptions = useMemo(() => {
    const set = new Set(normalized.map((e) => e.role).filter(Boolean));
    return ["all", ...Array.from(set).sort()];
  }, [normalized]);

  const departmentOptions = useMemo(() => {
    const set = new Set(normalized.map((e) => e.department).filter(Boolean));
    return ["all", ...Array.from(set).sort()];
  }, [normalized]);

  const teamOptions = useMemo(() => {
    const set = new Set(normalized.map((e) => e.team).filter(Boolean));
    return ["all", ...Array.from(set).sort()];
  }, [normalized]);

  const designationOptions = useMemo(() => {
    const set = new Set(
      normalized.map((e) => e.designation).filter((d) => d && d !== "—")
    );
    return ["all", ...Array.from(set).sort()];
  }, [normalized]);

  // ── filtered + sorted ──
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = normalized.filter((e) => {
      const matchesQuery = q
        ? e.fullName.toLowerCase().includes(q) ||
          String(e.employeeId).toLowerCase().includes(q) ||
          (e.designation || "").toLowerCase().includes(q) ||
          (e.department || "").toLowerCase().includes(q) ||
          (e.team || "").toLowerCase().includes(q)
        : true;
      const matchesRole = roleFilter === "all" || e.role === roleFilter;
      const matchesDept =
        departmentFilter === "all" || e.department === departmentFilter;
      const matchesTeam = teamFilter === "all" || e.team === teamFilter;
      const matchesDesig =
        designationFilter === "all" || e.designation === designationFilter;
      return matchesQuery && matchesRole && matchesDept && matchesTeam && matchesDesig;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "name-asc": sorted.sort((a, b) => a.fullName.localeCompare(b.fullName)); break;
      case "name-desc": sorted.sort((a, b) => b.fullName.localeCompare(a.fullName)); break;
      case "id-asc":
        sorted.sort((a, b) => String(a.employeeId).localeCompare(String(b.employeeId)));
        break;
      case "role": sorted.sort((a, b) => a.role.localeCompare(b.role)); break;
      default: break;
    }
    return sorted;
  }, [normalized, searchQuery, roleFilter, departmentFilter, teamFilter, designationFilter, sortBy]);

  const stats = useMemo(
    () => ({
      total: normalized.length,
      roles: new Set(normalized.map((e) => e.role)).size,
      departments: new Set(normalized.map((e) => e.department).filter(Boolean)).size,
      designations: new Set(
        normalized.map((e) => e.designation).filter((d) => d && d !== "—")
      ).size,
    }),
    [normalized]
  );

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    roleFilter !== "all" ||
    departmentFilter !== "all" ||
    teamFilter !== "all" ||
    designationFilter !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setRoleFilter("all");
    setDepartmentFilter("all");
    setTeamFilter("all");
    setDesignationFilter("all");
    setSortBy("name-asc");
  };

  return (
    <div id="main" className="p-4 mt-4 min-h-screen pb-10">
      <style>{`
        @keyframes emp-enter-fade {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .emp-enter { animation: emp-enter-fade 0.35s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-5 emp-enter">
        <div>
          <p className="text-[11px] uppercase tracking-[0.15em] text-slate-400 font-semibold">
            Employee · Directory
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1 tracking-tight">
            All Employees
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse the team directory. Filter by role, department, or team.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Stat label="Total" value={stats.total} icon={<FiUsers />} />
          <Stat label="Roles" value={stats.roles} icon={<FiBriefcase />} />
          <Stat label="Departments" value={stats.departments} icon={<FiLayers />} />
          <Stat label="Designations" value={stats.designations} icon={<FiAward />} />
        </div>
      </div>

      {/* Toolbar */}
      <div className="emp-enter backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-lg shadow-black/5 p-4 mb-5">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            <input
              type="search"
              placeholder="Search by name, ID, designation, dept..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-10 bg-white/70 border border-white/60 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary-soft transition-colors"
                title="Clear search"
              >
                <FiX size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FilterSelect
              icon={<FiFilter size={12} />}
              value={roleFilter}
              onChange={setRoleFilter}
              options={roleOptions}
              allLabel="All Roles"
              renderer={prettifyRole}
            />
            <FilterSelect
              icon={<FiLayers size={12} />}
              value={departmentFilter}
              onChange={setDepartmentFilter}
              options={departmentOptions}
              allLabel="All Departments"
            />
            <FilterSelect
              icon={<FiUsers size={12} />}
              value={teamFilter}
              onChange={setTeamFilter}
              options={teamOptions}
              allLabel="All Teams"
            />
            <FilterSelect
              value={designationFilter}
              onChange={setDesignationFilter}
              options={designationOptions}
              allLabel="All Designations"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 px-3 bg-white/70 border border-white/60 rounded-xl text-[13px] font-semibold text-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-ring transition-all"
            >
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="id-asc">ID</option>
              <option value="role">Role</option>
            </select>

            <div className="flex items-center bg-white/70 border border-white/60 rounded-xl p-1 h-11">
              <button
                onClick={() => setViewMode("grid")}
                className={`h-full px-2.5 rounded-lg flex items-center justify-center transition-all ${
                  viewMode === "grid" ? "bg-primary text-primary-foreground shadow-sm" : "text-slate-500 hover:text-primary"
                }`}
                title="Grid view"
              >
                <FiGrid size={14} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`h-full px-2.5 rounded-lg flex items-center justify-center transition-all ${
                  viewMode === "list" ? "bg-primary text-primary-foreground shadow-sm" : "text-slate-500 hover:text-primary"
                }`}
                title="List view"
              >
                <FiList size={14} />
              </button>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="h-11 px-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-[13px] font-bold hover:bg-rose-100 transition-colors flex items-center gap-1.5"
              >
                <FiRefreshCw size={12} /> Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-white/50">
          <p className="text-[12px] text-slate-500 font-medium">
            Showing <span className="text-primary font-bold">{filtered.length}</span> of{" "}
            <span className="font-bold text-slate-700">{normalized.length}</span> employees
            {hasActiveFilters && <span className="ml-1 text-slate-400">(filtered)</span>}
          </p>

          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-1.5">
              <Chip label={searchQuery} onClear={() => setSearchQuery("")} />
              {roleFilter !== "all" && (
                <Chip label={prettifyRole(roleFilter)} onClear={() => setRoleFilter("all")} />
              )}
              {departmentFilter !== "all" && (
                <Chip label={departmentFilter} onClear={() => setDepartmentFilter("all")} />
              )}
              {teamFilter !== "all" && (
                <Chip label={teamFilter} onClear={() => setTeamFilter("all")} />
              )}
              {designationFilter !== "all" && (
                <Chip label={designationFilter} onClear={() => setDesignationFilter("all")} />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <LoadingSkeleton />
      ) : errorMessage ? (
        <div className="backdrop-blur-md bg-rose-50/80 border border-rose-200 rounded-2xl px-5 py-6 text-center">
          <p className="text-rose-600 font-semibold text-sm">{errorMessage}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="backdrop-blur-md bg-white/60 border border-white/60 rounded-2xl py-16 px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-soft border border-primary-border flex items-center justify-center mx-auto mb-4">
            <FiUsers className="text-primary" size={26} />
          </div>
          <h3 className="text-slate-800 font-bold text-base mb-1">
            {hasActiveFilters ? "No matching employees" : "No employees yet"}
          </h3>
          <p className="text-slate-500 text-sm mb-4">
            {hasActiveFilters
              ? "Try adjusting your search or filters."
              : "Employees will appear here once added."}
          </p>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-[13px] font-bold shadow-sm shadow-primary/30 hover:bg-primary-hover transition-colors"
            >
              <FiRefreshCw size={12} /> Reset filters
            </button>
          )}
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((employee, idx) => (
            <EmployeeCard
              key={employee.userId || employee.employeeId}
              employee={employee}
              primaryHex={primaryHex}
              onViewProfile={onViewProfile}
              onAssignOrg={(e) => setAssignTarget(e)}
              index={idx}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((employee, idx) => (
            <EmployeeRow
              key={employee.userId || employee.employeeId}
              employee={employee}
              primaryHex={primaryHex}
              onViewProfile={onViewProfile}
              onAssignOrg={(e) => setAssignTarget(e)}
              index={idx}
            />
          ))}
        </div>
      )}

      {/* Assign Org drawer */}
      {assignTarget && (
        <AssignOrgDrawer
          employee={assignTarget}
          onClose={() => setAssignTarget(null)}
          onSaved={() => { setAssignTarget(null); load(); }}
        />
      )}
    </div>
  );
};

/* ─────────── UI helpers ─────────── */
const Stat = ({ label, value, icon }) => (
  <div className="flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md bg-white/70 border border-white/60 shadow-sm">
    <div className="w-7 h-7 rounded-lg bg-primary-soft flex items-center justify-center text-primary text-[12px]">
      {icon}
    </div>
    <div>
      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">{label}</p>
      <p className="text-[13px] font-bold text-slate-800 -mt-0.5">{value}</p>
    </div>
  </div>
);

const FilterSelect = ({ icon, value, onChange, options, allLabel, renderer }) => (
  <div className="relative">
    {icon && (
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
        {icon}
      </span>
    )}
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`h-11 ${icon ? "pl-8" : "pl-3"} pr-8 bg-white/70 border rounded-xl text-[13px] font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-ring transition-all appearance-none max-w-[180px] ${
        value !== "all" ? "border-primary text-primary" : "border-white/60 text-slate-700"
      }`}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o === "all" ? allLabel : (renderer ? renderer(o) : o)}
        </option>
      ))}
    </select>
  </div>
);

const Chip = ({ label, onClear }) => (
  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary-soft border border-primary-border px-2 py-0.5 rounded-md">
    <span className="truncate max-w-[120px]">{label}</span>
    <button onClick={onClear} className="hover:opacity-70">
      <FiX size={10} />
    </button>
  </span>
);

/* ─────────── Assign Org drawer ─────────── */
function AssignOrgDrawer({ employee, onClose, onSaved }) {
  const [departments, setDepartments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    department_id: "",
    team_id: "",
    designation_id: "",
    branch_id: "",
    employment_type: employee.employment_type || "Full-Time",
  });

  useEffect(() => {
    (async () => {
      try {
        const [d, t, dg, b] = await Promise.all([
          orgService.listDepartments(),
          orgService.listTeams(),
          orgService.listDesignations(),
          orgService.listBranches(),
        ]);
        setDepartments(d);
        setTeams(t);
        setDesignations(dg);
        setBranches(b);

        const dept = d.find((x) => x.name === employee.department);
        const team = t.find((x) => x.team_name === employee.team);
        const desig = dg.find((x) => x.title === employee.designation);
        const branch = b.find((x) => x.name === employee.branch);

        setForm((f) => ({
          ...f,
          department_id: dept?.id || "",
          team_id: team?.id || "",
          designation_id: desig?.id || "",
          branch_id: branch?.id || "",
        }));
      } catch (e) {
        toast.error("Failed to load org data");
      } finally {
        setLoading(false);
      }
    })();
  }, [employee]);

  const filteredTeams = teams.filter(
    (t) => String(t.department_id) === String(form.department_id)
  );

  const save = async () => {
    setSaving(true);
    try {
      await orgService.assignEmployeeOrg(employee.userId, {
        department_id: form.department_id ? Number(form.department_id) : null,
        team_id: form.team_id ? Number(form.team_id) : null,
        designation_id: form.designation_id ? Number(form.designation_id) : null,
        branch_id: form.branch_id ? Number(form.branch_id) : null,
        employment_type: form.employment_type || null,
      });
      toast.success("Org assigned successfully");
      onSaved();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-slate-50/50">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Assign Org</h2>
            <p className="text-xs text-slate-500 mt-0.5">{employee.fullName}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-200">
            <FiX size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {loading ? (
            <p className="text-sm text-slate-400">Loading options…</p>
          ) : (
            <>
              <DrawerField label="Department">
                <select
                  value={form.department_id}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, department_id: e.target.value, team_id: "" }))
                  }
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                >
                  <option value="">— None —</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </DrawerField>

              <DrawerField label="Team">
                <select
                  value={form.team_id}
                  onChange={(e) => setForm((f) => ({ ...f, team_id: e.target.value }))}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                  disabled={!form.department_id}
                >
                  <option value="">— None —</option>
                  {filteredTeams.map((t) => (
                    <option key={t.id} value={t.id}>{t.team_name}</option>
                  ))}
                </select>
              </DrawerField>

              <DrawerField label="Designation">
                <select
                  value={form.designation_id}
                  onChange={(e) => setForm((f) => ({ ...f, designation_id: e.target.value }))}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                >
                  <option value="">— None —</option>
                  {designations.map((d) => (
                    <option key={d.id} value={d.id}>{d.title} ({d.level})</option>
                  ))}
                </select>
              </DrawerField>

              <DrawerField label="Branch">
                <select
                  value={form.branch_id}
                  onChange={(e) => setForm((f) => ({ ...f, branch_id: e.target.value }))}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                >
                  <option value="">— None —</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </DrawerField>

              <DrawerField label="Employment Type">
                <select
                  value={form.employment_type}
                  onChange={(e) => setForm((f) => ({ ...f, employment_type: e.target.value }))}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                >
                  {["Full-Time", "Part-Time", "Contract", "Intern"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </DrawerField>
            </>
          )}
        </div>

        <div className="flex justify-end gap-2 px-6 py-4 border-t bg-slate-50/50">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200">
            Cancel
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

const DrawerField = ({ label, children }) => (
  <div>
    <label className="block text-xs font-semibold text-slate-700 mb-1">{label}</label>
    {children}
  </div>
);

export default AllEmployees;