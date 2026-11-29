// // import React, { useState } from "react";
// // import { FaPlus, FaEdit } from "react-icons/fa";
// // import { CiCircleInfo } from "react-icons/ci";
// // import { TiMessages } from "react-icons/ti";

// // // Dummy data
// // const initialData = [
// //   {
// //     id: 1,
// //     policyName: "Schedule A",
// //     description: "Description for Schedule A",
// //     employeeCount: 10,
// //     status: "Active",
// //     workSchedule: {
// //       sun: true,
// //       mon: true,
// //       tue: true,
// //       wed: true,
// //       thu: true,
// //       fri: true,
// //       sat: false,
// //     },
// //   },
// //   {
// //     id: 2,
// //     policyName: "Schedule B",
// //     description: "Description for Schedule B",
// //     employeeCount: 8,
// //     status: "Inactive",
// //     workSchedule: {
// //       sun: false,
// //       mon: true,
// //       tue: true,
// //       wed: false,
// //       thu: true,
// //       fri: true,
// //       sat: true,
// //     },
// //   },
// //   // Add more rows as needed
// // ];

// // function WorkShedule() {
// //   const [data, setData] = useState(initialData);
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [isEditing, setIsEditing] = useState(false);
// //   const [currentPolicy, setCurrentPolicy] = useState(null);

// //   const colors = ["#E65F2B", "#4A90E2", "#FFC700"];
// //   const [currentColorIndex, setCurrentColorIndex] = useState(0);

// //   // Function to toggle modal visibility
// //   const toggleModal = () => {
// //     setIsModalOpen(!isModalOpen);
// //   };

// //   // Function to handle adding a new policy
// //   const handleAddNew = () => {
// //     setIsEditing(false);
// //     setCurrentPolicy(null);
// //     toggleModal();
// //   };

// //   // Function to handle editing an existing policy
// //   const handleEdit = (policy) => {
// //     setIsEditing(true);
// //     setCurrentPolicy(policy);
// //     toggleModal();
// //   };

// //   // Function to handle form submission
// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const formData = new FormData(e.target);
// //     const newPolicy = {
// //       id: currentPolicy ? currentPolicy.id : data.length + 1,
// //       policyName: formData.get("policyName"),
// //       description: formData.get("description"),
// //       employeeCount: currentPolicy ? currentPolicy.employeeCount : 0, // Assuming employee count isn't editable here
// //       status: currentPolicy ? currentPolicy.status : "Active", // Default to Active for new policies
// //       workSchedule: {
// //         sun: formData.get("sun") === "on",
// //         mon: formData.get("mon") === "on",
// //         tue: formData.get("tue") === "on",
// //         wed: formData.get("wed") === "on",
// //         thu: formData.get("thu") === "on",
// //         fri: formData.get("fri") === "on",
// //         sat: formData.get("sat") === "on",
// //       },
// //     };

// //     if (isEditing) {
// //       // Update existing policy
// //       setData(
// //         data.map((item) => (item.id === currentPolicy.id ? newPolicy : item))
// //       );
// //     } else {
// //       // Add new policy
// //       setData([...data, newPolicy]);
// //     }

// //     toggleModal();
// //   };

// //   // Handle checkbox change and cycle colors
// //   const handleCheckboxChange = (e) => {
// //     const { name, checked } = e.target;
// //     const nextColorIndex = (currentColorIndex + 1) % colors.length;
// //     setCurrentColorIndex(nextColorIndex);
// //     setData(
// //       data.map((item) =>
// //         item.id === currentPolicy.id
// //           ? {
// //               ...item,
// //               workSchedule: { ...item.workSchedule, [name]: checked },
// //             }
// //           : item
// //       )
// //     );
// //   };

// //   return (
// //     <div className="p-4 min-h-screen">
// //       <div className="flex justify-end items-center mb-3">
// //         <p className="flex items-center text-xl text-[#E65F2B] mr-3">
// //           <CiCircleInfo className="text-[#E65F2B] text-xl mr-2" />
// //           Info
// //         </p>

// //         <button
// //           onClick={handleAddNew}
// //           className="bg-[#E65F2B]  text-white p-3 rounded-lg flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
// //         >
// //           <FaPlus className="text-lg" />
// //           Add New
// //         </button>
// //       </div>

// //       <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
// //         <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
// //           <thead>
// //             <tr>
// //               <th className="bg-[#E65F2B]  text-white font-semibold py-3 px-6 text-left">
// //                 Work Schedule Policy Name
// //               </th>
// //               <th className="bg-[#E65F2B]  text-white font-semibold py-3 px-6 text-left">
// //                 Work Schedule Description
// //               </th>
// //               <th className="bg-[#E65F2B]  text-white font-semibold py-3 px-6 text-left">
// //                 Employee Count
// //               </th>
// //               <th className="bg-[#E65F2B]  text-white font-semibold py-3 px-6 text-left">
// //                 Status
// //               </th>
// //               <th className="bg-[#E65F2B]  text-white font-semibold py-3 px-6 text-left">
// //                 Actions
// //               </th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {data.map((item) => (
// //               <tr key={item.id}>
// //                 <td className="py-2 px-4  text-[#E65F2B]">{item.policyName}</td>
// //                 <td className="py-2 px-4  text-[#E65F2B]">
// //                   {item.description}
// //                 </td>
// //                 <td className="py-2 px-4  text-[#E65F2B]">
// //                   {item.employeeCount}
// //                 </td>
// //                 <td className="py-2 px-4  text-[#E65F2B]">{item.status}</td>
// //                 <td className="py-2 px-4 ">
// //                   <button
// //                     onClick={() => handleEdit(item)}
// //                     className="text-blue-500 hover:text-blue-700"
// //                   >
// //                     <FaEdit className="ml-2" />
// //                   </button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>

// //       <div className="mt-10">
// //         <div className="flex px-4 items-center">
// //           <TiMessages className="w-6 text-[#e65f2b] h-6" />
// //           <p className="pl-1 font-medium text-lg text-[#e65f2b]">Activity</p>
// //         </div>
// //         <hr className="border border-[#e65f2b]" />
// //         <div className="flex items-center justify-center mt-4">
// //           <p className="text-[#e65f2b]">No recent activities.</p>
// //         </div>
// //       </div>

// //       {/* Modal */}
// //       {isModalOpen && (
// //         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //           <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-lg w-full">
// //             <h2 className="text-2xl font-bold mb-6">
// //               {isEditing ? "Edit Work Schedule " : "Add Work Schedule "}
// //             </h2>

// //             {/* Form */}
// //             <form onSubmit={handleSubmit}>
// //               <div className="mb-4">
// //                 <label
// //                   className="block text-[#E65F2B] text-sm font-bold mb-2"
// //                   htmlFor="policyName"
// //                 >
// //                   Work Schedule
// //                 </label>
// //                 <input
// //                   id="policyName"
// //                   name="policyName"
// //                   type="text"
// //                   defaultValue={isEditing ? currentPolicy.policyName : ""}
// //                   className="shadow appearance-none border-2 border-[#E65F2B] rounded w-full py-2 px-3 text-gray-700 leading-tight placeholder:text-[#E65F2B] focus:outline-none focus:shadow-outline"
// //                   placeholder="Work Schedule Policy Name"
// //                   required
// //                 />
// //               </div>

// //               <div className="mb-4">
// //                 <label
// //                   className="block text-[#E65F2B] text-sm font-bold mb-2"
// //                   htmlFor="description"
// //                 >
// //                   Description
// //                 </label>
// //                 <textarea
// //                   id="description"
// //                   name="description"
// //                   defaultValue={isEditing ? currentPolicy.description : ""}
// //                   className="shadow appearance-none placeholder:text-[#E65F2B] rounded w-full py-2 px-3 text-gray-700 leading-tight border-2 border-[#E65F2B] focus:outline-none focus:shadow-outline"
// //                   placeholder="Description"
// //                 />
// //               </div>

// //               <div className="mb-4">
// //                 <label className="block text-[#E65F2B] text-sm font-bold mb-2">
// //                   Work Schedule
// //                 </label>
// //                 <div className="grid grid-cols-7 gap-2">
// //                   {["sun", "mon", "tue", "wed", "thu", "fri", "sat"].map(
// //                     (day) => (
// //                       <label
// //                         key={day}
// //                         className={`flex items-center justify-center border rounded-lg p-2 ${
// //                           currentColorIndex === 0
// //                             ? "bg-[#E65F2B]"
// //                             : "bg-[#FFC252]"
// //                         }`}
// //                       >
// //                         <input
// //                           type="checkbox"
// //                           name={day}
// //                           defaultChecked={
// //                             isEditing ? currentPolicy.workSchedule[day] : false
// //                           }
// //                           onChange={handleCheckboxChange}
// //                           className="hidden"
// //                         />
// //                         <span className="text-white capitalize">{day}</span>
// //                       </label>
// //                     )
// //                   )}
// //                 </div>
// //               </div>

// //               <div className="flex items-center justify-between mt-4">
// //                 <button
// //                   type="button"
// //                   onClick={toggleModal}
// //                   className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
// //                 >
// //                   Cancel
// //                 </button>
// //                 <button
// //                   type="submit"
// //                   className="bg-[#E65F2B] hover:bg-[#FFC252] text-white font-bold py-2 px-4 rounded"
// //                 >
// //                   {isEditing ? "Save Changes" : "Add Policy"}
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default WorkShedule;





// // src/admin/options/company_settings/WorkShedule.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { CiCircleInfo } from "react-icons/ci";
// import { TiMessages } from "react-icons/ti";
// import { BsCheck2Circle } from "react-icons/bs";
// import {
//   AiOutlineSchedule,
//   AiOutlineEdit,
//   AiOutlineDelete,
//   AiOutlinePlus,
//   AiOutlineClose,
// } from "react-icons/ai";

// // Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   primaryBorder: "var(--primary-border, #fed7aa)",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
//   gradientBr:
//     "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const DAYS = [
//   { key: "sun", short: "S", label: "Sun" },
//   { key: "mon", short: "M", label: "Mon" },
//   { key: "tue", short: "T", label: "Tue" },
//   { key: "wed", short: "W", label: "Wed" },
//   { key: "thu", short: "T", label: "Thu" },
//   { key: "fri", short: "F", label: "Fri" },
//   { key: "sat", short: "S", label: "Sat" },
// ];

// const DEFAULT_WEEK = {
//   sun: false,
//   mon: true,
//   tue: true,
//   wed: true,
//   thu: true,
//   fri: true,
//   sat: false,
// };

// const initialData = [
//   {
//     id: 1,
//     policyName: "Schedule A",
//     description: "Description for Schedule A",
//     employeeCount: 10,
//     status: "Active",
//     workSchedule: {
//       sun: true,
//       mon: true,
//       tue: true,
//       wed: true,
//       thu: true,
//       fri: true,
//       sat: false,
//     },
//   },
//   {
//     id: 2,
//     policyName: "Schedule B",
//     description: "Description for Schedule B",
//     employeeCount: 8,
//     status: "Inactive",
//     workSchedule: {
//       sun: false,
//       mon: true,
//       tue: true,
//       wed: false,
//       thu: true,
//       fri: true,
//       sat: true,
//     },
//   },
// ];

// function WorkShedule() {
//   const [data, setData] = useState(initialData);
//   const [activities, setActivities] = useState([]);
//   const [showInfo, setShowInfo] = useState(false);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [formState, setFormState] = useState({
//     policyName: "",
//     description: "",
//     status: "Active",
//     workSchedule: { ...DEFAULT_WEEK },
//   });

//   const [toastMessage, setToastMessage] = useState("");
//   const [showToast, setShowToast] = useState(false);
//   const toastTimerRef = useRef(null);

//   const triggerToast = (message) => {
//     setToastMessage(message);
//     setShowToast(true);
//     if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     toastTimerRef.current = setTimeout(() => {
//       setShowToast(false);
//     }, 2500);
//   };

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     };
//   }, []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape" && isModalOpen) {
//         setIsModalOpen(false);
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [isModalOpen]);

//   const logActivity = (description) => {
//     setActivities((prev) => [
//       {
//         id: Date.now(),
//         description,
//         timestamp: new Date().toLocaleString(),
//       },
//       ...prev,
//     ]);
//   };

//   const handleAddNew = () => {
//     setIsEditing(false);
//     setEditingId(null);
//     setFormState({
//       policyName: "",
//       description: "",
//       status: "Active",
//       workSchedule: { ...DEFAULT_WEEK },
//     });
//     setIsModalOpen(true);
//   };

//   const handleEdit = (policy) => {
//     setIsEditing(true);
//     setEditingId(policy.id);
//     setFormState({
//       policyName: policy.policyName,
//       description: policy.description || "",
//       status: policy.status || "Active",
//       workSchedule: { ...policy.workSchedule },
//     });
//     setIsModalOpen(true);
//   };

//   const handleDayToggle = (dayKey) => {
//     setFormState((prev) => ({
//       ...prev,
//       workSchedule: {
//         ...prev.workSchedule,
//         [dayKey]: !prev.workSchedule[dayKey],
//       },
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const trimmedName = formState.policyName.trim();
//     if (!trimmedName) return;

//     if (isEditing && editingId !== null) {
//       setData((prev) =>
//         prev.map((item) =>
//           item.id === editingId
//             ? {
//                 ...item,
//                 policyName: trimmedName,
//                 description: formState.description.trim(),
//                 status: formState.status,
//                 workSchedule: { ...formState.workSchedule },
//               }
//             : item
//         )
//       );
//       logActivity(`Updated work schedule: ${trimmedName}`);
//       triggerToast("Work schedule updated successfully!");
//     } else {
//       const newPolicy = {
//         id: Date.now(),
//         policyName: trimmedName,
//         description: formState.description.trim(),
//         employeeCount: 0,
//         status: formState.status,
//         workSchedule: { ...formState.workSchedule },
//       };
//       setData((prev) => [...prev, newPolicy]);
//       logActivity(`Added new work schedule: ${trimmedName}`);
//       triggerToast("Work schedule added successfully!");
//     }

//     setIsModalOpen(false);
//   };

//   const handleToggleStatus = (policy) => {
//     const nextStatus = policy.status === "Active" ? "Inactive" : "Active";
//     setData((prev) =>
//       prev.map((item) =>
//         item.id === policy.id ? { ...item, status: nextStatus } : item
//       )
//     );
//     logActivity(`Marked ${policy.policyName} as ${nextStatus}`);
//     triggerToast(`${policy.policyName} marked ${nextStatus}`);
//   };

//   const handleDelete = (policy) => {
//     setData((prev) => prev.filter((item) => item.id !== policy.id));
//     logActivity(`Deleted work schedule: ${policy.policyName}`);
//     triggerToast("Work schedule deleted");
//   };

//   return (
//     <div className="w-full space-y-6">
//       {/* Main Card */}
//       <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
//         <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
//           <div className="flex items-center gap-3">
//             <span
//               className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               <AiOutlineSchedule className="text-lg" aria-hidden="true" />
//             </span>
//             <div>
//               <h2 className="text-base font-semibold text-slate-900">
//                 Work Schedule Policies
//               </h2>
//               <p className="text-xs text-slate-500">
//                 Define weekly working days and assign schedules to teams.
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2.5">
//             <button
//               type="button"
//               onClick={() => setShowInfo((prev) => !prev)}
//               aria-expanded={showInfo}
//               className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//             >
//               <CiCircleInfo className="text-base" aria-hidden="true" />
//               Info
//             </button>

//             <button
//               type="button"
//               onClick={handleAddNew}
//               className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//               style={{
//                 background: T.gradient,
//                 boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//               }}
//             >
//               <AiOutlinePlus className="text-base" aria-hidden="true" />
//               Add New
//             </button>
//           </div>
//         </div>

//         {showInfo && (
//           <div
//             className="mb-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs"
//             style={{
//               backgroundColor: T.primarySoft,
//               borderColor: T.primaryBorder,
//               color: T.primary,
//             }}
//           >
//             <p className="leading-relaxed">
//               Select which days of the week are active working days for each
//               schedule policy. Non-selected days are treated as weekly offs.
//             </p>
//             <button
//               type="button"
//               onClick={() => setShowInfo(false)}
//               aria-label="Close info"
//               className="shrink-0 rounded p-0.5 hover:bg-white/60"
//             >
//               <AiOutlineClose />
//             </button>
//           </div>
//         )}

//         {/* Table */}
//         <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//           {data.length === 0 ? (
//             <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
//               <span
//                 className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <AiOutlineSchedule className="text-2xl" aria-hidden="true" />
//               </span>
//               <p className="text-sm font-semibold text-slate-800">
//                 No work schedules found
//               </p>
//               <p className="mt-1 text-xs text-slate-400">
//                 Create a work schedule policy to define weekly working days.
//               </p>
//               <button
//                 type="button"
//                 onClick={handleAddNew}
//                 className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 6px 16px -8px ${T.primaryRing}`,
//                 }}
//               >
//                 <AiOutlinePlus className="text-sm" aria-hidden="true" />
//                 Add Policy
//               </button>
//             </div>
//           ) : (
//             <div className="overflow-x-auto scrollbar-thin">
//               <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//                 <thead className="bg-slate-50/80">
//                   <tr>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Policy Name
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Description
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Working Days
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Employees
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Status
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100 bg-white">
//                   {data.map((item) => {
//                     const isActive = item.status === "Active";
//                     return (
//                       <tr
//                         key={item.id}
//                         className="transition-colors hover:bg-slate-50/70"
//                       >
//                         <td className="whitespace-nowrap px-4 py-3.5">
//                           <div className="flex items-center gap-3">
//                             <span
//                               className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//                               style={{
//                                 backgroundColor: T.primarySoft,
//                                 color: T.primary,
//                               }}
//                             >
//                               <AiOutlineSchedule
//                                 className="text-base"
//                                 aria-hidden="true"
//                               />
//                             </span>
//                             <span className="font-medium text-slate-900">
//                               {item.policyName}
//                             </span>
//                           </div>
//                         </td>

//                         <td className="max-w-xs truncate px-4 py-3.5 text-slate-600">
//                           {item.description || "—"}
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-3.5">
//                           <div className="flex items-center justify-center gap-1">
//                             {DAYS.map(({ key, short, label }) => {
//                               const enabled = Boolean(item.workSchedule?.[key]);
//                               return (
//                                 <span
//                                   key={key}
//                                   title={`${label}: ${
//                                     enabled ? "Working" : "Off"
//                                   }`}
//                                   className={`flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold ${
//                                     enabled
//                                       ? "text-white"
//                                       : "bg-slate-100 text-slate-400"
//                                   }`}
//                                   style={
//                                     enabled
//                                       ? { backgroundColor: T.primary }
//                                       : undefined
//                                   }
//                                 >
//                                   {short}
//                                 </span>
//                               );
//                             })}
//                           </div>
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                           <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
//                             {item.employeeCount}
//                           </span>
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                           <button
//                             type="button"
//                             onClick={() => handleToggleStatus(item)}
//                             title="Click to toggle status"
//                             className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition hover:opacity-80 ${
//                               isActive
//                                 ? "bg-emerald-50 text-emerald-700"
//                                 : "bg-rose-50 text-rose-700"
//                             }`}
//                           >
//                             <span
//                               className={`h-1.5 w-1.5 rounded-full ${
//                                 isActive ? "bg-emerald-500" : "bg-rose-500"
//                               }`}
//                             />
//                             {item.status}
//                           </button>
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                           <div className="inline-flex items-center justify-end gap-1">
//                             <button
//                               type="button"
//                               onClick={() => handleEdit(item)}
//                               aria-label={`Edit ${item.policyName}`}
//                               title="Edit schedule"
//                               className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                             >
//                               <AiOutlineEdit
//                                 className="text-base"
//                                 aria-hidden="true"
//                               />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(item)}
//                               aria-label={`Delete ${item.policyName}`}
//                               title="Delete schedule"
//                               className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                             >
//                               <AiOutlineDelete
//                                 className="text-base"
//                                 aria-hidden="true"
//                               />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Activity Timeline */}
//       <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//         <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
//           <div className="flex items-center gap-2.5">
//             <span
//               className="flex h-8 w-8 items-center justify-center rounded-lg"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               <TiMessages className="text-base" aria-hidden="true" />
//             </span>
//             <div>
//               <h2 className="font-semibold text-slate-900">Activities</h2>
//               <p className="text-[11px] text-slate-400">
//                 Recent changes in Work Schedule
//               </p>
//             </div>
//           </div>
//           {activities.length > 0 && (
//             <span
//               className="rounded-full px-2.5 py-1 text-[11px] font-bold"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               {activities.length}
//             </span>
//           )}
//         </div>

//         <div className="p-4 sm:p-6">
//           {activities.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-10 text-center">
//               <div
//                 className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <TiMessages className="text-2xl" aria-hidden="true" />
//               </div>
//               <p className="text-sm font-medium text-slate-700">
//                 No recent activities
//               </p>
//               <p className="text-xs text-slate-400">
//                 Schedule updates will appear here.
//               </p>
//             </div>
//           ) : (
//             <ul className="space-y-4">
//               {activities.map((activity, index) => (
//                 <li key={activity.id} className="relative flex gap-3">
//                   {index !== activities.length - 1 && (
//                     <span
//                       aria-hidden="true"
//                       className="absolute bottom-0 left-4 top-10 w-px bg-slate-200"
//                     />
//                   )}
//                   <div
//                     className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white"
//                     style={{ background: T.gradientBr }}
//                   >
//                     A
//                   </div>
//                   <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
//                     <p className="text-sm font-medium text-slate-800">
//                       {activity.description}
//                     </p>
//                     <p className="mt-1 text-xs text-slate-400">
//                       {activity.timestamp}
//                     </p>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </section>

//       {/* Add / Edit Modal */}
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="schedule-modal-title"
//           onClick={() => setIsModalOpen(false)}
//         >
//           <form
//             onSubmit={handleSubmit}
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <AiOutlineSchedule className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h2
//                     id="schedule-modal-title"
//                     className="text-base font-bold text-slate-900"
//                   >
//                     {isEditing ? "Edit Work Schedule" : "Add Work Schedule"}
//                   </h2>
//                   <p className="text-xs text-slate-500">
//                     Set the policy name, description, and weekly working days.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" aria-hidden="true" />
//               </button>
//             </div>

//             <div className="mt-5 space-y-4">
//               <div>
//                 <label
//                   htmlFor="policyName"
//                   className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Work Schedule Policy Name *
//                 </label>
//                 <input
//                   id="policyName"
//                   type="text"
//                   required
//                   value={formState.policyName}
//                   onChange={(e) =>
//                     setFormState((prev) => ({
//                       ...prev,
//                       policyName: e.target.value,
//                     }))
//                   }
//                   placeholder="e.g. Standard 5-Day Week"
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="description"
//                   className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Description
//                 </label>
//                 <textarea
//                   id="description"
//                   rows={2}
//                   value={formState.description}
//                   onChange={(e) =>
//                     setFormState((prev) => ({
//                       ...prev,
//                       description: e.target.value,
//                     }))
//                   }
//                   placeholder="Brief description of this work schedule"
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="scheduleStatus"
//                   className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Status
//                 </label>
//                 <select
//                   id="scheduleStatus"
//                   value={formState.status}
//                   onChange={(e) =>
//                     setFormState((prev) => ({ ...prev, status: e.target.value }))
//                   }
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>

//               <div>
//                 <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                   Working Days
//                 </span>
//                 <div className="grid grid-cols-7 gap-2">
//                   {DAYS.map(({ key, label }) => {
//                     const selected = Boolean(formState.workSchedule[key]);
//                     return (
//                       <button
//                         key={key}
//                         type="button"
//                         aria-pressed={selected}
//                         onClick={() => handleDayToggle(key)}
//                         className={`rounded-xl border py-2.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] ${
//                           selected
//                             ? "border-transparent text-white shadow-sm"
//                             : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
//                         }`}
//                         style={
//                           selected ? { background: T.gradient } : undefined
//                         }
//                       >
//                         {label}
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={!formState.policyName.trim()}
//                 className="rounded-xl px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 {isEditing ? "Save Changes" : "Add Policy"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Success Toast */}
//       {showToast && (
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
//           <p className="text-sm font-medium text-slate-800">{toastMessage}</p>
//           <button
//             type="button"
//             onClick={() => setShowToast(false)}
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

// export default WorkShedule;



// src/admin/options/company_settings/WorkShedule.jsx
import React, { useEffect, useRef, useState } from "react";
import { CiCircleInfo } from "react-icons/ci";
import { TiMessages } from "react-icons/ti";
import { BsCheck2Circle } from "react-icons/bs";
import {
  AiOutlineSchedule, AiOutlineEdit, AiOutlineDelete, AiOutlinePlus,
  AiOutlineClose, AiOutlineTeam, AiOutlineUser,
} from "react-icons/ai";
import { toast } from "react-toastify";
import { companySettingsAPI, orgService } from "../../../services/api";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  primaryBorder: "var(--primary-border, #fed7aa)",
  gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
  gradientBr: "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const DAYS = [
  { key: "sun", short: "S", label: "Sun" },
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
];

const DEFAULT_WEEK = { sun: false, mon: true, tue: true, wed: true, thu: true, fri: true, sat: false };

function WorkShedule() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState([]);
  const [showInfo, setShowInfo] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState({
    policyName: "", description: "", status: "Active", workSchedule: { ...DEFAULT_WEEK },
  });

  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [assignType, setAssignType] = useState("employee");
  const [targetId, setTargetId] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);

  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimerRef = useRef(null);

  const triggerToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setShowToast(false), 2500);
  };

  const loadSchedules = async () => {
    try {
      setLoading(true);
      const { data: resData } = await companySettingsAPI.getWorkSchedules();
      setData(resData.map((item) => ({
        ...item,
        policyName: item.policy_name,
        workSchedule: item.work_schedule,
        employeeCount: item.employee_count || 0,
      })));
    } catch (err) {
      toast.error("Failed to load work schedules");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadSchedules(); }, []);

  useEffect(() => {
    return () => { if (toastTimerRef.current) clearTimeout(toastTimerRef.current); };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isModalOpen) setIsModalOpen(false);
      if (e.key === "Escape" && assignModalOpen) setAssignModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, assignModalOpen]);

  const logActivity = (description) => {
    setActivities((prev) => [{ id: Date.now(), description, timestamp: new Date().toLocaleString() }, ...prev]);
  };

  const handleAddNew = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormState({ policyName: "", description: "", status: "Active", workSchedule: { ...DEFAULT_WEEK } });
    setIsModalOpen(true);
  };

  const handleEdit = (policy) => {
    setIsEditing(true);
    setEditingId(policy.id);
    setFormState({
      policyName: policy.policyName,
      description: policy.description || "",
      status: policy.status || "Active",
      workSchedule: { ...policy.workSchedule },
    });
    setIsModalOpen(true);
  };

  const handleDayToggle = (dayKey) => {
    setFormState((prev) => ({
      ...prev,
      workSchedule: { ...prev.workSchedule, [dayKey]: !prev.workSchedule[dayKey] },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formState.policyName.trim();
    if (!trimmedName) return;

    const payload = {
      policy_name: trimmedName,
      description: formState.description.trim(),
      status: formState.status,
      work_schedule: formState.workSchedule,
    };

    try {
      if (isEditing && editingId !== null) {
        await companySettingsAPI.updateWorkSchedule(editingId, payload);
        logActivity(`Updated work schedule: ${trimmedName}`);
        triggerToast("Work schedule updated successfully!");
      } else {
        await companySettingsAPI.createWorkSchedule(payload);
        logActivity(`Added new work schedule: ${trimmedName}`);
        triggerToast("Work schedule added successfully!");
      }
      setIsModalOpen(false);
      await loadSchedules();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to save work schedule");
    }
  };

  const handleToggleStatus = async (policy) => {
    const nextStatus = policy.status === "Active" ? "Inactive" : "Active";
    try {
      await companySettingsAPI.updateWorkSchedule(policy.id, { status: nextStatus });
      logActivity(`Marked ${policy.policyName} as ${nextStatus}`);
      triggerToast(`${policy.policyName} marked ${nextStatus}`);
      await loadSchedules();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (policy) => {
    if (!window.confirm(`Are you sure you want to delete "${policy.policyName}"?`)) return;
    try {
      await companySettingsAPI.deleteWorkSchedule(policy.id);
      logActivity(`Deleted work schedule: ${policy.policyName}`);
      triggerToast("Work schedule deleted");
      await loadSchedules();
    } catch (err) {
      toast.error("Failed to delete work schedule");
    }
  };

  // ✅ Fixed: openAssignModal — properly handle orgService return value
  const openAssignModal = async (schedule) => {
    setSelectedSchedule(schedule);
    setAssignModalOpen(true);
    setTargetId("");
    setAssignType("employee");

    try {
      const [emps, teams] = await Promise.all([
        orgService.getFlat(),
        orgService.listTeams(),
      ]);
      // orgService already returns `.data`, so `emps` IS the array
      const employeesArr = Array.isArray(emps) ? emps : (emps?.data ?? []);
      const teamsArr = Array.isArray(teams) ? teams : (teams?.data ?? []);
      console.log("Employees loaded:", employeesArr.length);
      console.log("Teams loaded:", teamsArr.length);
      setEmployees(employeesArr);
      setTeams(teamsArr);
    } catch (err) {
      console.error("Assignment data load failed:", err);
      toast.error("Failed to load assignment data");
    }
  };

  const handleAssign = async () => {
    if (!targetId) return toast.error("Please select a target");
    setAssigning(true);
    try {
      await companySettingsAPI.assignWorkSchedule(selectedSchedule.id, {
        target_type: assignType,
        target_id: Number(targetId),
      });
      toast.success(`Schedule assigned successfully to ${assignType}!`);
      setAssignModalOpen(false);
      await loadSchedules();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to assign schedule");
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
              <AiOutlineSchedule className="text-lg" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Work Schedule Policies</h2>
              <p className="text-xs text-slate-500">Define weekly working days and assign schedules to teams.</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => setShowInfo((prev) => !prev)} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 sm:text-sm">
              <CiCircleInfo className="text-base" /> Info
            </button>
            <button type="button" onClick={handleAddNew} className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm" style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}>
              <AiOutlinePlus className="text-base" /> Add New
            </button>
          </div>
        </div>

        {showInfo && (
          <div className="mb-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs" style={{ backgroundColor: T.primarySoft, borderColor: T.primaryBorder, color: T.primary }}>
            <p className="leading-relaxed">Select which days of the week are active working days for each schedule policy.</p>
            <button type="button" onClick={() => setShowInfo(false)} className="shrink-0 rounded p-0.5 hover:bg-white/60"><AiOutlineClose /></button>
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
          {loading ? (
            <div className="py-12 text-center text-sm font-medium text-slate-500">Loading schedules...</div>
          ) : data.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                <AiOutlineSchedule className="text-2xl" />
              </span>
              <p className="text-sm font-semibold text-slate-800">No work schedules found</p>
              <p className="mt-1 text-xs text-slate-400">Create a work schedule policy to define weekly working days.</p>
            </div>
          ) : (
            <div className="overflow-x-auto scrollbar-thin">
              <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                <thead className="bg-slate-50/80">
                  <tr>
                    <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Policy Name</th>
                    <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Description</th>
                    <th className="px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Working Days</th>
                    <th className="px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Employees</th>
                    <th className="px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                    <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {data.map((item) => {
                    const isActive = item.status === "Active";
                    return (
                      <tr key={item.id} className="transition-colors hover:bg-slate-50/70">
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                              <AiOutlineSchedule className="text-base" />
                            </span>
                            <span className="font-medium text-slate-900">{item.policyName}</span>
                          </div>
                        </td>
                        <td className="max-w-xs truncate px-4 py-3.5 text-slate-600">{item.description || "—"}</td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-center gap-1">
                            {DAYS.map(({ key, short, label }) => {
                              const enabled = Boolean(item.workSchedule?.[key]);
                              return (
                                <span key={key} title={`${label}: ${enabled ? "Working" : "Off"}`} className={`flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold ${enabled ? "text-white" : "bg-slate-100 text-slate-400"}`} style={enabled ? { backgroundColor: T.primary } : undefined}>
                                  {short}
                                </span>
                              );
                            })}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <button onClick={() => openAssignModal(item)} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors" title="Assign Employees">
                            {item.employeeCount || 0} Employees
                          </button>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <button type="button" onClick={() => handleToggleStatus(item)} className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition hover:opacity-80 ${isActive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-rose-500"}`} />
                            {item.status}
                          </button>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <button type="button" onClick={() => handleEdit(item)} className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600">
                              <AiOutlineEdit className="text-base" />
                            </button>
                            <button type="button" onClick={() => handleDelete(item)} className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600">
                              <AiOutlineDelete className="text-base" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Activity Timeline */}
      <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
              <TiMessages className="text-base" />
            </span>
            <div>
              <h2 className="font-semibold text-slate-900">Activities</h2>
              <p className="text-[11px] text-slate-400">Recent changes in Work Schedule</p>
            </div>
          </div>
          {activities.length > 0 && (
            <span className="rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ backgroundColor: T.primarySoft, color: T.primary }}>{activities.length}</span>
          )}
        </div>
        <div className="p-4 sm:p-6">
          {activities.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                <TiMessages className="text-2xl" />
              </div>
              <p className="text-sm font-medium text-slate-700">No recent activities</p>
              <p className="text-xs text-slate-400">Schedule updates will appear here.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {activities.map((activity, index) => (
                <li key={activity.id} className="relative flex gap-3">
                  {index !== activities.length - 1 && <span className="absolute bottom-0 left-4 top-10 w-px bg-slate-200" />}
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white" style={{ background: T.gradientBr }}>A</div>
                  <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
                    <p className="text-sm font-medium text-slate-800">{activity.description}</p>
                    <p className="mt-1 text-xs text-slate-400">{activity.timestamp}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}>
          <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                  <AiOutlineSchedule className="text-lg" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-slate-900">{isEditing ? "Edit Work Schedule" : "Add Work Schedule"}</h2>
                  <p className="text-xs text-slate-500">Set the policy name, description, and weekly working days.</p>
                </div>
              </div>
              <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
                <AiOutlineClose className="text-base" />
              </button>
            </div>
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Work Schedule Policy Name *</label>
                <input type="text" required value={formState.policyName} onChange={(e) => setFormState((prev) => ({ ...prev, policyName: e.target.value }))} placeholder="e.g. Standard 5-Day Week" className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Description</label>
                <textarea rows={2} value={formState.description} onChange={(e) => setFormState((prev) => ({ ...prev, description: e.target.value }))} placeholder="Brief description" className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Status</label>
                <select value={formState.status} onChange={(e) => setFormState((prev) => ({ ...prev, status: e.target.value }))} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">Working Days</span>
                <div className="grid grid-cols-7 gap-2">
                  {DAYS.map(({ key, label }) => {
                    const selected = Boolean(formState.workSchedule[key]);
                    return (
                      <button key={key} type="button" onClick={() => handleDayToggle(key)} className={`rounded-xl border py-2.5 text-xs font-semibold transition ${selected ? "border-transparent text-white shadow-sm" : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"}`} style={selected ? { background: T.gradient } : undefined}>
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Cancel</button>
              <button type="submit" disabled={!formState.policyName.trim()} className="rounded-xl px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50" style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}>
                {isEditing ? "Save Changes" : "Add Policy"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assign Modal */}
      {assignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-md" onClick={() => setAssignModalOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-[28px] bg-white/90 backdrop-blur-3xl p-6 shadow-2xl border border-white/50">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-200/60">
              <h3 className="text-base font-bold text-slate-900">Assign "{selectedSchedule?.policyName}"</h3>
              <button onClick={() => setAssignModalOpen(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"><AiOutlineClose /></button>
            </div>

            <div className="flex p-1.5 bg-slate-100/80 rounded-2xl mb-5">
              <button onClick={() => { setAssignType("employee"); setTargetId(""); }} className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${assignType === "employee" ? "bg-white text-[var(--primary)] shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                <AiOutlineUser size={14} /> Employee
              </button>
              <button onClick={() => { setAssignType("team"); setTargetId(""); }} className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${assignType === "team" ? "bg-white text-[var(--primary)] shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                <AiOutlineTeam size={14} /> Team
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select {assignType}
              </label>
              <select value={targetId} onChange={(e) => setTargetId(e.target.value)} className="w-full rounded-xl border border-white/40 bg-white/50 px-3 py-2.5 text-sm outline-none transition-all focus:bg-white focus:ring-2 focus:ring-[var(--primary)]/30">
                <option value="">— Select {assignType} —</option>
                {assignType === "employee" && employees.length === 0 && (
                  <option value="" disabled>No employees found</option>
                )}
                {assignType === "employee" && employees.map((e) => (
                  <option key={e.user_id ?? e.id} value={e.user_id ?? e.id}>
                    {e.name} ({e.employee_id || e.employeeId || "—"})
                  </option>
                ))}
                {assignType === "team" && teams.length === 0 && (
                  <option value="" disabled>No teams found</option>
                )}
                {assignType === "team" && teams.map((t) => (
                  <option key={t.id} value={t.id}>{t.team_name}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setAssignModalOpen(false)} className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all bg-slate-100 text-slate-700 hover:bg-slate-200">Cancel</button>
              <button onClick={handleAssign} disabled={!targetId || assigning} className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-lg shadow-[var(--primary)]/30 disabled:opacity-50 disabled:shadow-none">
                {assigning ? "Assigning..." : "Confirm Assignment"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
            <BsCheck2Circle className="text-lg" />
          </span>
          <p className="text-sm font-medium text-slate-800">{toastMessage}</p>
          <button type="button" onClick={() => setShowToast(false)} className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
            <AiOutlineClose className="text-sm" />
          </button>
        </div>
      )}
    </div>
  );
}

export default WorkShedule;