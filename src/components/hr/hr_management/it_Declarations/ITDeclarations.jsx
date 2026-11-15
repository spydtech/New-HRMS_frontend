// import React, { useState } from "react";
// import Select from "react-select";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";

// const employees = [
//   "Kate Cross (SDT006)",
//   "Jane Smith (SDT007)",
//   "Michael Johnson (SDT008)",
//   "Emily Davis (SDT009)",
//   "Chris Lee (SDT010)",
// ];

// const employeeOptions = employees.map((employee) => ({
//   value: employee,
//   label: employee,
// }));
// const statusOptions = [
//   { value: "accept", label: "Accept" },
//   { value: "reject", label: "Reject" },
//   { value: "pending", label: "Pending" },
// ];

// const financialYears = ["2022-2023", "2023-2024", "2024-2025"];
// const declarationOptions = [
//   { label: "HRA Exemption", section: "10(13A)", maxLimit: "60000" },
//   { label: "80C Investments", section: "80C", maxLimit: "150000" },
//   { label: "Medical Insurance", section: "80D", maxLimit: "25000" },
// ];

// function ITDeclarations() {
//   const [selectedEmployee, setSelectedEmployee] = useState(null);
//   const [view, setView] = useState("detailed");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
//   const [declarations, setDeclarations] = useState([]);
//   const [pendingCount, setPendingCount] = useState(0);
//   const [unverifiedCount, setUnverifiedCount] = useState(0);
//   const [totalCount, setTotalCount] = useState(0);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [filter, setFilter] = useState("all");
//   const [formData, setFormData] = useState({
//     financialYear: "",
//     declarationName: "",
//     section: "",
//     maxLimit: "",
//     amount: "",
//     verified: false,
//     status: "",
//   });

//   const [requestFormData, setRequestFormData] = useState({
//     employee: null,
//   });
//   const handleStatusChange = (selectedOption) => {
//     setFormData({ ...formData, status: selectedOption.value });
//   };
//   const handleEmployeeChange = (selectedOption) => {
//     setSelectedEmployee(selectedOption);
//   };

//   const handleToggleView = (viewType) => {
//     setView(viewType);
//   };

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value,
//     });
//   };

//   const handleRequestInputChange = (selectedOption) => {
//     setRequestFormData({ employee: selectedOption });
//   };

//   const handleDeclarationChange = (selectedOption) => {
//     const selectedDeclaration = declarationOptions.find(
//       (option) => option.label === selectedOption.value
//     );
//     setFormData({
//       ...formData,
//       declarationName: selectedOption.value,
//       section: selectedDeclaration.section,
//       maxLimit: selectedDeclaration.maxLimit,
//     });
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     const newDeclaration = {
//       ...formData,
//       employeeName: selectedEmployee.label,
//     };

//     setDeclarations([...declarations, newDeclaration]);

//     // Update counts
//     setTotalCount(totalCount + 1);
//     if (newDeclaration.status === "pending") {
//       setPendingCount(pendingCount + 1);
//     }
//     if (!newDeclaration.verified) {
//       setUnverifiedCount(unverifiedCount + 1);
//     }

//     setIsModalOpen(false);
//     setFormData({
//       financialYear: "",
//       declarationName: "",
//       section: "",
//       maxLimit: "",
//       amount: "",
//       verified: false,
//       status: "",
//     });
//     setShowSuccess(true);
//     setTimeout(() => {
//       setShowSuccess(false);
//     }, 2000);
//   };
//   const handleRequestSubmit = (e) => {
//     e.preventDefault();
//     // Handle sending request logic here
//     setIsRequestModalOpen(false);
//     setRequestFormData({
//       employee: null,
//     });
//   };

//   const filterDeclarations = () => {
//     switch (filter) {
//       case "employee":
//         return declarations.filter(
//           (declaration) => declaration.employeeName === selectedEmployee?.label
//         );
//       case "total":
//         return declarations;
//       case "unverified":
//         return declarations.filter((declaration) => !declaration.verified);
//       case "pending":
//         return declarations.filter(
//           (declaration) => declaration.status === "pending"
//         );
//       default:
//         return declarations;
//     }
//   };

//   const filteredDeclarations = filterDeclarations();

//   return (
//     <>
//       <div id="main" className="min-h-screen p-4 mt-4">
//         <div className=" mb-4 ">
//           <p className="text-[#0098F1] text-sm lg:text-lg font-bold mb-4">
//             Hr Management / Employee / IT Declarations
//           </p>
//         </div>

//         <div className="flex  lg:flex-row  flex-col lg:gap-1 gap-y-2 justify-between items-center pt-10 text-white mx-2">
//           <div
//             className="bg-[#0098f1] text-wrap rounded-md text-[16px] w-[220px] h-[130px] flex justify-center items-center flex-col cursor-pointer"
//             onClick={() => setFilter("employee")}
//           >
//             <span>{selectedEmployee ? 1 : 0}</span>
//             <span>Employee with Declarations</span>
//           </div>
//           <div
//             className="bg-[#0098f1] rounded-md text-[16px] w-[220px] h-[130px] flex justify-center items-center flex-col cursor-pointer"
//             onClick={() => setFilter("total")}
//           >
//             <span>{totalCount}</span>
//             <span>Total Declarations</span>
//           </div>
//           <div
//             className="bg-[#0098f1] rounded-md text-[16px] w-[220px] h-[130px] flex justify-center items-center flex-col cursor-pointer"
//             onClick={() => setFilter("unverified")}
//           >
//             <span>{unverifiedCount}</span>
//             <span>Unverified Declarations</span>
//           </div>
//           <div
//             className="bg-[#0098f1] rounded-md text-[16px] w-[220px] h-[130px] flex justify-center items-center flex-col cursor-pointer"
//             onClick={() => setFilter("pending")}
//           >
//             <span>{pendingCount}</span>
//             <span>Pending Approval</span>
//           </div>
//         </div>

//         <div className="mx-3">
//           <div className="flex flex-col md:flex-row justify-center items-center h-auto md:h-44">
//             <label className="block text-lg font-medium mb-2 md:mb-0">
//               Employee Name:
//             </label>
//             <div className="ml-0 md:ml-2 w-full md:w-96">
//               <Select
//                 options={employeeOptions}
//                 classNamePrefix="select"
//                 placeholder="Select an employee"
//                 onChange={handleEmployeeChange}
//                 className="border-[1px] border-blue-[#0098f1] rounded"
//               />
//             </div>
//             {selectedEmployee && (
//               <div className="mt-4 pl-1 md:mt-0 flex flex-col md:flex-row md:space-x-4">
//                 <button
//                   className="px-4 py-2 bg-[#0098f1] text-white rounded"
//                   onClick={() => setIsModalOpen(true)}
//                 >
//                   Add IT Returns
//                 </button>
//                 <button
//                   className="mt-2 md:mt-0 md:ml-2 px-4 py-2 bg-white border border-[#0098f1] text-[#0098f1] rounded"
//                   onClick={() => setIsRequestModalOpen(true)}
//                 >
//                   Request IT Returns
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="flex lg:pt-0 pt-6  sm:flex-row flex-col">
//           <div
//             className={`lg:w-72 w-60 px-4 text-center cursor-pointer ${
//               view === "detailed" ? "font-bold" : ""
//             }`}
//             onClick={() => handleToggleView("detailed")}
//           >
//             <span className="mb-10">IT Declarations (Detailed)</span>
//             <hr
//               className={`border-2 ${
//                 view === "detailed" ? "border-[#0098f1]" : "border-transparent"
//               }`}
//             />
//           </div>
//           <div
//             className={`lg:w-72 w-60 px-4 text-center cursor-pointer ${
//               view === "sectionwise" ? "font-bold" : ""
//             }`}
//             onClick={() => handleToggleView("sectionwise")}
//           >
//             <span className="mb-10">IT Declarations (Section Wise)</span>
//             <hr
//               className={`border-2 ${
//                 view === "sectionwise"
//                   ? "border-[#0098f1]"
//                   : "border-transparent"
//               }`}
//             />
//           </div>
//         </div>

//         {view === "detailed" && (
//           <div className=" mt-5 overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#0098f1] pt-10 mx-4">
//             <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//               <thead>
//                 <tr className="bg-[#0098f1] text-white border border-[#0098f1]">
//                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">Financial Year</th>
//                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">Employee Name</th>
//                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">Declaration Name</th>
//                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">Section</th>
//                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">Max Limit</th>
//                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">Amount</th>
//                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">Verified</th>
//                   <th className="py-3 px-4 text-center text-sm font-medium text-nowrap">Status</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredDeclarations.map((declaration, index) => (
//                   <tr key={index} className="border text-center bg-white border-[#0098f1]">
//                     <td className="py-2 px-4 border-r border-[#0098f1] ">
//                       {declaration.financialYear}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] ">
//                       {declaration.employeeName}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] ">
//                       {declaration.declarationName}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] ">
//                       {declaration.section}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] ">
//                       {declaration.maxLimit}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] ">
//                       {declaration.amount}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1] ">
//                       {declaration.verified ? "Yes" : "No"}
//                     </td>
//                     <td className="py-2 px-4  ">
//                       {declaration.status}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {view === "sectionwise" && (
//           <div className="mt-5 overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#0098f1] pt-10 mx-4">
//             <table className="min-w-full  w-screen overflow-x-scroll  text-nowrap">
//               <thead>
//                 <tr className="bg-[#0098f1] text-white border border-[#0098f1] text-center">
//                   <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">Financial Year</th>
//                   <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">Employee Name</th>

//                   <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">Section</th>
//                   <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">Max Limit</th>
//                   <th className="py-3 px-4 text-sm font-medium text-nowrap">Amount</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredDeclarations.map((declaration, index) => (
//                   <tr key={index} className="border text-center bg-white border-[#0098f1]">
//                     <td className="py-2 px-4 border-r border-[#0098f1]">
//                       {declaration.financialYear}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1]">
//                       {declaration.employeeName}
//                     </td>
//                     <td className="py-2 px-4 border-r border-[#0098f1]">
//                       {declaration.section}
//                     </td>

//                     <td className="py-2 px-4 border-r border-[#0098f1]">
//                       {declaration.maxLimit}
//                     </td>

//                     <td className="py-2 px-4 ">
//                       {declaration.amount}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {isModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//             <div className="bg-white w-[300px] lg:w-[600px] h-96 overflow-y-scroll p-6 rounded-md">
//               <h2 className="text-xl mb-4 text-[#0098f1]">Add IT Declaration</h2>
//               <form onSubmit={handleFormSubmit}>
//                 <div className="mb-4">
//                   <label
//                     className="block text-sm text-[#0098F1] font-medium mb-1"
//                     htmlFor="employeeName"
//                   >
//                     Employee Name
//                   </label>
//                   <input
//                     type="text"
//                     id="employeeName"
//                     name="employeeName"
//                     value={selectedEmployee.label}
//                     readOnly
//                     className="w-full border rounded px-2 py-1 bg-gray-100"
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-sm text-[#0098F1] font-medium mb-1"
//                     htmlFor="financialYear"
//                   >
//                     Financial Year
//                   </label>
//                   <select
//                     id="financialYear"
//                     name="financialYear"
//                     value={formData.financialYear}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 py-1"
//                   >
//                     <option value="">Select Financial Year</option>
//                     {financialYears.map((year) => (
//                       <option key={year} value={year}>
//                         {year}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-sm text-[#0098F1] font-medium mb-1"
//                     htmlFor="declarationName"
//                   >
//                     Declaration Name
//                   </label>
//                   <select
//                     id="declarationName"
//                     name="declarationName"
//                     value={formData.declarationName}
//                     onChange={(e) =>
//                       handleDeclarationChange({ value: e.target.value })
//                     }
//                     className="w-full border rounded px-2 py-1"
//                   >
//                     <option value="">Select Declaration Name</option>
//                     {declarationOptions.map((option) => (
//                       <option key={option.label} value={option.label}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-sm text-[#0098F1] font-medium mb-1"
//                     htmlFor="section"
//                   >
//                     Section
//                   </label>
//                   <input
//                     type="text"
//                     id="section"
//                     name="section"
//                     value={formData.section}
//                     readOnly
//                     className="w-full border rounded px-2 py-1 bg-gray-100"
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-sm text-[#0098F1] font-medium mb-1"
//                     htmlFor="maxLimit"
//                   >
//                     Max Limit
//                   </label>
//                   <input
//                     type="text"
//                     id="maxLimit"
//                     name="maxLimit"
//                     value={formData.maxLimit}
//                     readOnly
//                     className="w-full border rounded px-2 py-1 bg-gray-100"
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label
//                     className="block text-sm text-[#0098F1] font-medium mb-1"
//                     htmlFor="amount"
//                   >
//                     Amount
//                   </label>
//                   <input
//                     type="text"
//                     id="amount"
//                     name="amount"
//                     value={formData.amount}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 py-1"
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label className="block text-sm text-[#0098F1] font-medium mb-1">
//                     Verified
//                   </label>
//                   <div className="flex space-x-4">
//                     <button
//                       type="button"
//                       className={`px-4 py-2 rounded ${
//                         formData.verified
//                           ? "bg-[#0098f1] text-white"
//                           : "bg-gray-200"
//                       }`}
//                       onClick={() =>
//                         setFormData({ ...formData, verified: true })
//                       }
//                     >
//                       Yes
//                     </button>
//                     <button
//                       type="button"
//                       className={`px-4 py-2 rounded ${
//                         !formData.verified
//                           ? "bg-[#0098f1] text-white"
//                           : "bg-gray-200"
//                       }`}
//                       onClick={() =>
//                         setFormData({ ...formData, verified: false })
//                       }
//                     >
//                       No
//                     </button>
//                   </div>
//                 </div>

//                 <div className="mb-4">
//                   <label className="block text-sm text-[#0098F1] font-medium mb-2">
//                     Status
//                   </label>
//                   <Select
//                     options={statusOptions}
//                     value={statusOptions.find(
//                       (option) => option.value === formData.status
//                     )}
//                     onChange={handleStatusChange}
//                     className="border rounded"
//                     classNamePrefix="select"
//                   />
//                 </div>
//                 <div className="flex justify-end">
//                   <button
//                     type="button"
//                     className="px-4 py-2 bg-white border border-[#0098f1] text-[#0098f1] rounded mr-2"
//                     onClick={() => setIsModalOpen(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-4 py-2 bg-[#0098f1] text-white rounded"
//                   >
//                     Submit
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}

//         {isRequestModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//             <div className="bg-white w-[300px] lg:w-[600px] p-6 rounded-md">
//               <h2 className="text-xl mb-4 text-[#0098f1]">Request IT Return</h2>
//               <form onSubmit={handleRequestSubmit}>
//                 <div className="mb-4">
//                   <label
//                     className="block text-sm font-medium mb-1"
//                     htmlFor="requestEmployee"
//                   >
//                     Employee
//                   </label>
//                   <Select
//                     options={employeeOptions}
//                     classNamePrefix="select"
//                     placeholder="Select an employee"
//                     onChange={handleRequestInputChange}
//                     className="border-[1px] border-blue-[#0098f1] rounded"
//                   />
//                 </div>
//                 <div className="flex justify-end">
//                   <button
//                     type="button"
//                     className="px-4 py-2 bg-white border border-[#0098f1] text-[#0098f1] rounded mr-2"
//                     onClick={() => setIsRequestModalOpen(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-4 py-2 bg-[#0098f1] text-white rounded"
//                   >
//                     Send Request
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//         {showSuccess && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-sky-500 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>
//             Batch Added Successfully
//             </p>
//           </div>
//         </div>
//       )}
//       </div>
//     </>
//   );
// }

// export default ITDeclarations;




import React, { useCallback, useEffect, useState, useMemo } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import { 
  FiUser, FiFileText, FiClock, FiAlertCircle, 
  FiPlus, FiMail, FiCheckCircle, FiX
} from "react-icons/fi";
import { itDeclarationsAPI, usersAPI } from "../../../../services/api";
import { useTheme } from "../../../../context/ThemeContext";

const statusOptions = [
  { value: "accept", label: "Accept" },
  { value: "reject", label: "Reject" },
  { value: "pending", label: "Pending" },
];

const financialYears = ["2022-2023", "2023-2024", "2024-2025"];

const declarationOptions = [
  { label: "HRA Exemption", section: "10(13A)", maxLimit: "60000" },
  { label: "80C Investments", section: "80C", maxLimit: "150000" },
  { label: "Medical Insurance", section: "80D", maxLimit: "25000" },
];

const EMPTY_FORM = {
  financialYear: "",
  declarationName: "",
  section: "",
  maxLimit: "",
  amount: "",
  verified: false,
  status: "",
};

const errMsg = (err) =>
  err?.response?.data?.detail ||
  err?.response?.data?.message ||
  err?.message ||
  "Something went wrong";

const toOptions = (users) =>
  (users || []).map((u) => ({
    value: u.id ?? u._id,
    label: `${u.name || u.employee_name || ""} (${u.employee_id || u.employeeId || ""})`,
    raw: u,
  }));

function ITDeclarations() {
  const { theme, themes } = useTheme();
  const primary = themes[theme]?.primary || "#0098F1";

  const [employeeOptions, setEmployeeOptions] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [view, setView] = useState("detailed");
  const [filter, setFilter] = useState("all");
  const [declarations, setDeclarations] = useState([]);
  const [stats, setStats] = useState({
    employee_count: 0,
    total_count: 0,
    unverified_count: 0,
    pending_count: 0,
  });

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [requestFormData, setRequestFormData] = useState({
    employee: null,
    financialYear: "",
    message: "",
  });

  // Dynamic react-select styles
  const selectStyles = useMemo(
    () => ({
      control: (base, state) => ({
        ...base,
        backgroundColor: "#f8fafc",
        borderColor: state.isFocused ? primary : "#e2e8f0",
        boxShadow: state.isFocused ? `0 0 0 2px ${primary}33` : "none",
        borderRadius: "0.5rem",
        minHeight: "42px",
        "&:hover": { borderColor: state.isFocused ? primary : "#cbd5e1" },
      }),
      menu: (base) => ({
        ...base,
        borderRadius: "0.5rem",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e2e8f0",
        overflow: "hidden",
      }),
      option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected ? primary : state.isFocused ? "#f1f5f9" : "white",
        color: state.isSelected ? "white" : "#334155",
        "&:active": { backgroundColor: "#e2e8f0" },
      }),
    }),
    [primary]
  );

  useEffect(() => {
    (async () => {
      try {
        const { data } = await usersAPI.list();
        setEmployeeOptions(toOptions(data));
      } catch (e) {
        setError(errMsg(e));
      }
    })();
  }, []);

  const buildQuery = useCallback(() => {
    const params = {};
    if (filter === "employee" && selectedEmployee) {
      params.user_id = selectedEmployee.value;
      params.filter = "all";
    } else if (filter === "unverified") {
      params.filter = "unverified";
    } else if (filter === "pending") {
      params.filter = "pending";
    } else {
      params.filter = "all";
    }
    return params;
  }, [filter, selectedEmployee]);

  const loadDeclarations = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await itDeclarationsAPI.list(buildQuery());
      setDeclarations(data);
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setLoading(false);
    }
  }, [buildQuery]);

  const loadStats = useCallback(async () => {
    try {
      const { data } = await itDeclarationsAPI.stats();
      setStats(data);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    loadDeclarations();
  }, [loadDeclarations]);

  useEffect(() => {
    loadStats();
  }, [loadStats, declarations.length]);

  const handleEmployeeChange = (opt) => {
    setSelectedEmployee(opt);
    setFilter("employee");
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleDeclarationChange = (selectedOption) => {
    const meta = declarationOptions.find((o) => o.label === selectedOption.value);
    if (!meta) return;
    setFormData((prev) => ({
      ...prev,
      declarationName: meta.label,
      section: meta.section,
      maxLimit: meta.maxLimit,
    }));
  };

  const handleStatusChange = (opt) =>
    setFormData((prev) => ({ ...prev, status: opt?.value || "" }));

  const handleRequestInputChange = (opt) =>
    setRequestFormData((prev) => ({ ...prev, employee: opt }));

  const handleCardClick = (which) => {
    setFilter(which);
    if (which !== "employee") setSelectedEmployee(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEmployee) return setError("Select an employee first");
    
    setSubmitting(true);
    setError("");
    try {
      await itDeclarationsAPI.create({
        user_id: selectedEmployee.value,
        financial_year: formData.financialYear,
        declaration_name: formData.declarationName,
        amount: Number(formData.amount),
        verified: formData.verified,
        status: formData.status || "pending",
      });
      setIsModalOpen(false);
      setFormData(EMPTY_FORM);
      toast.success("IT Declaration added successfully!");
      await Promise.all([loadDeclarations(), loadStats()]);
    } catch (e) {
      setError(errMsg(e));
      toast.error(errMsg(e));
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!requestFormData.employee) return setError("Select an employee first");
    
    setSubmitting(true);
    setError("");
    try {
      await itDeclarationsAPI.requestReturn({
        user_id: requestFormData.employee.value,
        financial_year: requestFormData.financialYear || null,
        message: requestFormData.message || null,
      });
      setIsRequestModalOpen(false);
      setRequestFormData({ employee: null, financialYear: "", message: "" });
      toast.success("Request sent successfully!");
    } catch (e) {
      setError(errMsg(e));
      toast.error(errMsg(e));
    } finally {
      setSubmitting(false);
    }
  };

  const employeeNameFor = (d) =>
    d.employee_name && d.employee_code
      ? `${d.employee_name} (${d.employee_code})`
      : d.employee_name || `User #${d.user_id}`;

  // KPI Cards Data
  const kpis = [
    { label: "Employees with Declarations", value: stats.employee_count, icon: FiUser, color: "bg-blue-50 text-blue-600", filter: "employee" },
    { label: "Total Declarations", value: stats.total_count, icon: FiFileText, color: "bg-emerald-50 text-emerald-600", filter: "all" },
    { label: "Unverified", value: stats.unverified_count, icon: FiAlertCircle, color: "bg-amber-50 text-amber-600", filter: "unverified" },
    { label: "Pending Approval", value: stats.pending_count, icon: FiClock, color: "bg-rose-50 text-rose-600", filter: "pending" },
  ];

  return (
    <>
      <div id="main" className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto pb-20 app-bg-tint rounded-2xl">
        
        {/* ─── Page Header ─── */}
        <div className="mb-6">
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Management
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">IT Declarations</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage investment declarations and tax return requests.
          </p>
        </div>

        {/* ─── KPI Cards ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              onClick={() => handleCardClick(kpi.filter)}
              className={`bg-white rounded-2xl border p-5 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 flex items-center justify-between ${
                filter === kpi.filter ? "border-[var(--primary)] shadow-sm ring-1 ring-[var(--primary)]" : "border-slate-200 shadow-sm"
              }`}
            >
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{kpi.label}</p>
                <p className="text-3xl font-black text-slate-900 mt-1">{kpi.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${kpi.color}`}>
                <kpi.icon size={22} />
              </div>
            </div>
          ))}
        </div>

        {/* ─── Toolbar (Filter & Actions) ─── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <label className="text-sm font-semibold text-slate-700 whitespace-nowrap">
              Employee:
            </label>
            <div className="w-full md:w-80">
              <Select
                options={employeeOptions}
                styles={selectStyles}
                placeholder="Search employee..."
                onChange={handleEmployeeChange}
                value={selectedEmployee}
                isClearable
              />
            </div>
          </div>

          <div className="flex gap-2 w-full md:w-auto justify-end">
            <button
              onClick={() => setIsModalOpen(true)}
              disabled={!selectedEmployee}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-brand-gradient text-white shadow-md shadow-[var(--primary-rgb)]/30 disabled:opacity-50 transition-all"
            >
              <FiPlus size={16} /> Add Declaration
            </button>
            <button
              onClick={() => setIsRequestModalOpen(true)}
              disabled={!selectedEmployee}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:text-[var(--primary)] hover:border-[var(--primary)] disabled:opacity-50 transition-colors shadow-sm"
            >
              <FiMail size={16} /> Request Returns
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 flex items-center gap-2">
            <FiAlertCircle /> {error}
          </div>
        )}

        {/* ─── View Tabs ─── */}
        <div className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto inline-flex mb-4">
          <button
            onClick={() => setView("detailed")}
            className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
              view === "detailed" ? "bg-white text-[var(--primary)] shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Detailed View
          </button>
          <button
            onClick={() => setView("sectionwise")}
            className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
              view === "sectionwise" ? "bg-white text-[var(--primary)] shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Section Wise
          </button>
        </div>

        {/* ─── Data Tables ─── */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary)] mb-4"></div>
            <p className="text-sm font-medium">Loading declarations...</p>
          </div>
        ) : view === "detailed" ? (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    {["Financial Year", "Employee Name", "Declaration Name", "Section", "Max Limit", "Amount", "Verified", "Status"].map((h) => (
                      <th key={h} className="py-3 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {declarations.length === 0 ? (
                    <tr><td colSpan={8} className="py-10 text-center text-slate-500">No declarations found.</td></tr>
                  ) : (
                    declarations.map((d, index) => (
                      <tr key={d.id ?? index} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-5 font-semibold text-slate-800">{d.financial_year}</td>
                        <td className="py-3 px-5 text-slate-600">{employeeNameFor(d)}</td>
                        <td className="py-3 px-5 text-slate-600">{d.declaration_name}</td>
                        <td className="py-3 px-5 text-slate-600">
                          <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-xs font-semibold">{d.section}</span>
                        </td>
                        <td className="py-3 px-5 text-slate-600">₹{Number(d.max_limit).toLocaleString()}</td>
                        <td className="py-3 px-5 font-semibold text-slate-800">₹{Number(d.amount).toLocaleString()}</td>
                        <td className="py-3 px-5">
                          {d.verified ? (
                            <span className="text-emerald-600 font-bold flex items-center gap-1"><FiCheckCircle size={14}/> Yes</span>
                          ) : (
                            <span className="text-slate-400 font-medium">No</span>
                          )}
                        </td>
                        <td className="py-3 px-5">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                            d.status === "accept" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                            d.status === "reject" ? "bg-rose-50 text-rose-700 border-rose-200" : 
                            "bg-amber-50 text-amber-700 border-amber-200"
                          }`}>
                            {d.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    {["Financial Year", "Employee Name", "Section", "Max Limit", "Amount"].map((h) => (
                      <th key={h} className="py-3 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {declarations.length === 0 ? (
                    <tr><td colSpan={5} className="py-10 text-center text-slate-500">No declarations found.</td></tr>
                  ) : (
                    declarations.map((d, index) => (
                      <tr key={d.id ?? index} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-5 font-semibold text-slate-800">{d.financial_year}</td>
                        <td className="py-3 px-5 text-slate-600">{employeeNameFor(d)}</td>
                        <td className="py-3 px-5 text-slate-600">
                           <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-xs font-semibold">{d.section}</span>
                        </td>
                        <td className="py-3 px-5 text-slate-600">₹{Number(d.max_limit).toLocaleString()}</td>
                        <td className="py-3 px-5 font-semibold text-slate-800">₹{Number(d.amount).toLocaleString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── Add Declaration Modal ─── */}
        {isModalOpen && selectedEmployee && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FiFileText className="text-brand" /> Add IT Declaration
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:bg-slate-200 p-1.5 rounded-lg transition-colors">
                  <FiX size={18} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Employee Name</label>
                  <input type="text" value={selectedEmployee.label} readOnly className="w-full h-10 px-3 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 cursor-not-allowed" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Financial Year</label>
                  <select name="financialYear" value={formData.financialYear} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] outline-none text-sm" required>
                    <option value="">Select Financial Year</option>
                    {financialYears.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Declaration Name</label>
                  <select name="declarationName" value={formData.declarationName} onChange={(e) => handleDeclarationChange({ value: e.target.value })} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] outline-none text-sm" required>
                    <option value="">Select Declaration</option>
                    {declarationOptions.map((o) => <option key={o.label} value={o.label}>{o.label}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Section</label>
                    <input type="text" value={formData.section} readOnly className="w-full h-10 px-3 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Max Limit</label>
                    <input type="text" value={formData.maxLimit} readOnly className="w-full h-10 px-3 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 cursor-not-allowed" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Amount</label>
                  <input type="number" name="amount" min="0" value={formData.amount} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] outline-none text-sm" required />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Verified Status</label>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setFormData(p => ({...p, verified: true}))} className={`flex-1 py-2 rounded-lg text-sm font-semibold border-2 transition-all ${formData.verified ? "border-[var(--primary)] bg-brand-gradient-soft text-brand" : "border-slate-200 text-slate-500"}`}>Yes</button>
                    <button type="button" onClick={() => setFormData(p => ({...p, verified: false}))} className={`flex-1 py-2 rounded-lg text-sm font-semibold border-2 transition-all ${!formData.verified ? "border-slate-400 bg-slate-100 text-slate-700" : "border-slate-200 text-slate-500"}`}>No</button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <Select
                    options={statusOptions}
                    value={statusOptions.find((o) => o.value === formData.status) || null}
                    onChange={handleStatusChange}
                    styles={selectStyles}
                    placeholder="Select Status"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
                <button type="button" onClick={() => setIsModalOpen(false)} disabled={submitting} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors">Cancel</button>
                <button type="button" onClick={handleFormSubmit} disabled={submitting} className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-brand-gradient shadow-md shadow-[var(--primary-rgb)]/30">
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ─── Request IT Return Modal ─── */}
        {isRequestModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FiMail className="text-brand" /> Request IT Return
                </h2>
                <button onClick={() => setIsRequestModalOpen(false)} className="text-slate-400 hover:bg-slate-200 p-1.5 rounded-lg transition-colors">
                  <FiX size={18} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Employee</label>
                  <Select
                    options={employeeOptions}
                    styles={selectStyles}
                    placeholder="Select an employee"
                    onChange={handleRequestInputChange}
                    value={requestFormData.employee}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Financial Year (Optional)</label>
                  <select value={requestFormData.financialYear} onChange={(e) => setRequestFormData(p => ({...p, financialYear: e.target.value}))} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] outline-none text-sm">
                    <option value="">—</option>
                    {financialYears.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message (Optional)</label>
                  <textarea value={requestFormData.message} onChange={(e) => setRequestFormData(p => ({...p, message: e.target.value}))} rows={3} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] outline-none text-sm resize-none" placeholder="Add a note for the employee..." />
                </div>
              </div>

              <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
                <button type="button" onClick={() => setIsRequestModalOpen(false)} disabled={submitting} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors">Cancel</button>
                <button type="button" onClick={handleRequestSubmit} disabled={submitting} className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-brand-gradient shadow-md shadow-[var(--primary-rgb)]/30">
                  {submitting ? "Sending..." : "Send Request"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ITDeclarations;