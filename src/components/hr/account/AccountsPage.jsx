import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { accountsAPI } from "../../../services/api";
import { reportCsv } from "./accountReport.mjs";

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const config = {
  invoices: {
    title: "Client invoices",
    fields: [
      ["number", "Invoice number", "text"], ["client", "Client", "text"],
      ["issued_on", "Issue date", "date"], ["due_on", "Due date", "date"],
      ["currency", "Currency (ISO code)", "currency"], ["amount", "Amount", "number"],
    ],
    columns: [["number", "Invoice"], ["client", "Client"], ["issued_on", "Issued"],
      ["due_on", "Due"], ["amount", "Total"], ["paid", "Paid"], ["balance", "Balance"], ["status", "Status"]],
    load: accountsAPI.invoices, create: accountsAPI.createInvoice,
  },
  expenses: {
    title: "Expenses",
    fields: [
      ["description", "Description", "text"], ["vendor", "Vendor", "text"],
      ["incurred_on", "Date", "date"], ["currency", "Currency (ISO code)", "currency"],
      ["amount", "Amount", "number"], ["status", "Status", "status"],
    ],
    columns: [["description", "Description"], ["vendor", "Vendor"], ["incurred_on", "Date"],
      ["amount", "Amount"], ["status", "Status"]],
    load: accountsAPI.expenses, create: accountsAPI.createExpense,
  },
  payments: {
    title: "Client payments",
    fields: [
      ["invoice_id", "Invoice", "invoice"], ["paid_on", "Date", "date"],
      ["amount", "Amount", "number"], ["method", "Payment method", "text"],
      ["reference", "Reference (optional)", "optional"],
    ],
    columns: [["invoice_number", "Invoice"], ["client", "Client"], ["paid_on", "Date"],
      ["amount", "Amount"], ["method", "Method"], ["reference", "Reference"]],
    load: accountsAPI.payments, create: accountsAPI.createPayment,
  },
};

export default function AccountsPage({ kind, report = false }) {
  const spec = config[kind];
  const [rows, setRows] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [result, invoiceResult] = await Promise.all([
        spec.load(), kind === "payments" && !report ? accountsAPI.invoices() : Promise.resolve(null),
      ]);
      setRows(result.data.items);
      setInvoices(invoiceResult?.data.items || []);
    } catch (e) {
      setError(e?.response?.data?.detail || "Unable to load records.");
      setRows([]);
      setInvoices([]);
    } finally { setLoading(false); }
  }, [kind, report, spec]);

  useEffect(() => { load(); }, [load]);

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const data = Object.fromEntries(spec.fields.map(([key, , type]) => [
      key, form[key] ?? (type === "date" ? today() : type === "currency" ? "INR" : type === "status" ? "pending" : ""),
    ]));
    try {
      await spec.create(data);
      setForm({});
      setNotice("Record saved.");
      await load();
    } catch (e) {
      setError(e?.response?.data?.detail || "Unable to save record.");
    } finally { setSaving(false); }
  };

  const dateField = kind === "invoices" ? "issued_on" : kind === "expenses" ? "incurred_on" : "paid_on";
  const filtered = rows.filter((row) => (!from || row[dateField] >= from) && (!to || row[dateField] <= to));
  const invalidRange = !!from && !!to && from > to;
  const exportReport = () => {
    const columns = [...spec.columns];
    if (!columns.some(([key]) => key === "currency")) columns.push(["currency", "Currency"]);
    const url = URL.createObjectURL(new Blob([reportCsv(columns, filtered)], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${kind}-report.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return <main className="mx-auto max-w-[1500px] p-4">
    <h1 className="text-2xl font-bold">{report ? `${spec.title} report` : spec.title}</h1>
    <p className="mt-1 text-sm text-slate-500">Company accounting records, separate from your subscription billing.</p>
    <p className="mt-1 text-sm text-slate-500">
      {kind === "invoices" ? "Record client invoices and view their paid and outstanding amounts." :
        kind === "expenses" ? "Record and review company expenses and their status." :
          "Record payments received against client invoices. No payment is processed here."}
      {report && " Filter by date and export the displayed records to CSV."}
    </p>
    {error && <div role="alert" className="mt-4 rounded bg-red-50 p-3 text-red-700">
      {String(error)}{" "}<button type="button" onClick={load} disabled={loading || saving} className="underline disabled:opacity-50">Reload records</button>
    </div>}
    {notice && <p role="status" className="mt-4 rounded bg-green-50 p-3 text-green-700">{notice}</p>}
    {report && <div className="mt-4 flex flex-wrap gap-3">
      <label className="text-sm">From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="rounded border p-2" /></label>
      <label className="text-sm">To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="rounded border p-2" /></label>
      <button type="button" disabled={loading || !!error || invalidRange || !filtered.length} onClick={exportReport} className="rounded border px-3 py-2 text-sm disabled:opacity-50">Export CSV</button>
    </div>}
    {invalidRange && <p role="alert" className="mt-2 text-sm text-red-700">The end date must not precede the start date.</p>}
    {report && kind === "invoices" && <p className="mt-2 text-xs text-slate-500">The date filter uses invoice issue dates; balances include all recorded payments.</p>}
    {!report && <form onSubmit={submit} className="my-5 grid gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-3">
      {spec.fields.map(([key, label, type]) => <label key={key} className="text-sm font-medium">
        {label}
        {type === "status" ? <select className="mt-1 w-full rounded border p-2" value={form[key] ?? "pending"} onChange={(e) => setForm({ ...form, [key]: e.target.value })}>
          {["pending", "approved", "rejected", "paid"].map((s) => <option key={s}>{s}</option>)}
        </select> : type === "invoice" ? <select required className="mt-1 w-full rounded border p-2" value={form[key] ?? ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })}>
          <option value="">Select an invoice</option>{invoices.filter((i) => Number(i.balance) > 0).map((i) =>
            <option key={i.id} value={i.id}>{i.number} — {i.client} ({i.currency} {i.balance} due)</option>)}
        </select> : <input required={type !== "optional"} type={type === "number" || type === "date" ? type : "text"}
          min={type === "number" ? "0.01" : undefined} step={type === "number" ? "0.01" : undefined}
          maxLength={type === "currency" ? 3 : undefined} pattern={type === "currency" ? "[A-Z]{3}" : undefined}
          value={form[key] ?? (type === "date" ? today() : type === "currency" ? "INR" : "")}
          onChange={(e) => setForm({ ...form, [key]: type === "currency" ? e.target.value.toUpperCase() : e.target.value })}
          className="mt-1 w-full rounded border p-2" />}
      </label>)}
      <div className="flex items-end"><button disabled={saving || loading} className="rounded bg-orange-700 px-4 py-2 text-white disabled:opacity-50">{saving ? "Saving…" : "Add record"}</button></div>
    </form>}
    {loading ? <p className="mt-5">Loading…</p> : <div className="mt-5 overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
      <table className="w-full text-left text-sm"><thead><tr>{spec.columns.map(([, label]) =>
        <th key={label} className="whitespace-nowrap p-3">{label}</th>)}</tr></thead>
        <tbody>{filtered.map((row) => <tr key={row.id} className="border-t">{spec.columns.map(([key]) =>
          <td key={key} className="whitespace-nowrap p-3">{["amount", "paid", "balance"].includes(key) ? `${row.currency} ${row[key]}` : row[key] || "—"}</td>)}</tr>)}</tbody>
      </table>{!filtered.length && !error && <p className="p-5 text-sm text-slate-500">No matching records.</p>}
    </div>}
  </main>;
}

AccountsPage.propTypes = { kind: PropTypes.oneOf(["invoices", "expenses", "payments"]).isRequired, report: PropTypes.bool };
