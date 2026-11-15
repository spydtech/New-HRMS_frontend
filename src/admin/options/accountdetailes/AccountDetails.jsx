// import React, { useState } from "react";
// import AccountOverview from "./AccountOverview";
// import BillingHistory from "./BillingHistory";
// import OtherServices from "./OtherServices";
// import SubscriptionHistory from "./SubscriptionHistory";
// import ManageAddons from "./ManageAddons";

// const AccountDetails = () => {
//   const [openTab, setOpenTab] = useState(1);

//   const activeClasses = "decoration-2 text-white";
//   const inactiveClasses = "";

//   return (
//     <div className="w-auto min-h-screen mx-auto  p-4 mt-4 ">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#E65F2B] text-sm lg:text-lg font-medium">
//             Admin / Account Details
//           </span>
//         </div>
//       </div>
//       <div className="px-2 my-5">
//         <ul className="flex bg-white rounded-md">
//           <li
//             onClick={() => setOpenTab(1)}
//             className={`flex-1 flex justify-center items-center h-12 ${
//               openTab === 1
//                 ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252] rounded-l-md"
//                 : ""
//             } ${
//               openTab === 1 ? "-mb-px" : "mr-1"
//             } transition-colors duration-300`}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 1 ? activeClasses : inactiveClasses
//               } text-black font-semibold`}
//             >
//               Account Overview
//             </a>
//           </li>
//           <li
//             onClick={() => setOpenTab(2)}
//             className={`flex-1 flex justify-center items-center h-12 ${
//               openTab === 2
//                 ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                 : ""
//             } ${
//               openTab === 2 ? "-mb-px" : "mr-1"
//             } transition-colors duration-300`}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 2 ? activeClasses : inactiveClasses
//               } text-black font-semibold`}
//             >
//               Billing History
//             </a>
//           </li>
//           <li
//             onClick={() => setOpenTab(3)}
//             className={`flex-1 flex justify-center items-center h-12 ${
//               openTab === 3
//                 ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                 : ""
//             } ${
//               openTab === 3 ? "-mb-px" : "mr-1"
//             } transition-colors duration-300`}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 3 ? activeClasses : inactiveClasses
//               } text-black font-semibold`}
//             >
//               Subscription History
//             </a>
//           </li>
//           <li
//             onClick={() => setOpenTab(4)}
//             className={`flex-1 flex justify-center items-center h-12 ${
//               openTab === 4
//                 ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                 : ""
//             } ${
//               openTab === 4 ? "-mb-px" : "mr-1"
//             } transition-colors duration-300`}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 4 ? activeClasses : inactiveClasses
//               } text-black font-semibold`}
//             >
//               Other Services
//             </a>
//           </li>
//           <li
//             onClick={() => setOpenTab(5)}
//             className={`flex-1 flex justify-center items-center h-12 ${
//               openTab === 5
//                 ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252] rounded-r-md"
//                 : ""
//             } ${
//               openTab === 5 ? "-mb-px" : "mr-1"
//             } transition-colors duration-300`}
//           >
//             <a
//               href="#"
//               className={`font-semibold ${
//                 openTab === 5 ? activeClasses : inactiveClasses
//               } text-black font-semibold`}
//             >
//               Manage Addons
//             </a>
//           </li>
//         </ul>
//         <div className="w-full">
//           <div style={{ display: openTab === 1 ? "block" : "none" }}>
//             <AccountOverview />
//           </div>
//           <div style={{ display: openTab === 2 ? "block" : "none" }}>
//             <BillingHistory />
//           </div>
//           <div style={{ display: openTab === 3 ? "block" : "none" }}>
//             <SubscriptionHistory />
//           </div>
//           <div style={{ display: openTab === 4 ? "block" : "none" }}>
//             <OtherServices />
//           </div>
//           <div style={{ display: openTab === 5 ? "block" : "none" }}>
//             <ManageAddons />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AccountDetails;







// // src/admin/options/accountdetailes/AccountDetails.jsx
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import AccountOverview from "./AccountOverview";
// import BillingHistory from "./BillingHistory";
// import OtherServices from "./OtherServices";
// import SubscriptionHistory from "./SubscriptionHistory";
// import ManageAddons from "./ManageAddons";

// const TABS = [
//   { value: 1, label: "Account Overview", Component: AccountOverview },
//   { value: 2, label: "Billing History", Component: BillingHistory },
//   { value: 3, label: "Subscription History", Component: SubscriptionHistory },
//   { value: 4, label: "Other Services", Component: OtherServices },
//   { value: 5, label: "Manage Addons", Component: ManageAddons },
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const AccountDetails = () => {
//   const [openTab, setOpenTab] = useState(1);
//   const [indicator, setIndicator] = useState({ left: 0, width: 0 });
//   const navRef = useRef(null);

//   const active = useMemo(
//     () => TABS.find((t) => t.value === openTab) ?? TABS[0],
//     [openTab]
//   );
//   const ActiveComponent = active.Component;

//   const moveTo = (el) => {
//     if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
//   };

//   useEffect(() => {
//     const el = navRef.current?.querySelector(`[data-value="${openTab}"]`);
//     moveTo(el);
//   }, [openTab]);

//   const handleEnter = (e) => moveTo(e.currentTarget);
//   const handleLeave = () => {
//     const el = navRef.current?.querySelector(`[data-value="${openTab}"]`);
//     moveTo(el);
//   };

//   return (
//     <div className="w-full">
//       {/* Header */}
//       <div className="mb-4">
//         <nav
//           aria-label="Breadcrumb"
//           className="flex items-center gap-1.5 text-xs font-medium text-slate-400"
//         >
//           <span>Admin</span>
//           <span className="text-slate-300">/</span>
//           <span className="font-semibold text-[var(--primary)]">
//             Account Details
//           </span>
//         </nav>
//         <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
//           Account Details
//         </h1>
//         <p className="mt-0.5 text-[13px] text-slate-500">
//           Review your subscription, billing, services and add-ons.
//         </p>
//       </div>

//       {/* Tabs */}
//       <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//         <div
//           ref={navRef}
//           role="tablist"
//           aria-label="Account sections"
//           onMouseLeave={handleLeave}
//           className="relative flex items-center gap-1 overflow-x-auto px-3 pt-2 scrollbar-thin"
//         >
//           {TABS.map((tab) => {
//             const isActive = tab.value === openTab;
//             return (
//               <button
//                 key={tab.value}
//                 role="tab"
//                 data-value={tab.value}
//                 aria-selected={isActive}
//                 onClick={() => setOpenTab(tab.value)}
//                 onMouseEnter={handleEnter}
//                 onFocus={handleEnter}
//                 className={`relative shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none ${
//                   isActive ? "" : "text-slate-500 hover:text-slate-800"
//                 }`}
//                 style={isActive ? { color: T.primary } : undefined}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}
//           <span
//             aria-hidden="true"
//             className="pointer-events-none absolute bottom-0 h-[2.5px] rounded-full transition-all duration-300 ease-out"
//             style={{
//               left: indicator.left + 6,
//               width: Math.max(indicator.width - 12, 0),
//               background: T.gradient,
//               opacity: indicator.width ? 1 : 0,
//             }}
//           />
//         </div>
//       </div>

//       {/* Content */}
//       <div key={openTab} className="mt-4 min-w-0">
//         <ActiveComponent />
//       </div>
//     </div>
//   );
// };

// export default AccountDetails;




// src/admin/options/accountdetailes/AccountDetails.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import AccountOverview from "./AccountOverview";
import BillingHistory from "./BillingHistory";
import OtherServices from "./OtherServices";
import SubscriptionHistory from "./SubscriptionHistory";
import ManageAddons from "./ManageAddons";

const TABS = [
  { value: 1, label: "Overview", Component: AccountOverview },
  { value: 2, label: "Billing", Component: BillingHistory },
  { value: 3, label: "Subscriptions", Component: SubscriptionHistory },
  { value: 4, label: "Services", Component: OtherServices },
  { value: 5, label: "Addons", Component: ManageAddons },
];

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
};

const AccountDetails = () => {
  const [openTab, setOpenTab] = useState(1);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);

  const active = useMemo(
    () => TABS.find((t) => t.value === openTab) ?? TABS[0],
    [openTab]
  );
  const ActiveComponent = active.Component;

  const moveTo = (el) => {
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  };

  useEffect(() => {
    const el = navRef.current?.querySelector(`[data-value="${openTab}"]`);
    moveTo(el);
  }, [openTab]);

  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Admin · Account
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
          Account Details
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Everything about your subscription, billing and services.
        </p>
      </div>

      {/* Segmented pill control */}
      <div
        ref={navRef}
        role="tablist"
        aria-label="Account sections"
        className="relative flex w-full gap-1 overflow-x-auto rounded-full bg-slate-100/80 p-1 ring-1 ring-slate-200/60 scrollbar-thin"
      >
        <span
          aria-hidden="true"
          className="absolute top-1 bottom-1 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_-2px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out"
          style={{ left: pill.left, width: pill.width }}
        />
        {TABS.map((tab) => {
          const isActive = tab.value === openTab;
          return (
            <button
              key={tab.value}
              role="tab"
              data-value={tab.value}
              aria-selected={isActive}
              onClick={() => setOpenTab(tab.value)}
              className={`relative z-10 shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200 focus:outline-none sm:flex-1 ${
                isActive
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div key={openTab} className="min-w-0">
        <ActiveComponent />
      </div>
    </div>
  );
};

export default AccountDetails;