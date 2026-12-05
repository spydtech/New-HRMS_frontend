// import React, { useState } from "react";

// const employeeData = [
//   {
//     year: "2023-2024",
//     status: "active",
//     employees: [
//       {
//         id: 1,
//         name: "Anna White",
//         details: [
//           {
//             period: "2023-04",
//             gross: 1000,
//             basic: 500,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 820,
//           },
//         ],
//       },
//       {
//         id: 2,
//         name: "David Brown",
//         details: [
//           {
//             period: "2023-04",
//             gross: 1200,
//             basic: 500,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 900,
//           },
//         ],
//       },
//     ],
//   },
//   {
//     year: "2023-2024",
//     status: "resigned",
//     employees: [
//       {
//         id: 3,
//         name: "White",
//         details: [
//           {
//             period: "2023-04",
//             gross: 1000,
//             basic: 500,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 820,
//           },
//         ],
//       },
//       {
//         id: 4,
//         name: "Brown",
//         details: [
//           {
//             period: "2023-04",
//             gross: 1000,
//             basic: 500,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 820,
//           },
//         ],
//       },
//     ],
//   },
//   {
//     year: "2023-2024",
//     status: "terminated",
//     employees: [
//       {
//         id: 5,
//         name: "Anna",
//         details: [
//           {
//             period: "2023-04",
//             gross: 1000,
//             basic: 500,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 820,
//           },
//         ],
//       },
//       {
//         id: 6,
//         name: "David",
//         details: [
//           {
//             period: "2023-04",
//             gross: 1000,
//             basic: 500,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 820,
//           },
//         ],
//       },
//     ],
//   },
//   {
//     year: "2024-2025",
//     status: "active",
//     employees: [
//       {
//         id: 7,
//         name: "Johnson Doe",
//         details: [
//           {
//             period: "2024-05",
//             gross: 2000,
//             basic: 800,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 880,
//           },
//         ],
//       },
//       {
//         id: 8,
//         name: "Jane Davis",
//         details: [
//           {
//             period: "2024-05",
//             gross: 2000,
//             basic: 800,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 880,
//           },
//         ],
//       },
//     ],
//   },
//   {
//     year: "2024-2025",
//     status: "resigned",
//     employees: [
//       {
//         id: 9,
//         name: "Mike",
//         details: [
//           {
//             period: "2024-05",
//             gross: 2000,
//             basic: 800,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 880,
//           },
//         ],
//       },
//       {
//         id: 10,
//         name: "Davis",
//         details: [
//           {
//             period: "2024-05",
//             gross: 2000,
//             basic: 800,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 880,
//           },
//         ],
//       },
//     ],
//   },
//   {
//     year: "2024-2025",
//     status: "terminated",
//     employees: [
//       {
//         id: 11,
//         name: "Johnson",
//         details: [
//           {
//             period: "2024-05",
//             gross: 2000,
//             basic: 800,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 880,
//           },
//         ],
//       },
//       {
//         id: 12,
//         name: "Emily",
//         details: [
//           {
//             period: "2024-05",
//             gross: 2000,
//             basic: 800,
//             allowances: 200,
//             deductions: 50,
//             incomeTax: 100,
//             surcharge: 20,
//             cess: 10,
//             netAmount: 880,
//           },
//         ],
//       },
//     ],
//   },
// ];

// const PaySlips = () => {
//   const [selectedYear, setSelectedYear] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState("");
//   const [employees, setEmployees] = useState([]);
//   const [selectedEmployee, setSelectedEmployee] = useState(null);

//   const handleYearChange = (e) => {
//     setSelectedYear(e.target.value);
//     filterEmployees(e.target.value, selectedStatus);
//   };

//   const handleStatusChange = (e) => {
//     setSelectedStatus(e.target.value);
//     filterEmployees(selectedYear, e.target.value);
//   };

//   const filterEmployees = (year, status) => {
//     const filteredData = employeeData.find(
//       (data) => data.year === year && data.status === status
//     );
//     setEmployees(filteredData ? filteredData.employees : []);
//     setSelectedEmployee(null); // Reset selected employee when filters change
//   };

//   const handleEmployeeChange = (e) => {
//     const employee = employees.find(
//       (emp) => emp.id === parseInt(e.target.value)
//     );
//     setSelectedEmployee(employee);
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <p className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         <span>Payroll</span> / <span>Payslips</span>
//       </p>
//       <div className="md:text-center md:my-8 max-md:mr-2">
//         <div className="mb-4">
//           <label className="text-gray-700">Select Financial Year : </label>
//           <select
//             className="border py-2 border-gray-300 bg-white rounded-md shadow-sm outline-none md:w-80 w-full"
//             onChange={handleYearChange}
//           >
//             <option value="">Select Year</option>
//             <option value="2023-2024">2023-2024</option>
//             <option value="2024-2025">2024-2025</option>
//           </select>
//         </div>

//         <div className="mb-4 md:pl-6">
//           <label className=" text-gray-700">Employee Status : </label>
//           <select
//             className="border py-2 border-gray-300 bg-white rounded-md shadow-sm outline-none md:w-80 w-full"
//             onChange={handleStatusChange}
//           >
//             <option value="">Select Status</option>
//             <option value="active">Active</option>
//             <option value="resigned">Resigned</option>
//             <option value="terminated">Terminated</option>
//           </select>
//         </div>

//         <div className="mb-4 md:pl-6">
//           <label className=" text-gray-700">Select Employee : </label>
//           <select
//             className="border py-2 border-gray-300 bg-white rounded-md shadow-sm outline-none md:w-80 w-full"
//             onChange={handleEmployeeChange}
//           >
//             <option value="">Select Employee</option>
//             {employees.map((employee) => (
//               <option key={employee.id} value={employee.id}>
//                 {employee.name}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       <div className="mt-4 w-full overflow-x-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098F1] ">
//         <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//           <thead className="bg-[#0098F1] text-white">
//             <tr className="border border-[#0098F1]">
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">PERIOD</th>
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">GROSS (₹)</th>
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">BASIC (₹)</th>
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">ALLOWANCES (₹)</th>
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">DEDUCTIONS (₹)</th>
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">INCOME TAX (₹)</th>
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">SURCHARGE (₹)</th>
//               <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">CESS (₹)</th>
//               <th className="py-3 px-4  text-sm font-medium text-nowrap">NET AMOUNT (₹)</th>
//             </tr>
//           </thead>
//           <tbody>
//             {selectedEmployee ? (
//               selectedEmployee.details.map((detail, index) => (
//                 <tr key={index} className="bg-white text-center border border-[#0098F1]">
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.period}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.gross}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.basic}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.allowances}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.deductions}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.incomeTax}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.surcharge}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     {detail.cess}
//                   </td>
//                   <td className="py-2 px-4 ">{detail.netAmount}</td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td className="py-2 px-4 text-center" colSpan="9">
//                   No matching records found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default PaySlips;





// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { payrollAPI, employeesAPI } from "../../../../services/api";

// const currentYear = new Date().getFullYear();

// const PaySlips = () => {
//   const [employees, setEmployees] = useState([]);
//   const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
//   const [payslips, setPayslips] = useState([]);
//   const [year, setYear] = useState(currentYear);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     (async () => {
//       try { const res = await employeesAPI.getAll(); setEmployees(Array.isArray(res.data) ? res.data : []); }
//       catch (e) { console.error(e); }
//     })();
//   }, []);

//   useEffect(() => {
//     (async () => {
//       setLoading(true);
//       try {
//         const params = { year };
//         if (selectedEmployeeId) params.user_id = selectedEmployeeId;
//         const res = await payrollAPI.listPayslips(params);
//         setPayslips(Array.isArray(res.data) ? res.data : []);
//       } catch (err) { toast.error("Failed to load payslips"); }
//       finally { setLoading(false); }
//     })();
//   }, [selectedEmployeeId, year]);

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <p className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4"><span>Payroll</span> / <span>Payslips</span></p>
//       <div className="md:text-center md:my-8 max-md:mr-2">
//         <div className="mb-4">
//           <label className="text-gray-700">Financial Year : </label>
//           <select value={year} onChange={(e) => setYear(Number(e.target.value))}
//             className="border py-2 border-gray-300 bg-white rounded-md shadow-sm outline-none md:w-80 w-full">
//             {[currentYear-2, currentYear-1, currentYear].map(y => <option key={y} value={y}>{y}</option>)}
//           </select>
//         </div>
//         <div className="mb-4 md:pl-6">
//           <label className="text-gray-700">Employee : </label>
//           <select value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(e.target.value)}
//             className="border py-2 border-gray-300 bg-white rounded-md shadow-sm outline-none md:w-80 w-full">
//             <option value="">All Employees</option>
//             {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
//           </select>
//         </div>
//       </div>

//       <div className="mt-4 w-full overflow-x-auto scrollbar-thin">
//         <table className="min-w-full w-screen text-nowrap">
//           <thead className="bg-[#0098F1] text-white">
//             <tr className="border border-[#0098F1]">
//               {["EMPLOYEE","PERIOD","GROSS (₹)","BASIC (₹)","ALLOWANCES (₹)","DEDUCTIONS (₹)","INCOME TAX (₹)","CESS (₹)","NET (₹)"].map(h =>
//                 <th key={h} className="py-3 px-4 border-r border-white">{h}</th>
//               )}
//             </tr>
//           </thead>
//           <tbody>
//             {loading && <tr><td colSpan={9} className="py-3 text-center text-gray-500">Loading...</td></tr>}
//             {!loading && payslips.length === 0 && <tr><td colSpan={9} className="py-3 text-center text-gray-500">No payslips found.</td></tr>}
//             {!loading && payslips.map((p) => (
//               <tr key={p.id} className="bg-white text-center border border-[#0098F1]">
//                 <td className="py-2 px-4 border-r border-[#0098f1]">{p.user?.name || `User #${p.user_id}`}</td>
//                 <td className="py-2 px-4 border-r border-[#0098f1]">
//                   {new Date(p.created_at).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}
//                 </td>
//                 <td className="py-2 px-4 border-r border-[#0098f1]">{Number(p.gross).toLocaleString()}</td>
//                 <td className="py-2 px-4 border-r border-[#0098f1]">{Number(p.basic).toLocaleString()}</td>
//                 <td className="py-2 px-4 border-r border-[#0098f1]">{Number(p.allowances).toLocaleString()}</td>
//                 <td className="py-2 px-4 border-r border-[#0098f1]">{Number(p.total_deductions).toLocaleString()}</td>
//                 <td className="py-2 px-4 border-r border-[#0098f1]">{Number(p.income_tax).toLocaleString()}</td>
//                 <td className="py-2 px-4 border-r border-[#0098f1]">{Number(p.cess).toLocaleString()}</td>
//                 <td className="py-2 px-4">{Number(p.net_amount).toLocaleString()}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default PaySlips;



// import React, { useEffect, useState } from "react";
// import { FiSearch, FiDownload } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { payrollAPI, employeesAPI } from "../../../../services/api";

// const currentYear = new Date().getFullYear();

// const PaySlips = () => {
//   const [employees, setEmployees] = useState([]);
//   const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
//   const [payslips, setPayslips] = useState([]);
//   const [year, setYear] = useState(currentYear);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => { (async () => { try { const res = await employeesAPI.getAll(); setEmployees(Array.isArray(res.data) ? res.data : []); } catch (e) { console.error(e); } })(); }, []);

//   useEffect(() => {
//     (async () => {
//       setLoading(true);
//       try { const params = { year }; if (selectedEmployeeId) params.user_id = selectedEmployeeId; const res = await payrollAPI.listPayslips(params); setPayslips(Array.isArray(res.data) ? res.data : []); }
//       catch { toast.error("Failed"); } finally { setLoading(false); }
//     })();
//   }, [selectedEmployeeId, year]);

//   return (
//     <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto space-y-6">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
//         <h1 className="text-xl font-bold text-slate-800">Payslips</h1>
//         <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
//           <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none">
//             {[currentYear-2, currentYear-1, currentYear].map(y => <option key={y} value={y}>{y}</option>)}
//           </select>
//           <select value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(e.target.value)} className="h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none">
//             <option value="">All Employees</option>
//             {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
//           </select>
//         </div>
//       </div>
//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left whitespace-nowrap">
//             <thead className="bg-slate-50 border-b border-slate-200"><tr>{["Employee","Period","Gross","Basic","Allowances","Deductions","Tax","Net"].map(h => <th key={h} className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase">{h}</th>)}</tr></thead>
//             <tbody className="divide-y divide-slate-100">
//               {loading ? <tr><td colSpan={8} className="py-8 text-center text-slate-500">Loading...</td></tr> :
//                payslips.map(p => (
//                 <tr key={p.id} className="hover:bg-slate-50/70">
//                   <td className="py-3 px-4 font-semibold text-slate-800">{p.user?.name || `User #${p.user_id}`}</td>
//                   <td className="py-3 px-4 text-slate-600">{new Date(p.created_at).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</td>
//                   <td className="py-3 px-4 text-slate-600">₹{Number(p.gross).toLocaleString()}</td>
//                   <td className="py-3 px-4 text-slate-600">₹{Number(p.basic).toLocaleString()}</td>
//                   <td className="py-3 px-4 text-slate-600">₹{Number(p.allowances).toLocaleString()}</td>
//                   <td className="py-3 px-4 text-rose-500">₹{Number(p.total_deductions).toLocaleString()}</td>
//                   <td className="py-3 px-4 text-slate-600">₹{Number(p.income_tax).toLocaleString()}</td>
//                   <td className="py-3 px-4 font-bold text-primary">₹{Number(p.net_amount).toLocaleString()}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default PaySlips;




import React, { useEffect, useState } from "react";
import { FiDownload, FiRefreshCw, FiX } from "react-icons/fi";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../../services/api";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function PaySlips() {
  const [runs, setRuns] = useState([]);
  const [selectedRun, setSelectedRun] = useState(null);
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    (async () => {
      try { setRuns(await payrollAPI.listRuns()); } catch { toast.error("Failed"); }
    })();
  }, []);

  const load = async (run) => {
    setSelectedRun(run);
    setLoading(true);
    try { setPayslips(await payrollAPI.listPayslips(run.id)); }
    catch { setPayslips([]); toast.error("Failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="p-4 mt-4 max-w-[1500px] mx-auto space-y-6 pb-20">
      <div>
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">Payroll</p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Payslips</h1>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <label className="block text-xs font-bold text-slate-700 mb-2">Select Payroll Run</label>
        <div className="flex flex-wrap gap-2">
          {runs.filter(r => ["CALCULATED", "APPROVED", "PAID"].includes(r.status)).map(r => (
            <button
              key={r.id}
              onClick={() => load(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                selectedRun?.id === r.id
                  ? "bg-primary text-white border-primary"
                  : "bg-white border-slate-200 text-slate-700 hover:border-primary"
              }`}
            >
              {MONTHS[r.month - 1]} {r.year}
            </button>
          ))}
          {runs.length === 0 && <span className="text-sm text-slate-500">No runs available.</span>}
        </div>
      </div>

      {selectedRun && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex justify-between items-center p-5 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">
              {MONTHS[selectedRun.month - 1]} {selectedRun.year} — {payslips.length} payslips
            </h2>
            <button className="flex items-center gap-2 text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg font-semibold">
              <FiDownload size={12} /> Download All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {["Employee","Paid / LOP","OT","Gross","PF","ESI","PT","TDS","Net",""].map((h, i) => (
                    <th key={i} className={`py-3 px-3 text-[11px] font-bold uppercase text-slate-500 tracking-wider ${
                      i >= 3 && i <= 8 ? "text-right" : ""
                    }`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading && <tr><td colSpan={10} className="py-8 text-center text-slate-500">Loading…</td></tr>}
                {!loading && payslips.length === 0 && (
                  <tr><td colSpan={10} className="py-8 text-center text-slate-500">No payslips.</td></tr>
                )}
                {payslips.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-slate-800">{p.employee_name}</div>
                      <div className="text-[11px] text-slate-500">{p.employee_id}</div>
                    </td>
                    <td className="py-2.5 px-3 text-center">{p.paid_days} / {p.lop_days}</td>
                    <td className="py-2.5 px-3 text-center">{Number(p.overtime_hours).toFixed(1)}</td>
                    <td className="py-2.5 px-3 text-right">₹{fmt(p.gross_earnings)}</td>
                    <td className="py-2.5 px-3 text-right">₹{fmt(p.pf_employee)}</td>
                    <td className="py-2.5 px-3 text-right">₹{fmt(p.esi_employee)}</td>
                    <td className="py-2.5 px-3 text-right">₹{fmt(p.professional_tax)}</td>
                    <td className="py-2.5 px-3 text-right">₹{fmt(p.tds)}</td>
                    <td className="py-2.5 px-3 text-right font-bold text-emerald-700">₹{fmt(p.net_pay)}</td>
                    <td className="py-2.5 px-3 text-center">
                      <button onClick={() => setDetail(p)} className="text-xs text-primary hover:underline font-semibold">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {detail && <PayslipDrawer payslip={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}

/* Drawer */
function PayslipDrawer({ payslip, onClose }) {
  const earnings = payslip.lines.filter(l => l.component_type === "EARNING");
  const deductions = payslip.lines.filter(l => l.component_type === "DEDUCTION");
  const totalEarnings = earnings.reduce((a, l) => a + l.amount, 0);
  const totalDeductions = deductions.reduce((a, l) => a + l.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-md bg-white shadow-2xl h-screen flex flex-col">
        <div className="p-5 border-b border-slate-200 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-900">{payslip.employee_name}</h3>
            <p className="text-xs text-slate-500">{payslip.employee_id} {payslip.designation ? `· ${payslip.designation}` : ""}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100"><FiX size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <Stat label="Working Days" value={payslip.total_working_days} />
            <Stat label="Present Days" value={payslip.present_days} />
            <Stat label="LOP Days"     value={payslip.lop_days} />
            <Stat label="Late Marks"   value={payslip.late_marks} />
          </div>

          <Section title="Earnings" color="emerald">
            {earnings.map((l, i) => (
              <Line key={i} label={l.component_name} amount={l.amount} />
            ))}
            <Line label="Total Earnings" amount={totalEarnings} bold />
          </Section>

          <Section title="Deductions" color="rose">
            {deductions.map((l, i) => (
              <Line key={i} label={l.component_name} amount={l.amount} />
            ))}
            <Line label="Total Deductions" amount={totalDeductions} bold />
          </Section>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4">
            <p className="text-[11px] font-bold uppercase text-emerald-700 tracking-wider">Net Pay</p>
            <p className="text-2xl font-bold text-emerald-900 mt-1 flex items-center gap-1">
              <FaIndianRupeeSign size={18} /> {fmt(payslip.net_pay)}
            </p>
          </div>

          <div className="text-[11px] text-slate-500 space-y-1">
            <p>Employer PF: ₹{fmt(payslip.pf_employer)}</p>
            <p>Employer ESI: ₹{fmt(payslip.esi_employer)}</p>
          </div>
        </div>
        <div className="p-4 border-t border-slate-200">
          <button className="w-full bg-primary text-white py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-hover">
            <FiDownload size={14} /> Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

const Stat = ({ label, value }) => (
  <div className="bg-slate-50 rounded-lg p-2.5">
    <p className="text-[10px] uppercase font-bold text-slate-500">{label}</p>
    <p className="text-sm font-bold text-slate-800 mt-0.5">{value}</p>
  </div>
);

const Section = ({ title, color, children }) => (
  <div>
    <h4 className={`text-xs font-bold uppercase mb-2 text-${color}-700 tracking-wider`}>{title}</h4>
    <div className="space-y-1">{children}</div>
  </div>
);

const Line = ({ label, amount, bold }) => (
  <div className={`flex justify-between text-sm py-1 ${bold ? "border-t border-slate-200 mt-1 pt-2 font-bold" : ""}`}>
    <span className={bold ? "text-slate-900" : "text-slate-600"}>{label}</span>
    <span className={bold ? "text-slate-900" : "text-slate-700"}>₹{fmt(amount)}</span>
  </div>
);