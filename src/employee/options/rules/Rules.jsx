// import React from "react";
// import ShiftTimings from "./ShiftTimings";
// import AnomalySettings from "./AnomalySettings";

// const Rules = () => {
//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Rules
//           </span>
//         </div>
//       </div>

//       <div className="bg-[#2A546D] p-2 md:w-60 my-5 md:p-4 rounded-lg text-white">
//         <p>General Shift</p>
//         <p>Effective Date: 21 Jun, 2024.</p>
//       </div>

//       <div className=" shadow-md bg-white pb-5 ">
//         <div className="md:pl-8 pl-2 p-3">
//           <h1 className="text-[#2A546D] font-semibold underline underline-offset-2">
//             Overview
//           </h1>
//           <div className="my-2">
//             <h1 className="text-[#2A546D] font-semibold">Rule Name</h1>
//             <p>General Shift</p>
//           </div>
//           <div>
//             <h1 className="text-[#2A546D] font-semibold">Description</h1>
//             <p>
//               This is a default description for the Attendence. You can
//               customise this.
//             </p>
//           </div>
//         </div>
//         <ShiftTimings />
//         <AnomalySettings />
//       </div>
//     </div>
//   );
// };

// export default Rules;






// import React from "react";
// import { FiCalendar, FiInfo } from "react-icons/fi";
// import ShiftTimings from "./ShiftTimings";
// import AnomalySettings from "./AnomalySettings";

// const Rules = () => {
//   return (
//     <div className="p-4 mt-4 min-h-screen pb-10 relative">
//       {/* Ambient glow */}
//       <div
//         className="pointer-events-none absolute top-0 left-0 right-0 h-[340px] -z-10"
//         style={{
//           background: `radial-gradient(ellipse 800px 260px at 20% 0%, rgba(var(--primary-rgb), 0.06), transparent 70%),
//                        radial-gradient(ellipse 700px 220px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.04), transparent 70%)`,
//         }}
//       />

//       <div className="max-w-4xl mx-auto">
//         {/* ─── Page Header ─── */}
//         <div className="mb-5">
//           <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
//             Employee · Rules
//           </p>
//           <h1 className="text-[26px] md:text-[30px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
//             Attendance Rules
//           </h1>
//           <p className="text-sm text-slate-500 mt-1">
//             Your shift timings, grace periods, and anomaly configuration.
//           </p>
//         </div>

//         {/* ─── Shift Info Card ─── */}
//         <div
//           className="relative rounded-2xl overflow-hidden p-5 mb-4 border border-white/20"
//           style={{
//             background:
//               "linear-gradient(135deg, rgba(var(--primary-rgb), 0.95) 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85) 100%)",
//             boxShadow:
//               "0 12px 40px -12px rgba(var(--primary-rgb), 0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
//           }}
//         >
//           <div
//             className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-white/15 blur-3xl pointer-events-none"
//             aria-hidden
//           />
//           <div className="relative flex flex-wrap items-center justify-between gap-3">
//             <div className="flex items-center gap-3">
//               <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center flex-shrink-0">
//                 <FiCalendar size={18} className="text-primary-foreground" />
//               </div>
//               <div>
//                 <p className="text-[10px] uppercase tracking-wider text-primary-foreground/70 font-bold">
//                   Shift
//                 </p>
//                 <p className="text-[17px] font-bold text-primary-foreground leading-tight">
//                   General Shift
//                 </p>
//               </div>
//             </div>
//             <div className="text-right">
//               <p className="text-[10px] uppercase tracking-wider text-primary-foreground/70 font-bold">
//                 Effective Date
//               </p>
//               <p className="text-[13px] font-bold text-primary-foreground tabular-nums">
//                 21 Jun, 2024
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* ─── Main card ─── */}
//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
//           {/* Overview section */}
//           <div className="p-5 border-b border-slate-100">
//             <div className="flex items-center gap-2 mb-3">
//               <div className="w-7 h-7 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center">
//                 <FiInfo size={13} className="text-primary" />
//               </div>
//               <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">
//                 Overview
//               </h2>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">
//                   Rule Name
//                 </p>
//                 <p className="text-[14px] font-semibold text-slate-800">
//                   General Shift
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">
//                   Description
//                 </p>
//                 <p className="text-[13px] text-slate-600 leading-relaxed">
//                   Default attendance rules. You can customise the shift timings
//                   and anomaly settings below.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Shift Timings */}
//           <ShiftTimings />

//           {/* Anomaly Settings */}
//           <AnomalySettings />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Rules;



// // src/employee/options/rules/Rules.jsx
// import React, { useEffect, useState } from "react";
// import { FiCalendar, FiInfo, FiLoader } from "react-icons/fi";
// import { companySettingsAPI } from "../../../services/api"; // Adjust path
// import ShiftTimings from "./ShiftTimings";
// import AnomalySettings from "./AnomalySettings";

// const Rules = () => {
//   const [shift, setShift] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await companySettingsAPI.getMyShiftRules();
//         setShift(data);
//       } catch (err) {
//         setError(err?.response?.data?.detail || "No shift assigned to your profile.");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex h-[60vh] items-center justify-center">
//         <FiLoader className="animate-spin text-[var(--primary)]" size={28} />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-4 mt-4 max-w-4xl mx-auto text-center py-20 text-rose-500 font-bold bg-rose-50/50 rounded-2xl border border-rose-100 backdrop-blur-sm">
//         {error}
//       </div>
//     );
//   }

//   return (
//     <div className="p-4 mt-4 min-h-screen pb-10 relative">
//       {/* Background Glow */}
//       <div 
//         className="pointer-events-none absolute top-0 left-0 right-0 h-[400px] -z-10" 
//         style={{ background: `radial-gradient(ellipse 800px 300px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%)` }} 
//       />

//       <div className="max-w-4xl mx-auto">
//         <div className="mb-6">
//           <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">Employee · Rules</p>
//           <h1 className="text-[28px] md:text-[32px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">Attendance Rules</h1>
//           <p className="text-sm text-slate-500 mt-1">Your shift timings, grace periods, and anomaly configuration.</p>
//         </div>

//         {/* Gradient Glass Header */}
//         <div 
//           className="relative rounded-3xl overflow-hidden p-6 mb-6 border border-white/20 shadow-xl" 
//           style={{ 
//             background: "linear-gradient(135deg, rgba(var(--primary-rgb), 0.95) 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85) 100%)", 
//             boxShadow: "0 12px 40px -12px rgba(var(--primary-rgb), 0.4)" 
//           }}
//         >
//           <div className="absolute inset-0 bg-white/10 backdrop-blur-md mix-blend-overlay pointer-events-none" />
//           <div className="relative flex flex-wrap items-center justify-between gap-4">
//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center flex-shrink-0 shadow-inner">
//                 <FiCalendar size={20} className="text-white" />
//               </div>
//               <div>
//                 <p className="text-[10px] uppercase tracking-widest text-white/70 font-bold">Shift Name</p>
//                 <p className="text-[18px] font-bold text-white leading-tight">{shift.shift_name}</p>
//               </div>
//             </div>
//             <div className="text-right">
//               <p className="text-[10px] uppercase tracking-widest text-white/70 font-bold">Hours Type</p>
//               <p className="text-[14px] font-bold text-white tabular-nums">{shift.hours_type}</p>
//             </div>
//           </div>
//         </div>

//         {/* Main Glass Container */}
//         <div className="bg-white/60 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] overflow-hidden">
//           <div className="p-6 border-b border-slate-200/50">
//             <div className="flex items-center gap-2 mb-4">
//               <div className="w-8 h-8 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center">
//                 <FiInfo size={14} className="text-[var(--primary)]" />
//               </div>
//               <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">Overview</h2>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               <div>
//                 <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Rule Name</p>
//                 <p className="text-[14px] font-bold text-slate-800">{shift.shift_name}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Description</p>
//                 <p className="text-[13px] font-medium text-slate-600 leading-relaxed">{shift.description || "Default shift rules."}</p>
//               </div>
//             </div>
//           </div>

//           <ShiftTimings shift={shift} />
//           <AnomalySettings shift={shift} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Rules;








// src/employee/options/rules/Rules.jsx
import React, { useEffect, useState } from "react";
import { FiCalendar, FiInfo, FiLoader } from "react-icons/fi";
import { companySettingsAPI } from "../../../services/api";
import ShiftTimings from "./ShiftTimings";
import AnomalySettings from "./AnomalySettings";
import WorkScheduleCard from "./WorkScheduleCard"; // ✅ Import the new component

const Rules = () => {
  const [shift, setShift] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await companySettingsAPI.getMyShiftRules();
        setShift(data);
      } catch (err) {
        setError(err?.response?.data?.detail || "No shift assigned to your profile.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <FiLoader className="animate-spin text-[var(--primary)]" size={28} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 mt-4 max-w-4xl mx-auto text-center py-20 text-rose-500 font-bold bg-rose-50/50 rounded-2xl border border-rose-100 backdrop-blur-sm">
        {error}
      </div>
    );
  }

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">
      {/* Background Glow */}
      <div 
        className="pointer-events-none absolute top-0 left-0 right-0 h-[400px] -z-10" 
        style={{ background: `radial-gradient(ellipse 800px 300px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%)` }} 
      />

      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">Employee · Rules</p>
          <h1 className="text-[28px] md:text-[32px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">Attendance Rules</h1>
          <p className="text-sm text-slate-500 mt-1">Your shift timings, weekly schedule, and anomaly configuration.</p>
        </div>

        {/* ✅ New: Weekly Work Schedule Card */}
        <WorkScheduleCard />

        {/* Shift Rules Section */}
        <div className="bg-white/60 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] overflow-hidden">
          <div className="p-6 border-b border-slate-200/50">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center">
                <FiInfo size={14} className="text-[var(--primary)]" />
              </div>
              <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">Shift Overview</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Rule Name</p>
                <p className="text-[14px] font-bold text-slate-800">{shift.shift_name}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Description</p>
                <p className="text-[13px] font-medium text-slate-600 leading-relaxed">{shift.description || "Default shift rules."}</p>
              </div>
            </div>
          </div>

          <ShiftTimings shift={shift} />
          <AnomalySettings shift={shift} />
        </div>
      </div>
    </div>
  );
};

export default Rules;