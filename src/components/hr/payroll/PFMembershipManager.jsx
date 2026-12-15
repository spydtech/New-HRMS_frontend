import { useEffect, useState } from "react";
import { payrollAPI } from "../../../services/api";

const blank = { user_id: "", effective_from: "", effective_to: "", pf_applicable: "", eps_applicable: "" };

export default function PFMembershipManager() {
  const [form, setForm] = useState(blank);
  const [employees, setEmployees] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = async () => {
    const [accounts, saved] = await Promise.all([payrollAPI.listPfAccounts(), payrollAPI.listPfMemberships()]);
    if (!Array.isArray(accounts.data) || !Array.isArray(saved.data)) throw new Error("Invalid membership response.");
    setEmployees(accounts.data);
    setMemberships(saved.data);
  };
  useEffect(() => {
    load().catch(() => setError("Unable to load PF memberships. The backend and database must be upgraded first."));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      await payrollAPI.createPfMembership({
        ...form, user_id: Number(form.user_id),
        pf_applicable: form.pf_applicable === "yes", eps_applicable: form.eps_applicable === "yes",
      });
      setForm(blank);
      setNotice("Membership saved.");
      try { await load(); } catch { setError("Membership saved, but the list could not be reloaded."); }
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Unable to save membership.");
    } finally { setBusy(false); }
  };

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Employee PF and EPS membership</h2>
        <p className="mt-1 text-sm text-slate-600">
          Enter verified membership for the whole payroll period. Saved periods cannot overlap and cannot currently be edited.
          A valid UAN is required for PF-applicable employees when using saved rules in payroll.
        </p>
      </div>
      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p>}
      <form onSubmit={submit}>
        <fieldset disabled={busy} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="text-sm font-medium text-slate-700">Employee
              <select required value={form.user_id} onChange={(event) => setForm({ ...form, user_id: event.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                <option value="">Select employee</option>
                {employees.map((employee) => <option key={employee.user_id} value={employee.user_id}>
                  {employee.name} {employee.employee_id ? `(${employee.employee_id})` : ""}
                </option>)}
              </select>
            </label>
            {["effective_from", "effective_to"].map((key) => (
              <label key={key} className="text-sm font-medium text-slate-700">
                {key === "effective_from" ? "Effective from" : "Effective through"}
                <input required type="date" value={form[key]}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
              </label>
            ))}
            {["pf_applicable", "eps_applicable"].map((key) => (
              <label key={key} className="text-sm font-medium text-slate-700">
                {key === "pf_applicable" ? "PF applicable" : "EPS applicable"}
                <select required value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                  <option value="">Select</option><option value="yes">Yes</option><option value="no">No</option>
                </select>
              </label>
            ))}
          </div>
          <button type="submit" className="rounded-xl bg-[var(--primary,#E65F2B)] px-4 py-2 text-sm font-semibold text-white">
            {busy ? "Saving..." : "Save membership"}
          </button>
        </fieldset>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-slate-500"><tr><th className="p-2">Employee</th><th className="p-2">From</th>
            <th className="p-2">Through</th><th className="p-2">PF</th><th className="p-2">EPS</th></tr></thead>
          <tbody>{memberships.map((item) => (
            <tr key={item.id} className="border-t border-slate-100">
              <td className="p-2">{employees.find((employee) => employee.user_id === item.user_id)?.name || `#${item.user_id}`}</td>
              <td className="p-2">{item.effective_from}</td><td className="p-2">{item.effective_to}</td>
              <td className="p-2">{item.pf_applicable ? "Yes" : "No"}</td><td className="p-2">{item.eps_applicable ? "Yes" : "No"}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
