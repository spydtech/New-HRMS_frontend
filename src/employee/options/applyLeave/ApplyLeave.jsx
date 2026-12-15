// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { differenceInDays, parseISO } from "date-fns";
// import { FaPlusCircle } from "react-icons/fa";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// const initialLeaves = [
//   {
//     id: 1,
//     leaveType: "Earned Leave",
//     startdate: "2024-07-10",
//     enddate: "2024-07-15",
//     selecthalf: "Full Day",
//     reason: "Vacation",
//     status: "Pending",
//   },
//   {
//     id: 2,
//     leaveType: "Sick Leave",
//     startdate: "2024-07-20",
//     enddate: "2024-07-22",
//     selecthalf: "Full Day",
//     reason: "Flu",
//     status: "Approved",
//   },
// ];

// const initialLeaveCount = {
//   annualLeave: 10,
//   medicalLeave: 5,
//   otherLeave: 3,
//   remainingLeave: 8,
// };

// function ApplyLeave() {
//   const [leaves, setLeaves] = useState(initialLeaves);
//   const [leaveCount, setLeaveCount] = useState(initialLeaveCount);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [editEventId, setEditEventId] = useState(null); // Track if editing an event

//   const [newLeave, setNewLeave] = useState({
//     leaveType: "",
//     startdate: "",
//     enddate: "",
//     selecthalf: "",
//     reason: "",
//     status: "Pending",
//   });

//   useEffect(() => {
//     if (newLeave.startdate && newLeave.enddate) {
//       const fromDate = parseISO(newLeave.startdate);
//       const toDate = parseISO(newLeave.enddate);
//       const numOfDays = differenceInDays(toDate, fromDate) + 1; // +1 to include the end date
//       setNewLeave((prevLeave) => ({
//         ...prevLeave,
//         noOfDays: `${numOfDays} Days`,
//       }));
//     }
//   }, [newLeave.startdate, newLeave.enddate]);

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setNewLeave({
//       leaveType: "",
//       startdate: "",
//       enddate: "",
//       selecthalf: "",
//       reason: "",
//       status: "Pending",
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewLeave((prevLeave) => ({
//       ...prevLeave,
//       [name]: value,
//     }));
//   };

//   const updateLeaveCount = (leaveType) => {
//     setLeaveCount((prevCount) => {
//       const updatedCount = { ...prevCount };

//       if (leaveType === "Earned Leave") updatedCount.annualLeave -= 1;
//       else if (leaveType === "Sick Leave") updatedCount.medicalLeave -= 1;
//       else if (leaveType === "Casual Leave") updatedCount.otherLeave -= 1;

//       return updatedCount;
//     });
//   };

//   const handleAddLeave = () => {
//     // Add new leave
//     setLeaves((prevLeaves) => [
//       ...prevLeaves,
//       {
//         id: Date.now(),
//         leaveType: newLeave.leaveType,
//         startdate: newLeave.startdate,
//         enddate: newLeave.enddate,
//         selecthalf: newLeave.selecthalf,
//         reason: newLeave.reason,
//         status: newLeave.status,
//       },
//     ]);
//     // Update leave count for add operation
//     updateLeaveCount(newLeave.leaveType);

//     // Close the modal and reset form
//     closeModal();
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 3000);
//   };

//   const settingStatus = (status) => {
//     const statusClasses = {
//       Approved: "bg-[#04B440] p-2 rounded-lg text-white",
//       Rejected: "bg-red-500 p-2 rounded-lg text-whte",
//       Pending: "bg-yellow-500 px-[15px] p-2 rounded-lg text-white",
//     };
//     return <span className={statusClasses[status] || ""}>{status}</span>;
//   };

//   return (
//     <div className="mt-4 p-4  min-h-screen">
//       <div className=" flex flex-col md:flex-row justify-between">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Apply Leave
//           </span>
//         </div>
//       </div>
//       <div className="flex justify-end mr-4 mt-4">
//         <div className="">
//           <button
//             className="bg-[#2A546D] text-white flex items-center rounded-lg p-3 px-5 lg:text-lg"
//             onClick={() => setIsModalOpen(true)}
//           >
//             <FaPlusCircle className="text-white text-base  lg:text-lg mr-2" />
//             <span className=" text-xs sm:text-sm md:text-base lg:text-lg">
//               Apply Leave
//             </span>
//           </button>
//         </div>
//       </div>

//       <div className="flex flex-wrap justify-around text-white gap-4 pt-4">
//         {["Earned Leave", "Sick Leave", "Casual Leave"].map((type, i) => (
//           <div
//             key={i}
//             className={`py-6 text-lg px-4 rounded-lg lg:w-[300px] w-full font-semibold min-h-[200px] flex pl-4 flex-col ${
//               type === "Earned Leave"
//                 ? "bg-[#2a546d]"
//                 : type === "Sick Leave"
//                 ? "bg-[#2a546d]"
//                 : "bg-[#2a546d]"
//             }`}
//           >
//             <div className="text-center lg:text-lg   font-bold">{type}</div>
//             <ul className="text-[15px] list-none text-white mt-4">
//               <li className="flex justify-between items-center">
//                 <span className="inline-flex items-center">
//                   <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                   <span className="font-medium">Credited Leaves:</span>
//                 </span>
//                 <span className="ml-4">{leaveCount.annualLeave}</span>
//               </li>

//               <li className="flex justify-between items-center mt-2">
//                 <span className="inline-flex items-center">
//                   <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                   <span>Total Leaves:</span>
//                 </span>
//                 <span className="ml-4">{leaveCount.medicalLeave}</span>
//               </li>

//               <li className="flex justify-between items-center mt-2">
//                 <span className="inline-flex items-center">
//                   <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                   <span>Other Leaves:</span>
//                 </span>
//                 <span className="ml-4">{leaveCount.otherLeave}</span>
//               </li>
//             </ul>
//           </div>
//         ))}
//       </div>

//       <div className="mt-4">
//         <h3 className="text-lg text-[#2a546d]  font-semibold mb-2">
//           My Leaves
//         </h3>

//         <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2a546d] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//             <thead>
//               <tr className="bg-[#2a546d] text-white">
//                 <th className="p-3 border border-r-white border-[#2a546d] ">
//                   Leave Type
//                 </th>
//                 <th className="p-3 border-r border-white">Start Date</th>
//                 <th className="p-3 border-r border-white">End Date</th>
//                 <th className="p-3 border-r border-white">Full / Half-Day</th>
//                 <th className="p-3 border-r border-white">Reason</th>
//                 <th className="p-3  border  border-[#2a546d]">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {leaves.map((leave) => (
//                 <tr
//                   key={leave.id}
//                   className="text-center text-black border  border-[#2a546d]"
//                 >
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {leave.leaveType}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {leave.startdate}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {leave.enddate}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {leave.selecthalf}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {leave.reason}
//                   </td>
//                   <td className="p-3  ">
//                     <button className="">{settingStatus(leave.status)}</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {showSuccessMessage && (
//           <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//             <div className="bg-[#2A546D] p-8 rounded-lg text-center text-white">
//               <h2 className="text-xl mb-4">
//                 <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//               </h2>
//               <p>
//                 {editEventId
//                   ? "Event updated successfully!"
//                   : "Leave added successfully!"}
//               </p>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Modal for Adding Leave */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div className="bg-white text-black h-80 overflow-y-scroll p-8 scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2a546d] rounded shadow-lg max-w-md w-full">
//             <h3 className="text-lg font-semibold mb-4">Apply for Leave</h3>
//             <form>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Leave Type</label>
//                 <select
//                   name="leaveType"
//                   value={newLeave.leaveType}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded"
//                 >
//                   <option value="" disabled hidden>
//                     Select Leave Type
//                   </option>
//                   <option value="Earned Leave">Earned Leave</option>
//                   <option value="Sick Leave">Sick Leave</option>
//                   <option value="Casual Leave">Casual Leave</option>
//                 </select>
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Start Date</label>
//                 <input
//                   type="date"
//                   name="startdate"
//                   value={newLeave.startdate}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">End Date</label>
//                 <input
//                   type="date"
//                   name="enddate"
//                   value={newLeave.enddate}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Half Day</label>
//                 <select
//                   name="selecthalf"
//                   value={newLeave.selecthalf}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded"
//                 >
//                   <option value="" disabled hidden>
//                     Select Half Day
//                   </option>
//                   <option value="First Half">First Half</option>
//                   <option value="Second Half">Second Half</option>
//                   <option value="Full Day">Full Day</option>
//                 </select>
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Reason</label>
//                 <textarea
//                   name="reason"
//                   value={newLeave.reason}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded"
//                 />
//               </div>
//             </form>

//             <div className="flex justify-end mt-4">
//               <button
//                 onClick={closeModal}
//                 className="mr-2 h-[40px] w-[120px] bg-gray-400 text-white rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddLeave}
//                 className="h-[40px] w-[120px] bg-[#2A546D] text-white rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ApplyLeave;





// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { differenceInDays, parseISO } from "date-fns";
// import { FaPlusCircle } from "react-icons/fa";
// import { IoMdCheckmarkCircleOutline, IoMdCloseCircleOutline } from "react-icons/io";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import { leavesAPI } from "../../../services/api"; 

// const mapToBackendType = (uiType) => {
//   switch (uiType) {
//     case "Earned Leave": return "earned";
//     case "Sick Leave": return "sick";
//     case "Casual Leave": return "casual";
//     default: return "casual";
//   }
// };

// const mapToUiType = (backendType) => {
//   switch (backendType) {
//     case "earned": return "Earned Leave";
//     case "sick": return "Sick Leave";
//     case "casual": return "Casual Leave";
//     default: return backendType;
//   }
// };

// function ApplyLeave() {
//   const [leaves, setLeaves] = useState([]);
//   const [leaveCount, setLeaveCount] = useState({
//     casual: 0,
//     sick: 0,
//     earned: 0,
//     totalPending: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [saving, setSaving] = useState(false);

//   // ✅ NEW: State for the Error Popup
//   const [errorModalOpen, setErrorModalOpen] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const [newLeave, setNewLeave] = useState({
//     leaveType: "",
//     startdate: "",
//     enddate: "",
//     selecthalf: "Full Day",
//     reason: "",
//     status: "Pending",
//   });

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [balanceRes, leavesRes] = await Promise.all([
//         leavesAPI.myBalance(),
//         leavesAPI.myLeaves(),
//       ]);
      
//       setLeaveCount(balanceRes.data || { casual: 0, sick: 0, earned: 0, totalPending: 0 });
//       setLeaves(Array.isArray(leavesRes.data) ? leavesRes.data : []);
//     } catch (err) {
//       console.error("Failed to load leave data:", err);
//       const detail = err?.response?.data?.detail;
//       toast.error(typeof detail === "string" ? detail : "Failed to load leave data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (newLeave.startdate && newLeave.enddate) {
//       const fromDate = parseISO(newLeave.startdate);
//       const toDate = parseISO(newLeave.enddate);
//       if (toDate >= fromDate) {
//         const numOfDays = differenceInDays(toDate, fromDate) + 1;
//         setNewLeave((prevLeave) => ({
//           ...prevLeave,
//           noOfDays: `${numOfDays} Days`,
//         }));
//       }
//     }
//   }, [newLeave.startdate, newLeave.enddate]);

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setNewLeave({
//       leaveType: "",
//       startdate: "",
//       enddate: "",
//       selecthalf: "Full Day",
//       reason: "",
//       status: "Pending",
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewLeave((prevLeave) => ({
//       ...prevLeave,
//       [name]: value,
//     }));
//   };

//   const handleAddLeave = async () => {
//     if (!newLeave.leaveType || !newLeave.startdate || !newLeave.enddate) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     const payload = {
//       leaveType: mapToBackendType(newLeave.leaveType),
//       startdate: newLeave.startdate,
//       enddate: newLeave.enddate,
//       selecthalf: newLeave.selecthalf || "Full Day",
//       reason: newLeave.reason,
//     };

//     setSaving(true);
//     try {
//       await leavesAPI.apply(payload);
      
//       closeModal();
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
      
//       await fetchData();
//     } catch (err) {
//       // ✅ Check if the error is a leave balance/allocation issue
//       const detail = err?.response?.data?.detail;
//       const errorText = typeof detail === "string" ? detail : "Failed to apply for leave";
      
//       if (errorText.includes("not allocated") || errorText.includes("Insufficient") || errorText.includes("0 leaves")) {
//         setErrorMessage(errorText);
//         setErrorModalOpen(true);
//       } else {
//         toast.error(errorText);
//       }
//     } finally {
//       setSaving(false);
//     }
//   };

//   const settingStatus = (status) => {
//     const s = status.toLowerCase();
//     const statusClasses = {
//       approved: "bg-[#04B440] p-2 rounded-lg text-white",
//       rejected: "bg-red-500 p-2 rounded-lg text-white",
//       cancelled: "bg-gray-400 p-2 rounded-lg text-white",
//       pending: "bg-yellow-500 px-[15px] p-2 rounded-lg text-white",
//     };
//     return (
//       <span className={`${statusClasses[s] || "bg-gray-300"} capitalize`}>
//         {s}
//       </span>
//     );
//   };

//   return (
//     <div className="mt-4 p-4 min-h-screen">
//       <div className="flex flex-col md:flex-row justify-between">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Apply Leave
//           </span>
//         </div>
//       </div>
      
//       <div className="flex justify-end mr-4 mt-4">
//         <button
//           className="bg-[#2A546D] text-white flex items-center rounded-lg p-3 px-5 lg:text-lg hover:opacity-90"
//           onClick={() => setIsModalOpen(true)}
//         >
//           <FaPlusCircle className="text-white text-base lg:text-lg mr-2" />
//           <span className="text-xs sm:text-sm md:text-base lg:text-lg">
//             Apply Leave
//           </span>
//         </button>
//       </div>

//       <div className="flex flex-wrap justify-around text-white gap-4 pt-4">
//         {[
//           { label: "Earned Leave", key: "earned" },
//           { label: "Sick Leave", key: "sick" },
//           { label: "Casual Leave", key: "casual" },
//         ].map((item, i) => (
//           <div
//             key={i}
//             className="py-6 text-lg px-4 rounded-lg lg:w-[300px] w-full font-semibold min-h-[200px] flex pl-4 flex-col bg-[#2a546d]"
//           >
//             <div className="text-center lg:text-lg font-bold">{item.label}</div>
//             <ul className="text-[15px] list-none text-white mt-4 space-y-2">
//               <li className="flex justify-between items-center">
//                 <span className="inline-flex items-center">
//                   <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                   <span className="font-medium">Available:</span>
//                 </span>
//                 <span className="ml-4">{leaveCount[item.key] || 0}</span>
//               </li>
//               <li className="flex justify-between items-center">
//                 <span className="inline-flex items-center">
//                   <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                   <span>Total Pending:</span>
//                 </span>
//                 <span className="ml-4">{leaveCount.totalPending || 0}</span>
//               </li>
//             </ul>
//           </div>
//         ))}
//       </div>

//       <div className="mt-8">
//         <h3 className="text-lg text-[#2a546d] font-semibold mb-2">
//           My Leaves
//         </h3>

//         <div className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead>
//               <tr className="bg-[#2a546d] text-white">
//                 <th className="p-3 border border-r-white border-[#2a546d]">Leave Type</th>
//                 <th className="p-3 border-r border-white">Start Date</th>
//                 <th className="p-3 border-r border-white">End Date</th>
//                 <th className="p-3 border-r border-white">Days</th>
//                 <th className="p-3 border-r border-white">Full / Half-Day</th>
//                 <th className="p-3 border-r border-white">Reason</th>
//                 <th className="p-3 border border-[#2a546d]">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="text-center py-4 text-gray-500">
//                     Loading leaves...
//                   </td>
//                 </tr>
//               ) : leaves.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="text-center py-4 text-gray-500">
//                     No leave records found.
//                   </td>
//                 </tr>
//               ) : (
//                 leaves.map((leave) => (
//                   <tr
//                     key={leave.id}
//                     className="text-center text-black border border-[#2a546d]"
//                   >
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {mapToUiType(leave.leaveType)}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {dayjs(leave.fromDate).format("DD MMM YYYY")}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {dayjs(leave.toDate).format("DD MMM YYYY")}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {leave.totalDays} {leave.totalDays === 1 ? "Day" : "Days"}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {leave.halfDay || "Full Day"}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {leave.reason || "—"}
//                     </td>
//                     <td className="p-3">
//                       {settingStatus(leave.status)}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ✅ NEW: Error Popup Modal */}
//       {errorModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white p-8 rounded-lg text-center max-w-sm w-full shadow-2xl">
//             <IoMdCloseCircleOutline className="inline-block text-6xl text-red-500 mb-4" />
//             <h2 className="text-xl font-bold text-gray-800 mb-2">Cannot Apply</h2>
//             <p className="text-gray-600 mb-6">{errorMessage}</p>
//             <button
//               onClick={() => setErrorModalOpen(false)}
//               className="w-full bg-[#2A546D] text-white py-2 rounded-lg hover:opacity-90"
//             >
//               Okay
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Success Message Modal */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#2A546D] p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>Leave applied successfully!</p>
//           </div>
//         </div>
//       )}

//       {/* Apply Leave Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
//           <div className="bg-white text-black h-auto max-h-[90vh] overflow-y-auto p-8 scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] rounded shadow-lg max-w-md w-full">
//             <h3 className="text-lg font-semibold mb-4 text-[#2A546D]">Apply for Leave</h3>
//             <form onSubmit={(e) => e.preventDefault()}>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Leave Type *</label>
//                 <select
//                   name="leaveType"
//                   value={newLeave.leaveType}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]"
//                 >
//                   <option value="" disabled hidden>Select Leave Type</option>
//                   <option value="Earned Leave">Earned Leave</option>
//                   <option value="Sick Leave">Sick Leave</option>
//                   <option value="Casual Leave">Casual Leave</option>
//                 </select>
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Start Date *</label>
//                 <input
//                   type="date"
//                   name="startdate"
//                   value={newLeave.startdate}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">End Date *</label>
//                 <input
//                   type="date"
//                   name="enddate"
//                   value={newLeave.enddate}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Full / Half-Day</label>
//                 <select
//                   name="selecthalf"
//                   value={newLeave.selecthalf}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]"
//                 >
//                   <option value="Full Day">Full Day</option>
//                   <option value="First Half">First Half</option>
//                   <option value="Second Half">Second Half</option>
//                 </select>
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Reason</label>
//                 <textarea
//                   name="reason"
//                   value={newLeave.reason}
//                   onChange={handleInputChange}
//                   rows={3}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]"
//                   placeholder="Provide a brief reason..."
//                 />
//               </div>
//             </form>

//             <div className="flex justify-end mt-4">
//               <button
//                 onClick={closeModal}
//                 className="mr-2 h-[40px] w-[100px] bg-gray-300 text-gray-700 font-medium rounded hover:bg-gray-400"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddLeave}
//                 disabled={saving}
//                 className={`h-[40px] w-[120px] text-white font-medium rounded ${
//                   saving ? "bg-gray-400" : "bg-[#2A546D] hover:opacity-90"
//                 }`}
//               >
//                 {saving ? "Saving..." : "Submit"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ApplyLeave;



// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { differenceInDays, parseISO } from "date-fns";
// import { FaPlusCircle } from "react-icons/fa";
// import { IoMdCheckmarkCircleOutline, IoMdCloseCircleOutline } from "react-icons/io";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import { leavesAPI } from "../../../services/api";

// const mapToBackendType = (uiType) => {
//   switch (uiType) {
//     case "Earned Leave": return "earned";
//     case "Sick Leave":   return "sick";
//     case "Casual Leave": return "casual";
//     default:             return "casual";
//   }
// };

// const mapToUiType = (backendType) => {
//   switch (backendType) {
//     case "earned": return "Earned Leave";
//     case "sick":   return "Sick Leave";
//     case "casual": return "Casual Leave";
//     default:       return backendType;
//   }
// };

// const emptyLeave = {
//   leaveType: "",
//   startdate: "",
//   enddate: "",
//   selecthalf: "Full Day",
//   reason: "",
//   status: "Pending",
// };

// function ApplyLeave() {
//   const [leaves, setLeaves] = useState([]);
//   const [leaveCount, setLeaveCount] = useState({
//     casual: 0, sick: 0, earned: 0,
//     casualAllocated: 0, casualUsed: 0, casualPending: 0,
//     sickAllocated: 0,   sickUsed: 0,   sickPending: 0,
//     earnedAllocated: 0, earnedUsed: 0, earnedPending: 0,
//     totalPending: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const [errorModalOpen, setErrorModalOpen] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const [newLeave, setNewLeave] = useState(emptyLeave);

//   useEffect(() => { fetchData(); }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [balanceRes, leavesRes] = await Promise.all([
//         leavesAPI.myBalance(),
//         leavesAPI.myLeaves(),
//       ]);
//       setLeaveCount(balanceRes.data || {});
//       setLeaves(Array.isArray(leavesRes.data) ? leavesRes.data : []);
//     } catch (err) {
//       const detail = err?.response?.data?.detail;
//       toast.error(typeof detail === "string" ? detail : "Failed to load leave data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (newLeave.startdate && newLeave.enddate) {
//       const fromDate = parseISO(newLeave.startdate);
//       const toDate = parseISO(newLeave.enddate);
//       if (toDate >= fromDate) {
//         const numOfDays = differenceInDays(toDate, fromDate) + 1;
//         setNewLeave((prev) => ({ ...prev, noOfDays: `${numOfDays} Days` }));
//       }
//     }
//   }, [newLeave.startdate, newLeave.enddate]);

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setNewLeave(emptyLeave);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewLeave((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleAddLeave = async () => {
//     if (!newLeave.leaveType || !newLeave.startdate || !newLeave.enddate) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     const payload = {
//       leaveType: mapToBackendType(newLeave.leaveType),
//       startdate: newLeave.startdate,
//       enddate: newLeave.enddate,
//       selecthalf: newLeave.selecthalf || "Full Day",
//       reason: newLeave.reason,
//     };

//     setSaving(true);
//     try {
//       await leavesAPI.apply(payload);
//       closeModal();
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       await fetchData();
//     } catch (err) {
//       const detail = err?.response?.data?.detail;
//       const errorText =
//         typeof detail === "string" ? detail : "Failed to apply for leave";

//       const criticalKeywords = [
//         "Insufficient", "not allocated", "not configured", "inactive",
//         "balance", "overlapping", "Monthly limit", "maximum",
//         "backdated", "future-dated", "Half-day", "continuous",
//       ];
//       const isCritical = criticalKeywords.some((k) =>
//         errorText.toLowerCase().includes(k.toLowerCase())
//       );

//       if (isCritical) {
//         setErrorMessage(errorText);
//         setErrorModalOpen(true);
//       } else {
//         toast.error(errorText);
//       }
//     } finally {
//       setSaving(false);
//     }
//   };

//   const settingStatus = (status) => {
//     const s = status.toLowerCase();
//     const statusClasses = {
//       approved:  "bg-[#04B440] p-2 rounded-lg text-white",
//       rejected:  "bg-red-500 p-2 rounded-lg text-white",
//       cancelled: "bg-gray-400 p-2 rounded-lg text-white",
//       pending:   "bg-yellow-500 px-[15px] p-2 rounded-lg text-white",
//     };
//     return (
//       <span className={`${statusClasses[s] || "bg-gray-300"} capitalize`}>
//         {s}
//       </span>
//     );
//   };

//   return (
//     <div className="mt-4 p-4 min-h-screen">
//       <div className="flex flex-col md:flex-row justify-between">
//         <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//           Employee / Apply Leave
//         </span>
//       </div>

//       <div className="flex justify-end mr-4 mt-4">
//         <button
//           className="bg-[#2A546D] text-white flex items-center rounded-lg p-3 px-5 lg:text-lg hover:opacity-90"
//           onClick={() => setIsModalOpen(true)}
//         >
//           <FaPlusCircle className="text-white text-base lg:text-lg mr-2" />
//           <span className="text-xs sm:text-sm md:text-base lg:text-lg">
//             Apply Leave
//           </span>
//         </button>
//       </div>

//       {/* Balance cards */}
//       <div className="flex flex-wrap justify-around text-white gap-4 pt-4">
//         {[
//           { label: "Earned Leave", key: "earned" },
//           { label: "Sick Leave",   key: "sick" },
//           { label: "Casual Leave", key: "casual" },
//         ].map((item, i) => {
//           const available = leaveCount[item.key] ?? 0;
//           const pending   = leaveCount[`${item.key}Pending`] ?? 0;
//           const used      = leaveCount[`${item.key}Used`] ?? 0;
//           const allocated = leaveCount[`${item.key}Allocated`] ?? 0;

//           return (
//             <div
//               key={i}
//               className="py-6 text-lg px-4 rounded-lg lg:w-[300px] w-full font-semibold min-h-[200px] flex pl-4 flex-col bg-[#2a546d]"
//             >
//               <div className="text-center lg:text-lg font-bold">{item.label}</div>
//               <ul className="text-[15px] list-none text-white mt-4 space-y-2">
//                 <li className="flex justify-between items-center">
//                   <span className="inline-flex items-center">
//                     <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                     <span className="font-medium">Available:</span>
//                   </span>
//                   <span className="ml-4">{available}</span>
//                 </li>
//                 <li className="flex justify-between items-center">
//                   <span className="inline-flex items-center">
//                     <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                     <span>Pending:</span>
//                   </span>
//                   <span className="ml-4">{pending}</span>
//                 </li>
//                 <li className="flex justify-between items-center">
//                   <span className="inline-flex items-center">
//                     <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                     <span>Used:</span>
//                   </span>
//                   <span className="ml-4">{used}</span>
//                 </li>
//                 <li className="flex justify-between items-center opacity-80">
//                   <span className="inline-flex items-center">
//                     <span className="inline-block w-2 h-2 bg-white rounded-full mr-2"></span>
//                     <span>Allocated:</span>
//                   </span>
//                   <span className="ml-4">{allocated}</span>
//                 </li>
//               </ul>
//             </div>
//           );
//         })}
//       </div>

//       {/* Leaves table */}
//       <div className="mt-8">
//         <h3 className="text-lg text-[#2a546d] font-semibold mb-2">My Leaves</h3>
//         <div className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead>
//               <tr className="bg-[#2a546d] text-white">
//                 <th className="p-3 border border-r-white border-[#2a546d]">Leave Type</th>
//                 <th className="p-3 border-r border-white">Start Date</th>
//                 <th className="p-3 border-r border-white">End Date</th>
//                 <th className="p-3 border-r border-white">Days</th>
//                 <th className="p-3 border-r border-white">Full / Half-Day</th>
//                 <th className="p-3 border-r border-white">Reason</th>
//                 <th className="p-3 border border-[#2a546d]">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr><td colSpan={7} className="text-center py-4 text-gray-500">Loading leaves...</td></tr>
//               ) : leaves.length === 0 ? (
//                 <tr><td colSpan={7} className="text-center py-4 text-gray-500">No leave records found.</td></tr>
//               ) : (
//                 leaves.map((leave) => (
//                   <tr key={leave.id} className="text-center text-black border border-[#2a546d]">
//                     <td className="p-3 border-r border-[#2a546d]">{mapToUiType(leave.leaveType)}</td>
//                     <td className="p-3 border-r border-[#2a546d]">{dayjs(leave.fromDate).format("DD MMM YYYY")}</td>
//                     <td className="p-3 border-r border-[#2a546d]">{dayjs(leave.toDate).format("DD MMM YYYY")}</td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {leave.totalDays} {leave.totalDays === 1 ? "Day" : "Days"}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">{leave.halfDay || "Full Day"}</td>
//                     <td className="p-3 border-r border-[#2a546d]">{leave.reason || "—"}</td>
//                     <td className="p-3">{settingStatus(leave.status)}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Error modal */}
//       {errorModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white p-8 rounded-lg text-center max-w-sm w-full shadow-2xl">
//             <IoMdCloseCircleOutline className="inline-block text-6xl text-red-500 mb-4" />
//             <h2 className="text-xl font-bold text-gray-800 mb-2">Cannot Apply</h2>
//             <p className="text-gray-600 mb-6">{errorMessage}</p>
//             <button
//               onClick={() => setErrorModalOpen(false)}
//               className="w-full bg-[#2A546D] text-white py-2 rounded-lg hover:opacity-90"
//             >
//               Okay
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Success modal */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#2A546D] p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>Leave applied successfully!</p>
//           </div>
//         </div>
//       )}

//       {/* Apply modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
//           <div className="bg-white text-black h-auto max-h-[90vh] overflow-y-auto p-8 scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] rounded shadow-lg max-w-md w-full">
//             <h3 className="text-lg font-semibold mb-4 text-[#2A546D]">Apply for Leave</h3>
//             <form onSubmit={(e) => e.preventDefault()}>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Leave Type *</label>
//                 <select
//                   name="leaveType"
//                   value={newLeave.leaveType}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]"
//                 >
//                   <option value="" disabled hidden>Select Leave Type</option>
//                   <option value="Earned Leave">Earned Leave ({leaveCount.earned ?? 0} available)</option>
//                   <option value="Sick Leave">Sick Leave ({leaveCount.sick ?? 0} available)</option>
//                   <option value="Casual Leave">Casual Leave ({leaveCount.casual ?? 0} available)</option>
//                 </select>
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Start Date *</label>
//                 <input type="date" name="startdate" value={newLeave.startdate}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]" />
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">End Date *</label>
//                 <input type="date" name="enddate" value={newLeave.enddate}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]" />
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Full / Half-Day</label>
//                 <select name="selecthalf" value={newLeave.selecthalf}
//                   onChange={handleInputChange}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]">
//                   <option value="Full Day">Full Day</option>
//                   <option value="First Half">First Half</option>
//                   <option value="Second Half">Second Half</option>
//                 </select>
//               </div>
//               <div className="mb-4">
//                 <label className="block mb-2 font-semibold">Reason</label>
//                 <textarea name="reason" value={newLeave.reason}
//                   onChange={handleInputChange} rows={3}
//                   className="w-full border px-4 py-2 rounded focus:outline-none focus:border-[#2A546D]"
//                   placeholder="Provide a brief reason..." />
//               </div>
//             </form>

//             <div className="flex justify-end mt-4">
//               <button onClick={closeModal}
//                 className="mr-2 h-[40px] w-[100px] bg-gray-300 text-gray-700 font-medium rounded hover:bg-gray-400">
//                 Cancel
//               </button>
//               <button onClick={handleAddLeave} disabled={saving}
//                 className={`h-[40px] w-[120px] text-white font-medium rounded ${
//                   saving ? "bg-gray-400" : "bg-[#2A546D] hover:opacity-90"
//                 }`}>
//                 {saving ? "Saving..." : "Submit"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ApplyLeave;






// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { differenceInDays, parseISO } from "date-fns";
// import {
//   FiPlus, FiX, FiCalendar, FiCheckCircle, FiXCircle,
//   FiClock, FiInfo, FiInbox, FiCheck, FiAlertCircle, FiFilter,
// } from "react-icons/fi";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import { leavesAPI } from "../../../services/api";
// import { useTheme } from "../../../context/ThemeContext";

// // ─── leave type mapping (unchanged) ─────────────────────────────
// const mapToBackendType = (uiType) => {
//   switch (uiType) {
//     case "Earned Leave": return "earned";
//     case "Sick Leave":   return "sick";
//     case "Casual Leave": return "casual";
//     default:             return "casual";
//   }
// };

// const mapToUiType = (backendType) => {
//   switch (backendType) {
//     case "earned": return "Earned Leave";
//     case "sick":   return "Sick Leave";
//     case "casual": return "Casual Leave";
//     default:       return backendType;
//   }
// };

// const emptyLeave = {
//   leaveType: "",
//   startdate: "",
//   enddate: "",
//   selecthalf: "Full Day",
//   reason: "",
//   status: "Pending",
// };

// // ─── status styles — semantic colors preserved ──────────────────
// const STATUS_STYLES = {
//   approved:  {
//     bg: "bg-emerald-50",
//     text: "text-emerald-700",
//     border: "border-emerald-200",
//     icon: FiCheckCircle,
//   },
//   rejected:  {
//     bg: "bg-rose-50",
//     text: "text-rose-700",
//     border: "border-rose-200",
//     icon: FiXCircle,
//   },
//   cancelled: {
//     bg: "bg-slate-100",
//     text: "text-slate-600",
//     border: "border-slate-200",
//     icon: FiX,
//   },
//   pending:   {
//     bg: "bg-amber-50",
//     text: "text-amber-700",
//     border: "border-amber-200",
//     icon: FiClock,
//   },
// };

// const StatusPill = ({ status }) => {
//   const s = (status || "pending").toLowerCase();
//   const style = STATUS_STYLES[s] || STATUS_STYLES.pending;
//   const Icon = style.icon;
//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${style.bg} ${style.text} ${style.border}`}
//     >
//       <Icon size={11} />
//       {s.charAt(0).toUpperCase() + s.slice(1)}
//     </span>
//   );
// };

// // ─── circular progress for balance cards ────────────────────────
// const CircleProgress = ({ value, max, size = 52, stroke = 5, color = "var(--primary)" }) => {
//   const radius = (size - stroke) / 2;
//   const circumference = 2 * Math.PI * radius;
//   const pct = max > 0 ? Math.min(1, value / max) : 0;
//   const offset = circumference * (1 - pct);
//   return (
//     <svg width={size} height={size} className="transform -rotate-90 flex-shrink-0">
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={radius}
//         fill="none"
//         stroke="rgba(148,163,184,0.22)"
//         strokeWidth={stroke}
//       />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={radius}
//         fill="none"
//         stroke={color}
//         strokeWidth={stroke}
//         strokeDasharray={circumference}
//         strokeDashoffset={offset}
//         strokeLinecap="round"
//         style={{ transition: "stroke-dashoffset 0.6s ease" }}
//       />
//     </svg>
//   );
// };

// const cardShadow =
//   "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

// function ApplyLeave() {
//   const { themes, theme } = useTheme();
//   const primaryHex = themes[theme]?.primary || "#0098F1";

//   const [leaves, setLeaves] = useState([]);
//   const [leaveCount, setLeaveCount] = useState({
//     casual: 0, sick: 0, earned: 0,
//     casualAllocated: 0, casualUsed: 0, casualPending: 0,
//     sickAllocated: 0,   sickUsed: 0,   sickPending: 0,
//     earnedAllocated: 0, earnedUsed: 0, earnedPending: 0,
//     totalPending: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [statusFilter, setStatusFilter] = useState("all");

//   const [errorModalOpen, setErrorModalOpen] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const [newLeave, setNewLeave] = useState(emptyLeave);

//   useEffect(() => { fetchData(); }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [balanceRes, leavesRes] = await Promise.all([
//         leavesAPI.myBalance(),
//         leavesAPI.myLeaves(),
//       ]);
//       setLeaveCount(balanceRes.data || {});
//       setLeaves(Array.isArray(leavesRes.data) ? leavesRes.data : []);
//     } catch (err) {
//       const detail = err?.response?.data?.detail;
//       toast.error(typeof detail === "string" ? detail : "Failed to load leave data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Auto-calculate days (unchanged logic)
//   useEffect(() => {
//     if (newLeave.startdate && newLeave.enddate) {
//       const fromDate = parseISO(newLeave.startdate);
//       const toDate = parseISO(newLeave.enddate);
//       if (toDate >= fromDate) {
//         const numOfDays = differenceInDays(toDate, fromDate) + 1;
//         setNewLeave((prev) => ({ ...prev, noOfDays: `${numOfDays} Days` }));
//       }
//     }
//   }, [newLeave.startdate, newLeave.enddate]);

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setNewLeave(emptyLeave);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewLeave((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleAddLeave = async () => {
//     if (!newLeave.leaveType || !newLeave.startdate || !newLeave.enddate) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     const payload = {
//       leaveType: mapToBackendType(newLeave.leaveType),
//       startdate: newLeave.startdate,
//       enddate: newLeave.enddate,
//       selecthalf: newLeave.selecthalf || "Full Day",
//       reason: newLeave.reason,
//     };

//     setSaving(true);
//     try {
//       await leavesAPI.apply(payload);
//       closeModal();
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       await fetchData();
//     } catch (err) {
//       const detail = err?.response?.data?.detail;
//       const errorText =
//         typeof detail === "string" ? detail : "Failed to apply for leave";

//       const criticalKeywords = [
//         "Insufficient", "not allocated", "not configured", "inactive",
//         "balance", "overlapping", "Monthly limit", "maximum",
//         "backdated", "future-dated", "Half-day", "continuous",
//       ];
//       const isCritical = criticalKeywords.some((k) =>
//         errorText.toLowerCase().includes(k.toLowerCase())
//       );

//       if (isCritical) {
//         setErrorMessage(errorText);
//         setErrorModalOpen(true);
//       } else {
//         toast.error(errorText);
//       }
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ─── Filtered leaves ──────────────────────────────────────────
//   const filteredLeaves = useMemo(() => {
//     if (statusFilter === "all") return leaves;
//     return leaves.filter(
//       (l) => String(l.status || "").toLowerCase() === statusFilter
//     );
//   }, [leaves, statusFilter]);

//   // ─── Counts for tabs ──────────────────────────────────────────
//   const counts = useMemo(() => {
//     const base = { all: leaves.length, pending: 0, approved: 0, rejected: 0, cancelled: 0 };
//     leaves.forEach((l) => {
//       const s = String(l.status || "").toLowerCase();
//       if (base[s] !== undefined) base[s]++;
//     });
//     return base;
//   }, [leaves]);

//   // ─── Balance cards ────────────────────────────────────────────
//   const balanceCards = [
//     {
//       key: "earned",
//       label: "Earned Leave",
//       tint: "text-amber-600",
//       bg: "bg-amber-50",
//       border: "border-amber-100",
//       ringColor: "#F59E0B",
//     },
//     {
//       key: "sick",
//       label: "Sick Leave",
//       tint: "text-rose-600",
//       bg: "bg-rose-50",
//       border: "border-rose-100",
//       ringColor: "#F43F5E",
//     },
//     {
//       key: "casual",
//       label: "Casual Leave",
//       tint: "text-teal-600",
//       bg: "bg-teal-50",
//       border: "border-teal-100",
//       ringColor: "#14B8A6",
//     },
//   ];

//   const daysPreview = useMemo(() => {
//     if (!newLeave.startdate || !newLeave.enddate) return null;
//     try {
//       const from = parseISO(newLeave.startdate);
//       const to = parseISO(newLeave.enddate);
//       if (to < from) return { error: true };
//       const total = differenceInDays(to, from) + 1;
//       const adjusted = newLeave.selecthalf !== "Full Day" ? total - 0.5 : total;
//       return { total: adjusted, raw: total };
//     } catch {
//       return null;
//     }
//   }, [newLeave.startdate, newLeave.enddate, newLeave.selecthalf]);

//   return (
//     <div className="p-4 mt-4 min-h-screen pb-10 relative">

//       {/* Subtle ambient glow */}
//       <div
//         className="pointer-events-none absolute top-0 left-0 right-0 h-[400px] -z-10"
//         style={{
//           background: `radial-gradient(ellipse 800px 300px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%),
//                        radial-gradient(ellipse 700px 260px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.05), transparent 70%)`,
//         }}
//       />

//       {/* ─── Page Header ─── */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
//         <div>
//           <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
//             Employee · Leave
//           </p>
//           <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
//             Apply for Leave
//           </h1>
//           <p className="text-sm text-slate-500 mt-1">
//             View your balances and manage your leave requests.
//           </p>
//         </div>

//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground
//                      font-bold text-[13px] shadow-lg shadow-primary/30
//                      hover:bg-primary-hover active:scale-[0.97]
//                      transition-all duration-200"
//         >
//           <FiPlus size={16} />
//           Apply Leave
//         </button>
//       </div>

//       {/* ─── Balance cards ─── */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//         {balanceCards.map((card) => {
//           const available = leaveCount[card.key] ?? 0;
//           const pending   = leaveCount[`${card.key}Pending`] ?? 0;
//           const used      = leaveCount[`${card.key}Used`] ?? 0;
//           const allocated = leaveCount[`${card.key}Allocated`] ?? 0;

//           return (
//             <div
//               key={card.key}
//               className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} p-5
//                           hover:-translate-y-0.5 transition-transform duration-200`}
//             >
//               <div className="flex items-start justify-between gap-3 mb-4">
//                 <div>
//                   <p className="text-[10px] uppercase tracking-[0.14em] text-slate-400 font-bold">
//                     {card.label}
//                   </p>
//                   <div className="flex items-baseline gap-1.5 mt-1">
//                     <p className={`text-[34px] font-black tracking-tighter tabular-nums leading-none ${card.tint}`}>
//                       {available}
//                     </p>
//                     <p className="text-[11px] font-semibold text-slate-400">
//                       / {allocated} available
//                     </p>
//                   </div>
//                 </div>

//                 <div className="relative flex-shrink-0">
//                   <CircleProgress
//                     value={allocated > 0 ? available : 0}
//                     max={allocated || 1}
//                     size={56}
//                     stroke={5}
//                     color={card.ringColor}
//                   />
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <span className={`text-[10px] font-black tabular-nums ${card.tint}`}>
//                       {allocated > 0 ? Math.round((available / allocated) * 100) : 0}%
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
//                 <div>
//                   <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Used</p>
//                   <p className="text-[15px] font-black text-slate-800 tabular-nums mt-0.5">{used}</p>
//                 </div>
//                 <div>
//                   <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Pending</p>
//                   <p className="text-[15px] font-black text-amber-600 tabular-nums mt-0.5">{pending}</p>
//                 </div>
//                 <div>
//                   <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Total</p>
//                   <p className="text-[15px] font-black text-slate-800 tabular-nums mt-0.5">{allocated}</p>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* ─── Leaves table card ─── */}
//       <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} overflow-hidden`}>

//         {/* Header row */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 p-5 border-b border-slate-100">
//           <div>
//             <h2 className="text-[16px] font-black text-slate-900 tracking-tight">
//               My Leaves
//             </h2>
//             <p className="text-[11px] text-slate-500 mt-0.5">
//               {filteredLeaves.length} of {leaves.length} records
//             </p>
//           </div>

//           {/* Status filter tabs */}
//           <div className="inline-flex p-1 bg-slate-100 rounded-xl flex-wrap">
//             {[
//               { id: "all", label: "All", count: counts.all },
//               { id: "pending", label: "Pending", count: counts.pending },
//               { id: "approved", label: "Approved", count: counts.approved },
//               { id: "rejected", label: "Rejected", count: counts.rejected },
//               { id: "cancelled", label: "Cancelled", count: counts.cancelled },
//             ].map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setStatusFilter(tab.id)}
//                 className={`px-3 h-8 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${
//                   statusFilter === tab.id
//                     ? "bg-white text-slate-900 shadow-sm"
//                     : "text-slate-500 hover:text-slate-800"
//                 }`}
//               >
//                 {tab.label}
//                 {tab.count > 0 && (
//                   <span
//                     className={`text-[9px] font-black rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center ${
//                       statusFilter === tab.id
//                         ? "bg-slate-900 text-white"
//                         : "bg-slate-200 text-slate-600"
//                     }`}
//                   >
//                     {tab.count}
//                   </span>
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Table body */}
//         {loading ? (
//           <div className="py-20 flex flex-col items-center justify-center text-slate-400">
//             <div className="w-8 h-8 border-[3px] border-slate-200 border-t-primary rounded-full animate-spin mb-3" />
//             <p className="text-sm font-medium">Loading leaves...</p>
//           </div>
//         ) : filteredLeaves.length === 0 ? (
//           <div className="py-20 flex flex-col items-center justify-center text-slate-400 px-6">
//             <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-4">
//               <FiInbox size={26} className="text-slate-400" />
//             </div>
//             <h3 className="text-slate-800 font-bold text-base mb-1">
//               No leave records
//             </h3>
//             <p className="text-slate-500 text-sm text-center">
//               {statusFilter === "all"
//                 ? "You haven't applied for any leave yet."
//                 : `No ${statusFilter} leaves found.`}
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm text-left whitespace-nowrap">
//               <thead className="bg-slate-50/70 border-b border-slate-100">
//                 <tr>
//                   {[
//                     "Leave Type",
//                     "Start Date",
//                     "End Date",
//                     "Days",
//                     "Full / Half-Day",
//                     "Reason",
//                     "Status",
//                   ].map((h) => (
//                     <th
//                       key={h}
//                       className="py-3.5 px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.1em]"
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100">
//                 {filteredLeaves.map((leave) => (
//                   <tr
//                     key={leave.id}
//                     className="hover:bg-slate-50/70 transition-colors"
//                   >
//                     <td className="py-3.5 px-5">
//                       <span className="font-bold text-slate-900 text-[13px]">
//                         {mapToUiType(leave.leaveType)}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5 text-slate-600 text-[12px] tabular-nums">
//                       {dayjs(leave.fromDate).format("DD MMM YYYY")}
//                     </td>
//                     <td className="py-3.5 px-5 text-slate-600 text-[12px] tabular-nums">
//                       {dayjs(leave.toDate).format("DD MMM YYYY")}
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-primary-soft text-primary border border-primary-border tabular-nums">
//                         {leave.totalDays} {leave.totalDays === 1 ? "Day" : "Days"}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5 text-slate-600 text-[12px]">
//                       {leave.halfDay || "Full Day"}
//                     </td>
//                     <td className="py-3.5 px-5 text-slate-600 text-[12px] max-w-[240px] truncate" title={leave.reason || ""}>
//                       {leave.reason || "—"}
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <StatusPill status={leave.status} />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* ─── Apply Leave Modal ─── */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">

//             {/* Header */}
//             <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <div>
//                 <h2 className="text-lg font-black text-slate-900 tracking-tight">
//                   Apply for Leave
//                 </h2>
//                 <p className="text-[11px] text-slate-500 mt-0.5">
//                   Fill in the details below to submit a leave request.
//                 </p>
//               </div>
//               <button
//                 onClick={closeModal}
//                 className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
//               >
//                 <FiX size={18} />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="p-6 overflow-y-auto space-y-4">

//               {/* Leave type */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                   Leave Type <span className="text-rose-500">*</span>
//                 </label>
//                 <select
//                   name="leaveType"
//                   value={newLeave.leaveType}
//                   onChange={handleInputChange}
//                   className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
//                              focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
//                              transition-all cursor-pointer"
//                 >
//                   <option value="" disabled hidden>Select Leave Type</option>
//                   <option value="Earned Leave">
//                     Earned Leave ({leaveCount.earned ?? 0} available)
//                   </option>
//                   <option value="Sick Leave">
//                     Sick Leave ({leaveCount.sick ?? 0} available)
//                   </option>
//                   <option value="Casual Leave">
//                     Casual Leave ({leaveCount.casual ?? 0} available)
//                   </option>
//                 </select>
//               </div>

//               {/* Dates row */}
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                     Start Date <span className="text-rose-500">*</span>
//                   </label>
//                   <input
//                     type="date"
//                     name="startdate"
//                     value={newLeave.startdate}
//                     onChange={handleInputChange}
//                     className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
//                                focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
//                                transition-all"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                     End Date <span className="text-rose-500">*</span>
//                   </label>
//                   <input
//                     type="date"
//                     name="enddate"
//                     value={newLeave.enddate}
//                     onChange={handleInputChange}
//                     className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
//                                focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
//                                transition-all"
//                   />
//                 </div>
//               </div>

//               {/* Days preview */}
//               {daysPreview && (
//                 <div
//                   className={`flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold ${
//                     daysPreview.error
//                       ? "bg-rose-50 border border-rose-200 text-rose-700"
//                       : "bg-primary-soft border border-primary-border text-primary"
//                   }`}
//                 >
//                   {daysPreview.error ? (
//                     <>
//                       <FiAlertCircle size={13} />
//                       End date must be on or after start date
//                     </>
//                   ) : (
//                     <>
//                       <FiCalendar size={13} />
//                       Total duration: <span className="font-black">{daysPreview.total} day{daysPreview.total !== 1 ? "s" : ""}</span>
//                     </>
//                   )}
//                 </div>
//               )}

//               {/* Full / half day */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                   Full / Half-Day
//                 </label>
//                 <select
//                   name="selecthalf"
//                   value={newLeave.selecthalf}
//                   onChange={handleInputChange}
//                   className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
//                              focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
//                              transition-all cursor-pointer"
//                 >
//                   <option value="Full Day">Full Day</option>
//                   <option value="First Half">First Half</option>
//                   <option value="Second Half">Second Half</option>
//                 </select>
//               </div>

//               {/* Reason */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                   Reason
//                 </label>
//                 <textarea
//                   name="reason"
//                   value={newLeave.reason}
//                   onChange={handleInputChange}
//                   rows={3}
//                   className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
//                              placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
//                              focus:ring-2 focus:ring-primary-ring transition-all resize-none"
//                   placeholder="Provide a brief reason for your leave..."
//                 />
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2 flex-shrink-0">
//               <button
//                 onClick={closeModal}
//                 className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-600
//                            hover:bg-slate-100 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddLeave}
//                 disabled={saving}
//                 className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold
//                            hover:bg-primary-hover shadow-sm shadow-primary/30
//                            disabled:opacity-60 disabled:cursor-not-allowed
//                            transition-all duration-200 active:scale-[0.97]
//                            flex items-center gap-2"
//               >
//                 {saving ? (
//                   <>
//                     <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <FiCheck size={14} /> Submit
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ─── Error Modal ─── */}
//       {errorModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">

//             {/* Error icon */}
//             <div className="pt-8 pb-4 flex flex-col items-center text-center px-6">
//               <div className="w-16 h-16 rounded-full bg-rose-50 border-4 border-rose-100 flex items-center justify-center mb-4">
//                 <FiAlertCircle size={32} className="text-rose-500" />
//               </div>
//               <h2 className="text-lg font-black text-slate-900 mb-1">
//                 Cannot Apply
//               </h2>
//               <p className="text-sm text-slate-500 leading-relaxed">
//                 {errorMessage}
//               </p>
//             </div>

//             <div className="p-4 border-t border-slate-100 bg-slate-50">
//               <button
//                 onClick={() => setErrorModalOpen(false)}
//                 className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold
//                            hover:bg-slate-800 transition-colors"
//               >
//                 Understood
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ─── Success Modal ─── */}
//       {showSuccessMessage && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-center">
//             <div className="pt-8 pb-4 px-6">
//               <div className="w-16 h-16 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mb-4 mx-auto">
//                 <FiCheckCircle size={32} className="text-emerald-500" />
//               </div>
//               <h2 className="text-lg font-black text-slate-900 mb-1">
//                 Leave Applied
//               </h2>
//               <p className="text-sm text-slate-500 leading-relaxed">
//                 Your leave request has been submitted successfully!
//               </p>
//             </div>

//             <div className="px-6 pb-6">
//               <button
//                 onClick={() => setShowSuccessMessage(false)}
//                 className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold
//                            hover:bg-primary-hover transition-colors"
//               >
//                 Done
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ApplyLeave;





/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from "react";
import { differenceInDays, parseISO } from "date-fns";
import {
  FiPlus, FiX, FiCalendar, FiCheckCircle, FiXCircle,
  FiClock, FiInfo, FiInbox, FiCheck, FiAlertCircle, FiFilter,
} from "react-icons/fi";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { leavesAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

// ─── leave type mapping (unchanged) ─────────────────────────────
const mapToBackendType = (uiType) => {
  switch (uiType) {
    case "Earned Leave": return "earned";
    case "Sick Leave":   return "sick";
    case "Casual Leave": return "casual";
    default:             return "casual";
  }
};

const mapToUiType = (backendType) => {
  switch (backendType) {
    case "earned": return "Earned Leave";
    case "sick":   return "Sick Leave";
    case "casual": return "Casual Leave";
    default:       return backendType;
  }
};

const emptyLeave = {
  leaveType: "",
  startdate: "",
  enddate: "",
  selecthalf: "Full Day",
  reason: "",
  status: "Pending",
};

// ─── glassframe utility classes ────────────────────────────────
const glass =
  "bg-white/55 backdrop-blur-2xl border border-white/70 " +
  "ring-1 ring-inset ring-white/40 " +
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08),0_32px_64px_-24px_rgba(15,23,42,0.12)]";

const glassSoft =
  "bg-white/40 backdrop-blur-xl border border-white/60 " +
  "ring-1 ring-inset ring-white/40 " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_24px_-12px_rgba(15,23,42,0.1)]";

const glassInput =
  "bg-white/60 backdrop-blur-xl border border-white/70 " +
  "ring-1 ring-inset ring-white/40 " +
  "shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]";

// ─── status styles — semantic colors preserved ──────────────────
const STATUS_STYLES = {
  approved:  {
    bg: "bg-emerald-50/80",
    text: "text-emerald-700",
    border: "border-emerald-200/70",
    ring: "ring-emerald-100",
    icon: FiCheckCircle,
  },
  rejected:  {
    bg: "bg-rose-50/80",
    text: "text-rose-700",
    border: "border-rose-200/70",
    ring: "ring-rose-100",
    icon: FiXCircle,
  },
  cancelled: {
    bg: "bg-slate-100/80",
    text: "text-slate-600",
    border: "border-slate-200/70",
    ring: "ring-slate-100",
    icon: FiX,
  },
  pending:   {
    bg: "bg-amber-50/80",
    text: "text-amber-700",
    border: "border-amber-200/70",
    ring: "ring-amber-100",
    icon: FiClock,
  },
};

const StatusPill = ({ status }) => {
  const s = (status || "pending").toLowerCase();
  const style = STATUS_STYLES[s] || STATUS_STYLES.pending;
  const Icon = style.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider
                  border ring-1 ring-inset backdrop-blur-md
                  ${style.bg} ${style.text} ${style.border} ${style.ring}`}
    >
      <Icon size={11} />
      {s.charAt(0).toUpperCase() + s.slice(1)}
    </span>
  );
};

// ─── circular progress for balance cards ────────────────────────
const CircleProgress = ({ value, max, size = 52, stroke = 5, color = "var(--primary)" }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const offset = circumference * (1 - pct);
  return (
    <svg width={size} height={size} className="transform -rotate-90 flex-shrink-0">
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke="rgba(148,163,184,0.22)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
    </svg>
  );
};

function ApplyLeave() {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [leaves, setLeaves] = useState([]);
  const [leaveCount, setLeaveCount] = useState({
    casual: 0, sick: 0, earned: 0,
    casualAllocated: 0, casualUsed: 0, casualPending: 0,
    sickAllocated: 0,   sickUsed: 0,   sickPending: 0,
    earnedAllocated: 0, earnedUsed: 0, earnedPending: 0,
    totalPending: 0,
  });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");

  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [newLeave, setNewLeave] = useState(emptyLeave);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const [balanceRes, leavesRes] = await Promise.all([
        leavesAPI.myBalance(),
        leavesAPI.myLeaves(),
      ]);
      setLeaveCount(balanceRes.data || {});
      setLeaves(Array.isArray(leavesRes.data) ? leavesRes.data : []);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      const message = typeof detail === "string" ? detail : "Failed to load leave data";
      setLoadError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Auto-calculate days
  useEffect(() => {
    if (newLeave.startdate && newLeave.enddate) {
      const fromDate = parseISO(newLeave.startdate);
      const toDate = parseISO(newLeave.enddate);
      if (toDate >= fromDate) {
        const numOfDays = differenceInDays(toDate, fromDate) + 1;
        setNewLeave((prev) => ({ ...prev, noOfDays: `${numOfDays} Days` }));
      }
    }
  }, [newLeave.startdate, newLeave.enddate]);

  const closeModal = () => {
    setIsModalOpen(false);
    setNewLeave(emptyLeave);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewLeave((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddLeave = async () => {
    if (!newLeave.leaveType || !newLeave.startdate || !newLeave.enddate) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload = {
      leaveType: mapToBackendType(newLeave.leaveType),
      startdate: newLeave.startdate,
      enddate: newLeave.enddate,
      selecthalf: newLeave.selecthalf || "Full Day",
      reason: newLeave.reason,
    };

    setSaving(true);
    try {
      await leavesAPI.apply(payload);
      closeModal();
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
      await fetchData();
    } catch (err) {
      const detail = err?.response?.data?.detail;
      const errorText =
        typeof detail === "string" ? detail : "Failed to apply for leave";

      const criticalKeywords = [
        "Insufficient", "not allocated", "not configured", "inactive",
        "balance", "overlapping", "Monthly limit", "maximum",
        "backdated", "future-dated", "Half-day", "continuous",
      ];
      const isCritical = criticalKeywords.some((k) =>
        errorText.toLowerCase().includes(k.toLowerCase())
      );

      if (isCritical) {
        setErrorMessage(errorText);
        setErrorModalOpen(true);
      } else {
        toast.error(errorText);
      }
    } finally {
      setSaving(false);
    }
  };

  // ─── Filtered leaves ──────────────────────────────────────────
  const filteredLeaves = useMemo(() => {
    if (statusFilter === "all") return leaves;
    return leaves.filter(
      (l) => String(l.status || "").toLowerCase() === statusFilter
    );
  }, [leaves, statusFilter]);

  // ─── Counts for tabs ──────────────────────────────────────────
  const counts = useMemo(() => {
    const base = { all: leaves.length, pending: 0, approved: 0, rejected: 0, cancelled: 0 };
    leaves.forEach((l) => {
      const s = String(l.status || "").toLowerCase();
      if (base[s] !== undefined) base[s]++;
    });
    return base;
  }, [leaves]);

  // ─── Balance cards ────────────────────────────────────────────
  const balanceCards = [
    {
      key: "earned",
      label: "Earned Leave",
      tint: "text-amber-600",
      aura: "rgba(245,158,11,0.18)",
      ringColor: "#F59E0B",
    },
    {
      key: "sick",
      label: "Sick Leave",
      tint: "text-rose-600",
      aura: "rgba(244,63,94,0.18)",
      ringColor: "#F43F5E",
    },
    {
      key: "casual",
      label: "Casual Leave",
      tint: "text-teal-600",
      aura: "rgba(20,184,166,0.18)",
      ringColor: "#14B8A6",
    },
  ];

  const daysPreview = useMemo(() => {
    if (!newLeave.startdate || !newLeave.enddate) return null;
    try {
      const from = parseISO(newLeave.startdate);
      const to = parseISO(newLeave.enddate);
      if (to < from) return { error: true };
      const total = differenceInDays(to, from) + 1;
      const adjusted = newLeave.selecthalf !== "Full Day" ? total - 0.5 : total;
      return { total: adjusted, raw: total };
    } catch {
      return null;
    }
  }, [newLeave.startdate, newLeave.enddate, newLeave.selecthalf]);

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">

      {/* ─── Ambient glass orbs (give the glass something to refract) ─── */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-24 -left-16 w-[420px] h-[420px] rounded-full blur-3xl opacity-70"
          style={{ background: `radial-gradient(circle, rgba(var(--primary-rgb), 0.16), transparent 65%)` }}
        />
        <div
          className="absolute -top-32 right-0 w-[380px] h-[380px] rounded-full blur-3xl opacity-60"
          style={{ background: `radial-gradient(circle, rgba(244,63,94,0.10), transparent 65%)` }}
        />
        <div
          className="absolute top-[45%] -left-24 w-[360px] h-[360px] rounded-full blur-3xl opacity-50"
          style={{ background: `radial-gradient(circle, rgba(20,184,166,0.10), transparent 65%)` }}
        />
      </div>

      {/* ─── Page Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-bold">
            Employee · Leave
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Apply for Leave
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            View your balances and manage your leave requests.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          disabled={loading || Boolean(loadError)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl
                     bg-[var(--primary)] text-white font-bold text-[13px]
                     ring-1 ring-inset ring-white/25
                     shadow-[0_10px_28px_-8px_rgba(var(--primary-rgb),0.55),inset_0_1px_0_rgba(255,255,255,0.35)]
                     hover:bg-[var(--primary-hover)] active:scale-[0.97]
                     transition-all duration-200"
        >
          <FiPlus size={16} />
          Apply Leave
        </button>
      </div>

      {/* ─── Balance cards ─── */}
      {loadError ? (
        <div role="alert" className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {loadError} <button type="button" onClick={fetchData} className="font-semibold underline">Retry</button>
        </div>
      ) : <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {balanceCards.map((card) => {
          const available = leaveCount[card.key] ?? 0;
          const pending   = leaveCount[`${card.key}Pending`] ?? 0;
          const used      = leaveCount[`${card.key}Used`] ?? 0;
          const allocated = leaveCount[`${card.key}Allocated`] ?? 0;
          const accrued = leaveCount[`${card.key}Accrued`];

          return (
            <div
              key={card.key}
              className={`relative overflow-hidden rounded-2xl ${glass} p-5
                          transition-all duration-300
                          hover:-translate-y-0.5
                          hover:shadow-[0_18px_44px_-16px_rgba(15,23,42,0.15),0_1px_2px_rgba(15,23,42,0.04)]`}
            >
              {/* colored aura inside the glass */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl"
                style={{ background: `radial-gradient(circle, ${card.aura}, transparent 70%)` }}
              />

              <div className="relative flex items-start justify-between gap-3 mb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500 font-bold">
                    {card.label}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <p className={`text-[34px] font-black tracking-tighter tabular-nums leading-none ${card.tint}`}>
                      {available}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500">
                      / {allocated} annual allocation
                    </p>
                  </div>
                  {accrued != null && <p className="relative mb-2 text-xs text-slate-500">Credited so far: {accrued} days</p>}
                </div>

                <div className="relative flex-shrink-0">
                  <CircleProgress
                    value={allocated > 0 ? available : 0}
                    max={allocated || 1}
                    size={56}
                    stroke={5}
                    color={card.ringColor}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-[10px] font-black tabular-nums ${card.tint}`}>
                      {allocated > 0 ? Math.round((available / allocated) * 100) : 0}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative grid grid-cols-3 gap-2 pt-3 border-t border-white/60">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">Used</p>
                  <p className="text-[15px] font-black text-slate-800 tabular-nums mt-0.5">{used}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">Pending</p>
                  <p className="text-[15px] font-black text-amber-600 tabular-nums mt-0.5">{pending}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">Total</p>
                  <p className="text-[15px] font-black text-slate-800 tabular-nums mt-0.5">{allocated}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>}

      {/* ─── Leaves table card ─── */}
      <div className={`relative overflow-hidden rounded-2xl ${glass}`}>

        {/* header row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 p-5 border-b border-white/50">
          <div>
            <h2 className="text-[16px] font-black text-slate-900 tracking-tight">
              My Leaves
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {filteredLeaves.length} of {leaves.length} records
            </p>
          </div>

          {/* status filter — glass pill */}
          <div className={`inline-flex p-1 rounded-xl flex-wrap ${glassSoft}`}>
            {[
              { id: "all", label: "All", count: counts.all },
              { id: "pending", label: "Pending", count: counts.pending },
              { id: "approved", label: "Approved", count: counts.approved },
              { id: "rejected", label: "Rejected", count: counts.rejected },
              { id: "cancelled", label: "Cancelled", count: counts.cancelled },
            ].map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 h-8 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5
                    ${
                      active
                        ? "bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_4px_12px_-4px_rgba(15,23,42,0.12)] ring-1 ring-inset ring-white/80"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span
                      className={`text-[9px] font-black rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center
                        ${active
                          ? "bg-slate-900 text-white"
                          : "bg-slate-200/80 text-slate-600"
                        }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* table body */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-500">
            <div
              className="w-8 h-8 border-[3px] border-slate-200 rounded-full animate-spin mb-3"
              style={{ borderTopColor: "var(--primary)" }}
            />
            <p className="text-sm font-medium">Loading leaves...</p>
          </div>
        ) : filteredLeaves.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-500 px-6">
            <div className={`w-16 h-16 rounded-2xl ${glassSoft} flex items-center justify-center mb-4`}>
              <FiInbox size={26} className="text-slate-400" />
            </div>
            <h3 className="text-slate-800 font-bold text-base mb-1">
              No leave records
            </h3>
            <p className="text-slate-600 text-sm text-center">
              {statusFilter === "all"
                ? "You haven't applied for any leave yet."
                : `No ${statusFilter} leaves found.`}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-white/40 backdrop-blur-xl border-b border-white/50">
                <tr>
                  {[
                    "Leave Type", "Start Date", "End Date", "Days",
                    "Full / Half-Day", "Reason", "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="py-3.5 px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.1em]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/50">
                {filteredLeaves.map((leave) => (
                  <tr
                    key={leave.id}
                    className="hover:bg-white/50 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <span className="font-bold text-slate-900 text-[13px]">
                        {mapToUiType(leave.leaveType)}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 text-[12px] tabular-nums">
                      {dayjs(leave.fromDate).format("DD MMM YYYY")}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 text-[12px] tabular-nums">
                      {dayjs(leave.toDate).format("DD MMM YYYY")}
                    </td>
                    <td className="py-3.5 px-5">
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold
                                   tabular-nums text-[var(--primary)]
                                   bg-[rgba(var(--primary-rgb),0.08)]
                                   border border-[rgba(var(--primary-rgb),0.18)]
                                   ring-1 ring-inset ring-white/60 backdrop-blur-md"
                      >
                        {leave.totalDays} {leave.totalDays === 1 ? "Day" : "Days"}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 text-[12px]">
                      {leave.halfDay || "Full Day"}
                    </td>
                    <td
                      className="py-3.5 px-5 text-slate-600 text-[12px] max-w-[240px] truncate"
                      title={leave.reason || ""}
                    >
                      {leave.reason || "—"}
                    </td>
                    <td className="py-3.5 px-5">
                      <StatusPill status={leave.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ─── Apply Leave Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden flex flex-col max-h-[90vh] ${glass} animate-in zoom-in-95 duration-200`}>

            {/* header */}
            <div className="flex justify-between items-center p-5 border-b border-white/60 bg-white/30 backdrop-blur-xl flex-shrink-0">
              <div>
                <h2 className="text-lg font-black text-slate-900 tracking-tight">
                  Apply for Leave
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Fill in the details below to submit a leave request.
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500
                           hover:bg-white/70 hover:text-slate-800 transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* body */}
            <div className="p-6 overflow-y-auto space-y-4">

              {/* leave type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Leave Type <span className="text-rose-500">*</span>
                </label>
                <select
                  name="leaveType"
                  value={newLeave.leaveType}
                  onChange={handleInputChange}
                  className={`w-full h-11 px-3 rounded-xl text-sm text-slate-800 cursor-pointer
                              focus:outline-none focus:border-[var(--primary)]
                              focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)]
                              transition-all ${glassInput}`}
                >
                  <option value="" disabled hidden>Select Leave Type</option>
                  <option value="Earned Leave">
                    Earned Leave ({leaveCount.earned ?? 0} available)
                  </option>
                  <option value="Sick Leave">
                    Sick Leave ({leaveCount.sick ?? 0} available)
                  </option>
                  <option value="Casual Leave">
                    Casual Leave ({leaveCount.casual ?? 0} available)
                  </option>
                </select>
              </div>

              {/* dates */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Start Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="startdate"
                    value={newLeave.startdate}
                    onChange={handleInputChange}
                    className={`w-full h-11 px-3 rounded-xl text-sm text-slate-800
                                focus:outline-none focus:border-[var(--primary)]
                                focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)]
                                transition-all ${glassInput}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    End Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="enddate"
                    value={newLeave.enddate}
                    onChange={handleInputChange}
                    className={`w-full h-11 px-3 rounded-xl text-sm text-slate-800
                                focus:outline-none focus:border-[var(--primary)]
                                focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)]
                                transition-all ${glassInput}`}
                  />
                </div>
              </div>

              {/* days preview */}
              {daysPreview && (
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold
                              border ring-1 ring-inset backdrop-blur-md
                    ${
                      daysPreview.error
                        ? "bg-rose-50/70 border-rose-200/70 ring-rose-100 text-rose-700"
                        : "bg-white/60 border-white/70 ring-white/50 text-[var(--primary)]"
                    }`}
                >
                  {daysPreview.error ? (
                    <>
                      <FiAlertCircle size={13} />
                      End date must be on or after start date
                    </>
                  ) : (
                    <>
                      <FiCalendar size={13} />
                      Total duration:{" "}
                      <span className="font-black">
                        {daysPreview.total} day{daysPreview.total !== 1 ? "s" : ""}
                      </span>
                    </>
                  )}
                </div>
              )}

              {/* full / half day */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Full / Half-Day
                </label>
                <select
                  name="selecthalf"
                  value={newLeave.selecthalf}
                  onChange={handleInputChange}
                  className={`w-full h-11 px-3 rounded-xl text-sm text-slate-800 cursor-pointer
                              focus:outline-none focus:border-[var(--primary)]
                              focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)]
                              transition-all ${glassInput}`}
                >
                  <option value="Full Day">Full Day</option>
                  <option value="First Half">First Half</option>
                  <option value="Second Half">Second Half</option>
                </select>
              </div>

              {/* reason */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Reason
                </label>
                <textarea
                  name="reason"
                  value={newLeave.reason}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Provide a brief reason for your leave..."
                  className={`w-full p-3 rounded-xl text-sm text-slate-800 placeholder:text-slate-400
                              focus:outline-none focus:border-[var(--primary)]
                              focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)]
                              transition-all resize-none ${glassInput}`}
                />
              </div>
            </div>

            {/* footer */}
            <div className="p-4 border-t border-white/60 bg-white/30 backdrop-blur-xl flex justify-end gap-2 flex-shrink-0">
              <button
                onClick={closeModal}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold text-slate-700
                            hover:bg-white/70 transition-colors ${glassSoft}`}
              >
                Cancel
              </button>
              <button
                onClick={handleAddLeave}
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-bold
                           ring-1 ring-inset ring-white/25
                           shadow-[0_8px_24px_-8px_rgba(var(--primary-rgb),0.55),inset_0_1px_0_rgba(255,255,255,0.35)]
                           hover:bg-[var(--primary-hover)]
                           disabled:opacity-60 disabled:cursor-not-allowed
                           transition-all duration-200 active:scale-[0.97]
                           flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FiCheck size={14} /> Submit
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Error Modal ─── */}
      {errorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
          <div className={`w-full max-w-sm rounded-2xl overflow-hidden ${glass} animate-in zoom-in-95 duration-200`}>

            <div className="pt-8 pb-4 flex flex-col items-center text-center px-6">
              <div className="w-16 h-16 rounded-full bg-rose-50/80 border-4 border-rose-100 ring-1 ring-inset ring-white/60 flex items-center justify-center mb-4 backdrop-blur-md">
                <FiAlertCircle size={32} className="text-rose-500" />
              </div>
              <h2 className="text-lg font-black text-slate-900 mb-1">
                Cannot Apply
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {errorMessage}
              </p>
            </div>

            <div className="p-4 border-t border-white/60 bg-white/30 backdrop-blur-xl">
              <button
                onClick={() => setErrorModalOpen(false)}
                className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold
                           ring-1 ring-inset ring-white/15
                           hover:bg-slate-800 transition-colors"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Success Modal ─── */}
      {showSuccessMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
          <div className={`w-full max-w-sm rounded-2xl overflow-hidden text-center ${glass} animate-in zoom-in-95 duration-200`}>
            <div className="pt-8 pb-4 px-6">
              <div className="w-16 h-16 rounded-full bg-emerald-50/80 border-4 border-emerald-100 ring-1 ring-inset ring-white/60 flex items-center justify-center mb-4 mx-auto backdrop-blur-md">
                <FiCheckCircle size={32} className="text-emerald-500" />
              </div>
              <h2 className="text-lg font-black text-slate-900 mb-1">
                Leave Applied
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your leave request has been submitted successfully!
              </p>
            </div>

            <div className="px-6 pb-6">
              <button
                onClick={() => setShowSuccessMessage(false)}
                className="w-full py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-bold
                           ring-1 ring-inset ring-white/25
                           shadow-[0_8px_24px_-8px_rgba(var(--primary-rgb),0.55),inset_0_1px_0_rgba(255,255,255,0.35)]
                           hover:bg-[var(--primary-hover)] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplyLeave;