// src/pages/payroll/Batches.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";
import { usersAPI } from "../../../services/api";
import { FaPlus, FaTrash, FaEdit, FaUsers } from "react-icons/fa";

const empty = { name: "", description: "", members: [] };

export default function Batches() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      const r = await payrollAPI.listBatches();
      setItems(r.data || []);
    } catch {
      toast.error("Failed to load groups");
    }
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (b) => {
    setEditing(b);
    setForm({
      name: b.name,
      description: b.description || "",
      members: (Array.isArray(b.members) ? b.members : []).map((m) => ({
        user_id: m.user_id,
        monthly_basic: m.monthly_basic,
        monthly_hra: m.monthly_hra,
        monthly_allowances: m.monthly_allowances,
      })),
    });
    setOpen(true);
  };

  const save = async () => {
    setBusy(true);
    try {
      if (editing) {
        await payrollAPI.updateBatch(editing.id, form);
      } else {
        await payrollAPI.createBatch(form);
      }
      toast.success("Saved");
      setOpen(false);
      load();
    } catch (e) {
      toast.error(e.response?.data?.detail || "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this pay group?")) return;
    try {
      await payrollAPI.deleteBatch(id);
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">{items.length} pay group{items.length === 1 ? "" : "s"}</p>
        <button
          onClick={openNew}
          className="flex items-center gap-2 bg-[var(--primary,#2563eb)] text-white px-4 py-2.5 rounded-xl font-semibold text-sm"
        >
          <FaPlus /> New Pay Group
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((b) => (
          <div key={b.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-slate-800">{b.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{b.description || "—"}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(b)} className="p-2 text-slate-500 hover:text-slate-700">
                  <FaEdit />
                </button>
                <button onClick={() => remove(b.id)} className="p-2 text-rose-500 hover:text-rose-700">
                  <FaTrash />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
              <FaUsers /> {b.member_count} members
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full text-center py-14 text-slate-400">
            No pay groups yet. Create one to start running payroll.
          </div>
        )}
      </div>

      {open && (
        <Modal title={editing ? "Edit pay group" : "New pay group"} onClose={() => setOpen(false)}>
          <div className="space-y-3">
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
            <textarea
              placeholder="Description"
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
            <div className="text-xs text-slate-500">
              Members are managed on the Employee Salary page (structure) and via batch membership API. Skip for a fresh setup.
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-slate-500">
                Cancel
              </button>
              <button
                onClick={save}
                disabled={busy}
                className="bg-[var(--primary,#2563eb)] text-white px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-60"
              >
                {busy ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-slate-800">{title}</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
      </div>
      {children}
    </div>
  </div>
);