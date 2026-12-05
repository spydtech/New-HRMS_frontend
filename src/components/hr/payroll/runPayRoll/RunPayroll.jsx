// import React, { useState } from "react";
// import PayrollSummary from "../payrollSummary/PayrollSummary";

// const batches = {
//   "Full Time Batch": {
//     period: "01 Jul, 2024 to 31 Jul, 2024",
//     details: {
//       type: "Monthly",
//       employeesInBatch: 5,
//       processedEmployees: 3,
//       remainingEmployees: 2,
//       totalDays: 31,
//       startedOn: "Jul 24, 2024 at 5:50 PM",
//       startedBy: "Sathish Chiluveru",
//     },
//     employees: [
//       {
//         id: "STD-060",
//         name: "Captain",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-080",
//         name: "Peter",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-010",
//         name: "Marvel",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-020",
//         name: "Tokyo",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-160",
//         name: "Denver",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-180",
//         name: "Mosco",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//     ],
//   },
//   "Part Time Batch": {
//     period: "01 Aug, 2024 to 31 Aug, 2024",
//     details: {
//       type: "Weekly",
//       employeesInBatch: 8,
//       processedEmployees: 5,
//       remainingEmployees: 3,
//       totalDays: 31,
//       startedOn: "Aug 1, 2024 at 9:00 AM",
//       startedBy: "Shyam Chiluveru",
//     },
//     employees: [
//       {
//         id: "PT-010",
//         name: "Alice",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "PT-020",
//         name: "Bob",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-160",
//         name: "Denver",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-180",
//         name: "Mosco",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-010",
//         name: "Marvel",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-020",
//         name: "Tokyo",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//     ],
//   },
//   "Intern Batch": {
//     period: "01 Sep, 2024 to 30 Sep, 2024",
//     details: {
//       type: "Monthly",
//       employeesInBatch: 3,
//       processedEmployees: 1,
//       remainingEmployees: 2,
//       totalDays: 30,
//       startedOn: "Sep 1, 2024 at 10:00 AM",
//       startedBy: "Mounika ch",
//     },
//     employees: [
//       {
//         id: "STD-010",
//         name: "Marvel",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "INT-001",
//         name: "John",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-020",
//         name: "Tokyo",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "INT-002",
//         name: "Jane",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//       {
//         id: "STD-180",
//         name: "Mosco",
//         gross: 45000,
//         actualGross: 64000,
//         basic: 32000,
//         allowances: 32450,
//         deductions: 2500,
//         lossOfPay: 0.0,
//         incomeTax: 3144,
//         surcharge: 0.0,
//         cess: 125,
//         netAmount: 69259,
//       },
//     ],
//   },
// };

// const steps = [
//   {
//     number: 1,
//     title: "Compensation",
//     description: "Review employees' compensation information",
//   },
//   {
//     number: 2,
//     title: "Time & Attendance",
//     description: "Review employees' attendance, missing days and overtime",
//   },
//   {
//     number: 3,
//     title: "IT Declarations",
//     description: "Review employees' IT Declarations information",
//   },
//   {
//     number: 4,
//     title: "Review",
//     description: "Review employees' information",
//   },
// ];

// const RunPayroll = () => {
//   const [selectedBatch, setSelectedBatch] = useState("");
//   const [payPeriod, setPayPeriod] = useState("");
//   const [payrollDetails, setPayrollDetails] = useState(null);
//   const [showSummary, setShowSummary] = useState(false);
//   const [employees, setEmployees] = useState([]);

//   const handleBatchChange = (e) => {
//     const batch = e.target.value;
//     setSelectedBatch(batch);
//     const period = batches[batch]?.period || "";
//     setPayPeriod(period);

//     if (batch) {
//       setPayrollDetails(batches[batch]?.details || null);
//       setEmployees(batches[batch]?.employees || []);
//     } else {
//       setPayrollDetails(null);
//       setEmployees([]);
//     }
//   };

//   const handleResumePayroll = () => {
//     setShowSummary(true);
//   };

//   if (showSummary) {
//     return (
//       <PayrollSummary
//         payPeriod={payPeriod}
//         payrollType={payrollDetails?.type}
//         batchName={selectedBatch}
//         totalEmployees={payrollDetails.employeesInBatch}
//         employees={employees}
//       />
//     );
//   }

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <h1 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         Payroll / Batch & Period
//       </h1>
//       <div className="md:text-center">
//         <div className="mb-4 max-md:mr-2">
//           <label
//             htmlFor="batch-select"
//             className="text-gray-700 text-sm font-bold mb-2"
//           >
//             Select Batch
//           </label>
//           <select
//             id="batch-select"
//             className="w-full md:w-80 md:ml-3 border outline-none p-1 rounded-md"
//             value={selectedBatch}
//             onChange={handleBatchChange}
//           >
//             <option value="">Select Batch</option>
//             {Object.keys(batches).map((batch) => (
//               <option key={batch} value={batch}>
//                 {batch}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="mb-4 md:ml-2 max-md:mr-2">
//           <label
//             htmlFor="pay-period"
//             className="text-gray-700 text-sm font-bold mb-2"
//           >
//             Pay Period
//           </label>
//           <select
//             id="pay-period"
//             className="w-full md:w-80 md:ml-3 border rounded-md p-1 max-md:text-xs"
//             value={payPeriod}
//             onChange={(e) => setPayPeriod(e.target.value)}
//             disabled
//           >
//             {payPeriod && <option value={payPeriod}>{payPeriod}</option>}
//           </select>
//         </div>
//       </div>

//       {payrollDetails && (
//         <div className="md:mt-4 md:mr-2 rounded-md">
//           <div className="flex justify-between border-b pb-2 border-px border-gray-600">
//             <h1 className="lg:text-lg font-bold mb-2 max-md:hidden">
//               Payroll Information
//             </h1>
//             <h1 className="lg:text-lg font-bold mb-2  xl:ml-24 max-md:hidden">
//               Process Flow
//             </h1>
//             <button
//               className="border bg-gray-700 text-white px-5 py-1 rounded-lg "
//               onClick={handleResumePayroll}
//             >
//               Resume Payroll
//             </button>
//           </div>

//           <div className="flex flex-col md:flex-row md:justify-between md:gap-x-2  max-md:mr-1">
//             <div className=" leading-7 my-5 md:w-[50%] max-md:text-sm">
//               <h1 className="text-lg font-bold mb-2 md:hidden">
//                 Payroll Information
//               </h1>
//               <p className="flex md:justify-between gap-x-3 ">
//                 <strong>Payroll Type:</strong>{" "}
//                 <span>{payrollDetails.type}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Employees in Batch:</strong>
//                 <span>{payrollDetails.employeesInBatch}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Processed Employees:</strong>
//                 <span>{payrollDetails.processedEmployees}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Remaining Employees:</strong>
//                 <span>{payrollDetails.remainingEmployees}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Total Days:</strong>
//                 <span>{payrollDetails.totalDays}</span>
//               </p>
//               <p className="flex flex-col lg:flex-row lg:justify-between lg:gap-x-3">
//                 <strong className="whitespace-nowrap">
//                   Payroll Started On:
//                 </strong>
//                 <span>{payrollDetails.startedOn}</span>
//               </p>
//               <p className="flex flex-col lg:flex-row lg:justify-between lg:gap-x-3">
//                 <strong className="whitespace-nowrap">
//                   Payroll Started By:
//                 </strong>
//                 <span>{payrollDetails.startedBy}</span>
//               </p>
//             </div>

//             <div className="flex flex-col items-start my-2 md:my-5 space-y-4">
//               <h1 className="text-lg font-bold mb-2 md:hidden">Process Flow</h1>
//               {steps.map((step) => (
//                 <div
//                   key={step.number}
//                   className="flex items-center space-x-2 lg:space-x-8 md:space-x-4"
//                 >
//                   <div className="md:w-8 md:h-8 w-6 h-6 max-md:text-xs flex items-center justify-center rounded-full border-2 border-[#0098F1] text-[#0098F1]">
//                     {step.number}
//                   </div>
//                   <div className="border border-r-4 p-2 bg-white shadow-md rounded-lg border-r-[#0098F1] md:w-[230px] max-md:w-[180px] lg:w-[410px]">
//                     <h3 className="md:text-lg font-semibold">{step.title}</h3>
//                     <p className="max-md:text-xs text-gray-600">
//                       {step.description}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RunPayroll;






// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import PayrollSummary from "../payrollSummary/PayrollSummary";
// import { payrollAPI } from "../../../../services/api";

// const steps = [
//   { number: 1, title: "Compensation", description: "Review employees' compensation information" },
//   { number: 2, title: "Time & Attendance", description: "Review attendance, missing days and overtime" },
//   { number: 3, title: "IT Declarations", description: "Review employees' IT Declarations information" },
//   { number: 4, title: "Review", description: "Review employees' information" },
// ];

// // Format a Date to "YYYY-MM-DD" for <input type="date">
// const toISO = (d) => {
//   const y = d.getFullYear();
//   const m = String(d.getMonth() + 1).padStart(2, "0");
//   const day = String(d.getDate()).padStart(2, "0");
//   return `${y}-${m}-${day}`;
// };

// // Compute a month-based period (offset: 0 = current, -1 = last, etc.)
// const monthPeriod = (offset = 0) => {
//   const now = new Date();
//   const start = new Date(now.getFullYear(), now.getMonth() + offset, 1);
//   const end = new Date(now.getFullYear(), now.getMonth() + offset + 1, 0);
//   return { start: toISO(start), end: toISO(end) };
// };

// const fmtLabel = (isoStart, isoEnd) => {
//   if (!isoStart || !isoEnd) return "—";
//   const s = new Date(isoStart);
//   const e = new Date(isoEnd);
//   const opts = { day: "2-digit", month: "short", year: "numeric" };
//   return `${s.toLocaleDateString("en-GB", opts)} to ${e.toLocaleDateString("en-GB", opts)}`;
// };

// const RunPayroll = () => {
//   const [batches, setBatches] = useState([]);
//   const [selectedBatchId, setSelectedBatchId] = useState("");
//   const [batchDetails, setBatchDetails] = useState(null);

//   // Editable period
//   const [periodStart, setPeriodStart] = useState("");
//   const [periodEnd, setPeriodEnd] = useState("");

//   const [starting, setStarting] = useState(false);

//   // Persist active run id so a browser refresh keeps you on the summary
//   const [activeRunId, setActiveRunId] = useState(() => {
//     const stored = localStorage.getItem("HR_PAYROLL_ACTIVE_RUN");
//     return stored ? Number(stored) : null;
//   });

//   useEffect(() => {
//     if (activeRunId != null) {
//       localStorage.setItem("HR_PAYROLL_ACTIVE_RUN", String(activeRunId));
//     } else {
//       localStorage.removeItem("HR_PAYROLL_ACTIVE_RUN");
//     }
//   }, [activeRunId]);

//   // Default = current month
//   useEffect(() => {
//     const p = monthPeriod(0);
//     setPeriodStart(p.start);
//     setPeriodEnd(p.end);
//   }, []);

//   // Load batches
//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await payrollAPI.listBatches();
//         setBatches(Array.isArray(res.data) ? res.data : []);
//       } catch (err) {
//         toast.error(err?.response?.data?.detail || "Failed to load batches");
//       }
//     })();
//   }, []);

//   const handleBatchChange = async (e) => {
//     const id = e.target.value;
//     setSelectedBatchId(id);
//     if (!id) {
//       setBatchDetails(null);
//       return;
//     }
//     try {
//       const res = await payrollAPI.getBatch(id);
//       setBatchDetails(res.data);
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to load batch");
//     }
//   };

//   const applyShortcut = (offset) => {
//     const p = monthPeriod(offset);
//     setPeriodStart(p.start);
//     setPeriodEnd(p.end);
//   };

//   const validatePeriod = () => {
//     if (!periodStart || !periodEnd) return "Please select both start and end dates";
//     if (new Date(periodStart) > new Date(periodEnd)) {
//       return "Start date must be before end date";
//     }
//     return null;
//   };

//   const handleStartPayroll = async () => {
//     if (!selectedBatchId) {
//       toast.error("Please select a batch first");
//       return;
//     }
//     if (!batchDetails?.member_count) {
//       toast.error("This batch has no members. Add members before running payroll.");
//       return;
//     }
//     const periodError = validatePeriod();
//     if (periodError) {
//       toast.error(periodError);
//       return;
//     }

//     setStarting(true);
//     try {
//       const res = await payrollAPI.createRun({
//         batchId: Number(selectedBatchId),
//         payPeriodStart: periodStart,
//         payPeriodEnd: periodEnd,
//         payrollType: batchDetails.payrollType || "Monthly",
//         notes: null,
//       });

//       console.log("[RunPayroll] createRun response:", res?.data);

//       const newId = res?.data?.id;
//       if (newId == null) {
//         toast.error(
//           "Payroll created but the server didn't return a run ID. Check the backend logs."
//         );
//         return;
//       }

//       toast.success("Payroll run created");
//       setActiveRunId(Number(newId));
//     } catch (err) {
//       console.error("[RunPayroll] createRun failed:", err);
//       const detail = err?.response?.data?.detail;
//       const msg =
//         typeof detail === "string"
//           ? detail
//           : detail
//           ? JSON.stringify(detail)
//           : err?.message || "Failed to start payroll";
//       toast.error(msg);
//     } finally {
//       setStarting(false);
//     }
//   };

//   const handleBackFromSummary = () => {
//     setActiveRunId(null);
//     setSelectedBatchId("");
//     setBatchDetails(null);
//     const p = monthPeriod(0);
//     setPeriodStart(p.start);
//     setPeriodEnd(p.end);
//   };

//   if (activeRunId != null) {
//     return <PayrollSummary runId={activeRunId} onBack={handleBackFromSummary} />;
//   }

//   const periodLabel = fmtLabel(periodStart, periodEnd);

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <h1 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         Payroll / Batch & Period
//       </h1>

//       <div className="md:text-center">
//         {/* Batch selector */}
//         <div className="mb-4 max-md:mr-2">
//           <label className="text-gray-700 text-sm font-bold mb-2">Select Batch</label>
//           <select
//             className="w-full md:w-80 md:ml-3 border outline-none p-1 rounded-md"
//             value={selectedBatchId}
//             onChange={handleBatchChange}
//           >
//             <option value="">Select Batch</option>
//             {batches.map((b) => (
//               <option key={b.id} value={b.id}>
//                 {b.name} ({b.member_count} employees)
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Editable pay period */}
//         <div className="mb-4 max-md:mr-2">
//           <label className="text-gray-700 text-sm font-bold mb-2">Pay Period</label>

//           <div className="flex flex-col md:flex-row md:justify-center md:items-center gap-2 md:gap-3 mt-1">
//             <div className="flex items-center gap-2">
//               <span className="text-xs text-gray-600">From</span>
//               <input
//                 type="date"
//                 value={periodStart}
//                 onChange={(e) => setPeriodStart(e.target.value)}
//                 className="border rounded-md p-1 text-sm outline-none focus:border-[#0098F1]"
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="text-xs text-gray-600">To</span>
//               <input
//                 type="date"
//                 value={periodEnd}
//                 onChange={(e) => setPeriodEnd(e.target.value)}
//                 className="border rounded-md p-1 text-sm outline-none focus:border-[#0098F1]"
//               />
//             </div>
//           </div>

//           {/* Shortcuts */}
//           <div className="flex flex-wrap justify-center gap-2 mt-2">
//             <button
//               type="button"
//               onClick={() => applyShortcut(0)}
//               className="text-xs px-3 py-1 rounded-full border border-[#0098F1] text-[#0098F1] hover:bg-[#0098F1] hover:text-white"
//             >
//               This Month
//             </button>
//             <button
//               type="button"
//               onClick={() => applyShortcut(-1)}
//               className="text-xs px-3 py-1 rounded-full border border-[#0098F1] text-[#0098F1] hover:bg-[#0098F1] hover:text-white"
//             >
//               Last Month
//             </button>
//             <button
//               type="button"
//               onClick={() => applyShortcut(-2)}
//               className="text-xs px-3 py-1 rounded-full border border-[#0098F1] text-[#0098F1] hover:bg-[#0098F1] hover:text-white"
//             >
//               2 Months Ago
//             </button>
//           </div>

//           {periodLabel !== "—" && (
//             <p className="text-xs text-gray-500 mt-2">Selected: {periodLabel}</p>
//           )}
//         </div>
//       </div>

//       {batchDetails && (
//         <div className="md:mt-4 md:mr-2 rounded-md">
//           <div className="flex justify-between border-b pb-2 border-gray-600">
//             <h1 className="lg:text-lg font-bold mb-2 max-md:hidden">
//               Payroll Information
//             </h1>
//             <h1 className="lg:text-lg font-bold mb-2 xl:ml-24 max-md:hidden">
//               Process Flow
//             </h1>
//             <button
//               className={`border bg-gray-700 text-white px-5 py-1 rounded-lg ${
//                 starting ? "opacity-50" : ""
//               }`}
//               onClick={handleStartPayroll}
//               disabled={starting}
//             >
//               {starting ? "Starting..." : "Start Payroll"}
//             </button>
//           </div>

//           <div className="flex flex-col md:flex-row md:justify-between md:gap-x-2 max-md:mr-1">
//             <div className="leading-7 my-5 md:w-[50%] max-md:text-sm">
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Payroll Type:</strong>{" "}
//                 <span>{batchDetails.payrollType || "Monthly"}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Employees in Batch:</strong>{" "}
//                 <span>{batchDetails.member_count}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Pay Period:</strong> <span>{periodLabel}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Last Payroll Run:</strong>
//                 <span>
//                   {batchDetails.last_payroll_run_at
//                     ? new Date(batchDetails.last_payroll_run_at).toLocaleString()
//                     : "Never"}
//                 </span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong>Status:</strong> <span>{batchDetails.status}</span>
//               </p>
//             </div>

//             <div className="flex flex-col items-start my-2 md:my-5 space-y-4">
//               {steps.map((step) => (
//                 <div
//                   key={step.number}
//                   className="flex items-center space-x-2 lg:space-x-8 md:space-x-4"
//                 >
//                   <div className="md:w-8 md:h-8 w-6 h-6 max-md:text-xs flex items-center justify-center rounded-full border-2 border-[#0098F1] text-[#0098F1]">
//                     {step.number}
//                   </div>
//                   <div className="border border-r-4 p-2 bg-white shadow-md rounded-lg border-r-[#0098F1] md:w-[230px] max-md:w-[180px] lg:w-[410px]">
//                     <h3 className="md:text-lg font-semibold">{step.title}</h3>
//                     <p className="max-md:text-xs text-gray-600">{step.description}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RunPayroll;





// import React, { useEffect, useState } from "react";
// import { FiCalendar, FiPlay } from "react-icons/fi";
// import { toast } from "react-toastify";
// import PayrollSummary from "../payrollSummary/PayrollSummary";
// import { payrollAPI } from "../../../../services/api";

// const toISO = (d) => d.toISOString().split('T')[0];
// const monthPeriod = (offset = 0) => { const now = new Date(); return { start: toISO(new Date(now.getFullYear(), now.getMonth() + offset, 1)), end: toISO(new Date(now.getFullYear(), now.getMonth() + offset + 1, 0)) }; };
// const fmtLabel = (s, e) => (!s || !e) ? "—" : `${new Date(s).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} to ${new Date(e).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}`;

// const RunPayroll = () => {
//   const [batches, setBatches] = useState([]);
//   const [selectedBatchId, setSelectedBatchId] = useState("");
//   const [batchDetails, setBatchDetails] = useState(null);
//   const [periodStart, setPeriodStart] = useState("");
//   const [periodEnd, setPeriodEnd] = useState("");
//   const [starting, setStarting] = useState(false);
//   const [activeRunId, setActiveRunId] = useState(() => { const s = localStorage.getItem("HR_PAYROLL_ACTIVE_RUN"); return s ? Number(s) : null; });

//   useEffect(() => { if (activeRunId != null) localStorage.setItem("HR_PAYROLL_ACTIVE_RUN", String(activeRunId)); else localStorage.removeItem("HR_PAYROLL_ACTIVE_RUN"); }, [activeRunId]);
//   useEffect(() => { const p = monthPeriod(0); setPeriodStart(p.start); setPeriodEnd(p.end); }, []);
//   useEffect(() => { (async () => { try { const res = await payrollAPI.listBatches(); setBatches(Array.isArray(res.data) ? res.data : []); } catch { toast.error("Failed to load batches"); } })(); }, []);

//   const handleBatchChange = async (e) => { const id = e.target.value; setSelectedBatchId(id); if (!id) return setBatchDetails(null); try { const res = await payrollAPI.getBatch(id); setBatchDetails(res.data); } catch { toast.error("Failed"); } };

//   const handleStartPayroll = async () => {
//     if (!selectedBatchId || !batchDetails?.member_count) return toast.error("Invalid batch or no members");
//     setStarting(true);
//     try {
//       const res = await payrollAPI.createRun({ batchId: Number(selectedBatchId), payPeriodStart: periodStart, payPeriodEnd: periodEnd, payrollType: batchDetails.payrollType || "Monthly", notes: null });
//       if (!res?.data?.id) return toast.error("No run ID returned");
//       toast.success("Payroll started"); setActiveRunId(Number(res.data.id));
//     } catch (err) { toast.error(err?.response?.data?.detail || "Failed"); } finally { setStarting(false); }
//   };

//   if (activeRunId != null) return <PayrollSummary runId={activeRunId} onBack={() => setActiveRunId(null)} />;

//   return (
//     <div className="max-w-4xl mx-auto space-y-6">
//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//         <h2 className="text-xl font-bold text-slate-800 mb-6">Run Payroll</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-2">Select Batch</label>
//             <select value={selectedBatchId} onChange={handleBatchChange} className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none">
//               <option value="">Choose a batch...</option>
//               {batches.map(b => <option key={b.id} value={b.id}>{b.name} ({b.member_count})</option>)}
//             </select>
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-2">Pay Period</label>
//             <div className="flex items-center gap-2">
//               <input type="date" value={periodStart} onChange={(e) => setPeriodStart(e.target.value)} className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
//               <span className="text-slate-400">to</span>
//               <input type="date" value={periodEnd} onChange={(e) => setPeriodEnd(e.target.value)} className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
//             </div>
//           </div>
//         </div>
//         {batchDetails && (
//           <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
//             <div>
//               <p className="text-sm font-bold text-slate-800">{batchDetails.name}</p>
//               <p className="text-xs text-slate-500">{fmtLabel(periodStart, periodEnd)} · {batchDetails.member_count} Employees</p>
//             </div>
//             <button onClick={handleStartPayroll} disabled={starting} className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-3 rounded-xl text-sm font-bold shadow-md shadow-primary disabled:opacity-50 transition-colors">
//               {starting ? "Starting..." : <><FiPlay /> Start Payroll</>}
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };
// export default RunPayroll;


import React, { useEffect, useMemo, useState } from "react";
import {
  FiPlay, FiCheckCircle, FiRefreshCw, FiChevronDown, FiChevronRight,
  FiDollarSign, FiUsers, FiTrendingDown, FiAward, FiInfo, FiLock,
} from "react-icons/fi";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../../services/api";

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const fmt = (n) =>
  Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });

const StatusBadge = ({ status }) => {
  const map = {
    DRAFT: "bg-slate-100 text-slate-600 border-slate-200",
    PREVIEWED: "bg-amber-50 text-amber-700 border-amber-200",
    CALCULATED: "bg-blue-50 text-blue-700 border-blue-200",
    APPROVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
    PAID: "bg-purple-50 text-purple-700 border-purple-200",
    CANCELLED: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${map[status] || map.DRAFT}`}>
      {status}
    </span>
  );
};

/* ─────────────── Stat Card ─────────────── */
const StatCard = ({ label, value, icon: Icon, tone = "primary", note }) => {
  const tones = {
    primary: "bg-primary-soft text-primary",
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
    amber: "bg-amber-50 text-amber-600",
  };
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center justify-between">
      <div>
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{label}</p>
        <p className="text-xl font-bold text-slate-900 mt-1.5 flex items-center gap-1">
          <FaIndianRupeeSign size={14} className="text-slate-400" />
          {value}
        </p>
        {note && <p className="text-[11px] text-slate-400 mt-1">{note}</p>}
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${tones[tone]}`}>
        <Icon size={20} />
      </div>
    </div>
  );
};

/* ─────────────── Expandable Preview Row ─────────────── */
const PreviewRow = ({ row }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <tr
        className="hover:bg-slate-50/70 cursor-pointer transition-colors"
        onClick={() => setOpen(o => !o)}
      >
        <td className="py-2.5 px-3 w-8">
          {open ? <FiChevronDown size={14} /> : <FiChevronRight size={14} />}
        </td>
        <td className="py-2.5 px-3">
          <div className="font-semibold text-slate-800">{row.employee_name}</div>
          <div className="text-[11px] text-slate-500">
            {row.employee_id} {row.designation ? `· ${row.designation}` : ""}
          </div>
        </td>
        <td className="py-2.5 px-3 text-center text-slate-600">
          {Number(row.present_days)} / {Number(row.lop_days)}
        </td>
        <td className="py-2.5 px-3 text-center text-slate-600">
          {Number(row.overtime_hours).toFixed(1)}
        </td>
        <td className="py-2.5 px-3 text-right text-slate-700">₹{fmt(row.gross)}</td>
        <td className="py-2.5 px-3 text-right text-rose-600">-{fmt(row.deductions)}</td>
        <td className="py-2.5 px-3 text-right font-bold text-emerald-700">₹{fmt(row.net)}</td>
      </tr>
      {open && (
        <tr className="bg-slate-50/50">
          <td colSpan={7} className="px-6 py-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-xs">
              <Detail label="PF (EE)"        value={row.pf_employee} />
              <Detail label="PF (ER)"        value={row.pf_employer} />
              <Detail label="ESI (EE)"       value={row.esi_employee} />
              <Detail label="ESI (ER)"       value={row.esi_employer} />
              <Detail label="Professional Tax" value={row.professional_tax} />
              <Detail label="TDS"            value={row.tds} />
              <Detail label="Late Marks"     value={row.late_marks} raw />
              <Detail label="Paid Days"      value={row.paid_days} raw />
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

const Detail = ({ label, value, raw }) => (
  <div className="flex justify-between border-b border-slate-200 py-1">
    <span className="text-slate-500">{label}</span>
    <span className="font-semibold text-slate-700">
      {raw ? value : `₹${fmt(value)}`}
    </span>
  </div>
);

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function RunPayroll() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());

  const [preview, setPreview] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [executing, setExecuting] = useState(false);

  const [runs, setRuns] = useState([]);
  const [runsLoading, setRunsLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  /* ── Load existing runs ── */
  const loadRuns = async () => {
    setRunsLoading(true);
    try {
      setRuns(await payrollAPI.listRuns());
    } catch {
      toast.error("Failed to load payroll runs");
    } finally {
      setRunsLoading(false);
    }
  };
  useEffect(() => { loadRuns(); }, []);

  /* ── Preview (dry run) ── */
  const handlePreview = async () => {
    setPreviewLoading(true);
    setPreview(null);
    try {
      const data = await payrollAPI.previewRun(month, year);
      setPreview(data);
      if (data.employee_count === 0) {
        toast.warn("No employees with active salary structures found");
      } else {
        toast.success(`Preview ready: ${data.employee_count} employees`);
      }
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Preview failed");
    } finally {
      setPreviewLoading(false);
    }
  };

  /* ── Execute ── */
  const handleExecute = async () => {
    if (!preview) return toast.warn("Run preview first");
    setExecuting(true);
    try {
      const run = await payrollAPI.executeRun(month, year);
      toast.success(`Payroll run created (#${run.id})`);
      setPreview(null);
      await loadRuns();
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Execution failed");
    } finally {
      setExecuting(false);
    }
  };

  /* ── Approve / Paid / Recalculate ── */
  const runAction = async (id, action) => {
    setActionId(id);
    try {
      if (action === "approve") await payrollAPI.approveRun(id);
      if (action === "paid") await payrollAPI.markRunPaid(id);
      if (action === "recalc") await payrollAPI.recalculateRun(id);
      toast.success(`${action === "recalc" ? "Recalculated" : action === "approve" ? "Approved" : "Marked paid"}`);
      await loadRuns();
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Action failed");
    } finally {
      setActionId(null);
    }
  };

  const busyAny = previewLoading || executing || !!actionId;

  /* ══════════ RENDER ══════════ */
  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto pb-20 space-y-6">

      {/* ── Header ── */}
      <div className="flex flex-wrap justify-between items-end gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Payroll · Run Payroll
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Run Payroll</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Attendance-driven automation with statutory compliance.
          </p>
        </div>
        <button
          onClick={loadRuns}
          disabled={runsLoading}
          className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-lg text-sm font-semibold hover:border-primary hover:text-primary transition"
        >
          <FiRefreshCw size={14} className={runsLoading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {/* ── Step 1: Configure + Preview ── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 p-5 border-b border-slate-100">
          <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">1</div>
          <h2 className="text-[15px] font-bold text-slate-900">Configure & Preview</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Month</label>
              <select
                value={month}
                onChange={e => setMonth(+e.target.value)}
                className="h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold min-w-[140px] focus:border-primary outline-none"
              >
                {MONTHS.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Year</label>
              <input
                type="number"
                value={year}
                onChange={e => setYear(+e.target.value)}
                className="h-10 px-3 w-28 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold focus:border-primary outline-none"
              />
            </div>
            <button
              onClick={handlePreview}
              disabled={busyAny}
              className="h-10 px-5 bg-primary hover:bg-primary-hover text-primary-foreground rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-50"
            >
              {previewLoading ? (
                <><FiRefreshCw size={14} className="animate-spin" /> Calculating…</>
              ) : (
                <><FiPlay size={14} /> Preview Payroll</>
              )}
            </button>
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <FiInfo size={12} />
              Preview does not save anything. Review before committing.
            </div>
          </div>

          {preview && (
            <>
              {/* KPI cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-2">
                <StatCard label="Employees"      value={preview.employee_count}                     icon={FiUsers} />
                <StatCard label="Gross"          value={`₹${fmt(preview.total_gross)}`}              icon={FiDollarSign} tone="primary" />
                <StatCard label="Deductions"     value={`₹${fmt(preview.total_deductions)}`}         icon={FiTrendingDown} tone="rose" />
                <StatCard label="Net Payout"     value={`₹${fmt(preview.total_net)}`}                icon={FiAward} tone="emerald" />
              </div>
              <p className="text-[11px] text-slate-500">
                Working days: <b>{preview.working_days}</b> · Statutory rates applied per company policy
              </p>

              {/* Preview table */}
              <div className="border border-slate-200 rounded-xl overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      {["","Employee","Present / LOP","OT (hrs)","Gross","Deductions","Net Pay"].map((h, i) => (
                        <th key={i} className={`py-2.5 px-3 text-[11px] font-bold uppercase text-slate-500 tracking-wider ${
                          ["Gross","Deductions","Net Pay"].includes(h) ? "text-right" : h === "Present / LOP" || h === "OT (hrs)" ? "text-center" : ""
                        }`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {preview.rows.map(r => <PreviewRow key={r.user_id} row={r} />)}
                    {preview.rows.length === 0 && (
                      <tr><td colSpan={7} className="py-8 text-center text-slate-500">No employees to process.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Execute button */}
              <div className="flex justify-end pt-3 border-t border-slate-100">
                <button
                  onClick={handleExecute}
                  disabled={executing}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  {executing ? <><FiRefreshCw size={14} className="animate-spin" /> Executing…</> : <><FiCheckCircle size={14} /> Execute Payroll</>}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Step 2: Existing Runs ── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 p-5 border-b border-slate-100">
          <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold">2</div>
          <h2 className="text-[15px] font-bold text-slate-900">Payroll Runs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {["Period","Status","Employees","Gross","Deductions","Net","Actions"].map((h, i) => (
                  <th key={i} className={`py-3 px-4 text-[11px] font-bold uppercase text-slate-500 tracking-wider ${
                    i >= 3 && i <= 5 ? "text-right" : ""
                  }`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {runsLoading && (
                <tr><td colSpan={7} className="py-8 text-center text-slate-500">Loading…</td></tr>
              )}
              {!runsLoading && runs.length === 0 && (
                <tr><td colSpan={7} className="py-10 text-center text-slate-500">
                  No payroll runs yet. Preview and execute your first run above.
                </td></tr>
              )}
              {runs.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-semibold text-slate-800">
                    {MONTHS[r.month - 1]} {r.year}
                  </td>
                  <td className="py-3 px-4"><StatusBadge status={r.status} /></td>
                  <td className="py-3 px-4 text-slate-600">{r.employee_count}</td>
                  <td className="py-3 px-4 text-right text-slate-700">₹{fmt(r.total_gross)}</td>
                  <td className="py-3 px-4 text-right text-rose-600">₹{fmt(r.total_deductions)}</td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-700">₹{fmt(r.total_net)}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      {(r.status === "CALCULATED" || r.status === "DRAFT") && (
                        <button
                          onClick={() => runAction(r.id, "recalc")}
                          disabled={busyAny}
                          className="text-xs px-2.5 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold disabled:opacity-50"
                        >
                          Recalculate
                        </button>
                      )}
                      {r.status === "CALCULATED" && (
                        <button
                          onClick={() => runAction(r.id, "approve")}
                          disabled={busyAny}
                          className="text-xs px-2.5 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold disabled:opacity-50 flex items-center gap-1"
                        >
                          {actionId === r.id ? <FiRefreshCw size={11} className="animate-spin" /> : <FiLock size={11} />}
                          Approve
                        </button>
                      )}
                      {r.status === "APPROVED" && (
                        <button
                          onClick={() => runAction(r.id, "paid")}
                          disabled={busyAny}
                          className="text-xs px-2.5 py-1.5 rounded-md bg-purple-600 hover:bg-purple-700 text-white font-semibold disabled:opacity-50"
                        >
                          Mark Paid
                        </button>
                      )}
                      {r.status === "PAID" && (
                        <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                          <FiCheckCircle size={12} /> Paid
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}