// import React from "react";
// import { RiFileList2Line } from "react-icons/ri";

// const Declaration = () => {
//   return (
//     <div id="declaration" className="mt-4 p-4 w-auto">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[rgb(42,84,109)] text-sm lg:text-lg font-medium">
//             Employee / Payroll / Declaration
//           </span>
//         </div>
//       </div>
//       <h3 className="mt-6 font-semibold text-sm lg:text-lg mb-8">
//         SUMMARY OF YOUR TAX DECLARATION / PROOF SUBMISSION FOR FY{" "}
//         <span className="text-[#2A546D] underline">2024-2025</span>
//       </h3>
//       <div className="text-white">
//         <div className="text-white bg-[#2A546D] text-center p-4 text-sm lg:text-lg font-semibold rounded-r-md mb-8">
//           Tax Scheme Selector
//         </div>
//         <div className="w-full flex flex-col md:flex-row gap-4">
//           {/* Old Tax Scheme */}
//           <div className="flex-1 border border-[#2A546D] p-6 flex flex-col  items-center">
//             <RiFileList2Line className="text-[80px] p-4 rounded-full bg-[#2A546D] text-white" />
//             <div className="text-black text-lg mb-6">Old Tax Scheme</div>
//             <button className="text-white bg-[#2A546D] w-[200px] text-sm lg:text-lg  font-semibold py-2 rounded-md mb-10">
//               Select
//             </button>
//             <table className="w-full border border-[#2A546D]">
//               <thead>
//                 <tr>
//                   <th
//                     colSpan="2"
//                     className="text-white bg-[#2A546D] text-wrap text-sm lg:text-lg  font-normal text-start p-2 border border-[#2A546D]"
//                   >
//                     Tax Slabs: All Figures In &#8377;/Annum Individuals Below
//                     The Age Of 60 Years
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="px-6">
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     Up To 2,50,000
//                   </td>
//                   <td className="p-2 border text-black border-[#2A546D]">
//                     Nil
//                   </td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     2,50,001 - 5,00,000
//                   </td>
//                   <td className="p-2 border border-[#2A546D]">5%</td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     5,00,001 - 10,00,000
//                   </td>
//                   <td className="p-2 border border-[#2A546D]">20%</td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     10,00,001 And Above
//                   </td>
//                   <td className="p-2 border border-[#2A546D]">30%</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//           {/* New Tax Scheme */}
//           <div className="flex-1 border border-[#2A546D] p-6 flex flex-col justify-center items-center">
//             <RiFileList2Line className="text-[80px] p-4 rounded-full bg-[#2A546D] text-white" />
//             <div className="text-black text-lg mb-6">New Tax Scheme</div>
//             <button className="text-white bg-[#2A546D] w-[200px] text-sm lg:text-lg font-semibold py-2 rounded-md mb-10">
//               Select
//             </button>
//             <table className="w-full border border-[#2A546D]">
//               <thead>
//                 <tr>
//                   <th
//                     colSpan="2"
//                     className="text-white bg-[#2A546D] text-wrap text-sm lg:text-lg  font-normal text-start p-2 border border-[#2A546D]"
//                   >
//                     Tax Slabs: All Figures In &#8377;/Annum Individuals Below
//                     The Age Of 60 Years
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="px-6">
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     Up To 3,00,000
//                   </td>
//                   <td className="p-2 border text-black border-[#2A546D]">
//                     Nil
//                   </td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     3,00,001 - 7,00,000
//                   </td>
//                   <td className="p-2 border border-[#2A546D]">5%</td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     7,00,001 - 10,00,000
//                   </td>
//                   <td className="p-2 border border-[#2A546D]">10%</td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     10,00,001 - 12,00,000
//                   </td>
//                   <td className="p-2 border border-[#2A546D]">15%</td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     12,00,001 - 15,00,000
//                   </td>
//                   <td className="p-2 border border-[#2A546D]">20%</td>
//                 </tr>
//                 <tr className="text-black font-semibold text-sm lg:text-lg  border border-[#2A546D]">
//                   <td className="p-2 border border-[#2A546D]">
//                     15,00,001 And Above
//                   </td>
//                   <td className="p-2 text-black border border-[#2A546D]">
//                     30%
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Declaration;







import React, { useState } from "react";
import { RiFileList2Line } from "react-icons/ri";
import { FiCheck, FiInfo } from "react-icons/fi";

const OLD_SLABS = [
  ["Up To 2,50,000", "Nil"],
  ["2,50,001 - 5,00,000", "5%"],
  ["5,00,001 - 10,00,000", "20%"],
  ["10,00,001 And Above", "30%"],
];

const NEW_SLABS = [
  ["Up To 3,00,000", "Nil"],
  ["3,00,001 - 7,00,000", "5%"],
  ["7,00,001 - 10,00,000", "10%"],
  ["10,00,001 - 12,00,000", "15%"],
  ["12,00,001 - 15,00,000", "20%"],
  ["15,00,001 And Above", "30%"],
];

const cardShadow =
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

const SchemeCard = ({ title, tagline, slabs, selected, onSelect }) => (
  <div
    className={`relative bg-white rounded-2xl border-2 transition-all duration-200 flex flex-col overflow-hidden ${
      selected
        ? "border-primary shadow-2xl shadow-primary/20"
        : "border-slate-200/80 hover:border-slate-300"
    } ${cardShadow}`}
  >
    {selected && (
      <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-wider shadow-sm shadow-primary/30 z-10">
        <FiCheck size={10} /> Selected
      </div>
    )}

    <div className="p-6 border-b border-slate-100 text-center">
      <div
        className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 transition-colors ${
          selected
            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
            : "bg-primary-soft text-primary"
        }`}
      >
        <RiFileList2Line size={30} />
      </div>
      <h3 className="text-[16px] font-black text-slate-900 tracking-tight">
        {title}
      </h3>
      <p className="text-[11px] text-slate-500 mt-1">{tagline}</p>
    </div>

    <div className="p-4 flex-1">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400 mb-2">
        Tax Slabs · ₹/Annum
      </p>
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-2 bg-slate-50 border-b border-slate-200">
          <div className="px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-500">
            Income Range
          </div>
          <div className="px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-500 border-l border-slate-200 text-right">
            Rate
          </div>
        </div>
        {slabs.map(([range, rate], i) => (
          <div
            key={i}
            className={`grid grid-cols-2 ${
              i > 0 ? "border-t border-slate-100" : ""
            }`}
          >
            <div className="px-3 py-2.5 text-[12px] font-semibold text-slate-700">
              {range}
            </div>
            <div
              className={`px-3 py-2.5 text-[12px] font-bold text-right border-l border-slate-100 tabular-nums ${
                rate === "Nil" ? "text-emerald-600" : "text-primary"
              }`}
            >
              {rate}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="p-4 border-t border-slate-100 bg-slate-50/50">
      <button
        onClick={onSelect}
        className={`w-full h-11 rounded-xl font-bold text-[13px] transition-all active:scale-[0.97] ${
          selected
            ? "bg-white border border-primary text-primary"
            : "bg-primary text-primary-foreground hover:bg-primary-hover shadow-md shadow-primary/30"
        }`}
      >
        {selected ? "Currently Active" : "Select This Scheme"}
      </button>
    </div>
  </div>
);

const Declaration = () => {
  const [selected, setSelected] = useState("old");

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[360px] -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 280px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%),
                       radial-gradient(ellipse 700px 240px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.05), transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="mb-6">
        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
          Employee · Payroll · Declaration
        </p>
        <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
          Tax Declaration
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Summary of your tax declaration / proof submission for FY{" "}
          <span className="font-black text-primary">2024-2025</span>
        </p>
      </div>

      {/* Info banner */}
      <div className="bg-primary-soft border border-primary-border rounded-2xl p-4 mb-6 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
          <FiInfo size={15} />
        </div>
        <div>
          <p className="text-[12px] font-bold text-primary">
            Choose Your Tax Scheme
          </p>
          <p className="text-[11px] text-slate-600 mt-0.5">
            Select the tax regime that applies to you. You can change this
            anytime during the financial year.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <SchemeCard
          title="Old Tax Scheme"
          tagline="With exemptions & deductions"
          slabs={OLD_SLABS}
          selected={selected === "old"}
          onSelect={() => setSelected("old")}
        />
        <SchemeCard
          title="New Tax Scheme"
          tagline="Lower rates, fewer exemptions"
          slabs={NEW_SLABS}
          selected={selected === "new"}
          onSelect={() => setSelected("new")}
        />
      </div>
    </div>
  );
};

export default Declaration;