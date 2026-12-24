// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import { Plus, Search } from "lucide-react";
// import { platformAPI } from "../../services/api";
// import { Button } from "../ui/Button";
// import { Input } from "../ui/Input";
// import { Modal } from "../ui/Modal";
// import { Badge } from "../ui/Badge";
// import { Card } from "../ui/Card";
// import { useToast } from "../ui/Toast";
// import { dateShort, extractError } from "../../lib/format";

// export default function CompaniesPage() {
//   const [q, setQ] = useState("");
//   const [open, setOpen] = useState(false);
//   const qc = useQueryClient();
//   const toast = useToast();

//   const { data, isLoading, error: fetchError } = useQuery({
//     queryKey: ["companies", q],
//     queryFn: () => platformAPI.getCompanies({ q, page: 1, size: 50 }).then((res) => res.data),
//   });

//   const { data: plansData } = useQuery({
//     queryKey: ["plans"],
//     queryFn: () => platformAPI.getPlans().then((res) => res.data),
//   });

//   const create = useMutation({
//     mutationFn: (body) => platformAPI.createCompany(body).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Company registered & plan activated");
//       qc.invalidateQueries({ queryKey: ["companies"] });
//       setOpen(false);
//     },
//     onError: (e) => {
//       console.error("Backend Error:", e.response?.data || e);
//       toast.error(extractError(e));
//     },
//   });

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-semibold">Companies</h1>
//         <Button onClick={() => setOpen(true)}><Plus size={16} /> New company</Button>
//       </div>

//       <Card className="overflow-hidden">
//         <div className="flex items-center gap-2 border-b p-3">
//           <Search size={16} className="text-gray-500" />
//           <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, domain or slug" className="w-full py-1 text-sm outline-none" />
//         </div>
//         <table className="w-full text-sm">
//           <thead className="bg-[#fafafb] text-gray-500">
//             <tr>
//               <th className="px-4 py-3 text-left">Name</th>
//               <th className="px-4 py-3 text-left">Domain / Slug</th>
//               <th className="px-4 py-3 text-left">Timezone</th>
//               <th className="px-4 py-3 text-left">Status</th>
//               <th className="px-4 py-3 text-left">Created</th>
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading && <tr><td colSpan={6} className="p-6 text-center text-gray-500">Loading…</td></tr>}
//             {fetchError && <tr><td colSpan={6} className="p-6 text-center text-red-500">Error loading companies. Check backend terminal.</td></tr>}
//             {data?.data?.items?.map((c) => (
//               <tr key={c.id} className="border-t hover:bg-[#fafafb]">
//                 <td className="px-4 py-3 font-medium">{c.name}</td>
//                 <td className="px-4 py-3">
//                   <div className="font-mono text-xs text-blue-600">{c.domain || c.slug}</div>
//                 </td>
//                 <td className="px-4 py-3">{c.timezone}</td>
//                 <td className="px-4 py-3"><Badge color={c.is_active ? "green" : "gray"}>{c.is_active ? "Active" : "Inactive"}</Badge></td>
//                 <td className="px-4 py-3 text-gray-500">{dateShort(c.created_at)}</td>
//                 <td className="px-4 py-3 text-right">
//                   <Link to={`/super_admin/companies/${c.id}`} className="text-sm text-blue-600 hover:underline">Manage</Link>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>

//       <CreateCompanyModal open={open} onClose={() => setOpen(false)} onSubmit={(body) => create.mutate(body)} busy={create.isPending} plans={plansData?.data || []} />
//     </div>
//   );
// }

// function CreateCompanyModal({ open, onClose, onSubmit, busy, plans }) {
//   const [form, setForm] = useState({ 
//     name: "", slug: "", domain: "", billing_email: "", plan_id: "",
//     owner_name: "", owner_email: "", owner_password: "" 
//   });
//   const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

//   const submit = (e) => {
//     e.preventDefault();
//     const body = { ...form };
//     if (body.plan_id) body.plan_id = Number(body.plan_id);
//     Object.keys(body).forEach((k) => { if (body[k] === "") delete body[k]; });
//     onSubmit(body);
//   };

//   return (
//     <Modal open={open} onClose={onClose} title="Register Company & Subscription" footer={
//       <>
//         <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
//         <Button form="create-company" type="submit" disabled={busy}>{busy ? "Creating…" : "Create & Activate"}</Button>
//       </>
//     }>
//       <form id="create-company" onSubmit={submit} className="space-y-4">
//         <div className="grid grid-cols-2 gap-3">
//           <Input placeholder="Company Name" value={form.name} onChange={(e) => set("name", e.target.value)} required />
          
//           {/* FIX: Escaped the hyphen in the regex pattern */}
//           <Input placeholder="Slug (a-z, 0-9, -)" value={form.slug} onChange={(e) => set("slug", e.target.value.toLowerCase())} pattern="[a-z0-9\-]+" required />
          
//           <Input placeholder="Domain (e.g. acme.com)" className="col-span-2" value={form.domain} onChange={(e) => set("domain", e.target.value.toLowerCase())} />
//           <Input placeholder="Billing email" className="col-span-2" type="email" value={form.billing_email} onChange={(e) => set("billing_email", e.target.value)} />
//         </div>

//         <div className="border-t pt-3">
//           <div className="mb-2 text-sm font-medium">Assign Subscription Plan</div>
//           <select className="w-full rounded-lg border border-gray-200 p-2 text-sm outline-none" value={form.plan_id} onChange={(e) => set("plan_id", e.target.value)}>
//             <option value="">No plan (Assign later)</option>
//             {plans.map((p) => (
//               <option key={p.id} value={p.id}>{p.name} — {p.currency} {p.price}/{p.interval}</option>
//             ))}
//           </select>
//           <p className="mt-1 text-xs text-gray-500">Selecting a plan will automatically activate it immediately.</p>
//         </div>

//         <div className="border-t pt-3">
//           <div className="mb-2 text-sm font-medium">First company admin</div>
//           <div className="grid grid-cols-2 gap-3">
//             <Input placeholder="Owner name" value={form.owner_name} onChange={(e) => set("owner_name", e.target.value)} />
//             <Input placeholder="Owner email" type="email" value={form.owner_email} onChange={(e) => set("owner_email", e.target.value)} />
//             <Input className="col-span-2" placeholder="Password (min 6)" type="password" value={form.owner_password} onChange={(e) => set("owner_password", e.target.value)} />
//           </div>
//         </div>
//       </form>
//     </Modal>
//   );
// }







// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import { 
//   Plus, Search, Building2, Globe, Mail, Phone, 
//   CreditCard, UserCheck, Briefcase, Copy, CheckCircle2, ShieldCheck // ✅ Added ShieldCheck
// } from "lucide-react";
// import { platformAPI } from "../../services/api";
// import { Button } from "../ui/Button";
// import { Input } from "../ui/Input";
// import { Modal } from "../ui/Modal";
// import { Badge } from "../ui/Badge";
// import { Card } from "../ui/Card";
// import { useToast } from "../ui/Toast";
// import { dateShort, extractError } from "../../lib/format";

// export default function CompaniesPage() {
//   const [q, setQ] = useState("");
//   const [open, setOpen] = useState(false);
//   const [createdCreds, setCreatedCreds] = useState(null);
//   const [copiedText, setCopiedText] = useState(""); // For copy feedback
//   const qc = useQueryClient();
//   const toast = useToast();

//   const { data, isLoading, error: fetchError } = useQuery({
//     queryKey: ["companies", q],
//     queryFn: () => platformAPI.getCompanies({ q, page: 1, size: 50 }).then((res) => res.data),
//   });

//   const { data: plansData } = useQuery({
//     queryKey: ["plans"],
//     queryFn: () => platformAPI.getPlans().then((res) => res.data),
//   });

//   const create = useMutation({
//     mutationFn: (body) => platformAPI.createCompany(body).then((res) => res.data),
//     onSuccess: (data) => {
//       toast.success("Company registered successfully");
//       qc.invalidateQueries({ queryKey: ["companies"] });
//       setOpen(false);
//       if (data.data.credentials) {
//         setCreatedCreds(data.data.credentials);
//       }
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const handleCopy = (text, type) => {
//     navigator.clipboard.writeText(text);
//     setCopiedText(type);
//     setTimeout(() => setCopiedText(""), 2000);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
//           <p className="text-sm text-gray-500">Manage all tenant companies and their subscriptions.</p>
//         </div>
//         <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
//           <Plus size={16} /> New Company
//         </Button>
//       </div>

//       <Card className="overflow-hidden border-gray-200 shadow-sm">
//         <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/50 p-4">
//           <Search size={18} className="text-gray-400" />
//           <input 
//             value={q} 
//             onChange={(e) => setQ(e.target.value)} 
//             placeholder="Search by name, domain, or slug..." 
//             className="w-full bg-transparent py-1 text-sm outline-none placeholder:text-gray-400" 
//           />
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold tracking-wider">
//               <tr>
//                 <th className="px-6 py-4 text-left">Company</th>
//                 <th className="px-6 py-4 text-left">Domain / Slug</th>
//                 <th className="px-6 py-4 text-left">Timezone</th>
//                 <th className="px-6 py-4 text-left">Status</th>
//                 <th className="px-6 py-4 text-left">Created</th>
//                 <th className="px-6 py-4 text-right">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {isLoading && <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">Loading companies...</td></tr>}
//               {fetchError && <tr><td colSpan={6} className="px-6 py-8 text-center text-red-500">Error loading companies.</td></tr>}
//               {data?.data?.items?.map((c) => (
//                 <tr key={c.id} className="hover:bg-gray-50/50 transition-colors">
//                   <td className="px-6 py-4">
//                     <div className="flex items-center gap-3">
//                       <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-lg">
//                         {c.name.charAt(0).toUpperCase()}
//                       </div>
//                       <div>
//                         <div className="font-semibold text-gray-900">{c.name}</div>
//                         <div className="text-xs text-gray-500">ID: {c.id}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4">
//                     <div className="flex flex-col gap-1">
//                       {c.domain && <span className="text-gray-900">{c.domain}</span>}
//                       <span className="font-mono text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded w-fit">{c.slug}</span>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 text-gray-600">{c.timezone}</td>
//                   <td className="px-6 py-4">
//                     <Badge color={c.is_active ? "green" : "gray"}>
//                       {c.is_active ? "Active" : "Inactive"}
//                     </Badge>
//                   </td>
//                   <td className="px-6 py-4 text-gray-500">{dateShort(c.created_at)}</td>
//                   <td className="px-6 py-4 text-right">
//                     <Link 
//                       to={`/super_admin/companies/${c.id}`} 
//                       className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
//                     >
//                       Manage &rarr;
//                     </Link>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </Card>

//       <CreateCompanyModal open={open} onClose={() => setOpen(false)} onSubmit={(body) => create.mutate(body)} busy={create.isPending} plans={plansData?.data || []} />

//       {/* ─── Success Credentials Modal ─── */}
//       <Modal open={!!createdCreds} onClose={() => setCreatedCreds(null)} title="Company Created Successfully" footer={
//         <Button onClick={() => setCreatedCreds(null)} className="w-full">Done</Button>
//       }>
//         <div className="space-y-5">
//           <div className="rounded-lg bg-yellow-50 p-4 border border-yellow-200">
//             <p className="text-sm font-medium text-yellow-800">
//               Please save these login credentials securely. For security reasons, these passwords will <strong>not</strong> be shown again.
//             </p>
//           </div>
          
//           {createdCreds?.admin && (
//             <div className="rounded-xl border border-blue-200 bg-blue-50 overflow-hidden">
//               <div className="bg-blue-100/50 px-4 py-3 border-b border-blue-200 flex items-center gap-2">
//                 <ShieldCheck size={18} className="text-blue-700" />
//                 <h4 className="font-semibold text-blue-900">Company Admin Login</h4>
//               </div>
//               <div className="p-4 space-y-3">
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-blue-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Email</span>
//                   <span className="font-mono text-sm font-medium">{createdCreds.admin.email}</span>
//                 </div>
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-blue-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Password</span>
//                   <div className="flex items-center gap-2">
//                     <span className="font-mono text-sm font-bold text-blue-700">{createdCreds.admin.password}</span>
//                     <button onClick={() => handleCopy(createdCreds.admin.password, 'admin')} className="text-blue-400 hover:text-blue-600 p-1">
//                       {copiedText === 'admin' ? <CheckCircle2 size={16} className="text-green-500"/> : <Copy size={16} />}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {createdCreds?.hr && (
//             <div className="rounded-xl border border-emerald-200 bg-emerald-50 overflow-hidden">
//               <div className="bg-emerald-100/50 px-4 py-3 border-b border-emerald-200 flex items-center gap-2">
//                 <UserCheck size={18} className="text-emerald-700" />
//                 <h4 className="font-semibold text-emerald-900">HR Admin Login</h4>
//               </div>
//               <div className="p-4 space-y-3">
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-emerald-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Email</span>
//                   <span className="font-mono text-sm font-medium">{createdCreds.hr.email}</span>
//                 </div>
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-emerald-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Password</span>
//                   <div className="flex items-center gap-2">
//                     <span className="font-mono text-sm font-bold text-emerald-700">{createdCreds.hr.password}</span>
//                     <button onClick={() => handleCopy(createdCreds.hr.password, 'hr')} className="text-emerald-400 hover:text-emerald-600 p-1">
//                       {copiedText === 'hr' ? <CheckCircle2 size={16} className="text-green-500"/> : <Copy size={16} />}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </Modal>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────
// // Create Company Modal Component
// // ─────────────────────────────────────────────────────────────
// function CreateCompanyModal({ open, onClose, onSubmit, busy, plans }) {
//   const [form, setForm] = useState({ 
//     name: "", slug: "", domain: "", 
//     billing_email: "", billing_phone: "",
//     plan_id: "",
//     owner_name: "", owner_email: "", owner_password: "",
//     hr_name: "", hr_email: "", hr_password: ""
//   });
//   const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

//   const submit = (e) => {
//     e.preventDefault();
//     const body = { ...form };
//     if (body.plan_id) body.plan_id = Number(body.plan_id);
//     Object.keys(body).forEach((k) => { if (body[k] === "") delete body[k]; });
//     onSubmit(body);
//   };

//   return (
//     <Modal open={open} onClose={onClose} title="Register New Company" footer={
//       <>
//         <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
//         <Button form="create-company" type="submit" disabled={busy} className="bg-blue-600 hover:bg-blue-700 text-white">
//           {busy ? "Processing..." : "Create Company & Accounts"}
//         </Button>
//       </>
//     }>
//       <form id="create-company" onSubmit={submit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
        
//         {/* Section 1: Company Profile */}
//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <Building2 size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Company Profile</h3>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Company Name *</label>
//               <Input placeholder="Acme Corp" value={form.name} onChange={(e) => set("name", e.target.value)} required />
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">URL Slug *</label>
//               <Input placeholder="acme-corp" value={form.slug} onChange={(e) => set("slug", e.target.value.toLowerCase())} pattern="[a-z0-9\-]+" required />
//             </div>
//             <div className="col-span-2">
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Custom Domain (Optional)</label>
//               <div className="relative">
//                 <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//                 <Input className="pl-9" placeholder="hr.acme.com" value={form.domain} onChange={(e) => set("domain", e.target.value.toLowerCase())} />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Section 2: Billing Information */}
//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <CreditCard size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Billing Information</h3>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Billing Email</label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//                 <Input className="pl-9" type="email" placeholder="billing@acme.com" value={form.billing_email} onChange={(e) => set("billing_email", e.target.value)} />
//               </div>
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Billing Phone</label>
//               <div className="relative">
//                 <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//                 <Input className="pl-9" placeholder="+91 98765 43210" value={form.billing_phone} onChange={(e) => set("billing_phone", e.target.value)} />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Section 3: Subscription Plan */}
//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <Briefcase size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Subscription Plan</h3>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-600 mb-1 block">Assign Plan (Optional)</label>
//             <select className="w-full rounded-lg border border-gray-300 p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" value={form.plan_id} onChange={(e) => set("plan_id", e.target.value)}>
//               <option value="">No plan (Assign later)</option>
//               {plans.map((p) => (
//                 <option key={p.id} value={p.id}>{p.name} — {p.currency} {p.price}/{p.interval}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Section 4: User Accounts */}
//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <UserCheck size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Setup Login Accounts</h3>
//           </div>
          
//           <div className="grid grid-cols-2 gap-4">
//             {/* Admin Account */}
//             <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100 space-y-3">
//               <div className="text-sm font-semibold text-blue-700">Company Admin</div>
//               <Input placeholder="Admin Name" value={form.owner_name} onChange={(e) => set("owner_name", e.target.value)} />
//               <Input placeholder="Admin Email" type="email" value={form.owner_email} onChange={(e) => set("owner_email", e.target.value)} />
//               <Input placeholder="Password (blank to auto-generate)" type="text" value={form.owner_password} onChange={(e) => set("owner_password", e.target.value)} />
//             </div>
            
//             {/* HR Account */}
//             <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 space-y-3">
//               <div className="text-sm font-semibold text-emerald-700">HR Admin</div>
//               <Input placeholder="HR Name" value={form.hr_name} onChange={(e) => set("hr_name", e.target.value)} />
//               <Input placeholder="HR Email" type="email" value={form.hr_email} onChange={(e) => set("hr_email", e.target.value)} />
//               <Input placeholder="Password (blank to auto-generate)" type="text" value={form.hr_password} onChange={(e) => set("hr_password", e.target.value)} />
//             </div>
//           </div>
//         </div>

//       </form>
//     </Modal>
//   );
// }



// // src/super_admin/pages/CompaniesPage.jsx
// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import {
//   Plus, Search, Building2, Globe, Mail, Phone,
//   CreditCard, UserCheck, Briefcase, Copy, CheckCircle2, ShieldCheck,
// } from "lucide-react";
// import { platformAPI } from "../../services/api";
// import { Button } from "../ui/Button";
// import { Input } from "../ui/Input";
// import { Modal } from "../ui/Modal";
// import { Badge } from "../ui/Badge";
// import { Card } from "../ui/Card";
// import { useToast } from "../ui/Toast";
// import { dateShort, extractError } from "../../lib/format";

// /**
//  * ✅ Helper: unwrap the companies / plans payload regardless of shape.
//  * Handles:
//  *   - { items: [...] }               ← current /platform/companies
//  *   - { data: { items: [...] } }     ← legacy
//  *   - [...]                          ← raw array
//  */
// const unwrapItems = (payload) => {
//   if (!payload) return [];
//   if (Array.isArray(payload)) return payload;
//   if (Array.isArray(payload.items)) return payload.items;
//   if (Array.isArray(payload?.data?.items)) return payload.data.items;
//   if (Array.isArray(payload?.data)) return payload.data;
//   return [];
// };

// export default function CompaniesPage() {
//   const [q, setQ] = useState("");
//   const [open, setOpen] = useState(false);
//   const [createdCreds, setCreatedCreds] = useState(null);
//   const [copiedText, setCopiedText] = useState("");
//   const qc = useQueryClient();
//   const toast = useToast();

//   const { data, isLoading, error: fetchError } = useQuery({
//     queryKey: ["companies", q],
//     queryFn: () =>
//       platformAPI.getCompanies({ q, page: 1, size: 50 }).then((res) => res.data),
//   });

//   const { data: plansData } = useQuery({
//     queryKey: ["plans"],
//     queryFn: () => platformAPI.getPlans().then((res) => res.data),
//   });

//   // ✅ Both unwrapped here
//   const companies = unwrapItems(data);
//   const plans = unwrapItems(plansData);

//   const create = useMutation({
//     mutationFn: (body) => platformAPI.createCompany(body).then((res) => res.data),
//     onSuccess: (data) => {
//       toast.success("Company registered successfully");
//       qc.invalidateQueries({ queryKey: ["companies"] });
//       setOpen(false);
//       const creds = data?.data?.credentials ?? data?.credentials;
//       if (creds) setCreatedCreds(creds);
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const handleCopy = (text, type) => {
//     navigator.clipboard.writeText(text);
//     setCopiedText(type);
//     setTimeout(() => setCopiedText(""), 2000);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
//           <p className="text-sm text-gray-500">
//             Manage all tenant companies. Subscriptions start as{" "}
//             <strong>trials</strong> — the Company Admin pays via Razorpay.
//           </p>
//         </div>
//         <Button
//           onClick={() => setOpen(true)}
//           className="bg-blue-600 hover:bg-blue-700 text-white"
//         >
//           <Plus size={16} /> New Company
//         </Button>
//       </div>

//       <Card className="overflow-hidden border-gray-200 shadow-sm">
//         <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/50 p-4">
//           <Search size={18} className="text-gray-400" />
//           <input
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             placeholder="Search by name, domain, or slug..."
//             className="w-full bg-transparent py-1 text-sm outline-none placeholder:text-gray-400"
//           />
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold tracking-wider">
//               <tr>
//                 <th className="px-6 py-4 text-left">Company</th>
//                 <th className="px-6 py-4 text-left">Domain / Slug</th>
//                 <th className="px-6 py-4 text-left">Plan</th>
//                 <th className="px-6 py-4 text-left">Subscription</th>
//                 <th className="px-6 py-4 text-left">Company status</th>
//                 <th className="px-6 py-4 text-left">Created</th>
//                 <th className="px-6 py-4 text-right">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {isLoading && (
//                 <tr>
//                   <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
//                     Loading companies...
//                   </td>
//                 </tr>
//               )}
//               {fetchError && (
//                 <tr>
//                   <td colSpan={7} className="px-6 py-8 text-center text-red-500">
//                     Error loading companies:{" "}
//                     {fetchError?.response?.data?.detail || fetchError.message}
//                   </td>
//                 </tr>
//               )}
//               {!isLoading && !fetchError && companies.length === 0 && (
//                 <tr>
//                   <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
//                     No companies yet — click <strong>New Company</strong> to create one.
//                   </td>
//                 </tr>
//               )}
//               {companies.map((c) => {
//                 const sub = c.subscription;
//                 return (
//                   <tr key={c.id} className="hover:bg-gray-50/50 transition-colors">
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-3">
//                         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-lg">
//                           {c.name.charAt(0).toUpperCase()}
//                         </div>
//                         <div>
//                           <div className="font-semibold text-gray-900">{c.name}</div>
//                           <div className="text-xs text-gray-500">ID: {c.id}</div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="flex flex-col gap-1">
//                         {c.domain && (
//                           <span className="text-gray-900">{c.domain}</span>
//                         )}
//                         <span className="font-mono text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded w-fit">
//                           {c.slug}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       {sub?.plan ? (
//                         <div className="flex flex-col">
//                           <span className="font-medium text-gray-900">
//                             {sub.plan.name}
//                           </span>
//                           <span className="text-xs text-gray-500">
//                             ₹{Number(sub.plan.price).toLocaleString()}/
//                             {sub.plan.interval}
//                           </span>
//                         </div>
//                       ) : (
//                         <span className="text-xs text-gray-400">—</span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       {sub ? (
//                         <Badge
//                           color={
//                             sub.status === "active"
//                               ? "green"
//                               : sub.status === "trialing"
//                               ? "blue"
//                               : sub.status === "past_due"
//                               ? "red"
//                               : "gray"
//                           }
//                         >
//                           {sub.status}
//                         </Badge>
//                       ) : (
//                         <span className="text-xs text-gray-400">No plan</span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       <Badge color={c.is_active ? "green" : "gray"}>
//                         {c.is_active ? "Active" : "Inactive"}
//                       </Badge>
//                     </td>
//                     <td className="px-6 py-4 text-gray-500">
//                       {dateShort(c.created_at)}
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <Link
//                         to={`/super_admin/companies/${c.id}`}
//                         className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
//                       >
//                         Manage &rarr;
//                       </Link>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </Card>

//       <CreateCompanyModal
//         open={open}
//         onClose={() => setOpen(false)}
//         onSubmit={(body) => create.mutate(body)}
//         busy={create.isPending}
//         plans={plans}
//       />

//       {/* ─── Success Credentials Modal ─── */}
//       <Modal
//         open={!!createdCreds}
//         onClose={() => setCreatedCreds(null)}
//         title="Company Created Successfully"
//         footer={
//           <Button onClick={() => setCreatedCreds(null)} className="w-full">
//             Done
//           </Button>
//         }
//       >
//         <div className="space-y-5">
//           <div className="rounded-lg bg-yellow-50 p-4 border border-yellow-200">
//             <p className="text-sm font-medium text-yellow-800">
//               Please save these login credentials securely. For security reasons,
//               these passwords will <strong>not</strong> be shown again.
//             </p>
//           </div>

//           {createdCreds?.admin && (
//             <div className="rounded-xl border border-blue-200 bg-blue-50 overflow-hidden">
//               <div className="bg-blue-100/50 px-4 py-3 border-b border-blue-200 flex items-center gap-2">
//                 <ShieldCheck size={18} className="text-blue-700" />
//                 <h4 className="font-semibold text-blue-900">Company Admin Login</h4>
//               </div>
//               <div className="p-4 space-y-3">
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-blue-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
//                     Email
//                   </span>
//                   <span className="font-mono text-sm font-medium">
//                     {createdCreds.admin.email}
//                   </span>
//                 </div>
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-blue-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
//                     Password
//                   </span>
//                   <div className="flex items-center gap-2">
//                     <span className="font-mono text-sm font-bold text-blue-700">
//                       {createdCreds.admin.password}
//                     </span>
//                     <button
//                       onClick={() =>
//                         handleCopy(createdCreds.admin.password, "admin")
//                       }
//                       className="text-blue-400 hover:text-blue-600 p-1"
//                     >
//                       {copiedText === "admin" ? (
//                         <CheckCircle2 size={16} className="text-green-500" />
//                       ) : (
//                         <Copy size={16} />
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {createdCreds?.hr && (
//             <div className="rounded-xl border border-emerald-200 bg-emerald-50 overflow-hidden">
//               <div className="bg-emerald-100/50 px-4 py-3 border-b border-emerald-200 flex items-center gap-2">
//                 <UserCheck size={18} className="text-emerald-700" />
//                 <h4 className="font-semibold text-emerald-900">HR Admin Login</h4>
//               </div>
//               <div className="p-4 space-y-3">
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-emerald-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
//                     Email
//                   </span>
//                   <span className="font-mono text-sm font-medium">
//                     {createdCreds.hr.email}
//                   </span>
//                 </div>
//                 <div className="flex justify-between items-center bg-white p-2 rounded border border-emerald-100">
//                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
//                     Password
//                   </span>
//                   <div className="flex items-center gap-2">
//                     <span className="font-mono text-sm font-bold text-emerald-700">
//                       {createdCreds.hr.password}
//                     </span>
//                     <button
//                       onClick={() => handleCopy(createdCreds.hr.password, "hr")}
//                       className="text-emerald-400 hover:text-emerald-600 p-1"
//                     >
//                       {copiedText === "hr" ? (
//                         <CheckCircle2 size={16} className="text-green-500" />
//                       ) : (
//                         <Copy size={16} />
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </Modal>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────
// function CreateCompanyModal({ open, onClose, onSubmit, busy, plans }) {
//   const [form, setForm] = useState({
//     name: "",
//     slug: "",
//     domain: "",
//     billing_email: "",
//     billing_phone: "",
//     plan_id: "",
//     owner_name: "",
//     owner_email: "",
//     owner_password: "",
//     hr_name: "",
//     hr_email: "",
//     hr_password: "",
//   });
//   const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

//   const submit = (e) => {
//     e.preventDefault();
//     const body = { ...form };
//     if (body.plan_id) body.plan_id = Number(body.plan_id);
//     Object.keys(body).forEach((k) => {
//       if (body[k] === "") delete body[k];
//     });
//     onSubmit(body);
//   };

//   return (
//     <Modal
//       open={open}
//       onClose={onClose}
//       title="Register New Company"
//       footer={
//         <>
//           <Button variant="ghost" onClick={onClose} type="button">
//             Cancel
//           </Button>
//           <Button
//             form="create-company"
//             type="submit"
//             disabled={busy}
//             className="bg-blue-600 hover:bg-blue-700 text-white"
//           >
//             {busy ? "Processing..." : "Create Company & Accounts"}
//           </Button>
//         </>
//       }
//     >
//       <form
//         id="create-company"
//         onSubmit={submit}
//         className="space-y-6 max-h-[70vh] overflow-y-auto pr-2"
//       >
//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <Building2 size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Company Profile</h3>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">
//                 Company Name *
//               </label>
//               <Input
//                 placeholder="Acme Corp"
//                 value={form.name}
//                 onChange={(e) => set("name", e.target.value)}
//                 required
//               />
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">
//                 URL Slug *
//               </label>
//               <Input
//                 placeholder="acme-corp"
//                 value={form.slug}
//                 onChange={(e) => set("slug", e.target.value.toLowerCase())}
//                 pattern="[a-z0-9\-]+"
//                 required
//               />
//             </div>
//             <div className="col-span-2">
//               <label className="text-xs font-medium text-gray-600 mb-1 block">
//                 Custom Domain (Optional)
//               </label>
//               <div className="relative">
//                 <Globe
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={16}
//                 />
//                 <Input
//                   className="pl-9"
//                   placeholder="hr.acme.com"
//                   value={form.domain}
//                   onChange={(e) => set("domain", e.target.value.toLowerCase())}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <CreditCard size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Billing Information</h3>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">
//                 Billing Email
//               </label>
//               <div className="relative">
//                 <Mail
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={16}
//                 />
//                 <Input
//                   className="pl-9"
//                   type="email"
//                   placeholder="billing@acme.com"
//                   value={form.billing_email}
//                   onChange={(e) => set("billing_email", e.target.value)}
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">
//                 Billing Phone
//               </label>
//               <div className="relative">
//                 <Phone
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={16}
//                 />
//                 <Input
//                   className="pl-9"
//                   placeholder="+91 98765 43210"
//                   value={form.billing_phone}
//                   onChange={(e) => set("billing_phone", e.target.value)}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <Briefcase size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Subscription (Trial Only)</h3>
//           </div>
//           <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800">
//             A <strong>14-day free trial</strong> will be activated automatically.
//             The Company Admin must complete Razorpay payment in{" "}
//             <strong>Billing → Subscription</strong> to continue after the trial.
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-600 mb-1 block">
//               Trial Plan (Optional)
//             </label>
//             <select
//               className="w-full rounded-lg border border-gray-300 p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
//               value={form.plan_id}
//               onChange={(e) => set("plan_id", e.target.value)}
//             >
//               <option value="">No plan (assign later)</option>
//               {plans.map((p) => (
//                 <option key={p.id} value={p.id}>
//                   {p.name} — {p.currency} {p.price}/{p.interval}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <UserCheck size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Setup Login Accounts</h3>
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100 space-y-3">
//               <div className="text-sm font-semibold text-blue-700">
//                 Company Admin
//               </div>
//               <Input
//                 placeholder="Admin Name"
//                 value={form.owner_name}
//                 onChange={(e) => set("owner_name", e.target.value)}
//               />
//               <Input
//                 placeholder="Admin Email"
//                 type="email"
//                 value={form.owner_email}
//                 onChange={(e) => set("owner_email", e.target.value)}
//               />
//               <Input
//                 placeholder="Password (blank to auto-generate)"
//                 type="text"
//                 value={form.owner_password}
//                 onChange={(e) => set("owner_password", e.target.value)}
//               />
//             </div>

//             <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 space-y-3">
//               <div className="text-sm font-semibold text-emerald-700">
//                 HR Admin
//               </div>
//               <Input
//                 placeholder="HR Name"
//                 value={form.hr_name}
//                 onChange={(e) => set("hr_name", e.target.value)}
//               />
//               <Input
//                 placeholder="HR Email"
//                 type="email"
//                 value={form.hr_email}
//                 onChange={(e) => set("hr_email", e.target.value)}
//               />
//               <Input
//                 placeholder="Password (blank to auto-generate)"
//                 type="text"
//                 value={form.hr_password}
//                 onChange={(e) => set("hr_password", e.target.value)}
//               />
//             </div>
//           </div>
//         </div>
//       </form>
//     </Modal>
//   );
// }





// // src/super_admin/pages/CompaniesPage.jsx
// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import {
//   Plus, Search, Building2, Globe, Mail, Phone,
//   CreditCard, UserCheck, Briefcase, Copy, CheckCircle2, ShieldCheck, User,
// } from "lucide-react";
// import { platformAPI } from "../../services/api";
// import { Button } from "../ui/Button";
// import { Input } from "../ui/Input";
// import { Modal } from "../ui/Modal";
// import { Badge } from "../ui/Badge";
// import { Card } from "../ui/Card";
// import { useToast } from "../ui/Toast";
// import { dateShort, extractError } from "../../lib/format";

// const unwrapItems = (payload) => {
//   if (!payload) return [];
//   if (Array.isArray(payload)) return payload;
//   if (Array.isArray(payload.items)) return payload.items;
//   if (Array.isArray(payload?.data?.items)) return payload.data.items;
//   if (Array.isArray(payload?.data)) return payload.data;
//   return [];
// };

// export default function Companies() {
//   const [q, setQ] = useState("");
//   const [open, setOpen] = useState(false);
//   const [createdCreds, setCreatedCreds] = useState(null);
//   const [copiedText, setCopiedText] = useState("");
//   const qc = useQueryClient();
//   const toast = useToast();

//   const { data, isLoading, error: fetchError } = useQuery({
//     queryKey: ["companies", q],
//     queryFn: () =>
//       platformAPI.getCompanies({ q, page: 1, size: 50 }).then((res) => res.data),
//   });

//   const { data: plansData } = useQuery({
//     queryKey: ["plans"],
//     queryFn: () => platformAPI.getPlans().then((res) => res.data),
//   });

//   const companies = unwrapItems(data);
//   const plans = unwrapItems(plansData);

//   const create = useMutation({
//     mutationFn: (body) => platformAPI.createCompany(body).then((res) => res.data),
//     onSuccess: (data) => {
//       toast.success("Company registered successfully");
//       qc.invalidateQueries({ queryKey: ["companies"] });
//       setOpen(false);
//       const creds = data?.data?.credentials ?? data?.credentials;
//       if (creds) setCreatedCreds(creds);
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const handleCopy = (text, type) => {
//     navigator.clipboard.writeText(text);
//     setCopiedText(type);
//     setTimeout(() => setCopiedText(""), 2000);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
//           <p className="text-sm text-gray-500">
//             Manage tenants. Plans are billed <strong>per user</strong> — no trials.
//           </p>
//         </div>
//         <Button
//           onClick={() => setOpen(true)}
//           className="bg-blue-600 hover:bg-blue-700 text-white"
//         >
//           <Plus size={16} /> New Company
//         </Button>
//       </div>

//       <Card className="overflow-hidden border-gray-200 shadow-sm">
//         <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/50 p-4">
//           <Search size={18} className="text-gray-400" />
//           <input
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             placeholder="Search by name, domain, or slug..."
//             className="w-full bg-transparent py-1 text-sm outline-none placeholder:text-gray-400"
//           />
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold tracking-wider">
//               <tr>
//                 <th className="px-6 py-4 text-left">Company</th>
//                 <th className="px-6 py-4 text-left">Owner</th>
//                 <th className="px-6 py-4 text-left">Domain / Slug</th>
//                 <th className="px-6 py-4 text-left">Plan</th>
//                 <th className="px-6 py-4 text-left">Subscription</th>
//                 <th className="px-6 py-4 text-left">Status</th>
//                 <th className="px-6 py-4 text-left">Created</th>
//                 <th className="px-6 py-4 text-right">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {isLoading && (
//                 <tr>
//                   <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
//                     Loading companies...
//                   </td>
//                 </tr>
//               )}
//               {fetchError && (
//                 <tr>
//                   <td colSpan={8} className="px-6 py-8 text-center text-red-500">
//                     Error: {fetchError?.response?.data?.detail || fetchError.message}
//                   </td>
//                 </tr>
//               )}
//               {!isLoading && !fetchError && companies.length === 0 && (
//                 <tr>
//                   <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
//                     No companies yet — click <strong>New Company</strong>.
//                   </td>
//                 </tr>
//               )}
//               {companies.map((c) => {
//                 const sub = c.subscription;
//                 return (
//                   <tr key={c.id} className="hover:bg-gray-50/50 transition-colors">
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-3">
//                         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-lg">
//                           {c.name.charAt(0).toUpperCase()}
//                         </div>
//                         <div>
//                           <div className="font-semibold text-gray-900">{c.name}</div>
//                           <div className="text-xs text-gray-500">ID: {c.id}</div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       {c.owner ? (
//                         <div className="flex flex-col">
//                           <span className="font-medium text-gray-900 flex items-center gap-1">
//                             <User size={13} className="text-gray-400" />
//                             {c.owner.name || "—"}
//                           </span>
//                           <span className="text-xs text-gray-500 truncate max-w-[180px]">
//                             {c.owner.email}
//                           </span>
//                         </div>
//                       ) : (
//                         <span className="text-xs text-gray-400">Not assigned</span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="flex flex-col gap-1">
//                         {c.domain && <span className="text-gray-900">{c.domain}</span>}
//                         <span className="font-mono text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded w-fit">
//                           {c.slug}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       {sub?.plan ? (
//                         <div className="flex flex-col">
//                           <span className="font-medium text-gray-900">
//                             {sub.plan.name}
//                           </span>
//                           <span className="text-xs text-gray-500">
//                             ₹{Number(sub.plan.per_employee_price).toLocaleString()}/user
//                           </span>
//                         </div>
//                       ) : (
//                         <span className="text-xs text-gray-400">—</span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       {sub ? (
//                         <div className="flex flex-col gap-1">
//                           <Badge
//                             color={
//                               sub.status === "active"
//                                 ? "green"
//                                 : sub.status === "past_due"
//                                 ? "red"
//                                 : "gray"
//                             }
//                           >
//                             {sub.status}
//                           </Badge>
//                           <span className="text-xs text-gray-500">
//                             {sub.billed_seats} seats
//                           </span>
//                         </div>
//                       ) : (
//                         <span className="text-xs text-gray-400">No plan</span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       <Badge color={c.is_active ? "green" : "gray"}>
//                         {c.is_active ? "Active" : "Inactive"}
//                       </Badge>
//                     </td>
//                     <td className="px-6 py-4 text-gray-500">
//                       {dateShort(c.created_at)}
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <Link
//                         to={`/super_admin/companies/${c.id}`}
//                         className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
//                       >
//                         Manage &rarr;
//                       </Link>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </Card>

//       <CreateCompanyModal
//         open={open}
//         onClose={() => setOpen(false)}
//         onSubmit={(body) => create.mutate(body)}
//         busy={create.isPending}
//         plans={plans}
//       />

//       <Modal
//         open={!!createdCreds}
//         onClose={() => setCreatedCreds(null)}
//         title="Company Created Successfully"
//         footer={
//           <Button onClick={() => setCreatedCreds(null)} className="w-full">
//             Done
//           </Button>
//         }
//       >
//         <div className="space-y-5">
//           <div className="rounded-lg bg-yellow-50 p-4 border border-yellow-200">
//             <p className="text-sm font-medium text-yellow-800">
//               Save these credentials securely — passwords will <strong>not</strong>{" "}
//               be shown again.
//             </p>
//           </div>

//           {createdCreds?.admin && (
//             <CredentialCard
//               color="blue"
//               icon={<ShieldCheck size={18} />}
//               title="Company Admin Login"
//               email={createdCreds.admin.email}
//               password={createdCreds.admin.password}
//               copied={copiedText === "admin"}
//               onCopy={() => handleCopy(createdCreds.admin.password, "admin")}
//             />
//           )}

//           {createdCreds?.hr && (
//             <CredentialCard
//               color="emerald"
//               icon={<UserCheck size={18} />}
//               title="HR Admin Login"
//               email={createdCreds.hr.email}
//               password={createdCreds.hr.password}
//               copied={copiedText === "hr"}
//               onCopy={() => handleCopy(createdCreds.hr.password, "hr")}
//             />
//           )}
//         </div>
//       </Modal>
//     </div>
//   );
// }

// function CredentialCard({ color, icon, title, email, password, copied, onCopy }) {
//   const tone =
//     color === "blue"
//       ? { bg: "bg-blue-50", border: "border-blue-200", head: "bg-blue-100/50", text: "text-blue-700", strong: "text-blue-900", pw: "text-blue-700" }
//       : { bg: "bg-emerald-50", border: "border-emerald-200", head: "bg-emerald-100/50", text: "text-emerald-700", strong: "text-emerald-900", pw: "text-emerald-700" };

//   return (
//     <div className={`rounded-xl border ${tone.border} ${tone.bg} overflow-hidden`}>
//       <div className={`${tone.head} px-4 py-3 border-b ${tone.border} flex items-center gap-2`}>
//         <span className={tone.text}>{icon}</span>
//         <h4 className={`font-semibold ${tone.strong}`}>{title}</h4>
//       </div>
//       <div className="p-4 space-y-3">
//         <div className="flex justify-between items-center bg-white p-2 rounded border border-gray-100">
//           <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Email</span>
//           <span className="font-mono text-sm font-medium">{email}</span>
//         </div>
//         <div className="flex justify-between items-center bg-white p-2 rounded border border-gray-100">
//           <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">Password</span>
//           <div className="flex items-center gap-2">
//             <span className={`font-mono text-sm font-bold ${tone.pw}`}>{password}</span>
//             <button onClick={onCopy} className="text-gray-400 hover:text-gray-600 p-1">
//               {copied ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} />}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────
// // CreateCompanyModal — plan required, employee count drives pricing
// // ─────────────────────────────────────────────────────────────
// function CreateCompanyModal({ open, onClose, onSubmit, busy, plans }) {
//   const [form, setForm] = useState({
//     name: "",
//     slug: "",
//     domain: "",
//     billing_email: "",
//     billing_phone: "",
//     plan_id: "",
//     employee_count: 10,
//     selected_services: [],
//     owner_name: "",
//     owner_email: "",
//     owner_password: "",
//     hr_name: "",
//     hr_email: "",
//     hr_password: "",
//   });
//   const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

//   const selectedPlan = plans.find((p) => Number(p.id) === Number(form.plan_id));

//   const previewTotal = (() => {
//     if (!selectedPlan) return 0;
//     const included = Number(selectedPlan.included_employees || 0);
//     const extra = Math.max(Number(form.employee_count) - included, 0);
//     const perEmp = Number(selectedPlan.per_employee_price || 0);
//     const base = Number(selectedPlan.price || 0);
//     const svc = (form.selected_services || []).reduce(
//       (acc, s) => acc + Number(selectedPlan.service_prices?.[s] || 0),
//       0
//     );
//     return base + extra * perEmp + svc;
//   })();

//   const toggleService = (svc) => {
//     setForm((f) => ({
//       ...f,
//       selected_services: f.selected_services.includes(svc)
//         ? f.selected_services.filter((s) => s !== svc)
//         : [...f.selected_services, svc],
//     }));
//   };

//   const submit = (e) => {
//     e.preventDefault();
//     const body = {
//       ...form,
//       plan_id: Number(form.plan_id),
//       employee_count: Number(form.employee_count),
//     };
//     Object.keys(body).forEach((k) => {
//       if (body[k] === "" || body[k] === null) delete body[k];
//     });
//     if (!body.owner_password) delete body.owner_password;
//     if (!body.hr_password) delete body.hr_password;
//     onSubmit(body);
//   };

//   return (
//     <Modal
//       open={open}
//       onClose={onClose}
//       title="Register New Company"
//       footer={
//         <>
//           <Button variant="ghost" onClick={onClose} type="button">
//             Cancel
//           </Button>
//           <Button
//             form="create-company"
//             type="submit"
//             disabled={busy || !form.plan_id}
//             className="bg-blue-600 hover:bg-blue-700 text-white"
//           >
//             {busy ? "Processing..." : "Create Company & Invoice"}
//           </Button>
//         </>
//       }
//     >
//       <form
//         id="create-company"
//         onSubmit={submit}
//         className="space-y-6 max-h-[70vh] overflow-y-auto pr-2"
//       >
//         <Section icon={<Building2 size={18} />} title="Company Profile">
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <Label>Company Name *</Label>
//               <Input
//                 placeholder="Acme Corp"
//                 value={form.name}
//                 onChange={(e) => set("name", e.target.value)}
//                 required
//               />
//             </div>
//             <div>
//               <Label>URL Slug *</Label>
//               <Input
//                 placeholder="acme-corp"
//                 value={form.slug}
//                 onChange={(e) => set("slug", e.target.value.toLowerCase())}
//                 pattern="[a-z0-9\-]+"
//                 required
//               />
//             </div>
//             <div className="col-span-2">
//               <Label>Custom Domain (optional)</Label>
//               <div className="relative">
//                 <Globe
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={16}
//                 />
//                 <Input
//                   className="pl-9"
//                   placeholder="hr.acme.com"
//                   value={form.domain}
//                   onChange={(e) => set("domain", e.target.value.toLowerCase())}
//                 />
//               </div>
//             </div>
//           </div>
//         </Section>

//         <Section icon={<CreditCard size={18} />} title="Billing Information">
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <Label>Billing Email</Label>
//               <div className="relative">
//                 <Mail
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={16}
//                 />
//                 <Input
//                   className="pl-9"
//                   type="email"
//                   placeholder="billing@acme.com"
//                   value={form.billing_email}
//                   onChange={(e) => set("billing_email", e.target.value)}
//                 />
//               </div>
//             </div>
//             <div>
//               <Label>Billing Phone</Label>
//               <div className="relative">
//                 <Phone
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={16}
//                 />
//                 <Input
//                   className="pl-9"
//                   placeholder="+91 98765 43210"
//                   value={form.billing_phone}
//                   onChange={(e) => set("billing_phone", e.target.value)}
//                 />
//               </div>
//             </div>
//           </div>
//         </Section>

//         <Section icon={<Briefcase size={18} />} title="Plan & Pricing (per-user)">
//           <div className="space-y-3">
//             <div>
//               <Label>Select Plan *</Label>
//               <select
//                 className="w-full rounded-lg border border-gray-300 p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
//                 value={form.plan_id}
//                 onChange={(e) => set("plan_id", e.target.value)}
//                 required
//               >
//                 <option value="">Choose a plan…</option>
//                 {plans.map((p) => (
//                   <option key={p.id} value={p.id}>
//                     {p.name} — ₹{Number(p.per_employee_price).toLocaleString()}/user /{" "}
//                     {p.interval}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <Label>Number of Employees *</Label>
//               <Input
//                 type="number"
//                 min={1}
//                 value={form.employee_count}
//                 onChange={(e) => set("employee_count", e.target.value)}
//                 required
//               />
//             </div>

//             {selectedPlan && selectedPlan.service_prices && (
//               <div>
//                 <Label>Add-on services</Label>
//                 <div className="grid grid-cols-2 gap-2 text-sm">
//                   {Object.entries(selectedPlan.service_prices).map(([k, v]) => (
//                     <label key={k} className="flex items-center gap-2 capitalize">
//                       <input
//                         type="checkbox"
//                         checked={form.selected_services.includes(k)}
//                         onChange={() => toggleService(k)}
//                       />
//                       {k}
//                       {Number(v) > 0 && (
//                         <span className="text-xs text-gray-500">
//                           (₹{Number(v).toLocaleString()})
//                         </span>
//                       )}
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {selectedPlan && (
//               <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm">
//                 <div className="flex justify-between mb-1">
//                   <span className="text-gray-700">Base</span>
//                   <span className="font-medium">
//                     ₹{Number(selectedPlan.price).toLocaleString()}
//                   </span>
//                 </div>
//                 <div className="flex justify-between mb-1">
//                   <span className="text-gray-700">
//                     {Math.max(Number(form.employee_count) - Number(selectedPlan.included_employees || 0), 0)}{" "}
//                     × ₹{Number(selectedPlan.per_employee_price).toLocaleString()}
//                   </span>
//                   <span className="font-medium">
//                     ₹
//                     {(
//                       Math.max(Number(form.employee_count) - Number(selectedPlan.included_employees || 0), 0) *
//                       Number(selectedPlan.per_employee_price)
//                     ).toLocaleString()}
//                   </span>
//                 </div>
//                 <div className="flex justify-between border-t pt-1 mt-1">
//                   <span className="font-semibold text-blue-800">Estimated total</span>
//                   <span className="font-bold text-blue-800">
//                     ₹{previewTotal.toLocaleString()}
//                   </span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </Section>

//         <Section icon={<UserCheck size={18} />} title="Login Accounts">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100 space-y-3">
//               <div className="text-sm font-semibold text-blue-700">
//                 Company Admin (Owner) *
//               </div>
//               <Input
//                 placeholder="Admin Name"
//                 value={form.owner_name}
//                 onChange={(e) => set("owner_name", e.target.value)}
//                 required
//               />
//               <Input
//                 placeholder="Admin Email"
//                 type="email"
//                 value={form.owner_email}
//                 onChange={(e) => set("owner_email", e.target.value)}
//                 required
//               />
//               <Input
//                 placeholder="Password (blank to auto-generate)"
//                 type="text"
//                 value={form.owner_password}
//                 onChange={(e) => set("owner_password", e.target.value)}
//               />
//             </div>

//             <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 space-y-3">
//               <div className="text-sm font-semibold text-emerald-700">
//                 HR Admin (optional)
//               </div>
//               <Input
//                 placeholder="HR Name"
//                 value={form.hr_name}
//                 onChange={(e) => set("hr_name", e.target.value)}
//               />
//               <Input
//                 placeholder="HR Email"
//                 type="email"
//                 value={form.hr_email}
//                 onChange={(e) => set("hr_email", e.target.value)}
//               />
//               <Input
//                 placeholder="Password (blank to auto-generate)"
//                 type="text"
//                 value={form.hr_password}
//                 onChange={(e) => set("hr_password", e.target.value)}
//               />
//             </div>
//           </div>
//         </Section>
//       </form>
//     </Modal>
//   );
// }

// function Section({ icon, title, children }) {
//   return (
//     <div className="space-y-4">
//       <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//         <span className="text-blue-500">{icon}</span>
//         <h3 className="font-semibold text-sm">{title}</h3>
//       </div>
//       {children}
//     </div>
//   );
// }

// function Label({ children }) {
//   return (
//     <label className="text-xs font-medium text-gray-600 mb-1 block">{children}</label>
//   );
// }





// src/super_admin/pages/CompaniesPage.jsx
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { CheckCircle2, Copy, Plus, Search } from "lucide-react";
import { platformAPI } from "../../services/api";
import { PLATFORM_SERVICES } from "../constants/services";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Modal } from "../ui/Modal";
import { Card } from "../ui/Card";
import { useToast } from "../ui/Toast";
import { dateShort, extractError, money } from "../../lib/format";

const unwrapItems = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

export default function Companies() {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [createdCreds, setCreatedCreds] = useState(null);
  const [copiedField, setCopiedField] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const qc = useQueryClient();
  const toast = useToast();

  // Form State
  const [form, setForm] = useState({
    name: "",
    slug: "",
    billing_email: "",
    billing_phone: "",
    admin_name: "",
    admin_email: "",
    plan_id: "",
    selected_services: ["core_hr"], // Default required service
  });

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["companies", q, page, statusFilter],
    queryFn: () => platformAPI.getCompanies({ q, page, size: 50, ...(statusFilter === "all" ? {} : { active: statusFilter === "active" }) }).then((res) => res.data),
  });

  const { data: plansData } = useQuery({
    queryKey: ["plans"],
    queryFn: () => platformAPI.getPlans().then((res) => res.data),
  });

  const companies = unwrapItems(data);
  const plans = unwrapItems(plansData);
  const total = data?.total ?? data?.data?.total ?? companies.length;
  const pageCount = Math.max(1, Math.ceil(total / 50));

  const create = useMutation({
    mutationFn: (body) => platformAPI.createCompany(body).then((res) => res.data),
    onSuccess: (data) => {
      toast.success("Company registered successfully");
      qc.invalidateQueries({ queryKey: ["companies"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
      setOpen(false);
      setForm((previous) => ({ ...previous, name: "", slug: "", billing_email: "", billing_phone: "", admin_name: "", admin_email: "", plan_id: "", selected_services: ["core_hr"] }));
      const creds = data?.data?.credentials ?? data?.credentials;
      if (creds) setCreatedCreds(creds);
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const toggleSuspension = useMutation({
    mutationFn: ({ id, suspend }) =>
      (suspend ? platformAPI.suspendCompany(id) : platformAPI.activateCompany(id)).then((res) => res.data),
    onSuccess: (_, { suspend }) => {
      toast.success(suspend ? "Company suspended" : "Company reactivated");
      qc.invalidateQueries({ queryKey: ["companies"] });
      qc.invalidateQueries({ queryKey: ["payment-due"] });
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const { data: dueData } = useQuery({
    queryKey: ["payment-due"],
    queryFn: () => platformAPI.getPaymentDueCompanies().then((res) => res.data),
  });
  const dueCompanies = dueData?.data?.items ?? [];
  const dueById = Object.fromEntries(dueCompanies.map((d) => [d.company_id, d]));

  const toggleService = (code) => {
    if (code === "core_hr") return; // Cannot unselect core HR
    setForm((prev) => ({
      ...prev,
      selected_services: prev.selected_services.includes(code)
        ? prev.selected_services.filter((c) => c !== code)
        : [...prev.selected_services, code],
    }));
  };

  const copyCredential = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(""), 2000);
    } catch (copyError) {
      console.error("Could not copy company admin credential", copyError);
      toast.error("Could not copy the credential. Please select and copy it manually.");
    }
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.plan_id) return toast.error("Please select a base plan");
    const name = form.name.trim();
    const slug = form.slug.trim().toLowerCase();
    if (!name) return toast.error("Enter a company name");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return toast.error("Slug must contain lowercase letters, numbers and single hyphens");
    if (!form.admin_name.trim() || !form.admin_email.trim()) return toast.error("Enter the company administrator name and email");
    create.mutate({
      ...form, name, slug, plan_id: Number(form.plan_id),
      billing_email: form.billing_email.trim().toLowerCase() || null,
      billing_phone: form.billing_phone.trim() || null,
      admin_name: form.admin_name.trim(), admin_email: form.admin_email.trim().toLowerCase(),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Companies</h1>
          <p className="text-sm text-gray-500">
            Monitor company status, active accounts, plan and renewal date.
          </p>
        </div>
        <Button onClick={() => setOpen(true)} className="w-full bg-blue-600 text-white hover:bg-blue-700 sm:w-auto">
          <Plus size={16} /> New Company
        </Button>
      </div>

      <Card className="overflow-hidden">
        {dueCompanies.length > 0 && (
          <p role="alert" className="border-b border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {dueCompanies.length} company(ies) have payment due: {dueCompanies.map((d) => d.name).join(", ")}
          </p>
        )}
        <div className="flex flex-col gap-3 border-b bg-gray-50/50 p-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-2">
          <Search size={18} className="text-gray-400" />
          <input
            aria-label="Search companies"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            placeholder="Search companies..."
            className="w-full bg-transparent py-1 text-sm outline-none placeholder:text-gray-400"
          />
          </div>
          <select aria-label="Filter company status" className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="all">All statuses</option><option value="active">Active</option><option value="suspended">Suspended</option>
          </select>
        </div>
        {isError && (
          <p role="alert" className="border-b border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            Could not load companies: {error?.response?.data?.detail || error?.message}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 font-semibold text-gray-600">Company</th>
                <th className="px-6 py-3 font-semibold text-gray-600">Users</th>
                <th className="px-6 py-3 font-semibold text-gray-600">Plan</th>
                <th className="px-6 py-3 font-semibold text-gray-600">Subscription</th>
                <th className="px-6 py-3 font-semibold text-gray-600">Modules</th>
                <th className="px-6 py-3 font-semibold text-gray-600">Registered</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                    Loading company monitoring data…
                  </td>
                </tr>
              ) : companies.map((c) => {
                const subscription = c.subscription;
                const subscriptionStatus = subscription?.status || "no subscription";
                const statusTone = subscriptionStatus === "active"
                  ? "bg-emerald-50 text-emerald-700"
                  : subscriptionStatus === "trialing"
                  ? "bg-sky-50 text-sky-700"
                  : subscriptionStatus === "past_due"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-slate-100 text-slate-600";
                return (
                <tr key={c.id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4">
                    <Link to={`/super_admin/companies/${c.id}`} className="font-bold text-gray-900 hover:text-blue-700">
                      {c.name}
                    </Link>
                    <div className="text-xs text-gray-500">{c.billing_email || c.slug}</div>
                    <span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      c.is_active ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                    }`}>
                      {c.is_active ? "Company active" : "Company suspended"}
                    </span>
                    {dueById[c.id] && (
                      <span className="mt-1 ml-1 inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                        Payment due{dueById[c.id].amount_due ? ` · ${money(dueById[c.id].amount_due, "INR")}` : ""}
                      </span>
                    )}
                    <div>
                      <button
                        type="button"
                        disabled={toggleSuspension.isPending}
                        onClick={() => {
                          const suspend = Boolean(c.is_active);
                          if (window.confirm(`${suspend ? "Suspend" : "Reactivate"} ${c.name}?`)) {
                            toggleSuspension.mutate({ id: c.id, suspend });
                          }
                        }}
                        className={`mt-2 rounded-md px-2 py-1 text-[11px] font-semibold ${
                          c.is_active ? "bg-rose-600 text-white hover:bg-rose-700" : "bg-emerald-600 text-white hover:bg-emerald-700"
                        }`}
                      >
                        {c.is_active ? "Suspend" : "Activate"}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-800">{c.active_users ?? 0}</span>
                    <span className="text-gray-500"> active</span>
                    <div className="text-xs text-gray-500">{c.total_users ?? 0} total</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-800">{subscription?.plan?.name || "No plan"}</div>
                    <div className="text-xs text-gray-500">
                      {subscription?.plan
                        ? `${money(subscription.plan.price, subscription.plan.currency)} / ${subscription.plan.interval}`
                        : "Plan not assigned"}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold capitalize ${statusTone}`}>
                      {subscriptionStatus.replace("_", " ")}
                    </span>
                    <div className="mt-1 text-xs text-gray-500">
                      Renewal: {dateShort(subscription?.next_renewal_at || subscription?.current_period_end)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex max-w-64 flex-wrap gap-1">
                      {(subscription?.selected_services || []).map((svc) => (
                        <span key={svc} className="rounded border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-700">
                          {svc.replaceAll("_", " ")}
                        </span>
                      ))}
                      {!subscription?.selected_services?.length && <span className="text-xs text-gray-500">—</span>}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-xs text-gray-500">
                    {dateShort(c.created_at)}
                  </td>
                </tr>
              )})}
              {!isLoading && !isError && companies.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                    No companies found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-xs text-gray-500">
          <span>
            {total ? `Showing ${(page - 1) * 50 + 1}–${Math.min(page * 50, total)} of ${total} companies` : "No companies"}
          </span>
          <div className="flex gap-2">
            <Button variant="ghost" disabled={page <= 1 || isLoading} onClick={() => setPage((value) => value - 1)}>
              Previous
            </Button>
            <Button variant="ghost" disabled={page >= pageCount || isLoading} onClick={() => setPage((value) => value + 1)}>
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* Create Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Onboard New Company">
        <form onSubmit={handleCreate} className="space-y-6">
          
          {/* Company Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-800 border-b pb-1">Company Details</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="Company Name" maxLength={150} value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
              <Input label="Slug (e.g. acme)" maxLength={64} value={form.slug} onChange={(e) => setForm({...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")})} required />
              <Input label="Billing Email" type="email" value={form.billing_email} onChange={(e) => setForm({...form, billing_email: e.target.value})} required />
              <Input label="Billing Phone" type="tel" maxLength={30} value={form.billing_phone} onChange={(e) => setForm({...form, billing_phone: e.target.value})} />
            </div>
          </div>

          {/* Admin Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-800 border-b pb-1">Company Admin</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="Admin Name" value={form.admin_name} onChange={(e) => setForm({...form, admin_name: e.target.value})} required />
              <Input label="Admin Email" type="email" value={form.admin_email} onChange={(e) => setForm({...form, admin_email: e.target.value})} required />
            </div>
          </div>

          {/* Subscription & Services */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-800 border-b pb-1">Services & Subscription</h3>
            
            <div>
              <label htmlFor="company-plan" className="block text-xs font-semibold text-gray-600 mb-1">Base Plan</label>
              <select 
                id="company-plan"
                value={form.plan_id} 
                onChange={(e) => setForm({...form, plan_id: e.target.value})}
                className="w-full h-10 px-3 border rounded-lg text-sm"
                required
              >
                <option value="">— Select a Plan —</option>
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} (₹{p.price}/mo)</option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <p className="block text-xs font-semibold text-gray-600 mb-2">Select Modules (Services)</p>
              <div className="space-y-2">
                {PLATFORM_SERVICES.map((svc) => {
                  const isSelected = form.selected_services.includes(svc.code);
                  return (
                    <button
                      type="button"
                      key={svc.code}
                      onClick={() => toggleService(svc.code)}
                      aria-pressed={isSelected}
                      disabled={svc.is_core}
                      className={`flex w-full items-center justify-between p-3 text-left border rounded-lg transition-colors ${
                        isSelected ? "bg-blue-50 border-blue-200" : "hover:bg-gray-50"
                      } ${svc.is_core ? "opacity-70 cursor-not-allowed" : ""}`}
                    >
                      <div>
                        <p className="font-semibold text-sm text-gray-800">{svc.name} {svc.is_core && "(Required)"}</p>
                        <p className="text-xs text-gray-500">{svc.description}</p>
                      </div>
                      <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                        isSelected ? "bg-blue-600 border-blue-600 text-white" : "border-gray-300"
                      }`}>
                        {isSelected && <CheckCircle2 size={14} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" className="bg-blue-600 text-white" loading={create.isPending}>
              Register Company
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(createdCreds?.admin)}
        onClose={() => {
          setCreatedCreds(null);
          setCopiedField("");
        }}
        title="Company admin credentials"
      >
        {createdCreds?.admin && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Save these credentials securely. The temporary password is shown only after company creation.
            </p>
            {[
              ["Email", createdCreds.admin.email, "email"],
              ["Temporary password", createdCreds.admin.password, "password"],
            ].map(([label, value, field]) => (
              <div key={field}>
                <p className="mb-1 text-xs font-semibold text-gray-500">{label}</p>
                <div className="flex items-center gap-2 rounded-lg border bg-gray-50 p-2">
                  <code className="min-w-0 flex-1 break-all text-sm text-gray-900">{value}</code>
                  <button
                    type="button"
                    onClick={() => copyCredential(field, value)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                    aria-label={`Copy ${label.toLowerCase()}`}
                  >
                    {copiedField === field ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                    {copiedField === field ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}