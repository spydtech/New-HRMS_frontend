// src/pages/payroll/Adjustments.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";
import { usersAPI } from "../../../services/api";
import { FaPlus, FaTrash } from "react-icons/fa";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function Adjustments() {
  const [rows, setRows] = useState([]);
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    user_id: "",
    kind: "bonus",
    amount: 0,
    effective_date: new Date().toISOString().slice(0, 10),
    note: "",
  });

  const load = async () => {
    try { const r = await payrollAPI.listAdjustments(); setRows(r.data || []); }
    catch { toast.error("Failed"); }
  };
  useEffect(() => { load(); usersAPI.list().then((r) => setUsers(r.data || [])).catch(() => {}); }, []);

  const save = async () => {
    if (!form.user_id) return toast.error("Select an employee");
    if (!form.effective_date) return toast.error("Select an effective date");
    if (Number(form.amount) <= 0) return toast.error("Enter an amount greater than zero");
    try {
      await payrollAPI.createAdjustment({ ...form, user_id: Number(form.user_id), amount: Number(form.amount) });
      setOpen(false); setForm({
        user_id: "",
        kind: "bonus",
        amount: 0,
        effective_date: new Date().toISOString().slice(0, 10),
        note: "",
      });
      load(); toast.success("Saved");
    } catch (e) { toast.error(e.response?.data?.detail || "Failed"); }
  };

  const cancel = async (id) => {
    if (!window.confirm("Cancel this adjustment?")) return;
    try { await payrollAPI.cancelAdjustment(id); load(); } catch { toast.error("Failed"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">{rows.length} adjustments</p>
        <button onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-[var(--primary,#2563eb)] text-white px-4 py-2.5 rounded-xl font-semibold text-sm">
          <FaPlus /> New Adjustment
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
            <tr>
              <th className="text-left px-4 py-3">Employee</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-right px-4 py-3">Amount</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-left px-4 py-3">Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3">{r.name || `User #${r.user_id}`}</td>
                <td className="px-4 py-3 capitalize">{r.kind}</td>
                <td className="px-4 py-3 text-right">₹{fmt(r.amount)}</td>
                <td className="px-4 py-3">{r.effective_date}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
                    ${r.status === "pending" ? "bg-amber-50 text-amber-700" :
                      r.status === "applied" ? "bg-emerald-50 text-emerald-700" :
                      "bg-slate-100 text-slate-500"}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  {r.status === "pending" && (
                    <button onClick={() => cancel(r.id)} className="text-rose-500"><FaTrash /></button>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="text-center py-10 text-slate-400">None yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 space-y-3">
            <h3 className="font-bold text-slate-800">New adjustment</h3>
            <label className="block text-sm">
              <span className="text-xs font-semibold text-slate-500">Employee</span>
              <select value={form.user_id} onChange={(e) => setForm({ ...form, user_id: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1">
                <option value="">Select…</option>
                {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-xs font-semibold text-slate-500">Type</span>
              <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1">
                <option>bonus</option><option>arrear</option><option>deduction</option><option>reimbursement</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-xs font-semibold text-slate-500">Amount</span>
              <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1" />
            </label>
            <label className="block text-sm">
              <span className="text-xs font-semibold text-slate-500">Effective Date</span>
              <input type="date" value={form.effective_date} onChange={(e) => setForm({ ...form, effective_date: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1" />
            </label>
            <label className="block text-sm">
              <span className="text-xs font-semibold text-slate-500">Note</span>
              <input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1" />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
              <button onClick={save} className="bg-[var(--primary,#2563eb)] text-white px-4 py-2 rounded-xl text-sm font-semibold">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}