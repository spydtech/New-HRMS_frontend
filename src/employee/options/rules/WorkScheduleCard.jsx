// src/employee/options/rules/WorkScheduleCard.jsx
import React, { useEffect, useState } from "react";
import { FiCalendar, FiLoader, FiCheckCircle } from "react-icons/fi";
import { companySettingsAPI } from "../../../services/api";

const DAYS = [
  { key: "mon", label: "Monday", short: "Mon" },
  { key: "tue", label: "Tuesday", short: "Tue" },
  { key: "wed", label: "Wednesday", short: "Wed" },
  { key: "thu", label: "Thursday", short: "Thu" },
  { key: "fri", label: "Friday", short: "Fri" },
  { key: "sat", label: "Saturday", short: "Sat" },
  { key: "sun", label: "Sunday", short: "Sun" },
];

export default function WorkScheduleCard() {
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const { data } = await companySettingsAPI.getMyWorkSchedule();
        setSchedule(data);
      } catch (err) {
        setError(err?.response?.data?.detail || "No schedule assigned.");
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  if (loading) {
    return (
      <div className="bg-white/60 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-sm p-6 flex justify-center py-10">
        <FiLoader className="animate-spin text-[var(--primary)]" size={24} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/60 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-sm p-6 text-center py-10">
        <p className="text-sm font-semibold text-rose-500">{error}</p>
        <p className="text-xs text-slate-500 mt-1">Contact HR to get a schedule assigned.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/60 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="p-5 border-b border-slate-200/50 flex items-center justify-between bg-white/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center">
            <FiCalendar size={18} className="text-[var(--primary)]" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">{schedule?.policy_name}</h2>
            <p className="text-[11px] text-slate-500">{schedule?.description || "Weekly Work Schedule"}</p>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${schedule?.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
          {schedule?.status}
        </span>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {DAYS.map(({ key, short }) => {
            const isWorking = Boolean(schedule?.work_schedule?.[key]);
            return (
              <div key={key} className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${isWorking ? "bg-[var(--primary)]/5 border-[var(--primary)]/20 shadow-sm" : "bg-slate-50 border-slate-200/60 opacity-60"}`}>
                <span className={`text-[10px] uppercase tracking-wider font-bold mb-1 ${isWorking ? "text-[var(--primary)]" : "text-slate-400"}`}>{short}</span>
                <span className={`text-sm font-black ${isWorking ? "text-slate-800" : "text-slate-500"}`}>
                  {isWorking ? "Working" : "Off"}
                </span>
                {isWorking && <FiCheckCircle className="text-[var(--primary)] mt-1.5" size={14} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}