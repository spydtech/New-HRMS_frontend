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
//       <h1 className="text-[#E65F2B] lg:text-lg text-sm font-semibold mb-4">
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
//               className="border bg-[#E65F2B] font-semibold text-white px-5 py-1 rounded-lg "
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
//                 <strong className="text-[#E65F2B]">Payroll Type:</strong>{" "}
//                 <span>{payrollDetails.type}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong className="text-[#E65F2B]">Employees in Batch:</strong>
//                 <span>{payrollDetails.employeesInBatch}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong className="text-[#E65F2B]">Processed Employees:</strong>
//                 <span>{payrollDetails.processedEmployees}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong className="text-[#E65F2B]">Remaining Employees:</strong>
//                 <span>{payrollDetails.remainingEmployees}</span>
//               </p>
//               <p className="flex md:justify-between gap-x-3">
//                 <strong className="text-[#E65F2B]">Total Days:</strong>
//                 <span>{payrollDetails.totalDays}</span>
//               </p>
//               <p className="flex flex-col lg:flex-row lg:justify-between lg:gap-x-3">
//                 <strong className="whitespace-nowrap text-[#E65F2B]">
//                   Payroll Started On:
//                 </strong>
//                 <span>{payrollDetails.startedOn}</span>
//               </p>
//               <p className="flex flex-col lg:flex-row lg:justify-between lg:gap-x-3">
//                 <strong className="whitespace-nowrap text-[#E65F2B]">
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
//                   <div className="md:w-8 md:h-8 w-6 h-6 max-md:text-xs flex items-center justify-center rounded-full border-2 border-[#E65F2B] text-[#E65F2B]">
//                     {step.number}
//                   </div>
//                   <div className="border border-r-4 p-2 bg-white shadow-md rounded-lg border-r-[#E65F2B] md:w-[230px] max-md:w-[180px] lg:w-[410px]">
//                     <h3 className="md:text-lg font-semibold text-[#E65F2B]">{step.title}</h3>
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









import React, { useEffect, useState } from "react";
import { FiCalendar, FiPlay } from "react-icons/fi";
import { toast } from "react-toastify";
import PayrollSummary from "../payrollSummary/PayrollSummary";
import { payrollAPI } from "../../../../services/api";

const toISO = (d) => d.toISOString().split('T')[0];
const monthPeriod = (offset = 0) => { const now = new Date(); return { start: toISO(new Date(now.getFullYear(), now.getMonth() + offset, 1)), end: toISO(new Date(now.getFullYear(), now.getMonth() + offset + 1, 0)) }; };
const fmtLabel = (s, e) => (!s || !e) ? "—" : `${new Date(s).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} to ${new Date(e).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}`;

const RunPayroll = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [batchDetails, setBatchDetails] = useState(null);
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");
  const [starting, setStarting] = useState(false);
  const [activeRunId, setActiveRunId] = useState(() => { const s = localStorage.getItem("HR_PAYROLL_ACTIVE_RUN"); return s ? Number(s) : null; });

  useEffect(() => { if (activeRunId != null) localStorage.setItem("HR_PAYROLL_ACTIVE_RUN", String(activeRunId)); else localStorage.removeItem("HR_PAYROLL_ACTIVE_RUN"); }, [activeRunId]);
  useEffect(() => { const p = monthPeriod(0); setPeriodStart(p.start); setPeriodEnd(p.end); }, []);
  useEffect(() => { (async () => { try { const res = await payrollAPI.listBatches(); setBatches(Array.isArray(res.data) ? res.data : []); } catch { toast.error("Failed to load batches"); } })(); }, []);

  const handleBatchChange = async (e) => { const id = e.target.value; setSelectedBatchId(id); if (!id) return setBatchDetails(null); try { const res = await payrollAPI.getBatch(id); setBatchDetails(res.data); } catch { toast.error("Failed"); } };

  const handleStartPayroll = async () => {
    if (!selectedBatchId || !batchDetails?.member_count) return toast.error("Invalid batch or no members");
    setStarting(true);
    try {
      const res = await payrollAPI.createRun({ batchId: Number(selectedBatchId), payPeriodStart: periodStart, payPeriodEnd: periodEnd, payrollType: batchDetails.payrollType || "Monthly", notes: null });
      if (!res?.data?.id) return toast.error("No run ID returned");
      toast.success("Payroll started"); setActiveRunId(Number(res.data.id));
    } catch (err) { toast.error(err?.response?.data?.detail || "Failed"); } finally { setStarting(false); }
  };

  if (activeRunId != null) return <PayrollSummary runId={activeRunId} onBack={() => setActiveRunId(null)} />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Run Payroll</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Select Batch</label>
            <select value={selectedBatchId} onChange={handleBatchChange} className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none">
              <option value="">Choose a batch...</option>
              {batches.map(b => <option key={b.id} value={b.id}>{b.name} ({b.member_count})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Pay Period</label>
            <div className="flex items-center gap-2">
              <input type="date" value={periodStart} onChange={(e) => setPeriodStart(e.target.value)} className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
              <span className="text-slate-400">to</span>
              <input type="date" value={periodEnd} onChange={(e) => setPeriodEnd(e.target.value)} className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
          </div>
        </div>
        {batchDetails && (
          <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
            <div>
              <p className="text-sm font-bold text-slate-800">{batchDetails.name}</p>
              <p className="text-xs text-slate-500">{fmtLabel(periodStart, periodEnd)} · {batchDetails.member_count} Employees</p>
            </div>
            <button onClick={handleStartPayroll} disabled={starting} className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-3 rounded-xl text-sm font-bold shadow-md shadow-primary disabled:opacity-50 transition-colors">
              {starting ? "Starting..." : <><FiPlay /> Start Payroll</>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default RunPayroll;