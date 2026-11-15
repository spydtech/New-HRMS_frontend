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
  FiInbox, FiChevronRight, FiFileText
} from "react-icons/fi";
import { toast } from "react-toastify";
import { hiringAPI, usersAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

const STAGES = {
  applied: { label: "Applied", color: "bg-slate-100 text-slate-700 border-slate-200" },
  screening: { label: "Screening", color: "bg-amber-50 text-amber-700 border-amber-200" },
  interview: { label: "Interview", color: "bg-primary-soft text-primary border-primary-border" },
  offer: { label: "Offer", color: "bg-purple-50 text-purple-700 border-purple-200" },
  hired: { label: "Hired", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  rejected: { label: "Rejected", color: "bg-rose-50 text-rose-700 border-rose-200" },
};

const VALID_TRANSITIONS = {
  applied: ["screening", "rejected"],
  screening: ["interview", "rejected"],
  interview: ["offer", "rejected"],
  offer: ["hired", "rejected"],
  rejected: ["applied"],
  hired: [],
};

const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' }) : "—";
const fmtTime = (iso) => iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" }) : "—";

// Builds a theme-colored avatar URL (ui-avatars expects hex, no #)
const avatarUrl = (name, primaryHex, size) => {
  const hex = (primaryHex || "#0098F1").replace("#", "");
  const s = size ? `&size=${size}` : "";
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name)}${s}`;
};

export default function Applications({ initialJobId }) {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedApp, setSelectedApp] = useState(null);
  const [interviewers, setInterviewers] = useState([]);

  const loadApps = useCallback(async ({ silent = false } = {}) => {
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
  }, [initialJobId, search]);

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
        setSelectedApp((prev) => prev ? { ...prev, stage: newStage } : null);
      }
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Stage change failed");
    }
  };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Hiring · Pipeline
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Applications</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Review candidates and move them through the hiring stages.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full md:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 pl-9 pr-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all shadow-sm"
            />
          </div>
          <button
            onClick={() => loadApps()}
            className="flex items-center gap-2 h-10 px-4 bg-white border border-slate-200 text-slate-700 hover:text-primary hover:border-primary rounded-lg text-sm font-semibold transition-colors shadow-sm"
          >
            <FiRefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>
      </div>

      {/* ─── Data Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
            <p className="text-sm font-medium text-slate-600">Loading applications...</p>
          </div>
        ) : apps.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
              <FiInbox size={28} className="text-slate-300" />
            </div>
            <h3 className="text-base font-semibold text-slate-800 mb-1">No applications found</h3>
            <p className="text-sm text-slate-500">Try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Candidate</th>
                  <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Job Title</th>
                  <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Stage</th>
                  <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Applied On</th>
                  <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">Interviews</th>
                  <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {apps.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/70 transition-colors group cursor-pointer" onClick={() => setSelectedApp(a)}>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={avatarUrl(a.candidate.name, primaryHex)}
                          alt=""
                          className="w-9 h-9 rounded-full border border-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-800">{a.candidate.name}</p>
                          <p className="text-[11px] text-slate-500">{a.candidate.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-5">
                      <p className="font-medium text-slate-700">{a.job_title}</p>
                    </td>
                    <td className="py-3 px-5">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${STAGES[a.stage]?.color || STAGES.applied.color}`}>
                        {STAGES[a.stage]?.label || a.stage}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-slate-600 font-medium">
                      {fmtDate(a.applied_at)}
                    </td>
                    <td className="py-3 px-5 text-center">
                      {a.interview_count > 0 ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary-soft text-primary font-bold text-xs">
                          {a.interview_count}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="py-3 px-5 text-right">
                      <button className="text-primary text-xs font-bold hover:underline inline-flex items-center gap-1">
                        View Details <FiChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ─── Candidate Drawer ─── */}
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

// ─────────────────────────────────────────────────────────────────────────────
// Candidate Drawer
// ─────────────────────────────────────────────────────────────────────────────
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
        } catch { /* ignore */ }
      }
    } catch (err) {
      toast.error("Failed to load application details");
    } finally {
      setLoading(false);
    }
  }, [app.id, app.stage]);

  useEffect(() => { loadAll(); }, [loadAll]);

  const nextStages = VALID_TRANSITIONS[app.stage] || [];

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end transition-opacity">
      <div className="bg-white w-full max-w-2xl h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <img
              src={avatarUrl(app.candidate.name, primaryHex, 128)}
              alt=""
              className="w-14 h-14 rounded-full border-2 border-white shadow-sm"
            />
            <div>
              <h2 className="text-xl font-bold text-slate-900">{app.candidate.name}</h2>
              <p className="text-sm text-slate-500 mt-0.5">{app.job_title}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors">
            <FiXCircle size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 px-6">
          {[
            { id: "overview", label: "Overview" },
            { id: "interviews", label: "Interviews" },
            { id: "offer", label: "Offer" },
            { id: "onboarding", label: "Onboarding" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
                tab === t.id
                  ? "border-primary text-primary"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-slate-400">
              <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
              <p className="text-sm font-medium">Loading details...</p>
            </div>
          ) : (
            <>
              {tab === "overview" && <OverviewTab app={app} nextStages={nextStages} onStageChange={(s) => onStageChange(app.id, s)} />}
              {tab === "interviews" && <InterviewsTab app={app} interviews={interviews} interviewers={interviewers} onReload={loadAll} />}
              {tab === "offer" && <OfferTab app={app} offers={offers} onReload={loadAll} onRefresh={onRefresh} />}
              {tab === "onboarding" && <OnboardingTab app={app} onboarding={onboarding} onReload={loadAll} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Tabs
// ─────────────────────────────────────────────────────────────────────────────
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
    <div className="space-y-6">
      {/* Details Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-3 text-sm">
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400"><FiMail size={14}/></div>
          <div><p className="text-[11px] font-bold text-slate-400 uppercase">Email</p><p className="font-medium text-slate-800">{c.email}</p></div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400"><FiUser size={14}/></div>
          <div><p className="text-[11px] font-bold text-slate-400 uppercase">Phone</p><p className="font-medium text-slate-800">{c.phone || "—"}</p></div>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Current CTC</p>
            <p className="font-semibold text-slate-800 mt-1">{c.current_ctc ? `₹${Number(c.current_ctc).toLocaleString()}` : "—"}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Expected CTC</p>
            <p className="font-semibold text-slate-800 mt-1">{c.expected_ctc ? `₹${Number(c.expected_ctc).toLocaleString()}` : "—"}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Notice Period</p>
            <p className="font-semibold text-slate-800 mt-1">{c.notice_period_days ? `${c.notice_period_days} days` : "—"}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase">Resume</p>
            {c.resume_url ? (
              <a href={c.resume_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary text-sm font-bold hover:underline mt-1">
                <FiFileText size={12} /> View Resume
              </a>
            ) : <p className="font-medium text-slate-800 mt-1">—</p>}
          </div>
        </div>
      </div>

      {/* Stage Actions */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
        <h3 className="text-sm font-bold text-slate-800 mb-3">Move to Next Stage</h3>
        <div className="flex flex-wrap gap-2">
          {nextStages.filter((s) => s !== "rejected").map((s) => (
            <button key={s} onClick={() => onStageChange(s)}
              className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-sm">
              <FiCheckCircle size={14} /> Move to {STAGES[s].label}
            </button>
          ))}
          {nextStages.includes("rejected") && (
            <button onClick={() => onStageChange("rejected")}
              className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-sm">
              <FiXCircle size={14} /> Reject Candidate
            </button>
          )}
        </div>
      </div>

      {/* Manual Actions */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
        <h3 className="text-sm font-bold text-slate-800 mb-3">Manual Email Actions</h3>
        <button onClick={handleEmail} className="flex items-center gap-2 text-xs font-bold bg-primary-soft text-primary hover:bg-primary-soft-strong px-4 py-2 rounded-lg transition-colors w-full justify-center">
          <FiMail size={14} /> Send Acknowledgement Email
        </button>
      </div>
    </div>
  );
}

function InterviewsTab({ app, interviews, interviewers, onReload }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ round_name: "Tech Round", interviewer_id: "", scheduled_at: "", duration_minutes: 45, mode: "video", meeting_link: "", notes: "" });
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
    } catch (err) { toast.error(err?.response?.data?.detail || "Schedule failed"); }
  };

  const handleFeedback = async (interviewId, data) => {
    try {
      await hiringAPI.submitFeedback(interviewId, data);
      toast.success("Feedback submitted!");
      setFeedbackFor(null);
      onReload();
    } catch (err) { toast.error(err?.response?.data?.detail || "Feedback failed"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-slate-800">Interview Rounds ({interviews.length})</h3>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 text-xs font-bold bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2 rounded-lg transition-colors shadow-sm">
          <FiCalendar size={14} /> Schedule Round
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSchedule} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3 mb-4 animate-in fade-in">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Round Name</label>
              <input required value={form.round_name} onChange={(e) => setForm({ ...form, round_name: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Interviewer</label>
              <select value={form.interviewer_id} onChange={(e) => setForm({ ...form, interviewer_id: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none">
                <option value="">Unassigned</option>
                {interviewers.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Date & Time</label>
              <input type="datetime-local" required value={form.scheduled_at} onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Mode</label>
              <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none">
                {["video", "phone", "in-person"].map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="text-xs font-bold px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
            <button type="submit" className="text-xs font-bold px-4 py-2 bg-primary hover:bg-primary-hover text-primary-foreground rounded-lg shadow-sm">Schedule</button>
          </div>
        </form>
      )}

      {interviews.length === 0 && !showForm && <p className="text-sm text-slate-500 text-center py-8 bg-white rounded-xl border border-slate-200 border-dashed">No interviews scheduled yet.</p>}

      <div className="space-y-3">
        {interviews.map((iv) => (
          <div key={iv.id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-sm font-bold text-slate-800 flex items-center gap-2"><FiVideo className="text-primary"/> Round {iv.round_no}: {iv.round_name}</p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-2"><FiClock size={12}/> {fmtTime(iv.scheduled_at)} · {iv.duration_minutes} min · {iv.mode}</p>
                {iv.interviewer_name && <p className="text-xs text-slate-500 mt-1 flex items-center gap-2"><FiUser size={12}/> {iv.interviewer_name}</p>}
              </div>
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${iv.status === "completed" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : iv.status === "scheduled" ? "bg-primary-soft text-primary border-primary-border" : "bg-slate-100 text-slate-600 border-slate-200"}`}>{iv.status}</span>
            </div>

            {iv.score != null && (
              <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="text-xs font-bold text-slate-700">Score: <span className="text-primary">{iv.score}/5</span></p>
                <p className="text-xs text-slate-600 mt-1 italic">"{iv.feedback}"</p>
              </div>
            )}

            <div className="flex gap-3 mt-3 pt-3 border-t border-slate-100">
              {iv.status === "scheduled" && (
                <button onClick={() => setFeedbackFor(iv.id)} className="text-xs font-bold text-primary hover:underline">+ Add Feedback</button>
              )}
              <button onClick={async () => {
                if (!window.confirm("Resend interview confirmation email?")) return;
                try {
                  const { data } = await hiringAPI.resendInterviewEmail(iv.id);
                  if (data.sent) toast.success("Interview email resent");
                  else toast.error(`Not sent: ${data.detail?.reason || "unknown"}`);
                } catch (err) { toast.error("Failed to resend"); }
              }} className="text-xs font-bold text-slate-500 hover:text-primary hover:underline flex items-center gap-1">
                <FiMail size={12}/> Resend Email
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
    <div className="mt-3 bg-primary-soft rounded-xl p-3 border border-primary-border">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-bold text-slate-700">Score:</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" onClick={() => setScore(n)}
            className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${score >= n ? "bg-primary text-primary-foreground shadow-sm" : "bg-white text-slate-400 border border-slate-200"}`}>
            {n}
          </button>
        ))}
      </div>
      <textarea rows={2} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Write feedback notes here..."
        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none mb-3 focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
      <div className="flex justify-end gap-2">
        <button onClick={onCancel} className="text-xs font-bold px-3 py-1.5 text-slate-600 hover:bg-slate-200 rounded-lg">Cancel</button>
        <button onClick={() => onSubmit({ score, feedback, status: "completed" })} disabled={!feedback.trim()} className="text-xs font-bold px-4 py-1.5 bg-primary text-primary-foreground rounded-lg disabled:opacity-50">Submit</button>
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
      await hiringAPI.createOffer(app.id, { ...form, ctc: Number(form.ctc), joining_bonus: form.joining_bonus ? Number(form.joining_bonus) : null, start_date: form.start_date || null, valid_until: form.valid_until || null });
      toast.success("Offer created!");
      setShowForm(false);
      onReload();
    } catch (err) { toast.error(err?.response?.data?.detail || "Create failed"); }
  };

  const handleSend = async (offerId) => {
    try {
      await hiringAPI.sendOffer(offerId);
      toast.success("Offer sent to candidate!");
      onReload();
    } catch (err) { toast.error(err?.response?.data?.detail || "Send failed"); }
  };

  const handleHire = async () => {
    if (!window.confirm("Hire this candidate? This will create a User account and start onboarding.")) return;
    try {
      await hiringAPI.hire(app.id);
      toast.success("Candidate hired successfully!");
      onReload();
      onRefresh();
    } catch (err) { toast.error(err?.response?.data?.detail || "Hire failed"); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-slate-800">Offers ({offers.length})</h3>
        {offers.length === 0 && !showForm && (
          <button onClick={() => setShowForm(true)} className="flex items-center gap-1.5 text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm">
            + Create Offer
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3 mb-4 animate-in fade-in">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">CTC (₹) *</label>
              <input required type="number" value={form.ctc} onChange={(e) => setForm({ ...form, ctc: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Joining Bonus (₹)</label>
              <input type="number" value={form.joining_bonus} onChange={(e) => setForm({ ...form, joining_bonus: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
            <div className="col-span-2">
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Designation</label>
              <input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Start Date</label>
              <input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">Valid Until</label>
              <input type="date" value={form.valid_until} onChange={(e) => setForm({ ...form, valid_until: e.target.value })} className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="text-xs font-bold px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
            <button type="submit" className="text-xs font-bold px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-sm">Create Offer</button>
          </div>
        </form>
      )}

      {offers.length === 0 && !showForm && <p className="text-sm text-slate-500 text-center py-8 bg-white rounded-xl border border-slate-200 border-dashed">No offers generated yet.</p>}

      <div className="space-y-3">
        {offers.map((o) => (
          <div key={o.id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-lg font-bold text-slate-800">₹{Number(o.ctc).toLocaleString()} <span className="text-xs font-medium text-slate-500">CTC</span></p>
                <p className="text-xs text-slate-500 mt-1">{o.designation} · Starts {fmtDate(o.start_date)}</p>
              </div>
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${o.status === "accepted" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : o.status === "declined" ? "bg-rose-50 text-rose-700 border-rose-200" : o.status === "sent" ? "bg-primary-soft text-primary border-primary-border" : "bg-slate-100 text-slate-600 border-slate-200"}`}>{o.status}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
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
                  } catch (err) { toast.error("Failed to resend"); }
                }} className="text-xs font-bold text-slate-500 hover:text-primary hover:underline flex items-center gap-1">
                  <FiMail size={12}/> Resend Email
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
    return <div className="text-center py-12 text-slate-500 text-sm">Onboarding starts after the candidate is hired.</div>;
  }

  const toggleTask = async (key) => {
    const updated = onboarding.tasks.map((t) => t.key === key ? { ...t, done: !t.done } : t);
    await hiringAPI.updateOnboarding(app.id, { tasks: updated });
    onReload();
  };

  const done = onboarding.tasks.filter((t) => t.done).length;
  const total = onboarding.tasks.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-bold text-slate-800">Onboarding Progress</h3>
          <span className="text-xs font-bold text-primary bg-primary-soft px-2 py-0.5 rounded-full">{done}/{total} ({pct}%)</span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all duration-500 rounded-full" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {onboarding.tasks.map((t) => (
            <label key={t.key} className="flex items-start gap-3 p-4 cursor-pointer hover:bg-slate-50 transition-colors">
              <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.key)}
                className="mt-0.5 w-4 h-4 accent-[var(--primary)] rounded border-slate-300 focus:ring-primary cursor-pointer" />
              <span className={`text-sm ${t.done ? "line-through text-slate-400" : "text-slate-700 font-medium"}`}>
                {t.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}