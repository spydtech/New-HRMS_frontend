// src/pages/payroll/PayrollReports.jsx
import React, { useEffect, useState } from "react";
import { payrollAPI } from "../../../services/api";
//import { usersAPI } from "../../../services/api";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function PayrollReports() {
  const [runs, setRuns] = useState([]);
  useEffect(() => {
    payrollAPI.listRuns().then((r) => setRuns(r.data || [])).catch(() => {});
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
          <tr>
            <th className="text-left px-4 py-3">Run</th>
            <th className="text-left px-4 py-3">Period</th>
            <th className="text-left px-4 py-3">Status</th>
            <th className="text-right px-4 py-3">Employees</th>
            <th className="text-right px-4 py-3">Gross</th>
            <th className="text-right px-4 py-3">TDS</th>
            <th className="text-right px-4 py-3">PF</th>
            <th className="text-right px-4 py-3">Net</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {runs.map((r) => (
            <tr key={r.id}>
              <td className="px-4 py-3 font-mono text-xs">#{r.id}</td>
              <td className="px-4 py-3">{r.pay_period_start} → {r.pay_period_end}</td>
              <td className="px-4 py-3">
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                  {r.status}
                </span>
              </td>
              <td className="px-4 py-3 text-right">{r.total_employees}</td>
              <td className="px-4 py-3 text-right">₹{fmt(r.total_gross)}</td>
              <td className="px-4 py-3 text-right">₹{fmt(r.total_tds)}</td>
              <td className="px-4 py-3 text-right">₹{fmt(r.total_pf)}</td>
              <td className="px-4 py-3 text-right font-semibold text-emerald-600">₹{fmt(r.total_net)}</td>
            </tr>
          ))}
          {runs.length === 0 && (
            <tr><td colSpan={8} className="text-center py-10 text-slate-400">No runs yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}