import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { hiringAPI } from "../../../services/api";

export default function PreboardingReview({ applicationId }) {
  const [documents, setDocuments] = useState([]);
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try { setDocuments((await hiringAPI.preboardingDocuments(applicationId)).data.documents); setError(""); }
    catch (err) { console.error(err); setError("Could not load documents."); }
  }, [applicationId]);
  useEffect(() => { load(); }, [load]);
  const invite = async () => {
    setBusy(true); setError("");
    try {
      const { data } = await hiringAPI.preboardingInvite(applicationId);
      setLink(`${window.location.origin}/preboarding#${data.token}`);
    } catch (err) { console.error(err); setError("Could not generate an upload link."); }
    finally { setBusy(false); }
  };
  const download = async (doc) => {
    setBusy(true); setError("");
    try {
      const response = await hiringAPI.preboardingFile(applicationId, doc.id);
      const url = URL.createObjectURL(response.data);
      const anchor = document.createElement("a");
      anchor.href = url; anchor.download = doc.file_name; document.body.appendChild(anchor); anchor.click(); anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) { console.error(err); setError("Could not download the document."); }
    finally { setBusy(false); }
  };
  const review = async (event) => {
    event.preventDefault();
    if (selected.status === "rejected" && !note.trim()) { setError("Enter a reason for rejection."); return; }
    setBusy(true); setError("");
    try {
      await hiringAPI.preboardingReview(applicationId, selected.doc.id, { status: selected.status, version: selected.doc.version, note: note.trim() || null });
      setSelected(null); setNote(""); await load();
    } catch (err) { console.error(err); setError(err.response?.status === 409 ? "Document changed. Reload and review it again." : "Could not save the review."); }
    finally { setBusy(false); }
  };
  return <section className="space-y-4">
    <h3 className="font-bold">Pre-onboarding document review</h3>
    <p className="text-sm text-slate-600">Generate a seven-day link and send it securely to the candidate. A new link invalidates the previous one. This is not a third-party background check.</p>
    <button type="button" disabled={busy} onClick={invite} className="rounded bg-indigo-700 px-4 py-2 text-sm text-white">Generate upload link</button>
    {link && <label className="block text-sm">Copy and share this private link<input readOnly value={link} onFocus={(event) => event.target.select()} className="mt-1 w-full rounded border p-2 text-xs" /></label>}
    {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
    <button type="button" onClick={load} className="text-sm text-indigo-700 underline">Refresh documents</button>
    {documents.length === 0 && <p className="text-sm text-slate-600">No documents uploaded yet.</p>}
    {documents.map((doc) => <article key={doc.id} className="space-y-2 rounded border bg-white p-3">
      <p className="font-semibold capitalize">{doc.category} · {doc.status}</p><p className="break-all text-sm">{doc.file_name}</p>{doc.review_note && <p className="text-sm">{doc.review_note}</p>}
      <div className="flex flex-wrap gap-2"><button type="button" disabled={busy} onClick={() => download(doc)} className="rounded border px-3 py-1 text-sm">Download</button><button type="button" disabled={busy} onClick={() => { setSelected({ doc, status: "verified" }); setNote(""); }} className="rounded bg-emerald-700 px-3 py-1 text-sm text-white">Verify</button><button type="button" disabled={busy} onClick={() => { setSelected({ doc, status: "rejected" }); setNote(""); }} className="rounded bg-rose-700 px-3 py-1 text-sm text-white">Reject</button></div>
    </article>)}
    {selected && <form onSubmit={review} className="space-y-2 rounded border bg-white p-3"><label className="block text-sm font-semibold">{selected.status === "rejected" ? "Reason (required)" : "Note (optional)"}<textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} required={selected.status === "rejected"} className="mt-1 block w-full rounded border p-2" /></label><div className="flex gap-2"><button disabled={busy} className="rounded bg-indigo-700 px-3 py-2 text-white">Confirm {selected.status}</button><button type="button" onClick={() => setSelected(null)} className="rounded border px-3 py-2">Cancel</button></div></form>}
  </section>;
}

PreboardingReview.propTypes = { applicationId: PropTypes.number.isRequired };
