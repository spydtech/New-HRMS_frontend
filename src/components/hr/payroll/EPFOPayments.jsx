import { useEffect, useState } from "react";
import { payrollAPI } from "../../../services/api";

const blank = { wage_month: "", challan_reference: "", filing_reference: "", amount: "", paid_on: "" };

export default function EPFOPayments() {
  const [form, setForm] = useState(blank);
  const [records, setRecords] = useState([]);
  const [voidId, setVoidId] = useState(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = async () => {
    const { data } = await payrollAPI.listEpfoPayments();
    if (!Array.isArray(data)) throw new Error("Invalid payment record response.");
    setRecords(data);
  };
  useEffect(() => {
    load().catch(() => setError("Unable to load payment records. The backend and database must be upgraded first."));
  }, []);

  const refreshAfterSave = async () => {
    try {
      await load();
    } catch {
      setError("The change was saved, but payment records could not be reloaded.");
    }
  };
  const message = (err, fallback) => typeof err.response?.data?.detail === "string" ? err.response.data.detail : fallback;

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      await payrollAPI.createEpfoPayment({
        ...form, wage_month: `${form.wage_month}-01`,
        filing_reference: form.filing_reference.trim() || null,
      });
      setForm(blank);
      setNotice("Payment record saved. This is not verification by EPFO.");
      await refreshAfterSave();
    } catch (err) {
      setError(message(err, "Unable to save payment record."));
    } finally { setBusy(false); }
  };
  const voidRecord = async (event) => {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      await payrollAPI.voidEpfoPayment(voidId, { reason });
      setVoidId(null); setReason("");
      setNotice("Payment record voided. This does not reverse a payment.");
      await refreshAfterSave();
    } catch (err) {
      setError(message(err, "Unable to void payment record."));
    } finally { setBusy(false); }
  };

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">EPFO payment records</h2>
        <p className="mt-1 text-sm text-slate-600">
          Manually record challan payments. Records are not verified with EPFO and do not submit a filing or payment.
          Void an incorrect record before entering a correction; voiding does not reverse the payment.
        </p>
      </div>
      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p>}
      <form onSubmit={submit}>
        <fieldset disabled={busy} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["wage_month", "Wage month", "month", true],
              ["challan_reference", "Challan reference", "text", true],
              ["filing_reference", "Filing reference (optional)", "text", false],
              ["amount", "Amount paid (₹)", "number", true],
              ["paid_on", "Payment date", "date", true],
            ].map(([key, label, type, required]) => (
              <label key={key} className="text-sm font-medium text-slate-700">
                {label}
                <input required={required} type={type} value={form[key]}
                  maxLength={type === "text" ? 120 : undefined}
                  min={type === "number" ? "0.01" : undefined}
                  step={type === "number" ? "0.01" : undefined}
                  onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
              </label>
            ))}
          </div>
          <button type="submit"
            className="rounded-xl bg-[var(--primary,#E65F2B)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {busy ? "Saving..." : "Record payment"}
          </button>
        </fieldset>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-slate-500">
            <tr><th className="p-2">Wage month</th><th className="p-2">Challan</th><th className="p-2">Filing</th>
              <th className="p-2">Amount (₹)</th><th className="p-2">Paid on</th><th className="p-2">Status</th>
              <th className="p-2">Action</th></tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-t border-slate-100">
                <td className="p-2">{record.wage_month.slice(0, 7)}</td>
                <td className="p-2">{record.challan_reference}</td><td className="p-2">{record.filing_reference || "—"}</td>
                <td className="p-2">{record.amount}</td><td className="p-2">{record.paid_on}</td>
                <td className="p-2">{record.status}{record.void_reason && <span className="block text-xs">{record.void_reason}</span>}</td>
                <td className="p-2">{record.status === "Recorded" && (
                  <button type="button" disabled={busy} onClick={() => { setVoidId(record.id); setReason(""); }}
                    className="text-rose-700 underline disabled:opacity-50">Void record</button>
                )}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {voidId !== null && (
        <form onSubmit={voidRecord} className="space-y-3 rounded-xl bg-amber-50 p-4">
          <label className="block text-sm font-medium text-slate-700">
            Reason for voiding record #{voidId}
            <input required minLength={5} maxLength={500} value={reason} disabled={busy}
              onChange={(event) => setReason(event.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </label>
          <div className="flex gap-3">
            <button type="submit" disabled={busy} className="rounded-xl bg-rose-700 px-4 py-2 text-sm text-white">Confirm void</button>
            <button type="button" disabled={busy} onClick={() => { setVoidId(null); setReason(""); }}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm">Cancel</button>
          </div>
        </form>
      )}
    </section>
  );
}
