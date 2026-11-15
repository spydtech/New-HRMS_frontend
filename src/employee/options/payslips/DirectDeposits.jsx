// import React from "react";
// import { FaPlusCircle } from "react-icons/fa";

// const data = [
//   {
//     formtype: "Form A",
//     financialYear: "2023-2024",
//     createdBy: "John Doe",
//     createdOn: "2023-07-01",
//     action: "action",
//   },
//   {
//     formtype: "Form B",
//     financialYear: "2023-2024",
//     createdBy: "Jane Smith",
//     createdOn: "2023-07-01",
//     action: "action",
//   },
//   // Add more data objects as needed
// ];

// function DirectDeposits() {
//   return (
//     <>
//       <div className="main pt-2 ">
//         <div
//           id="submain1"
//           className="flex mx-4 flex-row justify-between items-center"
//         >
//           <div>
//             <span className="flex text-lg font-bold">Employee</span>
//             <span className="text-[16px] font-medium">
//               Dashboard /Payslips /Direct Deposits
//             </span>
//           </div>
//           <div className="w-auto h-[55px] px-4 flex rounded-lg bg-[#ef5f2b]">
//             <button className="flex px-4 justify-center items-center ">
//               <FaPlusCircle className="text-white text-1xl mr-2" />
//               <span className="text-white bg-[#E65F2B] font-medium text-lg">
//                 Add Direct Deposits
//               </span>
//             </button>
//           </div>
//         </div>

//         <div className="pt-10 mx-3">
//           <span className="pl-10 text-lg">Forms</span>
//           <hr className="bg-[#ef5f2b] h-[2px] border-none my-3" />

//           <div className="flex justify-center items-center h-60">
//             <label className="block text-lg font-medium mb-2">Tax Form:</label>
//             <select className="px-20 py-4 ml-2 bg-transparent border-2 border-[#ef5f2b] outline-none">
//               <option className="hover:bg-[#ef5f2b] bg-white" value=""></option>
//               <option className="hover:bg-[#ef5f2b]" value="Form 16">
//                 Form 16
//               </option>
//               <option className="hover:bg-[#ef5f2b]" value="Form 16A">
//                 Form 16A
//               </option>
//               <option className="hover:bg-[#ef5f2b]" value="Form 10E">
//                 Form 10E
//               </option>
//               <option className="hover:bg-[#ef5f2b]" value="Form 12B">
//                 Form 12B
//               </option>
//               <option className="hover:bg-[#ef5f2b]" value="Form 26AS">
//                 Form 26AS
//               </option>
//               {/* Add more options as needed */}
//             </select>
//           </div>
//         </div>

//         <div
//           id="table"
//           className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-orange-600 pt-10 mx-4"
//         >
//           <span className="pl-10 text-lg">Downloads</span>
//           <hr className="bg-[#ef5f2b] w-screen h-[2px] border-none my-3 mb-6" />
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap ">
//             <thead>
//               <tr>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Form Type
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Financial Year
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Created By
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Created On
//                 </th>
//                 <th className="px-4 bg-[#E65F2B] border-r border-white text-white py-2">
//                   Action
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.map((item, index) => (
//                 <tr
//                   key={index}
//                   className="text-[#e65f2b] border-b border-[#e65f2b] "
//                 >
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b] ">
//                     {item.formtype}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.financialYear}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.createdBy}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.createdOn}
//                   </td>
//                   <td className="px-4 py-2 text-center border-r border-[#e65f2b]">
//                     {item.action}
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

// export default DirectDeposits;







import React, { useState } from "react";
import { FiPlus, FiDownload, FiFileText, FiInbox } from "react-icons/fi";
import { toast } from "react-toastify";

const FORM_TYPES = ["Form 16", "Form 16A", "Form 10E", "Form 12B", "Form 26AS"];

const SAMPLE_ROWS = [
  {
    formtype: "Form A",
    financialYear: "2023-2024",
    createdBy: "John Doe",
    createdOn: "2023-07-01",
  },
  {
    formtype: "Form B",
    financialYear: "2023-2024",
    createdBy: "Jane Smith",
    createdOn: "2023-07-01",
  },
];

const cardShadow =
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

const DirectDeposits = () => {
  const [formType, setFormType] = useState("");
  const [rows] = useState(SAMPLE_ROWS);

  const handleAdd = () => {
    if (!formType) {
      toast.error("Please select a tax form first");
      return;
    }
    toast.info("Direct deposit form generation coming soon");
  };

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
            Employee · Payslips · Direct Deposits
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Direct Deposits
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Download tax forms and manage direct deposit requests.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground
                     font-bold text-[13px] shadow-lg shadow-primary/30
                     hover:bg-primary-hover active:scale-[0.97] transition-all"
        >
          <FiPlus size={15} /> Add Direct Deposit
        </button>
      </div>

      {/* Form picker card */}
      <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} p-5 mb-5`}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center">
            <FiFileText size={14} className="text-primary" />
          </div>
          <h2 className="text-[14px] font-black text-slate-900 tracking-tight">
            Select Tax Form
          </h2>
        </div>
        <p className="text-[11px] text-slate-500 mb-3">
          Choose the tax form type you'd like to generate.
        </p>
        <select
          value={formType}
          onChange={(e) => setFormType(e.target.value)}
          className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
                     focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
                     transition-all cursor-pointer"
        >
          <option value="">— Select a form —</option>
          {FORM_TYPES.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Downloads card */}
      <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} overflow-hidden`}>
        <div className="p-5 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-[15px] font-black text-slate-900 tracking-tight">
              Downloads
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {rows.length} form{rows.length !== 1 ? "s" : ""} available
            </p>
          </div>
          <button
            onClick={() => toast.info("Bulk download coming soon")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200
                       text-slate-600 text-[12px] font-bold hover:bg-slate-100 transition-colors"
          >
            <FiDownload size={12} /> Download All
          </button>
        </div>

        {rows.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center px-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-4">
              <FiInbox size={26} className="text-slate-400" />
            </div>
            <h3 className="text-slate-800 font-bold text-base mb-1">
              No forms yet
            </h3>
            <p className="text-slate-500 text-sm text-center">
              Generate a form above to get started.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50/70 border-b border-slate-100">
                <tr>
                  {["Form Type", "Financial Year", "Created By", "Created On", "Action"].map((h) => (
                    <th
                      key={h}
                      className="py-3.5 px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.1em]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-slate-800">
                        <FiFileText size={12} className="text-primary" />
                        {item.formtype}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-[12px] text-slate-600 tabular-nums">
                      {item.financialYear}
                    </td>
                    <td className="py-3.5 px-5 text-[12px] text-slate-600">
                      {item.createdBy}
                    </td>
                    <td className="py-3.5 px-5 text-[12px] text-slate-500 tabular-nums">
                      {item.createdOn}
                    </td>
                    <td className="py-3.5 px-5">
                      <button
                        onClick={() => toast.info(`Downloading ${item.formtype}`)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary-soft text-primary
                                   border border-primary-border text-[11px] font-bold hover:bg-primary hover:text-primary-foreground
                                   transition-colors"
                      >
                        <FiDownload size={11} /> Download
                      </button>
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

export default DirectDeposits;