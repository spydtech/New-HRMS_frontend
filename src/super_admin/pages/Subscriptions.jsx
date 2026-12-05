// import { useQuery } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import { platformAPI } from "../../services/api";
// import { Card } from "../ui/Card";
// import { Badge } from "../ui/Badge";
// import { dateShort } from "../../lib/format";

// export default function SubscriptionsPage() {
//   const { data } = useQuery({
//     queryKey: ["companies-all"],
//     queryFn: () => platformAPI.getCompanies({ page: 1, size: 100 }).then((res) => res.data),
//   });
//   const rows = data?.data?.items ?? [];

//   return (
//     <div className="space-y-4">
//       <h1 className="text-2xl font-semibold">Subscriptions</h1>
//       <Card className="overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-[#fafafb] text-muted">
//             <tr>
//               <th className="px-4 py-3 text-left">Company</th>
//               <th className="px-4 py-3 text-left">Plan</th>
//               <th className="px-4 py-3 text-left">Status</th>
//               <th className="px-4 py-3 text-left">Renews</th>
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {rows.map((c) => <SubscriptionRow key={c.id} companyId={c.id} name={c.name} />)}
//           </tbody>
//         </table>
//       </Card>
//     </div>
//   );
// }

// function SubscriptionRow({ companyId, name }) {
//   const { data } = useQuery({
//     queryKey: ["company", companyId],
//     queryFn: () => platformAPI.getCompany(companyId).then((res) => res.data),
//   });
//   const sub = data?.data?.subscription;

//   return (
//     <tr className="border-t hover:bg-[#fafafb]">
//       <td className="px-4 py-3 font-medium">{name}</td>
//       <td className="px-4 py-3">{sub?.plan?.name ?? "—"}</td>
//       <td className="px-4 py-3">
//         {sub ? <Badge color={sub.status === "active" ? "green" : sub.status === "trialing" ? "blue" : sub.status === "past_due" ? "red" : "gray"}>{sub.status}</Badge> : "—"}
//       </td>
//       <td className="px-4 py-3 text-muted">{sub ? dateShort(sub.current_period_end) : "—"}</td>
//       <td className="px-4 py-3 text-right">
//         <Link to={`/super_admin/companies/${companyId}`} className="text-sm text-brand hover:underline">Manage</Link>
//       </td>
//     </tr>
//   );
// }




// // src/super_admin/pages/SubscriptionsPage.jsx
// import { useQuery } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import { platformAPI } from "../../services/api";
// import { Card } from "../ui/Card";
// import { Badge } from "../ui/Badge";
// import { dateShort } from "../../lib/format";

// const unwrapItems = (payload) => {
//   if (!payload) return [];
//   if (Array.isArray(payload)) return payload;
//   if (Array.isArray(payload.items)) return payload.items;
//   if (Array.isArray(payload?.data?.items)) return payload.data.items;
//   return [];
// };

// export default function SubscriptionsPage() {
//   const { data, isLoading } = useQuery({
//     queryKey: ["companies-all"],
//     queryFn: () =>
//       platformAPI.getCompanies({ page: 1, size: 100 }).then((res) => res.data),
//   });

//   const rows = unwrapItems(data);

//   return (
//     <div className="space-y-4">
//       <h1 className="text-2xl font-semibold">Subscriptions</h1>
//       <Card className="overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-[#fafafb] text-muted">
//             <tr>
//               <th className="px-4 py-3 text-left">Company</th>
//               <th className="px-4 py-3 text-left">Plan</th>
//               <th className="px-4 py-3 text-left">Status</th>
//               <th className="px-4 py-3 text-left">Renews</th>
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading && (
//               <tr>
//                 <td colSpan={5} className="p-6 text-center text-muted">
//                   Loading subscriptions...
//                 </td>
//               </tr>
//             )}
//             {!isLoading && rows.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="p-6 text-center text-muted">
//                   No subscriptions yet.
//                 </td>
//               </tr>
//             )}
//             {rows.map((c) => {
//               const sub = c.subscription;
//               return (
//                 <tr key={c.id} className="border-t hover:bg-[#fafafb]">
//                   <td className="px-4 py-3 font-medium">{c.name}</td>
//                   <td className="px-4 py-3">{sub?.plan?.name ?? "—"}</td>
//                   <td className="px-4 py-3">
//                     {sub ? (
//                       <Badge
//                         color={
//                           sub.status === "active"
//                             ? "green"
//                             : sub.status === "trialing"
//                             ? "blue"
//                             : sub.status === "past_due"
//                             ? "red"
//                             : "gray"
//                         }
//                       >
//                         {sub.status}
//                       </Badge>
//                     ) : (
//                       "—"
//                     )}
//                   </td>
//                   <td className="px-4 py-3 text-muted">
//                     {sub ? dateShort(sub.current_period_end) : "—"}
//                   </td>
//                   <td className="px-4 py-3 text-right">
//                     <Link
//                       to={`/super_admin/companies/${c.id}`}
//                       className="text-sm text-brand hover:underline"
//                     >
//                       Manage
//                     </Link>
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





// src/super_admin/pages/SubscriptionsPage.jsx
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { platformAPI } from "../../services/api";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { dateShort } from "../../lib/format";

const unwrapItems = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  return [];
};

export default function SubscriptionsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["companies-all"],
    queryFn: () =>
      platformAPI.getCompanies({ page: 1, size: 100 }).then((r) => r.data),
  });

  const rows = unwrapItems(data);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Subscriptions</h1>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-[#fafafb] text-muted">
            <tr>
              <th className="px-4 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-left">Plan</th>
              <th className="px-4 py-3 text-left">Seats</th>
              <th className="px-4 py-3 text-left">Add-ons</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Renews</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-muted">
                  Loading subscriptions…
                </td>
              </tr>
            )}
            {!isLoading && rows.length === 0 && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-muted">
                  No subscriptions yet.
                </td>
              </tr>
            )}
            {rows.map((c) => {
              const sub = c.subscription;
              return (
                <tr key={c.id} className="border-t hover:bg-[#fafafb]">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3">{sub?.plan?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-muted">
                    {sub?.billed_seats ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {sub?.selected_services?.length
                      ? sub.selected_services.join(", ")
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    {sub ? (
                      <Badge
                        color={
                          sub.status === "active"
                            ? "green"
                            : sub.status === "trialing"
                            ? "blue"
                            : sub.status === "past_due"
                            ? "red"
                            : "gray"
                        }
                      >
                        {sub.status}
                      </Badge>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {sub ? dateShort(sub.current_period_end) : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/super_admin/companies/${c.id}`}
                      className="text-sm text-brand hover:underline"
                    >
                      Manage
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}