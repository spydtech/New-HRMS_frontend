// src/components/hr/hr_management/org/AssignEmployeeTab.jsx
/* eslint-disable react/prop-types */
import React, { useEffect, useMemo, useState } from "react";
import { FaSearch, FaUserCog } from "react-icons/fa";
import { orgService } from "../../../../services/api";
import {
  GlassCard, GlassButton, GlassSelect, GlassInput, GlassModal, GlassBadge, Spinner,
} from "../../../common/GlassUI";

const empty = {
  department_id: "",
  team_id: "",
  designation_id: "",
  branch_id: "",
  manager_id: "",
  employment_type: "",
  date_of_joining: "",
};

const EMPLOYMENT_TYPES = ["Full-Time", "Part-Time", "Contract", "Intern"];

export default function AssignEmployeeTab({ refreshToken }) {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [emps, deps, tms, des, brs] = await Promise.all([
        orgService.getFlat(),
        orgService.listDepartments(),
        orgService.listTeams(),
        orgService.listDesignations(),
        orgService.listBranches(),
      ]);
      setEmployees(Array.isArray(emps) ? emps : []);
      setDepartments(Array.isArray(deps) ? deps : []);
      setTeams(Array.isArray(tms) ? tms : []);
      setDesignations(Array.isArray(des) ? des : []);
      setBranches(Array.isArray(brs) ? brs : []);
    } catch (e) {
      setError(e?.response?.data?.detail || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [refreshToken]);

  const open = (emp) => {
    setEditing(emp);
    setFormError("");
    setForm({
      department_id: emp.department_id ?? "",
      team_id: emp.team_id ?? "",
      designation_id: emp.designation_id ?? "",
      branch_id: emp.branch_id ?? "",
      manager_id: emp.manager_id ?? "",
      employment_type: emp.employment_type ?? "",
      date_of_joining: "",
    });
  };

  const submit = async () => {
    setFormError("");
    setSaving(true);
    try {
      const payload = {};
      Object.entries(form).forEach(([k, v]) => {
        if (v === "" || v === null || v === undefined) return;
        payload[k] = k === "date_of_joining" ? v : Number(v) || v;
      });
      await orgService.assignEmployeeOrg(editing.user_id, payload);
      setEditing(null);
      await load();
    } catch (e) {
      setFormError(e?.response?.data?.detail || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter(
      (e) =>
        (e.name || "").toLowerCase().includes(q) ||
        (e.email || "").toLowerCase().includes(q) ||
        (e.designation || "").toLowerCase().includes(q) ||
        (e.department || "").toLowerCase().includes(q)
    );
  }, [employees, search]);

  return (
    <GlassCard className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-sm font-bold inline-flex items-center gap-2">
          <FaUserCog size={13} /> Assignments
        </h2>
        <div
          className="flex items-center gap-2 rounded-xl px-3 py-1.5 border"
          style={{ background: "var(--input-bg)", borderColor: "var(--glass-border)" }}
        >
          <FaSearch size={12} style={{ color: "var(--glass-text-muted)" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employees…"
            className="bg-transparent outline-none text-xs w-48"
            style={{ color: "var(--glass-text)" }}
          />
        </div>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Spinner size={24} />
        </div>
      )}
      {!loading && error && <div className="text-center py-8 text-sm text-rose-500">{error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr
                className="text-left text-[11px] uppercase tracking-wider"
                style={{ color: "var(--glass-text-muted)" }}
              >
                <th className="py-2 px-3">Employee</th>
                <th className="py-2 px-3">Department</th>
                <th className="py-2 px-3">Team</th>
                <th className="py-2 px-3">Designation</th>
                <th className="py-2 px-3">Branch</th>
                <th className="py-2 px-3">Type</th>
                <th className="py-2 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center" style={{ color: "var(--glass-text-muted)" }}>
                    No employees found.
                  </td>
                </tr>
              )}
              {filtered.map((e) => (
                <tr key={e.user_id} className="border-t" style={{ borderColor: "var(--glass-border)" }}>
                  <td className="py-2.5 px-3">
                    <div className="font-semibold">{e.name}</div>
                    <div className="text-[11px]" style={{ color: "var(--glass-text-muted)" }}>
                      {e.email}
                    </div>
                  </td>
                  <td className="py-2.5 px-3">{e.department || "—"}</td>
                  <td className="py-2.5 px-3">{e.team || "—"}</td>
                  <td className="py-2.5 px-3">{e.designation || "—"}</td>
                  <td className="py-2.5 px-3">{e.branch || "—"}</td>
                  <td className="py-2.5 px-3">
                    {e.employment_type ? (
                      <GlassBadge tone="primary">{e.employment_type}</GlassBadge>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <GlassButton variant="ghost" onClick={() => open(e)}>
                      Edit
                    </GlassButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <GlassModal
        open={!!editing}
        title={`Assign — ${editing?.name || ""}`}
        onClose={() => setEditing(null)}
        width={560}
      >
        <div className="space-y-3">
          <GlassSelect
            label="Department"
            value={form.department_id}
            onChange={(e) => setForm({ ...form, department_id: e.target.value })}
          >
            <option value="">— None —</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </GlassSelect>

          <GlassSelect
            label="Team"
            value={form.team_id}
            onChange={(e) => setForm({ ...form, team_id: e.target.value })}
          >
            <option value="">— None —</option>
            {teams
              .filter(
                (t) =>
                  !form.department_id ||
                  String(t.department_id) === String(form.department_id)
              )
              .map((t) => (
                <option key={t.id} value={t.id}>
                  {t.team_name}
                </option>
              ))}
          </GlassSelect>

          <GlassSelect
            label="Designation"
            value={form.designation_id}
            onChange={(e) => setForm({ ...form, designation_id: e.target.value })}
          >
            <option value="">— None —</option>
            {designations.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </GlassSelect>

          <GlassSelect
            label="Branch"
            value={form.branch_id}
            onChange={(e) => setForm({ ...form, branch_id: e.target.value })}
          >
            <option value="">— None —</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </GlassSelect>

          <GlassSelect
            label="Manager"
            value={form.manager_id}
            onChange={(e) => setForm({ ...form, manager_id: e.target.value })}
          >
            <option value="">— None —</option>
            {employees
              .filter((x) => x.user_id !== editing?.user_id)
              .map((x) => (
                <option key={x.user_id} value={x.user_id}>
                  {x.name}
                </option>
              ))}
          </GlassSelect>

          <GlassSelect
            label="Employment type"
            value={form.employment_type}
            onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
          >
            <option value="">— None —</option>
            {EMPLOYMENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </GlassSelect>

          <GlassInput
            label="Date of joining"
            type="date"
            value={form.date_of_joining}
            onChange={(e) => setForm({ ...form, date_of_joining: e.target.value })}
          />

          {formError && <div className="text-xs text-rose-500">{formError}</div>}

          <div className="flex justify-end gap-2 pt-2">
            <GlassButton variant="ghost" onClick={() => setEditing(null)}>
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