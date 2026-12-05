// import React, { useState, useEffect } from "react";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import { leavesAPI } from "../../../../services/api"; 

// const LeaveLogs = ({ leaveType }) => {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     fetchLeaves();
//   }, [leaveType]);

//   const fetchLeaves = async () => {
//     setLoading(true);
//     try {
//       const res = await leavesAPI.allLeaves({});
//       const allLeaves = Array.isArray(res.data) ? res.data : [];
      
//       // Filter based on the active tab (casual, sick, earned)
//       const filtered = allLeaves.filter((l) => l.leaveType === leaveType);
//       setLeaves(filtered);
//     } catch (err) {
//       toast.error("Failed to load leave requests");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       if (newStatus === "approved") {
//         await leavesAPI.approve(id, { comment: "Approved by HR" });
//       } else if (newStatus === "rejected") {
//         await leavesAPI.reject(id, { comment: "Rejected by HR" });
//       }
//       toast.success(`Leave ${newStatus} successfully`);
//       fetchLeaves();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to update status");
//     }
//   };

//   const exportToExcel = () => {
//     const rows = leaves.map((l) => ({
//       Employee: l.employeeName,
//       Type: l.leaveType,
//       Start: dayjs(l.fromDate).format("DD MMM YYYY"),
//       End: dayjs(l.toDate).format("DD MMM YYYY"),
//       Days: l.totalDays,
//       HalfDay: l.halfDay || "Full Day",
//       Status: l.status,
//       Reason: l.reason,
//     }));
//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Leaves");
//     saveAs(new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })], { type: "application/octet-stream" }), `${leaveType}_leaves.xlsx`);
//   };

//   const filteredEmployees = leaves.filter((l) =>
//     Object.values(l).some((val) =>
//       String(val).toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   return (
//     <div className="p-2 bg-white rounded-lg shadow-sm">
//       <div className="flex flex-col lg:flex-row justify-between items-center mb-4 gap-4">
//         <input
//           type="text"
//           placeholder="Search employee..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="border w-full lg:w-auto border-[#0098f1] text-[16px] py-1 outline-[#0098f1] rounded px-4"
//         />
//         <button onClick={exportToExcel} className="bg-[#0098f1] text-sm text-white px-4 py-2 rounded w-full lg:w-auto">
//           Export Excel
//         </button>
//       </div>

//       <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[#0098f1]">
//         <table className="min-w-full text-nowrap">
//           <thead>
//             <tr className="bg-[#0098f1] text-white capitalize text-sm border border-[#0098f1]">
//               <th className="py-3 px-4 border-r border-white">Employee</th>
//               <th className="py-3 px-4 border-r border-white">Start Date</th>
//               <th className="py-3 px-4 border-r border-white">End Date</th>
//               <th className="py-3 px-4 border-r border-white">Days</th>
//               <th className="py-3 px-4 border-r border-white">Full/Half</th>
//               <th className="py-3 px-4 border-r border-white">Reason</th>
//               <th className="py-3 px-4 border-r border-white">Status</th>
//               <th className="py-3 px-4">Action</th>
//             </tr>
//           </thead>
//           <tbody className="text-black text-sm">
//             {loading ? (
//               <tr><td colSpan={8} className="text-center py-4">Loading...</td></tr>
//             ) : filteredEmployees.length === 0 ? (
//               <tr><td colSpan={8} className="text-center py-4">No records found.</td></tr>
//             ) : (
//               filteredEmployees.map((leave) => (
//                 <tr key={leave.id} className="border text-center bg-white border-[#0098f1]">
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     <div className="flex items-center justify-center space-x-2">
//                       <img
//                         src={`https://ui-avatars.com/api/?background=0098f1&color=fff&name=${encodeURIComponent(leave.employeeName || "User")}`}
//                         alt="Avatar"
//                         className="w-8 h-8 rounded-full"
//                       />
//                       <span>{leave.employeeName}</span>
//                     </div>
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{dayjs(leave.fromDate).format("DD MMM YYYY")}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{dayjs(leave.toDate).format("DD MMM YYYY")}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{leave.totalDays}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{leave.halfDay || "Full Day"}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{leave.reason || "—"}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     <span className={`px-2 py-1 rounded text-white capitalize ${
//                       leave.status === "approved" ? "bg-green-500" :
//                       leave.status === "rejected" ? "bg-red-500" :
//                       leave.status === "cancelled" ? "bg-gray-400" : "bg-yellow-500"
//                     }`}>
//                       {leave.status}
//                     </span>
//                   </td>
//                   <td className="py-2 px-4">
//                     {leave.status === "pending" ? (
//                       <select
//                         onChange={(e) => handleStatusChange(leave.id, e.target.value)}
//                         defaultValue="pending"
//                         className="border border-[#0098f1] rounded px-2 py-1 bg-yellow-500 text-white outline-none cursor-pointer"
//                       >
//                         <option value="pending" disabled>Pending</option>
//                         <option value="approved">Approve</option>
//                         <option value="rejected">Reject</option>
//                       </select>
//                     ) : (
//                       <span className="text-gray-500 text-xs">Processed</span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default LeaveLogs;




// import React, { useState, useEffect } from "react";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import { leavesAPI } from "../../../../services/api";

// const LeaveLogs = ({ leaveType }) => {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => { fetchLeaves(); }, [leaveType]);

//   const fetchLeaves = async () => {
//     setLoading(true);
//     try {
//       const res = await leavesAPI.allLeaves({});
//       const allLeaves = Array.isArray(res.data) ? res.data : [];
//       const filtered = allLeaves.filter((l) => l.leaveType === leaveType);
//       setLeaves(filtered);
//     } catch (err) {
//       toast.error("Failed to load leave requests");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       if (newStatus === "approved") {
//         await leavesAPI.approve(id, { comment: "Approved by HR" });
//       } else if (newStatus === "rejected") {
//         await leavesAPI.reject(id, { comment: "Rejected by HR" });
//       }
//       toast.success(`Leave ${newStatus} successfully`);
//       fetchLeaves();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to update status");
//     }
//   };

//   const exportToExcel = () => {
//     const rows = leaves.map((l) => ({
//       Employee: l.employeeName,
//       Type: l.leaveType,
//       Start: dayjs(l.fromDate).format("DD MMM YYYY"),
//       End: dayjs(l.toDate).format("DD MMM YYYY"),
//       Days: l.totalDays,
//       HalfDay: l.halfDay || "Full Day",
//       Status: l.status,
//       Reason: l.reason,
//     }));
//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Leaves");
//     saveAs(new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })],
//       { type: "application/octet-stream" }), `${leaveType}_leaves.xlsx`);
//   };

//   const filteredEmployees = leaves.filter((l) =>
//     Object.values(l).some((val) =>
//       String(val).toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   return (
//     <div className="p-2 bg-white rounded-lg shadow-sm">
//       <div className="flex flex-col lg:flex-row justify-between items-center mb-4 gap-4">
//         <input
//           type="text"
//           placeholder="Search employee..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="border w-full lg:w-auto border-[#0098f1] text-[16px] py-1 outline-[#0098f1] rounded px-4"
//         />
//         <button
//           onClick={exportToExcel}
//           className="bg-[#0098f1] text-sm text-white px-4 py-2 rounded w-full lg:w-auto"
//         >
//           Export Excel
//         </button>
//       </div>

//       <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[#0098f1]">
//         <table className="min-w-full text-nowrap">
//           <thead>
//             <tr className="bg-[#0098f1] text-white capitalize text-sm border border-[#0098f1]">
//               <th className="py-3 px-4 border-r border-white">Employee</th>
//               <th className="py-3 px-4 border-r border-white">Start Date</th>
//               <th className="py-3 px-4 border-r border-white">End Date</th>
//               <th className="py-3 px-4 border-r border-white">Days</th>
//               <th className="py-3 px-4 border-r border-white">Full/Half</th>
//               <th className="py-3 px-4 border-r border-white">Reason</th>
//               <th className="py-3 px-4 border-r border-white">Status</th>
//               <th className="py-3 px-4">Action</th>
//             </tr>
//           </thead>
//           <tbody className="text-black text-sm">
//             {loading ? (
//               <tr><td colSpan={8} className="text-center py-4">Loading...</td></tr>
//             ) : filteredEmployees.length === 0 ? (
//               <tr><td colSpan={8} className="text-center py-4">No records found.</td></tr>
//             ) : (
//               filteredEmployees.map((leave) => (
//                 <tr key={leave.id} className="border text-center bg-white border-[#0098f1]">
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     <div className="flex items-center justify-center space-x-2">
//                       <img
//                         src={`https://ui-avatars.com/api/?background=0098f1&color=fff&name=${encodeURIComponent(leave.employeeName || "User")}`}
//                         alt="Avatar"
//                         className="w-8 h-8 rounded-full"
//                       />
//                       <span>{leave.employeeName}</span>
//                     </div>
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{dayjs(leave.fromDate).format("DD MMM YYYY")}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{dayjs(leave.toDate).format("DD MMM YYYY")}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{leave.totalDays}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{leave.halfDay || "Full Day"}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{leave.reason || "—"}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">
//                     <span className={`px-2 py-1 rounded text-white capitalize ${
//                       leave.status === "approved" ? "bg-green-500" :
//                       leave.status === "rejected" ? "bg-red-500" :
//                       leave.status === "cancelled" ? "bg-gray-400" : "bg-yellow-500"
//                     }`}>
//                       {leave.status}
//                     </span>
//                   </td>
//                   <td className="py-2 px-4">
//                     {leave.status === "pending" ? (
//                       <select
//                         onChange={(e) => handleStatusChange(leave.id, e.target.value)}
//                         defaultValue="pending"
//                         className="border border-[#0098f1] rounded px-2 py-1 bg-yellow-500 text-white outline-none cursor-pointer"
//                       >
//                         <option value="pending" disabled>Pending</option>
//                         <option value="approved">Approve</option>
//                         <option value="rejected">Reject</option>
//                       </select>
//                     ) : (
//                       <span className="text-gray-500 text-xs">Processed</span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default LeaveLogs;



// import React, { useState, useEffect } from "react";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import { FiSearch, FiDownload, FiCheck, FiX, FiClock } from "react-icons/fi";
// import { leavesAPI } from "../../../../services/api";

// const LeaveLogs = ({ leaveType }) => {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => { fetchLeaves(); }, [leaveType]);

//   const fetchLeaves = async () => {
//     setLoading(true);
//     try {
//       const res = await leavesAPI.allLeaves({});
//       const allLeaves = Array.isArray(res.data) ? res.data : [];
//       setLeaves(allLeaves.filter((l) => l.leaveType === leaveType));
//     } catch (err) {
//       toast.error("Failed to load leave requests");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       if (newStatus === "approved") {
//         await leavesAPI.approve(id, { comment: "Approved by HR" });
//       } else if (newStatus === "rejected") {
//         await leavesAPI.reject(id, { comment: "Rejected by HR" });
//       }
//       toast.success(`Leave ${newStatus} successfully`);
//       fetchLeaves();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to update status");
//     }
//   };

//   const exportToExcel = () => {
//     const rows = leaves.map((l) => ({
//       Employee: l.employeeName,
//       Type: l.leaveType,
//       Start: dayjs(l.fromDate).format("DD MMM YYYY"),
//       End: dayjs(l.toDate).format("DD MMM YYYY"),
//       Days: l.totalDays,
//       HalfDay: l.halfDay || "Full Day",
//       Status: l.status,
//       Reason: l.reason,
//     }));
//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Leaves");
//     saveAs(new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })], { type: "application/octet-stream" }), `${leaveType}_leaves.xlsx`);
//   };

//   const filteredEmployees = leaves.filter((l) =>
//     Object.values(l).some((val) =>
//       String(val).toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "approved": return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"><FiCheck size={12}/> Approved</span>;
//       case "rejected": return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200"><FiX size={12}/> Rejected</span>;
//       case "cancelled": return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">Cancelled</span>;
//       default: return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200"><FiClock size={12}/> Pending</span>;
//     }
//   };

//   return (
//     <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      
//       {/* Toolbar */}
//       <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3">
//         <div className="relative w-full sm:max-w-xs">
//           <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//           <input
//             type="text"
//             placeholder="Search employee..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full h-10 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 transition-all"
//           />
//         </div>
//         <button
//           onClick={exportToExcel}
//           className="flex items-center justify-center gap-2 w-full sm:w-auto bg-white border border-slate-200 hover:border-[#0098F1] text-slate-700 hover:text-[#0098F1] px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm"
//         >
//           <FiDownload size={16} /> Export Excel
//         </button>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm text-left whitespace-nowrap">
//           <thead className="bg-slate-50 border-b border-slate-200">
//             <tr>
//               <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Employee</th>
//               <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Duration</th>
//               <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-center">Days</th>
//               <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-center">Type</th>
//               <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Reason</th>
//               <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Status</th>
//               <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right">Action</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100">
//             {loading ? (
//               <tr><td colSpan={7} className="py-10 text-center text-slate-500">Loading requests...</td></tr>
//             ) : filteredEmployees.length === 0 ? (
//               <tr><td colSpan={7} className="py-10 text-center text-slate-500">No leave requests found.</td></tr>
//             ) : (
//               filteredEmployees.map((leave) => (
//                 <tr key={leave.id} className="hover:bg-slate-50/70 transition-colors group">
//                   <td className="py-3 px-4">
//                     <div className="flex items-center gap-3">
//                       <img src={`https://ui-avatars.com/api/?background=f1f5f9&color=0098F1&name=${encodeURIComponent(leave.employeeName || "User")}`} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
//                       <span className="font-semibold text-slate-800">{leave.employeeName}</span>
//                     </div>
//                   </td>
//                   <td className="py-3 px-4 text-slate-600">
//                     {dayjs(leave.fromDate).format("DD MMM")} - {dayjs(leave.toDate).format("DD MMM, YYYY")}
//                   </td>
//                   <td className="py-3 px-4 text-center font-medium text-slate-700">{leave.totalDays}</td>
//                   <td className="py-3 px-4 text-center text-slate-500 text-xs">{leave.halfDay || "Full Day"}</td>
//                   <td className="py-3 px-4 text-slate-600 max-w-[200px] truncate" title={leave.reason}>{leave.reason || "—"}</td>
//                   <td className="py-3 px-4">{getStatusBadge(leave.status)}</td>
//                   <td className="py-3 px-4 text-right">
//                     {leave.status === "pending" ? (
//                       <select
//                         onChange={(e) => handleStatusChange(leave.id, e.target.value)}
//                         defaultValue="pending"
//                         className="bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg px-2 py-1.5 outline-none focus:border-[#0098F1] focus:ring-1 focus:ring-[#0098F1] cursor-pointer"
//                       >
//                         <option value="pending" disabled>Take Action</option>
//                         <option value="approved" className="text-emerald-600">Approve</option>
//                         <option value="rejected" className="text-rose-600">Reject</option>
//                       </select>
//                     ) : (
//                       <span className="text-xs text-slate-400 font-medium">Processed</span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default LeaveLogs;




import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { FiSearch, FiDownload, FiCheck, FiX, FiClock, FiInbox } from "react-icons/fi";
import { leavesAPI } from "../../../../services/api";
import { useTheme } from "../../../../context/ThemeContext";

const LeaveLogs = ({ leaveType }) => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const avatarUrl = (name) => {
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "User")}`;
  };

  useEffect(() => { fetchLeaves(); }, [leaveType]);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const res = await leavesAPI.allLeaves({});
      const allLeaves = Array.isArray(res.data) ? res.data : [];
      setLeaves(allLeaves.filter((l) => l.leaveType === leaveType));
    } catch (err) {
      toast.error("Failed to load leave requests");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      if (newStatus === "approved") {
        await leavesAPI.approve(id, { comment: "Approved by HR" });
      } else if (newStatus === "rejected") {
        await leavesAPI.reject(id, { comment: "Rejected by HR" });
      }
      toast.success(`Leave ${newStatus} successfully`);
      fetchLeaves();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to update status");
    }
  };

  const exportToExcel = () => {
    const rows = leaves.map((l) => ({
      Employee: l.employeeName,
      Type: l.leaveType,
      Start: dayjs(l.fromDate).format("DD MMM YYYY"),
      End: dayjs(l.toDate).format("DD MMM YYYY"),
      Days: l.totalDays,
      HalfDay: l.halfDay || "Full Day",
      Status: l.status,
      Reason: l.reason,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Leaves");
    saveAs(new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })], { type: "application/octet-stream" }), `${leaveType}_leaves.xlsx`);
  };

  const filteredEmployees = leaves.filter((l) =>
    Object.values(l).some((val) => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusBadge = (status) => {
    const base = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border backdrop-blur-md";
    switch (status) {
      case "approved": return <span className={`${base} bg-emerald-500/10 text-emerald-500 border-emerald-500/20`}><FiCheck size={12}/> Approved</span>;
      case "rejected": return <span className={`${base} bg-rose-500/10 text-rose-500 border-rose-500/20`}><FiX size={12}/> Rejected</span>;
      case "cancelled": return <span className={`${base} bg-slate-500/10 text-slate-500 border-slate-500/20`}>Cancelled</span>;
      default: return <span className={`${base} bg-amber-500/10 text-amber-500 border-amber-500/20`}><FiClock size={12}/> Pending</span>;
    }
  };

  return (
    <div className="rounded-2xl border shadow-sm overflow-hidden backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
      <div className="p-4 border-b flex flex-col sm:flex-row justify-between items-center gap-3" style={{ borderColor: "var(--glass-border)" }}>
        <div className="relative w-full sm:max-w-xs">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={16} style={{ color: "var(--glass-text)" }} />
          <input
            type="text"
            placeholder="Search employee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 pl-9 pr-4 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
            style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
          />
        </div>
        <button
          onClick={exportToExcel}
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm hover:bg-black/5"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
        >
          <FiDownload size={16} /> Export
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="border-b" style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}>
            <tr>
              {["Employee", "Duration", "Days", "Type", "Reason", "Status"].map((h) => (
                <th key={h} className={`py-3 px-5 text-[11px] font-bold uppercase tracking-wider ${h === "Days" || h === "Type" ? "text-center" : ""}`} style={{ color: "var(--glass-text-muted)" }}>
                  {h}
                </th>
              ))}
              <th className="py-3 px-5 text-[11px] font-bold uppercase tracking-wider text-right" style={{ color: "var(--glass-text-muted)" }}>
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
            {loading ? (
              <tr><td colSpan={7} className="py-16 text-center">
                <div className="flex flex-col items-center justify-center">
                  <div className="w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-3"></div>
                  <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading requests...</p>
                </div>
              </td></tr>
            ) : filteredEmployees.length === 0 ? (
              <tr><td colSpan={7} className="py-16 text-center">
                <div className="flex flex-col items-center justify-center" style={{ color: "var(--glass-text-muted)" }}>
                  <FiInbox size={32} className="mb-3 opacity-30" />
                  <p className="text-sm font-medium">No leave requests found.</p>
                </div>
              </td></tr>
            ) : (
              filteredEmployees.map((leave) => (
                <tr key={leave.id} className="hover:bg-black/5 transition-colors group">
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-3">
                      <img src={avatarUrl(leave.employeeName)} alt="" className="w-9 h-9 rounded-full border border-white/50 shadow-sm" />
                      <span className="font-semibold" style={{ color: "var(--glass-text)" }}>{leave.employeeName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-5 font-medium" style={{ color: "var(--glass-text)" }}>
                    {dayjs(leave.fromDate).format("DD MMM")} - {dayjs(leave.toDate).format("DD MMM, YYYY")}
                  </td>
                  <td className="py-3 px-5 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold"
                          style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
                      {leave.totalDays}
                    </span>
                  </td>
                  <td className="py-3 px-5 text-center text-xs font-medium opacity-80" style={{ color: "var(--glass-text)" }}>{leave.halfDay || "Full Day"}</td>
                  <td className="py-3 px-5 max-w-[200px] truncate opacity-80" title={leave.reason} style={{ color: "var(--glass-text)" }}>{leave.reason || "—"}</td>
                  <td className="py-3 px-5">{getStatusBadge(leave.status)}</td>
                  <td className="py-3 px-5 text-right">
                    {leave.status === "pending" ? (
                      <select
                        onChange={(e) => handleStatusChange(leave.id, e.target.value)}
                        defaultValue="pending"
                        className="text-xs font-bold rounded-lg px-3 py-1.5 outline-none cursor-pointer transition-all focus:ring-2 focus:ring-[var(--primary)]"
                        style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                      >
                        <option value="pending" disabled>Take Action</option>
                        <option value="approved" className="text-emerald-600">Approve</option>
                        <option value="rejected" className="text-rose-600">Reject</option>
                      </select>
                    ) : (
                      <span className="text-xs font-medium italic opacity-60" style={{ color: "var(--glass-text)" }}>Processed</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaveLogs;