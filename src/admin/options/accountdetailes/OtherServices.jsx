// import React, { useState } from "react";

// const OtherServices = () => {
//   const [modalStatus, setModalStatus] = useState(false);
//   const [modalStatus1, setModalStatus1] = useState(false);
//   const openModal = () => {
//     setModalStatus(true);
//   };
//   const closeModal = () => {
//     setModalStatus(false);
//   };
//   const openModal1 = () => {
//     setModalStatus1(true);
//   };
//   const closeModal1 = () => {
//     setModalStatus1(false);
//   };
//   return (
//     <div className="w-[540px] rounded-2xl h-auto mx-auto bg-[#E65F2B] mt-[40px]">
//       <div className="px-7 py-6 flex flex-col justify-center items-center">
//         <div className="text-white text-lg font-semibold">
//           HRMS Services (Optional)
//         </div>
//         <div className="flex flex-col mt-[30px] mb-[50px] gap-4">
//           <div className="flex gap-x-[80px] text-white items-center">
//             <div>On Boarding Service</div>
//             <button
//               onClick={openModal}
//               className="bg-white text-[#049204] py-2 px-4 rounded-md font-semibold"
//             >
//               Request Service
//             </button>
//           </div>
//           <div className="flex gap-x-[123px] text-white items-center">
//             <div>Payroll Service</div>
//             <button
//               onClick={openModal1}
//               className="bg-white text-[#049204] py-2 px-4 rounded-md font-semibold"
//             >
//               Request Service
//             </button>
//           </div>
//         </div>
//       </div>
//       {modalStatus && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 text-lg font-normal">
//           <div className="w-[600px] h-auto bg-white p-4 rounded-md">
//             <h3 className="text-[#E65F2B] font-semibold text-xl mb-5">
//               Service Request
//             </h3>
//             <div className="flex flex-col gap-6 text-[17px] w-[400px] mx-auto">
//               <div className="flex justify-between">
//                 <div>Service</div>
//                 <div className="mr-[60px]">On Boarding Service</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Name</div>
//                 <input
//                   className="border border-[#E65F2B] rounded-md placeholder:p-2 focus:outline-none px-2 py-1"
//                   placeholder="Enter Name"
//                   type="text"
//                 />
//               </div>
//               <div className="flex justify-between">
//                 <div>Contact Email</div>
//                 <input
//                   className="border border-[#E65F2B] rounded-md placeholder:p-2 focus:outline-none px-2 py-1"
//                   placeholder="Enter Email Address"
//                   type="email"
//                 />
//               </div>
//               <div className="flex justify-between">
//                 <div>Contact Phone</div>
//                 <input
//                   className="border border-[#E65F2B] rounded-md placeholder:p-2 focus:outline-none px-2 py-1"
//                   placeholder="Enter Name"
//                   type="text"
//                 />
//               </div>
//             </div>
//             <div className="flex justify-center items-center mt-9 gap-7 mb-9">
//               <button className="bg-[#E65F2B] text-white font-semibold px-8 rounded-md py-2">
//                 Save
//               </button>
//               <button
//                 onClick={closeModal}
//                 className="border border-t-[#E65F2B] border-b-[#FFC252] border-x-[#E65F2B] text-[#E65F2B] font-semibold px-6 rounded-md py-2"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       {modalStatus1 && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 text-lg font-normal">
//           <div className="w-[600px] h-auto bg-white p-4 rounded-md">
//             <h3 className="text-[#E65F2B] font-semibold text-xl mb-5">
//               Service Request
//             </h3>
//             <div className="flex flex-col gap-6 text-[17px] w-[400px] mx-auto">
//               <div className="flex justify-between">
//                 <div>Service</div>
//                 <div className="mr-[105px]">Payroll Service</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Name</div>
//                 <input
//                   className="border border-[#E65F2B] rounded-md placeholder:p-2 focus:outline-none px-2 py-1"
//                   placeholder="Enter Name"
//                   type="text"
//                 />
//               </div>
//               <div className="flex justify-between">
//                 <div>Contact Email</div>
//                 <input
//                   className="border border-[#E65F2B] rounded-md placeholder:p-2 focus:outline-none px-2 py-1"
//                   placeholder="Enter Email Address"
//                   type="email"
//                 />
//               </div>
//               <div className="flex justify-between">
//                 <div>Contact Phone</div>
//                 <input
//                   className="border border-[#E65F2B] rounded-md placeholder:p-2 focus:outline-none px-2 py-1"
//                   placeholder="Enter Name"
//                   type="text"
//                 />
//               </div>
//             </div>
//             <div className="flex justify-center items-center mt-9 gap-7 mb-9">
//               <button className="bg-[#E65F2B] text-white font-semibold px-8 rounded-md py-2">
//                 Save
//               </button>
//               <button
//                 onClick={closeModal1}
//                 className="border border-t-[#E65F2B] border-b-[#FFC252] border-x-[#E65F2B] text-[#E65F2B] font-semibold px-6 rounded-md py-2"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OtherServices;







// // src/admin/options/accountdetailes/OtherServices.jsx
// import React, { useEffect, useState } from "react";
// import { FiX, FiUserPlus, FiBriefcase } from "react-icons/fi";

// const SERVICES = [
//   {
//     name: "On Boarding Service",
//     description: "Get help setting up your new employees end-to-end.",
//     Icon: FiUserPlus,
//   },
//   {
//     name: "Payroll Service",
//     description: "Outsource payroll processing to our specialist team.",
//     Icon: FiBriefcase,
//   },
// ];

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const OtherServices = () => {
//   const [requestService, setRequestService] = useState(null); // service name | null

//   useEffect(() => {
//     if (!requestService) return;
//     const onKey = (e) => e.key === "Escape" && setRequestService(null);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [requestService]);

//   return (
//     <div className="flex flex-col gap-4">
//       <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
//         <div className="mb-4">
//           <h2 className="text-base font-bold text-slate-900">
//             HRMS Services (Optional)
//           </h2>
//           <p className="text-xs text-slate-500">
//             Request specialised help from our team.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           {SERVICES.map(({ name, description, Icon }) => (
//             <div
//               key={name}
//               className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
//             >
//               <div className="flex items-center gap-2.5">
//                 <span
//                   className="flex h-9 w-9 items-center justify-center rounded-lg"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <Icon className="text-sm" />
//                 </span>
//                 <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
//               </div>
//               <p className="text-xs text-slate-500">{description}</p>
//               <button
//                 type="button"
//                 onClick={() => setRequestService(name)}
//                 className="mt-auto self-start rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                 style={{ background: T.gradient }}
//               >
//                 Request Service
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Request modal */}
//       {requestService && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="service-modal-title"
//           onMouseDown={(e) =>
//             e.target === e.currentTarget && setRequestService(null)
//           }
//         >
//           <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//               <div>
//                 <h3
//                   id="service-modal-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   Service Request
//                 </h3>
//                 <p className="text-xs text-slate-500">{requestService}</p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setRequestService(null)}
//                 aria-label="Close"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>

//             <div className="space-y-3 p-5">
//               <div>
//                 <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter name"
//                   className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>
//               <div>
//                 <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//                   Contact Email
//                 </label>
//                 <input
//                   type="email"
//                   placeholder="Enter email address"
//                   className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>
//               <div>
//                 <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//                   Contact Phone
//                 </label>
//                 <input
//                   type="tel"
//                   placeholder="Enter phone number"
//                   className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                 />
//               </div>
//             </div>

//             <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
//               <button
//                 type="button"
//                 onClick={() => setRequestService(null)}
//                 className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setRequestService(null)}
//                 className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
//                 style={{ background: T.gradient }}
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OtherServices;




// src/admin/options/accountdetailes/OtherServices.jsx
import React, { useEffect, useState } from "react";
import { FiX, FiUserPlus, FiBriefcase } from "react-icons/fi";

const SERVICES = [
  {
    name: "On Boarding Service",
    description: "Get hands-on help setting up new employees end-to-end.",
    Icon: FiUserPlus,
  },
  {
    name: "Payroll Service",
    description: "Outsource payroll processing to our specialist team.",
    Icon: FiBriefcase,
  },
];

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const OtherServices = () => {
  const [requestService, setRequestService] = useState(null);

  useEffect(() => {
    if (!requestService) return;
    const onKey = (e) => e.key === "Escape" && setRequestService(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [requestService]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[15px] font-bold text-slate-900">
          HRMS Services <span className="text-slate-400">(optional)</span>
        </h2>
        <p className="text-xs text-slate-500">
          Request specialised help from our team.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SERVICES.map(({ name, description, Icon }) => (
          <div
            key={name}
            className="group flex flex-col rounded-2xl bg-white p-5 ring-1 ring-slate-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <Icon className="text-lg" />
              </span>
              <h3 className="text-[15px] font-bold tracking-tight text-slate-900">
                {name}
              </h3>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-600">
              {description}
            </p>
            <button
              type="button"
              onClick={() => setRequestService(name)}
              className="mt-5 self-start rounded-full px-4 py-2 text-[12.5px] font-semibold text-white transition-all hover:brightness-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
              style={{ background: T.gradient }}
            >
              Request Service
            </button>
          </div>
        ))}
      </div>

      {requestService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setRequestService(null)
          }
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h3
                  id="service-modal-title"
                  className="text-base font-bold text-slate-900"
                >
                  Service Request
                </h3>
                <p className="text-xs text-slate-500">{requestService}</p>
              </div>
              <button
                type="button"
                onClick={() => setRequestService(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <FiX size={16} />
              </button>
            </div>

            <div className="space-y-3 p-5">
              {[
                { label: "Name", type: "text", placeholder: "Enter name" },
                {
                  label: "Contact Email",
                  type: "email",
                  placeholder: "Enter email address",
                },
                {
                  label: "Contact Phone",
                  type: "tel",
                  placeholder: "Enter phone number",
                },
              ].map((f) => (
                <div key={f.label}>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setRequestService(null)}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setRequestService(null)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                style={{ background: T.gradient }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OtherServices;