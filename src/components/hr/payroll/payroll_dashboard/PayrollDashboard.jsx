// import React from "react";

// import { FaIndianRupeeSign, FaChartPie, FaChartLine } from "react-icons/fa6";
// import { HiDotsVertical } from "react-icons/hi";
// import { Pie, Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   BarElement,
//   CategoryScale,
//   LinearScale,
// } from "chart.js";

// // Register components needed for charts
// ChartJS.register(
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   BarElement,
//   CategoryScale,
//   LinearScale
// );

// function PayrollDashboard() {
//   const payDetailsData = {
//     labels: ["Gross", "Net Pay", "TDS", "PT"],
//     datasets: [
//       {
//         data: [23100.0, 21400, 1500, 200],
//         backgroundColor: ["#379FFF", "#FF0099", "#FF3AE0", "#0098f1"],
//         borderColor: "#ffffff",
//         borderWidth: 2,
//       },
//     ],
//   };

//   const pfEsiData = {
//     labels: ["EPF", "EESI", "ER PF", "ER ESI"],
//     datasets: [
//       {
//         data: [1500, 1200, 1000, 1100], // Example data
//         backgroundColor: ["#FF9F40", "#FFCD56", "#9D50FF", "#FFA800"],
//         borderColor: "#ffffff",
//         borderWidth: 2,
//       },
//     ],
//   };

//   const employeeDeductionData = {
//     labels: ["PF", "PT", "ESI"],
//     datasets: [
//       {
//         label: "Yearly Deduction (Employee)",
//         data: [1500, 200, 1200],
//         backgroundColor: ["#9D50FF", "#0098f1", "#FFA800"],
//         borderColor: "#ffffff",
//         borderWidth: 2,
//         barThickness: 80,
//       },
//     ],
//   };

//   const employerDeductionData = {
//     labels: ["PF", "ESI"],
//     datasets: [
//       {
//         label: "Yearly Deduction (Employer)",
//         data: [1000, 1100],
//         backgroundColor: ["#9D50FF", "#FFA800"],
//         borderColor: "#ffffff",
//         borderWidth: 2,
//         barThickness: 80,
//       },
//     ],
//   };

//   const pieOptions = {
//     plugins: {
//       legend: {
//         position: "right",
//         labels: {
//           color: "#0098f1",
//         },
//       },
//       tooltip: {
//         callbacks: {
//           labelColor: (tooltipItem) => {
//             return {
//               backgroundColor:
//                 tooltipItem.dataset.backgroundColor[tooltipItem.dataIndex],
//             };
//           },
//         },
//       },
//     },
//     hover: {
//       mode: null,
//     },
//     responsive: true,
//     maintainAspectRatio: false,
//   };

//   const barOptions = {
//     plugins: {
//       legend: {
//         labels: {
//           color: "#0098f1",
//         },
//       },
//     },
//     responsive: true,
//     maintainAspectRatio: false,
//     scales: {
//       x: {
//         ticks: {
//           color: "#0098f1",
//         },
//       },
//       y: {
//         ticks: {
//           color: "#0098f1",
//         },
//       },
//     },
//   };

//   return (
//     <div className="p-4 mt-4 h-auto ">
//       <h1 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         Payroll / Dashboard
//       </h1>

//       {/* First Row */}
//       <div className="flex flex-col sm:flex-row gap-4 mb-8">
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaIndianRupeeSign className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-semibold text-[20px] text-[#0098f1] ml-2">
//               Pay Details
//             </h2>
//             <HiDotsVertical className="ml-auto text-[20px] text-[#0098f1]" />
//           </div>
//           <div className="flex flex-col space-y-4 px-4 mb-4">
//             {["Gross", "Net Pay", "TDS", "PT"].map((label, index) => (
//               <div key={index} className="flex justify-between items-center">
//                 <p className="text-[16px] text-[#0098f1] font-normal">
//                   {label}
//                 </p>
//                 <p className="flex items-center font-normal text-[16px] text-[#0098f1]">
//                   <FaIndianRupeeSign className="mr-1 font-normal" />
//                   {index === 0
//                     ? "23100.00"
//                     : index === 1
//                     ? "21,400"
//                     : index === 2
//                     ? "1500"
//                     : "200"}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartPie className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-semibold text-[20px] text-[#0098f1] ml-2">
//               Pay Chart
//             </h2>
//             <HiDotsVertical className="ml-auto mt-0 text-[20px] text-[#0098f1]" />
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Pie data={payDetailsData} options={pieOptions} />
//           </div>
//         </div>
//       </div>

//       {/* Second Row */}
//       <div className="flex flex-col sm:flex-row gap-4 mb-8">
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[460px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartPie className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-semibold text-[20px] text-[#0098f1] ml-2">
//               PF/ESI Chart
//             </h2>
//             <HiDotsVertical className="ml-auto text-[20px] text-[#0098f1]" />
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Pie data={pfEsiData} options={pieOptions} />
//           </div>
//         </div>
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaIndianRupeeSign className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-semibold text-[20px] text-[#0098f1] ml-2">
//               Pay Details
//             </h2>
//             <HiDotsVertical className="ml-auto mt-0 text-[20px] text-[#0098f1]" />
//           </div>
//           <div className="flex flex-col space-y-4 px-4">
//             {[
//               "Employee PF",
//               "Employer PF",
//               "Total PF",
//               "Employee ESI",
//               "Employer ESI",
//               "Total ESI",
//             ].map((label, index) => (
//               <div key={index} className="flex justify-between items-center">
//                 <p className="text-[16px] text-[#0098f1] font-normal">
//                   {label}
//                 </p>
//                 <p className="flex items-center font-normal text-[16px] text-[#0098f1]">
//                   <FaIndianRupeeSign className="mr-1 font-normal" />
//                   {index === 0
//                     ? "1500.00"
//                     : index === 1
//                     ? "100.00"
//                     : index === 2
//                     ? "1600.00"
//                     : index === 3
//                     ? "1200.00"
//                     : index === 4
//                     ? "1100.00"
//                     : "2300.00"}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Third Row */}
//       <div className="flex flex-col sm:flex-row gap-4">
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartLine className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-semibold text-[20px] text-[#0098f1] ml-2">
//               Employee Deduction
//             </h2>
//             <HiDotsVertical className="ml-auto text-[20px] text-[#0098f1]" />
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Bar data={employeeDeductionData} options={barOptions} />
//           </div>
//         </div>
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartLine className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-semibold text-[20px] text-[#0098f1] ml-2">
//               Employer Deduction
//             </h2>
//             <HiDotsVertical className="ml-auto text-[20px] text-[#0098f1]" />
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Bar data={employerDeductionData} options={barOptions} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PayrollDashboard;







// import React, { useEffect, useState } from "react";
// import { FaIndianRupeeSign, FaChartPie, FaChartLine } from "react-icons/fa6";
// import { HiDotsVertical } from "react-icons/hi";
// import { Pie, Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS, Title, Tooltip, Legend, ArcElement,
//   BarElement, CategoryScale, LinearScale,
// } from "chart.js";
// import { payrollAPI } from "../../../../services/api";

// ChartJS.register(Title, Tooltip, Legend, ArcElement, BarElement, CategoryScale, LinearScale);

// function PayrollDashboard() {
//   const [stats, setStats] = useState({
//     payDetails: { gross: 0, netPay: 0, tds: 0, pt: 0 },
//     pfEsi: { epf: 0, eesi: 0, erPf: 0, erEsi: 0 },
//     employeeDeduction: { pf: 0, pt: 0, esi: 0 },
//     employerDeduction: { pf: 0, esi: 0 },
//   });

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await payrollAPI.getDashboard();
//         setStats(res.data);
//       } catch (e) { console.error(e); }
//     })();
//   }, []);

//   const payDetailsData = {
//     labels: ["Gross", "Net Pay", "TDS", "PT"],
//     datasets: [{
//       data: [stats.payDetails.gross, stats.payDetails.netPay, stats.payDetails.tds, stats.payDetails.pt],
//       backgroundColor: ["#379FFF", "#FF0099", "#FF3AE0", "#0098f1"],
//       borderColor: "#ffffff", borderWidth: 2,
//     }],
//   };
//   const pfEsiData = {
//     labels: ["EPF", "EESI", "ER PF", "ER ESI"],
//     datasets: [{
//       data: [stats.pfEsi.epf, stats.pfEsi.eesi, stats.pfEsi.erPf, stats.pfEsi.erEsi],
//       backgroundColor: ["#FF9F40", "#FFCD56", "#9D50FF", "#FFA800"],
//       borderColor: "#ffffff", borderWidth: 2,
//     }],
//   };
//   const employeeDeductionData = {
//     labels: ["PF", "PT", "ESI"],
//     datasets: [{
//       label: "Deduction (Employee)",
//       data: [stats.employeeDeduction.pf, stats.employeeDeduction.pt, stats.employeeDeduction.esi],
//       backgroundColor: ["#9D50FF", "#0098f1", "#FFA800"],
//       borderColor: "#ffffff", borderWidth: 2, barThickness: 80,
//     }],
//   };
//   const employerDeductionData = {
//     labels: ["PF", "ESI"],
//     datasets: [{
//       label: "Deduction (Employer)",
//       data: [stats.employerDeduction.pf, stats.employerDeduction.esi],
//       backgroundColor: ["#9D50FF", "#FFA800"],
//       borderColor: "#ffffff", borderWidth: 2, barThickness: 80,
//     }],
//   };

//   const pieOptions = {
//     plugins: { legend: { position: "right", labels: { color: "#0098f1" } } },
//     responsive: true, maintainAspectRatio: false,
//   };
//   const barOptions = {
//     plugins: { legend: { labels: { color: "#0098f1" } } },
//     responsive: true, maintainAspectRatio: false,
//     scales: { x: { ticks: { color: "#0098f1" } }, y: { ticks: { color: "#0098f1" } } },
//   };

//   const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });

//   return (
//     <div className="p-4 mt-4 h-auto">
//       <h1 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">Payroll / Dashboard</h1>

//       <div className="flex flex-col sm:flex-row gap-4 mb-8">
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaIndianRupeeSign className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-[20px] text-[#0098f1] ml-2">Pay Details</h2>
//           </div>
//           <div className="flex flex-col space-y-4 px-4 mb-4">
//             {[
//               ["Gross", fmt(stats.payDetails.gross)],
//               ["Net Pay", fmt(stats.payDetails.netPay)],
//               ["TDS", fmt(stats.payDetails.tds)],
//               ["PT", fmt(stats.payDetails.pt)],
//             ].map(([l, v]) => (
//               <div key={l} className="flex justify-between items-center">
//                 <p className="text-[16px] text-[#0098f1]">{l}</p>
//                 <p className="flex items-center text-[16px] text-[#0098f1]">
//                   <FaIndianRupeeSign className="mr-1" />{v}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartPie className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-[20px] text-[#0098f1] ml-2">Pay Chart</h2>
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Pie data={payDetailsData} options={pieOptions} />
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-col sm:flex-row gap-4 mb-8">
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[460px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartPie className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-[20px] text-[#0098f1] ml-2">PF/ESI Chart</h2>
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Pie data={pfEsiData} options={pieOptions} />
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-col sm:flex-row gap-4">
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartLine className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-[20px] text-[#0098f1] ml-2">Employee Deduction</h2>
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Bar data={employeeDeductionData} options={barOptions} />
//           </div>
//         </div>
//         <div className="bg-white shadow-lg rounded-lg w-full sm:w-[450px] h-[450px] p-4">
//           <div className="flex items-center border-b-2 border-[#0098f1] pb-2 mb-4">
//             <FaChartLine className="h-[20px] w-[40px] text-[#0098f1]" />
//             <h2 className="text-[20px] text-[#0098f1] ml-2">Employer Deduction</h2>
//           </div>
//           <div className="flex justify-center items-center h-[350px]">
//             <Bar data={employerDeductionData} options={barOptions} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PayrollDashboard;


import React, { useEffect, useState, useMemo } from "react";
import {
  FiRefreshCw, FiPieChart, FiBarChart2,
  FiTrendingUp, FiCreditCard, FiBriefcase
} from "react-icons/fi";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, Title, Tooltip, Legend, ArcElement,
  BarElement, CategoryScale, LinearScale,
} from "chart.js";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../../services/api";
import { useTheme } from "../../../../context/ThemeContext";

ChartJS.register(Title, Tooltip, Legend, ArcElement, BarElement, CategoryScale, LinearScale);

const chartTextColor = "#64748b"; // slate-500
const chartGridColor = "#f1f5f9"; // slate-100

// ─── Reusable Card Wrapper (theme-aware icon tile) ───
const DashboardCard = ({ title, icon: Icon, children, className = "" }) => (
  <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col ${className}`}>
    <div className="flex items-center gap-3 p-5 border-b border-slate-100">
      <div className="w-9 h-9 rounded-lg bg-primary-soft text-primary flex items-center justify-center flex-shrink-0">
        <Icon size={16} />
      </div>
      <h2 className="text-[15px] font-bold text-slate-900">{title}</h2>
    </div>
    <div className="p-5 flex-1">
      {children}
    </div>
  </div>
);

function PayrollDashboard() {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [stats, setStats] = useState({
    payDetails: { gross: 0, netPay: 0, tds: 0, pt: 0 },
    pfEsi: { epf: 0, eesi: 0, erPf: 0, erEsi: 0 },
    employeeDeduction: { pf: 0, pt: 0, esi: 0 },
    employerDeduction: { pf: 0, esi: 0 },
  });
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await payrollAPI.getDashboard();
      setStats(res.data);
    } catch (e) {
      console.error(e);
      toast.error("Failed to load payroll dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });

  // ─── Chart Data (memoized; re-builds when stats or theme changes) ───
  // `primaryHex` replaces the original hardcoded "#0098F1" slice.
  // All other colors are semantic and stay fixed:
  //   emerald  = net pay / positive
  //   purple   = TDS
  //   amber    = PT / ESI
  //   rose/orange/sky/indigo = PF-ESI category colors
  const payDetailsData = useMemo(() => ({
    labels: ["Gross", "Net Pay", "TDS", "PT"],
    datasets: [{
      data: [stats.payDetails.gross, stats.payDetails.netPay, stats.payDetails.tds, stats.payDetails.pt],
      backgroundColor: [primaryHex, "#10B981", "#8B5CF6", "#F59E0B"],
      hoverOffset: 4,
    }],
  }), [stats.payDetails, primaryHex]);

  const pfEsiData = useMemo(() => ({
    labels: ["EPF", "EESI", "ER PF", "ER ESI"],
    datasets: [{
      data: [stats.pfEsi.epf, stats.pfEsi.eesi, stats.pfEsi.erPf, stats.pfEsi.erEsi],
      backgroundColor: ["#F43F5E", "#F97316", "#0EA5E9", "#6366F1"],
      hoverOffset: 4,
    }],
  }), [stats.pfEsi]);

  const employeeDeductionData = useMemo(() => ({
    labels: ["PF", "PT", "ESI"],
    datasets: [{
      label: "Employee Deduction",
      data: [stats.employeeDeduction.pf, stats.employeeDeduction.pt, stats.employeeDeduction.esi],
      backgroundColor: ["#8B5CF6", primaryHex, "#F59E0B"],
      borderRadius: 6,
      barThickness: 40,
    }],
  }), [stats.employeeDeduction, primaryHex]);

  const employerDeductionData = useMemo(() => ({
    labels: ["PF", "ESI"],
    datasets: [{
      label: "Employer Deduction",
      data: [stats.employerDeduction.pf, stats.employerDeduction.esi],
      backgroundColor: ["#8B5CF6", "#F59E0B"],
      borderRadius: 6,
      barThickness: 40,
    }],
  }), [stats.employerDeduction]);

  // ─── Chart Options (stable — no theme deps) ───
  const pieOptions = useMemo(() => ({
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: { size: 11 },
          boxWidth: 10,
          boxHeight: 10,
          usePointStyle: true,
          pointStyle: "circle",
          color: chartTextColor,
          padding: 20,
        },
      },
    },
    elements: { arc: { borderWidth: 0 } },
  }), []);

  const barOptions = useMemo(() => ({
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: chartTextColor, font: { size: 11, weight: "bold" } },
        border: { display: false },
      },
      y: {
        grid: { color: chartGridColor },
        ticks: { color: chartTextColor, font: { size: 11 } },
        border: { display: false },
      },
    },
  }), []);

  if (loading) {
    return (
      <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto space-y-6">
        <div className="h-8 w-64 bg-slate-200 rounded animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-28 bg-white border border-slate-200 rounded-2xl animate-pulse" />)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-80 bg-white border border-slate-200 rounded-2xl animate-pulse" />
          <div className="h-80 bg-white border border-slate-200 rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  // Gross salary takes the theme color; other KPIs stay semantic.
  const kpis = [
    { label: "Gross Salary",        value: stats.payDetails.gross,  icon: FaIndianRupeeSign, color: "text-primary",        bg: "bg-primary-soft" },
    { label: "Net Pay",             value: stats.payDetails.netPay, icon: FiTrendingUp,      color: "text-emerald-600",    bg: "bg-emerald-50" },
    { label: "Total TDS",           value: stats.payDetails.tds,    icon: FiCreditCard,      color: "text-purple-600",     bg: "bg-purple-50" },
    { label: "Professional Tax",    value: stats.payDetails.pt,     icon: FiBriefcase,       color: "text-amber-600",      bg: "bg-amber-50" },
  ];

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto pb-20">

      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Payroll · Dashboard
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Payroll Overview</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            A quick summary of salary breakdowns and deductions.
          </p>
        </div>
        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 hover:text-primary hover:border-primary px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm disabled:opacity-50"
        >
          <FiRefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      <div className="space-y-6">

        {/* ─── KPI Row ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center justify-between hover:shadow-md transition-shadow">
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{k.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2 flex items-center gap-1">
                  <FaIndianRupeeSign size={16} className="text-slate-400" />
                  {fmt(k.value)}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${k.bg} ${k.color} flex items-center justify-center`}>
                <k.icon size={22} />
              </div>
            </div>
          ))}
        </div>

        {/* ─── Charts Row 1 (Pies) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DashboardCard title="Pay Details Breakdown" icon={FiPieChart}>
            <div className="h-[280px]">
              <Pie data={payDetailsData} options={pieOptions} />
            </div>
          </DashboardCard>

          <DashboardCard title="PF / ESI Contributions" icon={FiPieChart}>
            <div className="h-[280px]">
              <Pie data={pfEsiData} options={pieOptions} />
            </div>
          </DashboardCard>
        </div>

        {/* ─── Charts Row 2 (Bars) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DashboardCard title="Employee Deductions" icon={FiBarChart2}>
            <div className="h-[280px]">
              <Bar data={employeeDeductionData} options={barOptions} />
            </div>
          </DashboardCard>

          <DashboardCard title="Employer Deductions" icon={FiBarChart2}>
            <div className="h-[280px]">
              <Bar data={employerDeductionData} options={barOptions} />
            </div>
          </DashboardCard>
        </div>

      </div>
    </div>
  );
}

export default PayrollDashboard;