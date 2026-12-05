// import React from "react";

// import Activity from "./Activity";
// import EmployeeSummary from "./EmployeeSummary";

// const PayrollSummary = ({
//   payPeriod,
//   payrollType,
//   batchName,
//   totalEmployees,
//   employees,
// }) => {
//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div>
//         <h1 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//           Payroll / PayPeriod:{" "}
//           <span className="text-[#0098F1]">{payPeriod}</span>
//         </h1>
//         <div className="flex flex-col lg:flex-row justify-between items-center mb-4 border-b pb-2 border-gray-700">
//           <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:gap-x-5">
//             <button className="border border-gray-700 text-gray-700 bg-white px-5 py-1 rounded-lg font-semibold">
//               Void Payroll
//             </button>
//             <button className="border bg-gray-700 text-white px-5 py-1 rounded-lg font-semibold">
//               Submit for Process
//             </button>
//           </div>
//         </div>
//         <div className="grid md:grid-cols-3 gap-4 ">
//           <div className=" rounded-md leading-7">
//             <h2 className="text-lg font-bold mb-2 text-black className='text-[#0098F1]'">
//               Payroll Summary
//             </h2>
//             <p>
//               <strong className="text-[#0098F1]">Payroll Type: </strong>
//               {payrollType}
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Batch: </strong>
//               {batchName}
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Employee Count: </strong>{" "}
//               {totalEmployees}
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Gross: </strong> ₹64,900.00
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Net Amount: </strong>{" "}
//               ₹59,629.78
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Loss Of Pay: </strong> ₹0.00
//             </p>
//           </div>
//           <div className=" rounded-md leading-7">
//             <h2 className="text-lg font-bold mb-2 text-black">TDS Summary</h2>
//             <p>
//               <strong className="text-[#0098F1]">Income Tax: </strong> ₹3,144.44
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Surcharge: </strong> ₹0.00
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">CESS: </strong> ₹125.78
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Total TDS: </strong> ₹3,270.22
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Total TDS Rounded: </strong>{" "}
//               ₹3,271.00
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Employees (count): </strong>
//               {totalEmployees}
//             </p>
//           </div>
//           <div className="rounded-md leading-7">
//             <h2 className="text-lg font-bold mb-2 text-black">PF Summary</h2>
//             <p>
//               <strong className="text-[#0098F1]">
//                 Employee Contribution:{" "}
//               </strong>{" "}
//               ₹1,800.00
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">
//                 Employer Contribution:{" "}
//               </strong>{" "}
//               ₹1,500.00
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Total PF: </strong> ₹3,300.00
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">PF Rounded: </strong> ₹3,300.00
//             </p>
//             <p>
//               <strong className="text-[#0098F1]">Employees (count): </strong>
//               {totalEmployees}
//             </p>
//           </div>
//         </div>
//       </div>

//       <EmployeeSummary employees={employees} />

//       <Activity />
//     </div>
//   );
// };

// export default PayrollSummary;





// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import Activity from "./Activity";
// import EmployeeSummary from "./EmployeeSummary";
// import { payrollAPI } from "../../../../services/api";

// const fmt = (n) =>
//   Number(n || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

// const PayrollSummary = ({ runId, onBack }) => {
//   const [run, setRun] = useState(null);
//   const [payslips, setPayslips] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [submitting, setSubmitting] = useState(false);

//   // ------------------------------------------------------------------
//   // Load run + payslips
//   // ------------------------------------------------------------------
//   const load = async () => {
//     if (!runId) {
//       setLoading(false);
//       setError("No payroll run selected.");
//       return;
//     }

//     setLoading(true);
//     setError(null);

//     try {
//       const runRes = await payrollAPI.getRun(runId);
//       setRun(runRes.data);

//       // Fetch payslips separately so a failure here doesn't break
//       // the run render
//       try {
//         const slipsRes = await payrollAPI.listRunPayslips(runId);
//         setPayslips(Array.isArray(slipsRes.data) ? slipsRes.data : []);
//       } catch (slipErr) {
//         console.error("[PayrollSummary] payslips fetch failed:", slipErr);
//         setPayslips([]);
//         const d = slipErr?.response?.data?.detail;
//         toast.error(typeof d === "string" ? d : "Failed to load payslips");
//       }
//     } catch (err) {
//       console.error("[PayrollSummary] run fetch failed:", err);
//       const d = err?.response?.data?.detail;
//       const msg = typeof d === "string" ? d : err?.message || "Failed to load payroll";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       // ALWAYS runs, no matter what
//       setLoading(false);
//     }
//   };

//   // Depend on the stringified id so the effect can't miss a change
//   const runIdKey = runId == null ? "" : String(runId);

//   useEffect(() => {
//     console.log("[PayrollSummary] effect fired, runId =", runIdKey);
//     load();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [runIdKey]);

//   // ------------------------------------------------------------------
//   // Actions
//   // ------------------------------------------------------------------
//   const handleSubmit = async () => {
//     if (!run) return;
//     setSubmitting(true);
//     try {
//       await payrollAPI.completeRun(run.id);
//       toast.success("Payroll submitted");
//       await load();
//     } catch (err) {
//       const d = err?.response?.data?.detail;
//       toast.error(typeof d === "string" ? d : "Failed to submit");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleVoid = async () => {
//     if (!run) return;
//     if (!window.confirm("Void this payroll run?")) return;
//     try {
//       await payrollAPI.voidRun(run.id);
//       toast.success("Payroll voided");
//       onBack?.();
//     } catch (err) {
//       const d = err?.response?.data?.detail;
//       toast.error(typeof d === "string" ? d : "Failed to void");
//     }
//   };

//   // ------------------------------------------------------------------
//   // Render
//   // ------------------------------------------------------------------
//   if (loading) {
//     return (
//       <div className="p-4 mt-4 min-h-screen text-center text-gray-500">
//         Loading payroll...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-4 mt-4 min-h-screen text-center">
//         <p className="text-red-500 font-semibold mb-3">{error}</p>
//         {onBack && (
//           <button
//             onClick={onBack}
//             className="px-3 py-1 bg-gray-300 rounded-md text-sm"
//           >
//             ← Back
//           </button>
//         )}
//       </div>
//     );
//   }

//   if (!run) {
//     return (
//       <div className="p-4 mt-4 min-h-screen text-center text-gray-500">
//         Payroll run not found.
//       </div>
//     );
//   }

//   const payPeriodLabel = `${new Date(run.pay_period_start).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} to ${new Date(run.pay_period_end).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}`;

//   const employees = payslips.map((p) => ({
//     id: p.id,
//     name: p.user?.name || `User #${p.user_id}`,
//     gross: Number(p.gross),
//     actualGross: Number(p.actual_gross),
//     basic: Number(p.basic),
//     allowances: Number(p.allowances),
//     deductions: Number(p.total_deductions),
//     lossOfPay: Number(p.lop_amount),
//     incomeTax: Number(p.income_tax),
//     surcharge: Number(p.surcharge),
//     cess: Number(p.cess),
//     netAmount: Number(p.net_amount),
//   }));

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       {onBack && (
//         <button
//           onClick={onBack}
//           className="mb-3 px-3 py-1 bg-gray-300 rounded-md text-sm"
//         >
//           ← Back
//         </button>
//       )}
//       <h1 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         Payroll / PayPeriod: <span className="text-[#0098F1]">{payPeriodLabel}</span>
//       </h1>

//       <div className="flex flex-col lg:flex-row justify-between items-center mb-4 border-b pb-2 border-gray-700">
//         <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:gap-x-5">
//           <button
//             onClick={handleVoid}
//             className="border border-gray-700 text-gray-700 bg-white px-5 py-1 rounded-lg font-semibold"
//           >
//             Void Payroll
//           </button>
//           <button
//             onClick={handleSubmit}
//             disabled={submitting || run.status === "Completed"}
//             className={`border text-white px-5 py-1 rounded-lg font-semibold ${
//               run.status === "Completed"
//                 ? "bg-green-600 cursor-default"
//                 : submitting
//                 ? "bg-gray-400"
//                 : "bg-gray-700"
//             }`}
//           >
//             {run.status === "Completed"
//               ? "Completed ✓"
//               : submitting
//               ? "Submitting..."
//               : "Submit for Process"}
//           </button>
//         </div>
//         <div className="text-sm text-gray-500 mt-2 lg:mt-0">
//           Status: <b>{run.status}</b>
//         </div>
//       </div>

//       <div className="grid md:grid-cols-3 gap-4">
//         <div className="rounded-md leading-7">
//           <h2 className="text-lg font-bold mb-2 text-black">Payroll Summary</h2>
//           <p>
//             <strong className="text-[#0098F1]">Payroll Type: </strong>
//             {run.payroll_type}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Batch: </strong>
//             {run.batch_id ?? "—"}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Employee Count: </strong>
//             {run.total_employees}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Gross: </strong> ₹{fmt(run.total_gross)}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Net Amount: </strong> ₹{fmt(run.total_net)}
//           </p>
//         </div>

//         <div className="rounded-md leading-7">
//           <h2 className="text-lg font-bold mb-2 text-black">TDS Summary</h2>
//           <p>
//             <strong className="text-[#0098F1]">Income Tax: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.income_tax), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Surcharge: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.surcharge), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">CESS: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.cess), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Total TDS: </strong> ₹
//             {fmt(run.total_tds)}
//           </p>
//         </div>

//         <div className="rounded-md leading-7">
//           <h2 className="text-lg font-bold mb-2 text-black">PF Summary</h2>
//           <p>
//             <strong className="text-[#0098F1]">Employee Contribution: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.pf_employee), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Employer Contribution: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.pf_employer), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Total PF: </strong> ₹
//             {fmt(run.total_pf)}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Employees: </strong>
//             {run.total_employees}
//           </p>
//         </div>
//       </div>

//       <EmployeeSummary employees={employees} />
//       <Activity />
//     </div>
//   );
// };

// export default PayrollSummary;





// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import Activity from "./Activity";
// import EmployeeSummary from "./EmployeeSummary";
// import { payrollAPI } from "../../../../services/api";

// const fmt = (n) =>
//   Number(n || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

// const PayrollSummary = ({ runId, onBack }) => {
//   const [run, setRun] = useState(null);
//   const [payslips, setPayslips] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [submitting, setSubmitting] = useState(false);

//   const runIdKey = runId == null ? "" : String(runId);

//   useEffect(() => {
//     console.log("[PayrollSummary] effect fired, runId =", runIdKey);

//     // Empty runId → don't hit the API. Show a friendly empty state.
//     if (!runIdKey) {
//       setLoading(false);
//       setRun(null);
//       setPayslips([]);
//       return;
//     }

//     let cancelled = false;

//     (async () => {
//       setLoading(true);
//       setError(null);

//       try {
//         const runRes = await payrollAPI.getRun(runIdKey);
//         if (cancelled) return;
//         setRun(runRes.data);

//         try {
//           const slipsRes = await payrollAPI.listRunPayslips(runIdKey);
//           if (cancelled) return;
//           setPayslips(Array.isArray(slipsRes.data) ? slipsRes.data : []);
//         } catch (slipErr) {
//           if (cancelled) return;
//           console.error("[PayrollSummary] payslips fetch failed:", slipErr);
//           setPayslips([]);
//           const d = slipErr?.response?.data?.detail;
//           toast.error(typeof d === "string" ? d : "Failed to load payslips");
//         }
//       } catch (err) {
//         if (cancelled) return;
//         console.error("[PayrollSummary] run fetch failed:", err);
//         const d = err?.response?.data?.detail;
//         const msg =
//           typeof d === "string" ? d : err?.message || "Failed to load payroll";
//         setError(msg);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();

//     return () => {
//       cancelled = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [runIdKey]);

//   const handleSubmit = async () => {
//     if (!run) return;
//     setSubmitting(true);
//     try {
//       await payrollAPI.completeRun(run.id);
//       toast.success("Payroll submitted");
//       // Refetch only the run header, no need to reload payslips
//       const runRes = await payrollAPI.getRun(run.id);
//       setRun(runRes.data);
//     } catch (err) {
//       const d = err?.response?.data?.detail;
//       toast.error(typeof d === "string" ? d : "Failed to submit");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleVoid = async () => {
//     if (!run) return;
//     if (!window.confirm("Void this payroll run?")) return;
//     try {
//       await payrollAPI.voidRun(run.id);
//       toast.success("Payroll voided");
//       onBack?.();
//     } catch (err) {
//       const d = err?.response?.data?.detail;
//       toast.error(typeof d === "string" ? d : "Failed to void");
//     }
//   };

//   // ------------------------------------------------------------------
//   // Render
//   // ------------------------------------------------------------------

//   // No runId → friendly empty state (NOT an error)
//   if (!runIdKey) {
//     return (
//       <div className="p-4 mt-4 min-h-screen flex flex-col items-center justify-center text-center">
//         <p className="text-gray-600 text-lg mb-1">No payroll run selected.</p>
//         <p className="text-gray-400 text-sm mb-4">
//           Start one from the <b>Run Payroll</b> tab, or pick an existing batch.
//         </p>
//         {onBack && (
//           <button
//             onClick={onBack}
//             className="px-4 py-2 bg-[#0098F1] text-white rounded-md text-sm"
//           >
//             ← Back to Batch Selection
//           </button>
//         )}
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="p-4 mt-4 min-h-screen text-center text-gray-500">
//         Loading payroll...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-4 mt-4 min-h-screen text-center">
//         <p className="text-red-500 font-semibold mb-3">{error}</p>
//         {onBack && (
//           <button
//             onClick={onBack}
//             className="px-3 py-1 bg-gray-300 rounded-md text-sm"
//           >
//             ← Back
//           </button>
//         )}
//       </div>
//     );
//   }

//   if (!run) {
//     return (
//       <div className="p-4 mt-4 min-h-screen text-center text-gray-500">
//         Payroll run not found.
//       </div>
//     );
//   }

//   const payPeriodLabel = `${new Date(run.pay_period_start).toLocaleDateString(
//     "en-GB",
//     { day: "2-digit", month: "short", year: "numeric" }
//   )} to ${new Date(run.pay_period_end).toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   })}`;

//   const employees = payslips.map((p) => ({
//     id: p.id,
//     name: p.user?.name || `User #${p.user_id}`,
//     gross: Number(p.gross),
//     actualGross: Number(p.actual_gross),
//     basic: Number(p.basic),
//     allowances: Number(p.allowances),
//     deductions: Number(p.total_deductions),
//     lossOfPay: Number(p.lop_amount),
//     incomeTax: Number(p.income_tax),
//     surcharge: Number(p.surcharge),
//     cess: Number(p.cess),
//     netAmount: Number(p.net_amount),
//   }));

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       {onBack && (
//         <button
//           onClick={onBack}
//           className="mb-3 px-3 py-1 bg-gray-300 rounded-md text-sm"
//         >
//           ← Back
//         </button>
//       )}

//       <h1 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         Payroll / PayPeriod:{" "}
//         <span className="text-[#0098F1]">{payPeriodLabel}</span>
//       </h1>

//       <div className="flex flex-col lg:flex-row justify-between items-center mb-4 border-b pb-2 border-gray-700">
//         <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:gap-x-5">
//           <button
//             onClick={handleVoid}
//             className="border border-gray-700 text-gray-700 bg-white px-5 py-1 rounded-lg font-semibold"
//           >
//             Void Payroll
//           </button>
//           <button
//             onClick={handleSubmit}
//             disabled={submitting || run.status === "Completed"}
//             className={`border text-white px-5 py-1 rounded-lg font-semibold ${
//               run.status === "Completed"
//                 ? "bg-green-600 cursor-default"
//                 : submitting
//                 ? "bg-gray-400"
//                 : "bg-gray-700"
//             }`}
//           >
//             {run.status === "Completed"
//               ? "Completed ✓"
//               : submitting
//               ? "Submitting..."
//               : "Submit for Process"}
//           </button>
//         </div>
//         <div className="text-sm text-gray-500 mt-2 lg:mt-0">
//           Status: <b>{run.status}</b>
//         </div>
//       </div>

//       <div className="grid md:grid-cols-3 gap-4">
//         {/* Payroll Summary */}
//         <div className="rounded-md leading-7">
//           <h2 className="text-lg font-bold mb-2 text-black">Payroll Summary</h2>
//           <p>
//             <strong className="text-[#0098F1]">Payroll Type: </strong>
//             {run.payroll_type}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Batch: </strong>
//             {run.batch_id ?? "—"}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Employee Count: </strong>
//             {run.total_employees}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Gross: </strong> ₹
//             {fmt(run.total_gross)}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Net Amount: </strong> ₹
//             {fmt(run.total_net)}
//           </p>
//         </div>

//         {/* TDS Summary */}
//         <div className="rounded-md leading-7">
//           <h2 className="text-lg font-bold mb-2 text-black">TDS Summary</h2>
//           <p>
//             <strong className="text-[#0098F1]">Income Tax: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.income_tax), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Surcharge: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.surcharge), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">CESS: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.cess), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Total TDS: </strong> ₹
//             {fmt(run.total_tds)}
//           </p>
//         </div>

//         {/* PF Summary */}
//         <div className="rounded-md leading-7">
//           <h2 className="text-lg font-bold mb-2 text-black">PF Summary</h2>
//           <p>
//             <strong className="text-[#0098F1]">Employee Contribution: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.pf_employee), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Employer Contribution: </strong> ₹
//             {fmt(payslips.reduce((s, p) => s + Number(p.pf_employer), 0))}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Total PF: </strong> ₹
//             {fmt(run.total_pf)}
//           </p>
//           <p>
//             <strong className="text-[#0098F1]">Employees: </strong>
//             {run.total_employees}
//           </p>
//         </div>
//       </div>

//       <EmployeeSummary employees={employees} />
//       <Activity />
//     </div>
//   );
// };

// export default PayrollSummary;





// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { FiArrowLeft, FiCheckCircle, FiXCircle } from "react-icons/fi";
// import Activity from "./Activity";
// import EmployeeSummary from "./EmployeeSummary";
// import { payrollAPI } from "../../../../services/api";

// const PayrollSummary = ({ runId, onBack }) => {
//   const [run, setRun] = useState(null);
//   const [payslips, setPayslips] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!runId) {
//       setLoading(false);
//       return;
//     }

//     let cancelled = false;

//     (async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const runRes = await payrollAPI.getRun(runId);
//         if (cancelled) return;
//         setRun(runRes.data);

//         const slipsRes = await payrollAPI.listRunPayslips(runId);
//         if (cancelled) return;
//         setPayslips(Array.isArray(slipsRes.data) ? slipsRes.data : []);
//       } catch (err) {
//         if (cancelled) return;
//         const msg = err?.response?.data?.detail || "Failed to load payroll summary";
//         setError(msg);
//         toast.error(msg);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();

//     return () => { cancelled = true; };
//   }, [runId]);

//   const handleSubmit = async () => {
//     if (!run) return;
//     try {
//       await payrollAPI.completeRun(run.id);
//       toast.success("Submitted");
//       const r = await payrollAPI.getRun(run.id);
//       setRun(r.data);
//     } catch {
//       toast.error("Failed to submit");
//     }
//   };

//   const handleVoid = async () => {
//     if (!run || !window.confirm("Are you sure you want to void this payroll run? This action cannot be undone.")) return;
//     try {
//       await payrollAPI.voidRun(run.id);
//       toast.success("Payroll voided");
//       onBack?.();
//     } catch {
//       toast.error("Failed to void");
//     }
//   };

//   const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });

//   // 1. Handle No Run ID (Empty State)
//   if (!runId) {
//     return (
//       <div className="p-10 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200 shadow-sm min-h-[400px]">
//         <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
//           <FiCheckCircle size={32} className="text-slate-300" />
//         </div>
//         <p className="text-slate-700 text-lg font-bold mb-1">No Payroll Run Selected</p>
//         <p className="text-slate-500 text-sm mb-6">Please select a batch and start a payroll run to view the summary.</p>
//         {onBack && (
//           <button onClick={onBack} className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground rounded-lg font-bold text-sm shadow-sm shadow-primary-sm transition-colors">
//             Back to Batch Selection
//           </button>
//         )}
//       </div>
//     );
//   }

//   // 2. Handle Loading State
//   if (loading) {
//     return (
//       <div className="p-10 flex flex-col items-center justify-center text-slate-400 min-h-[400px]">
//         <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
//         <p className="text-sm font-medium">Loading payroll details...</p>
//       </div>
//     );
//   }

//   // 3. Handle Error State
//   if (error || !run) {
//     return (
//       <div className="p-10 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-rose-200 shadow-sm min-h-[400px]">
//         <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4">
//           <FiXCircle size={32} className="text-rose-500" />
//         </div>
//         <p className="text-rose-600 text-lg font-bold mb-1">Failed to Load Payroll</p>
//         <p className="text-slate-500 text-sm mb-6">{error || "The payroll run could not be found."}</p>
//         {onBack && (
//           <button onClick={onBack} className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-bold text-sm shadow-sm transition-colors hover:bg-slate-200">
//             Go Back
//           </button>
//         )}
//       </div>
//     );
//   }

//   // 4. Success State - Render Data
//   const employees = payslips.map(p => ({
//     id: p.id,
//     name: p.user?.name || `User #${p.user_id}`,
//     gross: Number(p.gross),
//     actualGross: Number(p.actual_gross),
//     basic: Number(p.basic),
//     allowances: Number(p.allowances),
//     deductions: Number(p.total_deductions),
//     lossOfPay: Number(p.lop_amount),
//     incomeTax: Number(p.income_tax),
//     surcharge: Number(p.surcharge),
//     cess: Number(p.cess),
//     netAmount: Number(p.net_amount)
//   }));

//   return (
//     <div className="space-y-6 animate-in fade-in duration-300">
//       <div className="flex items-center gap-3">
//         {onBack && (
//           <button onClick={onBack} className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors">
//             <FiArrowLeft size={16} className="text-slate-600" />
//           </button>
//         )}
//         <div>
//           <h1 className="text-xl font-bold text-slate-800">Payroll Summary</h1>
//           <p className="text-xs text-slate-500">
//             {new Date(run.pay_period_start).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} to {new Date(run.pay_period_end).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
//           <p className="text-xs text-slate-400 font-bold uppercase">Total Gross</p>
//           <p className="text-2xl font-bold text-slate-800 mt-1">₹{fmt(run.total_gross)}</p>
//         </div>
//         <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
//           <p className="text-xs text-slate-400 font-bold uppercase">Total Net Pay</p>
//           <p className="text-2xl font-bold text-primary mt-1">₹{fmt(run.total_net)}</p>
//         </div>
//         <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center">
//           <div>
//             <p className="text-xs text-slate-400 font-bold uppercase">Status</p>
//             <p className={`text-lg font-bold mt-1 ${run.status === "Completed" ? "text-emerald-500" : "text-amber-500"}`}>{run.status}</p>
//           </div>
//           <div className="flex flex-col gap-2">
//             <button onClick={handleVoid} className="px-4 py-2 border border-rose-200 text-rose-600 text-xs font-bold rounded-lg hover:bg-rose-50 transition-colors">Void</button>
//             <button onClick={handleSubmit} disabled={run.status === "Completed"} className="px-4 py-2 bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold rounded-lg shadow-sm shadow-primary-sm disabled:opacity-50 transition-colors">
//               {run.status === "Completed" ? "Completed" : "Submit for Processing"}
//             </button>
//           </div>
//         </div>
//       </div>

//       <EmployeeSummary employees={employees} />
//       <Activity />
//     </div>
//   );
// };

// export default PayrollSummary;







// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { FiArrowLeft, FiCheckCircle, FiXCircle } from "react-icons/fi";
// import Activity from "./Activity";
// import EmployeeSummary from "./EmployeeSummary";
// import { payrollAPI } from "../../../../services/api";

// const PayrollSummary = ({ runId, onBack, onCompleted }) => {
//   const [run, setRun] = useState(null);
//   const [payslips, setPayslips] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!runId) {
//       setLoading(false);
//       return;
//     }
//     let cancelled = false;
//     (async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const runRes = await payrollAPI.getRun(runId);
//         if (cancelled) return;
//         setRun(runRes.data);
//         const slipsRes = await payrollAPI.listRunPayslips(runId);
//         if (cancelled) return;
//         setPayslips(Array.isArray(slipsRes.data) ? slipsRes.data : []);
//       } catch (err) {
//         if (cancelled) return;
//         const msg = err?.response?.data?.detail || "Failed to load payroll summary";
//         setError(msg);
//         toast.error(msg);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => { cancelled = true; };
//   }, [runId]);

//   const handleSubmit = async () => {
//     if (!run) return;
//     try {
//       await payrollAPI.completeRun(run.id);
//       toast.success("Payroll submitted");
//       const r = await payrollAPI.getRun(run.id);
//       setRun(r.data);
//       // ✅ Reset the active run so next visit starts fresh
//       onCompleted?.();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to submit");
//     }
//   };

//   const handleVoid = async () => {
//     if (!run) return;
//     if (!window.confirm("Void this payroll run? This cannot be undone.")) return;
//     try {
//       await payrollAPI.voidRun(run.id);
//       toast.success("Payroll voided");
//       onBack?.();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to void");
//     }
//   };

//   const fmt = (n) =>
//     Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });

//   if (!runId) {
//     return (
//       <div className="p-10 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200 shadow-sm min-h-[400px]">
//         <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
//           <FiCheckCircle size={32} className="text-slate-300" />
//         </div>
//         <p className="text-slate-700 text-lg font-bold mb-1">No Payroll Run Selected</p>
//         <p className="text-slate-500 text-sm mb-6">
//           Please select a batch and start a payroll run to view the summary.
//         </p>
//         {onBack && (
//           <button
//             onClick={onBack}
//             className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground rounded-lg font-bold text-sm shadow-sm shadow-primary-sm transition-colors"
//           >
//             Back to Batch Selection
//           </button>
//         )}
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="p-10 flex flex-col items-center justify-center text-slate-400 min-h-[400px]">
//         <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
//         <p className="text-sm font-medium">Loading payroll details...</p>
//       </div>
//     );
//   }

//   if (error || !run) {
//     return (
//       <div className="p-10 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-rose-200 shadow-sm min-h-[400px]">
//         <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4">
//           <FiXCircle size={32} className="text-rose-500" />
//         </div>
//         <p className="text-rose-600 text-lg font-bold mb-1">Failed to Load Payroll</p>
//         <p className="text-slate-500 text-sm mb-6">{error || "The payroll run could not be found."}</p>
//         {onBack && (
//           <button
//             onClick={onBack}
//             className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-bold text-sm shadow-sm transition-colors hover:bg-slate-200"
//           >
//             Go Back
//           </button>
//         )}
//       </div>
//     );
//   }

//   const employees = payslips.map((p) => ({
//     id: p.id,
//     name: p.user?.name || `User #${p.user_id}`,
//     gross: Number(p.gross),
//     actualGross: Number(p.actual_gross),
//     basic: Number(p.basic),
//     allowances: Number(p.allowances),
//     deductions: Number(p.total_deductions),
//     lossOfPay: Number(p.lop_amount),
//     incomeTax: Number(p.income_tax),
//     surcharge: Number(p.surcharge),
//     cess: Number(p.cess),
//     netAmount: Number(p.net_amount),
//   }));

//   return (
//     <div className="space-y-6 animate-in fade-in duration-300">
//       <div className="flex items-center gap-3">
//         {onBack && (
//           <button
//             onClick={onBack}
//             className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors"
//           >
//             <FiArrowLeft size={16} className="text-slate-600" />
//           </button>
//         )}
//         <div>
//           <h1 className="text-xl font-bold text-slate-800">Payroll Summary</h1>
//           <p className="text-xs text-slate-500">
//             {new Date(run.pay_period_start).toLocaleDateString("en-GB", {
//               day: "2-digit",
//               month: "short",
//               year: "numeric",
//             })}{" "}
//             to{" "}
//             {new Date(run.pay_period_end).toLocaleDateString("en-GB", {
//               day: "2-digit",
//               month: "short",
//               year: "numeric",
//             })}
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
//           <p className="text-xs text-slate-400 font-bold uppercase">Total Gross</p>
//           <p className="text-2xl font-bold text-slate-800 mt-1">₹{fmt(run.total_gross)}</p>
//         </div>
//         <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
//           <p className="text-xs text-slate-400 font-bold uppercase">Total Net Pay</p>
//           <p className="text-2xl font-bold text-primary mt-1">₹{fmt(run.total_net)}</p>
//         </div>
//         <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center">
//           <div>
//             <p className="text-xs text-slate-400 font-bold uppercase">Status</p>
//             <p
//               className={`text-lg font-bold mt-1 ${
//                 run.status === "Completed" ? "text-emerald-500" : "text-amber-500"
//               }`}
//             >
//               {run.status}
//             </p>
//           </div>
//           <div className="flex flex-col gap-2">
//             <button
//               onClick={handleVoid}
//               disabled={run.status === "Completed" || run.status === "Voided"}
//               className="px-4 py-2 border border-rose-200 text-rose-600 text-xs font-bold rounded-lg hover:bg-rose-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
//             >
//               Void
//             </button>
//             <button
//               onClick={handleSubmit}
//               disabled={run.status === "Completed" || run.status === "Voided"}
//               className="px-4 py-2 bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold rounded-lg shadow-sm shadow-primary-sm disabled:opacity-50 transition-colors"
//             >
//               {run.status === "Completed" ? "Completed" : "Submit for Processing"}
//             </button>
//           </div>
//         </div>
//       </div>

//       <EmployeeSummary employees={employees} />
//       <Activity />
//     </div>
//   );
// };

// export default PayrollSummary;









import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiArrowLeft, FiCheckCircle, FiXCircle } from "react-icons/fi";
import Activity from "./Activity";
import EmployeeSummary from "./EmployeeSummary";
import { payrollAPI } from "../../../../services/api";
import { money, fmtPeriod } from "../../../../utils/format";

const PayrollSummary = ({ runId, onBack, onCompleted }) => {
  const [run, setRun] = useState(null);
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!runId) { setLoading(false); return; }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const runRes = await payrollAPI.getRun(runId);
        if (cancelled) return;
        setRun(runRes.data);
        const slipsRes = await payrollAPI.listRunPayslips(runId);
        if (cancelled) return;
        setPayslips(Array.isArray(slipsRes.data) ? slipsRes.data : []);
      } catch (err) {
        if (cancelled) return;
        const msg = err?.response?.data?.detail || "Failed to load payroll summary";
        setError(msg);
        toast.error(msg);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [runId]);

  const handleSubmit = async () => {
    if (!run) return;
    if (!window.confirm("Complete this payroll run? This finalizes all payslips.")) return;
    try {
      await payrollAPI.completeRun(run.id);
      toast.success("Payroll completed");
      const r = await payrollAPI.getRun(run.id);
      setRun(r.data);
      onCompleted?.();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to complete");
    }
  };

  const handleVoid = async () => {
    if (!run) return;
    if (!window.confirm("Void this payroll run? This cannot be undone.")) return;
    try {
      await payrollAPI.voidRun(run.id);
      toast.success("Payroll voided");
      onBack?.();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to void");
    }
  };

  if (!runId) {
    return (
      <div className="p-10 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200 shadow-sm min-h-[400px]">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <FiCheckCircle size={32} className="text-slate-300" />
        </div>
        <p className="text-slate-700 text-lg font-bold mb-1">No Payroll Run Selected</p>
        <p className="text-slate-500 text-sm mb-6">Start a payroll run to view the summary.</p>
        {onBack && (
          <button onClick={onBack} className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground rounded-lg font-bold text-sm shadow-sm">
            Back to Batch Selection
          </button>
        )}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-10 flex flex-col items-center justify-center text-slate-400 min-h-[400px]">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
        <p className="text-sm font-medium">Loading payroll details...</p>
      </div>
    );
  }

  if (error || !run) {
    return (
      <div className="p-10 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-rose-200 shadow-sm min-h-[400px]">
        <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4">
          <FiXCircle size={32} className="text-rose-500" />
        </div>
        <p className="text-rose-600 text-lg font-bold mb-1">Failed to Load Payroll</p>
        <p className="text-slate-500 text-sm mb-6">{error || "The payroll run could not be found."}</p>
        {onBack && (
          <button onClick={onBack} className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-bold text-sm shadow-sm hover:bg-slate-200">
            Go Back
          </button>
        )}
      </div>
    );
  }

  const employees = payslips.map((p) => ({
    id: p.id,
    name: p.user?.name || `User #${p.user_id}`,
    gross: Number(p.gross),
    actualGross: Number(p.actual_gross),
    basic: Number(p.basic),
    allowances: Number(p.allowances),
    deductions: Number(p.total_deductions),
    lossOfPay: Number(p.lop_amount),
    incomeTax: Number(p.income_tax),
    surcharge: Number(p.surcharge),
    cess: Number(p.cess),
    netAmount: Number(p.net_amount),
  }));

  const canVoid = run.status !== "Completed" && run.status !== "Voided";
  const canSubmit = run.status === "Processing" || run.status === "Draft";

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center gap-3">
        {onBack && (
          <button onClick={onBack} className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm hover:bg-slate-50">
            <FiArrowLeft size={16} className="text-slate-600" />
          </button>
        )}
        <div>
          <h1 className="text-xl font-bold text-slate-800">Payroll Summary</h1>
          <p className="text-xs text-slate-500">{fmtPeriod(run.pay_period_start, run.pay_period_end)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 font-bold uppercase">Employees</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{run.total_employees}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 font-bold uppercase">Total Gross</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{money(run.total_gross)}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 font-bold uppercase">Total Net Pay</p>
          <p className="text-2xl font-bold text-primary mt-1">{money(run.total_net)}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Status</p>
            <p className={`text-lg font-bold mt-1 ${run.status === "Completed" ? "text-emerald-500" : run.status === "Voided" ? "text-rose-500" : "text-amber-500"}`}>
              {run.status}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button
          onClick={handleVoid}
          disabled={!canVoid}
          className="px-4 py-2 border border-rose-200 text-rose-600 text-sm font-bold rounded-lg hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Void Run
        </button>
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="px-4 py-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-bold rounded-lg shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {run.status === "Completed" ? "Completed" : "Complete Payroll"}
        </button>
      </div>

      <EmployeeSummary employees={employees} />
      <Activity />
    </div>
  );
};

export default PayrollSummary;