// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { API_BASE_URL } from "../../../Config/api";

// function EmployeHoliday() {
//   const [holidays, setHolidays] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     fetchHolidays();
//   }, []);

//   const fetchHolidays = async () => {
//     try {
//      const response = await axios.get(`${API_BASE_URL}/holidays`);
//       setHolidays(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//       setErrorMessage("Error fetching employees");
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4 mt-4  min-h-screen">
//       <div className="">
//         <div className="  flex flex-col md:flex-row justify-between">
//           <div>
//             <span className=" text-[#2A546D] text-sm lg:text-lg font-medium">
//               Employee / Holidays
//             </span>
//           </div>
//         </div>
//         {/* <div className="   overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2A546D] pt-4 mx-4">
//         <table className="min-w-full w-screen overflow-x-scroll  text-nowrap"> */}
//         <div
//           id="table"
//           className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2a546d] pt-4 mx-4"
//         >
//           {loading ? (
//             <div>Loading...</div>
//           ) : (
//             <table className="min-w-full max-w-3xl mx-auto text-nowrap">
//               <thead className="">
//                 <tr className="bg-[#2a546d] text-white">
//                   <th className="p-3 border border-r-white border-[#2a546d]">
//                     Sl.No
//                   </th>
//                   <th className="p-3 border-r border-white">Day</th>
//                   <th className="p-3 border-r border-white">Date</th>
//                   <th className="p-3  border  border-[#2a546d]">
//                     Holiday Name
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {holidays.map((holiday, index) => (
//                   <tr
//                     key={holiday.holidayName}
//                     className="text-center text-black border  border-[#2a546d]"
//                   >
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {index + 1}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d] ">
//                       {holiday.day}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d] ">
//                       {holiday.date}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {holiday.holidayName}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default EmployeHoliday;










// /* eslint-disable no-unused-vars */
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchHolidays,
//   selectHolidays,
//   selectHolidaysLoading,
// } from "../../../store/slices/holidaySlice";

// const fmtDate = (s) => {
//   if (!s) return "—";
//   try {
//     return new Date(s).toLocaleDateString("en-US", {
//       weekday: "short",
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   } catch {
//     return s;
//   }
// };

// function EmployeHoliday() {
//   const dispatch = useDispatch();
//   const holidays = useSelector(selectHolidays) || [];
//   const loading = useSelector(selectHolidaysLoading);

//   useEffect(() => {
//     dispatch(fetchHolidays());
//   }, [dispatch]);

//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   const upcoming = holidays.filter((h) => new Date(h.date) >= today);
//   const past = holidays.filter((h) => new Date(h.date) < today);

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div className="flex flex-col md:flex-row justify-between mb-4">
//         <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//           Employee / Holidays
//         </span>
//       </div>

//       {loading ? (
//         <div className="p-6 text-center text-gray-500">Loading...</div>
//       ) : (
//         <>
//           {/* Upcoming */}
//           <div className="overflow-x-auto pt-4 mx-4 mb-8">
//             <h2 className="text-[#2A546D] font-semibold mb-2">
//               Upcoming Holidays ({upcoming.length})
//             </h2>
//             <table className="min-w-full max-w-3xl mx-auto text-nowrap">
//               <thead>
//                 <tr className="bg-[#2a546d] text-white">
//                   <th className="p-3 border border-r-white border-[#2a546d]">
//                     Sl.No
//                   </th>
//                   <th className="p-3 border-r border-white">Day</th>
//                   <th className="p-3 border-r border-white">Date</th>
//                   <th className="p-3 border border-[#2a546d]">Holiday Name</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {upcoming.length === 0 && (
//                   <tr>
//                     <td colSpan={4} className="text-center p-4 text-gray-500">
//                       No upcoming holidays
//                     </td>
//                   </tr>
//                 )}
//                 {upcoming.map((holiday, index) => (
//                   <tr
//                     key={holiday.id || index}
//                     className="text-center text-black border border-[#2a546d]"
//                   >
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {index + 1}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {holiday.day}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {holiday.date}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {holiday.holidayName || holiday.holiday_name}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Past */}
//           {past.length > 0 && (
//             <div className="overflow-x-auto pt-4 mx-4">
//               <h2 className="text-gray-600 font-semibold mb-2">
//                 Past Holidays ({past.length})
//               </h2>
//               <table className="min-w-full max-w-3xl mx-auto text-nowrap">
//                 <thead>
//                   <tr className="bg-gray-400 text-white">
//                     <th className="p-3 border border-r-white border-gray-400">
//                       Sl.No
//                     </th>
//                     <th className="p-3 border-r border-white">Day</th>
//                     <th className="p-3 border-r border-white">Date</th>
//                     <th className="p-3 border border-gray-400">Holiday Name</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {past.map((holiday, index) => (
//                     <tr
//                       key={holiday.id || index}
//                       className="text-center text-gray-600 border border-gray-300"
//                     >
//                       <td className="p-3 border-r border-gray-300">
//                         {index + 1}
//                       </td>
//                       <td className="p-3 border-r border-gray-300">
//                         {holiday.day}
//                       </td>
//                       <td className="p-3 border-r border-gray-300">
//                         {holiday.date}
//                       </td>
//                       <td className="p-3 border-r border-gray-300">
//                         {holiday.holidayName || holiday.holiday_name}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export default EmployeHoliday;






import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiChevronDown, FiChevronUp, FiInbox,
} from "react-icons/fi";
import {
  fetchHolidays,
  selectHolidays,
  selectHolidaysLoading,
} from "../../../store/slices/holidaySlice";

// ─── date helpers ──────────────────────────────────────────────
const parseDate = (s) => {
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
};

const fmtLong = (s) => {
  const d = parseDate(s);
  if (!d) return s || "—";
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const dateParts = (s) => {
  const d = parseDate(s);
  if (!d) return { day: "—", month: "—", weekday: "" };
  return {
    day: d.getDate(),
    month: d.toLocaleDateString("en-US", { month: "short" }),
    weekday: d.toLocaleDateString("en-US", { weekday: "long" }),
  };
};

const daysUntil = (s) => {
  const d = parseDate(s);
  if (!d) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
};

const countdownLabel = (days) => {
  if (days === null) return "";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days < 7) return `in ${days} days`;
  if (days < 14) return "in 1 week";
  if (days < 30) return `in ${Math.floor(days / 7)} weeks`;
  if (days < 60) return "in 1 month";
  return `in ${Math.floor(days / 30)} months`;
};

const cardShadow =
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

// ─── Holiday card ──────────────────────────────────────────────
const HolidayCard = ({ holiday, index }) => {
  const parts = dateParts(holiday.date);
  const weekday = holiday.day || parts.weekday;
  const days = daysUntil(holiday.date);
  const name = holiday.holidayName || holiday.holiday_name;
  const isSoon = days !== null && days <= 7;

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow}
                  p-4 flex items-center gap-4 hover:-translate-y-0.5
                  transition-transform duration-200`}
      style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
    >
      {/* Date badge */}
      <div
        className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center flex-shrink-0 border transition-colors ${
          isSoon
            ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/25"
            : "bg-primary-soft text-primary border-primary-border"
        }`}
      >
        <span className="text-[10px] font-black uppercase tracking-wider leading-tight">
          {parts.month}
        </span>
        <span className="text-[22px] font-black leading-none tabular-nums mt-0.5">
          {parts.day}
        </span>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="font-bold text-slate-900 text-[15px] truncate">
          {name || "Holiday"}
        </p>
        <p className="text-[11px] text-slate-500 mt-0.5 truncate">
          {weekday} · {fmtLong(holiday.date)}
        </p>
      </div>

      {/* Countdown pill */}
      {days !== null && (
        <span
          className={`text-[11px] font-bold px-2.5 py-1 rounded-md border flex-shrink-0 tabular-nums ${
            days === 0
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : isSoon
              ? "bg-amber-50 text-amber-700 border-amber-200"
              : "bg-slate-100 text-slate-600 border-slate-200"
          }`}
        >
          {countdownLabel(days)}
        </span>
      )}
    </div>
  );
};

// ─── Main component ─────────────────────────────────────────────
function EmployeHoliday() {
  const dispatch = useDispatch();
  const holidays = useSelector(selectHolidays) || [];
  const loading = useSelector(selectHolidaysLoading);
  const [showPast, setShowPast] = useState(false);

  useEffect(() => {
    dispatch(fetchHolidays());
  }, [dispatch]);

  const { upcoming, past } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const up = [];
    const pa = [];
    holidays.forEach((h) => {
      const d = parseDate(h.date);
      if (!d) return;
      const cmp = new Date(d);
      cmp.setHours(0, 0, 0, 0);
      if (cmp >= today) up.push(h);
      else pa.push(h);
    });
    up.sort((a, b) => new Date(a.date) - new Date(b.date));
    pa.sort((a, b) => new Date(b.date) - new Date(a.date));
    return { upcoming: up, past: pa };
  }, [holidays]);

  const next = upcoming[0] || null;
  const nextDays = next ? daysUntil(next.date) : null;
  const nextName = next ? next.holidayName || next.holiday_name : "";

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[380px] -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 300px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%),
                       radial-gradient(ellipse 700px 260px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.05), transparent 70%)`,
        }}
      />

      {/* ─── Page Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Holidays
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Company Holidays
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {upcoming.length} upcoming · {past.length} past
          </p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border border-slate-200/80 p-4 ${cardShadow} animate-pulse flex items-center gap-4`}
            >
              <div className="w-16 h-16 rounded-xl bg-slate-200/60 flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-slate-200/60 rounded w-1/3" />
                <div className="h-3 bg-slate-200/40 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* ─── Hero — next holiday ─── */}
          {next && (
            <div
              className="relative rounded-3xl overflow-hidden mb-6"
              style={{
                background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
              }}
            >
              {/* Theme-tinted mesh glows */}
              <div
                className="absolute -top-24 -right-20 w-[400px] h-[400px] rounded-full blur-[80px] pointer-events-none"
                style={{ background: "rgba(var(--primary-rgb), 0.5)" }}
              />
              <div
                className="absolute -bottom-32 -left-20 w-[380px] h-[380px] rounded-full blur-[90px] pointer-events-none"
                style={{
                  background:
                    "rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.4)",
                }}
              />

              <div className="relative p-6 md:p-8">
                <div className="flex items-center gap-2 mb-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      Next Holiday
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="text-[26px] md:text-[32px] font-black text-white tracking-tighter leading-tight">
                      {nextName || "Holiday"}
                    </h2>
                    <p className="text-[13px] text-white/60 mt-1 font-medium">
                      {fmtLong(next.date)}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-[56px] md:text-[72px] font-black text-white tabular-nums leading-none tracking-tighter">
                      {nextDays}
                    </span>
                    <span className="text-[13px] text-white/60 font-bold uppercase tracking-wider">
                      {nextDays === 1 ? "day to go" : "days to go"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── Upcoming ─── */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h2 className="text-[15px] font-black text-slate-900 tracking-tight">
                  Upcoming Holidays
                </h2>
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black tabular-nums">
                  {upcoming.length}
                </span>
              </div>
            </div>

            {upcoming.length === 0 ? (
              <div
                className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} py-16 px-6 text-center`}
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
                  <FiInbox className="text-slate-400" size={26} />
                </div>
                <h3 className="text-slate-800 font-bold text-base mb-1">
                  No upcoming holidays
                </h3>
                <p className="text-slate-500 text-sm">
                  Check back later for announcements.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {upcoming.map((h, i) => (
                  <HolidayCard key={h.id || i} holiday={h} index={i} />
                ))}
              </div>
            )}
          </div>

          {/* ─── Past (collapsible) ─── */}
          {past.length > 0 && (
            <div>
              <button
                onClick={() => setShowPast((s) => !s)}
                className={`w-full bg-white rounded-2xl border border-slate-200/80 ${cardShadow}
                            p-4 flex items-center justify-between
                            hover:bg-slate-50 transition-colors`}
              >
                <div className="flex items-center gap-2">
                  <h2 className="text-[14px] font-black text-slate-700 tracking-tight">
                    Past Holidays
                  </h2>
                  <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-black tabular-nums">
                    {past.length}
                  </span>
                </div>
                {showPast ? (
                  <FiChevronUp size={16} className="text-slate-400" />
                ) : (
                  <FiChevronDown size={16} className="text-slate-400" />
                )}
              </button>

              {showPast && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-3">
                  {past.map((h, i) => {
                    const parts = dateParts(h.date);
                    const weekday = h.day || parts.weekday;
                    const name = h.holidayName || h.holiday_name;
                    return (
                      <div
                        key={h.id || i}
                        className="bg-white/60 rounded-2xl border border-slate-200/60 p-3 flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
                      >
                        <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 flex flex-col items-center justify-center flex-shrink-0">
                          <span className="text-[9px] font-black uppercase tracking-wider text-slate-500 leading-tight">
                            {parts.month}
                          </span>
                          <span className="text-[16px] font-black text-slate-600 leading-none tabular-nums mt-0.5">
                            {parts.day}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-700 text-[13px] truncate">
                            {name || "Holiday"}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                            {weekday} · {fmtLong(h.date)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default EmployeHoliday;