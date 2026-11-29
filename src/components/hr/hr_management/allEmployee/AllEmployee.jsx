// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import uncheckbox from "../../../../assets/hr/employee/checkbox/uncheck.png";
// import checkbox from "../../../../assets/hr/employee/checkbox/checkbox.png";
// import { FiPlusCircle, FiEdit, FiTrash2, FiUpload } from "react-icons/fi";
// import { LuImport } from "react-icons/lu";
// //import { API_BASE_URL } from "../../../../Config/api";
// import * as XLSX from "xlsx";
// import { useNavigate } from "react-router-dom";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { ImCross } from "react-icons/im";
// import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
// import { IoMdCheckbox } from "react-icons/io"; //check
// function AllEmployees() {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [isChecked, setIsChecked] = useState({});
//   const [headerChecked, setHeaderChecked] = useState(false);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] =
//     useState(false);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [newEmployee, setNewEmployee] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phoneNumber: "",
//     role: "",
//     employeeId: "",
//     joinDate: "",
//     panNumber: "",
//     aadharCardNumber: "",
//     dob: "",
//     personalEmail: "",
//     designation: "",
//     bloodGroup: "",
//   });
//   const [editEmployeeId, setEditEmployeeId] = useState(null);
//   const [isPopupOpen, setIsPopupOpen] = useState(false);
//   const jwt = localStorage.getItem("hrJwt");
//   const navigate = useNavigate();

//   // useEffect(() => {
//   //   if (!jwt) {
//   //     navigate("/login");
//   //     return;
//   //   }
//   //   fetchEmployees();
//   // }, [jwt]);

//   const fetchEmployees = async () => {
//     try {
//       const response = await axios.get(
//         `${API_BASE_URL}/auth/all-users`,
//         {
//           headers: {
//             Authorization: `Bearer ${jwt}`,
//           },
//         }
//       );
//       setEmployees(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//       setErrorMessage("Error fetching employees");
//       setTimeout(() => setErrorMessage(""), 3000); // add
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

//   const generatePassword = (length = 12) => {
//     const characters =
//       "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
//     let password = "";
//     for (let i = 0; i < length; i++) {
//       const randomIndex = Math.floor(Math.random() * characters.length);
//       password += characters[randomIndex];
//     }
//     return password;
//   };

//   const handleInvite = async (employee) => {
//     try {
//       const password = generatePassword();
//       const response = await axios.post(`${API_BASE_URL}/employee/register`, {
//         firstName: employee.firstName,
//         lastName: employee.lastName,
//         email: employee.email,
//         phoneNumber: employee.phoneNumber,
//         role: employee.role,
//         employeeId: employee.employeeId,
//         joinDate: employee.joinDate,
//         aadharCardNumber: employee.aadharCardNumber,
//         panNumber: employee.panNumber,
//         dob: employee.dob,
//         personalEmail: employee.personalEmail,
//         designation: employee.designation,
//         bloodGroup: employee.bloodGroup,
//         password,
//       });
//       setEmployees((prev) => [...prev, response.data]);
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       closeModal();
//       fetchEmployees();
//       console.log("Invite sent:", response.data);
//     } catch (error) {
//       console.error("Error sending invite:", error);
//       setErrorMessage("Error sending invite");
//       setTimeout(() => setErrorMessage(""), 3000);
//     }
//   };

//   const handleEditEmployee = (employee) => {
//     setNewEmployee({
//       firstName: employee.firstName,
//       lastName: employee.lastName,
//       email: employee.email,
//       phoneNumber: employee.phoneNumber,
//       role: employee.role,
//       employeeId: employee.employeeId,
//       joinDate: employee.joinDate,
//       aadharCardNumber: employee.aadharCardNumber,
//       panNumber: employee.panNumber,
//       dob: employee.dob,
//       personalEmail: employee.personalEmail,
//       designation: employee.designation,
//       bloodGroup: employee.bloodGroup,
//     });
//     setEditEmployeeId(employee.employeeId);
//     setShowModal(true);
//   };

//   const handleUpdateEmployee = async () => {
//     try {
//       const response = await axios.put(
//         `${API_BASE_URL}/employee/update/${editEmployeeId}`,
//         newEmployee
//       );
//       setEmployees((prev) =>
//         prev.map((emp) =>
//           emp.employeeId === editEmployeeId ? response.data : emp
//         )
//       );
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       closeModal();
//     } catch (error) {
//       console.error("Error updating employee:", error);
//       setErrorMessage("Error updating employee");
//       setTimeout(() => setErrorMessage(""), 3000);
//     }
//   };

//   const handleDeleteEmployee = async (employeeId) => {
//     try {
//       await axios.delete(`${API_BASE_URL}/employee/delete/${employeeId}`);
//       setEmployees((prev) =>
//         prev.filter((employee) => employee.employeeId !== employeeId)
//       );
//       setShowDeleteSuccessMessage(true);
//       setTimeout(() => setShowDeleteSuccessMessage(false), 3000);
//     } catch (error) {
//       console.error("Error deleting employee:", error);
//       setErrorMessage("Error deleting employee");
//       setTimeout(() => setErrorMessage(""), 3000);
//     }
//   };

//   const handleAddEmployee = () => {
//     setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);
//     setNewEmployee({
//       employeeId: "",
//       firstName: "",
//       lastName: "",
//       joinDate: "",
//       phoneNumber: "",
//       bloodGroup: "",
//       personalEmail: "",
//       email: "",
//       dob: "",
//       designation: "",
//       role: "",
//       panNumber: "",
//       aadharCardNumber: "",
//       profileImage: "",
//     });
//     setShowModal(false);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setNewEmployee({
//       firstName: "",
//       lastName: "",
//       personalEmail: "",
//       email: "",
//       phoneNumber: "",
//       role: "",
//       employeeId: "",
//       joinDate: "",
//       panNumber: "",
//       bloodGroup: "",
//       aadharCardNumber: "",
//       designation: "",
//       dob: "",
//     });
//     setEditEmployeeId(null);
//   };

//   const handleCheckboxChange = (id) => {
//     setIsChecked((prevState) => {
//       const newState = { ...prevState, [id]: !prevState[id] };

//       // Update the header checkbox based on all row checkboxes
//       const allChecked = employees.every(
//         (employee) => newState[employee.employeeId]
//       );
//       setHeaderChecked(allChecked);

//       return newState;
//     });
//   };

//   const handleHeaderCheckboxChange = () => {
//     const newCheckedState = !headerChecked;
//     setHeaderChecked(newCheckedState);

//     const newIsChecked = {};
//     employees.forEach((employee) => {
//       newIsChecked[employee.employeeId] = newCheckedState;
//     });
//     setIsChecked(newIsChecked);
//   };

//   const excelDateToJSDate = (serial) => {
//     const excelEpoch = new Date(Date.UTC(1900, 0, 0)); // Excel epoch date
//     const jsDate = new Date(excelEpoch.getTime() + (serial - 1) * 86400 * 1000); // Convert days to ms
//     // Handle special case where Excel considers 1900 a leap year
//     if (serial < 60) {
//       jsDate.setDate(jsDate.getDate() - 1); // Adjust for leap year bug
//     }
//     return jsDate.toISOString().split("T")[0]; // Return date in YYYY-MM-DD format
//   };

//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     const reader = new FileReader();

//     reader.onload = async (event) => {
//       try {
//         const arrayBuffer = event.target.result;
//         const workbook = XLSX.read(arrayBuffer, { type: "array" });
//         const sheetName = workbook.SheetNames[0];
//         const sheet = workbook.Sheets[sheetName];
//         const data = XLSX.utils.sheet_to_json(sheet);
//         const existingEmployeeIds = new Set(
//           employees.map((emp) => emp.employeeId)
//         );
//         const newEmployees = [];

//         // Format the data as needed and generate passwords
//         const formattedData = data.map((item) => {
//           const password = generatePassword();
//           return {
//             employee: {
//               firstName: item["First Name"],
//               lastName: item["Last Name"],
//               email: item["Official Email ID"],
//               phoneNumber: item["Contact No"],
//               role: item["Role"],
//               employeeId: item["Emp ID"],
//               joinDate: excelDateToJSDate(item["DOJ"]),
//               aadharCardNumber: item["Aadhar Card Number"],
//               personalEmail: item["Personal Email ID"],
//               bloodGroup: item["Blood Group"],
//               dob: excelDateToJSDate(item["DOB"]),
//               panNumber: item["PAN Number"],
//               designation: item["Designation"],
//             },
//             password: password, // Include the generated password
//           };
//         });

//         const employeesToAdd = formattedData.filter(
//           (employee) => !existingEmployeeIds.has(employee.employeeId)
//         );

//         if (employeesToAdd.length === 0) {
//           setErrorMessage("No new employees to add");
//           setTimeout(() => setErrorMessage(""), 3000);
//           return;
//         }

//         setShowSuccessMessage(true);
//         setTimeout(() => setShowSuccessMessage(false), 3000);
//         fetchEmployees();
//       } catch (error) {
//         console.error("Error processing file:", error);
//         setErrorMessage("Error processing file");
//         setTimeout(() => setErrorMessage(""), 3000);
//       } finally {
//         setIsPopupOpen(false); // Close the popup after processing
//       }
//     };

//     reader.readAsArrayBuffer(file); // Use readAsArrayBuffer for binary files
//   };
//   const handleDownload = () => {
//     const worksheet = XLSX.utils.json_to_sheet(employees);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");
//     XLSX.writeFile(workbook, "employees.xlsx");
//   };

//   return (
//     <>
//       <div id="main" className=" p-4 min-h-screen  mt-4 ">
//         <div className=" mb-4">
//           <p className="text-[#0098f1] text-sm lg:text-lg font-bold mb-4">
//             Hr Management / Employee / All Employees
//           </p>
//         </div>

//         <div className="flex flex-col lg:flex-row justify-end mb-4 space-y-2 lg:space-y-0 lg:space-x-2">
//           <div
//             id="addemployee"
//             className="w-full lg:w-auto inline-block h-[48px] rounded-lg justify-end text-center items-center bg-[#0098f1]"
//           >
//             <button
//               type="button"
//               className="flex justify-center items-center w-full lg:w-[186px] h-[48px] text-white"
//               onClick={() => setShowModal(true)}
//             >
//               <FiPlusCircle className="text-2xl font-bold mr-2 bg-[#0098f1]" />
//               Add Employee
//             </button>
//           </div>
//           <div
//             id="importexcel"
//             className="w-full lg:w-auto inline-block h-[48px] rounded-lg justify-end items-center bg-[#0098f1]"
//           >
//             <button
//               type="button"
//               className="flex justify-center items-center w-full lg:w-[186px] h-[48px] text-white"
//               onClick={() => setIsPopupOpen(true)}
//             >
//               <LuImport className="text-2xl font-bold mr-2 bg-[#0098f1]" />
//               Import Employee
//             </button>
//           </div>
//           <div
//             id="downloadData"
//             className="w-full lg:w-auto inline-block h-[48px] rounded-lg justify-end items-center bg-[#0098f1]"
//           >
//             <button
//               type="button"
//               className="flex justify-center items-center w-full lg:w-[186px] h-[48px] text-white"
//               onClick={handleDownload}
//             >
//               <FiUpload className="text-2xl font-bold mr-2 bg-[#0098f1]" />
//               Download Data
//             </button>
//           </div>
//         </div>

//         <div
//           id="table"
//           className="  overflow-x-scroll overflow-y-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#0098f1] pt-4 mx-4"
//         >
//           {loading ? (
//             <div>Loading...</div>
//           ) : (
//             <table className="min-w-full max-w-3xl mx-auto text-nowrap">
//               <thead className="bg-[#0098f1] text-white ">

//                 <tr className="border border-[#0098F1] text-center">
//                   <th className=" border-r border-white text-sm font-medium text-nowrap">
//                     <img
//                       src={headerChecked ? checkbox : uncheckbox}
//                       alt="Header Checkbox"
//                       onClick={handleHeaderCheckboxChange}
//                       className=""
//                     />
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     SL.NO
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Profile
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     {" "}
//                     ID
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Name
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     DOJ
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Contact No
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Blood Group
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Personal Email ID
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Official Mail ID{" "}
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     DOB
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Designation
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Role
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     PAN Number
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Aadhar Card Number
//                   </th>
//                   <th className="py-2 px-2 border-r border-white text-sm font-medium text-nowrap">
//                     Invite
//                   </th>
//                   <th className="py-2 px-2 text-sm font-medium text-nowrap">

//                     Action
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {employees.map((employee, index) => (

//                   <tr key={employee.employeeId}>
//                     <td
//                       onClick={() => handleCheckboxChange(employee.employeeId)}
//                       className="py-2 px-2 border-r border-[#0098f1]"
//                     >
//                       {isChecked[employee.employeeId] ? (
//                         <IoMdCheckbox className="text-[#0098f1] w-7 h-7  " />
//                       ) : (
//                         <MdOutlineCheckBoxOutlineBlank className="w-7 h-7" />
//                       )}
//                     </td>

//                     <td className="py-2 px-2 border-r border-[#0098f1]">{index + 1}</td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">

//                       <img
//                         src={employee.profileImage}
//                         alt="profile"
//                         className="w-12 h-12 rounded-full"
//                       />
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.employeeId}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.firstName} {employee.lastName}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.joinDate}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.phoneNumber}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.bloodGroup}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.personalEmail}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.email}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.dob}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.designation}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.role}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.panNumber}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {employee.aadharCardNumber}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       <button
//                         className="bg-blue-500 text-white p-2 rounded"
//                         onClick={() => handleInvite(employee)}
//                       >
//                         Invite
//                       </button>
//                     </td>
//                     <td className="flex justify-center mt-5">
//                       <FiEdit
//                         className="text-blue-600 cursor-pointer mr-2"
//                         onClick={() => handleEditEmployee(employee)}
//                       />
//                       <FiTrash2
//                         className="text-red-600 cursor-pointer"
//                         onClick={() =>
//                           handleDeleteEmployee(employee.employeeId)
//                         }
//                       />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//       {/* Add/Edit Employee Modal */}
//       {showModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 h-[400px] overflow-y-scroll rounded-lg w-1/3">
//             <h2 className="text-xl font-bold mb-4">
//               {editEmployeeId ? "Edit Employee" : "Add Employee"}
//             </h2>
//             <form>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Employee ID</label>
//                 <input
//                   type="text"
//                   name="employeeId"
//                   value={newEmployee.employeeId}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">First Name</label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={newEmployee.firstName}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Last Name</label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={newEmployee.lastName}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Joining Date</label>
//                 <input
//                   type="date"
//                   name="joinDate"
//                   value={newEmployee.joinDate}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Blood Group</label>
//                 <input
//                   type="text"
//                   name="bloodGroup"
//                   value={newEmployee.bloodGroup}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Personal Email</label>
//                 <input
//                   type="email"
//                   name="personalEmail"
//                   value={newEmployee.personalEmail}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Official Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={newEmployee.email}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Phone</label>
//                 <input
//                   type="text"
//                   name="phoneNumber"
//                   value={newEmployee.phoneNumber}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">DOB</label>
//                 <input
//                   type="date"
//                   name="dob"
//                   value={newEmployee.dob}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Designation</label>
//                 <input
//                   type="text"
//                   name="designation"
//                   value={newEmployee.designation}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">Role</label>
//                 <input
//                   type="text"
//                   name="role"
//                   value={newEmployee.role}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">PAN Number</label>
//                 <input
//                   type="text"
//                   name="panNumber"
//                   value={newEmployee.panNumber}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">
//                   Aadhar Card Number
//                 </label>
//                 <input
//                   type="text"
//                   name="aadharCardNumber"
//                   value={newEmployee.aadharCardNumber}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full"
//                 />
//               </div>

//               <div className="flex justify-end">
//                 <button
//                   type="button"
//                   onClick={
//                     editEmployeeId ? handleUpdateEmployee : handleAddEmployee
//                   }
//                   className="bg-blue-500 text-white px-4 py-2 rounded"
//                 >
//                   {editEmployeeId ? "Update" : "Add"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Import Employees Popup */}
//       {isPopupOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-75">
//           <div className="bg-white p-6 rounded-lg shadow-lg">
//             <h2 className="text-xl font-bold mb-4">Import Employees</h2>
//             <input
//               type="file"
//               accept=".xlsx, .xls"
//               onChange={handleFileUpload}
//               className="mb-4"
//             />
//             <button
//               type="button"
//               onClick={() => setIsPopupOpen(false)}
//               className="bg-gray-500 text-white px-4 py-2 rounded"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#0098f1] p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             Employee added/updated successfully!
//           </div>
//         </div>
//       )}

//       {showDeleteSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-600 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             Employee Removed successfully!
//           </div>
//         </div>
//       )}

//       {errorMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-600 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <ImCross className="inline-block text-4xl" />
//             </h2>
//             {errorMessage}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default AllEmployees;









// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import api from "../../../../services/api";
// import uncheckbox from "../../../../assets/hr/employee/checkbox/uncheck.png";
// import checkbox from "../../../../assets/hr/employee/checkbox/checkbox.png";
// import { FiPlusCircle, FiEdit, FiTrash2, FiUpload } from "react-icons/fi";
// import { LuImport } from "react-icons/lu";
// import * as XLSX from "xlsx";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { ImCross } from "react-icons/im";
// import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
// import { IoMdCheckbox } from "react-icons/io";

// const EMPTY_EMPLOYEE = {
//   employeeId: "",
//   firstName: "",
//   lastName: "",
//   joinDate: "",
//   phoneNumber: "",
//   bloodGroup: "",
//   personalEmail: "",
//   email: "",
//   dob: "",
//   designation: "",
//   role: "employee",
//   panNumber: "",
//   aadharCardNumber: "",
//   profileImage: "",
// };

// function AllEmployees() {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [isChecked, setIsChecked] = useState({});
//   const [headerChecked, setHeaderChecked] = useState(false);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [newEmployee, setNewEmployee] = useState(EMPTY_EMPLOYEE);
//   const [editEmployeeId, setEditEmployeeId] = useState(null);
//   const [isPopupOpen, setIsPopupOpen] = useState(false);

//   React.useEffect(() => {
//     fetchEmployees();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const showError = (msg, ms = 3000) => {
//     setErrorMessage(msg);
//     setTimeout(() => setErrorMessage(""), ms);
//   };

//   const fetchEmployees = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/employee/getAllEmployee");
//       setEmployees(Array.isArray(response.data) ? response.data : []);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//       showError(error.response?.data?.detail || "Error fetching employees");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEmployee((prev) => ({ ...prev, [name]: value }));
//   };

//   const generatePassword = (length = 12) => {
//     const chars =
//       "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
//     let p = "";
//     for (let i = 0; i < length; i++) {
//       p += chars[Math.floor(Math.random() * chars.length)];
//     }
//     return p;
//   };

//   const handleAddEmployee = async () => {
//     try {
//       const response = await api.post("/employee/register", newEmployee);
//       setEmployees((prev) => [...prev, response.data]);
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       console.error("Error adding employee:", error);
//       showError(error.response?.data?.detail || "Error adding employee", 4000);
//     }
//   };

//   const handleInvite = async (employee) => {
//     try {
//       const password = generatePassword();
//       const payload = {
//         employeeId: employee.employeeId,
//         firstName: employee.firstName,
//         lastName: employee.lastName,
//         joinDate: employee.joinDate,
//         phoneNumber: employee.phoneNumber,
//         bloodGroup: employee.bloodGroup,
//         personalEmail: employee.personalEmail,
//         email: employee.email,
//         dob: employee.dob,
//         designation: employee.designation,
//         role: employee.role,
//         panNumber: employee.panNumber,
//         aadharCardNumber: employee.aadharCardNumber,
//         password,
//       };
//       const response = await api.post("/employee/register", payload);
//       setEmployees((prev) => [...prev, response.data]);
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       fetchEmployees();
//     } catch (error) {
//       console.error("Error sending invite:", error);
//       showError(error.response?.data?.detail || "Error sending invite", 4000);
//     }
//   };

//   const handleEditEmployee = (employee) => {
//     setNewEmployee({
//       employeeId: employee.employeeId || "",
//       firstName: employee.firstName || "",
//       lastName: employee.lastName || "",
//       joinDate: employee.joinDate || "",
//       phoneNumber: employee.phoneNumber || "",
//       bloodGroup: employee.bloodGroup || "",
//       personalEmail: employee.personalEmail || "",
//       email: employee.email || "",
//       dob: employee.dob || "",
//       designation: employee.designation || "",
//       role: employee.role || "employee",
//       panNumber: employee.panNumber || "",
//       aadharCardNumber: employee.aadharCardNumber || "",
//       profileImage: employee.profileImage || "",
//     });
//     setEditEmployeeId(employee.employeeId);
//     setShowModal(true);
//   };

//   const handleUpdateEmployee = async () => {
//     try {
//       const response = await api.put(
//         `/employee/update/${editEmployeeId}`,
//         newEmployee
//       );
//       setEmployees((prev) =>
//         prev.map((emp) =>
//           emp.employeeId === editEmployeeId ? response.data : emp
//         )
//       );
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       console.error("Error updating employee:", error);
//       showError(error.response?.data?.detail || "Error updating employee", 4000);
//     }
//   };

//   const handleDeleteEmployee = async (employeeId) => {
//     if (!employeeId) return;
//     try {
//       await api.delete(`/employee/delete/${employeeId}`);
//       setEmployees((prev) =>
//         prev.filter(
//           (e) => e.employeeId !== employeeId && e.ID !== employeeId
//         )
//       );
//       setShowDeleteSuccessMessage(true);
//       setTimeout(() => setShowDeleteSuccessMessage(false), 3000);
//     } catch (error) {
//       console.error("Error deleting employee:", error);
//       showError(error.response?.data?.detail || "Error deleting employee", 4000);
//     }
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setNewEmployee(EMPTY_EMPLOYEE);
//     setEditEmployeeId(null);
//   };

//   const handleCheckboxChange = (id) => {
//     setIsChecked((prev) => {
//       const next = { ...prev, [id]: !prev[id] };
//       setHeaderChecked(employees.every((e) => next[e.employeeId]));
//       return next;
//     });
//   };

//   const handleHeaderCheckboxChange = () => {
//     const next = !headerChecked;
//     setHeaderChecked(next);
//     const map = {};
//     employees.forEach((e) => {
//       map[e.employeeId] = next;
//     });
//     setIsChecked(map);
//   };

//   const excelDateToJSDate = (serial) => {
//     if (typeof serial === "string" && serial.includes("-")) return serial;
//     const epoch = new Date(Date.UTC(1900, 0, 0));
//     const js = new Date(epoch.getTime() + (serial - 1) * 86400 * 1000);
//     if (serial < 60) js.setDate(js.getDate() - 1);
//     return js.toISOString().split("T")[0];
//   };

//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();

//     reader.onload = async (event) => {
//       try {
//         const workbook = XLSX.read(event.target.result, { type: "array" });
//         const sheet = workbook.Sheets[workbook.SheetNames[0]];
//         const rows = XLSX.utils.sheet_to_json(sheet);

//         const existing = new Set(employees.map((x) => x.employeeId));
//         let added = 0;

//         for (const row of rows) {
//           const payload = {
//             employeeId: row["Emp ID"] || "",
//             firstName: row["First Name"] || "",
//             lastName: row["Last Name"] || "",
//             email: row["Official Email ID"] || "",
//             phoneNumber: row["Contact No"] || "",
//             role: row["Role"] || "employee",
//             joinDate: row["DOJ"] ? excelDateToJSDate(row["DOJ"]) : null,
//             aadharCardNumber: row["Aadhar Card Number"] || "",
//             personalEmail: row["Personal Email ID"] || "",
//             bloodGroup: row["Blood Group"] || "",
//             dob: row["DOB"] ? excelDateToJSDate(row["DOB"]) : null,
//             panNumber: row["PAN Number"] || "",
//             designation: row["Designation"] || "",
//           };

//           if (payload.employeeId && existing.has(payload.employeeId)) continue;

//           try {
//             await api.post("/employee/register", payload);
//             added += 1;
//           } catch (err) {
//             console.error("Row failed:", payload, err.response?.data);
//           }
//         }

//         if (added === 0) {
//           showError("No new employees to add");
//         } else {
//           setShowSuccessMessage(true);
//           setTimeout(() => setShowSuccessMessage(false), 3000);
//           fetchEmployees();
//         }
//       } catch (error) {
//         console.error("Error processing file:", error);
//         showError("Error processing file");
//       } finally {
//         setIsPopupOpen(false);
//       }
//     };

//     reader.readAsArrayBuffer(file);
//   };

//   const handleDownload = () => {
//     const worksheet = XLSX.utils.json_to_sheet(employees);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");
//     XLSX.writeFile(workbook, "employees.xlsx");
//   };

//   const avatarFor = (emp) => {
//     if (emp.profileImage) return emp.profileImage;
//     const n = `${emp.firstName || ""} ${emp.lastName || ""}`.trim() || "User";
//     return `https://ui-avatars.com/api/?background=0098f1&color=fff&name=${encodeURIComponent(
//       n
//     )}`;
//   };

//   return (
//     <>
//       <div id="main" className="p-4 min-h-screen mt-4">
//         <div className="mb-4">
//           <p className="text-[#0098f1] text-sm lg:text-lg font-bold mb-4">
//             Hr Management / Employee / All Employees
//           </p>
//         </div>

//         <div className="flex flex-col lg:flex-row justify-end mb-4 space-y-2 lg:space-y-0 lg:space-x-2">
//           <button
//             type="button"
//             className="flex justify-center items-center w-full lg:w-[186px] h-[48px] text-white rounded-lg bg-[#0098f1]"
//             onClick={() => setShowModal(true)}
//           >
//             <FiPlusCircle className="text-2xl font-bold mr-2" />
//             Add Employee
//           </button>
//           <button
//             type="button"
//             className="flex justify-center items-center w-full lg:w-[186px] h-[48px] text-white rounded-lg bg-[#0098f1]"
//             onClick={() => setIsPopupOpen(true)}
//           >
//             <LuImport className="text-2xl font-bold mr-2" />
//             Import Employee
//           </button>
//           <button
//             type="button"
//             className="flex justify-center items-center w-full lg:w-[186px] h-[48px] text-white rounded-lg bg-[#0098f1]"
//             onClick={handleDownload}
//           >
//             <FiUpload className="text-2xl font-bold mr-2" />
//             Download Data
//           </button>
//         </div>

//         <div
//           id="table"
//           className="overflow-x-scroll overflow-y-scroll pt-4 mx-4"
//         >
//           {loading ? (
//             <div>Loading...</div>
//           ) : (
//             <table className="min-w-full max-w-3xl mx-auto text-nowrap">
//               <thead className="bg-[#0098f1] text-white">
//                 <tr className="border border-[#0098F1] text-center">
//                   <th className="border-r border-white text-sm font-medium">
//                     <img
//                       src={headerChecked ? checkbox : uncheckbox}
//                       alt="Header"
//                       onClick={handleHeaderCheckboxChange}
//                       className="cursor-pointer"
//                     />
//                   </th>
//                   {[
//                     "SL.NO", "Profile", "ID", "Name", "DOJ", "Contact No",
//                     "Blood Group", "Personal Email ID", "Official Mail ID",
//                     "DOB", "Designation", "Role", "PAN Number",
//                     "Aadhar Card Number", "Invite", "Action",
//                   ].map((h) => (
//                     <th
//                       key={h}
//                       className="py-2 px-2 border-r border-white text-sm font-medium"
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {employees.length === 0 && (
//                   <tr>
//                     <td colSpan={17} className="text-center p-6">
//                       No employees found
//                     </td>
//                   </tr>
//                 )}
//                 {employees.map((emp, index) => (
//                   <tr key={emp.employeeId || index}>
//                     <td
//                       onClick={() => handleCheckboxChange(emp.employeeId)}
//                       className="py-2 px-2 border-r border-[#0098f1] cursor-pointer"
//                     >
//                       {isChecked[emp.employeeId] ? (
//                         <IoMdCheckbox className="text-[#0098f1] w-7 h-7" />
//                       ) : (
//                         <MdOutlineCheckBoxOutlineBlank className="w-7 h-7" />
//                       )}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {index + 1}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       <img
//                         src={avatarFor(emp)}
//                         alt="profile"
//                         className="w-12 h-12 rounded-full"
//                       />
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.employeeId}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.firstName} {emp.lastName}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.joinDate}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.phoneNumber}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.bloodGroup}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.personalEmail}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.email}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.dob}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.designation}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.role}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.panNumber}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       {emp.aadharCardNumber}
//                     </td>
//                     <td className="py-2 px-2 border-r border-[#0098f1]">
//                       <button
//                         className="bg-blue-500 text-white p-2 rounded"
//                         onClick={() => handleInvite(emp)}
//                       >
//                         Invite
//                       </button>
//                     </td>
//                     <td className="flex justify-center mt-5">
//                       <FiEdit
//                         className="text-blue-600 cursor-pointer mr-2"
//                         onClick={() => handleEditEmployee(emp)}
//                       />
//                       <FiTrash2
//                         className="text-red-600 cursor-pointer"
//                         onClick={() =>
//                           handleDeleteEmployee(emp.employeeId || emp.ID)
//                         }
//                       />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>

//       {/* Add/Edit Modal */}
//       {showModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-white p-6 max-h-[85vh] overflow-y-scroll rounded-lg w-1/3">
//             <h2 className="text-xl font-bold mb-4">
//               {editEmployeeId ? "Edit Employee" : "Add Employee"}
//             </h2>
//             <form onSubmit={(e) => e.preventDefault()}>
//               {[
//                 ["employeeId", "Employee ID", "text"],
//                 ["firstName", "First Name", "text"],
//                 ["lastName", "Last Name", "text"],
//                 ["joinDate", "Joining Date", "date"],
//                 ["bloodGroup", "Blood Group", "text"],
//                 ["personalEmail", "Personal Email", "email"],
//                 ["email", "Official Email", "email"],
//                 ["phoneNumber", "Phone", "text"],
//                 ["dob", "DOB", "date"],
//                 ["designation", "Designation", "text"],
//                 ["role", "Role", "text"],
//                 ["panNumber", "PAN Number", "text"],
//                 ["aadharCardNumber", "Aadhar Card Number", "text"],
//               ].map(([field, label, type]) => (
//                 <div className="mb-4" key={field}>
//                   <label className="block text-gray-700">{label}</label>
//                   <input
//                     type={type}
//                     name={field}
//                     value={newEmployee[field] ?? ""}
//                     onChange={handleInputChange}
//                     disabled={editEmployeeId && field === "employeeId"}
//                     className="border p-2 w-full"
//                   />
//                 </div>
//               ))}
//               <div className="flex justify-end">
//                 <button
//                   type="button"
//                   onClick={
//                     editEmployeeId ? handleUpdateEmployee : handleAddEmployee
//                   }
//                   className="bg-blue-500 text-white px-4 py-2 rounded"
//                 >
//                   {editEmployeeId ? "Update" : "Add"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Import Modal */}
//       {isPopupOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-75 z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg">
//             <h2 className="text-xl font-bold mb-4">Import Employees</h2>
//             <input
//               type="file"
//               accept=".xlsx, .xls"
//               onChange={handleFileUpload}
//               className="mb-4"
//             />
//             <button
//               type="button"
//               onClick={() => setIsPopupOpen(false)}
//               className="bg-gray-500 text-white px-4 py-2 rounded"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {showSuccessMessage && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#0098f1] p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <div className="mt-4">Employee added/updated successfully!</div>
//           </div>
//         </div>
//       )}

//       {showDeleteSuccessMessage && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-600 p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <div className="mt-4">Employee removed successfully!</div>
//           </div>
//         </div>
//       )}

//       {errorMessage && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-600 p-8 rounded-lg text-center text-white">
//             <ImCross className="inline-block text-4xl" />
//             <div className="mt-4">{errorMessage}</div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default AllEmployees;






// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import api from "../../../../services/api";
// import * as XLSX from "xlsx";
// import { toast } from "react-toastify";
// import {
//   FiPlusCircle, FiEdit, FiTrash2, FiUpload, FiSearch, FiGrid, FiList,
//   FiX, FiMail, FiPhone, FiCalendar, FiBriefcase, FiCreditCard, FiUserPlus,
//   FiFilter, FiChevronDown, FiMoreVertical, FiDownloadCloud, FiCheckSquare, FiUsers
// } from "react-icons/fi";
// import { LuImport } from "react-icons/lu";
// import { useTheme } from "../../../../context/ThemeContext";

// const EMPTY_EMPLOYEE = {
//   employeeId: "",
//   firstName: "",
//   lastName: "",
//   joinDate: "",
//   phoneNumber: "",
//   bloodGroup: "",
//   personalEmail: "",
//   email: "",
//   dob: "",
//   designation: "",
//   role: "employee",
//   panNumber: "",
//   aadharCardNumber: "",
//   profileImage: "",
// };

// const ROLES = ["All Roles", "employee", "hr_admin", "admin", "super_admin", "manager"];

// // ─── Helper Functions ───
// const generatePassword = (length = 12) => {
//   const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
//   let p = "";
//   for (let i = 0; i < length; i++) p += chars[Math.floor(Math.random() * chars.length)];
//   return p;
// };

// const excelDateToJSDate = (serial) => {
//   if (typeof serial === "string" && serial.includes("-")) return serial;
//   const epoch = new Date(Date.UTC(1900, 0, 0));
//   const js = new Date(epoch.getTime() + (serial - 1) * 86400 * 1000);
//   if (serial < 60) js.setDate(js.getDate() - 1);
//   return js.toISOString().split("T")[0];
// };

// const formatRole = (role) => {
//   if (!role) return "Employee";
//   return role.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
// };

// // ─── Grid Card Component ───
// const EmployeeCard = ({ emp, onEdit, onDelete, onInvite, primaryHex }) => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const fullName = `${emp.firstName || ""} ${emp.lastName || ""}`.trim() || "Unknown";
//   const avatar =
//     emp.profileImage ||
//     `https://ui-avatars.com/api/?background=f1f5f9&color=${primaryHex}&name=${encodeURIComponent(
//       fullName
//     )}&size=128`;

//   return (
//     <div className="rounded-2xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col overflow-hidden relative backdrop-blur-xl"
//          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
//       {/* Top Banner */}
//       <div className="h-20 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] relative">
//         <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
//         <div className="absolute top-3 right-3">
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-[var(--primary)] flex items-center justify-center transition-all shadow-sm"
//           >
//             <FiMoreVertical size={16} />
//           </button>

//           {menuOpen && (
//             <>
//               <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
//               <div className="absolute right-0 top-10 w-32 rounded-xl shadow-xl border overflow-hidden z-20 py-1 animate-in fade-in zoom-in-95 backdrop-blur-xl"
//                    style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
//                 <button
//                   onClick={() => { setMenuOpen(false); onEdit(emp); }}
//                   className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-colors hover:bg-black/5"
//                   style={{ color: "var(--glass-text)" }}
//                 >
//                   <FiEdit size={12} /> Edit
//                 </button>
//                 <button
//                   onClick={() => { setMenuOpen(false); onDelete(emp.employeeId); }}
//                   className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50/50"
//                 >
//                   <FiTrash2 size={12} /> Delete
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Avatar */}
//       <div className="flex justify-center -mt-10 mb-3 relative z-10">
//         <img
//           src={avatar}
//           alt={fullName}
//           className="w-20 h-20 rounded-full ring-4 shadow-md object-cover"
//           style={{ borderColor: "var(--glass-bg)", background: "var(--glass-bg)" }}
//         />
//       </div>

//       {/* Info */}
//       <div className="px-5 pb-5 flex-1 flex flex-col text-center">
//         <h3 className="text-lg font-bold leading-tight truncate" style={{ color: "var(--glass-text)" }}>{fullName}</h3>
//         <p className="text-sm font-medium text-[var(--primary)] mb-1 truncate">
//           {emp.designation || "No Designation"}
//         </p>

//         <div className="mt-2 flex flex-wrap justify-center gap-1.5 mb-4">
//           <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border"
//                 style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)", borderColor: "rgba(var(--primary-rgb), 0.2)" }}>
//             {formatRole(emp.role)}
//           </span>
//           {emp.bloodGroup && (
//             <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-500 border border-rose-500/20">
//               {emp.bloodGroup}
//             </span>
//           )}
//         </div>

//         {/* Contact Details */}
//         <div className="space-y-2 text-left rounded-xl p-3 text-xs border flex-1 mb-4 backdrop-blur-sm"
//              style={{ background: "rgba(0,0,0,0.02)", borderColor: "var(--glass-border)", color: "var(--glass-text-muted)" }}>
//           <div className="flex items-center gap-2">
//             <FiMail className="opacity-60 flex-shrink-0" />
//             <span className="truncate">{emp.email || "No official email"}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <FiPhone className="opacity-60 flex-shrink-0" />
//             <span className="truncate">{emp.phoneNumber || "No contact"}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <FiCalendar className="opacity-60 flex-shrink-0" />
//             <span>Joined: {emp.joinDate || "N/A"}</span>
//           </div>
//         </div>

//         {/* Invite Button */}
//         <button
//           onClick={() => onInvite(emp)}
//           className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-black/5"
//           style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}
//         >
//           <FiUserPlus size={14} /> Send Invite
//         </button>
//       </div>
//     </div>
//   );
// };

// // ─── Main Component ───
// function AllEmployees() {
//   const { theme, themes } = useTheme();
//   const primaryHex = (themes[theme]?.primary || "#0098F1").replace("#", "");

//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [isPopupOpen, setIsPopupOpen] = useState(false);

//   // View & Filter State
//   const [viewMode, setViewMode] = useState("grid");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterRole, setFilterRole] = useState("All Roles");

//   // Selection State (for Table view)
//   const [isChecked, setIsChecked] = useState({});
//   const [headerChecked, setHeaderChecked] = useState(false);

//   // Form State
//   const [newEmployee, setNewEmployee] = useState(EMPTY_EMPLOYEE);
//   const [editEmployeeId, setEditEmployeeId] = useState(null);

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get("/employee/getAllEmployee");
//       setEmployees(Array.isArray(response.data) ? response.data : []);
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//       toast.error(error.response?.data?.detail || "Error fetching employees");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ─── Advanced Filtering ───
//   const filteredEmployees = useMemo(() => {
//     let result = employees;
//     if (filterRole !== "All Roles") result = result.filter((emp) => emp.role === filterRole);
//     if (searchTerm) {
//       const lower = searchTerm.toLowerCase();
//       result = result.filter(
//         (emp) =>
//           `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(lower) ||
//           (emp.email || "").toLowerCase().includes(lower) ||
//           (emp.employeeId || "").toString().toLowerCase().includes(lower) ||
//           (emp.designation || "").toLowerCase().includes(lower)
//       );
//     }
//     return result;
//   }, [employees, searchTerm, filterRole]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEmployee((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleAddEmployee = async () => {
//     try {
//       await api.post("/employee/register", newEmployee);
//       toast.success("Employee added successfully!");
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       toast.error(error.response?.data?.detail || "Error adding employee");
//     }
//   };

//   const handleInvite = async (employee) => {
//     try {
//       const password = generatePassword();
//       await api.post("/employee/register", { ...employee, password });
//       toast.success(`Invite sent to ${employee.firstName || "employee"}!`);
//       fetchEmployees();
//     } catch (error) {
//       toast.error(error.response?.data?.detail || "Error sending invite");
//     }
//   };

//   const handleEditEmployee = (employee) => {
//     setNewEmployee({
//       employeeId: employee.employeeId || "",
//       firstName: employee.firstName || "",
//       lastName: employee.lastName || "",
//       joinDate: employee.joinDate || "",
//       phoneNumber: employee.phoneNumber || "",
//       bloodGroup: employee.bloodGroup || "",
//       personalEmail: employee.personalEmail || "",
//       email: employee.email || "",
//       dob: employee.dob || "",
//       designation: employee.designation || "",
//       role: employee.role || "employee",
//       panNumber: employee.panNumber || "",
//       aadharCardNumber: employee.aadharCardNumber || "",
//       profileImage: employee.profileImage || "",
//     });
//     setEditEmployeeId(employee.employeeId);
//     setShowModal(true);
//   };

//   const handleUpdateEmployee = async () => {
//     try {
//       await api.put(`/employee/update/${editEmployeeId}`, newEmployee);
//       toast.success("Employee updated successfully!");
//       closeModal();
//       fetchEmployees();
//     } catch (error) {
//       toast.error(error.response?.data?.detail || "Error updating employee");
//     }
//   };

//   const handleDeleteEmployee = async (employeeId) => {
//     if (!employeeId) return;
//     if (!window.confirm("Are you sure you want to delete this employee?")) return;
//     try {
//       await api.delete(`/employee/delete/${employeeId}`);
//       toast.success("Employee removed successfully!");
//       fetchEmployees();
//     } catch (error) {
//       toast.error(error.response?.data?.detail || "Error deleting employee");
//     }
//   };

//   const handleBulkDelete = async () => {
//     const selectedIds = Object.keys(isChecked).filter((id) => isChecked[id]);
//     if (selectedIds.length === 0) return;
//     if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} employees?`)) return;

//     try {
//       await Promise.all(selectedIds.map((id) => api.delete(`/employee/delete/${id}`)));
//       toast.success(`${selectedIds.length} employees removed successfully!`);
//       setIsChecked({});
//       setHeaderChecked(false);
//       fetchEmployees();
//     } catch (error) {
//       toast.error("Failed to delete some employees.");
//     }
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setNewEmployee(EMPTY_EMPLOYEE);
//     setEditEmployeeId(null);
//   };

//   // ─── Checkbox logic ───
//   const handleCheckboxChange = (id) => {
//     setIsChecked((prev) => {
//       const next = { ...prev, [id]: !prev[id] };
//       setHeaderChecked(filteredEmployees.every((e) => next[e.employeeId]));
//       return next;
//     });
//   };

//   const handleHeaderCheckboxChange = () => {
//     const next = !headerChecked;
//     setHeaderChecked(next);
//     const map = {};
//     filteredEmployees.forEach((e) => { map[e.employeeId] = next; });
//     setIsChecked(map);
//   };

//   const selectedCount = Object.values(isChecked).filter(Boolean).length;

//   // ─── Excel Import / Export ───
//   const downloadTemplate = () => {
//     const templateData = [{
//       "Emp ID": "EMP-001", "First Name": "John", "Last Name": "Doe",
//       "Official Email ID": "john.doe@company.com", "Contact No": "9876543210",
//       Role: "employee", DOJ: "2023-01-15", "Aadhar Card Number": "1234 5678 9012",
//       "Personal Email ID": "john.personal@gmail.com", "Blood Group": "O+",
//       DOB: "1990-05-20", "PAN Number": "ABCDE1234F", Designation: "Software Engineer",
//     }];
//     const worksheet = XLSX.utils.json_to_sheet(templateData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Template");
//     XLSX.writeFile(workbook, "employee_import_template.xlsx");
//   };

//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();

//     reader.onload = async (event) => {
//       try {
//         const workbook = XLSX.read(event.target.result, { type: "array" });
//         const sheet = workbook.Sheets[workbook.SheetNames[0]];
//         const rows = XLSX.utils.sheet_to_json(sheet);
//         const existing = new Set(employees.map((x) => x.employeeId));
//         let added = 0;

//         for (const row of rows) {
//           const payload = {
//             employeeId: row["Emp ID"] || "", firstName: row["First Name"] || "",
//             lastName: row["Last Name"] || "", email: row["Official Email ID"] || "",
//             phoneNumber: row["Contact No"] || "", role: row["Role"] || "employee",
//             joinDate: row["DOJ"] ? excelDateToJSDate(row["DOJ"]) : null,
//             aadharCardNumber: row["Aadhar Card Number"] || "",
//             personalEmail: row["Personal Email ID"] || "",
//             bloodGroup: row["Blood Group"] || "",
//             dob: row["DOB"] ? excelDateToJSDate(row["DOB"]) : null,
//             panNumber: row["PAN Number"] || "", designation: row["Designation"] || "",
//           };
//           if (payload.employeeId && existing.has(payload.employeeId)) continue;
//           try { await api.post("/employee/register", payload); added += 1; }
//           catch (err) { console.error("Row failed:", payload, err.response?.data); }
//         }

//         if (added === 0) toast.warning("No new employees to add (duplicates skipped)");
//         else { toast.success(`Successfully imported ${added} employees!`); fetchEmployees(); }
//       } catch (error) {
//         toast.error("Error processing file. Please check the format.");
//       } finally {
//         setIsPopupOpen(false);
//         e.target.value = "";
//       }
//     };
//     reader.readAsArrayBuffer(file);
//   };

//   const handleDownload = () => {
//     const worksheet = XLSX.utils.json_to_sheet(employees);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");
//     XLSX.writeFile(workbook, "employees_export.xlsx");
//   };

//   return (
//     <>
//       <div className="p-4 min-h-screen mt-4 max-w-[1600px] mx-auto pb-24 app-bg-tint rounded-2xl">
//         {/* ─── Page Header ─── */}
//         <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//           <div>
//             <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>
//               HR · Management
//             </p>
//             <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>All Employees</h1>
//             <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//               Browse, manage, and invite your team members.
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-2">
//             <button
//               onClick={() => setShowModal(true)}
//               className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md hover:shadow-lg bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] text-white"
//             >
//               <FiPlusCircle size={16} /> Add Employee
//             </button>
//             <button
//               onClick={() => setIsPopupOpen(true)}
//               className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm backdrop-blur-md"
//               style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <LuImport size={16} /> Import
//             </button>
//             <button
//               onClick={handleDownload}
//               className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm backdrop-blur-md"
//               style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//             >
//               <FiUpload size={16} /> Export
//             </button>
//           </div>
//         </div>

//         {/* ─── Toolbar ─── */}
//         <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6 p-3 rounded-2xl border shadow-sm backdrop-blur-xl"
//              style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
//           <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
//             <div className="relative w-full sm:w-80">
//               <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={16} style={{ color: "var(--glass-text)" }} />
//               <input
//                 type="text"
//                 placeholder="Search by name, ID, or email..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full h-10 pl-9 pr-4 rounded-lg text-sm placeholder:opacity-50 outline-none transition-all focus:ring-2 focus:ring-[var(--primary)]"
//                 style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//               />
//             </div>

//             <div className="relative w-full sm:w-48">
//               <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={14} style={{ color: "var(--glass-text)" }} />
//               <select
//                 value={filterRole}
//                 onChange={(e) => setFilterRole(e.target.value)}
//                 className="w-full h-10 pl-9 pr-8 rounded-lg text-sm appearance-none outline-none transition-all font-medium cursor-pointer focus:ring-2 focus:ring-[var(--primary)]"
//                 style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//               >
//                 {ROLES.map((role) => (
//                   <option key={role} value={role}>{role === "All Roles" ? role : formatRole(role)}</option>
//                 ))}
//               </select>
//               <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none" size={14} style={{ color: "var(--glass-text)" }} />
//             </div>
//           </div>

//           <div className="flex items-center gap-4 w-full xl:w-auto justify-between xl:justify-end">
//             <span className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               Total: <span className="font-bold" style={{ color: "var(--glass-text)" }}>{filteredEmployees.length}</span>
//             </span>

//             <div className="flex p-1 rounded-lg border" style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}>
//               <button
//                 onClick={() => setViewMode("grid")}
//                 className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${
//                   viewMode === "grid" ? "shadow-sm" : "opacity-60 hover:opacity-100"
//                 }`}
//                 style={{ background: viewMode === "grid" ? "var(--glass-bg)" : "transparent", color: viewMode === "grid" ? "var(--primary)" : "var(--glass-text)" }}
//               >
//                 <FiGrid size={14} /> Grid
//               </button>
//               <button
//                 onClick={() => setViewMode("table")}
//                 className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${
//                   viewMode === "table" ? "shadow-sm" : "opacity-60 hover:opacity-100"
//                 }`}
//                 style={{ background: viewMode === "table" ? "var(--glass-bg)" : "transparent", color: viewMode === "table" ? "var(--primary)" : "var(--glass-text)" }}
//               >
//                 <FiList size={14} /> List
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* ─── Content ─── */}
//         {loading ? (
//           <div className="py-20 flex flex-col items-center justify-center rounded-2xl border backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary)] mb-4"></div>
//             <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading directory...</p>
//           </div>
//         ) : filteredEmployees.length === 0 ? (
//           <div className="py-20 flex flex-col items-center justify-center rounded-2xl border backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
//             <FiUsers size={40} className="mb-3 opacity-20" style={{ color: "var(--glass-text)" }} />
//             <p className="text-sm font-medium" style={{ color: "var(--glass-text)" }}>No employees found</p>
//             <p className="text-xs mt-1" style={{ color: "var(--glass-text-muted)" }}>Try adjusting your search or filter criteria.</p>
//           </div>
//         ) : viewMode === "grid" ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {filteredEmployees.map((emp) => (
//               <EmployeeCard
//                 key={emp.employeeId}
//                 emp={emp}
//                 onEdit={handleEditEmployee}
//                 onDelete={handleDeleteEmployee}
//                 onInvite={handleInvite}
//                 primaryHex={primaryHex}
//               />
//             ))}
//           </div>
//         ) : (
//           <div className="rounded-2xl border shadow-sm overflow-hidden flex flex-col relative backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm text-left whitespace-nowrap">
//                 <thead className="border-b" style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}>
//                   <tr>
//                     <th className="py-3 px-4 w-12 text-center">
//                       <input
//                         type="checkbox"
//                         checked={headerChecked}
//                         onChange={handleHeaderCheckboxChange}
//                         className="w-4 h-4 rounded border-slate-300 focus:ring-[var(--primary)] cursor-pointer accent-[var(--primary)]"
//                       />
//                     </th>
//                     {["Employee", "Role", "Designation", "Contact", "Official Mail", "DOJ"].map((h) => (
//                       <th key={h} className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--glass-text-muted)" }}>
//                         {h}
//                       </th>
//                     ))}
//                     <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-right" style={{ color: "var(--glass-text-muted)" }}>
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
//                   {filteredEmployees.map((emp) => (
//                     <tr key={emp.employeeId} className="hover:bg-black/5 transition-colors group">
//                       <td className="py-3 px-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={!!isChecked[emp.employeeId]}
//                           onChange={() => handleCheckboxChange(emp.employeeId)}
//                           className="w-4 h-4 rounded border-slate-300 focus:ring-[var(--primary)] cursor-pointer accent-[var(--primary)]"
//                         />
//                       </td>
//                       <td className="py-3 px-4">
//                         <div className="flex items-center gap-3">
//                           <img
//                             src={emp.profileImage || `https://ui-avatars.com/api/?background=f1f5f9&color=${primaryHex}&name=${encodeURIComponent(emp.firstName || "User")}`}
//                             alt="Profile" className="w-8 h-8 rounded-full"
//                           />
//                           <div>
//                             <p className="font-semibold" style={{ color: "var(--glass-text)" }}>{emp.firstName} {emp.lastName}</p>
//                             <p className="text-[11px] opacity-60" style={{ color: "var(--glass-text)" }}>ID: {emp.employeeId}</p>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="py-3 px-4">
//                         <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold"
//                               style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
//                           {formatRole(emp.role)}
//                         </span>
//                       </td>
//                       <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.designation || "—"}</td>
//                       <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.phoneNumber || "—"}</td>
//                       <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.email || "—"}</td>
//                       <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.joinDate || "—"}</td>
//                       <td className="py-3 px-4 text-right">
//                         <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                           <button onClick={() => handleInvite(emp)} className="text-xs font-semibold text-[var(--primary)] hover:underline px-2">Invite</button>
//                           <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)]" onClick={() => handleEditEmployee(emp)}>
//                             <FiEdit size={15} />
//                           </button>
//                           <button className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-50/50" onClick={() => handleDeleteEmployee(emp.employeeId)}>
//                             <FiTrash2 size={15} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* ─── Floating Bulk Actions Bar ─── */}
//       {viewMode === "table" && selectedCount > 0 && (
//         <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 animate-in slide-in-from-bottom-5 backdrop-blur-xl border"
//              style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
//           <div className="flex items-center gap-2 text-sm font-medium">
//             <FiCheckSquare className="text-[var(--primary)]" size={18} />
//             {selectedCount} selected
//           </div>
//           <div className="w-px h-6 opacity-20" style={{ background: "var(--glass-text)" }} />
//           <button onClick={handleBulkDelete} className="text-sm font-semibold text-rose-500 hover:text-rose-600 transition-colors flex items-center gap-1">
//             <FiTrash2 size={14} /> Delete Selected
//           </button>
//         </div>
//       )}

//       {/* ─── Add/Edit Modal ─── */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
//           <div className="w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh] backdrop-blur-xl border"
//                style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
//             <div className="flex justify-between items-center px-6 py-4 border-b flex-shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//               <h2 className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>
//                 {editEmployeeId ? "Edit Employee Profile" : "Add New Employee"}
//               </h2>
//               <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors hover:bg-black/5" style={{ color: "var(--glass-text-muted)" }}>
//                 <FiX size={18} />
//               </button>
//             </div>

//             <div className="p-6 overflow-y-auto space-y-8">
//               {/* Company Info */}
//               <div>
//                 <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
//                   <FiBriefcase className="text-[var(--primary)]" /> Company Details
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   {[
//                     { label: "Employee ID", name: "employeeId", disabled: !!editEmployeeId },
//                     { label: "First Name", name: "firstName", required: true },
//                     { label: "Last Name", name: "lastName" },
//                     { label: "Designation", name: "designation" },
//                     { label: "Joining Date", name: "joinDate", type: "date" },
//                   ].map((f) => (
//                     <div key={f.name}>
//                       <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>
//                         {f.label} {f.required && <span className="text-rose-500">*</span>}
//                       </label>
//                       <input
//                         type={f.type || "text"}
//                         name={f.name}
//                         value={newEmployee[f.name]}
//                         onChange={handleInputChange}
//                         disabled={f.disabled}
//                         className="w-full h-10 px-3 rounded-lg outline-none text-sm transition-all focus:ring-2 focus:ring-[var(--primary)] disabled:opacity-60 backdrop-blur-md"
//                         style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//                       />
//                     </div>
//                   ))}
//                   <div>
//                     <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Role</label>
//                     <select
//                       name="role"
//                       value={newEmployee.role}
//                       onChange={handleInputChange}
//                       className="w-full h-10 px-3 rounded-lg outline-none text-sm transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//                       style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//                     >
//                       {ROLES.filter((r) => r !== "All Roles").map((r) => (
//                         <option key={r} value={r} style={{ color: "#0f172a" }}>{formatRole(r)}</option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               {/* Contact Info */}
//               <div>
//                 <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
//                   <FiMail className="text-[var(--primary)]" /> Contact Information
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   {[
//                     { label: "Phone Number", name: "phoneNumber" },
//                     { label: "Official Email", name: "email", type: "email" },
//                     { label: "Personal Email", name: "personalEmail", type: "email" },
//                   ].map((f) => (
//                     <div key={f.name}>
//                       <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>{f.label}</label>
//                       <input
//                         type={f.type || "text"}
//                         name={f.name}
//                         value={newEmployee[f.name]}
//                         onChange={handleInputChange}
//                         className="w-full h-10 px-3 rounded-lg outline-none text-sm transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md"
//                         style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//                       />
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Documents */}
//               <div>
//                 <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
//                   <FiCreditCard className="text-[var(--primary)]" /> Documents & Health
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                   {[
//                     { label: "Date of Birth", name: "dob", type: "date" },
//                     { label: "Blood Group", name: "bloodGroup" },
//                     { label: "PAN Number", name: "panNumber", class: "uppercase" },
//                     { label: "Aadhar Number", name: "aadharCardNumber" },
//                   ].map((f) => (
//                     <div key={f.name}>
//                       <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>{f.label}</label>
//                       <input
//                         type={f.type || "text"}
//                         name={f.name}
//                         value={newEmployee[f.name]}
//                         onChange={handleInputChange}
//                         className={`w-full h-10 px-3 rounded-lg outline-none text-sm transition-all focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md ${f.class || ""}`}
//                         style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//                       />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-end gap-2 px-6 py-4 border-t flex-shrink-0" style={{ borderColor: "var(--glass-border)", background: "rgba(0,0,0,0.02)" }}>
//               <button onClick={closeModal} className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-black/5" style={{ color: "var(--glass-text)" }}>
//                 Cancel
//               </button>
//               <button
//                 onClick={editEmployeeId ? handleUpdateEmployee : handleAddEmployee}
//                 className="px-6 py-2 rounded-lg text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)]"
//               >
//                 {editEmployeeId ? "Save Changes" : "Add Employee"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ─── Import Modal ─── */}
//       {isPopupOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
//           <div className="w-full max-w-md rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in-95 duration-200 backdrop-blur-xl border"
//                style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
//             <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
//                  style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
//               <LuImport size={28} />
//             </div>
//             <h2 className="text-lg font-bold mb-2" style={{ color: "var(--glass-text)" }}>Import Employees</h2>
//             <p className="text-sm mb-6" style={{ color: "var(--glass-text-muted)" }}>
//               Upload an Excel file to bulk add employees to the system.
//             </p>

//             <div className="border-2 border-dashed rounded-xl p-6 transition-colors mb-4 relative hover:bg-black/5"
//                  style={{ borderColor: "var(--glass-border)" }}>
//               <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
//               <p className="text-sm font-semibold text-[var(--primary)]">Click to browse</p>
//               <p className="text-xs mt-1 opacity-60" style={{ color: "var(--glass-text)" }}>or drag and drop (.xlsx, .xls)</p>
//             </div>

//             <button
//               onClick={downloadTemplate}
//               className="w-full flex items-center justify-center gap-2 py-2.5 mb-6 text-sm font-semibold rounded-lg transition-colors border hover:bg-[rgba(var(--primary-rgb),0.05)]"
//               style={{ borderColor: "rgba(var(--primary-rgb), 0.2)", color: "var(--primary)" }}
//             >
//               <FiDownloadCloud size={16} /> Download Sample Template
//             </button>

//             <button
//               type="button"
//               onClick={() => setIsPopupOpen(false)}
//               className="w-full py-2.5 rounded-lg text-sm font-semibold transition-colors hover:bg-black/5"
//               style={{ background: "rgba(0,0,0,0.05)", color: "var(--glass-text)" }}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default AllEmployees;






// src/components/hr/hr_management/allEmployee/AllEmployee.jsx
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from "react";
import api from "../../../../services/api";
import { orgService } from "../../../../services/api";
import * as XLSX from "xlsx";
import { toast } from "react-toastify";
import {
  FiPlusCircle, FiEdit, FiTrash2, FiUpload, FiSearch, FiGrid, FiList,
  FiX, FiMail, FiPhone, FiCalendar, FiBriefcase, FiCreditCard, FiUserPlus,
  FiFilter, FiChevronDown, FiMoreVertical, FiDownloadCloud, FiCheckSquare, FiUsers,
  FiMapPin,
} from "react-icons/fi";
import { LuImport } from "react-icons/lu";
import { useTheme } from "../../../../context/ThemeContext";

const EMPTY_EMPLOYEE = {
  employeeId: "",
  firstName: "",
  lastName: "",
  joinDate: "",
  phoneNumber: "",
  bloodGroup: "",
  personalEmail: "",
  email: "",
  dob: "",
  designation: "",
  role: "employee",
  panNumber: "",
  aadharCardNumber: "",
  profileImage: "",
  // org fields
  department_id: "",
  team_id: "",
  designation_id: "",
  branch_id: "",
  manager_id: "",
  employment_type: "",
};

const ROLES = ["All Roles", "employee", "hr_admin", "admin", "super_admin", "manager"];
const EMPLOYMENT_TYPES = ["Full-Time", "Part-Time", "Contract", "Intern"];

// ─── Helpers ───────────────────────────────────────────────
const generatePassword = (length = 12) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let p = "";
  for (let i = 0; i < length; i++) p += chars[Math.floor(Math.random() * chars.length)];
  return p;
};

const excelDateToJSDate = (serial) => {
  if (typeof serial === "string" && serial.includes("-")) return serial;
  const epoch = new Date(Date.UTC(1900, 0, 0));
  const js = new Date(epoch.getTime() + (serial - 1) * 86400 * 1000);
  if (serial < 60) js.setDate(js.getDate() - 1);
  return js.toISOString().split("T")[0];
};

const formatRole = (role) => {
  if (!role) return "Employee";
  return String(role).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
};

// Merge org record (rich) + legacy record (contacts/docs)
const mergeRecords = (orgRec, legacyRec) => {
  const merged = {
    ...(legacyRec || {}),
    ...(orgRec || {}),
    user_id: orgRec?.user_id ?? legacyRec?.id ?? legacyRec?.user_id ?? null,
    employeeId:
      orgRec?.employee_id ||
      legacyRec?.employeeId ||
      legacyRec?.employee_id ||
      "",
    firstName:
      legacyRec?.firstName ||
      (orgRec?.name || "").split(" ")[0] ||
      "",
    lastName:
      legacyRec?.lastName ||
      (orgRec?.name || "").split(" ").slice(1).join(" ") ||
      "",
    name: orgRec?.name || legacyRec?.name || "",
    email:
      orgRec?.email || legacyRec?.email || legacyRec?.officialEmail || "",
    profileImage:
      orgRec?.profile_image ||
      legacyRec?.profileImage ||
      legacyRec?.profile_image ||
      "",
    phoneNumber:
      legacyRec?.phoneNumber || legacyRec?.ContactNo || orgRec?.phoneNumber || "",
    joinDate:
      legacyRec?.joinDate || legacyRec?.DOJ || orgRec?.date_of_joining || "",
    designation:
      orgRec?.designation || legacyRec?.designation || legacyRec?.Designation || "",
    role: legacyRec?.role || orgRec?.role || "employee",
    bloodGroup: legacyRec?.bloodGroup || legacyRec?.BloodGroup || "",
    personalEmail: legacyRec?.personalEmail || legacyRec?.PersonalMailID || "",
    dob: legacyRec?.dob || legacyRec?.DOB || "",
    panNumber: legacyRec?.panNumber || legacyRec?.PANNumber || "",
    aadharCardNumber:
      legacyRec?.aadharCardNumber || legacyRec?.AadharCardNumber || "",
    department: orgRec?.department || null,
    team: orgRec?.team || null,
    branch: orgRec?.branch || null,
    department_id: orgRec?.department_id ?? "",
    team_id: orgRec?.team_id ?? "",
    designation_id: orgRec?.designation_id ?? "",
    branch_id: orgRec?.branch_id ?? "",
    manager_id: orgRec?.manager_id ?? "",
    employment_type: orgRec?.employment_type || "",
  };
  return merged;
};

// ─── Grid Card ────────────────────────────────────────────
const EmployeeCard = ({ emp, onEdit, onDelete, onInvite, primaryHex }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const fullName =
    `${emp.firstName || ""} ${emp.lastName || ""}`.trim() || emp.name || "Unknown";
  const avatar =
    emp.profileImage ||
    emp.profile_image ||
    `https://ui-avatars.com/api/?background=f1f5f9&color=${primaryHex}&name=${encodeURIComponent(
      fullName
    )}&size=128`;

  return (
    <div
      className="rounded-2xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col overflow-hidden relative backdrop-blur-xl"
      style={{
        background: "var(--glass-bg)",
        borderColor: "var(--glass-border)",
        color: "var(--glass-text)",
      }}
    >
      <div className="h-20 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] relative">
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-3 right-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-[var(--primary)] flex items-center justify-center transition-all shadow-sm"
          >
            <FiMoreVertical size={16} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div
                className="absolute right-0 top-10 w-32 rounded-xl shadow-xl border overflow-hidden z-20 py-1 animate-in fade-in zoom-in-95 backdrop-blur-xl"
                style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
              >
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit(emp);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-colors hover:bg-black/5"
                  style={{ color: "var(--glass-text)" }}
                >
                  <FiEdit size={12} /> Edit
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete(emp.employeeId);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50/50"
                >
                  <FiTrash2 size={12} /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-center -mt-10 mb-3 relative z-10">
        <img
          src={avatar}
          alt={fullName}
          className="w-20 h-20 rounded-full ring-4 shadow-md object-cover"
          style={{ borderColor: "var(--glass-bg)", background: "var(--glass-bg)" }}
        />
      </div>

      <div className="px-5 pb-5 flex-1 flex flex-col text-center">
        <h3 className="text-lg font-bold leading-tight truncate" style={{ color: "var(--glass-text)" }}>
          {fullName}
        </h3>
        <p className="text-sm font-medium text-[var(--primary)] mb-1 truncate">
          {emp.designation || "No Designation"}
        </p>

        <div className="mt-2 flex flex-wrap justify-center gap-1.5 mb-4">
          <span
            className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border"
            style={{
              background: "rgba(var(--primary-rgb), 0.1)",
              color: "var(--primary)",
              borderColor: "rgba(var(--primary-rgb), 0.2)",
            }}
          >
            {formatRole(emp.role)}
          </span>
          {emp.bloodGroup && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-500 border border-rose-500/20">
              {emp.bloodGroup}
            </span>
          )}
          {emp.employment_type && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
              {emp.employment_type}
            </span>
          )}
        </div>

        <div
          className="space-y-2 text-left rounded-xl p-3 text-xs border flex-1 mb-4 backdrop-blur-sm"
          style={{
            background: "rgba(0,0,0,0.02)",
            borderColor: "var(--glass-border)",
            color: "var(--glass-text-muted)",
          }}
        >
          <div className="flex items-center gap-2">
            <FiMail className="opacity-60 flex-shrink-0" />
            <span className="truncate">{emp.email || "No official email"}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiPhone className="opacity-60 flex-shrink-0" />
            <span className="truncate">{emp.phoneNumber || "No contact"}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiCalendar className="opacity-60 flex-shrink-0" />
            <span>Joined: {emp.joinDate || "N/A"}</span>
          </div>
          {emp.department && (
            <div className="flex items-center gap-2">
              <FiBriefcase className="opacity-60 flex-shrink-0" />
              <span className="truncate">{emp.department}</span>
            </div>
          )}
          {emp.branch && (
            <div className="flex items-center gap-2">
              <FiMapPin className="opacity-60 flex-shrink-0" />
              <span className="truncate">{emp.branch}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => onInvite(emp)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-black/5"
          style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}
        >
          <FiUserPlus size={14} /> Send Invite
        </button>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────
function AllEmployees() {
  // ✅ robust against EITHER theme context shape
  const themeCtx = useTheme() || {};
  const mode = themeCtx.mode || themeCtx.theme || "light";
  const themes = themeCtx.themes || {};
  const primaryHex = (themes[mode]?.primary || "#6366f1").replace("#", "");

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Org lookups for edit modal
  const [departments, setDepartments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [branches, setBranches] = useState([]);

  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("All Roles");
  const [isChecked, setIsChecked] = useState({});
  const [headerChecked, setHeaderChecked] = useState(false);

  const [newEmployee, setNewEmployee] = useState(EMPTY_EMPLOYEE);
  const [editEmployeeId, setEditEmployeeId] = useState(null);
  const [editUserId, setEditUserId] = useState(null);

  useEffect(() => {
    fetchEmployees();
    fetchOrgLookups();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const [orgRes, legacyRes] = await Promise.allSettled([
        orgService.getFlat(),
        api.get("/employee/getAllEmployee"),
      ]);

      const orgList =
        orgRes.status === "fulfilled" && Array.isArray(orgRes.value)
          ? orgRes.value
          : [];
      const legacyList =
        legacyRes.status === "fulfilled" &&
        Array.isArray(legacyRes.value?.data)
          ? legacyRes.value.data
          : [];

      const byUserId = new Map();
      const byEmployeeId = new Map();
      legacyList.forEach((e) => {
        const uid = e.user_id ?? e.id;
        if (uid != null) byUserId.set(uid, e);
        if (e.employeeId) byEmployeeId.set(e.employeeId, e);
      });

      const merged = [];
      const seenUids = new Set();

      orgList.forEach((o) => {
        const legacy =
          byUserId.get(o.user_id) || byEmployeeId.get(o.employee_id) || null;
        merged.push(mergeRecords(o, legacy));
        if (o.user_id != null) seenUids.add(o.user_id);
      });

      legacyList.forEach((l) => {
        const uid = l.user_id ?? l.id;
        if (uid != null && seenUids.has(uid)) return;
        merged.push(mergeRecords(null, l));
      });

      setEmployees(merged);
    } catch (error) {
      console.error("Error fetching employees:", error);
      toast.error(error?.response?.data?.detail || "Error fetching employees");
    } finally {
      setLoading(false);
    }
  };

  const fetchOrgLookups = async () => {
    try {
      const [deps, tms, des, brs] = await Promise.all([
        orgService.listDepartments().catch(() => []),
        orgService.listTeams().catch(() => []),
        orgService.listDesignations().catch(() => []),
        orgService.listBranches().catch(() => []),
      ]);
      setDepartments(deps);
      setTeams(tms);
      setDesignations(des);
      setBranches(brs);
    } catch {
      /* non-fatal */
    }
  };

  // ✅ Case-insensitive role filter (fixes ADMIN vs admin bug)
  const filteredEmployees = useMemo(() => {
    let result = employees;
    if (filterRole !== "All Roles") {
      const target = filterRole.toLowerCase();
      result = result.filter(
        (emp) => String(emp.role || "").toLowerCase() === target
      );
    }
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (emp) =>
          `${emp.firstName || ""} ${emp.lastName || ""}`.toLowerCase().includes(lower) ||
          (emp.email || "").toLowerCase().includes(lower) ||
          (emp.employeeId || "").toString().toLowerCase().includes(lower) ||
          (emp.designation || "").toLowerCase().includes(lower) ||
          (emp.department || "").toLowerCase().includes(lower)
      );
    }
    return result;
  }, [employees, searchTerm, filterRole]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddEmployee = async () => {
    try {
      if (!newEmployee.firstName?.trim()) {
        toast.error("First name is required");
        return;
      }
      await api.post("/employee/register", newEmployee);
      toast.success("Employee added successfully!");
      closeModal();
      fetchEmployees();
    } catch (error) {
      toast.error(error?.response?.data?.detail || "Error adding employee");
    }
  };

  const handleInvite = async (employee) => {
    try {
      const password = generatePassword();
      await api.post("/employee/register", { ...employee, password });
      toast.success(`Invite sent to ${employee.firstName || employee.name || "employee"}!`);
      fetchEmployees();
    } catch (error) {
      toast.error(error?.response?.data?.detail || "Error sending invite");
    }
  };

  const handleEditEmployee = (employee) => {
    setNewEmployee({
      employeeId: employee.employeeId || "",
      firstName: employee.firstName || "",
      lastName: employee.lastName || "",
      joinDate: employee.joinDate || "",
      phoneNumber: employee.phoneNumber || "",
      bloodGroup: employee.bloodGroup || "",
      personalEmail: employee.personalEmail || "",
      email: employee.email || "",
      dob: employee.dob || "",
      designation: employee.designation || "",
      role: String(employee.role || "employee").toLowerCase(),
      panNumber: employee.panNumber || "",
      aadharCardNumber: employee.aadharCardNumber || "",
      profileImage: employee.profileImage || employee.profile_image || "",
      department_id: employee.department_id || "",
      team_id: employee.team_id || "",
      designation_id: employee.designation_id || "",
      branch_id: employee.branch_id || "",
      manager_id: employee.manager_id || "",
      employment_type: employee.employment_type || "",
    });
    setEditEmployeeId(employee.employeeId);
    setEditUserId(employee.user_id ?? null);
    setShowModal(true);
  };

  const handleUpdateEmployee = async () => {
    try {
      if (editEmployeeId) {
        const profilePayload = {
          employeeId: newEmployee.employeeId,
          firstName: newEmployee.firstName,
          lastName: newEmployee.lastName,
          joinDate: newEmployee.joinDate,
          phoneNumber: newEmployee.phoneNumber,
          bloodGroup: newEmployee.bloodGroup,
          personalEmail: newEmployee.personalEmail,
          email: newEmployee.email,
          dob: newEmployee.dob,
          designation: newEmployee.designation,
          role: newEmployee.role,
          panNumber: newEmployee.panNumber,
          aadharCardNumber: newEmployee.aadharCardNumber,
          profileImage: newEmployee.profileImage,
        };
        await api.put(`/employee/update/${editEmployeeId}`, profilePayload);
      }

      if (editUserId) {
        const orgPayload = {};
        ["department_id", "team_id", "designation_id", "branch_id", "manager_id"].forEach((k) => {
          const v = newEmployee[k];
          orgPayload[k] = v === "" || v == null ? null : Number(v);
        });
        if (newEmployee.employment_type) {
          orgPayload.employment_type = newEmployee.employment_type;
        }
        await orgService.assignEmployeeOrg(editUserId, orgPayload);
      }

      toast.success("Employee updated successfully!");
      closeModal();
      fetchEmployees();
    } catch (error) {
      toast.error(error?.response?.data?.detail || "Error updating employee");
    }
  };

  const handleDeleteEmployee = async (employeeId) => {
    if (!employeeId) return;
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await api.delete(`/employee/delete/${employeeId}`);
      toast.success("Employee removed successfully!");
      fetchEmployees();
    } catch (error) {
      toast.error(error?.response?.data?.detail || "Error deleting employee");
    }
  };

  const handleBulkDelete = async () => {
    const selectedIds = Object.keys(isChecked).filter((id) => isChecked[id]);
    if (selectedIds.length === 0) return;
    if (!window.confirm(`Delete ${selectedIds.length} employees?`)) return;
    try {
      await Promise.all(selectedIds.map((id) => api.delete(`/employee/delete/${id}`)));
      toast.success(`${selectedIds.length} employees removed!`);
      setIsChecked({});
      setHeaderChecked(false);
      fetchEmployees();
    } catch {
      toast.error("Failed to delete some employees.");
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setNewEmployee(EMPTY_EMPLOYEE);
    setEditEmployeeId(null);
    setEditUserId(null);
  };

  const handleCheckboxChange = (id) => {
    setIsChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      setHeaderChecked(filteredEmployees.every((e) => next[e.employeeId]));
      return next;
    });
  };

  const handleHeaderCheckboxChange = () => {
    const next = !headerChecked;
    setHeaderChecked(next);
    const map = {};
    filteredEmployees.forEach((e) => { map[e.employeeId] = next; });
    setIsChecked(map);
  };

  const selectedCount = Object.values(isChecked).filter(Boolean).length;

  // ─── Excel ───
  const downloadTemplate = () => {
    const templateData = [{
      "Emp ID": "EMP-001", "First Name": "John", "Last Name": "Doe",
      "Official Email ID": "john.doe@company.com", "Contact No": "9876543210",
      Role: "employee", DOJ: "2023-01-15", "Aadhar Card Number": "1234 5678 9012",
      "Personal Email ID": "john.personal@gmail.com", "Blood Group": "O+",
      DOB: "1990-05-20", "PAN Number": "ABCDE1234F", Designation: "Software Engineer",
    }];
    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Template");
    XLSX.writeFile(workbook, "employee_import_template.xlsx");
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();

    reader.onload = async (event) => {
      try {
        const workbook = XLSX.read(event.target.result, { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet);
        const existing = new Set(employees.map((x) => x.employeeId));
        let added = 0;

        for (const row of rows) {
          const payload = {
            employeeId: row["Emp ID"] || "", firstName: row["First Name"] || "",
            lastName: row["Last Name"] || "", email: row["Official Email ID"] || "",
            phoneNumber: row["Contact No"] || "", role: row["Role"] || "employee",
            joinDate: row["DOJ"] ? excelDateToJSDate(row["DOJ"]) : null,
            aadharCardNumber: row["Aadhar Card Number"] || "",
            personalEmail: row["Personal Email ID"] || "",
            bloodGroup: row["Blood Group"] || "",
            dob: row["DOB"] ? excelDateToJSDate(row["DOB"]) : null,
            panNumber: row["PAN Number"] || "", designation: row["Designation"] || "",
          };
          if (payload.employeeId && existing.has(payload.employeeId)) continue;
          try { await api.post("/employee/register", payload); added += 1; }
          catch (err) { console.error("Row failed:", payload, err.response?.data); }
        }

        if (added === 0) toast.warning("No new employees to add (duplicates skipped)");
        else { toast.success(`Successfully imported ${added} employees!`); fetchEmployees(); }
      } catch {
        toast.error("Error processing file. Please check the format.");
      } finally {
        setIsPopupOpen(false);
        e.target.value = "";
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleDownload = () => {
    const exportRows = employees.map((e) => ({
      "Emp ID": e.employeeId,
      Name: `${e.firstName || ""} ${e.lastName || ""}`.trim(),
      Role: e.role,
      Designation: e.designation || "",
      Department: e.department || "",
      Team: e.team || "",
      Branch: e.branch || "",
      "Official Email": e.email || "",
      "Personal Email": e.personalEmail || "",
      Contact: e.phoneNumber || "",
      DOJ: e.joinDate || "",
      "Blood Group": e.bloodGroup || "",
      "Employment Type": e.employment_type || "",
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");
    XLSX.writeFile(workbook, "employees_export.xlsx");
  };

  return (
    <>
      <div className="p-4 min-h-screen mt-4 max-w-[1600px] mx-auto pb-24 app-bg-tint rounded-2xl">
        {/* Page header */}
        <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>
              HR · Management
            </p>
            <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>
              All Employees
            </h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
              Browse, manage, and invite your team members.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md hover:shadow-lg bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] text-white"
            >
              <FiPlusCircle size={16} /> Add Employee
            </button>
            <button
              onClick={() => setIsPopupOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm backdrop-blur-md border"
              style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
            >
              <LuImport size={16} /> Import
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm backdrop-blur-md border"
              style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
            >
              <FiUpload size={16} /> Export
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div
          className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6 p-3 rounded-2xl border shadow-sm backdrop-blur-xl"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
        >
          <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
            <div className="relative w-full sm:w-80">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={16} style={{ color: "var(--glass-text)" }} />
              <input
                type="text"
                placeholder="Search by name, ID, email, dept..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-10 pl-9 pr-4 rounded-lg text-sm placeholder:opacity-50 outline-none transition-all focus:ring-2 focus:ring-[var(--primary)] border"
                style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
              />
            </div>

            <div className="relative w-full sm:w-48">
              <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={14} style={{ color: "var(--glass-text)" }} />
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="w-full h-10 pl-9 pr-8 rounded-lg text-sm appearance-none outline-none transition-all font-medium cursor-pointer focus:ring-2 focus:ring-[var(--primary)] border"
                style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>{role === "All Roles" ? role : formatRole(role)}</option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none" size={14} style={{ color: "var(--glass-text)" }} />
            </div>
          </div>

          <div className="flex items-center gap-4 w-full xl:w-auto justify-between xl:justify-end">
            <span className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>
              Total: <span className="font-bold" style={{ color: "var(--glass-text)" }}>{filteredEmployees.length}</span>
            </span>

            <div className="flex p-1 rounded-lg border" style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}>
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${viewMode === "grid" ? "shadow-sm" : "opacity-60 hover:opacity-100"}`}
                style={{ background: viewMode === "grid" ? "var(--glass-bg)" : "transparent", color: viewMode === "grid" ? "var(--primary)" : "var(--glass-text)" }}
              >
                <FiGrid size={14} /> Grid
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${viewMode === "table" ? "shadow-sm" : "opacity-60 hover:opacity-100"}`}
                style={{ background: viewMode === "table" ? "var(--glass-bg)" : "transparent", color: viewMode === "table" ? "var(--primary)" : "var(--glass-text)" }}
              >
                <FiList size={14} /> List
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center rounded-2xl border backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary)] mb-4"></div>
            <p className="text-sm font-medium" style={{ color: "var(--glass-text-muted)" }}>Loading directory...</p>
          </div>
        ) : filteredEmployees.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center rounded-2xl border backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <FiUsers size={40} className="mb-3 opacity-20" style={{ color: "var(--glass-text)" }} />
            <p className="text-sm font-medium" style={{ color: "var(--glass-text)" }}>No employees found</p>
            <p className="text-xs mt-1" style={{ color: "var(--glass-text-muted)" }}>Try adjusting your search or filter criteria.</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredEmployees.map((emp) => (
              <EmployeeCard
                key={emp.user_id ?? emp.employeeId}
                emp={emp}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
                onInvite={handleInvite}
                primaryHex={primaryHex}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border shadow-sm overflow-hidden flex flex-col relative backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="border-b" style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)" }}>
                  <tr>
                    <th className="py-3 px-4 w-12 text-center">
                      <input type="checkbox" checked={headerChecked} onChange={handleHeaderCheckboxChange} className="w-4 h-4 rounded border-slate-300 focus:ring-[var(--primary)] cursor-pointer accent-[var(--primary)]" />
                    </th>
                    {["Employee", "Role", "Designation", "Department", "Contact", "Official Mail", "DOJ"].map((h) => (
                      <th key={h} className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--glass-text-muted)" }}>{h}</th>
                    ))}
                    <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-right" style={{ color: "var(--glass-text-muted)" }}>Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.user_id ?? emp.employeeId} className="hover:bg-black/5 transition-colors group">
                      <td className="py-3 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={!!isChecked[emp.employeeId]}
                          onChange={() => handleCheckboxChange(emp.employeeId)}
                          className="w-4 h-4 rounded border-slate-300 focus:ring-[var(--primary)] cursor-pointer accent-[var(--primary)]"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={emp.profileImage || emp.profile_image || `https://ui-avatars.com/api/?background=f1f5f9&color=${primaryHex}&name=${encodeURIComponent(emp.firstName || "User")}`}
                            alt="Profile" className="w-8 h-8 rounded-full"
                          />
                          <div>
                            <p className="font-semibold" style={{ color: "var(--glass-text)" }}>{emp.firstName} {emp.lastName}</p>
                            <p className="text-[11px] opacity-60" style={{ color: "var(--glass-text)" }}>ID: {emp.employeeId || "—"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold" style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
                          {formatRole(emp.role)}
                        </span>
                      </td>
                      <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.designation || "—"}</td>
                      <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.department || "—"}</td>
                      <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.phoneNumber || "—"}</td>
                      <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.email || "—"}</td>
                      <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{emp.joinDate || "—"}</td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleInvite(emp)} className="text-xs font-semibold text-[var(--primary)] hover:underline px-2">Invite</button>
                          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)]" onClick={() => handleEditEmployee(emp)}>
                            <FiEdit size={15} />
                          </button>
                          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-50/50" onClick={() => handleDeleteEmployee(emp.employeeId)}>
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Bulk bar */}
      {viewMode === "table" && selectedCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 backdrop-blur-xl border"
             style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
          <div className="flex items-center gap-2 text-sm font-medium">
            <FiCheckSquare className="text-[var(--primary)]" size={18} /> {selectedCount} selected
          </div>
          <div className="w-px h-6 opacity-20" style={{ background: "var(--glass-text)" }} />
          <button onClick={handleBulkDelete} className="text-sm font-semibold text-rose-500 hover:text-rose-600 transition-colors flex items-center gap-1">
            <FiTrash2 size={14} /> Delete Selected
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] backdrop-blur-xl border"
               style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
            <div className="flex justify-between items-center px-6 py-4 border-b flex-shrink-0" style={{ borderColor: "var(--glass-border)" }}>
              <h2 className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>
                {editEmployeeId ? "Edit Employee Profile" : "Add New Employee"}
              </h2>
              <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-black/5" style={{ color: "var(--glass-text-muted)" }}>
                <FiX size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-8">
              {/* Company */}
              <div>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
                  <FiBriefcase className="text-[var(--primary)]" /> Company Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: "Employee ID", name: "employeeId", disabled: !!editEmployeeId },
                    { label: "First Name", name: "firstName", required: true },
                    { label: "Last Name", name: "lastName" },
                    { label: "Designation", name: "designation" },
                    { label: "Joining Date", name: "joinDate", type: "date" },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>
                        {f.label} {f.required && <span className="text-rose-500">*</span>}
                      </label>
                      <input
                        type={f.type || "text"} name={f.name}
                        value={newEmployee[f.name] ?? ""}
                        onChange={handleInputChange}
                        disabled={f.disabled}
                        className="w-full h-10 px-3 rounded-lg outline-none text-sm focus:ring-2 focus:ring-[var(--primary)] disabled:opacity-60 backdrop-blur-md border"
                        style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>Role</label>
                    <select
                      name="role"
                      value={newEmployee.role}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 rounded-lg outline-none text-sm focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md border"
                      style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                    >
                      {ROLES.filter((r) => r !== "All Roles").map((r) => (
                        <option key={r} value={r} style={{ color: "#0f172a" }}>{formatRole(r)}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Org (only on edit) */}
              {editUserId && (
                <div>
                  <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
                    <FiBriefcase className="text-[var(--primary)]" /> Organization
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { label: "Department", name: "department_id", opts: departments.map(d => ({ id: d.id, label: d.name })) },
                      { label: "Team", name: "team_id", opts: teams.filter(t => !newEmployee.department_id || String(t.department_id) === String(newEmployee.department_id)).map(t => ({ id: t.id, label: t.team_name })) },
                      { label: "Designation (record)", name: "designation_id", opts: designations.map(d => ({ id: d.id, label: d.title })) },
                      { label: "Branch", name: "branch_id", opts: branches.map(b => ({ id: b.id, label: b.name })) },
                      { label: "Manager", name: "manager_id", opts: employees.filter(e => String(e.user_id) !== String(editUserId) && e.user_id != null).map(e => ({ id: e.user_id, label: e.name || `${e.firstName} ${e.lastName}` })) },
                      { label: "Employment Type", name: "employment_type", opts: EMPLOYMENT_TYPES.map(t => ({ id: t, label: t })) },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>{f.label}</label>
                        <select
                          name={f.name}
                          value={newEmployee[f.name] ?? ""}
                          onChange={handleInputChange}
                          className="w-full h-10 px-3 rounded-lg outline-none text-sm border"
                          style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                        >
                          <option value="">— None —</option>
                          {f.opts.map((o) => (
                            <option key={o.id} value={o.id}>{o.label}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact */}
              <div>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
                  <FiMail className="text-[var(--primary)]" /> Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: "Phone Number", name: "phoneNumber" },
                    { label: "Official Email", name: "email", type: "email" },
                    { label: "Personal Email", name: "personalEmail", type: "email" },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>{f.label}</label>
                      <input
                        type={f.type || "text"} name={f.name}
                        value={newEmployee[f.name] ?? ""}
                        onChange={handleInputChange}
                        className="w-full h-10 px-3 rounded-lg outline-none text-sm focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md border"
                        style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Docs */}
              <div>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
                  <FiCreditCard className="text-[var(--primary)]" /> Documents & Health
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { label: "Date of Birth", name: "dob", type: "date" },
                    { label: "Blood Group", name: "bloodGroup" },
                    { label: "PAN Number", name: "panNumber", class: "uppercase" },
                    { label: "Aadhar Number", name: "aadharCardNumber" },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>{f.label}</label>
                      <input
                        type={f.type || "text"} name={f.name}
                        value={newEmployee[f.name] ?? ""}
                        onChange={handleInputChange}
                        className={`w-full h-10 px-3 rounded-lg outline-none text-sm focus:ring-2 focus:ring-[var(--primary)] backdrop-blur-md border ${f.class || ""}`}
                        style={{ background: "rgba(0,0,0,0.03)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 px-6 py-4 border-t flex-shrink-0" style={{ borderColor: "var(--glass-border)", background: "rgba(0,0,0,0.02)" }}>
              <button onClick={closeModal} className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-black/5" style={{ color: "var(--glass-text)" }}>
                Cancel
              </button>
              <button
                onClick={editEmployeeId ? handleUpdateEmployee : handleAddEmployee}
                className="px-6 py-2 rounded-lg text-sm font-semibold text-white shadow-md bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)]"
              >
                {editEmployeeId ? "Save Changes" : "Add Employee"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import modal */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl shadow-2xl p-6 text-center backdrop-blur-xl border"
               style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                 style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
              <LuImport size={28} />
            </div>
            <h2 className="text-lg font-bold mb-2" style={{ color: "var(--glass-text)" }}>Import Employees</h2>
            <p className="text-sm mb-6" style={{ color: "var(--glass-text-muted)" }}>
              Upload an Excel file to bulk add employees to the system.
            </p>

            <div className="border-2 border-dashed rounded-xl p-6 mb-4 relative hover:bg-black/5" style={{ borderColor: "var(--glass-border)" }}>
              <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <p className="text-sm font-semibold text-[var(--primary)]">Click to browse</p>
              <p className="text-xs mt-1 opacity-60" style={{ color: "var(--glass-text)" }}>or drag and drop (.xlsx, .xls)</p>
            </div>

            <button
              onClick={downloadTemplate}
              className="w-full flex items-center justify-center gap-2 py-2.5 mb-6 text-sm font-semibold rounded-lg border hover:bg-[rgba(var(--primary-rgb),0.05)]"
              style={{ borderColor: "rgba(var(--primary-rgb), 0.2)", color: "var(--primary)" }}
            >
              <FiDownloadCloud size={16} /> Download Sample Template
            </button>

            <button
              type="button"
              onClick={() => setIsPopupOpen(false)}
              className="w-full py-2.5 rounded-lg text-sm font-semibold hover:bg-black/5"
              style={{ background: "rgba(0,0,0,0.05)", color: "var(--glass-text)" }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default AllEmployees;