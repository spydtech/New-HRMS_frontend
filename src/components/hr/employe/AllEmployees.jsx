// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import uncheckbox from "../../../assets/hr/employee/checkbox/uncheckbox.png";
// // import checkbox from "../../../assets/hr/employee/checkbox/check.png";
// // import { FiPlusCircle, FiEdit, FiTrash2 } from "react-icons/fi";
// // //import { API_BASE_URL } from "../../../Config/api";

// // function AllEmployees() {
// //   const [employees, setEmployees] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [showModal, setShowModal] = useState(false);
// //   const [isChecked, setIsChecked] = useState({});
// //   const [headerChecked, setHeaderChecked] = useState(false);
// //   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
// //   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] =
// //     useState(false);
// //   const [errorMessage, setErrorMessage] = useState("");
// //   const [newEmployee, setNewEmployee] = useState({
// //     ID: "",
// //     Name: "",
// //     DOJ: "",
// //     ContactNo: "",
// //     BloodGroup: "",
// //     PersonalMailID: "",
// //     OfficialMailID: "",
// //     DOB: "",
// //     Designation: "",
// //     Role: "",
// //     PANNumber: "",
// //     AadharCardNumber: "",
// //   });
// //   const [editEmployeeId, setEditEmployeeId] = useState(null);

// //   useEffect(() => {
// //     fetchEmployees();
// //   }, []);

// //   const fetchEmployees = async () => {
// //     try {
// //       const response = await axios.get(
// //         `${API_BASE_URL}/employee/getAllEmployee`
// //       );
// //       setEmployees(response.data);
// //       setLoading(false);
// //     } catch (error) {
// //       console.error("Error fetching employees:", error);
// //       setErrorMessage("Error fetching employees");
// //       setLoading(false);
// //     }
// //   };

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setNewEmployee((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //   };

// //   const handleAddEmployee = async () => {
// //     try {
// //       const password = generatePassword();
// //       const response = await axios.post(`${API_BASE_URL}/employee/register`, {
// //         ...newEmployee,
// //         password,
// //       });
// //       setEmployees((prev) => [...prev, response.data]);
// //       setShowSuccessMessage(true);
// //       setTimeout(() => setShowSuccessMessage(false), 3000);
// //       closeModal();
// //       fetchEmployees();
// //     } catch (error) {
// //       console.error("Error adding employee:", error);
// //       setErrorMessage("Error adding employee");
// //       setTimeout(() => setErrorMessage(""), 3000);
// //     }
// //   };

// //   const handleEditEmployee = (employee) => {
// //     setNewEmployee(employee);
// //     setEditEmployeeId(employee.ID);
// //     setShowModal(true);
// //   };

// //   const handleUpdateEmployee = async () => {
// //     try {
// //       const response = await axios.put(
// //         `${API_BASE_URL}/employee/update/${editEmployeeId}`,
// //         newEmployee
// //       );
// //       setEmployees((prev) =>
// //         prev.map((emp) => (emp.ID === editEmployeeId ? response.data : emp))
// //       );
// //       setShowSuccessMessage(true);
// //       setTimeout(() => setShowSuccessMessage(false), 3000);
// //       closeModal();
// //     } catch (error) {
// //       console.error("Error updating employee:", error);
// //       setErrorMessage("Error updating employee");
// //       setTimeout(() => setErrorMessage(""), 3000);
// //     }
// //   };

// //   const handleDeleteEmployee = async (employeeId) => {
// //     try {
// //       await axios.delete(`${API_BASE_URL}/employee/delete/${employeeId}`);
// //       setEmployees((prev) =>
// //         prev.filter((employee) => employee.employeeId !== employeeId)
// //       );
// //       setShowDeleteSuccessMessage(true);
// //       setTimeout(() => setShowDeleteSuccessMessage(false), 3000);
// //     } catch (error) {
// //       console.error("Error deleting employee:", error);
// //       setErrorMessage("Error deleting employee");
// //       setTimeout(() => setErrorMessage(""), 3000);
// //     }
// //   };

// //   const closeModal = () => {
// //     setShowModal(false);
// //     setNewEmployee({
// //       ID: "",
// //       Name: "",
// //       DOJ: "",
// //       ContactNo: "",
// //       BloodGroup: "",
// //       PersonalMailID: "",
// //       OfficialMailID: "",
// //       DOB: "",
// //       Designation: "",
// //       Role: "",
// //       PANNumber: "",
// //       AadharCardNumber: "",
// //     });
// //     setEditEmployeeId(null);
// //   };

// //   const handleCheckboxChange = (id) => {
// //     setIsChecked((prevState) => ({
// //       ...prevState,
// //       [id]: !prevState[id],
// //     }));
// //   };

// //   const handleHeaderCheckboxChange = () => {
// //     const newCheckedState = !headerChecked;
// //     setHeaderChecked(newCheckedState);

// //     const newIsChecked = {};
// //     employees.forEach((employee) => {
// //       newIsChecked[employee.ID] = newCheckedState;
// //     });
// //     setIsChecked(newIsChecked);
// //   };

// //   return (
// //     <>
// //       <div id="main" className="mr-4 h-screen ">
// //         <div className="ml-5 mb-4">
// //           <p className="text-[#E65F2B] text-xl font-bold">
// //             Employees/All Employees
// //           </p>
// //         </div>

// //         <div className="flex justify-end mb-4">
// //           <div
// //             id="addemployee"
// //             className="w-auto inline-block h-[48px] rounded-lg justify-end items-center bg-[#0098f1]"
// //           >
// //             <button
// //               type="button"
// //               className="flex justify-center items-center w-[186px] h-[48px] text-white"
// //               onClick={() => setShowModal(true)}
// //             >
// //               <FiPlusCircle className="text-2xl font-bold mr-2 bg-[#0098f1]" />{" "}
// //               Add Employee
// //             </button>
// //           </div>
// //         </div>

// //         <div
// //           id="table"
// //           className="mt-5 overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098f1] pt-10 mx-4"
// //         >
// //           {loading ? (
// //             <div>Loading...</div>
// //           ) : (
// //             <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
// //               <thead className="bg-[#0098f1] ">
// //                 <tr className="bg-[#0098F1] text-white">
// //                   <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
// //                     <img
// //                       src={headerChecked ? checkbox : uncheckbox}
// //                       alt="Header Checkbox"
// //                       onClick={handleHeaderCheckboxChange}
// //                       className="bg-transparent"
// //                     />
// //                   </th>
// //                   <th className="p-3 text-center py-4 px-6 border-b bg-transparent"></th>
// //                   <th className="p-3 px-6  text-center border ">ID</th>
// //                   <th className="p-3 px-6 text-center border ">Name</th>
// //                   <th className="p-3 px-6 text-center border ">DOJ</th>
// //                   <th className="p-3 px-6 text-center border ">Contact No</th>
// //                   <th className="p-3 px-6 text-center border ">Blood Group</th>
// //                   <th className="p-3 px-6 text-center border ">
// //                     Personal Mail ID
// //                   </th>
// //                   <th className="p-3 px-6 text-center border ">
// //                     Official Mail ID
// //                   </th>
// //                   <th className="p-3 px-6 text-center border ">DOB</th>
// //                   <th className="p-3 px-6 text-center border ">Designation</th>
// //                   <th className="p-3 px-6 text-center border ">Role</th>
// //                   <th className="p-3 px-6 text-center border ">PAN Number</th>
// //                   <th className="p-3 px-6 text-center border ">
// //                     Aadhar Card Number
// //                   </th>
// //                   <th className="p-3 px-6 text-center border ">Profile</th>
// //                   <th className="p-3 px-6 text-center border ">Action</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {employees.map((employee) => (
// //                   <tr key={employee.ID} className="bg-[#0098F1] text-white">
// //                     <td className="py-2 px-4 border-b text-center bg-transparent">
// //                       <img
// //                         src={isChecked[employee.ID] ? checkbox : uncheckbox}
// //                         alt="Checkbox"
// //                         onClick={() => handleCheckboxChange(employee.ID)}
// //                       />
// //                     </td>
// //                     <td className="py-2 px-4 border-b bg-transparent text-center">
// //                       <img
// //                         src={defaultProfileImg}
// //                         alt="Profile"
// //                         className="w-10 h-10 rounded-full"
// //                       />
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.ID}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.Name}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.DOJ}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.ContactNo}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.BloodGroup}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.PersonalMailID}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.OfficialMailID}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.DOB}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.Designation}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.Role}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.PANNumber}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center">
// //                       {employee.AadharCardNumber}
// //                     </td>
// //                     <td className="border p-3 px-6  text-center flex justify-around">
// //                       <button
// //                         className="text-blue-500 hover:text-blue-700"
// //                         onClick={() => handleEditEmployee(employee)}
// //                       >
// //                         <FiEdit />
// //                       </button>
// //                       <button
// //                         className="text-blue-500 hover:text-red-700"
// //                         onClick={() =>
// //                           handleDeleteEmployee(employee.employeeId)
// //                         }
// //                       >
// //                         <FiTrash2 />
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           )}
// //         </div>
// //       </div>

// //       {showModal && (
// //         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
// //           <div className="bg-white h-[400px] overflow-y-scroll p-6 rounded-lg w-[600px] shadow-lg">
// //             <h2 className="text-2xl mb-4">
// //               {editEmployeeId !== null ? "Edit Employee" : "Add New Employee"}
// //             </h2>
// //             <div className="grid grid-cols-2 gap-4">
// //               <div>
// //                 <label className="block mb-1">ID</label>
// //                 <input
// //                   type="text"
// //                   name="ID"
// //                   value={newEmployee.ID}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Name</label>
// //                 <input
// //                   type="text"
// //                   name="Name"
// //                   value={newEmployee.Name}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">DOJ</label>
// //                 <input
// //                   type="date"
// //                   name="DOJ"
// //                   value={newEmployee.DOJ}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Contact No</label>
// //                 <input
// //                   type="text"
// //                   name="ContactNo"
// //                   value={newEmployee.ContactNo}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Blood Group</label>
// //                 <input
// //                   type="text"
// //                   name="BloodGroup"
// //                   value={newEmployee.BloodGroup}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Personal Mail ID</label>
// //                 <input
// //                   type="email"
// //                   name="PersonalMailID"
// //                   value={newEmployee.PersonalMailID}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Official Mail ID</label>
// //                 <input
// //                   type="email"
// //                   name="OfficialMailID"
// //                   value={newEmployee.OfficialMailID}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">DOB</label>
// //                 <input
// //                   type="date"
// //                   name="DOB"
// //                   value={newEmployee.DOB}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Designation</label>
// //                 <input
// //                   type="text"
// //                   name="Designation"
// //                   value={newEmployee.Designation}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Role</label>
// //                 <input
// //                   type="text"
// //                   name="Role"
// //                   value={newEmployee.Role}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">PAN Number</label>
// //                 <input
// //                   type="text"
// //                   name="PANNumber"
// //                   value={newEmployee.PANNumber}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block mb-1">Aadhar Card Number</label>
// //                 <input
// //                   type="text"
// //                   name="AadharCardNumber"
// //                   value={newEmployee.AadharCardNumber}
// //                   onChange={handleInputChange}
// //                   className="w-full px-3 py-2 border rounded"
// //                 />
// //               </div>
// //             </div>
// //             <div className="mt-4 flex justify-end">
// //               <button
// //                 type="button"
// //                 className="bg-gray-300 px-4 py-2 rounded mr-2"
// //                 onClick={closeModal}
// //               >
// //                 Cancel
// //               </button>
// //               <button
// //                 type="button"
// //                 className="bg-blue-500 text-white px-4 py-2 rounded"
// //                 onClick={
// //                   editEmployeeId !== null
// //                     ? handleUpdateEmployee
// //                     : handleAddEmployee
// //                 }
// //               >
// //                 {editEmployeeId !== null ? "Update" : "Add"}
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {showSuccessMessage && (
// //         <div className="fixed bottom-0 right-0 mb-4 mr-4 p-2 bg-green-500 text-white rounded">
// //           Employee added successfully!
// //         </div>
// //       )}

// //       {showDeleteSuccessMessage && (
// //         <div className="fixed bottom-0 right-0 mb-4 mr-4 p-2 bg-red-500 text-white rounded">
// //           Employee deleted successfully!
// //         </div>
// //       )}

// //       {errorMessage && (
// //         <div className="fixed bottom-0 right-0 mb-4 mr-4 p-2 bg-red-500 text-white rounded">
// //           {errorMessage}
// //         </div>
// //       )}
// //     </>
// //   );
// // }

// // export default AllEmployees;





// import React, { useState, useEffect } from "react";
// import { FiPlusCircle, FiEdit, FiTrash2, FiX, FiUsers } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { employeesAPI } from "../../../services/api";

// const EMPTY_EMPLOYEE = {
//   ID: "",
//   Name: "",
//   DOJ: "",
//   ContactNo: "",
//   BloodGroup: "",
//   PersonalMailID: "",
//   OfficialMailID: "",
//   DOB: "",
//   Designation: "",
//   Role: "",
//   PANNumber: "",
//   AadharCardNumber: "",
// };

// // Simple password generator fallback
// const generatePassword = () => {
//   return Math.random().toString(36).slice(-8) + "Aa1!";
// };

// function AllEmployees() {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
  
//   // Selection State
//   const [isChecked, setIsChecked] = useState({});
//   const [headerChecked, setHeaderChecked] = useState(false);
  
//   // Form State
//   const [newEmployee, setNewEmployee] = useState(EMPTY_EMPLOYEE);
//   const [editEmployeeId, setEditEmployeeId] = useState(null);

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     setLoading(true);
//     try {
//       const res = await employeesAPI.getAll();
//       const data = Array.isArray(res.data) ? res.data : res.data.data || [];
//       setEmployees(data);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//       toast.error("Failed to load employees");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEmployee((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleAddEmployee = async () => {
//     try {
//       const password = generatePassword();
//       await employeesAPI.register({ ...newEmployee, password });
//       toast.success("Employee added successfully!");
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       console.error("Error adding employee:", error);
//       toast.error(error?.response?.data?.detail || "Error adding employee");
//     }
//   };

//   const handleEditEmployee = (employee) => {
//     setNewEmployee(employee);
//     setEditEmployeeId(employee.ID || employee.id);
//     setShowModal(true);
//   };

//   const handleUpdateEmployee = async () => {
//     try {
//       await employeesAPI.update(editEmployeeId, newEmployee);
//       toast.success("Employee updated successfully!");
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       console.error("Error updating employee:", error);
//       toast.error(error?.response?.data?.detail || "Error updating employee");
//     }
//   };

//   const handleDeleteEmployee = async (employeeId) => {
//     if (!window.confirm("Are you sure you want to delete this employee?")) return;
//     try {
//       await employeesAPI.delete(employeeId);
//       toast.success("Employee deleted successfully!");
//       fetchEmployees();
//     } catch (error) {
//       console.error("Error deleting employee:", error);
//       toast.error(error?.response?.data?.detail || "Error deleting employee");
//     }
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setNewEmployee(EMPTY_EMPLOYEE);
//     setEditEmployeeId(null);
//   };

//   const handleCheckboxChange = (id) => {
//     setIsChecked((prevState) => ({
//       ...prevState,
//       [id]: !prevState[id],
//     }));
//   };

//   const handleHeaderCheckboxChange = () => {
//     const newCheckedState = !headerChecked;
//     setHeaderChecked(newCheckedState);

//     const newIsChecked = {};
//     employees.forEach((employee) => {
//       newIsChecked[employee.ID || employee.id] = newCheckedState;
//     });
//     setIsChecked(newIsChecked);
//   };

//   return (
//     <>
//       <div className="p-4 mt-4 min-h-screen">
        
//         {/* ─── Page Header ─── */}
//         <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//           <div>
//             <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//               HR · Management
//             </p>
//             <h1 className="text-2xl font-bold text-slate-900 mt-1">All Employees</h1>
//             <p className="text-sm text-slate-500 mt-0.5">
//               View and manage the complete employee directory.
//             </p>
//           </div>
//           <button
//             onClick={() => setShowModal(true)}
//             className="flex items-center gap-2 bg-[#0098F1] hover:bg-[#0077cc] text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm shadow-blue-500/20"
//           >
//             <FiPlusCircle size={16} /> Add Employee
//           </button>
//         </div>

//         {/* ─── Data Table ─── */}
//         <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
//           {loading ? (
//             <div className="p-10 flex flex-col items-center justify-center text-slate-400">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0098F1] mb-4"></div>
//               <p className="text-sm font-medium text-slate-600">Loading employees...</p>
//             </div>
//           ) : employees.length === 0 ? (
//             <div className="py-20 flex flex-col items-center justify-center text-slate-400">
//               <FiUsers size={40} className="mb-3 opacity-20" />
//               <p className="text-sm font-medium text-slate-600">No employees found</p>
//               <p className="text-xs mt-1">Click "Add Employee" to create one.</p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm text-left whitespace-nowrap">
//                 <thead className="bg-slate-50 border-b border-slate-200">
//                   <tr>
//                     <th className="py-3 px-4 w-12 text-center">
//                       <input
//                         type="checkbox"
//                         checked={headerChecked}
//                         onChange={handleHeaderCheckboxChange}
//                         className="w-4 h-4 text-[#0098F1] rounded border-slate-300 focus:ring-[#0098F1] cursor-pointer"
//                       />
//                     </th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-center w-16">
//                       Profile
//                     </th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">ID</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Name</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">DOJ</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Contact No</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Blood Group</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Personal Mail</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Official Mail</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">DOB</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Designation</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Role</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">PAN Number</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Aadhar Number</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right w-24">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {employees.map((employee) => {
//                     const empId = employee.ID || employee.id;
//                     return (
//                       <tr key={empId} className="hover:bg-slate-50/70 transition-colors group">
//                         <td className="py-3 px-4 text-center">
//                           <input
//                             type="checkbox"
//                             checked={!!isChecked[empId]}
//                             onChange={() => handleCheckboxChange(empId)}
//                             className="w-4 h-4 text-[#0098F1] rounded border-slate-300 focus:ring-[#0098F1] cursor-pointer"
//                           />
//                         </td>
//                         <td className="py-3 px-4 text-center">
//                           <img
//                             src={`https://ui-avatars.com/api/?background=f1f5f9&color=0098F1&name=${encodeURIComponent(employee.Name || "User")}`}
//                             alt="Profile"
//                             className="w-8 h-8 rounded-full mx-auto"
//                           />
//                         </td>
//                         <td className="py-3 px-4 font-medium text-slate-600">{empId}</td>
//                         <td className="py-3 px-4 font-semibold text-slate-800">{employee.Name}</td>
//                         <td className="py-3 px-4 text-slate-600">{employee.DOJ || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">{employee.ContactNo || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">
//                           <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-rose-50 text-rose-700">
//                             {employee.BloodGroup || "—"}
//                           </span>
//                         </td>
//                         <td className="py-3 px-4 text-slate-600">{employee.PersonalMailID || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">{employee.OfficialMailID || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">{employee.DOB || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">{employee.Designation || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">
//                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700">
//                             {employee.Role || "—"}
//                            </span>
//                         </td>
//                         <td className="py-3 px-4 text-slate-600">{employee.PANNumber || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">{employee.AadharCardNumber || "—"}</td>
//                         <td className="py-3 px-4 text-right">
//                           <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                             <button
//                               className="w-8 h-8 rounded-lg flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors"
//                               onClick={() => handleEditEmployee(employee)}
//                               title="Edit"
//                             >
//                               <FiEdit size={15} />
//                             </button>
//                             <button
//                               className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-50 transition-colors"
//                               onClick={() => handleDeleteEmployee(empId)}
//                               title="Delete"
//                             >
//                               <FiTrash2 size={15} />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ─── Add/Edit Modal ─── */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
//           <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            
//             <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <h2 className="text-lg font-bold text-slate-900">
//                 {editEmployeeId !== null ? "Edit Employee" : "Add New Employee"}
//               </h2>
//               <button
//                 onClick={closeModal}
//                 className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
//               >
//                 <FiX size={18} />
//               </button>
//             </div>

//             <div className="p-6 overflow-y-auto">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
//                 {/* Form Fields */}
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">ID</label>
//                   <input type="text" name="ID" value={newEmployee.ID} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Name <span className="text-rose-500">*</span></label>
//                   <input type="text" name="Name" value={newEmployee.Name} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">DOJ</label>
//                   <input type="date" name="DOJ" value={newEmployee.DOJ} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Contact No</label>
//                   <input type="text" name="ContactNo" value={newEmployee.ContactNo} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Blood Group</label>
//                   <input type="text" name="BloodGroup" value={newEmployee.BloodGroup} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Personal Mail ID</label>
//                   <input type="email" name="PersonalMailID" value={newEmployee.PersonalMailID} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Official Mail ID</label>
//                   <input type="email" name="OfficialMailID" value={newEmployee.OfficialMailID} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">DOB</label>
//                   <input type="date" name="DOB" value={newEmployee.DOB} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
//                   <input type="text" name="Designation" value={newEmployee.Designation} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Role</label>
//                   <input type="text" name="Role" value={newEmployee.Role} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">PAN Number</label>
//                   <input type="text" name="PANNumber" value={newEmployee.PANNumber} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Aadhar Card Number</label>
//                   <input type="text" name="AadharCardNumber" value={newEmployee.AadharCardNumber} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="button"
//                 onClick={editEmployeeId !== null ? handleUpdateEmployee : handleAddEmployee}
//                 className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-[#0098F1] hover:bg-[#0077cc] transition-all shadow-sm shadow-blue-500/20"
//               >
//                 {editEmployeeId !== null ? "Save Changes" : "Add Employee"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default AllEmployees;




// import React, { useState, useEffect, useMemo } from "react";
// import { 
//   FiPlusCircle, 
//   FiEdit, 
//   FiTrash2, 
//   FiX, 
//   FiUsers, 
//   FiSearch, 
//   FiBriefcase,
//   FiMail,
//   FiPhone,
//   FiCalendar,
//   FiGrid,
//   FiList,
//   FiCreditCard
// } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { orgService } from "../../../services/api";

// const EMPTY_EMPLOYEE = {
//   ID: "",
//   Name: "",
//   DOJ: "",
//   ContactNo: "",
//   BloodGroup: "",
//   PersonalMailID: "",
//   OfficialMailID: "",
//   DOB: "",
//   Designation: "",
//   Role: "",
//   PANNumber: "",
//   AadharCardNumber: "",
// };

// const generatePassword = () => Math.random().toString(36).slice(-8) + "Aa1!";

// // ─── Single Employee Card Component ───
// const EmployeeCard = ({ employee, onEdit, onDelete }) => {
//   const empId = employee.ID || employee.id;

//   return (
//     <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 group flex flex-col overflow-hidden relative">
      
//       {/* Top Banner */}
//       <div className="h-20 bg-gradient-to-r from-[#0098F1] to-blue-500 relative">
//         <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
//       </div>

//       {/* Action Buttons (Top Right) */}
//       <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
//         <button
//           onClick={() => onEdit(employee)}
//           className="w-7 h-7 rounded-md bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-blue-600 flex items-center justify-center transition-all"
//           title="Edit"
//         >
//           <FiEdit size={13} />
//         </button>
//         <button
//           onClick={() => onDelete(empId)}
//           className="w-7 h-7 rounded-md bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-rose-600 flex items-center justify-center transition-all"
//           title="Delete"
//         >
//           <FiTrash2 size={13} />
//         </button>
//       </div>

//       {/* Avatar */}
//       <div className="flex justify-center -mt-10 mb-3 relative z-10">
//         <img
//           src={`https://ui-avatars.com/api/?background=fff&color=0098F1&name=${encodeURIComponent(employee.Name || "User")}&size=128`}
//           alt={employee.Name}
//           className="w-20 h-20 rounded-full ring-4 ring-white shadow-md bg-white object-cover"
//         />
//       </div>

//       {/* Info */}
//       <div className="px-5 pb-5 flex-1 flex flex-col text-center">
//         <h3 className="text-lg font-bold text-slate-800 leading-tight">{employee.Name || "Unknown"}</h3>
//         <p className="text-sm font-medium text-[#0098F1] mb-1">{employee.Designation || "No Designation"}</p>
        
//         <div className="mt-2 flex justify-center gap-2 mb-4">
//           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">
//             {employee.Role || "Employee"}
//           </span>
//           {employee.BloodGroup && (
//             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-600 border border-rose-100">
//               {employee.BloodGroup}
//             </span>
//           )}
//         </div>

//         {/* Contact Details */}
//         <div className="space-y-2 text-left bg-slate-50 rounded-xl p-3 text-xs text-slate-600 border border-slate-100 flex-1">
//           <div className="flex items-center gap-2">
//             <FiMail className="text-slate-400 flex-shrink-0" />
//             <span className="truncate">{employee.OfficialMailID || "No email"}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <FiPhone className="text-slate-400 flex-shrink-0" />
//             <span className="truncate">{employee.ContactNo || "No contact"}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <FiCalendar className="text-slate-400 flex-shrink-0" />
//             <span>Joined: {employee.DOJ || "N/A"}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// function AllEmployees() {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
  
//   // View Mode State (Grid vs Table)
//   const [viewMode, setViewMode] = useState("grid"); 

//   // Form State
//   const [newEmployee, setNewEmployee] = useState(EMPTY_EMPLOYEE);
//   const [editEmployeeId, setEditEmployeeId] = useState(null);

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     setLoading(true);
//     try {
//       const res = await orgService.getFlat();
//       const data = Array.isArray(res.data) ? res.data : res.data.data || [];
//       setEmployees(data);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//       toast.error("Failed to load employees");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filteredEmployees = useMemo(() => {
//     if (!searchTerm) return employees;
//     const lower = searchTerm.toLowerCase();
//     return employees.filter((emp) => 
//       (emp.Name || "").toLowerCase().includes(lower) ||
//       (emp.ID || "").toString().toLowerCase().includes(lower) ||
//       (emp.OfficialMailID || "").toLowerCase().includes(lower)
//     );
//   }, [employees, searchTerm]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEmployee((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleAddEmployee = async () => {
//     try {
//       const password = generatePassword();
//       await employeesAPI.register({ ...newEmployee, password });
//       toast.success("Employee added successfully!");
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       toast.error(error?.response?.data?.detail || "Error adding employee");
//     }
//   };

//   const handleEditEmployee = (employee) => {
//     setNewEmployee(employee);
//     setEditEmployeeId(employee.ID || employee.id);
//     setShowModal(true);
//   };

//   const handleUpdateEmployee = async () => {
//     try {
//       await employeesAPI.update(editEmployeeId, newEmployee);
//       toast.success("Employee updated successfully!");
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       toast.error(error?.response?.data?.detail || "Error updating employee");
//     }
//   };

//   const handleDeleteEmployee = async (employeeId) => {
//     if (!window.confirm("Are you sure you want to delete this employee?")) return;
//     try {
//       await employeesAPI.delete(employeeId);
//       toast.success("Employee deleted successfully!");
//       fetchEmployees();
//     } catch (error) {
//       toast.error(error?.response?.data?.detail || "Error deleting employee");
//     }
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setNewEmployee(EMPTY_EMPLOYEE);
//     setEditEmployeeId(null);
//   };

//   return (
//     <>
//       <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto">
        
//         {/* ─── Page Header ─── */}
//         <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//           <div>
//             <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//               HR · Management
//             </p>
//             <h1 className="text-2xl font-bold text-slate-900 mt-1">Employee Directory</h1>
//             <p className="text-sm text-slate-500 mt-0.5">
//               Browse and manage the complete employee directory.
//             </p>
//           </div>
//           <button
//             onClick={() => setShowModal(true)}
//             className="flex items-center gap-2 bg-[#0098F1] hover:bg-[#0077cc] text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm shadow-blue-500/20"
//           >
//             <FiPlusCircle size={16} /> Add Employee
//           </button>
//         </div>

//         {/* ─── Toolbar (Search & View Toggle) ─── */}
//         <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
//           <div className="relative w-full sm:max-w-md">
//             <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//             <input
//               type="text"
//               placeholder="Search by name, ID, or email..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full h-10 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 transition-all"
//             />
//           </div>
          
//           <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
//             <span className="text-sm font-medium text-slate-500">
//               Total: <span className="text-slate-900 font-bold">{filteredEmployees.length}</span>
//             </span>
            
//             {/* View Toggle */}
//             <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
//               <button
//                 onClick={() => setViewMode("grid")}
//                 className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${
//                   viewMode === "grid" ? "bg-white text-[#0098F1] shadow-sm" : "text-slate-500 hover:text-slate-700"
//                 }`}
//               >
//                 <FiGrid size={14} /> Grid
//               </button>
//               <button
//                 onClick={() => setViewMode("table")}
//                 className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${
//                   viewMode === "table" ? "bg-white text-[#0098F1] shadow-sm" : "text-slate-500 hover:text-slate-700"
//                 }`}
//               >
//                 <FiList size={14} /> List
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* ─── Content Area ─── */}
//         {loading ? (
//           <div className="py-20 flex flex-col items-center justify-center text-slate-400">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0098F1] mb-4"></div>
//             <p className="text-sm font-medium text-slate-600">Loading directory...</p>
//           </div>
//         ) : filteredEmployees.length === 0 ? (
//           <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
//             <FiUsers size={40} className="mb-3 opacity-20" />
//             <p className="text-sm font-medium text-slate-600">No employees found</p>
//             <p className="text-xs mt-1">Try adjusting your search criteria.</p>
//           </div>
//         ) : viewMode === "grid" ? (
          
//           /* ─── GRID VIEW ─── */
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {filteredEmployees.map((employee) => (
//               <EmployeeCard
//                 key={employee.ID || employee.id}
//                 employee={employee}
//                 onEdit={handleEditEmployee}
//                 onDelete={handleDeleteEmployee}
//               />
//             ))}
//           </div>

//         ) : (
          
//           /* ─── TABLE VIEW (Fallback) ─── */
//           <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm text-left whitespace-nowrap">
//                 <thead className="bg-slate-50 border-b border-slate-200">
//                   <tr>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Employee</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Role</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Official Mail</th>
//                     <th className="py-3 px-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right">Action</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {filteredEmployees.map((employee) => {
//                     const empId = employee.ID || employee.id;
//                     return (
//                       <tr key={empId} className="hover:bg-slate-50/70 transition-colors group">
//                         <td className="py-3 px-4">
//                           <div className="flex items-center gap-3">
//                             <img src={`https://ui-avatars.com/api/?background=f1f5f9&color=0098F1&name=${encodeURIComponent(employee.Name || "User")}`} alt="Profile" className="w-8 h-8 rounded-full" />
//                             <div>
//                               <p className="font-semibold text-slate-800">{employee.Name}</p>
//                               <p className="text-[11px] text-slate-400">ID: {empId}</p>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="py-3 px-4 text-slate-600">
//                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">{employee.Role || "—"}</span>
//                         </td>
//                         <td className="py-3 px-4 text-slate-600">{employee.ContactNo || "—"}</td>
//                         <td className="py-3 px-4 text-slate-600">{employee.OfficialMailID || "—"}</td>
//                         <td className="py-3 px-4 text-right">
//                           <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                             <button className="w-8 h-8 rounded-lg flex items-center justify-center text-blue-600 hover:bg-blue-50" onClick={() => handleEditEmployee(employee)}><FiEdit size={15} /></button>
//                             <button className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-50" onClick={() => handleDeleteEmployee(empId)}><FiTrash2 size={15} /></button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* ─── Add/Edit Modal (Same as before) ─── */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
//           <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            
//             <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <h2 className="text-lg font-bold text-slate-900">
//                 {editEmployeeId !== null ? "Edit Employee Profile" : "Add New Employee"}
//               </h2>
//               <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors">
//                 <FiX size={18} />
//               </button>
//             </div>

//             <div className="p-6 overflow-y-auto space-y-8">
              
//               {/* Section 1: Company Details */}
//               <div>
//                 <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
//                   <FiBriefcase className="text-[#0098F1]" /> Company Details
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Employee ID</label>
//                     <input type="text" name="ID" value={newEmployee.ID} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name <span className="text-rose-500">*</span></label>
//                     <input type="text" name="Name" value={newEmployee.Name} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Role</label>
//                     <input type="text" name="Role" value={newEmployee.Role} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
//                     <input type="text" name="Designation" value={newEmployee.Designation} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Joining</label>
//                     <input type="date" name="DOJ" value={newEmployee.DOJ} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth</label>
//                     <input type="date" name="DOB" value={newEmployee.DOB} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                 </div>
//               </div>

//               {/* Section 2: Contact Info */}
//               <div>
//                 <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
//                   <FiMail className="text-[#0098F1]" /> Contact Information
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Number</label>
//                     <input type="text" name="ContactNo" value={newEmployee.ContactNo} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Official Email</label>
//                     <input type="email" name="OfficialMailID" value={newEmployee.OfficialMailID} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Personal Email</label>
//                     <input type="email" name="PersonalMailID" value={newEmployee.PersonalMailID} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" />
//                   </div>
//                 </div>
//               </div>

//               {/* Section 3: Documents & Health */}
//               <div>
//                 <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
//                   <FiCreditCard className="text-[#0098F1]" /> Documents & Health
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Blood Group</label>
//                     <select name="BloodGroup" value={newEmployee.BloodGroup} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm">
//                       <option value="">Select Blood Group</option>
//                       {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => (
//                         <option key={bg} value={bg}>{bg}</option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">PAN Number</label>
//                     <input type="text" name="PANNumber" value={newEmployee.PANNumber} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm uppercase" placeholder="ABCDE1234F" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Aadhar Card Number</label>
//                     <input type="text" name="AadharCardNumber" value={newEmployee.AadharCardNumber} onChange={handleInputChange} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 outline-none transition-all text-sm" placeholder="XXXX XXXX XXXX" />
//                   </div>
//                 </div>
//               </div>

//             </div>

//             <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors">
//                 Cancel
//               </button>
//               <button type="button" onClick={editEmployeeId !== null ? handleUpdateEmployee : handleAddEmployee} className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-[#0098F1] hover:bg-[#0077cc] transition-all shadow-sm shadow-blue-500/20">
//                 {editEmployeeId !== null ? "Save Changes" : "Add Employee"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default AllEmployees;





