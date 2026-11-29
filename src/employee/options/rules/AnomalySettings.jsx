// import React, { useState } from "react";
// import { MdOutlineDone } from "react-icons/md";

// const AnomalySettings = () => {
//   const [totalDuration, setTotalDuration] = useState(false);
//   const [noOfBreaks, setNoOfBreaks] = useState(false);
//   const [clockOut, setClockOut] = useState(false);
//   const [overTime, setOverTime] = useState(false);
//   const [isSelfieOn, setIsSelfieOn] = useState(false);
//   const [isCompOn, setIsCompOn] = useState(false);
//   const [penaltyRulesOn, setPenaltyRulesOn] = useState(false);
//   return (
//     <div>
//       <h1 className="pl-3 md:pl-8 bg-[#2A546D] font-semibold py-2 text-white">
//         Anomaly Settings
//       </h1>

//       <div className="pl-3 md:pl-8 py-2 md:my-2 leading-7">
//         <h1 className="text-[#2A546D] font-semibold">In Time</h1>
//         <p className="font-semibold">In Time Grace Period</p>
//         <p className="text-gray-600">00:15</p>
//       </div>

//       <hr className="bg-[#2A546D] h-[2px]" />

//       <div className="pl-3 md:pl-8 py-2 md:my-2 leading-7">
//         <h1 className="text-[#2A546D] font-semibold">Out Time</h1>
//         <p className="font-semibold">Out Time Grace Period</p>
//         <p className="text-gray-600">00:15</p>
//       </div>

//       <hr className="bg-[#2A546D] h-[2px]" />

//       <div className="pl-3 md:pl-8 py-2 md:my-2 leading-7">
//         <h1 className="text-[#2A546D] font-semibold">Working Duration</h1>
//         <p className="font-semibold">Full Day</p>
//         <p className="text-gray-600">08:00</p>
//       </div>

//       <hr className="bg-[#2A546D] h-[2px]" />

//       <div className="pl-3 md:pl-8 py-2 md:my-2 leading-7">
//         <p className="font-semibold">Half Day</p>
//         <p className="text-gray-600">04:00</p>
//       </div>

//       <div className=" pl-3 md:pl-8 leading-10">
//         <div className="flex gap-2 items-center">
//           <button
//             className="border-2 md:w-7 md:h-7 h-5 w-5 border-[#2A546D] rounded-md"
//             onClick={() => setTotalDuration(!totalDuration)}
//           >
//             {totalDuration ? (
//               <MdOutlineDone className="bg-[#2A546D] md:text-2xl text-md text-white" />
//             ) : (
//               ""
//             )}
//           </button>
//           <p className="text-[#2A546D] font-semibold max-md:text-md ">
//             Maximum Total Duration
//           </p>
//         </div>
//         <div className="flex gap-2 items-center">
//           <button
//             className="border-2 md:w-7 md:h-7 h-5 w-5 border-[#2A546D] rounded-md"
//             onClick={() => setNoOfBreaks(!noOfBreaks)}
//           >
//             {noOfBreaks ? (
//               <MdOutlineDone className="bg-[#2A546D] md:text-2xl text-md text-white" />
//             ) : (
//               ""
//             )}
//           </button>
//           <p className="text-[#2A546D] font-semibold max-md:text-md">
//             Maximum No.Of Breaks
//           </p>
//         </div>
//         <div className="flex gap-2 items-center">
//           <button
//             className="border-2 md:w-7 md:h-7 w-5 h-5  border-[#2A546D] rounded-md"
//             onClick={() => setClockOut(!clockOut)}
//           >
//             {clockOut ? (
//               <MdOutlineDone className="bg-[#2A546D] md:text-2xl text-md text-white" />
//             ) : (
//               ""
//             )}
//           </button>
//           <p className="text-[#2A546D] font-semibold max-md:text-md">
//             Auto Clock - Out
//           </p>
//         </div>
//       </div>

//       <div className="pl-3 md:pl-8 my-5 leading-10">
//         <div className="flex justify-between items-center">
//           <h1 className="text-[#2A546D]">Enable OverTime</h1>
//           <div className="mr-2 md:mr-10">
//             <div
//               className={`  h-6 w-[50px] md:w-24 rounded-full cursor-pointer p-1 flex items-center ${
//                 overTime ? "bg-red-500" : "bg-green-500"
//               } `}
//               onClick={() => setOverTime(!overTime)}
//             >
//               <div
//                 className={`w-4 h-4 rounded-full bg-white duration-300 ${
//                   overTime
//                     ? "translate-x-[26px] md:translate-x-[72px]"
//                     : "translate-x-0"
//                 }`}
//               ></div>
//               <p className="max-md:hidden ml-1 md:ml-4 text-white">
//                 {overTime ? "Off" : "On"}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-between items-center">
//           <h1 className="text-[#2A546D]">Enable Attendance With Selfie</h1>
//           <div className="mr-2 md:mr-10">
//             <div
//               className={`  h-6 w-[50px] md:w-24 rounded-full cursor-pointer p-1 flex items-center ${
//                 isSelfieOn ? "bg-red-500" : "bg-green-500"
//               } `}
//               onClick={() => setIsSelfieOn(!isSelfieOn)}
//             >
//               <div
//                 className={`w-4 h-4 rounded-full bg-white duration-300 ${
//                   isSelfieOn
//                     ? "translate-x-[26px] md:translate-x-[72px]"
//                     : "translate-x-0"
//                 }`}
//               ></div>
//               <p className="max-md:hidden ml-1 md:ml-4 text-white">
//                 {isSelfieOn ? "Off" : "On"}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-between items-center">
//           <h1 className="text-[#2A546D]">Enable Comp Off</h1>
//           <div className="mr-2 md:mr-10">
//             <div
//               className={`  h-6 w-[50px] md:w-24 rounded-full cursor-pointer p-1 flex items-center ${
//                 isCompOn ? "bg-red-500" : "bg-green-500"
//               } `}
//               onClick={() => setIsCompOn(!isCompOn)}
//             >
//               <div
//                 className={`w-4 h-4 rounded-full bg-white duration-300 ${
//                   isCompOn
//                     ? "translate-x-[26px] md:translate-x-[72px]"
//                     : "translate-x-0"
//                 }`}
//               ></div>
//               <p className="max-md:hidden ml-1 md:ml-4 text-white">
//                 {isCompOn ? "Off" : "On"}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-between items-center">
//           <h1 className="text-[#2A546D] ">Enable Penalty Rules</h1>
//           <div className="mr-2 md:mr-10">
//             <div
//               className={`  h-6 w-[50px] md:w-24 rounded-full cursor-pointer p-1 flex items-center ${
//                 penaltyRulesOn ? "bg-red-500" : "bg-green-500"
//               } `}
//               onClick={() => setPenaltyRulesOn(!penaltyRulesOn)}
//             >
//               <div
//                 className={`w-4 h-4 rounded-full bg-white duration-300 ${
//                   penaltyRulesOn
//                     ? "translate-x-[26px] md:translate-x-[72px]"
//                     : "translate-x-0"
//                 }`}
//               ></div>
//               <p className="max-md:hidden ml-1 md:ml-4 text-white">
//                 {penaltyRulesOn ? "Off" : "On"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className=" m-2 md:mx-7 mb-4 shadow-lg border-inherit border bg-white p-2 md:p-5 ">
//         <h1 className="text-[#2A546D] md:text-xl md:font-semibold">In Time</h1>

//         <div className="flex flex-col gap-y-3 md:flex-row md:gap-x-1 my-4 lg:gap-x-5">
//           <div className="flex flex-col gap-1 md:w-24 lg:w-32">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px] "
//             >
//               Late Coming Allowed
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>
//           <div className="flex flex-col gap-1 md:w-20 lg:w-28">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px]"
//             >
//               Penalty Interval
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>
//           <div className="flex flex-col gap-1 md:w-20 lg:w-28">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px]"
//             >
//               Penalty
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>

//           <div className="flex flex-col gap-1 w-full">
//             <p className="md:text-[8px] font-semibold lg:text-[12px]">
//               Leave Deduction
//             </p>
//             <div className="bg-[#2A546D] rounded-md p-1 flex gap-2 flex-wrap  ">
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Pay Of Loss</p>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className=" m-2 md:mx-7 mb-4 shadow-lg border-inherit border bg-white p-2 md:p-5 ">
//         <h1 className="text-[#2A546D] md:text-xl md:font-semibold">Out Time</h1>

//         <div className="flex flex-col gap-y-3 md:flex-row md:gap-x-1 my-4 lg:gap-x-5">
//           <div className="flex flex-col gap-1 md:w-24 lg:w-36">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px] "
//             >
//               Early Leaving Allowed
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>
//           <div className="flex flex-col gap-1 md:w-20 lg:w-28">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px]"
//             >
//               Penalty Interval
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>
//           <div className="flex flex-col gap-1 md:w-20 lg:w-28">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px]"
//             >
//               Penalty
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>

//           <div className="flex flex-col gap-1 w-full">
//             <p className="md:text-[8px] font-semibold lg:text-[12px]">
//               Leave Deduction
//             </p>
//             <div className="bg-[#2A546D] rounded-md p-1 flex gap-2 flex-wrap  ">
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Pay Of Loss</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px] ">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Casual Leave</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Earned Leave</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Pay Of Loss</p>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className=" m-2 md:mx-7 mb-4 shadow-lg border-inherit border bg-white p-2 md:p-5 ">
//         <h1 className="text-[#2A546D] md:text-xl md:font-semibold">
//           Work Duration
//         </h1>

//         <div className="flex flex-col gap-y-3 md:flex-row md:gap-x-1 my-4 lg:gap-x-5">
//           <div className="flex flex-col gap-1 md:w-24 lg:w-36">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px] "
//             >
//               Shortfall In WD Allowed
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>
//           <div className="flex flex-col gap-1 md:w-20 lg:w-28">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px]"
//             >
//               Penalty Interval
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>
//           <div className="flex flex-col gap-1 md:w-20 lg:w-28">
//             <label
//               htmlFor="late"
//               className="md:text-[8px] md:font-semibold lg:text-[12px]"
//             >
//               Penalty
//             </label>
//             <input
//               type="text"
//               id="late"
//               className="outline-none border border-[#2A546D] h-8 rounded-md px-2"
//             />
//           </div>

//           <div className="flex flex-col gap-1 w-full">
//             <p className="md:text-[8px] font-semibold lg:text-[12px]">
//               Leave Deduction
//             </p>
//             <div className="bg-[#2A546D] rounded-md p-1 flex gap-2 flex-wrap  ">
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px] ">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Casual Leave</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Earned Leave</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Pay Of Loss</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px] ">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Casual Leave</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Earned Leave</p>
//               </p>
//               <p className="bg-white flex p-[2px] items-center rounded-md w-[100px]">
//                 <h1 className="bg-[#2A546D] p-[1px] px-[6px] rounded-full text-white text-[12px]">
//                   1
//                 </h1>
//                 <p className="text-[#2A546D] text-xs pl-1">Pay Of Loss</p>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnomalySettings;




// import React, { useState } from "react";
// import {
//   FiCheck, FiClock, FiLogIn, FiLogOut, FiCoffee,
//   FiZap, FiCamera, FiAward, FiShield, FiCalendar,
// } from "react-icons/fi";

// // ─── Reusable theme-aware toggle ──────────────────────────────
// const Toggle = ({ isOn, onChange }) => (
//   <button
//     type="button"
//     onClick={() => onChange(!isOn)}
//     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0
//                 ${isOn ? "bg-primary" : "bg-slate-300"}`}
//     aria-pressed={isOn}
//   >
//     <span
//       className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform
//                   ${isOn ? "translate-x-6" : "translate-x-1"}`}
//     />
//   </button>
// );

// // ─── Info tile ────────────────────────────────────────────────
// const InfoTile = ({ label, value, icon: Icon, tint, bg, border }) => (
//   <div className="rounded-xl border border-slate-200 bg-white p-3">
//     <div className="flex items-center gap-2 mb-1.5">
//       <div
//         className={`w-7 h-7 rounded-lg ${bg} ${border} border flex items-center justify-center flex-shrink-0`}
//       >
//         <Icon size={12} className={tint} />
//       </div>
//       <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
//         {label}
//       </p>
//     </div>
//     <p className="text-[15px] font-black text-slate-900 tabular-nums">
//       {value}
//     </p>
//   </div>
// );

// // ─── Checkbox row ─────────────────────────────────────────────
// const CheckRow = ({ checked, onChange, label }) => (
//   <button
//     type="button"
//     onClick={() => onChange(!checked)}
//     className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg border transition-colors text-left ${
//       checked
//         ? "bg-primary-soft border-primary-border"
//         : "bg-slate-50 border-slate-200 hover:border-slate-300"
//     }`}
//   >
//     <span
//       className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${
//         checked
//           ? "bg-primary text-primary-foreground"
//           : "bg-white border border-slate-300"
//       }`}
//     >
//       {checked && <FiCheck size={12} strokeWidth={3} />}
//     </span>
//     <span
//       className={`text-[12.5px] font-semibold ${
//         checked ? "text-primary" : "text-slate-700"
//       }`}
//     >
//       {label}
//     </span>
//   </button>
// );

// // ─── Feature toggle row ───────────────────────────────────────
// const FeatureRow = ({ isOn, onToggle, icon: Icon, label }) => (
//   <div className="flex items-center justify-between gap-3 py-2.5">
//     <div className="flex items-center gap-2.5 min-w-0">
//       <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0">
//         <Icon size={13} className="text-slate-500" />
//       </div>
//       <p className="text-[13px] font-semibold text-slate-800 truncate">
//         {label}
//       </p>
//     </div>
//     <Toggle isOn={isOn} onChange={onToggle} />
//   </div>
// );

// // ─── Leave deduction chip ─────────────────────────────────────
// const LeaveChip = ({ count, label, type }) => {
//   const styles = {
//     loss:    { bg: "bg-rose-50",    text: "text-rose-700",    border: "border-rose-200",    badge: "bg-rose-500" },
//     casual:  { bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-200",   badge: "bg-amber-500" },
//     earned:  { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", badge: "bg-emerald-500" },
//   };
//   const s = styles[type] || styles.loss;
//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 ${s.bg} ${s.border}`}
//     >
//       <span
//         className={`text-[9px] font-black text-white rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 ${s.badge}`}
//       >
//         {count}
//       </span>
//       <span className={`text-[11px] font-semibold ${s.text}`}>{label}</span>
//     </span>
//   );
// };

// // ─── Section with fields ──────────────────────────────────────
// const ConfigSection = ({ title, icon: Icon, fields, chips }) => (
//   <div className="bg-slate-50/60 rounded-xl border border-slate-200 p-4">
//     <div className="flex items-center gap-2 mb-3">
//       <div className="w-6 h-6 rounded-md bg-primary-soft border border-primary-border flex items-center justify-center">
//         <Icon size={11} className="text-primary" />
//       </div>
//       <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-700">
//         {title}
//       </h3>
//     </div>

//     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
//       {fields.map((f) => (
//         <div key={f.label}>
//           <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
//             {f.label}
//           </label>
//           <input
//             type="text"
//             defaultValue={f.value || ""}
//             className="w-full h-9 px-3 rounded-lg bg-white border border-slate-200 text-[12px] text-slate-800
//                        placeholder:text-slate-400 focus:outline-none focus:border-primary
//                        focus:ring-2 focus:ring-primary-ring transition-all"
//           />
//         </div>
//       ))}
//     </div>

//     <div>
//       <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//         Leave Deduction
//       </p>
//       <div className="flex flex-wrap gap-1.5">{chips}</div>
//     </div>
//   </div>
// );

// // ═════════════════════════════════════════════════════════════
// // Main component
// // ═════════════════════════════════════════════════════════════
// const AnomalySettings = () => {
//   const [totalDuration, setTotalDuration] = useState(false);
//   const [noOfBreaks, setNoOfBreaks] = useState(false);
//   const [clockOut, setClockOut] = useState(false);

//   // Original state variables — true means "disabled", so we invert when rendering
//   const [overTime, setOverTime] = useState(false);
//   const [isSelfieOn, setIsSelfieOn] = useState(false);
//   const [isCompOn, setIsCompOn] = useState(false);
//   const [penaltyRulesOn, setPenaltyRulesOn] = useState(false);

//   return (
//     <div>
//       {/* Section header */}
//       <div className="px-5 pt-5 pb-2 border-b border-slate-100">
//         <div className="flex items-center gap-2">
//           <div className="w-7 h-7 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center">
//             <FiShield size={13} className="text-primary" />
//           </div>
//           <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">
//             Anomaly Settings
//           </h2>
//         </div>
//       </div>

//       <div className="p-5 space-y-5">
//         {/* ─── Time tiles ─── */}
//         <div>
//           <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
//             Time Configuration
//           </p>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
//             <InfoTile
//               label="In Grace"
//               value="00:15"
//               icon={FiLogIn}
//               tint="text-teal-600"
//               bg="bg-teal-50"
//               border="border-teal-100"
//             />
//             <InfoTile
//               label="Out Grace"
//               value="00:15"
//               icon={FiLogOut}
//               tint="text-pink-600"
//               bg="bg-pink-50"
//               border="border-pink-100"
//             />
//             <InfoTile
//               label="Full Day"
//               value="08:00"
//               icon={FiClock}
//               tint="text-emerald-600"
//               bg="bg-emerald-50"
//               border="border-emerald-100"
//             />
//             <InfoTile
//               label="Half Day"
//               value="04:00"
//               icon={FiCoffee}
//               tint="text-purple-600"
//               bg="bg-purple-50"
//               border="border-purple-100"
//             />
//           </div>
//         </div>

//         {/* ─── Additional rules (checkboxes) ─── */}
//         <div>
//           <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
//             Additional Rules
//           </p>
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
//             <CheckRow
//               checked={totalDuration}
//               onChange={setTotalDuration}
//               label="Maximum Total Duration"
//             />
//             <CheckRow
//               checked={noOfBreaks}
//               onChange={setNoOfBreaks}
//               label="Maximum No. of Breaks"
//             />
//             <CheckRow
//               checked={clockOut}
//               onChange={setClockOut}
//               label="Auto Clock-Out"
//             />
//           </div>
//         </div>

//         {/* ─── Feature toggles ─── */}
//         <div>
//           <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
//             Features
//           </p>
//           <div className="bg-slate-50/60 rounded-xl border border-slate-200 px-4 divide-y divide-slate-100">
//             <FeatureRow
//               isOn={!overTime}
//               onToggle={(v) => setOverTime(!v)}
//               icon={FiZap}
//               label="Enable OverTime"
//             />
//             <FeatureRow
//               isOn={!isSelfieOn}
//               onToggle={(v) => setIsSelfieOn(!v)}
//               icon={FiCamera}
//               label="Enable Attendance With Selfie"
//             />
//             <FeatureRow
//               isOn={!isCompOn}
//               onToggle={(v) => setIsCompOn(!v)}
//               icon={FiAward}
//               label="Enable Comp Off"
//             />
//             <FeatureRow
//               isOn={!penaltyRulesOn}
//               onToggle={(v) => setPenaltyRulesOn(!v)}
//               icon={FiShield}
//               label="Enable Penalty Rules"
//             />
//           </div>
//         </div>

//         {/* ─── In Time penalties ─── */}
//         <ConfigSection
//           title="In Time"
//           icon={FiLogIn}
//           fields={[
//             { label: "Late Coming Allowed", value: "" },
//             { label: "Penalty Interval", value: "" },
//             { label: "Penalty", value: "" },
//           ]}
//           chips={[<LeaveChip key="1" count={1} label="Pay of Loss" type="loss" />]}
//         />

//         {/* ─── Out Time penalties ─── */}
//         <ConfigSection
//           title="Out Time"
//           icon={FiLogOut}
//           fields={[
//             { label: "Early Leaving Allowed", value: "" },
//             { label: "Penalty Interval", value: "" },
//             { label: "Penalty", value: "" },
//           ]}
//           chips={[
//             <LeaveChip key="1" count={1} label="Pay of Loss" type="loss" />,
//             <LeaveChip key="2" count={1} label="Casual Leave" type="casual" />,
//             <LeaveChip key="3" count={1} label="Earned Leave" type="earned" />,
//           ]}
//         />

//         {/* ─── Work Duration penalties ─── */}
//         <ConfigSection
//           title="Work Duration"
//           icon={FiClock}
//           fields={[
//             { label: "Shortfall in WD Allowed", value: "" },
//             { label: "Penalty Interval", value: "" },
//             { label: "Penalty", value: "" },
//           ]}
//           chips={[
//             <LeaveChip key="1" count={1} label="Casual Leave" type="casual" />,
//             <LeaveChip key="2" count={1} label="Earned Leave" type="earned" />,
//             <LeaveChip key="3" count={1} label="Pay of Loss" type="loss" />,
//           ]}
//         />
//       </div>
//     </div>
//   );
// };

// export default AnomalySettings;



// src/employee/options/rules/AnomalySettings.jsx
import React from "react";
import {
  FiCheck, FiClock, FiLogIn, FiLogOut, FiCoffee,
  FiZap, FiCamera, FiAward, FiShield,
} from "react-icons/fi";

const InfoTile = ({ label, value, icon: Icon, tint, bg, border }) => (
  <div className="rounded-xl border border-white/40 bg-white/50 p-3 shadow-sm backdrop-blur-sm">
    <div className="flex items-center gap-2 mb-1.5">
      <div className={`w-7 h-7 rounded-lg ${bg} ${border} border flex items-center justify-center flex-shrink-0`}>
        <Icon size={12} className={tint} />
      </div>
      <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">{label}</p>
    </div>
    <p className="text-[15px] font-black text-slate-900 tabular-nums">{value}</p>
  </div>
);

const CheckRow = ({ checked, label }) => (
  <div className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border transition-all ${checked ? "bg-[var(--primary)]/5 border-[var(--primary)]/20" : "bg-white/40 border-white/40 opacity-60"}`}>
    <span className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${checked ? "bg-[var(--primary)] text-white shadow-sm" : "bg-white border border-slate-300"}`}>
      {checked && <FiCheck size={12} strokeWidth={3} />}
    </span>
    <span className={`text-[12.5px] font-bold ${checked ? "text-[var(--primary)]" : "text-slate-600"}`}>{label}</span>
  </div>
);

const FeatureRow = ({ isOn, icon: Icon, label }) => (
  <div className="flex items-center justify-between gap-3 py-3">
    <div className="flex items-center gap-2.5 min-w-0">
      <div className="w-8 h-8 rounded-lg bg-white/60 border border-slate-200/60 flex items-center justify-center flex-shrink-0 shadow-sm">
        <Icon size={13} className={isOn ? "text-[var(--primary)]" : "text-slate-400"} />
      </div>
      <p className="text-[13px] font-bold text-slate-800 truncate">{label}</p>
    </div>
    <span className={`inline-block h-6 w-11 rounded-full relative transition-colors ${isOn ? "bg-[var(--primary)]" : "bg-slate-300 opacity-60"}`}>
      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all shadow-sm ${isOn ? "left-6" : "left-1"}`} />
    </span>
  </div>
);

const AnomalySettings = ({ shift }) => {
  if (!shift) return null;

  const custom = shift.custom_settings || {};

  return (
    <div>
      <div className="px-5 pt-5 pb-2 border-b border-slate-200/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center">
            <FiShield size={14} className="text-[var(--primary)]" />
          </div>
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-700">Anomaly Settings</h2>
        </div>
      </div>

      <div className="p-5 space-y-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Time Configuration</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            <InfoTile label="In Time" value={shift.full_day_in} icon={FiLogIn} tint="text-teal-600" bg="bg-teal-50" border="border-teal-100" />
            <InfoTile label="Out Time" value={shift.full_day_out} icon={FiLogOut} tint="text-pink-600" bg="bg-pink-50" border="border-pink-100" />
            <InfoTile label="Full Day" value={`${shift.full_day_duration}h`} icon={FiClock} tint="text-emerald-600" bg="bg-emerald-50" border="border-emerald-100" />
            <InfoTile label="Half Day" value={`${shift.half_day_duration}h`} icon={FiCoffee} tint="text-purple-600" bg="bg-purple-50" border="border-purple-100" />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Additional Rules</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <CheckRow checked={custom.inTimeSettings} label="Max Total Duration" />
            <CheckRow checked={custom.outTimeSettings} label="Max No. of Breaks" />
            <CheckRow checked={custom.graceTimeSettings} label="Auto Clock-Out" />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Features</p>
          <div className="bg-white/40 backdrop-blur-sm rounded-xl border border-white/50 px-4 divide-y divide-slate-200/50 shadow-sm">
            <FeatureRow isOn={custom.overtimeEnable} icon={FiZap} label="Enable OverTime" />
            <FeatureRow isOn={true} icon={FiCamera} label="Enable Attendance With Selfie" />
            <FeatureRow isOn={false} icon={FiAward} label="Enable Comp Off" />
            <FeatureRow isOn={false} icon={FiShield} label="Enable Penalty Rules" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnomalySettings;