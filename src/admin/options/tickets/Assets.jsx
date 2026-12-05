// // src/admin/options/assets/Assets.jsx
// import React, { useMemo, useState } from "react";
// import {
//   Search, Plus, Download, ChevronDown, ChevronRight,
//   Laptop, Printer, Monitor, Armchair, Package, Pencil, Trash2,
//   CalendarDays, CheckCircle2, Boxes, X, FileText, Sparkles,
//   LayoutGrid, List, Filter, TrendingUp, Clock, ShieldCheck,
//   User, Mail, IdCard, ArrowUpRight,
// } from "lucide-react";

// /* ────────────────────────── seed data ────────────────────────── */
// const initialAssets = [
//   { id: "AST-1001", name: "Dell Latitude Laptop", employee: "Anthony Lewis", employeeId: "EMP-1024", email: "anthony.lewis@company.com", categories: ["IT Equipment"], purchase: "12 Sep 2024", warranty: "12 months", end: "12 Sep 2025", status: "Active" },
//   { id: "AST-1002", name: "Canon Portable Printer", employee: "Brian Villalobos", employeeId: "EMP-1031", email: "brian.v@company.com", categories: ["IT Equipment", "Office Equipment"], purchase: "24 Oct 2024", warranty: "12 months", end: "24 Oct 2025", status: "Active" },
//   { id: "AST-1003", name: "Dell Latitude Laptop", employee: "Sophie Headrick", employeeId: "EMP-1042", email: "sophie.h@company.com", categories: ["IT Equipment"], purchase: "18 Feb 2024", warranty: "12 months", end: "18 Feb 2025", status: "Active" },
//   { id: "AST-1004", name: "Ergonomic Office Chair", employee: "Stephan Peralt", employeeId: "EMP-1050", email: "stephan.p@company.com", categories: ["Furniture"], purchase: "17 Oct 2024", warranty: "24 months", end: "17 Oct 2026", status: "Active" },
//   { id: "AST-1005", name: "HP Monitor 24-inch", employee: "Thomas Bordelon", employeeId: "EMP-1066", email: "thomas.b@company.com", categories: ["IT Equipment"], purchase: "20 Jul 2024", warranty: "12 months", end: "20 Jul 2025", status: "Active" },
// ];

// const categoryOptions = [
//   "IT Equipment", "Office Equipment", "Furniture", "Medical Equipment",
//   "Safety Equipment", "Mobile & Accessories", "Other",
// ];
// const itemOptions = [
//   "Laptop", "Desktop Computer", "Monitor", "Keyboard & Mouse", "Printer",
//   "Scanner", "Office Chair", "Desk", "Mobile Phone", "Tablet",
//   "Medical Device", "UPS / Power Backup", "Other",
// ];

// /* ────────────────────────── helpers ────────────────────────── */
// const iconFor = (name = "") => {
//   const n = name.toLowerCase();
//   if (n.includes("printer")) return <Printer size={16} />;
//   if (n.includes("chair")) return <Armchair size={16} />;
//   if (n.includes("monitor")) return <Monitor size={16} />;
//   return <Laptop size={16} />;
// };

// const accentFor = (name = "") => {
//   const n = name.toLowerCase();
//   if (n.includes("printer")) return "from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-300";
//   if (n.includes("chair")) return "from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-300";
//   if (n.includes("monitor")) return "from-sky-500/20 to-indigo-500/20 text-sky-600 dark:text-sky-300";
//   return "from-orange-500/20 to-amber-500/20 text-orange-600 dark:text-orange-300";
// };

// const inputCls =
//   "h-10 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 text-[13px] text-[var(--glass-text)] outline-none placeholder:text-[var(--glass-text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)] transition";

// const secondaryBtn =
//   "inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3.5 text-[12.5px] font-semibold text-[var(--glass-text)] backdrop-blur-xl hover:bg-[var(--glass-hover)] transition";

// const primaryBtn =
//   "inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[12.5px] font-semibold text-white transition hover:brightness-110 active:scale-[0.98] shadow-[0_10px_25px_-12px_var(--primary-ring)]";

// /* ────────────────────────── main page ────────────────────────── */
// export default function Assets() {
//   const [assets, setAssets] = useState(initialAssets);
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All Status");
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [toast, setToast] = useState("");
//   const [submittedReceipt, setSubmittedReceipt] = useState(null);

//   const blank = () => ({
//     employeeName: "",
//     employeeId: "",
//     employeeEmail: "",
//     categories: [],
//     items: [],
//     purchaseDate: new Date().toISOString().slice(0, 10),
//     warranty: "12 months",
//   });
//   const [form, setForm] = useState(blank);

//   const update = (k, v) => setForm((old) => ({ ...old, [k]: v }));
//   const toggle = (k, v) =>
//     setForm((old) => ({
//       ...old,
//       [k]: old[k].includes(v)
//         ? old[k].filter((x) => x !== v)
//         : [...old[k], v],
//     }));

//   const filtered = useMemo(
//     () =>
//       assets.filter((a) => {
//         const q = search.toLowerCase();
//         const hay = [
//           a.name, a.employee, a.employeeId, a.email, a.id, ...a.categories,
//         ]
//           .join(" ")
//           .toLowerCase();
//         return (
//           hay.includes(q) && (status === "All Status" || a.status === status)
//         );
//       }),
//     [assets, search, status]
//   );

//   const stats = useMemo(() => {
//     const now = new Date();
//     const active = assets.filter((a) => a.status === "Active").length;
//     const expiringSoon = assets.filter((a) => {
//       const parts = a.end.split(" ");
//       if (parts.length !== 3) return false;
//       const end = new Date(`${parts[1]} ${parts[0]}, ${parts[2]}`);
//       const days = (end - now) / (1000 * 60 * 60 * 24);
//       return days > 0 && days <= 90;
//     }).length;
//     const uniqueEmployees = new Set(assets.map((a) => a.employeeId)).size;
//     return { total: assets.length, active, expiringSoon, uniqueEmployees };
//   }, [assets]);

//   const openAdd = () => {
//     setEditingId(null);
//     setForm(blank());
//     setShowModal(true);
//   };
//   const openEdit = (a) => {
//     setEditingId(a.id);
//     setForm({
//       employeeName: a.employee,
//       employeeId: a.employeeId,
//       employeeEmail: a.email,
//       categories: a.categories,
//       items: [a.name],
//       purchaseDate: new Date(a.purchase).toISOString().slice(0, 10),
//       warranty: a.warranty,
//     });
//     setShowModal(true);
//   };

//   const submit = (e) => {
//     e.preventDefault();
//     if (
//       !form.employeeName.trim() ||
//       !form.employeeId.trim() ||
//       !form.employeeEmail.trim() ||
//       !form.categories.length ||
//       !form.items.length
//     ) {
//       setToast(
//         "Complete employee details and select at least one category and item."
//       );
//       return;
//     }
//     const d = new Date(form.purchaseDate + "T00:00:00");
//     const purchase = d.toLocaleDateString("en-GB", {
//       day: "2-digit", month: "short", year: "numeric",
//     });
//     const endDate = new Date(d);
//     endDate.setMonth(endDate.getMonth() + (parseInt(form.warranty, 10) || 12));
//     const end = endDate.toLocaleDateString("en-GB", {
//       day: "2-digit", month: "short", year: "numeric",
//     });
//     const rows = form.items.map((item, i) => ({
//       id: editingId && i === 0
//         ? editingId
//         : `AST-${Date.now().toString().slice(-7)}${i ? `-${i + 1}` : ""}`,
//       name: item,
//       employee: form.employeeName.trim(),
//       employeeId: form.employeeId.trim(),
//       email: form.employeeEmail.trim(),
//       categories: [...form.categories],
//       purchase,
//       warranty: form.warranty,
//       end,
//       status: "Active",
//     }));
//     if (editingId) setAssets((old) => old.map((a) => (a.id === editingId ? rows[0] : a)));
//     else setAssets((old) => [...rows, ...old]);
//     setShowModal(false);
//     setSubmittedReceipt({
//       employeeName: form.employeeName.trim(),
//       employeeId: form.employeeId.trim(),
//       employeeEmail: form.employeeEmail.trim(),
//       categories: [...form.categories],
//       items: [...form.items],
//       purchaseDate: purchase,
//       warranty: form.warranty,
//       assetIds: rows.map((r) => r.id),
//       mode: editingId ? "updated" : "submitted",
//     });
//     setForm(blank());
//     setEditingId(null);
//   };

//   const remove = (id) => {
//     if (window.confirm("Delete this asset assignment?"))
//       setAssets((old) => old.filter((a) => a.id !== id));
//   };

//   if (submittedReceipt)
//     return (
//       <Receipt data={submittedReceipt} onBack={() => setSubmittedReceipt(null)} />
//     );

//   return (
//     <div className="space-y-5">
//       {/* ───── Hero header ───── */}
//       <div className="relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl sm:p-6">
//         <div
//           className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl"
//           style={{ background: "var(--primary)" }}
//         />
//         <div className="relative flex flex-wrap items-start justify-between gap-4">
//           <div>
//             <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--glass-text-muted)]">
//               <Sparkles size={11} className="text-[var(--primary)]" />
//               Administration
//             </div>
//             <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-[28px]">
//               Assets{" "}
//               <span className="text-[var(--glass-text-muted)] font-normal">
//                 / Overview
//               </span>
//             </h1>
//             <p className="mt-1 max-w-lg text-sm text-[var(--glass-text-muted)]">
//               Track hardware, furniture and equipment assigned across the
//               organization.
//             </p>
//           </div>
//           <div className="flex flex-wrap items-center gap-2">
//             <button className={secondaryBtn}>
//               <Download size={15} /> Export
//             </button>
//             <button
//               onClick={openAdd}
//               className={primaryBtn}
//               style={{
//                 background:
//                   "linear-gradient(135deg, var(--primary), var(--primary-hover))",
//               }}
//             >
//               <Plus size={16} /> Add Asset
//             </button>
//           </div>
//         </div>

//         {/* Bento stats */}
//         <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
//           <StatTile
//             icon={<Boxes size={16} />}
//             label="Total"
//             value={stats.total}
//             hint="assets tracked"
//             tone="neutral"
//           />
//           <StatTile
//             icon={<CheckCircle2 size={16} />}
//             label="Active"
//             value={stats.active}
//             hint="in circulation"
//             tone="emerald"
//           />
//           <StatTile
//             icon={<Clock size={16} />}
//             label="Expiring"
//             value={stats.expiringSoon}
//             hint="next 90 days"
//             tone="amber"
//           />
//           <StatTile
//             icon={<User size={16} />}
//             label="Assigned to"
//             value={stats.uniqueEmployees}
//             hint="employees"
//             tone="sky"
//           />
//         </div>
//       </div>

//       {/* ───── Table panel ───── */}
//       <div className="overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-2xl">
//         {/* Toolbar row 1 — title + view switch */}
//         <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border)] px-5 py-4">
//           <div className="flex items-center gap-2.5">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
//               <Boxes size={16} />
//             </span>
//             <div>
//               <h2 className="text-[15px] font-bold leading-tight">
//                 Assets List
//               </h2>
//               <p className="text-[11px] text-[var(--glass-text-muted)]">
//                 {filtered.length} of {assets.length} shown
//               </p>
//             </div>
//           </div>
//           <div className="flex items-center gap-1 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1">
//             <button className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
//               <List size={14} />
//             </button>
//             <button className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)]">
//               <LayoutGrid size={14} />
//             </button>
//           </div>
//         </div>

//         {/* Toolbar row 2 — segmented status + search */}
//         <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border)] px-5 py-3">
//           <div className="flex items-center gap-1 rounded-xl bg-[var(--glass-hover)] p-1">
//             {["All Status", "Active", "Inactive"].map((s) => (
//               <button
//                 key={s}
//                 onClick={() => setStatus(s)}
//                 className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition ${
//                   status === s
//                     ? "bg-[var(--glass-bg-strong)] text-[var(--glass-text)] shadow-sm"
//                     : "text-[var(--glass-text-muted)] hover:text-[var(--glass-text)]"
//                 }`}
//               >
//                 {s}
//               </button>
//             ))}
//           </div>
//           <div className="flex items-center gap-2">
//             <button className={secondaryBtn + " !h-9 !px-3"}>
//               <CalendarDays size={14} /> Last 7 Days
//               <ChevronDown size={13} />
//             </button>
//             <div className="relative">
//               <Search
//                 size={15}
//                 className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--glass-text-muted)]"
//               />
//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search assets or employees…"
//                 className="h-9 w-64 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] pl-9 pr-3 text-[12.5px] outline-none placeholder:text-[var(--glass-text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)] transition"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[1100px] border-collapse text-sm">
//             <thead>
//               <tr className="bg-[var(--glass-hover)] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--glass-text-muted)]">
//                 <th className="w-10 px-4 py-3 text-left">
//                   <input
//                     type="checkbox"
//                     className="h-3.5 w-3.5 rounded border-[var(--glass-border)]"
//                   />
//                 </th>
//                 <th className="px-4 py-3 text-left">Asset</th>
//                 <th className="px-4 py-3 text-left">Assigned To</th>
//                 <th className="px-4 py-3 text-left">Category</th>
//                 <th className="px-4 py-3 text-left">Purchased</th>
//                 <th className="px-4 py-3 text-left">Warranty</th>
//                 <th className="px-4 py-3 text-left">Status</th>
//                 <th className="w-24 px-4 py-3" />
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map((a) => (
//                 <tr
//                   key={a.id}
//                   className="group border-t border-[var(--glass-border)] transition hover:bg-[var(--glass-hover)]"
//                 >
//                   <td className="px-4 py-3.5">
//                     <input
//                       type="checkbox"
//                       className="h-3.5 w-3.5 rounded border-[var(--glass-border)]"
//                     />
//                   </td>
//                   <td className="px-4 py-3.5">
//                     <div className="flex items-center gap-3">
//                       <span
//                         className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accentFor(
//                           a.name
//                         )} ring-1 ring-[var(--glass-border)]`}
//                       >
//                         {iconFor(a.name)}
//                       </span>
//                       <div className="min-w-0">
//                         <p className="truncate font-semibold leading-tight">
//                           {a.name}
//                         </p>
//                         <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--glass-text-muted)]">
//                           {a.id}
//                         </p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-4 py-3.5">
//                     <div className="flex items-center gap-2">
//                       <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--glass-hover)] text-[11px] font-bold text-[var(--glass-text-muted)] ring-1 ring-[var(--glass-border)]">
//                         {a.employee.split(" ").map((w) => w[0]).slice(0, 2).join("")}
//                       </span>
//                       <div className="min-w-0">
//                         <p className="truncate font-medium leading-tight">
//                           {a.employee}
//                         </p>
//                         <p className="mt-0.5 truncate text-[11px] text-[var(--glass-text-muted)]">
//                           {a.employeeId} · {a.email}
//                         </p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-4 py-3.5">
//                     <div className="flex flex-wrap gap-1">
//                       {a.categories.map((c) => (
//                         <span
//                           key={c}
//                           className="inline-flex items-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--glass-text-muted)]"
//                         >
//                           {c}
//                         </span>
//                       ))}
//                     </div>
//                   </td>
//                   <td className="px-4 py-3.5 text-[12.5px] text-[var(--glass-text-muted)]">
//                     {a.purchase}
//                   </td>
//                   <td className="px-4 py-3.5">
//                     <div className="flex items-center gap-1.5">
//                       <ShieldCheck size={13} className="text-emerald-500" />
//                       <div>
//                         <p className="text-[12.5px] font-medium leading-tight">
//                           {a.warranty}
//                         </p>
//                         <p className="text-[10.5px] text-[var(--glass-text-muted)]">
//                           till {a.end}
//                         </p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-4 py-3.5">
//                     <span
//                       className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ring-1 ${
//                         a.status === "Active"
//                           ? "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20"
//                           : "bg-slate-500/10 text-slate-500 ring-slate-500/20"
//                       }`}
//                     >
//                       <span className="h-1 w-1 rounded-full bg-current" />
//                       {a.status}
//                     </span>
//                   </td>
//                   <td className="px-4 py-3.5">
//                     <div className="flex items-center justify-end gap-0.5 opacity-60 transition-opacity group-hover:opacity-100">
//                       <button
//                         onClick={() => openEdit(a)}
//                         title="Edit"
//                         className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
//                       >
//                         <Pencil size={14} />
//                       </button>
//                       <button
//                         onClick={() => remove(a.id)}
//                         title="Delete"
//                         className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-rose-500/10 hover:text-rose-600"
//                       >
//                         <Trash2 size={14} />
//                       </button>
//                       <button
//                         title="Open"
//                         className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)] hover:text-[var(--glass-text)]"
//                       >
//                         <ArrowUpRight size={14} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//               {!filtered.length && (
//                 <tr>
//                   <td colSpan={8} className="px-4 py-16 text-center">
//                     <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
//                       <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--glass-hover)] text-[var(--glass-text-muted)]">
//                         <Search size={20} />
//                       </span>
//                       <p className="text-sm font-semibold">No assets found</p>
//                       <p className="text-xs text-[var(--glass-text-muted)]">
//                         Try adjusting your search or filters, or add a new
//                         asset.
//                       </p>
//                       <button onClick={openAdd} className={primaryBtn + " mt-2"} style={{
//                         background: "linear-gradient(135deg, var(--primary), var(--primary-hover))",
//                       }}>
//                         <Plus size={14} /> Add Asset
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer */}
//         <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--glass-border)] px-5 py-3 text-[12px] text-[var(--glass-text-muted)]">
//           <span>
//             Showing{" "}
//             <strong className="text-[var(--glass-text)]">
//               {filtered.length ? 1 : 0}–{filtered.length}
//             </strong>{" "}
//             of <strong className="text-[var(--glass-text)]">{filtered.length}</strong> entries
//           </span>
//           <div className="flex items-center gap-1">
//             <button className="flex h-7 items-center rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 text-[11.5px] font-medium hover:bg-[var(--glass-hover)]">
//               <ChevronRight size={13} className="rotate-180" /> Prev
//             </button>
//             <button className="flex h-7 items-center rounded-lg bg-[var(--primary)] px-2.5 text-[11.5px] font-semibold text-white">
//               1
//             </button>
//             <button className="flex h-7 items-center rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 text-[11.5px] font-medium hover:bg-[var(--glass-hover)]">
//               Next <ChevronRight size={13} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {showModal && (
//         <AddEditModal
//           editingId={editingId}
//           form={form}
//           update={update}
//           toggle={toggle}
//           onClose={() => setShowModal(false)}
//           onSubmit={submit}
//         />
//       )}

//       {toast && (
//         <div
//           role="status"
//           className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-medium text-white shadow-xl"
//         >
//           {toast}
//           <button
//             onClick={() => setToast("")}
//             className="rounded p-0.5 hover:bg-white/10"
//             aria-label="Dismiss"
//           >
//             <X size={14} />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ────────────────────────── StatTile ────────────────────────── */
// function StatTile({ icon, label, value, hint, tone = "neutral" }) {
//   const toneMap = {
//     neutral: "bg-[var(--glass-hover)] text-[var(--glass-text)]",
//     emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
//     amber: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
//     sky: "bg-sky-500/10 text-sky-600 dark:text-sky-300",
//   };
//   return (
//     <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-3.5 backdrop-blur-xl">
//       <div className="flex items-center justify-between">
//         <span
//           className={`flex h-8 w-8 items-center justify-center rounded-lg ${toneMap[tone]}`}
//         >
//           {icon}
//         </span>
//         <TrendingUp size={13} className="text-[var(--glass-text-muted)]" />
//       </div>
//       <p className="mt-2.5 text-xl font-bold leading-none">{value}</p>
//       <p className="mt-1 text-[11.5px] font-medium">{label}</p>
//       <p className="text-[10.5px] text-[var(--glass-text-muted)]">{hint}</p>
//     </div>
//   );
// }

// /* ────────────────────────── Add/Edit Modal ────────────────────────── */
// function AddEditModal({ editingId, form, update, toggle, onClose, onSubmit }) {
//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md"
//       role="dialog"
//       aria-modal="true"
//       onMouseDown={(e) => {
//         if (e.target === e.currentTarget) onClose();
//       }}
//     >
//       <section className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200">
//         <div className="relative flex items-start justify-between border-b border-[var(--glass-border)] px-5 py-4">
//           <div
//             className="pointer-events-none absolute inset-x-0 -top-24 h-32 opacity-30 blur-3xl"
//             style={{ background: "var(--primary)" }}
//           />
//           <div className="relative">
//             <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
//               <Package size={11} /> Asset Assignment
//             </div>
//             <h2 className="mt-2 text-lg font-bold">
//               {editingId ? "Edit Asset Assignment" : "New Asset Assignment"}
//             </h2>
//             <p className="text-xs text-[var(--glass-text-muted)]">
//               Assign one or more items to an employee in a single step.
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="relative flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)]"
//             aria-label="Close"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         <form
//           onSubmit={onSubmit}
//           className="max-h-[75vh] space-y-6 overflow-y-auto p-5"
//         >
//           <SectionTitle
//             index="01"
//             title="Employee information"
//             subtitle="Who is receiving the assets?"
//             icon={<User size={13} />}
//           />

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <Field label="Employee name" required icon={<User size={11} />}>
//               <input
//                 required
//                 value={form.employeeName}
//                 onChange={(e) => update("employeeName", e.target.value)}
//                 placeholder="Enter employee name"
//                 className={inputCls}
//               />
//             </Field>
//             <Field label="Employee ID" required icon={<IdCard size={11} />}>
//               <input
//                 required
//                 value={form.employeeId}
//                 onChange={(e) => update("employeeId", e.target.value)}
//                 placeholder="e.g. EMP-1024"
//                 className={inputCls}
//               />
//             </Field>
//             <Field
//               label="Employee email"
//               required
//               icon={<Mail size={11} />}
//               className="sm:col-span-2"
//             >
//               <input
//                 required
//                 type="email"
//                 value={form.employeeEmail}
//                 onChange={(e) => update("employeeEmail", e.target.value)}
//                 placeholder="employee@company.com"
//                 className={inputCls}
//               />
//             </Field>
//           </div>

//           <SectionTitle
//             index="02"
//             title="Asset details"
//             subtitle="Categories and specific items being issued"
//             icon={<Boxes size={13} />}
//           />

//           <div>
//             <div className="mb-2 flex items-center justify-between">
//               <label className="text-xs font-semibold">
//                 Category <span className="text-rose-500">*</span>
//               </label>
//               <span className="text-[11px] text-[var(--glass-text-muted)]">
//                 {form.categories.length} selected
//               </span>
//             </div>
//             <div className="flex flex-wrap gap-1.5">
//               {categoryOptions.map((c) => {
//                 const active = form.categories.includes(c);
//                 return (
//                   <button
//                     type="button"
//                     key={c}
//                     onClick={() => toggle("categories", c)}
//                     className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition ${
//                       active
//                         ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-[0_6px_16px_-8px_var(--primary-ring)]"
//                         : "border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--glass-text)] hover:border-[var(--primary)]/40"
//                     }`}
//                   >
//                     {active ? "✓ " : ""}
//                     {c}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <div>
//             <div className="mb-2 flex items-center justify-between">
//               <label className="text-xs font-semibold">
//                 Items <span className="text-rose-500">*</span>
//               </label>
//               <span className="text-[11px] text-[var(--glass-text-muted)]">
//                 {form.items.length} selected
//               </span>
//             </div>
//             <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
//               {itemOptions.map((item) => {
//                 const checked = form.items.includes(item);
//                 return (
//                   <label
//                     key={item}
//                     className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[12.5px] transition ${
//                       checked
//                         ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
//                         : "border-[var(--glass-border)] bg-[var(--glass-bg)] hover:border-[var(--primary)]/40"
//                     }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={checked}
//                       onChange={() => toggle("items", item)}
//                       className="h-3.5 w-3.5 rounded border-[var(--glass-border)]"
//                     />
//                     {item}
//                   </label>
//                 );
//               })}
//             </div>
//           </div>

//           <SectionTitle
//             index="03"
//             title="Purchase & warranty"
//             subtitle="When was it bought and how long is it covered?"
//             icon={<ShieldCheck size={13} />}
//           />

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <Field label="Purchase date" icon={<CalendarDays size={11} />}>
//               <input
//                 type="date"
//                 value={form.purchaseDate}
//                 onChange={(e) => update("purchaseDate", e.target.value)}
//                 className={inputCls}
//               />
//             </Field>
//             <Field label="Warranty period" icon={<ShieldCheck size={11} />}>
//               <select
//                 value={form.warranty}
//                 onChange={(e) => update("warranty", e.target.value)}
//                 className={inputCls}
//               >
//                 {["6 months", "12 months", "18 months", "24 months", "36 months", "60 months"].map(
//                   (w) => (
//                     <option key={w} value={w}>
//                       {w}
//                     </option>
//                   )
//                 )}
//               </select>
//             </Field>
//           </div>

//           <div className="flex items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-hover)] px-3 py-2.5 text-[12px] text-[var(--glass-text-muted)]">
//             <Package size={14} className="text-[var(--primary)]" />
//             <span>
//               <strong className="text-[var(--glass-text)]">
//                 {form.items.length} item(s)
//               </strong>{" "}
//               across{" "}
//               <strong className="text-[var(--glass-text)]">
//                 {form.categories.length} categor(ies)
//               </strong>
//             </span>
//           </div>

//           <div className="flex justify-end gap-2 border-t border-[var(--glass-border)] pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-2 text-[12.5px] font-semibold text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)]"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className={primaryBtn}
//               style={{
//                 background:
//                   "linear-gradient(135deg, var(--primary), var(--primary-hover))",
//               }}
//             >
//               <CheckCircle2 size={15} />
//               Submit assignment
//             </button>
//           </div>
//         </form>
//       </section>
//     </div>
//   );
// }

// function SectionTitle({ index, title, subtitle, icon }) {
//   return (
//     <div>
//       <div className="flex items-center gap-2">
//         <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-[var(--primary-soft)] px-1.5 text-[11px] font-bold text-[var(--primary)]">
//           {index}
//         </span>
//         <div className="flex items-center gap-1.5">
//           <span className="text-[var(--primary)]">{icon}</span>
//           <h3 className="text-[13px] font-semibold">{title}</h3>
//         </div>
//         <div className="h-px flex-1 bg-[var(--glass-border)]" />
//       </div>
//       {subtitle && (
//         <p className="ml-8 mt-0.5 text-[11px] text-[var(--glass-text-muted)]">
//           {subtitle}
//         </p>
//       )}
//     </div>
//   );
// }

// function Field({ label, required, className = "", icon, children }) {
//   return (
//     <div className={className}>
//       <label className="mb-1 flex items-center gap-1 text-xs font-medium text-[var(--glass-text-muted)]">
//         {icon}
//         {label} {required && <span className="text-rose-500">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// /* ────────────────────────── Receipt ────────────────────────── */
// function Receipt({ data, onBack }) {
//   return (
//     <div className="mx-auto max-w-3xl space-y-5">
//       {/* Success hero */}
//       <div className="relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-6 text-center backdrop-blur-2xl sm:p-8">
//         <div
//           className="pointer-events-none absolute inset-x-0 -top-32 h-64 opacity-25 blur-3xl"
//           style={{ background: "var(--primary)" }}
//         />
//         <div className="relative flex flex-col items-center">
//           <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 ring-4 ring-emerald-500/10">
//             <CheckCircle2 size={34} />
//           </span>
//           <h1 className="mt-4 text-xl font-bold sm:text-2xl">
//             Asset {data.mode === "updated" ? "updated" : "assigned"} successfully
//           </h1>
//           <p className="mt-1 max-w-md text-sm text-[var(--glass-text-muted)]">
//             The assignment has been recorded. Save or print this confirmation
//             for your records.
//           </p>
//           <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1 text-[11px] font-semibold">
//             <span className="text-[var(--glass-text-muted)]">Ref</span>
//             <span className="font-mono">{data.assetIds.join(" · ")}</span>
//           </div>
//         </div>
//       </div>

//       {/* Two-column details */}
//       <div className="grid gap-4 sm:grid-cols-2">
//         <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl">
//           <div className="mb-3 flex items-center gap-2">
//             <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
//               <User size={13} />
//             </span>
//             <h3 className="text-[13px] font-bold">Employee</h3>
//           </div>
//           <dl className="space-y-2.5 text-[12.5px]">
//             <Row label="Name" value={data.employeeName} />
//             <Row label="ID" value={data.employeeId} />
//             <Row label="Email" value={data.employeeEmail} />
//           </dl>
//         </div>

//         <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl">
//           <div className="mb-3 flex items-center gap-2">
//             <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
//               <Boxes size={13} />
//             </span>
//             <h3 className="text-[13px] font-bold">Summary</h3>
//           </div>
//           <dl className="space-y-2.5 text-[12.5px]">
//             <Row label="Categories" value={data.categories.join(", ")} />
//             <Row label="Purchased" value={data.purchaseDate} />
//             <Row label="Warranty" value={data.warranty} />
//             <Row label="Total items" value={`${data.items.length} item(s)`} />
//           </dl>
//         </div>
//       </div>

//       {/* Item list */}
//       <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl">
//         <h3 className="mb-3 text-[13px] font-bold">Assigned items</h3>
//         <div className="space-y-2">
//           {data.items.map((item, i) => (
//             <div
//               key={item}
//               className="flex items-center gap-3 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-2.5"
//             >
//               <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[11px] font-bold text-[var(--primary)]">
//                 {String(i + 1).padStart(2, "0")}
//               </span>
//               <div className="flex-1">
//                 <p className="text-[13px] font-semibold">{item}</p>
//                 <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--glass-text-muted)]">
//                   {data.assetIds[i] || "ASSET"}
//                 </p>
//               </div>
//               <CheckCircle2 size={15} className="text-emerald-500" />
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
//         <button
//           onClick={onBack}
//           className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 text-[12.5px] font-semibold hover:bg-[var(--glass-hover)]"
//         >
//           Back to Assets
//         </button>
//         <button
//           onClick={() => window.print()}
//           className={primaryBtn}
//           style={{
//             background:
//               "linear-gradient(135deg, var(--primary), var(--primary-hover))",
//           }}
//         >
//           <FileText size={14} /> Print confirmation
//         </button>
//       </div>
//     </div>
//   );
// }

// function Row({ label, value }) {
//   return (
//     <div className="flex items-start justify-between gap-3">
//       <dt className="shrink-0 text-[var(--glass-text-muted)]">{label}</dt>
//       <dd className="text-right font-medium break-all">{value}</dd>
//     </div>
//   );
// }








// src/admin/options/assets/Assets.jsx
import React, { useMemo, useState, useEffect, useCallback } from "react";
import {
  Search, Plus, Download, ChevronDown, ChevronRight,
  Laptop, Printer, Monitor, Armchair, Package, Pencil, Trash2,
  CalendarDays, CheckCircle2, Boxes, X, FileText, Sparkles,
  LayoutGrid, List, Filter, TrendingUp, Clock, ShieldCheck,
  User, Mail, IdCard, ArrowUpRight, Loader2
} from "lucide-react";
import { toast } from "react-toastify"; // Assuming you have react-toastify
import { assetsAPI } from "../../../services/api"; // Adjust path as needed

const categoryOptions = [
  "IT Equipment", "Office Equipment", "Furniture", "Medical Equipment",
  "Safety Equipment", "Mobile & Accessories", "Other",
];
const itemOptions = [
  "Laptop", "Desktop Computer", "Monitor", "Keyboard & Mouse", "Printer",
  "Scanner", "Office Chair", "Desk", "Mobile Phone", "Tablet",
  "Medical Device", "UPS / Power Backup", "Other",
];

/* ────────────────────────── helpers ────────────────────────── */
const iconFor = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("printer")) return <Printer size={16} />;
  if (n.includes("chair")) return <Armchair size={16} />;
  if (n.includes("monitor")) return <Monitor size={16} />;
  return <Laptop size={16} />;
};

const accentFor = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("printer")) return "from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-300";
  if (n.includes("chair")) return "from-emerald-500/20 to-teal-500/20 text-emerald-600 dark:text-emerald-300";
  if (n.includes("monitor")) return "from-sky-500/20 to-indigo-500/20 text-sky-600 dark:text-sky-300";
  return "from-orange-500/20 to-amber-500/20 text-orange-600 dark:text-orange-300";
};

const inputCls =
  "h-10 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 text-[13px] text-[var(--glass-text)] outline-none placeholder:text-[var(--glass-text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)] transition";

const secondaryBtn =
  "inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3.5 text-[12.5px] font-semibold text-[var(--glass-text)] backdrop-blur-xl hover:bg-[var(--glass-hover)] transition disabled:opacity-50";

const primaryBtn =
  "inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[12.5px] font-semibold text-white transition hover:brightness-110 active:scale-[0.98] shadow-[0_10px_25px_-12px_var(--primary-ring)] disabled:opacity-50";

/* ────────────────────────── main page ────────────────────────── */
export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submittedReceipt, setSubmittedReceipt] = useState(null);
  const [saving, setSaving] = useState(false);

  const blank = () => ({
    employeeName: "",
    employeeId: "",
    employeeEmail: "",
    categories: [],
    items: [],
    purchaseDate: new Date().toISOString().slice(0, 10),
    warrantyMonths: 12,
  });
  const [form, setForm] = useState(blank);

  const update = (k, v) => setForm((old) => ({ ...old, [k]: v }));
  const toggle = (k, v) =>
    setForm((old) => ({
      ...old,
      [k]: old[k].includes(v)
        ? old[k].filter((x) => x !== v)
        : [...old[k], v],
    }));

  // Fetch assets from backend
  const fetchAssets = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await assetsAPI.list();
      setAssets(data);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to load assets");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAssets();
  }, [fetchAssets]);

  const filtered = useMemo(
    () =>
      assets.filter((a) => {
        const q = search.toLowerCase();
        const hay = [
          a.name, a.employee_name, a.employee_id_str, a.employee_email, a.asset_tag, ...(a.categories || []),
        ]
          .join(" ")
          .toLowerCase();
        return (
          hay.includes(q) && (status === "All Status" || a.status === status)
        );
      }),
    [assets, search, status]
  );

  const stats = useMemo(() => {
    const now = new Date();
    const active = assets.filter((a) => a.status === "Active").length;
    const expiringSoon = assets.filter((a) => {
      // Backend sends end_date_str in "dd MMM yyyy" format
      const end = new Date(a.end_date_str);
      const days = (end - now) / (1000 * 60 * 60 * 24);
      return days > 0 && days <= 90;
    }).length;
    const uniqueEmployees = new Set(assets.map((a) => a.employee_id_str)).size;
    return { total: assets.length, active, expiringSoon, uniqueEmployees };
  }, [assets]);

  const openAdd = () => {
    setEditingId(null);
    setForm(blank());
    setShowModal(true);
  };
  
  const openEdit = (a) => {
    setEditingId(a.id);
    setForm({
      employeeName: a.employee_name,
      employeeId: a.employee_id_str,
      employeeEmail: a.employee_email,
      categories: a.categories,
      items: a.items,
      // We need YYYY-MM-DD for the HTML date input
      purchaseDate: new Date(a.purchase_date_str).toISOString().slice(0, 10),
      warrantyMonths: parseInt(a.warranty_str, 10) || 12,
    });
    setShowModal(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (
      !form.employeeName.trim() ||
      !form.employeeId.trim() ||
      !form.employeeEmail.trim() ||
      !form.categories.length ||
      !form.items.length
    ) {
      toast.error("Complete employee details and select at least one category and item.");
      return;
    }

    setSaving(true);
    const payload = {
      name: form.items[0], // Backend handles multiple items
      employee_name: form.employeeName.trim(),
      employee_id_str: form.employeeId.trim(),
      employee_email: form.employeeEmail.trim(),
      categories: form.categories,
      items: form.items,
      purchase_date: form.purchaseDate,
      warranty_months: form.warrantyMonths,
      status: "Active",
    };

    try {
      if (editingId) {
        await assetsAPI.update(editingId, payload);
        toast.success("Asset updated successfully");
      } else {
        const { data } = await assetsAPI.create(payload);
        // If multiple items were created, we get an array back
        if (Array.isArray(data) && data.length > 0) {
            setSubmittedReceipt({
              employeeName: form.employeeName.trim(),
              employeeId: form.employeeId.trim(),
              employeeEmail: form.employeeEmail.trim(),
              categories: [...form.categories],
              items: [...form.items],
              purchaseDate: data[0].purchase_date_str,
              warranty: data[0].warranty_str,
              assetIds: data.map(d => d.asset_tag),
              mode: "submitted",
            });
        }
        toast.success("Assets assigned successfully");
      }
      
      await fetchAssets();
      setShowModal(false);
      setForm(blank());
      setEditingId(null);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to save assets");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this asset assignment?")) return;
    try {
      await assetsAPI.remove(id);
      toast.success("Asset deleted");
      fetchAssets();
    } catch (err) {
      toast.error("Failed to delete asset");
    }
  };

  if (submittedReceipt)
    return (
      <Receipt data={submittedReceipt} onBack={() => setSubmittedReceipt(null)} />
    );

  return (
    <div className="space-y-5">
      {/* ───── Hero header ───── */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl sm:p-6">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{ background: "var(--primary)" }}
        />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--glass-text-muted)]">
              <Sparkles size={11} className="text-[var(--primary)]" />
              Administration
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-[28px]">
              Assets{" "}
              <span className="text-[var(--glass-text-muted)] font-normal">
                / Overview
              </span>
            </h1>
            <p className="mt-1 max-w-lg text-sm text-[var(--glass-text-muted)]">
              Track hardware, furniture and equipment assigned across the
              organization.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className={secondaryBtn}>
              <Download size={15} /> Export
            </button>
            <button
              onClick={openAdd}
              className={primaryBtn}
              style={{
                background: "linear-gradient(135deg, var(--primary), var(--primary-hover))",
              }}
            >
              <Plus size={16} /> Add Asset
            </button>
          </div>
        </div>

        {/* Bento stats */}
        <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile icon={<Boxes size={16} />} label="Total" value={stats.total} hint="assets tracked" tone="neutral" />
          <StatTile icon={<CheckCircle2 size={16} />} label="Active" value={stats.active} hint="in circulation" tone="emerald" />
          <StatTile icon={<Clock size={16} />} label="Expiring" value={stats.expiringSoon} hint="next 90 days" tone="amber" />
          <StatTile icon={<User size={16} />} label="Assigned to" value={stats.uniqueEmployees} hint="employees" tone="sky" />
        </div>
      </div>

      {/* ───── Table panel ───── */}
      <div className="overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-2xl">
        {/* Toolbar row 1 — title + view switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Boxes size={16} />
            </span>
            <div>
              <h2 className="text-[15px] font-bold leading-tight">
                Assets List
              </h2>
              <p className="text-[11px] text-[var(--glass-text-muted)]">
                {filtered.length} of {assets.length} shown
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1">
            <button className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
              <List size={14} />
            </button>
            <button className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)]">
              <LayoutGrid size={14} />
            </button>
          </div>
        </div>

        {/* Toolbar row 2 — segmented status + search */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border)] px-5 py-3">
          <div className="flex items-center gap-1 rounded-xl bg-[var(--glass-hover)] p-1">
            {["All Status", "Active", "Inactive"].map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition ${
                  status === s
                    ? "bg-[var(--glass-bg-strong)] text-[var(--glass-text)] shadow-sm"
                    : "text-[var(--glass-text-muted)] hover:text-[var(--glass-text)]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className={secondaryBtn + " !h-9 !px-3"}>
              <CalendarDays size={14} /> Last 7 Days
              <ChevronDown size={13} />
            </button>
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--glass-text-muted)]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search assets or employees…"
                className="h-9 w-64 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] pl-9 pr-3 text-[12.5px] outline-none placeholder:text-[var(--glass-text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)] transition"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse text-sm">
            <thead>
              <tr className="bg-[var(--glass-hover)] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--glass-text-muted)]">
                <th className="w-10 px-4 py-3 text-left">
                  <input type="checkbox" className="h-3.5 w-3.5 rounded border-[var(--glass-border)]" />
                </th>
                <th className="px-4 py-3 text-left">Asset</th>
                <th className="px-4 py-3 text-left">Assigned To</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Purchased</th>
                <th className="px-4 py-3 text-left">Warranty</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="w-24 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-4 py-16 text-center text-[var(--glass-text-muted)]">
                    <Loader2 className="animate-spin mx-auto mb-2" size={24} />
                    Loading assets...
                  </td>
                </tr>
              ) : (
                filtered.map((a) => (
                  <tr
                    key={a.id}
                    className="group border-t border-[var(--glass-border)] transition hover:bg-[var(--glass-hover)]"
                  >
                    <td className="px-4 py-3.5">
                      <input type="checkbox" className="h-3.5 w-3.5 rounded border-[var(--glass-border)]" />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accentFor(
                            a.name
                          )} ring-1 ring-[var(--glass-border)]`}
                        >
                          {iconFor(a.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold leading-tight">
                            {a.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--glass-text-muted)]">
                            {a.asset_tag}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--glass-hover)] text-[11px] font-bold text-[var(--glass-text-muted)] ring-1 ring-[var(--glass-border)]">
                          {a.employee_name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium leading-tight">
                            {a.employee_name}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-[var(--glass-text-muted)]">
                            {a.employee_id_str} · {a.employee_email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {a.categories.map((c) => (
                          <span
                            key={c}
                            className="inline-flex items-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--glass-text-muted)]"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[12.5px] text-[var(--glass-text-muted)]">
                      {a.purchase_date_str}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck size={13} className="text-emerald-500" />
                        <div>
                          <p className="text-[12.5px] font-medium leading-tight">
                            {a.warranty_str}
                          </p>
                          <p className="text-[10.5px] text-[var(--glass-text-muted)]">
                            till {a.end_date_str}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ring-1 ${
                          a.status === "Active"
                            ? "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20"
                            : "bg-slate-500/10 text-slate-500 ring-slate-500/20"
                        }`}
                      >
                        <span className="h-1 w-1 rounded-full bg-current" />
                        {a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-0.5 opacity-60 transition-opacity group-hover:opacity-100">
                        <button
                          onClick={() => openEdit(a)}
                          title="Edit"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => remove(a.id)}
                          title="Delete"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-rose-500/10 hover:text-rose-600"
                        >
                          <Trash2 size={14} />
                        </button>
                        <button
                          title="Open"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)] hover:text-[var(--glass-text)]"
                        >
                          <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
              {!loading && !filtered.length && (
                <tr>
                  <td colSpan={8} className="px-4 py-16 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--glass-hover)] text-[var(--glass-text-muted)]">
                        <Search size={20} />
                      </span>
                      <p className="text-sm font-semibold">No assets found</p>
                      <p className="text-xs text-[var(--glass-text-muted)]">
                        Try adjusting your search or filters, or add a new asset.
                      </p>
                      <button onClick={openAdd} className={primaryBtn + " mt-2"} style={{
                        background: "linear-gradient(135deg, var(--primary), var(--primary-hover))",
                      }}>
                        <Plus size={14} /> Add Asset
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--glass-border)] px-5 py-3 text-[12px] text-[var(--glass-text-muted)]">
          <span>
            Showing{" "}
            <strong className="text-[var(--glass-text)]">
              {filtered.length ? 1 : 0}–{filtered.length}
            </strong>{" "}
            of <strong className="text-[var(--glass-text)]">{filtered.length}</strong> entries
          </span>
          <div className="flex items-center gap-1">
            <button className="flex h-7 items-center rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 text-[11.5px] font-medium hover:bg-[var(--glass-hover)]">
              <ChevronRight size={13} className="rotate-180" /> Prev
            </button>
            <button className="flex h-7 items-center rounded-lg bg-[var(--primary)] px-2.5 text-[11.5px] font-semibold text-white">
              1
            </button>
            <button className="flex h-7 items-center rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 text-[11.5px] font-medium hover:bg-[var(--glass-hover)]">
              Next <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <AddEditModal
          editingId={editingId}
          form={form}
          update={update}
          toggle={toggle}
          onClose={() => setShowModal(false)}
          onSubmit={submit}
          saving={saving}
        />
      )}
    </div>
  );
}

/* ────────────────────────── StatTile ────────────────────────── */
function StatTile({ icon, label, value, hint, tone = "neutral" }) {
  const toneMap = {
    neutral: "bg-[var(--glass-hover)] text-[var(--glass-text)]",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
    sky: "bg-sky-500/10 text-sky-600 dark:text-sky-300",
  };
  return (
    <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-3.5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${toneMap[tone]}`}>
          {icon}
        </span>
        <TrendingUp size={13} className="text-[var(--glass-text-muted)]" />
      </div>
      <p className="mt-2.5 text-xl font-bold leading-none">{value}</p>
      <p className="mt-1 text-[11.5px] font-medium">{label}</p>
      <p className="text-[10.5px] text-[var(--glass-text-muted)]">{hint}</p>
    </div>
  );
}

/* ────────────────────────── Add/Edit Modal ────────────────────────── */
function AddEditModal({ editingId, form, update, toggle, onClose, onSubmit, saving }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="relative flex items-start justify-between border-b border-[var(--glass-border)] px-5 py-4">
          <div className="pointer-events-none absolute inset-x-0 -top-24 h-32 opacity-30 blur-3xl" style={{ background: "var(--primary)" }} />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
              <Package size={11} /> Asset Assignment
            </div>
            <h2 className="mt-2 text-lg font-bold">
              {editingId ? "Edit Asset Assignment" : "New Asset Assignment"}
            </h2>
            <p className="text-xs text-[var(--glass-text-muted)]">
              Assign one or more items to an employee in a single step.
            </p>
          </div>
          <button
            onClick={onClose}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)]"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="max-h-[75vh] space-y-6 overflow-y-auto p-5">
          <SectionTitle index="01" title="Employee information" subtitle="Who is receiving the assets?" icon={<User size={13} />} />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Employee name" required icon={<User size={11} />}>
              <input required value={form.employeeName} onChange={(e) => update("employeeName", e.target.value)} placeholder="Enter employee name" className={inputCls} />
            </Field>
            <Field label="Employee ID" required icon={<IdCard size={11} />}>
              <input required value={form.employeeId} onChange={(e) => update("employeeId", e.target.value)} placeholder="e.g. EMP-1024" className={inputCls} />
            </Field>
            <Field label="Employee email" required icon={<Mail size={11} />} className="sm:col-span-2">
              <input required type="email" value={form.employeeEmail} onChange={(e) => update("employeeEmail", e.target.value)} placeholder="employee@company.com" className={inputCls} />
            </Field>
          </div>

          <SectionTitle index="02" title="Asset details" subtitle="Categories and specific items being issued" icon={<Boxes size={13} />} />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold">Category <span className="text-rose-500">*</span></label>
              <span className="text-[11px] text-[var(--glass-text-muted)]">{form.categories.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categoryOptions.map((c) => {
                const active = form.categories.includes(c);
                return (
                  <button type="button" key={c} onClick={() => toggle("categories", c)}
                    className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition ${active ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-[0_6px_16px_-8px_var(--primary-ring)]" : "border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--glass-text)] hover:border-[var(--primary)]/40"}`}
                  >
                    {active ? "✓ " : ""}{c}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold">Items <span className="text-rose-500">*</span></label>
              <span className="text-[11px] text-[var(--glass-text-muted)]">{form.items.length} selected</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {itemOptions.map((item) => {
                const checked = form.items.includes(item);
                return (
                  <label key={item} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[12.5px] transition ${checked ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--glass-border)] bg-[var(--glass-bg)] hover:border-[var(--primary)]/40"}`}>
                    <input type="checkbox" checked={checked} onChange={() => toggle("items", item)} className="h-3.5 w-3.5 rounded border-[var(--glass-border)]" />
                    {item}
                  </label>
                );
              })}
            </div>
          </div>

          <SectionTitle index="03" title="Purchase & warranty" subtitle="When was it bought and how long is it covered?" icon={<ShieldCheck size={13} />} />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Purchase date" icon={<CalendarDays size={11} />}>
              <input type="date" value={form.purchaseDate} onChange={(e) => update("purchaseDate", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Warranty period" icon={<ShieldCheck size={11} />}>
              <select value={form.warrantyMonths} onChange={(e) => update("warrantyMonths", parseInt(e.target.value, 10))} className={inputCls}>
                {[6, 12, 18, 24, 36, 60].map((w) => (
                  <option key={w} value={w}>{w} months</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-hover)] px-3 py-2.5 text-[12px] text-[var(--glass-text-muted)]">
            <Package size={14} className="text-[var(--primary)]" />
            <span><strong className="text-[var(--glass-text)]">{form.items.length} item(s)</strong> across <strong className="text-[var(--glass-text)]">{form.categories.length} categor(ies)</strong></span>
          </div>

          <div className="flex justify-end gap-2 border-t border-[var(--glass-border)] pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-2 text-[12.5px] font-semibold text-[var(--glass-text-muted)] hover:bg-[var(--glass-hover)]">Cancel</button>
            <button type="submit" disabled={saving} className={primaryBtn} style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-hover))" }}>
              <CheckCircle2 size={15} /> {saving ? "Submitting..." : "Submit assignment"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function SectionTitle({ index, title, subtitle, icon }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-[var(--primary-soft)] px-1.5 text-[11px] font-bold text-[var(--primary)]">{index}</span>
        <div className="flex items-center gap-1.5">
          <span className="text-[var(--primary)]">{icon}</span>
          <h3 className="text-[13px] font-semibold">{title}</h3>
        </div>
        <div className="h-px flex-1 bg-[var(--glass-border)]" />
      </div>
      {subtitle && <p className="ml-8 mt-0.5 text-[11px] text-[var(--glass-text-muted)]">{subtitle}</p>}
    </div>
  );
}

function Field({ label, required, className = "", icon, children }) {
  return (
    <div className={className}>
      <label className="mb-1 flex items-center gap-1 text-xs font-medium text-[var(--glass-text-muted)]">
        {icon} {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
    </div>
  );
}

/* ────────────────────────── Receipt ────────────────────────── */
function Receipt({ data, onBack }) {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-6 text-center backdrop-blur-2xl sm:p-8">
        <div className="pointer-events-none absolute inset-x-0 -top-32 h-64 opacity-25 blur-3xl" style={{ background: "var(--primary)" }} />
        <div className="relative flex flex-col items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 ring-4 ring-emerald-500/10"><CheckCircle2 size={34} /></span>
          <h1 className="mt-4 text-xl font-bold sm:text-2xl">Asset {data.mode === "updated" ? "updated" : "assigned"} successfully</h1>
          <p className="mt-1 max-w-md text-sm text-[var(--glass-text-muted)]">The assignment has been recorded. Save or print this confirmation for your records.</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1 text-[11px] font-semibold">
            <span className="text-[var(--glass-text-muted)]">Ref</span>
            <span className="font-mono">{data.assetIds.join(" · ")}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]"><User size={13} /></span>
            <h3 className="text-[13px] font-bold">Employee</h3>
          </div>
          <dl className="space-y-2.5 text-[12.5px]">
            <Row label="Name" value={data.employeeName} />
            <Row label="ID" value={data.employeeId} />
            <Row label="Email" value={data.employeeEmail} />
          </dl>
        </div>
        <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]"><Boxes size={13} /></span>
            <h3 className="text-[13px] font-bold">Summary</h3>
          </div>
          <dl className="space-y-2.5 text-[12.5px]">
            <Row label="Categories" value={data.categories.join(", ")} />
            <Row label="Purchased" value={data.purchaseDate} />
            <Row label="Warranty" value={data.warranty} />
            <Row label="Total items" value={`${data.items.length} item(s)`} />
          </dl>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-5 backdrop-blur-2xl">
        <h3 className="mb-3 text-[13px] font-bold">Assigned items</h3>
        <div className="space-y-2">
          {data.items.map((item, i) => (
            <div key={item} className="flex items-center gap-3 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[11px] font-bold text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold">{item}</p>
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--glass-text-muted)]">{data.assetIds[i] || "ASSET"}</p>
              </div>
              <CheckCircle2 size={15} className="text-emerald-500" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button onClick={onBack} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 text-[12.5px] font-semibold hover:bg-[var(--glass-hover)]">Back to Assets</button>
        <button onClick={() => window.print()} className={primaryBtn} style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-hover))" }}>
          <FileText size={14} /> Print confirmation
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="shrink-0 text-[var(--glass-text-muted)]">{label}</dt>
      <dd className="text-right font-medium break-all">{value}</dd>
    </div>
  );
}