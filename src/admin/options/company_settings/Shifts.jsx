// // import React, { useState } from "react";
// // import { FaCirclePlus } from "react-icons/fa6";
// // import { GrCircleInformation } from "react-icons/gr";
// // import { CiCircleQuestion } from "react-icons/ci";
// // import { MdDeleteForever } from "react-icons/md";
// // import { IoMdChatboxes } from "react-icons/io";
// // import { AiFillEdit } from "react-icons/ai";
// // import { BsCheck2Circle } from "react-icons/bs";

// // function Shifts() {
// //   const [addNew, setAddNew] = useState(false);
// //   const [isEditing, setIsEditing] = useState(false);
// //   const [currentEditIndex, setCurrentEditIndex] = useState(null);
// //   const [activityList, setActivityList] = useState([]);

// //   const [shiftName, setShiftName] = useState("");
// //   const [description, setDescription] = useState("");
// //   const [hoursType, setHoursType] = useState("Daily");
// //   const [fullDayInTime, setFullDayInTime] = useState("09:00");
// //   const [fullDayoutTime, setFullDayOutTime] = useState("05:00");
// //   const [fullDayDuration, setFullDayDuration] = useState("");
// //   const [halfDayInTime, setHalfDayInTime] = useState("09:00");
// //   const [halfDayOutTime, setHalfDayOutTime] = useState("01:00");
// //   const [halfDayDuration, setHalfDayDuration] = useState("");
// //   const [isEnableSwitchSettings, setIsEnableSwitchSettings] = useState(false);
// //   // const [errors, setErrors] = useState({});

// //   const [shiftList, setShiftList] = useState([]);

// //   const [showAddedModal, setShowAddedModal] = useState(false);
// //   const [showUpdatedModal, setShowUpdatedModal] = useState(false);

// //   const name = "Sathish Chiluveru";

// //   const getInitials = (fullName) => {
// //     const nameParts = fullName.split(" ");
// //     const firstNameInitial = nameParts[0][0];
// //     const lastNameInitial = nameParts.length > 1 ? nameParts[1][0] : "";
// //     return firstNameInitial + lastNameInitial;
// //   };

// //   const validateForm = () => {
// //     const newErrors = {};
// //     if (!shiftName.trim()) newErrors.shiftName = "Shift name is required!";
// //     if (!description.trim()) newErrors.description = "Description is required";
// //     if (!fullDayDuration.trim())
// //       newErrors.fullDayDuration = "Full day duration is required.";
// //     if (!halfDayDuration.trim())
// //       newErrors.halfDayDuration = "Half day duration is required.";

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const resetForm = () => {
// //     setShiftName("");
// //     setDescription("");
// //     setHoursType("Daily");
// //     setFullDayInTime("09:00");
// //     setFullDayOutTime("05:00");
// //     setFullDayDuration("");
// //     setHalfDayInTime("09:00");
// //     setHalfDayOutTime("01:00");
// //     setHalfDayDuration("");
// //     setIsEnableSwitchSettings(false);
// //     setErrors({});
// //     setIsEditing(false);
// //     setCurrentEditIndex(null);
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();

// //     if (!validateForm()) return;

// //     const newShift = {
// //       shiftName,
// //       description,
// //       hoursType,
// //       fullDayInTime,
// //       fullDayoutTime,
// //       fullDayDuration,
// //       halfDayInTime,
// //       halfDayOutTime,
// //       halfDayDuration,
// //     };

// //     // Add a new shift
// //     setShiftList([...shiftList, newShift]);

// //     setAddNew(false);
// //     setShowAddedModal(true);
// //     setTimeout(() => {
// //       setShowAddedModal(false);
// //     }, 2000);
// //     resetForm();

// //     const activity = {
// //       shiftName,
// //       description,
// //       fullDayInTime,
// //       fullDayoutTime,
// //       fullDayDuration,
// //       halfDayInTime,
// //       halfDayOutTime,
// //       halfDayDuration,
// //     };
// //     setActivityList([...activityList, activity]);
// //   };

// //   const handleDelete = (index) => {
// //     const formattedData = shiftList.filter((each, i) => i !== index);
// //     setShiftList(formattedData);
// //   };

// //   const handleCancel = () => {
// //     setAddNew(false);
// //     resetForm();
// //   };

// //   const handleEdit = (index) => {
// //     const shiftToEdit = shiftList[index];
// //     setShiftName(shiftToEdit.shiftName);
// //     setDescription(shiftToEdit.description);
// //     setHoursType(shiftToEdit.hoursType);
// //     setFullDayInTime(shiftToEdit.fullDayInTime);
// //     setFullDayOutTime(shiftToEdit.fullDayoutTime);
// //     setFullDayDuration(shiftToEdit.fullDayDuration);
// //     setHalfDayInTime(shiftToEdit.halfDayInTime);
// //     setHalfDayOutTime(shiftToEdit.halfDayOutTime);
// //     setHalfDayDuration(shiftToEdit.halfDayDuration);
// //     setIsEnableSwitchSettings(false);

// //     setAddNew(true);
// //     setIsEditing(true);
// //     setCurrentEditIndex(index);
// //   };

// //   const handleUpdate = () => {
// //     if (!validateForm()) return;

// //     const updatedShift = {
// //       shiftName,
// //       description,
// //       hoursType,
// //       fullDayInTime,
// //       fullDayoutTime,
// //       fullDayDuration,
// //       halfDayInTime,
// //       halfDayOutTime,
// //       halfDayDuration,
// //     };

// //     const shiftToEdit = shiftList[currentEditIndex];
// //     const updatedFields = {};

// //     Object.keys(updatedShift).forEach((key) => {
// //       if (updatedShift[key] !== shiftToEdit[key]) {
// //         updatedFields[key] = updatedShift[key];
// //       }
// //     });

// //     if (Object.keys(updatedFields).length > 0) {
// //       const updatedShiftList = [...shiftList];
// //       updatedShiftList[currentEditIndex] = updatedShift;
// //       setShiftList(updatedShiftList);

// //       // Log activity with updated fields only
// //       setActivityList([
// //         ...activityList,
// //         {
// //           shiftName,
// //           updatedFields, // Include only the updated fields
// //         },
// //       ]);
// //     }

// //     setIsEditing(false);
// //     setShowUpdatedModal(true);
// //     setTimeout(() => {
// //       setShowUpdatedModal(false);
// //     }, 2000);
// //     setAddNew(false);

// //     resetForm();
// //   };

// //   return (
// //     <div className="p-4 min-h-screen">
// //       <div className="flex gap-x-2">
// //         <button
// //           className="flex items-center gap-x-1 bg-[#E65F2B] p-2 px-3 rounded-lg text-white"
// //           onClick={() => setAddNew(true)}
// //         >
// //           <FaCirclePlus />
// //           <span className="text-lg ">Add New</span>
// //         </button>
// //         <button className="flex items-center gap-x-1 text-[#E65F2B]">
// //           <GrCircleInformation className="text-sm" />
// //           <span className="text-lg font-semibold">info</span>
// //         </button>
// //       </div>

// //       <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
// //         <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
// //           <thead className="">
// //             <tr>
// //               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
// //                 Shift Name
// //               </th>
// //               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
// //                 In Time
// //               </th>
// //               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
// //                 Out Time
// //               </th>
// //               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
// //                 Description
// //               </th>
// //               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
// //                 Employee Count
// //               </th>
// //               <th className="py-3 border-r border-white bg-[#E65F2B] text-white">
// //                 Status
// //               </th>
// //               <th className="py-3 bg-[#E65F2B] text-white">Action</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {shiftList.length === 0 ? (
// //               <tr>
// //                 <td
// //                   colSpan="7"
// //                   className="text-center text-[#E65F2B] font-semibold"
// //                 >
// //                   No Data Found
// //                 </td>
// //               </tr>
// //             ) : (
// //               shiftList.map((shift, index) => (
// //                 <tr key={index} className="text-center">
// //                   <td className="border-r border-white">{shift.shiftName}</td>
// //                   <td className="border-r border-white">
// //                     {shift.fullDayInTime}
// //                   </td>
// //                   <td className="border-r border-white">
// //                     {shift.fullDayoutTime}
// //                   </td>
// //                   <td className="border-r border-white">{shift.description}</td>
// //                   <td className="border-r border-white">1</td>
// //                   <td className="border-r border-white">Active</td>
// //                   <td className="space-x-2">
// //                     <button type="button" onClick={() => handleDelete(index)}>
// //                       <MdDeleteForever className="text-[#E65F2B]" size={20} />
// //                     </button>
// //                     <button type="button" onClick={() => handleEdit(index)}>
// //                       <AiFillEdit className="text-[#E65F2B]" size={20} />
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))
// //             )}
// //           </tbody>
// //         </table>
// //       </div>

// //       {addNew && (
// //         <div className="fixed inset-0 z-10 flex justify-center items-center bg-orange-100 bg-opacity-50  ">
// //           <div className="bg-white  p-3  border border-gray-500 w-64 md:w-2/5 max-h-[85vh] md:max-h-[95vh] overflow-x-auto md:overflow-y-auto scrollbar-track-white scrollbar-thumb-[#E65F2B] scrollbar-thin">
// //             <h1 className="text-[#E65F2B] font-bold">
// //               {isEditing ? "Edit Shift" : "Add Shift"}
// //             </h1>
// //             <form action="" className="flex flex-col gap-y-4">
// //               <div className="ml-20 space-x-2">
// //                 <label htmlFor="shiftName" className="text-[#E65F2B] text-sm">
// //                   Shift Name *
// //                 </label>
// //                 <input
// //                   type="text"
// //                   id="shiftName"
// //                   className="w-56 bg-orange-50 outline-none border border-[#E65F2B] rounded-md text-xs pl-2 py-3 "
// //                   placeholder="Shift Name"
// //                   onChange={(e) => setShiftName(e.target.value)}
// //                   value={shiftName}
// //                 />
// //                 {errors.shiftName && (
// //                   <p className="text-black text-xs mt-1 pl-20">
// //                     {errors.shiftName}
// //                   </p>
// //                 )}
// //               </div>
// //               <div className="ml-20 space-x-4">
// //                 <label htmlFor="description" className="text-[#E65F2B] text-sm">
// //                   Description
// //                 </label>
// //                 <input
// //                   type="text"
// //                   id="description"
// //                   className="w-56 bg-orange-50 outline-none border border-[#E65F2B] rounded-md text-xs pl-2 py-3 "
// //                   placeholder="Description"
// //                   onChange={(e) => setDescription(e.target.value)}
// //                   value={description}
// //                 />
// //                 {errors.description && (
// //                   <p className="text-black text-xs mt-1 pl-20">
// //                     {errors.description}
// //                   </p>
// //                 )}
// //               </div>
// //               <div className="ml-16 space-x-2 flex">
// //                 <label
// //                   htmlFor=""
// //                   className="text-[#E65F2B] text-sm flex items-center gap-x-1"
// //                 >
// //                   Hours Type
// //                   <CiCircleQuestion className="text-xs cursor-pointer" /> *
// //                 </label>
// //                 <div className="space-x-3">
// //                   <button
// //                     type="button"
// //                     onClick={() => setHoursType("Daily")}
// //                     className={`font-semibold text-sm p-1 w-20  rounded-md ${
// //                       hoursType === "Daily"
// //                         ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252] text-white"
// //                         : "border border-[#E65F2B] text-[#E65F2B]"
// //                     }`}
// //                   >
// //                     Daily
// //                   </button>
// //                   <button
// //                     type="button"
// //                     onClick={() => setHoursType("Monthly")}
// //                     className={`font-semibold text-sm p-1 w-20  rounded-md ${
// //                       hoursType === "Monthly"
// //                         ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252] text-white"
// //                         : "border border-[#E65F2B] text-[#E65F2B]"
// //                     }`}
// //                   >
// //                     Monthly
// //                   </button>
// //                 </div>
// //               </div>
// //               <h1 className="ml-20 text-[#E65F2B] font-semibold text-sm">
// //                 Shift Timing
// //               </h1>
// //               <div className="ml-12 flex gap-x-3">
// //                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
// //                   Full Day In Time *
// //                 </label>
// //                 <input
// //                   type="time"
// //                   value={fullDayInTime}
// //                   onChange={(e) => setFullDayInTime(e.target.value)}
// //                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
// //                 />
// //               </div>
// //               <div className="ml-9 flex gap-x-3">
// //                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
// //                   Full Day Out Time *
// //                 </label>
// //                 <input
// //                   type="time"
// //                   value={fullDayoutTime}
// //                   onChange={(e) => setFullDayOutTime(e.target.value)}
// //                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
// //                 />
// //               </div>
// //               <div className="ml-20 ">
// //                 <div className="flex gap-x-3">
// //                   <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
// //                     Full Day
// //                     <CiCircleQuestion className="text-xs cursor-pointer" /> *
// //                   </label>
// //                   <div className="w-56 flex border border-[#E65F2B] rounded-md bg-orange-50">
// //                     <input
// //                       type="text"
// //                       placeholder="Full Day Work Duration"
// //                       onChange={(e) => setFullDayDuration(e.target.value)}
// //                       value={fullDayDuration}
// //                       className="w-52 bg-orange-50 outline-none border-r border-[#E65F2B] px-2 rounded-l-md text-xs"
// //                     />
// //                     <p className="px-2">Hours</p>
// //                   </div>
// //                 </div>

// //                 {errors.fullDayDuration && (
// //                   <p className="text-black text-xs mt-1 ml-24">
// //                     {errors.fullDayDuration}
// //                   </p>
// //                 )}
// //               </div>

// //               <div className="ml-12 flex gap-x-3">
// //                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
// //                   Half Day In Time *
// //                 </label>
// //                 <input
// //                   type="time"
// //                   value={halfDayInTime}
// //                   onChange={(e) => setHalfDayInTime(e.target.value)}
// //                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
// //                 />
// //               </div>
// //               <div className=" ml-9 flex gap-x-3">
// //                 <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
// //                   Half Day Out Time *
// //                 </label>
// //                 <input
// //                   type="time"
// //                   value={halfDayOutTime}
// //                   onChange={(e) => setHalfDayOutTime(e.target.value)}
// //                   className="w-56 border border-[#E65F2B] outline-none px-3 rounded-md bg-orange-50"
// //                 />
// //               </div>
// //               <div className="ml-20 ">
// //                 <div className="flex gap-x-3">
// //                   <label className="text-[#E65F2B] text-sm flex items-center gap-x-1">
// //                     Half Day
// //                     <CiCircleQuestion className="text-xs cursor-pointer" /> *
// //                   </label>
// //                   <div className="w-56 flex border border-[#E65F2B] rounded-md bg-orange-50">
// //                     <input
// //                       type="text"
// //                       placeholder="Half Day Work Duration"
// //                       onChange={(e) => setHalfDayDuration(e.target.value)}
// //                       value={halfDayDuration}
// //                       className="w-52 bg-orange-50 outline-none border-r border-[#E65F2B] px-2 rounded-l-md text-xs"
// //                     />
// //                     <button className="px-2">Hours</button>
// //                   </div>
// //                 </div>

// //                 {errors.halfDayDuration && (
// //                   <p className="text-black text-xs mt-1 ml-24">
// //                     {errors.halfDayDuration}
// //                   </p>
// //                 )}
// //               </div>

// //               <div className="flex gap-x-3">
// //                 <h1 className="text-[#E65F2B] font-semibold ">
// //                   Enable Custom Settings
// //                 </h1>
// //                 <div className="mr-10">
// //                   <div
// //                     className={`  h-6 w-16 rounded-full cursor-pointer p-1 flex items-center ${
// //                       isEnableSwitchSettings
// //                         ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
// //                         : "bg-black"
// //                     } `}
// //                     onClick={() =>
// //                       setIsEnableSwitchSettings(!isEnableSwitchSettings)
// //                     }
// //                   >
// //                     <div
// //                       className={`w-4 h-4 rounded-full bg-white duration-300 ${
// //                         isEnableSwitchSettings
// //                           ? "translate-x-10"
// //                           : "translate-x-0"
// //                       }`}
// //                     ></div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {isEnableSwitchSettings ? (
// //                 <div className="grid grid-cols-2 gap-5 ">
// //                   <div className="flex items-center gap-x-5">
// //                     <label
// //                       htmlFor=""
// //                       className="flex items-center gap-1 text-[#E65F2B]"
// //                     >
// //                       In Time Settings <CiCircleQuestion />
// //                     </label>
// //                     <input type="checkbox" className="w-6 h-6" />
// //                   </div>
// //                   <div className="flex items-center gap-x-8">
// //                     <label
// //                       htmlFor=""
// //                       className="flex items-center gap-1 text-[#E65F2B]"
// //                     >
// //                       Out Time Settings <CiCircleQuestion />
// //                     </label>
// //                     <input type="checkbox" className="w-6 h-6" />
// //                   </div>
// //                   <div className="flex items-center gap-x-4">
// //                     <label
// //                       htmlFor=""
// //                       className="flex items-center gap-1 text-[#E65F2B]"
// //                     >
// //                       Overtime Enable <CiCircleQuestion />
// //                     </label>
// //                     <input type="checkbox" className="w-6 h-6" />
// //                   </div>
// //                   <div className="flex items-center gap-x-4">
// //                     <label
// //                       htmlFor=""
// //                       className="flex items-center gap-1 text-[#E65F2B]"
// //                     >
// //                       Grace Time Settings <CiCircleQuestion />
// //                     </label>
// //                     <input type="checkbox" className="w-6 h-6" />
// //                   </div>
// //                 </div>
// //               ) : (
// //                 ""
// //               )}

// //               <div className="flex justify-end space-x-5 mt-3">
// //                 {isEditing ? (
// //                   <button
// //                     type="button"
// //                     onClick={handleUpdate}
// //                     className="text-white font-semibold text-sm bg-gradient-to-r from-[#E65F2B] to-[#FFC252] p-1 w-20  rounded-md"
// //                   >
// //                     Update
// //                   </button>
// //                 ) : (
// //                   <button
// //                     type="submit"
// //                     onClick={handleSubmit}
// //                     className="text-white font-semibold text-sm bg-gradient-to-r from-[#E65F2B] to-[#FFC252] p-1 w-20  rounded-md"
// //                   >
// //                     Sumbit
// //                   </button>
// //                 )}

// //                 <button
// //                   type="button"
// //                   onClick={handleCancel}
// //                   className=" text-[#E65F2B] text-sm border border-[#E65F2B] p-1 w-20 rounded-md"
// //                 >
// //                   Cancel
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}

// //       {showAddedModal && (
// //         <div className="fixed inset-0 left-16 flex justify-center items-center bg-orange-100 bg-opacity-50">
// //           <div className="bg-gradient-to-b from-[#E65F2B] to-[#FFC252] p-3 rounded-lg shadow-lg md:w-[300px] flex flex-col items-center gap-3 ">
// //             <BsCheck2Circle className="text-white text-2xl md:text-5xl" />
// //             <div className="flex flex-col items-center font-semibold text-white">
// //               <h1>Employee Add Shift added</h1>
// //               <h1>Successfully</h1>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {showUpdatedModal && (
// //         <div className="fixed inset-0 left-16 flex justify-center items-center bg-orange-100 bg-opacity-50">
// //           <div className="bg-gradient-to-b from-[#E65F2B] to-[#FFC252] p-3 rounded-lg shadow-lg md:w-[300px] flex flex-col items-center gap-3">
// //             <BsCheck2Circle className="text-white text-2xl md:text-5xl" />
// //             <div className="flex flex-col items-center font-semibold text-white">
// //               <h1>Employee Updated</h1>
// //               <h1>Successfully</h1>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       <div className="my-3 mt-6">
// //         <h1 className="flex gap-x-2 text-[#E65F2B] font-semibold border-b border-[#E65F2B] pb-1">
// //           <IoMdChatboxes size={30} />
// //           Activity
// //         </h1>
// //         <ul className="my-5">
// //           {activityList.length === 0 ? (
// //             <p className="text-[#E65F2B] font-bold text-center -mt-4">
// //               No Recent Activities
// //             </p>
// //           ) : (
// //             activityList.map((each, index) => (
// //               <li key={index} className="flex gap-x-3 my-3">
// //                 <div className="mt-1">
// //                   <div className="h-10 w-10 bg-[#FFC252] flex justify-center items-center rounded-full">
// //                     <h1 className="text-xl">{getInitials(name)}</h1>
// //                   </div>
// //                 </div>
// //                 <div className="text-xs">
// //                   <strong>{name}</strong>
// //                   {each.updatedFields ? (
// //                     <p>
// //                       <strong>{each.shiftName}</strong> with changes
// //                     </p>
// //                   ) : (
// //                     <p>
// //                       <strong>Added new shift</strong> -{" "}
// //                       <span className="text-[#E65F2B] font-bold">
// //                         {each.shiftName}
// //                       </span>
// //                     </p>
// //                   )}
// //                   {each.updatedFields && (
// //                     <ul>
// //                       {Object.keys(each.updatedFields).map((field, i) => (
// //                         <li key={i}>
// //                           <strong>{field}:</strong> {each.updatedFields[field]}
// //                         </li>
// //                       ))}
// //                     </ul>
// //                   )}
// //                 </div>
// //               </li>
// //             ))
// //           )}
// //         </ul>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Shifts;







// // src/admin/options/company_settings/Shifts.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { GrCircleInformation } from "react-icons/gr";
// import { MdDeleteForever } from "react-icons/md";
// import { IoMdChatboxes } from "react-icons/io";
// import {
//   AiOutlineClockCircle,
//   AiOutlineEdit,
//   AiOutlinePlus,
//   AiOutlineClose,
// } from "react-icons/ai";
// import { BsCheck2Circle } from "react-icons/bs";

// // Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   primaryBorder: "var(--primary-border, #fed7aa)",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
//   gradientBr:
//     "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const DEFAULT_CUSTOM_SETTINGS = {
//   inTimeSettings: false,
//   outTimeSettings: false,
//   overtimeEnable: false,
//   graceTimeSettings: false,
// };

// function Shifts() {
//   const [addNew, setAddNew] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentEditIndex, setCurrentEditIndex] = useState(null);
//   const [showInfo, setShowInfo] = useState(false);
//   const [activityList, setActivityList] = useState([]);

//   const [shiftName, setShiftName] = useState("");
//   const [description, setDescription] = useState("");
//   const [hoursType, setHoursType] = useState("Daaily");
//   const [fullDayInTime, setFullDayInTime] = useState("09:00");
//   const [fullDayoutTime, setFullDayOutTime] = useState("17:00");
//   const [fullDayDuration, setFullDayDuration] = useState("");
//   const [halfDayInTime, setHalfDayInTime] = useState("09:00");
//   const [halfDayOutTime, setHalfDayOutTime] = useState("13:00");
//   const [halfDayDuration, setHalfDayDuration] = useState("");
//   const [isEnableSwitchSettings, setIsEnableSwitchSettings] = useState(false);
//   const [customSettings, setCustomSettings] = useState(DEFAULT_CUSTOM_SETTINGS);
//   const [errors, setErrors] = useState({});

//   const [shiftList, setShiftList] = useState([]);
//   const [toastMessage, setToastMessage] = useState("");
//   const [showToast, setShowToast] = useState(false);
//   const toastTimerRef = useRef(null);

//   const name = "Sathish Chiluveru";

//   const getInitials = (fullName) => {
//     const parts = fullName.trim().split(/\s+/);
//     const first = parts[0]?.[0] || "";
//     const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
//     return (first + last).toUpperCase();
//   };

//   const triggerToast = (message) => {
//     setToastMessage(message);
//     setShowToast(true);
//     if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     toastTimerRef.current = setTimeout(() => {
//       setShowToast(false);
//     }, 2500);
//   };

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     };
//   }, []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape" && addNew) {
//         handleCancel();
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [addNew]);

//   const validateForm = () => {
//     const newErrors = {};
//     if (!shiftName.trim()) newErrors.shiftName = "Shift name is required.";
//     if (!description.trim()) newErrors.description = "Description is required.";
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
//     setFullDayOutTime("17:00");
//     setFullDayDuration("");
//     setHalfDayInTime("09:00");
//     setHalfDayOutTime("13:00");
//     setHalfDayDuration("");
//     setIsEnableSwitchSettings(false);
//     setCustomSettings(DEFAULT_CUSTOM_SETTINGS);
//     setErrors({});
//     setIsEditing(false);
//     setCurrentEditIndex(null);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const newShift = {
//       shiftName: shiftName.trim(),
//       description: description.trim(),
//       hoursType,
//       fullDayInTime,
//       fullDayoutTime,
//       fullDayDuration: fullDayDuration.trim(),
//       halfDayInTime,
//       halfDayOutTime,
//       halfDayDuration: halfDayDuration.trim(),
//       isEnableSwitchSettings,
//       customSettings: isEnableSwitchSettings
//         ? { ...customSettings }
//         : DEFAULT_CUSTOM_SETTINGS,
//     };

//     setShiftList((prev) => [...prev, newShift]);
//     setActivityList((prev) => [
//       {
//         actionType: "added",
//         shiftName: newShift.shiftName,
//         timestamp: new Date().toLocaleString(),
//       },
//       ...prev,
//     ]);

//     setAddNew(false);
//     resetForm();
//     triggerToast("Shift added successfully!");
//   };

//   const handleDelete = (index) => {
//     const target = shiftList[index];
//     setShiftList((prev) => prev.filter((_, i) => i !== index));
//     if (target) {
//       setActivityList((prev) => [
//         {
//           actionType: "deleted",
//           shiftName: target.shiftName,
//           timestamp: new Date().toLocaleString(),
//         },
//         ...prev,
//       ]);
//     }
//     triggerToast("Shift deleted successfully!");
//   };

//   const handleCancel = () => {
//     setAddNew(false);
//     resetForm();
//   };

//   const handleEdit = (index) => {
//     const shiftToEdit = shiftList[index];
//     if (!shiftToEdit) return;
//     setShiftName(shiftToEdit.shiftName);
//     setDescription(shiftToEdit.description);
//     setHoursType(shiftToEdit.hoursType || "Daily");
//     setFullDayInTime(shiftToEdit.fullDayInTime);
//     setFullDayOutTime(shiftToEdit.fullDayoutTime);
//     setFullDayDuration(shiftToEdit.fullDayDuration);
//     setHalfDayInTime(shiftToEdit.halfDayInTime);
//     setHalfDayOutTime(shiftToEdit.halfDayOutTime);
//     setHalfDayDuration(shiftToEdit.halfDayDuration);
//     setIsEnableSwitchSettings(Boolean(shiftToEdit.isEnableSwitchSettings));
//     setCustomSettings(shiftToEdit.customSettings || DEFAULT_CUSTOM_SETTINGS);
//     setErrors({});

//     setAddNew(true);
//     setIsEditing(true);
//     setCurrentEditIndex(index);
//   };

//   const handleUpdate = (e) => {
//     e?.preventDefault();
//     if (!validateForm()) return;

//     const updatedShift = {
//       shiftName: shiftName.trim(),
//       description: description.trim(),
//       hoursType,
//       fullDayInTime,
//       fullDayoutTime,
//       fullDayDuration: fullDayDuration.trim(),
//       halfDayInTime,
//       halfDayOutTime,
//       halfDayDuration: halfDayDuration.trim(),
//       isEnableSwitchSettings,
//       customSettings: isEnableSwitchSettings
//         ? { ...customSettings }
//         : DEFAULT_CUSTOM_SETTINGS,
//     };

//     const shiftToEdit = shiftList[currentEditIndex];
//     const updatedFields = {};

//     ["shiftName", "description", "hoursType", "fullDayInTime", "fullDayoutTime", "fullDayDuration", "halfDayInTime", "halfDayOutTime", "halfDayDuration"].forEach(
//       (key) => {
//         if (updatedShift[key] !== shiftToEdit?.[key]) {
//           updatedFields[key] = updatedShift[key];
//         }
//       }
//     );

//     const updatedShiftList = [...shiftList];
//     updatedShiftList[currentEditIndex] = updatedShift;
//     setShiftList(updatedShiftList);

//     if (Object.keys(updatedFields).length > 0) {
//       setActivityList((prev) => [
//         {
//           actionType: "updated",
//           shiftName: updatedShift.shiftName,
//           updatedFields,
//           timestamp: new Date().toLocaleString(),
//         },
//         ...prev,
//       ]);
//     }

//     setAddNew(false);
//     resetForm();
//     triggerToast("Shift updated successfully!");
//   };

//   const toggleCustomSetting = (key) => {
//     setCustomSettings((prev) => ({ ...prev, [key]: !prev[key] }));
//   };

//   return (
//     <div className="w-full space-y-6">
//       {/* Main Shifts Card */}
//       <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
//         <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
//           <div className="flex items-center gap-3">
//             <span
//               className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               <AiOutlineClockCircle className="text-lg" aria-hidden="true" />
//             </span>
//             <div>
//               <h2 className="text-base font-semibold text-slate-900">
//                 Work Shifts
//               </h2>
//               <p className="text-xs text-slate-500">
//                 Configure shift timings, work durations, and custom rules.
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2.5">
//             <button
//               type="button"
//               onClick={() => setShowInfo((prev) => !prev)}
//               aria-expanded={showInfo}
//               className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//             >
//               <GrCircleInformation className="text-sm" aria-hidden="true" />
//               Info
//             </button>
//             <button
//               type="button"
//               onClick={() => {
//                 resetForm();
//                 setAddNew(true);
//               }}
//               className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] sm:text-sm"
//               style={{
//                 background: T.gradient,
//                 boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//               }}
//             >
//               <AiOutlinePlus className="text-base" aria-hidden="true" />
//               Add New
//             </button>
//           </div>
//         </div>

//         {showInfo && (
//           <div
//             className="mb-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs"
//             style={{
//               backgroundColor: T.primarySoft,
//               borderColor: T.primaryBorder,
//               color: T.primary,
//             }}
//           >
//             <p className="leading-relaxed">
//               Define full-day and half-day in/out timings along with expected
//               work hours. Enable custom settings to configure grace time,
//               overtime, and strict in/out rules per shift.
//             </p>
//             <button
//               type="button"
//               onClick={() => setShowInfo(false)}
//               aria-label="Close info"
//               className="shrink-0 rounded p-0.5 hover:bg-white/60"
//             >
//               <AiOutlineClose />
//             </button>
//           </div>
//         )}

//         {/* Shifts Table */}
//         <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//           {shiftList.length === 0 ? (
//             <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
//               <span
//                 className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <AiOutlineClockCircle className="text-2xl" aria-hidden="true" />
//               </span>
//               <p className="text-sm font-semibold text-slate-800">
//                 No shifts configured yet
//               </p>
//               <p className="mt-1 text-xs text-slate-400">
//                 Create your first shift schedule to assign to employees.
//               </p>
//               <button
//                 type="button"
//                 onClick={() => {
//                   resetForm();
//                   setAddNew(true);
//                 }}
//                 className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 6px 16px -8px ${T.primaryRing}`,
//                 }}
//               >
//                 <AiOutlinePlus className="text-sm" aria-hidden="true" />
//                 Add Shift
//               </button>
//             </div>
//           ) : (
//             <div className="overflow-x-auto scrollbar-thin">
//               <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//                 <thead className="bg-slate-50/80">
//                   <tr>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Shift Name
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       In / Out Time
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Description
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Employees
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Status
//                     </th>
//                     <th className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100 bg-white">
//                   {shiftList.map((shift, index) => (
//                     <tr
//                       key={`${shift.shiftName}-${index}`}
//                       className="transition-colors hover:bg-slate-50/70"
//                     >
//                       <td className="whitespace-nowrap px-4 py-3.5">
//                         <div className="flex items-center gap-3">
//                           <span
//                             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//                             style={{
//                               backgroundColor: T.primarySoft,
//                               color: T.primary,
//                             }}
//                           >
//                             <AiOutlineClockCircle
//                               className="text-base"
//                               aria-hidden="true"
//                             />
//                           </span>
//                           <div>
//                             <span className="block font-medium text-slate-900">
//                               {shift.shiftName}
//                             </span>
//                             <span className="block text-[11px] text-slate-400">
//                               {shift.hoursType} · {shift.fullDayDuration}h full /{" "}
//                               {shift.halfDayDuration}h half
//                             </span>
//                           </div>
//                         </div>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5 text-center font-mono text-xs text-slate-700">
//                         {shift.fullDayInTime} – {shift.fullDayoutTime}
//                       </td>

//                       <td className="max-w-xs truncate px-4 py-3.5 text-slate-600">
//                         {shift.description}
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                         <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
//                           1
//                         </span>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                         <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
//                           <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//                           Active
//                         </span>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5 text-right">
//                         <div className="inline-flex items-center justify-end gap-1">
//                           <button
//                             type="button"
//                             onClick={() => handleEdit(index)}
//                             aria-label={`Edit ${shift.shiftName}`}
//                             title="Edit shift"
//                             className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                           >
//                             <AiOutlineEdit
//                               className="text-base"
//                               aria-hidden="true"
//                             />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(index)}
//                             aria-label={`Delete ${shift.shiftName}`}
//                             title="Delete shift"
//                             className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                           >
//                             <MdDeleteForever
//                               className="text-lg"
//                               aria-hidden="true"
//                             />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Add / Edit Shift Modal */}
//       {addNew && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="shift-modal-title"
//           onClick={handleCancel}
//         >
//           <form
//             onSubmit={isEditing ? handleUpdate : handleSubmit}
//             onClick={(e) => e.stopPropagation()}
//             className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <AiOutlineClockCircle className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h3
//                     id="shift-modal-title"
//                     className="text-base font-bold text-slate-900"
//                   >
//                     {isEditing ? "Edit Shift" : "Add New Shift"}
//                   </h3>
//                   <p className="text-xs text-slate-500">
//                     Configure shift name, timings, and duration rules.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={handleCancel}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" aria-hidden="true" />
//               </button>
//             </div>

//             <div className="mt-5 space-y-5">
//               {/* Basic Details */}
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="shiftName"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                   >
//                     Shift Name *
//                   </label>
//                   <input
//                     id="shiftName"
//                     type="text"
//                     placeholder="e.g. Morning Shift"
//                     value={shiftName}
//                     onChange={(e) => setShiftName(e.target.value)}
//                     className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                   />
//                   {errors.shiftName && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.shiftName}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="description"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                   >
//                     Description *
//                   </label>
//                   <input
//                     id="description"
//                     type="text"
//                     placeholder="e.g. Standard 9-to-5 office hours"
//                     value={description}
//                     onChange={(e) => setDescription(e.target.value)}
//                     className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                   />
//                   {errors.description && (
//                     <p className="mt-1 text-xs font-medium text-rose-600">
//                       {errors.description}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               {/* Hours Type */}
//               <div>
//                 <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
//                   Hours Type *
//                 </span>
//                 <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
//                   {["Daily", "Monthly"].map((type) => {
//                     const active = hoursType === type;
//                     return (
//                       <button
//                         key={type}
//                         type="button"
//                         onClick={() => setHoursType(type)}
//                         className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
//                           active
//                             ? "text-white shadow-sm"
//                             : "text-slate-600 hover:text-slate-900"
//                         }`}
//                         style={active ? { background: T.gradient } : undefined}
//                       >
//                         {type}
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               {/* Shift Timing */}
//               <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
//                 <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                   Shift Timing
//                 </h4>

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">
//                       Full Day In *
//                     </label>
//                     <input
//                       type="time"
//                       value={fullDayInTime}
//                       onChange={(e) => setFullDayInTime(e.target.value)}
//                       className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">
//                       Full Day Out *
//                     </label>
//                     <input
//                       type="time"
//                       value={fullDayoutTime}
//                       onChange={(e) => setFullDayOutTime(e.target.value)}
//                       className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">
//                       Full Day Duration *
//                     </label>
//                     <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-ring)]">
//                       <input
//                         type="text"
//                         placeholder="e.g. 8"
//                         value={fullDayDuration}
//                         onChange={(e) => setFullDayDuration(e.target.value)}
//                         className="w-full px-3 py-2 text-sm text-slate-800 outline-none"
//                       />
//                       <span className="flex items-center border-l border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-500">
//                         Hrs
//                       </span>
//                     </div>
//                     {errors.fullDayDuration && (
//                       <p className="mt-1 text-xs font-medium text-rose-600">
//                         {errors.fullDayDuration}
//                       </p>
//                     )}
//                   </div>

//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">
//                       Half Day In *
//                     </label>
//                     <input
//                       type="time"
//                       value={halfDayInTime}
//                       onChange={(e) => setHalfDayInTime(e.target.value)}
//                       className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">
//                       Half Day Out *
//                     </label>
//                     <input
//                       type="time"
//                       value={halfDayOutTime}
//                       onChange={(e) => setHalfDayOutTime(e.target.value)}
//                       className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">
//                       Half Day Duration *
//                     </label>
//                     <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-ring)]">
//                       <input
//                         type="text"
//                         placeholder="e.g. 4"
//                         value={halfDayDuration}
//                         onChange={(e) => setHalfDayDuration(e.target.value)}
//                         className="w-full px-3 py-2 text-sm text-slate-800 outline-none"
//                       />
//                       <span className="flex items-center border-l border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-500">
//                         Hrs
//                       </span>
//                     </div>
//                     {errors.halfDayDuration && (
//                       <p className="mt-1 text-xs font-medium text-rose-600">
//                         {errors.halfDayDuration}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Enable Custom Settings */}
//               <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
//                 <div className="flex items-center justify-between gap-3">
//                   <div>
//                     <h4 className="text-sm font-semibold text-slate-900">
//                       Enable Custom Settings
//                     </h4>
//                     <p className="text-xs text-slate-500">
//                       Customize grace periods, overtime, and punch rules.
//                     </p>
//                   </div>
//                   <button
//                     type="button"
//                     role="switch"
//                     aria-checked={isEnableSwitchSettings}
//                     onClick={() =>
//                       setIsEnableSwitchSettings((prev) => !prev)
//                     }
//                     className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                     style={{
//                       background: isEnableSwitchSettings
//                         ? T.gradient
//                         : "#cbd5e1",
//                     }}
//                   >
//                     <span
//                       className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
//                         isEnableSwitchSettings
//                           ? "translate-x-5"
//                           : "translate-x-0"
//                       }`}
//                     />
//                   </button>
//                 </div>

//                 {isEnableSwitchSettings && (
//                   <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-200/70 pt-4 sm:grid-cols-2">
//                     {[
//                       { key: "inTimeSettings", label: "In Time Settings" },
//                       { key: "outTimeSettings", label: "Out Time Settings" },
//                       { key: "overtimeEnable", label: "Overtime Enable" },
//                       { key: "graceTimeSettings", label: "Grace Time Settings" },
//                     ].map(({ key, label }) => (
//                       <label
//                         key={key}
//                         className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
//                       >
//                         <span>{label}</span>
//                         <input
//                           type="checkbox"
//                           checked={Boolean(customSettings[key])}
//                           onChange={() => toggleCustomSetting(key)}
//                           className="h-4 w-4 accent-[var(--primary)]"
//                         />
//                       </label>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
//               <button
//                 type="button"
//                 onClick={handleCancel}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="rounded-xl px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 {isEditing ? "Update Shift" : "Save Shift"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Activity Timeline */}
//       <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//         <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-6">
//           <div className="flex items-center gap-2.5">
//             <span
//               className="flex h-8 w-8 items-center justify-center rounded-lg"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               <IoMdChatboxes className="text-base" aria-hidden="true" />
//             </span>
//             <div>
//               <h2 className="font-semibold text-slate-900">Activities</h2>
//               <p className="text-[11px] text-slate-400">
//                 Recent changes in Shifts
//               </p>
//             </div>
//           </div>
//           {activityList.length > 0 && (
//             <span
//               className="rounded-full px-2.5 py-1 text-[11px] font-bold"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               {activityList.length}
//             </span>
//           )}
//         </div>

//         <div className="p-4 sm:p-6">
//           {activityList.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-10 text-center">
//               <div
//                 className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <IoMdChatboxes className="text-2xl" aria-hidden="true" />
//               </div>
//               <p className="text-sm font-medium text-slate-700">
//                 No recent activities
//               </p>
//               <p className="text-xs text-slate-400">
//                 Shift additions, edits, and deletions will appear here.
//               </p>
//             </div>
//           ) : (
//             <ul className="space-y-4">
//               {activityList.map((each, index) => (
//                 <li key={index} className="relative flex gap-3">
//                   {index !== activityList.length - 1 && (
//                     <span
//                       aria-hidden="true"
//                       className="absolute bottom-0 left-4 top-10 w-px bg-slate-200"
//                     />
//                   )}
//                   <div
//                     className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ring-4 ring-white"
//                     style={{ background: T.gradientBr }}
//                   >
//                     {getInitials(name)}
//                   </div>
//                   <div className="min-w-0 flex-1 rounded-xl bg-slate-50 px-4 py-3">
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <p
//                         className="text-sm font-semibold"
//                         style={{ color: T.primary }}
//                       >
//                         {name}
//                       </p>
//                       {each.timestamp && (
//                         <p className="text-xs text-slate-400">
//                           {each.timestamp}
//                         </p>
//                       )}
//                     </div>

//                     {each.updatedFields ? (
//                       <div className="mt-1 text-xs text-slate-600">
//                         <p className="text-sm text-slate-700">
//                           Updated{" "}
//                           <span className="font-semibold text-slate-900">
//                             {each.shiftName}
//                           </span>
//                         </p>
//                         <ul className="mt-1.5 space-y-0.5 text-slate-500">
//                           {Object.keys(each.updatedFields).map((field, i) => (
//                             <li key={i}>
//                               <span className="font-medium text-slate-700">
//                                 {field}:
//                               </span>{" "}
//                               {each.updatedFields[field]}
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     ) : (
//                       <p className="mt-1 text-sm text-slate-700">
//                         {each.actionType === "deleted"
//                           ? "Deleted shift"
//                           : "Added new shift"}{" "}
//                         —{" "}
//                         <span
//                           className="font-semibold"
//                           style={{ color: T.primary }}
//                         >
//                           {each.shiftName}
//                         </span>
//                       </p>
//                     )}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </section>

//       {/* Success Toast */}
//       {showToast && (
//         <div
//           role="status"
//           aria-live="polite"
//           className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100"
//         >
//           <span
//             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <BsCheck2Circle className="text-lg" aria-hidden="true" />
//           </span>
//           <p className="text-sm font-medium text-slate-800">{toastMessage}</p>
//           <button
//             type="button"
//             onClick={() => setShowToast(false)}
//             aria-label="Dismiss notification"
//             className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//           >
//             <AiOutlineClose className="text-sm" aria-hidden="true" />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Shifts;



// // src/admin/options/company_settings/Shifts.jsx
// import React, { useEffect, useState } from "react";
// import { MdDeleteForever } from "react-icons/md";
// import {
//   AiOutlineClockCircle,
//   AiOutlineEdit,
//   AiOutlinePlus,
//   AiOutlineClose,
//   AiOutlineTeam,
//   AiOutlineUser,
//   AiOutlineApartment,
// } from "react-icons/ai";
// import { toast } from "react-toastify";
// import { companySettingsAPI, orgService } from "../../../services/api";

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const DEFAULT_CUSTOM_SETTINGS = {
//   inTimeSettings: false,
//   outTimeSettings: false,
//   overtimeEnable: false,
//   graceTimeSettings: false,
// };

// function Shifts() {
//   const [addNew, setAddNew] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentEditId, setCurrentEditId] = useState(null);
  
//   const [shiftList, setShiftList] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   // Form State
//   const [shiftName, setShiftName] = useState("");
//   const [description, setDescription] = useState("");
//   const [hoursType, setHoursType] = useState("Daily");
//   const [fullDayInTime, setFullDayInTime] = useState("09:00");
//   const [fullDayoutTime, setFullDayOutTime] = useState("17:00");
//   const [fullDayDuration, setFullDayDuration] = useState("");
//   const [halfDayInTime, setHalfDayInTime] = useState("09:00");
//   const [halfDayOutTime, setHalfDayOutTime] = useState("13:00");
//   const [halfDayDuration, setHalfDayDuration] = useState("");
//   const [errors, setErrors] = useState({});

//   // Assign Modal State
//   const [assignModalOpen, setAssignModalOpen] = useState(false);
//   const [selectedShift, setSelectedShift] = useState(null);
//   const [assignType, setAssignType] = useState("employee");
//   const [targetId, setTargetId] = useState("");
//   const [assigning, setAssigning] = useState(false);
  
//   const [employees, setEmployees] = useState([]);
//   const [teams, setTeams] = useState([]);
//   const [departments, setDepartments] = useState([]);

//   const loadShifts = async () => {
//     try {
//       setLoading(true);
//       const { data } = await companySettingsAPI.getShifts();
//       setShiftList(Array.isArray(data) ? data : data?.data || []);
//     } catch (err) {
//       toast.error("Failed to load shifts");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadShifts();
//   }, []);

//   const openAssignModal = async (shift) => {
//     setSelectedShift(shift);
//     setAssignModalOpen(true);
//     setTargetId("");
//     setAssignType("employee");
//     try {
//       const [empsRes, teamsRes, depsRes] = await Promise.all([
//         orgService.getFlat(),
//         orgService.listTeams(),
//         orgService.listDepartments()
//       ]);
      
//       // ✅ FIX: Safely extract array data
//       const empData = empsRes.data?.data || empsRes.data || empsRes || [];
//       const teamData = teamsRes.data?.data || teamsRes.data || teamsRes || [];
//       const deptData = depsRes.data?.data || depsRes.data || depsRes || [];

//       setEmployees(Array.isArray(empData) ? empData : []);
//       setTeams(Array.isArray(teamData) ? teamData : []);
//       setDepartments(Array.isArray(deptData) ? deptData : []);

//     } catch (err) {
//       toast.error("Failed to load assignment data");
//     }
//   };

//   const handleAssign = async () => {
//     if (!targetId) return toast.error("Please select a target");
//     setAssigning(true);
//     try {
//       await companySettingsAPI.assignShift(selectedShift.id, {
//         target_type: assignType,
//         target_id: Number(targetId)
//       });
//       toast.success(`Shift assigned successfully to ${assignType}!`);
//       setAssignModalOpen(false);
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to assign shift");
//     } finally {
//       setAssigning(false);
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!shiftName.trim()) newErrors.shiftName = "Shift name is required.";
//     if (!description.trim()) newErrors.description = "Description is required.";
//     if (!fullDayDuration.trim()) newErrors.fullDayDuration = "Full day duration is required.";
//     if (!halfDayDuration.trim()) newErrors.halfDayDuration = "Half day duration is required.";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const resetForm = () => {
//     setShiftName("");
//     setDescription("");
//     setHoursType("Daily");
//     setFullDayInTime("09:00");
//     setFullDayOutTime("17:00");
//     setFullDayDuration("");
//     setHalfDayInTime("09:00");
//     setHalfDayOutTime("13:00");
//     setHalfDayDuration("");
//     setErrors({});
//     setIsEditing(false);
//     setCurrentEditId(null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const payload = {
//       shift_name: shiftName.trim(),
//       description: description.trim(),
//       hours_type: hoursType,
//       full_day_in: fullDayInTime,
//       full_day_out: fullDayoutTime,
//       full_day_duration: fullDayDuration.trim(),
//       half_day_in: halfDayInTime,
//       half_day_out: halfDayOutTime,
//       half_day_duration: halfDayDuration.trim(),
//       is_enable_switch_settings: false,
//       custom_settings: DEFAULT_CUSTOM_SETTINGS,
//     };

//     setSaving(true);
//     try {
//       if (isEditing) {
//         await companySettingsAPI.updateShift(currentEditId, payload);
//         toast.success("Shift updated successfully!");
//       } else {
//         await companySettingsAPI.createShift(payload);
//         toast.success("Shift added successfully!");
//       }
//       setAddNew(false);
//       resetForm();
//       await loadShifts();
//     } catch (err) {
//       toast.error(err?.response?.data?.detail || "Failed to save shift");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this shift?")) return;
//     try {
//       await companySettingsAPI.deleteShift(id);
//       toast.success("Shift deleted successfully!");
//       await loadShifts();
//     } catch (err) {
//       toast.error("Failed to delete shift");
//     }
//   };

//   const handleEdit = (shift) => {
//     setShiftName(shift.shift_name);
//     setDescription(shift.description || "");
//     setHoursType(shift.hours_type || "Daily");
//     setFullDayInTime(shift.full_day_in);
//     setFullDayOutTime(shift.full_day_out);
//     setFullDayDuration(shift.full_day_duration);
//     setHalfDayInTime(shift.half_day_in);
//     setHalfDayOutTime(shift.half_day_out);
//     setHalfDayDuration(shift.half_day_duration);
//     setCurrentEditId(shift.id);
//     setIsEditing(true);
//     setAddNew(true);
//     setErrors({});
//   };

//   const handleCancel = () => {
//     setAddNew(false);
//     resetForm();
//   };

//   return (
//     <div className="w-full space-y-6">
//       <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
//         <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
//           <div className="flex items-center gap-3">
//             <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
//               <AiOutlineClockCircle className="text-lg" />
//             </span>
//             <div>
//               <h2 className="text-base font-semibold text-slate-900">Work Shifts</h2>
//               <p className="text-xs text-slate-500">Configure shift timings and assign them to teams or employees.</p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => { resetForm(); setAddNew(true); }}
//             className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
//             style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}
//           >
//             <AiOutlinePlus className="text-base" /> Add New
//           </button>
//         </div>

//         <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//           {loading ? (
//             <div className="py-12 text-center text-slate-500">Loading shifts...</div>
//           ) : shiftList.length === 0 ? (
//             <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
//               <AiOutlineClockCircle className="text-4xl text-slate-300 mb-2" />
//               <p className="text-sm font-semibold text-slate-800">No shifts configured yet</p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//                 <thead className="bg-slate-50/80">
//                   <tr>
//                     <th className="px-4 py-3.5 text-xs font-semibold uppercase text-slate-500">Shift Name</th>
//                     <th className="px-4 py-3.5 text-center text-xs font-semibold uppercase text-slate-500">In / Out Time</th>
//                     <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100 bg-white">
//                   {shiftList.map((shift) => (
//                     <tr key={shift.id} className="hover:bg-slate-50/70">
//                       <td className="px-4 py-3.5">
//                         <div className="flex items-center gap-3">
//                           <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
//                             <AiOutlineClockCircle className="text-base" />
//                           </span>
//                           <div>
//                             <span className="block font-medium text-slate-900">{shift.shift_name}</span>
//                             <span className="block text-[11px] text-slate-400">{shift.hours_type} · {shift.full_day_duration}h full</span>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-4 py-3.5 text-center font-mono text-xs text-slate-700">
//                         {shift.full_day_in} – {shift.full_day_out}
//                       </td>
//                       <td className="px-4 py-3.5 text-right">
//                         <div className="flex items-center justify-end gap-2">
//                           <button 
//                             type="button" 
//                             onClick={() => openAssignModal(shift)} 
//                             className="rounded-lg bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition"
//                           >
//                             Assign
//                           </button>
                          
//                           <button type="button" onClick={() => handleEdit(shift)} className="p-2 text-slate-500 hover:text-emerald-600">
//                             <AiOutlineEdit className="text-base" />
//                           </button>
//                           <button type="button" onClick={() => handleDelete(shift.id)} className="p-2 text-slate-500 hover:text-rose-600">
//                             <MdDeleteForever className="text-lg" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* --- ADD/EDIT SHIFT MODAL --- */}
//       {addNew && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={handleCancel}>
//           <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
//              <div className="flex items-start justify-between pb-4 border-b border-slate-100">
//                 <h3 className="text-base font-bold text-slate-900">{isEditing ? "Edit Shift" : "Add New Shift"}</h3>
//                 <button type="button" onClick={handleCancel}><AiOutlineClose /></button>
//              </div>
             
//              <div className="py-5 space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-slate-600">Shift Name *</label>
//                     <input type="text" value={shiftName} onChange={(e) => setShiftName(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-slate-600">Description *</label>
//                     <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
//                 </div>
                
//                 <div className="grid grid-cols-3 gap-4">
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">Full Day In *</label>
//                     <input type="time" value={fullDayInTime} onChange={(e) => setFullDayInTime(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">Full Day Out *</label>
//                     <input type="time" value={fullDayoutTime} onChange={(e) => setFullDayOutTime(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">Full Day Duration *</label>
//                     <input type="text" value={fullDayDuration} onChange={(e) => setFullDayDuration(e.target.value)} placeholder="e.g. 8" className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
                  
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">Half Day In *</label>
//                     <input type="time" value={halfDayInTime} onChange={(e) => setHalfDayInTime(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">Half Day Out *</label>
//                     <input type="time" value={halfDayOutTime} onChange={(e) => setHalfDayOutTime(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
//                   <div>
//                     <label className="mb-1 block text-xs font-medium text-slate-600">Half Day Duration *</label>
//                     <input type="text" value={halfDayDuration} onChange={(e) => setHalfDayDuration(e.target.value)} placeholder="e.g. 4" className="w-full rounded-xl border px-3 py-2 text-sm outline-none" />
//                   </div>
//                 </div>
//              </div>

//              <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
//                <button type="button" onClick={handleCancel} className="rounded-xl border px-4 py-2 text-sm font-semibold text-slate-600">Cancel</button>
//                <button type="submit" disabled={saving} className="rounded-xl px-5 py-2 text-sm font-semibold text-white" style={{ background: T.gradient }}>
//                  {saving ? "Saving..." : "Save Shift"}
//                </button>
//              </div>
//           </form>
//         </div>
//       )}

//       {/* --- ✅ ASSIGN SHIFT MODAL --- */}
//       {assignModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={() => setAssignModalOpen(false)}>
//           <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-base font-bold text-slate-900">
//                 Assign "{selectedShift?.shift_name}" to...
//               </h3>
//               <button onClick={() => setAssignModalOpen(false)} className="text-slate-400 hover:text-slate-600"><AiOutlineClose /></button>
//             </div>

//             {/* Assign Type Selector */}
//             <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
//               <button 
//                 onClick={() => { setAssignType("employee"); setTargetId(""); }}
//                 className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 ${assignType === "employee" ? "bg-white text-primary shadow-sm" : "text-slate-500"}`}
//               >
//                 <AiOutlineUser /> Employee
//               </button>
//               <button 
//                 onClick={() => { setAssignType("team"); setTargetId(""); }}
//                 className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 ${assignType === "team" ? "bg-white text-primary shadow-sm" : "text-slate-500"}`}
//               >
//                 <AiOutlineTeam /> Team
//               </button>
//               <button 
//                 onClick={() => { setAssignType("department"); setTargetId(""); }}
//                 className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 ${assignType === "department" ? "bg-white text-primary shadow-sm" : "text-slate-500"}`}
//               >
//                 <AiOutlineApartment /> Dept
//               </button>
//             </div>

//             {/* Target Dropdown */}
//             <div className="mb-6">
//               <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
//                 Select {assignType}
//               </label>
//               <select
//                 value={targetId}
//                 onChange={(e) => setTargetId(e.target.value)}
//                 className="w-full h-11 px-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring bg-white"
//               >
//                 <option value="">— Select {assignType} —</option>
//                 {assignType === "employee" && employees.map(e => (
//                   <option key={e.user_id} value={e.user_id}>{e.name} ({e.employee_id})</option>
//                 ))}
//                 {assignType === "team" && teams.map(t => (
//                   <option key={t.id} value={t.id}>{t.team_name}</option>
//                 ))}
//                 {assignType === "department" && departments.map(d => (
//                   <option key={d.id} value={d.id}>{d.name}</option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex justify-end gap-2.5">
//               <button onClick={() => setAssignModalOpen(false)} className="px-4 py-2 text-sm font-semibold text-slate-600">Cancel</button>
//               <button 
//                 onClick={handleAssign} 
//                 disabled={!targetId || assigning} 
//                 className="px-5 py-2 text-sm font-semibold text-white rounded-xl disabled:opacity-50" 
//                 style={{ background: T.gradient }}
//               >
//                 {assigning ? "Assigning..." : "Confirm Assignment"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Shifts;







// src/admin/options/company_settings/Shifts.jsx
import React, { useEffect, useState } from "react";
import { MdDeleteForever } from "react-icons/md";
import {
  AiOutlineClockCircle,
  AiOutlineEdit,
  AiOutlinePlus,
  AiOutlineClose,
  AiOutlineTeam,
  AiOutlineUser,
  AiOutlineApartment,
  AiOutlineCheck,
} from "react-icons/ai";
import { FiZap, FiShield } from "react-icons/fi";
import { toast } from "react-toastify";
import { companySettingsAPI, orgService } from "../../../services/api";

// Glass UI constants
const glassCard = "bg-white/60 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-3xl";
const glassInput = "w-full rounded-xl border border-white/40 bg-white/50 px-3 py-2.5 text-sm outline-none transition-all focus:bg-white focus:ring-2 focus:ring-[var(--primary)]/30 placeholder:text-slate-400";
const glassBtn = "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98]";

// Custom Toggle Component
const Toggle = ({ isOn }) => (
  <div
    className={`relative inline-flex h-6 w-11 items-center rounded-full flex-shrink-0 transition-colors
                ${isOn ? "bg-[var(--primary)]" : "bg-slate-300"}`}
  >
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform
                  ${isOn ? "translate-x-6" : "translate-x-1"}`}
    />
  </div>
);

const DEFAULT_CUSTOM_SETTINGS = {
  inTimeSettings: false, // Auto Deduction
  outTimeSettings: false, // Anomaly Tracking
  overtimeEnable: false,
  graceTimeSettings: false,
};

function Shifts() {
  const [addNew, setAddNew] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentEditId, setCurrentEditId] = useState(null);
  
  const [shiftList, setShiftList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form State
  const [shiftName, setShiftName] = useState("");
  const [description, setDescription] = useState("");
  const [hoursType, setHoursType] = useState("Daily");
  const [fullDayInTime, setFullDayInTime] = useState("09:00");
  const [fullDayoutTime, setFullDayOutTime] = useState("17:00");
  const [fullDayDuration, setFullDayDuration] = useState("");
  const [halfDayInTime, setHalfDayInTime] = useState("09:00");
  const [halfDayOutTime, setHalfDayOutTime] = useState("13:00");
  const [halfDayDuration, setHalfDayDuration] = useState("");
  
  // New Config State
  const [enableAutoDeduction, setEnableAutoDeduction] = useState(false);
  const [enableAnomalyTracking, setEnableAnomalyTracking] = useState(false);

  const [errors, setErrors] = useState({});

  // Assign Modal State
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState(null);
  const [assignType, setAssignType] = useState("employee");
  const [targetId, setTargetId] = useState("");
  const [assigning, setAssigning] = useState(false);
  
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [departments, setDepartments] = useState([]);

  const loadShifts = async () => {
    try {
      setLoading(true);
      const { data } = await companySettingsAPI.getShifts();
      setShiftList(Array.isArray(data) ? data : data?.data || []);
    } catch (err) {
      toast.error("Failed to load shifts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadShifts();
  }, []);

  const openAssignModal = async (shift) => {
    setSelectedShift(shift);
    setAssignModalOpen(true);
    setTargetId("");
    setAssignType("employee");
    try {
      const [empsRes, teamsRes, depsRes] = await Promise.all([
        orgService.getFlat(),
        orgService.listTeams(),
        orgService.listDepartments()
      ]);
      
      const empData = empsRes.data?.data || empsRes.data || empsRes || [];
      const teamData = teamsRes.data?.data || teamsRes.data || teamsRes || [];
      const deptData = depsRes.data?.data || depsRes.data || depsRes || [];

      setEmployees(Array.isArray(empData) ? empData : []);
      setTeams(Array.isArray(teamData) ? teamData : []);
      setDepartments(Array.isArray(deptData) ? deptData : []);

    } catch (err) {
      toast.error("Failed to load assignment data");
    }
  };

  const handleAssign = async () => {
    if (!targetId) return toast.error("Please select a target");
    setAssigning(true);
    try {
      await companySettingsAPI.assignShift(selectedShift.id, {
        target_type: assignType,
        target_id: Number(targetId)
      });
      toast.success(`Shift assigned successfully to ${assignType}!`);
      setAssignModalOpen(false);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to assign shift");
    } finally {
      setAssigning(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!shiftName.trim()) newErrors.shiftName = "Shift name is required.";
    if (!description.trim()) newErrors.description = "Description is required.";
    if (!fullDayDuration.trim()) newErrors.fullDayDuration = "Full day duration is required.";
    if (!halfDayDuration.trim()) newErrors.halfDayDuration = "Half day duration is required.";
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
    setEnableAutoDeduction(false);
    setEnableAnomalyTracking(false);
    setErrors({});
    setIsEditing(false);
    setCurrentEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      shift_name: shiftName.trim(),
      description: description.trim(),
      hours_type: hoursType,
      full_day_in: fullDayInTime,
      full_day_out: fullDayoutTime,
      full_day_duration: fullDayDuration.trim(),
      half_day_in: halfDayInTime,
      half_day_out: halfDayOutTime,
      half_day_duration: halfDayDuration.trim(),
      is_enable_switch_settings: false,
      custom_settings: {
        ...DEFAULT_CUSTOM_SETTINGS,
        inTimeSettings: enableAutoDeduction,
        outTimeSettings: enableAnomalyTracking,
      },
    };

    setSaving(true);
    try {
      if (isEditing) {
        await companySettingsAPI.updateShift(currentEditId, payload);
        toast.success("Shift updated successfully!");
      } else {
        await companySettingsAPI.createShift(payload);
        toast.success("Shift added successfully!");
      }
      setAddNew(false);
      resetForm();
      await loadShifts();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to save shift");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this shift?")) return;
    try {
      await companySettingsAPI.deleteShift(id);
      toast.success("Shift deleted successfully!");
      await loadShifts();
    } catch (err) {
      toast.error("Failed to delete shift");
    }
  };

  const handleEdit = (shift) => {
    setShiftName(shift.shift_name);
    setDescription(shift.description || "");
    setHoursType(shift.hours_type || "Daily");
    setFullDayInTime(shift.full_day_in);
    setFullDayOutTime(shift.full_day_out);
    setFullDayDuration(shift.full_day_duration);
    setHalfDayInTime(shift.half_day_in);
    setHalfDayOutTime(shift.half_day_out);
    setHalfDayDuration(shift.half_day_duration);
    
    // Load custom settings
    const custom = shift.custom_settings || DEFAULT_CUSTOM_SETTINGS;
    setEnableAutoDeduction(!!custom.inTimeSettings);
    setEnableAnomalyTracking(!!custom.outTimeSettings);

    setCurrentEditId(shift.id);
    setIsEditing(true);
    setAddNew(true);
    setErrors({});
  };

  const handleCancel = () => {
    setAddNew(false);
    resetForm();
  };

  return (
    <div className="w-full space-y-6">
      <section className={`${glassCard} p-5 sm:p-6`}>
        
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/50 pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] backdrop-blur-sm">
              <AiOutlineClockCircle className="text-xl" />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-800">Work Shifts</h2>
              <p className="text-xs text-slate-500 mt-0.5">Configure shift timings, anomaly tracking, and assign to teams.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => { resetForm(); setAddNew(true); }}
            className={`${glassBtn} bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-lg shadow-[var(--primary)]/30`}
          >
            <AiOutlinePlus className="text-base" /> Add New Shift
          </button>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-white/40 bg-white/30">
          {loading ? (
            <div className="py-12 text-center text-slate-500 font-medium">Loading shifts...</div>
          ) : shiftList.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <AiOutlineClockCircle className="text-5xl text-slate-300 mb-3" />
              <p className="text-sm font-semibold text-slate-700">No shifts configured yet</p>
              <p className="text-xs text-slate-500 mt-1">Click "Add New Shift" to create your first shift.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200/50 text-left text-sm">
                <thead className="bg-white/40 backdrop-blur-md">
                  <tr>
                    <th className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Shift Name</th>
                    <th className="px-5 py-3.5 text-center text-[11px] font-bold uppercase tracking-wider text-slate-500">In / Out Time</th>
                    <th className="px-5 py-3.5 text-right text-[11px] font-bold uppercase tracking-wider text-slate-500">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {shiftList.map((shift) => (
                    <tr key={shift.id} className="hover:bg-white/40 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-100 shadow-sm text-[var(--primary)]">
                            <AiOutlineClockCircle className="text-base" />
                          </span>
                          <div>
                            <span className="block font-bold text-slate-800">{shift.shift_name}</span>
                            <span className="block text-[11px] font-medium text-slate-500">{shift.hours_type} · {shift.full_day_duration}h full</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-center font-semibold text-slate-700 tabular-nums">
                        {shift.full_day_in} – {shift.full_day_out}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            type="button" 
                            onClick={() => openAssignModal(shift)} 
                            className="rounded-lg bg-[var(--primary)]/10 px-3 py-1.5 text-xs font-bold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-colors"
                          >
                            Assign
                          </button>
                          
                          <button type="button" onClick={() => handleEdit(shift)} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors bg-white/50 rounded-lg">
                            <AiOutlineEdit className="text-base" />
                          </button>
                          <button type="button" onClick={() => handleDelete(shift.id)} className="p-2 text-slate-400 hover:text-rose-600 transition-colors bg-white/50 rounded-lg">
                            <MdDeleteForever className="text-lg" />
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

      {/* --- ADD/EDIT SHIFT MODAL --- */}
      {addNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-md" onClick={handleCancel}>
          <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-white/90 backdrop-blur-3xl p-6 shadow-2xl border border-white/50">
             <div className="flex items-start justify-between pb-4 border-b border-slate-200/60">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{isEditing ? "Edit Shift" : "Add New Shift"}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Configure timings and rules for this shift.</p>
                </div>
                <button type="button" onClick={handleCancel} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"><AiOutlineClose /></button>
             </div>
             
             <div className="py-5 space-y-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Basic Information</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Shift Name *</label>
                      <input type="text" value={shiftName} onChange={(e) => setShiftName(e.target.value)} className={glassInput} placeholder="e.g. Morning Shift" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Description *</label>
                      <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className={glassInput} placeholder="e.g. Standard 9-5" />
                    </div>
                  </div>
                </div>
                
                {/* Timings */}
                <div className="space-y-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Timings & Durations</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Full Day In *</label>
                      <input type="time" value={fullDayInTime} onChange={(e) => setFullDayInTime(e.target.value)} className={glassInput} />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Full Day Out *</label>
                      <input type="time" value={fullDayoutTime} onChange={(e) => setFullDayOutTime(e.target.value)} className={glassInput} />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Full Day Duration (h) *</label>
                      <input type="number" value={fullDayDuration} onChange={(e) => setFullDayDuration(e.target.value)} placeholder="8" className={glassInput} />
                    </div>
                    
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Half Day In *</label>
                      <input type="time" value={halfDayInTime} onChange={(e) => setHalfDayInTime(e.target.value)} className={glassInput} />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Half Day Out *</label>
                      <input type="time" value={halfDayOutTime} onChange={(e) => setHalfDayOutTime(e.target.value)} className={glassInput} />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Half Day Duration (h) *</label>
                      <input type="number" value={halfDayDuration} onChange={(e) => setHalfDayDuration(e.target.value)} placeholder="4" className={glassInput} />
                    </div>
                  </div>
                </div>

                {/* Rules & Features */}
                <div className="space-y-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Shift Rules</h4>
                  <div className="bg-slate-50/80 rounded-2xl border border-slate-200/60 p-4 space-y-4">
                    {/* Auto Deduction */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                          <FiZap size={14} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">Enable Auto Deduction</p>
                          <p className="text-[11px] font-medium text-slate-500">Automatically deduct leaves on shortfall</p>
                        </div>
                      </div>
                      <button type="button" onClick={() => setEnableAutoDeduction(!enableAutoDeduction)}>
                        <Toggle isOn={enableAutoDeduction} />
                      </button>
                    </div>

                    <div className="h-px w-full bg-slate-200/60" />

                    {/* Anomaly Tracking */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                          <FiShield size={14} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">Enable Anomaly Tracking</p>
                          <p className="text-[11px] font-medium text-slate-500">Track and flag attendance anomalies</p>
                        </div>
                      </div>
                      <button type="button" onClick={() => setEnableAnomalyTracking(!enableAnomalyTracking)}>
                        <Toggle isOn={enableAnomalyTracking} />
                      </button>
                    </div>
                  </div>
                </div>

             </div>

             <div className="flex justify-end gap-3 pt-5 border-t border-slate-200/60">
               <button type="button" onClick={handleCancel} className={`${glassBtn} bg-slate-100 text-slate-700 hover:bg-slate-200`}>Cancel</button>
               <button type="submit" disabled={saving} className={`${glassBtn} bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-lg shadow-[var(--primary)]/30`}>
                 {saving ? "Saving..." : "Save Shift"}
               </button>
             </div>
          </form>
        </div>
      )}

      {/* --- ASSIGN SHIFT MODAL --- */}
      {assignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-md" onClick={() => setAssignModalOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-[28px] bg-white/90 backdrop-blur-3xl p-6 shadow-2xl border border-white/50">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-200/60">
              <h3 className="text-base font-bold text-slate-900">
                Assign "{selectedShift?.shift_name}"
              </h3>
              <button onClick={() => setAssignModalOpen(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"><AiOutlineClose /></button>
            </div>

            {/* Assign Type Selector */}
            <div className="flex p-1.5 bg-slate-100/80 rounded-2xl mb-5">
              <button 
                onClick={() => { setAssignType("employee"); setTargetId(""); }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${assignType === "employee" ? "bg-white text-[var(--primary)] shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                <AiOutlineUser size={14} /> Employee
              </button>
              <button 
                onClick={() => { setAssignType("team"); setTargetId(""); }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${assignType === "team" ? "bg-white text-[var(--primary)] shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                <AiOutlineTeam size={14} /> Team
              </button>
              <button 
                onClick={() => { setAssignType("department"); setTargetId(""); }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${assignType === "department" ? "bg-white text-[var(--primary)] shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                <AiOutlineApartment size={14} /> Dept
              </button>
            </div>

            {/* Target Dropdown */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select {assignType}
              </label>
              <select
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className={glassInput}
              >
                <option value="">— Select {assignType} —</option>
                {assignType === "employee" && employees.map(e => (
                  <option key={e.user_id} value={e.user_id}>{e.name} ({e.employee_id || e.employeeId})</option>
                ))}
                {assignType === "team" && teams.map(t => (
                  <option key={t.id} value={t.id}>{t.team_name}</option>
                ))}
                {assignType === "department" && departments.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setAssignModalOpen(false)} className={`${glassBtn} bg-slate-100 text-slate-700 hover:bg-slate-200`}>Cancel</button>
              <button 
                onClick={handleAssign} 
                disabled={!targetId || assigning} 
                className={`${glassBtn} bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-lg shadow-[var(--primary)]/30 disabled:opacity-50 disabled:shadow-none`}
              >
                {assigning ? "Assigning..." : "Confirm Assignment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Shifts;