// import { useQuery } from "@tanstack/react-query";
// import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
// import { platformAPI } from "../../services/api";
// import { Card } from "../ui/Card";
// import { money } from "../../lib/format";

// export default function DashboardPage() {
//   const { data, isLoading } = useQuery({
//     queryKey: ["stats"],
//     queryFn: () => platformAPI.getStats().then((res) => res.data),
//     refetchInterval: 60_000,
//   });
//   const s = data?.data;

//   const cards = [
//     { label: "Total Companies", value: s?.total_companies ?? 0 },
//     { label: "Active", value: s?.active_companies ?? 0 },
//     { label: "Trialing", value: s?.trialing ?? 0 },
//     { label: "Past Due", value: s?.past_due ?? 0 },
//     { label: "MRR", value: money(s?.mrr ?? 0) },
//     { label: "ARR", value: money(s?.arr ?? 0) },
//     { label: "Outstanding", value: money(s?.outstanding ?? 0) },
//     { label: "Collected", value: money(s?.total_paid ?? 0) },
//   ];
//   const chart = [
//     { name: "MRR", value: s?.mrr ?? 0 }, { name: "Invoiced", value: s?.total_invoiced ?? 0 },
//     { name: "Collected", value: s?.total_paid ?? 0 }, { name: "Outstanding", value: s?.outstanding ?? 0 },
//   ];

//   return (
//     <div className="space-y-6">
//       <h1 className="text-2xl font-semibold">Platform overview</h1>
//       <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//         {cards.map((c) => (
//           <Card key={c.label} className="p-5">
//             <div className="text-xs uppercase tracking-wide text-muted">{c.label}</div>
//             <div className="mt-1 text-2xl font-semibold">{isLoading ? "—" : c.value}</div>
//           </Card>
//         ))}
//       </div>
//       <Card className="p-5">
//         <div className="mb-3 text-sm font-medium">Revenue snapshot</div>
//         <div className="h-64">
//           <ResponsiveContainer>
//             <BarChart data={chart}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
//               <XAxis dataKey="name" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} />
//               <Tooltip formatter={(v) => money(v)} /><Bar dataKey="value" fill="#3186ff" radius={[6, 6, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </Card>
//     </div>
//   );
// }


// src/super_admin/pages/DashboardPage.jsx
import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { platformAPI } from "../../services/api";
import { Card } from "../ui/Card";
import { money } from "../../lib/format";

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["stats"],
    queryFn: () => platformAPI.getStats().then((res) => res.data),
    refetchInterval: 60_000,
  });

  // ✅ Backend returns { companies: {total, active}, subscriptions: {active} }
  const s = data?.data ?? data ?? {};
  const companies = s.companies || {};
  const subscriptions = s.subscriptions || {};

  const cards = [
    { label: "Total Companies",       value: companies.total     ?? 0 },
    { label: "Active Companies",      value: companies.active    ?? 0 },
    { label: "Active Subscriptions",  value: subscriptions.active ?? 0 },
    { label: "MRR",                   value: money(0) },
    { label: "ARR",                   value: money(0) },
    { label: "Outstanding",           value: money(0) },
    { label: "Collected",             value: money(0) },
  ];

  const chart = [
    { name: "MRR",         value: 0 },
    { name: "Invoiced",    value: 0 },
    { name: "Collected",   value: 0 },
    { name: "Outstanding", value: 0 },
  ];

  if (isError) {
    return (
      <div className="p-8 text-center text-red-500">
        Failed to load dashboard:{" "}
        {error?.response?.data?.detail || error?.message || "Unknown error"}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Platform overview</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-5">
            <div className="text-xs uppercase tracking-wide text-muted">
              {c.label}
            </div>
            <div className="mt-1 text-2xl font-semibold">
              {isLoading ? "—" : c.value}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <div className="mb-3 text-sm font-medium">Revenue snapshot</div>
        <div className="h-64">
          <ResponsiveContainer>
            <BarChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => money(v)} />
              <Bar dataKey="value" fill="#3186ff" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}