// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import { platformAPI } from "../../services/api";
// import { Card } from "../ui/Card";
// import { Badge } from "../ui/Badge";
// import { dateShort, money } from "../../lib/format";

// export default function InvoicesPage() {
//   const [status, setStatus] = useState("");
//   const { data } = useQuery({
//     queryKey: ["invoices-all", status],
//     queryFn: () => platformAPI.getInvoices({ status: status || undefined }).then((res) => res.data),
//   });

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-semibold">Invoices</h1>
//         <select className="rounded border p-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
//           <option value="">All statuses</option>
//           <option value="open">Open</option>
//           <option value="paid">Paid</option>
//           <option value="overdue">Overdue</option>
//           <option value="void">Void</option>
//         </select>
//       </div>
//       <Card className="overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-[#fafafb] text-muted">
//             <tr>
//               <th className="px-4 py-3 text-left">Number</th>
//               <th className="px-4 py-3 text-left">Status</th>
//               <th className="px-4 py-3 text-right">Total</th>
//               <th className="px-4 py-3 text-right">Paid</th>
//               <th className="px-4 py-3 text-left">Issued</th>
//               <th className="px-4 py-3 text-left">Due</th>
//             </tr>
//           </thead>
//           <tbody>
//             {data?.data?.items?.map((i) => (
//               <tr key={i.id} className="border-t hover:bg-[#fafafb]">
//                 <td className="px-4 py-3 font-medium">{i.number}</td>
//                 <td className="px-4 py-3"><Badge color={i.status === "paid" ? "green" : i.status === "overdue" ? "red" : "yellow"}>{i.status}</Badge></td>
//                 <td className="px-4 py-3 text-right">{money(i.total, i.currency)}</td>
//                 <td className="px-4 py-3 text-right">{money(i.amount_paid, i.currency)}</td>
//                 <td className="px-4 py-3 text-muted">{dateShort(i.issued_at)}</td>
//                 <td className="px-4 py-3 text-muted">{dateShort(i.due_at)}</td>
//               </tr>
//             ))}
//             {data?.data?.items?.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-muted">No invoices.</td></tr>}
//           </tbody>
//         </table>
//       </Card>
//     </div>
//   );
// }





// src/super_admin/pages/InvoicesPage.jsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { platformAPI } from "../../services/api";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { dateShort, money } from "../../lib/format";

const unwrapItems = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  return [];
};

export default function InvoicesPage() {
  const [status, setStatus] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["invoices-all", status],
    queryFn: () =>
      platformAPI
        .getInvoices({ status: status || undefined })
        .then((res) => res.data),
  });

  const rows = unwrapItems(data);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Invoices</h1>
        <select
          className="rounded border p-2 text-sm"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
          <option value="void">Void</option>
        </select>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-[#fafafb] text-muted">
            <tr>
              <th className="px-4 py-3 text-left">Number</th>
              <th className="px-4 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3 text-right">Paid</th>
              <th className="px-4 py-3 text-left">Issued</th>
              <th className="px-4 py-3 text-left">Due</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-muted">
                  Loading invoices...
                </td>
              </tr>
            )}
            {!isLoading && rows.length === 0 && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-muted">
                  No invoices.
                </td>
              </tr>
            )}
            {rows.map((i) => (
              <tr key={i.id} className="border-t hover:bg-[#fafafb]">
                <td className="px-4 py-3 font-medium">{i.number}</td>
                <td className="px-4 py-3">{i.company_name || `#${i.company_id}`}</td>
                <td className="px-4 py-3">
                  <Badge
                    color={
                      i.status === "paid"
                        ? "green"
                        : i.status === "overdue"
                        ? "red"
                        : "yellow"
                    }
                  >
                    {i.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  {money(i.total, i.currency)}
                </td>
                <td className="px-4 py-3 text-right">
                  {money(i.amount_paid, i.currency)}
                </td>
                <td className="px-4 py-3 text-muted">
                  {dateShort(i.issued_at)}
                </td>
                <td className="px-4 py-3 text-muted">{dateShort(i.due_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </Card>
    </div>
  );
}