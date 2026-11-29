// /* eslint-disable no-unused-vars */
// import React from "react";
// import { BsPersonFillCheck } from "react-icons/bs";
// import { MdGroups } from "react-icons/md";
// import { RiMoneyRupeeCircleLine } from "react-icons/ri";
// import { TbReportMoney } from "react-icons/tb";
// import EmpolyeeData from "./data/EmployeeData.json";
// import { Doughnut } from "react-chartjs-2";
// import { Chart } from "chart.js/auto";
// import DonutChartData from "./data/DonutChartData.json";
// import { Bar } from "react-chartjs-2";
// import BarChartData from "./data/BarChartData.json";
// import { Line } from "react-chartjs-2";
// import LineChartData from "./data/LineChartData.json";
// import EmployeePerformanceData from "./data/EmployeePerformaceData.json";
// import EmployeeStructureData from "./data/EmployeeStructureData.json";

// const HRDashboard = () => {
//   const { data } = BarChartData;
//   const { data1 } = DonutChartData;
//   const { data2 } = LineChartData;
//   const { data3 } = EmployeeStructureData;

//   const performanceButtons = (performance) => {
//     switch (performance) {
//       case "Good":
//         return (
//           <button className="bg-[#2A8F4C] hover:bg-green-600 text-white px-4 md:px-12 py-2 rounded-xl">
//             Good
//           </button>
//         );
//       case "Average":
//         return (
//           <button className="bg-[#F78822] hover:bg-orange-600 text-white px-4 md:px-10 py-2 rounded-xl">
//             Average
//           </button>
//         );
//       case "Bad":
//         return (
//           <button className="bg-[#F20B0B] hover:bg-red-700 text-white px-4 md:px-14 py-2 rounded-xl">
//             Bad
//           </button>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="w-full h-auto overflow-y-hidden p-4 mt-4">
//       <div className="pb-6">
//         <h2 className="text-[#0098f1] lg:text-lg  text-sm font-bold mb-4">
//           Hr / Hr Dashboard
//         </h2>
//         <div className="space-y-6">
//           <div className="flex flex-col lg:flex-row w-full lg:w-full gap-4 mb-6">
//             <div className="flex flex-col justify-center items-center  w-full lg:w-1/4">
//               {EmpolyeeData.map((data, index) => (
//                 <div key={index} className="w-full">
//                   <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg mb-1">
//                     <BsPersonFillCheck className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                     <div className="text-white text-center sm:text-left font-semibold">
//                       New Employee
//                       <div className="text-center">{data.new_Employee}</div>
//                     </div>
//                   </div>
//                   <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg mb-1">
//                     <MdGroups className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                     <div className="text-white text-center sm:text-left font-semibold">
//                       Total Employee
//                       <div className="text-center">{data.Total_Employee}</div>
//                     </div>
//                   </div>
//                   <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg mb-1">
//                     <RiMoneyRupeeCircleLine className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                     <div className="text-white text-center sm:text-left font-semibold">
//                       Total Salary
//                       <div className="text-center">{data.Total_Salary}</div>
//                     </div>
//                   </div>
//                   <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg">
//                     <TbReportMoney className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                     <div className="text-white text-center sm:text-left font-semibold">
//                       Avg Salary
//                       <div className="text-center">{data.Avg_Salary}</div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="flex flex-col justify-start bg-[#0098F1] p-6 md:p-4 mx-auto rounded-lg shadow w-full lg:w-1/4">
//               <div className="text-white text-center mb-3">
//                 <div className="text-[20px]">Income Analysis</div>
//                 <div className="text-[12px] mb-3 ">
//                   8% Higher than last month
//                 </div>
//               </div>
//               <Doughnut
//                 data={data1}
//                 options={{
//                   plugins: {
//                     legend: {
//                       position: "bottom",
//                       labels: {
//                         font: {
//                           size: 15,
//                         },
//                         boxWidth: 20,
//                         boxHeight: 12,
//                         color: "#FFFFFF",
//                       },
//                     },
//                   },
//                   elements: {
//                     arc: {
//                       borderWidth: 0,
//                     },
//                   },
//                 }}
//               />
//             </div>
//             <div className="flex flex-col bg-[#0098F1] rounded-lg p-6 shadow w-full lg:w-2/4">
//               <div className="text-white text-center mb-8">
//                 <div className="md:text-2xl text-lg">Salary Statistics</div>
//               </div>
//               <Bar
//                 data={data}
//                 options={{
//                   plugins: {
//                     legend: {
//                       position: "bottom",
//                       labels: {
//                         font: {
//                           size: 13,
//                         },
//                         boxWidth: 20,
//                         boxHeight: 12,
//                         color: "#FFFFFF",
//                       },
//                     },
//                   },
//                   scales: {
//                     x: {
//                       grid: {
//                         display: false,
//                       },
//                       ticks: {
//                         font: {
//                           weight: "bold",
//                         },
//                         color: "#000000",
//                       },
//                       border: {
//                         display: false,
//                       },
//                     },
//                     y: {
//                       grid: {
//                         display: false,
//                       },
//                       ticks: {
//                         font: {
//                           weight: "bold",
//                         },
//                         color: "#000000",
//                       },
//                       border: {
//                         display: false,
//                       },
//                     },
//                   },
//                 }}
//               />
//             </div>
//           </div>
//           <div className="bg-[#0098F1] w-full mb-6 p-6 rounded-lg shadow">
//             <div className="text-white text-center text-2xl mb-4">
//               Total Salary By Unit
//             </div>
//             <Line
//               data={data2}
//               options={{
//                 plugins: {
//                   legend: {
//                     display: false,
//                   },
//                 },
//                 scales: {
//                   x: {
//                     grid: {
//                       display: false,
//                     },
//                     ticks: {
//                       color: "#FFFFFF",
//                     },
//                     border: {
//                       display: false,
//                     },
//                   },
//                   y: {
//                     grid: {
//                       display: false,
//                     },
//                     ticks: {
//                       color: "#FFFFFF",
//                     },
//                     border: {
//                       display: false,
//                     },
//                   },
//                 },
//               }}
//             />
//           </div>
//           <div className="flex flex-col lg:flex-row gap-6 w-full lg:w-full overflow-hidden">
//             <div className="flex flex-col bg-white p-5 rounded-lg shadow-2xl w-full lg:w-2/3">
//               <div className="text-[#0098F1] text-2xl mb-1 md:px-4">
//                 Employee Performance
//               </div>
//               <div className="overflow-x-auto">
//                 <table className="w-full md:mt-4 md:mb-5">
//                   <thead className="bg-[#0098F1] text-white">
//                     <tr className="border border-[#0098F1]">
//                       <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Avatar</th>
//                       <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Name</th>
//                       <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Destination</th>
//                       <th className="py-3 px-4  text-center text-sm font-medium">Performance</th>
//                     </tr>
//                   </thead>
//                   <tbody className="font-semibold text-center">
//                     {EmployeePerformanceData.map((data, index) => (
//                       <tr key={index} className="border border-[#0098F1]">
//                         <td className="p-2 border-r border-[#0098F1]">
//                           <img
//                             className="inline-block h-8"
//                             src={data.pic}
//                             alt="avatar"
//                           />
//                         </td>
//                         <td className="border-r border-[#0098F1]">{data.Name}</td>
//                         <td className="border-r border-[#0098F1]">{data.Destination}</td>
//                         <td className="p-1">
//                           {performanceButtons(data.Performance)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//             <div className="flex flex-col bg-[#0098f1] items-center justify-center rounded-lg shadow w-full lg:w-1/3 p-8">
//               <div className="text-white text-center text-2xl mb-6">
//                 Employee Structure
//               </div>
//               <Doughnut
//                 data={data3}
//                 options={{
//                   plugins: {
//                     legend: {
//                       position: "bottom",
//                       labels: {
//                         font: {
//                           size: 13,
//                         },
//                         boxWidth: 20,
//                         boxHeight: 12,
//                         color: "#FFFFFF",
//                       },
//                     },
//                   },
//                   elements: {
//                     arc: {
//                       borderWidth: 0,
//                     },
//                   },
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HRDashboard;




// /* eslint-disable no-unused-vars */
// import React, { useEffect, useState } from "react";
// import { BsPersonFillCheck } from "react-icons/bs";
// import { MdGroups } from "react-icons/md";
// import { RiMoneyRupeeCircleLine } from "react-icons/ri";
// import { TbReportMoney } from "react-icons/tb";
// import { Doughnut, Bar, Line } from "react-chartjs-2";
// import { Chart } from "chart.js/auto";
// import { toast } from "react-toastify";
// import { employeesAPI } from "../../../services/api"; // Adjust path if needed

// // Keep JSON for charts until you have real chart aggregators in the backend
// import DonutChartData from "./data/DonutChartData.json";
// import BarChartData from "./data/BarChartData.json";
// import LineChartData from "./data/LineChartData.json";

// const HRDashboard = () => {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     newEmployee: 0,
//     totalEmployee: 0,
//     totalSalary: "₹ 0",
//     avgSalary: "₹ 0",
//   });

//   const { data } = BarChartData;
//   const { data1 } = DonutChartData;
//   const { data2 } = LineChartData;

//   // Fetch real employee data on load
//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const res = await employeesAPI.getAll();
//         const empData = Array.isArray(res.data) ? res.data : res.data.data || [];
//         setEmployees(empData);
//         calculateStats(empData);
//       } catch (err) {
//         toast.error("Failed to load dashboard data");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   const calculateStats = (data) => {
//     const total = data.length;
//     let newEmp = 0;
//     let totalSal = 0;
//     let validSalCount = 0;

//     const thirtyDaysAgo = new Date();
//     thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

//     data.forEach((emp) => {
//       // 1. Check New Employees (joined in last 30 days)
//       const joinDate = emp.date_of_joining || emp.dateOfJoining;
//       if (joinDate) {
//         const d = new Date(joinDate);
//         if (d >= thirtyDaysAgo) newEmp++;
//       }

//       // 2. Calculate Salary (Assuming `ctc` is in the employee object)
//       if (emp.ctc) {
//         // Strip non-numeric chars like "₹", ",", etc.
//         const numericSal = Number(String(emp.ctc).replace(/[^0-9.-]+/g, ""));
//         if (!isNaN(numericSal)) {
//           totalSal += numericSal;
//           validSalCount++;
//         }
//       }
//     });

//     const avgSal = validSalCount > 0 ? totalSal / validSalCount : 0;

//     const formatCurrency = (amount) => {
//       if (amount >= 10000000) return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
//       if (amount >= 100000) return `₹ ${(amount / 100000).toFixed(2)} L`;
//       return `₹ ${amount.toLocaleString("en-IN")}`;
//     };

//     setStats({
//       newEmployee: newEmp,
//       totalEmployee: total,
//       totalSalary: formatCurrency(totalSal),
//       avgSalary: formatCurrency(avgSal),
//     });
//   };

//   const performanceButtons = (performance) => {
//     switch (performance) {
//       case "Good":
//         return (
//           <button className="bg-[#2A8F4C] hover:bg-green-600 text-white px-4 md:px-12 py-2 rounded-xl">
//             Good
//           </button>
//         );
//       case "Average":
//         return (
//           <button className="bg-[#F78822] hover:bg-orange-600 text-white px-4 md:px-10 py-2 rounded-xl">
//             Average
//           </button>
//         );
//       case "Bad":
//         return (
//           <button className="bg-[#F20B0B] hover:bg-red-700 text-white px-4 md:px-14 py-2 rounded-xl">
//             Bad
//           </button>
//         );
//       default:
//         return (
//           <button className="bg-gray-400 text-white px-4 md:px-12 py-2 rounded-xl">
//             N/A
//           </button>
//         );
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-[#0098f1] font-bold text-xl">
//         Loading Dashboard...
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-auto overflow-y-hidden p-4 mt-4">
//       <div className="pb-6">
//         <h2 className="text-[#0098f1] lg:text-lg text-sm font-bold mb-4">
//           Hr / Hr Dashboard
//         </h2>
//         <div className="space-y-6">
//           <div className="flex flex-col lg:flex-row w-full lg:w-full gap-4 mb-6">
            
//             {/* STATS CARDS */}
//             <div className="flex flex-col justify-center items-center w-full lg:w-1/4">
//               <div className="w-full">
//                 <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg mb-1">
//                   <BsPersonFillCheck className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                   <div className="text-white text-center sm:text-left font-semibold">
//                     New Employee
//                     <div className="text-center text-xl">{stats.newEmployee}</div>
//                   </div>
//                 </div>
//                 <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg mb-1">
//                   <MdGroups className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                   <div className="text-white text-center sm:text-left font-semibold">
//                     Total Employee
//                     <div className="text-center text-xl">{stats.totalEmployee}</div>
//                   </div>
//                 </div>
//                 <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg mb-1">
//                   <RiMoneyRupeeCircleLine className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                   <div className="text-white text-center sm:text-left font-semibold">
//                     Total Salary
//                     <div className="text-center text-xl">{stats.totalSalary}</div>
//                   </div>
//                 </div>
//                 <div className="flex flex-col sm:flex-row justify-around items-center gap-2 bg-[#0098f1] p-4 py-6 rounded-lg">
//                   <TbReportMoney className="text-xl rounded-full bg-white w-12 h-12 p-2 text-[#0098f1]" />
//                   <div className="text-white text-center sm:text-left font-semibold">
//                     Avg Salary
//                     <div className="text-center text-xl">{stats.avgSalary}</div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* CHARTS */}
//             <div className="flex flex-col justify-start bg-[#0098F1] p-6 md:p-4 mx-auto rounded-lg shadow w-full lg:w-1/4">
//               <div className="text-white text-center mb-3">
//                 <div className="text-[20px]">Income Analysis</div>
//                 <div className="text-[12px] mb-3">8% Higher than last month</div>
//               </div>
//               <Doughnut
//                 data={data1}
//                 options={{
//                   plugins: { legend: { position: "bottom", labels: { font: { size: 15 }, boxWidth: 20, boxHeight: 12, color: "#FFFFFF" } } },
//                   elements: { arc: { borderWidth: 0 } },
//                 }}
//               />
//             </div>
//             <div className="flex flex-col bg-[#0098F1] rounded-lg p-6 shadow w-full lg:w-2/4">
//               <div className="text-white text-center mb-8">
//                 <div className="md:text-2xl text-lg">Salary Statistics</div>
//               </div>
//               <Bar
//                 data={data}
//                 options={{
//                   plugins: { legend: { position: "bottom", labels: { font: { size: 13 }, boxWidth: 20, boxHeight: 12, color: "#FFFFFF" } } },
//                   scales: {
//                     x: { grid: { display: false }, ticks: { font: { weight: "bold" }, color: "#000000" }, border: { display: false } },
//                     y: { grid: { display: false }, ticks: { font: { weight: "bold" }, color: "#000000" }, border: { display: false } },
//                   },
//                 }}
//               />
//             </div>
//           </div>

//           <div className="bg-[#0098F1] w-full mb-6 p-6 rounded-lg shadow">
//             <div className="text-white text-center text-2xl mb-4">Total Salary By Unit</div>
//             <Line
//               data={data2}
//               options={{
//                 plugins: { legend: { display: false } },
//                 scales: {
//                   x: { grid: { display: false }, ticks: { color: "#FFFFFF" }, border: { display: false } },
//                   y: { grid: { display: false }, ticks: { color: "#FFFFFF" }, border: { display: false } },
//                 },
//               }}
//             />
//           </div>

//           {/* REAL EMPLOYEE PERFORMANCE TABLE */}
//           <div className="flex flex-col lg:flex-row gap-6 w-full lg:w-full overflow-hidden">
//             <div className="flex flex-col bg-white p-5 rounded-lg shadow-2xl w-full lg:w-2/3">
//               <div className="text-[#0098F1] text-2xl mb-1 md:px-4">Employee Performance</div>
//               <div className="overflow-x-auto max-h-[400px]">
//                 <table className="w-full md:mt-4 md:mb-5">
//                   <thead className="bg-[#0098F1] text-white sticky top-0">
//                     <tr className="border border-[#0098F1]">
//                       <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Avatar</th>
//                       <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Name</th>
//                       <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Designation</th>
//                       <th className="py-3 px-4 text-center text-sm font-medium">Performance</th>
//                     </tr>
//                   </thead>
//                   <tbody className="font-semibold text-center">
//                     {employees.map((emp, index) => (
//                       <tr key={emp.id || index} className="border border-[#0098F1] hover:bg-gray-50">
//                         <td className="p-2 border-r border-[#0098F1]">
//                           <img
//                             className="inline-block h-8 w-8 rounded-full"
//                             src={emp.profile_image || emp.profileImage || `https://ui-avatars.com/api/?background=0098F1&color=fff&name=${encodeURIComponent(emp.name)}`}
//                             alt="avatar"
//                           />
//                         </td>
//                         <td className="border-r border-[#0098F1]">{emp.name}</td>
//                         <td className="border-r border-[#0098F1]">{emp.designation || "N/A"}</td>
//                         <td className="p-1">
//                           {/* If your backend has a performance field, use it here. Otherwise, it defaults to N/A */}
//                           {performanceButtons(emp.performance || "Good")} 
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Employee Structure (Keep static or derive from data) */}
//             <div className="flex flex-col bg-[#0098f1] items-center justify-center rounded-lg shadow w-full lg:w-1/3 p-8">
//               <div className="text-white text-center text-2xl mb-6">Employee Structure</div>
//               {/* Note: We are still using the JSON here. To make this dynamic, we need a group-by department API */}
//               <Doughnut
//                 data={{
//                   labels: ["Engineering", "Sales", "HR", "Marketing"],
//                   datasets: [{
//                     data: [
//                       employees.filter(e => e.department === 'Engineering').length || 1,
//                       employees.filter(e => e.department === 'Sales').length || 1,
//                       employees.filter(e => e.department === 'HR').length || 1,
//                       employees.filter(e => e.department === 'Marketing').length || 1,
//                     ],
//                     backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
//                   }]
//                 }}
//                 options={{
//                   plugins: { legend: { position: "bottom", labels: { font: { size: 13 }, boxWidth: 20, boxHeight: 12, color: "#FFFFFF" } } },
//                   elements: { arc: { borderWidth: 0 } },
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HRDashboard;





// /* eslint-disable no-unused-vars */
// import React, { useEffect, useState, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaArrowUp, FaArrowDown, FaBell, FaSyncAlt,
//   FaUsers, FaUserPlus, FaRupeeSign, FaChartLine,
//   FaInbox, FaChevronRight, FaBullhorn, FaPlus, FaPlayCircle,
// } from "react-icons/fa";
// import { Doughnut, Bar, Line } from "react-chartjs-2";
// import { Chart } from "chart.js/auto";
// import { toast } from "react-toastify";
// import { employeesAPI, notificationsAPI } from "../../../services/api";

// import DonutChartData from "./data/DonutChartData.json";
// import BarChartData from "./data/BarChartData.json";
// import LineChartData from "./data/LineChartData.json";

// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?background=0098F1&color=fff&name=";
// const NOTIF_POLL_MS = 30000;

// const fmtWhen = (iso) => {
//   if (!iso) return "";
//   const d = new Date(iso);
//   const diff = (Date.now() - d.getTime()) / 1000;
//   if (diff < 60) return "just now";
//   if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
//   if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
//   if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
//   return d.toLocaleDateString();
// };

// const avatarFor = (actor) =>
//   actor?.profile_image ||
//   `${FALLBACK_AVATAR}${encodeURIComponent(actor?.name || "?")}`;

// const mapNotificationLink = (link, isHr) => {
//   if (!link) return null;
//   if (!isHr) return link;
//   const map = {
//     "/admin/leaves": { path: "/hr", tab: "Leaves" },
//     "/employee/leaves": { path: "/hr", tab: "Leaves" },
//     "/feed": { path: "/hr", tab: "Posts" },
//     "/admin/it-declarations": { path: "/hr", tab: "IT Declarations" },
//   };
//   if (map[link]) {
//     localStorage.setItem("HR_ACTIVE_TAB", map[link].tab);
//     return map[link].path;
//   }
//   if (link.startsWith("/chat/")) {
//     localStorage.setItem("HR_ACTIVE_TAB", "Chat");
//     return "/hr";
//   }
//   if (link.startsWith("/projects/")) {
//     const id = link.split("/").pop();
//     return `/hr/project-detail/${id}`;
//   }
//   return "/hr";
// };

// // ────────────────────────────── Sub-components ──────────────────────────────

// const KpiCard = ({ label, value, icon: Icon, gradient, ring, trend, trendPositive }) => (
//   <div className="relative bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg hover:border-slate-300 transition-all group overflow-hidden">
//     <div className={`absolute inset-x-0 top-0 h-1 ${gradient}`} />
//     <div className="flex items-start justify-between gap-3">
//       <div className="min-w-0 flex-1">
//         <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
//           {label}
//         </p>
//         <p className="text-2xl font-bold text-slate-900 mt-2 truncate">{value}</p>
//         {trend && (
//           <div
//             className={`inline-flex items-center gap-1 mt-3 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
//               trendPositive
//                 ? "bg-emerald-50 text-emerald-700"
//                 : "bg-rose-50 text-rose-700"
//             }`}
//           >
//             {trendPositive ? <FaArrowUp size={9} /> : <FaArrowDown size={9} />}
//             {trend}
//           </div>
//         )}
//       </div>
//       <div
//         className={`${ring} text-white w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}
//       >
//         <Icon size={22} />
//       </div>
//     </div>
//   </div>
// );

// const SectionHeader = ({ icon: Icon, title, subtitle, action }) => (
//   <div className="flex items-start justify-between mb-4">
//     <div className="flex items-start gap-3 min-w-0">
//       {Icon && (
//         <div className="bg-[#0098F1]/10 text-[#0098F1] w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0">
//           <Icon size={16} />
//         </div>
//       )}
//       <div className="min-w-0">
//         <h2 className="text-[15px] font-bold text-slate-900 truncate">{title}</h2>
//         {subtitle && <p className="text-[11px] text-slate-500 truncate mt-0.5">{subtitle}</p>}
//       </div>
//     </div>
//     {action}
//   </div>
// );

// const NotifSkeleton = () => (
//   <div className="flex items-start gap-3 p-3 animate-pulse">
//     <div className="w-9 h-9 rounded-full bg-slate-200 flex-shrink-0" />
//     <div className="flex-1 space-y-2">
//       <div className="h-3 bg-slate-200 rounded w-3/4" />
//       <div className="h-2.5 bg-slate-100 rounded w-1/2" />
//       <div className="h-2 bg-slate-100 rounded w-1/4" />
//     </div>
//   </div>
// );

// const DashboardSkeleton = () => (
//   <div className="p-6 space-y-6">
//     <div className="space-y-2 animate-pulse">
//       <div className="h-3 w-32 bg-slate-200 rounded" />
//       <div className="h-7 w-56 bg-slate-200 rounded" />
//     </div>
//     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
//       {[1, 2, 3, 4].map((i) => (
//         <div key={i} className="h-28 bg-white border border-slate-200 rounded-2xl animate-pulse" />
//       ))}
//     </div>
//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//       <div className="h-72 bg-white border border-slate-200 rounded-2xl animate-pulse" />
//       <div className="lg:col-span-2 h-72 bg-white border border-slate-200 rounded-2xl animate-pulse" />
//     </div>
//   </div>
// );

// // ────────────────────────────────── Main ──────────────────────────────────

// const HRDashboard = () => {
//   const navigate = useNavigate();
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     newEmployee: 0,
//     totalEmployee: 0,
//     totalSalary: "₹ 0",
//     avgSalary: "₹ 0",
//   });

//   const [notifications, setNotifications] = useState([]);
//   const [notifUnread, setNotifUnread] = useState(0);
//   const [notifLoading, setNotifLoading] = useState(true);

//   const { data } = BarChartData;
//   const { data1 } = DonutChartData;
//   const { data2 } = LineChartData;

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const res = await employeesAPI.getAll();
//         const empData = Array.isArray(res.data) ? res.data : res.data.data || [];
//         setEmployees(empData);
//         calculateStats(empData);
//       } catch (err) {
//         toast.error("Failed to load dashboard data");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDashboardData();
//   }, []);

//   const loadNotifications = useCallback(async () => {
//     try {
//       const { data } = await notificationsAPI.list({ limit: 10 });
//       setNotifications(data?.items || []);
//       setNotifUnread(data?.unread || 0);
//     } catch (err) {
//       console.debug("[HRDashboard] notifications failed:", err?.message);
//     } finally {
//       setNotifLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadNotifications();
//     const id = setInterval(loadNotifications, NOTIF_POLL_MS);
//     return () => clearInterval(id);
//   }, [loadNotifications]);

//   const handleNotifClick = async (n) => {
//     try {
//       if (!n.is_read) {
//         await notificationsAPI.markOneRead(n.id);
//         setNotifications((prev) =>
//           prev.map((x) => (x.id === n.id ? { ...x, is_read: true } : x))
//         );
//         setNotifUnread((u) => Math.max(0, u - 1));
//       }
//     } catch { /* ignore */ }
//     const user = JSON.parse(localStorage.getItem("user") || "{}");
//     const isHr = ["hr_admin", "admin", "super_admin"].includes(user.role || "");
//     const target = mapNotificationLink(n.link, isHr);
//     if (target) navigate(target);
//   };

//   const calculateStats = (data) => {
//     const total = data.length;
//     let newEmp = 0;
//     let totalSal = 0;
//     let validSalCount = 0;
//     const thirtyDaysAgo = new Date();
//     thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

//     data.forEach((emp) => {
//       const joinDate = emp.date_of_joining || emp.dateOfJoining;
//       if (joinDate) {
//         const d = new Date(joinDate);
//         if (d >= thirtyDaysAgo) newEmp++;
//       }
//       if (emp.ctc) {
//         const numericSal = Number(String(emp.ctc).replace(/[^0-9.-]+/g, ""));
//         if (!isNaN(numericSal)) {
//           totalSal += numericSal;
//           validSalCount++;
//         }
//       }
//     });

//     const avgSal = validSalCount > 0 ? totalSal / validSalCount : 0;
//     const formatCurrency = (amount) => {
//       if (amount >= 10000000) return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
//       if (amount >= 100000) return `₹ ${(amount / 100000).toFixed(2)} L`;
//       return `₹ ${amount.toLocaleString("en-IN")}`;
//     };

//     setStats({
//       newEmployee: newEmp,
//       totalEmployee: total,
//       totalSalary: formatCurrency(totalSal),
//       avgSalary: formatCurrency(avgSal),
//     });
//   };

//   const performanceBadge = (perf) => {
//     const base =
//       "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border";
//     switch (perf) {
//       case "Good":
//         return (
//           <span className={`${base} bg-emerald-50 text-emerald-700 border-emerald-200`}>
//             <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Good
//           </span>
//         );
//       case "Average":
//         return (
//           <span className={`${base} bg-amber-50 text-amber-700 border-amber-200`}>
//             <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Average
//           </span>
//         );
//       case "Bad":
//         return (
//           <span className={`${base} bg-rose-50 text-rose-700 border-rose-200`}>
//             <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Bad
//           </span>
//         );
//       default:
//         return (
//           <span className={`${base} bg-slate-100 text-slate-500 border-slate-200`}>
//             N/A
//           </span>
//         );
//     }
//   };

//   if (loading) return <DashboardSkeleton />;

//   const kpis = [
//     {
//       label: "New Employees",
//       value: stats.newEmployee,
//       icon: FaUserPlus,
//       gradient: "bg-gradient-to-r from-blue-500 to-blue-400",
//       ring: "bg-gradient-to-br from-blue-500 to-blue-600",
//       trend: "+12% vs last month",
//       trendPositive: true,
//     },
//     {
//       label: "Total Employees",
//       value: stats.totalEmployee,
//       icon: FaUsers,
//       gradient: "bg-gradient-to-r from-indigo-500 to-indigo-400",
//       ring: "bg-gradient-to-br from-indigo-500 to-indigo-600",
//       trend: "+3% vs last month",
//       trendPositive: true,
//     },
//     {
//       label: "Total Payroll",
//       value: stats.totalSalary,
//       icon: FaRupeeSign,
//       gradient: "bg-gradient-to-r from-teal-500 to-teal-400",
//       ring: "bg-gradient-to-br from-teal-500 to-teal-600",
//       trend: "+5.2% vs last month",
//       trendPositive: true,
//     },
//     {
//       label: "Avg Salary",
//       value: stats.avgSalary,
//       icon: FaChartLine,
//       gradient: "bg-gradient-to-r from-violet-500 to-violet-400",
//       ring: "bg-gradient-to-br from-violet-500 to-violet-600",
//       trend: "-1.4% vs last month",
//       trendPositive: false,
//     },
//   ];

//   return (
//     <div className="w-full h-auto overflow-y-hidden p-4 mt-4">
//       {/* ─── Page header ─── */}
//       <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//         <div>
//           <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//             HR · Dashboard
//           </p>
//           <h1 className="text-2xl font-bold text-slate-900 mt-1">Overview</h1>
//           <p className="text-sm text-slate-500 mt-0.5">
//             Team performance, payroll, and activity at a glance
//           </p>
//         </div>
//         <button
//           onClick={() => {
//             setLoading(true);
//             loadNotifications();
//             employeesAPI
//               .getAll()
//               .then((res) => {
//                 const empData = Array.isArray(res.data) ? res.data : res.data.data || [];
//                 setEmployees(empData);
//                 calculateStats(empData);
//               })
//               .catch(() => toast.error("Failed to refresh"))
//               .finally(() => setLoading(false));
//           }}
//           className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0098F1] border border-slate-200 hover:border-[#0098F1] px-3 py-2 rounded-lg transition-colors bg-white shadow-sm"
//         >
//           <FaSyncAlt size={12} /> Refresh
//         </button>
//       </div>

//       <div className="space-y-6">
//         {/* ─── KPI row ─── */}
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
//           {kpis.map((k) => (
//             <KpiCard key={k.label} {...k} />
//           ))}
//         </div>

//         {/* ─── RUN THE ADS / Announcements Section ─── */}
//         <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm group">
//           <div className="absolute inset-0 bg-gradient-to-r from-[#0098F1]/10 via-purple-500/5 to-transparent opacity-50 pointer-events-none" />
//           <div className="relative p-6 flex flex-col md:flex-row items-center justify-between gap-6">
//             <div className="flex items-center gap-5 flex-1">
//               <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0098F1] to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 flex-shrink-0">
//                 <FaBullhorn size={24} className="text-white" />
//               </div>
//               <div>
//                 <h2 className="text-xl font-bold text-slate-900">Run Dashboard Ads & Announcements</h2>
//                 <p className="text-sm text-slate-500 mt-1 max-w-xl">
//                   Broadcast important company updates, upcoming events, or promotional campaigns directly to the employee feed.
//                 </p>
//               </div>
//             </div>
//             <div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto">
//               <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#0098F1] hover:bg-[#0077cc] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-md shadow-blue-500/20">
//                 <FaPlus size={12} /> Create Ad
//               </button>
//               <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors">
//                 <FaPlayCircle size={18} className="text-slate-600" />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* ─── Charts row ─── */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//           {/* Income Analysis */}
//           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
//             <SectionHeader
//               icon={FaChartLine}
//               title="Income Analysis"
//               subtitle="8% higher than last month"
//             />
//             <div className="h-[260px]">
//               <Doughnut
//                 data={data1}
//                 options={{
//                   maintainAspectRatio: false,
//                   cutout: "62%",
//                   plugins: {
//                     legend: {
//                       position: "bottom",
//                       labels: {
//                         font: { size: 11 },
//                         boxWidth: 10,
//                         boxHeight: 10,
//                         usePointStyle: true,
//                         pointStyle: "circle",
//                         color: "#475569",
//                         padding: 12,
//                       },
//                     },
//                   },
//                   elements: { arc: { borderWidth: 0 } },
//                 }}
//               />
//             </div>
//           </div>

//           {/* Salary Statistics */}
//           <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
//             <SectionHeader
//               icon={FaRupeeSign}
//               title="Salary Statistics"
//               subtitle="Monthly salary distribution by team"
//             />
//             <div className="h-[260px]">
//               <Bar
//                 data={data}
//                 options={{
//                   maintainAspectRatio: false,
//                   plugins: {
//                     legend: {
//                       position: "bottom",
//                       labels: {
//                         font: { size: 11 },
//                         boxWidth: 10,
//                         boxHeight: 10,
//                         usePointStyle: true,
//                         pointStyle: "circle",
//                         color: "#475569",
//                         padding: 12,
//                       },
//                     },
//                   },
//                   scales: {
//                     x: {
//                       grid: { display: false },
//                       ticks: { color: "#64748b", font: { size: 11 } },
//                       border: { display: false },
//                     },
//                     y: {
//                       grid: { color: "#f1f5f9" },
//                       ticks: { color: "#64748b", font: { size: 11 } },
//                       border: { display: false },
//                     },
//                   },
//                 }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* ─── Notifications + Line chart ─── */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//           {/* Notifications */}
//           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 h-[440px] flex flex-col">
//             <SectionHeader
//               icon={FaBell}
//               title="Notifications"
//               subtitle={`${notifUnread} unread`}
//               action={
//                 <button
//                   onClick={() => navigate("/notifications")}
//                   className="flex items-center gap-1 text-xs font-semibold text-[#0098F1] hover:underline"
//                 >
//                   View all <FaChevronRight size={9} />
//                 </button>
//               }
//             />

//             <div className="flex-1 overflow-y-auto -mx-2 px-2">
//               {notifLoading &&
//                 [1, 2, 3, 4].map((i) => <NotifSkeleton key={i} />)}

//               {!notifLoading && notifications.length === 0 && (
//                 <div className="h-full flex flex-col items-center justify-center py-12">
//                   <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-3">
//                     <FaInbox className="text-slate-400" size={22} />
//                   </div>
//                   <p className="text-sm font-semibold text-slate-700">
//                     All caught up
//                   </p>
//                   <p className="text-xs text-slate-500 mt-0.5">
//                     No new notifications
//                   </p>
//                 </div>
//               )}

//               {!notifLoading &&
//                 notifications.map((n) => (
//                   <button
//                     key={n.id}
//                     onClick={() => handleNotifClick(n)}
//                     className={`w-full flex items-start p-3 rounded-xl text-left transition-colors hover:bg-slate-50 ${
//                       !n.is_read ? "bg-blue-50/50" : ""
//                     }`}
//                   >
//                     <img
//                       src={avatarFor(n.actor)}
//                       alt={n.actor?.name || "system"}
//                       className="w-9 h-9 rounded-full mr-3 flex-shrink-0 object-cover ring-2 ring-white shadow-sm"
//                       onError={(e) => {
//                         e.currentTarget.onerror = null;
//                         e.currentTarget.src = FALLBACK_AVATAR;
//                       }}
//                     />
//                     <div className="flex-1 min-w-0">
//                       <p className="text-[13px] font-semibold text-slate-800 truncate">
//                         {n.title}
//                       </p>
//                       {n.body && (
//                         <p className="text-xs text-slate-500 truncate mt-0.5">
//                           {n.body}
//                         </p>
//                       )}
//                       <p className="text-[10px] text-slate-400 mt-1">
//                         {fmtWhen(n.created_at)}
//                         {n.actor?.name && ` · ${n.actor.name}`}
//                       </p>
//                     </div>
//                     {!n.is_read && (
//                       <span className="w-2 h-2 rounded-full bg-[#0098F1] ml-2 mt-1.5 flex-shrink-0" />
//                     )}
//                   </button>
//                 ))}
//             </div>
//           </div>

//           {/* Total Salary By Unit */}
//           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 h-[440px] flex flex-col">
//             <SectionHeader
//               icon={FaChartLine}
//               title="Total Salary By Unit"
//               subtitle="Distribution across business units"
//             />
//             <div className="flex-1 min-h-0">
//               <Line
//                 data={data2}
//                 options={{
//                   maintainAspectRatio: false,
//                   plugins: { legend: { display: false } },
//                   scales: {
//                     x: {
//                       grid: { display: false },
//                       ticks: { color: "#64748b", font: { size: 11 } },
//                       border: { display: false },
//                     },
//                     y: {
//                       grid: { color: "#f1f5f9" },
//                       ticks: { color: "#64748b", font: { size: 11 } },
//                       border: { display: false },
//                     },
//                   },
//                 }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* ─── Performance + Structure ─── */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//           <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
//             <SectionHeader
//               icon={FaUsers}
//               title="Employee Performance"
//               subtitle={`${employees.length} team members`}
//             />
//             <div className="overflow-x-auto max-h-[400px] rounded-xl border border-slate-100">
//               <table className="w-full text-sm">
//                 <thead className="bg-slate-50 sticky top-0 z-10">
//                   <tr>
//                     <th className="py-3 px-4 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
//                       Employee
//                     </th>
//                     <th className="py-3 px-4 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
//                       Designation
//                     </th>
//                     <th className="py-3 px-4 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
//                       Performance
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {employees.map((emp, index) => (
//                     <tr
//                       key={emp.id || index}
//                       className="border-t border-slate-100 hover:bg-slate-50/70 transition-colors"
//                     >
//                       <td className="py-3 px-4">
//                         <div className="flex items-center gap-3">
//                           <img
//                             className="h-9 w-9 rounded-full ring-2 ring-white shadow-sm flex-shrink-0"
//                             src={
//                               emp.profile_image ||
//                               emp.profileImage ||
//                               `https://ui-avatars.com/api/?background=0098F1&color=fff&name=${encodeURIComponent(
//                                 emp.name || "?"
//                               )}`
//                             }
//                             alt=""
//                             onError={(e) => {
//                               e.currentTarget.onerror = null;
//                               e.currentTarget.src = FALLBACK_AVATAR;
//                             }}
//                           />
//                           <div className="min-w-0">
//                             <p className="font-semibold text-slate-800 truncate">
//                               {emp.name}
//                             </p>
//                             <p className="text-[11px] text-slate-400 truncate">
//                               {emp.email || emp.employee_id || "—"}
//                             </p>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="py-3 px-4 text-slate-600">
//                         {emp.designation || "N/A"}
//                       </td>
//                       <td className="py-3 px-4 text-right">
//                         {performanceBadge(emp.performance || "Good")}
//                       </td>
//                     </tr>
//                   ))}
//                   {employees.length === 0 && (
//                     <tr>
//                       <td colSpan={3} className="py-12 text-center text-slate-500 text-sm">
//                         No employees yet
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col">
//             <SectionHeader
//               icon={FaUsers}
//               title="Employee Structure"
//               subtitle="By department"
//             />
//             <div className="flex-1 flex items-center justify-center min-h-[260px]">
//               <Doughnut
//                 data={{
//                   labels: ["Engineering", "Sales", "HR", "Marketing"],
//                   datasets: [
//                     {
//                       data: [
//                         employees.filter((e) => e.department === "Engineering").length || 1,
//                         employees.filter((e) => e.department === "Sales").length || 1,
//                         employees.filter((e) => e.department === "HR").length || 1,
//                         employees.filter((e) => e.department === "Marketing").length || 1,
//                       ],
//                       backgroundColor: ["#0098F1", "#14B8A6", "#F59E0B", "#8B5CF6"],
//                       borderWidth: 0,
//                     },
//                   ],
//                 }}
//                 options={{
//                   maintainAspectRatio: false,
//                   cutout: "62%",
//                   plugins: {
//                     legend: {
//                       position: "bottom",
//                       labels: {
//                         font: { size: 11 },
//                         boxWidth: 10,
//                         boxHeight: 10,
//                         usePointStyle: true,
//                         pointStyle: "circle",
//                         color: "#475569",
//                         padding: 12,
//                       },
//                     },
//                   },
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HRDashboard;


/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowUp, FaArrowDown, FaBell, FaSyncAlt,
  FaUsers, FaUserPlus, FaRupeeSign, FaChartLine,
  FaInbox, FaChevronRight, FaBullhorn, FaPlus, FaPlayCircle,
} from "react-icons/fa";
import { Doughnut, Bar, Line } from "react-chartjs-2";
import { Chart } from "chart.js/auto";
import { toast } from "react-toastify";
import { employeesAPI, notificationsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

import DonutChartData from "./data/DonutChartData.json";
import BarChartData from "./data/BarChartData.json";
import LineChartData from "./data/LineChartData.json";

const FALLBACK_AVATAR = "https://ui-avatars.com/api/?background=0098F1&color=fff&name=";
const NOTIF_POLL_MS = 30000;

const fmtWhen = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return d.toLocaleDateString();
};

const avatarFor = (actor) =>
  actor?.profile_image ||
  `${FALLBACK_AVATAR}${encodeURIComponent(actor?.name || "?")}`;

const mapNotificationLink = (link, isHr) => {
  if (!link) return null;
  if (!isHr) return link;
  const map = {
    "/admin/leaves": { path: "/hr", tab: "Leaves" },
    "/employee/leaves": { path: "/hr", tab: "Leaves" },
    "/feed": { path: "/hr", tab: "Posts" },
    "/admin/it-declarations": { path: "/hr", tab: "IT Declarations" },
  };
  if (map[link]) {
    localStorage.setItem("HR_ACTIVE_TAB", map[link].tab);
    return map[link].path;
  }
  if (link.startsWith("/chat/")) {
    localStorage.setItem("HR_ACTIVE_TAB", "Chat");
    return "/hr";
  }
  if (link.startsWith("/projects/")) {
    const id = link.split("/").pop();
    return `/hr/project-detail/${id}`;
  }
  return "/hr";
};

// ────────────────────── Sub-components ──────────────────────

const KpiCard = ({ label, value, icon: Icon, trend, trendPositive }) => (
  <div className="relative rounded-2xl border p-5 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:shadow-md group overflow-hidden"
       style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] opacity-80" />
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider opacity-70">
          {label}
        </p>
        <p className="text-2xl font-bold mt-2 truncate">{value}</p>
        {trend && (
          <div
            className={`inline-flex items-center gap-1 mt-3 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              trendPositive ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600"
            }`}
          >
            {trendPositive ? <FaArrowUp size={9} /> : <FaArrowDown size={9} />}
            {trend}
          </div>
        )}
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl flex-shrink-0 shadow-sm"
           style={{ background: "var(--primary)", color: "white" }}>
        <Icon size={22} />
      </div>
    </div>
  </div>
);

const SectionHeader = ({ icon: Icon, title, subtitle, action }) => (
  <div className="flex items-start justify-between mb-4">
    <div className="flex items-start gap-3 min-w-0">
      {Icon && (
        <div className="flex h-9 w-9 items-center justify-center rounded-lg flex-shrink-0"
             style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
          <Icon size={16} />
        </div>
      )}
      <div className="min-w-0">
        <h2 className="text-[15px] font-bold truncate" style={{ color: "var(--glass-text)" }}>{title}</h2>
        {subtitle && <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>{subtitle}</p>}
      </div>
    </div>
    {action}
  </div>
);

const NotifSkeleton = () => (
  <div className="flex items-start gap-3 p-3 animate-pulse">
    <div className="w-9 h-9 rounded-full bg-slate-200/50 flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-3 bg-slate-200/50 rounded w-3/4" />
      <div className="h-2.5 bg-slate-100/50 rounded w-1/2" />
      <div className="h-2 bg-slate-100/50 rounded w-1/4" />
    </div>
  </div>
);

const DashboardSkeleton = () => (
  <div className="p-6 space-y-6">
    <div className="space-y-2 animate-pulse">
      <div className="h-3 w-32 bg-slate-200/50 rounded" />
      <div className="h-7 w-56 bg-slate-200/50 rounded" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: "var(--glass-bg)" }} />
      ))}
    </div>
  </div>
);

// ───────────────────────── Main ─────────────────────────

const HRDashboard = () => {
  const navigate = useNavigate();
  const { theme, themes } = useTheme();
  const primaryColor = themes[theme]?.primary || "#0098F1";

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    newEmployee: 0,
    totalEmployee: 0,
    totalSalary: "₹ 0",
    avgSalary: "₹ 0",
  });

  const [notifications, setNotifications] = useState([]);
  const [notifUnread, setNotifUnread] = useState(0);
  const [notifLoading, setNotifLoading] = useState(true);

  const { data } = BarChartData;
  const { data1 } = DonutChartData;
  const { data2 } = LineChartData;

  // Chart.js needs actual hex, not CSS vars
  const barChartData = useMemo(
    () => ({
      ...data,
      datasets: data.datasets.map((ds) => ({
        ...ds,
        backgroundColor: primaryColor,
        hoverBackgroundColor: primaryColor,
      })),
    }),
    [data, primaryColor]
  );

  const lineChartData = useMemo(
    () => ({
      ...data2,
      datasets: data2.datasets.map((ds) => ({
        ...ds,
        borderColor: primaryColor,
        backgroundColor: `${primaryColor}20`,
        pointBackgroundColor: primaryColor,
      })),
    }),
    [data2, primaryColor]
  );

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await employeesAPI.getAll();
        const empData = Array.isArray(res.data) ? res.data : res.data.data || [];
        setEmployees(empData);
        calculateStats(empData);
      } catch (err) {
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const loadNotifications = useCallback(async () => {
    try {
      const { data } = await notificationsAPI.list({ limit: 10 });
      setNotifications(data?.items || []);
      setNotifUnread(data?.unread || 0);
    } catch (err) {
      console.debug("[HRDashboard] notifications failed:", err?.message);
    } finally {
      setNotifLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
    const id = setInterval(loadNotifications, NOTIF_POLL_MS);
    return () => clearInterval(id);
  }, [loadNotifications]);

  const handleNotifClick = async (n) => {
    try {
      if (!n.is_read) {
        await notificationsAPI.markOneRead(n.id);
        setNotifications((prev) =>
          prev.map((x) => (x.id === n.id ? { ...x, is_read: true } : x))
        );
        setNotifUnread((u) => Math.max(0, u - 1));
      }
    } catch {}
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isHr = ["hr_admin", "admin", "super_admin"].includes(user.role || "");
    const target = mapNotificationLink(n.link, isHr);
    if (target) navigate(target);
  };

  const calculateStats = (data) => {
    const total = data.length;
    let newEmp = 0;
    let totalSal = 0;
    let validSalCount = 0;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    data.forEach((emp) => {
      const joinDate = emp.date_of_joining || emp.dateOfJoining;
      if (joinDate) {
        const d = new Date(joinDate);
        if (d >= thirtyDaysAgo) newEmp++;
      }
      if (emp.ctc) {
        const numericSal = Number(String(emp.ctc).replace(/[^0-9.-]+/g, ""));
        if (!isNaN(numericSal)) {
          totalSal += numericSal;
          validSalCount++;
        }
      }
    });

    const avgSal = validSalCount > 0 ? totalSal / validSalCount : 0;
    const formatCurrency = (amount) => {
      if (amount >= 10000000) return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
      if (amount >= 100000) return `₹ ${(amount / 100000).toFixed(2)} L`;
      return `₹ ${amount.toLocaleString("en-IN")}`;
    };

    setStats({
      newEmployee: newEmp,
      totalEmployee: total,
      totalSalary: formatCurrency(totalSal),
      avgSalary: formatCurrency(avgSal),
    });
  };

  const performanceBadge = (perf) => {
    const base =
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border";
    switch (perf) {
      case "Good":
        return (
          <span className={`${base} bg-emerald-500/10 text-emerald-600 border-emerald-500/20`}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Good
          </span>
        );
      case "Average":
        return (
          <span className={`${base} bg-amber-500/10 text-amber-600 border-amber-500/20`}>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Average
          </span>
        );
      case "Bad":
        return (
          <span className={`${base} bg-rose-500/10 text-rose-600 border-rose-500/20`}>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Bad
          </span>
        );
      default:
        return (
          <span className={`${base} bg-slate-500/10 text-slate-600 border-slate-500/20`}>N/A</span>
        );
    }
  };

  if (loading) return <DashboardSkeleton />;

  const kpis = [
    { label: "New Employees", value: stats.newEmployee, icon: FaUserPlus, trend: "+12% vs last month", trendPositive: true },
    { label: "Total Employees", value: stats.totalEmployee, icon: FaUsers, trend: "+3% vs last month", trendPositive: true },
    { label: "Total Payroll", value: stats.totalSalary, icon: FaRupeeSign, trend: "+5.2% vs last month", trendPositive: true },
    { label: "Avg Salary", value: stats.avgSalary, icon: FaChartLine, trend: "-1.4% vs last month", trendPositive: false },
  ];

  return (
    <div className="w-full h-auto overflow-y-hidden p-4 mt-4 app-bg-tint rounded-2xl">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest font-semibold opacity-60" style={{ color: "var(--glass-text)" }}>
            HR · Dashboard
          </p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>Overview</h1>
          <p className="text-sm mt-0.5 opacity-80" style={{ color: "var(--glass-text)" }}>
            Team performance, payroll, and activity at a glance
          </p>
        </div>
        <button
          onClick={() => {
            setLoading(true);
            loadNotifications();
            employeesAPI.getAll().then((res) => {
              const empData = Array.isArray(res.data) ? res.data : res.data.data || [];
              setEmployees(empData);
              calculateStats(empData);
            }).catch(() => toast.error("Failed to refresh")).finally(() => setLoading(false));
          }}
          className="flex items-center gap-2 text-sm font-semibold border px-3 py-2 rounded-lg transition-colors shadow-sm backdrop-blur-md"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
        >
          <FaSyncAlt size={12} /> Refresh
        </button>
      </div>

      <div className="space-y-6">
        {/* KPI row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
        </div>

        {/* Run Ads banner — full gradient background */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] shadow-lg shadow-[var(--primary-rgb)]/20">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
          <div className="relative p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5 flex-1">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg flex-shrink-0">
                <FaBullhorn size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Run Dashboard Ads & Announcements</h2>
                <p className="text-sm text-white/85 mt-1 max-w-xl">
                  Broadcast important company updates, upcoming events, or promotional
                  campaigns directly to the employee feed.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-md">
                <FaPlus size={12} /> Create Ad
              </button>
              <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/20 hover:bg-white/30 border border-white/30 transition-colors backdrop-blur-sm">
                <FaPlayCircle size={18} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-2xl border shadow-sm p-5 backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <SectionHeader icon={FaChartLine} title="Income Analysis" subtitle="8% higher than last month" />
            <div className="h-[260px]">
              <Doughnut
                data={data1}
                options={{
                  maintainAspectRatio: false,
                  cutout: "62%",
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: { font: { size: 11 }, boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: "circle", color: "#475569", padding: 12 },
                    },
                  },
                  elements: { arc: { borderWidth: 0 } },
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-2 rounded-2xl border shadow-sm p-5 backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <SectionHeader icon={FaRupeeSign} title="Salary Statistics" subtitle="Monthly salary distribution by team" />
            <div className="h-[260px]">
              <Bar
                data={barChartData}
                options={{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: { font: { size: 11 }, boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: "circle", color: "#475569", padding: 12 },
                    },
                  },
                  scales: {
                    x: { grid: { display: false }, ticks: { color: "#64748b", font: { size: 11 } }, border: { display: false } },
                    y: { grid: { color: "#f1f5f9" }, ticks: { color: "#64748b", font: { size: 11 } }, border: { display: false } },
                  },
                }}
              />
            </div>
          </div>
        </div>

        {/* Notifications + Line chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border shadow-sm p-5 h-[440px] flex flex-col backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <SectionHeader
              icon={FaBell}
              title="Notifications"
              subtitle={`${notifUnread} unread`}
              action={
                <button
                  onClick={() => navigate("/notifications")}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
                >
                  View all <FaChevronRight size={9} />
                </button>
              }
            />
            <div className="flex-1 overflow-y-auto -mx-2 px-2">
              {notifLoading && [1, 2, 3, 4].map((i) => <NotifSkeleton key={i} />)}
              {!notifLoading && notifications.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center py-12">
                  <div className="w-14 h-14 rounded-full bg-slate-100/50 flex items-center justify-center mb-3">
                    <FaInbox className="text-slate-400" size={22} />
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--glass-text)" }}>All caught up</p>
                  <p className="text-xs mt-0.5 opacity-70" style={{ color: "var(--glass-text)" }}>No new notifications</p>
                </div>
              )}
              {!notifLoading && notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleNotifClick(n)}
                  className={`w-full flex items-start p-3 rounded-xl text-left transition-colors hover:bg-black/5 ${
                    !n.is_read ? "bg-[rgba(var(--primary-rgb),0.06)]" : ""
                  }`}
                >
                  <img
                    src={avatarFor(n.actor)}
                    alt={n.actor?.name || "system"}
                    className="w-9 h-9 rounded-full mr-3 flex-shrink-0 object-cover ring-2 ring-white/50 shadow-sm"
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_AVATAR; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold truncate" style={{ color: "var(--glass-text)" }}>{n.title}</p>
                    {n.body && <p className="text-xs truncate mt-0.5 opacity-70" style={{ color: "var(--glass-text)" }}>{n.body}</p>}
                    <p className="text-[10px] mt-1 opacity-50" style={{ color: "var(--glass-text)" }}>
                      {fmtWhen(n.created_at)}
                      {n.actor?.name && ` · ${n.actor.name}`}
                    </p>
                  </div>
                  {!n.is_read && <span className="w-2 h-2 rounded-full bg-[var(--primary)] ml-2 mt-1.5 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border shadow-sm p-5 h-[440px] flex flex-col backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <SectionHeader icon={FaChartLine} title="Total Salary By Unit" subtitle="Distribution across business units" />
            <div className="flex-1 min-h-0">
              <Line
                data={lineChartData}
                options={{
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: { grid: { display: false }, ticks: { color: "#64748b", font: { size: 11 } }, border: { display: false } },
                    y: { grid: { color: "#f1f5f9" }, ticks: { color: "#64748b", font: { size: 11 } }, border: { display: false } },
                  },
                }}
              />
            </div>
          </div>
        </div>

        {/* Performance + Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl border shadow-sm p-5 backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <SectionHeader icon={FaUsers} title="Employee Performance" subtitle={`${employees.length} team members`} />
            <div className="overflow-x-auto max-h-[400px] rounded-xl border" style={{ borderColor: "var(--glass-border)" }}>
              <table className="w-full text-sm">
                <thead className="bg-black/5 sticky top-0 z-10 backdrop-blur-md">
                  <tr>
                    <th className="py-3 px-4 text-left text-[11px] font-semibold uppercase tracking-wider opacity-70" style={{ color: "var(--glass-text)" }}>Employee</th>
                    <th className="py-3 px-4 text-left text-[11px] font-semibold uppercase tracking-wider opacity-70" style={{ color: "var(--glass-text)" }}>Designation</th>
                    <th className="py-3 px-4 text-right text-[11px] font-semibold uppercase tracking-wider opacity-70" style={{ color: "var(--glass-text)" }}>Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp, index) => (
                    <tr key={emp.id || index} className="border-t hover:bg-black/5 transition-colors" style={{ borderColor: "var(--glass-border)" }}>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            className="h-9 w-9 rounded-full ring-2 ring-white/50 shadow-sm flex-shrink-0"
                            src={emp.profile_image || emp.profileImage || `https://ui-avatars.com/api/?background=0098F1&color=fff&name=${encodeURIComponent(emp.name || "?")}`}
                            alt=""
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_AVATAR; }}
                          />
                          <div className="min-w-0">
                            <p className="font-semibold truncate" style={{ color: "var(--glass-text)" }}>{emp.name}</p>
                            <p className="text-[11px] truncate opacity-60" style={{ color: "var(--glass-text)" }}>{emp.email || emp.employee_id || "—"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.designation || "N/A"}</td>
                      <td className="py-3 px-4 text-right">{performanceBadge(emp.performance || "Good")}</td>
                    </tr>
                  ))}
                  {employees.length === 0 && (
                    <tr><td colSpan={3} className="py-12 text-center text-sm opacity-60" style={{ color: "var(--glass-text)" }}>No employees yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border shadow-sm p-5 flex flex-col backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <SectionHeader icon={FaUsers} title="Employee Structure" subtitle="By department" />
            <div className="flex-1 flex items-center justify-center min-h-[260px]">
              <Doughnut
                data={{
                  labels: ["Engineering", "Sales", "HR", "Marketing"],
                  datasets: [{
                    data: [
                      employees.filter((e) => e.department === "Engineering").length || 1,
                      employees.filter((e) => e.department === "Sales").length || 1,
                      employees.filter((e) => e.department === "HR").length || 1,
                      employees.filter((e) => e.department === "Marketing").length || 1,
                    ],
                    backgroundColor: [primaryColor, "#14B8A6", "#F59E0B", "#8B5CF6"],
                    borderWidth: 0,
                  }],
                }}
                options={{
                  maintainAspectRatio: false,
                  cutout: "62%",
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: { font: { size: 11 }, boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: "circle", color: "#475569", padding: 12 },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;