import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { appreciationAPI } from "../../services/api";

const errMsg = (e) => e?.response?.data?.detail || e?.message || "Something went wrong";
const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white";
const HR = ["super_admin", "company_admin", "admin", "hr", "hr_admin"];
const GIVERS = [...HR, "manager"];
const EMPTY = { recipient_id: "", title: "Appreciation", message: "", is_employee_of_month: false };

export default function AppreciationCenter() {
  const role = String(useSelector((s) => s.auth?.user?.role || "")).toLowerCase();
  const isHr = HR.includes(role);
  const canGive = GIVERS.includes(role);
  const [feed, setFeed] = useState([]);
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const [f, p] = await Promise.all([
        appreciationAPI.feed(),
        canGive ? appreciationAPI.people() : Promise.resolve({ data: [] }),
      ]);
      setFeed(Array.isArray(f.data) ? f.data : []);
      setPeople(Array.isArray(p.data) ? p.data : []);
      setError("");
    } catch (e) {
      setError(errMsg(e));
    }
  }, [canGive]);

  useEffect(() => { load(); }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await appreciationAPI.give({ ...form, recipient_id: Number(form.recipient_id) });
      setForm(EMPTY);
      await load();
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    try {
      await appreciationAPI.remove(id);
      await load();
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <div className="space-y-4 p-4 sm:p-6">
      <h1 className="text-xl font-semibold text-slate-900">Employee appreciation</h1>
      {error && <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

      {canGive && <form onSubmit={submit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <select className={input} required value={form.recipient_id} onChange={(e) => setForm({ ...form, recipient_id: e.target.value })}>
            <option value="">Select employee</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <input className={input} placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <textarea className={input} rows={3} required minLength={2} placeholder="Write your appreciation"
          value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        {isHr && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.is_employee_of_month}
              onChange={(e) => setForm({ ...form, is_employee_of_month: e.target.checked })} />
            Award Employee of the Month
          </label>
        )}
        <button disabled={busy} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
          Send appreciation
        </button>
      </form>}

      <div className="space-y-2">
        {feed.length === 0 && <div className="rounded-xl border border-dashed p-6 text-center text-sm text-slate-500">No appreciations yet.</div>}
        {feed.map((a) => (
          <div key={a.id} className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="font-medium text-slate-900">
                {a.is_employee_of_month ? "🏆 " : "🌟 "}{a.recipient_name} · {a.title}
              </div>
              {isHr && <button onClick={() => remove(a.id)} className="text-xs text-red-600">Delete</button>}
            </div>
            <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{a.message}</p>
            <div className="mt-1 text-xs text-slate-500">
              From {a.given_by_name} · {a.month}{a.is_employee_of_month ? " · Employee of the Month" : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
