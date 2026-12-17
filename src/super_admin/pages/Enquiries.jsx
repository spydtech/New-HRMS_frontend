import { useEffect, useState } from "react";
import { platformAPI } from "../../services/api";

const PAGE_SIZE = 20;

export default function Enquiries() {
  const [kind, setKind] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ data: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    platformAPI.getEnquiries({ kind: kind || undefined, page, size: PAGE_SIZE })
      .then(({ data }) => { if (active) setResult(data); })
      .catch((err) => {
        console.error("Could not load website enquiries:", err);
        if (active) setError("Could not load enquiries. Please try again.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [kind, page, refresh]);

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Website enquiries</h1>
          <p className="mt-1 text-sm text-slate-600">Customer, contact and investor messages from the landing page.</p>
        </div>
        <label className="text-sm font-medium text-slate-700">
          Type
          <select value={kind} onChange={(event) => { setKind(event.target.value); setPage(1); }} className="ml-2 rounded-lg border border-slate-300 bg-white px-3 py-2">
            <option value="">All enquiries</option>
            <option value="customer">Customer / Talk to us</option>
            <option value="investor">Investor</option>
          </select>
        </label>
      </header>
      {error && <div role="alert" className="rounded-xl bg-rose-50 p-4 text-rose-700">{error} <button type="button" className="font-semibold underline" onClick={() => setRefresh((n) => n + 1)}>Retry</button></div>}
      {loading ? <p role="status" className="text-slate-600">Loading enquiries...</p> : !error && (
        <>
          <p className="text-sm text-slate-600">{result.total} enquiries</p>
          {result.data.length === 0 ? <p className="rounded-xl bg-white p-6 text-slate-600">No enquiries found.</p> : (
            <div className="space-y-4">
              {result.data.map((item) => (
                <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="break-words font-semibold text-slate-900">{item.name}</h2>
                      <a className="break-all text-sm text-indigo-700 underline" href={`mailto:${encodeURIComponent(item.email)}`}>{item.email}</a>
                      {item.company && <p className="mt-1 break-words text-sm text-slate-600">{item.company}</p>}
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <span className="rounded-full bg-indigo-50 px-2 py-1 font-semibold text-indigo-700">{item.kind === "investor" ? "Investor" : "Customer / Talk to us"}</span>
                      <p className="mt-2">{new Date(item.created_at).toLocaleString()}</p>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">{item.message}</p>
                </article>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between gap-3 text-sm">
            <button type="button" disabled={page === 1} onClick={() => setPage((n) => n - 1)} className="rounded-lg border bg-white px-3 py-2 disabled:opacity-40">Previous</button>
            <span>Page {page}</span>
            <button type="button" disabled={page * PAGE_SIZE >= result.total} onClick={() => setPage((n) => n + 1)} className="rounded-lg border bg-white px-3 py-2 disabled:opacity-40">Next</button>
          </div>
        </>
      )}
    </section>
  );
}
