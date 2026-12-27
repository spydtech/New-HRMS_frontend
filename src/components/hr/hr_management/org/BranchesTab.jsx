// src/components/hr/hr_management/org/BranchesTab.jsx
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { FaPlus, FaMapMarkerAlt } from "react-icons/fa";
import { orgService } from "../../../../services/api";
import CatalogPicker from "./CatalogPicker";
import {
  GlassCard, GlassButton, GlassInput, GlassModal, GlassBadge, Spinner,
} from "../../../common/GlassUI";

export default function BranchesTab({ refreshToken }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", code: "", address: "" });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const d = await orgService.listBranches();
      setItems(Array.isArray(d) ? d : []);
    } catch (e) {
      setError(e?.response?.data?.detail || "Failed to load branches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [refreshToken]);

  const submit = async () => {
    if (!form.name.trim()) return setFormError("Name is required");
    if (!form.address.trim()) return setFormError("Address is required");
    setSaving(true);
    try {
      await orgService.createBranch({
        name: form.name.trim(),
        code: form.code.trim() || null,
        address: form.address.trim(),
      });
      setModal(false);
      setForm({ name: "", code: "", address: "" });
      await load();
    } catch (e) {
      setFormError(e?.response?.data?.detail || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold inline-flex items-center gap-2">
          <FaMapMarkerAlt size={13} /> Branches
        </h2>
        <GlassButton
          onClick={() => {
            setFormError("");
            setModal(true);
          }}
        >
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.length === 0 && (
            <div className="col-span-full text-center py-8" style={{ color: "var(--glass-text-muted)" }}>
              No branches yet.
            </div>
          )}
          {items.map((b) => (
            <div
              key={b.id}
              className="rounded-xl p-4 border"
              style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
            >
              <div className="flex items-center justify-between">
                <div className="font-semibold text-sm">{b.code ? `${b.code} — ` : ""}{b.name}</div>
                <GlassBadge tone={b.is_active ? "success" : "danger"}>
                  {b.is_active ? "Active" : "Inactive"}
                </GlassBadge>
              </div>
              <p className="text-[12px] mt-1" style={{ color: "var(--glass-text-muted)" }}>
                {b.address}
              </p>
            </div>
          ))}
        </div>
      )}

      <GlassModal open={modal} title="New Branch" onClose={() => setModal(false)}>
        <div className="space-y-3">
          <CatalogPicker type="branches" onPick={(item) => setForm({ name: item.name, code: item.code, address: item.address })} />
          <GlassInput label="Code (optional)" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} />
          <GlassInput
            label="Branch name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Mumbai HQ"
          />
          <label className="block">
            <span
              className="block mb-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--glass-text-muted)" }}
            >
              Address
            </span>
            <textarea
              rows={3}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-xl px-3 py-2 text-sm border outline-none resize-none"
              style={{
                background: "var(--input-bg)",
                borderColor: "var(--glass-border)",
                color: "var(--glass-text)",
              }}
            />
          </label>
          {formError && <div className="text-xs text-rose-500">{formError}</div>}
          <div className="flex justify-end gap-2 pt-2">
            <GlassButton variant="ghost" onClick={() => setModal(false)}>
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