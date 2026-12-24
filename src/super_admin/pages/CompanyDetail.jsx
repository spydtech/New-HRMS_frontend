// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { useParams } from "react-router-dom";
// import { platformAPI } from "../../services/api";
// import { Card } from "../ui/Card";
// import { Button } from "../ui/Button";
// import { Badge } from "../ui/Badge";
// import { useToast } from "../ui/Toast";
// import { dateShort, money, extractError } from "../../lib/format";

// export default function CompanyDetailPage() {
//   const { id } = useParams();
//   const companyId = Number(id);
//   const qc = useQueryClient();
//   const toast = useToast();
//   const [planId, setPlanId] = useState("");

//   const company = useQuery({
//     queryKey: ["company", companyId],
//     queryFn: () => platformAPI.getCompany(companyId).then((res) => res.data),
//   });
//   const plans = useQuery({ queryKey: ["plans"], queryFn: () => platformAPI.getPlans().then((res) => res.data) });
//   const invoices = useQuery({
//     queryKey: ["invoices", companyId],
//     queryFn: () => platformAPI.getInvoices({ company_id: companyId }).then((res) => res.data),
//   });

//   const assign = useMutation({
//     mutationFn: (body) => platformAPI.assignSubscription(companyId, body).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Subscription updated");
//       qc.invalidateQueries({ queryKey: ["company", companyId] });
//       qc.invalidateQueries({ queryKey: ["companies"] });
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const invoiceCreate = useMutation({
//     mutationFn: () => platformAPI.generateInvoice(companyId).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Invoice generated");
//       qc.invalidateQueries({ queryKey: ["invoices", companyId] });
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const recordPay = useMutation({
//     mutationFn: (body) => platformAPI.recordPayment(body).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Payment recorded");
//       qc.invalidateQueries({ queryKey: ["invoices", companyId] });
//       qc.invalidateQueries({ queryKey: ["payments"] });
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   if (company.isLoading) return <div>Loading…</div>;
//   if (!company.data) return <div>Company not found.</div>;

//   const { company: c, subscription: sub } = company.data.data;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">{c.name}</h1>
//         <div className="text-sm text-muted">
//           {c.domain ? `${c.domain} · ` : `${c.slug} · `}{c.timezone} · {c.currency} · <Badge color={c.is_active ? "green" : "gray"}>{c.is_active ? "Active" : "Inactive"}</Badge>
//         </div>
//       </div>

//       <Card className="p-5">
//         <div className="mb-4 flex items-center justify-between">
//           <h2 className="font-medium">Subscription</h2>
//           <div className="flex items-center gap-2">
//             <select className="input w-56 rounded border p-2" value={planId} onChange={(e) => setPlanId(e.target.value ? Number(e.target.value) : "")}>
//               <option value="">Choose plan…</option>
//               {plans.data?.data?.map((p) => (
//                 <option key={p.id} value={p.id}>{p.name} — {money(p.price, p.currency)}/{p.interval}</option>
//               ))}
//             </select>
//             {!sub && <Button disabled={!planId || assign.isPending} onClick={() => planId && assign.mutate({ plan_id: planId, trial: true })}>Assign</Button>}
//             {sub && <Button variant="ghost" disabled={!planId || assign.isPending} onClick={() => planId && assign.mutate({ plan_id: planId, trial: false })}>Change plan</Button>}
//           </div>
//         </div>

//         {sub ? (
//           <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
//             <Field label="Plan" value={sub.plan.name} />
//             <Field label="Status" value={<Badge color={sub.status === "active" ? "green" : sub.status === "trialing" ? "blue" : sub.status === "past_due" ? "red" : "gray"}>{sub.status}</Badge>} />
//             <Field label="Period start" value={dateShort(sub.current_period_start)} />
//             <Field label="Period end" value={dateShort(sub.current_period_end)} />
//             <Field label="Trial ends" value={dateShort(sub.trial_ends_at)} />
//             <Field label="Cancel at period end" value={sub.cancel_at_period_end ? "Yes" : "No"} />
//             <div className="col-span-2 flex items-end">
//               <Button onClick={() => invoiceCreate.mutate()} disabled={invoiceCreate.isPending}>
//                 {invoiceCreate.isPending ? "Generating…" : "Generate invoice"}
//               </Button>
//             </div>
//           </div>
//         ) : (
//           <div className="text-sm text-muted">No subscription assigned yet.</div>
//         )}
//       </Card>

//       <Card className="overflow-hidden">
//         <div className="border-b p-5"><h2 className="font-medium">Invoices</h2></div>
//         <table className="w-full text-sm">
//           <thead className="bg-[#fafafb] text-muted">
//             <tr>
//               <th className="px-4 py-2 text-left">Number</th>
//               <th className="px-4 py-2 text-left">Status</th>
//               <th className="px-4 py-2 text-right">Total</th>
//               <th className="px-4 py-2 text-right">Paid</th>
//               <th className="px-4 py-2 text-left">Issued</th>
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {invoices.data?.data?.items?.map((i) => {
//               const due = Number(i.total) - Number(i.amount_paid);
//               return (
//                 <tr key={i.id} className="border-t">
//                   <td className="px-4 py-2 font-medium">{i.number}</td>
//                   <td className="px-4 py-2"><Badge color={i.status === "paid" ? "green" : i.status === "overdue" ? "red" : "yellow"}>{i.status}</Badge></td>
//                   <td className="px-4 py-2 text-right">{money(i.total, i.currency)}</td>
//                   <td className="px-4 py-2 text-right">{money(i.amount_paid, i.currency)}</td>
//                   <td className="px-4 py-2 text-muted">{dateShort(i.issued_at)}</td>
//                   <td className="px-4 py-2 text-right">
//                     {i.status !== "paid" && (
//                       <button className="text-xs text-brand hover:underline" onClick={() => {
//                           const amount = Number(prompt(`Amount to record (${i.currency})`, String(due > 0 ? due : i.total)));
//                           if (!amount || amount <= 0) return;
//                           const reference = prompt("Reference (UTR / txn id)") ?? "";
//                           recordPay.mutate({ invoice_id: i.id, amount, method: "manual", reference });
//                         }}>
//                         Record payment
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </Card>
//     </div>
//   );
// }

// function Field({ label, value }) {
//   return (
//     <div>
//       <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
//       <div className="mt-1 font-medium">{value}</div>
//     </div>
//   );
// }












// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { useParams, Link } from "react-router-dom";
// import { 
//   ArrowLeft, Edit2, Building2, Globe, CreditCard, 
//   Mail, Phone, CheckCircle2, Receipt 
// } from "lucide-react";
// import { platformAPI } from "../../services/api";
// import { Card } from "../ui/Card";
// import { Button } from "../ui/Button";
// import { Input } from "../ui/Input";
// import { Modal } from "../ui/Modal";
// import { Badge } from "../ui/Badge";
// import { useToast } from "../ui/Toast";
// import { dateShort, money, extractError } from "../../lib/format";

// export default function CompanyDetailPage() {
//   const { id } = useParams();
//   const companyId = Number(id);
//   const qc = useQueryClient();
//   const toast = useToast();
  
//   const [planId, setPlanId] = useState("");
//   const [editOpen, setEditOpen] = useState(false);
//   const [payModalData, setPayModalData] = useState(null); // Holds invoice data for payment

//   const company = useQuery({
//     queryKey: ["company", companyId],
//     queryFn: () => platformAPI.getCompany(companyId).then((res) => res.data),
//   });
  
//   const plans = useQuery({ 
//     queryKey: ["plans"], 
//     queryFn: () => platformAPI.getPlans().then((res) => res.data) 
//   });
  
//   const invoices = useQuery({
//     queryKey: ["invoices", companyId],
//     queryFn: () => platformAPI.getInvoices({ company_id: companyId }).then((res) => res.data),
//   });

//   // Mutations
//   const updateCompany = useMutation({
//     mutationFn: (body) => platformAPI.updateCompany(companyId, body).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Company details updated");
//       qc.invalidateQueries({ queryKey: ["company", companyId] });
//       qc.invalidateQueries({ queryKey: ["companies"] });
//       setEditOpen(false);
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const assign = useMutation({
//     mutationFn: (body) => platformAPI.assignSubscription(companyId, body).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Subscription updated");
//       qc.invalidateQueries({ queryKey: ["company", companyId] });
//       qc.invalidateQueries({ queryKey: ["companies"] });
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const invoiceCreate = useMutation({
//     mutationFn: () => platformAPI.generateInvoice(companyId).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Invoice generated");
//       qc.invalidateQueries({ queryKey: ["invoices", companyId] });
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const recordPay = useMutation({
//     mutationFn: (body) => platformAPI.recordPayment(body).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Payment recorded");
//       qc.invalidateQueries({ queryKey: ["invoices", companyId] });
//       qc.invalidateQueries({ queryKey: ["payments"] });
//       setPayModalData(null);
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   if (company.isLoading) return <div className="p-8 text-center text-gray-500">Loading company details...</div>;
//   if (!company.data) return <div className="p-8 text-center text-red-500">Company not found.</div>;

//   const { company: c, subscription: sub } = company.data.data;

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-start justify-between">
//         <div>
//           <Link to="/super_admin/companies" className="text-sm text-gray-500 hover:text-blue-600 flex items-center gap-1 mb-2 transition-colors">
//             <ArrowLeft size={16} /> Back to Companies
//           </Link>
//           <div className="flex items-center gap-3">
//             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 font-bold text-xl">
//               {c.name.charAt(0).toUpperCase()}
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900">{c.name}</h1>
//               <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
//                 {c.domain && <span className="flex items-center gap-1"><Globe size={14} /> {c.domain}</span>}
//                 <span>•</span>
//                 <span>{c.timezone}</span>
//                 <span>•</span>
//                 <Badge color={c.is_active ? "green" : "gray"}>{c.is_active ? "Active" : "Inactive"}</Badge>
//               </div>
//             </div>
//           </div>
//         </div>
//         <Button onClick={() => setEditOpen(true)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300">
//           <Edit2 size={16} className="mr-2" /> Edit Company
//         </Button>
//       </div>

//       {/* Subscription Card */}
//       <Card className="p-6 border-gray-200 shadow-sm">
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center gap-2">
//             <CreditCard className="text-blue-500" size={20} />
//             <h2 className="text-lg font-semibold text-gray-900">Subscription Plan</h2>
//           </div>
//           <div className="flex items-center gap-2">
//             <select 
//               className="w-56 rounded-lg border border-gray-300 p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
//               value={planId} 
//               onChange={(e) => setPlanId(e.target.value ? Number(e.target.value) : "")}
//             >
//               <option value="">Choose plan...</option>
//               {plans.data?.data?.map((p) => (
//                 <option key={p.id} value={p.id}>{p.name} — {money(p.price, p.currency)}/{p.interval}</option>
//               ))}
//             </select>
//             {!sub && <Button disabled={!planId || assign.isPending} onClick={() => planId && assign.mutate({ plan_id: planId, trial: true })}>Assign Plan</Button>}
//             {sub && <Button variant="ghost" disabled={!planId || assign.isPending} onClick={() => planId && assign.mutate({ plan_id: planId, trial: false })}>Change Plan</Button>}
//           </div>
//         </div>

//         {sub ? (
//           <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
//             <Field label="Current Plan" value={sub.plan.name} />
//             <Field label="Status" value={<Badge color={sub.status === "active" ? "green" : sub.status === "trialing" ? "blue" : sub.status === "past_due" ? "red" : "gray"}>{sub.status}</Badge>} />
//             <Field label="Period Start" value={dateShort(sub.current_period_start)} />
//             <Field label="Period End" value={dateShort(sub.current_period_end)} />
//             <Field label="Trial Ends" value={dateShort(sub.trial_ends_at)} />
//             <Field label="Cancel at Period End" value={sub.cancel_at_period_end ? "Yes" : "No"} />
//             <div className="col-span-2 flex items-end justify-end">
//               <Button onClick={() => invoiceCreate.mutate()} disabled={invoiceCreate.isPending} className="bg-blue-600 hover:bg-blue-700 text-white">
//                 {invoiceCreate.isPending ? "Generating..." : "Generate Invoice"}
//               </Button>
//             </div>
//           </div>
//         ) : (
//           <div className="text-sm text-gray-500 bg-gray-50 p-4 rounded-xl text-center border border-gray-100">
//             No subscription assigned yet. Choose a plan above to activate one.
//           </div>
//         )}
//       </Card>

//       {/* Invoices Table */}
//       <Card className="overflow-hidden border-gray-200 shadow-sm">
//         <div className="border-b border-gray-100 bg-gray-50/50 p-5 flex items-center gap-2">
//           <Receipt className="text-blue-500" size={20} />
//           <h2 className="text-lg font-semibold text-gray-900">Invoices</h2>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead className="bg-white text-gray-500 uppercase text-xs font-semibold tracking-wider border-b border-gray-100">
//               <tr>
//                 <th className="px-6 py-4 text-left">Invoice #</th>
//                 <th className="px-6 py-4 text-left">Status</th>
//                 <th className="px-6 py-4 text-right">Total</th>
//                 <th className="px-6 py-4 text-right">Paid</th>
//                 <th className="px-6 py-4 text-left">Issued</th>
//                 <th className="px-6 py-4 text-right">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {invoices.data?.data?.items?.map((i) => {
//                 const due = Number(i.total) - Number(i.amount_paid);
//                 return (
//                   <tr key={i.id} className="hover:bg-gray-50/50">
//                     <td className="px-6 py-4 font-medium text-gray-900">{i.number}</td>
//                     <td className="px-6 py-4"><Badge color={i.status === "paid" ? "green" : i.status === "overdue" ? "red" : "yellow"}>{i.status}</Badge></td>
//                     <td className="px-6 py-4 text-right font-medium">{money(i.total, i.currency)}</td>
//                     <td className="px-6 py-4 text-right text-emerald-600 font-medium">{money(i.amount_paid, i.currency)}</td>
//                     <td className="px-6 py-4 text-gray-500">{dateShort(i.issued_at)}</td>
//                     <td className="px-6 py-4 text-right">
//                       {i.status !== "paid" && i.status !== "void" && (
//                         <button 
//                           className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline" 
//                           onClick={() => setPayModalData({ invoice: i, due: due > 0 ? due : i.total })}
//                         >
//                           Record Payment
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//               {invoices.data?.data?.items?.length === 0 && (
//                 <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">No invoices found.</td></tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </Card>

//       {/* Modals */}
//       <EditCompanyModal 
//         open={editOpen} 
//         onClose={() => setEditOpen(false)} 
//         onSubmit={(body) => updateCompany.mutate(body)} 
//         busy={updateCompany.isPending} 
//         company={c} 
//       />

//       <RecordPaymentModal 
//         data={payModalData} 
//         onClose={() => setPayModalData(null)} 
//         onSubmit={(body) => recordPay.mutate(body)} 
//         busy={recordPay.isPending} 
//       />
//     </div>
//   );
// }

// function Field({ label, value }) {
//   return (
//     <div>
//       <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">{label}</div>
//       <div className="font-medium text-gray-900">{value}</div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────
// // Edit Company Modal
// // ─────────────────────────────────────────────────────────────
// function EditCompanyModal({ open, onClose, onSubmit, busy, company }) {
//   const [form, setForm] = useState({
//     name: company.name,
//     legal_name: company.legal_name || "",
//     domain: company.domain || "",
//     billing_email: company.billing_email || "",
//     billing_phone: company.billing_phone || "",
//     timezone: company.timezone,
//     currency: company.currency,
//     is_active: company.is_active
//   });

//   const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

//   const submit = (e) => {
//     e.preventDefault();
//     const body = { ...form };
//     Object.keys(body).forEach((k) => { if (body[k] === "") delete body[k]; });
//     onSubmit(body);
//   };

//   return (
//     <Modal open={open} onClose={onClose} title="Edit Company Profile" footer={
//       <>
//         <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
//         <Button form="edit-company" type="submit" disabled={busy} className="bg-blue-600 hover:bg-blue-700 text-white">
//           {busy ? "Saving..." : "Save Changes"}
//         </Button>
//       </>
//     }>
//       <form id="edit-company" onSubmit={submit} className="space-y-6">
        
//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <Building2 size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Company Details</h3>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Company Name *</label>
//               <Input placeholder="Company Name" value={form.name} onChange={(e) => set("name", e.target.value)} required />
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Legal Name</label>
//               <Input placeholder="Legal Name" value={form.legal_name} onChange={(e) => set("legal_name", e.target.value)} />
//             </div>
//             <div className="col-span-2">
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Custom Domain</label>
//               <div className="relative">
//                 <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//                 <Input className="pl-9" placeholder="domain.com" value={form.domain} onChange={(e) => set("domain", e.target.value.toLowerCase())} />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="space-y-4">
//           <div className="flex items-center gap-2 border-b pb-2 text-gray-800">
//             <CreditCard size={18} className="text-blue-500" />
//             <h3 className="font-semibold text-sm">Billing Details</h3>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Billing Email</label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//                 <Input className="pl-9" type="email" value={form.billing_email} onChange={(e) => set("billing_email", e.target.value)} />
//               </div>
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Billing Phone</label>
//               <div className="relative">
//                 <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
//                 <Input className="pl-9" value={form.billing_phone} onChange={(e) => set("billing_phone", e.target.value)} />
//               </div>
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Timezone</label>
//               <Input value={form.timezone} onChange={(e) => set("timezone", e.target.value)} />
//             </div>
//             <div>
//               <label className="text-xs font-medium text-gray-600 mb-1 block">Currency</label>
//               <Input value={form.currency} onChange={(e) => set("currency", e.target.value)} />
//             </div>
//           </div>
//         </div>

//         <div className="pt-2">
//           <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50 cursor-pointer">
//             <input 
//               type="checkbox" 
//               checked={form.is_active} 
//               onChange={(e) => set("is_active", e.target.checked)} 
//               className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
//             />
//             <span className="text-sm font-medium text-gray-800">Company is Active (Users can log in)</span>
//           </label>
//         </div>

//       </form>
//     </Modal>
//   );
// }

// // ─────────────────────────────────────────────────────────────
// // Record Payment Modal
// // ─────────────────────────────────────────────────────────────
// function RecordPaymentModal({ data, onClose, onSubmit, busy }) {
//   const [amount, setAmount] = useState("");
//   const [reference, setReference] = useState("");

//   // Reset form when modal opens
//   if (data && amount === "") setAmount(data.due);
  
//   const submit = (e) => {
//     e.preventDefault();
//     onSubmit({
//       invoice_id: data.invoice.id,
//       amount: Number(amount),
//       method: "manual",
//       reference: reference || null
//     });
//   };

//   return (
//     <Modal open={!!data} onClose={onClose} title="Record Payment" footer={
//       <>
//         <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
//         <Button form="record-pay" type="submit" disabled={busy || !amount} className="bg-emerald-600 hover:bg-emerald-700 text-white">
//           {busy ? "Saving..." : "Confirm Payment"}
//         </Button>
//       </>
//     }>
//       {data && (
//         <form id="record-pay" onSubmit={submit} className="space-y-4">
//           <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex justify-between items-center">
//             <div>
//               <div className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Invoice</div>
//               <div className="font-bold text-gray-900">{data.invoice.number}</div>
//             </div>
//             <div className="text-right">
//               <div className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Remaining Due</div>
//               <div className="font-bold text-gray-900">{money(data.due, data.invoice.currency)}</div>
//             </div>
//           </div>

//           <div>
//             <label className="text-xs font-medium text-gray-600 mb-1 block">Payment Amount ({data.invoice.currency}) *</label>
//             <Input 
//               type="number" 
//               step="0.01" 
//               value={amount} 
//               onChange={(e) => setAmount(e.target.value)} 
//               required 
//             />
//           </div>
          
//           <div>
//             <label className="text-xs font-medium text-gray-600 mb-1 block">Reference / UTR Number</label>
//             <Input 
//               placeholder="e.g. TXN123456789" 
//               value={reference} 
//               onChange={(e) => setReference(e.target.value)} 
//             />
//           </div>
//         </form>
//       )}
//     </Modal>
//   );
// }



// src/super_admin/pages/CompanyDetailPage.jsx
import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
import PropTypes from "prop-types";
import {
  ArrowLeft, Edit2, Globe, CreditCard, Mail, Phone, 
  Receipt, User, Users, Calendar, CheckCircle2, Settings
} from "lucide-react";
import { platformAPI } from "../../services/api";
import { PLATFORM_SERVICES } from "../constants/services";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Modal } from "../ui/Modal";
import { Badge } from "../ui/Badge";
import { useToast } from "../ui/Toast";
import { dateShort, money, extractError } from "../../lib/format";

export default function CompanyDetail() {
  const { id } = useParams();
  const companyId = Number(id);
  const qc = useQueryClient();
  const toast = useToast();

  const [editOpen, setEditOpen] = useState(false);
  const [payModalData, setPayModalData] = useState(null);
  const [servicesModalOpen, setServicesModalOpen] = useState(false); // ✅ NEW
  const [ownerPasswordOpen, setOwnerPasswordOpen] = useState(false);
  const [ownerPassword, setOwnerPassword] = useState("");
  const [ownerPasswordConfirm, setOwnerPasswordConfirm] = useState("");

  const company = useQuery({
    queryKey: ["company", companyId],
    queryFn: () => platformAPI.getCompany(companyId).then((res) => res.data),
  });

  const invoices = useQuery({
    queryKey: ["invoices", companyId],
    queryFn: () => platformAPI.getInvoices({ company_id: companyId }).then((res) => res.data),
  });

  const moduleAccess = useQuery({
    queryKey: ["company-module-access", companyId],
    queryFn: () => platformAPI.getCompanyModuleAccess(companyId).then((res) => res.data),
    enabled: Boolean(companyId),
  });

  // Mutations
  const updateCompany = useMutation({
    mutationFn: (body) => platformAPI.updateCompany(companyId, body).then((res) => res.data),
    onSuccess: () => {
      toast.success("Company updated");
      qc.invalidateQueries({ queryKey: ["company", companyId] });
      setEditOpen(false);
    },
    onError: (e) => toast.error(extractError(e)),
  });
  const resetOwnerPassword = useMutation({
    mutationFn: (password) => platformAPI.resetCompanyAdminPassword(companyId, password),
    onSuccess: () => { toast.success("Company administrator password updated"); setOwnerPasswordOpen(false); setOwnerPassword(""); setOwnerPasswordConfirm(""); },
    onError: (e) => toast.error(extractError(e)),
  });

  // ✅ NEW: Mutation for updating services
  const updateServices = useMutation({
    mutationFn: (body) => platformAPI.updateCompanyServices(companyId, body).then((res) => res.data),
    onSuccess: () => {
      toast.success("Services updated successfully");
      qc.invalidateQueries({ queryKey: ["company", companyId] });
      qc.invalidateQueries({ queryKey: ["companies"] });
      setServicesModalOpen(false);
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const reviewModuleAccess = useMutation({
    mutationFn: ({ accessId, decision }) =>
      platformAPI.reviewCompanyModuleAccess(companyId, accessId, { decision }),
    onSuccess: (_response, variables) => {
      toast.success(
        variables.decision === "approve"
          ? "Module approved and enabled for the company"
          : "Module request rejected"
      );
      qc.invalidateQueries({ queryKey: ["company-module-access", companyId] });
      qc.invalidateQueries({ queryKey: ["company", companyId] });
      qc.invalidateQueries({ queryKey: ["companies"] });
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const invoiceCreate = useMutation({
    mutationFn: () => platformAPI.generateInvoice(companyId).then((res) => res.data),
    onSuccess: (result) => {
      toast.success("Invoice generated");
      if (result.data?.invoice_email && !result.data.invoice_email.sent) {
        toast.warn(result.data.invoice_email.reason);
      }
      qc.invalidateQueries({ queryKey: ["invoices", companyId] });
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const recordPay = useMutation({
    mutationFn: (body) => platformAPI.recordPayment(body).then((res) => res.data),
    onSuccess: () => {
      toast.success("Payment recorded");
      qc.invalidateQueries({ queryKey: ["invoices", companyId] });
      qc.invalidateQueries({ queryKey: ["company", companyId] });
      qc.invalidateQueries({ queryKey: ["payments"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
      qc.invalidateQueries({ queryKey: ["companies-all"] });
      setPayModalData(null);
    },
    onError: (e) => toast.error(extractError(e)),
  });

  if (company.isLoading) return <div className="p-8 text-center text-gray-500">Loading…</div>;
  if (!company.data) return <div className="p-8 text-center text-red-500">Company not found.</div>;

  const { company: c, subscription: sub, owner, usage } = company.data.data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <Link to="/super_admin/companies" className="text-sm text-gray-500 hover:text-blue-600 flex items-center gap-1 mb-2">
            <ArrowLeft size={16} /> Back to Companies
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 font-bold text-xl">
              {c.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{c.name}</h1>
              <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                {c.domain && <span className="flex items-center gap-1"><Globe size={14} /> {c.domain}</span>}
                <span>•</span>
                <span>{c.timezone}</span>
                <span>•</span>
                <Badge color={c.is_active ? "green" : "gray"}>{c.is_active ? "Active" : "Inactive"}</Badge>
              </div>
            </div>
          </div>
        </div>
        <Button onClick={() => setEditOpen(true)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300">
          <Edit2 size={16} className="mr-2" /> Edit Company
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <User className="text-blue-500" size={20} />
            <h2 className="text-lg font-semibold">Company Owner</h2>
          </div>
          {owner ? (
            <div className="space-y-3">
              <Row icon={<User size={14} />} label="Name" value={owner.name || "—"} />
              <Row icon={<Mail size={14} />} label="Email" value={owner.email} />
              <div className="flex items-center gap-3 pt-2">
                <Badge color="blue">{owner.role}</Badge>
                <Badge color={owner.is_active ? "green" : "gray"}>{owner.is_active ? "Active" : "Inactive"}</Badge>
              </div>
              <Button type="button" variant="ghost" onClick={() => setOwnerPasswordOpen(true)}>Reset administrator password</Button>
            </div>
          ) : (
            <div className="text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">No owner assigned.</div>
          )}
        </Card>

        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Mail className="text-blue-500" size={20} />
            <h2 className="text-lg font-semibold">Billing Contact</h2>
          </div>
          <div className="space-y-3">
            <Row icon={<Mail size={14} />} label="Email" value={c.billing_email || "—"} />
            <Row icon={<Phone size={14} />} label="Phone" value={c.billing_phone || "—"} />
            <Row icon={<Calendar size={14} />} label="Created" value={dateShort(c.created_at)} />
            <Row label="Slug" value={<span className="font-mono">{c.slug}</span>} />
          </div>
        </Card>
      </div>

      <Modal open={ownerPasswordOpen} onClose={() => setOwnerPasswordOpen(false)} title="Reset company administrator password">
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); if (ownerPassword !== ownerPasswordConfirm) return toast.error("Passwords do not match"); resetOwnerPassword.mutate(ownerPassword); }}>
          <Input label="New password" type="password" minLength={8} maxLength={72} autoComplete="new-password" value={ownerPassword} onChange={(e) => setOwnerPassword(e.target.value)} required />
          <Input label="Confirm password" type="password" minLength={8} maxLength={72} autoComplete="new-password" value={ownerPasswordConfirm} onChange={(e) => setOwnerPasswordConfirm(e.target.value)} required />
          <Button type="submit" loading={resetOwnerPassword.isPending}>Update password</Button>
        </form>
      </Modal>

      <section aria-label="Company usage" className="grid gap-4 sm:grid-cols-2">
        <Card className="flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">Active accounts</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{usage?.active_users ?? 0}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <User size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">Total accounts</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{usage?.total_users ?? 0}</p>
          </div>
        </Card>
      </section>

      {/* Subscription & Services */}
      <Card className="p-6 border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <CreditCard className="text-blue-500" size={20} />
            <h2 className="text-lg font-semibold">Subscription & Modules</h2>
          </div>
          <div className="flex gap-2">
            {/* ✅ NEW: Manage Services Button */}
            <Button 
              onClick={() => setServicesModalOpen(true)} 
              disabled={!sub}
              className="bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200"
            >
              <Settings size={16} className="mr-2" /> Manage Modules
            </Button>
            <Button
              onClick={() => invoiceCreate.mutate()}
              disabled={invoiceCreate.isPending || !sub}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {invoiceCreate.isPending ? "Generating…" : "Generate Invoice"}
            </Button>
          </div>
        </div>

        {sub ? (
          <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <Field label="Plan" value={sub.plan?.name ?? "—"} />
            <Field label="Status" value={<Badge color={sub.status === "active" ? "green" : "gray"}>{sub.status}</Badge>} />
            <Field label="Billed Seats" value={sub.billed_seats} />
            <Field label="Period End" value={dateShort(sub.current_period_end)} />
            
            {/* Show Active Modules */}
            <div className="col-span-2 md:col-span-4">
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">Active Modules</div>
              <div className="flex flex-wrap gap-1">
                {(sub.selected_services || ["core_hr"]).map((svc) => (
                  <span key={svc} className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded border border-blue-200 uppercase">
                    {svc.replace("_", " ")}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-sm text-gray-500 bg-gray-50 p-4 rounded-xl text-center border border-gray-100">No active subscription.</div>
        )}
      </Card>

      <Card className="overflow-hidden border-gray-200 shadow-sm">
        <div className="flex flex-col gap-3 border-b bg-gray-50/50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Module approval requests</h2>
            <p className="text-sm text-gray-500">
              Approving a request immediately enables that module for this company.
            </p>
          </div>
          <Badge color="yellow">
            {(moduleAccess.data?.data || []).filter((item) => item.status === "pending").length} pending
          </Badge>
        </div>

        {moduleAccess.isLoading ? (
          <p className="p-5 text-sm text-gray-500" role="status">Loading module requests…</p>
        ) : moduleAccess.isError ? (
          <p className="p-5 text-sm text-rose-700" role="alert">
            Could not load module requests: {extractError(moduleAccess.error)}
          </p>
        ) : (moduleAccess.data?.data || []).length === 0 ? (
          <p className="p-5 text-sm text-gray-500">No module requests for this company.</p>
        ) : (
          <ul className="divide-y">
            {(moduleAccess.data?.data || []).map((item) => {
              const service = PLATFORM_SERVICES.find(({ code }) => code === item.service_code);
              return (
                <li key={item.id} className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-gray-900">
                        {service?.name || item.service_code}
                      </span>
                      <Badge color={
                        item.status === "approved" ? "green"
                          : item.status === "pending" ? "yellow"
                            : item.status === "rejected" ? "red" : "gray"
                      }>
                        {item.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Requested {dateShort(item.requested_at)}
                      {item.requested_by ? ` · User #${item.requested_by}` : ""}
                    </p>
                    {item.reason && <p className="mt-2 text-sm text-gray-700">{item.reason}</p>}
                    {item.review_note && (
                      <p className="mt-2 text-sm text-gray-500">Review note: {item.review_note}</p>
                    )}
                  </div>
                  {item.status === "pending" && (
                    <div className="flex shrink-0 gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        disabled={reviewModuleAccess.isPending}
                        onClick={() => reviewModuleAccess.mutate({
                          accessId: item.id,
                          decision: "reject",
                        })}
                      >
                        Reject
                      </Button>
                      <Button
                        type="button"
                        disabled={reviewModuleAccess.isPending}
                        className="bg-emerald-600 text-white hover:bg-emerald-700"
                        onClick={() => reviewModuleAccess.mutate({
                          accessId: item.id,
                          decision: "approve",
                        })}
                      >
                        Approve & enable
                      </Button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {/* Invoices */}
      <Card className="overflow-hidden border-gray-200 shadow-sm">
        <div className="border-b border-gray-100 bg-gray-50/50 p-5 flex items-center gap-2">
          <Receipt className="text-blue-500" size={20} />
          <h2 className="text-lg font-semibold text-gray-900">Invoices</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-white text-gray-500 uppercase text-xs font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">Invoice #</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-right">Total</th>
                <th className="px-6 py-4 text-right">Paid</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(invoices.data?.data?.items || []).map((i) => {
                const due = Number(i.total) - Number(i.amount_paid);
                return (
                  <tr key={i.id} className="hover:bg-gray-50/50">
                    <td className="px-6 py-4 font-medium text-gray-900">{i.number}</td>
                    <td className="px-6 py-4"><Badge color={i.status === "paid" ? "green" : "yellow"}>{i.status}</Badge></td>
                    <td className="px-6 py-4 text-right">{money(i.total, i.currency)}</td>
                    <td className="px-6 py-4 text-right text-emerald-600">{money(i.amount_paid, i.currency)}</td>
                    <td className="px-6 py-4 text-right">
                      {i.status !== "paid" && i.status !== "void" && (
                        <button className="text-sm text-blue-600 hover:underline" onClick={() => setPayModalData({ invoice: i, due })}>
                          Record Payment
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {(!invoices.data?.data?.items || invoices.data.data.items.length === 0) && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No invoices yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <EditCompanyModal open={editOpen} onClose={() => setEditOpen(false)} onSubmit={(body) => updateCompany.mutate(body)} busy={updateCompany.isPending} company={c} />
      <RecordPaymentModal data={payModalData} onClose={() => setPayModalData(null)} onSubmit={(body) => recordPay.mutate(body)} busy={recordPay.isPending} companyId={companyId} />
      
      {/* ✅ NEW: Manage Services Modal */}
      {sub && (
        <ManageServicesModal 
          open={servicesModalOpen} 
          onClose={() => setServicesModalOpen(false)}
          onSubmit={(services) => updateServices.mutate({ selected_services: services })}
          busy={updateServices.isPending}
          currentServices={sub.selected_services || []}
        />
      )}
    </div>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      {icon && <span className="text-gray-400 mt-0.5">{icon}</span>}
      <div className="flex-1">
        <div className="text-xs uppercase tracking-wide text-gray-500">{label}</div>
        <div className="font-medium text-gray-900 break-all">{value}</div>
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">{label}</div>
      <div className="font-medium text-gray-900">{value}</div>
    </div>
  );
}

// ─── Edit Company Modal ───
function EditCompanyModal({ open, onClose, onSubmit, busy, company }) {
  const [form, setForm] = useState({
    name: company.name,
    domain: company.domain || "",
    billing_email: company.billing_email || "",
    billing_phone: company.billing_phone || "",
    timezone: company.timezone || "Asia/Kolkata",
    currency: company.currency || "INR",
    is_active: company.is_active,
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const body = { ...form };
    Object.keys(body).forEach((k) => {
      if (body[k] === "") delete body[k];
    });
    onSubmit(body);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit Company"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
          <Button form="edit-company" type="submit" disabled={busy} className="bg-blue-600 hover:bg-blue-700 text-white">
            {busy ? "Saving…" : "Save"}
          </Button>
        </>
      }
    >
      <form id="edit-company" onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Company Name</label>
          <Input value={form.name} onChange={(e) => set("name", e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Domain</label>
          <Input value={form.domain} onChange={(e) => set("domain", e.target.value.toLowerCase())} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Billing Email</label>
            <Input type="email" value={form.billing_email} onChange={(e) => set("billing_email", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Billing Phone</label>
            <Input value={form.billing_phone} onChange={(e) => set("billing_phone", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Timezone</label>
            <Input value={form.timezone} onChange={(e) => set("timezone", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Currency</label>
            <Input value={form.currency} onChange={(e) => set("currency", e.target.value)} />
          </div>
        </div>
        <label className="flex items-center gap-3 p-3 border rounded-lg bg-gray-50 cursor-pointer">
          <input type="checkbox" checked={form.is_active} onChange={(e) => set("is_active", e.target.checked)} className="w-4 h-4 text-blue-600 rounded" />
          <span className="text-sm font-medium">Company is Active</span>
        </label>
      </form>
    </Modal>
  );
}

// ─── Record Payment Modal ───
function RecordPaymentModal({ data, onClose, onSubmit, busy, companyId }) {
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [method, setMethod] = useState("bank_transfer");

  useEffect(() => {
    if (data && amount === "") setAmount(data.due);
  }, [data, amount]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      company_id: companyId,
      invoice_id: data.invoice.id,
      amount: Number(amount),
      method,
      reference: reference.trim(),
    });
  };

  return (
    <Modal
      open={!!data}
      onClose={onClose}
      title="Record Payment"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
          <Button form="record-pay" type="submit" disabled={busy || !amount} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            {busy ? "Saving…" : "Confirm"}
          </Button>
        </>
      }
    >
      {data && (
        <form id="record-pay" onSubmit={submit} className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex justify-between items-center">
            <div>
              <div className="text-xs text-blue-600 font-semibold uppercase">Invoice</div>
              <div className="font-bold text-gray-900">{data.invoice.number}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-blue-600 font-semibold uppercase">Remaining</div>
              <div className="font-bold text-gray-900">{money(data.due, data.invoice.currency)}</div>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Amount ({data.invoice.currency})</label>
            <Input type="number" min="0.01" max={data.due} step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Payment method</label>
            <select className="w-full rounded-xl border p-2.5" value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="bank_transfer">Bank transfer</option>
              <option value="upi">UPI</option>
              <option value="cheque">Cheque</option>
              <option value="cash">Cash</option>
              <option value="manual">Other manual receipt</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">Reference / UTR <span className="text-red-500">*</span></label>
            <Input placeholder="Enter bank reference or receipt number" value={reference} onChange={(e) => setReference(e.target.value)} required />
          </div>
        </form>
      )}
    </Modal>
  );
}

// ✅ NEW: Manage Services Modal
function ManageServicesModal({ open, onClose, onSubmit, busy, currentServices }) {
  const [selected, setSelected] = useState(currentServices);

  useEffect(() => {
    if (open) setSelected(currentServices);
  }, [open, currentServices]);

  const toggle = (code) => {
    if (code === "core_hr") return;
    setSelected((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Manage Active Modules"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
          <Button onClick={() => onSubmit(selected)} disabled={busy} className="bg-purple-600 hover:bg-purple-700 text-white">
            {busy ? "Saving…" : "Update Modules"}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-gray-500 mb-4">
          Enable or suspend modules for this company. Core HR is always required.
        </p>
        {PLATFORM_SERVICES.map((svc) => {
          const isSelected = selected.includes(svc.code);
          return (
            <div
              key={svc.code}
              onClick={() => toggle(svc.code)}
              className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                isSelected ? "bg-purple-50 border-purple-200" : "hover:bg-gray-50"
              } ${svc.is_core ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              <div>
                <p className={`font-semibold text-sm ${isSelected ? "text-purple-900" : "text-gray-800"}`}>
                  {svc.name} {svc.is_core && "(Required)"}
                </p>
                <p className="text-xs text-gray-500">{svc.description}</p>
              </div>
              <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                isSelected ? "bg-purple-600 border-purple-600 text-white" : "border-gray-300"
              }`}>
                {isSelected && <CheckCircle2 size={14} />}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

Row.propTypes = {
  icon: PropTypes.node,
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

Field.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

EditCompanyModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  busy: PropTypes.bool,
  company: PropTypes.shape({
    name: PropTypes.string.isRequired,
    domain: PropTypes.string,
    billing_email: PropTypes.string,
    billing_phone: PropTypes.string,
    timezone: PropTypes.string,
    currency: PropTypes.string,
    is_active: PropTypes.bool,
  }).isRequired,
};

RecordPaymentModal.propTypes = {
  data: PropTypes.shape({
    due: PropTypes.number,
    invoice: PropTypes.shape({
      id: PropTypes.number,
      number: PropTypes.string,
      currency: PropTypes.string,
    }),
  }),
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  busy: PropTypes.bool,
  companyId: PropTypes.number.isRequired,
};

ManageServicesModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  busy: PropTypes.bool,
  currentServices: PropTypes.arrayOf(PropTypes.string).isRequired,
};
