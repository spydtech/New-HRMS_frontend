// import React, { useState, useEffect } from "react";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import { toast } from "react-toastify";
// import { leavesAPI } from "../../../../services/api"; 

// const LeaveBalance = () => {
//   const [employees, setEmployees] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchBalances();
//   }, []);

//   const fetchBalances = async () => {
//     setLoading(true);
//     try {
//       const res = await leavesAPI.allBalances();
//       setEmployees(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       toast.error("Failed to load balances");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const exportToExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(employees);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Balances");
//     saveAs(new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })], { type: "application/octet-stream" }), "Leave_Balances.xlsx");
//   };

//   const filteredEmployees = employees.filter((emp) =>
//     Object.values(emp).some((val) =>
//       String(val).toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   return (
//     <div className="p-2 bg-white rounded-lg shadow-sm">
//       <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
//         <input
//           type="text"
//           placeholder="Search employee..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full md:w-auto border border-[#0098f1] text-[16px] py-1 outline-[#0098f1] rounded px-4"
//         />
//         <button onClick={exportToExcel} className="bg-[#0098f1] text-sm text-white px-4 py-2 rounded w-full md:w-auto">
//           Export
//         </button>
//       </div>

//       <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[#0098f1]">
//         <table className="min-w-full text-nowrap">
//           <thead>
//             <tr className="bg-[#0098f1] text-white text-sm border border-[#0098f1]">
//               <th className="py-3 px-4 border-r border-white">Employee</th>
//               <th className="py-3 px-4 border-r border-white">Employee ID</th>
//               <th className="py-3 px-4 border-r border-white">Casual Leave</th>
//               <th className="py-3 px-4 border-r border-white">Earned Leave</th>
//               <th className="py-3 px-4 border-r border-white">Sick Leave</th>
//               <th className="py-3 px-4 border-r border-white">Comp Off</th>
//               <th className="py-3 px-4">Total Pending</th>
//             </tr>
//           </thead>
//           <tbody className="text-black text-sm">
//             {loading ? (
//               <tr><td colSpan={7} className="text-center py-4">Loading...</td></tr>
//             ) : filteredEmployees.length === 0 ? (
//               <tr><td colSpan={7} className="text-center py-4">No records found.</td></tr>
//             ) : (
//               filteredEmployees.map((emp, idx) => (
//                 <tr key={idx} className="border text-center bg-white border-[#0098f1]">
//                   <td className="py-2 px-4 border-r border-[#0098f1] flex items-center justify-center">
//                     <img
//                       src={`https://ui-avatars.com/api/?background=0098f1&color=fff&name=${encodeURIComponent(emp.employeeName || "User")}`}
//                       alt="Employee"
//                       className="w-8 h-8 rounded-full mr-2"
//                     />
//                     <span>{emp.employeeName}</span>
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{emp.employeeId || "—"}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{emp.casual}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{emp.earned}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{emp.sick}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{emp.compOff}</td>
//                   <td className="py-2 px-4 text-orange-600 font-medium">{emp.totalPending}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default LeaveBalance;




// import React, { useState, useEffect } from "react";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import { toast } from "react-toastify";
// import { leavesAPI } from "../../../../services/api";

// const LeaveBalance = () => {
//   const [employees, setEmployees] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => { fetchBalances(); }, []);

//   const fetchBalances = async () => {
//     setLoading(true);
//     try {
//       const res = await leavesAPI.allBalances();
//       setEmployees(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       toast.error("Failed to load balances");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const exportToExcel = () => {
//     const rows = employees.map((e) => ({
//       Employee: e.employeeName,
//       EmployeeId: e.employeeId,
//       "Casual Allocated": e.casualAllocated, "Casual Used": e.casualUsed,
//       "Casual Pending": e.casualPending, "Casual Available": e.casual,
//       "Sick Allocated": e.sickAllocated, "Sick Used": e.sickUsed,
//       "Sick Pending": e.sickPending, "Sick Available": e.sick,
//       "Earned Allocated": e.earnedAllocated, "Earned Used": e.earnedUsed,
//       "Earned Pending": e.earnedPending, "Earned Available": e.earned,
//       TotalAllocated: e.totalAllocated, TotalUsed: e.totalUsed,
//       TotalPending: e.totalPending,
//     }));
//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Balances");
//     saveAs(
//       new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })],
//         { type: "application/octet-stream" }),
//       "Leave_Balances.xlsx"
//     );
//   };

//   const filteredEmployees = employees.filter((emp) =>
//     Object.values(emp).some((val) =>
//       String(val).toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   const GroupHeader = () => (
//     <tr className="bg-[#0098f1] text-white text-sm">
//       <th rowSpan={2} className="py-3 px-3 border-r border-white">Employee</th>
//       <th rowSpan={2} className="py-3 px-3 border-r border-white">ID</th>
//       <th colSpan={4} className="py-2 border-r border-white">Casual</th>
//       <th colSpan={4} className="py-2 border-r border-white">Sick</th>
//       <th colSpan={4} className="py-2 border-r border-white">Earned</th>
//       <th rowSpan={2} className="py-3 px-3">Total Pending</th>
//     </tr>
//   );

//   const SubHeader = () => (
//     <tr className="bg-[#0098f1] text-white text-xs">
//       {["Alloc", "Used", "Pend", "Avail"].map((h) => (
//         <th key={`c-${h}`} className="py-2 px-2 border-r border-white">{h}</th>
//       ))}
//       {["Alloc", "Used", "Pend", "Avail"].map((h) => (
//         <th key={`s-${h}`} className="py-2 px-2 border-r border-white">{h}</th>
//       ))}
//       {["Alloc", "Used", "Pend", "Avail"].map((h) => (
//         <th key={`e-${h}`} className="py-2 px-2 border-r border-white">{h}</th>
//       ))}
//     </tr>
//   );

//   return (
//     <div className="p-2 bg-white rounded-lg shadow-sm">
//       <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
//         <input
//           type="text"
//           placeholder="Search employee..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full md:w-auto border border-[#0098f1] text-[16px] py-1 outline-[#0098f1] rounded px-4"
//         />
//         <button
//           onClick={exportToExcel}
//           className="bg-[#0098f1] text-sm text-white px-4 py-2 rounded w-full md:w-auto"
//         >
//           Export
//         </button>
//       </div>

//       <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[#0098f1]">
//         <table className="min-w-full text-nowrap">
//           <thead>
//             <GroupHeader />
//             <SubHeader />
//           </thead>
//           <tbody className="text-black text-sm">
//             {loading ? (
//               <tr><td colSpan={16} className="text-center py-4">Loading...</td></tr>
//             ) : filteredEmployees.length === 0 ? (
//               <tr><td colSpan={16} className="text-center py-4">No records found.</td></tr>
//             ) : (
//               filteredEmployees.map((emp, idx) => (
//                 <tr key={idx} className="border text-center bg-white border-[#0098f1]">
//                   <td className="py-2 px-3 border-r border-[#0098f1]">
//                     <div className="flex items-center justify-center">
//                       <img
//                         src={`https://ui-avatars.com/api/?background=0098f1&color=fff&name=${encodeURIComponent(emp.employeeName || "User")}`}
//                         alt=""
//                         className="w-8 h-8 rounded-full mr-2"
//                       />
//                       <span>{emp.employeeName}</span>
//                     </div>
//                   </td>
//                   <td className="py-2 px-3 border-r border-[#0098f1]">{emp.employeeId || "—"}</td>

//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.casualAllocated}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.casualUsed}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.casualPending}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1] font-semibold text-green-700">{emp.casual}</td>

//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.sickAllocated}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.sickUsed}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.sickPending}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1] font-semibold text-green-700">{emp.sick}</td>

//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.earnedAllocated}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.earnedUsed}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1]">{emp.earnedPending}</td>
//                   <td className="py-2 px-2 border-r border-[#0098f1] font-semibold text-green-700">{emp.earned}</td>

//                   <td className="py-2 px-3 text-orange-600 font-medium">{emp.totalPending}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default LeaveBalance;



import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { toast } from "react-toastify";
import { FiSearch, FiDownload, FiPieChart, FiCheckCircle, FiClock } from "react-icons/fi";
import { leavesAPI } from "../../../../services/api";
import { useTheme } from "../../../../context/ThemeContext";

const LeaveBalance = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const avatarUrl = (name) => {
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "User")}`;
  };

  useEffect(() => { fetchBalances(); }, []);

  const fetchBalances = async () => {
    setLoading(true);
    try {
      const res = await leavesAPI.allBalances();
      setEmployees(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error("Failed to load balances");
    } finally {
      setLoading(false);
    }
  };

  const exportToExcel = () => {
    const rows = employees.map((e) => ({
      Employee: e.employeeName,
      EmployeeId: e.employeeId,
      "Casual Allocated": e.casualAllocated, "Casual Used": e.casualUsed, "Casual Pending": e.casualPending, "Casual Available": e.casual,
      "Sick Allocated": e.sickAllocated, "Sick Used": e.sickUsed, "Sick Pending": e.sickPending, "Sick Available": e.sick,
      "Earned Allocated": e.earnedAllocated, "Earned Used": e.earnedUsed, "Earned Pending": e.earnedPending, "Earned Available": e.earned,
      TotalAllocated: e.totalAllocated, TotalUsed: e.totalUsed, TotalPending: e.totalPending,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Balances");
    saveAs(new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })], { type: "application/octet-stream" }), "Leave_Balances.xlsx");
  };

  const filteredEmployees = employees.filter((emp) =>
    Object.values(emp).some((val) => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const totals = employees.reduce((acc, curr) => ({
    allocated: acc.allocated + (curr.totalAllocated || 0),
    used: acc.used + (curr.totalUsed || 0),
    pending: acc.pending + (curr.totalPending || 0),
  }), { allocated: 0, used: 0, pending: 0 });

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl border shadow-sm flex items-center justify-between backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider mb-1 opacity-60" style={{ color: "var(--glass-text)" }}>Total Allocated</p>
            <p className="text-2xl font-black" style={{ color: "var(--glass-text)" }}>{totals.allocated}</p>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
            <FiPieChart size={24} />
          </div>
        </div>
        <div className="p-5 rounded-2xl border shadow-sm flex items-center justify-between backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider mb-1 opacity-60" style={{ color: "var(--glass-text)" }}>Total Used</p>
            <p className="text-2xl font-black" style={{ color: "var(--glass-text)" }}>{totals.used}</p>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-rose-500/10 text-rose-500">
            <FiCheckCircle size={24} />
          </div>
        </div>
        <div className="p-5 rounded-2xl border shadow-sm flex items-center justify-between backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider mb-1 opacity-60" style={{ color: "var(--glass-text)" }}>Total Pending</p>
            <p className="text-2xl font-black" style={{ color: "var(--glass-text)" }}>{totals.pending}</p>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-amber-500/10 text-amber-500">
            <FiClock size={24} />
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="rounded-2xl border shadow-sm overflow-hidden backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
        <div className="p-4 border-b flex flex-col sm:flex-row justify-between items-center gap-3" style={{ borderColor: "var(--glass-border)" }}>
          <div className="relative w-full sm:max-w-xs">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={16} style={{ color: "var(--glass-text)" }} />
            <input
              type="text"
              placeholder="Search employee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary)]"
              style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
            />
          </div>
          <button
            onClick={exportToExcel}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm hover:bg-black/5"
            style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
          >
            <FiDownload size={16} /> Export Excel
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center whitespace-nowrap">
            <thead>
              <tr className="border-b" style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}>
                <th rowSpan={2} className="py-3 px-5 text-[11px] font-bold uppercase tracking-wider border-r text-left min-w-[220px]" style={{ color: "var(--glass-text-muted)", borderColor: "var(--glass-border)" }}>Employee</th>
                <th colSpan={4} className="py-2 text-[11px] font-bold uppercase tracking-wider border-r border-b" style={{ color: "var(--primary)", borderColor: "var(--glass-border)", background: "rgba(var(--primary-rgb), 0.05)" }}>Casual Leave</th>
                <th colSpan={4} className="py-2 text-[11px] font-bold uppercase tracking-wider border-r border-b bg-amber-500/5" style={{ color: "#d97706", borderColor: "var(--glass-border)" }}>Sick Leave</th>
                <th colSpan={4} className="py-2 text-[11px] font-bold uppercase tracking-wider border-r border-b bg-emerald-500/5" style={{ color: "#059669", borderColor: "var(--glass-border)" }}>Earned Leave</th>
                <th rowSpan={2} className="py-3 px-5 text-[11px] font-bold uppercase tracking-wider text-center" style={{ color: "var(--glass-text)", background: "rgba(0,0,0,0.02)" }}>Total Pending</th>
              </tr>
              <tr className="border-b" style={{ background: "rgba(0,0,0,0.01)", borderColor: "var(--glass-border)" }}>
                {["Alloc", "Used", "Pend", "Avail"].map(h => <th key={`c-${h}`} className="py-2 px-2 text-[10px] font-bold uppercase border-r opacity-70" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{h}</th>)}
                {["Alloc", "Used", "Pend", "Avail"].map(h => <th key={`s-${h}`} className="py-2 px-2 text-[10px] font-bold uppercase border-r opacity-70" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{h}</th>)}
                {["Alloc", "Used", "Pend", "Avail"].map(h => <th key={`e-${h}`} className="py-2 px-2 text-[10px] font-bold uppercase border-r opacity-70" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
              {loading ? (
                <tr><td colSpan={15} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-3"></div>
                    <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading balances...</p>
                  </div>
                </td></tr>
              ) : filteredEmployees.length === 0 ? (
                <tr><td colSpan={15} className="py-16 text-center" style={{ color: "var(--glass-text-muted)" }}>No records found.</td></tr>
              ) : (
                filteredEmployees.map((emp, idx) => (
                  <tr key={idx} className="hover:bg-black/5 transition-colors">
                    <td className="py-3 px-5 border-r text-left" style={{ borderColor: "var(--glass-border)" }}>
                      <div className="flex items-center gap-3">
                        <img src={avatarUrl(emp.employeeName)} alt="" className="w-8 h-8 rounded-full border border-white/50" />
                        <div>
                          <p className="font-semibold" style={{ color: "var(--glass-text)" }}>{emp.employeeName}</p>
                          <p className="text-[10px] font-medium opacity-60" style={{ color: "var(--glass-text)" }}>ID: {emp.employeeId || "—"}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="py-3 px-2 border-r" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{emp.casualAllocated}</td>
                    <td className="py-3 px-2 border-r" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{emp.casualUsed}</td>
                    <td className="py-3 px-2 border-r font-medium text-amber-500" style={{ borderColor: "var(--glass-border)" }}>{emp.casualPending}</td>
                    <td className="py-3 px-2 font-bold text-emerald-500 border-r bg-emerald-500/5" style={{ borderColor: "var(--glass-border)" }}>{emp.casual}</td>

                    <td className="py-3 px-2 border-r" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{emp.sickAllocated}</td>
                    <td className="py-3 px-2 border-r" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{emp.sickUsed}</td>
                    <td className="py-3 px-2 border-r font-medium text-amber-500" style={{ borderColor: "var(--glass-border)" }}>{emp.sickPending}</td>
                    <td className="py-3 px-2 font-bold text-emerald-500 border-r bg-emerald-500/5" style={{ borderColor: "var(--glass-border)" }}>{emp.sick}</td>

                    <td className="py-3 px-2 border-r" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{emp.earnedAllocated}</td>
                    <td className="py-3 px-2 border-r" style={{ color: "var(--glass-text)", borderColor: "var(--glass-border)" }}>{emp.earnedUsed}</td>
                    <td className="py-3 px-2 border-r font-medium text-amber-500" style={{ borderColor: "var(--glass-border)" }}>{emp.earnedPending}</td>
                    <td className="py-3 px-2 font-bold text-emerald-500 border-r bg-emerald-500/5" style={{ borderColor: "var(--glass-border)" }}>{emp.earned}</td>

                    <td className="py-3 px-5 font-black text-rose-500 text-center bg-rose-500/5">{emp.totalPending}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeaveBalance;