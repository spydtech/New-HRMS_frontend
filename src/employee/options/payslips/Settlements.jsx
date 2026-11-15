// import React from "react";
// import { FaPlusCircle } from "react-icons/fa";

// const data = [
//   {
//     employeeName: "John Doe",
//     runDate: "2023-07-01",
//     status: "Completed",
//     payPeriod: "June 2023",
//     gross: 5000,
//     incomeTax: 500,
//     surge: 50,
//     cess: 20,
//     netAmount: 4430,
//   },
//   {
//     employeeName: "Jane Smith",
//     runDate: "2023-07-01",
//     status: "Pending",
//     payPeriod: "June 2023",
//     gross: 5500,
//     incomeTax: 550,
//     surge: 55,
//     cess: 22,
//     netAmount: 4873,
//   },
//   // Add more data objects as needed
// ];

// function Settlement() {
//   return (
//     <>
//       <div className="main pt-2 h-screen   ">
//         <div
//           id="submain1"
//           className="flex mx-4 flex-row justify-between items-center"
//         >
//           <div>
//             <span className="flex text-lg font-bold">Employee</span>
//             <span className="text-[16px] font-medium">
//               Dashboard /Payslips /Settlements
//             </span>
//           </div>
//           <div className="w-auto h-[55px] px-4 flex rounded-lg bg-[#ef5f2b]">
//             <button className="flex px-4 justify-center items-center ">
//               <FaPlusCircle className="text-white text-1xl mr-2" />
//               <span className="text-white bg-[#E65F2B] font-medium text-lg">
//                 Add Settlement
//               </span>
//             </button>
//           </div>
//         </div>
//         <div
//           id="table"
//           className="overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-10 mx-4"
//         >
//           <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//             <thead>
//               <tr>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Employee Name
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Run Date
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Status
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Pay Period
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Gross
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Income Tax
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Surge
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Cess
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Net Amount
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.map((item, index) => (
//                 <tr
//                   key={index}
//                   className="text-[#e65f2b] border-b border-[#e65f2b]"
//                 >
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.employeeName}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.runDate}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.status}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.payPeriod}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.gross}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.incomeTax}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.surge}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.cess}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.netAmount}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Settlement;





import React, { useState } from "react";
import { FiPlus, FiSearch, FiInbox } from "react-icons/fi";
import { toast } from "react-toastify";

const SAMPLE = [
  {
    employeeName: "John Doe",
    runDate: "2023-07-01",
    status: "Completed",
    payPeriod: "June 2023",
    gross: 5000,
    incomeTax: 500,
    surge: 50,
    cess: 20,
    netAmount: 4430,
  },
  {
    employeeName: "Jane Smith",
    runDate: "2023-07-01",
    status: "Pending",
    payPeriod: "June 2023",
    gross: 5500,
    incomeTax: 550,
    surge: 55,
    cess: 22,
    netAmount: 4873,
  },
];

const fmt = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

const statusStyle = (s) => {
  const k = String(s || "").toLowerCase();
  if (k === "completed")
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (k === "pending") return "bg-amber-50 text-amber-700 border-amber-200";
  if (k === "rejected") return "bg-rose-50 text-rose-700 border-rose-200";
  return "bg-slate-100 text-slate-600 border-slate-200";
};

const cardShadow =
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

const Settlement = () => {
  const [search, setSearch] = useState("");
  const [rows] = useState(SAMPLE);

  const filtered = rows.filter((r) =>
    `${r.employeeName} ${r.payPeriod} ${r.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Payslips · Settlements
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Settlements
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {rows.length} settlement record{rows.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={() => toast.info("Settlement creation coming soon")}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground
                     font-bold text-[13px] shadow-lg shadow-primary/30
                     hover:bg-primary-hover active:scale-[0.97] transition-all"
        >
          <FiPlus size={15} /> Add Settlement
        </button>
      </div>

      {/* Table card */}
      <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} overflow-hidden`}>
        <div className="p-4 border-b border-slate-100 flex justify-between items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-sm">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
            <input
              type="text"
              placeholder="Search settlements..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
                         placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
                         focus:ring-2 focus:ring-primary-ring transition-all"
            />
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            Showing <b className="text-slate-800">{filtered.length}</b> of {rows.length}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center px-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
              <FiInbox size={26} className="text-slate-400" />
            </div>
            <h3 className="text-slate-800 font-bold text-base mb-1">
              No settlements found
            </h3>
            <p className="text-slate-500 text-sm">
              {search ? "Try a different search term." : "Settlements will appear here."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50/70 border-b border-slate-100">
                <tr>
                  {["Employee", "Run Date", "Status", "Pay Period", "Gross", "Income Tax", "Surge", "Cess", "Net Amount"].map((h, i) => (
                    <th
                      key={h}
                      className={`py-3.5 px-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.1em] ${i >= 4 ? "text-right" : ""}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-800 text-[12px]">
                      {item.employeeName}
                    </td>
                    <td className="py-3.5 px-4 text-[12px] text-slate-600 tabular-nums">
                      {item.runDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${statusStyle(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[12px] text-slate-600">
                      {item.payPeriod}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[12px] text-slate-700 tabular-nums">
                      {fmt(item.gross)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[12px] text-rose-600 tabular-nums">
                      {fmt(item.incomeTax)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[12px] text-slate-600 tabular-nums">
                      {fmt(item.surge)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[12px] text-slate-600 tabular-nums">
                      {fmt(item.cess)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[12px] font-black text-primary tabular-nums">
                      {fmt(item.netAmount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settlement;