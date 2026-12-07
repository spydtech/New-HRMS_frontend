import { useCallback, useEffect, useState } from "react";
import { supportAPI } from "../../services/api";

const STATUSES = ["open", "in_progress", "resolved", "closed"];
const PRIORITIES = ["low", "medium", "high", "urgent"];
const CATEGORIES = ["service_issue", "billing", "bug", "feature_request", "account", "other"];
const label = (s) => String(s || "").replace(/_/g, " ");
const errMsg = (e) => e?.response?.data?.detail || e?.response?.data?.message || e?.message || "Something went wrong";
const fmt = (v) => (v ? new Date(v).toLocaleString() : "-");

const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white";
const btn = "rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50";
const EMPTY = { subject: "", description: "", category: "service_issue", priority: "medium" };

// eslint-disable-next-line react/prop-types
export default function SupportCenter({ admin = false }) {
  const [tickets, setTickets] = useState([]);
  const [summary, setSummary] = useState(null);
  const [filters, setFilters] = useState({ status: "", priority: "", q: "" });
  const [active, setActive] = useState(null);
  const [reply, setReply] = useState("");
  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
      const res = admin ? await supportAPI.adminTickets(params) : await supportAPI.myTickets(params);
      setTickets(Array.isArray(res.data) ? res.data : []);
      if (admin) setSummary((await supportAPI.adminSummary()).data);
      setError("");
    } catch (e) {
      setError(errMsg(e));
    }
  }, [admin, filters]);

  useEffect(() => { load(); }, [load]);

  const open = async (id) => {
    try {
      setActive((await supportAPI.getTicket(id)).data);
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const run = async (fn) => {
    setBusy(true);
    try {
      await fn();
      setError("");
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  const create = (e) => {
    e.preventDefault();
    run(async () => {
      await supportAPI.createTicket(form);
      setForm(EMPTY);
      setShowForm(false);
      await load();
    });
  };

  const send = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    run(async () => {
      await supportAPI.reply(active.id, reply);
      setReply("");
      await open(active.id);
      await load();
    });
  };

  const update = (data) => run(async () => {
    await supportAPI.adminUpdate(active.id, data);
    await open(active.id);
    await load();
  });

  return (
    <div className="space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold text-slate-900">{admin ? "Support requests" : "Support"}</h1>
        {!admin && <button className={btn} onClick={() => setShowForm((v) => !v)}>{showForm ? "Cancel" : "New ticket"}</button>}
      </div>

      {error && <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

      {admin && summary && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {["total", ...STATUSES].map((s) => (
            <div key={s} className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="text-xs capitalize text-slate-500">{label(s)}</div>
              <div className="text-xl font-semibold">{summary[s] ?? 0}</div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <form onSubmit={create} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
          <input className={input} placeholder="Subject" value={form.subject} required minLength={3}
            onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          <textarea className={input} rows={4} placeholder="Describe the issue" value={form.description} required minLength={5}
            onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select className={input} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{label(c)}</option>)}
            </select>
            <select className={input} value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              {PRIORITIES.map((c) => <option key={c} value={c}>{label(c)}</option>)}
            </select>
          </div>
          <button className={btn} disabled={busy}>Submit ticket</button>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        <input className={`${input} sm:w-64`} placeholder="Search subject" value={filters.q}
          onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
        <select className={`${input} sm:w-40`} value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        {admin && (
          <select className={`${input} sm:w-40`} value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
            <option value="">All priorities</option>
            {PRIORITIES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
          </select>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          {tickets.length === 0 && <div className="rounded-xl border border-dashed p-6 text-center text-sm text-slate-500">No tickets found.</div>}
          {tickets.map((t) => (
            <button key={t.id} onClick={() => open(t.id)}
              className={`w-full rounded-xl border bg-white p-3 text-left hover:border-indigo-400 ${active?.id === t.id ? "border-indigo-500" : "border-slate-200"}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-900">#{t.id} {t.subject}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize">{label(t.status)}</span>
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {admin && <>{t.company_name} · </>}{label(t.category)} · {t.priority} · {t.reply_count} replies · {fmt(t.created_at)}
              </div>
            </button>
          ))}
        </div>

        {active && (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <div className="font-semibold">#{active.id} {active.subject}</div>
              <div className="text-xs text-slate-500">
                {active.company_name} · by {active.created_by_name} · {fmt(active.created_at)}
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{active.description}</p>
            </div>
            {admin && (
              <div className="flex flex-wrap gap-2">
                <select className={`${input} sm:w-40`} value={active.status} onChange={(e) => update({ status: e.target.value })}>
                  {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
                </select>
                <select className={`${input} sm:w-40`} value={active.priority} onChange={(e) => update({ priority: e.target.value })}>
                  {PRIORITIES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
                </select>
              </div>
            )}
            <div className="max-h-72 space-y-2 overflow-y-auto">
              {active.messages?.map((m) => (
                <div key={m.id} className={`rounded-lg p-2 text-sm ${m.is_staff ? "bg-indigo-50" : "bg-slate-50"}`}>
                  <div className="text-xs text-slate-500">{m.author_name}{m.is_staff ? " (Support)" : ""} · {fmt(m.created_at)}</div>
                  <div className="whitespace-pre-wrap">{m.body}</div>
                </div>
              ))}
            </div>
            <form onSubmit={send} className="flex gap-2">
              <input className={input} placeholder="Write a reply" value={reply} onChange={(e) => setReply(e.target.value)} />
              <button className={btn} disabled={busy}>Send</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
