// src/pages/payroll/PayrollSettings.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";
//import { usersAPI } from "../../../services/api";

const ROUNDING = ["No Round", "Actual Round", "Round Up", "Round Down"];

export default function PayrollSettings() {
  const [s, setS] = useState(null);
  const [ps, setPs] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [a, b] = await Promise.all([
          payrollAPI.getSettings(), payrollAPI.getPayslipSettings(),
        ]);
        setS(a.data); setPs(b.data);
      } catch { toast.error("Failed to load settings"); }
    })();
  }, []);

  const saveSettings = async () => {
    setBusy(true);
    try {
      const { id, ...rest } = s;
      await payrollAPI.updateSettings(rest);
      toast.success("Saved");
    } catch (error) {
      const detail = error.response?.data?.detail;
      const message = Array.isArray(detail)
        ? detail.map((item) => `${(item.loc || []).filter((part) => part !== "body").join(".")}: ${item.msg}`).join(" | ")
        : typeof detail === "string" ? detail : "Failed to save payroll settings";
      toast.error(message || "Failed to save payroll settings");
    }
    finally { setBusy(false); }
  };

  const savePayslip = async () => {
    setBusy(true);
    try {
      const { id, ...rest } = ps;
      await payrollAPI.updatePayslipSettings(rest);
      toast.success("Saved");
    } catch { toast.error("Failed"); }
    finally { setBusy(false); }
  };

  if (!s || !ps) return <div className="py-16 text-center text-slate-400">Loading…</div>;

  return (
    <div className="space-y-6">
      <Section title="Rounding">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {ROUNDING.map((r) => (
            <button key={r}
              onClick={() => setS({ ...s, rounding_type: r })}
              className={`p-3 rounded-xl border-2 text-sm font-semibold
                ${s.rounding_type === r
                  ? "border-[var(--primary,#2563eb)] bg-blue-50 text-[var(--primary,#2563eb)]"
                  : "border-slate-200 text-slate-600"}`}>
              {r}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Provident Fund">
        <Grid>
          <Toggle label="PF enabled" value={s.pf_enabled} onChange={(v) => setS({ ...s, pf_enabled: v })} />
          <Num label="Employee %" value={s.pf_employee_rate} onChange={(v) => setS({ ...s, pf_employee_rate: v })} />
          <Num label="Employer %" value={s.pf_employer_rate} onChange={(v) => setS({ ...s, pf_employer_rate: v })} />
          <Num label="Wage ceiling" value={s.pf_wage_ceiling} onChange={(v) => setS({ ...s, pf_wage_ceiling: v })} />
        </Grid>
      </Section>

      <Section title="ESI">
        <Grid>
          <Toggle label="ESI enabled" value={s.esi_enabled} onChange={(v) => setS({ ...s, esi_enabled: v })} />
          <Num label="Employee %" value={s.esi_employee_rate} onChange={(v) => setS({ ...s, esi_employee_rate: v })} />
          <Num label="Employer %" value={s.esi_employer_rate} onChange={(v) => setS({ ...s, esi_employer_rate: v })} />
          <Num label="Wage ceiling" value={s.esi_wage_ceiling} onChange={(v) => setS({ ...s, esi_wage_ceiling: v })} />
        </Grid>
      </Section>

      <Section title="Income Tax (TDS)">
        <Grid>
          <Toggle label="TDS enabled" value={s.tds_enabled} onChange={(v) => setS({ ...s, tds_enabled: v })} />
          <label className="block">
            <span className="text-xs font-semibold text-slate-500">Regime</span>
            <select value={s.tds_regime} onChange={(e) => setS({ ...s, tds_regime: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1 text-sm">
              <option>New</option><option>Old</option>
            </select>
          </label>
        </Grid>
      </Section>

      <div className="flex justify-end">
        <button onClick={saveSettings} disabled={busy}
          className="bg-[var(--primary,#2563eb)] text-white px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60">
          {busy ? "Saving…" : "Save settings"}
        </button>
      </div>

      <Section title="Payslip display options">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(ps).filter(([k]) => k.startsWith("show_")).map(([k, v]) => (
            <Toggle key={k} label={k.replace("show_", "").replace(/_/g, " ")}
              value={v} onChange={(val) => setPs({ ...ps, [k]: val })} />
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <button onClick={savePayslip} disabled={busy}
            className="bg-[var(--primary,#2563eb)] text-white px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60">
            {busy ? "Saving…" : "Save payslip options"}
          </button>
        </div>
      </Section>
    </div>
  );
}

const Section = ({ title, children }) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
    <h3 className="font-bold text-slate-800 mb-4">{title}</h3>
    {children}
  </div>
);

const Grid = ({ children }) => <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{children}</div>;

const Num = ({ label, value, onChange }) => (
  <label className="block">
    <span className="text-xs font-semibold text-slate-500">{label}</span>
    <input type="number" value={value} onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
      className="w-full rounded-xl border border-slate-200 px-3 py-2 mt-1 text-sm" />
  </label>
);

const Toggle = ({ label, value, onChange }) => (
  <button type="button" onClick={() => onChange(!value)}
    className={`flex items-center justify-between px-3 py-2 rounded-xl border text-sm font-semibold capitalize
      ${value ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-200 text-slate-600"}`}>
    {label}
    <span className={`w-9 h-5 rounded-full relative transition
      ${value ? "bg-emerald-500" : "bg-slate-300"}`}>
      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition
        ${value ? "left-4" : "left-0.5"}`} />
    </span>
  </button>
);