// import React from "react";
// import { LiaInfoCircleSolid } from "react-icons/lia";

// const data = [
//   {
//     Price: "15.00",
//     Total: "Free",
//     Total_Sub: 1,
//     Used: 1,
//     Available: 9,
//     Addons: 0,
//   },
// ];
// const AccountOverview = () => {
//   return (
//     <div className="mt-7">
//       <div className="bg-white w-auto mx-auto rounded-md shadow-xl">
//         <h2 className="flex justify-between items-center px-[40px] pt-5 pb-8 text-[#E65F2B] font-semibold text-[18px]">
//           Subscription Details
//         </h2>
//         {data.map((newdata, index) => (
//           <div>
//             <div className="flex justify-between items-center px-[40px] border-b py-5 text-[#E65F2B] font-semibold border-[#E65F2B]">
//               <div>Price Per Employee</div>
//               <div>&#8377;{newdata.Price}</div>
//             </div>
//             <div className="flex justify-between items-center px-[40px] border-b py-5 text-[#E65F2B] font-semibold border-[#E65F2B]">
//               <div>Total Subscription Amount (GST Extra)</div>
//               <div>{newdata.Total}</div>
//             </div>
//             <div className="flex justify-between items-center px-[40px] border-b py-5 text-[#E65F2B] font-semibold border-[#E65F2B]">
//               <div>Employees (Total Subscribed)</div>
//               <div>{newdata.Total_Sub}</div>
//             </div>
//             <div className="flex justify-between items-center px-[40px] border-b py-5 text-[#E65F2B] font-semibold border-[#E65F2B]">
//               <div>Employees (Used)</div>
//               <div>{newdata.Used}</div>
//             </div>
//             <div className="flex justify-between items-center px-[40px] border-b py-5 text-[#E65F2B] font-semibold border-[#E65F2B]">
//               <div>Employees (Available)</div>
//               <div>{newdata.Available}</div>
//             </div>
//             <div className="flex justify-between items-center px-[40px] border-b py-5 text-[#E65F2B] font-semibold border-[#E65F2B]">
//               <div>Addons</div>
//               <div>{newdata.Addons}</div>
//             </div>
//             <div className="flex items-center px-[40px] py-6 text-[#E65F2B] font-semibold">
//               <LiaInfoCircleSolid className="text-[30px] mr-1" />
//               <span>Upgrade now to add more employees.</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AccountOverview;





// // src/admin/options/accountdetailes/AccountOverview.jsx
// import React from "react";
// import { LiaInfoCircleSolid } from "react-icons/lia";

// const data = [
//   {
//     Price: "15.00",
//     Total: "Free",
//     Total_Sub: 1,
//     Used: 1,
//     Available: 9,
//     Addons: 0,
//   },
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const Row = ({ label, value, highlight }) => (
//   <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
//     <dt className="text-slate-600">{label}</dt>
//     <dd
//       className={`font-semibold ${
//         highlight ? "text-[var(--primary)]" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </dd>
//   </div>
// );

// const AccountOverview = () => {
//   const row = data[0];
//   const usagePct =
//     row.Total_Sub > 0 ? Math.round((row.Used / row.Total_Sub) * 100) : 0;

//   return (
//     <div className="flex flex-col gap-4">
//       <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//         <div className="border-b border-slate-100 px-5 py-4">
//           <h2 className="text-base font-bold text-slate-900">
//             Subscription Details
//           </h2>
//           <p className="text-xs text-slate-500">
//             Overview of your current plan and usage.
//           </p>
//         </div>

//         {/* Employee usage meter */}
//         <div className="border-b border-slate-100 px-5 py-4">
//           <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
//             <span>Employee usage</span>
//             <span>
//               {row.Used} of {row.Total_Sub} · {row.Available} available
//             </span>
//           </div>
//           <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
//             <div
//               className="h-full rounded-full"
//               style={{ width: `${usagePct}%`, background: T.gradient }}
//             />
//           </div>
//         </div>

//         <dl className="divide-y divide-slate-100">
//           <Row label="Price Per Employee" value={`₹${row.Price}`} />
//           <Row
//             label="Total Subscription Amount (GST Extra)"
//             value={row.Total}
//             highlight
//           />
//           <Row label="Employees (Total Subscribed)" value={row.Total_Sub} />
//           <Row label="Employees (Used)" value={row.Used} />
//           <Row label="Employees (Available)" value={row.Available} />
//           <Row label="Addons" value={row.Addons} />
//         </dl>

//         <div
//           className="flex items-start gap-2.5 px-5 py-3"
//           style={{ backgroundColor: T.primarySoft }}
//         >
//           <LiaInfoCircleSolid
//             className="mt-0.5 text-lg"
//             style={{ color: T.primary }}
//             aria-hidden="true"
//           />
//           <p className="text-xs font-medium" style={{ color: T.primary }}>
//             Upgrade now to add more employees.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AccountOverview;




// // src/admin/options/accountdetailes/AccountOverview.jsx
// import React from "react";
// import { LiaInfoCircleSolid } from "react-icons/lia";
// import { FiTrendingUp } from "react-icons/fi";

// const data = {
//   Price: "15.00",
//   Total: "Free",
//   Total_Sub: 1,
//   Used: 1,
//   Available: 9,
//   Addons: 0,
// };

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const StatCard = ({ label, value, hint, highlight }) => (
//   <div
//     className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 ${
//       highlight
//         ? "text-white shadow-[0_10px_30px_-12px_var(--primary-ring)]"
//         : "bg-white ring-1 ring-slate-200/70 hover:shadow-[0_10px_24px_-16px_rgba(0,0,0,0.15)]"
//     }`}
//     style={highlight ? { background: T.gradient } : undefined}
//   >
//     <p
//       className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
//         highlight ? "text-white/80" : "text-slate-400"
//       }`}
//     >
//       {label}
//     </p>
//     <p
//       className={`mt-2 text-2xl font-bold tracking-tight ${
//         highlight ? "text-white" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </p>
//     {hint && (
//       <p
//         className={`mt-0.5 text-xs ${
//           highlight ? "text-white/75" : "text-slate-500"
//         }`}
//       >
//         {hint}
//       </p>
//     )}
//   </div>
// );

// const Row = ({ label, value, highlight }) => (
//   <div className="flex items-center justify-between gap-4 px-5 py-3.5">
//     <dt className="text-[13px] text-slate-600">{label}</dt>
//     <dd
//       className={`text-[13px] font-semibold ${
//         highlight ? "text-[var(--primary)]" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </dd>
//   </div>
// );

// const AccountOverview = () => {
//   const d = data;
//   const usagePct = d.Total_Sub > 0 ? Math.round((d.Used / d.Total_Sub) * 100) : 0;

//   return (
//     <div className="space-y-4">
//       {/* Bento stats */}
//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//         <StatCard label="Price / emp" value={`₹${d.Price}`} hint="per month" />
//         <StatCard label="Total amount" value={d.Total} hint="GST extra" highlight />
//         <StatCard label="Subscribed" value={d.Total_Sub} hint="seats" />
//         <StatCard label="Available" value={d.Available} hint="seats left" />
//       </div>

//       {/* Usage + details card */}
//       <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
//         {/* Usage meter */}
//         <div className="border-b border-slate-100 px-5 py-4">
//           <div className="mb-2 flex items-center justify-between">
//             <div className="flex items-center gap-1.5">
//               <FiTrendingUp className="text-sm" style={{ color: T.primary }} />
//               <span className="text-[13px] font-semibold text-slate-900">
//                 Seat usage
//               </span>
//             </div>
//             <span className="text-[11px] font-medium text-slate-500">
//               {d.Used} of {d.Total_Sub} used · {d.Available} available
//             </span>
//           </div>
//           <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
//             <div
//               className="h-full rounded-full transition-all duration-500"
//               style={{ width: `${usagePct}%`, background: T.gradient }}
//             />
//           </div>
//         </div>

//         {/* Details list */}
//         <dl className="divide-y divide-slate-100">
//           <Row label="Price per employee" value={`₹${d.Price}`} />
//           <Row label="Total subscription amount (GST extra)" value={d.Total} highlight />
//           <Row label="Employees · total subscribed" value={d.Total_Sub} />
//           <Row label="Employees · used" value={d.Used} />
//           <Row label="Employees · available" value={d.Available} />
//           <Row label="Addons" value={d.Addons} />
//         </dl>

//         {/* Upgrade banner */}
//         <div
//           className="flex items-start gap-2.5 px-5 py-3.5"
//           style={{ backgroundColor: T.primarySoft }}
//         >
//           <LiaInfoCircleSolid
//             className="mt-0.5 shrink-0 text-base"
//             style={{ color: T.primary }}
//             aria-hidden="true"
//           />
//           <p className="text-[12.5px] font-medium" style={{ color: T.primary }}>
//             Upgrade now to add more employees.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AccountOverview;






// // src/admin/options/accountdetailes/AccountOverview.jsx
// import React, { useEffect, useState } from "react";
// import { LiaInfoCircleSolid } from "react-icons/lia";
// import { FiTrendingUp } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { companyInfoAPI, platformAPI } from "../../../services/api";
// import PaymentButton from "./PaymentButton";

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const StatCard = ({ label, value, hint, highlight }) => (
//   <div
//     className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 ${
//       highlight
//         ? "text-white shadow-[0_10px_30px_-12px_var(--primary-ring)]"
//         : "bg-white ring-1 ring-slate-200/70 hover:shadow-[0_10px_24px_-16px_rgba(0,0,0,0.15)]"
//     }`}
//     style={highlight ? { background: T.gradient } : undefined}
//   >
//     <p
//       className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
//         highlight ? "text-white/80" : "text-slate-400"
//       }`}
//     >
//       {label}
//     </p>
//     <p
//       className={`mt-2 text-2xl font-bold tracking-tight ${
//         highlight ? "text-white" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </p>
//     {hint && (
//       <p
//         className={`mt-0.5 text-xs ${
//           highlight ? "text-white/75" : "text-slate-500"
//         }`}
//       >
//         {hint}
//       </p>
//     )}
//   </div>
// );

// const Row = ({ label, value, highlight }) => (
//   <div className="flex items-center justify-between gap-4 px-5 py-3.5">
//     <dt className="text-[13px] text-slate-600">{label}</dt>
//     <dd
//       className={`text-[13px] font-semibold ${
//         highlight ? "text-[var(--primary)]" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </dd>
//   </div>
// );

// const formatDate = (d) => {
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

// const AccountOverview = () => {
//   const [companyInfo, setCompanyInfo] = useState(null);
//   const [plans, setPlans] = useState([]);
//   const [subscription, setSubscription] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadData = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const [infoRes, plansRes, subRes] = await Promise.all([
//         companyInfoAPI.get(),
//         platformAPI.getPlans(),
//         platformAPI.getMySubscription().catch(() => ({ data: { data: null } })),
//       ]);

//       setCompanyInfo(infoRes.data);

//       // ✅ Handle both { items: [] } and [] shapes
//       const plansPayload = plansRes.data;
//       setPlans(
//         Array.isArray(plansPayload)
//           ? plansPayload
//           : plansPayload?.items || plansPayload?.data?.items || []
//       );

//       setSubscription(subRes.data?.data ?? null);
//     } catch (err) {
//       const msg =
//         err?.response?.data?.detail ||
//         err?.message ||
//         "Failed to load account data.";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="p-8 text-center text-slate-500">
//         Loading account details...
//       </div>
//     );
//   }

//   const plan = subscription?.plan || null;
//   const maxEmployees = plan?.max_employees ?? 0;
//   const pricePerEmp = plan?.price ?? 0;
//   const seatsUsed = companyInfo?.employee_count ?? 0;
//   const seatsAvailable = Math.max(maxEmployees - seatsUsed, 0);

//   const display = {
//     Price: pricePerEmp ? Number(pricePerEmp).toLocaleString() : "—",
//     Total: plan ? `₹${Number(plan.price).toLocaleString()}` : "Free",
//     Total_Sub: maxEmployees,
//     Used: seatsUsed,
//     Available: seatsAvailable,
//     Addons: 0,
//     PlanName: plan?.name || "No active plan",
//     Status: subscription?.status || "—",
//     PeriodEnd: formatDate(subscription?.current_period_end),
//     TrialEnd: formatDate(subscription?.trial_ends_at),
//   };

//   const usagePct =
//     display.Total_Sub > 0
//       ? Math.min(Math.round((display.Used / display.Total_Sub) * 100), 100)
//       : 0;

//   return (
//     <div className="space-y-4">
//       {error && (
//         <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
//           {error}
//         </div>
//       )}

//       {/* Bento stats */}
//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//         <StatCard label="Price / emp" value={`₹${display.Price}`} hint="per month" />
//         <StatCard
//           label="Total amount"
//           value={display.Total}
//           hint="GST extra"
//           highlight
//         />
//         <StatCard label="Subscribed" value={display.Total_Sub} hint="seats" />
//         <StatCard label="Available" value={display.Available} hint="seats left" />
//       </div>

//       {/* Usage + details card */}
//       <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
//         <div className="border-b border-slate-100 px-5 py-4">
//           <div className="mb-2 flex items-center justify-between">
//             <div className="flex items-center gap-1.5">
//               <FiTrendingUp className="text-sm" style={{ color: T.primary }} />
//               <span className="text-[13px] font-semibold text-slate-900">
//                 Seat usage
//               </span>
//             </div>
//             <span className="text-[11px] font-medium text-slate-500">
//               {display.Used} of {display.Total_Sub} used · {display.Available} available
//             </span>
//           </div>
//           <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
//             <div
//               className="h-full rounded-full transition-all duration-500"
//               style={{ width: `${usagePct}%`, background: T.gradient }}
//             />
//           </div>
//         </div>

//         <dl className="divide-y divide-slate-100">
//           <Row label="Company Name" value={companyInfo?.name || "—"} />
//           <Row label="Billing Email" value={companyInfo?.billing_email || "—"} />
//           <Row label="Current plan" value={display.PlanName} />
//           <Row
//             label="Plan status"
//             value={
//               <span
//                 className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
//                   display.Status === "active"
//                     ? "bg-emerald-50 text-emerald-700"
//                     : display.Status === "trialing"
//                     ? "bg-blue-50 text-blue-700"
//                     : "bg-slate-100 text-slate-600"
//                 }`}
//               >
//                 {display.Status}
//               </span>
//             }
//           />
//           <Row label="Renews on" value={display.PeriodEnd} />
//           <Row label="Trial ends" value={display.TrialEnd} />
//           <Row label="Price per employee" value={`₹${display.Price}`} />
//           <Row
//             label="Total subscription amount (GST extra)"
//             value={display.Total}
//             highlight
//           />
//           <Row label="Employees · total subscribed" value={display.Total_Sub} />
//           <Row label="Employees · used" value={display.Used} />
//           <Row label="Employees · available" value={display.Available} />
//           <Row label="Addons" value={display.Addons} />
//         </dl>

//         {/* Upgrade section */}
//         <div className="border-t border-slate-100 bg-slate-50/50 p-5">
//           <h3 className="mb-4 text-sm font-bold text-slate-800">
//             {subscription ? "Change or upgrade your plan" : "Choose a plan"}
//           </h3>
//           <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//             {plans.map((planItem) => {
//               const isCurrent = subscription?.plan_id === planItem.id;
//               return (
//                 <div
//                   key={planItem.id}
//                   className={`flex flex-col justify-between rounded-xl border bg-white p-4 shadow-sm ${
//                     isCurrent
//                       ? "border-[var(--primary)] ring-1 ring-[var(--primary-ring)]"
//                       : "border-slate-200"
//                   }`}
//                 >
//                   <div>
//                     <div className="flex items-center justify-between">
//                       <h4 className="font-bold text-slate-900">{planItem.name}</h4>
//                       {isCurrent && (
//                         <span className="rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--primary)]">
//                           Current
//                         </span>
//                       )}
//                     </div>
//                     <p className="mt-1 text-lg font-bold text-primary">
//                       ₹{Number(planItem.price).toLocaleString()}
//                       <span className="text-xs font-normal text-slate-500">
//                         /{planItem.interval || "month"}
//                       </span>
//                     </p>
//                     <p className="mt-1 text-xs text-slate-500">
//                       Up to {planItem.max_employees} employees
//                     </p>
//                     {planItem.trial_days > 0 && (
//                       <p className="mt-1 text-xs text-slate-500">
//                         {planItem.trial_days}-day trial available
//                       </p>
//                     )}
//                   </div>
//                   <PaymentButton
//                     planId={planItem.id}
//                     planName={planItem.name}
//                     amount={planItem.price}
//                     onSuccess={loadData}
//                   />
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         <div
//           className="flex items-start gap-2.5 px-5 py-3.5"
//           style={{ backgroundColor: T.primarySoft }}
//         >
//           <LiaInfoCircleSolid
//             className="mt-0.5 shrink-0 text-base"
//             style={{ color: T.primary }}
//             aria-hidden="true"
//           />
//           <p
//             className="text-[12.5px] font-medium"
//             style={{ color: T.primary }}
//           >
//             {subscription?.status === "trialing"
//               ? "Your trial is active. Pay now to keep access after the trial ends."
//               : "Upgrade now to add more employees."}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AccountOverview;





// // src/admin/options/accountdetailes/AccountOverview.jsx
// import React, { useEffect, useState } from "react";
// import { FiTrendingUp, FiUsers, FiCreditCard } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { companyInfoAPI, platformAPI } from "../../../services/api";

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const StatCard = ({ label, value, hint, highlight }) => (
//   <div
//     className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 ${
//       highlight
//         ? "text-white shadow-[0_10px_30px_-12px_var(--primary-ring)]"
//         : "bg-white ring-1 ring-slate-200/70 hover:shadow-[0_10px_24px_-16px_rgba(0,0,0,0.15)]"
//     }`}
//     style={highlight ? { background: T.gradient } : undefined}
//   >
//     <p
//       className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
//         highlight ? "text-white/80" : "text-slate-400"
//       }`}
//     >
//       {label}
//     </p>
//     <p
//       className={`mt-2 text-2xl font-bold tracking-tight ${
//         highlight ? "text-white" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </p>
//     {hint && (
//       <p className={`mt-0.5 text-xs ${highlight ? "text-white/75" : "text-slate-500"}`}>
//         {hint}
//       </p>
//     )}
//   </div>
// );

// const Row = ({ label, value, highlight }) => (
//   <div className="flex items-center justify-between gap-4 px-5 py-3.5">
//     <dt className="text-[13px] text-slate-600">{label}</dt>
//     <dd
//       className={`text-[13px] font-semibold ${
//         highlight ? "text-[var(--primary)]" : "text-slate-900"
//       }`}
//     >
//       {value}
//     </dd>
//   </div>
// );

// const formatDate = (d) => {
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

// const AccountOverview = () => {
//   const [companyInfo, setCompanyInfo] = useState(null);
//   const [subscription, setSubscription] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadData = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const [infoRes, subRes] = await Promise.all([
//         companyInfoAPI.get(),
//         platformAPI.getMySubscription().catch(() => ({ data: { data: null } })),
//       ]);
//       setCompanyInfo(infoRes.data);
//       setSubscription(subRes.data?.data ?? null);
//     } catch (err) {
//       const msg =
//         err?.response?.data?.detail ||
//         err?.message ||
//         "Failed to load account data.";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="p-8 text-center text-slate-500">Loading account details…</div>
//     );
//   }

//   const plan = subscription?.plan || null;
//   const billedSeats = subscription?.billed_seats ?? 0;
//   const perUser = plan?.per_employee_price ?? 0;
//   const totalMonthly = Number(perUser) * Number(billedSeats || 0);

//   const display = {
//     PlanName: plan?.name || "No active plan",
//     Status: subscription?.status || "—",
//     PerUser: perUser ? `₹${Number(perUser).toLocaleString()}` : "—",
//     Total: totalMonthly ? `₹${totalMonthly.toLocaleString()}` : "Free",
//     Seats: billedSeats,
//     Services: subscription?.selected_services?.length
//       ? subscription.selected_services.join(", ")
//       : "None",
//     PeriodEnd: formatDate(subscription?.current_period_end),
//     PeriodStart: formatDate(subscription?.current_period_start),
//   };

//   return (
//     <div className="space-y-4">
//       {error && (
//         <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
//           {error}
//         </div>
//       )}

//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//         <StatCard
//           label="Price / user"
//           value={display.PerUser}
//           hint="per month"
//         />
//         <StatCard
//           label="Monthly total"
//           value={display.Total}
//           hint={`${display.Seats} seats`}
//           highlight
//         />
//         <StatCard label="Billed seats" value={display.Seats} hint="employees" />
//         <StatCard
//           label="Plan"
//           value={display.PlanName}
//           hint={display.Status}
//         />
//       </div>

//       <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
//         <div className="border-b border-slate-100 px-5 py-4">
//           <div className="flex items-center gap-1.5">
//             <FiCreditCard className="text-sm" style={{ color: T.primary }} />
//             <span className="text-[13px] font-semibold text-slate-900">
//               Subscription details
//             </span>
//           </div>
//         </div>

//         <dl className="divide-y divide-slate-100">
//           <Row label="Company Name" value={companyInfo?.name || "—"} />
//           <Row label="Billing Email" value={companyInfo?.billing_email || "—"} />
//           <Row label="Billing Phone" value={companyInfo?.billing_phone || "—"} />
//           <Row label="Plan" value={display.PlanName} highlight />
//           <Row label="Status" value={display.Status} />
//           <Row label="Billed seats" value={display.Seats} />
//           <Row label="Price / user" value={display.PerUser} highlight />
//           <Row label="Monthly total" value={display.Total} highlight />
//           <Row label="Services" value={display.Services} />
//           <Row label="Period start" value={display.PeriodStart} />
//           <Row label="Period end" value={display.PeriodEnd} />
//         </dl>
//       </div>
//     </div>
//   );
// };

// export default AccountOverview;






// src/admin/options/accountdetailes/AccountOverview.jsx
import React, { useEffect, useState } from "react";
import { FiTrendingUp, FiUsers, FiCreditCard } from "react-icons/fi";
import { toast } from "react-toastify";
import { billingAPI, paymentsAPI, platformAPI } from "../../../services/api";
import { openRazorpayCheckout } from "../../../lib/razorpay";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient: "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const StatCard = ({ label, value, hint, highlight }) => (
  <div
    className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 ${
      highlight ? "text-white shadow-[0_10px_30px_-12px_var(--primary-ring)]" : "bg-white ring-1 ring-slate-200/70 hover:shadow-[0_10px_24px_-16px_rgba(0,0,0,0.15)]"
    }`}
    style={highlight ? { background: T.gradient } : undefined}
  >
    <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${highlight ? "text-white/80" : "text-slate-400"}`}>{label}</p>
    <p className={`mt-2 text-2xl font-bold tracking-tight ${highlight ? "text-white" : "text-slate-900"}`}>{value}</p>
    {hint && <p className={`mt-0.5 text-xs ${highlight ? "text-white/75" : "text-slate-500"}`}>{hint}</p>}
  </div>
);

const Row = ({ label, value, highlight }) => (
  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
    <dt className="text-[13px] text-slate-600">{label}</dt>
    <dd className={`text-[13px] font-semibold ${highlight ? "text-[var(--primary)]" : "text-slate-900"}`}>{value}</dd>
  </div>
);

const formatDate = (d) => {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString(undefined, {
      year: "numeric", month: "short", day: "numeric",
    });
  } catch { return "—"; }
};

const formatCurrency = (amount, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const AccountOverview = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [payingInvoiceId, setPayingInvoiceId] = useState(null);
  const [renewing, setRenewing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [subRes, invoiceRes] = await Promise.all([
        platformAPI.getMySubscription().catch(() => ({
          data: { data: null, company: null },
        })),
        billingAPI.invoices(),
      ]);
      setCompanyInfo(subRes.data?.company ?? null);
      setSubscription(subRes.data?.data ?? null);
      setInvoices(invoiceRes.data?.items ?? []);
    } catch (err) {
      const msg = err?.response?.data?.detail || err?.message || "Failed to load account data.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading account details…</div>;
  }

  const plan = subscription?.plan || null;
  const billedSeats = subscription?.billed_seats ?? 0;
  const activeSeats = subscription?.active_employee_count ?? billedSeats;
  const perUser = plan?.per_user_pricing ? Number(plan.per_employee_price || 0) : 0;
  const includedEmployees = Number(plan?.included_employees || 0);
  const billableSeats = plan?.per_user_pricing
    ? Math.max(0, Number(activeSeats) - includedEmployees)
    : 0;
  const basePrice = Number(plan?.price || 0);
  const serviceTotal = (subscription?.selected_services || []).reduce(
    (total, service) =>
      total + Number(plan?.service_prices?.[service] || 0),
    0
  );
  const interval = plan?.interval || "monthly";
  const cycleTotal =
    basePrice + perUser * billableSeats + serviceTotal;
  const currency = plan?.currency || "INR";

  const display = {
    PlanName: plan?.name || "No active plan",
    Status: subscription?.status || "—",
    PerUser: plan?.per_user_pricing
      ? formatCurrency(perUser, currency)
      : formatCurrency(basePrice, currency),
    Total: formatCurrency(cycleTotal, currency),
    Interval: interval,
    Seats: activeSeats,
    BilledSeats: billedSeats,
    Services: subscription?.selected_services?.length ? subscription.selected_services.join(", ") : "None",
    PeriodEnd: formatDate(subscription?.current_period_end),
    PeriodStart: formatDate(subscription?.current_period_start),
    NextRenewal: formatDate(subscription?.next_renewal_at),
    AutoRenew: subscription?.auto_renew ? "On" : "Off",
  };

  const outstandingInvoice = invoices
    .filter((invoice) =>
      !["paid", "void"].includes(String(invoice.status).toLowerCase())
      && Number(invoice.balance) > 0
    )
    .sort((a, b) => {
      if (!a.due_at) return 1;
      if (!b.due_at) return -1;
      return new Date(a.due_at) - new Date(b.due_at);
    })[0];

  const handlePayInvoice = async (invoice) => {
    setPayingInvoiceId(invoice.id);
    try {
      const { data } = await billingAPI.createOrder(invoice.id);
      await openRazorpayCheckout({
        keyId: data.key_id,
        orderId: data.order_id,
        amount: data.amount,
        currency: data.currency,
        name: "HRMS Subscription",
        description: `Payment for invoice ${invoice.number}`,
        onSuccess: async (response) => {
          try {
            await billingAPI.verify({
              invoice_id: invoice.id,
              ...response,
            });
            toast.success("Invoice paid successfully.");
            await loadData();
          } catch (err) {
            toast.error(err?.response?.data?.detail || "Payment verification failed.");
          } finally {
            setPayingInvoiceId(null);
          }
        },
        onFailure: (err) => {
          if (err?.message !== "Checkout closed") {
            toast.error(err?.message || "Payment failed.");
          }
          setPayingInvoiceId(null);
        },
      });
    } catch (err) {
      toast.error(err?.response?.data?.detail || err?.message || "Unable to start payment.");
      setPayingInvoiceId(null);
    }
  };

  const handleRenew = async () => {
    setRenewing(true);
    try {
      const { data } = await paymentsAPI.renew();
      await openRazorpayCheckout({
        keyId: data.key_id,
        orderId: data.order_id,
        amount: data.amount,
        currency: data.currency,
        name: "HRMS Subscription",
        description: "Renewal",
        onSuccess: async (response) => {
          try {
            const verified = await paymentsAPI.verify(response);
            toast.success("Subscription renewed!");
            if (verified.data.invoice_email && !verified.data.invoice_email.sent) {
              toast.warn(`${verified.data.invoice_email.reason}. You can resend it from Billing History.`);
            }
            await loadData();
          } catch (err) {
            toast.error(err?.response?.data?.detail || err?.message || "Renewal verification failed.");
          } finally {
            setRenewing(false);
          }
        },
        onFailure: (err) => {
          if (err?.message !== "Checkout closed") {
            toast.error(err?.message || "Renewal payment failed.");
          }
          setRenewing(false);
        },
      });
    } catch (err) {
      toast.error(err?.response?.data?.detail || err?.message || "Renewal failed.");
      setRenewing(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>
      )}

      {companyInfo && !companyInfo.is_active && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          This company is suspended. Pay the outstanding invoice below to restore access.
        </div>
      )}

      {outstandingInvoice && (
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Outstanding invoice {outstandingInvoice.number}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Balance due: {formatCurrency(outstandingInvoice.balance, outstandingInvoice.currency)}
              {outstandingInvoice.due_at ? ` · Due ${formatDate(outstandingInvoice.due_at)}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handlePayInvoice(outstandingInvoice)}
            disabled={payingInvoiceId === outstandingInvoice.id}
            className="shrink-0 rounded-lg px-4 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: T.gradient }}
          >
            {payingInvoiceId === outstandingInvoice.id ? "Opening checkout…" : "Pay invoice"}
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          label={plan?.per_user_pricing ? "Price / employee" : "Plan fee"}
          value={display.PerUser}
          hint={`per ${interval.replace("ly", "")}`}
        />
        <StatCard
          label="Estimated total"
          value={display.Total}
          hint={`${display.Seats} billed seats · per ${interval.replace("ly", "")}`}
          highlight
        />
        <StatCard label="Active employees" value={display.Seats} hint="pricing basis" />
        <StatCard label="Plan" value={display.PlanName} hint={display.Status} />
      </div>

      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-1.5">
            <FiCreditCard className="text-sm" style={{ color: T.primary }} />
            <span className="text-[13px] font-semibold text-slate-900">Subscription details</span>
          </div>
          <button onClick={handleRenew} disabled={renewing} className="rounded-lg px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60" style={{ background: T.gradient }}>
            {renewing ? "Opening checkout…" : "Renew"}
          </button>
        </div>

        <dl className="divide-y divide-slate-100">
          <Row label="Company Name" value={companyInfo?.name || "—"} />
          <Row label="Billing Email" value={companyInfo?.billing_email || "—"} />
          <Row label="Billing Phone" value={companyInfo?.billing_phone || "—"} />
          <Row label="Plan" value={display.PlanName} highlight />
          <Row label="Status" value={display.Status} />
          <Row label="Active employees" value={display.Seats} />
          <Row label="Seats on last invoice" value={display.BilledSeats} />
          <Row
            label={plan?.per_user_pricing ? "Price / employee" : "Base plan price"}
            value={display.PerUser}
          />
          <Row label="Billing interval" value={display.Interval} />
          <Row label={`Estimated total / ${display.Interval}`} value={display.Total} highlight />
          <Row label="Services" value={display.Services} />
          <Row label="Period start" value={display.PeriodStart} />
          <Row label="Period end" value={display.PeriodEnd} />
          <Row label="Next renewal" value={display.NextRenewal} />
          <Row label="Auto-renew" value={display.AutoRenew} />
        </dl>
      </div>
    </div>
  );
};

export default AccountOverview;