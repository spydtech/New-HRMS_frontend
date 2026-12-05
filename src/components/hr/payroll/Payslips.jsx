// src/pages/payroll/Payslips.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";
//import { usersAPI } from "../../../services/api";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function Payslips() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    try { const r = await payrollAPI.listPayslips(); setRows(r.data || []); }
    catch { toast.error("Failed to load payslips"); }
  };
  useEffect(() => { load(); }, []);

  const parseItems = (value) => {
    if (Array.isArray(value)) return value;
    if (!value) return [];
    try { return JSON.parse(value); } catch { return []; }
  };
  const earnings = parseItems(selected?.earnings_json);
  const deductions = parseItems(selected?.deductions_json);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
            <tr>
              <th className="text-left px-4 py-3">#</th>
              <th className="text-left px-4 py-3">Employee</th>
              <th className="text-right px-4 py-3">Gross</th>
              <th className="text-right px-4 py-3">Deductions</th>
              <th className="text-right px-4 py-3">Net Pay</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 cursor-pointer"
                  onClick={async () => {
                    try {
                      const r = await payrollAPI.getPayslip(p.id);
                      setSelected(r.data);
                    } catch {
                      toast.error("Failed to load payslip details");
                    }
                  }}>
                <td className="px-4 py-3 font-mono text-xs">PS-{p.id}</td>
                <td className="px-4 py-3">User #{p.user_id}</td>
                <td className="px-4 py-3 text-right">₹{fmt(p.gross)}</td>
                <td className="px-4 py-3 text-right text-rose-600">₹{fmt(p.total_deductions)}</td>
                <td className="px-4 py-3 text-right font-semibold text-emerald-600">₹{fmt(p.net_amount)}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
                    ${p.status === "Paid" ? "bg-emerald-50 text-emerald-700" :
                      p.status === "Finalized" ? "bg-blue-50 text-blue-700" :
                      "bg-slate-100 text-slate-600"}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={6} className="text-center py-10 text-slate-400">No payslips yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="px-6 py-4 border-b flex justify-between items-center">
              <h3 className="font-bold text-slate-800">Payslip PS-{selected.id}</h3>
              <button onClick={() => setSelected(null)} className="text-slate-400">✕</button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Earnings</h4>
                <ul className="space-y-1.5 text-sm">
                  {earnings.map((e) => (
                    <li key={e.code} className="flex justify-between">
                      <span className="text-slate-600">{e.name}</span>
                      <span>₹{fmt(e.amount)}</span>
                    </li>
                  ))}
                  <li className="flex justify-between font-semibold border-t pt-1.5">
                    <span>Gross</span><span>₹{fmt(selected.gross)}</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Deductions</h4>
                <ul className="space-y-1.5 text-sm">
                  {deductions.map((d) => (
                    <li key={d.code} className="flex justify-between">
                      <span className="text-slate-600">{d.name}</span>
                      <span>₹{fmt(d.amount)}</span>
                    </li>
                  ))}
                  <li className="flex justify-between font-semibold border-t pt-1.5">
                    <span>Total</span><span>₹{fmt(selected.total_deductions)}</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="px-6 pb-6">
              <div className="bg-emerald-50 rounded-xl p-4 flex justify-between items-center">
                <span className="text-sm font-semibold text-emerald-800">Net Pay</span>
                <span className="text-xl font-bold text-emerald-700">₹{fmt(selected.net_amount)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}