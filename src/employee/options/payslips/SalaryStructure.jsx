// import React from "react";

// const salaryData = [
//   { component: "Basic Salary", monthly: "₹ 15,000", yearly: "₹ 1,80,000" },
//   {
//     component: "House Rent Allowance (H.R.A)",
//     monthly: "₹ 5,000",
//     yearly: "₹ 60,000",
//   },
//   { component: "Bonus", monthly: "₹ 1,500", yearly: "₹ 18,000" },
//   { component: "Conveyance", monthly: "₹ 800", yearly: "₹ 9,600" },
//   { component: "Other Allowance", monthly: "₹ 800", yearly: "₹ 9,600" },
// ];

// function SalaryStructure() {
//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Payroll / SalaryStructure
//           </span>
//         </div>
//       </div>
//       <div id="salary-structure" className="bg-white  mt-4 p-2">
//         <div className="text-lg font-semibold text-black pt-4 flex justify-between items-center">
//           <p>Current Salary</p>
//           <p>Effective Date: June 21, 2024</p>
//         </div>
//         <div className="overflow-x-scroll text-lg scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] pt-4 mx-2">
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead>
//               <tr className="bg-[#2a546d] text-white">
//                 <th className="p-3 border border-r-white border-[#2a546d] ">
//                   Components
//                 </th>
//                 <th className="p-3 border-r border-white">Monthly</th>
//                 <th className="p-3  border  border-[#2a546d]">Yearly</th>
//               </tr>
//             </thead>
//             <tbody className="">
//               {salaryData.map((item, index) => (
//                 <tr
//                   key={index}
//                   className="text-center text-black border  border-[#2a546d]"
//                 >
//                   <td className="py-3 border-r border-[#2a546d] ">
//                     {item.component}
//                   </td>
//                   <td className="py-3 border-r border-[#2a546d] ">
//                     {item.monthly}
//                   </td>
//                   <td className="py-3 border-r border-[#2a546d]  ">
//                     {item.yearly}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//         <p className="text-sm py-10 pl-5">
//           * The effective date is the effective date of the most recent change
//           in the CTC/Gross or the structure breakup.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default SalaryStructure;







// import React, { useState, useEffect } from "react";
// import { toast } from "react-toastify";
// import { payrollAPI } from "../../../services/api";

// const formatINR = (value) => {
//   const num = Number(value) || 0;
//   return `₹ ${num.toLocaleString("en-IN", {
//     minimumFractionDigits: 0,
//     maximumFractionDigits: 2,
//   })}`;
// };

// const formatDate = (iso) => {
//   if (!iso) return "—";
//   try {
//     return new Date(iso).toLocaleDateString("en-GB", {
//       day: "numeric",
//       month: "long",
//       year: "numeric",
//     });
//   } catch {
//     return iso;
//   }
// };

// function SalaryStructure({ userId = null }) {
//   const [loading, setLoading] = useState(true);
//   const [data, setData] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     let cancelled = false;

//     const fetchStructure = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const res = await payrollAPI.getSalaryStructure(userId);
//         if (!cancelled) setData(res.data);
//       } catch (err) {
//         const detail = err?.response?.data?.detail;
//         const message =
//           typeof detail === "string"
//             ? detail
//             : "Failed to load salary structure";
//         if (!cancelled) {
//           setError(message);
//           toast.error(message);
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     fetchStructure();
//     return () => { cancelled = true; };
//   }, [userId]);

//   const hasData =
//     !loading && !error && data && data.components && data.components.length > 0;

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div className="flex flex-col md:flex-row justify-between">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Payroll / SalaryStructure
//           </span>
//         </div>
//       </div>

//       <div id="salary-structure" className="bg-white mt-4 p-2">
//         {loading ? (
//           <div className="text-center py-16 text-gray-500">
//             Loading salary structure...
//           </div>
//         ) : error ? (
//           <div className="text-center py-16 text-red-500">{error}</div>
//         ) : !hasData ? (
//           <div className="text-center py-16 text-gray-500">
//             No salary structure has been configured yet.
//             <br />
//             <span className="text-sm">
//               Please ask HR to add this employee to a payroll batch.
//             </span>
//           </div>
//         ) : (
//           <>
//             <div className="text-lg font-semibold text-black pt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
//               <div>
//                 <p>Current Salary</p>
//                 {data.employeeName && (
//                   <p className="text-sm font-normal text-gray-600 mt-1">
//                     {data.employeeName}
//                     {data.employeeId ? ` (${data.employeeId})` : ""}
//                     {data.designation ? ` — ${data.designation}` : ""}
//                   </p>
//                 )}
//               </div>
//               <p>Effective Date: {formatDate(data.effectiveDate)}</p>
//             </div>

//             <div className="overflow-x-scroll text-lg scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] pt-4 mx-2">
//               <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//                 <thead>
//                   <tr className="bg-[#2a546d] text-white">
//                     <th className="p-3 border border-r-white border-[#2a546d]">
//                       Components
//                     </th>
//                     <th className="p-3 border-r border-white">Monthly</th>
//                     <th className="p-3 border border-[#2a546d]">Yearly</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {data.components.map((item, index) => (
//                     <tr
//                       key={index}
//                       className="text-center text-black border border-[#2a546d]"
//                     >
//                       <td className="py-3 border-r border-[#2a546d]">
//                         {item.component}
//                       </td>
//                       <td className="py-3 border-r border-[#2a546d]">
//                         {formatINR(item.monthly)}
//                       </td>
//                       <td className="py-3 border-r border-[#2a546d]">
//                         {formatINR(item.yearly)}
//                       </td>
//                     </tr>
//                   ))}

//                   <tr className="text-center text-black border border-[#2a546d] bg-[#eef6ff] font-semibold">
//                     <td className="py-3 border-r border-[#2a546d]">Total</td>
//                     <td className="py-3 border-r border-[#2a546d]">
//                       {formatINR(data.totals.monthly)}
//                     </td>
//                     <td className="py-3 border-r border-[#2a546d]">
//                       {formatINR(data.totals.yearly)}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>

//             <p className="text-sm py-10 pl-5">
//               * The effective date is the effective date of the most recent
//               change in the CTC/Gross or the structure breakup.
//             </p>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SalaryStructure;




import React, { useState, useEffect } from "react";
import {
  FiDollarSign, FiCalendar, FiUser, FiTrendingUp, FiInbox,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";

const formatINR = (value) => {
  const num = Number(value) || 0;
  return `₹${num.toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

const formatDate = (iso) => {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
};

const cardShadow =
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

function SalaryStructure({ userId = null }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await payrollAPI.getSalaryStructure(userId);
        if (!cancelled) setData(res.data);
      } catch (err) {
        const detail = err?.response?.data?.detail;
        const message =
          typeof detail === "string"
            ? detail
            : "Failed to load salary structure";
        if (!cancelled) {
          setError(message);
          toast.error(message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [userId]);

  const hasData =
    !loading && !error && data && data.components && data.components.length > 0;

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[340px] -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 260px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%),
                       radial-gradient(ellipse 700px 220px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.05), transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="mb-6">
        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
          Employee · Payroll · Salary Structure
        </p>
        <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
          Salary Breakdown
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Your current monthly and yearly salary components.
        </p>
      </div>

      {loading ? (
        <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} py-20 flex flex-col items-center justify-center`}>
          <div className="w-8 h-8 border-[3px] border-slate-200 border-t-primary rounded-full animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading salary structure...</p>
        </div>
      ) : error ? (
        <div className={`bg-white rounded-2xl border border-rose-200 ${cardShadow} py-20 text-center px-6`}>
          <p className="text-rose-600 font-bold text-sm">{error}</p>
        </div>
      ) : !hasData ? (
        <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} py-20 text-center px-6`}>
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
            <FiInbox size={26} className="text-slate-400" />
          </div>
          <h3 className="text-slate-800 font-bold text-base mb-1">
            No salary structure yet
          </h3>
          <p className="text-slate-500 text-sm max-w-sm mx-auto">
            Please ask HR to add you to a payroll batch.
          </p>
        </div>
      ) : (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} p-5`}>
              <div className="w-10 h-10 rounded-xl bg-primary-soft border border-primary-border flex items-center justify-center mb-3">
                <FiDollarSign className="text-primary" size={16} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Monthly Gross
              </p>
              <p className="text-[24px] font-black text-slate-900 mt-1 tabular-nums">
                {formatINR(data.totals?.monthly)}
              </p>
            </div>

            <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} p-5`}>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-3">
                <FiTrendingUp className="text-emerald-600" size={16} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Yearly Gross
              </p>
              <p className="text-[24px] font-black text-emerald-600 mt-1 tabular-nums">
                {formatINR(data.totals?.yearly)}
              </p>
            </div>

            <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} p-5`}>
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-3">
                <FiCalendar className="text-slate-500" size={16} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Effective Since
              </p>
              <p className="text-[14px] font-black text-slate-900 mt-1">
                {formatDate(data.effectiveDate)}
              </p>
            </div>
          </div>

          {/* Employee info banner */}
          {data.employeeName && (
            <div className="bg-primary-soft border border-primary-border rounded-2xl p-4 mb-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                <FiUser size={16} />
              </div>
              <div>
                <p className="text-[12px] font-black text-slate-900">
                  {data.employeeName}
                  {data.employeeId && (
                    <span className="text-slate-500 font-medium ml-2">
                      ({data.employeeId})
                    </span>
                  )}
                </p>
                {data.designation && (
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {data.designation}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Table */}
          <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} overflow-hidden`}>
            <div className="p-5 border-b border-slate-100">
              <h2 className="text-[15px] font-black text-slate-900 tracking-tight">
                Salary Components
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {data.components.length} component{data.components.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="bg-slate-50/70 border-b border-slate-100">
                  <tr>
                    {["Component", "Monthly", "Yearly"].map((h, i) => (
                      <th
                        key={h}
                        className={`py-3.5 px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.1em] ${i > 0 ? "text-right" : ""}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.components.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-5 font-bold text-slate-800 text-[13px]">
                        {item.component}
                      </td>
                      <td className="py-3.5 px-5 text-right text-slate-700 tabular-nums text-[12px]">
                        {formatINR(item.monthly)}
                      </td>
                      <td className="py-3.5 px-5 text-right text-slate-700 tabular-nums text-[12px]">
                        {formatINR(item.yearly)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-primary-soft border-t-2 border-primary/30">
                  <tr>
                    <td className="py-3.5 px-5 font-black text-primary text-[13px]">
                      Total
                    </td>
                    <td className="py-3.5 px-5 text-right font-black text-primary tabular-nums text-[13px]">
                      {formatINR(data.totals?.monthly)}
                    </td>
                    <td className="py-3.5 px-5 text-right font-black text-primary tabular-nums text-[13px]">
                      {formatINR(data.totals?.yearly)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-4 pl-1">
            * The effective date is the effective date of the most recent change
            in the CTC/Gross or the structure breakup.
          </p>
        </>
      )}
    </div>
  );
}

export default SalaryStructure;