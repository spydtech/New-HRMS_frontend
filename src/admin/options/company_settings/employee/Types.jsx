// import React, { useState } from "react";
// import { BsCheck2Circle } from "react-icons/bs";

// function Types() {
//   const [employeeTypes, setEmployeeTypes] = useState([
//     { type: "Full Time", status: "Active" },
//     { type: "Consultant", status: "Active" },
//     { type: "Part Time", status: "Active" },
//     { type: "Contract", status: "Inactive" },
//     { type: "Probation", status: "Active" },
//   ]);

//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newEmployeeType, setNewEmployeeType] = useState("");

//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [employeeToToggleStatus, setEmployeeToToggleStatus] = useState(null);

//   const [showEditModal, setShowEditModal] = useState(false);
//   const [employeeToEdit, setEmployeeToEdit] = useState(null);
//   const [editedEmployeeType, setEditedEmployeeType] = useState("");

//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");

//   const adminName = "Mounika Ch"; // You can replace this with dynamic admin name from context or props

//   const showTemporarySuccessMessage = (message) => {
//     setSuccessMessage(message);
//     setShowSuccessMessage(true);
//     setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 5000);
//   };

//   const logActivity = (action, details) => {
//     const timestamp = new Date().toLocaleString();
//     const activity = {
//       admin: adminName,
//       action,
//       details,
//       timestamp,
//     };

//     const storedActivities =
//       JSON.parse(localStorage.getItem("activities")) || [];
//     storedActivities.push(activity);
//     localStorage.setItem("activities", JSON.stringify(storedActivities));
//   };

//   const handleAddEmployeeType = () => {
//     if (newEmployeeType) {
//       setEmployeeTypes((prev) => [
//         ...prev,
//         { type: newEmployeeType, status: "Active" },
//       ]);
//       logActivity("Added Employee Type", `Added ${newEmployeeType}`);
//       setNewEmployeeType("");
//       setShowAddModal(false);
//       showTemporarySuccessMessage("Employee type added successfully!");
//     }
//   };

//   const toggleEmployeeStatus = (index) => {
//     setEmployeeToToggleStatus(index);
//     setShowConfirmModal(true);
//   };

//   const confirmToggleEmployeeStatus = () => {
//     const newStatus =
//       employeeTypes[employeeToToggleStatus].status === "Active"
//         ? "Inactive"
//         : "Active";

//     setEmployeeTypes((prev) =>
//       prev.map((employee, index) =>
//         index === employeeToToggleStatus
//           ? { ...employee, status: newStatus }
//           : employee
//       )
//     );
//     setShowConfirmModal(false);
//     logActivity(
//       "Toggled Employee Status",
//       `Changed ${employeeTypes[employeeToToggleStatus].type} status to ${newStatus}`
//     );
//     showTemporarySuccessMessage(
//       `Employee type status changed to ${newStatus}!`
//     );
//   };

//   const handleEditEmployeeType = (index) => {
//     setEmployeeToEdit(index);
//     setEditedEmployeeType(employeeTypes[index].type);
//     setShowEditModal(true);
//   };

//   const confirmEditEmployeeType = () => {
//     const previousType = employeeTypes[employeeToEdit].type;

//     setEmployeeTypes((prev) =>
//       prev.map((employee, index) =>
//         index === employeeToEdit
//           ? { ...employee, type: editedEmployeeType }
//           : employee
//       )
//     );
//     setShowEditModal(false);
//     logActivity(
//       "Edited Employee Type",
//       `Changed ${previousType} to ${editedEmployeeType}`
//     );
//     showTemporarySuccessMessage("Employee type updated successfully!");
//   };

//   return (
//     <div className="lg:ml-20  p-4">
//       {showSuccessMessage && (
//         <div className="absolute inset-0 bg-gray-600 bg-opacity-50 w-auto h-full flex justify-center items-center ">
//           <div className="text-white bg-gradient-to-b from-[#E65F2B] to-[#FFC252]  w-[320px] h-[240px] py-8 px-4 sm:py-10 sm:px-16 rounded-lg  flex flex-col justify-center items-center relative">
//             <BsCheck2Circle className="text-6xl text-white  mb-4" />
//             {successMessage}
//           </div>
//         </div>
//       )}

//       <button
//         className="mb-4 md:float-end   px-4 py-2 text-white bg-[#E65F2B]  rounded flex items-center"
//         onClick={() => setShowAddModal(true)}
//       >
//         <span className="text-2xl">+</span>
//         <span className="ml-2">Add New</span>
//       </button>

//       {/* Add Modal */}

//       {showAddModal && (
//         <div className="fixed text-[#e65f2b] inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white flex-col p-4 rounded shadow-lg max-w-full mx-4">
//             <div className="w-full sm:w-[300px] sm:h-[200px]">
//               <h2 className="text-xl mb-2">Add Employee Type</h2>
//               <div className="pt-4 p-4 sm:pt-10">
//                 <label className="block mb-2">Employee Type*</label>
//                 <input
//                   required
//                   type="text"
//                   value={newEmployeeType}
//                   onChange={(e) => setNewEmployeeType(e.target.value)}
//                   placeholder="Employee Type"
//                   className="border rounded-lg border-[#e65f2b] outline-[#e65f2b] w-full sm:w-60 p-2 mb-4"
//                 />
//               </div>
//             </div>
//             <div className="flex justify-end gap-x-2 sm:gap-x-5 items-center mt-4 sm:mt-0">
//               <button
//                 className="border-[1px] border-[#e65f2b] text-[#e65f2b] px-3 sm:px-4 py-2 rounded"
//                 onClick={() => setShowAddModal(false)}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#E65F2B] text-white px-3 sm:px-4 py-2 rounded"
//                 onClick={handleAddEmployeeType}
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Confirm Toggle Modal */}

//       {showConfirmModal && (
//         <div className="fixed text-[#e65f2b] inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white p-4 rounded shadow-lg max-w-full mx-4">
//             <div className="w-full sm:w-[600px] sm:h-[200px]">
//               <h2 className="text-xl mb-2">Department</h2>
//               <h2 className="text-lg pb-4 mb-2 text-wrap">
//                 Are you sure you want to change the status of{" "}
//                 {employeeTypes[employeeToToggleStatus]?.type} to{" "}
//                 {employeeTypes[employeeToToggleStatus]?.status === "Active"
//                   ? "Inactive"
//                   : "Active"}
//                 ?
//               </h2>
//             </div>

//             <div className="flex justify-end gap-x-2 sm:gap-x-5 items-center mt-4 sm:mt-0">
//               <button
//                 className="bg-[#E65F2B]  text-white px-3 sm:px-4 py-2 rounded"
//                 onClick={confirmToggleEmployeeStatus}
//               >
//                 Yes
//               </button>
//               <button
//                 className="border-[1px] border-[#e65f2b] text-[#e65f2b] px-3 sm:px-4 py-2 rounded"
//                 onClick={() => setShowConfirmModal(false)}
//               >
//                 No
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}

//       {showEditModal && (
//         <div className="fixed text-[#e65f2b] inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white flex-col p-4 rounded shadow-lg max-w-full mx-4">
//             <div className="w-full sm:w-[400px] sm:h-[200px]">
//               <h2 className="text-xl mb-2">Edit Employee Type</h2>
//               <div className="pt-4 p-4 sm:pt-10">
//                 <label className="block mb-2">Employee Type*</label>
//                 <input
//                   required
//                   type="text"
//                   value={editedEmployeeType}
//                   onChange={(e) => setEditedEmployeeType(e.target.value)}
//                   placeholder="Employee Type"
//                   className="border rounded-lg border-[#e65f2b] outline-[#e65f2b] w-full sm:w-60 p-2 mb-4"
//                 />
//               </div>
//             </div>
//             <div className="flex justify-end gap-x-2 sm:gap-x-5 items-center mt-4 sm:mt-0">
//               <button
//                 className="border-[1px] border-[#e65f2b] text-[#e65f2b] px-3 sm:px-4 py-2 rounded"
//                 onClick={() => setShowEditModal(false)}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#E65F2B] text-white px-3 sm:px-4 py-2 rounded"
//                 onClick={confirmEditEmployeeType}
//               >
//                 Update
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Employee Types Table */}
//       <div className="overflow-x-auto">
//         <table className="min-w-full text-[#e65f2b]">
//           <thead>
//             <tr className=" text-center">
//               <th className="py-2 px-4 ">Employee Type</th>
//               <th className="py-2 px-4 ">Status</th>
//               <th className="py-2 px-4 ">Action</th>
//             </tr>
//           </thead>
//           <tbody className="text-center">
//             {employeeTypes.map((employee, index) => (
//               <tr key={index} className="">
//                 <td
//                   className="py-2 px-4  cursor-pointer "
//                   onClick={() => handleEditEmployeeType(index)}
//                 >
//                   {employee.type}
//                 </td>
//                 <td className="py-2 px-4 ">{employee.status}</td>
//                 <td className="py-2 px-4 ">
//                   <button
//                     className="text-red-500"
//                     onClick={() => toggleEmployeeStatus(index)}
//                   >
//                     {employee.status === "Active"
//                       ? "Make Inactive"
//                       : "Make Active"}
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Types;




// // src/admin/options/company_settings/employee/Types.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { BsCheck2Circle } from "react-icons/bs";
// import {
//   AiOutlineTags,
//   AiOutlineEdit,
//   AiOutlinePlus,
//   AiOutlineClose,
// } from "react-icons/ai";

// // Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// function Types({ onActivityLogged }) {
//   const [employeeTypes, setEmployeeTypes] = useState([
//     { type: "Full Time", status: "Active" },
//     { type: "Consultant", status: "Active" },
//     { type: "Part Time", status: "Active" },
//     { type: "Contract", status: "Inactive" },
//     { type: "Probation", status: "Active" },
//   ]);

//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newEmployeeType, setNewEmployeeType] = useState("");

//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [employeeToToggleStatus, setEmployeeToToggleStatus] = useState(null);

//   const [showEditModal, setShowEditModal] = useState(false);
//   const [employeeToEdit, setEmployeeToEdit] = useState(null);
//   const [editedEmployeeType, setEditedEmployeeType] = useState("");

//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const toastTimerRef = useRef(null);

//   const adminName = "Mounika Ch";

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     };
//   }, []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key !== "Escape") return;
//       if (showConfirmModal) setShowConfirmModal(false);
//       else if (showEditModal) setShowEditModal(false);
//       else if (showAddModal) setShowAddModal(false);
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [showAddModal, showEditModal, showConfirmModal]);

//   const showTemporarySuccessMessage = (message) => {
//     setSuccessMessage(message);
//     setShowSuccessMessage(true);
//     if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     toastTimerRef.current = setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 3000);
//   };

//   const logActivity = (action, details) => {
//     const timestamp = new Date().toLocaleString();
//     const activity = {
//       admin: adminName,
//       action,
//       details,
//       timestamp,
//     };

//     try {
//       const storedActivities =
//         JSON.parse(localStorage.getItem("activities")) || [];
//       storedActivities.push(activity);
//       localStorage.setItem("activities", JSON.stringify(storedActivities));
//     } catch {
//       /* ignore storage errors */
//     }
//     onActivityLogged?.();
//   };

//   const handleAddEmployeeType = (e) => {
//     e?.preventDefault();
//     const trimmed = newEmployeeType.trim();
//     if (!trimmed) return;

//     setEmployeeTypes((prev) => [...prev, { type: trimmed, status: "Active" }]);
//     logActivity("Added Employee Type", `Added ${trimmed}`);
//     setNewEmployeeType("");
//     setShowAddModal(false);
//     showTemporarySuccessMessage("Employee type added successfully!");
//   };

//   const toggleEmployeeStatus = (index) => {
//     setEmployeeToToggleStatus(index);
//     setShowConfirmModal(true);
//   };

//   const confirmToggleEmployeeStatus = () => {
//     if (employeeToToggleStatus === null) return;
//     const target = employeeTypes[employeeToToggleStatus];
//     if (!target) return;

//     const newStatus = target.status === "Active" ? "Inactive" : "Active";

//     setEmployeeTypes((prev) =>
//       prev.map((employee, index) =>
//         index === employeeToToggleStatus
//           ? { ...employee, status: newStatus }
//           : employee
//       )
//     );
//     setShowConfirmModal(false);
//     logActivity(
//       "Toggled Employee Status",
//       `Changed ${target.type} status to ${newStatus}`
//     );
//     showTemporarySuccessMessage(
//       `Employee type status changed to ${newStatus}!`
//     );
//   };

//   const handleEditEmployeeType = (index) => {
//     setEmployeeToEdit(index);
//     setEditedEmployeeType(employeeTypes[index].type);
//     setShowEditModal(true);
//   };

//   const confirmEditEmployeeType = (e) => {
//     e?.preventDefault();
//     const trimmed = editedEmployeeType.trim();
//     if (!trimmed || employeeToEdit === null) return;

//     const previousType = employeeTypes[employeeToEdit]?.type;

//     setEmployeeTypes((prev) =>
//       prev.map((employee, index) =>
//         index === employeeToEdit ? { ...employee, type: trimmed } : employee
//       )
//     );
//     setShowEditModal(false);
//     logActivity("Edited Employee Type", `Changed ${previousType} to ${trimmed}`);
//     showTemporarySuccessMessage("Employee type updated successfully!");
//   };

//   const activeCount = employeeTypes.filter((e) => e.status === "Active").length;

//   return (
//     <div className="space-y-4">
//       <div className="flex flex-wrap items-center justify-between gap-2">
//         <div className="flex items-center gap-2 text-xs text-slate-500">
//           <span>
//             Total Types:{" "}
//             <strong className="font-semibold text-slate-800">
//               {employeeTypes.length}
//             </strong>
//           </span>
//           <span
//             className="rounded-full px-2.5 py-0.5 font-semibold"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             {activeCount} Active
//           </span>
//         </div>

//         <button
//           type="button"
//           onClick={() => setShowAddModal(true)}
//           className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//           style={{
//             background: T.gradient,
//             boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//           }}
//         >
//           <AiOutlinePlus className="text-base" aria-hidden="true" />
//           Add New
//         </button>
//       </div>

//       {/* Employee Types Table */}
//       <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//         <div className="overflow-x-auto scrollbar-thin">
//           <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//             <thead className="bg-slate-50/80">
//               <tr>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Employee Type
//                 </th>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Status
//                 </th>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Toggle Status
//                 </th>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 bg-white">
//               {employeeTypes.map((employee, index) => {
//                 const isActive = employee.status === "Active";
//                 return (
//                   <tr
//                     key={`${employee.type}-${index}`}
//                     className="transition-colors hover:bg-slate-50/70"
//                   >
//                     <td className="whitespace-nowrap px-4 py-3.5">
//                       <div className="flex items-center gap-3">
//                         <span
//                           className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//                           style={{
//                             backgroundColor: T.primarySoft,
//                             color: T.primary,
//                           }}
//                         >
//                           <AiOutlineTags
//                             className="text-base"
//                             aria-hidden="true"
//                           />
//                         </span>
//                         <span className="font-medium text-slate-900">
//                           {employee.type}
//                         </span>
//                       </div>
//                     </td>

//                     <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                       <span
//                         className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
//                           isActive
//                             ? "bg-emerald-50 text-emerald-700"
//                             : "bg-rose-50 text-rose-700"
//                         }`}
//                       >
//                         <span
//                           className={`h-1.5 w-1.5 rounded-full ${
//                             isActive ? "bg-emerald-500" : "bg-rose-500"
//                           }`}
//                         />
//                         {employee.status}
//                       </span>
//                     </td>

//                     <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                       <button
//                         type="button"
//                         onClick={() => toggleEmployeeStatus(index)}
//                         className="rounded-lg px-2.5 py-1 text-xs font-semibold transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                         style={{
//                           backgroundColor: T.primarySoft,
//                           color: T.primary,
//                         }}
//                       >
//                         {isActive ? "Make Inactive" : "Make Active"}
//                       </button>
//                     </td>

//                     <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                       <button
//                         type="button"
//                         onClick={() => handleEditEmployeeType(index)}
//                         aria-label={`Edit ${employee.type}`}
//                         title="Edit employee type"
//                         className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                       >
//                         <AiOutlineEdit className="text-base" aria-hidden="true" />
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Add Modal */}
//       {showAddModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="add-type-title"
//           onClick={() => setShowAddModal(false)}
//         >
//           <form
//             onSubmit={handleAddEmployeeType}
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <AiOutlineTags className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h2
//                     id="add-type-title"
//                     className="text-base font-bold text-slate-900"
//                   >
//                     Add Employee Type
//                   </h2>
//                   <p className="text-xs text-slate-500">
//                     Create a new employment classification.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowAddModal(false)}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" aria-hidden="true" />
//               </button>
//             </div>

//             <div className="mt-5">
//               <label
//                 htmlFor="new-employee-type"
//                 className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//               >
//                 Employee Type *
//               </label>
//               <input
//                 id="new-employee-type"
//                 required
//                 type="text"
//                 value={newEmployeeType}
//                 onChange={(e) => setNewEmployeeType(e.target.value)}
//                 placeholder="e.g. Intern"
//                 className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => setShowAddModal(false)}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={!newEmployeeType.trim()}
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 Save Type
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Confirm Toggle Modal */}
//       {showConfirmModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="confirm-type-title"
//           onClick={() => setShowConfirmModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start gap-3.5">
//               <span
//                 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <AiOutlineTags className="text-lg" aria-hidden="true" />
//               </span>
//               <div className="min-w-0 flex-1">
//                 <h2
//                   id="confirm-type-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   Update Employee Type Status
//                 </h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Are you sure you want to change{" "}
//                   <span className="font-semibold text-slate-800">
//                     {employeeTypes[employeeToToggleStatus]?.type}
//                   </span>{" "}
//                   to{" "}
//                   {employeeTypes[employeeToToggleStatus]?.status === "Active"
//                     ? "Inactive"
//                     : "Active"}
//                   ?
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => setShowConfirmModal(false)}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 No, Cancel
//               </button>
//               <button
//                 type="button"
//                 onClick={confirmToggleEmployeeStatus}
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 Yes, Update
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}
//       {showEditModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="edit-type-title"
//           onClick={() => setShowEditModal(false)}
//         >
//           <form
//             onSubmit={confirmEditEmployeeType}
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <AiOutlineEdit className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h2
//                     id="edit-type-title"
//                     className="text-base font-bold text-slate-900"
//                   >
//                     Edit Employee Type
//                   </h2>
//                   <p className="text-xs text-slate-500">
//                     Update the employee type label.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowEditModal(false)}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" aria-hidden="true" />
//               </button>
//             </div>

//             <div className="mt-5">
//               <label
//                 htmlFor="edit-employee-type"
//                 className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//               >
//                 Employee Type *
//               </label>
//               <input
//                 id="edit-employee-type"
//                 required
//                 type="text"
//                 value={editedEmployeeType}
//                 onChange={(e) => setEditedEmployeeType(e.target.value)}
//                 placeholder="Employee Type"
//                 className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => setShowEditModal(false)}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={!editedEmployeeType.trim()}
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 Update
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Success Toast */}
//       {showSuccessMessage && (
//         <div
//           role="status"
//           aria-live="polite"
//           className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100"
//         >
//           <span
//             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <BsCheck2Circle className="text-lg" aria-hidden="true" />
//           </span>
//           <p className="text-sm font-medium text-slate-800">{successMessage}</p>
//           <button
//             type="button"
//             onClick={() => setShowSuccessMessage(false)}
//             aria-label="Dismiss notification"
//             className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//           >
//             <AiOutlineClose className="text-sm" aria-hidden="true" />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Types;



// src/admin/options/company_settings/employee/Types.jsx
import React, { useEffect, useState } from "react";
import { BsCheck2Circle } from "react-icons/bs";
import {
  AiOutlineTags, AiOutlineEdit, AiOutlinePlus, AiOutlineClose,
} from "react-icons/ai";
import { toast } from "react-toastify";
import { companySettingsAPI } from "../../../../services/api";

// Theme tokens
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

function Types({ onActivityLogged }) {
  const [employeeTypes, setEmployeeTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmployeeType, setNewEmployeeType] = useState("");
  const [saving, setSaving] = useState(false);

  // Fetch types from API
  const loadTypes = async () => {
    try {
      setLoading(true);
      const { data } = await companySettingsAPI.getTypes();
      setEmployeeTypes(data || []);
    } catch (err) {
      toast.error("Failed to load employee types");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTypes();
  }, []);

  const handleAddEmployeeType = async (e) => {
    e?.preventDefault();
    const trimmed = newEmployeeType.trim();
    if (!trimmed) return;

    setSaving(true);
    try {
      const { data } = await companySettingsAPI.createType({ name: trimmed });
      setEmployeeTypes((prev) => [...prev, data]);
      setNewEmployeeType("");
      setShowAddModal(false);
      toast.success("Employee type added successfully!");
      onActivityLogged?.();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to add type");
    } finally {
      setSaving(false);
    }
  };

  const toggleEmployeeStatus = async (id) => {
    try {
      const { data } = await companySettingsAPI.toggleType(id);
      setEmployeeTypes((prev) =>
        prev.map((t) => (t.id === id ? data : t))
      );
      toast.success(`Status changed to ${data.is_active ? 'Active' : 'Inactive'}`);
      onActivityLogged?.();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const activeCount = employeeTypes.filter((e) => e.is_active).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>
            Total Types: <strong className="font-semibold text-slate-800">{employeeTypes.length}</strong>
          </span>
          <span className="rounded-full px-2.5 py-0.5 font-semibold" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
            {activeCount} Active
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
          style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}
        >
          <AiOutlinePlus className="text-base" /> Add New
        </button>
      </div>

      {/* Employee Types Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase text-slate-500">Employee Type</th>
                <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase text-slate-500">Status</th>
                <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase text-slate-500">Toggle Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {loading ? (
                <tr><td colSpan={3} className="text-center py-8 text-slate-500">Loading...</td></tr>
              ) : employeeTypes.length === 0 ? (
                <tr><td colSpan={3} className="text-center py-8 text-slate-500">No employee types found.</td></tr>
              ) : (
                employeeTypes.map((employee) => {
                  const isActive = employee.is_active;
                  return (
                    <tr key={employee.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                            <AiOutlineTags className="text-base" />
                          </span>
                          <span className="font-medium text-slate-900">{employee.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${isActive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-rose-500"}`} />
                          {isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => toggleEmployeeStatus(employee.id)}
                          className="rounded-lg px-2.5 py-1 text-xs font-semibold transition hover:opacity-80"
                          style={{ backgroundColor: T.primarySoft, color: T.primary }}
                        >
                          {isActive ? "Make Inactive" : "Make Active"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={() => setShowAddModal(false)}>
          <form onSubmit={handleAddEmployeeType} onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
            <div className="flex items-start justify-between">
              <h2 className="text-base font-bold text-slate-900">Add Employee Type</h2>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <AiOutlineClose />
              </button>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase text-slate-600">Employee Type *</label>
              <input
                required
                type="text"
                value={newEmployeeType}
                onChange={(e) => setNewEmployeeType(e.target.value)}
                placeholder="e.g. Intern"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
              />
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button type="button" onClick={() => setShowAddModal(false)} className="rounded-xl border px-4 py-2 text-sm font-semibold text-slate-600">Cancel</button>
              <button type="submit" disabled={saving || !newEmployeeType.trim()} className="rounded-xl px-4 py-2 text-sm font-semibold text-white disabled:opacity-50" style={{ background: T.gradient }}>
                {saving ? "Saving..." : "Save Type"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Types;