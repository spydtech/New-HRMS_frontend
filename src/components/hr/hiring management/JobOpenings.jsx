// import React, { useCallback, useEffect, useState } from "react";
// import {
//   FaPlus, FaTimes, FaSyncAlt, FaDownload, FaShareAlt,
//   FaEdit, FaTrashAlt, FaBriefcase, FaLinkedin, FaTwitter,
//   FaWhatsapp, FaFacebook, FaLink,
// } from "react-icons/fa";
// import { hiringAPI } from "../../../services/api";

// const EMPTY_JOB = {
//   title: "", department: "", location: "", employment_type: "Full-time",
//   openings: 1, salary_min: "", salary_max: "",
//   description: "", requirements: "", status: "open",
// };

// const CAREERS_BASE = `${window.location.origin}/careers`;

// export default function JobOpenings({ onViewApplications }) {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [form, setForm] = useState(EMPTY_JOB);
//   const [submitting, setSubmitting] = useState(false);
//   const [shareJob, setShareJob] = useState(null);

//   const loadJobs = useCallback(async () => {
//     setLoading(true); setError("");
//     try {
//       const { data } = await hiringAPI.listJobs();
//       setJobs(data || []);
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Failed to load jobs");
//     } finally { setLoading(false); }
//   }, []);

//   useEffect(() => { loadJobs(); }, [loadJobs]);

//   const openCreate = () => { setForm(EMPTY_JOB); setEditingId(null); setShowForm(true); };
//   const openEdit = (job) => {
//     setForm({
//       title: job.title, department: job.department || "",
//       location: job.location || "", employment_type: job.employment_type,
//       openings: job.openings, salary_min: job.salary_min || "",
//       salary_max: job.salary_max || "", description: job.description || "",
//       requirements: job.requirements || "", status: job.status,
//     });
//     setEditingId(job.id);
//     setShowForm(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true); setError("");
//     try {
//       const payload = {
//         ...form,
//         salary_min: form.salary_min ? Number(form.salary_min) : null,
//         salary_max: form.salary_max ? Number(form.salary_max) : null,
//         openings: Number(form.openings),
//       };
//       if (editingId) await hiringAPI.updateJob(editingId, payload);
//       else await hiringAPI.createJob(payload);
//       setShowForm(false);
//       await loadJobs();
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Save failed");
//     } finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this job and all its applications?")) return;
//     try { await hiringAPI.deleteJob(id); await loadJobs(); }
//     catch (err) { setError(err?.response?.data?.detail || "Delete failed"); }
//   };

//   const handleExport = async (jobId, jobTitle) => {
//     try {
//       const res = await hiringAPI.exportExcel(jobId);
//       const blob = new Blob([res.data], { type: res.headers["content-type"] });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${jobTitle.replace(/\s+/g, "-").toLowerCase()}-applications.xlsx`;
//       a.click();
//       URL.revokeObjectURL(url);
//     } catch { setError("Export failed"); }
//   };

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <h1 className="text-[#0098F1] text-lg font-bold">Job Openings</h1>
//           <p className="text-xs text-gray-500">Manage openings, share on socials, view applications</p>
//         </div>
//         <button onClick={openCreate}
//           className="flex items-center gap-2 bg-[#0098F1] hover:bg-[#0079c4] text-white text-sm font-semibold px-4 py-2 rounded-lg">
//           <FaPlus size={12} /> New Job Opening
//         </button>
//       </div>

//       {error && <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>}

//       {loading && <div className="text-center py-12 text-gray-500">Loading jobs…</div>}

//       {!loading && jobs.length === 0 && (
//         <div className="text-center py-12 bg-white rounded-lg shadow-sm">
//           <FaBriefcase size={36} className="mx-auto text-gray-300 mb-3" />
//           <p className="text-gray-500">No job openings yet. Create your first one to start hiring.</p>
//         </div>
//       )}

//       {!loading && jobs.length > 0 && (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {jobs.map((j) => (
//             <div key={j.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col">
//               <div className="flex justify-between items-start mb-2">
//                 <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
//                   j.status === "open" ? "bg-green-100 text-green-700" :
//                   j.status === "paused" ? "bg-amber-100 text-amber-700" :
//                   "bg-gray-100 text-gray-600"
//                 }`}>{j.status}</span>
//                 <span className="text-xs text-gray-500">{j.application_count} applied</span>
//               </div>
//               <h3 className="text-base font-bold text-gray-900 truncate">{j.title}</h3>
//               <p className="text-xs text-gray-500 mt-1">
//                 {j.department || "—"} · {j.location || "Remote"} · {j.employment_type}
//               </p>
//               <p className="text-xs text-gray-500 mt-1">
//                 {j.openings} opening{j.openings > 1 ? "s" : ""}
//                 {j.salary_min && ` · ₹${Number(j.salary_min).toLocaleString()}–${Number(j.salary_max || 0).toLocaleString()}`}
//               </p>

//               <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-gray-100">
//                 <button onClick={() => onViewApplications?.(j.id)}
//                   className="text-xs font-semibold bg-[#0098F1] hover:bg-[#0079c4] text-white px-2.5 py-1.5 rounded">
//                   Applications
//                 </button>
//                 <button onClick={() => setShareJob(j)}
//                   className="text-xs font-semibold border border-[#0098F1] text-[#0098F1] hover:bg-[#0098F1]/10 px-2.5 py-1.5 rounded flex items-center gap-1">
//                   <FaShareAlt size={10} /> Share
//                 </button>
//                 <button onClick={() => handleExport(j.id, j.title)}
//                   className="text-xs font-semibold border border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-2.5 py-1.5 rounded flex items-center gap-1">
//                   <FaDownload size={10} /> Excel
//                 </button>
//                 <button onClick={() => openEdit(j)}
//                   className="text-xs text-gray-600 hover:text-blue-600 ml-auto p-1.5" title="Edit">
//                   <FaEdit />
//                 </button>
//                 <button onClick={() => handleDelete(j.id)}
//                   className="text-xs text-gray-600 hover:text-red-600 p-1.5" title="Delete">
//                   <FaTrashAlt />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {shareJob && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-lg font-bold text-[#0098F1]">Share "{shareJob.title}"</h3>
//               <button onClick={() => setShareJob(null)} className="text-gray-400 hover:text-gray-700">
//                 <FaTimes />
//               </button>
//             </div>
//             <p className="text-xs text-gray-500 mb-3">
//               The public careers link opens the application form when candidates click Apply.
//             </p>
//             <div className="bg-gray-50 border rounded p-2 text-xs break-all mb-4">
//               {`${CAREERS_BASE}/${shareJob.slug}`}
//             </div>
//             <div className="grid grid-cols-2 gap-2">
//               <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${CAREERS_BASE}/${shareJob.slug}`)}`}
//                 target="_blank" rel="noopener noreferrer"
//                 className="flex items-center gap-2 justify-center bg-[#0A66C2] text-white py-2 rounded font-medium text-sm">
//                 <FaLinkedin /> LinkedIn</a>
//               <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${CAREERS_BASE}/${shareJob.slug}`)}&text=${encodeURIComponent(`We're hiring: ${shareJob.title}`)}`}
//                 target="_blank" rel="noopener noreferrer"
//                 className="flex items-center gap-2 justify-center bg-black text-white py-2 rounded font-medium text-sm">
//                 <FaTwitter /> Twitter</a>
//               <a href={`https://wa.me/?text=${encodeURIComponent(`We're hiring: ${shareJob.title} → ${CAREERS_BASE}/${shareJob.slug}`)}`}
//                 target="_blank" rel="noopener noreferrer"
//                 className="flex items-center gap-2 justify-center bg-[#25D366] text-white py-2 rounded font-medium text-sm">
//                 <FaWhatsapp /> WhatsApp</a>
//               <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${CAREERS_BASE}/${shareJob.slug}`)}`}
//                 target="_blank" rel="noopener noreferrer"
//                 className="flex items-center gap-2 justify-center bg-[#1877F2] text-white py-2 rounded font-medium text-sm">
//                 <FaFacebook /> Facebook</a>
//               <button onClick={() => navigator.clipboard.writeText(`${CAREERS_BASE}/${shareJob.slug}`)}
//                 className="flex items-center gap-2 justify-center border border-gray-300 text-gray-700 py-2 rounded font-medium text-sm col-span-2 hover:bg-gray-50">
//                 <FaLink /> Copy Link</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {showForm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white">
//               <h2 className="text-lg font-bold text-[#0098F1]">
//                 {editingId ? "Edit Job" : "New Job Opening"}
//               </h2>
//               <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-700">
//                 <FaTimes />
//               </button>
//             </div>
//             <form onSubmit={handleSubmit} className="p-6 space-y-3">
//               <div>
//                 <label className="block text-sm font-medium mb-1">Job Title *</label>
//                 <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
//                   className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1]" />
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Department</label>
//                   <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
//                     className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1]" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Location</label>
//                   <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
//                     className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1]" />
//                 </div>
//               </div>
//               <div className="grid grid-cols-3 gap-3">
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Type</label>
//                   <select value={form.employment_type} onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
//                     className="w-full border rounded-lg px-3 py-2 text-sm bg-white focus:outline-[#0098F1]">
//                     {["Full-time", "Part-time", "Contract", "Intern"].map((t) => <option key={t}>{t}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Openings</label>
//                   <input type="number" min={1} value={form.openings} onChange={(e) => setForm({ ...form, openings: e.target.value })}
//                     className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1]" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Status</label>
//                   <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
//                     className="w-full border rounded-lg px-3 py-2 text-sm bg-white focus:outline-[#0098F1]">
//                     {["draft", "open", "paused", "closed"].map((s) => <option key={s}>{s}</option>)}
//                   </select>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Salary Min (₹)</label>
//                   <input type="number" value={form.salary_min} onChange={(e) => setForm({ ...form, salary_min: e.target.value })}
//                     className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1]" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Salary Max (₹)</label>
//                   <input type="number" value={form.salary_max} onChange={(e) => setForm({ ...form, salary_max: e.target.value })}
//                     className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1]" />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-1">Description</label>
//                 <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
//                   className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1] resize-none" />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-1">Requirements (one per line)</label>
//                 <textarea rows={4} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })}
//                   className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-[#0098F1] resize-none" />
//               </div>
//               <div className="flex justify-end gap-2 pt-3">
//                 <button type="button" onClick={() => setShowForm(false)}
//                   className="px-4 py-2 rounded-lg border text-sm font-medium">Cancel</button>
//                 <button type="submit" disabled={submitting}
//                   className="px-4 py-2 rounded-lg bg-[#0098F1] text-white text-sm font-semibold disabled:opacity-60">
//                   {submitting ? "Saving…" : editingId ? "Update" : "Create"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import React, { useCallback, useEffect, useState } from "react";
// import {
//   FiPlus, FiX, FiRefreshCw, FiDownload, FiShare2,
//   FiEdit2, FiTrash2, FiBriefcase, FiMapPin, FiClock,
//   FiUsers, FiLink, FiCheck
// } from "react-icons/fi";
// import {
//   FaLinkedin, FaTwitter, FaWhatsapp, FaFacebook
// } from "react-icons/fa";
// import { toast } from "react-toastify";
// import { hiringAPI } from "../../../services/api";

// const EMPTY_JOB = {
//   title: "", department: "", location: "", employment_type: "Full-time",
//   openings: 1, salary_min: "", salary_max: "",
//   description: "", requirements: "", status: "open",
// };

// const CAREERS_BASE = `${window.location.origin}/careers`;

// export default function JobOpenings({ onViewApplications }) {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [form, setForm] = useState(EMPTY_JOB);
//   const [submitting, setSubmitting] = useState(false);
//   const [shareJob, setShareJob] = useState(null);
//   const [copied, setCopied] = useState(false);

//   const loadJobs = useCallback(async () => {
//     setLoading(true);
//     try {
//       const { data } = await hiringAPI.listJobs();
//       setJobs(data || []);
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to load jobs");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => { loadJobs(); }, [loadJobs]);

//   const openCreate = () => { setForm(EMPTY_JOB); setEditingId(null); setShowForm(true); };

//   const openEdit = (job) => {
//     setForm({
//       title: job.title, department: job.department || "",
//       location: job.location || "", employment_type: job.employment_type,
//       openings: job.openings, salary_min: job.salary_min || "",
//       salary_max: job.salary_max || "", description: job.description || "",
//       requirements: job.requirements || "", status: job.status,
//     });
//     setEditingId(job.id);
//     setShowForm(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       const payload = {
//         ...form,
//         salary_min: form.salary_min ? Number(form.salary_min) : null,
//         salary_max: form.salary_max ? Number(form.salary_max) : null,
//         openings: Number(form.openings),
//       };
//       if (editingId) {
//         await hiringAPI.updateJob(editingId, payload);
//         toast.success("Job updated successfully");
//       } else {
//         await hiringAPI.createJob(payload);
//         toast.success("Job created successfully");
//       }
//       setShowForm(false);
//       await loadJobs();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Save failed");
//     } finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this job and all its applications?")) return;
//     try {
//       await hiringAPI.deleteJob(id);
//       toast.success("Job deleted successfully");
//       await loadJobs();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Delete failed");
//     }
//   };

//   const handleExport = async (jobId, jobTitle) => {
//     try {
//       const res = await hiringAPI.exportExcel(jobId);
//       const blob = new Blob([res.data], { type: res.headers["content-type"] });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${jobTitle.replace(/\s+/g, "-").toLowerCase()}-applications.xlsx`;
//       a.click();
//       URL.revokeObjectURL(url);
//     } catch {
//       toast.error("Export failed");
//     }
//   };

//   const handleCopyLink = (slug) => {
//     navigator.clipboard.writeText(`${CAREERS_BASE}/${slug}`);
//     setCopied(true);
//     toast.success("Link copied to clipboard");
//     setTimeout(() => setCopied(false), 2000);
//   };

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "open": return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">Open</span>;
//       case "paused": return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">Paused</span>;
//       case "draft": return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">Draft</span>;
//       default: return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">Closed</span>;
//     }
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
//       {/* ─── Page Header ─── */}
//       <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//         <div>
//           <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//             Hiring · Management
//           </p>
//           <h1 className="text-2xl font-bold text-slate-900 mt-1">Job Openings</h1>
//           <p className="text-sm text-slate-500 mt-0.5">
//             Create roles, manage openings, and share on social media.
//           </p>
//         </div>
//         <button onClick={openCreate}
//           className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm shadow-primary-sm">
//           <FiPlus size={16} /> New Opening
//         </button>
//       </div>

//       {/* ─── Content Area ─── */}
//       {loading ? (
//         <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
//           <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
//           <p className="text-sm font-medium text-slate-600">Loading job openings...</p>
//         </div>
//       ) : jobs.length === 0 ? (
//         <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
//           <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
//             <FiBriefcase size={28} className="text-slate-300" />
//           </div>
//           <h3 className="text-base font-semibold text-slate-800 mb-1">No job openings yet</h3>
//           <p className="text-sm text-slate-500 mb-4 max-w-sm text-center">Create your first job opening to start receiving applications from candidates.</p>
//           <button onClick={openCreate} className="text-primary text-sm font-semibold hover:underline">
//             + Create Job Opening
//           </button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
//           {jobs.map((j) => (
//             <div key={j.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden group">
//               {/* Card Header */}
//               <div className="p-5 pb-0 flex justify-between items-start">
//                 {getStatusBadge(j.status)}
//                 <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
//                   <FiUsers size={12} /> {j.application_count} Applied
//                 </span>
//               </div>

//               {/* Card Body */}
//               <div className="p-5 flex-1">
//                 <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-primary transition-colors">{j.title}</h3>

//                 <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm text-slate-600">
//                   <span className="flex items-center gap-1.5"><FiBriefcase size={13} className="text-slate-400" /> {j.department || "No Dept"}</span>
//                   <span className="flex items-center gap-1.5"><FiMapPin size={13} className="text-slate-400" /> {j.location || "Remote"}</span>
//                   <span className="flex items-center gap-1.5"><FiClock size={13} className="text-slate-400" /> {j.employment_type}</span>
//                 </div>

//                 <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
//                   <div>
//                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Salary Range</p>
//                     <p className="text-sm font-bold text-emerald-600 mt-0.5">
//                       {j.salary_min ? `₹${Number(j.salary_min).toLocaleString()} – ₹${Number(j.salary_max || 0).toLocaleString()}` : "Not disclosed"}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Openings</p>
//                     <p className="text-sm font-bold text-slate-800 mt-0.5">{j.openings}</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Card Footer (Actions) */}
//               <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
//                 <button onClick={() => onViewApplications?.(j.id)}
//                   className="flex-1 text-xs font-bold bg-white border border-slate-200 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary py-2 rounded-lg transition-all text-center">
//                   View Applications
//                 </button>

//                 <div className="flex gap-1">
//                   <button onClick={() => setShareJob(j)} title="Share"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-primary hover:border-primary transition-all">
//                     <FiShare2 size={14} />
//                   </button>
//                   <button onClick={() => handleExport(j.id, j.title)} title="Export Excel"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-600 transition-all">
//                     <FiDownload size={14} />
//                   </button>
//                   <button onClick={() => openEdit(j)} title="Edit"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-primary hover:border-primary transition-all">
//                     <FiEdit2 size={14} />
//                   </button>
//                   <button onClick={() => handleDelete(j.id)} title="Delete"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-600 transition-all">
//                     <FiTrash2 size={14} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ─── Share Modal ─── */}
//       {shareJob && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="flex justify-between items-center p-5 border-b border-slate-100">
//               <h3 className="text-lg font-bold text-slate-800">Share Job Opening</h3>
//               <button onClick={() => { setShareJob(null); setCopied(false); }} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors">
//                 <FiX size={18} />
//               </button>
//             </div>

//             <div className="p-6">
//               <p className="text-sm text-slate-500 mb-4">
//                 Anyone with this link can apply for <strong className="text-slate-800">{shareJob.title}</strong>.
//               </p>

//               <div className="flex items-center gap-2 p-1 bg-slate-50 border border-slate-200 rounded-lg mb-6">
//                 <input
//                   type="text"
//                   readOnly
//                   value={`${CAREERS_BASE}/${shareJob.slug}`}
//                   className="flex-1 bg-transparent px-3 text-sm text-slate-600 outline-none"
//                 />
//                 <button onClick={() => handleCopyLink(shareJob.slug)}
//                   className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold transition-colors ${
//                     copied ? "bg-emerald-100 text-emerald-700" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
//                   }`}>
//                   {copied ? <><FiCheck size={14}/> Copied</> : <><FiLink size={14}/> Copy</>}
//                 </button>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${CAREERS_BASE}/${shareJob.slug}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-[#0A66C2] hover:bg-[#084d91] text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaLinkedin size={16} /> LinkedIn
//                 </a>
//                 <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${CAREERS_BASE}/${shareJob.slug}`)}&text=${encodeURIComponent(`We're hiring: ${shareJob.title}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-black hover:bg-gray-800 text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaTwitter size={16} /> Twitter
//                 </a>
//                 <a href={`https://wa.me/?text=${encodeURIComponent(`We're hiring: ${shareJob.title} → ${CAREERS_BASE}/${shareJob.slug}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1eb857] text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaWhatsapp size={16} /> WhatsApp
//                 </a>
//                 <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${CAREERS_BASE}/${shareJob.slug}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#105cc2] text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaFacebook size={16} /> Facebook
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ─── Create / Edit Modal ─── */}
//       {showForm && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
//             <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <h2 className="text-lg font-bold text-slate-900">
//                 {editingId ? "Edit Job Opening" : "Create New Job Opening"}
//               </h2>
//               <button onClick={() => setShowForm(false)} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors">
//                 <FiX size={18} />
//               </button>
//             </div>

//             <div className="p-6 overflow-y-auto space-y-6">
//               <form id="jobForm" onSubmit={handleSubmit}>
//                 {/* Basic Details */}
//                 <div className="space-y-4 mb-6">
//                   <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
//                     <FiBriefcase className="text-primary" /> Role Details
//                   </h3>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="md:col-span-2">
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title <span className="text-rose-500">*</span></label>
//                       <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all" />
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
//                       <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all" />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
//                       <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all" />
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">Employment Type</label>
//                       <select value={form.employment_type} onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm transition-all cursor-pointer">
//                         {["Full-time", "Part-time", "Contract", "Intern"].map((t) => <option key={t}>{t}</option>)}
//                       </select>
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
//                       <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm transition-all cursor-pointer">
//                         {["draft", "open", "paused", "closed"].map((s) => <option key={s}>{s}</option>)}
//                       </select>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Compensation */}
//                 <div className="space-y-4 mb-6">
//                   <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
//                     <FiUsers className="text-primary" /> Compensation & Openings
//                   </h3>
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                     <div>
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">Salary Min (₹)</label>
//                       <input type="number" value={form.salary_min} onChange={(e) => setForm({ ...form, salary_min: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm transition-all" />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">Salary Max (₹)</label>
//                       <input type="number" value={form.salary_max} onChange={(e) => setForm({ ...form, salary_max: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm transition-all" />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-slate-700 mb-1">No. of Openings</label>
//                       <input type="number" min={1} value={form.openings} onChange={(e) => setForm({ ...form, openings: e.target.value })}
//                         className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm transition-all" />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="space-y-4">
//                   <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
//                     <FiEdit2 className="text-primary" /> Job Description
//                   </h3>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">About this role</label>
//                     <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
//                       className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm transition-all resize-none" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Requirements (one per line)</label>
//                     <textarea rows={4} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })}
//                       className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm transition-all resize-none" />
//                   </div>
//                 </div>
//               </form>
//             </div>

//             <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <button type="button" onClick={() => setShowForm(false)}
//                 className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors">
//                 Cancel
//               </button>
//               <button type="submit" form="jobForm" disabled={submitting}
//                 className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-semibold disabled:opacity-60 transition-all shadow-sm shadow-primary-sm">
//                 {submitting ? "Saving..." : editingId ? "Save Changes" : "Create Job"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }






// // src/components/hr/hiring management/JobOpenings.jsx
// import React, { useCallback, useEffect, useState } from "react";
// import {
//   FiPlus, FiX, FiDownload, FiShare2,
//   FiEdit2, FiTrash2, FiBriefcase, FiMapPin, FiClock,
//   FiUsers, FiLink, FiCheck
// } from "react-icons/fi";
// import {
//   FaLinkedin, FaTwitter, FaWhatsapp, FaFacebook
// } from "react-icons/fa";
// import { toast } from "react-toastify";
// import { hiringAPI } from "../../../services/api";

// const EMPTY_JOB = {
//   title: "", department: "", location: "", employment_type: "Full-time",
//   openings: 1, salary_min: "", salary_max: "",
//   description: "", requirements: "", status: "open",
// };

// // ✅ Read company slug from logged-in user
// const _getCompanySlug = () => {
//   try {
//     const user = JSON.parse(localStorage.getItem("user") || "{}");
//     return user.company_slug || user.companySlug || "";
//   } catch {
//     return "";
//   }
// };

// const COMPANY_SLUG = _getCompanySlug();

// // ✅ Share URL includes ?company=<slug>
// const CAREERS_BASE = COMPANY_SLUG
//   ? `${window.location.origin}/careers?company=${COMPANY_SLUG}`
//   : `${window.location.origin}/careers`;

// export default function JobOpenings({ onViewApplications }) {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [form, setForm] = useState(EMPTY_JOB);
//   const [submitting, setSubmitting] = useState(false);
//   const [shareJob, setShareJob] = useState(null);
//   const [copied, setCopied] = useState(false);

//   const loadJobs = useCallback(async () => {
//     setLoading(true);
//     try {
//       const { data } = await hiringAPI.listJobs();
//       setJobs(data || []);
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to load jobs");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => { loadJobs(); }, [loadJobs]);

//   const openCreate = () => { setForm(EMPTY_JOB); setEditingId(null); setShowForm(true); };

//   const openEdit = (job) => {
//     setForm({
//       title: job.title, department: job.department || "",
//       location: job.location || "", employment_type: job.employment_type,
//       openings: job.openings, salary_min: job.salary_min || "",
//       salary_max: job.salary_max || "", description: job.description || "",
//       requirements: job.requirements || "", status: job.status,
//     });
//     setEditingId(job.id);
//     setShowForm(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       const payload = {
//         ...form,
//         salary_min: form.salary_min ? Number(form.salary_min) : null,
//         salary_max: form.salary_max ? Number(form.salary_max) : null,
//         openings: Number(form.openings),
//       };
//       if (editingId) {
//         await hiringAPI.updateJob(editingId, payload);
//         toast.success("Job updated successfully");
//       } else {
//         await hiringAPI.createJob(payload);
//         toast.success("Job created successfully");
//       }
//       setShowForm(false);
//       await loadJobs();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Save failed");
//     } finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this job and all its applications?")) return;
//     try {
//       await hiringAPI.deleteJob(id);
//       toast.success("Job deleted successfully");
//       await loadJobs();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Delete failed");
//     }
//   };

//   const handleExport = async (jobId, jobTitle) => {
//     try {
//       const res = await hiringAPI.exportExcel(jobId);
//       const blob = new Blob([res.data], { type: res.headers["content-type"] });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${jobTitle.replace(/\s+/g, "-").toLowerCase()}-applications.xlsx`;
//       a.click();
//       URL.revokeObjectURL(url);
//     } catch {
//       toast.error("Export failed");
//     }
//   };

//   const handleCopyLink = (slug) => {
//     const url = `${CAREERS_BASE}${COMPANY_SLUG ? "&" : "?"}job=${slug}`;
//     navigator.clipboard.writeText(url);
//     setCopied(true);
//     toast.success("Link copied to clipboard");
//     setTimeout(() => setCopied(false), 2000);
//   };

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "open": return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">Open</span>;
//       case "paused": return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">Paused</span>;
//       case "draft": return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">Draft</span>;
//       default: return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">Closed</span>;
//     }
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
//       {/* Page Header */}
//       <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//         <div>
//           <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//             Hiring · Management
//           </p>
//           <h1 className="text-2xl font-bold text-slate-900 mt-1">Job Openings</h1>
//           <p className="text-sm text-slate-500 mt-0.5">
//             Create roles, manage openings, and share on social media.
//           </p>
//         </div>
//         <button onClick={openCreate}
//           className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm shadow-primary-sm">
//           <FiPlus size={16} /> New Opening
//         </button>
//       </div>

//       {/* Job Grid — unchanged from your existing code */}
//       {loading ? (
//         <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
//           <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
//           <p className="text-sm font-medium text-slate-600">Loading job openings...</p>
//         </div>
//       ) : jobs.length === 0 ? (
//         <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
//           <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
//             <FiBriefcase size={28} className="text-slate-300" />
//           </div>
//           <h3 className="text-base font-semibold text-slate-800 mb-1">No job openings yet</h3>
//           <p className="text-sm text-slate-500 mb-4 max-w-sm text-center">Create your first job opening to start receiving applications.</p>
//           <button onClick={openCreate} className="text-primary text-sm font-semibold hover:underline">
//             + Create Job Opening
//           </button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
//           {jobs.map((j) => (
//             <div key={j.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden group">
//               <div className="p-5 pb-0 flex justify-between items-start">
//                 {getStatusBadge(j.status)}
//                 <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
//                   <FiUsers size={12} /> {j.application_count} Applied
//                 </span>
//               </div>
//               <div className="p-5 flex-1">
//                 <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-primary transition-colors">{j.title}</h3>
//                 <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm text-slate-600">
//                   <span className="flex items-center gap-1.5"><FiBriefcase size={13} className="text-slate-400" /> {j.department || "No Dept"}</span>
//                   <span className="flex items-center gap-1.5"><FiMapPin size={13} className="text-slate-400" /> {j.location || "Remote"}</span>
//                   <span className="flex items-center gap-1.5"><FiClock size={13} className="text-slate-400" /> {j.employment_type}</span>
//                 </div>
//                 <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
//                   <div>
//                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Salary Range</p>
//                     <p className="text-sm font-bold text-emerald-600 mt-0.5">
//                       {j.salary_min ? `₹${Number(j.salary_min).toLocaleString()} – ₹${Number(j.salary_max || 0).toLocaleString()}` : "Not disclosed"}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Openings</p>
//                     <p className="text-sm font-bold text-slate-800 mt-0.5">{j.openings}</p>
//                   </div>
//                 </div>
//               </div>
//               <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
//                 <button onClick={() => onViewApplications?.(j.id)}
//                   className="flex-1 text-xs font-bold bg-white border border-slate-200 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary py-2 rounded-lg transition-all text-center">
//                   View Applications
//                 </button>
//                 <div className="flex gap-1">
//                   <button onClick={() => setShareJob(j)} title="Share"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-primary hover:border-primary transition-all">
//                     <FiShare2 size={14} />
//                   </button>
//                   <button onClick={() => handleExport(j.id, j.title)} title="Export Excel"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-600 transition-all">
//                     <FiDownload size={14} />
//                   </button>
//                   <button onClick={() => openEdit(j)} title="Edit"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-primary hover:border-primary transition-all">
//                     <FiEdit2 size={14} />
//                   </button>
//                   <button onClick={() => handleDelete(j.id)} title="Delete"
//                     className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-600 transition-all">
//                     <FiTrash2 size={14} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Share Modal */}
//       {shareJob && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="flex justify-between items-center p-5 border-b border-slate-100">
//               <h3 className="text-lg font-bold text-slate-800">Share Job Opening</h3>
//               <button onClick={() => { setShareJob(null); setCopied(false); }} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors">
//                 <FiX size={18} />
//               </button>
//             </div>
//             <div className="p-6">
//               <p className="text-sm text-slate-500 mb-4">
//                 Anyone with this link can apply for <strong className="text-slate-800">{shareJob.title}</strong>.
//               </p>
//               <div className="flex items-center gap-2 p-1 bg-slate-50 border border-slate-200 rounded-lg mb-6">
//                 <input
//                   type="text"
//                   readOnly
//                   value={`${CAREERS_BASE}${COMPANY_SLUG ? "&" : "?"}job=${shareJob.slug}`}
//                   className="flex-1 bg-transparent px-3 text-sm text-slate-600 outline-none"
//                 />
//                 <button onClick={() => handleCopyLink(shareJob.slug)}
//                   className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold transition-colors ${
//                     copied ? "bg-emerald-100 text-emerald-700" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
//                   }`}>
//                   {copied ? <><FiCheck size={14}/> Copied</> : <><FiLink size={14}/> Copy</>}
//                 </button>
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${CAREERS_BASE}${COMPANY_SLUG ? "&" : "?"}job=${shareJob.slug}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-[#0A66C2] hover:bg-[#084d91] text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaLinkedin size={16} /> LinkedIn
//                 </a>
//                 <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${CAREERS_BASE}${COMPANY_SLUG ? "&" : "?"}job=${shareJob.slug}`)}&text=${encodeURIComponent(`We're hiring: ${shareJob.title}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-black hover:bg-gray-800 text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaTwitter size={16} /> Twitter
//                 </a>
//                 <a href={`https://wa.me/?text=${encodeURIComponent(`We're hiring: ${shareJob.title} → ${CAREERS_BASE}${COMPANY_SLUG ? "&" : "?"}job=${shareJob.slug}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1eb857] text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaWhatsapp size={16} /> WhatsApp
//                 </a>
//                 <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${CAREERS_BASE}${COMPANY_SLUG ? "&" : "?"}job=${shareJob.slug}`)}`}
//                   target="_blank" rel="noopener noreferrer"
//                   className="flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#105cc2] text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
//                   <FaFacebook size={16} /> Facebook
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Create / Edit Modal — unchanged from your code */}
//       {showForm && (
//         <CreateEditModal
//           form={form}
//           setForm={setForm}
//           editingId={editingId}
//           onSubmit={handleSubmit}
//           onClose={() => setShowForm(false)}
//           submitting={submitting}
//         />
//       )}
//     </div>
//   );
// }

// function CreateEditModal({ form, setForm, editingId, onSubmit, onClose, submitting }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
//       <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
//         <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
//           <h2 className="text-lg font-bold text-slate-900">
//             {editingId ? "Edit Job Opening" : "Create New Job Opening"}
//           </h2>
//           <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700">
//             <FiX size={18} />
//           </button>
//         </div>
//         <div className="p-6 overflow-y-auto">
//           <form id="jobForm" onSubmit={onSubmit} className="space-y-5">
//             <div>
//               <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title *</label>
//               <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
//                 className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm" />
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
//                 <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm" />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
//                 <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm" />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">Employment Type</label>
//                 <select value={form.employment_type} onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm">
//                   {["Full-time", "Part-time", "Contract", "Intern"].map((t) => <option key={t}>{t}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">Openings</label>
//                 <input type="number" min={1} value={form.openings} onChange={(e) => setForm({ ...form, openings: e.target.value })}
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm" />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">Salary Min (₹)</label>
//                 <input type="number" value={form.salary_min} onChange={(e) => setForm({ ...form, salary_min: e.target.value })}
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm" />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">Salary Max (₹)</label>
//                 <input type="number" value={form.salary_max} onChange={(e) => setForm({ ...form, salary_max: e.target.value })}
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm" />
//               </div>
//             </div>
//             <div>
//               <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
//               <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
//                 className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm resize-none" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold text-slate-700 mb-1">Requirements</label>
//               <textarea rows={4} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })}
//                 className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm resize-none" />
//             </div>
//             <div>
//               <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
//               <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
//                 className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary outline-none text-sm">
//                 {["draft", "open", "paused", "closed"].map((s) => <option key={s}>{s}</option>)}
//               </select>
//             </div>
//           </form>
//         </div>
//         <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-2">
//           <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200 rounded-lg">Cancel</button>
//           <button form="jobForm" type="submit" disabled={submitting} className="px-5 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-lg disabled:opacity-60">
//             {submitting ? "Saving..." : editingId ? "Update Job" : "Create Job"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }





import React, { useCallback, useEffect, useState } from "react";
import {
  FiPlus, FiX, FiDownload, FiShare2, FiEdit2, FiTrash2,
  FiBriefcase, FiMapPin, FiClock, FiUsers, FiLink, FiCheck,
} from "react-icons/fi";
import { FaLinkedin, FaTwitter, FaWhatsapp, FaFacebook } from "react-icons/fa";
import { toast } from "react-toastify";
import { hiringAPI } from "../../../services/api";

const EMPTY_JOB = {
  title: "", department: "", location: "", employment_type: "Full-time",
  openings: 1, salary_min: "", salary_max: "",
  description: "", requirements: "", status: "open",
};

const glassCard =
  "backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl shadow-lg shadow-black/5";

const inputCls =
  "w-full h-10 px-3 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary-ring)] bg-white/70 border border-[var(--glass-border)]";

export default function JobOpenings({ onViewApplications }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_JOB);
  const [submitting, setSubmitting] = useState(false);
  const [shareJob, setShareJob] = useState(null);
  const [copied, setCopied] = useState(false);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await hiringAPI.listJobs();
      setJobs(data || []);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to load jobs");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { loadJobs(); }, [loadJobs]);

  const openCreate = () => { setForm(EMPTY_JOB); setEditingId(null); setShowForm(true); };
  const openEdit = (job) => {
    setForm({
      title: job.title, department: job.department || "",
      location: job.location || "", employment_type: job.employment_type,
      openings: job.openings, salary_min: job.salary_min || "",
      salary_max: job.salary_max || "", description: job.description || "",
      requirements: job.requirements || "", status: job.status,
    });
    setEditingId(job.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        salary_min: form.salary_min ? Number(form.salary_min) : null,
        salary_max: form.salary_max ? Number(form.salary_max) : null,
        openings: Number(form.openings),
      };
      if (editingId) {
        await hiringAPI.updateJob(editingId, payload);
        toast.success("Job updated successfully");
      } else {
        await hiringAPI.createJob(payload);
        toast.success("Job created successfully");
      }
      setShowForm(false);
      await loadJobs();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Save failed");
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job and all its applications?")) return;
    try {
      await hiringAPI.deleteJob(id);
      toast.success("Job deleted successfully");
      await loadJobs();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Delete failed");
    }
  };

  const handleExport = async (jobId, jobTitle) => {
    try {
      const res = await hiringAPI.exportExcel(jobId);
      const blob = new Blob([res.data], { type: res.headers["content-type"] });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${jobTitle.replace(/\s+/g, "-").toLowerCase()}-applications.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch { toast.error("Export failed"); }
  };

  const handleCopyLink = (slug) => {
    navigator.clipboard.writeText(`${window.location.origin}/careers/${slug}`);
    setCopied(true);
    toast.success("Link copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "open":   return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">Open</span>;
      case "paused": return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">Paused</span>;
      case "draft":  return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">Draft</span>;
      default:       return <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">Closed</span>;
    }
  };

  return (
    <div className="p-4 sm:p-6 mt-2 min-h-screen max-w-[1500px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>Hiring · Management</p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>Job Openings</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>Create roles, manage openings, and share on social media.</p>
        </div>
        <button onClick={openCreate} className="flex items-center justify-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm">
          <FiPlus size={16} /> New Opening
        </button>
      </div>

      {loading ? (
        <div className={`${glassCard} py-20 flex flex-col items-center justify-center`}>
          <div className="w-8 h-8 border-4 border-[var(--glass-border)] border-t-[var(--primary)] rounded-full animate-spin mb-4" />
          <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading job openings...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className={`${glassCard} py-20 flex flex-col items-center justify-center px-4`}>
          <div className="w-16 h-16 rounded-full bg-[var(--glass-hover)] flex items-center justify-center mb-4">
            <FiBriefcase size={28} style={{ color: "var(--glass-text-muted)" }} />
          </div>
          <h3 className="text-base font-semibold mb-1" style={{ color: "var(--glass-text)" }}>No job openings yet</h3>
          <p className="text-sm mb-4 max-w-sm text-center" style={{ color: "var(--glass-text-muted)" }}>Create your first job opening to start receiving applications.</p>
          <button onClick={openCreate} className="text-[var(--primary)] text-sm font-semibold hover:underline">+ Create Job Opening</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {jobs.map((j) => (
            <div key={j.id} className={`${glassCard} flex flex-col overflow-hidden group`}>
              <div className="p-5 pb-0 flex justify-between items-start gap-2">
                {getStatusBadge(j.status)}
                <span className="inline-flex items-center gap-1 text-xs font-semibold bg-[var(--glass-hover)] px-2 py-1 rounded-md" style={{ color: "var(--glass-text-muted)" }}>
                  <FiUsers size={12} /> {j.application_count} Applied
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-lg font-bold line-clamp-1 group-hover:text-[var(--primary)] transition-colors" style={{ color: "var(--glass-text)" }}>{j.title}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm">
                  <span className="flex items-center gap-1.5" style={{ color: "var(--glass-text-muted)" }}><FiBriefcase size={13} /> {j.department || "No Dept"}</span>
                  <span className="flex items-center gap-1.5" style={{ color: "var(--glass-text-muted)" }}><FiMapPin size={13} /> {j.location || "Remote"}</span>
                  <span className="flex items-center gap-1.5" style={{ color: "var(--glass-text-muted)" }}><FiClock size={13} /> {j.employment_type}</span>
                </div>
                <div className="mt-4 pt-4 border-t flex items-center justify-between gap-2" style={{ borderColor: "var(--glass-border)" }}>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "var(--glass-text-muted)" }}>Salary Range</p>
                    <p className="text-sm font-bold text-emerald-600 mt-0.5">
                      {j.salary_min ? `₹${Number(j.salary_min).toLocaleString()} – ₹${Number(j.salary_max || 0).toLocaleString()}` : "Not disclosed"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "var(--glass-text-muted)" }}>Openings</p>
                    <p className="text-sm font-bold mt-0.5" style={{ color: "var(--glass-text)" }}>{j.openings}</p>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t flex items-center gap-2 flex-wrap" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
                <button onClick={() => onViewApplications?.(j.id)} className="flex-1 text-xs font-bold bg-white border border-[var(--glass-border)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] py-2 rounded-lg transition-all min-w-[120px]">
                  View Applications
                </button>
                <div className="flex gap-1">
                  <button onClick={() => setShareJob(j)} title="Share" className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-[var(--glass-border)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all" style={{ color: "var(--glass-text-muted)" }}>
                    <FiShare2 size={14} />
                  </button>
                  <button onClick={() => handleExport(j.id, j.title)} title="Export" className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-[var(--glass-border)] hover:text-emerald-600 hover:border-emerald-600 transition-all" style={{ color: "var(--glass-text-muted)" }}>
                    <FiDownload size={14} />
                  </button>
                  <button onClick={() => openEdit(j)} title="Edit" className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-[var(--glass-border)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all" style={{ color: "var(--glass-text-muted)" }}>
                    <FiEdit2 size={14} />
                  </button>
                  <button onClick={() => handleDelete(j.id)} title="Delete" className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-[var(--glass-border)] hover:text-rose-600 hover:border-rose-600 transition-all" style={{ color: "var(--glass-text-muted)" }}>
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Share Modal */}
      {shareJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className={`${glassCard} w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200`}>
            <div className="flex justify-between items-center p-5 border-b" style={{ borderColor: "var(--glass-border)" }}>
              <h3 className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>Share Job Opening</h3>
              <button onClick={() => { setShareJob(null); setCopied(false); }} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--glass-hover)] transition-colors" style={{ color: "var(--glass-text-muted)" }}>
                <FiX size={18} />
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm mb-4" style={{ color: "var(--glass-text-muted)" }}>
                Anyone with this link can apply for <strong style={{ color: "var(--glass-text)" }}>{shareJob.title}</strong>.
              </p>
              <div className="flex items-center gap-2 p-1 bg-[var(--glass-hover)] border border-[var(--glass-border)] rounded-lg mb-6">
                <input type="text" readOnly value={`${window.location.origin}/careers/${shareJob.slug}`} className="flex-1 bg-transparent px-3 text-sm outline-none truncate" style={{ color: "var(--glass-text)" }} />
                <button onClick={() => handleCopyLink(shareJob.slug)} className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold transition-colors flex-shrink-0 ${copied ? "bg-emerald-100 text-emerald-700" : "bg-white border border-[var(--glass-border)] hover:bg-[var(--glass-hover)]"}`} style={{ color: copied ? undefined : "var(--glass-text)" }}>
                  {copied ? <><FiCheck size={14} /> Copied</> : <><FiLink size={14} /> Copy</>}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "LinkedIn", icon: <FaLinkedin size={16} />, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${window.location.origin}/careers/${shareJob.slug}`)}`, cls: "bg-[#0A66C2] hover:bg-[#084d91]" },
                  { name: "Twitter", icon: <FaTwitter size={16} />, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(`${window.location.origin}/careers/${shareJob.slug}`)}&text=${encodeURIComponent(`We're hiring: ${shareJob.title}`)}`, cls: "bg-black hover:bg-gray-800" },
                  { name: "WhatsApp", icon: <FaWhatsapp size={16} />, href: `https://wa.me/?text=${encodeURIComponent(`We're hiring: ${shareJob.title} → ${window.location.origin}/careers/${shareJob.slug}`)}`, cls: "bg-[#25D366] hover:bg-[#1eb857]" },
                  { name: "Facebook", icon: <FaFacebook size={16} />, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${window.location.origin}/careers/${shareJob.slug}`)}`, cls: "bg-[#1877F2] hover:bg-[#105cc2]" },
                ].map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 ${s.cls} text-white py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm`}>
                    {s.icon} {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className={`${glassCard} w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200`}>
            <div className="flex justify-between items-center px-6 py-4 border-b" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
              <h2 className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>
                {editingId ? "Edit Job Opening" : "Create New Job Opening"}
              </h2>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[var(--glass-border)] transition-colors" style={{ color: "var(--glass-text-muted)" }}>
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Job Title *</label>
                  <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Department</label>
                  <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Location</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Employment Type</label>
                  <select value={form.employment_type} onChange={(e) => setForm({ ...form, employment_type: e.target.value })} className={inputCls}>
                    {["Full-time", "Part-time", "Contract", "Internship"].map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Openings</label>
                  <input type="number" min="1" value={form.openings} onChange={(e) => setForm({ ...form, openings: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Salary Min (₹)</label>
                  <input type="number" value={form.salary_min} onChange={(e) => setForm({ ...form, salary_min: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Salary Max (₹)</label>
                  <input type="number" value={form.salary_max} onChange={(e) => setForm({ ...form, salary_max: e.target.value })} className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
                    {["open", "paused", "draft", "closed"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Description</label>
                  <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`${inputCls} h-auto py-2 resize-none`} />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Requirements</label>
                  <textarea rows={4} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} className={`${inputCls} h-auto py-2 resize-none`} />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t" style={{ borderColor: "var(--glass-border)" }}>
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-[var(--glass-hover)] transition-colors" style={{ color: "var(--glass-text)" }}>
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="px-6 py-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold rounded-lg shadow-sm disabled:opacity-60 transition-colors">
                  {submitting ? "Saving..." : editingId ? "Update Job" : "Create Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}