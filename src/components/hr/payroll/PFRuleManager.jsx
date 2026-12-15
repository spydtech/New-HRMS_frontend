import { useEffect, useState } from "react";
import { payrollAPI } from "../../../services/api";

const blank = {
  effective_from: "", effective_to: "", employee_rate: "", employer_rate: "",
  eps_rate: "", pf_wage_ceiling: "", eps_wage_ceiling: "", pf_on_actual_basic: "",
};
const fields = [
  ["effective_from", "Effective from", "date"],
  ["effective_to", "Effective through", "date"],
  ["employee_rate", "Employee PF rate (%)", "number"],
  ["employer_rate", "Employer contribution rate (%)", "number"],
  ["eps_rate", "EPS rate (%)", "number"],
  ["pf_wage_ceiling", "PF wage ceiling (₹)", "number"],
  ["eps_wage_ceiling", "EPS wage ceiling (₹)", "number"],
];

export default function PFRuleManager() {
  const [form, setForm] = useState(blank);
  const [rules, setRules] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await payrollAPI.listPfRules();
    if (!Array.isArray(data)) throw new Error("Invalid PF rules response.");
    setRules(data);
  };
  useEffect(() => {
    load().catch(() => setError("Unable to load PF rules. The backend and database must be upgraded first."));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await payrollAPI.createPfRule({
        ...form, pf_on_actual_basic: form.pf_on_actual_basic === "yes",
      });
      setForm(blank);
      setNotice("Rule saved. Reload rules in the allocation preview to use it.");
      try {
        await load();
      } catch {
        setError("Rule was saved, but the rule list could not be reloaded.");
      }
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Unable to save PF rule.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Effective-dated PF rules</h2>
        <p className="mt-1 text-sm text-slate-600">
          Enter verified company rules. Dates cannot overlap and saved rules cannot currently be edited or deleted.
          Rules are for the allocation preview only; they do not change payroll calculations.
        </p>
      </div>
      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p>}
      <form onSubmit={submit}>
        <fieldset disabled={busy} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map(([key, label, type]) => (
              <label key={key} className="text-sm font-medium text-slate-700">
                {label}
                <input required type={type} value={form[key]}
                  min={type === "number" ? "0" : undefined}
                  max={key.endsWith("_rate") ? "100" : undefined}
                  step={type === "number" ? "0.01" : undefined}
                  onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
              </label>
            ))}
            <label className="text-sm font-medium text-slate-700">
              PF wage basis
              <select required value={form.pf_on_actual_basic}
                onChange={(event) => setForm((current) => ({ ...current, pf_on_actual_basic: event.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                <option value="">Select wage basis</option>
                <option value="yes">Actual basic</option>
                <option value="no">Apply PF ceiling</option>
              </select>
            </label>
          </div>
          <button type="submit"
            className="rounded-xl bg-[var(--primary,#E65F2B)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {busy ? "Saving..." : "Save rule"}
          </button>
        </fieldset>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-slate-500">
            <tr><th className="p-2">From</th><th className="p-2">Through</th><th className="p-2">Employee %</th>
              <th className="p-2">Employer %</th><th className="p-2">EPS %</th><th className="p-2">PF ceiling</th>
              <th className="p-2">EPS ceiling</th><th className="p-2">Basis</th></tr>
          </thead>
          <tbody>
            {rules.map((rule) => (
              <tr key={rule.id} className="border-t border-slate-100">
                <td className="p-2">{rule.effective_from}</td><td className="p-2">{rule.effective_to}</td>
                <td className="p-2">{rule.employee_rate}</td><td className="p-2">{rule.employer_rate}</td>
                <td className="p-2">{rule.eps_rate}</td><td className="p-2">{rule.pf_wage_ceiling}</td>
                <td className="p-2">{rule.eps_wage_ceiling}</td>
                <td className="p-2">{rule.pf_on_actual_basic ? "Actual basic" : "Ceiling"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
