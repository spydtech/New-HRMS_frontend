// // src/components/hr/hr_management/org/DepartmentsTab.jsx
// /* eslint-disable react/prop-types */
// import React, { useEffect, useState } from "react";
// import { FaPlus, FaEdit, FaTrash, FaBuilding } from "react-icons/fa";
// import { orgService } from "../../../../services/api";
// import {
//   GlassCard, GlassButton, GlassInput, GlassModal, GlassBadge, Spinner,
// } from "../../../common/GlassUI";

// const emptyForm = { name: "", code: "", head_user_id: "", is_active: true };

// export default function DepartmentsTab({ refreshToken }) {
//   const [items, setItems] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [modal, setModal] = useState(null);
//   const [form, setForm] = useState(emptyForm);
//   const [saving, setSaving] = useState(false);
//   const [formError, setFormError] = useState("");

//   const load = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const [depts, emps] = await Promise.all([
//         orgService.listDepartments(),
//         orgService.getFlat().catch(() => []),
//       ]);
//       setItems(Array.isArray(depts) ? depts : []);
//       setEmployees(Array.isArray(emps) ? emps : []);
//     } catch (e) {
//       setError(e?.response?.data?.detail || "Failed to load departments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//     // eslint-disable-next-line
//   }, [refreshToken]);

//   const openCreate = () => {
//     setForm(emptyForm);
//     setFormError("");
//     setModal({ type: "create" });
//   };

//   const openEdit = (d) => {
//     setForm({
//       name: d.name,
//       code: d.code,
//       head_user_id: d.head_user_id ?? "",
//       is_active: d.is_active,
//     });
//     setFormError("");
//     setModal({ type: "edit", data: d });
//   };

//   const submit = async () => {
//     setFormError("");
//     if (!form.name.trim()) return setFormError("Name is required");
//     if (!form.code.trim()) return setFormError("Code is required");
//     setSaving(true);
//     try {
//       const payload = {
//         name: form.name.trim(),
//         code: form.code.trim(),
//         head_user_id: form.head_user_id ? Number(form.head_user_id) : null,
//       };
//       if (modal.type === "create") {
//         await orgService.createDepartment(payload);
//       } else {
//         await orgService.updateDepartment(modal.data.id, {
//           ...payload,
//           is_active: form.is_active,
//         });
//       }
//       setModal(null);
//       await load();
//     } catch (e) {
//       setFormError(e?.response?.data?.detail || "Save failed");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const remove = async (d) => {
//     if (!window.confirm(`Deactivate department "${d.name}"?`)) return;
//     try {
//       await orgService.deleteDepartment(d.id);
//       await load();
//     } catch (e) {
//       alert(e?.response?.data?.detail || "Delete failed");
//     }
//   };

//   return (
//     <GlassCard className="p-5">
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="text-sm font-bold inline-flex items-center gap-2">
//           <FaBuilding size={13} /> Departments
//         </h2>
//         <GlassButton onClick={openCreate}>
//           <FaPlus size={11} className="mr-1 inline" /> New
//         </GlassButton>
//       </div>

//       {loading && (
//         <div className="flex justify-center py-16">
//           <Spinner size={24} />
//         </div>
//       )}
//       {!loading && error && <div className="text-center py-8 text-sm text-rose-500">{error}</div>}

//       {!loading && !error && (
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead>
//               <tr
//                 className="text-left text-[11px] uppercase tracking-wider"
//                 style={{ color: "var(--glass-text-muted)" }}
//               >
//                 <th className="py-2 px-3">Code</th>
//                 <th className="py-2 px-3">Name</th>
//                 <th className="py-2 px-3">Head</th>
//                 <th className="py-2 px-3">Headcount</th>
//                 <th className="py-2 px-3">Status</th>
//                 <th className="py-2 px-3 text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {items.length === 0 && (
//                 <tr>
//                   <td colSpan={6} className="py-8 text-center" style={{ color: "var(--glass-text-muted)" }}>
//                     No departments yet.
//                   </td>
//                 </tr>
//               )}
//               {items.map((d) => (
//                 <tr key={d.id} className="border-t" style={{ borderColor: "var(--glass-border)" }}>
//                   <td className="py-2.5 px-3">
//                     <GlassBadge tone="primary">{d.code}</GlassBadge>
//                   </td>
//                   <td className="py-2.5 px-3 font-semibold">{d.name}</td>
//                   <td className="py-2.5 px-3">{d.head_name || "—"}</td>
//                   <td className="py-2.5 px-3">{d.headcount ?? 0}</td>
//                   <td className="py-2.5 px-3">
//                     <GlassBadge tone={d.is_active ? "success" : "danger"}>
//                       {d.is_active ? "Active" : "Inactive"}
//                     </GlassBadge>
//                   </td>
//                   <td className="py-2.5 px-3 text-right space-x-2">
//                     <button
//                       onClick={() => openEdit(d)}
//                       className="text-[var(--primary)] hover:opacity-80"
//                     >
//                       <FaEdit size={13} />
//                     </button>
//                     <button
//                       onClick={() => remove(d)}
//                       className="text-rose-500 hover:opacity-80"
//                     >
//                       <FaTrash size={13} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <GlassModal
//         open={!!modal}
//         title={modal?.type === "edit" ? "Edit Department" : "New Department"}
//         onClose={() => setModal(null)}
//       >
//         <div className="space-y-3">
//           <GlassInput
//             label="Name"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             placeholder="e.g. Engineering"
//           />
//           <GlassInput
//             label="Code"
//             value={form.code}
//             onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
//             placeholder="ENG"
//           />
//           <label className="block">
//             <span
//               className="block mb-1 text-[11px] font-semibold uppercase tracking-wider"
//               style={{ color: "var(--glass-text-muted)" }}
//             >
//               Head (optional)
//             </span>
//             <select
//               value={form.head_user_id}
//               onChange={(e) => setForm({ ...form, head_user_id: e.target.value })}
//               className="w-full rounded-xl px-3 py-2 text-sm border outline-none"
//               style={{
//                 background: "var(--input-bg)",
//                 borderColor: "var(--glass-border)",
//                 color: "var(--glass-text)",
//               }}
//             >
//               <option value="">— None —</option>
//               {employees.map((e) => (
//                 <option key={e.user_id} value={e.user_id}>
//                   {e.name}
//                 </option>
//               ))}
//             </select>
//           </label>

//           {modal?.type === "edit" && (
//             <label className="flex items-center gap-2 text-sm">
//               <input
//                 type="checkbox"
//                 checked={!!form.is_active}
//                 onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
//               />
//               Active
//             </label>
//           )}

//           {formError && <div className="text-xs text-rose-500">{formError}</div>}

//           <div className="flex justify-end gap-2 pt-2">
//             <GlassButton variant="ghost" onClick={() => setModal(null)}>
//               Cancel
//             </GlassButton>
//             <GlassButton onClick={submit} disabled={saving}>
//               {saving ? <Spinner size={14} /> : "Save"}
//             </GlassButton>
//           </div>
//         </div>
//       </GlassModal>
//     </GlassCard>
//   );
// }





// src/components/hr/hr_management/org/DepartmentsTab.jsx
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaBuilding } from "react-icons/fa";
import { orgService } from "../../../../services/api";
import CatalogPicker from "./CatalogPicker";
import {
  GlassCard, GlassButton, GlassInput, GlassModal, GlassBadge, Spinner,
} from "../../../common/GlassUI";

const emptyForm = { name: "", code: "", head_user_id: "", is_active: true };

export default function DepartmentsTab({ refreshToken }) {
  const [items, setItems] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [depts, emps] = await Promise.all([
        orgService.listDepartments(),
        orgService.getFlat().catch(() => []),
      ]);
      setItems(Array.isArray(depts) ? depts : []);
      setEmployees(Array.isArray(emps) ? emps : []);
    } catch (e) {
      setError(e?.response?.data?.detail || "Failed to load departments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [refreshToken]);

  const openCreate = () => {
    setForm(emptyForm);
    setFormError("");
    setModal({ type: "create" });
  };

  const openEdit = (d) => {
    setForm({
      name: d.name,
      code: d.code,
      head_user_id: d.head_user_id ?? "",
      is_active: d.is_active,
    });
    setFormError("");
    setModal({ type: "edit", data: d });
  };

  const submit = async () => {
    setFormError("");
    if (!form.name.trim()) return setFormError("Name is required");
    if (!form.code.trim()) return setFormError("Code is required");
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        code: form.code.trim(),
        head_user_id: form.head_user_id ? Number(form.head_user_id) : null,
      };
      if (modal.type === "create") {
        await orgService.createDepartment(payload);
      } else {
        await orgService.updateDepartment(modal.data.id, {
          ...payload,
          is_active: form.is_active,
        });
      }
      setModal(null);
      await load();
    } catch (e) {
      setFormError(e?.response?.data?.detail || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (d) => {
    if (!window.confirm(`Deactivate department "${d.name}"?`)) return;
    try {
      await orgService.deleteDepartment(d.id);
      await load();
    } catch (e) {
      alert(e?.response?.data?.detail || "Delete failed");
    }
  };

  return (
    <GlassCard className="p-5 bg-white/90 dark:bg-slate-900/90 border border-white/20 dark:border-slate-700 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold inline-flex items-center gap-2">
          <FaBuilding size={13} /> Departments
        </h2>
        <GlassButton onClick={openCreate}>
          <FaPlus size={11} className="mr-1 inline" /> New
        </GlassButton>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Spinner size={24} />
        </div>
      )}
      {!loading && error && <div className="text-center py-8 text-sm text-rose-500">{error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2">
          <table className="w-full text-sm">
            <thead>
              <tr
                className="text-left text-[11px] uppercase tracking-wider"
                style={{ color: "var(--glass-text-muted)" }}
              >
                <th className="py-2 px-3">Code</th>
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Head</th>
                <th className="py-2 px-3">Headcount</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center" style={{ color: "var(--glass-text-muted)" }}>
                    No departments yet.
                  </td>
                </tr>
              )}
              {items.map((d) => (
                <tr key={d.id} className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="py-2.5 px-3">
                    <GlassBadge tone="primary">{d.code}</GlassBadge>
                  </td>
                  <td className="py-2.5 px-3 font-semibold">{d.name}</td>
                  <td className="py-2.5 px-3">{d.head_name || "—"}</td>
                  <td className="py-2.5 px-3">{d.headcount ?? 0}</td>
                  <td className="py-2.5 px-3">
                    <GlassBadge tone={d.is_active ? "success" : "danger"}>
                      {d.is_active ? "Active" : "Inactive"}
                    </GlassBadge>
                  </td>
                  <td className="py-2.5 px-3 text-right space-x-2">
                    <button
                      onClick={() => openEdit(d)}
                      className="text-[var(--primary)] hover:opacity-80"
                    >
                      <FaEdit size={13} />
                    </button>
                    <button
                      onClick={() => remove(d)}
                      className="text-rose-500 hover:opacity-80"
                    >
                      <FaTrash size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <GlassModal
        open={!!modal}
        title={modal?.type === "edit" ? "Edit Department" : "New Department"}
        onClose={() => setModal(null)}
      >
        <div className="space-y-3 bg-white dark:bg-slate-900 p-2 rounded-xl">
          {modal?.type === "create" && <CatalogPicker type="departments" onPick={(item) => setForm({ ...form, name: item.name, code: item.code })} />}
          <GlassInput
            label="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Engineering"
          />
          <GlassInput
            label="Code"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
            placeholder="ENG"
          />
          <label className="block">
            <span
              className="block mb-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--glass-text-muted)" }}
            >
              Head (optional)
            </span>
            <select
              value={form.head_user_id}
              onChange={(e) => setForm({ ...form, head_user_id: e.target.value })}
              className="w-full rounded-xl px-3 py-2 text-sm border outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-600"
            >
              <option value="">— None —</option>
              {employees.map((e) => (
                <option key={e.user_id} value={e.user_id}>
                  {e.name}
                </option>
              ))}
            </select>
          </label>

          {modal?.type === "edit" && (
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={!!form.is_active}
                onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
              />
              Active
            </label>
          )}

          {formError && <div className="text-xs text-rose-500">{formError}</div>}

          <div className="flex justify-end gap-2 pt-2">
            <GlassButton variant="ghost" onClick={() => setModal(null)}>
              Cancel
            </GlassButton>
            <GlassButton onClick={submit} disabled={saving}>
              {saving ? <Spinner size={14} /> : "Save"}
            </GlassButton>
          </div>
        </div>
      </GlassModal>
    </GlassCard>
  );
}