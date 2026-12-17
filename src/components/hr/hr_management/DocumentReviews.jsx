import { useCallback, useEffect, useState } from "react";
import { documentsAPI } from "../../../services/api";

const SIZE = 20;

export default function DocumentReviews() {
  const [filter, setFilter] = useState("pending");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ data: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);
  const [selected, setSelected] = useState(null);
  const [comment, setComment] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await documentsAPI.reviewQueue({ status: filter || undefined, page, size: SIZE });
      setData(response.data);
    } catch (err) {
      console.error("Could not load document reviews:", err);
      setError("Could not load documents. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [filter, page]);

  useEffect(() => { load(); }, [load]);

  const download = async (item) => {
    setBusy(item.id);
    setError("");
    try {
      const response = await documentsAPI.reviewFile(item.id);
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = item.fileName || "document";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Could not download document:", err);
      setError("Could not download the document. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    if (selected.status === "rejected" && !comment.trim()) {
      setError("Enter a reason for rejection.");
      return;
    }
    setBusy(selected.id);
    setError("");
    try {
      await documentsAPI.review(selected.id, { status: selected.status, version: selected.version, comment: comment.trim() || null });
      setSelected(null);
      setComment("");
      await load();
    } catch (err) {
      console.error("Could not save document review:", err);
      setError(err.response?.status === 409 ? "This document changed. Refresh the list and review the current file." : "Could not save the review. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-xl font-bold">Document verification</h1><p className="text-sm text-slate-600">Review uploaded documents from employees in your company.</p></div>
        <label className="text-sm font-semibold">Status <select className="ml-2 rounded-lg border p-2" value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }}>
          <option value="pending">Pending</option><option value="verified">Verified</option><option value="rejected">Rejected</option><option value="">All</option>
        </select></label>
      </div>
      {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {loading ? <p role="status">Loading documents...</p> : (
        <>
          <p className="text-sm text-slate-600">{data.total} documents</p>
          {data.data.length === 0 && <p className="rounded-lg bg-white p-5">No documents found.</p>}
          {data.data.map((item) => (
            <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap justify-between gap-3">
                <div className="min-w-0"><h2 className="font-semibold">{item.employee_name} ({item.employee_id})</h2>
                  <p className="text-sm text-slate-600">{item.id_type.replace(/_/g, " ")} · <span className="break-all">{item.fileName}</span></p>
                  <p className="mt-1 text-sm capitalize">Status: {item.review_status}</p>
                  {item.review_comment && <p className="mt-1 break-words text-sm text-slate-600">{item.review_comment}</p>}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={busy !== null} onClick={() => download(item)} className="rounded-lg border px-3 py-2 text-sm">Download</button>
                  <button type="button" disabled={busy !== null} onClick={() => { setSelected({ id: item.id, version: item.version, status: "verified" }); setComment(""); setError(""); }} className="rounded-lg bg-emerald-700 px-3 py-2 text-sm text-white">Verify</button>
                  <button type="button" disabled={busy !== null} onClick={() => { setSelected({ id: item.id, version: item.version, status: "rejected" }); setComment(""); setError(""); }} className="rounded-lg bg-rose-700 px-3 py-2 text-sm text-white">Reject</button>
                </div>
              </div>
            </article>
          ))}
          <div className="flex items-center justify-between"><button disabled={page === 1} onClick={() => setPage((n) => n - 1)} className="rounded border px-3 py-2 disabled:opacity-40">Previous</button><span>Page {page}</span><button disabled={page * SIZE >= data.total} onClick={() => setPage((n) => n + 1)} className="rounded border px-3 py-2 disabled:opacity-40">Next</button></div>
        </>
      )}
      {selected && (
        <form onSubmit={submit} className="rounded-xl border border-slate-300 bg-white p-4">
          <label className="block text-sm font-semibold">{selected.status === "rejected" ? "Reason for rejection (required)" : "Verification note (optional)"}
            <textarea maxLength={500} required={selected.status === "rejected"} value={comment} onChange={(event) => setComment(event.target.value)} className="mt-2 block w-full rounded-lg border p-2" />
          </label>
          <div className="mt-3 flex gap-2"><button disabled={busy !== null} type="submit" className="rounded-lg bg-primary px-4 py-2 text-white">Confirm {selected.status === "verified" ? "verification" : "rejection"}</button><button type="button" disabled={busy !== null} onClick={() => setSelected(null)} className="rounded-lg border px-4 py-2">Cancel</button><button type="button" disabled={busy !== null} onClick={() => { setSelected(null); load(); }} className="rounded-lg border px-4 py-2">Refresh list</button></div>
        </form>
      )}
    </section>
  );
}
