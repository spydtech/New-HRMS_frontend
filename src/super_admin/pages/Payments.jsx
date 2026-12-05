// import { useQuery } from "@tanstack/react-query";
// import { platformAPI } from "../../services/api";
// import { Card } from "../ui/Card";
// import { Badge } from "../ui/Badge";
// import { dateShort, money } from "../../lib/format";

// export default function PaymentsPage() {
//   const { data } = useQuery({
//     queryKey: ["payments"],
//     queryFn: () => platformAPI.getPayments().then((res) => res.data),
//   });

//   return (
//     <div className="space-y-4">
//       <h1 className="text-2xl font-semibold">Payments</h1>
//       <Card className="overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-[#fafafb] text-muted">
//             <tr>
//               <th className="px-4 py-3 text-left">Date</th>
//               <th className="px-4 py-3 text-left">Company</th>
//               <th className="px-4 py-3 text-left">Invoice</th>
//               <th className="px-4 py-3 text-left">Method</th>
//               <th className="px-4 py-3 text-left">Status</th>
//               <th className="px-4 py-3 text-left">Reference</th>
//               <th className="px-4 py-3 text-right">Amount</th>
//             </tr>
//           </thead>
//           <tbody>
//             {data?.data?.items?.map((p) => (
//               <tr key={p.id} className="border-t hover:bg-[#fafafb]">
//                 <td className="px-4 py-3 text-muted">{dateShort(p.created_at)}</td>
//                 <td className="px-4 py-3">#{p.company_id}</td>
//                 <td className="px-4 py-3">#{p.invoice_id}</td>
//                 <td className="px-4 py-3">{p.method}</td>
//                 <td className="px-4 py-3"><Badge color={p.status === "succeeded" ? "green" : p.status === "failed" ? "red" : "gray"}>{p.status}</Badge></td>
//                 <td className="px-4 py-3 text-muted">{p.reference ?? "—"}</td>
//                 <td className="px-4 py-3 text-right">{money(p.amount, p.currency)}</td>
//               </tr>
//             ))}
//             {data?.data?.items?.length === 0 && <tr><td colSpan={7} className="p-6 text-center text-muted">No payments yet.</td></tr>}
//           </tbody>
//         </table>
//       </Card>
//     </div>
//   );
// }






// src/super_admin/pages/PaymentsPage.jsx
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

export default function PaymentsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["payments"],
    queryFn: () => platformAPI.getPayments().then((res) => res.data),
  });

  const rows = unwrapItems(data);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Payments</h1>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-[#fafafb] text-muted">
            <tr>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-left">Invoice</th>
              <th className="px-4 py-3 text-left">Method</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Reference</th>
              <th className="px-4 py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-muted">
                  Loading payments...
                </td>
              </tr>
            )}
            {!isLoading && rows.length === 0 && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-muted">
                  No payments yet.
                </td>
              </tr>
            )}
            {rows.map((p) => (
              <tr key={p.id} className="border-t hover:bg-[#fafafb]">
                <td className="px-4 py-3 text-muted">
                  {dateShort(p.paid_at || p.created_at)}
                </td>
                <td className="px-4 py-3 font-medium">{p.company_name || `#${p.company_id}`}</td>
                <td className="px-4 py-3">
                  {p.invoice_id ? `#${p.invoice_id}` : "—"}
                </td>
                <td className="px-4 py-3">{p.method}</td>
                <td className="px-4 py-3">
                  <Badge
                    color={
                      p.status === "succeeded"
                        ? "green"
                        : p.status === "failed"
                        ? "red"
                        : "gray"
                    }
                  >
                    {p.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-muted">
                  {p.reference ?? "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  {money(p.amount, p.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </Card>
    </div>
  );
}