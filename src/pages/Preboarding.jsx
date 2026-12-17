import { useEffect, useRef, useState } from "react";
import { API_URL } from "../services/api";

export default function Preboarding() {
  const token = useRef(window.location.hash.slice(1) || sessionStorage.getItem("preboardingToken") || "");
  const [documents, setDocuments] = useState([]);
  const [category, setCategory] = useState("identity");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const response = await fetch(`${API_URL}/preboarding/documents`, { headers: { "X-Preboarding-Token": token.current }, cache: "no-store" });
    if (!response.ok) throw new Error("This upload link is invalid or has expired. Ask HR for a new link.");
    setDocuments((await response.json()).documents);
  };
  useEffect(() => {
    if (token.current) sessionStorage.setItem("preboardingToken", token.current);
    window.history.replaceState(null, "", window.location.pathname);
    load().catch((err) => setError(err.message));
  }, []);

  const upload = async (event) => {
    event.preventDefault();
    if (!file) return;
    setBusy(true); setError(""); setMessage("");
    try {
      const body = new FormData();
      body.append("category", category); body.append("file", file);
      const response = await fetch(`${API_URL}/preboarding/documents`, { method: "POST", headers: { "X-Preboarding-Token": token.current }, body });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(typeof data.detail === "string" ? data.detail : "Upload failed. Try again.");
      }
      await load();
      setFile(null);
      event.target.reset();
      setMessage("Document uploaded. HR will review it.");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };

  return <main className="mx-auto max-w-2xl space-y-5 p-5">
    <h1 className="text-2xl font-bold">Pre-onboarding documents</h1>
    <p className="text-sm text-slate-600">Upload documents requested by HR. A new upload replaces the previous document in that category and requires a new review. This is document review, not a completed background check.</p>
    {error && <p role="alert" className="rounded bg-rose-50 p-3 text-rose-700">{error}</p>}
    {message && <p role="status" className="rounded bg-emerald-50 p-3 text-emerald-700">{message}</p>}
    <form onSubmit={upload} className="space-y-4 rounded-xl border bg-white p-5">
      <label className="block text-sm font-semibold">Document category<select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full rounded border p-2"><option value="identity">Identity</option><option value="address">Address</option><option value="employment">Employment</option><option value="education">Education</option></select></label>
      <label className="block text-sm font-semibold">File (PDF, PNG or JPEG; max 10 MB)<input type="file" accept=".pdf,.png,.jpg,.jpeg" required onChange={(e) => setFile(e.target.files[0] || null)} className="mt-2 block w-full text-sm" /></label>
      <button disabled={busy || !token.current} className="rounded bg-indigo-700 px-4 py-2 text-white disabled:opacity-50">{busy ? "Uploading..." : "Upload document"}</button>
    </form>
    <div className="space-y-2">{documents.map((doc) => <article key={doc.id} className="rounded border bg-white p-4"><p className="font-semibold capitalize">{doc.category} · {doc.status}</p><p className="break-all text-sm">{doc.file_name}</p>{doc.review_note && <p className="mt-1 text-sm">{doc.review_note}</p>}</article>)}</div>
  </main>;
}
