// import React, { useState } from "react";
// import { FaCirclePlus } from "react-icons/fa6";
// import { GrCircleInformation } from "react-icons/gr";
// import { CiCircleQuestion } from "react-icons/ci";
// import { MdDeleteForever } from "react-icons/md";
// import { IoMdChatboxes } from "react-icons/io";
// import { AiFillEdit } from "react-icons/ai";
// import { BsCheck2Circle } from "react-icons/bs";

// function Shifts() {
//   const [addNew, setAddNew] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentEditIndex, setCurrentEditIndex] = useState(null);
//   const [activityList, setActivityList] = useState([]);

//   const [shiftName, setShiftName] = useState("");
//   const [description, setDescription] = useState("");
//   const [hoursType, setHoursType] = useState("Daily");
//   const [fullDayInTime, setFullDayInTime] = useState("09:00");
//   const [fullDayoutTime, setFullDayOutTime] = useState("05:00");
//   const [fullDayDuration, setFullDayDuration] = useState("");
//   const [halfDayInTime, setHalfDayInTime] = useState("09:00");
//   const [halfDayOutTime, setHalfDayOutTime] = useState("01:00");
//   const [halfDayDuration, setHalfDayDuration] = useState("");
//   const [isEnableSwitchSettings, setIsEnableSwitchSettings] = useState(false);
//   // const [errors, setErrors] = useState({});

//   const [shiftList, setShiftList] = useState([]);

//   const [showAddedModal, setShowAddedModal] = useState(false);
//   const [showUpdatedModal, setShowUpdatedModal] = useState(false);

//   const name = "Sathish Chiluveru";

//   const getInitials = (fullName) => {
//     const nameParts = fullName.split(" ");
//     const firstNameInitial = nameParts[0][0];
//     const lastNameInitial = nameParts.length > 1 ? nameParts[1][0] : "";
//     return firstNameInitial + lastNameInitial;
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!shiftName.trim()) newErrors.shiftName = "Shift name is required!";
//     if (!description.trim()) newErrors.description = "Description is required";
//     if (!fullDayDuration.trim())
//       newErrors.fullDayDuration = "Full day duration is required.";
//     if (!halfDayDuration.trim())
//       newErrors.halfDayDuration = "Half day duration is required.";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const resetForm = () => {
//     setShiftName("");
//     setDescription("");
//     setHoursType("Daily");
//     setFullDayInTime("09:00");
//     setFullDayOutTime("05:00");
//     setFullDayDuration("");
//     setHalfDayInTime("09:00");
//     setHalfDayOutTime("01:00");
//     setHalfDayDuration("");
//     setIsEnableSwitchSettings(false);
//     setErrors({});
//     setIsEditing(false);
//     setCurrentEditIndex(null);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     const newShift = {
//       shiftName,
//       description,
//       hoursType,
//       fullDayInTime,
//       fullDayoutTime,
//       fullDayDuration,
//       halfDayInTime,
//       halfDayOutTime,
//       halfDayDuration,
//     };

//     // Add a new shift
//     setShiftList([...shiftList, newShift]);

//     setAddNew(false);
//     setShowAddedModal(true);
//     setTimeout(() => {
//       setShowAddedModal(false);
//     }, 2000);
//     resetForm();

//     const activity = {
//       shiftName,
//       description,
//       fullDayInTime,
//       fullDayoutTime,
//       fullDayDuration,
//       halfDayInTime,
//       halfDayOutTime,
//       halfDayDuration,
//     };
//     setActivityList([...activityList, activity]);
//   };

//   const handleDelete = (index) => {
//     const formattedData = shiftList.filter((each, i) => i !== index);
//     setShiftList(formattedData);
//   };

//   const handleCancel = () => {
//     setAddNew(false);
//     resetForm();
//   };

//   const handleEdit = (index) => {
//     const shiftToEdit = shiftList[index];
//     setShiftName(shiftToEdit.shiftName);
//     setDescription(shiftToEdit.description);
//     setHoursType(shiftToEdit.hoursType);
//     setFullDayInTime(shiftToEdit.fullDayInTime);
//     setFullDayOutTime(shiftToEdit.fullDayoutTime);
//     setFullDayDuration(shiftToEdit.fullDayDuration);
//     setHalfDayInTime(shiftToEdit.halfDayInTime);
//     setHalfDayOutTime(shiftToEdit.halfDayOutTime);
//     setHalfDayDuration(shiftToEdit.halfDayDuration);
//     setIsEnableSwitchSettings(false);

//     setAddNew(true);
//     setIsEditing(true);
//     setCurrentEditIndex(index);
//   };

//   const handleUpdate = () => {
//     if (!validateForm()) return;

//     const updatedShift = {
//       shiftName,
//       description,
//       hoursType,
//       fullDayInTime,
//       fullDayoutTime,
//       fullDayDuration,
//       halfDayInTime,
//       halfDayOutTime,
//       halfDayDuration,
//     };

//     const shiftToEdit = shiftList[currentEditIndex];
//     const updatedFields = {};

//     Object.keys(updatedShift).forEach((key) => {
//       if (updatedShift[key] !== shiftToEdit[key]) {
//         updatedFields[key] = updatedShift[key];
//       }
//     });

//     if (Object.keys(updatedFields).length > 0) {
//       const updatedShiftList = [...shiftList];
//       updatedShiftList[currentEditIndex] = updatedShift;
//       setShiftList(updatedShiftList);

//       // Log activity with updated fields only
//       setActivityList([
//         ...activityList,
//         {
//           shiftName,
//           updatedFields, // Include only the updated fields
//         },
//       ]);
//     }

//     setIsEditing(false);
//     setShowUpdatedModal(true);
//     setTimeout(() => {
//       setShowUpdatedModal(false);
//     }, 2000);
//     setAddNew(false);

//     resetForm();
//   };

//   return (
//     <div className="p-4 min-h-screen">
//       <div className="flex gap-x-2">
//         <button
//           className="flex items-center gap-x-1 bg-[#E65F2B] p-2 px-3 rounded-lg text-white"
//           onClick={() => setAddNew(true)}
//         >
//           <FaCirclePlus />
//           <span className="text-lg ">Add New</span>
//         </button>
//         <button className="flex items-center gap-x-1 text-[#E65F2B]">
//           <GrCircleInformation className="text-sm" />
//           <span className="text-lg font-semibold">info</span>
//         </button>
//       </div>

//       <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//         <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//           <thead className="">
//             <tr>
//               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
//                 Shift Name
//               </th>
//               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
//                 In Time
//               </th>
//               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
//                 Out Time
//               </th>
//               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
//                 Description
//               </th>
//               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
//                 Employee Count
//               </th>
//               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
//                 Status
//               </th>
//               <th className="py-3 bg-[#E65F2B] text-white">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {shiftList.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan="7"
//                   className="text-center text-[#E65F2B] font-semibold"
//                 >
//                   No Data Found
//                 </td>
//               </tr>
//             ) : (
//               shiftList.map((shift, index) => (
//                 <tr key={index} className="text-center">
//                   <td className="border-r border-white">{shift.shiftName}</td>
//                   <td className="border-r border-white">
//                     {shift.fullDayInTime}
//                   </td>
//                   <td className="border-r border-white">
//                     {shift.fullDayoutTime}
//                   </td>
//                   <td className="border-r border-white">{shift.description}</td>
//                   <td className="border-r border-white">1</td>
//                   <td className="border-r border-white">Active</td>
//                   <td className="space-x-2">
//                     <button type="button" onClick={() => handleDelete(index)}>
//                       <MdDeleteForever className="text-[#E65F2B]" size={20} />
//                     </button>
//                     <button type="button" onClick={() => handleEdit(index)}>
//                       <AiFillEdit className="text-[#E65F2B]" size={20} />
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {addNew && (
//         <div className="fixed inset-0 z-10 flex justify-center items-center bg-orange-100 bg-opacity-50  ">
//           <div className="bg-white  p-3  border border-gray-500 w-64 md:w-2/5 max-h-[85vh] md:max-h-[95vh] overflow-x-auto md:overflow-y-auto scrollbar-track-white scrollbar-thumb-[#E65F2B] scrollbar-thin">
//             <h1 className="text-[#E65F2B] font-bold">
//               {isEditing ? "Edit Shift" : "Add Shift"}
//             </h1>
//             <form action="" className="flex flex-col gap-y-4">
//               <div className="ml-20 space-x-2">
//                 <label htmlFor="shiftName" className="text-[#E65F2B] text-sm">
//                   Shift Name *
//                 </label>
//                 <input
//                   type="text"
//                   id="shiftName"
//                   className="w-56 bg-orange-50 outline-none border border-[#E65F2B] rounded-md text-xs pl-2 py-3 "
//                   placeholder="Shift Name"
//                   onChange={(e) => setShiftName(e.target.value)}
//                   value={shiftName}
//                 />
//                 {errors.shiftName && (
//                   <p className="text-black text-xs mt-1 pl-20">
//                     {errors.shiftName}
//                   </p>
//                 )}
//               </div>
//               <div className="ml-20 space-x-4">
//                 <label htmlFor="description" className="text-[#E65F2B] text-sm">
//                   Description
//                 </label>
//                 <input
//                   type="text"
//                   id="description"
//                   className="w-56 bg-orange-50 outline-none border border-[#E65F2B] rounded-md text-xs pl-2 py-3 "
//                   placeholder="Description"
//                   onChange={(e) => setDescription(e.target.value)}
//                   value={description}
//                 />
//                 {errors.description && (
//                   <p className="text-black text-xs mt-1 pl-20">
//                     {errors.description}
//                   </p>
//                 )}
//               </div>
//               <div className="ml-16 space-x-2 flex">
//                 <label
//                   htmlFor=""
//                   className="text-[#E65F2B] text-sm flex items-center gap-x-1"
//                 >
//                   Hours Type
//                   <CiCircleQuestion className="text-xs cursor-pointer" /> *
//                 </label>
//                 <div className="space-x-3">
//                   <button
//                     type="button"
//                     onClick={() => setHoursType("Daily")}
//                     className={`font-semibold text-sm p-1 w-20  rounded-md ${
//                       hoursType === "Daily"
//                         ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252] text-white"
//                         : "border border-[#E65F2B] text-[#E65F2B]"
//                     }`}
//                   >
//                     Daily
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setHoursType("Monthly")}
//                     className={`font-semibold text-sm p-1 w-20  rounded-md ${
//                       hoursType === "Monthly"
//                         ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252] text-white"
//                         : "border border-[#E65F2B] text-[#E65F2B]"
//                     }`}
//                   >
//                     Monthly
//                   </button>
//                 </div>
//               </div>
//               <h1 className="ml-20 text-[#E65F2B] font-semibold text-sm">
//                 Shift Timing
//               </h1>
//               <div className="ml-12 flex gap-x-3">
//                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
//                   Full Day In Time *
//                 </label>
//                 <input
//                   type="time"
//                   value={fullDayInTime}
//                   onChange={(e) => setFullDayInTime(e.target.value)}
//                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
//                 />
//               </div>
//               <div className="ml-9 flex gap-x-3">
//                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
//                   Full Day Out Time *
//                 </label>
//                 <input
//                   type="time"
//                   value={fullDayoutTime}
//                   onChange={(e) => setFullDayOutTime(e.target.value)}
//                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
//                 />
//               </div>
//               <div className="ml-20 ">
//                 <div className="flex gap-x-3">
//                   <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
//                     Full Day
//                     <CiCircleQuestion className="text-xs cursor-pointer" /> *
//                   </label>
//                   <div className="w-56 flex border border-[#E65F2B] rounded-md bg-orange-50">
//                     <input
//                       type="text"
//                       placeholder="Full Day Work Duration"
//                       onChange={(e) => setFullDayDuration(e.target.value)}
//                       value={fullDayDuration}
//                       className="w-52 bg-orange-50 outline-none border-r border-[#E65F2B] px-2 rounded-l-md text-xs"
//                     />
//                     <p className="px-2">Hours</p>
//                   </div>
//                 </div>

//                 {errors.fullDayDuration && (
//                   <p className="text-black text-xs mt-1 ml-24">
//                     {errors.fullDayDuration}
//                   </p>
//                 )}
//               </div>

//               <div className="ml-12 flex gap-x-3">
//                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
//                   Half Day In Time *
//                 </label>
//                 <input
//                   type="time"
//                   value={halfDayInTime}
//                   onChange={(e) => setHalfDayInTime(e.target.value)}
//                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
//                 />
//               </div>
//               <div className=" ml-9 flex gap-x-3">
//                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
//                   Half Day Out Time *
//                 </label>
//                 <input
//                   type="time"
//                   value={halfDayOutTime}
//                   onChange={(e) => setHalfDayOutTime(e.target.value)}
//                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
//                 />
//               </div>
//               <div className="ml-20 ">
//                 <div className="flex gap-x-3">
//                   <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
//                     Half Day
//                     <CiCircleQuestion className="text-xs cursor-pointer" /> *
//                   </label>
//                   <div className="w-56 flex border border-[#E65F2B] rounded-md bg-orange-50">
//                     <input
//                       type="text"
//                       placeholder="Half Day Work Duration"
//                       onChange={(e) => setHalfDayDuration(e.target.value)}
//                       value={halfDayDuration}
//                       className="w-52 bg-orange-50 outline-none border-r border-[#E65F2B] px-2 rounded-l-md text-xs"
//                     />
//                     <button className="px-2">Hours</button>
//                   </div>
//                 </div>

//                 {errors.halfDayDuration && (
//                   <p className="text-black text-xs mt-1 ml-24">
//                     {errors.halfDayDuration}
//                   </p>
//                 )}
//               </div>

//               <div className="flex gap-x-3">
//                 <h1 className="text-[#E65F2B] font-semibold ">
//                   Enable Custom Settings
//                 </h1>
//                 <div className="mr-10">
//                   <div
//                     className={`  h-6 w-16 rounded-full cursor-pointer p-1 flex items-center ${
//                       isEnableSwitchSettings
//                         ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                         : "bg-black"
//                     } `}
//                     onClick={() =>
//                       setIsEnableSwitchSettings(!isEnableSwitchSettings)
//                     }
//                   >
//                     <div
//                       className={`w-4 h-4 rounded-full bg-white duration-300 ${
//                         isEnableSwitchSettings
//                           ? "translate-x-10"
//                           : "translate-x-0"
//                       }`}
//                     ></div>
//                   </div>
//                 </div>
//               </div>

//               {isEnableSwitchSettings ? (
//                 <div className="grid grid-cols-2 gap-5 ">
//                   <div className="flex items-center gap-x-5">
//                     <label
//                       htmlFor=""
//                       className="flex items-center gap-1 text-[#E65F2B]"
//                     >
//                       In Time Settings <CiCircleQuestion />
//                     </label>
//                     <input type="checkbox" className="w-6 h-6" />
//                   </div>
//                   <div className="flex items-center gap-x-8">
//                     <label
//                       htmlFor=""
//                       className="flex items-center gap-1 text-[#E65F2B]"
//                     >
//                       Out Time Settings <CiCircleQuestion />
//                     </label>
//                     <input type="checkbox" className="w-6 h-6" />
//                   </div>
//                   <div className="flex items-center gap-x-4">
//                     <label
//                       htmlFor=""
//                       className="flex items-center gap-1 text-[#E65F2B]"
//                     >
//                       Overtime Enable <CiCircleQuestion />
//                     </label>
//                     <input type="checkbox" className="w-6 h-6" />
//                   </div>
//                   <div className="flex items-center gap-x-4">
//                     <label
//                       htmlFor=""
//                       className="flex items-center gap-1 text-[#E65F2B]"
//                     >
//                       Grace Time Settings <CiCircleQuestion />
//                     </label>
//                     <input type="checkbox" className="w-6 h-6" />
//                   </div>
//                 </div>
//               ) : (
//                 ""
//               )}

//               <div className="flex justify-end space-x-5 mt-3">
//                 {isEditing ? (
//                   <button
//                     type="button"
//                     onClick={handleUpdate}
//                     className="text-white font-semibold text-sm bg-gradient-to-r from-[#E65F2B] to-[#FFC252] p-1 w-20  rounded-md"
//                   >
//                     Update
//                   </button>
//                 ) : (
//                   <button
//                     type="submit"
//                     onClick={handleSubmit}
//                     className="text-white font-semibold text-sm bg-gradient-to-r from-[#E65F2B] to-[#FFC252] p-1 w-20  rounded-md"
//                   >
//                     Sumbit
//                   </button>
//                 )}

//                 <button
//                   type="button"
//                   onClick={handleCancel}
//                   className=" text-[#E65F2B] text-sm border border-[#E65F2B] p-1 w-20 rounded-md"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {showAddedModal && (
//         <div className="fixed inset-0 left-16 flex justify-center items-center bg-orange-100 bg-opacity-50">
//           <div className="bg-gradient-to-b from-[#E65F2B] to-[#FFC252] p-3 rounded-lg shadow-lg md:w-[300px] flex flex-col items-center gap-3 ">
//             <BsCheck2Circle className="text-white text-2xl md:text-5xl" />
//             <div className="flex flex-col items-center font-semibold text-white">
//               <h1>Employee Add Shift added</h1>
//               <h1>Successfully</h1>
//             </div>
//           </div>
//         </div>
//       )}

//       {showUpdatedModal && (
//         <div className="fixed inset-0 left-16 flex justify-center items-center bg-orange-100 bg-opacity-50">
//           <div className="bg-gradient-to-b from-[#E65F2B] to-[#FFC252] p-3 rounded-lg shadow-lg md:w-[300px] flex flex-col items-center gap-3">
//             <BsCheck2Circle className="text-white text-2xl md:text-5xl" />
//             <div className="flex flex-col items-center font-semibold text-white">
//               <h1>Employee Updated</h1>
//               <h1>Successfully</h1>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="my-3 mt-6">
//         <h1 className="flex gap-x-2 text-[#E65F2B] font-semibold border-b border-[#E65F2B] pb-1">
//           <IoMdChatboxes size={30} />
//           Activity
//         </h1>
//         <ul className="my-5">
//           {activityList.length === 0 ? (
//             <p className="text-[#E65F2B] font-bold text-center -mt-4">
//               No Recent Activities
//             </p>
//           ) : (
//             activityList.map((each, index) => (
//               <li key={index} className="flex gap-x-3 my-3">
//                 <div className="mt-1">
//                   <div className="h-10 w-10 bg-[#FFC252] flex justify-center items-center rounded-full">
//                     <h1 className="text-xl">{getInitials(name)}</h1>
//                   </div>
//                 </div>
//                 <div className="text-xs">
//                   <strong>{name}</strong>
//                   {each.updatedFields ? (
//                     <p>
//                       <strong>{each.shiftName}</strong> with changes
//                     </p>
//                   ) : (
//                     <p>
//                       <strong>Added new shift</strong> -{" "}
//                       <span className="text-[#E65F2B] font-bold">
//                         {each.shiftName}
//                       </span>
//                     </p>
//                   )}
//                   {each.updatedFields && (
//                     <ul>
//                       {Object.keys(each.updatedFields).map((field, i) => (
//                         <li key={i}>
//                           <strong>{field}:</strong> {each.updatedFields[field]}
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               </li>
//             ))
//           )}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default Shifts;







// src/admin/options/company_settings/Shifts.jsx
import React, { useEffect, useRef, useState } from "react";
import { GrCircleInformation } from "react-icons/gr";
import { MdDeleteForever } from "react-icons/md";
import { IoMdChatboxes } from "react-icons/io";
import {
  AiOutlineClockCircle,
  AiOutlineEdit,
  AiOutlinePlus,
  AiOutlineClose,
} from "react-icons/ai";
import { BsCheck2Circle } from "react-icons/bs";

// Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  primaryBorder: "var(--primary-border, #fed7aa)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
  gradientBr:
    "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const DEFAULT_CUSTOM_SETTINGS = {
  inTimeSettings: false,
  outTimeSettings: false,
  overtimeEnable: false,
  graceTimeSettings: false,
};

function Shifts() {
  const [addNew, setAddNew] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentEditIndex, setCurrentEditIndex] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const [activityList, setActivityList] = useState([]);

  const [shiftName, setShiftName] = useState("");
  const [description, setDescription] = useState("");
  const [hoursType, setHoursType] = useState("Daaily");
  const [fullDayInTime, setFullDayInTime] = useState("09:00");
  const [fullDayoutTime, setFullDayOutTime] = useState("17:00");
  const [fullDayDuration, setFullDayDuration] = useState("");
  const [halfDayInTime, setHalfDayInTime] = useState("09:00");
  const [halfDayOutTime, setHalfDayOutTime] = useState("13:00");
  const [halfDayDuration, setHalfDayDuration] = useState("");
  const [isEnableSwitchSettings, setIsEnableSwitchSettings] = useState(false);
  const [customSettings, setCustomSettings] = useState(DEFAULT_CUSTOM_SETTINGS);
  const [errors, setErrors] = useState({});

  const [shiftList, setShiftList] = useState([]);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimerRef = useRef(null);

  const name = "Sathish Chiluveru";

  const getInitials = (fullName) => {
    const parts = fullName.trim().split(/\s+/);
    const first = parts[0]?.[0] || "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase();
  };

  const triggerToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && addNew) {
        handleCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addNew]);

  const validateForm = () => {
    const newErrors = {};
    if (!shiftName.trim()) newErrors.shiftName = "Shift name is required.";
    if (!description.trim()) newErrors.description = "Description is required.";
    if (!fullDayDuration.trim())
      newErrors.fullDayDuration = "Full day duration is required.";
    if (!halfDayDuration.trim())
      newErrors.halfDayDuration = "Half day duration is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setShiftName("");
    setDescription("");
    setHoursType("Daily");
    setFullDayInTime("09:00");
    setFullDayOutTime("17:00");
    setFullDayDuration("");
    setHalfDayInTime("09:00");
    setHalfDayOutTime("13:00");
    setHalfDayDuration("");
    setIsEnableSwitchSettings(false);
    setCustomSettings(DEFAULT_CUSTOM_SETTINGS);
    setErrors({});
    setIsEditing(false);
    setCurrentEditIndex(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newShift = {
      shiftName: shiftName.trim(),
      description: description.trim(),
      hoursType,
      fullDayInTime,
      fullDayoutTime,
      fullDayDuration: fullDayDuration.trim(),
      halfDayInTime,
      halfDayOutTime,
      halfDayDuration: halfDayDuration.trim(),
      isEnableSwitchSettings,
      customSettings: isEnableSwitchSettings
        ? { ...customSettings }
        : DEFAULT_CUSTOM_SETTINGS,
    };

    setShiftList((prev) => [...prev, newShift]);
    setActivityList((prev) => [
      {
        actionType: "added",
        shiftName: newShift.shiftName,
        timestamp: new Date().toLocaleString(),
      },
      ...prev,
    ]);

    setAddNew(false);
    resetForm();
    triggerToast("Shift added successfully!");
  };

  const handleDelete = (index) => {
    const target = shiftList[index];
    setShiftList((prev) => prev.filter((_, i) => i !== index));
    if (target) {
      setActivityList((prev) => [
        {
          actionType: "deleted",
          shiftName: target.shiftName,
          timestamp: new Date().toLocaleString(),
        },
        ...prev,
      ]);
    }
    triggerToast("Shift deleted successfully!");
  };

  const handleCancel = () => {
    setAddNew(false);
    resetForm();
  };

  const handleEdit = (index) => {
    const shiftToEdit = shiftList[index];
    if (!shiftToEdit) return;
    setShiftName(shiftToEdit.shiftName);
    setDescription(shiftToEdit.description);
    setHoursType(shiftToEdit.hoursType || "Daily");
    setFullDayInTime(shiftToEdit.fullDayInTime);
    setFullDayOutTime(shiftToEdit.fullDayoutTime);
    setFullDayDuration(shiftToEdit.fullDayDuration);
    setHalfDayInTime(shiftToEdit.halfDayInTime);
    setHalfDayOutTime(shiftToEdit.halfDayOutTime);
    setHalfDayDuration(shiftToEdit.halfDayDuration);
    setIsEnableSwitchSettings(Boolean(shiftToEdit.isEnableSwitchSettings));
    setCustomSettings(shiftToEdit.customSettings || DEFAULT_CUSTOM_SETTINGS);
    setErrors({});

    setAddNew(true);
    setIsEditing(true);
    setCurrentEditIndex(index);
  };

  const handleUpdate = (e) => {
    e?.preventDefault();
    if (!validateForm()) return;

    const updatedShift = {
      shiftName: shiftName.trim(),
      description: description.trim(),
      hoursType,
      fullDayInTime,
      fullDayoutTime,
      fullDayDuration: fullDayDuration.trim(),
      halfDayInTime,
      halfDayOutTime,
      halfDayDuration: halfDayDuration.trim(),
      isEnableSwitchSettings,
      customSettings: isEnableSwitchSettings
        ? { ...customSettings }
        : DEFAULT_CUSTOM_SETTINGS,
    };

    const shiftToEdit = shiftList[currentEditIndex];
    const updatedFields = {};

    ["shiftName", "description", "hoursType", "fullDayInTime", "fullDayoutTime", "fullDayDuration", "halfDayInTime", "halfDayOutTime", "halfDayDuration"].forEach(
      (key) => {
        if (updatedShift[key] !== shiftToEdit?.[key]) {
          updatedFields[key] = updatedShift[key];
        }
      }
    );

    const updatedShiftList = [...shiftList];
    updatedShiftList[currentEditIndex] = updatedShift;
    setShiftList(updatedShiftList);

    if (Object.keys(updatedFields).length > 0) {
      setActivityList((prev) => [
        {
          actionType: "updated",
          shiftName: updatedShift.shiftName,
          updatedFields,
          timestamp: new Date().toLocaleString(),
        },
        ...prev,
      ]);
    }

    setAddNew(false);
    resetForm();
    triggerToast("Shift updated successfully!");
  };

  const toggleCustomSetting = (key) => {
    setCustomSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full space-y-6">
      {/* Main Shifts Card */}
      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <AiOutlineClockCircle className="text-lg" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Work Shifts
              </h2>
              <p className="text-xs text-slate-500">
                Configure shift timings, work durations, and custom rules.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowInfo((prev) => !prev)}
              aria-expanded={showInfo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
            >
              <GrCircleInformation className="text-sm" aria-hidden="true" />
              Info
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setAddNew(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
              style={{
                background: T.gradient,
                boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
              }}
            >
              <AiOutlinePlus className="text-base" aria-hidden="true" />
              Add New
            </button>
          </div>
        </div>

        {showInfo && (
          <div
            className="mb-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs"
            style={{
              backgroundColor: T.primarySoft,
              borderColor: T.primaryBorder,
              color: T.primary,
            }}
          >
            <p className="leading-relaxed">
              Define full-day and half-day in/out timings along with expected
              work hours. Enable custom settings to configure grace time,
              overtime, and strict in/out rules per shift.
            </p>
            <button
              type="button"
              onClick={() => setShowInfo(false)}
              aria-label="Close info"
              className="shrink-0 rounded p-0.5 hover:bg-white/60"
            >
              <AiOutlineClose />
            </button>
          </div>
        )}

        {/* Shifts Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
          {shiftList.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <span
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <AiOutlineClockCircle className="text-2xl" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold text-slate-800">
                No shifts configured yet
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Create your first shift schedule to assign to employees.
              </p>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setAddNew(true);
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                style={{
                  background: T.gradient,
                  boxShadow: `0 6px 16px -8px ${T.primaryRing}`,
                }}
              >
                <AiOutlinePlus className="text-sm" aria-hidden="true" />
                Add Shift
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto scrollbar-thin">
              <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                <thead className="bg-slate-50/80">
                  <tr>
                    <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Shift Name
                    </th>
                    <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                      In / Out Time
                    </th>
                    <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Description
                    </th>
                    <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Employees
                    </th>
                    <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Status
                    </th>
                    <th className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {shiftList.map((shift, index) => (
                    <tr
                      key={`${shift.shiftName}-${index}`}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: T.primarySoft,
                              color: T.primary,
                            }}
                          >
                            <AiOutlineClockCircle
                              className="text-base"
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <span className="block font-medium text-slate-900">
                              {shift.shiftName}
                            </span>
                            <span className="block text-[11px] text-slate-400">
                              {shift.hoursType} · {shift.fullDayDuration}h full /{" "}
                              {shift.halfDayDuration}h half
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-center font-mono text-xs text-slate-700">
                        {shift.fullDayInTime} – {shift.fullDayoutTime}
                      </td>

                      <td className="max-w-xs truncate px-4 py-3.5 text-slate-600">
                        {shift.description}
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-center">
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                          1
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Active
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => handleEdit(index)}
                            aria-label={`Edit ${shift.shiftName}`}
                            title="Edit shift"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          >
                            <AiOutlineEdit
                              className="text-base"
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(index)}
                            aria-label={`Delete ${shift.shiftName}`}
                            title="Delete shift"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          >
                            <MdDeleteForever
                              className="text-lg"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Add / Edit Shift Modal */}
      {addNew && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shift-modal-title"
          onClick={handleCancel}
        >
          <form
            onSubmit={isEditing ? handleUpdate : handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <AiOutlineClockCircle className="text-lg" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="shift-modal-title"
                    className="text-base font-bold text-slate-900"
                  >
                    {isEditing ? "Edit Shift" : "Add New Shift"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Configure shift name, timings, and duration rules.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCancel}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <AiOutlineClose className="text-base" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Basic Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="shiftName"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    Shift Name *
                  </label>
                  <input
                    id="shiftName"
                    type="text"
                    placeholder="e.g. Morning Shift"
                    value={shiftName}
                    onChange={(e) => setShiftName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  />
                  {errors.shiftName && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.shiftName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    Description *
                  </label>
                  <input
                    id="description"
                    type="text"
                    placeholder="e.g. Standard 9-to-5 office hours"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Hours Type */}
              <div>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Hours Type *
                </span>
                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                  {["Daily", "Monthly"].map((type) => {
                    const active = hoursType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setHoursType(type)}
                        className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "text-white shadow-sm"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                        style={active ? { background: T.gradient } : undefined}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shift Timing */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Shift Timing
                </h4>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Full Day In *
                    </label>
                    <input
                      type="time"
                      value={fullDayInTime}
                      onChange={(e) => setFullDayInTime(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Full Day Out *
                    </label>
                    <input
                      type="time"
                      value={fullDayoutTime}
                      onChange={(e) => setFullDayOutTime(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Full Day Duration *
                    </label>
                    <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-ring)]">
                      <input
                        type="text"
                        placeholder="e.g. 8"
                        value={fullDayDuration}
                        onChange={(e) => setFullDayDuration(e.target.value)}
                        className="w-full px-3 py-2 text-sm text-slate-800 outline-none"
                      />
                      <span className="flex items-center border-l border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-500">
                        Hrs
                      </span>
                    </div>
                    {errors.fullDayDuration && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.fullDayDuration}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Half Day In *
                    </label>
                    <input
                      type="time"
                      value={halfDayInTime}
                      onChange={(e) => setHalfDayInTime(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Half Day Out *
                    </label>
                    <input
                      type="time"
                      value={halfDayOutTime}
                      onChange={(e) => setHalfDayOutTime(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Half Day Duration *
                    </label>
                    <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-ring)]">
                      <input
                        type="text"
                        placeholder="e.g. 4"
                        value={halfDayDuration}
                        onChange={(e) => setHalfDayDuration(e.target.value)}
                        className="w-full px-3 py-2 text-sm text-slate-800 outline-none"
                      />
                      <span className="flex items-center border-l border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-500">
                        Hrs
                      </span>
                    </div>
                    {errors.halfDayDuration && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.halfDayDuration}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Enable Custom Settings */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">
                      Enable Custom Settings
                    </h4>
                    <p className="text-xs text-slate-500">
                      Customize grace periods, overtime, and punch rules.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isEnableSwitchSettings}
                    onClick={() =>
                      setIsEnableSwitchSettings((prev) => !prev)
                    }
                    className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                    style={{
                      background: isEnableSwitchSettings
                        ? T.gradient
                        : "#cbd5e1",
                    }}
                  >
                    <span
                      className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                        isEnableSwitchSettings
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {isEnableSwitchSettings && (
                  <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-200/70 pt-4 sm:grid-cols-2">
                    {[
                      { key: "inTimeSettings", label: "In Time Settings" },
                      { key: "outTimeSettings", label: "Out Time Settings" },
                      { key: "overtimeEnable", label: "Overtime Enable" },
                      { key: "graceTimeSettings", label: "Grace Time Settings" },
                    ].map(({ key, label }) => (
                      <label
                        key={key}
                        className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                      >
                        <span>{label}</span>
                        <input
                          type="checkbox"
                          checked={Boolean(customSettings[key])}
                          onChange={() => toggleCustomSetting(key)}
                          className="h-4 w-4 accent-[var(--primary)]"
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                {isEditing ? "Update Shift" : "Save Shift"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Activity Timeline */}
      <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <IoMdChatboxes className="text-base" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold text-slate-900">Activities</h2>
              <p className="text-[11px] text-slate-400">
                Recent changes in Shifts
              </p>
            </div>
          </div>
          {activityList.length > 0 && (
            <span
              className="rounded-full px-2.5 py-1 text-[11px] font-bold"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              {activityList.length}
            </span>
          )}
        </div>

        <div className="p-4 sm:p-6">
          {activityList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <IoMdChatboxes className="text-2xl" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-slate-700">
                No recent activities
              </p>
              <p className="text-xs text-slate-400">
                Shift additions, edits, and deletions will appear here.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {activityList.map((each, index) => (
                <li key={index} className="relative flex gap-3">
                  {index !== activityList.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-4 top-10 w-px bg-slate-200"
                    />
                  )}
                  <div
                    className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white"
                    style={{ background: T.gradientBr }}
                  >
                    {getInitials(name)}
                  </div>
                  <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className="text-sm font-semibold"
                        style={{ color: T.primary }}
                      >
                        {name}
                      </p>
                      {each.timestamp && (
                        <p className="text-xs text-slate-400">
                          {each.timestamp}
                        </p>
                      )}
                    </div>

                    {each.updatedFields ? (
                      <div className="mt-1 text-xs text-slate-600">
                        <p className="text-sm text-slate-700">
                          Updated{" "}
                          <span className="font-semibold text-slate-900">
                            {each.shiftName}
                          </span>
                        </p>
                        <ul className="mt-1.5 space-y-0.5 text-slate-500">
                          {Object.keys(each.updatedFields).map((field, i) => (
                            <li key={i}>
                              <span className="font-medium text-slate-700">
                                {field}:
                              </span>{" "}
                              {each.updatedFields[field]}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="mt-1 text-sm text-slate-700">
                        {each.actionType === "deleted"
                          ? "Deleted shift"
                          : "Added new shift"}{" "}
                        —{" "}
                        <span
                          className="font-semibold"
                          style={{ color: T.primary }}
                        >
                          {each.shiftName}
                        </span>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Success Toast */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            <BsCheck2Circle className="text-lg" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-slate-800">{toastMessage}</p>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <AiOutlineClose className="text-sm" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export default Shifts;