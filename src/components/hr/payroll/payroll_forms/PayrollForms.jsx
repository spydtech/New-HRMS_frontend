// import React, { useState } from "react";
// import Select from "react-select";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// const employees = [
//   { value: "Employee 1", label: "Employee 1" },
//   { value: "Employee 2", label: "Employee 2" },
//   { value: "Employee 3", label: "Employee 3" },
// ];

// const adminName = "Admin Name"; // Replace this with the actual admin name

// function PayrollForms() {
//   const [selectedForm, setSelectedForm] = useState("");
//   const [selectedEmployees, setSelectedEmployees] = useState([]);
//   const [tableData, setTableData] = useState([]);
//   const [showTable, setShowTable] = useState(false);
//   const [editIndex, setEditIndex] = useState(null);
//   const [editData, setEditData] = useState({});
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);

//   const handleFormChange = (e) => {
//     setSelectedForm(e.target.value);
//     setSelectedEmployees([]); // Reset employee selection on form change
//   };

//   const handleEmployeeSelection = (selectedOptions) => {
//     setSelectedEmployees(selectedOptions || []);
//   };

//   const handleGenerate = () => {
//     const newTableData = selectedEmployees.map((employee) => ({
//       formtype: selectedForm,
//       financialYear: "2023-2024", // You can update this value based on your logic
//       createdBy: adminName,
//       createdFor: employee.label,
//       createdOn: new Date().toISOString().split("T")[0], // Current date
//     }));

//     setTableData([...tableData, ...newTableData]);
//     setShowTable(true);
//   };

//   const handleCancel = () => {
//     setSelectedForm("");
//     setSelectedEmployees([]);
//     setShowTable(false);
//   };

//   const selectAllOption = { label: "Select All", value: "*" };

//   const isSelectAllSelected = () =>
//     selectedEmployees.length === employees.length;

//   const handleSelectChange = (selected) => {
//     if (selected.some(({ value }) => value === selectAllOption.value)) {
//       if (isSelectAllSelected()) {
//         setSelectedEmployees([]);
//       } else {
//         setSelectedEmployees(employees);
//       }
//     } else {
//       setSelectedEmployees(selected);
//     }
//   };

//   const handleEditClick = (index) => {
//     setEditIndex(index);
//     setEditData(tableData[index]);
//   };

//   const handleSaveEdit = () => {
//     const updatedTableData = [...tableData];
//     updatedTableData[editIndex] = editData;
//     setTableData(updatedTableData);
//     setEditIndex(null);
//     setEditData({});
//     setShowSuccessMessage(true);
//     setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 3000);
//   };

//   const handleDeleteClick = (index) => {
//     const updatedTableData = tableData.filter((_, i) => i !== index);
//     setTableData(updatedTableData);
//   };

//   return (
//     <>
//       <div className="main p-4 mt-4 min-h-screen">
//         <div
//           id="submain1"
//           className="flex  flex-row justify-between items-center"
//         >
//           <div>
//             <span className="text-[#0098f1] lg:text-lg text-sm font-bold mb-4">
//               Payroll / Payroll Forms
//             </span>
//           </div>
//         </div>

//         <div className="pt-10 mx-3">
//           <span className="pl-10 text-lg font-semibold">Forms</span>
//           <hr className="bg-[#0098f1] h-[2px] border-none my-3" />

//           <div className="flex text-sm lg:text-lg flex-col lg:flex-row justify-center items-center h-auto pt-10">
//             <label className="block text-lg font-medium mb-2 lg:mb-0 lg:mr-4">
//               Tax Form:
//             </label>
//             <select
//               className="w-auto  lg:w-auto lg:px-20 py-4 bg-transparent border-2 border-[#0098f1] outline-none"
//               value={selectedForm}
//               onChange={handleFormChange}
//             >
//               <option value="">Select a form</option>
//               <option value="Form 16">Form 16</option>
//               <option value="Form 16A">Form 16A</option>
//               <option value="Form 10E">Form 10E</option>
//               <option value="Form 12B">Form 12B</option>
//               <option value="Form 26AS">Form 26AS</option>
//             </select>
//           </div>

//           {selectedForm && (
//             <div className="flex flex-col items-center ">
//               <label className="block text-lg font-medium mb-2">
//                 Select Employees:
//               </label>
//               <div className="w-full max-w-md">
//                 <Select
//                   options={[selectAllOption, ...employees]}
//                   isMulti
//                   closeMenuOnSelect={false}
//                   hideSelectedOptions={false}
//                   value={selectedEmployees}
//                   onChange={handleSelectChange}
//                   placeholder="Select employees..."
//                 />
//               </div>
//               <div className="flex mt-4 space-x-4">
//                 <button
//                   className="bg-[#0098f1] text-white px-4 py-2 rounded"
//                   onClick={handleGenerate}
//                 >
//                   Generate
//                 </button>
//                 <button
//                   className="bg-gray-500 text-white px-4 py-2 rounded"
//                   onClick={handleCancel}
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {showTable && (
//           <>
//             <div className="pt-4">
//               <hr className="bg-[#0098f1] w-auto mx-3 h-[2px] border-none my-3 " />
//             </div>

//             <div
//               id="table"
//               className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098f1] pt-4 mx-4"
//             >
//               <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//                 <thead>
//                   <tr className="bg-[#0098f1] text-white border border-[#0098F1]">
//                     <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">
//                       Form Type
//                     </th>
//                     <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">
//                       Financial Year
//                     </th>
//                     <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">
//                       Created By
//                     </th>
//                     <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">
//                       Created For
//                     </th>
//                     <th className="py-3 px-4 border-r border-white text-sm font-medium text-nowrap">
//                       Created On
//                     </th>
//                     <th className="py-3 px-4  text-sm font-medium text-nowrap">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {tableData.map((item, index) => (
//                     <tr
//                       key={index}
//                       className="text-center bg-white border border-[#0098F1]"
//                     >
//                       <td className="py-2 px-4 border-r border-[#0098f1]">
//                         {item.formtype}
//                       </td>
//                       <td className="py-2 px-4 border-r border-[#0098f1]">
//                         {item.financialYear}
//                       </td>
//                       <td className="py-2 px-4 border-r border-[#0098f1]">
//                         {item.createdBy}
//                       </td>
//                       <td className="py-2 px-4 border-r border-[#0098f1]">
//                         {item.createdFor}
//                       </td>
//                       <td className="py-2 px-4 border-r border-[#0098f1]">
//                         {item.createdOn}
//                       </td>
//                       <td className="py-2 px-4 ">
//                         <FaEdit
//                           className="inline-block text-blue-500 mr-2 cursor-pointer"
//                           onClick={() => handleEditClick(index)}
//                         />
//                         <FaTrash
//                           className="inline-block text-red-600 cursor-pointer"
//                           onClick={() => handleDeleteClick(index)}
//                         />
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {editIndex !== null && (
//               <div className="fixed inset-0 z-50  flex items-center justify-center bg-black bg-opacity-50">
//                 <div className="bg-white text-[#0098f1]  h-80 scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098f1] overflow-y-scroll p-6 rounded-md shadow-lg">
//                   <h3 className="text-lg text-[#0098f1] font-semibold mb-4">
//                     Edit Form
//                   </h3>
//                   <div className="mb-4">
//                     <label className="block mb-2 font-medium">Form Type</label>
//                     <input
//                       type="text"
//                       className="w-full border-2 border-gray-300 focus:outline-[#0098f1]  p-2 rounded"
//                       value={editData.formtype}
//                       onChange={(e) =>
//                         setEditData({ ...editData, formtype: e.target.value })
//                       }
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <label className="block mb-2 font-medium">
//                       Financial Year
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full border-2 border-gray-300 focus:outline-[#0098f1] p-2 rounded"
//                       value={editData.financialYear}
//                       onChange={(e) =>
//                         setEditData({
//                           ...editData,
//                           financialYear: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <label className="block mb-2 font-medium">
//                       Created For
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full border-2 border-gray-300 focus:outline-[#0098f1]  p-2 rounded"
//                       value={editData.createdFor}
//                       onChange={(e) =>
//                         setEditData({
//                           ...editData,
//                           createdFor: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="flex justify-end">
//                     <button
//                       className="bg-gray-500 text-white px-4 py-2 rounded mr-2"
//                       onClick={() => setEditIndex(null)}
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       className="bg-[#0098f1] text-white px-4 py-2 rounded"
//                       onClick={handleSaveEdit}
//                     >
//                       Save
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//         {showSuccessMessage && (
//           <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//             <div className="bg-[#0098f1] p-8 rounded-lg text-center text-white">
//               <h2 className="text-xl mb-4">
//                 <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//               </h2>
//               <span>Settlement Added Successfully!</span>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// export default PayrollForms;





// import React, { useEffect, useState } from "react";
// import Select from "react-select";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { toast } from "react-toastify";
// import { payrollAPI, employeesAPI } from "../../../../services/api";

// const FORM_TYPES = ["Form 16", "Form 16A", "Form 10E", "Form 12B", "Form 26AS"];

// function PayrollForms() {
//   const [employees, setEmployees] = useState([]);
//   const [forms, setForms] = useState([]);
//   const [selectedForm, setSelectedForm] = useState("");
//   const [selectedEmployees, setSelectedEmployees] = useState([]);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const load = async () => {
//     try { const res = await payrollAPI.listForms(); setForms(Array.isArray(res.data) ? res.data : []); }
//     catch { toast.error("Failed to load forms"); }
//   };

//   useEffect(() => {
//     load();
//     (async () => {
//       try { const res = await employeesAPI.getAll(); setEmployees(Array.isArray(res.data) ? res.data : []); }
//       catch (e) { console.error(e); }
//     })();
//   }, []);

//   const handleGenerate = async () => {
//     if (!selectedForm || selectedEmployees.length === 0) return toast.error("Pick a form and at least one employee");
//     setSaving(true);
//     try {
//       for (const e of selectedEmployees) {
//         await payrollAPI.createForm({
//           formType: selectedForm,
//           financialYear: "2023-2024",
//           createdForId: Number(e.value),
//         });
//       }
//       await load();
//       setShowSuccess(true); setTimeout(() => setShowSuccess(false), 2000);
//       setSelectedForm(""); setSelectedEmployees([]);
//     } catch (e) { toast.error("Failed"); }
//     finally { setSaving(false); }
//   };

//   const employeeOptions = employees.map((e) => ({ value: e.id, label: e.name }));

//   return (
//     <div className="main p-4 mt-4 min-h-screen">
//       <div className="flex justify-between items-center">
//         <span className="text-[#0098f1] lg:text-lg text-sm font-bold">Payroll / Payroll Forms</span>
//       </div>

//       <div className="pt-10 mx-3">
//         <span className="pl-10 text-lg font-semibold">Forms</span>
//         <hr className="bg-[#0098f1] h-[2px] border-none my-3" />

//         <div className="flex flex-col items-center gap-4 pt-6">
//           <div className="flex gap-4 items-center">
//             <label className="text-lg font-medium">Tax Form:</label>
//             <select value={selectedForm} onChange={(e) => setSelectedForm(e.target.value)}
//               className="px-10 py-2 bg-transparent border-2 border-[#0098f1] outline-none">
//               <option value="">Select a form</option>
//               {FORM_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
//             </select>
//           </div>

//           {selectedForm && (
//             <>
//               <label className="text-lg font-medium">Select Employees:</label>
//               <div className="w-full max-w-md">
//                 <Select
//                   options={employeeOptions}
//                   isMulti
//                   closeMenuOnSelect={false}
//                   value={selectedEmployees}
//                   onChange={setSelectedEmployees}
//                   placeholder="Select employees..."
//                 />
//               </div>
//               <div className="flex gap-4">
//                 <button onClick={handleGenerate} disabled={saving}
//                   className="bg-[#0098f1] text-white px-4 py-2 rounded">
//                   {saving ? "Generating..." : "Generate"}
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {forms.length > 0 && (
//         <div className="mt-8 overflow-x-auto">
//           <table className="min-w-full text-nowrap">
//             <thead>
//               <tr className="bg-[#0098f1] text-white">
//                 {["Form Type","Financial Year","Created For","Created On","Status"].map(h =>
//                   <th key={h} className="py-3 px-4 border-r border-white text-sm">{h}</th>
//                 )}
//               </tr>
//             </thead>
//             <tbody>
//               {forms.map((f) => (
//                 <tr key={f.id} className="bg-white text-center border border-[#0098F1]">
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{f.form_type}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{f.financial_year}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">User #{f.created_for_id}</td>
//                   <td className="py-2 px-4 border-r border-[#0098f1]">{f.created_on}</td>
//                   <td className="py-2 px-4">{f.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {showSuccess && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#0098f1] p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <p className="mt-2">Forms Generated Successfully!</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default PayrollForms;





import React, { useEffect, useState } from "react";
import Select from "react-select";
import { FiDownload, FiCheckCircle } from "react-icons/fi";
import { toast } from "react-toastify";
import { payrollAPI, employeesAPI } from "../../../../services/api";

const FORM_TYPES = ["Form 16", "Form 16A", "Form 10E", "Form 12B", "Form 26AS"];

const PayrollForms = () => {
  const [employees, setEmployees] = useState([]);
  const [forms, setForms] = useState([]);
  const [selectedForm, setSelectedForm] = useState("");
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [saving, setSaving] = useState(false);

  const load = async () => { try { const res = await payrollAPI.listForms(); setForms(Array.isArray(res.data) ? res.data : []); } catch { toast.error("Failed"); } };
  useEffect(() => { load(); (async () => { try { const res = await employeesAPI.getAll(); setEmployees(Array.isArray(res.data) ? res.data : []); } catch (e) { console.error(e); } })(); }, []);

  const handleGenerate = async () => {
    if (!selectedForm || selectedEmployees.length === 0) return toast.error("Select form and employees");
    setSaving(true);
    try {
      for (const e of selectedEmployees) await payrollAPI.createForm({ formType: selectedForm, financialYear: "2023-2024", createdForId: Number(e.value) });
      await load(); toast.success("Generated!"); setSelectedForm(""); setSelectedEmployees([]);
    } catch { toast.error("Failed"); } finally { setSaving(false); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Generate Payroll Forms</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Select Tax Form</label>
            <select value={selectedForm} onChange={(e) => setSelectedForm(e.target.value)} className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none">
              <option value="">Choose a form...</option>
              {FORM_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          {selectedForm && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Employees</label>
                <Select options={employees.map(e => ({ value: e.id, label: e.name }))} isMulti closeMenuOnSelect={false} value={selectedEmployees} onChange={setSelectedEmployees} placeholder="Search..." className="text-sm" />
              </div>
              <button onClick={handleGenerate} disabled={saving} className="bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-bold shadow-sm shadow-primary-sm disabled:opacity-50">{saving ? "Generating..." : "Generate Forms"}</button>
            </>
          )}
        </div>
      </div>
      {forms.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200"><tr>{["Form Type","Financial Year","Created For","Status"].map(h => <th key={h} className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-100">
              {forms.map(f => <tr key={f.id} className="hover:bg-slate-50/70"><td className="py-3 px-4 font-semibold">{f.form_type}</td><td className="py-3 px-4">{f.financial_year}</td><td className="py-3 px-4">User #{f.created_for_id}</td><td className="py-3 px-4"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs rounded">{f.status}</span></td></tr>)}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default PayrollForms;