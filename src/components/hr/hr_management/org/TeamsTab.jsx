// src/components/hr/hr_management/org/TeamsTab.jsx
/* eslint-disable react/prop-types */
import React, { useEffect, useMemo, useState } from "react";
import { FaPlus, FaUsers } from "react-icons/fa";
import { orgService } from "../../../../services/api";
import {
  GlassCard, GlassButton, GlassInput, GlassSelect, GlassModal, GlassBadge, Spinner,
} from "../../../common/GlassUI";

const empty = { department_id: "", team_name: "", description: "", lead_id: "" };

export default function TeamsTab({ refreshToken }) {
  const [teams, setTeams] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filterDept, setFilterDept] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [t, d, e] = await Promise.all([
        orgService.listTeams(filterDept || undefined),
        orgService.listDepartments(),
        orgService.getFlat().catch(() => []),
      ]);
      setTeams(Array.isArray(t) ? t : []);
      setDepartments(Array.isArray(d) ? d : []);
      setEmployees(Array.isArray(e) ? e : []);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load teams");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [refreshToken, filterDept]);

  const deptName = useMemo(() => {
    const map = {};
    departments.forEach((d) => (map[d.id] = d.name));
    return (id) => map[id] || "—";
  }, [departments]);

  const submit = async () => {
    setFormError("");
    if (!form.department_id) return setFormError("Department is required");
    if (!form.team_name.trim()) return setFormError("Team name is required");
    setSaving(true);
    try {
      await orgService.createTeam({
        department_id: Number(form.department_id),
        team_name: form.team_name.trim(),
        description: form.description || null,
        lead_id: form.lead_id ? Number(form.lead_id) : null,
      });
      setModal(false);
      setForm(empty);
      await load();
    } catch (e) {
      setFormError(e?.response?.data?.detail || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <GlassCard className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-sm font-bold inline-flex items-center gap-2">
          <FaUsers size={13} /> Teams
        </h2>
        <div className="flex items-center gap-2">
          <GlassSelect
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="!w-48"
          >
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </GlassSelect>
          <GlassButton
            onClick={() => {
              setForm(empty);
              setFormError("");
              setModal(true);
            }}
          >
            <FaPlus size={11} className="mr-1 inline" /> New
          </GlassButton>
        </div>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Spinner size={24} />
        </div>
      )}
      {!loading && error && <div className="text-center py-8 text-sm text-rose-500">{error}</div>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {teams.length === 0 && (
            <div className="col-span-full text-center py-8" style={{ color: "var(--glass-text-muted)" }}>
              No teams yet.
            </div>
          )}
          {teams.map((t) => (
            <div
              key={t.id}
              className="rounded-xl p-4 border"
              style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
            >
              <div className="flex items-center justify-between">
                <div className="font-semibold text-sm">{t.team_name}</div>
                <GlassBadge tone="primary">{deptName(t.department_id)}</GlassBadge>
              </div>
              {t.description && (
                <p
                  className="text-[12px] mt-1 line-clamp-2"
                  style={{ color: "var(--glass-text-muted)" }}
                >
                  {t.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      <GlassModal open={modal} title="New Team" onClose={() => setModal(false)}>
        <div className="space-y-3">
          <GlassSelect
            label="Department"
            value={form.department_id}
            onChange={(e) => setForm({ ...form, department_id: e.target.value })}
          >
            <option value="">Select department…</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.code})
              </option>
            ))}
          </GlassSelect>
          <GlassInput
            label="Team name"
            value={form.team_name}
            onChange={(e) => setForm({ ...form, team_name: e.target.value })}
            placeholder="e.g. Payments Squad"
          />
          <GlassInput
            label="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <label className="block">
            <span
              className="block mb-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--glass-text-muted)" }}
            >
              Team lead (optional)
            </span>
            <select
              value={form.lead_id}
              onChange={(e) => setForm({ ...form, lead_id: e.target.value })}
              className="w-full rounded-xl px-3 py-2 text-sm border outline-none"
              style={{
                background: "var(--input-bg)",
                borderColor: "var(--glass-border)",
                color: "var(--glass-text)",
              }}
            >
              <option value="">— None —</option>
              {employees.map((emp) => (
                <option key={emp.user_id} value={emp.user_id}>
                  {emp.name}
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
              {saving ? <Spinner size={14} /> : "Create"}
            </GlassButton>
          </div>
        </div>
      </GlassModal>
    </GlassCard>
  );
}