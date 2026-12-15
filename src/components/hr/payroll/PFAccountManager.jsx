import { useEffect, useState } from "react";
import { payrollAPI } from "../../../services/api";

const money = (value) =>
  value == null || value === "" || !Number.isFinite(Number(value))
    ? "Unavailable"
    : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(value));

const errorText = (err, fallback) => {
  const detail = err.response?.data?.detail;
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join(", ");
  return detail || err.message || fallback;
};

const emptyForm = { uan: "", pf_account_number: "", opening_balance: "0", opening_balance_as_of: "" };

export default function PFAccountManager() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    return payrollAPI.listPfAccounts()
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error("Invalid PF account response.");
        setRows(data);
        setError("");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load().catch((err) => setError(errorText(err, "Unable to load PF accounts."))); }, []);

  const select = (id) => {
    setSelectedId(id);
    setNotice("");
    const row = rows.find((r) => String(r.user_id) === String(id));
    setForm(row ? {
      uan: row.uan || "",
      pf_account_number: row.pf_account_number || "",
      opening_balance: String(row.opening_balance ?? 0),
      opening_balance_as_of: row.opening_balance_as_of || "",
    } : emptyForm);
  };

  const save = async (event) => {
    event.preventDefault();
    if (!selectedId) return;
    if (form.uan && !/^\d{12}$/.test(form.uan.trim())) {
      setError("UAN must be exactly 12 digits.");
      return;
    }
    const balance = Number(form.opening_balance || 0);
    if (!Number.isFinite(balance) || balance < 0) {
      setError("Opening balance must be zero or a positive number.");
      return;
    }
    if (balance > 0 && !form.opening_balance_as_of) {
      setError("Enter the as-of date for the opening balance.");
      return;
    }
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await payrollAPI.savePfAccount(selectedId, {
        uan: form.uan.trim() || null,
        pf_account_number: form.pf_account_number.trim() || null,
        opening_balance: balance,
        opening_balance_as_of: form.opening_balance_as_of || null,
      });
      await load();
      setNotice("PF details saved.");
    } catch (err) {
      setError(errorText(err, "Unable to save PF details."));
    } finally {
      setSaving(false);
    }
  };

  const input = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm";

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">PF &amp; UAN accounts</h2>
        <p className="mt-1 text-sm text-slate-600">
          UAN and PF account number appear on payslips. The estimate adds finalized payroll contributions
          for periods after the opening balance date. Employer contributions include EPS where applicable;
          this is not an EPFO balance or proof of deposit.
        </p>
      </div>

      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p>}

      <form onSubmit={save} className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Employee
          <select value={selectedId} onChange={(e) => select(e.target.value)} disabled={loading} className={`${input} mt-1`}>
            <option value="">{loading ? "Loading employees..." : "Select an employee"}</option>
            {rows.map((r) => (
              <option key={r.user_id} value={r.user_id}>
                {r.name} {r.employee_id ? `(${r.employee_id})` : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          UAN (12 digits)
          <input className={`${input} mt-1`} inputMode="numeric" maxLength={12} value={form.uan}
            onChange={(e) => setForm({ ...form, uan: e.target.value.replace(/\D/g, "") })} disabled={!selectedId} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          PF account number
          <input className={`${input} mt-1`} maxLength={40} value={form.pf_account_number}
            onChange={(e) => setForm({ ...form, pf_account_number: e.target.value })} disabled={!selectedId} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Opening PF balance (₹)
          <input className={`${input} mt-1`} type="number" min="0" step="0.01" value={form.opening_balance}
            onChange={(e) => setForm({ ...form, opening_balance: e.target.value })} disabled={!selectedId} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Balance as of
          <input className={`${input} mt-1`} type="date" value={form.opening_balance_as_of}
            onChange={(e) => setForm({ ...form, opening_balance_as_of: e.target.value })} disabled={!selectedId} />
        </label>
        <div className="sm:col-span-2">
          <button type="submit" disabled={!selectedId || saving}
            className="rounded-xl bg-[var(--primary,#E65F2B)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {saving ? "Saving..." : "Save PF details"}
          </button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              <th className="p-2">Employee</th><th className="p-2">UAN</th><th className="p-2">PF A/C</th>
              <th className="p-2">Opening</th><th className="p-2">Employee PF after opening</th>
              <th className="p-2">Employer contribution after opening (includes EPS)</th><th className="p-2">Estimated combined total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.user_id} className="cursor-pointer border-t border-slate-100 hover:bg-slate-50"
                onClick={() => select(String(r.user_id))}>
                <td className="p-2">{r.name}{r.employee_id ? ` (${r.employee_id})` : ""}</td>
                <td className="p-2">{r.uan || "—"}</td>
                <td className="p-2">{r.pf_account_number || "—"}</td>
                <td className="p-2">{money(r.opening_balance)}</td>
                <td className="p-2">{money(r.employee_contribution)}</td>
                <td className="p-2">{money(r.employer_contribution)}</td>
                <td className="p-2 font-semibold">{money(r.total_balance)}{r.balance_warning && <span className="block text-xs font-normal text-amber-700">{r.balance_warning}</span>}</td>
              </tr>
            ))}
            {!loading && rows.length === 0 && (
              <tr><td className="p-2 text-slate-500" colSpan={7}>No employees found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
