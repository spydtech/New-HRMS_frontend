// import React, { useState } from "react";

// import Logs from "./Logs";
// import Rules from "./Rules";
// import Balance from "./Balance";
// import Analytics from "./Analytics";
// import Settings from "./Settings";

// function CausalLeaveNavigation({ onUpdateEmployeeCount }) {
//   const [activeTab, setActiveTab] = useState("Logs");

//   const renderComponent = () => {
//     switch (activeTab) {
//       case "Logs":
//         return <Logs onUpdateEmployeeCount={onUpdateEmployeeCount} />;
//       case "Rules":
//         return (
//           <div className="bg-white">
//             <Rules />
//           </div>
//         );
//       case "Balance":
//         return <Balance />;
//       case "Analytics":
//         return <Analytics />;
//       case "Settings":
//         return <Settings />;
//       default:
//         return <Logs onUpdateEmployeeCount={onUpdateEmployeeCount} />;
//     }
//   };

//   return (
//     <>
//       <div id="main" className="lg:text-[24px] text-sm w-auto h-auto">
//         {/* Dropdown for screens below 1024px */}
//         <div className="block sm:hidden mb-4">
//           <select
//             value={activeTab}
//             onChange={(e) => setActiveTab(e.target.value)}
//             className="w-full h-12 border border-gray-300 rounded-lg px-4"
//           >
//             <option value="Logs">Logs</option>
//             <option value="Rules">Rules</option>
//             <option value="Balance">Balance</option>
//             <option value="Analytics">Analytics</option>
//             <option value="Settings">Settings</option>
//           </select>
//         </div>

//         {/* Tabs for screens 1024px and above */}
//         <div className="hidden sm:flex text-lg h-16 justify-between items-center">
//           {["Logs", "Rules", "Balance", "Analytics", "Settings"].map((tab) => (
//             <div
//               key={tab}
//               className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//                 activeTab === tab ? "text-[#0098f1]" : "text-black"
//               }`}
//               onClick={() => setActiveTab(tab)}
//             >
//               <span
//                 className={`${
//                   activeTab === tab
//                     ? "border-b-2 border-[#0098f1]"
//                     : "border-none"
//                 }`}
//               >
//                 {tab}
//               </span>
//             </div>
//           ))}
//         </div>

//         <div>{renderComponent()}</div>
//       </div>
//     </>
//   );
// }

// export default CausalLeaveNavigation;





// import React, { useState } from "react";
// import Logs from "../Logs";
// import Rules from "./Rules";
// import Balance from "../Balance";
// import Analytics from "../Analytics";
// import Settings from "./Settings";

// function CausalLeaveNavigation() {
//   const [activeTab, setActiveTab] = useState("Logs");

//   const renderComponent = () => {
//     switch (activeTab) {
//       case "Logs": return <Logs leaveType="casual" />;
//       case "Rules": return <div className="bg-white"><Rules /></div>;
//       case "Balance": return <Balance />;
//       case "Analytics": return <Analytics />;
//       case "Settings": return <Settings />;
//       default: return <Logs leaveType="casual" />;
//     }
//   };

//   return (
//     <div id="main" className="lg:text-[24px] text-sm w-auto h-auto">
//       <div className="block sm:hidden mb-4">
//         <select
//           value={activeTab}
//           onChange={(e) => setActiveTab(e.target.value)}
//           className="w-full h-12 border border-gray-300 rounded-lg px-4"
//         >
//           <option value="Logs">Logs</option>
//           <option value="Rules">Rules</option>
//           <option value="Balance">Balance</option>
//           <option value="Analytics">Analytics</option>
//           <option value="Settings">Settings</option>
//         </select>
//       </div>

//       <div className="hidden sm:flex text-lg h-16 justify-between items-center border-b mb-4">
//         {["Logs", "Rules", "Balance", "Analytics", "Settings"].map((tab) => (
//           <div
//             key={tab}
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === tab ? "text-[#0098f1]" : "text-black"
//             }`}
//             onClick={() => setActiveTab(tab)}
//           >
//             <span className={`${activeTab === tab ? "border-b-2 border-[#0098f1] pb-1" : "border-none"}`}>
//               {tab}
//             </span>
//           </div>
//         ))}
//       </div>

//       <div>{renderComponent()}</div>
//     </div>
//   );
// }

// export default CausalLeaveNavigation;





// import React, { useState } from "react";
// import LeaveLogs from "../LeaveLogs"; 
// import LeaveBalance from "../LeaveBalance";
// import Rules from "./Rules"; 
// import Settings from "./Settings"; 

// function CausalLeaveNavigation() {
//   const [activeTab, setActiveTab] = useState("Logs");

//   const renderComponent = () => {
//     switch (activeTab) {
//       case "Logs": return <LeaveLogs leaveType="casual" />;
//       case "Rules": return <div className="bg-white"><Rules /></div>;
//       case "Balance": return <LeaveBalance />;
//       case "Settings": return <Settings />;
//       default: return <LeaveLogs leaveType="casual" />;
//     }
//   };

//   return (
//     <div id="main" className="lg:text-[24px] text-sm w-auto h-auto">
//       <div className="block sm:hidden mb-4">
//         <select
//           value={activeTab}
//           onChange={(e) => setActiveTab(e.target.value)}
//           className="w-full h-12 border border-gray-300 rounded-lg px-4"
//         >
//           <option value="Logs">Logs</option>
//           <option value="Rules">Rules</option>
//           <option value="Balance">Balance</option>
//           <option value="Settings">Settings</option>
//         </select>
//       </div>

//       <div className="hidden sm:flex text-lg h-16 justify-between items-center border-b mb-4">
//         {["Logs", "Rules", "Balance", "Settings"].map((tab) => (
//           <div
//             key={tab}
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === tab ? "text-[#0098f1]" : "text-black"
//             }`}
//             onClick={() => setActiveTab(tab)}
//           >
//             <span className={`${activeTab === tab ? "border-b-2 border-[#0098f1] pb-1" : "border-none"}`}>
//               {tab}
//             </span>
//           </div>
//         ))}
//       </div>

//       <div>{renderComponent()}</div>
//     </div>
//   );
// }

// export default CausalLeaveNavigation;



// import React, { useState } from "react";
// import LeaveLogs from "../LeaveLogs";
// import LeaveBalance from "../LeaveBalance";
// import Rules from "./Rules";
// import Settings from "./Settings";

// function CausalLeaveNavigation() {
//   const [activeTab, setActiveTab] = useState("Logs");

//   const renderComponent = () => {
//     switch (activeTab) {
//       case "Logs":     return <LeaveLogs leaveType="casual" />;
//       case "Rules":    return <div className="bg-white"><Rules /></div>;
//       case "Balance":  return <LeaveBalance />;
//       case "Settings": return <Settings />;
//       default:         return <LeaveLogs leaveType="casual" />;
//     }
//   };

//   return (
//     <div id="main" className="lg:text-[24px] text-sm w-auto h-auto">
//       <div className="block sm:hidden mb-4">
//         <select value={activeTab} onChange={(e) => setActiveTab(e.target.value)}
//           className="w-full h-12 border border-gray-300 rounded-lg px-4">
//           <option value="Logs">Logs</option>
//           <option value="Rules">Rules</option>
//           <option value="Balance">Balance</option>
//           <option value="Settings">Settings</option>
//         </select>
//       </div>

//       <div className="hidden sm:flex text-lg h-16 justify-between items-center border-b mb-4">
//         {["Logs", "Rules", "Balance", "Settings"].map((tab) => (
//           <div key={tab}
//             className={`w-48 justify-center items-center flex h-16 cursor-pointer ${
//               activeTab === tab ? "text-[#0098f1]" : "text-black"
//             }`}
//             onClick={() => setActiveTab(tab)}>
//             <span className={`${activeTab === tab ? "border-b-2 border-[#0098f1] pb-1" : "border-none"}`}>
//               {tab}
//             </span>
//           </div>
//         ))}
//       </div>

//       <div>{renderComponent()}</div>
//     </div>
//   );
// }

// export default CausalLeaveNavigation;


import React, { useState } from "react";
import { FiFileText, FiSettings, FiPieChart, FiSliders } from "react-icons/fi";
import LeaveLogs from "../LeaveLogs";
import LeaveBalance from "../LeaveBalance";
import Rules from "./Rules";
import Settings from "./Settings";

function CausalLeaveNavigation() {
  const [activeTab, setActiveTab] = useState("Logs");

  const TABS = [
    { id: "Logs", label: "Requests", icon: FiFileText },
    { id: "Rules", label: "Policy Rules", icon: FiSliders },
    { id: "Balance", label: "Employee Balances", icon: FiPieChart },
    { id: "Settings", label: "Settings", icon: FiSettings },
  ];

  const renderComponent = () => {
    switch (activeTab) {
      case "Logs":     return <LeaveLogs leaveType="casual" />;
      case "Rules":    return <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4"><Rules /></div>;
      case "Balance":  return <LeaveBalance />;
      case "Settings": return <Settings />;
      default:         return <LeaveLogs leaveType="casual" />;
    }
  };

  return (
    <div id="main" className="w-full">
      {/* Mobile Dropdown */}
      <div className="block sm:hidden mb-4">
        <select 
          value={activeTab} 
          onChange={(e) => setActiveTab(e.target.value)}
          className="w-full h-12 bg-white border border-slate-200 rounded-xl px-4 font-semibold text-slate-700 shadow-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
        >
          {TABS.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </div>

      {/* Desktop Tabs */}
      <div className="hidden sm:flex items-center gap-2 mb-6 border-b border-slate-200">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold border-b-2 transition-all ${
                activeTab === tab.id
                  ? "border-primary text-primary bg-primary-soft/50 rounded-t-lg"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-t-lg"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="animate-in fade-in duration-300">{renderComponent()}</div>
    </div>
  );
}

export default CausalLeaveNavigation;