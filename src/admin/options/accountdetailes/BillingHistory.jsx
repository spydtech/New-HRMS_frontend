// import React from "react";

// const BillingHistory = () => {
//   return (
//     <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//       <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//         <thead>
//           <tr>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold text-nowrap py-3 px-9 border border-r-white">
//               Paid On
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-9 text-nowrap border border-r-white">
//               Amount(&#8377;)
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-9 text-nowrap border border-r-white">
//               Pay Type
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-9 text-nowrap border border-r-white">
//               Description
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-8 text-nowrap border border-r-white">
//               Period From
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-8 text-nowrap border border-r-white">
//               Period To
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-8 text-nowrap border border-r-white">
//               Receipt
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-8 text-nowrap border border-r-white">
//               GST Receipt
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-8 text-nowrap border border-r-white">
//               Invoice
//             </th>
//             <th className="bg-[#E65F2B] rounded-sm text-white font-semibold py-3 px-8 text-nowrap border border-r-white">
//               User Name
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td></td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default BillingHistory;






// // src/admin/options/accountdetailes/BillingHistory.jsx
// import React from "react";
// import { FiInbox } from "react-icons/fi";

// const COLUMNS = [
//   "Paid On",
//   "Amount (₹)",
//   "Pay Type",
//   "Description",
//   "Period From",
//   "Period To",
//   "Receipt",
//   "GST Receipt",
//   "Invoice",
//   "User Name",
// ];

// // Populate from API later — kept empty to preserve current behavior
// const rows = [];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
// };

// const BillingHistory = () => {
//   return (
//     <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//       <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//         <div>
//           <h2 className="text-base font-bold text-slate-900">
//             Billing History
//           </h2>
//           <p className="text-xs text-slate-500">
//             All past invoices, receipts and payments.
//           </p>
//         </div>
//         {rows.length > 0 && (
//           <span
//             className="rounded-full px-2.5 py-1 text-[11px] font-bold"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             {rows.length} record{rows.length !== 1 ? "s" : ""}
//           </span>
//         )}
//       </div>

//       {rows.length === 0 ? (
//         <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
//           <div
//             className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <FiInbox className="text-xl" aria-hidden="true" />
//           </div>
//           <p className="text-sm font-medium text-slate-700">
//             No billing history yet
//           </p>
//           <p className="text-xs text-slate-400">
//             Your invoices and payment receipts will appear here once you have
//             them.
//           </p>
//         </div>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-sm">
//             <thead>
//               <tr className="border-b border-slate-100 bg-slate-50/70 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
//                 {COLUMNS.map((c) => (
//                   <th key={c} className="whitespace-nowrap px-4 py-3">
//                     {c}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((r, i) => (
//                 <tr
//                   key={i}
//                   className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"
//                 >
//                   {COLUMNS.map((c) => (
//                     <td key={c} className="whitespace-nowrap px-4 py-3 text-slate-700">
//                       {r[c] ?? "—"}
//                     </td>
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BillingHistory;






// // src/admin/options/accountdetailes/BillingHistory.jsx
// import React, { useEffect, useState } from "react";
// import { FiInbox } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { platformAPI } from "../../../services/api";

// const COLUMNS = [
//   { key: "paidOn", label: "Paid On" },
//   { key: "amount", label: "Amount (₹)" },
//   { key: "payType", label: "Pay Type" },
//   { key: "description", label: "Description" },
//   { key: "from", label: "Period From" },
//   { key: "to", label: "Period To" },
//   { key: "reference", label: "Reference" },
//   { key: "status", label: "Status" },
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
// };

// const fmtDate = (d) => {
//   if (!d) return "—";
//   try {
//     return new Date(d).toLocaleDateString(undefined, {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   } catch {
//     return "—";
//   }
// };

// const BillingHistory = () => {
//   const [rows, setRows] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const { data } = await platformAPI.getPayments({});
//         const items = data?.data?.items || data?.items || [];
//         if (!cancelled) {
//           setRows(
//             items.map((p) => ({
//               paidOn: fmtDate(p.paid_at || p.created_at),
//               amount: Number(p.amount || 0).toLocaleString(),
//               payType: p.method || "—",
//               description: p.meta?.plan_code
//                 ? `Plan: ${p.meta.plan_code}`
//                 : "Subscription payment",
//               from: fmtDate(p.period_start),
//               to: fmtDate(p.period_end),
//               reference: p.reference || "—",
//               status: p.status || "—",
//             }))
//           );
//         }
//       } catch (err) {
//         if (!cancelled) {
//           toast.error(
//             err?.response?.data?.detail || "Failed to load billing history."
//           );
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   return (
//     <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
//       <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
//         <div>
//           <h2 className="text-[15px] font-bold text-slate-900">Billing History</h2>
//           <p className="text-xs text-slate-500">Invoices, receipts and payments.</p>
//         </div>
//         {rows.length > 0 && (
//           <span
//             className="rounded-full px-2.5 py-1 text-[11px] font-bold"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             {rows.length}
//           </span>
//         )}
//       </div>

//       {loading ? (
//         <div className="p-10 text-center text-sm text-slate-500">Loading…</div>
//       ) : rows.length === 0 ? (
//         <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
//           <div
//             className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <FiInbox className="text-2xl" aria-hidden="true" />
//           </div>
//           <p className="text-sm font-semibold text-slate-800">
//             No billing history yet
//           </p>
//           <p className="mt-1 max-w-xs text-xs text-slate-500">
//             Once you make your first payment, your invoices and receipts will
//             show up here.
//           </p>
//         </div>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full">
//             <thead>
//               <tr className="border-b border-slate-100 bg-slate-50/60">
//                 {COLUMNS.map((c) => (
//                   <th
//                     key={c.key}
//                     className="whitespace-nowrap px-4 py-3 text-left text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500"
//                   >
//                     {c.label}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {rows.map((r, i) => (
//                 <tr key={i} className="transition-colors hover:bg-slate-50/60">
//                   {COLUMNS.map((c) => (
//                     <td
//                       key={c.key}
//                       className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-700"
//                     >
//                       {r[c.key] ?? "—"}
//                     </td>
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BillingHistory;







// src/admin/options/accountdetailes/BillingHistory.jsx
import { useEffect, useState } from "react";
import { FiInbox } from "react-icons/fi";
import { toast } from "react-toastify";
import { billingAPI, paymentsAPI } from "../../../services/api";

const COLUMNS = [
  { key: "paidOn",      label: "Paid On" },
  { key: "amount",      label: "Amount (₹)" },
  { key: "payType",     label: "Pay Type" },
  { key: "description", label: "Description" },
  { key: "reference",   label: "Reference" },
  { key: "status",      label: "Status" },
];

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
};

const fmtDate = (d) => {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString(undefined, {
      year: "numeric", month: "short", day: "numeric",
    });
  } catch { return "—"; }
};

const BillingHistory = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState([]);
  const [invoiceLoading, setInvoiceLoading] = useState(true);
  const [invoiceError, setInvoiceError] = useState("");
  const [busy, setBusy] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await paymentsAPI.history();
        const items = data?.data?.items || [];
        if (!cancelled) {
          setRows(
            items.map((p) => ({
              paidOn: fmtDate(p.paid_at || p.created_at),
              amount: Number(p.amount || 0).toLocaleString(),
              payType: p.method || "—",
              description: p.meta?.plan_id ? `Plan #${p.meta.plan_id} payment` : "Subscription payment",
              reference: p.reference || "—",
              status: p.status || "—",
            }))
          );
        }
      } catch (err) {
        if (!cancelled) toast.error(err?.response?.data?.detail || "Failed to load billing history.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    billingAPI.invoices()
      .then(({ data }) => { if (!cancelled) setInvoices(data.items || []); })
      .catch(() => { if (!cancelled) setInvoiceError("Could not load subscription invoices."); })
      .finally(() => { if (!cancelled) setInvoiceLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const invoiceAction = async (invoice, action) => {
    setBusy(`${action}-${invoice.id}`);
    try {
      if (action === "download") {
        const { data } = await billingAPI.downloadInvoice(invoice.id);
        const url = URL.createObjectURL(data);
        const link = document.createElement("a");
        link.href = url;
        link.download = `invoice-${invoice.id}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
      } else {
        const { data } = await billingAPI.emailInvoice(invoice.id);
        toast.success(`Invoice sent to ${data.recipient}`);
      }
    } catch (err) {
      let detail = err?.response?.data?.detail;
      if (err?.response?.data instanceof Blob) {
        try { detail = JSON.parse(await err.response.data.text()).detail; } catch { /* use fallback */ }
      }
      toast.error(typeof detail === "string" ? detail : "Invoice action failed.");
    } finally {
      setBusy("");
    }
  };

  return (
    <div className="space-y-4">
    <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="font-bold text-slate-900">Subscription invoices</h2>
        <p className="text-xs text-slate-500">Download a PDF or send it to the company billing email.</p>
      </div>
      {invoiceLoading ? <p className="p-5 text-sm">Loading invoices…</p> :
        invoiceError ? <p role="alert" className="p-5 text-sm text-red-700">{invoiceError}</p> :
        !invoices.length ? <p className="p-5 text-sm text-slate-500">No subscription invoices yet.</p> :
        <div className="overflow-x-auto"><table className="min-w-full text-sm text-left">
          <thead><tr>{["Invoice", "Issued", "Status", "Total", "Balance", "Actions"].map((label) =>
            <th key={label} className="px-4 py-3 whitespace-nowrap">{label}</th>)}</tr></thead>
          <tbody>{invoices.map((invoice) => <tr key={invoice.id} className="border-t border-slate-100">
            <td className="px-4 py-3">{invoice.number}</td>
            <td className="px-4 py-3 whitespace-nowrap">{fmtDate(invoice.issued_at)}</td>
            <td className="px-4 py-3">{invoice.status}</td>
            <td className="px-4 py-3 whitespace-nowrap">{invoice.currency} {Number(invoice.total).toFixed(2)}</td>
            <td className="px-4 py-3 whitespace-nowrap">{invoice.currency} {Number(invoice.balance).toFixed(2)}</td>
            <td className="px-4 py-3 whitespace-nowrap space-x-3">
              <button type="button" disabled={!!busy} onClick={() => invoiceAction(invoice, "download")} className="text-orange-700 underline disabled:opacity-50">Download PDF</button>
              <button type="button" disabled={!!busy} onClick={() => invoiceAction(invoice, "email")} className="text-orange-700 underline disabled:opacity-50">Email invoice</button>
            </td>
          </tr>)}</tbody>
        </table></div>}
    </section>
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="text-[15px] font-bold text-slate-900">Billing History</h2>
          <p className="text-xs text-slate-500">Invoices, receipts and payments.</p>
        </div>
        {rows.length > 0 && (
          <span className="rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
            {rows.length}
          </span>
        )}
      </div>

      {loading ? (
        <div className="p-10 text-center text-sm text-slate-500">Loading…</div>
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
            <FiInbox className="text-2xl" />
          </div>
          <p className="text-sm font-semibold text-slate-800">No billing history yet</p>
          <p className="mt-1 max-w-xs text-xs text-slate-500">
            Once you make your first payment, your invoices and receipts will show up here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                {COLUMNS.map((c) => (
                  <th key={c.key} className="whitespace-nowrap px-4 py-3 text-left text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r, i) => (
                <tr key={i} className="transition-colors hover:bg-slate-50/60">
                  {COLUMNS.map((c) => (
                    <td key={c.key} className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-700">
                      {r[c.key] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </div>
  );
};

export default BillingHistory;