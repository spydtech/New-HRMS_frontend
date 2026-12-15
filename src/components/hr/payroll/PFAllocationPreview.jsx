import { useEffect, useState } from "react";
import { payrollAPI } from "../../../services/api";

const initialForm = {
  period_start: "", period_end: "", rule_effective_from: "", rule_effective_to: "",
  pf_wages: "", eps_wages: "", employee_rate: "", employer_rate: "", eps_rate: "",
  eps_applicable: "",
};

const fields = [
  ["period_start", "Period start", "date"],
  ["period_end", "Period end", "date"],
  ["rule_effective_from", "Rule effective from", "date"],
  ["rule_effective_to", "Rule effective through", "date"],
  ["pf_wages", "PF wages (₹)", "number"],
  ["employee_rate", "Employee PF rate (%)", "number"],
  ["employer_rate", "Employer contribution rate (%)", "number"],
];
const epsFields = [
  ["eps_wages", "EPS wages (₹)", "number"],
  ["eps_rate", "EPS rate (%)", "number"],
];

export default function PFAllocationPreview() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [rules, setRules] = useState([]);
  const [ruleId, setRuleId] = useState("");
  const [ruleError, setRuleError] = useState("");

  const loadRules = async () => {
    try {
      const { data } = await payrollAPI.listPfRules();
      if (!Array.isArray(data)) throw new Error("Invalid PF rules response.");
      setRules(data);
      setRuleError("");
    } catch {
      setRuleError("Unable to load saved rules. Manual preview remains available.");
    }
  };
  useEffect(() => { loadRules(); }, []);

  const change = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setResult(null);
    setError("");
  };

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setResult(null);
    setError("");
    try {
      const payload = {
        period_start: form.period_start,
        period_end: form.period_end,
        pf_wages: form.pf_wages,
        eps_applicable: form.eps_applicable === "yes",
        eps_wages: form.eps_applicable === "yes" ? form.eps_wages : "0",
      };
      const { data } = ruleId
        ? await payrollAPI.previewPfRule(ruleId, payload)
        : await payrollAPI.previewPfAllocation({
          ...payload,
          rule_effective_from: form.rule_effective_from, rule_effective_to: form.rule_effective_to,
          employee_rate: form.employee_rate, employer_rate: form.employer_rate,
          eps_rate: form.eps_applicable === "yes" ? form.eps_rate : "0",
        });
      setResult(data);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Unable to calculate PF allocation.");
    } finally {
      setBusy(false);
    }
  };

  const formatMoney = (value) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR",
  }).format(Number(value));

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">PF / EPS allocation preview</h2>
        <p className="mt-1 text-sm text-slate-600">
          Enter verified wages, membership and rates for one rule period. Split periods when rules change.
          This estimate is not saved, does not update payroll, and is not an ECR or EPFO filing.
        </p>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <fieldset disabled={busy} className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <label className="block text-sm font-medium text-slate-700">
            Rate source
            <select value={ruleId} onChange={(event) => {
              setRuleId(event.target.value); setResult(null); setError("");
            }} className="mt-1 block rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <option value="">Enter rates manually</option>
              {rules.map((rule) => (
                <option key={rule.id} value={rule.id}>{rule.effective_from} to {rule.effective_to}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={loadRules} className="rounded-xl border border-slate-300 px-3 py-2 text-sm">
            Reload rules
          </button>
        </div>
        {ruleError && <p role="alert" className="text-sm text-amber-700">{ruleError}</p>}
        <label className="block text-sm font-medium text-slate-700">
          EPS membership
          <select required value={form.eps_applicable} onChange={(event) => change("eps_applicable", event.target.value)}
            className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2 text-sm sm:w-64">
            <option value="">Select membership</option>
            <option value="yes">EPS applies</option>
            <option value="no">EPS does not apply</option>
          </select>
        </label>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ...fields.filter(([key]) => !ruleId || ["period_start", "period_end", "pf_wages"].includes(key)),
            ...(form.eps_applicable === "yes" ? epsFields.filter(([key]) => !ruleId || key === "eps_wages") : []),
          ].map(([key, label, type]) => (
            <label key={key} className="text-sm font-medium text-slate-700">
              {label}
              <input required type={type} value={form[key]}
                min={type === "number" ? "0" : undefined}
                max={key.endsWith("_rate") ? "100" : undefined}
                step={type === "number" ? "0.01" : undefined}
                onChange={(event) => change(key, event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            </label>
          ))}
        </div>
        <button type="submit" disabled={busy}
          className="rounded-xl bg-[var(--primary,#E65F2B)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
          {busy ? "Calculating..." : "Calculate preview"}
        </button>
        </fieldset>
      </form>
      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {result && (
        <div role="status" className="grid gap-2 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <p>Employee PF: <strong>{formatMoney(result.employee_pf)}</strong></p>
          <p>Employer total: <strong>{formatMoney(result.employer_total)}</strong></p>
          <p>Employer EPF: <strong>{formatMoney(result.employer_epf)}</strong></p>
          <p>Employer EPS: <strong>{formatMoney(result.employer_eps)}</strong></p>
        </div>
      )}
    </section>
  );
}
