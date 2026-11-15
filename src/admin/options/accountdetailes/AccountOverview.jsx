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




// src/admin/options/accountdetailes/AccountOverview.jsx
import React from "react";
import { LiaInfoCircleSolid } from "react-icons/lia";
import { FiTrendingUp } from "react-icons/fi";

const data = {
  Price: "15.00",
  Total: "Free",
  Total_Sub: 1,
  Used: 1,
  Available: 9,
  Addons: 0,
};

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const StatCard = ({ label, value, hint, highlight }) => (
  <div
    className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5 ${
      highlight
        ? "text-white shadow-[0_10px_30px_-12px_var(--primary-ring)]"
        : "bg-white ring-1 ring-slate-200/70 hover:shadow-[0_10px_24px_-16px_rgba(0,0,0,0.15)]"
    }`}
    style={highlight ? { background: T.gradient } : undefined}
  >
    <p
      className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
        highlight ? "text-white/80" : "text-slate-400"
      }`}
    >
      {label}
    </p>
    <p
      className={`mt-2 text-2xl font-bold tracking-tight ${
        highlight ? "text-white" : "text-slate-900"
      }`}
    >
      {value}
    </p>
    {hint && (
      <p
        className={`mt-0.5 text-xs ${
          highlight ? "text-white/75" : "text-slate-500"
        }`}
      >
        {hint}
      </p>
    )}
  </div>
);

const Row = ({ label, value, highlight }) => (
  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
    <dt className="text-[13px] text-slate-600">{label}</dt>
    <dd
      className={`text-[13px] font-semibold ${
        highlight ? "text-[var(--primary)]" : "text-slate-900"
      }`}
    >
      {value}
    </dd>
  </div>
);

const AccountOverview = () => {
  const d = data;
  const usagePct = d.Total_Sub > 0 ? Math.round((d.Used / d.Total_Sub) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Bento stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Price / emp" value={`₹${d.Price}`} hint="per month" />
        <StatCard label="Total amount" value={d.Total} hint="GST extra" highlight />
        <StatCard label="Subscribed" value={d.Total_Sub} hint="seats" />
        <StatCard label="Available" value={d.Available} hint="seats left" />
      </div>

      {/* Usage + details card */}
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
        {/* Usage meter */}
        <div className="border-b border-slate-100 px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <FiTrendingUp className="text-sm" style={{ color: T.primary }} />
              <span className="text-[13px] font-semibold text-slate-900">
                Seat usage
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              {d.Used} of {d.Total_Sub} used · {d.Available} available
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${usagePct}%`, background: T.gradient }}
            />
          </div>
        </div>

        {/* Details list */}
        <dl className="divide-y divide-slate-100">
          <Row label="Price per employee" value={`₹${d.Price}`} />
          <Row label="Total subscription amount (GST extra)" value={d.Total} highlight />
          <Row label="Employees · total subscribed" value={d.Total_Sub} />
          <Row label="Employees · used" value={d.Used} />
          <Row label="Employees · available" value={d.Available} />
          <Row label="Addons" value={d.Addons} />
        </dl>

        {/* Upgrade banner */}
        <div
          className="flex items-start gap-2.5 px-5 py-3.5"
          style={{ backgroundColor: T.primarySoft }}
        >
          <LiaInfoCircleSolid
            className="mt-0.5 shrink-0 text-base"
            style={{ color: T.primary }}
            aria-hidden="true"
          />
          <p className="text-[12.5px] font-medium" style={{ color: T.primary }}>
            Upgrade now to add more employees.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccountOverview;