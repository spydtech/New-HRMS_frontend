// import React, { useState } from "react";

// const ShiftTimings = () => {
//   const [isSwitchAutoDeductionOn, setIsSwitchAutoDeductionOn] = useState(false);
//   const [isSwitchTrackingOn, setIsSwitchTrackingOn] = useState(false);

//   return (
//     <div className="">
//       <h1 className=" pl-3 md:pl-8 bg-#2A546D] py-2 text-white font-semibold">
//         Shift Timings
//       </h1>

//       <div className="pl-3 md:pl-8 md:py-2 my-2">
//         <h1 className="text-[#2A546D]  font-semibold">In Time</h1>
//         <p>9:00 AM</p>
//       </div>

//       <hr className="bg-#2A546D] h-[2px]" />

//       <div className="pl-3 md:pl-8 md:py-2 my-2">
//         <h1 className="text-[#2A546D] font-semibold">Out Time</h1>
//         <p>9:00 AM</p>
//       </div>

//       <hr className="bg-#2A546D] h-[2px]" />

//       <div className="pl-3 md:pl-8 md:py-2 my-3">
//         <div className="flex justify-between">
//           <h1 className="text-#2A546D]">Enable Auto Deduction</h1>
//           <div className="mr-2 md:mr-10">
//             <div
//               className={` h-6 w-[50px] md:w-24 rounded-full cursor-pointer p-1 flex items-center ${
//                 isSwitchAutoDeductionOn ? "bg-gray-500" : "bg-#2A546D]"
//               } `}
//               onClick={() =>
//                 setIsSwitchAutoDeductionOn(!isSwitchAutoDeductionOn)
//               }
//             >
//               <div
//                 className={`w-4 h-4 rounded-full bg-white duration-300 ${
//                   isSwitchAutoDeductionOn
//                     ? "translate-x-[26px] md:translate-x-[72px]"
//                     : "translate-x-0"
//                 }`}
//               ></div>
//               <p className="max-md:hidden ml-1 md:ml-4 text-white">
//                 {isSwitchAutoDeductionOn ? "Off" : "On"}
//               </p>
//             </div>
//           </div>
//         </div>

//         <p className="text-#2A546D] my-4 md:my-2">Auto Deduction Date 31</p>

//         <div className="flex justify-between">
//           <h1 className="text-#2A546D]">Enable Anomaly Tracking</h1>
//           <div className="mr-2 md:mr-10">
//             <div
//               className={`  h-6 w-[50px] md:w-24 rounded-full cursor-pointer p-1 flex items-center ${
//                 isSwitchTrackingOn ? "bg-gray-500" : "bg-#2A546D]"
//               } `}
//               onClick={() => setIsSwitchTrackingOn(!isSwitchTrackingOn)}
//             >
//               <div
//                 className={`w-4 h-4 rounded-full bg-white duration-300 ${
//                   isSwitchTrackingOn
//                     ? "translate-x-[26px] md:translate-x-[72px]"
//                     : "translate-x-0"
//                 }`}
//               ></div>
//               <p className="max-md:hidden ml-1 md:ml-4 text-white">
//                 {isSwitchTrackingOn ? "Off" : "On"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ShiftTimings;




// import React, { useState } from "react";
// import {
//   FiClock, FiLogIn, FiLogOut, FiCalendar, FiZap,
// } from "react-icons/fi";

// // ─── Reusable theme-aware toggle ──────────────────────────────
// const Toggle = ({ isOn, onChange, disabled }) => (
//   <button
//     type="button"
//     onClick={() => !disabled && onChange(!isOn)}
//     disabled={disabled}
//     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0
//                 ${isOn ? "bg-primary" : "bg-slate-300"}
//                 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
//     aria-pressed={isOn}
//   >
//     <span
//       className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform
//                   ${isOn ? "translate-x-6" : "translate-x-1"}`}
//     />
//   </button>
// );

// const TimeRow = ({ icon: Icon, label, value, tint, bg, border }) => (
//   <div className="flex items-center justify-between py-3">
//     <div className="flex items-center gap-3">
//       <div
//         className={`w-9 h-9 rounded-lg ${bg} ${border} border flex items-center justify-center flex-shrink-0`}
//       >
//         <Icon size={14} className={tint} />
//       </div>
//       <p className="text-[13px] font-semibold text-slate-700">{label}</p>
//     </div>
//     <p className="text-[15px] font-bold text-slate-900 tabular-nums">{value}</p>
//   </div>
// );

// const ShiftTimings = () => {
//   const [isSwitchAutoDeductionOn, setIsSwitchAutoDeductionOn] = useState(false);
//   const [isSwitchTrackingOn, setIsSwitchTrackingOn] = useState(false);

//   return (
//     <div className="border-b border-slate-100">
//       {/* Section header */}
//       <div className="px-5 pt-5 pb-2">
//         <div className="flex items-center gap-2">
//           <div className="w-7 h-7 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center">
//             <FiClock size={13} className="text-primary" />
//           </div>
//           <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">
//             Shift Timings
//           </h2>
//         </div>
//       </div>

//       {/* Time rows */}
//       <div className="px-5">
//         <TimeRow
//           icon={FiLogIn}
//           label="In Time"
//           value="09:00 AM"
//           tint="text-teal-600"
//           bg="bg-teal-50"
//           border="border-teal-100"
//         />
//         <div className="border-t border-slate-100" />
//         <TimeRow
//           icon={FiLogOut}
//           label="Out Time"
//           value="09:00 AM"
//           tint="text-pink-600"
//           bg="bg-pink-50"
//           border="border-pink-100"
//         />
//       </div>

//       {/* Toggles */}
//       <div className="px-5 py-3 space-y-3 border-t border-slate-100">
//         <div className="flex items-center justify-between gap-3">
//           <div className="flex items-center gap-2.5 min-w-0">
//             <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0">
//               <FiZap size={13} className="text-slate-500" />
//             </div>
//             <div>
//               <p className="text-[13px] font-semibold text-slate-800">
//                 Enable Auto Deduction
//               </p>
//               <p className="text-[11px] text-slate-500">
//                 Automatically deduct leaves on shortfall
//               </p>
//             </div>
//           </div>
//           <Toggle
//             isOn={!isSwitchAutoDeductionOn}
//             onChange={(v) => setIsSwitchAutoDeductionOn(!v)}
//           />
//         </div>

//         <div className="flex items-center justify-between gap-3">
//           <div className="flex items-center gap-2.5 min-w-0">
//             <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0">
//               <FiCalendar size={13} className="text-slate-500" />
//             </div>
//             <div>
//               <p className="text-[13px] font-semibold text-slate-800">
//                 Enable Anomaly Tracking
//               </p>
//               <p className="text-[11px] text-slate-500">
//                 Track and flag attendance anomalies
//               </p>
//             </div>
//           </div>
//           <Toggle
//             isOn={!isSwitchTrackingOn}
//             onChange={(v) => setIsSwitchTrackingOn(!v)}
//           />
//         </div>
//       </div>

//       {/* Auto deduction date */}
//       <div className="px-5 pb-5">
//         <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
//           <div>
//             <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
//               Auto Deduction Date
//             </p>
//             <p className="text-[14px] font-bold text-slate-900 mt-0.5 tabular-nums">
//               31st of every month
//             </p>
//           </div>
//           <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
//             <FiCalendar size={14} className="text-slate-400" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ShiftTimings;



// src/employee/options/rules/ShiftTimings.jsx
import React from "react";
import { FiClock, FiLogIn, FiLogOut, FiZap, FiCalendar } from "react-icons/fi";

const Toggle = ({ isOn }) => (
  <div
    className={`relative inline-flex h-6 w-11 items-center rounded-full flex-shrink-0 transition-colors opacity-90
                ${isOn ? "bg-[var(--primary)]" : "bg-slate-300"}`}
  >
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform
                  ${isOn ? "translate-x-6" : "translate-x-1"}`}
    />
  </div>
);

const TimeRow = ({ icon: Icon, label, value, tint, bg, border }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex items-center gap-3">
      <div className={`w-9 h-9 rounded-lg ${bg} ${border} border flex items-center justify-center flex-shrink-0 shadow-sm`}>
        <Icon size={14} className={tint} />
      </div>
      <p className="text-[13px] font-bold text-slate-700">{label}</p>
    </div>
    <p className="text-[15px] font-black text-slate-900 tabular-nums">{value}</p>
  </div>
);

const ShiftTimings = ({ shift }) => {
  if (!shift) return null;
  
  // Safely parse custom settings
  const custom = shift?.custom_settings || {};
  const autoDeduction = custom.inTimeSettings || false;
  const anomalyTracking = custom.outTimeSettings || false;

  return (
    <div className="border-b border-slate-200/50">
      <div className="px-5 pt-5 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center">
            <FiClock size={14} className="text-[var(--primary)]" />
          </div>
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">
            Shift Timings
          </h2>
        </div>
      </div>

      <div className="px-5">
        <TimeRow
          icon={FiLogIn}
          label="In Time"
          value={shift.full_day_in || "09:00 AM"}
          tint="text-teal-600"
          bg="bg-teal-50"
          border="border-teal-100"
        />
        <div className="border-t border-slate-200/50" />
        <TimeRow
          icon={FiLogOut}
          label="Out Time"
          value={shift.full_day_out || "05:00 PM"}
          tint="text-pink-600"
          bg="bg-pink-50"
          border="border-pink-100"
        />
      </div>

      <div className="px-5 py-4 space-y-4 border-t border-slate-200/50">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0">
              <FiZap size={14} className="text-orange-500" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-slate-800">Auto Deduction</p>
              <p className="text-[11px] font-medium text-slate-500">Automatically deduct leaves on shortfall</p>
            </div>
          </div>
          <Toggle isOn={autoDeduction} />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0">
              <FiCalendar size={14} className="text-indigo-500" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-slate-800">Anomaly Tracking</p>
              <p className="text-[11px] font-medium text-slate-500">Track and flag attendance anomalies</p>
            </div>
          </div>
          <Toggle isOn={anomalyTracking} />
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="flex items-center justify-between rounded-xl bg-white/50 border border-slate-200/60 px-4 py-3 shadow-sm">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Work Duration</p>
            <p className="text-[14px] font-black text-slate-900 mt-0.5 tabular-nums">
              {shift.full_day_duration || "8"} Hours / day
            </p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm">
            <FiCalendar size={14} className="text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftTimings;