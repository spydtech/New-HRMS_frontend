// // import React, { useState } from "react";
// // import { BiSolidChat, BiSolidEdit } from "react-icons/bi";
// // import { IoAddCircleOutline } from "react-icons/io5";
// // import { BsCheck2Circle } from "react-icons/bs";
// // const initialData = [
// //   {
// //     id: 1,
// //     policyName: "General Policy",
// //     policyDescription: "General Policy",
// //     status: "Active",
// //   },
// // ];

// // const LeaveType = () => {
// //   return (
// //     <div>
// //       <p className="text-[#E65F2B] mt-10 ml-4 text-wrap">
// //         Here you can add and configure leave types for the employees.{" "}
// //         <a className="text-blue-600">Click here</a> to subscribe to Leave
// //         Management Service.
// //       </p>
// //     </div>
// //   );
// // };

// // const LeavePolicies = () => {
// //   return (
// //     <div>
// //       <p className="text-[#E65F2B] mt-10 ml-4 text-wrap">
// //         Here you can add and configure leave policies for the employees.{" "}
// //         <a className="text-blue-600">Click here</a> to subscribe to Leave
// //         Management Service.
// //       </p>
// //     </div>
// //   );
// // };

// // const EmailNotification = () => {
// //   return (
// //     <div>
// //       <p className="text-[#E65F2B] mt-10 ml-4 text-wrap">
// //         Here you can add and configure email notifications for leave requests.{" "}
// //         <a className="text-blue-600">Click here</a> to subscribe to Leave
// //         Management Service.
// //       </p>
// //     </div>
// //   );
// // };

// // const HolidayPolicies = ({ setActivities, activities }) => {
// //   const [openNewEdit, setOpenNewEdit] = useState(false);
// //   const [editData, setEditData] = useState(null);
// //   const [data, setData] = useState(initialData);
// //   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
// //   const [successMessage, setSuccessMessage] = useState("");
// //   const newEdit = () => {
// //     setEditData({ policyName: "", policyDescription: "", status: "Active" });
// //     setOpenNewEdit(true);
// //   };

// //   const closeEdit = () => {
// //     setOpenNewEdit(false);
// //   };

// //   const saveData = () => {
// //     if (editData) {
// //       if (editData.id) {
// //         setData(
// //           data.map((item) =>
// //             item.id === editData.id ? { ...item, ...editData } : item
// //           )
// //         );
// //         const editActivity = {
// //           id: Date.now(),
// //           description: `Edited policy: ${editData.policyName} - ${editData.policyDescription} - Status: ${editData.status}`,
// //           timestamp: new Date().toLocaleString(),
// //         };
// //         setActivities([...activities, editActivity]);
// //       } else {
// //         const newPolicy = {
// //           id: Date.now(),
// //           ...editData,
// //         };
// //         setData([...data, newPolicy]);

// //         // Log new activity
// //         const newActivity = {
// //           id: Date.now(),
// //           description: `Added new policy: ${editData.policyName} - ${editData.policyDescription}`,
// //           timestamp: new Date().toLocaleString(),
// //         };
// //         setActivities([...activities, newActivity]);
// //       }
// //       setOpenNewEdit(false);
// //       setEditData(null);
// //       showTemporarySuccessMessage(
// //         `${
// //           editData && editData.id
// //             ? "Employee type Edited successfully!"
// //             : "Employee type Added successfully!"
// //         }`
// //       );
// //     }
// //   };

// //   // Handle input change for the new/edit form
// //   const handleInputChange = (e) => {
// //     setEditData({ ...editData, [e.target.name]: e.target.value });
// //   };

// //   // Handle status change
// //   const handleStatusChange = (e) => {
// //     setEditData({ ...editData, status: e.target.value });
// //   };
// //   const showTemporarySuccessMessage = (message) => {
// //     setSuccessMessage(message);
// //     setShowSuccessMessage(true);
// //     setTimeout(() => {
// //       setShowSuccessMessage(false);
// //     }, 3000);
// //   };
// //   return (
// //     <div className="p-4 ">
// //       <div className="justify-end flex mr-9 mb-3">
// //         <div
// //           className="flex items-center gap-1 text-[17px] font-semibold bg-[#E65F2B]  text-white w-[120px] mb-2 rounded-lg pl-2 py-2 cursor-pointer"
// //           onClick={newEdit}
// //         >
// //           <IoAddCircleOutline className="text-[24px]" /> Add New
// //         </div>
// //       </div>
// //       <div className="flex justify-center">
// //         <table className="border border-x w-full mx-auto border-y border-[#E65F2B] border-opacity-35">
// //           <thead>
// //             <tr className="border-b border-[#E65F2B] border-opacity-35">
// //               <th className="text-[#E65F2B] font-semibold text-lg">
// //                 Policy Name
// //               </th>
// //               <th className="text-[#E65F2B] font-semibold text-lg">
// //                 Policy Description
// //               </th>
// //               <th className="text-[#E65F2B] font-semibold text-lg">Status</th>
// //               <th className="text-[#E65F2B] font-semibold text-lg">Action</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {data.map((newdata) => (
// //               <tr key={newdata.id}>
// //                 <td className="text-[#E65F2B] text-center">
// //                   {newdata.policyName}
// //                 </td>
// //                 <td className="text-[#E65F2B] text-center">
// //                   {newdata.policyDescription}
// //                 </td>
// //                 <td className="text-[#E65F2B] text-center">{newdata.status}</td>
// //                 <td
// //                   className="text-[#E65F2B] justify-center flex text-[20px] cursor-pointer"
// //                   onClick={() => {
// //                     setEditData(newdata);
// //                     setOpenNewEdit(true);
// //                   }}
// //                 >
// //                   <BiSolidEdit />
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //         {openNewEdit && (
// //           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// //             <div className="bg-white p-6 rounded-lg shadow-lg w-[600px]">
// //               <h3 className="text-xl font-semibold text-[#E65F2B] mb-10">
// //                 {editData && editData.id
// //                   ? "Edit Holiday Policy"
// //                   : "Add New Holiday Policy"}
// //               </h3>
// //               <div className="flex flex-col justify-center items-center gap-y-4">
// //                 <div className="flex justify-evenly items-center">
// //                   <div className="text-[#E65F2B] text-xl ml-12 font-normal">
// //                     Holiday Policy Name
// //                   </div>
// //                   <div className="ml-6">
// //                     <input
// //                       name="policyName"
// //                       value={editData?.policyName || ""}
// //                       onChange={handleInputChange}
// //                       className="border border-[#E65F2B] placeholder:px-2 py-1 px-2 focus:outline-none rounded-lg text-[#E65F2B]"
// //                       placeholder="Enter Policy Name"
// //                     />
// //                   </div>
// //                 </div>
// //                 <div className="flex justify-evenly items-center">
// //                   <div className="text-[#E65F2B] text-xl font-normal">
// //                     Holiday Policy Description
// //                   </div>
// //                   <div className="ml-6">
// //                     <input
// //                       name="policyDescription"
// //                       value={editData?.policyDescription || ""}
// //                       onChange={handleInputChange}
// //                       className="border border-[#E65F2B] placeholder:px-2 py-1 px-2 focus:outline-none rounded-lg text-[#E65F2B]"
// //                       placeholder="Enter Policy Description"
// //                     />
// //                   </div>
// //                 </div>
// //                 <div className="flex justify-evenly items-center">
// //                   <div className="text-[#E65F2B] text-xl font-normal">
// //                     Status
// //                   </div>
// //                   <div className="ml-6">
// //                     <select
// //                       name="status"
// //                       value={editData?.status || "Active"}
// //                       onChange={handleStatusChange}
// //                       className="border border-[#E65F2B] py-1 px-2 rounded-lg text-[#E65F2B]"
// //                     >
// //                       <option value="Active">Active</option>
// //                       <option value="Inactive">Inactive</option>
// //                     </select>
// //                   </div>
// //                 </div>
// //               </div>
// //               <div className="mt-[40px] mb-[15px] flex justify-end items-center gap-5">
// //                 <button
// //                   onClick={saveData}
// //                   className="bg-gradient-to-r border border-t-[#E65F2B] rounded-md border-b-[#FFC252] border-x-[#E65F2B] from-[#E65F2B] to-[#FFC252] px-8 py-2 text-white font-normal"
// //                 >
// //                   Save
// //                 </button>
// //                 <button
// //                   onClick={closeEdit}
// //                   className="px-6 py-2 text-[#E65F2B] border border-t-[#E65F2B] rounded-md border-b-[#FFC252] border-x-[#E65F2B] font-normal"
// //                 >
// //                   Cancel
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //       {showSuccessMessage && (
// //         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 w-auto h-full flex justify-center items-center ">
// //           <div className="text-white bg-gradient-to-b from-[#E65F2B] to-[#FFC252]  w-[320px] h-[240px] py-8 px-4 sm:py-10 sm:px-16 rounded-lg  flex flex-col justify-center items-center relative">
// //             <BsCheck2Circle className="text-6xl text-white  mb-4" />
// //             {successMessage}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // const Activity = ({ activities }) => {
// //   const sortedActivities = [...activities].sort(
// //     (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
// //   );

// //   return (
// //     <div className="mt-[70px] ">
// //       <div className="flex items-center gap-1 mb-3 border-b border-b-[#E65F2B]">
// //         <BiSolidChat className="text-[#E65F2B] text-[24px]" />
// //         <div className="text-[#E65F2B] text-lg">Activity</div>
// //       </div>
// //       <div className="p-4 ">
// //         {sortedActivities.length > 0 ? (
// //           sortedActivities.map((activity) => (
// //             <div
// //               key={activity.id}
// //               className="mb-4 p-2 border-b border-[#E65F2B] border-opacity-30"
// //             >
// //               <p className="text-[#E65F2B]">{activity.description}</p>
// //               <span className=" text-sm">{activity.timestamp}</span>
// //             </div>
// //           ))
// //         ) : (
// //           <div className="">No activities found.</div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // const Leaves_HolidaysPolicy = () => {
// //   const [openTab, setOpenTab] = useState(1);
// //   const [activities, setActivities] = useState([]);

// //   const activeClasses = "decoration-2 text-white";
// //   const inactiveClasses = "";

// //   return (
// //     <div>
// //       <div className="flex p-4">
// //         <ul className="flex-col space-y-2 text-[#E65F2B]  rounded-md  border-[#E65F2B]">
// //           <li
// //             onClick={() => setOpenTab(1)}
// //             className={`flex justify-center  px-2 items-center w-60 h-12 ${
// //               openTab === 1
// //                 ? "bg-gradient-to-r rounded-lg  from-[#E65F2B] to-[#FFC252] rounded-l-md"
// //                 : "bg-white  rounded-lg text-[#e65f2b]"
// //             } transition-colors duration-300 cursor-pointer`}
// //           >
// //             <a
// //               href="#"
// //               className={` ${openTab === 1 ? activeClasses : inactiveClasses}`}
// //             >
// //               Leave Types
// //             </a>
// //           </li>
// //           <li
// //             onClick={() => setOpenTab(2)}
// //             className={`flex justify-center px-2 items-center w-60 h-12 ${
// //               openTab === 2
// //                 ? "bg-gradient-to-r rounded-lg from-[#E65F2B] to-[#FFC252] rounded-l-md"
// //                 : "bg-white  rounded-lg text-[#e65f2b]"
// //             } transition-colors duration-300 cursor-pointer`}
// //           >
// //             <a
// //               href="#"
// //               className={` ${openTab === 2 ? activeClasses : inactiveClasses}`}
// //             >
// //               Leave Policies
// //             </a>
// //           </li>
// //           <li
// //             onClick={() => setOpenTab(3)}
// //             className={`flex justify-center px-2 items-center w-60 h-12 ${
// //               openTab === 3
// //                 ? "bg-gradient-to-r rounded-lg from-[#E65F2B] to-[#FFC252] rounded-l-md"
// //                 : "bg-white  rounded-lg text-[#e65f2b]"
// //             } transition-colors duration-300 cursor-pointer`}
// //           >
// //             <a
// //               href="#"
// //               className={`${openTab === 3 ? activeClasses : inactiveClasses}`}
// //             >
// //               Leave Email Notification
// //             </a>
// //           </li>
// //           <li
// //             onClick={() => setOpenTab(4)}
// //             className={`flex justify-center px-2 items-center w-60 h-12 ${
// //               openTab === 4
// //                 ? "bg-gradient-to-r rounded-lg from-[#E65F2B] to-[#FFC252] rounded-l-md"
// //                 : "bg-white  rounded-lg text-[#e65f2b]"
// //             } transition-colors duration-300 cursor-pointer`}
// //           >
// //             <a
// //               href="#"
// //               className={`${openTab === 4 ? activeClasses : inactiveClasses}`}
// //             >
// //               Holiday Policies
// //             </a>
// //           </li>
// //         </ul>
// //         <div className="flex flex-col flex-grow p-4">
// //           <div className="flex-grow">
// //             {openTab === 1 && <LeaveType />}
// //             {openTab === 2 && <LeavePolicies />}
// //             {openTab === 3 && <EmailNotification />}
// //             {openTab === 4 && (
// //               <HolidayPolicies
// //                 setActivities={setActivities}
// //                 activities={activities}
// //               />
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //       <Activity activities={activities} />
// //     </div>
// //   );
// // };

// // export default Leaves_HolidaysPolicy;





// // src/admin/options/company_settings/Leaves&HolidaysPolicy.jsx
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { BiSolidChat } from "react-icons/bi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import {
//   AiOutlineCalendar,
//   AiOutlineFileText,
//   AiOutlineMail,
//   AiOutlineGift,
//   AiOutlineEdit,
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

// const initialData = [
//   {
//     id: 1,
//     policyName: "General Policy",
//     policyDescription: "General Policy",
//     status: "Active",
//   },
// ];

// const NAV_TABS = [
//   {
//     id: 1,
//     label: "Leave Types",
//     description: "Configure leave categories",
//     Icon: AiOutlineCalendar,
//   },
//   {
//     id: 2,
//     label: "Leave Policies",
//     description: "Set accrual and carry-forward rules",
//     Icon: AiOutlineFileText,
//   },
//   {
//     id: 3,
//     label: "Leave Email Notification",
//     description: "Manage approval and alert emails",
//     Icon: AiOutlineMail,
//   },
//   {
//     id: 4,
//     label: "Holiday Policies",
//     description: "Manage company holiday calendars",
//     Icon: AiOutlineGift,
//   },
// ];

// const SubscriptionNotice = ({ Icon, title, description }) => (
//   <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
//     <div className="flex items-start gap-3.5">
//       <span
//         className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-100"
//         style={{ color: T.primary }}
//       >
//         <Icon className="text-lg" aria-hidden="true" />
//       </span>
//       <div>
//         <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
//           {title}
//         </h3>
//         <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
//           {description}
//         </p>
//       </div>
//     </div>
//     <button
//       type="button"
//       className="shrink-0 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//       style={{
//         background: T.gradient,
//         boxShadow: `0 6px 18px -8px ${T.primaryRing}`,
//       }}
//     >
//       Subscribe to Service
//     </button>
//   </div>
// );

// const LeaveType = () => (
//   <SubscriptionNotice
//     Icon={AiOutlineCalendar}
//     title="Leave Types"
//     description="Add and configure leave types for your employees. Subscribe to the Leave Management Service to unlock this module."
//   />
// );

// const LeavePolicies = () => (
//   <SubscriptionNotice
//     Icon={AiOutlineFileText}
//     title="Leave Policies"
//     description="Add and configure leave policies, accruals, and approval workflows. Subscribe to the Leave Management Service to unlock this module."
//   />
// );

// const EmailNotification = () => (
//   <SubscriptionNotice
//     Icon={AiOutlineMail}
//     title="Leave Email Notification"
//     description="Configure automated email notifications for leave requests and approvals. Subscribe to the Leave Management Service to unlock this module."
//   />
// );

// const HolidayPolicies = ({ setActivities, activities }) => {
//   const [openNewEdit, setOpenNewEdit] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [data, setData] = useState(initialData);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const toastTimerRef = useRef(null);

//   const showTemporarySuccessMessage = (message) => {
//     setSuccessMessage(message);
//     setShowSuccessMessage(true);
//     if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     toastTimerRef.current = setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 3000);
//   };

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     };
//   }, []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape" && openNewEdit) {
//         setOpenNewEdit(false);
//         setEditData(null);
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [openNewEdit]);

//   const newEdit = () => {
//     setEditData({ policyName: "", policyDescription: "", status: "Active" });
//     setOpenNewEdit(true);
//   };

//   const closeEdit = () => {
//     setOpenNewEdit(false);
//     setEditData(null);
//   };

//   const saveData = (e) => {
//     e?.preventDefault();
//     if (!editData?.policyName?.trim()) return;

//     const trimmedName = editData.policyName.trim();
//     const trimmedDesc = editData.policyDescription?.trim() || "";
//     const isUpdate = Boolean(editData.id);

//     if (isUpdate) {
//       setData((prev) =>
//         prev.map((item) =>
//           item.id === editData.id
//             ? {
//                 ...item,
//                 ...editData,
//                 policyName: trimmedName,
//                 policyDescription: trimmedDesc,
//               }
//             : item
//         )
//       );

//       const editActivity = {
//         id: Date.now(),
//         description: `Edited policy: ${trimmedName}${
//           trimmedDesc ? ` (${trimmedDesc})` : ""
//         } — Status: ${editData.status}`,
//         timestamp: new Date().toLocaleString(),
//       };
//       setActivities([editActivity, ...activities]);
//     } else {
//       const newPolicy = {
//         id: Date.now(),
//         ...editData,
//         policyName: trimmedName,
//         policyDescription: trimmedDesc,
//       };
//       setData((prev) => [...prev, newPolicy]);

//       const newActivity = {
//         id: Date.now(),
//         description: `Added new policy: ${trimmedName}${
//           trimmedDesc ? ` (${trimmedDesc})` : ""
//         }`,
//         timestamp: new Date().toLocaleString(),
//       };
//       setActivities([newActivity, ...activities]);
//     }

//     setOpenNewEdit(false);
//     setEditData(null);
//     showTemporarySuccessMessage(
//       isUpdate
//         ? "Holiday policy updated successfully!"
//         : "Holiday policy added successfully!"
//     );
//   };

//   const handleInputChange = (e) => {
//     setEditData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   return (
//     <div className="space-y-4">
//       <div className="flex flex-wrap items-center justify-between gap-2">
//         <p className="text-xs text-slate-500">
//           Total Policies:{" "}
//           <strong className="font-semibold text-slate-800">{data.length}</strong>
//         </p>
//         <button
//           type="button"
//           onClick={newEdit}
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

//       {/* Table */}
//       <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//         <div className="overflow-x-auto scrollbar-thin">
//           <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//             <thead className="bg-slate-50/80">
//               <tr>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Policy Name
//                 </th>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Description
//                 </th>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Status
//                 </th>
//                 <th
//                   scope="col"
//                   className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
//                 >
//                   Action
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 bg-white">
//               {data.map((newdata) => {
//                 const isActive = newdata.status === "Active";
//                 return (
//                   <tr
//                     key={newdata.id}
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
//                           <AiOutlineGift
//                             className="text-base"
//                             aria-hidden="true"
//                           />
//                         </span>
//                         <span className="font-medium text-slate-900">
//                           {newdata.policyName}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="px-4 py-3.5 text-slate-600">
//                       {newdata.policyDescription || "—"}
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
//                         {newdata.status}
//                       </span>
//                     </td>
//                     <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                       <button
//                         type="button"
//                         onClick={() => {
//                           setEditData({ ...newdata });
//                           setOpenNewEdit(true);
//                         }}
//                         aria-label={`Edit ${newdata.policyName}`}
//                         title="Edit policy"
//                         className="inline-flex items-center gap-1 rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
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

//       {/* Add / Edit Policy Modal */}
//       {openNewEdit && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="holiday-policy-modal-title"
//           onClick={closeEdit}
//         >
//           <form
//             onSubmit={saveData}
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <AiOutlineGift className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h3
//                     id="holiday-policy-modal-title"
//                     className="text-base font-bold text-slate-900"
//                   >
//                     {editData?.id
//                       ? "Edit Holiday Policy"
//                       : "Add New Holiday Policy"}
//                   </h3>
//                   <p className="text-xs text-slate-500">
//                     Configure policy details and active status.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={closeEdit}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" aria-hidden="true" />
//               </button>
//             </div>

//             <div className="mt-5 space-y-4">
//               <div>
//                 <label
//                   htmlFor="policy-name"
//                   className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Holiday Policy Name
//                 </label>
//                 <input
//                   id="policy-name"
//                   name="policyName"
//                   value={editData?.policyName || ""}
//                   onChange={handleInputChange}
//                   placeholder="e.g. National Holidays"
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="policy-description"
//                   className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Description
//                 </label>
//                 <input
//                   id="policy-description"
//                   name="policyDescription"
//                   value={editData?.policyDescription || ""}
//                   onChange={handleInputChange}
//                   placeholder="Enter policy description"
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="policy-status"
//                   className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Status
//                 </label>
//                 <select
//                   id="policy-status"
//                   name="status"
//                   value={editData?.status || "Active"}
//                   onChange={handleInputChange}
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={closeEdit}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={!editData?.policyName?.trim()}
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 Save Policy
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
//             <IoMdCheckmarkCircleOutline
//               className="text-xl"
//               aria-hidden="true"
//             />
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
// };

// const Activity = ({ activities }) => {
//   const sortedActivities = useMemo(
//     () =>
//       [...activities].sort(
//         (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
//       ),
//     [activities]
//   );

//   return (
//     <section className="mt-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//       <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
//         <div className="flex items-center gap-2.5">
//           <span
//             className="flex h-8 w-8 items-center justify-center rounded-lg"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <BiSolidChat className="text-base" aria-hidden="true" />
//           </span>
//           <div>
//             <h2 className="font-semibold text-slate-900">Activities</h2>
//             <p className="text-[11px] text-slate-400">
//               Recent changes in Leave &amp; Holidays Policies
//             </p>
//           </div>
//         </div>
//         {sortedActivities.length > 0 && (
//           <span
//             className="rounded-full px-2.5 py-1 text-[11px] font-bold"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             {sortedActivities.length}
//           </span>
//         )}
//       </div>

//       <div className="p-4 sm:p-6">
//         {sortedActivities.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-8 text-center">
//             <div
//               className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               <BiSolidChat className="text-2xl" aria-hidden="true" />
//             </div>
//             <p className="text-sm font-medium text-slate-700">
//               No recent activities
//             </p>
//             <p className="text-xs text-slate-400">
//               Policy updates will appear here.
//             </p>
//           </div>
//         ) : (
//           <ul className="space-y-4">
//             {sortedActivities.map((activity, index) => (
//               <li key={activity.id} className="relative flex gap-3">
//                 {index !== sortedActivities.length - 1 && (
//                   <span
//                     aria-hidden="true"
//                     className="absolute bottom-0 left-4 top-10 w-px bg-slate-200"
//                   />
//                 )}
//                 <div
//                   className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white"
//                   style={{ background: T.gradientBr }}
//                 >
//                   A
//                 </div>
//                 <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
//                   <p className="text-sm font-medium text-slate-800">
//                     {activity.description}
//                   </p>
//                   <p className="mt-1 text-xs text-slate-400">
//                     {activity.timestamp}
//                   </p>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </section>
//   );
// };

// const Leaves_HolidaysPolicy = () => {
//   const [openTab, setOpenTab] = useState(1);
//   const [activities, setActivities] = useState([]);

//   const activeTab = useMemo(
//     () => NAV_TABS.find((t) => t.id === openTab) ?? NAV_TABS[0],
//     [openTab]
//   );
//   const ActiveIcon = activeTab.Icon;

//   return (
//     <div className="w-full">
//       <div className="flex flex-col gap-6 lg:flex-row">
//         {/* Sidebar / Mobile Tab Bar */}
//         <aside className="lg:w-1/4">
//           <nav
//             aria-label="Leave and holiday sections"
//             className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-20"
//           >
//             <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
//               {NAV_TABS.map(({ id, label, description, Icon }) => {
//                 const isActive = openTab === id;
//                 return (
//                   <button
//                     key={id}
//                     type="button"
//                     onClick={() => setOpenTab(id)}
//                     aria-current={isActive ? "page" : undefined}
//                     className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] lg:w-full ${
//                       isActive
//                         ? "text-white shadow-md"
//                         : "text-slate-600 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
//                     }`}
//                     style={
//                       isActive
//                         ? {
//                             background: T.gradient,
//                             boxShadow: `0 6px 18px -8px ${T.primaryRing}`,
//                           }
//                         : undefined
//                     }
//                   >
//                     <span
//                       className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
//                         isActive
//                           ? "bg-white/25 text-white"
//                           : "bg-[var(--primary-soft)] text-[var(--primary)] group-hover:bg-white"
//                       }`}
//                     >
//                       <Icon className="text-base" aria-hidden="true" />
//                     </span>
//                     <span className="min-w-0 flex-1">
//                       <span className="block truncate">{label}</span>
//                       <span
//                         className={`mt-0.5 hidden truncate text-[11px] font-normal lg:block ${
//                           isActive ? "text-white/75" : "text-slate-400"
//                         }`}
//                       >
//                         {description}
//                       </span>
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>
//           </nav>
//         </aside>

//         {/* Main Content + Activity */}
//         <main className="min-w-0 flex-1 lg:w-3/4">
//           <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
//             <header className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">
//               <span
//                 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <ActiveIcon className="text-lg" aria-hidden="true" />
//               </span>
//               <div className="min-w-0">
//                 <h2 className="truncate text-base font-semibold text-slate-900">
//                   {activeTab.label}
//                 </h2>
//                 <p className="truncate text-xs text-slate-500">
//                   {activeTab.description}
//                 </p>
//               </div>
//             </header>

//             {openTab === 1 && <LeaveType />}
//             {openTab === 2 && <LeavePolicies />}
//             {openTab === 3 && <EmailNotification />}
//             {openTab === 4 && (
//               <HolidayPolicies
//                 setActivities={setActivities}
//                 activities={activities}
//               />
//             )}
//           </section>

//           <Activity activities={activities} />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Leaves_HolidaysPolicy;



// src/admin/options/company_settings/Leaves&HolidaysPolicy.jsx
import React, { useEffect, useMemo, useState } from "react";
import { BiSolidChat } from "react-icons/bi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import {
  AiOutlineCalendar,
  AiOutlineFileText,
  AiOutlineMail,
  AiOutlineGift,
  AiOutlineEdit,
  AiOutlinePlus,
  AiOutlineClose,
} from "react-icons/ai";
import { toast } from "react-toastify";
import { companySettingsAPI } from "../../../services/api";

// Theme tokens
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  primaryBorder: "var(--primary-border, #fed7aa)",
  gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
  gradientBr: "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const NAV_TABS = [
  { id: 1, label: "Leave Types", description: "Configure leave categories", Icon: AiOutlineCalendar },
  { id: 2, label: "Leave Policies", description: "Set accrual and carry-forward rules", Icon: AiOutlineFileText },
  { id: 3, label: "Leave Email Notification", description: "Manage approval and alert emails", Icon: AiOutlineMail },
  { id: 4, label: "Holiday Policies", description: "Manage company holiday calendars", Icon: AiOutlineGift },
];

const SubscriptionNotice = ({ Icon, title, description }) => (
  <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
    <div className="flex items-start gap-3.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-100" style={{ color: T.primary }}>
        <Icon className="text-lg" />
      </span>
      <div>
        <h3 className="text-sm font-semibold text-slate-900 sm:text-base">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-[13px]">{description}</p>
      </div>
    </div>
    <button type="button" className="shrink-0 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm" style={{ background: T.gradient, boxShadow: `0 6px 18px -8px ${T.primaryRing}` }}>
      Subscribe to Service
    </button>
  </div>
);

const LeaveType = () => <SubscriptionNotice Icon={AiOutlineCalendar} title="Leave Types" description="Add and configure leave types for your employees." />;
const LeavePolicies = () => <SubscriptionNotice Icon={AiOutlineFileText} title="Leave Policies" description="Add and configure leave policies, accruals, and approval workflows." />;
const EmailNotification = () => <SubscriptionNotice Icon={AiOutlineMail} title="Leave Email Notification" description="Configure automated email notifications for leave requests and approvals." />;

const HolidayPolicies = ({ setActivities, activities }) => {
  const [openNewEdit, setOpenNewEdit] = useState(false);
  const [editData, setEditData] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadPolicies = async () => {
    try {
      setLoading(true);
      const res = await companySettingsAPI.getHolidayPolicies();
      setData(res.data || []);
    } catch (err) {
      toast.error("Failed to load holiday policies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  const newEdit = () => {
    setEditData({ policy_name: "", description: "", is_active: true });
    setOpenNewEdit(true);
  };

  const closeEdit = () => {
    setOpenNewEdit(false);
    setEditData(null);
  };

  const saveData = async (e) => {
    e?.preventDefault();
    if (!editData?.policy_name?.trim()) return;
    setSaving(true);

    try {
      if (editData.id) {
        await companySettingsAPI.updateHolidayPolicy(editData.id, {
          policy_name: editData.policy_name.trim(),
          description: editData.description?.trim(),
          is_active: editData.is_active,
        });
        toast.success("Holiday policy updated successfully!");
      } else {
        await companySettingsAPI.createHolidayPolicy({
          policy_name: editData.policy_name.trim(),
          description: editData.description?.trim(),
          is_active: editData.is_active,
        });
        toast.success("Holiday policy added successfully!");
      }
      await loadPolicies();
      closeEdit();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Total Policies: <strong className="font-semibold text-slate-800">{data.length}</strong>
        </p>
        <button type="button" onClick={newEdit} className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm" style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}>
          <AiOutlinePlus className="text-base" /> Add New
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Policy Name</th>
                <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Description</th>
                <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                <th className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {loading ? (
                <tr><td colSpan={4} className="text-center py-8 text-slate-500">Loading policies...</td></tr>
              ) : data.length === 0 ? (
                <tr><td colSpan={4} className="text-center py-8 text-slate-500">No policies found.</td></tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                          <AiOutlineGift className="text-base" />
                        </span>
                        <span className="font-medium text-slate-900">{item.policy_name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{item.description || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-center">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.is_active ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${item.is_active ? "bg-emerald-500" : "bg-rose-500"}`} />
                        {item.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <button type="button" onClick={() => { setEditData({ ...item }); setOpenNewEdit(true); }} className="inline-flex items-center gap-1 rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600">
                        <AiOutlineEdit className="text-base" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {openNewEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={closeEdit}>
          <form onSubmit={saveData} onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                  <AiOutlineGift className="text-lg" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{editData?.id ? "Edit Holiday Policy" : "Add New Holiday Policy"}</h3>
                  <p className="text-xs text-slate-500">Configure policy details and active status.</p>
                </div>
              </div>
              <button type="button" onClick={closeEdit} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
                <AiOutlineClose className="text-base" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Holiday Policy Name</label>
                <input name="policy_name" value={editData?.policy_name || ""} onChange={handleInputChange} placeholder="e.g. National Holidays" className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">Description</label>
                <input name="description" value={editData?.description || ""} onChange={handleInputChange} placeholder="Enter policy description" className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]" />
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="is_active" checked={editData?.is_active || false} onChange={handleInputChange} className="accent-[var(--primary)]" />
                <span className="text-sm font-medium text-slate-700">Active</span>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button type="button" onClick={closeEdit} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Cancel</button>
              <button type="submit" disabled={saving || !editData?.policy_name?.trim()} className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50" style={{ background: T.gradient }}>
                {saving ? "Saving..." : "Save Policy"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

const Activity = ({ activities }) => {
  const sortedActivities = useMemo(() => [...activities].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)), [activities]);

  return (
    <section className="mt-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
            <BiSolidChat className="text-base" />
          </span>
          <div>
            <h2 className="font-semibold text-slate-900">Activities</h2>
            <p className="text-[11px] text-slate-400">Recent changes in Leave & Holidays Policies</p>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-6">
        {sortedActivities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-sm font-medium text-slate-700">No recent activities</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {sortedActivities.map((activity, index) => (
              <li key={activity.id} className="relative flex gap-3">
                {index !== sortedActivities.length - 1 && <span className="absolute bottom-0 left-4 top-10 w-px bg-slate-200" />}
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
  );
};

const Leaves_HolidaysPolicy = () => {
  const [openTab, setOpenTab] = useState(1);
  const [activities, setActivities] = useState([]);

  const activeTab = useMemo(() => NAV_TABS.find((t) => t.id === openTab) ?? NAV_TABS[0], [openTab]);
  const ActiveIcon = activeTab.Icon;

  return (
    <div className="w-full">
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="lg:w-1/4">
          <nav className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-20">
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
              {NAV_TABS.map(({ id, label, description, Icon }) => {
                const isActive = openTab === id;
                return (
                  <button key={id} type="button" onClick={() => setOpenTab(id)} className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 lg:w-full ${isActive ? "text-white shadow-md" : "text-slate-600 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"}`} style={isActive ? { background: T.gradient, boxShadow: `0 6px 18px -8px ${T.primaryRing}` } : undefined}>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${isActive ? "bg-white/25 text-white" : "bg-[var(--primary-soft)] text-[var(--primary)] group-hover:bg-white"}`}>
                      <Icon className="text-base" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{label}</span>
                      <span className={`mt-0.5 hidden truncate text-[11px] font-normal lg:block ${isActive ? "text-white/75" : "text-slate-400"}`}>{description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        <main className="min-w-0 flex-1 lg:w-3/4">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
            <header className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
                <ActiveIcon className="text-lg" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-slate-900">{activeTab.label}</h2>
                <p className="truncate text-xs text-slate-500">{activeTab.description}</p>
              </div>
            </header>

            {openTab === 1 && <LeaveType />}
            {openTab === 2 && <LeavePolicies />}
            {openTab === 3 && <EmailNotification />}
            {openTab === 4 && <HolidayPolicies setActivities={setActivities} activities={activities} />}
          </section>

          <Activity activities={activities} />
        </main>
      </div>
    </div>
  );
};

export default Leaves_HolidaysPolicy;