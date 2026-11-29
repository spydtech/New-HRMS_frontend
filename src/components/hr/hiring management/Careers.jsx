// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { FaBriefcase, FaMapMarkerAlt, FaClock } from "react-icons/fa";
// import { careersAPI } from "../../../services/api";

// export function CareersList() {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     (async () => {
//       try { const { data } = await careersAPI.listJobs(); setJobs(data || []); }
//       catch { /* ignore */ }
//       finally { setLoading(false); }
//     })();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold text-[#2A546D] mb-2">Careers</h1>
//         <p className="text-gray-600 mb-8">Join our team — explore open roles below</p>

//         {loading && <p className="text-center text-gray-500">Loading…</p>}
//         {!loading && jobs.length === 0 && (
//           <p className="text-center text-gray-500 py-12">No openings right now. Check back soon!</p>
//         )}

//         <div className="space-y-3">
//           {jobs.map((j) => (
//             <button key={j.slug} onClick={() => navigate(`/careers/${j.slug}`)}
//               className="w-full text-left bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:shadow-md transition">
//               <h2 className="text-lg font-bold text-gray-900">{j.title}</h2>
//               <div className="flex flex-wrap gap-3 text-sm text-gray-600 mt-2">
//                 <span className="flex items-center gap-1"><FaBriefcase size={12} /> {j.department || "—"}</span>
//                 <span className="flex items-center gap-1"><FaMapMarkerAlt size={12} /> {j.location || "Remote"}</span>
//                 <span className="flex items-center gap-1"><FaClock size={12} /> {j.employment_type}</span>
//               </div>
//               {j.salary_min && (
//                 <p className="text-xs text-emerald-700 mt-2 font-semibold">
//                   ₹{Number(j.salary_min).toLocaleString()} – ₹{Number(j.salary_max || 0).toLocaleString()}
//                 </p>
//               )}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export function JobApply() {
//   const { slug } = useParams();
//   const [job, setJob] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [success, setSuccess] = useState(null);
//   const [error, setError] = useState("");
//   const [form, setForm] = useState({
//     name: "", email: "", phone: "", portfolio_url: "", linkedin_url: "",
//     current_ctc: "", expected_ctc: "", notice_period_days: "",
//   });
//   const [resume, setResume] = useState(null);

//   useEffect(() => {
//     (async () => {
//       try { const { data } = await careersAPI.getJob(slug); setJob(data); }
//       catch { setError("This job is no longer accepting applications."); }
//       finally { setLoading(false); }
//     })();
//   }, [slug]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true); setError("");
//     try {
//       const fd = new FormData();
//       Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
//       if (resume) fd.append("resume", resume);
//       const { data } = await careersAPI.apply(slug, fd);
//       setSuccess(data);
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Submission failed");
//     } finally { setSubmitting(false); }
//   };

//   if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading…</div>;
//   if (!job) return <div className="min-h-screen flex items-center justify-center text-red-500">{error || "Job not found"}</div>;

//   if (success) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-lg shadow p-8 text-center">
//           <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center mb-4 text-3xl">✓</div>
//           <h2 className="text-xl font-bold text-[#2A546D] mb-2">Application Submitted!</h2>
//           <p className="text-sm text-gray-600 mb-4">
//             Save this link to track your application status:
//           </p>
//           <a href={`/careers/status/${success.status_token}`}
//             className="text-xs text-blue-600 underline break-all">
//             {window.location.origin}/careers/status/{success.status_token}
//           </a>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4">
//       <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6 md:p-8">
//         <h1 className="text-2xl font-bold text-[#2A546D] mb-1">{job.title}</h1>
//         <p className="text-sm text-gray-500 mb-6">
//           {job.department || "—"} · {job.location || "Remote"} · {job.employment_type}
//         </p>

//         {job.description && (
//           <div className="mb-4">
//             <h3 className="text-sm font-bold text-[#2A546D] mb-1">About this role</h3>
//             <p className="text-sm text-gray-700 whitespace-pre-line">{job.description}</p>
//           </div>
//         )}
//         {job.requirements && (
//           <div className="mb-6">
//             <h3 className="text-sm font-bold text-[#2A546D] mb-1">Requirements</h3>
//             <p className="text-sm text-gray-700 whitespace-pre-line">{job.requirements}</p>
//           </div>
//         )}

//         <hr className="my-6" />
//         <h2 className="text-lg font-bold text-[#2A546D] mb-4">Apply for this position</h2>
//         {error && <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>}

//         <form onSubmit={handleSubmit} className="space-y-3">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//             <div>
//               <label className="block text-xs font-semibold mb-1">Full Name *</label>
//               <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold mb-1">Email *</label>
//               <input required type="email" value={form.email}
//                 onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold mb-1">Phone</label>
//               <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold mb-1">LinkedIn URL</label>
//               <input value={form.linkedin_url}
//                 onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold mb-1">Current CTC (₹)</label>
//               <input type="number" value={form.current_ctc}
//                 onChange={(e) => setForm({ ...form, current_ctc: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold mb-1">Expected CTC (₹)</label>
//               <input type="number" value={form.expected_ctc}
//                 onChange={(e) => setForm({ ...form, expected_ctc: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold mb-1">Notice Period (days)</label>
//               <input type="number" value={form.notice_period_days}
//                 onChange={(e) => setForm({ ...form, notice_period_days: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold mb-1">Portfolio URL</label>
//               <input value={form.portfolio_url}
//                 onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
//                 className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#2A546D]" />
//             </div>
//           </div>
//           <div>
//             <label className="block text-xs font-semibold mb-1">Resume (PDF, DOC — max 10 MB)</label>
//             <input type="file" accept=".pdf,.doc,.docx"
//               onChange={(e) => setResume(e.target.files[0])}
//               className="w-full text-sm" />
//           </div>
//           <button type="submit" disabled={submitting}
//             className="w-full bg-[#2A546D] hover:bg-[#1f4256] text-white font-semibold py-3 rounded-lg disabled:opacity-60">
//             {submitting ? "Submitting…" : "Submit Application"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export function ApplicationStatus() {
//   const { token } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [responding, setResponding] = useState(false);

//   const load = async () => {
//     try { const { data } = await careersAPI.status(token); setData(data); }
//     catch { setError("Application not found."); }
//     finally { setLoading(false); }
//   };
//   useEffect(() => { load(); /* eslint-disable-line */ }, [token]);

//   const handleOffer = async (action) => {
//     setResponding(true);
//     try {
//       if (action === "accept") await careersAPI.acceptOffer(token);
//       else await careersAPI.declineOffer(token);
//       await load();
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Failed to respond");
//     } finally { setResponding(false); }
//   };

//   if (loading) return <div className="min-h-screen flex items-center justify-center">Loading…</div>;
//   if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4">
//       <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
//         <h1 className="text-2xl font-bold text-[#2A546D] mb-1">Application Status</h1>
//         <p className="text-sm text-gray-500 mb-6">{data.job_title} · {data.candidate_name}</p>

//         <div className="mb-6">
//           <p className="text-xs text-gray-500 mb-1">Current Stage</p>
//           <p className="text-lg font-bold text-[#0098F1] capitalize">{data.stage}</p>
//         </div>

//         {data.interviews.length > 0 && (
//           <div className="mb-6">
//             <h3 className="text-sm font-bold mb-2">Interview Rounds</h3>
//             <div className="space-y-2">
//               {data.interviews.map((iv) => (
//                 <div key={iv.round_no} className="border rounded p-3 bg-gray-50">
//                   <p className="text-sm font-semibold">Round {iv.round_no}: {iv.round_name}</p>
//                   <p className="text-xs text-gray-500">
//                     {new Date(iv.scheduled_at).toLocaleString()} · {iv.mode} · {iv.status}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {data.offer && (
//           <div className="border-2 border-purple-200 bg-purple-50 rounded-lg p-4">
//             <h3 className="text-sm font-bold text-purple-800 mb-2">Offer</h3>
//             <p className="text-sm"><b>CTC:</b> ₹{Number(data.offer.ctc).toLocaleString()}</p>
//             <p className="text-sm"><b>Designation:</b> {data.offer.designation}</p>
//             <p className="text-sm"><b>Start:</b> {data.offer.start_date || "—"}</p>
//             <p className="text-sm mb-3"><b>Status:</b> <b className="capitalize">{data.offer.status}</b></p>
//             {data.offer.status === "sent" && (
//               <div className="flex gap-2">
//                 <button onClick={() => handleOffer("accept")} disabled={responding}
//                   className="bg-emerald-600 text-white px-4 py-2 rounded text-sm font-semibold">Accept Offer</button>
//                 <button onClick={() => handleOffer("decline")} disabled={responding}
//                   className="border border-red-500 text-red-600 px-4 py-2 rounded text-sm font-semibold">Decline</button>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }






// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   FiBriefcase, FiMapPin, FiClock, FiDollarSign, FiSearch,
//   FiCheckCircle, FiUploadCloud, FiLink, FiArrowLeft,
//   FiCalendar, FiVideo, FiAward, FiCheck, FiX, FiChevronRight
// } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { careersAPI } from "../../../services/api";

// // ─────────────────────────────────────────────────────────────────────────────
// // 1. Careers List (Grid View)
// // ─────────────────────────────────────────────────────────────────────────────
// export function CareersList() {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await careersAPI.listJobs();
//         setJobs(data || []);
//       } catch {
//         toast.error("Failed to load open roles");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const filteredJobs = jobs.filter(j =>
//     j.title.toLowerCase().includes(search.toLowerCase()) ||
//     (j.department || "").toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
//             Join Our Team
//           </h1>
//           <p className="text-lg text-slate-500 max-w-2xl mx-auto">
//             Explore open roles and help us build the future. We're always looking for passionate people.
//           </p>
//         </div>

//         {/* Search Bar */}
//         <div className="max-w-xl mx-auto mb-10 relative">
//           <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//           <input
//             type="text"
//             placeholder="Search by role or department..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full h-12 pl-11 pr-4 bg-white border border-slate-200 rounded-xl text-slate-700 shadow-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//           />
//         </div>

//         {/* Job Grid */}
//         {loading ? (
//           <div className="flex justify-center py-20">
//             <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
//           </div>
//         ) : filteredJobs.length === 0 ? (
//           <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
//             <FiBriefcase size={40} className="mx-auto text-slate-300 mb-3" />
//             <p className="text-slate-500 font-medium">No open positions right now.</p>
//             <p className="text-sm text-slate-400 mt-1">Check back soon or try a different search.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredJobs.map((j) => (
//               <button
//                 key={j.slug}
//                 onClick={() => navigate(`/careers/${j.slug}`)}
//                 className="bg-white rounded-2xl border border-slate-200 p-6 text-left shadow-sm hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-200 group flex flex-col"
//               >
//                 <h2 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-1">
//                   {j.title}
//                 </h2>

//                 <div className="flex flex-wrap gap-2 mt-3 mb-4">
//                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200 uppercase tracking-wider">
//                     <FiBriefcase size={12} /> {j.department || "General"}
//                   </span>
//                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-primary-soft text-primary border border-primary-border uppercase tracking-wider">
//                     <FiMapPin size={12} /> {j.location || "Remote"}
//                   </span>
//                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-100 uppercase tracking-wider">
//                     <FiClock size={12} /> {j.employment_type}
//                   </span>
//                 </div>

//                 <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between w-full">
//                   <p className="text-sm font-bold text-emerald-600 flex items-center gap-1">
//                     {j.salary_min ? (
//                       <><FiDollarSign size={14} /> {Number(j.salary_min).toLocaleString()} – {Number(j.salary_max || 0).toLocaleString()}</>
//                     ) : "Salary Undisclosed"}
//                   </p>
//                   <span className="text-primary text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
//                     Apply <FiChevronRight size={14} />
//                   </span>
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────────────────────
// // 2. Job Apply (Form View)
// // ─────────────────────────────────────────────────────────────────────────────
// export function JobApply() {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const [job, setJob] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [success, setSuccess] = useState(null);
//   const [error, setError] = useState("");
//   const [copied, setCopied] = useState(false);

//   const [form, setForm] = useState({
//     name: "", email: "", phone: "", portfolio_url: "", linkedin_url: "",
//     current_ctc: "", expected_ctc: "", notice_period_days: "",
//   });
//   const [resume, setResume] = useState(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await careersAPI.getJob(slug);
//         setJob(data);
//       } catch {
//         setError("This job is no longer accepting applications.");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [slug]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError("");
//     try {
//       const fd = new FormData();
//       Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
//       if (resume) fd.append("resume", resume);
//       const { data } = await careersAPI.apply(slug, fd);
//       setSuccess(data);
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Submission failed. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const copyLink = () => {
//     navigator.clipboard.writeText(`${window.location.origin}/careers/status/${success.status_token}`);
//     setCopied(true);
//     toast.success("Tracking link copied!");
//     setTimeout(() => setCopied(false), 2000);
//   };

//   if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div></div>;
//   if (!job) return <div className="min-h-screen flex items-center justify-center text-rose-500 font-bold text-lg bg-slate-50">{error || "Job not found"}</div>;

//   if (success) {
//     return (
//       <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
//         <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl p-8 text-center animate-in zoom-in-95 duration-300">
//           <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full mx-auto flex items-center justify-center mb-6 border-4 border-white shadow-sm">
//             <FiCheckCircle size={40} />
//           </div>
//           <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Application Submitted!</h2>
//           <p className="text-sm text-slate-500 mb-6">
//             Thank you for applying for the <strong className="text-slate-800">{job.title}</strong> role. We will review your application soon.
//           </p>
//           <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-2 mb-6">
//             <input type="text" readOnly value={`${window.location.origin}/careers/status/${success.status_token}`} className="flex-1 bg-transparent text-xs text-slate-600 outline-none" />
//             <button onClick={copyLink} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${copied ? "bg-emerald-100 text-emerald-700" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"}`}>
//               {copied ? <><FiCheck size={12}/> Copied</> : <><FiLink size={12}/> Copy</>}
//             </button>
//           </div>
//           <button onClick={() => navigate("/careers")} className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors">
//             Back to Careers
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 py-10 px-4">
//       <div className="max-w-3xl mx-auto">
//         <button onClick={() => navigate("/careers")} className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary mb-6 transition-colors">
//           <FiArrowLeft /> Back to all roles
//         </button>

//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
//           {/* Job Header */}
//           <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
//             <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{job.title}</h1>
//             <div className="flex flex-wrap gap-3 text-sm font-medium text-slate-600 mt-3">
//               <span className="flex items-center gap-1.5"><FiBriefcase size={14} className="text-primary"/> {job.department || "General"}</span>
//               <span className="flex items-center gap-1.5"><FiMapPin size={14} className="text-primary"/> {job.location || "Remote"}</span>
//               <span className="flex items-center gap-1.5"><FiClock size={14} className="text-primary"/> {job.employment_type}</span>
//             </div>
//           </div>

//           {/* Job Description */}
//           <div className="p-8 bg-slate-50/50">
//             {job.description && (
//               <div className="mb-6">
//                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">About the Role</h3>
//                 <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{job.description}</p>
//               </div>
//             )}
//             {job.requirements && (
//               <div>
//                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Requirements</h3>
//                 <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{job.requirements}</p>
//               </div>
//             )}
//           </div>

//           {/* Application Form */}
//           <div className="p-8 border-t border-slate-200">
//             <h2 className="text-xl font-bold text-slate-900 mb-6">Apply for this position</h2>

//             {error && <div className="mb-6 text-sm font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">{error}</div>}

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">Full Name <span className="text-rose-500">*</span></label>
//                   <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">Email <span className="text-rose-500">*</span></label>
//                   <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
//                   <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">LinkedIn Profile</label>
//                   <input value={form.linkedin_url} onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">Current CTC (₹)</label>
//                   <input type="number" value={form.current_ctc} onChange={(e) => setForm({ ...form, current_ctc: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">Expected CTC (₹)</label>
//                   <input type="number" value={form.expected_ctc} onChange={(e) => setForm({ ...form, expected_ctc: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">Notice Period (days)</label>
//                   <input type="number" value={form.notice_period_days} onChange={(e) => setForm({ ...form, notice_period_days: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">Portfolio URL</label>
//                   <input value={form.portfolio_url} onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })} className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all" />
//                 </div>
//               </div>

//               {/* Resume Upload */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1">Resume / CV</label>
//                 <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-xl hover:border-primary hover:bg-primary-soft transition-colors bg-slate-50 relative cursor-pointer group">
//                   <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files[0])} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
//                   <div className="space-y-1 text-center">
//                     <FiUploadCloud className="mx-auto h-10 w-10 text-slate-400 group-hover:text-primary transition-colors" />
//                     <div className="flex text-sm text-slate-600 justify-center">
//                       <span className="relative rounded-md font-bold text-primary focus-within:outline-none">
//                         {resume ? resume.name : "Upload a file"}
//                       </span>
//                       <p className="pl-1">or drag and drop</p>
//                     </div>
//                     <p className="text-xs text-slate-400">PDF, DOC, DOCX up to 10MB</p>
//                   </div>
//                 </div>
//               </div>

//               <button type="submit" disabled={submitting} className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm rounded-xl shadow-md shadow-primary transition-all disabled:opacity-60 flex items-center justify-center gap-2">
//                 {submitting ? <><div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"/> Submitting...</> : "Submit Application"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────────────────────
// // 3. Application Status (Timeline View)
// // ─────────────────────────────────────────────────────────────────────────────
// export function ApplicationStatus() {
//   const { token } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [responding, setResponding] = useState(false);

//   const load = async () => {
//     try {
//       const { data } = await careersAPI.status(token);
//       setData(data);
//     } catch {
//       setError("Application not found. Please check your link.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { load(); /* eslint-disable-line */ }, [token]);

//   const handleOffer = async (action) => {
//     setResponding(true);
//     try {
//       if (action === "accept") await careersAPI.acceptOffer(token);
//       else await careersAPI.declineOffer(token);
//       toast.success(`Offer ${action}ed successfully!`);
//       await load();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to respond");
//     } finally {
//       setResponding(false);
//     }
//   };

//   if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div></div>;
//   if (error) return <div className="min-h-screen flex items-center justify-center text-rose-500 font-bold text-lg bg-slate-50">{error}</div>;

//   const stages = ["applied", "screening", "interview", "offer", "hired"];
//   const currentStageIndex = stages.indexOf(data.stage);

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-4">
//       <div className="max-w-3xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-6">
//           <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Application Status</h1>
//           <p className="text-sm text-slate-500 mb-8">{data.job_title} · {data.candidate_name}</p>

//           {/* Timeline Stepper */}
//           <div className="relative flex justify-between items-center w-full mb-4">
//             <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 rounded-full z-0"></div>
//             <div
//               className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full z-0 transition-all duration-500"
//               style={{ width: `${(Math.max(0, currentStageIndex) / (stages.length - 1)) * 100}%` }}
//             ></div>

//             {stages.map((stage, idx) => {
//               const isCompleted = idx <= currentStageIndex;
//               const isCurrent = idx === currentStageIndex;
//               if (data.stage === "rejected" && stage !== "applied" && stage !== "hired") return null;

//               return (
//                 <div key={stage} className="relative z-10 flex flex-col items-center gap-2">
//                   <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
//                     isCompleted ? "bg-primary border-primary text-primary-foreground" : "bg-white border-slate-200 text-slate-300"
//                   } ${isCurrent ? "ring-4 ring-primary-soft scale-110" : ""}`}>
//                     {isCompleted ? <FiCheck size={14} strokeWidth={3} /> : <div className="w-2 h-2 rounded-full bg-current" />}
//                   </div>
//                   <span className={`text-[10px] uppercase tracking-wider font-bold hidden sm:block ${isCurrent ? "text-primary" : isCompleted ? "text-slate-700" : "text-slate-400"}`}>
//                     {stage}
//                   </span>
//                 </div>
//               );
//             })}
//           </div>

//           {data.stage === "rejected" && (
//             <div className="mt-6 bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-3 text-rose-700">
//               <FiX size={20} className="flex-shrink-0" />
//               <p className="text-sm font-semibold">We've decided to move forward with other candidates at this time. Thank you for applying.</p>
//             </div>
//           )}
//         </div>

//         {/* Interviews Section */}
//         {data.interviews && data.interviews.length > 0 && (
//           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-6">
//             <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><FiCalendar className="text-primary"/> Interview Rounds</h3>
//             <div className="space-y-4">
//               {data.interviews.map((iv) => (
//                 <div key={iv.round_no} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50">
//                   <div className="w-10 h-10 rounded-full bg-primary-soft text-primary flex items-center justify-center flex-shrink-0">
//                     <FiVideo size={18} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-bold text-slate-800">Round {iv.round_no}: {iv.round_name}</p>
//                     <p className="text-xs text-slate-500 mt-1">{new Date(iv.scheduled_at).toLocaleString()} · {iv.mode}</p>
//                     <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white border border-slate-200 text-slate-600">{iv.status}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Offer Section */}
//         {data.offer && (
//           <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl border border-purple-200 shadow-sm p-8 relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-bl-full opacity-50 pointer-events-none"></div>

//             <h3 className="text-xl font-extrabold text-purple-900 mb-1 flex items-center gap-2">
//               <FiAward className="text-purple-600" size={24} /> Job Offer
//             </h3>
//             <p className="text-sm text-purple-700 mb-6">We are thrilled to extend this offer to you!</p>

//             <div className="grid grid-cols-2 gap-4 mb-6">
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">Annual CTC</p>
//                 <p className="text-lg font-extrabold text-slate-900">₹{Number(data.offer.ctc).toLocaleString()}</p>
//               </div>
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">Designation</p>
//                 <p className="text-sm font-bold text-slate-900 mt-1">{data.offer.designation}</p>
//               </div>
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">Start Date</p>
//                 <p className="text-sm font-bold text-slate-900 mt-1">{data.offer.start_date || "TBD"}</p>
//               </div>
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">Status</p>
//                 <p className="text-sm font-bold text-slate-900 capitalize mt-1">{data.offer.status}</p>
//               </div>
//             </div>

//             {data.offer.status === "sent" && (
//               <div className="flex flex-col sm:flex-row gap-3">
//                 <button onClick={() => handleOffer("accept")} disabled={responding} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2">
//                   {responding ? "Processing..." : <><FiCheckCircle /> Accept Offer</>}
//                 </button>
//                 <button onClick={() => handleOffer("decline")} disabled={responding} className="flex-1 bg-white border-2 border-rose-200 text-rose-600 hover:bg-rose-50 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
//                   {responding ? "Processing..." : <><FiX /> Decline</>}
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// // src/components/hr/hiring management/Careers.jsx
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams, useSearchParams } from "react-router-dom";
// import {
//   FiBriefcase, FiMapPin, FiClock, FiDollarSign, FiSearch,
//   FiCheckCircle, FiUploadCloud, FiLink, FiArrowLeft,
//   FiCalendar, FiVideo, FiAward, FiCheck, FiX, FiChevronRight
// } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { careersAPI } from "../../../services/api";

// // ─────────────────────────────────────────────────────────────────────────────
// // 1. Careers List — reads `?company=<slug>` from URL
// // ─────────────────────────────────────────────────────────────────────────────
// export function CareersList() {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();

//   const companySlug = searchParams.get("company") || ""; // ✅ Read from URL

//   useEffect(() => {
//     if (!companySlug) {
//       setLoading(false);
//       return;
//     }
//     (async () => {
//       try {
//         const { data } = await careersAPI.listJobs(companySlug);
//         setJobs(data || []);
//       } catch {
//         toast.error("Failed to load open roles");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [companySlug]);

//   const filteredJobs = jobs.filter(
//     (j) =>
//       j.title.toLowerCase().includes(search.toLowerCase()) ||
//       (j.department || "").toLowerCase().includes(search.toLowerCase())
//   );

//   if (!companySlug) {
//     return (
//       <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
//           <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-500 mx-auto flex items-center justify-center mb-4">
//             <FiBriefcase size={28} />
//           </div>
//           <h1 className="text-xl font-bold text-slate-900 mb-2">Company Not Specified</h1>
//           <p className="text-sm text-slate-500 mb-4">
//             This careers page needs a company identifier. Please use the direct link
//             provided by the company's HR team.
//           </p>
//           <p className="text-xs text-slate-400">
//             Example:{" "}
//             <code className="bg-slate-100 px-1.5 py-0.5 rounded">
//               /careers?company=acme
//             </code>
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-12">
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
//             Join Our Team
//           </h1>
//           <p className="text-lg text-slate-500 max-w-2xl mx-auto">
//             Explore open roles and help us build the future.
//           </p>
//         </div>

//         <div className="max-w-xl mx-auto mb-10 relative">
//           <FiSearch
//             className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//             size={18}
//           />
//           <input
//             type="text"
//             placeholder="Search by role or department..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full h-12 pl-11 pr-4 bg-white border border-slate-200 rounded-xl text-slate-700 shadow-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//           />
//         </div>

//         {loading ? (
//           <div className="flex justify-center py-20">
//             <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
//           </div>
//         ) : filteredJobs.length === 0 ? (
//           <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
//             <FiBriefcase size={40} className="mx-auto text-slate-300 mb-3" />
//             <p className="text-slate-500 font-medium">No open positions right now.</p>
//             <p className="text-sm text-slate-400 mt-1">
//               Check back soon or try a different search.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredJobs.map((j) => (
//               <button
//                 key={j.slug}
//                 onClick={() => navigate(`/careers/${j.slug}`)}
//                 className="bg-white rounded-2xl border border-slate-200 p-6 text-left shadow-sm hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-200 group flex flex-col"
//               >
//                 <h2 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-1">
//                   {j.title}
//                 </h2>

//                 <div className="flex flex-wrap gap-2 mt-3 mb-4">
//                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200 uppercase tracking-wider">
//                     <FiBriefcase size={12} /> {j.department || "General"}
//                   </span>
//                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-primary-soft text-primary border border-primary-border uppercase tracking-wider">
//                     <FiMapPin size={12} /> {j.location || "Remote"}
//                   </span>
//                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-100 uppercase tracking-wider">
//                     <FiClock size={12} /> {j.employment_type}
//                   </span>
//                 </div>

//                 <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between w-full">
//                   <p className="text-sm font-bold text-emerald-600 flex items-center gap-1">
//                     {j.salary_min ? (
//                       <>
//                         <FiDollarSign size={14} />{" "}
//                         {Number(j.salary_min).toLocaleString()} –{" "}
//                         {Number(j.salary_max || 0).toLocaleString()}
//                       </>
//                     ) : (
//                       "Salary Undisclosed"
//                     )}
//                   </p>
//                   <span className="text-primary text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
//                     Apply <FiChevronRight size={14} />
//                   </span>
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────────────────────
// // 2. Job Apply (Form View) — no changes needed
// // ─────────────────────────────────────────────────────────────────────────────
// export function JobApply() {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const [job, setJob] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [success, setSuccess] = useState(null);
//   const [error, setError] = useState("");
//   const [copied, setCopied] = useState(false);

//   const [form, setForm] = useState({
//     name: "", email: "", phone: "", portfolio_url: "", linkedin_url: "",
//     current_ctc: "", expected_ctc: "", notice_period_days: "",
//   });
//   const [resume, setResume] = useState(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await careersAPI.getJob(slug);
//         setJob(data);
//       } catch {
//         setError("This job is no longer accepting applications.");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [slug]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError("");
//     try {
//       const fd = new FormData();
//       Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
//       if (resume) fd.append("resume", resume);
//       const { data } = await careersAPI.apply(slug, fd);
//       setSuccess(data);
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Submission failed. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const copyLink = () => {
//     navigator.clipboard.writeText(
//       `${window.location.origin}/careers/status/${success.status_token}`
//     );
//     setCopied(true);
//     toast.success("Tracking link copied!");
//     setTimeout(() => setCopied(false), 2000);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50">
//         <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
//       </div>
//     );
//   }
//   if (!job) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-rose-500 font-bold text-lg bg-slate-50">
//         {error || "Job not found"}
//       </div>
//     );
//   }

//   if (success) {
//     return (
//       <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
//         <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl p-8 text-center animate-in zoom-in-95 duration-300">
//           <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full mx-auto flex items-center justify-center mb-6 border-4 border-white shadow-sm">
//             <FiCheckCircle size={40} />
//           </div>
//           <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
//             Application Submitted!
//           </h2>
//           <p className="text-sm text-slate-500 mb-6">
//             Thank you for applying for the{" "}
//             <strong className="text-slate-800">{job.title}</strong> role. We will
//             review your application soon.
//           </p>
//           <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-2 mb-6">
//             <input
//               type="text"
//               readOnly
//               value={`${window.location.origin}/careers/status/${success.status_token}`}
//               className="flex-1 bg-transparent text-xs text-slate-600 outline-none"
//             />
//             <button
//               onClick={copyLink}
//               className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
//                 copied
//                   ? "bg-emerald-100 text-emerald-700"
//                   : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
//               }`}
//             >
//               {copied ? (
//                 <><FiCheck size={12} /> Copied</>
//               ) : (
//                 <><FiLink size={12} /> Copy</>
//               )}
//             </button>
//           </div>
//           <button
//             onClick={() => navigate("/careers")}
//             className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors"
//           >
//             Back to Careers
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 py-10 px-4">
//       <div className="max-w-3xl mx-auto">
//         <button
//           onClick={() => navigate("/careers")}
//           className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary mb-6 transition-colors"
//         >
//           <FiArrowLeft /> Back to all roles
//         </button>

//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
//           <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
//             <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
//               {job.title}
//             </h1>
//             <div className="flex flex-wrap gap-3 text-sm font-medium text-slate-600 mt-3">
//               <span className="flex items-center gap-1.5">
//                 <FiBriefcase size={14} className="text-primary" />{" "}
//                 {job.department || "General"}
//               </span>
//               <span className="flex items-center gap-1.5">
//                 <FiMapPin size={14} className="text-primary" />{" "}
//                 {job.location || "Remote"}
//               </span>
//               <span className="flex items-center gap-1.5">
//                 <FiClock size={14} className="text-primary" /> {job.employment_type}
//               </span>
//             </div>
//           </div>

//           <div className="p-8 bg-slate-50/50">
//             {job.description && (
//               <div className="mb-6">
//                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">
//                   About the Role
//                 </h3>
//                 <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
//                   {job.description}
//                 </p>
//               </div>
//             )}
//             {job.requirements && (
//               <div>
//                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">
//                   Requirements
//                 </h3>
//                 <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
//                   {job.requirements}
//                 </p>
//               </div>
//             )}
//           </div>

//           <div className="p-8 border-t border-slate-200">
//             <h2 className="text-xl font-bold text-slate-900 mb-6">
//               Apply for this position
//             </h2>

//             {error && (
//               <div className="mb-6 text-sm font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
//                 {error}
//               </div>
//             )}

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Full Name <span className="text-rose-500">*</span>
//                   </label>
//                   <input
//                     required
//                     value={form.name}
//                     onChange={(e) => setForm({ ...form, name: e.target.value })}
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Email <span className="text-rose-500">*</span>
//                   </label>
//                   <input
//                     required
//                     type="email"
//                     value={form.email}
//                     onChange={(e) => setForm({ ...form, email: e.target.value })}
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Phone Number
//                   </label>
//                   <input
//                     value={form.phone}
//                     onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     LinkedIn Profile
//                   </label>
//                   <input
//                     value={form.linkedin_url}
//                     onChange={(e) =>
//                       setForm({ ...form, linkedin_url: e.target.value })
//                     }
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Current CTC (₹)
//                   </label>
//                   <input
//                     type="number"
//                     value={form.current_ctc}
//                     onChange={(e) =>
//                       setForm({ ...form, current_ctc: e.target.value })
//                     }
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Expected CTC (₹)
//                   </label>
//                   <input
//                     type="number"
//                     value={form.expected_ctc}
//                     onChange={(e) =>
//                       setForm({ ...form, expected_ctc: e.target.value })
//                     }
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Notice Period (days)
//                   </label>
//                   <input
//                     type="number"
//                     value={form.notice_period_days}
//                     onChange={(e) =>
//                       setForm({ ...form, notice_period_days: e.target.value })
//                     }
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Portfolio URL
//                   </label>
//                   <input
//                     value={form.portfolio_url}
//                     onChange={(e) =>
//                       setForm({ ...form, portfolio_url: e.target.value })
//                     }
//                     className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1">
//                   Resume / CV
//                 </label>
//                 <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-xl hover:border-primary hover:bg-primary-soft transition-colors bg-slate-50 relative cursor-pointer group">
//                   <input
//                     type="file"
//                     accept=".pdf,.doc,.docx"
//                     onChange={(e) => setResume(e.target.files[0])}
//                     className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
//                   />
//                   <div className="space-y-1 text-center">
//                     <FiUploadCloud className="mx-auto h-10 w-10 text-slate-400 group-hover:text-primary transition-colors" />
//                     <div className="flex text-sm text-slate-600 justify-center">
//                       <span className="relative rounded-md font-bold text-primary focus-within:outline-none">
//                         {resume ? resume.name : "Upload a file"}
//                       </span>
//                       <p className="pl-1">or drag and drop</p>
//                     </div>
//                     <p className="text-xs text-slate-400">PDF, DOC, DOCX up to 10MB</p>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={submitting}
//                 className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm rounded-xl shadow-md shadow-primary transition-all disabled:opacity-60 flex items-center justify-center gap-2"
//               >
//                 {submitting ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
//                     Submitting...
//                   </>
//                 ) : (
//                   "Submit Application"
//                 )}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────────────────────
// // 3. Application Status (Timeline View) — no changes needed
// // ─────────────────────────────────────────────────────────────────────────────
// export function ApplicationStatus() {
//   const { token } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [responding, setResponding] = useState(false);

//   const load = async () => {
//     try {
//       const { data } = await careersAPI.status(token);
//       setData(data);
//     } catch {
//       setError("Application not found. Please check your link.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//     /* eslint-disable-line */
//   }, [token]);

//   const handleOffer = async (action) => {
//     setResponding(true);
//     try {
//       if (action === "accept") await careersAPI.acceptOffer(token);
//       else await careersAPI.declineOffer(token);
//       toast.success(`Offer ${action}ed successfully!`);
//       await load();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to respond");
//     } finally {
//       setResponding(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50">
//         <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
//       </div>
//     );
//   }
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-rose-500 font-bold text-lg bg-slate-50">
//         {error}
//       </div>
//     );
//   }

//   const stages = ["applied", "screening", "interview", "offer", "hired"];
//   const currentStageIndex = stages.indexOf(data.stage);

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-4">
//       <div className="max-w-3xl mx-auto">
//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-6">
//           <h1 className="text-2xl font-extrabold text-slate-900 mb-1">
//             Application Status
//           </h1>
//           <p className="text-sm text-slate-500 mb-8">
//             {data.job_title} · {data.candidate_name}
//           </p>

//           <div className="relative flex justify-between items-center w-full mb-4">
//             <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 rounded-full z-0"></div>
//             <div
//               className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full z-0 transition-all duration-500"
//               style={{
//                 width: `${(Math.max(0, currentStageIndex) / (stages.length - 1)) * 100}%`,
//               }}
//             ></div>

//             {stages.map((stage, idx) => {
//               const isCompleted = idx <= currentStageIndex;
//               const isCurrent = idx === currentStageIndex;
//               if (
//                 data.stage === "rejected" &&
//                 stage !== "applied" &&
//                 stage !== "hired"
//               )
//                 return null;

//               return (
//                 <div
//                   key={stage}
//                   className="relative z-10 flex flex-col items-center gap-2"
//                 >
//                   <div
//                     className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
//                       isCompleted
//                         ? "bg-primary border-primary text-primary-foreground"
//                         : "bg-white border-slate-200 text-slate-300"
//                     } ${isCurrent ? "ring-4 ring-primary-soft scale-110" : ""}`}
//                   >
//                     {isCompleted ? (
//                       <FiCheck size={14} strokeWidth={3} />
//                     ) : (
//                       <div className="w-2 h-2 rounded-full bg-current" />
//                     )}
//                   </div>
//                   <span
//                     className={`text-[10px] uppercase tracking-wider font-bold hidden sm:block ${
//                       isCurrent
//                         ? "text-primary"
//                         : isCompleted
//                           ? "text-slate-700"
//                           : "text-slate-400"
//                     }`}
//                   >
//                     {stage}
//                   </span>
//                 </div>
//               );
//             })}
//           </div>

//           {data.stage === "rejected" && (
//             <div className="mt-6 bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-3 text-rose-700">
//               <FiX size={20} className="flex-shrink-0" />
//               <p className="text-sm font-semibold">
//                 We've decided to move forward with other candidates at this time.
//                 Thank you for applying.
//               </p>
//             </div>
//           )}
//         </div>

//         {data.interviews && data.interviews.length > 0 && (
//           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-6">
//             <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <FiCalendar className="text-primary" /> Interview Rounds
//             </h3>
//             <div className="space-y-4">
//               {data.interviews.map((iv) => (
//                 <div
//                   key={iv.round_no}
//                   className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50"
//                 >
//                   <div className="w-10 h-10 rounded-full bg-primary-soft text-primary flex items-center justify-center flex-shrink-0">
//                     <FiVideo size={18} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-bold text-slate-800">
//                       Round {iv.round_no}: {iv.round_name}
//                     </p>
//                     <p className="text-xs text-slate-500 mt-1">
//                       {new Date(iv.scheduled_at).toLocaleString()} · {iv.mode}
//                     </p>
//                     <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white border border-slate-200 text-slate-600">
//                       {iv.status}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {data.offer && (
//           <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl border border-purple-200 shadow-sm p-8 relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-bl-full opacity-50 pointer-events-none"></div>

//             <h3 className="text-xl font-extrabold text-purple-900 mb-1 flex items-center gap-2">
//               <FiAward className="text-purple-600" size={24} /> Job Offer
//             </h3>
//             <p className="text-sm text-purple-700 mb-6">
//               We are thrilled to extend this offer to you!
//             </p>

//             <div className="grid grid-cols-2 gap-4 mb-6">
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">
//                   Annual CTC
//                 </p>
//                 <p className="text-lg font-extrabold text-slate-900">
//                   ₹{Number(data.offer.ctc).toLocaleString()}
//                 </p>
//               </div>
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">
//                   Designation
//                 </p>
//                 <p className="text-sm font-bold text-slate-900 mt-1">
//                   {data.offer.designation}
//                 </p>
//               </div>
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">
//                   Start Date
//                 </p>
//                 <p className="text-sm font-bold text-slate-900 mt-1">
//                   {data.offer.start_date || "TBD"}
//                 </p>
//               </div>
//               <div className="bg-white/60 rounded-xl p-3 border border-purple-100">
//                 <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">
//                   Status
//                 </p>
//                 <p className="text-sm font-bold text-slate-900 capitalize mt-1">
//                   {data.offer.status}
//                 </p>
//               </div>
//             </div>

//             {data.offer.status === "sent" && (
//               <div className="flex flex-col sm:flex-row gap-3">
//                 <button
//                   onClick={() => handleOffer("accept")}
//                   disabled={responding}
//                   className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
//                 >
//                   {responding ? "Processing..." : <><FiCheckCircle /> Accept Offer</>}
//                 </button>
//                 <button
//                   onClick={() => handleOffer("decline")}
//                   disabled={responding}
//                   className="flex-1 bg-white border-2 border-rose-200 text-rose-600 hover:bg-rose-50 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
//                 >
//                   {responding ? "Processing..." : <><FiX /> Decline</>}
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  FiBriefcase, FiMapPin, FiClock, FiDollarSign, FiSearch,
  FiCheckCircle, FiUploadCloud, FiLink, FiArrowLeft,
  FiCalendar, FiVideo, FiAward, FiCheck, FiX, FiChevronRight,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { careersAPI } from "../../../services/api";

const glassCard =
  "backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl shadow-lg shadow-black/5";

/* ─────────────────────────────────────────────
   1. Careers List
   ───────────────────────────────────────────── */
export function CareersList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const companySlug = searchParams.get("company") || "";
  const jobSlug = searchParams.get("job");

  useEffect(() => {
    if (jobSlug) {
      navigate(`/careers/${jobSlug}`, { replace: true });
      return;
    }
    if (!companySlug) { setLoading(false); return; }
    (async () => {
      try {
        const { data } = await careersAPI.listJobs(companySlug);
        setJobs(data || []);
      } catch { toast.error("Failed to load open roles"); }
      finally { setLoading(false); }
    })();
  }, [companySlug, jobSlug, navigate]);

  const filteredJobs = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      (j.department || "").toLowerCase().includes(search.toLowerCase())
  );

  if (!companySlug && !jobSlug) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-10">
        <div className={`${glassCard} max-w-md w-full p-8 text-center`}>
          <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-500 mx-auto flex items-center justify-center mb-4">
            <FiBriefcase size={28} />
          </div>
          <h1 className="text-xl font-bold mb-2" style={{ color: "var(--glass-text)" }}>Company Not Specified</h1>
          <p className="text-sm mb-4" style={{ color: "var(--glass-text-muted)" }}>
            This careers page needs a company identifier. Please use the direct link provided by the company's HR team.
          </p>
          <p className="text-xs" style={{ color: "var(--glass-text-muted)" }}>
            Example: <code className="bg-[var(--glass-hover)] px-1.5 py-0.5 rounded">/careers?company=acme</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ color: "var(--glass-text)" }}>
            Join Our Team
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--glass-text-muted)" }}>
            Explore open roles and help us build the future.
          </p>
        </div>

        <div className="max-w-xl mx-auto mb-8 sm:mb-10 relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2" size={18} style={{ color: "var(--glass-text-muted)" }} />
          <input
            type="text"
            placeholder="Search by role or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-11 pr-4 rounded-xl outline-none transition-all focus:ring-2 focus:ring-[var(--primary-ring)] backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]"
            style={{ color: "var(--glass-text)" }}
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-[var(--glass-border)] border-t-[var(--primary)] rounded-full animate-spin" />
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className={`${glassCard} text-center py-16 sm:py-20 px-4`}>
            <FiBriefcase size={40} className="mx-auto mb-3" style={{ color: "var(--glass-text-muted)" }} />
            <p className="font-medium" style={{ color: "var(--glass-text)" }}>No open positions right now.</p>
            <p className="text-sm mt-1" style={{ color: "var(--glass-text-muted)" }}>Check back soon or try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredJobs.map((j) => (
              <button
                key={j.slug}
                onClick={() => navigate(`/careers/${j.slug}`)}
                className={`${glassCard} p-5 sm:p-6 text-left hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group flex flex-col`}
              >
                <h2 className="text-lg sm:text-xl font-bold group-hover:text-[var(--primary)] transition-colors line-clamp-1" style={{ color: "var(--glass-text)" }}>
                  {j.title}
                </h2>
                <div className="flex flex-wrap gap-2 mt-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-[var(--glass-hover)] border border-[var(--glass-border)] uppercase tracking-wider" style={{ color: "var(--glass-text)" }}>
                    <FiBriefcase size={12} /> {j.department || "General"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-[var(--primary-soft)] text-[var(--primary)] border border-[var(--primary-border)] uppercase tracking-wider">
                    <FiMapPin size={12} /> {j.location || "Remote"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-100 uppercase tracking-wider">
                    <FiClock size={12} /> {j.employment_type}
                  </span>
                </div>
                <div className="mt-auto pt-4 border-t flex items-center justify-between w-full" style={{ borderColor: "var(--glass-border)" }}>
                  <p className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                    {j.salary_min ? (
                      <><FiDollarSign size={14} /> {Number(j.salary_min).toLocaleString()} – {Number(j.salary_max || 0).toLocaleString()}</>
                    ) : "Salary Undisclosed"}
                  </p>
                  <span className="text-[var(--primary)] text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Apply <FiChevronRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   2. Job Apply
   ───────────────────────────────────────────── */
export function JobApply() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "", email: "", phone: "", portfolio_url: "", linkedin_url: "",
    current_ctc: "", expected_ctc: "", notice_period_days: "",
  });
  const [resume, setResume] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await careersAPI.getJob(slug);
        setJob(data);
      } catch {
        setError("This job is no longer accepting applications.");
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
      if (resume) fd.append("resume", resume);
      const { data } = await careersAPI.apply(slug, fd);
      setSuccess(data);
    } catch (err) {
      setError(err?.response?.data?.detail || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/careers/status/${success.status_token}`);
    setCopied(true);
    toast.success("Tracking link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[var(--glass-border)] border-t-[var(--primary)] rounded-full animate-spin" />
      </div>
    );
  }
  if (!job) {
    return <div className="min-h-screen flex items-center justify-center text-rose-500 font-bold text-lg px-4 text-center">{error || "Job not found"}</div>;
  }

  const inputCls =
    "w-full h-11 px-4 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary-ring)] bg-white/70 border border-[var(--glass-border)]";

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className={`${glassCard} max-w-md w-full p-6 sm:p-8 text-center animate-in zoom-in-95 duration-300`}>
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full mx-auto flex items-center justify-center mb-6 border-4 border-white shadow-sm">
            <FiCheckCircle size={40} />
          </div>
          <h2 className="text-2xl font-extrabold mb-2" style={{ color: "var(--glass-text)" }}>Application Submitted!</h2>
          <p className="text-sm mb-6" style={{ color: "var(--glass-text-muted)" }}>
            Thank you for applying for the <strong style={{ color: "var(--glass-text)" }}>{job.title}</strong> role. We will review your application soon.
          </p>
          <div className="bg-[var(--glass-hover)] border border-[var(--glass-border)] rounded-xl p-3 flex items-center gap-2 mb-6">
            <input type="text" readOnly value={`${window.location.origin}/careers/status/${success.status_token}`} className="flex-1 bg-transparent text-xs outline-none truncate" style={{ color: "var(--glass-text-muted)" }} />
            <button onClick={copyLink} className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${copied ? "bg-emerald-100 text-emerald-700" : "bg-white border border-[var(--glass-border)] hover:bg-[var(--glass-hover)]"}`} style={{ color: copied ? undefined : "var(--glass-text)" }}>
              {copied ? <><FiCheck size={12} /> Copied</> : <><FiLink size={12} /> Copy</>}
            </button>
          </div>
          <button onClick={() => navigate("/careers")} className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors">
            Back to Careers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 sm:py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate("/careers")} className="flex items-center gap-1.5 text-sm font-semibold hover:text-[var(--primary)] mb-6 transition-colors" style={{ color: "var(--glass-text-muted)" }}>
          <FiArrowLeft /> Back to all roles
        </button>

        <div className={`${glassCard} overflow-hidden`}>
          <div className="p-6 sm:p-8 border-b" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: "var(--glass-text)" }}>{job.title}</h1>
            <div className="flex flex-wrap gap-3 text-sm font-medium mt-3" style={{ color: "var(--glass-text-muted)" }}>
              <span className="flex items-center gap-1.5"><FiBriefcase size={14} className="text-[var(--primary)]" /> {job.department || "General"}</span>
              <span className="flex items-center gap-1.5"><FiMapPin size={14} className="text-[var(--primary)]" /> {job.location || "Remote"}</span>
              <span className="flex items-center gap-1.5"><FiClock size={14} className="text-[var(--primary)]" /> {job.employment_type}</span>
            </div>
          </div>

          {(job.description || job.requirements) && (
            <div className="p-6 sm:p-8" style={{ background: "rgba(0,0,0,0.02)" }}>
              {job.description && (
                <div className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: "var(--glass-text)" }}>About the Role</h3>
                  <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "var(--glass-text-muted)" }}>{job.description}</p>
                </div>
              )}
              {job.requirements && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: "var(--glass-text)" }}>Requirements</h3>
                  <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "var(--glass-text-muted)" }}>{job.requirements}</p>
                </div>
              )}
            </div>
          )}

          <div className="p-6 sm:p-8 border-t" style={{ borderColor: "var(--glass-border)" }}>
            <h2 className="text-xl font-bold mb-6" style={{ color: "var(--glass-text)" }}>Apply for this position</h2>

            {error && (
              <div className="mb-6 text-sm font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {[
                  { label: "Full Name", key: "name", required: true },
                  { label: "Email", key: "email", required: true, type: "email" },
                  { label: "Phone Number", key: "phone" },
                  { label: "LinkedIn Profile", key: "linkedin_url" },
                  { label: "Current CTC (₹)", key: "current_ctc", type: "number" },
                  { label: "Expected CTC (₹)", key: "expected_ctc", type: "number" },
                  { label: "Notice Period (days)", key: "notice_period_days", type: "number" },
                  { label: "Portfolio URL", key: "portfolio_url" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-bold mb-1" style={{ color: "var(--glass-text)" }}>
                      {f.label} {f.required && <span className="text-rose-500">*</span>}
                    </label>
                    <input
                      required={f.required}
                      type={f.type || "text"}
                      value={form[f.key]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className={inputCls}
                      style={{ color: "var(--glass-text)" }}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold mb-1" style={{ color: "var(--glass-text)" }}>Resume / CV</label>
                <div className="relative flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-xl hover:border-[var(--primary)] transition-colors cursor-pointer group" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files[0])} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <div className="space-y-1 text-center">
                    <FiUploadCloud className="mx-auto h-10 w-10 text-[var(--primary)]" />
                    <div className="flex flex-wrap text-sm justify-center gap-1" style={{ color: "var(--glass-text)" }}>
                      <span className="font-bold text-[var(--primary)]">{resume ? resume.name : "Upload a file"}</span>
                      <span style={{ color: "var(--glass-text-muted)" }}>or drag and drop</span>
                    </div>
                    <p className="text-xs" style={{ color: "var(--glass-text-muted)" }}>PDF, DOC, DOCX up to 10MB</p>
                  </div>
                </div>
              </div>

              <button type="submit" disabled={submitting} className="w-full h-12 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold text-sm rounded-xl shadow-md disabled:opacity-60 flex items-center justify-center gap-2">
                {submitting ? (<><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Submitting...</>) : "Submit Application"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   3. Application Status
   ───────────────────────────────────────────── */
export function ApplicationStatus() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [responding, setResponding] = useState(false);

  const load = async () => {
    try {
      const { data } = await careersAPI.status(token);
      setData(data);
    } catch {
      setError("Application not found. Please check your link.");
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [token]);

  const handleOffer = async (action) => {
    setResponding(true);
    try {
      if (action === "accept") await careersAPI.acceptOffer(token);
      else await careersAPI.declineOffer(token);
      toast.success(`Offer ${action}ed successfully!`);
      await load();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to respond");
    } finally { setResponding(false); }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[var(--glass-border)] border-t-[var(--primary)] rounded-full animate-spin" />
      </div>
    );
  }
  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-rose-500 font-bold text-lg px-4 text-center">{error}</div>;
  }

  const stages = ["applied", "screening", "interview", "offer", "hired"];
  const currentStageIndex = stages.indexOf(data.stage);

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className={`${glassCard} p-6 sm:p-8`}>
          <h1 className="text-xl sm:text-2xl font-extrabold mb-1" style={{ color: "var(--glass-text)" }}>Application Status</h1>
          <p className="text-sm mb-8" style={{ color: "var(--glass-text-muted)" }}>{data.job_title} · {data.candidate_name}</p>

          <div className="relative flex justify-between items-center w-full mb-4">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-[var(--glass-hover)] rounded-full z-0"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[var(--primary)] rounded-full z-0 transition-all duration-500" style={{ width: `${(Math.max(0, currentStageIndex) / (stages.length - 1)) * 100}%` }}></div>
            {stages.map((stage, idx) => {
              const isCompleted = idx <= currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              if (data.stage === "rejected" && stage !== "applied" && stage !== "hired") return null;
              return (
                <div key={stage} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${isCompleted ? "bg-[var(--primary)] border-[var(--primary)] text-white" : "bg-white border-[var(--glass-border)] text-slate-300"} ${isCurrent ? "ring-4 ring-[var(--primary-soft)] scale-110" : ""}`}>
                    {isCompleted ? <FiCheck size={14} strokeWidth={3} /> : <div className="w-2 h-2 rounded-full bg-current" />}
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider font-bold hidden sm:block ${isCurrent ? "text-[var(--primary)]" : isCompleted ? "" : ""}`} style={{ color: isCurrent ? undefined : isCompleted ? "var(--glass-text)" : "var(--glass-text-muted)" }}>
                    {stage}
                  </span>
                </div>
              );
            })}
          </div>

          {data.stage === "rejected" && (
            <div className="mt-6 bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-3 text-rose-700">
              <FiX size={20} className="flex-shrink-0" />
              <p className="text-sm font-semibold">We've decided to move forward with other candidates at this time. Thank you for applying.</p>
            </div>
          )}
        </div>

        {data.interviews?.length > 0 && (
          <div className={`${glassCard} p-6 sm:p-8`}>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
              <FiCalendar className="text-[var(--primary)]" /> Interview Rounds
            </h3>
            <div className="space-y-4">
              {data.interviews.map((iv) => (
                <div key={iv.round_no} className="flex gap-4 p-4 rounded-xl border bg-[var(--glass-hover)]" style={{ borderColor: "var(--glass-border)" }}>
                  <div className="w-10 h-10 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] flex items-center justify-center flex-shrink-0">
                    <FiVideo size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: "var(--glass-text)" }}>Round {iv.round_no}: {iv.round_name}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--glass-text-muted)" }}>{new Date(iv.scheduled_at).toLocaleString()} · {iv.mode}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white border" style={{ borderColor: "var(--glass-border)", color: "var(--glass-text-muted)" }}>
                      {iv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.offer && (
          <div className={`${glassCard} p-6 sm:p-8 relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-bl-full opacity-30 pointer-events-none"></div>
            <h3 className="text-xl font-extrabold text-purple-700 mb-1 flex items-center gap-2">
              <FiAward size={24} /> Job Offer
            </h3>
            <p className="text-sm text-purple-700/80 mb-6">We are thrilled to extend this offer to you!</p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
              {[
                { l: "Annual CTC", v: `₹${Number(data.offer.ctc).toLocaleString()}` },
                { l: "Designation", v: data.offer.designation },
                { l: "Start Date", v: data.offer.start_date || "TBD" },
                { l: "Status", v: data.offer.status, cap: true },
              ].map((f) => (
                <div key={f.l} className="bg-white/70 rounded-xl p-3 border border-purple-100">
                  <p className="text-[10px] font-bold text-purple-500 uppercase tracking-wider">{f.l}</p>
                  <p className={`font-bold mt-1 text-slate-900 ${f.l === "Annual CTC" ? "text-lg font-extrabold" : "text-sm"} ${f.cap ? "capitalize" : ""}`}>{f.v}</p>
                </div>
              ))}
            </div>

            {data.offer.status === "sent" && (
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => handleOffer("accept")} disabled={responding} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60">
                  {responding ? "Processing..." : <><FiCheckCircle /> Accept Offer</>}
                </button>
                <button onClick={() => handleOffer("decline")} disabled={responding} className="flex-1 bg-white border-2 border-rose-200 text-rose-600 hover:bg-rose-50 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60">
                  {responding ? "Processing..." : <><FiX /> Decline</>}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}