// src/pages/payroll/SalaryComponents.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";

import { FaPlus, FaTrash } from "react-icons/fa";

const blank = {
  code: "", name: "", kind: "earning", calc_type: "fixed",
  value: 0, taxable: true, part_of_pf: false, part_of_esi: false,
  part_of_pt: true, part_of_lop: false, display_order: 0,
};

export default function SalaryComponents() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blank);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      const r = await payrollAPI.listComponents();
      setItems(r.data || []);
    } catch { toast.error("Failed to load"); }
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    setBusy(true);
    try {
      await payrollAPI.createComponent(form);
      setOpen(false); setForm(blank); load();
      toast.success("Component added");
    } catch (e) {
      toast.error(e.response?.data?.detail || "Failed");
    } finally { setBusy(false); }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete component?")) return;
    try { await payrollAPI.deleteComponent(id); load(); }
    catch { toast.error("Failed"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">{items.length} component{items.length === 1 ? "" : "s"}</p>
        <button
          onClick={() => { setForm(blank); setOpen(true); }}
          className="flex items-center gap-2 bg-[var(--primary,#2563eb)] text-white px-4 py-2.5 rounded-xl font-semibold text-sm"
        >
          <FaPlus /> Add Component
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
            <tr>
              <th className="text-left px-4 py-3">Code</th>
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Kind</th>
              <th className="text-left px-4 py-3">Calc</th>
              <th className="text-right px-4 py-3">Value</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-mono text-xs">{c.code}</td>
                <td className="px-4 py-3">{c.name}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
                    ${c.kind === "earning" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                    {c.kind}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500">{c.calc_type}</td>
                <td className="px-4 py-3 text-right">{c.value}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => remove(c.id)} className="text-rose-500 hover:text-rose-700">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={6} className="text-center py-10 text-slate-400">No components yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <Modal title="New component" onClose={() => setOpen(false)}>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Code" value={form.code} onChange={(v) => setForm({ ...form, code: v })} />
            <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Select label="Kind" value={form.kind} options={["earning", "deduction"]}
              onChange={(v) => setForm({ ...form, kind: v })} />
            <Select label="Calc type" value={form.calc_type}
              options={["fixed", "percent_basic", "percent_gross", "percent_ctc"]}
              onChange={(v) => setForm({ ...form, calc_type: v })} />
            <Input label="Value" type="number" value={form.value}
              onChange={(v) => setForm({ ...form, value: Number(v) })} />
            <Input label="Order" type="number" value={form.display_order}
              onChange={(v) => setForm({ ...form, display_order: Number(v) })} />
          </div>
          <div className="flex flex-wrap gap-3 mt-4 text-sm">
            {["taxable", "part_of_pf", "part_of_esi", "part_of_pt", "part_of_lop"].map((k) => (
              <label key={k} className="flex items-center gap-2">
                <input type="checkbox" checked={!!form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.checked })} />
                {k.replace(/_/g, " ")}
              </label>
            ))}
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <button onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
            <button onClick={save} disabled={busy}
              className="bg-[var(--primary,#2563eb)] text-white px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-60">
              {busy ? "Saving…" : "Save"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

const Input = ({ label, value, onChange, type = "text" }) => (
  <label className="block">
    <span className="text-xs font-semibold text-slate-500">{label}</span>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm mt-1" />
  </label>
);

const Select = ({ label, value, options, onChange }) => (
  <label className="block">
    <span className="text-xs font-semibold text-slate-500">{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm mt-1">
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  </label>
);

const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6">
      <div className="flex justify-between mb-4">
        <h3 className="font-bold text-slate-800">{title}</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
      </div>
      {children}
    </div>
  </div>
);