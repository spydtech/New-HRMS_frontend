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
import { Link } from "react-router-dom";
import { ArrowUpRight, Building2, CreditCard, Users } from "lucide-react";
import { platformAPI } from "../../services/api";
import { Card } from "../ui/Card";
import { money } from "../../lib/format";

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["stats"],
    queryFn: () => platformAPI.getStats().then((res) => res.data),
    refetchInterval: 60_000,
  });
  const recentCompaniesQuery = useQuery({
    queryKey: ["dashboard-recent-companies"],
    queryFn: () =>
      platformAPI.getCompanies({ page: 1, size: 5 }).then((res) => res.data),
    refetchInterval: 60_000,
  });
  const recentPaymentsQuery = useQuery({
    queryKey: ["dashboard-recent-payments"],
    queryFn: () =>
      platformAPI.getPayments({ limit: 5 }).then(
        (res) => res.data?.data?.items || []
      ),
    refetchInterval: 60_000,
  });

  const s = data?.data ?? data ?? {};
  const companies = s.companies || {};
  const subscriptions = s.subscriptions || {};
  const recentCompanies =
    recentCompaniesQuery.data?.items ||
    recentCompaniesQuery.data?.data?.items ||
    [];
  const recentPayments = recentPaymentsQuery.data || [];

  const cards = [
    { label: "Companies", value: companies.total ?? 0 },
    { label: "Active companies", value: companies.active ?? 0 },
    { label: "Suspended companies", value: s.suspended_companies ?? 0 },
    { label: "Platform users", value: s.users ?? 0 },
    { label: "Active subscriptions", value: subscriptions.active ?? 0 },
    { label: "Trialing", value: subscriptions.trialing ?? 0 },
    { label: "Past due", value: subscriptions.past_due ?? 0 },
    { label: "Monthly revenue", value: money(s.mrr ?? 0) },
    { label: "Annual run rate", value: money(s.arr ?? 0) },
    { label: "Outstanding", value: money(s.outstanding ?? 0) },
    { label: "Collected", value: money(s.total_paid ?? 0) },
  ];

  const chart = [
    { name: "MRR", value: s.mrr ?? 0 },
    { name: "Invoiced", value: s.total_invoiced ?? 0 },
    { name: "Collected", value: s.total_paid ?? 0 },
    { name: "Outstanding", value: s.outstanding ?? 0 },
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
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">Platform overview</h1>
          <p className="mt-1 text-sm text-muted">Monitor companies, subscriptions and platform revenue.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/super_admin/companies" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700"><Building2 size={16} /> Companies</Link>
          <Link to="/super_admin/plans" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white"><CreditCard size={16} /> Manage plans</Link>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-5">
            <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wide text-muted">
              {c.label}<ArrowUpRight size={14} className="text-slate-400" />
            </div>
            <div className="mt-1 text-2xl font-semibold">
              {isLoading ? "—" : c.value}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium"><Users size={16} /> Revenue snapshot</div>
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

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold">Recent companies</h2>
            <Link to="/super_admin/companies" className="text-xs font-medium text-primary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentCompaniesQuery.isLoading ? (
              <p className="p-5 text-sm text-muted">Loading companies…</p>
            ) : recentCompaniesQuery.isError ? (
              <p className="p-5 text-sm text-red-600">Could not load companies.</p>
            ) : recentCompanies.length ? recentCompanies.map((company) => (
              <Link
                key={company.id}
                to={`/super_admin/companies/${company.id}`}
                className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{company.name}</span>
                  <span className="text-xs text-muted">
                    {company.subscription?.plan?.name || "No plan"} · {company.subscription?.status || "unsubscribed"}
                  </span>
                </span>
                <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${
                  company.is_active ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                }`}>
                  {company.is_active ? "Active" : "Suspended"}
                </span>
              </Link>
            )) : (
              <p className="p-5 text-sm text-muted">No companies registered yet.</p>
            )}
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold">Recent payments</h2>
            <Link to="/super_admin/payments" className="text-xs font-medium text-primary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentPaymentsQuery.isLoading ? (
              <p className="p-5 text-sm text-muted">Loading payments…</p>
            ) : recentPaymentsQuery.isError ? (
              <p className="p-5 text-sm text-red-600">Could not load payments.</p>
            ) : recentPayments.length ? recentPayments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{payment.company_name}</span>
                  <span className="text-xs text-muted">
                    {payment.method} · {payment.status}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold">
                  {money(payment.amount, payment.currency)}
                </span>
              </div>
            )) : (
              <p className="p-5 text-sm text-muted">No payments recorded yet.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}