import { useEffect, useState } from "react";
import { hiringAPI } from "../../../services/api";
import PreboardingReview from "./PreboardingReview";

export default function PreboardingQueue() {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ data: [], has_more: false });
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    hiringAPI.preboardingApplications({ page }).then(({ data }) => { if (active) setResult(data); })
      .catch((err) => { console.error(err); if (active) setError("Could not load applications."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [page]);
  return <section className="space-y-4">
    <h1 className="text-xl font-bold">Pre-onboarding verification</h1>
    <p className="text-sm text-slate-600">Select an application to invite the candidate and review uploaded documents.</p>
    {error && <p role="alert" className="text-rose-700">{error}</p>}
    {loading ? <p role="status">Loading applications...</p> : <div className="space-y-2">{result.data.map((item) => <button key={item.id} type="button" onClick={() => setSelected(item)} className="block w-full rounded border bg-white p-3 text-left"><strong>{item.name}</strong><span className="ml-2 text-sm">{item.job} · {item.stage}</span></button>)}</div>}
    <div className="flex items-center justify-between"><button disabled={page === 1} onClick={() => { setSelected(null); setPage((n) => n - 1); }} className="rounded border px-3 py-2 disabled:opacity-40">Previous</button><span>Page {page}</span><button disabled={!result.has_more} onClick={() => { setSelected(null); setPage((n) => n + 1); }} className="rounded border px-3 py-2 disabled:opacity-40">Next</button></div>
    {selected && <div className="rounded-xl border bg-white p-4"><h2 className="mb-3 font-semibold">{selected.name} · {selected.job}</h2><PreboardingReview key={selected.id} applicationId={selected.id} /></div>}
  </section>;
}
