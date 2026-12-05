// src/pages/payroll/PayrollDashboard.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";
//import { usersAPI } from "../../../services/api";

const accentClasses = {
  slate: "text-slate-600",
  indigo: "text-indigo-600",
  emerald: "text-emerald-600",
  rose: "text-rose-600",
  amber: "text-amber-600",
};

const Stat = ({ label, value, accent = "slate" }) => (
  <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5">
    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
    <p className={`text-2xl font-bold mt-2 ${accentClasses[accent] || accentClasses.slate}`}>
      ₹ {Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
    </p>
  </div>
);

export default function PayrollDashboard() {
  const [data, setData] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [d, a] = await Promise.all([
          payrollAPI.getDashboard(),
          payrollAPI.getActivities(10),
        ]);
        setData(d.data);
        setActivities(a.data || []);
      } catch {
        toast.error("Failed to load payroll dashboard");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="py-20 text-center text-slate-400">Loading dashboard…</div>;
  if (!data) return null;

  const payDetails = data.payDetails || data.pay_details || {};
  const pfEsi = data.pfEsi || data.pf_esi || {};
  const activityRows = Array.isArray(activities) ? activities : [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Total Gross" value={payDetails.gross} accent="indigo" />
        <Stat label="Net Paid" value={payDetails.netPay ?? payDetails.net_pay} accent="emerald" />
        <Stat label="TDS" value={payDetails.tds} accent="rose" />
        <Stat label="Professional Tax" value={payDetails.pt} accent="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-800 mb-4">PF & ESI</h3>
          <div className="grid grid-cols-2 gap-4">
            <Stat label="Employee PF" value={pfEsi.epf} />
            <Stat label="Employer PF" value={pfEsi.erPf ?? pfEsi.er_pf} />
            <Stat label="Employee ESI" value={pfEsi.eesi} />
            <Stat label="Employer ESI" value={pfEsi.erEsi ?? pfEsi.er_esi} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-800 mb-4">Recent Activity</h3>
          {activityRows.length === 0 ? (
            <p className="text-sm text-slate-400">No activity yet.</p>
          ) : (
            <ul className="space-y-3">
              {activityRows.map((a) => (
                <li key={a.id} className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-700">{a.description || "Payroll activity"}</span>
                  <span className="text-xs text-slate-400">
                    {a.createdAt || a.created_at
                      ? new Date(a.createdAt || a.created_at).toLocaleDateString()
                      : "—"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}