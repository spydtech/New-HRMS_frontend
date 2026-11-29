// import React, { useState } from "react";
// import { FiPlusCircle } from "react-icons/fi";
// import { BsCheckSquare } from "react-icons/bs";
// import { RxCross2 } from "react-icons/rx";

// const ManageAddons = () => {
//   const [modalStatus, setModalStatus] = useState(false);
//   const openModal = () => {
//     setModalStatus(true);
//   };
//   const closeModal = () => {
//     setModalStatus(false);
//   };

//   return (
//     <div className="p-4 md:p-6 lg:p-8">
//       <div className="space-y-6">
//         {/* Section 1 */}
//         <div className="w-full max-w-screen-lg mx-auto shadow-xl px-5 py-6 rounded-lg bg-white">
//           <div className="flex justify-between items-center">
//             <div className="lg:text-lg text-sm  font-semibold text-[#E65F2B]">
//               Project & Time Sheet Management
//             </div>
//             <button
//               onClick={openModal}
//               className="flex items-center lg:text-[16px]  text-white bg-[#E65F2B]  px-4 py-2 rounded-md gap-2"
//             >
//               <FiPlusCircle className="text-xl" />
//               Add
//             </button>
//           </div>
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="lg:text-md text-sm">
//                 Track Employee Working Hours For Each Day.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Company Timesheets And Timesheet Approvals.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Missing Timesheets And Month Wise Time Report Of Each Employee.
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Section 2 */}
//         <div className="w-full max-w-screen-lg mx-auto shadow-xl px-5 py-6 rounded-lg bg-white">
//           <div className="flex justify-between items-center">
//             <div className="lg:text-lg  text-sm font-semibold text-[#E65F2B]">
//               Time Clock Web & Mobile App
//             </div>
//             <button
//               onClick={openModal}
//               className="flex items-center text-[16px] text-white bg-[#E65F2B]  px-4 py-2 rounded-md gap-2"
//             >
//               <FiPlusCircle className="text-xl" />
//               Add
//             </button>
//           </div>
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="lg:text-md  text-sm">
//                 Track Employee Clock In And Clock Out Timings For Each Day.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Manual Timeclock And Correction Requests.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Day Wise Missing Timeclock Report For Each Employee.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Timeclock Approvals Based On Orgchart.
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Section 3 */}
//         <div className="w-full max-w-screen-lg mx-auto  px-5 py-6 rounded-lg bg-white">
//           <div className="flex justify-between items-center">
//             <div className="text-lg font-semibold text-[#E65F2B]">
//               Leave Management
//             </div>
//             <button
//               onClick={openModal}
//               className="flex items-center text-[16px] text-white bg-[#E65F2B]  px-4 py-2 rounded-md gap-2"
//             >
//               <FiPlusCircle className="text-xl" />
//               Add
//             </button>
//           </div>
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Add And Track Employee Leave Requests.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Manual Leave Request Approvals Based On Orgchart.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Configure Leave Policy For The Employees.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Month Wise Leave Reports And Employee Leave Balance Tracking.
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Section 4 */}
//         <div className="w-full max-w-screen-lg mx-auto px-5 py-6 rounded-lg bg-white">
//           <div className="flex justify-between items-center">
//             <div className="lg:text-lg  text-sm font-semibold text-[#E65F2B]">
//               Expense Management
//             </div>
//             <button
//               onClick={openModal}
//               className="flex items-center text-[16px] text-white bg-[#E65F2B]  px-4 py-2 rounded-md gap-2"
//             >
//               <FiPlusCircle className="text-xl" />
//               Add
//             </button>
//           </div>
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">Track And Manage Employee Expenses.</div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Set Expense Policy For The Employees.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Expense Approvals And Schedule Payments Through Payroll Or
//                 Manually.
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Section 5 */}
//         <div className="w-full max-w-screen-lg mx-auto shadow-xl px-5 py-6 rounded-lg bg-white">
//           <div className="flex justify-between items-center">
//             <div className="lg:text-lg text-sm font-semibold text-[#E65F2B]">
//               Consultant Management
//             </div>
//             <button
//               onClick={openModal}
//               className="flex items-center text-[16px] text-white bg-[#E65F2B]  px-4 py-2 rounded-md gap-2"
//             >
//               <FiPlusCircle className="text-xl" />
//               Add
//             </button>
//           </div>
//           <div className="flex flex-col gap-3 mt-4">
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Consultant Can Be An Individual Or Company.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Track And Manage Consultant Hours And Expenses.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Consultant Report On Hours Worked And Expenses.
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <BsCheckSquare  className="text-[#E65F2B] text-lg" />
//               <div className="text-md">
//                 Consultant Payment Can Be Done Through Payroll.
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {modalStatus && (
//         <div className="fixed inset-0 flex items-center text-sm lg:text:lg bg-gray-800 justify-center z-50  bg-opacity-50 font-normal">
//           <div className="relative flex flex-col w-auto h-96 m-4 bg-white p-4 rounded-md overflow-y-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-[#e65f2b] sm:w-[90%] sm:h-[90%] md:w-[80%] md:h-[80%]">
//             <button
//               className="absolute top-10 right-10 text-[28px] text-[#E65F2B] sm:top-2 sm:right-2"
//               onClick={closeModal}
//             >
//               <RxCross2 />
//             </button>
//             <div className="w-auto  flex flex-col ">
//               <div className="w-full  gap-4 overflow-y-auto ">
//                 <div className="flex flex-col w-auto p-4  h-auto  ">
//                   <h3 className="text-xl text-[#E65F2B] font-semibold mb-4">
//                     Add Employees
//                   </h3>
//                   <div className="flex flex-col gap-3 mt-4 mb-6 ml-4 text-[#E65F2B]">
//                     {[
//                       "Project & Time Sheet Management? (₹5/emp/mo)",
//                       "Time clock web & Mobile App? (₹5/emp/mo)",
//                       "Leave payment? (₹5/emp/mo)",
//                       "Consultant Management? (₹5/emp/mo)",
//                     ].map((text, index) => (
//                       <div key={index} className="flex items-center gap-3">
//                         <BsCheckSquare  className="text-[#E65F2B] text-md" />
//                         <div className="text-[16px]">{text}</div>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="flex justify-between mx-4 border-b pb-4 border-[#E65F2B] text-[#E65F2B]">
//                     <h3>Total Employees</h3>
//                     <div>10</div>
//                   </div>
//                   <div className="flex justify-between items-center mx-4 border-b  border-[#E65F2B] text-[#E65F2B]">
//                     <h3>Subscription Type</h3>
//                     <div className="flex gap-x-2 py-2">
//                       <button className="bg-[#E65F2B]  text-white text-[15px] px-4 rounded-md">
//                         Monthly
//                       </button>
//                       <button className="border border-t-[#E65F2B] border-b-[#FFC252] border-x-[#E65F2B] text-[#E65F2B] text-[15px] px-5 rounded-md">
//                         Yearly
//                       </button>
//                     </div>
//                   </div>
//                   <div className="flex justify-between  text-sm mx-4 pb-4 text-[#E65F2B]">
//                     <h3>Total Addons (₹15.00/emp/mo)</h3>
//                     <div>10 x ₹15.00</div>
//                   </div>
//                 </div>

//                 <div className="flex flex-col w-auto  h-auto bg-white p-4">
//                   <h3 className="text-xl text-[#E65F2B] font-semibold mb-4">
//                     To Be Paid Now
//                   </h3>
//                   <div className="flex flex-col gap-3 mt-4 mb-6 ml-4 text-[#E65F2B]">
//                     {[
//                       ["Net New Employees", "10"],
//                       ["Period From", "10"],
//                       ["Period To", "10"],
//                       ["Prorated for", "10"],
//                       ["Base Price (0 x ₹15.00 prorated)", "₹15.00"],
//                       ["Addons (0 x ₹0.00 prorated)", "0 x ₹0.00"],
//                       ["IGST (@18%)", "0 x ₹0.00"],
//                       ["Redeem Credits (Available: ₹0.00)", "₹0.00"],
//                     ].map(([label, value], index) => (
//                       <div
//                         key={index}
//                         className="flex justify-between mx-4 border-b pb-4 border-[#E65F2B] text-[#E65F2B]"
//                       >
//                         <div>{label}</div>
//                         <div>{value}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="w-auto h-auto  p-4 ">
//                   <h3 className="text-xl text-[#E65F2B] font-semibold mb-4">
//                     Next Bill
//                   </h3>
//                   <div className="flex flex-col gap-3 mt-4 mb-6 ml-4 text-[#E65F2B]">
//                     {[
//                       ["Next Bill Date", "10"],
//                       ["Subscription Type", "10"],
//                       ["Total Employees", "10"],
//                       ["Total Base Price (10 x ₹15.00/mo)", "10"],
//                       ["Base Price (₹15.00/emp/mo)", "0 x ₹15.00"],
//                       ["Total Addons (₹0.00/emp/mo)", "0 x ₹0.00"],
//                     ].map(([label, value], index) => (
//                       <div
//                         key={index}
//                         className="flex justify-between mx-4 border-b pb-4 border-[#E65F2B] text-[#E65F2B]"
//                       >
//                         <div>{label}</div>
//                         <div>{value}</div>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="flex justify-end mb-4">
//                     <button
//                       className="bg-[#E65F2B]  text-white py-2 px-4 rounded-md"
//                       onClick={closeModal}
//                     >
//                       Go to payment
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageAddons;








// // src/admin/options/accountdetailes/ManageAddons.jsx
// import React, { useEffect, useState } from "react";
// import { FiPlusCircle } from "react-icons/fi";
// import { BsCheckSquare } from "react-icons/bs";
// import { FiX } from "react-icons/fi";
// import { FaClock, FaCalendarAlt, FaReceipt, FaUserTie, FaProjectDiagram } from "react-icons/fa";

// const ADDONS = [
//   {
//     title: "Project & Time Sheet Management",
//     Icon: FaProjectDiagram,
//     features: [
//       "Track employee working hours for each day.",
//       "Company timesheets and timesheet approvals.",
//       "Missing timesheets and month-wise time report of each employee.",
//     ],
//   },
//   {
//     title: "Time Clock Web & Mobile App",
//     Icon: FaClock,
//     features: [
//       "Track employee clock-in and clock-out timings for each day.",
//       "Manual timeclock and correction requests.",
//       "Day-wise missing timeclock report for each employee.",
//       "Timeclock approvals based on orgchart.",
//     ],
//   },
//   {
//     title: "Leave Management",
//     Icon: FaCalendarAlt,
//     features: [
//       "Add and track employee leave requests.",
//       "Manual leave request approvals based on orgchart.",
//       "Configure leave policy for the employees.",
//       "Month-wise leave reports and employee leave balance tracking.",
//     ],
//   },
//   {
//     title: "Expense Management",
//     Icon: FaReceipt,
//     features: [
//       "Track and manage employee expenses.",
//       "Set expense policy for the employees.",
//       "Expense approvals and schedule payments through payroll or manually.",
//     ],
//   },
//   {
//     title: "Consultant Management",
//     Icon: FaUserTie,
//     features: [
//       "Consultant can be an individual or company.",
//       "Track and manage consultant hours and expenses.",
//       "Consultant report on hours worked and expenses.",
//       "Consultant payment can be done through payroll.",
//     ],
//   },
// ];

// const MODAL_CHECKLIST = [
//   "Project & Time Sheet Management (₹5/emp/mo)",
//   "Time clock web & Mobile App (₹5/emp/mo)",
//   "Leave Management (₹5/emp/mo)",
//   "Consultant Management (₹5/emp/mo)",
// ];

// const TO_BE_PAID = [
//   ["Net New Employees", "10"],
//   ["Period From", "10"],
//   ["Period To", "10"],
//   ["Prorated for", "10"],
//   ["Base Price (0 × ₹15.00 prorated)", "₹15.00"],
//   ["Addons (0 × ₹0.00 prorated)", "0 × ₹0.00"],
//   ["IGST (@18%)", "0 × ₹0.00"],
//   ["Redeem Credits (Available: ₹0.00)", "₹0.00"],
// ];

// const NEXT_BILL = [
//   ["Next Bill Date", "10"],
//   ["Subscription Type", "Monthly"],
//   ["Total Employees", "10"],
//   ["Total Base Price (10 × ₹15.00/mo)", "₹150.00"],
//   ["Base Price (₹15.00/emp/mo)", "10 × ₹15.00"],
//   ["Total Addons (₹0.00/emp/mo)", "0 × ₹0.00"],
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const AddonCard = ({ title, Icon, features, onAdd }) => (
//   <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
//     <div className="flex items-start justify-between gap-3">
//       <div className="flex items-center gap-3">
//         <span
//           className="flex h-10 w-10 items-center justify-center rounded-xl"
//           style={{ backgroundColor: T.primarySoft, color: T.primary }}
//         >
//           <Icon className="text-base" aria-hidden="true" />
//         </span>
//         <h3 className="text-sm font-bold text-slate-900 sm:text-base">
//           {title}
//         </h3>
//       </div>
//       <button
//         type="button"
//         onClick={onAdd}
//         className="flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//         style={{ background: T.gradient }}
//       >
//         <FiPlusCircle className="text-sm" />
//         Add
//       </button>
//     </div>
//     <ul className="mt-4 space-y-2.5">
//       {features.map((f, i) => (
//         <li key={i} className="flex items-start gap-2.5 text-[13px] text-slate-600">
//           <BsCheckSquare
//             className="mt-0.5 shrink-0 text-sm"
//             style={{ color: T.primary }}
//             aria-hidden="true"
//           />
//           <span>{f}</span>
//         </li>
//       ))}
//     </ul>
//   </div>
// );

// const Row = ({ label, value, highlight }) => (
//   <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-2.5 text-[13px] last:border-0">
//     <span className="text-slate-600">{label}</span>
//     <span
//       className={`font-semibold ${
//         highlight ? "text-[var(--primary)]" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </span>
//   </div>
// );

// const ManageAddons = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [billingCycle, setBillingCycle] = useState("Monthly");

//   useEffect(() => {
//     if (!isModalOpen) return;
//     const onKey = (e) => e.key === "Escape" && setIsModalOpen(false);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [isModalOpen]);

//   return (
//     <div className="flex flex-col gap-4">
//       {ADDONS.map((a) => (
//         <AddonCard
//           key={a.title}
//           {...a}
//           onAdd={() => setIsModalOpen(true)}
//         />
//       ))}

//       {isModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="addons-modal-title"
//           onMouseDown={(e) =>
//             e.target === e.currentTarget && setIsModalOpen(false)
//           }
//         >
//           <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
//             {/* Header */}
//             <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//               <div>
//                 <h3
//                   id="addons-modal-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   Manage Addons
//                 </h3>
//                 <p className="text-xs text-slate-500">
//                   Select addons and review pricing.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 aria-label="Close"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="flex-1 overflow-y-auto px-5 py-4">
//               {/* Add Employees */}
//               <section>
//                 <h4 className="mb-3 text-sm font-bold text-slate-900">
//                   Add Employees
//                 </h4>
//                 <ul className="space-y-2.5">
//                   {MODAL_CHECKLIST.map((t) => (
//                     <li
//                       key={t}
//                       className="flex items-center gap-2.5 text-[13px] text-slate-700"
//                     >
//                       <BsCheckSquare
//                         className="shrink-0 text-sm"
//                         style={{ color: T.primary }}
//                       />
//                       {t}
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="mt-4 space-y-2.5">
//                   <div className="flex justify-between border-b border-slate-100 py-2.5 text-[13px]">
//                     <span className="text-slate-600">Total Employees</span>
//                     <span className="font-semibold text-slate-900">10</span>
//                   </div>

//                   <div className="flex items-center justify-between border-b border-slate-100 py-2.5 text-[13px]">
//                     <span className="text-slate-600">Subscription Type</span>
//                     <div className="flex gap-1.5">
//                       {["Monthly", "Yearly"].map((c) => (
//                         <button
//                           key={c}
//                           type="button"
//                           onClick={() => setBillingCycle(c)}
//                           className="rounded-md px-3 py-1 text-xs font-semibold transition"
//                           style={
//                             billingCycle === c
//                               ? { background: T.gradient, color: "#fff" }
//                               : {
//                                   color: T.primary,
//                                   border: `1px solid ${T.primary}`,
//                                 }
//                           }
//                         >
//                           {c}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="flex justify-between border-b border-slate-100 py-2.5 text-[13px]">
//                     <span className="text-slate-600">
//                       Total Addons (₹15.00/emp/mo)
//                     </span>
//                     <span className="font-semibold text-slate-900">
//                       10 × ₹15.00
//                     </span>
//                   </div>
//                 </div>
//               </section>

//               {/* To Be Paid Now */}
//               <section className="mt-6">
//                 <h4 className="mb-2 text-sm font-bold text-slate-900">
//                   To Be Paid Now
//                 </h4>
//                 {TO_BE_PAID.map(([label, value]) => (
//                   <Row key={label} label={label} value={value} />
//                 ))}
//               </section>

//               {/* Next Bill */}
//               <section className="mt-6">
//                 <h4 className="mb-2 text-sm font-bold text-slate-900">
//                   Next Bill
//                 </h4>
//                 {NEXT_BILL.map(([label, value]) => (
//                   <Row
//                     key={label}
//                     label={label}
//                     value={label === "Subscription Type" ? billingCycle : value}
//                   />
//                 ))}
//               </section>
//             </div>

//             {/* Footer */}
//             <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
//                 style={{ background: T.gradient }}
//               >
//                 Go to payment
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageAddons;




// // src/admin/options/accountdetailes/ManageAddons.jsx
// import React, { useEffect, useState } from "react";
// import { FiPlusCircle, FiX } from "react-icons/fi";
// import { BsCheckSquare } from "react-icons/bs";
// import {
//   FaClock,
//   FaCalendarAlt,
//   FaReceipt,
//   FaUserTie,
//   FaProjectDiagram,
// } from "react-icons/fa";

// const ADDONS = [
//   {
//     title: "Project & Time Sheet Management",
//     Icon: FaProjectDiagram,
//     features: [
//       "Track employee working hours for each day.",
//       "Company timesheets and timesheet approvals.",
//       "Missing timesheets and month-wise time report of each employee.",
//     ],
//   },
//   {
//     title: "Time Clock Web & Mobile App",
//     Icon: FaClock,
//     features: [
//       "Track clock-in / clock-out timings for each day.",
//       "Manual timeclock and correction requests.",
//       "Day-wise missing timeclock report for each employee.",
//       "Timeclock approvals based on orgchart.",
//     ],
//   },
//   {
//     title: "Leave Management",
//     Icon: FaCalendarAlt,
//     features: [
//       "Add and track employee leave requests.",
//       "Manual leave request approvals based on orgchart.",
//       "Configure leave policy for the employees.",
//       "Month-wise leave reports and employee leave balance tracking.",
//     ],
//   },
//   {
//     title: "Expense Management",
//     Icon: FaReceipt,
//     features: [
//       "Track and manage employee expenses.",
//       "Set expense policy for the employees.",
//       "Approvals and scheduled payments through payroll or manually.",
//     ],
//   },
//   {
//     title: "Consultant Management",
//     Icon: FaUserTie,
//     features: [
//       "Consultant can be an individual or a company.",
//       "Track and manage consultant hours and expenses.",
//       "Consultant reports on hours worked and expenses.",
//       "Payments can be done through payroll.",
//     ],
//   },
// ];

// const MODAL_CHECKLIST = [
//   "Project & Time Sheet Management (₹5/emp/mo)",
//   "Time Clock Web & Mobile App (₹5/emp/mo)",
//   "Leave Management (₹5/emp/mo)",
//   "Consultant Management (₹5/emp/mo)",
// ];

// const TO_BE_PAID = [
//   ["Net new employees", "10"],
//   ["Period from", "10"],
//   ["Period to", "10"],
//   ["Prorated for", "10"],
//   ["Base price (0 × ₹15.00 prorated)", "₹15.00"],
//   ["Addons (0 × ₹0.00 prorated)", "0 × ₹0.00"],
//   ["IGST (@18%)", "0 × ₹0.00"],
//   ["Redeem credits (available: ₹0.00)", "₹0.00"],
// ];

// const NEXT_BILL = [
//   ["Next bill date", "10"],
//   ["Subscription type", "Monthly"],
//   ["Total employees", "10"],
//   ["Total base price (10 × ₹15.00/mo)", "₹150.00"],
//   ["Base price (₹15.00/emp/mo)", "10 × ₹15.00"],
//   ["Total addons (₹0.00/emp/mo)", "0 × ₹0.00"],
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const AddonCard = ({ title, Icon, features, onAdd }) => (
//   <div className="group flex flex-col rounded-2xl bg-white p-5 ring-1 ring-slate-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.18)]">
//     <div className="flex items-start justify-between gap-3">
//       <div className="flex items-center gap-3">
//         <span
//           className="flex h-10 w-10 items-center justify-center rounded-xl"
//           style={{ backgroundColor: T.primarySoft, color: T.primary }}
//         >
//           <Icon className="text-base" aria-hidden="true" />
//         </span>
//         <h3 className="text-[15px] font-bold tracking-tight text-slate-900">
//           {title}
//         </h3>
//       </div>
//       <button
//         type="button"
//         onClick={onAdd}
//         className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold text-white transition-all hover:brightness-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//         style={{ background: T.gradient }}
//       >
//         <FiPlusCircle className="text-sm" />
//         Add
//       </button>
//     </div>
//     <ul className="mt-4 space-y-2">
//       {features.map((f, i) => (
//         <li
//           key={i}
//           className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-600"
//         >
//           <BsCheckSquare
//             className="mt-[3px] shrink-0 text-[13px]"
//             style={{ color: T.primary }}
//             aria-hidden="true"
//           />
//           <span>{f}</span>
//         </li>
//       ))}
//     </ul>
//   </div>
// );

// const Row = ({ label, value, highlight }) => (
//   <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-2.5 text-[13px] last:border-0">
//     <span className="text-slate-600">{label}</span>
//     <span
//       className={`font-semibold ${
//         highlight ? "text-[var(--primary)]" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </span>
//   </div>
// );

// const ManageAddons = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [billingCycle, setBillingCycle] = useState("Monthly");

//   useEffect(() => {
//     if (!isModalOpen) return;
//     const onKey = (e) => e.key === "Escape" && setIsModalOpen(false);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [isModalOpen]);

//   return (
//     <div className="space-y-4">
//       <div>
//         <h2 className="text-[15px] font-bold text-slate-900">Manage Addons</h2>
//         <p className="text-xs text-slate-500">
//           Extend your subscription with optional capabilities.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
//         {ADDONS.map((a) => (
//           <AddonCard key={a.title} {...a} onAdd={() => setIsModalOpen(true)} />
//         ))}
//       </div>

//       {isModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="addons-modal-title"
//           onMouseDown={(e) =>
//             e.target === e.currentTarget && setIsModalOpen(false)
//           }
//         >
//           <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//               <div>
//                 <h3
//                   id="addons-modal-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   Manage Addons
//                 </h3>
//                 <p className="text-xs text-slate-500">
//                   Review pricing before you continue.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 aria-label="Close"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto px-5 py-4">
//               <section>
//                 <h4 className="mb-3 text-[13px] font-bold uppercase tracking-wider text-slate-500">
//                   Add employees
//                 </h4>
//                 <ul className="space-y-2">
//                   {MODAL_CHECKLIST.map((t) => (
//                     <li
//                       key={t}
//                       className="flex items-center gap-2.5 text-[13px] text-slate-700"
//                     >
//                       <BsCheckSquare
//                         className="shrink-0 text-[13px]"
//                         style={{ color: T.primary }}
//                       />
//                       {t}
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="mt-4">
//                   <Row label="Total employees" value="10" />
//                   <div className="flex items-center justify-between border-b border-slate-100 py-2.5 text-[13px]">
//                     <span className="text-slate-600">Subscription type</span>
//                     <div className="flex gap-1 rounded-full bg-slate-100 p-0.5">
//                       {["Monthly", "Yearly"].map((c) => (
//                         <button
//                           key={c}
//                           type="button"
//                           onClick={() => setBillingCycle(c)}
//                           className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition ${
//                             billingCycle === c
//                               ? "bg-white text-slate-900 shadow-sm"
//                               : "text-slate-500 hover:text-slate-700"
//                           }`}
//                         >
//                           {c}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                   <Row
//                     label="Total addons (₹15.00/emp/mo)"
//                     value="10 × ₹15.00"
//                   />
//                 </div>
//               </section>

//               <section className="mt-6">
//                 <h4 className="mb-2 text-[13px] font-bold uppercase tracking-wider text-slate-500">
//                   To be paid now
//                 </h4>
//                 {TO_BE_PAID.map(([l, v]) => (
//                   <Row key={l} label={l} value={v} />
//                 ))}
//               </section>

//               <section className="mt-6">
//                 <h4 className="mb-2 text-[13px] font-bold uppercase tracking-wider text-slate-500">
//                   Next bill
//                 </h4>
//                 {NEXT_BILL.map(([l, v]) => (
//                   <Row
//                     key={l}
//                     label={l}
//                     value={l === "Subscription type" ? billingCycle : v}
//                     highlight={l === "Total base price (10 × ₹15.00/mo)"}
//                   />
//                 ))}
//               </section>
//             </div>

//             <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
//                 style={{ background: T.gradient }}
//               >
//                 Go to payment
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageAddons;









// // src/admin/options/accountdetailes/ManageAddons.jsx
// import React, { useEffect, useState } from "react";
// import { FiX } from "react-icons/fi";
// import { BsCheckSquare, BsSquare } from "react-icons/bs";
// import { toast } from "react-toastify";
// import { platformAPI, paymentsAPI } from "../../../services/api";

// const AVAILABLE_SERVICES = [
//   { code: "payroll", title: "Payroll Management", price: 499, description: "Run payroll, payslips, and settlements." },
//   { code: "hiring", title: "Hiring & Recruitment", price: 299, description: "Job openings, applications, and interviews." },
//   { code: "projects", title: "Project Management", price: 199, description: "Projects, tasks, and client portals." },
//   { code: "attendance", title: "Time Clock & Shifts", price: 199, description: "Clock-in/out, shifts, and anomaly tracking." },
//   { code: "social", title: "Social & Chat", price: 99, description: "Company posts, chat, and events." },
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   gradient: "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const ManageAddons = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedServices, setSelectedServices] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [basePlanId, setBasePlanId] = useState(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await platformAPI.getMySubscription();
//         if (data?.data?.plan_id) {
//           setBasePlanId(data.data.plan_id);
//           setSelectedServices(data.data.selected_services || []);
//         }
//       } catch (err) {
//         console.error("Failed to load subscription", err);
//       }
//     })();
//   }, []);

//   const toggleService = (code) => {
//     setSelectedServices(prev => 
//       prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
//     );
//   };

//   const handleCheckout = async () => {
//     if (!basePlanId) return toast.error("No active base plan found. Please contact support.");
//     setLoading(true);

//     try {
//       const { data } = await paymentsAPI.createOrder({
//         plan_id: basePlanId,
//         selected_services: selectedServices
//       });

//       const script = document.createElement("script");
//       script.src = "https://checkout.razorpay.com/v1/checkout.js";
//       script.onload = () => {
//         const options = {
//           key: data.key_id,
//           amount: data.amount,
//           currency: data.currency,
//           name: "HRMS Subscription",
//           description: "Add-on Services",
//           order_id: data.order_id,
//           handler: async (response) => {
//             try {
//               await paymentsAPI.verify({
//                 razorpay_order_id: response.razorpay_order_id,
//                 razorpay_payment_id: response.razorpay_payment_id,
//                 razorpay_signature: response.razorpay_signature,
//               });
//               toast.success("Payment successful! Services activated.");
//               setIsModalOpen(false);
//               window.location.reload();
//             } catch (err) {
//               toast.error("Payment verification failed.");
//             }
//           },
//           theme: { color: "#E65F2B" },
//           modal: { ondismiss: () => setLoading(false) }
//         };
//         const rzp = new window.Razorpay(options);
//         rzp.open();
//       };
//       document.body.appendChild(script);
//     } catch (err) {
//       toast.error("Failed to initiate payment");
//       setLoading(false);
//     }
//   };

//   const totalPrice = selectedServices.reduce((sum, code) => {
//     const svc = AVAILABLE_SERVICES.find(s => s.code === code);
//     return sum + (svc?.price || 0);
//   }, 0);

//   return (
//     <div className="space-y-4">
//       <div>
//         <h2 className="text-[15px] font-bold text-slate-900">Manage Addons</h2>
//         <p className="text-xs text-slate-500">Extend your subscription with optional capabilities.</p>
//       </div>

//       <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
//         {AVAILABLE_SERVICES.map((svc) => (
//           <div key={svc.code} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/70 hover:shadow-lg transition-all">
//             <h3 className="text-[15px] font-bold text-slate-900">{svc.title}</h3>
//             <p className="text-xs text-slate-500 mt-1">{svc.description}</p>
//             <div className="mt-4 flex items-center justify-between">
//               <span className="text-lg font-extrabold text-slate-900">₹{svc.price}<span className="text-xs font-medium text-slate-500">/mo</span></span>
//               <button
//                 onClick={() => { setSelectedServices([svc.code]); setIsModalOpen(true); }}
//                 className="rounded-lg px-3 py-1.5 text-xs font-bold text-white"
//                 style={{ background: T.gradient }}
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md">
//           <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b p-5 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-900">Select Services to Activate</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><FiX size={20} /></button>
//             </div>

//             <div className="flex-1 overflow-y-auto p-5 space-y-3">
//               {AVAILABLE_SERVICES.map((svc) => {
//                 const isSelected = selectedServices.includes(svc.code);
//                 return (
//                   <div 
//                     key={svc.code} 
//                     onClick={() => toggleService(svc.code)}
//                     className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${isSelected ? 'border-primary bg-primary/5' : 'hover:bg-slate-50 border-slate-200'}`}
//                   >
//                     <div className="flex items-center gap-3">
//                       {isSelected ? <BsCheckSquare className="text-primary text-xl" /> : <BsSquare className="text-slate-400 text-xl" />}
//                       <div>
//                         <p className="font-semibold text-slate-800">{svc.title}</p>
//                         <p className="text-xs text-slate-500">{svc.description}</p>
//                       </div>
//                     </div>
//                     <span className="font-bold text-slate-700">₹{svc.price}/mo</span>
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="border-t p-5 bg-slate-50 flex items-center justify-between">
//               <div>
//                 <p className="text-xs font-semibold uppercase text-slate-500">Total Monthly</p>
//                 <p className="text-2xl font-extrabold text-slate-900">₹{totalPrice}</p>
//               </div>
//               <button 
//                 onClick={handleCheckout} 
//                 disabled={loading || selectedServices.length === 0}
//                 className="px-6 py-3 bg-primary text-white font-bold rounded-xl disabled:opacity-50 transition-transform active:scale-95"
//                 style={{ background: T.gradient }}
//               >
//                 {loading ? "Processing..." : "Proceed to Payment"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageAddons;








// src/admin/options/accountdetailes/ManageAddons.jsx
import React, { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { BsCheckSquare, BsSquare } from "react-icons/bs";
import { toast } from "react-toastify";
import { platformAPI, paymentsAPI } from "../../../services/api";

const AVAILABLE_SERVICES = [
  { code: "payroll",    title: "Payroll Management",   price: 499, description: "Run payroll, payslips, and settlements." },
  { code: "hiring",     title: "Hiring & Recruitment", price: 299, description: "Job openings, applications, and interviews." },
  { code: "projects",   title: "Project Management",   price: 199, description: "Projects, tasks, and client portals." },
  { code: "attendance", title: "Time Clock & Shifts",  price: 199, description: "Clock-in/out, shifts, and anomaly tracking." },
  { code: "social",     title: "Social & Chat",        price:  99, description: "Company posts, chat, and events." },
];

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  gradient: "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const ManageAddons = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [basePlanId, setBasePlanId] = useState(null);
  const [serverTotal, setServerTotal] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await platformAPI.getMySubscription();
        if (data?.data?.plan_id) {
          setBasePlanId(data.data.plan_id);
          setSelectedServices(data.data.selected_services || []);
        }
      } catch (err) {
        console.error("Failed to load subscription", err);
      }
    })();
  }, []);

  useEffect(() => {
    if (!basePlanId || !isModalOpen) return;
    let cancelled = false;
    (async () => {
      try {
        const { data } = await paymentsAPI.preview({
          plan_id: basePlanId,
          selected_services: selectedServices,
        });
        if (!cancelled) setServerTotal(data?.quote?.total ?? 0);
      } catch {
        if (!cancelled) setServerTotal(null);
      }
    })();
    return () => { cancelled = true; };
  }, [basePlanId, selectedServices, isModalOpen]);

  const toggleService = (code) => {
    setSelectedServices((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleCheckout = async () => {
    if (!basePlanId) return toast.error("No active base plan found.");
    if (selectedServices.length === 0) return toast.error("Select at least one service.");
    setLoading(true);
    try {
      const { data: preview } = await paymentsAPI.preview({
        plan_id: basePlanId,
        selected_services: selectedServices,
      });
      const amount = preview?.quote?.total ?? 0;
      if (amount <= 0) { toast.error("Nothing to charge."); setLoading(false); return; }

      const { data } = await paymentsAPI.createOrder({
        plan_id: basePlanId,
        selected_services: selectedServices,
      });

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        const options = {
          key: data.key_id,
          amount: data.amount,
          currency: data.currency,
          name: "HRMS Subscription",
          description: "Plan + Add-on Services",
          order_id: data.order_id,
          handler: async (response) => {
            try {
              await paymentsAPI.verify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });
              toast.success("Payment successful! Plan updated.");
              setIsModalOpen(false);
              window.location.reload();
            } catch (err) {
              toast.error(err?.response?.data?.detail || "Payment verification failed.");
            }
          },
          theme: { color: "#E65F2B" },
          modal: { ondismiss: () => setLoading(false) },
        };
        new window.Razorpay(options).open();
      };
      document.body.appendChild(script);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to initiate payment");
      setLoading(false);
    }
  };

  const clientTotal = selectedServices.reduce((sum, code) => {
    const svc = AVAILABLE_SERVICES.find((s) => s.code === code);
    return sum + (svc?.price || 0);
  }, 0);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[15px] font-bold text-slate-900">Manage Addons</h2>
        <p className="text-xs text-slate-500">Extend your subscription with optional capabilities.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AVAILABLE_SERVICES.map((svc) => (
          <div key={svc.code} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/70 hover:shadow-lg transition-all">
            <h3 className="text-[15px] font-bold text-slate-900">{svc.title}</h3>
            <p className="text-xs text-slate-500 mt-1">{svc.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-extrabold text-slate-900">
                ₹{svc.price}<span className="text-xs font-medium text-slate-500">/mo</span>
              </span>
              <button
                onClick={() => { setSelectedServices([svc.code]); setIsModalOpen(true); }}
                className="rounded-lg px-3 py-1.5 text-xs font-bold text-white"
                style={{ background: T.gradient }}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b p-5 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-900">Select Services to Activate</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <FiX size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {AVAILABLE_SERVICES.map((svc) => {
                const isSelected = selectedServices.includes(svc.code);
                return (
                  <div
                    key={svc.code}
                    onClick={() => toggleService(svc.code)}
                    className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${
                      isSelected ? "border-primary bg-primary/5" : "hover:bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isSelected
                        ? <BsCheckSquare className="text-primary text-xl" />
                        : <BsSquare className="text-slate-400 text-xl" />}
                      <div>
                        <p className="font-semibold text-slate-800">{svc.title}</p>
                        <p className="text-xs text-slate-500">{svc.description}</p>
                      </div>
                    </div>
                    <span className="font-bold text-slate-700">₹{svc.price}/mo</span>
                  </div>
                );
              })}
            </div>

            <div className="border-t p-5 bg-slate-50 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Total Monthly</p>
                <p className="text-2xl font-extrabold text-slate-900">
                  ₹{serverTotal ?? clientTotal}
                </p>
                {serverTotal != null && serverTotal !== clientTotal && (
                  <p className="text-[10px] text-slate-400">(includes per-seat charges)</p>
                )}
              </div>
              <button
                onClick={handleCheckout}
                disabled={loading || selectedServices.length === 0}
                className="px-6 py-3 bg-primary text-white font-bold rounded-xl disabled:opacity-50 transition-transform active:scale-95"
                style={{ background: T.gradient }}
              >
                {loading ? "Processing..." : "Proceed to Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAddons;