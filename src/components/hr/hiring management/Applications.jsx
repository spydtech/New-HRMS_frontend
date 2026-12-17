// // import React, { useCallback, useEffect, useMemo, useState } from "react";
// // import {
// //   FaTimes, FaSyncAlt, FaCalendarPlus, FaCheckCircle,
// // } from "react-icons/fa";
// // import { hiringAPI, usersAPI } from "../../../services/api";

// // const STAGES = [
// //   { key: "applied", label: "Applied", color: "bg-slate-100" },
// //   { key: "screening", label: "Screening", color: "bg-amber-50" },
// //   { key: "interview", label: "Interview", color: "bg-blue-50" },
// //   { key: "offer", label: "Offer", color: "bg-purple-50" },
// //   { key: "hired", label: "Hired", color: "bg-emerald-50" },
// //   { key: "rejected", label: "Rejected", color: "bg-red-50" },
// // ];

// // const VALID_TRANSITIONS = {
// //   applied: ["screening", "rejected"],
// //   screening: ["interview", "rejected"],
// //   interview: ["offer", "rejected"],
// //   offer: ["hired", "rejected"],
// //   rejected: ["applied"],
// //   hired: [],
// // };

// // const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString("en-GB") : "—";
// // const fmtTime = (iso) => iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" }) : "—";

// // export default function Applications({ initialJobId }) {
// //   const [apps, setApps] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [search, setSearch] = useState("");
// //   const [selectedApp, setSelectedApp] = useState(null);
// //   const [interviewers, setInterviewers] = useState([]);

// //   const loadApps = useCallback(async ({ silent = false } = {}) => {
// //     if (!silent) setLoading(true);
// //     setError("");
// //     try {
// //       const params = {};
// //       if (initialJobId) params.job_id = initialJobId;
// //       if (search.trim()) params.search = search.trim();
// //       const { data } = await hiringAPI.listApplications(params);
// //       setApps(data || []);
// //     } catch (err) {
// //       if (!silent) setError(err?.response?.data?.detail || "Failed to load applications");
// //     } finally { if (!silent) setLoading(false); }
// //   }, [initialJobId, search]);

// //   useEffect(() => { loadApps(); }, [loadApps]);

// //   useEffect(() => {
// //     (async () => {
// //       try {
// //         const { data } = await usersAPI.list();
// //         setInterviewers((data || []).filter((u) => u.is_active !== false));
// //       } catch { /* ignore */ }
// //     })();
// //   }, []);

// //   const grouped = useMemo(() => {
// //     const map = {};
// //     STAGES.forEach((s) => { map[s.key] = []; });
// //     apps.forEach((a) => { (map[a.stage] || []).push(a); });
// //     return map;
// //   }, [apps]);

// //   const handleStageChange = async (appId, newStage) => {
// //     setError("");
// //     try {
// //       await hiringAPI.updateStage(appId, { stage: newStage });
// //       await loadApps({ silent: true });
// //       if (selectedApp?.id === appId) {
// //         setSelectedApp((prev) => prev ? { ...prev, stage: newStage } : null);
// //       }
// //     } catch (err) {
// //       setError(err?.response?.data?.detail || "Stage change failed");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen p-4 mt-4">
// //       <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
// //         <div>
// //           <h1 className="text-[#0098F1] text-lg font-bold">Applications</h1>
// //           <p className="text-xs text-gray-500">Move candidates through the pipeline</p>
// //         </div>
// //         <div className="flex flex-wrap items-center gap-2">
// //           <input type="text" placeholder="Search name or email..."
// //             value={search} onChange={(e) => setSearch(e.target.value)}
// //             className="border rounded-lg px-3 py-2 text-sm w-56 focus:outline-[#0098F1]" />
// //           <button onClick={() => loadApps()}
// //             className="flex items-center gap-1 text-sm text-[#0098F1] hover:underline">
// //             <FaSyncAlt size={12} /> Refresh
// //           </button>
// //         </div>
// //       </div>

// //       {error && <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>}
// //       {loading && <div className="text-center py-12 text-gray-500">Loading applications…</div>}

// //       {!loading && (
// //         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
// //           {STAGES.map((s) => (
// //             <div key={s.key} className={`${s.color} rounded-lg p-2 min-h-[400px]`}>
// //               <div className="flex items-center justify-between px-2 py-1 mb-2">
// //                 <span className="text-xs font-bold uppercase tracking-wide text-gray-700">{s.label}</span>
// //                 <span className="text-xs bg-white rounded-full px-2 py-0.5 font-semibold text-gray-600">
// //                   {grouped[s.key].length}
// //                 </span>
// //               </div>
// //               <div className="space-y-2">
// //                 {grouped[s.key].map((a) => (
// //                   <button key={a.id} onClick={() => setSelectedApp(a)}
// //                     className="w-full text-left bg-white rounded-md p-2 shadow-sm hover:shadow-md transition">
// //                     <p className="text-xs font-semibold text-gray-900 truncate">{a.candidate.name}</p>
// //                     <p className="text-[10px] text-gray-500 truncate">{a.job_title}</p>
// //                     <p className="text-[10px] text-gray-400 mt-1">Applied {fmtDate(a.applied_at)}</p>
// //                     {a.interview_count > 0 && (
// //                       <p className="text-[10px] text-blue-600 mt-1">{a.interview_count} interview(s)</p>
// //                     )}
// //                     {a.offer_status && (
// //                       <p className={`text-[10px] mt-1 ${a.offer_status === "accepted" ? "text-emerald-600" : "text-purple-600"}`}>
// //                         Offer: {a.offer_status}
// //                       </p>
// //                     )}
// //                   </button>
// //                 ))}
// //                 {grouped[s.key].length === 0 && (
// //                   <p className="text-[10px] text-gray-400 text-center py-3">Empty</p>
// //                 )}
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}

// //       {selectedApp && (
// //         <CandidateDrawer
// //           app={selectedApp}
// //           interviewers={interviewers}
// //           onClose={() => setSelectedApp(null)}
// //           onStageChange={handleStageChange}
// //           onRefresh={() => loadApps({ silent: true })}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// // function CandidateDrawer({ app, interviewers, onClose, onStageChange, onRefresh }) {
// //   const [tab, setTab] = useState("overview");
// //   const [interviews, setInterviews] = useState([]);
// //   const [offers, setOffers] = useState([]);
// //   const [onboarding, setOnboarding] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const loadAll = useCallback(async () => {
// //     setLoading(true); setError("");
// //     try {
// //       const [ivRes, ofRes] = await Promise.all([
// //         hiringAPI.listInterviews(app.id),
// //         hiringAPI.listOffers(app.id),
// //       ]);
// //       setInterviews(ivRes.data || []);
// //       setOffers(ofRes.data || []);
// //       if (app.stage === "hired") {
// //         try {
// //           const ob = await hiringAPI.getOnboarding(app.id);
// //           setOnboarding(ob.data);
// //         } catch { /* ignore */ }
// //       }
// //     } catch (err) {
// //       setError(err?.response?.data?.detail || "Failed to load details");
// //     } finally { setLoading(false); }
// //   }, [app.id, app.stage]);

// //   useEffect(() => { loadAll(); }, [loadAll]);

// //   const nextStages = VALID_TRANSITIONS[app.stage] || [];

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
// //       <div className="bg-white w-full max-w-3xl h-full flex flex-col shadow-2xl">
// //         <div className="px-5 py-3 border-b bg-[#0098F1] text-white flex items-center justify-between">
// //           <div className="min-w-0">
// //             <h2 className="text-base font-bold truncate">{app.candidate.name}</h2>
// //             <p className="text-[11px] text-white/80 truncate">{app.job_title} · {app.stage}</p>
// //           </div>
// //           <button onClick={onClose} className="p-1"><FaTimes /></button>
// //         </div>

// //         <div className="flex border-b">
// //           {["overview", "interviews", "offer", "onboarding"].map((t) => (
// //             <button key={t} onClick={() => setTab(t)}
// //               className={`flex-1 py-2 text-xs font-semibold capitalize ${
// //                 tab === t ? "text-[#0098F1] border-b-2 border-[#0098F1]" : "text-gray-500"
// //               }`}>{t}</button>
// //           ))}
// //         </div>

// //         <div className="flex-1 overflow-y-auto p-5">
// //           {error && <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>}
// //           {loading && <p className="text-gray-500 text-center py-8 text-sm">Loading…</p>}

// //           {!loading && tab === "overview" && (
// //             <OverviewTab app={app} nextStages={nextStages} onStageChange={(s) => onStageChange(app.id, s)} />
// //           )}
// //           {!loading && tab === "interviews" && (
// //             <InterviewsTab app={app} interviews={interviews} interviewers={interviewers} onReload={loadAll} />
// //           )}
// //           {!loading && tab === "offer" && (
// //             <OfferTab app={app} offers={offers} onReload={loadAll} onRefresh={onRefresh} />
// //           )}
// //           {!loading && tab === "onboarding" && (
// //             <OnboardingTab app={app} onboarding={onboarding} onReload={loadAll} />
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // function OverviewTab({ app, nextStages, onStageChange }) {
// //   const c = app.candidate;
// //   return (
// //     <div className="space-y-4 text-sm">
// //       <div className="bg-gray-50 rounded-lg p-3 space-y-1">
// //         <p><span className="text-gray-500">Email:</span> <b>{c.email}</b></p>
// //         <p><span className="text-gray-500">Phone:</span> {c.phone || "—"}</p>
// //         <p><span className="text-gray-500">Current CTC:</span> {c.current_ctc ? `₹${Number(c.current_ctc).toLocaleString()}` : "—"}</p>
// //         <p><span className="text-gray-500">Expected CTC:</span> {c.expected_ctc ? `₹${Number(c.expected_ctc).toLocaleString()}` : "—"}</p>
// //         <p><span className="text-gray-500">Notice:</span> {c.notice_period_days ? `${c.notice_period_days} days` : "—"}</p>
// //         {c.resume_url && <p><a href={c.resume_url} target="_blank" rel="noreferrer" className="text-[#0098F1] underline">View Resume</a></p>}
// //       </div>

// //       <div>
// //         <p className="text-xs font-bold text-gray-700 mb-2">Move to next stage</p>
// //         <div className="flex flex-wrap gap-2">
// //           {nextStages.filter((s) => s !== "rejected").map((s) => (
// //             <button key={s} onClick={() => onStageChange(s)}
// //               className="bg-[#0098F1] text-white text-xs font-semibold px-3 py-1.5 rounded">
// //               Move to {s}
// //             </button>
// //           ))}
// //           {nextStages.includes("rejected") && (
// //             <button onClick={() => onStageChange("rejected")}
// //               className="bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded">
// //               Reject
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // function InterviewsTab({ app, interviews, interviewers, onReload }) {
// //   const [showForm, setShowForm] = useState(false);
// //   const [form, setForm] = useState({
// //     round_name: "Tech Round", interviewer_id: "", scheduled_at: "",
// //     duration_minutes: 45, mode: "video", meeting_link: "", notes: "",
// //   });
// //   const [feedbackFor, setFeedbackFor] = useState(null);
// //   const [error, setError] = useState("");

// //   const handleSchedule = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     try {
// //       await hiringAPI.scheduleInterview(app.id, {
// //         ...form,
// //         interviewer_id: form.interviewer_id ? Number(form.interviewer_id) : null,
// //         duration_minutes: Number(form.duration_minutes),
// //         scheduled_at: new Date(form.scheduled_at).toISOString(),
// //       });
// //       setShowForm(false);
// //       onReload();
// //     } catch (err) {
// //       setError(err?.response?.data?.detail || "Schedule failed");
// //     }
// //   };

// //   const handleFeedback = async (interviewId, data) => {
// //     try {
// //       await hiringAPI.submitFeedback(interviewId, data);
// //       setFeedbackFor(null);
// //       onReload();
// //     } catch (err) {
// //       setError(err?.response?.data?.detail || "Feedback failed");
// //     }
// //   };

// //   return (
// //     <div className="space-y-3">
// //       <div className="flex justify-between items-center">
// //         <p className="text-sm font-semibold">Interview Rounds ({interviews.length})</p>
// //         <button onClick={() => setShowForm(!showForm)}
// //           className="flex items-center gap-1 text-xs font-semibold bg-[#0098F1] text-white px-3 py-1.5 rounded">
// //           <FaCalendarPlus size={10} /> Schedule Round
// //         </button>
// //       </div>

// //       {error && <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2 py-1">{error}</div>}

// //       {showForm && (
// //         <form onSubmit={handleSchedule} className="bg-blue-50 rounded p-3 space-y-2 border border-blue-200">
// //           <div className="grid grid-cols-2 gap-2">
// //             <div>
// //               <label className="text-[10px] text-gray-600 font-semibold">Round Name</label>
// //               <input required value={form.round_name}
// //                 onChange={(e) => setForm({ ...form, round_name: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //             <div>
// //               <label className="text-[10px] text-gray-600 font-semibold">Interviewer</label>
// //               <select value={form.interviewer_id}
// //                 onChange={(e) => setForm({ ...form, interviewer_id: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs bg-white">
// //                 <option value="">Unassigned</option>
// //                 {interviewers.map((u) => (
// //                   <option key={u.id} value={u.id}>{u.name} — {u.designation || u.role}</option>
// //                 ))}
// //               </select>
// //             </div>
// //             <div>
// //               <label className="text-[10px] text-gray-600 font-semibold">Scheduled At</label>
// //               <input type="datetime-local" required value={form.scheduled_at}
// //                 onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //             <div>
// //               <label className="text-[10px] text-gray-600 font-semibold">Duration (min)</label>
// //               <input type="number" min={15} value={form.duration_minutes}
// //                 onChange={(e) => setForm({ ...form, duration_minutes: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //             <div>
// //               <label className="text-[10px] text-gray-600 font-semibold">Mode</label>
// //               <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs bg-white">
// //                 {["video", "phone", "in-person"].map((m) => <option key={m}>{m}</option>)}
// //               </select>
// //             </div>
// //             <div>
// //               <label className="text-[10px] text-gray-600 font-semibold">Meeting Link</label>
// //               <input value={form.meeting_link}
// //                 onChange={(e) => setForm({ ...form, meeting_link: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //           </div>
// //           <div className="flex justify-end gap-2">
// //             <button type="button" onClick={() => setShowForm(false)} className="text-xs px-2 py-1 border rounded">Cancel</button>
// //             <button type="submit" className="text-xs px-3 py-1 bg-[#0098F1] text-white rounded font-semibold">Schedule</button>
// //           </div>
// //         </form>
// //       )}

// //       {interviews.length === 0 && <p className="text-xs text-gray-500 text-center py-4">No rounds scheduled.</p>}

// //       {interviews.map((iv) => (
// //         <div key={iv.id} className="border rounded p-3 bg-white">
// //           <div className="flex justify-between items-start">
// //             <div>
// //               <p className="text-sm font-semibold">Round {iv.round_no}: {iv.round_name}</p>
// //               <p className="text-xs text-gray-500">
// //                 {fmtTime(iv.scheduled_at)} · {iv.duration_minutes}min · {iv.mode}
// //                 {iv.interviewer_name && ` · with ${iv.interviewer_name}`}
// //               </p>
// //             </div>
// //             <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
// //               iv.status === "completed" ? "bg-emerald-100 text-emerald-700" :
// //               iv.status === "scheduled" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
// //             }`}>{iv.status}</span>
// //           </div>
// //           {iv.score != null && (
// //             <p className="text-xs mt-2"><b>Score:</b> {iv.score}/5 · "{iv.feedback}"</p>
// //           )}
// //           {iv.status === "scheduled" && (
// //             <button onClick={() => setFeedbackFor(iv.id)}
// //               className="text-xs mt-2 text-[#0098F1] hover:underline">+ Add feedback</button>
// //           )}
// //           {feedbackFor === iv.id && (
// //             <FeedbackForm onSubmit={(d) => handleFeedback(iv.id, d)} onCancel={() => setFeedbackFor(null)} />
// //           )}
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // function FeedbackForm({ onSubmit, onCancel }) {
// //   const [score, setScore] = useState(3);
// //   const [feedback, setFeedback] = useState("");
// //   return (
// //     <div className="mt-2 bg-gray-50 rounded p-2 border">
// //       <div className="flex items-center gap-2 mb-2">
// //         <span className="text-xs font-semibold">Score:</span>
// //         {[1, 2, 3, 4, 5].map((n) => (
// //           <button key={n} type="button" onClick={() => setScore(n)}
// //             className={`w-6 h-6 rounded-full text-xs font-bold ${score >= n ? "bg-[#0098F1] text-white" : "bg-gray-200 text-gray-500"}`}>
// //             {n}
// //           </button>
// //         ))}
// //       </div>
// //       <textarea rows={2} value={feedback} onChange={(e) => setFeedback(e.target.value)}
// //         placeholder="Feedback notes"
// //         className="w-full border rounded px-2 py-1 text-xs resize-none mb-2" />
// //       <div className="flex justify-end gap-2">
// //         <button onClick={onCancel} className="text-xs px-2 py-1 border rounded">Cancel</button>
// //         <button onClick={() => onSubmit({ score, feedback, status: "completed" })}
// //           disabled={!feedback.trim()}
// //           className="text-xs px-3 py-1 bg-[#0098F1] text-white rounded font-semibold disabled:opacity-60">Submit</button>
// //       </div>
// //     </div>
// //   );
// // }

// // function OfferTab({ app, offers, onReload, onRefresh }) {
// //   const [showForm, setShowForm] = useState(false);
// //   const [form, setForm] = useState({
// //     ctc: "", joining_bonus: "", designation: app.job_title,
// //     start_date: "", valid_until: "", notes: "",
// //   });
// //   const [error, setError] = useState("");

// //   const handleCreate = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     try {
// //       await hiringAPI.createOffer(app.id, {
// //         ...form, ctc: Number(form.ctc),
// //         joining_bonus: form.joining_bonus ? Number(form.joining_bonus) : null,
// //         start_date: form.start_date || null, valid_until: form.valid_until || null,
// //       });
// //       setShowForm(false); onReload();
// //     } catch (err) {
// //       setError(err?.response?.data?.detail || "Create failed");
// //     }
// //   };

// //   const handleSend = async (offerId) => {
// //     try { await hiringAPI.sendOffer(offerId); onReload(); }
// //     catch (err) { setError(err?.response?.data?.detail || "Send failed"); }
// //   };

// //   const handleHire = async () => {
// //     if (!window.confirm("Hire this candidate? This will create a User account and start onboarding.")) return;
// //     try { await hiringAPI.hire(app.id); onReload(); onRefresh(); }
// //     catch (err) { setError(err?.response?.data?.detail || "Hire failed"); }
// //   };

// //   return (
// //     <div className="space-y-3">
// //       {error && <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2 py-1">{error}</div>}

// //       <div className="flex justify-between items-center">
// //         <p className="text-sm font-semibold">Offers ({offers.length})</p>
// //         {offers.length === 0 && (
// //           <button onClick={() => setShowForm(true)}
// //             className="text-xs font-semibold bg-purple-600 text-white px-3 py-1.5 rounded">
// //             + Create Offer
// //           </button>
// //         )}
// //       </div>

// //       {showForm && (
// //         <form onSubmit={handleCreate} className="bg-purple-50 rounded p-3 space-y-2 border border-purple-200">
// //           <div className="grid grid-cols-2 gap-2">
// //             <div>
// //               <label className="text-[10px] font-semibold">CTC (₹) *</label>
// //               <input required type="number" value={form.ctc}
// //                 onChange={(e) => setForm({ ...form, ctc: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //             <div>
// //               <label className="text-[10px] font-semibold">Joining Bonus (₹)</label>
// //               <input type="number" value={form.joining_bonus}
// //                 onChange={(e) => setForm({ ...form, joining_bonus: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //             <div>
// //               <label className="text-[10px] font-semibold">Designation</label>
// //               <input value={form.designation}
// //                 onChange={(e) => setForm({ ...form, designation: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //             <div>
// //               <label className="text-[10px] font-semibold">Start Date</label>
// //               <input type="date" value={form.start_date}
// //                 onChange={(e) => setForm({ ...form, start_date: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //             <div>
// //               <label className="text-[10px] font-semibold">Valid Until</label>
// //               <input type="date" value={form.valid_until}
// //                 onChange={(e) => setForm({ ...form, valid_until: e.target.value })}
// //                 className="w-full border rounded px-2 py-1 text-xs" />
// //             </div>
// //           </div>
// //           <div className="flex justify-end gap-2">
// //             <button type="button" onClick={() => setShowForm(false)} className="text-xs px-2 py-1 border rounded">Cancel</button>
// //             <button type="submit" className="text-xs px-3 py-1 bg-purple-600 text-white rounded font-semibold">Create Offer</button>
// //           </div>
// //         </form>
// //       )}

// //       {offers.length === 0 && !showForm && <p className="text-xs text-gray-500 text-center py-4">No offers yet.</p>}

// //       {offers.map((o) => (
// //         <div key={o.id} className="border rounded p-3 bg-white">
// //           <div className="flex justify-between">
// //             <div>
// //               <p className="text-sm font-semibold">₹{Number(o.ctc).toLocaleString()} CTC</p>
// //               <p className="text-xs text-gray-500">
// //                 {o.designation} · start {fmtDate(o.start_date)} · valid until {fmtDate(o.valid_until)}
// //               </p>
// //             </div>
// //             <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
// //               o.status === "accepted" ? "bg-emerald-100 text-emerald-700" :
// //               o.status === "declined" ? "bg-red-100 text-red-700" :
// //               o.status === "sent" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
// //             }`}>{o.status}</span>
// //           </div>
// //           {o.status === "draft" && (
// //             <button onClick={() => handleSend(o.id)}
// //               className="text-xs mt-2 bg-blue-600 text-white px-3 py-1 rounded font-semibold">Send to Candidate</button>
// //           )}
// //           {o.status === "accepted" && app.stage === "offer" && (
// //             <button onClick={handleHire}
// //               className="text-xs mt-2 bg-emerald-600 text-white px-3 py-1 rounded font-semibold flex items-center gap-1">
// //               <FaCheckCircle size={10} /> Hire — Convert to Employee
// //             </button>
// //           )}
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // function OnboardingTab({ app, onboarding, onReload }) {
// //   if (!onboarding) {
// //     return <div className="text-center py-12 text-gray-500 text-sm">Onboarding starts after the candidate is hired.</div>;
// //   }

// //   const toggleTask = async (key) => {
// //     const updated = onboarding.tasks.map((t) =>
// //       t.key === key ? { ...t, done: !t.done } : t
// //     );
// //     await hiringAPI.updateOnboarding(app.id, { tasks: updated });
// //     onReload();
// //   };

// //   const done = onboarding.tasks.filter((t) => t.done).length;
// //   const total = onboarding.tasks.length;
// //   const pct = Math.round((done / total) * 100);

// //   return (
// //     <div>
// //       <div className="mb-4">
// //         <div className="flex justify-between items-center mb-1">
// //           <p className="text-sm font-semibold">Onboarding Progress</p>
// //           <span className="text-xs text-gray-500">{done}/{total} ({pct}%)</span>
// //         </div>
// //         <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
// //           <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
// //         </div>
// //       </div>

// //       <div className="space-y-2">
// //         {onboarding.tasks.map((t) => (
// //           <label key={t.key} className="flex items-start gap-2 p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100">
// //             <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.key)}
// //               className="mt-0.5 w-4 h-4 accent-emerald-600" />
// //             <span className={`text-sm ${t.done ? "line-through text-gray-400" : "text-gray-700"}`}>
// //               {t.label}
// //             </span>
// //           </label>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }









// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import {
//   FaTimes, FaSyncAlt, FaCalendarPlus, FaCheckCircle,
// } from "react-icons/fa";
// import { hiringAPI, usersAPI } from "../../../services/api";

// const STAGES = [
//   { key: "applied", label: "Applied", color: "bg-slate-100" },
//   { key: "screening", label: "Screening", color: "bg-amber-50" },
//   { key: "interview", label: "Interview", color: "bg-blue-50" },
//   { key: "offer", label: "Offer", color: "bg-purple-50" },
//   { key: "hired", label: "Hired", color: "bg-emerald-50" },
//   { key: "rejected", label: "Rejected", color: "bg-red-50" },
// ];

// const VALID_TRANSITIONS = {
//   applied: ["screening", "rejected"],
//   screening: ["interview", "rejected"],
//   interview: ["offer", "rejected"],
//   offer: ["hired", "rejected"],
//   rejected: ["applied"],
//   hired: [],
// };

// const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString("en-GB") : "—";
// const fmtTime = (iso) => iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" }) : "—";

// export default function Applications({ initialJobId }) {
//   const [apps, setApps] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [selectedApp, setSelectedApp] = useState(null);
//   const [interviewers, setInterviewers] = useState([]);

//   const loadApps = useCallback(async ({ silent = false } = {}) => {
//     if (!silent) setLoading(true);
//     setError("");
//     try {
//       const params = {};
//       if (initialJobId) params.job_id = initialJobId;
//       if (search.trim()) params.search = search.trim();
//       const { data } = await hiringAPI.listApplications(params);
//       setApps(data || []);
//     } catch (err) {
//       if (!silent) setError(err?.response?.data?.detail || "Failed to load applications");
//     } finally { if (!silent) setLoading(false); }
//   }, [initialJobId, search]);

//   useEffect(() => { loadApps(); }, [loadApps]);

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await usersAPI.list();
//         setInterviewers((data || []).filter((u) => u.is_active !== false));
//       } catch { /* ignore */ }
//     })();
//   }, []);

//   const grouped = useMemo(() => {
//     const map = {};
//     STAGES.forEach((s) => { map[s.key] = []; });
//     apps.forEach((a) => { (map[a.stage] || []).push(a); });
//     return map;
//   }, [apps]);

//   const handleStageChange = async (appId, newStage) => {
//     setError("");
//     try {
//       await hiringAPI.updateStage(appId, { stage: newStage });
//       await loadApps({ silent: true });
//       if (selectedApp?.id === appId) {
//         setSelectedApp((prev) => prev ? { ...prev, stage: newStage } : null);
//       }
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Stage change failed");
//     }
//   };

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
//         <div>
//           <h1 className="text-[#0098F1] text-lg font-bold">Applications</h1>
//           <p className="text-xs text-gray-500">Move candidates through the pipeline</p>
//         </div>
//         <div className="flex flex-wrap items-center gap-2">
//           <input type="text" placeholder="Search name or email..."
//             value={search} onChange={(e) => setSearch(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm w-56 focus:outline-[#0098F1]" />
//           <button onClick={() => loadApps()}
//             className="flex items-center gap-1 text-sm text-[#0098F1] hover:underline">
//             <FaSyncAlt size={12} /> Refresh
//           </button>
//         </div>
//       </div>

//       {error && <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>}
//       {loading && <div className="text-center py-12 text-gray-500">Loading applications…</div>}

//       {!loading && (
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
//           {STAGES.map((s) => (
//             <div key={s.key} className={`${s.color} rounded-lg p-2 min-h-[400px]`}>
//               <div className="flex items-center justify-between px-2 py-1 mb-2">
//                 <span className="text-xs font-bold uppercase tracking-wide text-gray-700">{s.label}</span>
//                 <span className="text-xs bg-white rounded-full px-2 py-0.5 font-semibold text-gray-600">
//                   {grouped[s.key].length}
//                 </span>
//               </div>
//               <div className="space-y-2">
//                 {grouped[s.key].map((a) => (
//                   <button key={a.id} onClick={() => setSelectedApp(a)}
//                     className="w-full text-left bg-white rounded-md p-2 shadow-sm hover:shadow-md transition">
//                     <p className="text-xs font-semibold text-gray-900 truncate">{a.candidate.name}</p>
//                     <p className="text-[10px] text-gray-500 truncate">{a.job_title}</p>
//                     <p className="text-[10px] text-gray-400 mt-1">Applied {fmtDate(a.applied_at)}</p>
//                     {a.interview_count > 0 && (
//                       <p className="text-[10px] text-blue-600 mt-1">{a.interview_count} interview(s)</p>
//                     )}
//                     {a.offer_status && (
//                       <p className={`text-[10px] mt-1 ${a.offer_status === "accepted" ? "text-emerald-600" : "text-purple-600"}`}>
//                         Offer: {a.offer_status}
//                       </p>
//                     )}
//                   </button>
//                 ))}
//                 {grouped[s.key].length === 0 && (
//                   <p className="text-[10px] text-gray-400 text-center py-3">Empty</p>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {selectedApp && (
//         <CandidateDrawer
//           app={selectedApp}
//           interviewers={interviewers}
//           onClose={() => setSelectedApp(null)}
//           onStageChange={handleStageChange}
//           onRefresh={() => loadApps({ silent: true })}
//         />
//       )}
//     </div>
//   );
// }

// function CandidateDrawer({ app, interviewers, onClose, onStageChange, onRefresh }) {
//   const [tab, setTab] = useState("overview");
//   const [interviews, setInterviews] = useState([]);
//   const [offers, setOffers] = useState([]);
//   const [onboarding, setOnboarding] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadAll = useCallback(async () => {
//     setLoading(true); setError("");
//     try {
//       const [ivRes, ofRes] = await Promise.all([
//         hiringAPI.listInterviews(app.id),
//         hiringAPI.listOffers(app.id),
//       ]);
//       setInterviews(ivRes.data || []);
//       setOffers(ofRes.data || []);
//       if (app.stage === "hired") {
//         try {
//           const ob = await hiringAPI.getOnboarding(app.id);
//           setOnboarding(ob.data);
//         } catch { /* ignore */ }
//       }
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Failed to load details");
//     } finally { setLoading(false); }
//   }, [app.id, app.stage]);

//   useEffect(() => { loadAll(); }, [loadAll]);

//   const nextStages = VALID_TRANSITIONS[app.stage] || [];

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
//       <div className="bg-white w-full max-w-3xl h-full flex flex-col shadow-2xl">
//         <div className="px-5 py-3 border-b bg-[#0098F1] text-white flex items-center justify-between">
//           <div className="min-w-0">
//             <h2 className="text-base font-bold truncate">{app.candidate.name}</h2>
//             <p className="text-[11px] text-white/80 truncate">{app.job_title} · {app.stage}</p>
//           </div>
//           <button onClick={onClose} className="p-1"><FaTimes /></button>
//         </div>

//         <div className="flex border-b">
//           {["overview", "interviews", "offer", "onboarding"].map((t) => (
//             <button key={t} onClick={() => setTab(t)}
//               className={`flex-1 py-2 text-xs font-semibold capitalize ${
//                 tab === t ? "text-[#0098F1] border-b-2 border-[#0098F1]" : "text-gray-500"
//               }`}>{t}</button>
//           ))}
//         </div>

//         <div className="flex-1 overflow-y-auto p-5">
//           {error && <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>}
//           {loading && <p className="text-gray-500 text-center py-8 text-sm">Loading…</p>}

//           {!loading && tab === "overview" && (
//             <OverviewTab app={app} nextStages={nextStages} onStageChange={(s) => onStageChange(app.id, s)} />
//           )}
//           {!loading && tab === "interviews" && (
//             <InterviewsTab app={app} interviews={interviews} interviewers={interviewers} onReload={loadAll} />
//           )}
//           {!loading && tab === "offer" && (
//             <OfferTab app={app} offers={offers} onReload={loadAll} onRefresh={onRefresh} />
//           )}
//           {!loading && tab === "onboarding" && (
//             <OnboardingTab app={app} onboarding={onboarding} onReload={loadAll} />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// function OverviewTab({ app, nextStages, onStageChange }) {
//   const c = app.candidate;
//   return (
//     <div className="space-y-4 text-sm">
//       <div className="bg-gray-50 rounded-lg p-3 space-y-1">
//         <p><span className="text-gray-500">Email:</span> <b>{c.email}</b></p>
//         <p><span className="text-gray-500">Phone:</span> {c.phone || "—"}</p>
//         <p><span className="text-gray-500">Current CTC:</span> {c.current_ctc ? `₹${Number(c.current_ctc).toLocaleString()}` : "—"}</p>
//         <p><span className="text-gray-500">Expected CTC:</span> {c.expected_ctc ? `₹${Number(c.expected_ctc).toLocaleString()}` : "—"}</p>
//         <p><span className="text-gray-500">Notice:</span> {c.notice_period_days ? `${c.notice_period_days} days` : "—"}</p>
//         {c.resume_url && <p><a href={c.resume_url} target="_blank" rel="noreferrer" className="text-[#0098F1] underline">View Resume</a></p>}
//       </div>

//       <div>
//         <p className="text-xs font-bold text-gray-700 mb-2">Move to next stage</p>
//         <div className="flex flex-wrap gap-2">
//           {nextStages.filter((s) => s !== "rejected").map((s) => (
//             <button key={s} onClick={() => onStageChange(s)}
//               className="bg-[#0098F1] text-white text-xs font-semibold px-3 py-1.5 rounded">
//               Move to {s}
//             </button>
//           ))}
//           {nextStages.includes("rejected") && (
//             <button onClick={() => onStageChange("rejected")}
//               className="bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded">
//               Reject
//             </button>
//           )}
//         </div>
//       </div>

//       {/* ── NEW: manual ack-email action ── */}
//       <div className="border-t pt-3 mt-3">
//         <p className="text-xs font-bold text-gray-700 mb-2">Manual actions</p>
//         <button
//           onClick={async () => {
//             if (!window.confirm("Send acknowledgement email now?")) return;
//             try {
//               const { data } = await hiringAPI.sendAckEmail(app.id);
//               alert(data.sent
//                 ? "✓ Acknowledgement email sent"
//                 : `✗ Not sent: ${data.detail?.reason || data.detail?.error || "unknown"}`);
//             } catch (err) {
//               alert(`✗ Failed: ${err?.response?.data?.detail || err.message}`);
//             }
//           }}
//           className="flex items-center gap-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded"
//         >
//           📧 Send acknowledgement email
//         </button>
//       </div>
//     </div>
//   );
// }

// function InterviewsTab({ app, interviews, interviewers, onReload }) {
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState({
//     round_name: "Tech Round", interviewer_id: "", scheduled_at: "",
//     duration_minutes: 45, mode: "video", meeting_link: "", notes: "",
//   });
//   const [feedbackFor, setFeedbackFor] = useState(null);
//   const [error, setError] = useState("");

//   const handleSchedule = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await hiringAPI.scheduleInterview(app.id, {
//         ...form,
//         interviewer_id: form.interviewer_id ? Number(form.interviewer_id) : null,
//         duration_minutes: Number(form.duration_minutes),
//         scheduled_at: new Date(form.scheduled_at).toISOString(),
//       });
//       setShowForm(false);
//       onReload();
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Schedule failed");
//     }
//   };

//   const handleFeedback = async (interviewId, data) => {
//     try {
//       await hiringAPI.submitFeedback(interviewId, data);
//       setFeedbackFor(null);
//       onReload();
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Feedback failed");
//     }
//   };

//   return (
//     <div className="space-y-3">
//       <div className="flex justify-between items-center">
//         <p className="text-sm font-semibold">Interview Rounds ({interviews.length})</p>
//         <button onClick={() => setShowForm(!showForm)}
//           className="flex items-center gap-1 text-xs font-semibold bg-[#0098F1] text-white px-3 py-1.5 rounded">
//           <FaCalendarPlus size={10} /> Schedule Round
//         </button>
//       </div>

//       {error && <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2 py-1">{error}</div>}

//       {showForm && (
//         <form onSubmit={handleSchedule} className="bg-blue-50 rounded p-3 space-y-2 border border-blue-200">
//           <div className="grid grid-cols-2 gap-2">
//             <div>
//               <label className="text-[10px] text-gray-600 font-semibold">Round Name</label>
//               <input required value={form.round_name}
//                 onChange={(e) => setForm({ ...form, round_name: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//             <div>
//               <label className="text-[10px] text-gray-600 font-semibold">Interviewer</label>
//               <select value={form.interviewer_id}
//                 onChange={(e) => setForm({ ...form, interviewer_id: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs bg-white">
//                 <option value="">Unassigned</option>
//                 {interviewers.map((u) => (
//                   <option key={u.id} value={u.id}>{u.name} — {u.designation || u.role}</option>
//                 ))}
//               </select>
//             </div>
//             <div>
//               <label className="text-[10px] text-gray-600 font-semibold">Scheduled At</label>
//               <input type="datetime-local" required value={form.scheduled_at}
//                 onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//             <div>
//               <label className="text-[10px] text-gray-600 font-semibold">Duration (min)</label>
//               <input type="number" min={15} value={form.duration_minutes}
//                 onChange={(e) => setForm({ ...form, duration_minutes: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//             <div>
//               <label className="text-[10px] text-gray-600 font-semibold">Mode</label>
//               <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs bg-white">
//                 {["video", "phone", "in-person"].map((m) => <option key={m}>{m}</option>)}
//               </select>
//             </div>
//             <div>
//               <label className="text-[10px] text-gray-600 font-semibold">Meeting Link</label>
//               <input value={form.meeting_link}
//                 onChange={(e) => setForm({ ...form, meeting_link: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//           </div>
//           <div className="flex justify-end gap-2">
//             <button type="button" onClick={() => setShowForm(false)} className="text-xs px-2 py-1 border rounded">Cancel</button>
//             <button type="submit" className="text-xs px-3 py-1 bg-[#0098F1] text-white rounded font-semibold">Schedule</button>
//           </div>
//         </form>
//       )}

//       {interviews.length === 0 && <p className="text-xs text-gray-500 text-center py-4">No rounds scheduled.</p>}

//       {interviews.map((iv) => (
//         <div key={iv.id} className="border rounded p-3 bg-white">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm font-semibold">Round {iv.round_no}: {iv.round_name}</p>
//               <p className="text-xs text-gray-500">
//                 {fmtTime(iv.scheduled_at)} · {iv.duration_minutes}min · {iv.mode}
//                 {iv.interviewer_name && ` · with ${iv.interviewer_name}`}
//               </p>
//             </div>
//             <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
//               iv.status === "completed" ? "bg-emerald-100 text-emerald-700" :
//               iv.status === "scheduled" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
//             }`}>{iv.status}</span>
//           </div>
//           {iv.score != null && (
//             <p className="text-xs mt-2"><b>Score:</b> {iv.score}/5 · "{iv.feedback}"</p>
//           )}
//           <div className="flex items-center gap-3 mt-2">
//             {iv.status === "scheduled" && (
//               <button onClick={() => setFeedbackFor(iv.id)}
//                 className="text-xs text-[#0098F1] hover:underline">+ Add feedback</button>
//             )}
//             {/* ── NEW: resend interview email ── */}
//             <button
//               onClick={async () => {
//                 if (!window.confirm("Resend interview confirmation email?")) return;
//                 try {
//                   const { data } = await hiringAPI.resendInterviewEmail(iv.id);
//                   alert(data.sent
//                     ? "✓ Interview email resent"
//                     : `✗ Not sent: ${data.detail?.reason || data.detail?.error || "unknown"}`);
//                 } catch (err) {
//                   alert(`✗ Failed: ${err?.response?.data?.detail || err.message}`);
//                 }
//               }}
//               className="text-xs text-blue-600 hover:underline"
//             >
//               📧 Resend email
//             </button>
//           </div>
//           {feedbackFor === iv.id && (
//             <FeedbackForm onSubmit={(d) => handleFeedback(iv.id, d)} onCancel={() => setFeedbackFor(null)} />
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// function FeedbackForm({ onSubmit, onCancel }) {
//   const [score, setScore] = useState(3);
//   const [feedback, setFeedback] = useState("");
//   return (
//     <div className="mt-2 bg-gray-50 rounded p-2 border">
//       <div className="flex items-center gap-2 mb-2">
//         <span className="text-xs font-semibold">Score:</span>
//         {[1, 2, 3, 4, 5].map((n) => (
//           <button key={n} type="button" onClick={() => setScore(n)}
//             className={`w-6 h-6 rounded-full text-xs font-bold ${score >= n ? "bg-[#0098F1] text-white" : "bg-gray-200 text-gray-500"}`}>
//             {n}
//           </button>
//         ))}
//       </div>
//       <textarea rows={2} value={feedback} onChange={(e) => setFeedback(e.target.value)}
//         placeholder="Feedback notes"
//         className="w-full border rounded px-2 py-1 text-xs resize-none mb-2" />
//       <div className="flex justify-end gap-2">
//         <button onClick={onCancel} className="text-xs px-2 py-1 border rounded">Cancel</button>
//         <button onClick={() => onSubmit({ score, feedback, status: "completed" })}
//           disabled={!feedback.trim()}
//           className="text-xs px-3 py-1 bg-[#0098F1] text-white rounded font-semibold disabled:opacity-60">Submit</button>
//       </div>
//     </div>
//   );
// }

// function OfferTab({ app, offers, onReload, onRefresh }) {
//   const [showForm, setShowForm] = useState(false);
//   const [form, setForm] = useState({
//     ctc: "", joining_bonus: "", designation: app.job_title,
//     start_date: "", valid_until: "", notes: "",
//   });
//   const [error, setError] = useState("");

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await hiringAPI.createOffer(app.id, {
//         ...form, ctc: Number(form.ctc),
//         joining_bonus: form.joining_bonus ? Number(form.joining_bonus) : null,
//         start_date: form.start_date || null, valid_until: form.valid_until || null,
//       });
//       setShowForm(false); onReload();
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Create failed");
//     }
//   };

//   const handleSend = async (offerId) => {
//     try { await hiringAPI.sendOffer(offerId); onReload(); }
//     catch (err) { setError(err?.response?.data?.detail || "Send failed"); }
//   };

//   const handleHire = async () => {
//     if (!window.confirm("Hire this candidate? This will create a User account and start onboarding.")) return;
//     try { await hiringAPI.hire(app.id); onReload(); onRefresh(); }
//     catch (err) { setError(err?.response?.data?.detail || "Hire failed"); }
//   };

//   return (
//     <div className="space-y-3">
//       {error && <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2 py-1">{error}</div>}

//       <div className="flex justify-between items-center">
//         <p className="text-sm font-semibold">Offers ({offers.length})</p>
//         {offers.length === 0 && (
//           <button onClick={() => setShowForm(true)}
//             className="text-xs font-semibold bg-purple-600 text-white px-3 py-1.5 rounded">
//             + Create Offer
//           </button>
//         )}
//       </div>

//       {showForm && (
//         <form onSubmit={handleCreate} className="bg-purple-50 rounded p-3 space-y-2 border border-purple-200">
//           <div className="grid grid-cols-2 gap-2">
//             <div>
//               <label className="text-[10px] font-semibold">CTC (₹) *</label>
//               <input required type="number" value={form.ctc}
//                 onChange={(e) => setForm({ ...form, ctc: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//             <div>
//               <label className="text-[10px] font-semibold">Joining Bonus (₹)</label>
//               <input type="number" value={form.joining_bonus}
//                 onChange={(e) => setForm({ ...form, joining_bonus: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//             <div>
//               <label className="text-[10px] font-semibold">Designation</label>
//               <input value={form.designation}
//                 onChange={(e) => setForm({ ...form, designation: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//             <div>
//               <label className="text-[10px] font-semibold">Start Date</label>
//               <input type="date" value={form.start_date}
//                 onChange={(e) => setForm({ ...form, start_date: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//             <div>
//               <label className="text-[10px] font-semibold">Valid Until</label>
//               <input type="date" value={form.valid_until}
//                 onChange={(e) => setForm({ ...form, valid_until: e.target.value })}
//                 className="w-full border rounded px-2 py-1 text-xs" />
//             </div>
//           </div>
//           <div className="flex justify-end gap-2">
//             <button type="button" onClick={() => setShowForm(false)} className="text-xs px-2 py-1 border rounded">Cancel</button>
//             <button type="submit" className="text-xs px-3 py-1 bg-purple-600 text-white rounded font-semibold">Create Offer</button>
//           </div>
//         </form>
//       )}

//       {offers.length === 0 && !showForm && <p className="text-xs text-gray-500 text-center py-4">No offers yet.</p>}

//       {offers.map((o) => (
//         <div key={o.id} className="border rounded p-3 bg-white">
//           <div className="flex justify-between">
//             <div>
//               <p className="text-sm font-semibold">₹{Number(o.ctc).toLocaleString()} CTC</p>
//               <p className="text-xs text-gray-500">
//                 {o.designation} · start {fmtDate(o.start_date)} · valid until {fmtDate(o.valid_until)}
//               </p>
//             </div>
//             <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
//               o.status === "accepted" ? "bg-emerald-100 text-emerald-700" :
//               o.status === "declined" ? "bg-red-100 text-red-700" :
//               o.status === "sent" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
//             }`}>{o.status}</span>
//           </div>
//           <div className="flex flex-wrap items-center gap-3 mt-2">
//             {o.status === "draft" && (
//               <button onClick={() => handleSend(o.id)}
//                 className="text-xs bg-blue-600 text-white px-3 py-1 rounded font-semibold">Send to Candidate</button>
//             )}
//             {o.status === "accepted" && app.stage === "offer" && (
//               <button onClick={handleHire}
//                 className="text-xs bg-emerald-600 text-white px-3 py-1 rounded font-semibold flex items-center gap-1">
//                 <FaCheckCircle size={10} /> Hire — Convert to Employee
//               </button>
//             )}
//             {/* ── NEW: resend offer email (any non-draft) ── */}
//             {o.status !== "draft" && (
//               <button
//                 onClick={async () => {
//                   if (!window.confirm("Resend offer email?")) return;
//                   try {
//                     const { data } = await hiringAPI.resendOfferEmail(o.id);
//                     alert(data.sent
//                       ? "✓ Offer email resent"
//                       : `✗ Not sent: ${data.detail?.reason || data.detail?.error || "unknown"}`);
//                   } catch (err) {
//                     alert(`✗ Failed: ${err?.response?.data?.detail || err.message}`);
//                   }
//                 }}
//                 className="text-xs text-blue-600 hover:underline"
//               >
//                 📧 Resend email
//               </button>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function OnboardingTab({ app, onboarding, onReload }) {
//   if (!onboarding) {
//     return <div className="text-center py-12 text-gray-500 text-sm">Onboarding starts after the candidate is hired.</div>;
//   }

//   const toggleTask = async (key) => {
//     const updated = onboarding.tasks.map((t) =>
//       t.key === key ? { ...t, done: !t.done } : t
//     );
//     await hiringAPI.updateOnboarding(app.id, { tasks: updated });
//     onReload();
//   };

//   const done = onboarding.tasks.filter((t) => t.done).length;
//   const total = onboarding.tasks.length;
//   const pct = Math.round((done / total) * 100);

//   return (
//     <div>
//       <div className="mb-4">
//         <div className="flex justify-between items-center mb-1">
//           <p className="text-sm font-semibold">Onboarding Progress</p>
//           <span className="text-xs text-gray-500">{done}/{total} ({pct}%)</span>
//         </div>
//         <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//           <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
//         </div>
//       </div>

//       <div className="space-y-2">
//         {onboarding.tasks.map((t) => (
//           <label key={t.key} className="flex items-start gap-2 p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100">
//             <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.key)}
//               className="mt-0.5 w-4 h-4 accent-emerald-600" />
//             <span className={`text-sm ${t.done ? "line-through text-gray-400" : "text-gray-700"}`}>
//               {t.label}
//             </span>
//           </label>
//         ))}
//       </div>
//     </div>
//   );
// }




import React, { useCallback, useEffect, useState } from "react";
import {
  FiSearch, FiRefreshCw, FiCalendar, FiClock, FiVideo,
  FiUser, FiMail, FiXCircle, FiCheckCircle,
  FiInbox, FiChevronRight, FiFileText, FiX,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { hiringAPI, usersAPI } from "../../../services/api";
import PreboardingReview from "./PreboardingReview";
import { useTheme } from "../../../context/ThemeContext";

const STAGES = {
  applied:   { label: "Applied",   color: "bg-slate-100 text-slate-700 border-slate-200" },
  screening: { label: "Screening", color: "bg-amber-50 text-amber-700 border-amber-200" },
  interview: { label: "Interview", color: "bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary-border)]" },
  offer:     { label: "Offer",     color: "bg-purple-50 text-purple-700 border-purple-200" },
  hired:     { label: "Hired",     color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  rejected:  { label: "Rejected",  color: "bg-rose-50 text-rose-700 border-rose-200" },
};

const VALID_TRANSITIONS = {
  applied:   ["screening", "rejected"],
  screening: ["interview", "rejected"],
  interview: ["offer", "rejected"],
  offer:     ["hired", "rejected"],
  rejected:  ["applied"],
  hired:     [],
};

const fmtDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

const fmtTime = (iso) =>
  iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" }) : "—";

const avatarUrl = (name, primaryHex, size) => {
  const hex = (primaryHex || "#0098F1").replace("#", "");
  const s = size ? `&size=${size}` : "";
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "?")}${s}`;
};

const glassCard =
  "backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl shadow-lg shadow-black/5";

const innerCard =
  "rounded-xl border backdrop-blur-md bg-white/60 p-4 sm:p-5 shadow-sm";

const innerBorder = { borderColor: "var(--glass-border)" };

const inputCls =
  "w-full h-9 px-3 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary-ring)] bg-white/70 border border-[var(--glass-border)]";

export default function Applications({ initialJobId }) {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedApp, setSelectedApp] = useState(null);
  const [interviewers, setInterviewers] = useState([]);

  const loadApps = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoading(true);
      try {
        const params = {};
        if (initialJobId) params.job_id = initialJobId;
        if (search.trim()) params.search = search.trim();
        const { data } = await hiringAPI.listApplications(params);
        setApps(data || []);
      } catch (err) {
        toast.error(err?.response?.data?.detail || "Failed to load applications");
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [initialJobId, search]
  );

  useEffect(() => { loadApps(); }, [loadApps]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await usersAPI.list();
        setInterviewers((data || []).filter((u) => u.is_active !== false));
      } catch { /* ignore */ }
    })();
  }, []);

  const handleStageChange = async (appId, newStage) => {
    try {
      await hiringAPI.updateStage(appId, { stage: newStage });
      toast.success(`Moved to ${STAGES[newStage].label}`);
      await loadApps({ silent: true });
      if (selectedApp?.id === appId) {
        setSelectedApp((prev) => (prev ? { ...prev, stage: newStage } : null));
      }
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Stage change failed");
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 mt-2 max-w-[1500px] mx-auto">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>
            Hiring · Pipeline
          </p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>
            Applications
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
            Review candidates and move them through the hiring stages.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
          <div className="relative flex-1 sm:flex-initial sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: "var(--glass-text-muted)" }} />
            <input
              type="text"
              placeholder="Search name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary-ring)] backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]"
              style={{ color: "var(--glass-text)" }}
            />
          </div>
          <button
            onClick={() => loadApps()}
            className="flex items-center justify-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:bg-[var(--glass-hover)] transition-colors whitespace-nowrap"
            style={{ color: "var(--glass-text)" }}
          >
            <FiRefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {/* Table / Cards */}
      <div className={`${glassCard} overflow-hidden`}>
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <div className="w-8 h-8 border-4 border-[var(--glass-border)] border-t-[var(--primary)] rounded-full animate-spin mb-4" />
            <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading applications...</p>
          </div>
        ) : apps.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[var(--glass-hover)] flex items-center justify-center mb-4">
              <FiInbox size={28} style={{ color: "var(--glass-text-muted)" }} />
            </div>
            <h3 className="text-base font-semibold mb-1" style={{ color: "var(--glass-text)" }}>No applications found</h3>
            <p className="text-sm" style={{ color: "var(--glass-text-muted)" }}>Try adjusting your search criteria.</p>
          </div>
        ) : (
          <>
            {/* Desktop Table (md+) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="border-b" style={{ borderColor: "var(--glass-border)" }}>
                  <tr>
                    {["Candidate", "Job Title", "Stage", "Applied On", "Interviews", "Action"].map((h, i) => (
                      <th
                        key={h}
                        className={`py-4 px-5 text-[11px] font-bold uppercase tracking-wider ${i === 4 ? "text-center" : i === 5 ? "text-right" : ""}`}
                        style={{ color: "var(--glass-text-muted)" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {apps.map((a) => (
                    <tr
                      key={a.id}
                      className="hover:bg-[var(--glass-hover)] transition-colors cursor-pointer group"
                      style={{ borderBottom: "1px solid var(--glass-border)" }}
                      onClick={() => setSelectedApp(a)}
                    >
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          <img src={avatarUrl(a.candidate.name, primaryHex)} alt="" className="w-9 h-9 rounded-full border border-[var(--glass-border)]" />
                          <div>
                            <p className="font-bold" style={{ color: "var(--glass-text)" }}>{a.candidate.name}</p>
                            <p className="text-[11px]" style={{ color: "var(--glass-text-muted)" }}>{a.candidate.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-5">
                        <p className="font-medium" style={{ color: "var(--glass-text)" }}>{a.job_title}</p>
                      </td>
                      <td className="py-3 px-5">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${STAGES[a.stage]?.color || STAGES.applied.color}`}>
                          {STAGES[a.stage]?.label || a.stage}
                        </span>
                      </td>
                      <td className="py-3 px-5 font-medium" style={{ color: "var(--glass-text)" }}>{fmtDate(a.applied_at)}</td>
                      <td className="py-3 px-5 text-center">
                        {a.interview_count > 0 ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] font-bold text-xs">
                            {a.interview_count}
                          </span>
                        ) : (
                          <span style={{ color: "var(--glass-text-muted)" }}>—</span>
                        )}
                      </td>
                      <td className="py-3 px-5 text-right">
                        <span className="text-[var(--primary)] text-xs font-bold inline-flex items-center gap-1">
                          View <FiChevronRight size={14} />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards (< md) */}
            <div className="md:hidden divide-y" style={{ borderColor: "var(--glass-border)" }}>
              {apps.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedApp(a)}
                  className="w-full text-left p-4 hover:bg-[var(--glass-hover)] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <img src={avatarUrl(a.candidate.name, primaryHex)} alt="" className="w-10 h-10 rounded-full border border-[var(--glass-border)] flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold truncate" style={{ color: "var(--glass-text)" }}>{a.candidate.name}</p>
                          <p className="text-[11px] truncate" style={{ color: "var(--glass-text-muted)" }}>{a.candidate.email}</p>
                        </div>
                        <span className={`flex-shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${STAGES[a.stage]?.color || STAGES.applied.color}`}>
                          {STAGES[a.stage]?.label || a.stage}
                        </span>
                      </div>
                      <p className="text-xs mt-1" style={{ color: "var(--glass-text-muted)" }}>
                        {a.job_title} · {fmtDate(a.applied_at)}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Candidate Drawer - FIXED TOP OVERLAP */}
      {selectedApp && (
        <CandidateDrawer
          app={selectedApp}
          interviewers={interviewers}
          primaryHex={primaryHex}
          onClose={() => setSelectedApp(null)}
          onStageChange={handleStageChange}
          onRefresh={() => loadApps({ silent: true })}
        />
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Candidate Drawer (Responsive + Z-index Fix)
//    ═══════════════════════════════════════════════════════════ */
// function CandidateDrawer({ app, interviewers, primaryHex, onClose, onStageChange, onRefresh }) {
//   const [tab, setTab] = useState("overview");
//   const [interviews, setInterviews] = useState([]);
//   const [offers, setOffers] = useState([]);
//   const [onboarding, setOnboarding] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const loadAll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [ivRes, ofRes] = await Promise.all([
//         hiringAPI.listInterviews(app.id),
//         hiringAPI.listOffers(app.id),
//       ]);
//       setInterviews(ivRes.data || []);
//       setOffers(ofRes.data || []);
//       if (app.stage === "hired") {
//         try {
//           const ob = await hiringAPI.getOnboarding(app.id);
//           setOnboarding(ob.data);
//         } catch { /* ignore */ }
//       }
//     } catch {
//       toast.error("Failed to load application details");
//     } finally {
//       setLoading(false);
//     }
//   }, [app.id, app.stage]);

//   useEffect(() => { loadAll(); }, [loadAll]);

//   const nextStages = VALID_TRANSITIONS[app.stage] || [];

//   return (
//     // FIX: z-[100] and pt-16 so the drawer starts BELOW the fixed top navbar (64px)
//     <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex justify-end pt-16 md:pt-0 animate-in fade-in duration-200">
//       <div className="w-full h-full md:w-[90vw] lg:w-full lg:max-w-2xl flex flex-col backdrop-blur-2xl bg-[var(--glass-bg)] md:border-l border-[var(--glass-border)] shadow-2xl animate-in slide-in-from-right duration-300">
        
//         {/* Drawer Header */}
//         <div className="px-4 sm:px-6 py-4 border-b flex items-start justify-between flex-shrink-0" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
//           <div className="flex items-center gap-3 min-w-0">
//             <img src={avatarUrl(app.candidate.name, primaryHex, 128)} alt="" className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-sm flex-shrink-0 object-cover" />
//             <div className="min-w-0">
//               <h2 className="text-lg sm:text-xl font-bold truncate" style={{ color: "var(--glass-text)" }}>{app.candidate.name}</h2>
//               <p className="text-xs sm:text-sm mt-0.5 truncate" style={{ color: "var(--glass-text-muted)" }}>{app.job_title}</p>
//             </div>
//           </div>
//           <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--glass-border)] transition-colors flex-shrink-0" style={{ color: "var(--glass-text-muted)" }}>
//             <FiX size={20} />
//           </button>
//         </div>

//         {/* Drawer Tabs */}
//         <div className="flex overflow-x-auto border-b px-2 sm:px-4 flex-shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//           {[
//             { id: "overview", label: "Overview" },
//             { id: "interviews", label: "Interviews" },
//             { id: "offer", label: "Offer" },
//             { id: "onboarding", label: "Onboarding" },
//           ].map((t) => (
//             <button
//               key={t.id}
//               onClick={() => setTab(t.id)}
//               className={`px-3 sm:px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${tab === t.id ? "border-[var(--primary)] text-[var(--primary)]" : "border-transparent"}`}
//               style={tab !== t.id ? { color: "var(--glass-text-muted)" } : undefined}
//             >
//               {t.label}
//             </button>
//           ))}
//         </div>

//         {/* Drawer Content */}
//         <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/50">
//           {loading ? (
//             <div className="py-20 flex flex-col items-center justify-center">
//               <div className="w-8 h-8 border-4 border-[var(--glass-border)] border-t-[var(--primary)] rounded-full animate-spin mb-4" />
//               <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading details...</p>
//             </div>
//           ) : (
//             <>
//               {tab === "overview" && <OverviewTab app={app} nextStages={nextStages} onStageChange={(s) => onStageChange(app.id, s)} />}
//               {tab === "interviews" && <InterviewsTab app={app} interviews={interviews} interviewers={interviewers} onReload={loadAll} />}
//               {tab === "offer" && <OfferTab app={app} offers={offers} onReload={loadAll} onRefresh={onRefresh} />}
//               {tab === "onboarding" && <OnboardingTab app={app} onboarding={onboarding} onReload={loadAll} />}
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }




function CandidateDrawer({ app, interviewers, primaryHex, onClose, onStageChange, onRefresh }) {
  const [tab, setTab] = useState("overview");
  const [interviews, setInterviews] = useState([]);
  const [offers, setOffers] = useState([]);
  const [onboarding, setOnboarding] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [ivRes, ofRes] = await Promise.all([
        hiringAPI.listInterviews(app.id),
        hiringAPI.listOffers(app.id),
      ]);

      setInterviews(ivRes.data || []);
      setOffers(ofRes.data || []);

      if (app.stage === "hired") {
        try {
          const ob = await hiringAPI.getOnboarding(app.id);
          setOnboarding(ob.data);
        } catch {
          setOnboarding(null);
        }
      } else {
        setOnboarding(null);
      }
    } catch {
      toast.error("Failed to load application details");
    } finally {
      setLoading(false);
    }
  }, [app.id, app.stage]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const nextStages = VALID_TRANSITIONS[app.stage] || [];

  return (
    <div
  className="
    fixed
    inset-x-0
    top-16
    bottom-0
    z-[900]
    flex
    justify-end
    overflow-hidden
    bg-slate-900/40
    backdrop-blur-sm
    animate-in
    fade-in
    duration-200
  "
>
      {/* Drawer */}
      <div
        className="
          w-full sm:w-[90vw] lg:w-[680px]
          max-w-full
          h-full
          flex flex-col
          backdrop-blur-2xl
          bg-[var(--glass-bg)]
          border-l border-[var(--glass-border)]
          shadow-2xl
          animate-in slide-in-from-right duration-300
        "
      >
        {/* Drawer Header */}
        <div
          className="px-4 sm:px-6 py-4 border-b flex items-start justify-between flex-shrink-0"
          style={{
            borderColor: "var(--glass-border)",
            background: "var(--glass-hover)",
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={avatarUrl(app.candidate.name, primaryHex, 128)}
              alt=""
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-sm flex-shrink-0 object-cover"
            />

            <div className="min-w-0">
              <h2
                className="text-lg sm:text-xl font-bold truncate"
                style={{ color: "var(--glass-text)" }}
              >
                {app.candidate.name}
              </h2>

              <p
                className="text-xs sm:text-sm mt-0.5 truncate"
                style={{ color: "var(--glass-text-muted)" }}
              >
                {app.job_title}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--glass-border)] transition-colors flex-shrink-0"
            style={{ color: "var(--glass-text-muted)" }}
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div
          className="flex overflow-x-auto border-b px-2 sm:px-4 flex-shrink-0"
          style={{ borderColor: "var(--glass-border)" }}
        >
          {[
            { id: "overview", label: "Overview" },
            { id: "interviews", label: "Interviews" },
            { id: "offer", label: "Offer" },
            { id: "verification", label: "Document verification" },
            { id: "onboarding", label: "Onboarding" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 sm:px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
                tab === t.id
                  ? "border-[var(--primary)] text-[var(--primary)]"
                  : "border-transparent"
              }`}
              style={
                tab !== t.id
                  ? { color: "var(--glass-text-muted)" }
                  : undefined
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Drawer Content */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 bg-slate-50/50">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <div className="w-8 h-8 border-4 border-[var(--glass-border)] border-t-[var(--primary)] rounded-full animate-spin mb-4" />

              <p
                className="text-sm font-medium"
                style={{ color: "var(--glass-text-muted)" }}
              >
                Loading details...
              </p>
            </div>
          ) : (
            <>
              {tab === "overview" && (
                <OverviewTab
                  app={app}
                  nextStages={nextStages}
                  onStageChange={(s) => onStageChange(app.id, s)}
                />
              )}

              {tab === "interviews" && (
                <InterviewsTab
                  app={app}
                  interviews={interviews}
                  interviewers={interviewers}
                  onReload={loadAll}
                />
              )}

              {tab === "offer" && (
                <OfferTab
                  app={app}
                  offers={offers}
                  onReload={loadAll}
                  onRefresh={onRefresh}
                />
              )}

              {tab === "onboarding" && (
                <OnboardingTab
                  app={app}
                  onboarding={onboarding}
                  onReload={loadAll}
                />
              )}
              {tab === "verification" && <PreboardingReview applicationId={app.id} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Tabs
   ═══════════════════════════════════════════════════════════ */
function OverviewTab({ app, nextStages, onStageChange }) {
  const c = app.candidate;

  const handleEmail = async () => {
    if (!window.confirm("Send acknowledgement email now?")) return;
    try {
      const { data } = await hiringAPI.sendAckEmail(app.id);
      if (data.sent) toast.success("Acknowledgement email sent!");
      else toast.error(`Not sent: ${data.detail?.reason || data.detail?.error || "unknown"}`);
    } catch (err) {
      toast.error(`Failed: ${err?.response?.data?.detail || err.message}`);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className={innerCard} style={innerBorder}>
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-white border border-slate-100 shadow-sm">
              <FiMail size={14} style={{ color: "var(--glass-text-muted)" }} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase" style={{ color: "var(--glass-text-muted)" }}>Email</p>
              <p className="font-medium truncate" style={{ color: "var(--glass-text)" }}>{c.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-white border border-slate-100 shadow-sm">
              <FiUser size={14} style={{ color: "var(--glass-text-muted)" }} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase" style={{ color: "var(--glass-text-muted)" }}>Phone</p>
              <p className="font-medium truncate" style={{ color: "var(--glass-text)" }}>{c.phone || "—"}</p>
            </div>
          </div>
        </div>

        {/* Responsive Grid for CTC, etc. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5 pt-5 mt-4 border-t" style={innerBorder}>
          {[
            { label: "Current CTC", value: c.current_ctc ? `₹${Number(c.current_ctc).toLocaleString()}` : "—" },
            { label: "Expected CTC", value: c.expected_ctc ? `₹${Number(c.expected_ctc).toLocaleString()}` : "—" },
            { label: "Notice Period", value: c.notice_period_days ? `${c.notice_period_days} days` : "—" },
          ].map((f) => (
            <div key={f.label}>
              <p className="text-[11px] font-bold uppercase" style={{ color: "var(--glass-text-muted)" }}>{f.label}</p>
              <p className="font-semibold text-sm mt-1" style={{ color: "var(--glass-text)" }}>{f.value}</p>
            </div>
          ))}
          <div>
            <p className="text-[11px] font-bold uppercase" style={{ color: "var(--glass-text-muted)" }}>Resume</p>
            {c.resume_url ? (
              <a href={c.resume_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[var(--primary)] text-sm font-bold hover:underline mt-1">
                <FiFileText size={14} /> View Resume
              </a>
            ) : (
              <p className="font-medium text-sm mt-1" style={{ color: "var(--glass-text-muted)" }}>—</p>
            )}
          </div>
        </div>
      </div>

      <div className={innerCard} style={innerBorder}>
        <h3 className="text-sm font-bold mb-3" style={{ color: "var(--glass-text)" }}>Move to Next Stage</h3>
        <div className="flex flex-wrap gap-2">
          {nextStages.filter((s) => s !== "rejected").map((s) => (
            <button key={s} onClick={() => onStageChange(s)} className="flex items-center gap-1.5 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg transition-colors shadow-sm">
              <FiCheckCircle size={16} /> {STAGES[s].label}
            </button>
          ))}
          {nextStages.includes("rejected") && (
            <button onClick={() => onStageChange("rejected")} className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg transition-colors shadow-sm">
              <FiXCircle size={16} /> Reject
            </button>
          )}
        </div>
      </div>

      <div className={innerCard} style={innerBorder}>
        <h3 className="text-sm font-bold mb-3" style={{ color: "var(--glass-text)" }}>Manual Actions</h3>
        <button onClick={handleEmail} className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold bg-[var(--primary-soft)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white px-4 py-2.5 rounded-lg transition-colors w-full border border-[var(--primary-border)]">
          <FiMail size={16} /> Send Acknowledgement Email
        </button>
      </div>
    </div>
  );
}

function InterviewsTab({ app, interviews, interviewers, onReload }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    round_name: "Tech Round", interviewer_id: "", scheduled_at: "",
    duration_minutes: 45, mode: "video", meeting_link: "", notes: "",
  });
  const [feedbackFor, setFeedbackFor] = useState(null);

  const handleSchedule = async (e) => {
    e.preventDefault();
    try {
      await hiringAPI.scheduleInterview(app.id, {
        ...form,
        interviewer_id: form.interviewer_id ? Number(form.interviewer_id) : null,
        duration_minutes: Number(form.duration_minutes),
        scheduled_at: new Date(form.scheduled_at).toISOString(),
      });
      toast.success("Interview scheduled!");
      setShowForm(false);
      onReload();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Schedule failed");
    }
  };

  const handleFeedback = async (interviewId, data) => {
    try {
      await hiringAPI.submitFeedback(interviewId, data);
      toast.success("Feedback submitted!");
      setFeedbackFor(null);
      onReload();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Feedback failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center gap-2">
        <h3 className="text-sm font-bold" style={{ color: "var(--glass-text)" }}>Interview Rounds ({interviews.length})</h3>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-1.5 text-xs font-bold bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2 rounded-lg transition-colors shadow-sm">
          <FiCalendar size={14} /> Schedule
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSchedule} className={`${innerCard} space-y-3 animate-in fade-in`} style={innerBorder}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Round Name</label>
              <input required value={form.round_name} onChange={(e) => setForm({ ...form, round_name: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Interviewer</label>
              <select value={form.interviewer_id} onChange={(e) => setForm({ ...form, interviewer_id: e.target.value })} className={inputCls}>
                <option value="">Unassigned</option>
                {interviewers.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Date & Time</label>
              <input type="datetime-local" required value={form.scheduled_at} onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Mode</label>
              <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })} className={inputCls}>
                {["video", "phone", "in-person"].map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="text-xs font-bold px-4 py-2 rounded-lg hover:bg-[var(--glass-hover)]" style={{ color: "var(--glass-text)" }}>Cancel</button>
            <button type="submit" className="text-xs font-bold px-4 py-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white rounded-lg shadow-sm">Schedule</button>
          </div>
        </form>
      )}

      {interviews.length === 0 && !showForm && (
        <p className="text-sm text-center py-8 rounded-xl border border-dashed" style={{ color: "var(--glass-text-muted)", borderColor: "var(--glass-border)" }}>
          No interviews scheduled yet.
        </p>
      )}

      <div className="space-y-3">
        {interviews.map((iv) => (
          <div key={iv.id} className={innerCard} style={innerBorder}>
            <div className="flex justify-between items-start gap-2 mb-2">
              <div className="min-w-0">
                <p className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
                  <FiVideo className="text-[var(--primary)] flex-shrink-0" />
                  <span className="truncate">Round {iv.round_no}: {iv.round_name}</span>
                </p>
                <p className="text-xs mt-1 flex items-center gap-2 flex-wrap" style={{ color: "var(--glass-text-muted)" }}>
                  <FiClock size={12} /> {fmtTime(iv.scheduled_at)} · {iv.duration_minutes} min · {iv.mode}
                </p>
                {iv.interviewer_name && (
                  <p className="text-xs mt-1 flex items-center gap-2" style={{ color: "var(--glass-text-muted)" }}>
                    <FiUser size={12} /> {iv.interviewer_name}
                  </p>
                )}
              </div>
              <span className={`flex-shrink-0 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${iv.status === "completed" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : iv.status === "scheduled" ? "bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary-border)]" : "bg-slate-100 text-slate-600 border-slate-200"}`}>
                {iv.status}
              </span>
            </div>

            {iv.score != null && (
              <div className="mt-3 p-3 rounded-lg border" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
                <p className="text-xs font-bold" style={{ color: "var(--glass-text)" }}>
                  Score: <span className="text-[var(--primary)]">{iv.score}/5</span>
                </p>
                <p className="text-xs mt-1 italic" style={{ color: "var(--glass-text-muted)" }}>"{iv.feedback}"</p>
              </div>
            )}

            <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t" style={innerBorder}>
              {iv.status === "scheduled" && (
                <button onClick={() => setFeedbackFor(iv.id)} className="text-xs font-bold text-[var(--primary)] hover:underline">+ Add Feedback</button>
              )}
              <button onClick={async () => {
                if (!window.confirm("Resend interview confirmation email?")) return;
                try {
                  const { data } = await hiringAPI.resendInterviewEmail(iv.id);
                  if (data.sent) toast.success("Interview email resent");
                  else toast.error(`Not sent: ${data.detail?.reason || "unknown"}`);
                } catch { toast.error("Failed to resend"); }
              }} className="text-xs font-bold text-[var(--glass-text-muted)] hover:text-[var(--primary)] hover:underline flex items-center gap-1">
                <FiMail size={12} /> Resend Email
              </button>
            </div>

            {feedbackFor === iv.id && (
              <FeedbackForm onSubmit={(d) => handleFeedback(iv.id, d)} onCancel={() => setFeedbackFor(null)} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function FeedbackForm({ onSubmit, onCancel }) {
  const [score, setScore] = useState(3);
  const [feedback, setFeedback] = useState("");
  return (
    <div className="mt-3 rounded-xl p-3 border bg-[var(--primary-soft)] border-[var(--primary-border)]">
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className="text-xs font-bold" style={{ color: "var(--glass-text)" }}>Score:</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setScore(n)}
            className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${score >= n ? "bg-[var(--primary)] text-white shadow-sm" : "bg-white text-slate-400 border border-[var(--glass-border)]"}`}
          >
            {n}
          </button>
        ))}
      </div>
      <textarea
        rows={2}
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Write feedback notes here..."
        className="w-full rounded-lg px-3 py-2 text-sm resize-none mb-3 outline-none focus:ring-2 focus:ring-[var(--primary-ring)] border border-[var(--glass-border)] bg-white/70"
      />
      <div className="flex justify-end gap-2">
        <button onClick={onCancel} className="text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-[var(--glass-hover)]" style={{ color: "var(--glass-text)" }}>Cancel</button>
        <button onClick={() => onSubmit({ score, feedback, status: "completed" })} disabled={!feedback.trim()} className="text-xs font-bold px-4 py-1.5 bg-[var(--primary)] text-white rounded-lg disabled:opacity-50">Submit</button>
      </div>
    </div>
  );
}

function OfferTab({ app, offers, onReload, onRefresh }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ctc: "", joining_bonus: "", designation: app.job_title, start_date: "", valid_until: "", notes: "" });

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await hiringAPI.createOffer(app.id, {
        ...form,
        ctc: Number(form.ctc),
        joining_bonus: form.joining_bonus ? Number(form.joining_bonus) : null,
        start_date: form.start_date || null,
        valid_until: form.valid_until || null,
      });
      toast.success("Offer created!");
      setShowForm(false);
      onReload();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Create failed");
    }
  };

  const handleSend = async (offerId) => {
    try {
      await hiringAPI.sendOffer(offerId);
      toast.success("Offer sent to candidate!");
      onReload();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Send failed");
    }
  };

  const handleHire = async () => {
    if (!window.confirm("Hire this candidate? This will create a User account and start onboarding.")) return;
    try {
      await hiringAPI.hire(app.id);
      toast.success("Candidate hired successfully!");
      onReload();
      onRefresh();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Hire failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center gap-2">
        <h3 className="text-sm font-bold" style={{ color: "var(--glass-text)" }}>Offers ({offers.length})</h3>
        {offers.length === 0 && !showForm && (
          <button onClick={() => setShowForm(true)} className="flex items-center gap-1.5 text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm">
            + Create Offer
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className={`${innerCard} space-y-3 animate-in fade-in`} style={innerBorder}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>CTC (₹) *</label>
              <input required type="number" value={form.ctc} onChange={(e) => setForm({ ...form, ctc: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Joining Bonus (₹)</label>
              <input type="number" value={form.joining_bonus} onChange={(e) => setForm({ ...form, joining_bonus: e.target.value })} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Designation</label>
              <input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Start Date</label>
              <input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1" style={{ color: "var(--glass-text-muted)" }}>Valid Until</label>
              <input type="date" value={form.valid_until} onChange={(e) => setForm({ ...form, valid_until: e.target.value })} className={inputCls} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="text-xs font-bold px-4 py-2 rounded-lg hover:bg-[var(--glass-hover)]" style={{ color: "var(--glass-text)" }}>Cancel</button>
            <button type="submit" className="text-xs font-bold px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-sm">Create Offer</button>
          </div>
        </form>
      )}

      {offers.length === 0 && !showForm && (
        <p className="text-sm text-center py-8 rounded-xl border border-dashed" style={{ color: "var(--glass-text-muted)", borderColor: "var(--glass-border)" }}>No offers generated yet.</p>
      )}

      <div className="space-y-3">
        {offers.map((o) => (
          <div key={o.id} className={`${innerCard} relative overflow-hidden`} style={innerBorder}>
            <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
            <div className="flex justify-between items-start gap-2 mb-3">
              <div className="min-w-0">
                <p className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>
                  ₹{Number(o.ctc).toLocaleString()} <span className="text-xs font-medium" style={{ color: "var(--glass-text-muted)" }}>CTC</span>
                </p>
                <p className="text-xs mt-1 truncate" style={{ color: "var(--glass-text-muted)" }}>{o.designation} · Starts {fmtDate(o.start_date)}</p>
              </div>
              <span className={`flex-shrink-0 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${o.status === "accepted" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : o.status === "declined" ? "bg-rose-50 text-rose-700 border-rose-200" : o.status === "sent" ? "bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary-border)]" : "bg-slate-100 text-slate-600 border-slate-200"}`}>
                {o.status}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t" style={innerBorder}>
              {o.status === "draft" && (
                <button onClick={() => handleSend(o.id)} className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-bold shadow-sm">Send to Candidate</button>
              )}
              {o.status === "accepted" && app.stage === "offer" && (
                <button onClick={handleHire} className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-1.5 shadow-sm">
                  <FiCheckCircle size={14} /> Hire Candidate
                </button>
              )}
              {o.status !== "draft" && (
                <button onClick={async () => {
                  if (!window.confirm("Resend offer email?")) return;
                  try {
                    const { data } = await hiringAPI.resendOfferEmail(o.id);
                    if (data.sent) toast.success("Offer email resent");
                    else toast.error(`Not sent: ${data.detail?.reason || "unknown"}`);
                  } catch { toast.error("Failed to resend"); }
                }} className="text-xs font-bold flex items-center gap-1 hover:text-[var(--primary)] hover:underline" style={{ color: "var(--glass-text-muted)" }}>
                  <FiMail size={12} /> Resend Email
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OnboardingTab({ app, onboarding, onReload }) {
  if (!onboarding) {
    return <div className="text-center py-12 text-sm" style={{ color: "var(--glass-text-muted)" }}>Onboarding starts after the candidate is hired.</div>;
  }

  const toggleTask = async (key) => {
    const updated = onboarding.tasks.map((t) => (t.key === key ? { ...t, done: !t.done } : t));
    await hiringAPI.updateOnboarding(app.id, { tasks: updated });
    onReload();
  };

  const done = onboarding.tasks.filter((t) => t.done).length;
  const total = onboarding.tasks.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className={innerCard} style={innerBorder}>
        <div className="flex justify-between items-center mb-2 gap-2">
          <h3 className="text-sm font-bold" style={{ color: "var(--glass-text)" }}>Onboarding Progress</h3>
          <span className="text-xs font-bold text-[var(--primary)] bg-[var(--primary-soft)] px-2 py-0.5 rounded-full">{done}/{total} ({pct}%)</span>
        </div>
        <div className="h-2.5 bg-[var(--glass-hover)] rounded-full overflow-hidden">
          <div className="h-full bg-[var(--primary)] transition-all duration-500 rounded-full" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className={`${innerCard} overflow-hidden p-0`} style={innerBorder}>
        <div className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
          {onboarding.tasks.map((t) => (
            <label key={t.key} className="flex items-start gap-3 p-4 cursor-pointer hover:bg-[var(--glass-hover)] transition-colors">
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(t.key)}
                className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-[var(--primary)] cursor-pointer flex-shrink-0"
              />
              <span className={`text-sm ${t.done ? "line-through" : "font-medium"}`} style={{ color: t.done ? "var(--glass-text-muted)" : "var(--glass-text)" }}>
                {t.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}