// import { useState, useEffect } from "react";
// import { FiEdit } from "react-icons/fi";
// import { FaPlusCircle } from "react-icons/fa";
// import { MdDelete } from "react-icons/md";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { format, parse } from "date-fns";
// import axios from "axios";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { API_BASE_URL } from "../../../Config/api";

// const Education = () => {
//   const [formState, setFormState] = useState({
//     startDate: null,
//     endDate: null,
//     degree: "",
//     institution: "",
//     university: "",
//   });
//   const [educationData, setEducationData] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   // const auth = useSelector((state) => state.auth)
//   // const employeeId = auth.employee.employeeId;

//   const jwtToken = localStorage.getItem("employeeJwt");

//   useEffect(() => {
//     fetchEducationData();
//   }, []);

//   const fetchEducationData = async () => {
//     try {
//       const response = await axios.get(
//         `${API_BASE_URL}/education/fetchEducation`,
//         {
//           headers: {
//             Authorization: `Bearer ${jwtToken}`,
//           },
//         }
//       );
//       setEducationData([response.data]); // Assuming API returns a single education object
//     } catch (error) {
//       console.error("Error fetching education data", error);
//     }
//   };

//   // Handle saving data
//   const handleSave = async () => {
//     const { degree, institution, university, startDate, endDate } = formState;
//     const formattedStartDate = startDate ? format(startDate, "dd-MM-yyyy") : "";
//     const formattedEndDate = endDate ? format(endDate, "dd-MM-yyyy") : "";

//     const educationDTO = {
//       degree: degree,
//       institution: institution,
//       university: university,
//       startYear: formattedStartDate,
//       endYear: formattedEndDate,
//     };

//     try {
//       if (editingId) {
//         await axios.post(
//           `${API_BASE_URL}/education/saveOrUpdate`,
//           educationDTO,
//           {
//             headers: {
//               Authorization: `Bearer ${jwtToken}`,
//             },
//           }
//         );
//         setSuccessMessage("Education Updated Successfully");
//         setEditingId(null);
//         setIsEditModalOpen(false);
//         fetchEducationData();
//       } else {
//         await axios.post(
//           `${API_BASE_URL}/education/saveOrUpdate`,
//           educationDTO,
//           {
//             headers: {
//               Authorization: `Bearer ${jwtToken}`,
//             },
//           }
//         );
//         setSuccessMessage("Education Added Successfully");
//         setIsAddModalOpen(false);
//       }
//       fetchEducationData(); // Refresh data after save
//     } catch (error) {
//       console.error("Error saving education data", error);
//     }

//     resetForm();
//     setTimeout(() => setSuccessMessage(""), 3000); // Hide after 3 seconds
//   };

//   // Handle editing data
//   const handleEdit = (id) => {
//     const itemToEdit = educationData.find((item) => item.id === id);
//     if (itemToEdit) {
//       setFormState({
//         degree: itemToEdit.degree,
//         institution: itemToEdit.institution,
//         university: itemToEdit.university,
//         startDate: itemToEdit.startYear
//           ? parse(itemToEdit.startYear, "dd-MM-yyyy", new Date())
//           : null,
//         endDate: itemToEdit.endYear
//           ? parse(itemToEdit.endYear, "dd-MM-yyyy", new Date())
//           : null,
//       });
//       setEditingId(id);
//       setIsEditModalOpen(true);
//     }
//   };

//   // Handle deleting data
//   const handleDelete = async () => {
//     try {
//       await axios.delete(`${API_BASE_URL}/education/delete`, {
//         headers: {
//           Authorization: `Bearer ${jwtToken}`,
//         },
//       });
//       setSuccessMessage("Education Deleted Successfully");
//       fetchEducationData(); // Refresh data after deletion
//     } catch (error) {
//       console.error("Error deleting education data", error);
//     }
//     setTimeout(() => setSuccessMessage(""), 3000); // Hide after 3 seconds
//   };

//   // Reset form state
//   const resetForm = () => {
//     setFormState({
//       startDate: null,
//       endDate: null,
//       degree: "",
//       institution: "",
//       university: "",
//     });
//   };

//   // Close Add Modal
//   const closeAddModal = () => {
//     resetForm();
//     setIsAddModalOpen(false);
//   };

//   // Close Edit Modal
//   const closeEditModal = () => {
//     resetForm();
//     setEditingId(null);
//     setIsEditModalOpen(false);
//   };

//   return (
//     <div className="bg-white h-[500px] flex flex-col">
//       <div className="flex justify-between items-center   py-2">
//         <h1 className="text-sm lg:text-lg text-[#2A546D]">EDUCATION INFO</h1>
//         <button
//           className="flex items-center text-lg bg-[#2A546D] p-3 px-6 text-white px-3 py-2 justify-center rounded-lg hover:bg-[#2A546D] focus:outline-none focus:ring-2 focus:ring-[#2A546D]"
//           onClick={() => setIsAddModalOpen(true)}
//         >
//           <FaPlusCircle className="text-xl mr-2" aria-hidden="true" />
//           <span className="hidden text-lg sm:inline">Add</span>
//         </button>
//       </div>
//       <hr className="border-t-2 border-[#2A546D] mb-4" />

//       <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2a546d] pt-4 mx-4">
//         <table className="min-w-full max-w-3xl mx-auto text-nowrap">
//           <thead>
//             <tr className="bg-[#2A546D] text-white">
//               <th className="p-3 border border-r-white border-[#2a546d]">
//                 Degree
//               </th>
//               <th className="p-3 border-r border-white">Institution</th>
//               <th className="p-3 border-r border-white">University</th>
//               <th className="p-3 border-r border-white">Start Year</th>
//               <th className="p-3 border-r border-white">End Year</th>
//               <th className="p-3  border  border-[#2a546d]">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {educationData.map((education, index) => (
//               <tr
//                 key={index}
//                 className="text-center text-[#2A546D] border  border-[#2a546d]"
//               >
//                 <td className="p-3 border-r border-[#2a546d]">
//                   {education.degree}
//                 </td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   {education.institution}
//                 </td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   {education.university}
//                 </td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   {education.startYear}
//                 </td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   {education.endYear}
//                 </td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   <button
//                     onClick={() => handleEdit(education.id)}
//                     className="text-blue-600 mr-4"
//                   >
//                     <FiEdit className="inline text-xl" aria-label="Edit" />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(education.id)}
//                     className=" text-red-600"
//                   >
//                     <MdDelete className="inline text-xl" aria-label="Delete" />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Add Modal */}
//       {isAddModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-5 rounded-lg relative">
//             <h2 className="text-2xl font-semibold mb-4 text-[#2A546D]">
//               Add Education Info
//             </h2>
//             <div className="grid grid-cols-1 gap-4">
//               <div>
//                 <select
//                   id="degreeType"
//                   value={formState.degree}
//                   onChange={(e) =>
//                     setFormState({ ...formState, degree: e.target.value })
//                   }
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 >
//                   <option value="" disabled hidden>
//                     Select Degree
//                   </option>
//                   <option value="B.Tech">B.Tech</option>
//                   <option value="B.Com">B.Com</option>
//                   <option value="BA">BA</option>
//                   <option value="B.Sc">B.Sc</option>
//                   <option value="M.Tech">M.Tech</option>
//                   <option value="M.Com">M.Com</option>
//                   <option value="MA">MA</option>
//                   <option value="M.Sc">M.Sc</option>
//                 </select>
//               </div>
//               <div>
//                 <input
//                   type="text"
//                   value={formState.institution}
//                   onChange={(e) =>
//                     setFormState({ ...formState, institution: e.target.value })
//                   }
//                   placeholder="Institution Name"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="text"
//                   value={formState.university}
//                   onChange={(e) =>
//                     setFormState({ ...formState, university: e.target.value })
//                   }
//                   placeholder="University Name"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="date"
//                   value={formState.startYear}
//                   onChange={(e) =>
//                     setFormState({ ...formState, startDate: e.target.value })
//                   }
//                   placeholder="Start Year"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="date"
//                   value={formState.endYear}
//                   onChange={(e) =>
//                     setFormState({ ...formState, endDate: e.target.value })
//                   }
//                   placeholder="End Year"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={closeAddModal}
//                 className="bg-red-500 text-white px-4 py-2 rounded mr-2"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="bg-[#2A546D] text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}
//       {isEditModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-5 rounded-lg relative">
//             <h2 className="text-2xl font-semibold mb-4 text-[#2A546D]">
//               Edit Education Info
//             </h2>
//             <div className="grid grid-cols-1 gap-4">
//               <div>
//                 <select
//                   id="degreeType"
//                   value={formState.degree}
//                   onChange={(e) =>
//                     setFormState({ ...formState, degree: e.target.value })
//                   }
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 >
//                   <option value="" disabled hidden>
//                     Select Degree
//                   </option>
//                   <option value="B.Tech">B.Tech</option>
//                   <option value="B.Com">B.Com</option>
//                   <option value="BA">BA</option>
//                   <option value="B.Sc">B.Sc</option>
//                   <option value="M.Tech">M.Tech</option>
//                   <option value="M.Com">M.Com</option>
//                   <option value="MA">MA</option>
//                   <option value="M.Sc">M.Sc</option>
//                 </select>
//               </div>
//               <div>
//                 <input
//                   type="text"
//                   value={formState.institution}
//                   onChange={(e) =>
//                     setFormState({ ...formState, institution: e.target.value })
//                   }
//                   placeholder="Institution Name"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="text"
//                   value={formState.university}
//                   onChange={(e) =>
//                     setFormState({ ...formState, university: e.target.value })
//                   }
//                   placeholder="University Name"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//               <div>
//                 <DatePicker
//                   selected={formState.startDate}
//                   onChange={(date) =>
//                     setFormState({ ...formState, startDate: date })
//                   }
//                   dateFormat="dd-MM-yyyy"
//                   placeholderText="Start Year"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//               <div>
//                 <DatePicker
//                   selected={formState.endDate}
//                   onChange={(date) =>
//                     setFormState({ ...formState, endDate: date })
//                   }
//                   dateFormat="dd-MM-yyyy"
//                   placeholderText="End Year"
//                   className="w-full border-b border-[#2A546D] bg-transparent rounded-none p-2 focus:border-[#2A546D] outline-none text-[#2A546D]"
//                 />
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={closeEditModal}
//                 className="bg-red-500 text-white px-4 py-2 rounded mr-2"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="bg-[#2A546D] text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Message */}
//       {successMessage && (
//         <div className="flex items-center bg-green-100 text-green-700 px-4 py-3 mt-2 rounded-md">
//           <IoMdCheckmarkCircleOutline className="mr-2 text-lg" />
//           <span>{successMessage}</span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Education;








// /* eslint-disable no-unused-vars */
// import { useState, useEffect } from "react";
// import { FiEdit } from "react-icons/fi";
// import { FaPlusCircle } from "react-icons/fa";
// import { MdDelete } from "react-icons/md";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { toast } from "react-toastify";
// import { educationAPI } from "../../../services/api";

// const EMPTY_FORM = {
//   degree: "",
//   institution: "",
//   university: "",
//   startYear: "",
//   endYear: "",
// };

// const Education = () => {
//   const [formState, setFormState] = useState(EMPTY_FORM);
//   const [educationData, setEducationData] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");

//   useEffect(() => {
//     fetchEducationData();
//   }, []);

//   const flash = (msg) => {
//     setSuccessMessage(msg);
//     setTimeout(() => setSuccessMessage(""), 3000);
//   };

//   const fetchEducationData = async () => {
//     try {
//       const res = await educationAPI.fetch();
//       const list = Array.isArray(res.data) ? res.data : [res.data];
//       setEducationData(list.filter(Boolean));
//     } catch (err) {
//       console.error("Error fetching education:", err);
//     }
//   };

//   const resetForm = () => setFormState(EMPTY_FORM);

//   const handleSave = async () => {
//     const payload = {
//       degree: formState.degree,
//       institution: formState.institution,
//       university: formState.university,
//       startYear: formState.startYear,
//       endYear: formState.endYear,
//     };

//     try {
//       await educationAPI.saveOrUpdate(payload);
//       flash(editingId ? "Education updated" : "Education added");
//       await fetchEducationData();
//       setEditingId(null);
//       setIsAddModalOpen(false);
//       setIsEditModalOpen(false);
//       resetForm();
//     } catch (err) {
//       toast.error(err.response?.data?.detail || "Failed to save education");
//     }
//   };

//   const handleEdit = (record) => {
//     setFormState({
//       degree: record.degree || "",
//       institution: record.institution || "",
//       university: record.university || "",
//       startYear: (record.startYear || record.start_year || "").slice(0, 10),
//       endYear: (record.endYear || record.end_year || "").slice(0, 10),
//     });
//     setEditingId(record.id);
//     setIsEditModalOpen(true);
//   };

//   const handleDelete = async (id) => {
//     try {
//       await educationAPI.delete(id);
//       flash("Education deleted");
//       await fetchEducationData();
//     } catch (err) {
//       toast.error(err.response?.data?.detail || "Failed to delete");
//     }
//   };

//   const closeAddModal = () => {
//     resetForm();
//     setIsAddModalOpen(false);
//   };

//   const closeEditModal = () => {
//     resetForm();
//     setEditingId(null);
//     setIsEditModalOpen(false);
//   };

//   const renderForm = () => (
//     <div className="grid grid-cols-1 gap-4">
//       <select
//         value={formState.degree}
//         onChange={(e) => setFormState({ ...formState, degree: e.target.value })}
//         className="w-full border-b border-[#2A546D] bg-transparent p-2 outline-none text-[#2A546D]"
//       >
//         <option value="" disabled hidden>Select Degree</option>
//         {["B.Tech", "B.Com", "BA", "B.Sc", "M.Tech", "M.Com", "MA", "M.Sc"].map(
//           (d) => (
//             <option key={d} value={d}>{d}</option>
//           )
//         )}
//       </select>
//       <input
//         type="text"
//         value={formState.institution}
//         onChange={(e) => setFormState({ ...formState, institution: e.target.value })}
//         placeholder="Institution Name"
//         className="w-full border-b border-[#2A546D] bg-transparent p-2 outline-none text-[#2A546D]"
//       />
//       <input
//         type="text"
//         value={formState.university}
//         onChange={(e) => setFormState({ ...formState, university: e.target.value })}
//         placeholder="University Name"
//         className="w-full border-b border-[#2A546D] bg-transparent p-2 outline-none text-[#2A546D]"
//       />
//       <input
//         type="date"
//         value={formState.startYear}
//         onChange={(e) => setFormState({ ...formState, startYear: e.target.value })}
//         className="w-full border-b border-[#2A546D] bg-transparent p-2 outline-none text-[#2A546D]"
//       />
//       <input
//         type="date"
//         value={formState.endYear}
//         onChange={(e) => setFormState({ ...formState, endYear: e.target.value })}
//         className="w-full border-b border-[#2A546D] bg-transparent p-2 outline-none text-[#2A546D]"
//       />
//     </div>
//   );

//   return (
//     <div className="bg-white h-[500px] flex flex-col">
//       <div className="flex justify-between items-center py-2">
//         <h1 className="text-sm lg:text-lg text-[#2A546D]">EDUCATION INFO</h1>
//         <button
//           className="flex items-center text-lg bg-[#2A546D] px-6 py-2 text-white rounded-lg"
//           onClick={() => setIsAddModalOpen(true)}
//         >
//           <FaPlusCircle className="text-xl mr-2" /> Add
//         </button>
//       </div>
//       <hr className="border-t-2 border-[#2A546D] mb-4" />

//       <div className="overflow-x-scroll pt-4 mx-4">
//         <table className="min-w-full max-w-3xl mx-auto text-nowrap">
//           <thead>
//             <tr className="bg-[#2A546D] text-white">
//               {["Degree", "Institution", "University", "Start Year", "End Year", "Actions"].map((h) => (
//                 <th key={h} className="p-3 border-r border-white">{h}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {educationData.length === 0 && (
//               <tr>
//                 <td colSpan={6} className="text-center p-4 text-gray-500">
//                   No education entries — click Add
//                 </td>
//               </tr>
//             )}
//             {educationData.map((record, index) => (
//               <tr key={record.id || index} className="text-center text-[#2A546D] border border-[#2a546d]">
//                 <td className="p-3 border-r border-[#2a546d]">{record.degree}</td>
//                 <td className="p-3 border-r border-[#2a546d]">{record.institution}</td>
//                 <td className="p-3 border-r border-[#2a546d]">{record.university}</td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   {record.startYear || record.start_year || ""}
//                 </td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   {record.endYear || record.end_year || ""}
//                 </td>
//                 <td className="p-3 border-r border-[#2a546d]">
//                   <button
//                     onClick={() => handleEdit(record)}
//                     className="text-blue-600 mr-4"
//                   >
//                     <FiEdit className="inline text-xl" />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(record.id)}
//                     className="text-red-600"
//                   >
//                     <MdDelete className="inline text-xl" />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {isAddModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-5 rounded-lg relative">
//             <h2 className="text-2xl font-semibold mb-4 text-[#2A546D]">
//               Add Education Info
//             </h2>
//             {renderForm()}
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={closeAddModal}
//                 className="bg-red-500 text-white px-4 py-2 rounded mr-2"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="bg-[#2A546D] text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {isEditModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-5 rounded-lg relative">
//             <h2 className="text-2xl font-semibold mb-4 text-[#2A546D]">
//               Edit Education Info
//             </h2>
//             {renderForm()}
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={closeEditModal}
//                 className="bg-red-500 text-white px-4 py-2 rounded mr-2"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="bg-[#2A546D] text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {successMessage && (
//         <div className="flex items-center bg-green-100 text-green-700 px-4 py-3 mt-2 rounded-md">
//           <IoMdCheckmarkCircleOutline className="mr-2 text-lg" />
//           <span>{successMessage}</span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Education;





// import { useState, useEffect } from "react";
// import {
//   FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiInbox,
// } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { educationAPI } from "../../../services/api";

// const EMPTY_FORM = {
//   degree: "",
//   institution: "",
//   university: "",
//   startYear: "",
//   endYear: "",
// };

// const Education = () => {
//   const [formState, setFormState] = useState(EMPTY_FORM);
//   const [educationData, setEducationData] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     fetchEducationData();
//   }, []);

//   const flash = (msg) => {
//     setSuccessMessage(msg);
//     setTimeout(() => setSuccessMessage(""), 2500);
//   };

//   const fetchEducationData = async () => {
//     try {
//       const res = await educationAPI.fetch();
//       const list = Array.isArray(res.data) ? res.data : [res.data];
//       setEducationData(list.filter(Boolean));
//     } catch (err) {
//       console.error("Error fetching education:", err);
//     }
//   };

//   const resetForm = () => setFormState(EMPTY_FORM);

//   const handleSave = async () => {
//     const payload = {
//       degree: formState.degree,
//       institution: formState.institution,
//       university: formState.university,
//       startYear: formState.startYear,
//       endYear: formState.endYear,
//     };
//     setSaving(true);
//     try {
//       await educationAPI.saveOrUpdate(payload);
//       flash(editingId ? "Education updated" : "Education added");
//       await fetchEducationData();
//       setEditingId(null);
//       setIsAddModalOpen(false);
//       setIsEditModalOpen(false);
//       resetForm();
//     } catch (err) {
//       toast.error(err.response?.data?.detail || "Failed to save");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleEdit = (record) => {
//     setFormState({
//       degree: record.degree || "",
//       institution: record.institution || "",
//       university: record.university || "",
//       startYear: (record.startYear || record.start_year || "").slice(0, 10),
//       endYear: (record.endYear || record.end_year || "").slice(0, 10),
//     });
//     setEditingId(record.id);
//     setIsEditModalOpen(true);
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this education record?")) return;
//     try {
//       await educationAPI.delete(id);
//       flash("Education deleted");
//       await fetchEducationData();
//     } catch (err) {
//       toast.error(err.response?.data?.detail || "Failed to delete");
//     }
//   };

//   const closeAddModal = () => {
//     resetForm();
//     setIsAddModalOpen(false);
//   };

//   const closeEditModal = () => {
//     resetForm();
//     setEditingId(null);
//     setIsEditModalOpen(false);
//   };

//   const inputCls =
//     "w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all";

//   const renderForm = () => (
//     <div className="space-y-4">
//       <div>
//         <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//           Degree
//         </label>
//         <select
//           value={formState.degree}
//           onChange={(e) => setFormState({ ...formState, degree: e.target.value })}
//           className={`${inputCls} cursor-pointer`}
//         >
//           <option value="" disabled hidden>Select degree</option>
//           {["B.Tech", "B.Com", "BA", "B.Sc", "M.Tech", "M.Com", "MA", "M.Sc"].map((d) => (
//             <option key={d} value={d}>{d}</option>
//           ))}
//         </select>
//       </div>
//       <div>
//         <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//           Institution
//         </label>
//         <input
//           type="text"
//           value={formState.institution}
//           onChange={(e) => setFormState({ ...formState, institution: e.target.value })}
//           placeholder="Institution name"
//           className={inputCls}
//         />
//       </div>
//       <div>
//         <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//           University
//         </label>
//         <input
//           type="text"
//           value={formState.university}
//           onChange={(e) => setFormState({ ...formState, university: e.target.value })}
//           placeholder="University name"
//           className={inputCls}
//         />
//       </div>
//       <div className="grid grid-cols-2 gap-3">
//         <div>
//           <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//             Start Year
//           </label>
//           <input
//             type="date"
//             value={formState.startYear}
//             onChange={(e) => setFormState({ ...formState, startYear: e.target.value })}
//             className={inputCls}
//           />
//         </div>
//         <div>
//           <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//             End Year
//           </label>
//           <input
//             type="date"
//             value={formState.endYear}
//             onChange={(e) => setFormState({ ...formState, endYear: e.target.value })}
//             className={inputCls}
//           />
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//       <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100">
//         <div>
//           <h2 className="text-[13px] font-bold text-slate-800">Education Info</h2>
//           <p className="text-[11px] text-slate-500 mt-0.5">
//             Academic background and qualifications
//           </p>
//         </div>
//         <button
//           onClick={() => setIsAddModalOpen(true)}
//           className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold px-3.5 py-2 rounded-lg shadow-sm shadow-primary-sm transition-colors"
//         >
//           <FiPlus size={13} /> Add
//         </button>
//       </div>

//       {successMessage && (
//         <div className="mx-5 mt-4 flex items-center gap-2 text-[12px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
//           <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
//           {successMessage}
//         </div>
//       )}

//       {educationData.length === 0 ? (
//         <div className="py-16 flex flex-col items-center justify-center px-6 text-center">
//           <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-3">
//             <FiInbox size={22} className="text-slate-400" />
//           </div>
//           <h3 className="text-[13px] font-bold text-slate-800 mb-1">
//             No education entries
//           </h3>
//           <p className="text-[12px] text-slate-500">
//             Click "Add" to add your first education record.
//           </p>
//         </div>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left whitespace-nowrap">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 {["Degree", "Institution", "University", "Start", "End", ""].map((h) => (
//                   <th
//                     key={h}
//                     className="py-2.5 px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider"
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {educationData.map((record, index) => (
//                 <tr key={record.id || index} className="hover:bg-slate-50/70 transition-colors">
//                   <td className="py-3 px-4 text-[12px] font-semibold text-slate-800">
//                     {record.degree}
//                   </td>
//                   <td className="py-3 px-4 text-[12px] text-slate-600">
//                     {record.institution}
//                   </td>
//                   <td className="py-3 px-4 text-[12px] text-slate-600">
//                     {record.university}
//                   </td>
//                   <td className="py-3 px-4 text-[12px] text-slate-500 font-mono">
//                     {record.startYear || record.start_year || "—"}
//                   </td>
//                   <td className="py-3 px-4 text-[12px] text-slate-500 font-mono">
//                     {record.endYear || record.end_year || "—"}
//                   </td>
//                   <td className="py-3 px-4 text-right">
//                     <div className="flex justify-end gap-1">
//                       <button
//                         onClick={() => handleEdit(record)}
//                         className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
//                         title="Edit"
//                       >
//                         <FiEdit2 size={13} />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(record.id)}
//                         className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
//                         title="Delete"
//                       >
//                         <FiTrash2 size={13} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Add Modal */}
//       {isAddModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100">
//               <div>
//                 <h2 className="text-[14px] font-bold text-slate-900">
//                   Add Education
//                 </h2>
//                 <p className="text-[11px] text-slate-500 mt-0.5">
//                   Add a new education record
//                 </p>
//               </div>
//               <button
//                 onClick={closeAddModal}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>
//             <div className="p-5">{renderForm()}</div>
//             <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
//               <button
//                 onClick={closeAddModal}
//                 disabled={saving}
//                 className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 disabled={saving}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold shadow-sm shadow-primary-sm transition-colors disabled:opacity-50"
//               >
//                 <FiCheck size={12} /> {saving ? "Saving..." : "Save"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}
//       {isEditModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100">
//               <div>
//                 <h2 className="text-[14px] font-bold text-slate-900">
//                   Edit Education
//                 </h2>
//                 <p className="text-[11px] text-slate-500 mt-0.5">
//                   Update this education record
//                 </p>
//               </div>
//               <button
//                 onClick={closeEditModal}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>
//             <div className="p-5">{renderForm()}</div>
//             <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
//               <button
//                 onClick={closeEditModal}
//                 disabled={saving}
//                 className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 disabled={saving}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold shadow-sm shadow-primary-sm transition-colors disabled:opacity-50"
//               >
//                 <FiCheck size={12} /> {saving ? "Saving..." : "Update"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Education;




import { useState, useEffect } from "react";
import {
  FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiInbox,
  FiBookOpen, FiAward, FiCalendar,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { educationAPI } from "../../../services/api";

const EMPTY_FORM = {
  degree: "",
  institution: "",
  university: "",
  startYear: "",
  endYear: "",
};

const Education = () => {
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [educationData, setEducationData] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchEducationData();
  }, []);

  const flash = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(""), 2500);
  };

  const fetchEducationData = async () => {
    try {
      const res = await educationAPI.fetch();
      const list = Array.isArray(res.data) ? res.data : [res.data];
      setEducationData(list.filter(Boolean));
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => setFormState(EMPTY_FORM);

  const handleSave = async () => {
    const payload = { ...formState };
    setSaving(true);
    try {
      await educationAPI.saveOrUpdate(payload);
      flash(editingId ? "Education updated" : "Education added");
      await fetchEducationData();
      setEditingId(null);
      setIsAddModalOpen(false);
      setIsEditModalOpen(false);
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (record) => {
    setFormState({
      degree: record.degree || "",
      institution: record.institution || "",
      university: record.university || "",
      startYear: (record.startYear || record.start_year || "").slice(0, 10),
      endYear: (record.endYear || record.end_year || "").slice(0, 10),
    });
    setEditingId(record.id);
    setIsEditModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this education record?")) return;
    try {
      await educationAPI.delete(id);
      flash("Education deleted");
      await fetchEducationData();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to delete");
    }
  };

  const closeAddModal = () => {
    resetForm();
    setIsAddModalOpen(false);
  };

  const closeEditModal = () => {
    resetForm();
    setEditingId(null);
    setIsEditModalOpen(false);
  };

  const inputCls =
    "w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all";

  const renderForm = () => (
    <div className="space-y-4">
      <div>
        <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          <FiBookOpen size={10} className="text-slate-400" /> Degree
        </label>
        <select
          value={formState.degree}
          onChange={(e) => setFormState({ ...formState, degree: e.target.value })}
          className={`${inputCls} cursor-pointer`}
        >
          <option value="" disabled hidden>Select degree</option>
          {["B.Tech", "B.Com", "BA", "B.Sc", "M.Tech", "M.Com", "MA", "M.Sc"].map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          <FiAward size={10} className="text-slate-400" /> Institution
        </label>
        <input
          type="text"
          value={formState.institution}
          onChange={(e) => setFormState({ ...formState, institution: e.target.value })}
          placeholder="Institution name"
          className={inputCls}
        />
      </div>
      <div>
        <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          <FiAward size={10} className="text-slate-400" /> University
        </label>
        <input
          type="text"
          value={formState.university}
          onChange={(e) => setFormState({ ...formState, university: e.target.value })}
          placeholder="University name"
          className={inputCls}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            <FiCalendar size={10} className="text-slate-400" /> Start Year
          </label>
          <input
            type="date"
            value={formState.startYear}
            onChange={(e) => setFormState({ ...formState, startYear: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            <FiCalendar size={10} className="text-slate-400" /> End Year
          </label>
          <input
            type="date"
            value={formState.endYear}
            onChange={(e) => setFormState({ ...formState, endYear: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h2 className="text-[14px] font-bold text-slate-900">Education</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Academic background and qualifications
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold px-3.5 py-2 rounded-lg shadow-sm shadow-primary-sm transition-colors"
        >
          <FiPlus size={13} /> Add
        </button>
      </div>

      {successMessage && (
        <div className="mx-5 mt-4 flex items-center gap-2 text-[12px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {successMessage}
        </div>
      )}

      {educationData.length === 0 ? (
        <div className="py-16 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-3">
            <FiInbox size={22} className="text-slate-400" />
          </div>
          <h3 className="text-[13px] font-bold text-slate-800 mb-1">
            No education records
          </h3>
          <p className="text-[12px] text-slate-500">
            Click "Add" to add your first education record.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {educationData.map((record, index) => (
            <div
              key={record.id || index}
              className="px-5 py-4 flex items-start gap-4 hover:bg-slate-50/70 transition-colors"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center flex-shrink-0 mt-0.5">
                <FiBookOpen size={16} className="text-primary" />
              </div>

              {/* Body */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-[14px] font-bold text-slate-900">
                    {record.degree}
                  </p>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft border border-primary-border rounded-md px-2 py-0.5">
                    {record.startYear || record.start_year || "—"} → {record.endYear || record.end_year || "—"}
                  </span>
                </div>
                <p className="text-[12px] text-slate-600 mt-1">
                  {record.institution}
                </p>
                {record.university && (
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {record.university}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => handleEdit(record)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
                  title="Edit"
                >
                  <FiEdit2 size={13} />
                </button>
                <button
                  onClick={() => handleDelete(record.id)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete"
                >
                  <FiTrash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-[15px] font-bold text-slate-900">
                  Add Education
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Add a new education record
                </p>
              </div>
              <button
                onClick={closeAddModal}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="p-5">{renderForm()}</div>
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={closeAddModal}
                disabled={saving}
                className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold shadow-sm shadow-primary-sm disabled:opacity-50 transition-colors"
              >
                <FiCheck size={12} /> {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-[15px] font-bold text-slate-900">
                  Edit Education
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Update this education record
                </p>
              </div>
              <button
                onClick={closeEditModal}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="p-5">{renderForm()}</div>
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={closeEditModal}
                disabled={saving}
                className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold shadow-sm shadow-primary-sm disabled:opacity-50 transition-colors"
              >
                <FiCheck size={12} /> {saving ? "Saving..." : "Update"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Education;