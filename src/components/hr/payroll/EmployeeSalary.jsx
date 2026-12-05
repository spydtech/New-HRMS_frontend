// src/pages/payroll/EmployeeSalary.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";
import { usersAPI } from "../../../services/api";
import { FaPlus } from "react-icons/fa";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function EmployeeSalary() {
  const [rows, setRows] = useState([]);
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    user_id: "", effective_from: new Date().toISOString().slice(0, 10),
    ctc: 0, monthly_gross: 0, basic: 0, hra: 0,
  });

  const load = async () => {
    try { const r = await payrollAPI.listEmployeeSalaries(); setRows(r.data || []); }
    catch { toast.error("Failed to load"); }
  };
  useEffect(() => {
    load();
    usersAPI.list().then((r) => setUsers(r.data || [])).catch(() => {});
  }, []);

  const submit = async () => {
    if (!form.user_id) return toast.error("Select an employee");
    if (!form.effective_from) return toast.error("Select an effective date");
    if (Number(form.ctc) < 0 || Number(form.monthly_gross) < 0 || Number(form.basic) < 0 || Number(form.hra) < 0) {
      return toast.error("Salary values cannot be negative");
    }
    try {
      await payrollAPI.upsertEmployeeSalary({
        ...form,
        user_id: Number(form.user_id),
        ctc: Number(form.ctc),
        monthly_gross: Number(form.monthly_gross),
        basic: Number(form.basic),
        hra: Number(form.hra),
      });
      toast.success("Salary saved");
      setOpen(false); load();
    } catch (e) { toast.error(e.response?.data?.detail || "Failed"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">{rows.length} employees with salary structure</p>
        <button onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-[var(--primary,#2563eb)] text-white px-4 py-2.5 rounded-xl font-semibold text-sm">
          <FaPlus /> Assign Salary
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
            <tr>
              <th className="text-left px-4 py-3">Employee</th>
              <th className="text-left px-4 py-3">Designation</th>
              <th className="text-right px-4 py-3">CTC (annual)</th>
              <th className="text-right px-4 py-3">Monthly Gross</th>
              <th className="text-right px-4 py-3">Basic</th>
              <th className="text-right px-4 py-3">HRA</th>
              <th className="text-left px-4 py-3">Effective</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-800">{r.name}</div>
                  <div className="text-xs text-slate-400">{r.employee_id}</div>
                </td>
                <td className="px-4 py-3 text-slate-600">{r.designation || "—"}</td>
                <td className="px-4 py-3 text-right">₹{fmt(r.ctc)}</td>
                <td className="px-4 py-3 text-right">₹{fmt(r.monthly_gross)}</td>
                <td className="px-4 py-3 text-right">₹{fmt(r.basic)}</td>
                <td className="px-4 py-3 text-right">₹{fmt(r.hra)}</td>
                <td className="px-4 py-3">{r.effective_from}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={7} className="text-center py-10 text-slate-400">No salary structures yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
            <h3 className="font-bold text-slate-800 mb-4">Assign / Update Salary</h3>
            <div className="grid grid-cols-2 gap-3">
              <label className="col-span-2 text-sm">
                <span className="text-xs font-semibold text-slate-500">Employee</span>
                <select value={form.user_id}
                  onChange={(e) => setForm({ ...form, user_id: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1 text-sm">
                  <option value="">Select…</option>
                  {users.map((u) => <option key={u.id} value={u.id}>{u.name} — {u.email}</option>)}
                </select>
              </label>
              {["effective_from", "ctc", "monthly_gross", "basic", "hra"].map((k) => (
                <label key={k} className="text-sm">
                  <span className="text-xs font-semibold text-slate-500 capitalize">{k.replace(/_/g, " ")}</span>
                  <input type={k === "effective_from" ? "date" : "number"} value={form[k]}
                    onChange={(e) => setForm({ ...form, [k]: k === "effective_from" ? e.target.value : Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1 text-sm" />
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
              <button onClick={submit}
                className="bg-[var(--primary,#2563eb)] text-white px-4 py-2 rounded-xl text-sm font-semibold">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}