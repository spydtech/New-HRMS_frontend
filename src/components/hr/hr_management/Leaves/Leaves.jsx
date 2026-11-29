// import React, { useState } from "react";
// import CausalLeaveNavigation from "./causalLeave/CausalLeaveNavigation";
// import SickLeaveNavigation from "./sickLeave/SickLeaveNavigation";
// import EarnedLeaveNavigation from "./earnedLeave/EarnedLeaveNavigation";

// const Leaves = () => {
//   const [activeCard, setActiveCard] = useState("card1");

//   const leaveCards = [
//     { id: "card1", title: "Casual leave" },
//     { id: "card2", title: "Sick leave" },
//     { id: "card3", title: "Earned leave" },
//   ];

//   const renderActiveComponent = () => {
//     switch (activeCard) {
//       case "card1": return <CausalLeaveNavigation />;
//       case "card2": return <SickLeaveNavigation />;
//       case "card3": return <EarnedLeaveNavigation />;
//       default:      return <CausalLeaveNavigation />;
//     }
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <h1 className="text-[#0098F1] lg:text-lg font-bold mb-4">
//         Hr Management / Employee / Leaves
//       </h1>
//       <div className="grid lg:grid-cols-5 grid-cols-1 gap-6 mt-6">
//         {/* Left Sidebar Cards */}
//         <div className="col-span-1 flex flex-col gap-4">
//           {leaveCards.map(({ id, title }) => (
//             <div
//               key={id}
//               className={`bg-white w-full h-[80px] text-[#0098F1] rounded-lg text-center cursor-pointer flex items-center justify-center shadow-md border-2 transition-all ${
//                 activeCard === id
//                   ? "border-[#0098F1] bg-blue-50 font-bold"
//                   : "border-transparent hover:border-gray-200"
//               }`}
//               onClick={() => setActiveCard(id)}
//             >
//               <h3 className="text-xl font-medium">{title}</h3>
//             </div>
//           ))}
//         </div>

//         {/* Right Side Content Area */}
//         <div className="h-auto col-span-4 bg-gray-50 rounded-lg p-4">
//           {renderActiveComponent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Leaves;



// import React, { useState } from "react";
// import { FiCalendar, FiActivity, FiAward } from "react-icons/fi";
// import CausalLeaveNavigation from "./causalLeave/CausalLeaveNavigation";
// import SickLeaveNavigation from "./sickLeave/SickLeaveNavigation";
// import EarnedLeaveNavigation from "./earnedLeave/EarnedLeaveNavigation";

// const Leaves = () => {
//   const [activeCard, setActiveCard] = useState("card1");

//   const leaveCards = [
//     { id: "card1", title: "Casual Leave", icon: FiCalendar, desc: "Paid time off for personal reasons" },
//     { id: "card2", title: "Sick Leave", icon: FiActivity, desc: "Medical and health-related absence" },
//     { id: "card3", title: "Earned Leave", icon: FiAward, desc: "Accrued leave based on tenure" },
//   ];

//   const renderActiveComponent = () => {
//     switch (activeCard) {
//       case "card1": return <CausalLeaveNavigation />;
//       case "card2": return <SickLeaveNavigation />;
//       case "card3": return <EarnedLeaveNavigation />;
//       default:      return <CausalLeaveNavigation />;
//     }
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
//       <div className="mb-6">
//         <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//           HR · Management
//         </p>
//         <h1 className="text-2xl font-bold text-slate-900 mt-1">Leave Management</h1>
//         <p className="text-sm text-slate-500 mt-0.5">
//           Manage leave requests, balances, and policy rules for your team.
//         </p>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-6">
//         {/* Left Sidebar Navigation */}
//         <div className="w-full lg:w-72 flex-shrink-0 flex flex-col gap-3">
//           {leaveCards.map(({ id, title, icon: Icon, desc }) => (
//             <div
//               key={id}
//               className={`group flex items-start gap-4 p-4 rounded-2xl cursor-pointer border transition-all duration-200 ${
//                 activeCard === id
//                   ? "bg-[#0098F1] border-[#0098F1] shadow-lg shadow-blue-500/20"
//                   : "bg-white border-slate-200 hover:border-[#0098F1]/50 hover:shadow-md"
//               }`}
//               onClick={() => setActiveCard(id)}
//             >
//               <div className={`p-2.5 rounded-xl flex-shrink-0 transition-colors ${
//                 activeCard === id ? "bg-white/20 text-white" : "bg-blue-50 text-[#0098F1]"
//               }`}>
//                 <Icon size={20} />
//               </div>
//               <div>
//                 <h3 className={`text-base font-bold transition-colors ${
//                   activeCard === id ? "text-white" : "text-slate-800 group-hover:text-[#0098F1]"
//                 }`}>
//                   {title}
//                 </h3>
//                 <p className={`text-xs mt-1 leading-snug transition-colors ${
//                   activeCard === id ? "text-white/80" : "text-slate-500"
//                 }`}>
//                   {desc}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Right Side Content Area */}
//         <div className="w-full flex-1 bg-transparent">
//           {renderActiveComponent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Leaves;


// // /* eslint-disable no-unused-vars */
// // import { useState, useEffect } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import CausalLeaveNavigation from "./causalLeave/CausalLeaveNavigation";
// // import SickLeaveNavigation from "./sickLeave/SickLeaveNavigation";
// // import EarnedLeaveNavigation from "./earnedLeave/EarnedLeaveNavigation";
// // import {
// //   fetchAllLeaves,
// //   fetchLeaveTypes,
// //   selectAllLeaves,
// //   selectLeaveTypes,
// //   selectLeavesLoading,
// // } from "../../../../store/slices/leaveSlice";

// // const Leaves = () => {
// //   const dispatch = useDispatch();
// //   const allLeaves = useSelector(selectAllLeaves) || [];
// //   const leaveTypes = useSelector(selectLeaveTypes) || [];
// //   const loading = useSelector(selectLeavesLoading);

// //   const [activeCard, setActiveCard] = useState("card1");

// //   // ---- fetch on mount ----
// //   useEffect(() => {
// //     dispatch(fetchAllLeaves());
// //     if (leaveTypes.length === 0) {
// //       dispatch(fetchLeaveTypes());
// //     }
// //   }, [dispatch, leaveTypes.length]);

// //   // ---- derive pending counts from real applications ----
// //   const pendingByType = (typeName) =>
// //     allLeaves.filter(
// //       (l) => l.leaveType === typeName && l.status === "pending"
// //     ).length;

// //   const causalPendingCount = pendingByType("casual");
// //   const sickPendingCount = pendingByType("sick");
// //   const earnedPendingCount = pendingByType("earned");

// //   const leaveCards = [
// //     {
// //       id: "card1",
// //       title: "Casual leave",
// //       type: "casual",
// //       count: causalPendingCount,
// //     },
// //     {
// //       id: "card2",
// //       title: "Sick leave",
// //       type: "sick",
// //       count: sickPendingCount,
// //     },
// //     {
// //       id: "card3",
// //       title: "Earned leave",
// //       type: "earned",
// //       count: earnedPendingCount,
// //     },
// //   ];

// //   const handleCardClick = (cardId) => setActiveCard(cardId);

// //   const renderActiveComponent = () => {
// //     switch (activeCard) {
// //       case "card1":
// //         return <CausalLeaveNavigation />;
// //       case "card2":
// //         return <SickLeaveNavigation />;
// //       case "card3":
// //         return <EarnedLeaveNavigation />;
// //       default:
// //         return <div>Select a leave type to see details.</div>;
// //     }
// //   };

// //   return (
// //     <div className="p-4 mt-4 min-h-screen">
// //       <div className="flex flex-col md:flex-row justify-between items-center mb-4">
// //         <h1 className="text-[#0098F1] lg:text-lg font-bold">
// //           Hr Management / Employee / Leaves
// //         </h1>
// //         <button
// //           onClick={() => dispatch(fetchAllLeaves())}
// //           className="text-sm text-[#0098F1] underline"
// //         >
// //           Refresh
// //         </button>
// //       </div>

// //       <div className="grid lg:grid-cols-5 grid-cols-1 gap-4">
// //         {/* Left column — leave type cards */}
// //         <div className="col-span-1 p-4 mt-20">
// //           <div className="flex flex-col gap-4">
// //             {leaveCards.map(({ id, title, count }) => (
// //               <div
// //                 key={id}
// //                 className={`bg-white w-auto h-[70px] text-[#0098F1] rounded text-center cursor-pointer flex items-center justify-center transition ${
// //                   activeCard === id
// //                     ? "border-l-4 border-[#0098F1]"
// //                     : "border-none"
// //                 }`}
// //                 onClick={() => handleCardClick(id)}
// //               >
// //                 <div>
// //                   <h3 className="text-xl">{title}</h3>
// //                   <h1 className="text-[16px]">
// //                     {loading ? "…" : count}
// //                   </h1>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Right column — active tab content */}
// //         <div className="h-auto col-span-4 p-4">
// //           {renderActiveComponent()}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Leaves;





import React, { useState } from "react";
import { 
  FiCalendar, FiActivity, FiAward, FiList, FiShield, 
  FiPieChart, FiSettings 
} from "react-icons/fi";
import LeaveLogs from "./LeaveLogs";
import LeaveBalance from "./LeaveBalance";
import RulesEditor from "./RulesEditor";
import Settings from "./earnedLeave/Settings";

const Leaves = () => {
  const [activeType, setActiveType] = useState("casual");
  const [activeTab, setActiveTab] = useState("logs");

  const leaveTypes = [
    { id: "casual", label: "Casual Leave", icon: FiCalendar },
    { id: "sick", label: "Sick Leave", icon: FiActivity },
    { id: "earned", label: "Earned Leave", icon: FiAward },
  ];

  const tabs = [
    { id: "logs", label: "Requests", icon: FiList },
    { id: "rules", label: "Policy Rules", icon: FiShield },
    { id: "balance", label: "Balances", icon: FiPieChart },
    { id: "settings", label: "Settings", icon: FiSettings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "logs": return <LeaveLogs leaveType={activeType} />;
      case "rules": return <RulesEditor leaveTypeName={activeType} />;
      case "balance": return <LeaveBalance />;
      case "settings": return <Settings />;
      default: return <LeaveLogs leaveType={activeType} />;
    }
  };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
      {/* Page Header */}
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          HR · Management
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Leave Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage leave requests, policy rules, and employee balances.
        </p>
      </div>

      {/* Top Segmented Control (Leave Types) */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm max-w-3xl">
        {leaveTypes.map((type) => {
          const Icon = type.icon;
          const isActive = activeType === type.id;
          return (
            <button
              key={type.id}
              onClick={() => { setActiveType(type.id); setActiveTab("logs"); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 ${
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary-sm" 
                  : "bg-transparent text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon size={16} className={isActive ? "text-primary-foreground" : "text-slate-400"} />
              {type.label}
            </button>
          );
        })}
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                isActive 
                  ? "bg-primary-soft text-primary border border-primary-border" 
                  : "bg-transparent text-slate-500 border border-transparent hover:bg-slate-100"
              }`}
            >
              <Icon size={14} /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
        {renderContent()}
      </div>
    </div>
  );
};

export default Leaves;