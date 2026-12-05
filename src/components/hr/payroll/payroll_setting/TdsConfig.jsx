// import React, { useState } from "react";
// import { LiaQuestionCircle } from "react-icons/lia";

// const TdsConfig = () => {
//   const [selectedOption, setSelectedOption] = useState("monthly");
//   const [preference, setPreference] = useState("1")
//   return (
//     <div className="my-8 max-lg:ml-5">
//       <div className="flex flex-col lg:flex-row lg:ml-[250px] gap-2">
//         <div className="text-[#0098f1] font-semibold flex gap-x-1">
//           <h1 className="mt-2">TDS Calculation</h1>
//           <button className="lg:-mt-16">
//             <LiaQuestionCircle className="text-lg" />
//           </button>
//         </div>
//         <div className="lg:mt-2 max-lg:text-sm">
//           <label className="text-[#0098f1] block font-semibold">
//             <input
//               type="radio"
//               name="tds"
//               className="mr-1"
//               value="monthly"
//               checked={selectedOption === "monthly"}
//               onChange={() => setSelectedOption("monthly")}
//             />
//             Monthly TDS
//           </label>
//           <label className="text-[#0098f1] block font-semibold">
//             <input
//               type="radio"
//               name="tds"
//               className="mr-1"
//               value="yearly"
//               checked={selectedOption === "yearly"}
//               onChange={() => setSelectedOption("yearly")}
//             />
//             Yearly TDS
//           </label>
//           <label className="text-[#0098f1] block font-semibold">
//             <input
//               type="radio"
//               name="tds"
//               className="mr-1"
//               value="estimated"
//               checked={selectedOption === "estimated"}
//               onChange={() => setSelectedOption("estimated")}
//             />
//             Estimated TDS
//           </label>
//           <p className="text-md text-[#0098f1] font-semibold">
//             <a href="#" className="text-[#00C8D4] hover:underline">Click Here</a> to Know More
//           </p>
//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row lg:ml-[180px] gap-2 my-5">
//         <div className="text-[#0098f1] font-semibold flex gap-1 text-nowrap">
//           <h1 className="">Tax Deduction Preference</h1>
//           <button className="lg:-mt-40 xl:-mt-24">
//             <LiaQuestionCircle className="text-lg" />
//           </button>
//         </div>
//         <div className="max-lg:text-sm">
//           <label className="text-[#0098f1] block font-semibold">
//             <input
//               type="radio"
//               name="preference"
//               className="mr-1"
//               value="1"
//               checked={preference === "1"}
//               onChange={() => setPreference("1")}
//             />
//             Deduct Tax in subsequent payrolls of the financial year
//             <p className="ml-5 font-normal">
//               The income tax amount will bw divided equally and deducted <br />
//               every month across the financial year
//             </p>
//           </label>
//           <label className="text-[#0098f1] block font-semibold">
//             <input
//               type="radio"
//               name="prefernce"
//               className="mr-1"
//               value="2"
//               checked={preference === "2"}
//               onChange={() => setPreference("2")}
//             />
//             Deduct tax in the same payroll
//             <p className="ml-5 font-normal">
//               The entire income tax amount will be deducted when it is paid to
//               the employee
//             </p>
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TdsConfig;






// import React, { useEffect, useState } from "react";
// import { LiaQuestionCircle } from "react-icons/lia";
// import { toast } from "react-toastify";
// import { payrollAPI } from "../../../../services/api";

// const TdsConfig = () => {
//   const [selectedOption, setSelectedOption] = useState("Monthly");
//   const [preference, setPreference] = useState("1");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await payrollAPI.getSettings();
//         setSelectedOption(res.data.tds_calculation);
//         setPreference(res.data.tds_preference);
//       } catch { toast.error("Failed to load"); }
//       finally { setLoading(false); }
//     })();
//   }, []);

//   useEffect(() => {
//     if (loading) return;
//     const t = setTimeout(async () => {
//       try { await payrollAPI.updateSettings({ tds_calculation: selectedOption, tds_preference: preference }); }
//       catch { /* silent */ }
//     }, 500);
//     return () => clearTimeout(t);
//   }, [selectedOption, preference, loading]);

//   return (
//     <div className="my-8 max-lg:ml-5">
//       <div className="flex flex-col lg:flex-row lg:ml-[250px] gap-2">
//         <div className="text-[#0098f1] font-semibold flex gap-x-1">
//           <h1 className="mt-2">TDS Calculation</h1>
//           <button className="lg:-mt-16"><LiaQuestionCircle className="text-lg" /></button>
//         </div>
//         <div className="lg:mt-2 max-lg:text-sm">
//           {["Monthly","Yearly","Estimated"].map((o) => (
//             <label key={o} className="text-[#0098f1] block font-semibold">
//               <input type="radio" name="tds" className="mr-1" value={o}
//                 checked={selectedOption === o} onChange={() => setSelectedOption(o)} />
//               {o} TDS
//             </label>
//           ))}
//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row lg:ml-[180px] gap-2 my-5">
//         <div className="text-[#0098f1] font-semibold text-nowrap">
//           <h1>Tax Deduction Preference</h1>
//         </div>
//         <div className="max-lg:text-sm">
//           <label className="text-[#0098f1] block font-semibold">
//             <input type="radio" name="pref" className="mr-1" value="1"
//               checked={preference === "1"} onChange={() => setPreference("1")} />
//             Deduct Tax in subsequent payrolls of the financial year
//           </label>
//           <label className="text-[#0098f1] block font-semibold">
//             <input type="radio" name="pref" className="mr-1" value="2"
//               checked={preference === "2"} onChange={() => setPreference("2")} />
//             Deduct tax in the same payroll
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TdsConfig;





// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { payrollAPI } from "../../../../services/api";

// const TdsConfig = () => {
//   const [selectedOption, setSelectedOption] = useState("Monthly");
//   const [preference, setPreference] = useState("1");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => { (async () => { try { const res = await payrollAPI.getSettings(); setSelectedOption(res.data.tds_calculation); setPreference(res.data.tds_preference); } catch { toast.error("Failed"); } finally { setLoading(false); } })(); }, []);
//   useEffect(() => { if (loading) return; const t = setTimeout(async () => { try { await payrollAPI.updateSettings({ tds_calculation: selectedOption, tds_preference: preference }); } catch { } }, 500); return () => clearTimeout(t); }, [selectedOption, preference, loading]);

//   if (loading) return <div className="p-6 text-center">Loading...</div>;

//   return (
//     <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 max-w-2xl mx-auto space-y-8">
//       <div>
//         <h3 className="font-bold text-slate-800 mb-4">TDS Calculation Method</h3>
//         <div className="flex flex-col sm:flex-row gap-4">
//           {["Monthly","Yearly","Estimated"].map(o => (
//             <button key={o} onClick={() => setSelectedOption(o)} className={`flex-1 py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all ${selectedOption === o ? "border-primary bg-primary-soft text-primary" : "border-slate-200 text-slate-500 hover:border-slate-300"}`}>{o} TDS</button>
//           ))}
//         </div>
//       </div>
//       <div>
//         <h3 className="font-bold text-slate-800 mb-4">Tax Deduction Preference</h3>
//         <div className="space-y-3">
//           {[{ val: "1", label: "Deduct Tax in subsequent payrolls of the financial year" }, { val: "2", label: "Deduct tax in the same payroll" }].map(p => (
//             <label key={p.val} className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${preference === p.val ? "border-primary bg-primary-soft/50" : "border-slate-200 hover:border-slate-300"}`}>
//               <input type="radio" checked={preference === p.val} onChange={() => setPreference(p.val)} className="w-4 h-4 accent-[var(--primary)] mr-3" />
//               <span className="text-sm font-semibold text-slate-700">{p.label}</span>
//             </label>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };
// export default TdsConfig;







import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../../services/api";

const TdsConfig = () => {
  const [selectedOption, setSelectedOption] = useState("Monthly");
  const [preference, setPreference] = useState("1");
  const [loading, setLoading] = useState(true);
  const isDirty = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await payrollAPI.getSettings();
        setSelectedOption(res.data.tds_calculation);
        setPreference(res.data.tds_preference);
      } catch {
        toast.error("Failed to load TDS settings");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (loading) return;
    if (!isDirty.current) {
      isDirty.current = true;
      return;
    }
    const t = setTimeout(async () => {
      try {
        await payrollAPI.updateSettings({
          tds_calculation: selectedOption,
          tds_preference: preference,
        });
      } catch {
        toast.error("Failed to save");
      }
    }, 500);
    return () => clearTimeout(t);
  }, [selectedOption, preference, loading]);

  if (loading) return <div className="p-6 text-center">Loading...</div>;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 max-w-2xl mx-auto space-y-8">
      <div>
        <h3 className="font-bold text-slate-800 mb-4">TDS Calculation Method</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          {["Monthly", "Yearly", "Estimated"].map((o) => (
            <button
              key={o}
              onClick={() => setSelectedOption(o)}
              className={`flex-1 py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all ${
                selectedOption === o
                  ? "border-primary bg-primary-soft text-primary"
                  : "border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              {o} TDS
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-slate-800 mb-4">Tax Deduction Preference</h3>
        <div className="space-y-3">
          {[
            { val: "1", label: "Deduct Tax in subsequent payrolls of the financial year" },
            { val: "2", label: "Deduct tax in the same payroll" },
          ].map((p) => (
            <label
              key={p.val}
              className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                preference === p.val
                  ? "border-primary bg-primary-soft/50"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                checked={preference === p.val}
                onChange={() => setPreference(p.val)}
                className="w-4 h-4 accent-[var(--primary)] mr-3"
              />
              <span className="text-sm font-semibold text-slate-700">{p.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TdsConfig;