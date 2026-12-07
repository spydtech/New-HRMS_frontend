// // import React, { useState } from "react";

// // function IDgeneration() {
// //   const [autoGenerate, setAutoGenerate] = useState(true);
// //   const [prefix, setPrefix] = useState("");
// //   const [employeeId, setEmployeeId] = useState("");
// //   const [suffix, setSuffix] = useState("");
// //   const [adminName, setAdminName] = useState("Mounika Ch"); // Admin name is set

// //   const handleAutoGenerateChange = () => {
// //     setAutoGenerate(true);
// //   };

// //   const handleManualEntryChange = () => {
// //     setAutoGenerate(false);
// //   };

// //   const handlePrefixChange = (e) => {
// //     setPrefix(e.target.value);
// //   };

// //   const handleEmployeeIdChange = (e) => {
// //     setEmployeeId(e.target.value);
// //   };

// //   const handleSuffixChange = (e) => {
// //     setSuffix(e.target.value);
// //   };

// //   const handleSave = () => {
// //     const combinedId = `${prefix}${employeeId}${suffix}`;
// //     const timestamp = new Date().toLocaleString();

// //     const newEntry = {
// //       prefix,
// //       employeeId,
// //       suffix,
// //       combinedId,
// //       adminName,
// //       timestamp,
// //     };

// //     // Retrieve existing IDs from localStorage
// //     const existingIds =
// //       JSON.parse(localStorage.getItem("generatedEmployeeIDs")) || [];

// //     // Add the new entry to the existing IDs
// //     const updatedIds = [...existingIds, newEntry];

// //     // Store the updated array back to localStorage
// //     localStorage.setItem("generatedEmployeeIDs", JSON.stringify(updatedIds));

// //     // Clear input fields
// //     setPrefix("");
// //     setEmployeeId("");
// //     setSuffix("");
// //   };

// //   return (
// //     <>
// //       <div className="ml-4 p-2 lg:ml-20">
// //         <div className="text-[#e65f2b] text-start space-y-3 p-2 lg:pl-20">
// //           <p className="flex text-wrap">
// //             Your Employee ID is set on auto-generate mode to save your time.
// //           </p>
// //           <p className="text-wrap">Are you sure about changing this setting?</p>
// //         </div>

// //         <div className="text-[#e65f2b] mt-4 space-y-4 p-4 lg:pl-20">
// //           <div className="flex items-start">
// //             <input
// //               type="radio"
// //               id="autoGenerate"
// //               name="idMode"
// //               value="auto"
// //               checked={autoGenerate}
// //               onChange={handleAutoGenerateChange}
// //             />
// //             <label htmlFor="autoGenerate" className="ml-2 text-wrap w-full">
// //               Continue auto-generating Employee ID
// //             </label>
// //           </div>

// //           <div className="flex items-start">
// //             <input
// //               type="radio"
// //               id="manualEntry"
// //               name="idMode"
// //               value="manual"
// //               checked={!autoGenerate}
// //               onChange={handleManualEntryChange}
// //             />
// //             <label htmlFor="manualEntry" className="ml-2 text-wrap w-full">
// //               I will add them manually each time
// //             </label>
// //           </div>
// //         </div>

// //         {autoGenerate && (
// //           <div className="text-[#e65f2b] mt-6 space-y-4 lg:pl-20">
// //             <div className="flex flex-col gap-y-4 lg:flex-row lg:gap-x-2">
// //               <div className="w-full lg:w-auto">
// //                 <label className="w-32 pb-1 block break-words" htmlFor="prefix">
// //                   Prefix:
// //                 </label>
// //                 <input
// //                   type="text"
// //                   id="prefix"
// //                   value={prefix}
// //                   onChange={handlePrefixChange}
// //                   className="border rounded-lg border-[#e65f2b] outline-[#e65f2b] p-2 w-full"
// //                 />
// //               </div>

// //               <div className="w-full lg:w-auto">
// //                 <label
// //                   className="w-32 pb-1 block break-words"
// //                   htmlFor="employeeId"
// //                 >
// //                   Employee ID:
// //                 </label>
// //                 <input
// //                   type="text"
// //                   id="employeeId"
// //                   value={employeeId}
// //                   onChange={handleEmployeeIdChange}
// //                   className="border rounded-lg border-[#e65f2b] outline-[#e65f2b] p-2 w-full"
// //                 />
// //               </div>

// //               <div className="w-full lg:w-auto">
// //                 <label className="w-32 pb-1 block break-words" htmlFor="suffix">
// //                   Suffix:
// //                 </label>
// //                 <input
// //                   type="text"
// //                   id="suffix"
// //                   value={suffix}
// //                   onChange={handleSuffixChange}
// //                   className="border rounded-lg border-[#e65f2b] outline-[#e65f2b] p-2 w-full"
// //                 />
// //               </div>
// //             </div>

// //             <div className="mt-4">
// //               <p className="text-[#e65f2b] break-words">
// //                 Preview: <strong>{`${prefix}${employeeId}${suffix}`}</strong>
// //               </p>
// //             </div>

// //             <button
// //               onClick={handleSave}
// //               className="bg-[#E65F2B] text-white px-4 py-2 rounded mt-4"
// //             >
// //               Save
// //             </button>
// //           </div>
// //         )}
// //       </div>
// //     </>
// //   );
// // }

// // export default IDgeneration;







// // src/admin/options/company_settings/employee/IDgeneration.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import {
//   AiOutlineIdcard,
//   AiOutlinePrinter,
//   AiOutlineUpload,
//   AiOutlineClose,
//   AiOutlineBgColors,
// } from "react-icons/ai";

// // Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   primaryBorder: "var(--primary-border, #fed7aa)",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const ID_CARD_TEMPLATES = [
//   {
//     id: "classic",
//     name: "Classic Corporate",
//     description: "Top gradient header with centered photo",
//   },
//   {
//     id: "modern",
//     name: "Modern Split",
//     description: "Vertical accent bar with clean details",
//   },
//   {
//     id: "minimal",
//     name: "Minimalist",
//     description: "Light surface with crisp accent border",
//   },
//   {
//     id: "executive",
//     name: "Executive Dark",
//     description: "Dark slate card with glowing accent",
//   },
// ];

// const COLOR_PRESETS = [
//   { name: "Sunset", primary: "#E65F2B", secondary: "#FFC252", text: "#FFFFFF" },
//   { name: "Indigo", primary: "#4F46E5", secondary: "#818CF8", text: "#FFFFFF" },
//   { name: "Emerald", primary: "#059669", secondary: "#34D399", text: "#FFFFFF" },
//   { name: "Rose", primary: "#E11D48", secondary: "#FB7185", text: "#FFFFFF" },
//   { name: "Slate", primary: "#0F172A", secondary: "#475569", text: "#FFFFFF" },
// ];

// function IDgeneration({ onActivityLogged }) {
//   const [autoGenerate, setAutoGenerate] = useState(true);
//   const [prefix, setPrefix] = useState("EMP");
//   const [employeeId, setEmployeeId] = useState("1001");
//   const [suffix, setSuffix] = useState("");
//   const [adminName] = useState("Mounika Ch");

//   // ID Card Template & Custom Colors
//   const [selectedTemplate, setSelectedTemplate] = useState("classic");
//   const [cardColors, setCardColors] = useState({
//     primary: "#E65F2B",
//     secondary: "#FFC252",
//     text: "#FFFFFF",
//   });

//   // Employee Card Details
//   const [cardDetails, setCardDetails] = useState({
//     companyName: "Acme Technologies",
//     employeeName: "Mounika Ch",
//     designation: "HR Administrator",
//     department: "Human Resources",
//     phone: "+91 98765 43210",
//     bloodGroup: "O+",
//     photoUrl: "",
//   });

//   // Toast
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState("");
//   const toastTimerRef = useRef(null);
//   const cardPreviewRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     };
//   }, []);

//   const triggerToast = (msg) => {
//     setToastMessage(msg);
//     setShowToast(true);
//     if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     toastTimerRef.current = setTimeout(() => setShowToast(false), 3000);
//   };

//   const combinedId = `${prefix}${employeeId}${suffix}` || "EMP1001";

//   const handleDetailChange = (e) => {
//     const { name, value } = e.target;
//     setCardDetails((prev) => ({ ...prev, [name]: value }));
//   };

//   const handlePhotoUpload = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = () => {
//       setCardDetails((prev) => ({
//         ...prev,
//         photoUrl: typeof reader.result === "string" ? reader.result : "",
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleColorChange = (key, value) => {
//     setCardColors((prev) => ({ ...prev, [key]: value }));
//   };

//   const handleSave = (e) => {
//     e?.preventDefault();
//     const timestamp = new Date().toLocaleString();
//     const templateObj = ID_CARD_TEMPLATES.find(
//       (t) => t.id === selectedTemplate
//     );

//     const newEntry = {
//       prefix,
//       employeeId,
//       suffix,
//       combinedId,
//       adminName,
//       timestamp,
//       templateId: selectedTemplate,
//       templateName: templateObj?.name || "Classic Corporate",
//       colors: cardColors,
//       employeeName: cardDetails.employeeName,
//       designation: cardDetails.designation,
//       department: cardDetails.department,
//       companyName: cardDetails.companyName,
//     };

//     try {
//       const existingIds =
//         JSON.parse(localStorage.getItem("generatedEmployeeIDs")) || [];
//       localStorage.setItem(
//         "generatedEmployeeIDs",
//         JSON.stringify([...existingIds, newEntry])
//       );
//     } catch {
//       /* ignore storage errors */
//     }

//     onActivityLogged?.();
//     triggerToast(`Saved ID settings & ${newEntry.templateName} card!`);
//   };

//   const handlePrintCard = () => {
//     if (!cardPreviewRef.current) return;
//     const printWin = window.open("", "_blank", "width=500,height=650");
//     if (!printWin) return;
//     printWin.document.write(`
//       <html>
//         <head>
//           <title>Employee ID Card - ${combinedId}</title>
//           <script src="https://cdn.tailwindcss.com"></script>
//         </head>
//         <body class="flex min-h-screen items-center justify-center bg-slate-100 p-6">
//           ${cardPreviewRef.current.outerHTML}
//           <script>setTimeout(() => { window.print(); }, 400);</script>
//         </body>
//       </html>
//     `);
//     printWin.document.close();
//   };

//   const initials = (cardDetails.employeeName || "E")
//     .split(" ")
//     .map((n) => n[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();

//   const headerGradient = `linear-gradient(135deg, ${cardColors.primary}, ${cardColors.secondary})`;

//   const renderIDCardPreview = () => {
//     if (selectedTemplate === "modern") {
//       return (
//         <div
//           ref={cardPreviewRef}
//           className="relative flex w-full max-w-[340px] overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200"
//         >
//           {/* Left vertical accent strip */}
//           <div
//             className="flex w-14 shrink-0 flex-col items-center justify-between py-5"
//             style={{ background: headerGradient, color: cardColors.text }}
//           >
//             <span className="rotate-180 text-[10px] font-bold uppercase tracking-[0.25em] [writing-mode:vertical-rl]">
//               {cardDetails.companyName || "COMPANY"}
//             </span>
//             <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[9px] font-bold">
//               ID
//             </span>
//           </div>

//           <div className="flex flex-1 flex-col justify-between p-5">
//             <div className="flex items-center gap-3">
//               {cardDetails.photoUrl ? (
//                 <img
//                   src={cardDetails.photoUrl}
//                   alt={cardDetails.employeeName}
//                   className="h-14 w-14 rounded-xl object-cover ring-2"
//                   style={{ borderColor: cardColors.primary }}
//                 />
//               ) : (
//                 <div
//                   className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-base font-bold"
//                   style={{ background: headerGradient, color: cardColors.text }}
//                 >
//                   {initials}
//                 </div>
//               )}
//               <div className="min-w-0">
//                 <h4 className="truncate text-sm font-bold text-slate-900">
//                   {cardDetails.employeeName || "Employee Name"}
//                 </h4>
//                 <p
//                   className="truncate text-xs font-semibold"
//                   style={{ color: cardColors.primary }}
//                 >
//                   {cardDetails.designation || "Designation"}
//                 </p>
//                 <p className="truncate text-[11px] text-slate-400">
//                   {cardDetails.department || "Department"}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
//               <div className="flex justify-between">
//                 <span className="text-slate-400">ID No</span>
//                 <span className="font-mono font-bold text-slate-900">
//                   {combinedId}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-slate-400">Phone</span>
//                 <span className="font-medium">{cardDetails.phone || "—"}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-slate-400">Blood Group</span>
//                 <span className="font-medium">
//                   {cardDetails.bloodGroup || "—"}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (selectedTemplate === "minimal") {
//       return (
//         <div
//           ref={cardPreviewRef}
//           className="w-full max-w-[300px] overflow-hidden rounded-2xl bg-white p-5 shadow-lg ring-1 ring-slate-200"
//           style={{ borderTop: `6px solid ${cardColors.primary}` }}
//         >
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
//               {cardDetails.companyName || "COMPANY"}
//             </span>
//             <span
//               className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
//               style={{
//                 backgroundColor: `${cardColors.primary}18`,
//                 color: cardColors.primary,
//               }}
//             >
//               {combinedId}
//             </span>
//           </div>

//           <div className="mt-5 flex flex-col items-center text-center">
//             {cardDetails.photoUrl ? (
//               <img
//                 src={cardDetails.photoUrl}
//                 alt={cardDetails.employeeName}
//                 className="h-20 w-20 rounded-full object-cover ring-4 ring-slate-100"
//               />
//             ) : (
//               <div
//                 className="flex h-20 w-20 items-center justify-center rounded-full text-xl font-bold ring-4 ring-slate-100"
//                 style={{ background: headerGradient, color: cardColors.text }}
//               >
//                 {initials}
//               </div>
//             )}
//             <h4 className="mt-3 text-base font-bold text-slate-900">
//               {cardDetails.employeeName || "Employee Name"}
//             </h4>
//             <p
//               className="text-xs font-semibold"
//               style={{ color: cardColors.primary }}
//             >
//               {cardDetails.designation || "Designation"}
//             </p>
//             <p className="text-[11px] text-slate-400">
//               {cardDetails.department || "Department"}
//             </p>
//           </div>

//           <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-[11px]">
//             <div>
//               <span className="block text-slate-400">Phone</span>
//               <span className="font-semibold text-slate-700">
//                 {cardDetails.phone || "—"}
//               </span>
//             </div>
//             <div className="text-right">
//               <span className="block text-slate-400">Blood Group</span>
//               <span className="font-semibold text-slate-700">
//                 {cardDetails.bloodGroup || "—"}
//               </span>
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (selectedTemplate === "executive") {
//       return (
//         <div
//           ref={cardPreviewRef}
//           className="w-full max-w-[300px] overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl ring-1 ring-slate-800"
//         >
//           <div className="h-2 w-full" style={{ background: headerGradient }} />
//           <div className="p-5">
//             <div className="flex items-center justify-between">
//               <span className="text-[11px] font-bold uppercase tracking-widest text-slate-300">
//                 {cardDetails.companyName || "COMPANY"}
//               </span>
//               <span
//                 className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold"
//                 style={{ background: headerGradient, color: cardColors.text }}
//               >
//                 {combinedId}
//               </span>
//             </div>

//             <div className="mt-5 flex items-center gap-3.5">
//               {cardDetails.photoUrl ? (
//                 <img
//                   src={cardDetails.photoUrl}
//                   alt={cardDetails.employeeName}
//                   className="h-16 w-16 rounded-2xl object-cover ring-2"
//                   style={{ borderColor: cardColors.secondary }}
//                 />
//               ) : (
//                 <div
//                   className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-lg font-bold"
//                   style={{ background: headerGradient, color: cardColors.text }}
//                 >
//                   {initials}
//                 </div>
//               )}
//               <div className="min-w-0">
//                 <h4 className="truncate text-base font-bold">
//                   {cardDetails.employeeName || "Employee Name"}
//                 </h4>
//                 <p
//                   className="truncate text-xs font-semibold"
//                   style={{ color: cardColors.secondary }}
//                 >
//                   {cardDetails.designation || "Designation"}
//                 </p>
//                 <p className="truncate text-[11px] text-slate-400">
//                   {cardDetails.department || "Department"}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-xs text-slate-300">
//               <div className="flex justify-between">
//                 <span className="text-slate-500">Phone</span>
//                 <span>{cardDetails.phone || "—"}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-slate-500">Blood Group</span>
//                 <span>{cardDetails.bloodGroup || "—"}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       );
//     }

//     // Default: Classic Corporate
//     return (
//       <div
//         ref={cardPreviewRef}
//         className="w-full max-w-[300px] overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200"
//       >
//         <div
//           className="px-5 pb-12 pt-5 text-center"
//           style={{ background: headerGradient, color: cardColors.text }}
//         >
//           <p className="text-xs font-bold uppercase tracking-widest opacity-90">
//             {cardDetails.companyName || "COMPANY"}
//           </p>
//           <p className="mt-0.5 text-[10px] uppercase tracking-wider opacity-75">
//             Employee Identity Card
//           </p>
//         </div>

//         <div className="-mt-9 flex flex-col items-center px-5 pb-5 text-center">
//           {cardDetails.photoUrl ? (
//             <img
//               src={cardDetails.photoUrl}
//               alt={cardDetails.employeeName}
//               className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-md"
//             />
//           ) : (
//             <div
//               className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white text-xl font-bold shadow-md"
//               style={{ background: headerGradient, color: cardColors.text }}
//             >
//               {initials}
//             </div>
//           )}

//           <h4 className="mt-3 text-base font-bold text-slate-900">
//             {cardDetails.employeeName || "Employee Name"}
//           </h4>
//           <p
//             className="text-xs font-semibold"
//             style={{ color: cardColors.primary }}
//           >
//             {cardDetails.designation || "Designation"}
//           </p>

//           <div className="mt-4 w-full space-y-2 border-t border-slate-100 pt-3 text-xs">
//             <div className="flex justify-between">
//               <span className="text-slate-400">ID Number</span>
//               <span className="font-mono font-bold text-slate-900">
//                 {combinedId}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-slate-400">Department</span>
//               <span className="font-medium text-slate-700">
//                 {cardDetails.department || "—"}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-slate-400">Phone</span>
//               <span className="font-medium text-slate-700">
//                 {cardDetails.phone || "—"}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-slate-400">Blood Group</span>
//               <span className="font-medium text-slate-700">
//                 {cardDetails.bloodGroup || "—"}
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <form onSubmit={handleSave} className="space-y-6">
//       {/* 1. ID Numbering Mode */}
//       <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
//         <h3 className="text-sm font-semibold text-slate-900">
//           Employee ID Numbering
//         </h3>
//         <p className="mt-0.5 text-xs text-slate-500">
//           Choose whether employee IDs are auto-generated or entered manually.
//         </p>

//         <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <label
//             className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
//               autoGenerate ? "bg-white shadow-sm" : "border-slate-200 bg-white/60"
//             }`}
//             style={
//               autoGenerate
//                 ? { borderColor: T.primary, backgroundColor: T.primarySoft }
//                 : undefined
//             }
//           >
//             <input
//               type="radio"
//               name="idMode"
//               checked={autoGenerate}
//               onChange={() => setAutoGenerate(true)}
//               className="mt-0.5 accent-[var(--primary)]"
//             />
//             <div>
//               <span className="block text-sm font-semibold text-slate-900">
//                 Auto-generate Employee ID
//               </span>
//               <span className="text-xs text-slate-500">
//                 Use a consistent prefix, sequence, and suffix.
//               </span>
//             </div>
//           </label>

//           <label
//             className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
//               !autoGenerate
//                 ? "bg-white shadow-sm"
//                 : "border-slate-200 bg-white/60"
//             }`}
//             style={
//               !autoGenerate
//                 ? { borderColor: T.primary, backgroundColor: T.primarySoft }
//                 : undefined
//             }
//           >
//             <input
//               type="radio"
//               name="idMode"
//               checked={!autoGenerate}
//               onChange={() => setAutoGenerate(false)}
//               className="mt-0.5 accent-[var(--primary)]"
//             />
//             <div>
//               <span className="block text-sm font-semibold text-slate-900">
//                 Manual Entry
//               </span>
//               <span className="text-xs text-slate-500">
//                 Enter each employee&apos;s ID manually when onboarding.
//               </span>
//             </div>
//           </label>
//         </div>

//         {autoGenerate && (
//           <div className="mt-4 space-y-3 border-t border-slate-200/70 pt-4">
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//               <div>
//                 <label
//                   htmlFor="prefix"
//                   className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Prefix
//                 </label>
//                 <input
//                   id="prefix"
//                   type="text"
//                   value={prefix}
//                   onChange={(e) => setPrefix(e.target.value)}
//                   placeholder="e.g. EMP"
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="employeeId"
//                   className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Employee ID
//                 </label>
//                 <input
//                   id="employeeId"
//                   type="text"
//                   value={employeeId}
//                   onChange={(e) => setEmployeeId(e.target.value)}
//                   placeholder="e.g. 1001"
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="suffix"
//                   className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                 >
//                   Suffix
//                 </label>
//                 <input
//                   id="suffix"
//                   type="text"
//                   value={suffix}
//                   onChange={(e) => setSuffix(e.target.value)}
//                   placeholder="e.g. -IN"
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>
//             </div>

//             <div className="flex items-center gap-2 text-xs text-slate-600">
//               <span>Preview:</span>
//               <span
//                 className="rounded-full px-3 py-0.5 font-mono text-xs font-bold"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 {combinedId}
//               </span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* 2. ID Card Templates, Custom Colors & Live Preview */}
//       <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
//         {/* Left Controls */}
//         <div className="space-y-5 xl:col-span-7">
//           {/* Template Selector */}
//           <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
//             <div className="flex items-center gap-2">
//               <AiOutlineIdcard
//                 className="text-base"
//                 style={{ color: T.primary }}
//                 aria-hidden="true"
//               />
//               <h3 className="text-sm font-semibold text-slate-900">
//                 ID Card Templates
//               </h3>
//             </div>

//             <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
//               {ID_CARD_TEMPLATES.map((tpl) => {
//                 const isSelected = selectedTemplate === tpl.id;
//                 return (
//                   <button
//                     key={tpl.id}
//                     type="button"
//                     onClick={() => setSelectedTemplate(tpl.id)}
//                     className={`rounded-xl border p-3 text-left transition ${
//                       isSelected
//                         ? "bg-white shadow-sm"
//                         : "border-slate-200 bg-white/70 hover:bg-white"
//                     }`}
//                     style={
//                       isSelected
//                         ? {
//                             borderColor: T.primary,
//                             backgroundColor: T.primarySoft,
//                           }
//                         : undefined
//                     }
//                   >
//                     <p
//                       className="text-xs font-bold"
//                       style={isSelected ? { color: T.primary } : undefined}
//                     >
//                       {tpl.name}
//                     </p>
//                     <p className="mt-0.5 text-[11px] text-slate-500">
//                       {tpl.description}
//                     </p>
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Custom Colors */}
//           <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
//             <div className="flex flex-wrap items-center justify-between gap-2">
//               <div className="flex items-center gap-2">
//                 <AiOutlineBgColors
//                   className="text-base"
//                   style={{ color: T.primary }}
//                   aria-hidden="true"
//                 />
//                 <h3 className="text-sm font-semibold text-slate-900">
//                   Template Custom Colors
//                 </h3>
//               </div>

//               {/* Color Presets */}
//               <div className="flex items-center gap-1.5">
//                 {COLOR_PRESETS.map((preset) => (
//                   <button
//                     key={preset.name}
//                     type="button"
//                     title={preset.name}
//                     aria-label={`Apply ${preset.name} palette`}
//                     onClick={() =>
//                       setCardColors({
//                         primary: preset.primary,
//                         secondary: preset.secondary,
//                         text: preset.text,
//                       })
//                     }
//                     className="h-5 w-5 rounded-full border border-white shadow-sm ring-1 ring-slate-200 transition hover:scale-110"
//                     style={{
//                       background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
//                     }}
//                   />
//                 ))}
//               </div>
//             </div>

//             <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
//               {[
//                 { key: "primary", label: "Primary Color" },
//                 { key: "secondary", label: "Accent Color" },
//                 { key: "text", label: "Header Text" },
//               ].map(({ key, label }) => (
//                 <label
//                   key={key}
//                   className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
//                 >
//                   <div>
//                     <span className="block font-semibold text-slate-700">
//                       {label}
//                     </span>
//                     <span className="font-mono text-[11px] uppercase text-slate-400">
//                       {cardColors[key]}
//                     </span>
//                   </div>
//                   <input
//                     type="color"
//                     value={cardColors[key]}
//                     onChange={(e) => handleColorChange(key, e.target.value)}
//                     className="h-7 w-7 cursor-pointer rounded-md border-0 bg-transparent p-0"
//                   />
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* Employee Card Details */}
//           <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
//             <h3 className="text-sm font-semibold text-slate-900">
//               Card Holder Details
//             </h3>
//             <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
//               <input
//                 type="text"
//                 name="companyName"
//                 value={cardDetails.companyName}
//                 onChange={handleDetailChange}
//                 placeholder="Company Name"
//                 className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//               <input
//                 type="text"
//                 name="employeeName"
//                 value={cardDetails.employeeName}
//                 onChange={handleDetailChange}
//                 placeholder="Employee Name"
//                 className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//               <input
//                 type="text"
//                 name="designation"
//                 value={cardDetails.designation}
//                 onChange={handleDetailChange}
//                 placeholder="Designation"
//                 className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//               <input
//                 type="text"
//                 name="department"
//                 value={cardDetails.department}
//                 onChange={handleDetailChange}
//                 placeholder="Department"
//                 className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//               <input
//                 type="text"
//                 name="phone"
//                 value={cardDetails.phone}
//                 onChange={handleDetailChange}
//                 placeholder="Phone Number"
//                 className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//               <input
//                 type="text"
//                 name="bloodGroup"
//                 value={cardDetails.bloodGroup}
//                 onChange={handleDetailChange}
//                 placeholder="Blood Group"
//                 className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//             </div>

//             <div className="mt-3 flex flex-wrap items-center gap-3">
//               <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
//                 <AiOutlineUpload
//                   className="text-sm"
//                   style={{ color: T.primary }}
//                   aria-hidden="true"
//                 />
//                 <span>Upload Photo</span>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handlePhotoUpload}
//                   className="sr-only"
//                 />
//               </label>
//               {cardDetails.photoUrl && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setCardDetails((prev) => ({ ...prev, photoUrl: "" }))
//                   }
//                   className="text-xs font-medium text-rose-600 hover:underline"
//                 >
//                   Remove Photo
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Right Live Preview */}
//         <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/70 p-5 xl:col-span-5">
//           <div className="w-full text-center">
//             <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//               Live ID Card Preview
//             </span>
//           </div>

//           <div className="my-5 flex w-full items-center justify-center">
//             {renderIDCardPreview()}
//           </div>

//           <div className="flex w-full flex-wrap items-center justify-center gap-2.5">
//             <button
//               type="button"
//               onClick={handlePrintCard}
//               className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-sm"
//             >
//               <AiOutlinePrinter className="text-base" aria-hidden="true" />
//               Print / Export PDF
//             </button>
//             <button
//               type="submit"
//               className="rounded-xl px-5 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//               style={{
//                 background: T.gradient,
//                 boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//               }}
//             >
//               Save &amp; Generate
//             </button>
//           </div>
//         </div>
//       </div>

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
//             <IoMdCheckmarkCircleOutline className="text-xl" aria-hidden="true" />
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
//     </form>
//   );
// }

// export default IDgeneration;




// src/admin/options/company_settings/employee/IDgeneration.jsx
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  AiOutlineIdcard, AiOutlinePrinter, AiOutlineUpload, AiOutlineBgColors,
} from "react-icons/ai";
import { toast } from "react-toastify";
import { companyInfoAPI, companySettingsAPI, employeesAPI, orgService } from "../../../../services/api";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const ID_CARD_TEMPLATES = [
  { id: "classic", name: "Classic Corporate", description: "Top gradient header" },
  { id: "modern", name: "Modern Split", description: "Vertical accent bar" },
  { id: "minimal", name: "Minimalist", description: "Light surface" },
  { id: "executive", name: "Executive Dark", description: "Dark slate card" },
];

function IDgeneration({ onActivityLogged }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settingsError, setSettingsError] = useState("");
  
  const [autoGenerate, setAutoGenerate] = useState(true);
  const [prefix, setPrefix] = useState("EMP");
  const [employeeId, setEmployeeId] = useState("1001"); // Temp preview
  const [suffix, setSuffix] = useState("");
  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [employeeLoadError, setEmployeeLoadError] = useState("");
  const [orgLoadError, setOrgLoadError] = useState("");
  const [companyLoadError, setCompanyLoadError] = useState("");
  const [orgEmployees, setOrgEmployees] = useState([]);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  
  const [selectedTemplate, setSelectedTemplate] = useState("classic");
  const [cardColors, setCardColors] = useState({ primary: "#E65F2B", secondary: "#FFC252", text: "#FFFFFF" });
  const [cardDetails, setCardDetails] = useState({ companyName: "", employeeName: "", designation: "", department: "", phone: "", bloodGroup: "", photoUrl: "" });

  const cardPreviewRef = useRef(null);

  // Load existing settings
  useEffect(() => {
    let active = true;
    (async () => {
      const [settingsResult, companyResult] = await Promise.allSettled([
        companySettingsAPI.getIdCardSettings(),
        companyInfoAPI.get(),
      ]);
      if (!active) return;
      if (settingsResult.status === "fulfilled") {
        const { data } = settingsResult.value;
        if (data) {
          setAutoGenerate(data.auto_generate);
          setPrefix(data.prefix || "EMP");
          setSuffix(data.suffix || "");
          setEmployeeId(String(data.starting_number || 1001));
          setSelectedTemplate(data.template_id || "classic");
          setCardColors({
            primary: data.primary_color || "#E65F2B",
            secondary: data.secondary_color || "#FFC252",
            text: data.text_color || "#FFFFFF",
          });
        }
      } else {
        setSettingsError("Failed to load ID settings.");
      }
      if (companyResult.status === "rejected") setCompanyLoadError("Unable to load company information. Enter the company name manually.");
      const settings = settingsResult.status === "fulfilled" ? settingsResult.value.data : null;
      const company = companyResult.status === "fulfilled" ? companyResult.value.data : null;
      setCardDetails((prev) => ({
        ...prev,
        companyName: settings?.company_name?.trim() || company?.companyName || company?.name || "",
        bloodGroup: settings?.blood_group || "",
      }));
      setLoading(false);
    })();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const [employeeResult, orgResult] = await Promise.allSettled([employeesAPI.getAll(), orgService.getFlat()]);
      if (!active) return;
      if (employeeResult.status === "fulfilled" && Array.isArray(employeeResult.value.data)) {
        setEmployees(employeeResult.value.data);
      } else {
        setEmployeeLoadError("Failed to load employees. Reload the page and try again.");
      }
      if (orgResult.status === "fulfilled" && Array.isArray(orgResult.value)) {
        setOrgEmployees(orgResult.value);
      } else {
        setOrgLoadError("Unable to load organization assignments. Department and designation may be unavailable.");
      }
      setEmployeesLoading(false);
    })();
    return () => { active = false; };
  }, []);

  const selectedEmployee = employees.find((employee) => String(employee.id) === selectedEmployeeId);
  const selectedOrgEmployee = selectedEmployee && orgEmployees.find((item) => String(item.user_id) === String(selectedEmployee.id));
  const combinedId = selectedEmployee
    ? selectedEmployee.employeeId || selectedEmployee.ID || "Not assigned"
    : `${prefix}${employeeId}${suffix}` || "EMP1001";

  const handleEmployeeChange = (event) => {
    const id = event.target.value;
    setSelectedEmployeeId(id);
    const employee = employees.find((item) => String(item.id) === id);
    const orgEmployee = employee && orgEmployees.find((item) => String(item.user_id) === String(employee.id));
    setCardDetails((current) => ({
      ...current,
      employeeName: employee?.name || employee?.Name || "",
      designation: orgEmployee?.designation || employee?.designation || employee?.Designation || "",
      department: orgEmployee?.department || employee?.department || "",
      photoUrl: employee?.profileImage || "",
    }));
  };

  const handleSave = async (e) => {
    e?.preventDefault();
    if (settingsError) return;
    setSaving(true);
    try {
      await companySettingsAPI.updateIdCardSettings({
        auto_generate: autoGenerate,
        prefix,
        suffix,
        starting_number: Number(employeeId),
        template_id: selectedTemplate,
        primary_color: cardColors.primary,
        secondary_color: cardColors.secondary,
        text_color: cardColors.text,
        company_name: cardDetails.companyName,
        blood_group: cardDetails.bloodGroup,
      });
      toast.success("ID settings saved successfully!");
      onActivityLogged?.();
    } catch (err) {
      toast.error("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCardDetails((prev) => ({ ...prev, photoUrl: reader.result }));
    reader.readAsDataURL(file);
  };

  const handlePrintCard = () => {
    if (!cardPreviewRef.current) return;
    const printWin = window.open("", "_blank", "width=500,height=650");
    if (!printWin) {
      toast.error("Allow pop-ups to print the ID card.");
      return;
    }
    printWin.document.title = "Employee ID Card";
    document.querySelectorAll('style, link[rel="stylesheet"]').forEach((style) => {
      printWin.document.head.appendChild(style.cloneNode(true));
    });
    printWin.document.body.className = "flex min-h-screen items-center justify-center bg-slate-100 p-6";
    printWin.document.body.appendChild(cardPreviewRef.current.cloneNode(true));
    printWin.setTimeout(() => printWin.print(), 500);
  };

  const initials = (cardDetails.employeeName || "E").split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  const headerGradient = `linear-gradient(135deg, ${cardColors.primary}, ${cardColors.secondary})`;

  if (loading) return <div className="p-10 text-center text-slate-500">Loading settings...</div>;

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {settingsError && (
        <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
          {settingsError} Reload the page before changing company settings.
        </p>
      )}
      {companyLoadError && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{companyLoadError}</p>}
      {/* ID Numbering Mode */}
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-slate-900">Employee ID Numbering</h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 ${autoGenerate ? "bg-white shadow-sm" : "bg-white/60"}`} style={autoGenerate ? { borderColor: T.primary, backgroundColor: T.primarySoft } : undefined}>
            <input type="radio" checked={autoGenerate} onChange={() => setAutoGenerate(true)} className="mt-0.5 accent-[var(--primary)]" />
            <div>
              <span className="block text-sm font-semibold text-slate-900">Auto-generate</span>
              <span className="text-xs text-slate-500">Use a consistent prefix and sequence.</span>
            </div>
          </label>
          <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 ${!autoGenerate ? "bg-white shadow-sm" : "bg-white/60"}`} style={!autoGenerate ? { borderColor: T.primary, backgroundColor: T.primarySoft } : undefined}>
            <input type="radio" checked={!autoGenerate} onChange={() => setAutoGenerate(false)} className="mt-0.5 accent-[var(--primary)]" />
            <div>
              <span className="block text-sm font-semibold text-slate-900">Manual Entry</span>
              <span className="text-xs text-slate-500">Enter ID manually during onboarding.</span>
            </div>
          </label>
        </div>

        {autoGenerate && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-slate-200/70 pt-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-600">Prefix</label>
              <input type="text" value={prefix} onChange={(e) => setPrefix(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:border-[var(--primary)]" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-600">Starting Number</label>
              <input type="number" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:border-[var(--primary)]" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-600">Suffix</label>
              <input type="text" value={suffix} onChange={(e) => setSuffix(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:border-[var(--primary)]" />
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-7">
          {/* Template Selector */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3">
              <AiOutlineIdcard className="text-base" style={{ color: T.primary }} />
              <h3 className="text-sm font-semibold text-slate-900">ID Card Templates</h3>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ID_CARD_TEMPLATES.map((tpl) => (
                <button key={tpl.id} type="button" onClick={() => setSelectedTemplate(tpl.id)} className={`rounded-xl border p-3 text-left transition ${selectedTemplate === tpl.id ? "bg-white shadow-sm" : "border-slate-200 bg-white/70"}`} style={selectedTemplate === tpl.id ? { borderColor: T.primary, backgroundColor: T.primarySoft } : undefined}>
                  <p className="text-xs font-bold" style={selectedTemplate === tpl.id ? { color: T.primary } : undefined}>{tpl.name}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{tpl.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Colors */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3">
              <AiOutlineBgColors className="text-base" style={{ color: T.primary }} />
              <h3 className="text-sm font-semibold text-slate-900">Template Custom Colors</h3>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[{ key: "primary", label: "Primary" }, { key: "secondary", label: "Accent" }, { key: "text", label: "Text" }].map(({ key, label }) => (
                <label key={key} className="flex items-center justify-between rounded-xl border bg-white px-3 py-2 text-xs">
                  <span className="font-semibold text-slate-700">{label}</span>
                  <input type="color" value={cardColors[key]} onChange={(e) => setCardColors({ ...cardColors, [key]: e.target.value })} className="h-7 w-7 cursor-pointer rounded-md border-0 p-0" />
                </label>
              ))}
            </div>
          </div>

          {/* Card Holder Details (Preview Only) */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Preview Card Details</h3>
            <label htmlFor="id-card-employee" className="mb-1 block text-xs font-semibold text-slate-700">Select employee</label>
            <select id="id-card-employee" value={selectedEmployeeId} onChange={handleEmployeeChange} disabled={employeesLoading} className="mb-3 w-full rounded-xl border bg-white px-3 py-2 text-sm">
              <option value="">{employeesLoading ? "Loading employees..." : "Sample preview"}</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name || employee.Name} {employee.employeeId ? `(${employee.employeeId})` : ""}
                </option>
              ))}
            </select>
            {employeeLoadError && <p role="alert" className="mb-3 text-xs text-rose-700">{employeeLoadError}</p>}
            {orgLoadError && <p role="alert" className="mb-3 text-xs text-rose-700">{orgLoadError}</p>}
            {selectedEmployee && !orgLoadError && !selectedOrgEmployee?.department && !selectedEmployee.department && <p className="mb-3 text-xs text-slate-500">No department is assigned to this employee.</p>}
            <p className="mb-3 text-xs text-slate-500">Preview only. Saving updates company template settings; it does not issue a card.</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input type="text" placeholder="Company Name" value={cardDetails.companyName} onChange={(e) => setCardDetails({ ...cardDetails, companyName: e.target.value })} className="rounded-xl border px-3 py-2 text-sm outline-none" />
              <input type="text" placeholder="Employee Name" value={cardDetails.employeeName} onChange={(e) => setCardDetails({ ...cardDetails, employeeName: e.target.value })} className="rounded-xl border px-3 py-2 text-sm outline-none" />
              <input type="text" placeholder="Designation" value={cardDetails.designation} onChange={(e) => setCardDetails({ ...cardDetails, designation: e.target.value })} className="rounded-xl border px-3 py-2 text-sm outline-none" />
              <input type="text" placeholder="Department" value={cardDetails.department} onChange={(e) => setCardDetails({ ...cardDetails, department: e.target.value })} className="rounded-xl border px-3 py-2 text-sm outline-none" />
            </div>
            <div className="mt-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-white px-3.5 py-2 text-xs font-semibold text-slate-700">
                <AiOutlineUpload style={{ color: T.primary }} /> Upload Photo
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="sr-only" />
              </label>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/70 p-5 xl:col-span-5">
          <span className="text-xs font-semibold uppercase text-slate-400 mb-4">Live Preview</span>
          
          <div className="my-5 flex w-full items-center justify-center" ref={cardPreviewRef}>
            <div className={`w-full max-w-[300px] overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200 ${selectedTemplate === "executive" ? "bg-slate-900" : "bg-white"}`} style={selectedTemplate === "modern" ? { borderLeft: `10px solid ${cardColors.primary}` } : selectedTemplate === "minimal" ? { border: `2px solid ${cardColors.primary}` } : undefined}>
              <div className="px-5 pb-12 pt-5 text-center" style={{ background: selectedTemplate === "minimal" ? "white" : headerGradient, color: selectedTemplate === "minimal" ? cardColors.primary : cardColors.text }}>
                <p className="text-xs font-bold uppercase">{cardDetails.companyName || "COMPANY"}</p>
                <p className="text-[10px] uppercase opacity-75">Employee Identity Card</p>
              </div>
              <div className="-mt-9 flex flex-col items-center px-5 pb-5 text-center">
                {cardDetails.photoUrl ? (
                  <img src={cardDetails.photoUrl} alt="Profile" className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-md" />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white text-xl font-bold shadow-md" style={{ background: headerGradient, color: cardColors.text }}>
                    {initials}
                  </div>
                )}
                <h4 className={`mt-3 text-base font-bold ${selectedTemplate === "executive" ? "text-white" : "text-slate-900"}`}>{cardDetails.employeeName || "Employee Name"}</h4>
                <p className="text-xs font-semibold" style={{ color: cardColors.primary }}>{cardDetails.designation || "Designation"}</p>
                <div className="mt-4 w-full space-y-2 border-t pt-3 text-xs">
                  <div className="flex justify-between"><span className="text-slate-400">ID Number</span><span className={`font-mono font-bold ${selectedTemplate === "executive" ? "text-white" : "text-slate-900"}`}>{combinedId}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Department</span><span className={`font-medium ${selectedTemplate === "executive" ? "text-slate-200" : "text-slate-700"}`}>{cardDetails.department || "—"}</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center justify-center gap-2.5">
            <button type="button" onClick={handlePrintCard} className="inline-flex items-center gap-1.5 rounded-xl border bg-white px-4 py-2 text-xs font-semibold text-slate-700">
              <AiOutlinePrinter /> Print / Export PDF
            </button>
            <button type="submit" disabled={saving || Boolean(settingsError)} className="rounded-xl px-5 py-2 text-xs font-semibold text-white disabled:opacity-50" style={{ background: T.gradient }}>
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

IDgeneration.propTypes = {
  onActivityLogged: PropTypes.func,
};

export default IDgeneration;