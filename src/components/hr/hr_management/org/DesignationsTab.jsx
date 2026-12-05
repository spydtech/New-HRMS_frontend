// src/components/hr/hr_management/org/DesignationsTab.jsx
/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { FaPlus, FaIdBadge } from "react-icons/fa";
import { orgService } from "../../../../services/api";
import {
  GlassCard, GlassButton, GlassInput, GlassModal, GlassBadge, Spinner,
} from "../../../common/GlassUI";

const LEVELS = [
  "Intern", "Junior", "Mid Level", "Senior", "Lead",
  "Manager", "Director", "VP", "C-Level",
];

export default function DesignationsTab({ refreshToken }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: "", level: "Mid Level" });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const d = await orgService.listDesignations();
      setItems(Array.isArray(d) ? d : []);
    } catch (e) {
      setError(e?.response?.data?.detail || "Failed to load designations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [refreshToken]);

  const submit = async () => {
    if (!form.title.trim()) return setFormError("Title is required");
    setSaving(true);
    try {
      await orgService.createDesignation({ title: form.title.trim(), level: form.level });
      setModal(false);
      setForm({ title: "", level: "Mid Level" });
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
          <FaIdBadge size={13} /> Designations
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
        <div className="flex flex-wrap gap-2">
          {items.length === 0 && (
            <div className="w-full text-center py-8" style={{ color: "var(--glass-text-muted)" }}>
              No designations yet.
            </div>
          )}
          {items.map((d) => (
            <div
              key={d.id}
              className="rounded-xl px-3 py-2 border"
              style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
            >
              <div className="text-sm font-semibold">{d.title}</div>
              <div className="text-[11px]" style={{ color: "var(--glass-text-muted)" }}>
                {d.level}
              </div>
            </div>
          ))}
        </div>
      )}

      <GlassModal open={modal} title="New Designation" onClose={() => setModal(false)}>
        <div className="space-y-3">
          <GlassInput
            label="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Senior Backend Engineer"
          />
          <label className="block">
            <span
              className="block mb-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--glass-text-muted)" }}
            >
              Level
            </span>
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              className="w-full rounded-xl px-3 py-2 text-sm border outline-none"
              style={{
                background: "var(--input-bg)",
                borderColor: "var(--glass-border)",
                color: "var(--glass-text)",
              }}
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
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