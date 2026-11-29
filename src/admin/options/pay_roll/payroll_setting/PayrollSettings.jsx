// import React, { useState } from "react";
// import PayrollBatches from "./PayrollBatches";
// import Allowances from "./Allowances";
// import Deduction from "./Deduction";
// import PayPeriod from "./PayPeriod";
// import TdsConfig from "./TdsConfig";
// import PaySlipSetting from "./PaySlipSetting";
// import RoundingAmount from "./RoundingAmount";
// import BatchDetails from "./BatchDetails";

// const PayrollSettings = () => {
//   const [openTab, setOpenTab] = useState(1);
//   const [selectedBatch, setSelectedBatch] = useState(null);
//   const [batches, setBatches] = useState([]); // state to store the list of batches
//   const [inBatchDetails, setInBatchDetails] = useState(false); // state to track if in BatchDetails view

//   const activeClasses =
//     "underline underline-offset-8 decoration-2 text-[#e65f2b]";
//   const inactiveClasses = "";

//   const handleBatchClick = (batch) => {
//     setSelectedBatch(batch);
//     setInBatchDetails(true); // Set inBatchDetails to true when a batch is clicked
//   };

//   const handleBatchesUpdate = (newBatches) => {
//     setBatches(newBatches); // update batches state when new batches are added
//   };

//   const handleTabClick = (tab) => {
//     setOpenTab(tab);
//     if (tab !== 1) {
//       setSelectedBatch(null);
//       setInBatchDetails(false); // Ensure we are not in BatchDetails view
//     }
//   };

//   const handleBack = () => {
//     setSelectedBatch(null);
//     setInBatchDetails(false); // Ensure we are back to the PayrollBatches view
//   };

//   const handleSelectChange = (e) => {
//     const selectedTab = parseInt(e.target.value, 10);
//     handleTabClick(selectedTab);
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <p className="text-[#E65F2B] lg:text-lg text-sm font-semibold mb-2 md:mb-4">
//         <span>Payroll</span> / <span>Payroll Settings</span>
//       </p>

//       <div className="">
//         <select
//           className="lg:hidden w-full text-xs outline-none rounded-md p-1 font-semibold"
//           onChange={handleSelectChange}
//         >
//           <option value="1">Payroll Batches</option>
//           <option value="2">Allowances</option>
//           <option value="3">Deduction</option>
//           <option value="4">Pay Period</option>
//           <option value="5">TDS Config</option>
//           <option value="6">Payslip Setting</option>
//           <option value="7">Rounding Amount</option>
//         </select>
//         <ul className="max-lg:hidden flex justify-between text-nowrap">
//           <li
//             onClick={() => handleTabClick(1)}
//             className={openTab === 1 ? "-mb-px mr-1" : "mr-1"}
//           >
//             <a
//               href="#"
//               className={` font-semibold ${
//                 openTab === 1 ? activeClasses : inactiveClasses
//               }`}
//             >
//               Payroll Batches
//             </a>
//           </li>
//           <li
//             onClick={() => handleTabClick(2)}
//             className={openTab === 2 ? "-mb-px mr-1" : "mr-1"}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 2 ? activeClasses : inactiveClasses
//               }`}
//             >
//               Allowances
//             </a>
//           </li>
//           <li
//             onClick={() => handleTabClick(3)}
//             className={openTab === 3 ? "-mb-px mr-1" : "mr-1"}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 3 ? activeClasses : inactiveClasses
//               }`}
//             >
//               Deduction
//             </a>
//           </li>
//           <li
//             onClick={() => handleTabClick(4)}
//             className={openTab === 4 ? "-mb-px mr-1" : "mr-1"}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 4 ? activeClasses : inactiveClasses
//               }`}
//             >
//               Pay Period
//             </a>
//           </li>
//           <li
//             onClick={() => handleTabClick(5)}
//             className={openTab === 5 ? "-mb-px mr-1" : "mr-1"}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 5 ? activeClasses : inactiveClasses
//               }`}
//             >
//               TDS Config
//             </a>
//           </li>
//           <li
//             onClick={() => handleTabClick(6)}
//             className={openTab === 6 ? "-mb-px mr-1" : "mr-1"}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 6 ? activeClasses : inactiveClasses
//               }`}
//             >
//               Payslip Setting
//             </a>
//           </li>
//           <li
//             onClick={() => handleTabClick(7)}
//             className={openTab === 7 ? "-mb-px mr-1" : "mr-1"}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 7 ? activeClasses : inactiveClasses
//               }`}
//             >
//               Rounding amount
//             </a>
//           </li>
//         </ul>
//         <div className="w-full">
//           {!selectedBatch && (
//             <>
//               {openTab === 1 && (
//                 <PayrollBatches
//                   onBatchClick={handleBatchClick}
//                   onBatchesUpdate={handleBatchesUpdate}
//                 />
//               )}
//               {openTab === 2 && <Allowances />}
//               {openTab === 3 && <Deduction />}
//               {openTab === 4 && <PayPeriod />}
//               {openTab === 5 && <TdsConfig />}
//               {openTab === 6 && <PaySlipSetting />}
//               {openTab === 7 && <RoundingAmount />}
//             </>
//           )}
//           {selectedBatch && inBatchDetails && openTab === 1 && (
//             <BatchDetails
//               batch={selectedBatch}
//               batches={batches}
//               onBack={handleBack}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PayrollSettings;










import React, { useState } from "react";
import PayrollBatches from "./PayrollBatches";
import Allowances from "./Allowances";
import Deduction from "./Deduction";
import PayPeriod from "./PayPeriod";
import TdsConfig from "./TdsConfig";
import PaySlipSetting from "./PaySlipSetting";
import RoundingAmount from "./RoundingAmount";
import BatchDetails from "./BatchDetails";

const PayrollSettings = () => {
  const [openTab, setOpenTab] = useState(1);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [batches, setBatches] = useState([]);
  const [inBatchDetails, setInBatchDetails] = useState(false);

  const handleBatchClick = (batch) => { setSelectedBatch(batch); setInBatchDetails(true); };
  const handleBatchesUpdate = (newBatches) => setBatches(newBatches);
  const handleTabClick = (tab) => { setOpenTab(tab); if (tab !== 1) { setSelectedBatch(null); setInBatchDetails(false); } };
  const handleBack = () => { setSelectedBatch(null); setInBatchDetails(false); };
  const handleSelectChange = (e) => handleTabClick(parseInt(e.target.value, 10));

  const TABS = [
    { id: 1, label: "Payroll Batches" }, { id: 2, label: "Allowances" },
    { id: 3, label: "Deduction" }, { id: 4, label: "Pay Period" },
    { id: 5, label: "TDS Config" }, { id: 6, label: "Payslip Setting" },
    { id: 7, label: "Rounding Amount" },
  ];

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto pb-20">
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">Payroll</p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Payroll Settings</h1>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
        {/* Mobile Select */}
        <div className="lg:hidden p-4 border-b border-slate-100 bg-slate-50/50">
          <select onChange={handleSelectChange} value={openTab} className="w-full h-10 px-3 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all">
            {TABS.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden lg:flex px-4 pt-4 border-b border-slate-200 gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => handleTabClick(t.id)}
              className={`px-6 py-3 text-sm font-bold rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
                openTab === t.id ? "border-primary text-primary bg-primary-soft/50" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 p-4 lg:p-6 bg-slate-50/30">
          {!selectedBatch && (
            <>
              {openTab === 1 && <PayrollBatches onBatchClick={handleBatchClick} onBatchesUpdate={handleBatchesUpdate} />}
              {openTab === 2 && <Allowances />}
              {openTab === 3 && <Deduction />}
              {openTab === 4 && <PayPeriod />}
              {openTab === 5 && <TdsConfig />}
              {openTab === 6 && <PaySlipSetting />}
              {openTab === 7 && <RoundingAmount />}
            </>
          )}
          {selectedBatch && inBatchDetails && openTab === 1 && (
            <BatchDetails batch={selectedBatch} batches={batches} onBack={handleBack} />
          )}
        </div>
      </div>
    </div>
  );
};

export default PayrollSettings;