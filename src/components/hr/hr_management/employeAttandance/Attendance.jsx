// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { FaSearch, FaFilter, FaFileExport } from "react-icons/fa";
// import axios from 'axios';
// //import { API_BASE_URL } from "../../../../Config/api";
// import * as XLSX from 'xlsx';

// function Attendance() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filter, setFilter] = useState("All");
//   const [attendanceData, setAttendanceData] = useState([]);
//   const jwt = localStorage.getItem("hrJwt");
//   const today = new Date();
//   const currentYear = today.getFullYear();
//   const currentMonth = today.getMonth() + 1;
//   const [searchYear, setSearchYear] = useState(currentYear);
//   const [searchMonth, setSearchMonth] = useState(currentMonth);
//   const [searchDay, setSearchDay] = useState("");

//   useEffect(() => {
//     const fetchAttendanceData = async () => {
//       try {
//         const response = await axios.get(`${API_BASE_URL}/api/attendance`, {
//           headers: {
//             "Authorization": `Bearer ${jwt}`,
//           }
//         });
//         setAttendanceData(response.data);
//         console.log(response.data);
//       } catch (error) {
//         console.error('Error fetching attendance data:', error);
//       }
//     };
//     fetchAttendanceData();
//   }, [jwt]);

//   const formatTime = (totalHours, totalMinutes, totalSeconds) => {
//     const hours = totalHours % 60;
//     const minutes = totalMinutes % 60;
//     const seconds = totalSeconds % 60;

//     return `${hours} hours, ${minutes} mins, ${seconds} secs`;
//   };

//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   const handleFilterChange = (e) => {
//     setFilter(e.target.value);
//   };

//   const normalizeString = (str) => {
//     return str.toLowerCase().replace(/[^a-z0-9]/g, ''); // Convert to lowercase and remove non-alphanumeric characters
//   };

//   const filteredData = attendanceData.filter((entry) => {
//     const entryDate = new Date(entry.punchIn);
//     const matchesYear = searchYear ? entryDate.getFullYear() === parseInt(searchYear) : true;
//     const matchesMonth = searchMonth ? entryDate.getMonth() + 1 === parseInt(searchMonth) : true;
//     const matchesDay = searchDay ? entryDate.getDate() === parseInt(searchDay) : true;
//     // Normalize the search query and data entries
//     const normalizedSearchQuery = normalizeString(searchQuery);
//     const normalizedEmployeeName = normalizeString(entry.employeeName);
//     const normalizedEmployeeId = normalizeString(entry.employeeId);

//     const matchesEmployee = normalizedEmployeeName.includes(normalizedSearchQuery) ||
//       normalizedEmployeeId.includes(normalizedSearchQuery);

//     return matchesYear && matchesMonth && matchesDay && matchesEmployee;
//   }).sort((a, b) => new Date(b.punchIn) - new Date(a.punchIn));

//   const exportToExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(filteredData.map(entry => ({
//       "Employee Name": entry.employeeName,
//       "Employee ID": entry.employeeId,
//       "PunchIn": new Date(entry.punchIn).toLocaleString(),
//       "PunchOut": new Date(entry.punchOut).toLocaleString(),
//       "Production Time": `${entry.productionHours} hours, ${entry.productionMinutes} mins, ${entry.productionSeconds} secs`,
//       "Break Time": `${entry.breakHours} hours, ${entry.breakMinutes} mins, ${entry.breakSeconds} secs`,
//       "Working Time": `${entry.workingHours} hours, ${entry.workingMinutes} mins, ${entry.workingSeconds} secs`,
//       "Overtime": `${entry.overtime} hours`
//     })), { header: ["Employee Name", "Employee ID", "PunchIn", "PunchOut", "Production Time", "Break Time", "Working Time", "Overtime"] });

//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Attendance Data");

//     XLSX.writeFile(wb, "AttendanceData.xlsx");
//   };

//   return (
//     <div id="main" className="min-h-screen p-4 mt-4">
//       <div className="">
//         <p className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//           Hr Management / Employee / Attendance
//         </p>
//       </div>
//       <div className="flex flex-wrap items-center justify-center mb-4 space-x-4">
//         <div className="relative">
//           <input
//             type="search"
//             placeholder="Search by employee name..."
//             onChange={handleSearchChange}
//             className="pl-10 pr-4 py-2 w-full sm:w-80 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//           />
//           <FaSearch className="absolute top-3 left-3 text-gray-500" />
//         </div>

//         {/* Year Filter */}
//         <div className="relative mt-4 sm:mt-0">
//           <select
//             onChange={(e) => setSearchYear(e.target.value)}
//             className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//             value={searchYear}
//           >
//             <option value="">Select Year</option>
//             {Array.from(new Set(attendanceData.map(entry => new Date(entry.punchIn).getFullYear()))).map(year => (
//               <option key={year} value={year}>{year}</option>
//             ))}
//           </select>
//         </div>

//         {/* Month Filter */}
//         <div className="relative mt-4 sm:mt-0">
//           <select
//             onChange={(e) => setSearchMonth(e.target.value)}
//             className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//             value={searchMonth}
//           >
//             <option value="">Select Month</option>
//             {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
//               <option key={month} value={month}>
//                 {new Date(0, month - 1).toLocaleString('default', { month: 'long' })}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Day Filter */}
//         <div className="relative mt-4 sm:mt-0">
//           <select
//             onChange={(e) => setSearchDay(e.target.value)}
//             className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//           >
//             <option value="">Select Day</option>
//             {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
//               <option key={day} value={day}>{day}</option>
//             ))}
//           </select>
//         </div>

//         {/* Filter Selection */}
//         <div className="relative mt-4 sm:mt-0">
//           <div className="flex items-center">
//             <FaFilter className="text-blue-500 h-6 w-6" />
//             <select
//               onChange={handleFilterChange}
//               className="ml-2 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="All">All</option>
//               <option value="Present">Present</option>
//               <option value="Absent">Absent</option>
//               <option value="Weekend">Weekend</option>
//               <option value="Holiday">Holiday</option>
//               <option value="Timeoff">Timeoff</option>
//               <option value="Overtime">Overtime</option>
//               <option value="Lop">Lop (Missing)</option>
//               <option value="Late">Late Count</option>
//               <option value="Early">Early Count</option>
//             </select>
//           </div>
//         </div>
//         <div className="relative mt-4 sm:mt-0">
//           <button
//             onClick={exportToExcel}
//             className="flex items-center p-2 border border-gray-300 rounded-lg bg-[#0098F1] text-white hover:bg-[#0098F1] focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//           >
//             <FaFileExport className="mr-2" />
//             Export to Excel
//           </button>
//         </div>
//       </div>

//       <div
//         id="table"
//         className="overflow-x-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098F1]"
//       >
//         <table className="min-w-full bg-white text-nowrap">
//           <thead className="bg-[#0098F1] text-white">
//             <tr className="border border-[#0098F1]">
//               {/* Table Headers */}
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Employee Name
//               </th>
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Employee ID
//               </th>
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Punch In
//               </th>
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Punch Out
//               </th>
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Production Time
//               </th>
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Break Time
//               </th>
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Working Time
//               </th>
//               <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                 Overtime
//               </th>
//             </tr>
//           </thead>
//           <tbody className="text-sm">
//             {filteredData.length > 0 ? (
//               filteredData.map((entry, index) => (
//                 <tr
//                   key={index}
//                   // className={`${index % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#F5F5F5]"
//                   //   } hover:bg-gray-200`}
//                   className="border border-[#0098F1]"
//                 >
//                   {/* <td className="px-4 py-2 border-b text-center sticky left-0 z-10 bg-inherit">
//                     {entry.employeeName}
//                   </td> */}
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {entry.employeeName}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {entry.employeeId}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {new Date(entry.punchIn).toLocaleString()}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {new Date(entry.punchOut).toLocaleString()}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {formatTime(entry.productionHours, entry.productionMinutes, entry.productionSeconds)}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {formatTime(entry.breakHours, entry.breakMinutes, entry.breakSeconds)}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {formatTime(entry.workingHours, entry.workingMinutes, entry.workingSeconds)}
//                   </td>
//                   <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                     {entry.overtime} hours
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   className="px-4 py-2 border-b text-center"
//                   colSpan="8"
//                 >
//                   No records found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Attendance;




// /* eslint-disable no-unused-vars */
// import { useState, useEffect, useMemo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { FaSearch, FaFilter, FaFileExport, FaCalendarDay } from "react-icons/fa";
// import * as XLSX from "xlsx";
// import {
//   fetchAttendance,
//   selectAttendanceList,
//   selectAttendanceLoading,
// } from "../../../../store/slices/attendanceSlice";

// const fmtTime = (h, m, s) => `${h || 0}h ${m || 0}m ${s || 0}s`;

// const normalizeStr = (s) =>
//   String(s || "")
//     .toLowerCase()
//     .replace(/[^a-z0-9]/g, "");

// // Helper to check if punch in is late (after 9:30 AM)
// const checkIfLate = (punchInIso) => {
//   if (!punchInIso) return false;
//   const d = new Date(punchInIso);
//   const hours = d.getHours();
//   const minutes = d.getMinutes();
//   return hours > 9 || (hours === 9 && minutes > 30);
// };

// function Attendance() {
//   const dispatch = useDispatch();
//   const attendanceData = useSelector(selectAttendanceList) || [];
//   const loading = useSelector(selectAttendanceLoading);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchYear, setSearchYear] = useState("");
//   const [searchMonth, setSearchMonth] = useState("");
//   const [searchDay, setSearchDay] = useState("");
//   const [filter, setFilter] = useState("All");

//   useEffect(() => {
//     dispatch(fetchAttendance());
//   }, [dispatch]);

//   const handleSearchChange = (e) => setSearchQuery(e.target.value);
//   const handleFilterChange = (e) => setFilter(e.target.value);

//   // ✅ Function to filter by today's date
//   const handleTodayFilter = () => {
//     const today = new Date();
//     setSearchYear(today.getFullYear().toString());
//     setSearchMonth((today.getMonth() + 1).toString());
//     setSearchDay(today.getDate().toString());
//   };

//   // ✅ Filtering Logic
//   const filteredData = useMemo(() => {
//     return attendanceData
//       .filter((entry) => {
//         const hasPunchIn = !!entry.punchIn;
//         const entryDate = hasPunchIn ? new Date(entry.punchIn) : null;

//         // Year / Month / Day Filter
//         if (searchYear && (!entryDate || entryDate.getFullYear() !== parseInt(searchYear, 10))) return false;
//         if (searchMonth && (!entryDate || entryDate.getMonth() + 1 !== parseInt(searchMonth, 10))) return false;
//         if (searchDay && (!entryDate || entryDate.getDate() !== parseInt(searchDay, 10))) return false;

//         // Search Query Filter (Name or ID)
//         const q = normalizeStr(searchQuery);
//         if (q) {
//           const name = normalizeStr(entry.employeeName);
//           const id = normalizeStr(entry.employeeId);
//           if (!name.includes(q) && !id.includes(q)) return false;
//         }

//         // Status Filter
//         if (filter === "Present" && !hasPunchIn) return false;
//         if (filter === "Overtime" && !(entry.overtime > 0)) return false;
//         if (filter === "Late" && !checkIfLate(entry.punchIn)) return false;

//         return true;
//       })
//       .sort((a, b) => {
//         if (!a.punchIn) return 1;
//         if (!b.punchIn) return -1;
//         return new Date(b.punchIn) - new Date(a.punchIn);
//       });
//   }, [attendanceData, searchQuery, searchYear, searchMonth, searchDay, filter]);

//   const availableYears = useMemo(() => {
//     return Array.from(
//       new Set(
//         attendanceData
//           .map((e) => e.punchIn && new Date(e.punchIn).getFullYear())
//           .filter(Boolean)
//       )
//     ).sort((a, b) => b - a);
//   }, [attendanceData]);

//   const filtersActive =
//     searchQuery !== "" ||
//     searchYear !== "" ||
//     searchMonth !== "" ||
//     searchDay !== "" ||
//     filter !== "All";

//   const clearFilters = () => {
//     setSearchQuery("");
//     setSearchYear("");
//     setSearchMonth("");
//     setSearchDay("");
//     setFilter("All");
//   };

//   const exportToExcel = () => {
//     const rows = filteredData.map((entry) => ({
//       "Employee Name": entry.employeeName || "",
//       "Employee ID": entry.employeeId || "",
//       PunchIn: entry.punchIn ? new Date(entry.punchIn).toLocaleString() : "",
//       PunchOut: entry.punchOut ? new Date(entry.punchOut).toLocaleString() : "",
//       "Production Time": fmtTime(entry.productionHours, entry.productionMinutes, entry.productionSeconds),
//       "Break Time": fmtTime(entry.breakHours, entry.breakMinutes, entry.breakSeconds),
//       "Working Time": fmtTime(entry.workingHours, entry.workingMinutes, entry.workingSeconds),
//       Overtime: `${entry.overtime || 0} hours`,
//     }));

//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Attendance");
//     XLSX.writeFile(wb, "AttendanceData.xlsx");
//   };

//   return (
//     <div id="main" className="min-h-screen p-4 mt-4">
//       <div>
//         <p className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//           HR Management / Employee / Attendance
//         </p>
//       </div>

//       {/* Filters */}
//       <div className="flex flex-wrap items-center justify-center mb-4 gap-3">
//         <div className="relative">
//           <input
//             type="search"
//             placeholder="Search by employee name or ID..."
//             value={searchQuery}
//             onChange={handleSearchChange}
//             className="pl-10 pr-4 py-2 w-full sm:w-80 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//           />
//           <FaSearch className="absolute top-3 left-3 text-gray-500" />
//         </div>

//         {/* ✅ Today Button */}
//         <button
//           onClick={handleTodayFilter}
//           className="flex items-center gap-2 p-2 border border-[#0098F1] text-[#0098F1] rounded-lg hover:bg-[#0098F1] hover:text-white transition font-medium"
//           title="Filter by Today's Date"
//         >
//           <FaCalendarDay />
//           Today
//         </button>

//         <select
//           value={searchYear}
//           onChange={(e) => setSearchYear(e.target.value)}
//           className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//         >
//           <option value="">All Years</option>
//           {availableYears.map((y) => (
//             <option key={y} value={y}>
//               {y}
//             </option>
//           ))}
//         </select>

//         <select
//           value={searchMonth}
//           onChange={(e) => setSearchMonth(e.target.value)}
//           className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//         >
//           <option value="">All Months</option>
//           {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
//             <option key={m} value={m}>
//               {new Date(0, m - 1).toLocaleString("default", { month: "long" })}
//             </option>
//           ))}
//         </select>

//         <select
//           value={searchDay}
//           onChange={(e) => setSearchDay(e.target.value)}
//           className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0098F1]"
//         >
//           <option value="">All Days</option>
//           {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
//             <option key={d} value={d}>
//               {d}
//             </option>
//           ))}
//         </select>

//         <div className="flex items-center">
//           <FaFilter className="text-blue-500 h-6 w-6" />
//           <select
//             value={filter}
//             onChange={handleFilterChange}
//             className="ml-2 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="All">All Records</option>
//             <option value="Present">Present (Punched In)</option>
//             <option value="Overtime">Overtime (&gt;0 hrs)</option>
//             <option value="Late">Late (After 9:30 AM)</option>
//           </select>
//         </div>

//         {filtersActive && (
//           <button
//             onClick={clearFilters}
//             className="px-4 py-2 rounded-lg border border-[#0098F1] text-[#0098F1] hover:bg-[#0098F1] hover:text-white transition"
//           >
//             Clear Filters
//           </button>
//         )}

//         <button
//           onClick={exportToExcel}
//           className="flex items-center p-2 border border-gray-300 rounded-lg bg-[#0098F1] text-white hover:opacity-90"
//         >
//           <FaFileExport className="mr-2" />
//           Export to Excel
//         </button>
//       </div>

//       {/* Table */}
//       <div
//         id="table"
//         className="overflow-x-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098F1]"
//       >
//         {loading ? (
//           <div className="p-6 text-center text-gray-500">Loading...</div>
//         ) : (
//           <table className="min-w-full bg-white text-nowrap">
//             <thead className="bg-[#0098F1] text-white">
//               <tr className="border border-[#0098F1]">
//                 {[
//                   "Employee Name",
//                   "Employee ID",
//                   "Punch In",
//                   "Punch Out",
//                   "Production Time",
//                   "Break Time",
//                   "Working Time",
//                   "Overtime",
//                 ].map((h) => (
//                   <th
//                     key={h}
//                     className="py-3 px-4 border-r border-white text-center text-sm font-medium"
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="text-sm">
//               {filteredData.length === 0 ? (
//                 <tr>
//                   <td className="px-4 py-6 text-center text-gray-500" colSpan={8}>
//                     No records match your filters.
//                   </td>
//                 </tr>
//               ) : (
//                 filteredData.map((entry, index) => (
//                   <tr
//                     key={entry.id || index}
//                     className="border border-[#0098F1] hover:bg-gray-100"
//                   >
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {entry.employeeName || "—"}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {entry.employeeId || "—"}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {entry.punchIn
//                         ? new Date(entry.punchIn).toLocaleString()
//                         : "—"}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {entry.punchOut
//                         ? new Date(entry.punchOut).toLocaleString()
//                         : "—"}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {fmtTime(
//                         entry.productionHours,
//                         entry.productionMinutes,
//                         entry.productionSeconds
//                       )}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {fmtTime(
//                         entry.breakHours,
//                         entry.breakMinutes,
//                         entry.breakSeconds
//                       )}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {fmtTime(
//                         entry.workingHours,
//                         entry.workingMinutes,
//                         entry.workingSeconds
//                       )}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] text-center">
//                       {entry.overtime || 0} hours
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Attendance;





// /* eslint-disable no-unused-vars */
// import { useState, useEffect, useMemo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   FiSearch, FiFilter, FiDownload, FiCalendar,
//   FiClock, FiX, FiInbox, FiAlertCircle
// } from "react-icons/fi";
// import * as XLSX from "xlsx";
// import {
//   fetchAttendance,
//   selectAttendanceList,
//   selectAttendanceLoading,
// } from "../../../../store/slices/attendanceSlice";
// import { useTheme } from "../../../../context/ThemeContext";

// const fmtTime = (h, m, s) => `${h || 0}h ${m || 0}m ${s || 0}s`;

// const normalizeStr = (s) =>
//   String(s || "")
//     .toLowerCase()
//     .replace(/[^a-z0-9]/g, "");

// const checkIfLate = (punchInIso) => {
//   if (!punchInIso) return false;
//   const d = new Date(punchInIso);
//   const hours = d.getHours();
//   const minutes = d.getMinutes();
//   return hours > 9 || (hours === 9 && minutes > 30);
// };

// function Attendance() {
//   const { theme, themes } = useTheme();
//   const primaryHex = (themes[theme]?.primary || "#0098F1").replace("#", "");

//   const dispatch = useDispatch();
//   const attendanceData = useSelector(selectAttendanceList) || [];
//   const loading = useSelector(selectAttendanceLoading);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchYear, setSearchYear] = useState("");
//   const [searchMonth, setSearchMonth] = useState("");
//   const [searchDay, setSearchDay] = useState("");
//   const [filter, setFilter] = useState("All");

//   useEffect(() => {
//     dispatch(fetchAttendance());
//   }, [dispatch]);

//   const handleSearchChange = (e) => setSearchQuery(e.target.value);
//   const handleFilterChange = (e) => setFilter(e.target.value);

//   const handleTodayFilter = () => {
//     const today = new Date();
//     setSearchYear(today.getFullYear().toString());
//     setSearchMonth((today.getMonth() + 1).toString());
//     setSearchDay(today.getDate().toString());
//   };

//   const filteredData = useMemo(() => {
//     return attendanceData
//       .filter((entry) => {
//         const hasPunchIn = !!entry.punchIn;
//         const entryDate = hasPunchIn ? new Date(entry.punchIn) : null;

//         if (searchYear && (!entryDate || entryDate.getFullYear() !== parseInt(searchYear, 10))) return false;
//         if (searchMonth && (!entryDate || entryDate.getMonth() + 1 !== parseInt(searchMonth, 10))) return false;
//         if (searchDay && (!entryDate || entryDate.getDate() !== parseInt(searchDay, 10))) return false;

//         const q = normalizeStr(searchQuery);
//         if (q) {
//           const name = normalizeStr(entry.employeeName);
//           const id = normalizeStr(entry.employeeId);
//           if (!name.includes(q) && !id.includes(q)) return false;
//         }

//         if (filter === "Present" && !hasPunchIn) return false;
//         if (filter === "Overtime" && !(entry.overtime > 0)) return false;
//         if (filter === "Late" && !checkIfLate(entry.punchIn)) return false;

//         return true;
//       })
//       .sort((a, b) => {
//         if (!a.punchIn) return 1;
//         if (!b.punchIn) return -1;
//         return new Date(b.punchIn) - new Date(a.punchIn);
//       });
//   }, [attendanceData, searchQuery, searchYear, searchMonth, searchDay, filter]);

//   const availableYears = useMemo(() => {
//     return Array.from(
//       new Set(
//         attendanceData
//           .map((e) => e.punchIn && new Date(e.punchIn).getFullYear())
//           .filter(Boolean)
//       )
//     ).sort((a, b) => b - a);
//   }, [attendanceData]);

//   const filtersActive =
//     searchQuery !== "" ||
//     searchYear !== "" ||
//     searchMonth !== "" ||
//     searchDay !== "" ||
//     filter !== "All";

//   const clearFilters = () => {
//     setSearchQuery("");
//     setSearchYear("");
//     setSearchMonth("");
//     setSearchDay("");
//     setFilter("All");
//   };

//   const exportToExcel = () => {
//     const rows = filteredData.map((entry) => ({
//       "Employee Name": entry.employeeName || "",
//       "Employee ID": entry.employeeId || "",
//       PunchIn: entry.punchIn ? new Date(entry.punchIn).toLocaleString() : "",
//       PunchOut: entry.punchOut ? new Date(entry.punchOut).toLocaleString() : "",
//       "Production Time": fmtTime(entry.productionHours, entry.productionMinutes, entry.productionSeconds),
//       "Break Time": fmtTime(entry.breakHours, entry.breakMinutes, entry.breakSeconds),
//       "Working Time": fmtTime(entry.workingHours, entry.workingMinutes, entry.workingSeconds),
//       Overtime: `${entry.overtime || 0} hours`,
//       Status: checkIfLate(entry.punchIn) ? "Late" : "On Time",
//     }));

//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Attendance");
//     XLSX.writeFile(wb, "AttendanceData.xlsx");
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto app-bg-tint rounded-2xl">

//       {/* ─── Page Header ─── */}
//       <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//         <div>
//           <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>
//             HR · Management
//           </p>
//           <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>Attendance</h1>
//           <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//             Track employee work hours, punch-ins, and overtime.
//           </p>
//         </div>
//         <button
//           onClick={exportToExcel}
//           className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm backdrop-blur-md hover:bg-black/5"
//           style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//         >
//           <FiDownload size={16} /> Export to Excel
//         </button>
//       </div>

//       {/* ─── Filter Toolbar ─── */}
//       <div className="rounded-2xl border shadow-sm p-4 mb-6 backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
//         <div className="flex flex-wrap items-center gap-3">

//           {/* Search */}
//           <div className="relative w-full md:w-72">
//             <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={16} style={{ color: "var(--glass-text)" }} />
//             <input
//               type="search"
//               placeholder="Search employee or ID..."
//               value={searchQuery}
//               onChange={handleSearchChange}
//               className="w-full h-10 pl-9 pr-4 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary)]"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             />
//           </div>

//           {/* Date Filters */}
//           <div className="flex items-center gap-2 w-full md:w-auto flex-wrap">
//             <button
//               onClick={handleTodayFilter}
//               className="flex items-center gap-2 h-10 px-3 rounded-lg text-sm font-semibold transition-colors shadow-sm whitespace-nowrap hover:bg-black/5"
//               style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//               title="Filter by Today's Date"
//             >
//               <FiCalendar size={14} /> Today
//             </button>

//             <select
//               value={searchYear}
//               onChange={(e) => setSearchYear(e.target.value)}
//               className="h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <option value="">All Years</option>
//               {availableYears.map((y) => (
//                 <option key={y} value={y}>{y}</option>
//               ))}
//             </select>

//             <select
//               value={searchMonth}
//               onChange={(e) => setSearchMonth(e.target.value)}
//               className="h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <option value="">All Months</option>
//               {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
//                 <option key={m} value={m}>
//                   {new Date(0, m - 1).toLocaleString("default", { month: "short" })}
//                 </option>
//               ))}
//             </select>

//             <select
//               value={searchDay}
//               onChange={(e) => setSearchDay(e.target.value)}
//               className="h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <option value="">All Days</option>
//               {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
//                 <option key={d} value={d}>{d}</option>
//               ))}
//             </select>
//           </div>

//           {/* Status Filter */}
//           <div className="flex items-center gap-2 w-full md:w-auto ml-auto">
//             <div className="flex items-center gap-2 rounded-lg px-3 h-10 backdrop-blur-md"
//                  style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
//               <FiFilter className="opacity-50" size={14} />
//               <select
//                 value={filter}
//                 onChange={handleFilterChange}
//                 className="bg-transparent text-sm font-medium outline-none cursor-pointer"
//                 style={{ color: "var(--glass-text)" }}
//               >
//                 <option value="All">All Records</option>
//                 <option value="Present">Present Only</option>
//                 <option value="Overtime">Overtime</option>
//                 <option value="Late">Late Arrivals</option>
//               </select>
//             </div>

//             {filtersActive && (
//               <button
//                 onClick={clearFilters}
//                 className="flex items-center gap-1.5 h-10 px-3 text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap hover:bg-rose-500/20"
//               >
//                 <FiX size={14} /> Clear
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ─── Data Table ─── */}
//       <div className="rounded-2xl border shadow-sm overflow-hidden backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
//         {loading ? (
//           <div className="py-20 flex flex-col items-center justify-center">
//             <div className="w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4"></div>
//             <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading attendance records...</p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm text-left whitespace-nowrap">
//               <thead className="border-b" style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}>
//                 <tr>
//                   {["Employee", "Punch In", "Punch Out", "Production", "Break", "Working Time", "Overtime", "Status"].map((h) => (
//                     <th key={h} className={`py-3 px-5 text-[11px] font-semibold uppercase tracking-wider ${
//                       ["Production", "Break", "Working Time", "Overtime", "Status"].includes(h) ? "text-center" : ""
//                     }`} style={{ color: "var(--glass-text-muted)" }}>
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
//                 {filteredData.length === 0 ? (
//                   <tr>
//                     <td colSpan={8} className="py-16 text-center">
//                       <div className="flex flex-col items-center justify-center" style={{ color: "var(--glass-text-muted)" }}>
//                         <FiInbox size={32} className="mb-3 opacity-20" />
//                         <p className="text-sm font-medium">No records found</p>
//                         <p className="text-xs mt-1">Try adjusting your filters or date range.</p>
//                       </div>
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredData.map((entry, index) => {
//                     const isLate = checkIfLate(entry.punchIn);
//                     const hasOvertime = entry.overtime > 0;

//                     return (
//                       <tr key={entry.id || index} className="hover:bg-black/5 transition-colors group">
//                         <td className="py-3 px-5">
//                           <div className="flex items-center gap-3">
//                             <img
//                               src={`https://ui-avatars.com/api/?background=f1f5f9&color=${primaryHex}&name=${encodeURIComponent(entry.employeeName || "User")}`}
//                               alt=""
//                               className="w-8 h-8 rounded-full border border-white/50 shadow-sm"
//                             />
//                             <div>
//                               <p className="font-semibold" style={{ color: "var(--glass-text)" }}>{entry.employeeName || "—"}</p>
//                               <p className="text-[11px] font-medium opacity-60" style={{ color: "var(--glass-text)" }}>ID: {entry.employeeId || "—"}</p>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="py-3 px-5 font-medium" style={{ color: "var(--glass-text)" }}>
//                           {entry.punchIn ? new Date(entry.punchIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "—"}
//                           <span className="text-[10px] opacity-60 block">{entry.punchIn ? new Date(entry.punchIn).toLocaleDateString() : ""}</span>
//                         </td>
//                         <td className="py-3 px-5 font-medium" style={{ color: "var(--glass-text)" }}>
//                           {entry.punchOut ? new Date(entry.punchOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "—"}
//                         </td>
//                         <td className="py-3 px-5 text-center opacity-80" style={{ color: "var(--glass-text)" }}>
//                           {fmtTime(entry.productionHours, entry.productionMinutes, entry.productionSeconds)}
//                         </td>
//                         <td className="py-3 px-5 text-center opacity-80" style={{ color: "var(--glass-text)" }}>
//                           {fmtTime(entry.breakHours, entry.breakMinutes, entry.breakSeconds)}
//                         </td>
//                         <td className="py-3 px-5 text-center">
//                           <span className="inline-flex items-center justify-center px-2 py-1 rounded-md font-bold text-xs"
//                                 style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
//                             {fmtTime(entry.workingHours, entry.workingMinutes, entry.workingSeconds)}
//                           </span>
//                         </td>
//                         <td className="py-3 px-5 text-center">
//                           {hasOvertime ? (
//                             <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-purple-500/10 text-purple-500 font-bold text-xs border border-purple-500/20">
//                               <FiClock size={12} /> {entry.overtime}h
//                             </span>
//                           ) : (
//                             <span className="opacity-40" style={{ color: "var(--glass-text)" }}>—</span>
//                           )}
//                         </td>
//                         <td className="py-3 px-5 text-center">
//                           {isLate ? (
//                             <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-500 border border-rose-500/20">
//                               <FiAlertCircle size={12} /> Late
//                             </span>
//                           ) : entry.punchIn ? (
//                             <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
//                               On Time
//                             </span>
//                           ) : (
//                             <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-500/10 text-slate-500 border border-slate-500/20">
//                               Absent
//                             </span>
//                           )}
//                         </td>
//                       </tr>
//                     );
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Attendance;








// // src/components/hr/hr_management/employeAttandance/Attendance.jsx
// /* eslint-disable no-unused-vars */
// import { useState, useEffect, useMemo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   FiSearch, FiFilter, FiDownload, FiCalendar,
//   FiClock, FiX, FiInbox, FiAlertCircle, FiImage, FiCamera,
//   FiUsers, FiUser,
// } from "react-icons/fi";
// import * as XLSX from "xlsx";
// import {
//   fetchAttendance,
//   selectAttendanceList,
//   selectAttendanceLoading,
// } from "../../../../store/slices/attendanceSlice";
// import { useTheme } from "../../../../context/ThemeContext";

// /* ───────────────────────── helpers ───────────────────────── */

// const fmtTime = (h, m, s) => `${h || 0}h ${m || 0}m ${s || 0}s`;

// const normalizeStr = (s) =>
//   String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// const checkIfLate = (punchInIso) => {
//   if (!punchInIso) return false;
//   const d = new Date(punchInIso);
//   const hours = d.getHours();
//   const minutes = d.getMinutes();
//   return hours > 9 || (hours === 9 && minutes > 30);
// };

// const fmtDate = (v) => {
//   if (!v) return "—";
//   const d = new Date(v);
//   if (Number.isNaN(d.getTime())) return String(v);
//   return d.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const fmtTimeOnly = (v) => {
//   if (!v) return "—";
//   const d = new Date(v);
//   if (Number.isNaN(d.getTime())) return "—";
//   return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
// };

// // ✅ Helper to ensure image URLs point to the backend
// const getImageUrl = (url) => {
//   if (!url) return "";
//   if (url.startsWith("http")) return url; // Already absolute
  
//   // Fallback to localhost:8000 if env variable is missing
//   const BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || "http://localhost:8000";
  
//   // Clean up slashes to avoid double slashes (//)
//   return `${BASE_URL.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
// };

// /* ───────────────────────── component ───────────────────────── */

// function Attendance() {
//   const { theme, themes } = useTheme();
//   const primaryHex = (themes[theme]?.primary || "#0098F1").replace("#", "");

//   const dispatch = useDispatch();
//   const attendanceData = useSelector(selectAttendanceList) || [];
//   const loading = useSelector(selectAttendanceLoading);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchYear, setSearchYear] = useState("");
//   const [searchMonth, setSearchMonth] = useState("");
//   const [searchDay, setSearchDay] = useState("");
//   const [filter, setFilter] = useState("All");
//   const [lightbox, setLightbox] = useState(null);

//   useEffect(() => {
//     dispatch(fetchAttendance());
//   }, [dispatch]);

//   /* HR sees everyone (backend already scopes to company) */
//   const filteredData = useMemo(() => {
//     return attendanceData
//       .filter((entry) => {
//         const hasPunchIn = !!entry.punchIn;
//         const entryDate = hasPunchIn ? new Date(entry.punchIn) : null;

//         if (searchYear && (!entryDate || entryDate.getFullYear() !== parseInt(searchYear, 10))) return false;
//         if (searchMonth && (!entryDate || entryDate.getMonth() + 1 !== parseInt(searchMonth, 10))) return false;
//         if (searchDay && (!entryDate || entryDate.getDate() !== parseInt(searchDay, 10))) return false;

//         const q = normalizeStr(searchQuery);
//         if (q) {
//           const name = normalizeStr(entry.employeeName);
//           const id = normalizeStr(entry.employeeId);
//           if (!name.includes(q) && !id.includes(q)) return false;
//         }

//         if (filter === "Present" && !hasPunchIn) return false;
//         if (filter === "Overtime" && !(entry.overtime > 0)) return false;
//         if (filter === "Late" && !checkIfLate(entry.punchIn)) return false;

//         return true;
//       })
//       .sort((a, b) => {
//         if (!a.punchIn) return 1;
//         if (!b.punchIn) return -1;
//         return new Date(b.punchIn) - new Date(a.punchIn);
//       });
//   }, [attendanceData, searchQuery, searchYear, searchMonth, searchDay, filter]);

//   const availableYears = useMemo(() => {
//     return Array.from(
//       new Set(
//         attendanceData
//           .map((e) => e.punchIn && new Date(e.punchIn).getFullYear())
//           .filter(Boolean)
//       )
//     ).sort((a, b) => b - a);
//   }, [attendanceData]);

//   /* Quick stats */
//   const stats = useMemo(() => {
//     const total = filteredData.length;
//     const withPhotos = filteredData.filter((r) => r.punchInPhoto || r.punchOutPhoto).length;
//     const late = filteredData.filter((r) => checkIfLate(r.punchIn)).length;
//     const uniqueEmployees = new Set(filteredData.map((r) => r.employeeId).filter(Boolean)).size;
//     return { total, withPhotos, late, uniqueEmployees };
//   }, [filteredData]);

//   const filtersActive =
//     searchQuery !== "" ||
//     searchYear !== "" ||
//     searchMonth !== "" ||
//     searchDay !== "" ||
//     filter !== "All";

//   const clearFilters = () => {
//     setSearchQuery("");
//     setSearchYear("");
//     setSearchMonth("");
//     setSearchDay("");
//     setFilter("All");
//   };

//   const handleTodayFilter = () => {
//     const today = new Date();
//     setSearchYear(today.getFullYear().toString());
//     setSearchMonth((today.getMonth() + 1).toString());
//     setSearchDay(today.getDate().toString());
//   };

//   const exportToExcel = () => {
//     const rows = filteredData.map((entry) => ({
//       "Employee Name": entry.employeeName || "",
//       "Employee ID": entry.employeeId || "",
//       PunchIn: entry.punchIn ? new Date(entry.punchIn).toLocaleString() : "",
//       PunchOut: entry.punchOut ? new Date(entry.punchOut).toLocaleString() : "",
//       "Punch In Photo": entry.punchInPhoto || "",
//       "Punch Out Photo": entry.punchOutPhoto || "",
//       "Production Time": fmtTime(entry.productionHours, entry.productionMinutes, entry.productionSeconds),
//       "Break Time": fmtTime(entry.breakHours, entry.breakMinutes, entry.breakSeconds),
//       "Working Time": fmtTime(entry.workingHours, entry.workingMinutes, entry.workingSeconds),
//       Overtime: `${entry.overtime || 0} hours`,
//       Status: checkIfLate(entry.punchIn) ? "Late" : entry.punchIn ? "On Time" : "Absent",
//     }));

//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Attendance");
//     XLSX.writeFile(wb, `AttendanceData-${new Date().toISOString().slice(0, 10)}.xlsx`);
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto app-bg-tint rounded-2xl">

//       {/* ─── Page Header ─── */}
//       <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//         <div>
//           <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>
//             HR · Management
//           </p>
//           <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>
//             Attendance
//           </h1>
//           <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//             Track employee work hours, punch-ins, captured photos, and overtime.
//           </p>
//         </div>
//         <div className="flex items-center gap-2">
//           <span
//             className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold"
//             style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//           >
//             <FiUsers size={11} /> All Employees
//           </span>
//           <button
//             onClick={exportToExcel}
//             disabled={filteredData.length === 0}
//             className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm backdrop-blur-md hover:bg-black/5 disabled:opacity-40 disabled:cursor-not-allowed"
//             style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//           >
//             <FiDownload size={16} /> Export to Excel
//           </button>
//         </div>
//       </div>

//       {/* ─── Quick Stats ─── */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
//         {[
//           { label: "Records", value: stats.total, tint: "var(--primary)" },
//           { label: "Employees", value: stats.uniqueEmployees, tint: "#10b981" },
//           { label: "With Photos", value: stats.withPhotos, tint: "#8b5cf6" },
//           { label: "Late Arrivals", value: stats.late, tint: "#f43f5e" },
//         ].map((s, i) => (
//           <div
//             key={i}
//             className="rounded-2xl border shadow-sm p-4 backdrop-blur-xl"
//             style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
//           >
//             <p className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>
//               {s.label}
//             </p>
//             <p className="text-2xl font-black mt-1 tabular-nums" style={{ color: s.tint }}>
//               {s.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* ─── Filter Toolbar ─── */}
//       <div
//         className="rounded-2xl border shadow-sm p-4 mb-6 backdrop-blur-xl"
//         style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
//       >
//         <div className="flex flex-wrap items-center gap-3">

//           {/* Search */}
//           <div className="relative w-full md:w-72">
//             <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={16} style={{ color: "var(--glass-text)" }} />
//             <input
//               type="search"
//               placeholder="Search employee or ID..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full h-10 pl-9 pr-4 rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--primary)]"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             />
//           </div>

//           {/* Date Filters */}
//           <div className="flex items-center gap-2 w-full md:w-auto flex-wrap">
//             <button
//               onClick={handleTodayFilter}
//               className="flex items-center gap-2 h-10 px-3 rounded-lg text-sm font-semibold transition-colors shadow-sm whitespace-nowrap hover:bg-black/5"
//               style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//               title="Filter by Today's Date"
//             >
//               <FiCalendar size={14} /> Today
//             </button>

//             <select
//               value={searchYear}
//               onChange={(e) => setSearchYear(e.target.value)}
//               className="h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <option value="">All Years</option>
//               {availableYears.map((y) => (
//                 <option key={y} value={y}>{y}</option>
//               ))}
//             </select>

//             <select
//               value={searchMonth}
//               onChange={(e) => setSearchMonth(e.target.value)}
//               className="h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <option value="">All Months</option>
//               {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
//                 <option key={m} value={m}>
//                   {new Date(0, m - 1).toLocaleString("default", { month: "short" })}
//                 </option>
//               ))}
//             </select>

//             <select
//               value={searchDay}
//               onChange={(e) => setSearchDay(e.target.value)}
//               className="h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <option value="">All Days</option>
//               {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
//                 <option key={d} value={d}>{d}</option>
//               ))}
//             </select>
//           </div>

//           {/* Status Filter */}
//           <div className="flex items-center gap-2 w-full md:w-auto ml-auto">
//             <div
//               className="flex items-center gap-2 rounded-lg px-3 h-10 backdrop-blur-md"
//               style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <FiFilter className="opacity-50" size={14} />
//               <select
//                 value={filter}
//                 onChange={(e) => setFilter(e.target.value)}
//                 className="bg-transparent text-sm font-medium outline-none cursor-pointer"
//                 style={{ color: "var(--glass-text)" }}
//               >
//                 <option value="All">All Records</option>
//                 <option value="Present">Present Only</option>
//                 <option value="Overtime">Overtime</option>
//                 <option value="Late">Late Arrivals</option>
//               </select>
//             </div>

//             {filtersActive && (
//               <button
//                 onClick={clearFilters}
//                 className="flex items-center gap-1.5 h-10 px-3 text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap hover:bg-rose-500/20"
//               >
//                 <FiX size={14} /> Clear
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ─── Data Table ─── */}
//       <div
//         className="rounded-2xl border shadow-sm overflow-hidden backdrop-blur-xl"
//         style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
//       >
//         {loading ? (
//           <div className="py-20 flex flex-col items-center justify-center">
//             <div className="w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4"></div>
//             <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               Loading attendance records...
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm text-left whitespace-nowrap">
//               <thead
//                 className="border-b"
//                 style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}
//               >
//                 <tr>
//                   {[
//                     "Employee",
//                     "Date",
//                     "Punch In",
//                     "Punch Out",
//                     "Photo",
//                     "Production",
//                     "Break",
//                     "Working Time",
//                     "Overtime",
//                     "Status",
//                   ].map((h) => (
//                     <th
//                       key={h}
//                       className={`py-3 px-4 text-[11px] font-semibold uppercase tracking-wider ${
//                         ["Photo", "Production", "Break", "Working Time", "Overtime", "Status"].includes(h)
//                           ? "text-center"
//                           : ""
//                       }`}
//                       style={{ color: "var(--glass-text-muted)" }}
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
//                 {filteredData.length === 0 ? (
//                   <tr>
//                     <td colSpan={10} className="py-16 text-center">
//                       <div className="flex flex-col items-center justify-center" style={{ color: "var(--glass-text-muted)" }}>
//                         <FiInbox size={32} className="mb-3 opacity-20" />
//                         <p className="text-sm font-medium">No records found</p>
//                         <p className="text-xs mt-1">Try adjusting your filters or date range.</p>
//                       </div>
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredData.map((entry, index) => {
//                     const isLate = checkIfLate(entry.punchIn);
//                     const hasOvertime = entry.overtime > 0;

//                     return (
//                       <tr key={entry.id || index} className="hover:bg-black/5 transition-colors group">

//                         {/* Employee */}
//                         <td className="py-3 px-4">
//                           <div className="flex items-center gap-3">
//                             <img
//                               src={`https://ui-avatars.com/api/?background=f1f5f9&color=${primaryHex}&name=${encodeURIComponent(entry.employeeName || "User")}`}
//                               alt=""
//                               className="w-8 h-8 rounded-full border border-white/50 shadow-sm"
//                             />
//                             <div>
//                               <p className="font-semibold" style={{ color: "var(--glass-text)" }}>
//                                 {entry.employeeName || "—"}
//                               </p>
//                               <p className="text-[11px] font-medium opacity-60" style={{ color: "var(--glass-text)" }}>
//                                 ID: {entry.employeeId || "—"}
//                               </p>
//                             </div>
//                           </div>
//                         </td>

//                         {/* Date */}
//                         <td className="py-3 px-4 font-medium" style={{ color: "var(--glass-text)" }}>
//                           {fmtDate(entry.punchIn)}
//                         </td>

//                         {/* Punch In */}
//                         <td className="py-3 px-4 font-medium" style={{ color: "var(--glass-text)" }}>
//                           {fmtTimeOnly(entry.punchIn)}
//                         </td>

//                         {/* Punch Out */}
//                         <td className="py-3 px-4 font-medium" style={{ color: "var(--glass-text)" }}>
//                           {fmtTimeOnly(entry.punchOut)}
//                         </td>

//                         {/* Photos */}
//                         <td className="py-3 px-4 text-center">
//                           <div className="flex items-center justify-center gap-1.5">
//                             {entry.punchInPhoto ? (
//                               <button
//                                 onClick={() => setLightbox({
//                                   src: entry.punchInPhoto,
//                                   label: "Punch In",
//                                   employee: entry.employeeName,
//                                   time: entry.punchIn,
//                                 })}
//                                 title="View punch-in photo"
//                                 className="w-9 h-9 rounded-md overflow-hidden border border-white/40 shadow-sm hover:ring-2 hover:ring-emerald-400 transition-all"
//                               >
//                                 <img src={getImageUrl(entry.punchInPhoto)} alt="punch in" className="w-full h-full object-cover" />
//                               </button>
//                             ) : (
//                               <span
//                                 className="w-9 h-9 rounded-md flex items-center justify-center opacity-40"
//                                 style={{ background: "rgba(0,0,0,0.04)", color: "var(--glass-text)" }}
//                                 title="No punch-in photo"
//                               >
//                                 <FiImage size={13} />
//                               </span>
//                             )}
//                             {entry.punchOutPhoto ? (
//                               <button
//                                 onClick={() => setLightbox({
//                                   src: entry.punchOutPhoto,
//                                   label: "Punch Out",
//                                   employee: entry.employeeName,
//                                   time: entry.punchOut,
//                                 })}
//                                 title="View punch-out photo"
//                                 className="w-9 h-9 rounded-md overflow-hidden border border-white/40 shadow-sm hover:ring-2 hover:ring-pink-400 transition-all"
//                               >
//                                 <img src={getImageUrl(entry.punchOutPhoto)} alt="punch out" className="w-full h-full object-cover" />
//                               </button>
//                             ) : (
//                               <span
//                                 className="w-9 h-9 rounded-md flex items-center justify-center opacity-40"
//                                 style={{ background: "rgba(0,0,0,0.04)", color: "var(--glass-text)" }}
//                                 title="No punch-out photo"
//                               >
//                                 <FiImage size={13} />
//                               </span>
//                             )}
//                           </div>
//                         </td>

//                         {/* Production */}
//                         <td className="py-3 px-4 text-center opacity-80" style={{ color: "var(--glass-text)" }}>
//                           {fmtTime(entry.productionHours, entry.productionMinutes, entry.productionSeconds)}
//                         </td>

//                         {/* Break */}
//                         <td className="py-3 px-4 text-center opacity-80" style={{ color: "var(--glass-text)" }}>
//                           {fmtTime(entry.breakHours, entry.breakMinutes, entry.breakSeconds)}
//                         </td>

//                         {/* Working */}
//                         <td className="py-3 px-4 text-center">
//                           <span
//                             className="inline-flex items-center justify-center px-2 py-1 rounded-md font-bold text-xs"
//                             style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}
//                           >
//                             {fmtTime(entry.workingHours, entry.workingMinutes, entry.workingSeconds)}
//                           </span>
//                         </td>

//                         {/* Overtime */}
//                         <td className="py-3 px-4 text-center">
//                           {hasOvertime ? (
//                             <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-purple-500/10 text-purple-500 font-bold text-xs border border-purple-500/20">
//                               <FiClock size={12} /> {entry.overtime}h
//                             </span>
//                           ) : (
//                             <span className="opacity-40" style={{ color: "var(--glass-text)" }}>—</span>
//                           )}
//                         </td>

//                         {/* Status */}
//                         <td className="py-3 px-4 text-center">
//                           {isLate ? (
//                             <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-500 border border-rose-500/20">
//                               <FiAlertCircle size={12} /> Late
//                             </span>
//                           ) : entry.punchIn ? (
//                             <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
//                               On Time
//                             </span>
//                           ) : (
//                             <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-500/10 text-slate-500 border border-slate-500/20">
//                               Absent
//                             </span>
//                           )}
//                         </td>
//                       </tr>
//                     );
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* ─── Photo Lightbox ─── */}
//       {lightbox && (
//         <div
//           className="fixed inset-0 z-[130] flex items-center justify-center p-4"
//           style={{ background: "rgba(15,23,42,0.85)", backdropFilter: "blur(4px)" }}
//           onClick={() => setLightbox(null)}
//         >
//           <div
//             className="relative max-w-md w-full"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-center justify-between mb-2 text-white">
//               <div className="flex items-center gap-2">
//                 <FiCamera size={14} />
//                 <span className="text-xs font-bold uppercase tracking-wider opacity-80">
//                   {lightbox.label} Photo
//                 </span>
//               </div>
//               {lightbox.employee && (
//                 <span className="inline-flex items-center gap-1.5 text-[11px] opacity-80">
//                   <FiUser size={11} /> {lightbox.employee}
//                   {lightbox.time && (
//                     <span className="opacity-60">· {fmtTimeOnly(lightbox.time)}</span>
//                   )}
//                 </span>
//               )}
//             </div>
//             <img
//               src={getImageUrl(lightbox.src)}
//               alt={lightbox.label}
//               className="w-full rounded-2xl shadow-2xl"
//             />
//             <button
//               onClick={() => setLightbox(null)}
//               className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-lg hover:bg-slate-100"
//               aria-label="Close"
//             >
//               <FiX size={16} />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Attendance;










// // src/employee/options/attendance/Attendance.jsx
// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import {
//   FiLogIn, FiLogOut, FiClock, FiCoffee, FiRefreshCw,
//   FiDownload, FiCalendar, FiX, FiUser, FiChevronDown, FiImage, FiAlertCircle
// } from "react-icons/fi";
// import {
//   fetchAttendance,
//   createAttendance,
//   selectAttendanceList,
//   selectAttendanceLoading,
//   selectAttendanceSaving,
//   clearAttendanceError,
// } from "../../../store/slices/attendanceSlice";
// import { useTheme } from "../../../context/ThemeContext";
// import CameraCapture from "../../../common/CameraCapture";
// import { companySettingsAPI } from "../../../services/api";

// const OFFICE_HOURS = 9;
// const SESSION_KEY = "attendance.session.employee";

// const pad = (n) => String(n).padStart(2, "0");

// const toLocalISO = (d) =>
//   `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T` +
//   `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

// const fmtDate = (value) => {
//   if (!value) return "—";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return String(value);
//   return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
// };

// const fmtTimeOnly = (value) => {
//   if (!value) return "—";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return "—";
//   return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
// };

// const fmtDateTime = (value) => {
//   if (!value) return "—";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return String(value);
//   return `${fmtDate(d)} · ${d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}`;
// };

// const secondsToParts = (secs) => {
//   secs = Math.max(0, Math.floor(secs));
//   return {
//     hours: Math.floor(secs / 3600),
//     minutes: Math.floor((secs % 3600) / 60),
//     seconds: secs % 60,
//   };
// };

// const fmtParts = ({ hours, minutes, seconds }) => `${hours}h ${minutes}m ${seconds}s`;
// const fmtPartsShort = ({ hours, minutes }) => `${hours}h ${minutes}m`;

// const loadSession = () => {
//   try {
//     const raw = localStorage.getItem(SESSION_KEY);
//     if (!raw) return null;
//     const s = JSON.parse(raw);
//     if (!s || typeof s !== "object") return null;
//     if (s.punchInAt && typeof s.punchInAt !== "number") return null;
//     return s;
//   } catch { return null; }
// };

// const saveSession = (s) => {
//   try {
//     if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
//     else localStorage.removeItem(SESSION_KEY);
//   } catch { /* ignore */ }
// };

// const getImageUrl = (url) => {
//   if (!url) return "";
//   if (url.startsWith("http")) return url;
//   const BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || "http://localhost:8000";
//   return `${BASE_URL.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
// };

// const cardShadow = "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

// export default function EmployeeAttendance() {
//   const dispatch = useDispatch();
//   const attendanceList = useSelector(selectAttendanceList) || [];
//   const loading = useSelector(selectAttendanceLoading);
//   const saving = useSelector(selectAttendanceSaving);

//   const auth = useSelector((state) => state.auth);
//   const u = auth.user || {};
  
//   // ✅ FIX: Get User ID instead of string employeeId for filtering
//   const currentUserId = u.id;
//   const employeeId = u.employeeId || u.employee_id || "";
//   const employeeName = u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim();

//   const { themes, theme } = useTheme();
//   const primaryHex = themes[theme]?.primary || "#0098F1";

//   const [session, setSession] = useState(() => loadSession());
//   const [now, setNow] = useState(Date.now());
//   const [cameraMode, setCameraMode] = useState(null);
//   const [lightbox, setLightbox] = useState(null);
  
//   // ✅ Shift Settings State
//   const [shiftRules, setShiftRules] = useState(null);

//   const today = new Date();
//   const [searchYear, setSearchYear] = useState(String(today.getFullYear()));
//   const [searchMonth, setSearchMonth] = useState(String(today.getMonth() + 1));
//   const [searchDay, setSearchDay] = useState("");

//   const autoPunchedOutRef = useRef(false);

//   // Fetch Data
//   useEffect(() => {
//     dispatch(fetchAttendance());
    
//     // ✅ Fetch user's shift rules
//     const getShiftRules = async () => {
//       try {
//         const res = await companySettingsAPI.getMyShiftRules();
//         setShiftRules(res.data);
//       } catch (err) {
//         console.warn("No shift rules assigned to user");
//       }
//     };
//     if (currentUserId) getShiftRules();

//   }, [dispatch, currentUserId]);

//   useEffect(() => { saveSession(session); }, [session]);
//   useEffect(() => {
//     const id = setInterval(() => setNow(Date.now()), 1000);
//     return () => clearInterval(id);
//   }, []);

//   // Derived State
//   const punchInAt = session?.punchInAt || null;
//   const punchOutAt = session?.punchOutAt || null;
//   const breakStartAt = session?.breakStartAt || null;
//   const breakSecondsTotal = session?.breakSecondsTotal || 0;
//   const isPunchedIn = !!session?.isPunchedIn;
//   const isOnBreak = isPunchedIn && !!breakStartAt;

//   const liveBreakSecs = isPunchedIn && breakStartAt ? Math.max(0, Math.floor((now - breakStartAt) / 1000)) : 0;
//   const endAt = isPunchedIn ? now : punchOutAt || punchInAt;
//   const elapsedSecs = punchInAt && endAt ? Math.max(0, Math.floor((endAt - punchInAt) / 1000) - breakSecondsTotal - liveBreakSecs) : 0;

//   const elapsedParts = secondsToParts(elapsedSecs);
//   const totalBreakParts = secondsToParts(breakSecondsTotal + liveBreakSecs);
//   const progressPct = Math.min(100, Math.round((elapsedSecs / (OFFICE_HOURS * 3600)) * 100));

//   // ✅ Shift validation
//   const validateShiftTiming = () => {
//     if (!shiftRules) return true; // No rules assigned, allow any time

//     const d = new Date();
//     const curMins = d.getHours() * 60 + d.getMinutes();
    
//     const [inH, inM] = shiftRules.full_day_in.split(":").map(Number);
//     const [outH, outM] = shiftRules.full_day_out.split(":").map(Number);

//     const startWindow = inH * 60 + inM - 30; // 30 min grace
//     const endWindow = inH * 60 + inM + 60; // 1 hr after shift start

//     if (curMins < startWindow) {
//       toast.error(`Too early to punch in. Shift starts at ${shiftRules.full_day_in}`);
//       return false;
//     }
//     if (curMins > endWindow) {
//       toast.error(`Punch-in window has passed. Shift starts at ${shiftRules.full_day_in}`);
//       return false;
//     }
//     return true;
//   };

//   const handlePunchButtonClick = () => {
//     if (saving) return;
//     if (isPunchedIn) {
//       setCameraMode("out");
//     } else {
//       if (!validateShiftTiming()) return;
//       setCameraMode("in");
//     }
//   };

//   const handleCameraConfirm = useCallback(async (dataUrl) => {
//       const mode = cameraMode;
//       setCameraMode(null);

//       if (mode === "in") {
//         const nowMs = Date.now();
//         setNow(nowMs);
//         autoPunchedOutRef.current = false;
//         setSession({
//           punchInAt: nowMs,
//           punchOutAt: null,
//           breakStartAt: null,
//           breakSecondsTotal: 0,
//           isPunchedIn: true,
//           punchInPhoto: dataUrl,
//         });
//         toast.success("Punched in — photo captured");
//         return;
//       }

//       if (mode === "out") {
//         if (!session || !session.isPunchedIn) return;
//         const nowMs = Date.now();
//         const productionSecs = Math.max(0, Math.floor((nowMs - session.punchInAt) / 1000));
//         const openBreakSecs = session.breakStartAt ? Math.max(0, Math.floor((nowMs - session.breakStartAt) / 1000)) : 0;
//         const totalBreakSecs = (session.breakSecondsTotal || 0) + openBreakSecs;
//         const workingSecs = Math.max(0, productionSecs - totalBreakSecs);
//         const overtime = productionSecs / 3600 > OFFICE_HOURS ? Math.floor(productionSecs / 3600) - OFFICE_HOURS : 0;

//         const payload = {
//           employeeId,
//           employeeName,
//           punchIn: toLocalISO(new Date(session.punchInAt)),
//           punchOut: toLocalISO(new Date(nowMs)),
//           punchInPhoto: session.punchInPhoto || null,
//           punchOutPhoto: dataUrl,
//           productionHours: secondsToParts(productionSecs).hours,
//           productionMinutes: secondsToParts(productionSecs).minutes,
//           productionSeconds: secondsToParts(productionSecs).seconds,
//           breakHours: secondsToParts(totalBreakSecs).hours,
//           breakMinutes: secondsToParts(totalBreakSecs).minutes,
//           breakSeconds: secondsToParts(totalBreakSecs).seconds,
//           workingHours: secondsToParts(workingSecs).hours,
//           workingMinutes: secondsToParts(workingSecs).minutes,
//           workingSeconds: secondsToParts(workingSecs).seconds,
//           overtime,
//         };

//         const result = await dispatch(createAttendance(payload));
//         if (createAttendance.fulfilled.match(result)) {
//           toast.success(`Punched out — worked ${fmtParts(secondsToParts(productionSecs))}`);
//         } else {
//           toast.error(result.payload || "Failed to save attendance");
//           dispatch(clearAttendanceError());
//         }

//         setSession({
//           punchInAt: session.punchInAt,
//           punchOutAt: nowMs,
//           breakStartAt: null,
//           breakSecondsTotal: totalBreakSecs,
//           isPunchedIn: false,
//           punchInPhoto: null,
//         });
//       }
//     }, [cameraMode, session, dispatch, employeeId, employeeName]);

//   const handleBreakButtonClick = () => {
//     if (!isPunchedIn || !session) return;
//     if (session.breakStartAt) {
//       const nowMs = Date.now();
//       const openSecs = Math.max(0, Math.floor((nowMs - session.breakStartAt) / 1000));
//       setSession({ ...session, breakStartAt: null, breakSecondsTotal: (session.breakSecondsTotal || 0) + openSecs });
//       toast.info("Break ended");
//     } else {
//       setSession({ ...session, breakStartAt: Date.now() });
//       toast.info("Break started");
//     }
//   };

//   // ✅ FIX: Filter properly by `userId`
//   const myRecords = useMemo(() => {
//     if (!currentUserId) return [];
//     return attendanceList.filter((e) => e.userId === currentUserId || e.user_id === currentUserId);
//   }, [attendanceList, currentUserId]);

//   // ... Rest of filters (filtered, availableYears, etc.) remain same as your original code ...

//   const filtered = useMemo(() => {
//     return myRecords
//       .filter((row) => {
//         if (!row.punchIn) return false;
//         const d = new Date(row.punchIn);
//         if (searchYear && d.getFullYear() !== parseInt(searchYear, 10)) return false;
//         if (searchMonth && d.getMonth() + 1 !== parseInt(searchMonth, 10)) return false;
//         if (searchDay && d.getDate() !== parseInt(searchDay, 10)) return false;
//         return true;
//       })
//       .sort((a, b) => new Date(b.punchIn) - new Date(a.punchIn));
//   }, [myRecords, searchYear, searchMonth, searchDay]);

//   // ... Keep your remaining logic & UI for filters/table ...

//   return (
//     <div className="min-h-screen mt-4 p-4 pb-10 relative">
//       {/* UI for Hero, Stat cards, Filters, etc. */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
//         <div>
//           <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
//             Employee · Attendance
//           </p>
//           <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
//             My Attendance
//           </h1>
//           <p className="text-sm text-slate-500 mt-1">
//             Punch in, punch out, and track your hours — live.
//           </p>
//         </div>
//         {shiftRules && (
//            <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 shadow-sm flex items-center gap-2">
//              <FiClock className="text-primary" />
//              Shift: {shiftRules.full_day_in} - {shiftRules.full_day_out}
//            </div>
//         )}
//       </div>

//       <div className={`relative rounded-[28px] overflow-hidden mb-6 ${cardShadow}`} style={{ background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)" }}>
//          {/* Hero Content... (Keep your existing hero UI) */}
//          <div className="relative z-10 p-7 md:p-9">
//             <div className="mb-6">
//               <p className="text-[11px] uppercase tracking-[0.16em] text-white/40 font-bold mb-2">
//                 Working Time
//               </p>
//               <div className="flex items-baseline gap-2 font-mono tabular-nums">
//                 <span className="text-[56px] md:text-[76px] font-black text-white leading-none tracking-tighter">
//                   {String(elapsedParts.hours).padStart(2, "0")}
//                 </span>
//                 <span className="text-3xl md:text-4xl font-light text-white/40 leading-none">:</span>
//                 <span className="text-[56px] md:text-[76px] font-black text-white leading-none tracking-tighter">
//                   {String(elapsedParts.minutes).padStart(2, "0")}
//                 </span>
//                 <span className="text-3xl md:text-4xl font-light text-white/40 leading-none">:</span>
//                 <span className="text-[56px] md:text-[76px] font-black text-white leading-none tracking-tighter">
//                   {String(elapsedParts.seconds).padStart(2, "0")}
//                 </span>
//               </div>
//             </div>

//             <div className="flex flex-wrap items-center gap-3">
//               <button
//                 onClick={handlePunchButtonClick}
//                 disabled={saving}
//                 className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-[13px] font-bold transition-all duration-200 active:scale-[0.97] ${
//                   saving ? "bg-white/20 text-white/60 cursor-not-allowed" : "bg-white text-slate-900 hover:bg-white/95 shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
//                 }`}
//               >
//                 {saving ? (
//                   <><FiRefreshCw size={14} className="animate-spin" /> Saving...</>
//                 ) : isPunchedIn ? (
//                   <><FiLogOut size={14} /> Punch Out</>
//                 ) : (
//                   <><FiLogIn size={14} /> Punch In</>
//                 )}
//               </button>
              
//               {/* ... Rest of Hero buttons ... */}
//             </div>
//          </div>
//       </div>
      
//       {/* Attendance Log Table */}
//       <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} overflow-hidden mt-6`}>
//         <div className="flex justify-between items-center p-5 border-b border-slate-100">
//           <div>
//             <h2 className="text-[15px] font-bold text-slate-900 tracking-tight">
//               My Attendance Log
//             </h2>
//             <p className="text-[11px] text-slate-500 mt-0.5">
//               {filtered.length} {filtered.length === 1 ? "record" : "records"}
//             </p>
//           </div>
//           <button onClick={() => dispatch(fetchAttendance())} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-bold hover:bg-slate-100 transition-colors">
//             <FiRefreshCw size={12} className={loading ? "animate-spin" : ""} /> Refresh
//           </button>
//         </div>

//         {loading ? (
//           <div className="py-20 text-center">
//             <div className="w-8 h-8 border-[3px] border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-3" />
//             <p className="text-sm font-medium text-slate-500">Loading attendance...</p>
//           </div>
//         ) : filtered.length === 0 ? (
//           <div className="py-20 text-center px-6">
//             <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
//               <FiCalendar className="text-slate-400" size={26} />
//             </div>
//             <h3 className="text-slate-800 font-bold text-base mb-1">No attendance records</h3>
//             <p className="text-slate-500 text-sm">No records found for the selected filters.</p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm text-left whitespace-nowrap">
//               <thead className="bg-slate-50/70 border-b border-slate-100">
//                 <tr>
//                   {["Punch In", "Punch Out", "Shift / Late", "Photo", "Working", "Overtime"].map((h) => (
//                     <th key={h} className="py-3.5 px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.1em]">{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100">
//                 {filtered.map((row, i) => (
//                   <tr key={row.id || i} className="hover:bg-slate-50/70 transition-colors">
//                     <td className="py-3.5 px-5 text-slate-600 tabular-nums text-[12px]">{fmtDateTime(row.punchIn)}</td>
//                     <td className="py-3.5 px-5 text-slate-600 tabular-nums text-[12px]">{fmtDateTime(row.punchOut)}</td>
                    
//                     {/* ✅ Shift & Late Column */}
//                     <td className="py-3.5 px-5">
//                       <div className="flex flex-col gap-1">
//                         <span className="text-[11px] font-bold text-slate-700">{row.shift_name || "Default"}</span>
//                         {row.is_late ? (
//                           <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
//                             <FiAlertCircle size={10} /> Late by {row.late_by_minutes}m
//                           </span>
//                         ) : (
//                           <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 w-fit">
//                             On Time
//                           </span>
//                         )}
//                       </div>
//                     </td>
                    
//                     <td className="py-3.5 px-5">
//                       <div className="flex items-center gap-1.5">
//                         {row.punchInPhoto && (
//                           <button onClick={() => setLightbox(row.punchInPhoto)} className="w-8 h-8 rounded-md overflow-hidden border border-slate-200">
//                             <img src={getImageUrl(row.punchInPhoto)} alt="in" className="w-full h-full object-cover" />
//                           </button>
//                         )}
//                         {row.punchOutPhoto && (
//                           <button onClick={() => setLightbox(row.punchOutPhoto)} className="w-8 h-8 rounded-md overflow-hidden border border-slate-200">
//                             <img src={getImageUrl(row.punchOutPhoto)} alt="out" className="w-full h-full object-cover" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
                    
//                     <td className="py-3.5 px-5 text-emerald-600 tabular-nums font-black text-[12px]">
//                       {fmtParts({ hours: row.workingHours || 0, minutes: row.workingMinutes || 0, seconds: row.workingSeconds || 0 })}
//                     </td>
//                     <td className="py-3.5 px-5">
//                       {row.overtime > 0 ? (
//                         <span className="inline-flex items-center px-2 py-1 rounded-md text-[11px] font-black bg-amber-50 text-amber-700 border border-amber-200 tabular-nums">
//                           +{row.overtime}h
//                         </span>
//                       ) : (
//                         <span className="text-slate-300 font-mono">—</span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Camera & Lightbox */}
//       <CameraCapture open={cameraMode !== null} onClose={() => setCameraMode(null)} onCapture={handleCameraConfirm} title={cameraMode === "in" ? "Punch In — Capture Photo" : "Punch Out — Capture Photo"} actionLabel={cameraMode === "in" ? "Punch In" : "Punch Out"} />
      
//       {lightbox && (
//         <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/85 backdrop-blur-md" onClick={() => setLightbox(null)}>
//           <div className="relative max-w-md w-full" onClick={(e) => e.stopPropagation()}>
//             <img src={getImageUrl(lightbox)} alt="Attendance" className="w-full rounded-2xl shadow-2xl" />
//             <button onClick={() => setLightbox(null)} className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-lg hover:bg-slate-100">
//               <FiX size={16} />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }








// src/components/hr/hr_management/employeAttandance/Attendance.jsx
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  FiClock, FiSearch, FiRefreshCw, FiDownload, FiCalendar,
  FiChevronDown, FiUser, FiAlertCircle, FiCheckCircle, FiX, FiImage, FiUsers, FiActivity
} from "react-icons/fi";

// ✅ FIXED IMPORT PATHS (4 levels up to reach src/)
import {
  fetchAttendance,
  selectAttendanceList,
  selectAttendanceLoading,
} from "../../../../store/slices/attendanceSlice";
import { useTheme } from "../../../../context/ThemeContext";
import { API_URL } from "../../../../services/api";

// Formatting helpers
const fmtDate = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

const fmtTime = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
};

const fmtDuration = (hours, minutes, seconds) => {
  if (!hours && !minutes && !seconds) return "—";
  return `${hours || 0}h ${minutes || 0}m`;
};

const getImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  const BASE_URL = API_URL.replace(/\/api\/v1$/, "");
  return `${BASE_URL.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
};

const cardShadow = "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

export default function HrEmployeeAttendance() {
  const dispatch = useDispatch();
  const attendanceList = useSelector(selectAttendanceList) || [];
  const loading = useSelector(selectAttendanceLoading);

  const { themes, theme } = useTheme();
  
  // Filter States
  const [search, setSearch] = useState("");
  const [searchYear, setSearchYear] = useState(String(new Date().getFullYear()));
  const [searchMonth, setSearchMonth] = useState(String(new Date().getMonth() + 1));
  const [searchDay, setSearchDay] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, working, late
  
  // Lightbox state
  const [lightbox, setLightbox] = useState(null);

  // Fetch all records
  useEffect(() => {
    dispatch(fetchAttendance());
  }, [dispatch]);

  // Derived filtered data
  const filtered = useMemo(() => {
    return attendanceList.filter((row) => {
      // 1. Text Search (Name or Employee ID)
      const searchStr = search.toLowerCase();
      const matchesSearch = 
        !search || 
        (row.employeeName || "").toLowerCase().includes(searchStr) ||
        (row.employeeId || "").toLowerCase().includes(searchStr);

      // 2. Date Filters
      let matchesDate = true;
      if (row.punchIn) {
        const d = new Date(row.punchIn);
        if (searchYear && d.getFullYear() !== parseInt(searchYear, 10)) matchesDate = false;
        if (searchMonth && d.getMonth() + 1 !== parseInt(searchMonth, 10)) matchesDate = false;
        if (searchDay && d.getDate() !== parseInt(searchDay, 10)) matchesDate = false;
      } else {
        // If no punchIn date, hide if date filters are active
        if (searchYear || searchMonth || searchDay) matchesDate = false;
      }

      // 3. Status Filters
      let matchesStatus = true;
      if (filterStatus === "working") matchesStatus = !row.punchOut && !!row.punchIn;
      if (filterStatus === "late") matchesStatus = !!row.is_late;

      return matchesSearch && matchesDate && matchesStatus;
    }).sort((a, b) => {
      // Sort by Date descending, then Name
      const dateA = a.punchIn ? new Date(a.punchIn).getTime() : 0;
      const dateB = b.punchIn ? new Date(b.punchIn).getTime() : 0;
      if (dateB !== dateA) return dateB - dateA;
      return (a.employeeName || "").localeCompare(b.employeeName || "");
    });
  }, [attendanceList, search, searchYear, searchMonth, searchDay, filterStatus]);

  // Statistics
  const stats = useMemo(() => {
    let totalEmployees = new Set();
    let workingNow = 0;
    let lateCount = 0;
    let totalWorkingSeconds = 0;

    filtered.forEach((r) => {
      if (r.employeeId) totalEmployees.add(r.employeeId);
      if (!r.punchOut && r.punchIn) workingNow++;
      if (r.is_late) lateCount++;

      totalWorkingSeconds += 
        (r.workingHours || 0) * 3600 + 
        (r.workingMinutes || 0) * 60 + 
        (r.workingSeconds || 0);
    });

    return {
      totalRecords: filtered.length,
      uniqueEmployees: totalEmployees.size,
      workingNow,
      lateCount,
      totalHours: Math.floor(totalWorkingSeconds / 3600),
    };
  }, [filtered]);

  const clearFilters = () => {
    setSearch("");
    setSearchYear(String(new Date().getFullYear()));
    setSearchMonth(String(new Date().getMonth() + 1));
    setSearchDay("");
    setFilterStatus("all");
  };

  const exportCSV = () => {
    if (filtered.length === 0) return toast.info("No records to export");

    const headers = ["Date", "Employee ID", "Name", "Punch In", "Punch Out", "Shift", "Late (mins)", "Working Hours", "Status"];
    
    const rows = filtered.map((r) => [
      r.punchIn ? fmtDate(r.punchIn) : "—",
      r.employeeId || "—",
      r.employeeName || "—",
      fmtTime(r.punchIn),
      r.punchOut ? fmtTime(r.punchOut) : "Working",
      r.shift_name || "Default",
      r.is_late ? r.late_by_minutes : 0,
      fmtDuration(r.workingHours, r.workingMinutes, r.workingSeconds),
      r.punchOut ? "Completed" : (r.punchIn ? "Working" : "Absent")
    ]);

    const csv = [headers, ...rows].map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `company-attendance-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} records`);
  };

  return (
    <div className="min-h-screen mt-4 p-4 pb-10 relative">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            HR · Management
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Employee Attendance
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor, track, and manage attendance across your organization.
          </p>
        </div>

        <div className="flex gap-2">
           <button onClick={() => dispatch(fetchAttendance())} className="flex items-center gap-2 h-10 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors">
            <FiRefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          <button onClick={exportCSV} className="flex items-center gap-2 h-10 px-4 rounded-xl bg-slate-900 text-white text-sm font-bold shadow-sm hover:bg-slate-800 transition-colors">
            <FiDownload size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Records", value: stats.totalRecords, sub: "In selected period", icon: FiCalendar, tint: "text-blue-600", bg: "bg-blue-50" },
          { label: "Unique Employees", value: stats.uniqueEmployees, sub: "Present at least once", icon: FiUsers, tint: "text-purple-600", bg: "bg-purple-50" },
          { label: "Working Now", value: stats.workingNow, sub: "Currently punched in", icon: FiActivity, tint: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Late Arrivals", value: stats.lateCount, sub: `Total ${stats.totalHours} hrs worked`, icon: FiAlertCircle, tint: "text-rose-600", bg: "bg-rose-50" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className={`bg-white rounded-2xl border border-slate-200/80 p-5 ${cardShadow}`}>
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
                <Icon className={s.tint} size={18} />
              </div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-slate-400 font-bold mb-1">{s.label}</p>
              <p className={`text-[28px] font-black tracking-tighter tabular-nums ${s.tint} leading-none`}>{s.value}</p>
              <p className="text-[11px] text-slate-500 mt-1.5">{s.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Filters Toolbar */}
      <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} p-4 mb-6`}>
        <div className="flex flex-col lg:flex-row gap-3">
          
          {/* Search */}
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search by name or employee ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-11 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none transition-all"
            />
          </div>

          {/* Date Selectors */}
          <div className="flex flex-wrap gap-2">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer">
              <option value="all">All Status</option>
              <option value="working">Currently Working</option>
              <option value="late">Late Arrivals</option>
            </select>

            <select value={searchYear} onChange={(e) => setSearchYear(e.target.value)} className="h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer">
              <option value="">All Years</option>
              {[2024, 2025, 2026, 2027].map(y => <option key={y} value={y}>{y}</option>)}
            </select>

            <select value={searchMonth} onChange={(e) => setSearchMonth(e.target.value)} className="h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer">
              <option value="">All Months</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>{new Date(0, m - 1).toLocaleString("default", { month: "long" })}</option>
              ))}
            </select>

            <select value={searchDay} onChange={(e) => setSearchDay(e.target.value)} className="h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none cursor-pointer">
              <option value="">All Days</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>

            <button onClick={clearFilters} className="h-11 px-3 rounded-xl bg-slate-100 text-slate-600 text-sm font-bold hover:bg-slate-200 transition-colors">
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} overflow-hidden`}>
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-8 h-8 border-[3px] border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-500">Loading records...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center px-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
              <FiClock className="text-slate-400" size={26} />
            </div>
            <h3 className="text-slate-800 font-bold text-base mb-1">No records found</h3>
            <p className="text-slate-500 text-sm">Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50/70 border-b border-slate-100">
                <tr>
                  {["Employee", "Date", "Punch In / Out", "Shift & Status", "Working Hrs", "Proof"].map((h) => (
                    <th key={h} className="py-3.5 px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.1em]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((row, i) => {
                  const isWorking = !row.punchOut && row.punchIn;
                  return (
                    <tr key={row.id || i} className="hover:bg-slate-50/70 transition-colors group">
                      
                      {/* Employee Info */}
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs shrink-0">
                            {(row.employeeName || "?")[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-slate-800 text-[13px]">{row.employeeName || "Unknown"}</p>
                            <p className="text-[10px] text-slate-500 font-medium">{row.employeeId || "—"}</p>
                          </div>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="py-3.5 px-5">
                        <p className="text-[13px] font-semibold text-slate-700">{fmtDate(row.punchIn)}</p>
                      </td>

                      {/* Punch In / Out */}
                      <td className="py-3.5 px-5">
                        <div className="flex flex-col gap-0.5">
                          <p className="text-[12px] text-slate-600"><span className="text-slate-400 text-[10px] uppercase font-bold mr-1">In:</span> {fmtTime(row.punchIn)}</p>
                          <p className="text-[12px] text-slate-600"><span className="text-slate-400 text-[10px] uppercase font-bold mr-1">Out:</span> {isWorking ? <span className="text-emerald-600 font-bold">Working...</span> : fmtTime(row.punchOut)}</p>
                        </div>
                      </td>

                      {/* Shift & Status */}
                      <td className="py-3.5 px-5">
                        <div className="flex flex-col gap-1 items-start">
                          <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                            {row.shiftName || row.shift_name || "Default Shift"}
                          </span>
                          {row.isLate || row.is_late ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                              <FiAlertCircle size={10} /> Late {row.lateByMinutes || row.late_by_minutes}m
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                              <FiCheckCircle size={10} /> On Time
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Working Hours */}
                      <td className="py-3.5 px-5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 tabular-nums">
                          {fmtDuration(row.workingHours, row.workingMinutes, row.workingSeconds)}
                        </span>
                        {row.overtime > 0 && (
                           <span className="block text-[9px] font-bold text-amber-600 mt-1 uppercase">+{row.overtime}h OT</span>
                        )}
                      </td>

                      {/* Proof */}
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-1.5">
                          {row.punchInPhoto ? (
                            <button onClick={() => setLightbox(row.punchInPhoto)} className="w-8 h-8 rounded border border-slate-200 overflow-hidden hover:ring-2 hover:ring-indigo-400 transition-all">
                              <img src={getImageUrl(row.punchInPhoto)} alt="In" className="w-full h-full object-cover" />
                            </button>
                          ) : (
                            <span className="w-8 h-8 rounded border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-300"><FiImage size={12} /></span>
                          )}
                          {row.punchOutPhoto ? (
                            <button onClick={() => setLightbox(row.punchOutPhoto)} className="w-8 h-8 rounded border border-slate-200 overflow-hidden hover:ring-2 hover:ring-indigo-400 transition-all">
                              <img src={getImageUrl(row.punchOutPhoto)} alt="Out" className="w-full h-full object-cover" />
                            </button>
                          ) : isWorking ? (
                             <span className="w-8 h-8 rounded border border-emerald-200 bg-emerald-50 flex items-center justify-center text-emerald-500 animate-pulse"><FiClock size={12} /></span>
                          ) : (
                            <span className="w-8 h-8 rounded border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-300"><FiImage size={12} /></span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Photo Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/85 backdrop-blur-md" onClick={() => setLightbox(null)}>
          <div className="relative max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <img src={getImageUrl(lightbox)} alt="Attendance" className="w-full rounded-2xl shadow-2xl" />
            <button onClick={() => setLightbox(null)} className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-lg hover:bg-slate-100">
              <FiX size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}