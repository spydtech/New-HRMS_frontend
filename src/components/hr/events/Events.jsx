// import React, { useState } from "react";
// import { FaPlusCircle } from "react-icons/fa";
// import { GoChevronLeft, GoChevronRight } from "react-icons/go";
// import { FiEdit, FiTrash2 } from "react-icons/fi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { FiPlusCircle } from "react-icons/fi";
// const initialEvents = [
//   { id: 1, day: "Thursday", date: "25 Apr 2024", name: "New Event" },
//   // Add more Events if needed
// ];

// const ReactCalendar = ({ onEventClick }) => {
//   const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
//   const abbreviatedDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

//   const currentDate = new Date();
//   const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
//   const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

//   const months = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];

//   const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
//   const startDay = new Date(currentYear, currentMonth, 1).getDay();

//   const getCurrentDateString = () => `${months[currentMonth]} ${currentYear}`;

//   const getDayTextColor = (day) => {
//     return day === 1 || day === 15 || day === 28 || day === 5 || day === 20
//       ? "text-[#0098F1]"
//       : "text-[#0098F1]";
//   };

//   const renderDays = () => {
//     let daysArray = [];

//     for (let i = 0; i < startDay; i++) {
//       daysArray.push(<div key={`empty-${i}`} className="day empty"></div>);
//     }

//     for (let i = 1; i <= daysInMonth; i++) {
//       const dayTextColor = getDayTextColor(i);
//       const isToday =
//         i === currentDate.getDate() &&
//         currentMonth === currentDate.getMonth() &&
//         currentYear === currentDate.getFullYear();
//       const dayClasses = `day text-center text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl m-1 sm:m-2 ${dayTextColor} ${
//         isToday ? "bg-[#FDE68A] rounded-full" : ""
//       }`;

//       daysArray.push(
//         <div key={i} className={dayClasses} onClick={() => onEventClick(i)}>
//           <span className="font-roboto font-medium">{i}</span>
//         </div>
//       );
//     }

//     return daysArray;
//   };

//   const goToPreviousMonth = () => {
//     if (currentMonth === 0) {
//       setCurrentMonth(11);
//       setCurrentYear(currentYear - 1);
//     } else {
//       setCurrentMonth(currentMonth - 1);
//     }
//   };

//   const goToNextMonth = () => {
//     if (currentMonth === 11) {
//       setCurrentMonth(0);
//       setCurrentYear(currentYear + 1);
//     } else {
//       setCurrentMonth(currentMonth + 1);
//     }
//   };

//   return (
//     <div className="calendar-container p-2 sm:p-4">
//       <div className="max-w-full mx-auto bg-white rounded-lg overflow-hidden p-4">
//         <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
//           <h2 className="font-semibold text-lg sm:text-xl md:text-2xl text-[#0098F1] mb-2 sm:mb-0">
//             {getCurrentDateString()}
//           </h2>
//           <div className="flex space-x-2 mb-2 sm:mb-0">
//             <button
//               className="text-[#0098F1] hover:text-gray-800 focus:outline-none rounded-full border border-[#0098F1] bg-transparent p-2 sm:p-3 text-sm sm:text-base"
//               onClick={goToPreviousMonth}
//             >
//               <GoChevronLeft />
//             </button>
//             <button
//               className="text-[#0098F1] hover:text-gray-800 focus:outline-none rounded-full border border-[#0098F1] bg-transparent p-2 sm:p-3 text-sm sm:text-base"
//               onClick={goToNextMonth}
//             >
//               <GoChevronRight />
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center font-semibold text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//           {abbreviatedDays.map((day, index) => (
//             <div key={index} className="hidden sm:flex justify-center">
//               {day}
//             </div>
//           ))}
//           {days.map((day, index) => (
//             <div key={index} className="flex sm:hidden justify-center">
//               {day}
//             </div>
//           ))}
//           {renderDays()}
//         </div>
//       </div>
//     </div>
//   );
// };

// const Events = () => {
//   const [events, setEvents] = useState(initialEvents);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [newEvent, setNewEvent] = useState({
//     day: "",
//     date: "",
//     name: "",
//   });
//   const [editEventId, setEditEventId] = useState(null);
//   const [selectedDate, setSelectedDate] = useState(null);
//   const [deleteEventId, setDeleteEventId] = useState(null);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] =
//     useState(false);
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEvent((prevEvent) => ({
//       ...prevEvent,
//       [name]: value,
//     }));
//   };

//   const handleDeleteEvent = () => {
//     const updatedHolidays = holidays.filter(
//       (holiday) => holiday.id !== deleteHolidayId
//     );
//     setHolidays(updatedHolidays);
//     setShowDeleteSuccessMessage(true);

//     setTimeout(() => {
//       setShowDeleteSuccessMessage(false);
//     }, 3000);
//   };

//   const handleAddEvent = () => {
//     const dateObj = new Date(newEvent.date);
//     const dayName = dateObj.toLocaleString("default", { weekday: "long" });

//     if (editEventId !== null) {
//       const updatedEvents = events.map((event) => {
//         if (event.id === editEventId) {
//           return {
//             ...event,
//             day: dayName,
//             date: newEvent.date,
//             name: newEvent.name,
//           };
//         }
//         return event;
//       });
//       setEvents(updatedEvents);
//       setShowSuccessMessage(true);
//     } else {
//       const newEventObject = {
//         id:
//           events.length > 0
//             ? Math.max(...events.map((event) => event.id)) + 1
//             : 1,
//         day: dayName,
//         date: newEvent.date,
//         name: newEvent.name,
//       };
//       setEvents([...events, newEventObject]);
//       setShowSuccessMessage(true);
//     }
//     setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 3000);

//     closeModal();
//   };

//   const openEditModal = (eventId) => {
//     const eventToEdit = events.find((event) => event.id === eventId);
//     setEditEventId(eventId);
//     setNewEvent({
//       day: eventToEdit.day,
//       date: eventToEdit.date,
//       name: eventToEdit.name,
//     });
//     setIsModalOpen(true);
//   };

//   const closeDeleteModal = () => {
//     setIsDeleteModalOpen(false);
//     setDeleteEventId(null);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditEventId(null);
//     setNewEvent({
//       day: "",
//       date: "",
//       name: "",
//     });
//   };

//   const openDeleteModal = (holidayId) => {
//     setDeleteEventId(holidayId);
//     setIsDeleteModalOpen(true);
//   };

//   const handleDeleteHoliday = () => {
//     const updatedEvents = events.filter((event) => event.id !== deleteEventId);
//     setEvents(updatedEvents);
//     setShowDeleteSuccessMessage(true);

//     setTimeout(() => {
//       setShowDeleteSuccessMessage(false);
//     }, 3000);

//     closeDeleteModal();
//   };

//   const handleEventClick = (day) => {
//     const selectedDate = new Date(currentYear, currentMonth, day);
//     const dateString = `${selectedDate.getFullYear()}-${String(
//       selectedDate.getMonth() + 1
//     ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;
//     const dayName = selectedDate.toLocaleString("default", { weekday: "long" });

//     setSelectedDate(day);
//     setNewEvent((prev) => ({
//       ...prev,
//       date: dateString,
//       day: dayName,
//     }));
//     setIsModalOpen(true);
//   };

//   return (
//     <div className="p-4 mt-4  ">
//       <h2 className="text-[#0098f1] lg:text-lg text-sm  font-bold mb-4">
//         Hr / Events
//       </h2>
//       <div className="flex justify-end mb-4  ">
//         <button
//           className="bg-[#0098F1] text-white  flex justify-center  items-center py-3  p-4   rounded-lg"
//           onClick={() => setIsModalOpen(true)}
//         >
//           <FiPlusCircle className="text-white text-lg mr-2" />
//           <span className="text-sm lg:text-lg">Add New Event</span>
//         </button>
//       </div>
//       <div className="flex flex-col lg:flex-row gap-4">
//         {/* Calendar Container */}
//         <div className="w-full lg:w-[70vw] bg-white rounded-lg p-4 lg:order-1">
//           <ReactCalendar onEventClick={handleEventClick} />
//         </div>

//         {/* Blue Container */}
//         <div className="w-full lg:w-1/2 bg-[#0098F1] rounded-lg p-4 lg:order-2 flex flex-col items-center">
//           <div className="flex flex-col items-center justify-center">
//             <div className="rounded-full overflow-hidden w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 flex items-center justify-center">
//               <img
//                 className="rounded-full w-full h-full object-cover"
//                 src="https://res.cloudinary.com/ds5ooz2ve/image/upload/v1721382978/989da2826fe6e25ad1f617fda7e70025_d6ucl3.png"
//                 alt="User"
//               />
//             </div>
//             <h1 className="text-white text-md sm:text-lg md:text-xl font-medium mb-2 text-center">
//               Mounika
//             </h1>

//             <div className="flex flex-row gap-2 sm:gap-3 md:gap-4 text-white">
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-medium">17</h1>
//                 <h1>Completed</h1>
//               </div>
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-medium">17</h1>
//                 <h1>To Do</h1>
//               </div>
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-medium">17</h1>
//                 <h1>All Tasks</h1>
//               </div>
//             </div>

//             <hr
//               className="w-full border-white my-4"
//               style={{ opacity: "0.5" }}
//             />

//             <div className="grid grid-cols-2 gap-1 mt-2 sm:gap-2">
//               {[
//                 "Marketing",
//                 "Design Task",
//                 "Development",
//                 "Finance",
//                 "Meeting",
//                 "Conference",
//               ].map((item) => (
//                 <button
//                   key={item}
//                   className="bg-transparent border border-white text-white rounded-lg px-2 py-1 text-xs sm:text-sm md:text-base"
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <hr className="w-full border-white my-4" style={{ opacity: "0.5" }} />
//           <div className="font-roboto text-lg sm:text-xl md:text-2xl mt-2 flex items-start">
//             <h1 className="text-white mr-4">Team</h1>
//             <div className="flex -space-x-2">
//               {[...Array(5)].map((_, index) => (
//                 <img
//                   key={index}
//                   src="https://res.cloudinary.com/ds5ooz2ve/image/upload/v1721382978/989da2826fe6e25ad1f617fda7e70025_d6ucl3.png"
//                   alt={`Image ${index + 1}`}
//                   className={`w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="w-full md:w-12/12 mx-auto bg-white  rounded-lg p-2 mt-4">
//         <h1 className="text-xl font-bold  text-[#0098F1]">Events List</h1>
//         <div className=" mt-5 overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#0098f1] pt-4 mx-2">
//           <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//             <thead className="bg-[#0098F1] text-white">
//               <tr className="border border-[#0098F1]">
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                   Day
//                 </th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                   Date
//                 </th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium text-nowrap">
//                   Event
//                 </th>
//                 <th className="py-3 px-4  text-center text-sm font-medium text-nowrap">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-center">
//               {events.map((event) => (
//                 <tr key={event.id} className="border border-[#0098F1]">
//                   <td className=" px-4 text-center border-r border-[#0098F1] ">
//                     {event.day}
//                   </td>
//                   <td className=" px-4 text-center border-r border-[#0098F1] ">
//                     {event.date}
//                   </td>
//                   <td className=" px-4 text-center border-r border-[#0098F1] ">
//                     {event.name}
//                   </td>
//                   <td className=" px-4 text-center border-r-0 border-[#0098F1]">
//                     <div className="flex justify-center items-center space-x-2">
//                       <button
//                         className="text-blue-500 flex py-3 items-center"
//                         onClick={() => openEditModal(event.id)}
//                       >
//                         <FiEdit className="mr-1 bg-[#2A8F4C] text-white rounded-md size-6 p-1" />
//                       </button>
//                       <button
//                         className="flex items-center justify-center"
//                         onClick={() => openDeleteModal(event.id)}
//                       >
//                         <FiTrash2 className="mr-1 bg-[#FF3636] text-white flex items-center size-6 p-1 rounded-md" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6 w-[60vw]">
//             <h2 className="text-2xl mb-4 text-[#0098F1]">
//               {editEventId ? "Edit Holiday" : "Add Holiday"}
//             </h2>
//             <div className="grid grid-cols-1 gap-4">
//               <div>
//                 <label className="block mb-2">Date</label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={newEvent.date}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2">Holiday Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newEvent.name}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none"
//                 />
//               </div>
//             </div>
//             <div className="mt-4 flex justify-end">
//               <button
//                 className="bg-white border border-[#0098F1] font-semibold text-[#0098F1] px-4 py-2 rounded mr-2"
//                 onClick={closeModal}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#0098F1] text-white px-4 py-2 rounded"
//                 onClick={handleAddEvent}
//               >
//                 {editEventId ? "Update" : "Add"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-10 w-[400px] flex flex-col items-center justify-center">
//             <h2 className="text-2xl font-semibold mb-4 text-[#0098F1]">
//               Delete Holiday
//             </h2>
//             <p className="text-[#0098F1]">Are you sure you want to delete?</p>
//             <div className="mt-4 flex gap-5">
//               <button
//                 className="bg-[#0098F1] text-white px-10 py-2 rounded"
//                 onClick={handleDeleteHoliday}
//               >
//                 Delete
//               </button>
//               <button
//                 className="bg-white border border-[#0098F1] font-semibold text-[#0098F1] px-10 py-2 rounded mr-2"
//                 onClick={closeDeleteModal}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-sky-500 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>
//               {editEventId
//                 ? "Event updated successfully!"
//                 : "Event added successfully!"}
//             </p>
//           </div>
//         </div>
//       )}

//       {showDeleteSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-500 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>Event deleted successfully!</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Events;









// import React, { useState, useEffect } from "react";
// import { GoChevronLeft, GoChevronRight } from "react-icons/go";
// import { FiEdit, FiTrash2, FiPlusCircle } from "react-icons/fi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { toast } from "react-toastify";
// import { eventsAPI, employeesAPI } from "../../../services/api";

// // Calendar Component
// const ReactCalendar = ({ onEventClick }) => {
//   const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
//   const abbreviatedDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

//   const currentDate = new Date();
//   const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
//   const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

//   const months = [
//     "January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December",
//   ];

//   const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
//   const startDay = new Date(currentYear, currentMonth, 1).getDay();

//   const getCurrentDateString = () => `${months[currentMonth]} ${currentYear}`;

//   const renderDays = () => {
//     let daysArray = [];

//     for (let i = 0; i < startDay; i++) {
//       daysArray.push(<div key={`empty-${i}`} className="day empty"></div>);
//     }

//     for (let i = 1; i <= daysInMonth; i++) {
//       const isToday =
//         i === currentDate.getDate() &&
//         currentMonth === currentDate.getMonth() &&
//         currentYear === currentDate.getFullYear();
      
//       const dayClasses = `day text-center text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl m-1 sm:m-2 text-[#0098F1] cursor-pointer hover:bg-blue-100 rounded-full ${
//         isToday ? "bg-[#FDE68A]" : ""
//       }`;

//       daysArray.push(
//         <div key={i} className={dayClasses} onClick={() => onEventClick(i, currentMonth, currentYear)}>
//           <span className="font-roboto font-medium">{i}</span>
//         </div>
//       );
//     }
//     return daysArray;
//   };

//   const goToPreviousMonth = () => {
//     if (currentMonth === 0) {
//       setCurrentMonth(11);
//       setCurrentYear(currentYear - 1);
//     } else {
//       setCurrentMonth(currentMonth - 1);
//     }
//   };

//   const goToNextMonth = () => {
//     if (currentMonth === 11) {
//       setCurrentMonth(0);
//       setCurrentYear(currentYear + 1);
//     } else {
//       setCurrentMonth(currentMonth + 1);
//     }
//   };

//   return (
//     <div className="calendar-container p-2 sm:p-4">
//       <div className="max-w-full mx-auto bg-white rounded-lg overflow-hidden p-4">
//         <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
//           <h2 className="font-semibold text-lg sm:text-xl md:text-2xl text-[#0098F1] mb-2 sm:mb-0">
//             {getCurrentDateString()}
//           </h2>
//           <div className="flex space-x-2 mb-2 sm:mb-0">
//             <button
//               className="text-[#0098F1] hover:text-gray-800 focus:outline-none rounded-full border border-[#0098F1] bg-transparent p-2 sm:p-3"
//               onClick={goToPreviousMonth}
//             >
//               <GoChevronLeft />
//             </button>
//             <button
//               className="text-[#0098F1] hover:text-gray-800 focus:outline-none rounded-full border border-[#0098F1] bg-transparent p-2 sm:p-3"
//               onClick={goToNextMonth}
//             >
//               <GoChevronRight />
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center font-semibold text-xs sm:text-sm md:text-base">
//           {abbreviatedDays.map((day, index) => (
//             <div key={index} className="hidden sm:flex justify-center">{day}</div>
//           ))}
//           {days.map((day, index) => (
//             <div key={index} className="flex sm:hidden justify-center">{day}</div>
//           ))}
//           {renderDays()}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Main Events Component
// const Events = () => {
//   const [events, setEvents] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [editEventId, setEditEventId] = useState(null);
//   const [deleteEventId, setDeleteEventId] = useState(null);
  
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] = useState(false);

//   const [newEvent, setNewEvent] = useState({
//     day: "",
//     date: "",
//     name: "",
//     employeeIds: [],
//   });

//   useEffect(() => {
//     loadEvents();
//     loadEmployees();
//   }, []);

//   const loadEvents = async () => {
//     setLoading(true);
//     try {
//       const res = await eventsAPI.getAll();
//       const formatted = res.data.map((e) => ({
//         id: e.id,
//         name: e.name,
//         date: e.event_date,
//         day: new Date(e.event_date).toLocaleString("default", { weekday: "long" }),
//         assigned_employees: e.assigned_employees || [],
//       }));
//       setEvents(formatted);
//     } catch (err) {
//       toast.error("Failed to load events");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadEmployees = async () => {
//     try {
//       const res = await employeesAPI.getAll();
//       setEmployees(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Failed to load employees", err);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEvent((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleEmployeeSelect = (e) => {
//     const options = Array.from(e.target.selectedOptions, (option) => Number(option.value));
//     setNewEvent((prev) => ({ ...prev, employeeIds: options }));
//   };

//   const handleAddEvent = async () => {
//     if (!newEvent.name || !newEvent.date) {
//       toast.error("Name and Date are required");
//       return;
//     }

//     try {
//       const payload = {
//         name: newEvent.name,
//         date: newEvent.date,
//         employeeIds: newEvent.employeeIds,
//       };

//       if (editEventId !== null) {
//         await eventsAPI.update(editEventId, payload);
//       } else {
//         await eventsAPI.create(payload);
//       }

//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       closeModal();
//       loadEvents();
//     } catch (err) {
//       toast.error("Failed to save event");
//     }
//   };

//   const openEditModal = (eventId) => {
//     const eventToEdit = events.find((event) => event.id === eventId);
//     setEditEventId(eventId);
//     setNewEvent({
//       day: eventToEdit.day,
//       date: eventToEdit.date,
//       name: eventToEdit.name,
//       employeeIds: eventToEdit.assigned_employees.map((emp) => emp.id),
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditEventId(null);
//     setNewEvent({ day: "", date: "", name: "", employeeIds: [] });
//   };

//   const openDeleteModal = (id) => {
//     setDeleteEventId(id);
//     setIsDeleteModalOpen(true);
//   };

//   const closeDeleteModal = () => {
//     setIsDeleteModalOpen(false);
//     setDeleteEventId(null);
//   };

//   const handleDeleteEvent = async () => {
//     try {
//       await eventsAPI.remove(deleteEventId);
//       setShowDeleteSuccessMessage(true);
//       setTimeout(() => setShowDeleteSuccessMessage(false), 3000);
//       closeDeleteModal();
//       loadEvents();
//     } catch (err) {
//       toast.error("Failed to delete event");
//     }
//   };

//   const handleEventClick = (day, month, year) => {
//     const selectedDate = new Date(year, month, day);
//     const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
//     const dayName = selectedDate.toLocaleString("default", { weekday: "long" });

//     setNewEvent((prev) => ({ ...prev, date: dateString, day: dayName }));
//     setIsModalOpen(true);
//   };

//   return (
//     <div className="p-4 mt-4">
//       <h2 className="text-[#0098f1] lg:text-lg text-sm font-bold mb-4">
//         Hr / Events
//       </h2>
      
//       <div className="flex justify-end mb-4">
//         <button
//           className="bg-[#0098F1] text-white flex justify-center items-center py-3 p-4 rounded-lg"
//           onClick={() => setIsModalOpen(true)}
//         >
//           <FiPlusCircle className="text-white text-lg mr-2" />
//           <span className="text-sm lg:text-lg">Add New Event</span>
//         </button>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-4">
//         {/* Calendar Container */}
//         <div className="w-full lg:w-[70vw] bg-white rounded-lg p-4 lg:order-1">
//           <ReactCalendar onEventClick={handleEventClick} />
//         </div>

//         {/* Blue Stats Container */}
//         <div className="w-full lg:w-1/2 bg-[#0098F1] rounded-lg p-4 lg:order-2 flex flex-col items-center">
//           <div className="flex flex-col items-center justify-center">
//             <div className="rounded-full overflow-hidden w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 flex items-center justify-center">
//               <img
//                 className="rounded-full w-full h-full object-cover"
//                 src="https://res.cloudinary.com/ds5ooz2ve/image/upload/v1721382978/989da2826fe6e25ad1f617fda7e70025_d6ucl3.png"
//                 alt="User"
//               />
//             </div>
//             <h1 className="text-white text-md sm:text-lg md:text-xl font-medium mb-2 text-center">
//               Mounika
//             </h1>

//             <div className="flex flex-row gap-2 sm:gap-3 md:gap-4 text-white">
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-medium">{events.length}</h1>
//                 <h1>Total Events</h1>
//               </div>
//             </div>

//             <hr className="w-full border-white my-4" style={{ opacity: "0.5" }} />

//             <div className="grid grid-cols-2 gap-1 mt-2 sm:gap-2">
//               {["Marketing", "Design Task", "Development", "Finance", "Meeting", "Conference"].map((item) => (
//                 <button key={item} className="bg-transparent border border-white text-white rounded-lg px-2 py-1 text-xs sm:text-sm md:text-base">
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <hr className="w-full border-white my-4" style={{ opacity: "0.5" }} />
//           <div className="font-roboto text-lg sm:text-xl md:text-2xl mt-2 flex items-start">
//             <h1 className="text-white mr-4">Team</h1>
//             <div className="flex -space-x-2">
//               {[...Array(5)].map((_, index) => (
//                 <img
//                   key={index}
//                   src="https://res.cloudinary.com/ds5ooz2ve/image/upload/v1721382978/989da2826fe6e25ad1f617fda7e70025_d6ucl3.png"
//                   alt={`Image ${index + 1}`}
//                   className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full"
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Events List Table */}
//       <div className="w-full md:w-12/12 mx-auto bg-white rounded-lg p-2 mt-4">
//         <h1 className="text-xl font-bold text-[#0098F1]">Events List</h1>
//         <div className="mt-5 overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098f1] pt-4 mx-2">
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead className="bg-[#0098F1] text-white">
//               <tr className="border border-[#0098F1]">
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Day</th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Date</th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Event</th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Assigned To</th>
//                 <th className="py-3 px-4 text-center text-sm font-medium">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-center">
//               {loading ? (
//                 <tr><td colSpan={5} className="py-4 text-gray-500">Loading events...</td></tr>
//               ) : events.length === 0 ? (
//                 <tr><td colSpan={5} className="py-4 text-gray-500">No events found.</td></tr>
//               ) : (
//                 events.map((event) => (
//                   <tr key={event.id} className="border border-[#0098F1]">
//                     <td className="px-4 border-r border-[#0098F1]">{event.day}</td>
//                     <td className="px-4 border-r border-[#0098F1]">{event.date}</td>
//                     <td className="px-4 border-r border-[#0098F1]">{event.name}</td>
//                     <td className="px-4 border-r border-[#0098F1]">
//                       <div className="flex -space-x-2 justify-center">
//                         {event.assigned_employees.length === 0 ? (
//                           <span className="text-xs text-gray-500">All</span>
//                         ) : (
//                           event.assigned_employees.slice(0, 3).map((emp) => (
//                             <img 
//                               key={emp.id} 
//                               src={emp.profileImage || `https://ui-avatars.com/api/?background=0098F1&color=fff&name=${encodeURIComponent(emp.name)}`} 
//                               title={emp.name}
//                               className="w-8 h-8 rounded-full border-2 border-white" 
//                             />
//                           ))
//                         )}
//                         {event.assigned_employees.length > 3 && (
//                           <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 text-xs flex items-center justify-center">
//                             +{event.assigned_employees.length - 3}
//                           </div>
//                         )}
//                       </div>
//                     </td>
//                     <td className="px-4 border-[#0098F1]">
//                       <div className="flex justify-center items-center space-x-2">
//                         <button onClick={() => openEditModal(event.id)}>
//                           <FiEdit className="bg-[#2A8F4C] text-white rounded-md size-6 p-1" />
//                         </button>
//                         <button onClick={() => openDeleteModal(event.id)}>
//                           <FiTrash2 className="bg-[#FF3636] text-white rounded-md size-6 p-1" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Add/Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6 w-[60vw] max-w-2xl">
//             <h2 className="text-2xl mb-4 text-[#0098F1]">
//               {editEventId ? "Edit Event" : "Add Event"}
//             </h2>
//             <div className="grid grid-cols-1 gap-4">
//               <div>
//                 <label className="block mb-2 font-medium">Date</label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={newEvent.date}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none rounded"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2 font-medium">Event Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newEvent.name}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none rounded"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2 font-medium">Assign Employees (Hold Ctrl/Cmd to select multiple)</label>
//                 <select
//                   multiple
//                   value={newEvent.employeeIds.map(String)}
//                   onChange={handleEmployeeSelect}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none rounded h-32"
//                 >
//                   {employees.map((emp) => (
//                     <option key={emp.id} value={emp.id}>
//                       {emp.name} ({emp.email})
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 className="bg-white border border-[#0098F1] font-semibold text-[#0098F1] px-4 py-2 rounded mr-2"
//                 onClick={closeModal}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#0098F1] text-white px-4 py-2 rounded"
//                 onClick={handleAddEvent}
//               >
//                 {editEventId ? "Update" : "Add"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Delete Modal */}
//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-10 w-[400px] flex flex-col items-center justify-center">
//             <h2 className="text-2xl font-semibold mb-4 text-[#0098F1]">Delete Event</h2>
//             <p className="text-[#0098F1]">Are you sure you want to delete?</p>
//             <div className="mt-4 flex gap-5">
//               <button
//                 className="bg-[#0098F1] text-white px-10 py-2 rounded"
//                 onClick={handleDeleteEvent}
//               >
//                 Delete
//               </button>
//               <button
//                 className="bg-white border border-[#0098F1] font-semibold text-[#0098F1] px-10 py-2 rounded mr-2"
//                 onClick={closeDeleteModal}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Messages */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-sky-500 p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <p className="mt-2">{editEventId ? "Event updated successfully!" : "Event added successfully!"}</p>
//           </div>
//         </div>
//       )}

//       {showDeleteSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-500 p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <p className="mt-2">Event deleted successfully!</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Events;





// import React, { useState, useEffect } from "react";
// import { GoChevronLeft, GoChevronRight } from "react-icons/go";
// import { FiEdit, FiTrash2, FiPlusCircle } from "react-icons/fi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { toast } from "react-toastify";
// import { eventsAPI, employeesAPI, authAPI } from "../../../services/api"; // 👈 Added authAPI

// // Calendar Component
// const ReactCalendar = ({ onEventClick }) => {
//   const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
//   const abbreviatedDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

//   const currentDate = new Date();
//   const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
//   const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

//   const months = [
//     "January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December",
//   ];

//   const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
//   const startDay = new Date(currentYear, currentMonth, 1).getDay();

//   const getCurrentDateString = () => `${months[currentMonth]} ${currentYear}`;

//   const renderDays = () => {
//     let daysArray = [];

//     for (let i = 0; i < startDay; i++) {
//       daysArray.push(<div key={`empty-${i}`} className="day empty"></div>);
//     }

//     for (let i = 1; i <= daysInMonth; i++) {
//       const isToday =
//         i === currentDate.getDate() &&
//         currentMonth === currentDate.getMonth() &&
//         currentYear === currentDate.getFullYear();
      
//       const dayClasses = `day text-center text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl m-1 sm:m-2 text-[#0098F1] cursor-pointer hover:bg-blue-100 rounded-full ${
//         isToday ? "bg-[#FDE68A]" : ""
//       }`;

//       daysArray.push(
//         <div key={i} className={dayClasses} onClick={() => onEventClick(i, currentMonth, currentYear)}>
//           <span className="font-roboto font-medium">{i}</span>
//         </div>
//       );
//     }
//     return daysArray;
//   };

//   const goToPreviousMonth = () => {
//     if (currentMonth === 0) {
//       setCurrentMonth(11);
//       setCurrentYear(currentYear - 1);
//     } else {
//       setCurrentMonth(currentMonth - 1);
//     }
//   };

//   const goToNextMonth = () => {
//     if (currentMonth === 11) {
//       setCurrentMonth(0);
//       setCurrentYear(currentYear + 1);
//     } else {
//       setCurrentMonth(currentMonth + 1);
//     }
//   };

//   return (
//     <div className="calendar-container p-2 sm:p-4">
//       <div className="max-w-full mx-auto bg-white rounded-lg overflow-hidden p-4">
//         <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
//           <h2 className="font-semibold text-lg sm:text-xl md:text-2xl text-[#0098F1] mb-2 sm:mb-0">
//             {getCurrentDateString()}
//           </h2>
//           <div className="flex space-x-2 mb-2 sm:mb-0">
//             <button
//               className="text-[#0098F1] hover:text-gray-800 focus:outline-none rounded-full border border-[#0098F1] bg-transparent p-2 sm:p-3"
//               onClick={goToPreviousMonth}
//             >
//               <GoChevronLeft />
//             </button>
//             <button
//               className="text-[#0098F1] hover:text-gray-800 focus:outline-none rounded-full border border-[#0098F1] bg-transparent p-2 sm:p-3"
//               onClick={goToNextMonth}
//             >
//               <GoChevronRight />
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center font-semibold text-xs sm:text-sm md:text-base">
//           {abbreviatedDays.map((day, index) => (
//             <div key={index} className="hidden sm:flex justify-center">{day}</div>
//           ))}
//           {days.map((day, index) => (
//             <div key={index} className="flex sm:hidden justify-center">{day}</div>
//           ))}
//           {renderDays()}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Main Events Component
// const Events = () => {
//   const [events, setEvents] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [currentUser, setCurrentUser] = useState(null); // 👈 Added State for Current User
//   const [loading, setLoading] = useState(true);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [editEventId, setEditEventId] = useState(null);
//   const [deleteEventId, setDeleteEventId] = useState(null);
  
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] = useState(false);

//   const [newEvent, setNewEvent] = useState({
//     day: "",
//     date: "",
//     name: "",
//     employeeIds: [],
//   });

//   useEffect(() => {
//     loadEvents();
//     loadEmployees();
//     loadCurrentUser(); // 👈 Call fetch user function
//   }, []);

//   // 👇 Fetch Current User Logic
//   const loadCurrentUser = async () => {
//     // 1. Try to get from localStorage first (fastest)
//     const storedUser = localStorage.getItem("user") || localStorage.getItem("currentUser");
//     if (storedUser) {
//       try {
//         setCurrentUser(JSON.parse(storedUser));
//         return;
//       } catch (e) {
//         console.error("Failed to parse stored user");
//       }
//     }

//     // 2. Fallback to API if not in localStorage
//     try {
//       const res = await authAPI.getProfile();
//       setCurrentUser(res.data);
//       localStorage.setItem("user", JSON.stringify(res.data));
//     } catch (err) {
//       console.error("Failed to fetch user profile", err);
//     }
//   };

//   const loadEvents = async () => {
//     setLoading(true);
//     try {
//       const res = await eventsAPI.getAll();
//       const formatted = res.data.map((e) => ({
//         id: e.id,
//         name: e.name,
//         date: e.event_date,
//         day: new Date(e.event_date).toLocaleString("default", { weekday: "long" }),
//         assigned_employees: e.assigned_employees || [],
//       }));
//       setEvents(formatted);
//     } catch (err) {
//       toast.error("Failed to load events");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadEmployees = async () => {
//     try {
//       const res = await employeesAPI.getAll();
//       setEmployees(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Failed to load employees", err);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEvent((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleEmployeeSelect = (e) => {
//     const options = Array.from(e.target.selectedOptions, (option) => Number(option.value));
//     setNewEvent((prev) => ({ ...prev, employeeIds: options }));
//   };

//   const handleAddEvent = async () => {
//     if (!newEvent.name || !newEvent.date) {
//       toast.error("Name and Date are required");
//       return;
//     }

//     try {
//       const payload = {
//         name: newEvent.name,
//         date: newEvent.date,
//         employeeIds: newEvent.employeeIds,
//       };

//       if (editEventId !== null) {
//         await eventsAPI.update(editEventId, payload);
//       } else {
//         await eventsAPI.create(payload);
//       }

//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       closeModal();
//       loadEvents();
//     } catch (err) {
//       toast.error("Failed to save event");
//     }
//   };

//   const openEditModal = (eventId) => {
//     const eventToEdit = events.find((event) => event.id === eventId);
//     setEditEventId(eventId);
//     setNewEvent({
//       day: eventToEdit.day,
//       date: eventToEdit.date,
//       name: eventToEdit.name,
//       employeeIds: eventToEdit.assigned_employees.map((emp) => emp.id),
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditEventId(null);
//     setNewEvent({ day: "", date: "", name: "", employeeIds: [] });
//   };

//   const openDeleteModal = (id) => {
//     setDeleteEventId(id);
//     setIsDeleteModalOpen(true);
//   };

//   const closeDeleteModal = () => {
//     setIsDeleteModalOpen(false);
//     setDeleteEventId(null);
//   };

//   const handleDeleteEvent = async () => {
//     try {
//       await eventsAPI.remove(deleteEventId);
//       setShowDeleteSuccessMessage(true);
//       setTimeout(() => setShowDeleteSuccessMessage(false), 3000);
//       closeDeleteModal();
//       loadEvents();
//     } catch (err) {
//       toast.error("Failed to delete event");
//     }
//   };

//   const handleEventClick = (day, month, year) => {
//     const selectedDate = new Date(year, month, day);
//     const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
//     const dayName = selectedDate.toLocaleString("default", { weekday: "long" });

//     setNewEvent((prev) => ({ ...prev, date: dateString, day: dayName }));
//     setIsModalOpen(true);
//   };

//   // Dynamic Profile Image Fallback
//   const userProfileImage = currentUser?.profileImage || currentUser?.profile_image || 
//     `https://ui-avatars.com/api/?background=fff&color=0098F1&name=${encodeURIComponent(currentUser?.name || "User")}`;

//   return (
//     <div className="p-4 mt-4">
//       <h2 className="text-[#0098f1] lg:text-lg text-sm font-bold mb-4">
//         Hr / Events
//       </h2>
      
//       <div className="flex justify-end mb-4">
//         <button
//           className="bg-[#0098F1] text-white flex justify-center items-center py-3 p-4 rounded-lg"
//           onClick={() => setIsModalOpen(true)}
//         >
//           <FiPlusCircle className="text-white text-lg mr-2" />
//           <span className="text-sm lg:text-lg">Add New Event</span>
//         </button>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-4">
//         {/* Calendar Container */}
//         <div className="w-full lg:w-[70vw] bg-white rounded-lg p-4 lg:order-1">
//           <ReactCalendar onEventClick={handleEventClick} />
//         </div>

//         {/* Blue Stats Container */}
//         <div className="w-full lg:w-1/2 bg-[#0098F1] rounded-lg p-4 lg:order-2 flex flex-col items-center">
//           <div className="flex flex-col items-center justify-center">
//             <div className="rounded-full overflow-hidden w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 flex items-center justify-center bg-white border-4 border-white shadow-lg">
//               <img
//                 className="rounded-full w-full h-full object-cover"
//                 src={userProfileImage} // 👈 Dynamic Image
//                 alt="User"
//               />
//             </div>
//             <h1 className="text-white text-md sm:text-lg md:text-xl font-bold mt-2 mb-2 text-center">
//               {currentUser?.name || "Loading..."} {/* 👈 Dynamic Name */}
//             </h1>
//             <p className="text-white text-sm opacity-90 mb-4">
//                {currentUser?.designation || currentUser?.role || ""}
//             </p>

//             <div className="flex flex-row gap-2 sm:gap-3 md:gap-4 text-white">
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-bold text-2xl">{events.length}</h1>
//                 <h1>Total Events</h1>
//               </div>
//             </div>

//             <hr className="w-full border-white my-4" style={{ opacity: "0.5" }} />

//             <div className="grid grid-cols-2 gap-1 mt-2 sm:gap-2">
//               {["Marketing", "Design Task", "Development", "Finance", "Meeting", "Conference"].map((item) => (
//                 <button key={item} className="bg-transparent border border-white text-white rounded-lg px-2 py-1 text-xs sm:text-sm md:text-base">
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <hr className="w-full border-white my-4" style={{ opacity: "0.5" }} />
//           <div className="font-roboto text-lg sm:text-xl md:text-2xl mt-2 flex items-center">
//             <h1 className="text-white mr-4 font-semibold">Team</h1>
//             <div className="flex -space-x-2">
//               {/* 👇 Dynamic Team Avatars (Using fetched employees) */}
//               {employees.slice(0, 5).map((emp, index) => (
//                 <img
//                   key={index}
//                   src={emp.profileImage || `https://ui-avatars.com/api/?background=fff&color=0098F1&name=${encodeURIComponent(emp.name)}`}
//                   alt={emp.name}
//                   title={emp.name}
//                   className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full border-2 border-white"
//                 />
//               ))}
//               {employees.length > 5 && (
//                 <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-white text-[#0098F1] flex items-center justify-center text-xs font-bold">
//                   +{employees.length - 5}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Events List Table */}
//       <div className="w-full md:w-12/12 mx-auto bg-white rounded-lg p-2 mt-4">
//         <h1 className="text-xl font-bold text-[#0098F1]">Events List</h1>
//         <div className="mt-5 overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098f1] pt-4 mx-2">
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead className="bg-[#0098F1] text-white">
//               <tr className="border border-[#0098F1]">
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Day</th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Date</th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Event</th>
//                 <th className="py-3 px-4 border-r border-white text-center text-sm font-medium">Assigned To</th>
//                 <th className="py-3 px-4 text-center text-sm font-medium">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-center">
//               {loading ? (
//                 <tr><td colSpan={5} className="py-4 text-gray-500">Loading events...</td></tr>
//               ) : events.length === 0 ? (
//                 <tr><td colSpan={5} className="py-4 text-gray-500">No events found.</td></tr>
//               ) : (
//                 events.map((event) => (
//                   <tr key={event.id} className="border border-[#0098F1]">
//                     <td className="px-4 border-r border-[#0098F1]">{event.day}</td>
//                     <td className="px-4 border-r border-[#0098F1]">{event.date}</td>
//                     <td className="px-4 border-r border-[#0098F1]">{event.name}</td>
//                     <td className="px-4 border-r border-[#0098F1]">
//                       <div className="flex -space-x-2 justify-center">
//                         {event.assigned_employees.length === 0 ? (
//                           <span className="text-xs text-gray-500">All</span>
//                         ) : (
//                           event.assigned_employees.slice(0, 3).map((emp) => (
//                             <img 
//                               key={emp.id} 
//                               src={emp.profileImage || `https://ui-avatars.com/api/?background=0098F1&color=fff&name=${encodeURIComponent(emp.name)}`} 
//                               title={emp.name}
//                               className="w-8 h-8 rounded-full border-2 border-white" 
//                             />
//                           ))
//                         )}
//                         {event.assigned_employees.length > 3 && (
//                           <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 text-xs flex items-center justify-center">
//                             +{event.assigned_employees.length - 3}
//                           </div>
//                         )}
//                       </div>
//                     </td>
//                     <td className="px-4 border-[#0098F1]">
//                       <div className="flex justify-center items-center space-x-2">
//                         <button onClick={() => openEditModal(event.id)}>
//                           <FiEdit className="bg-[#2A8F4C] text-white rounded-md size-6 p-1" />
//                         </button>
//                         <button onClick={() => openDeleteModal(event.id)}>
//                           <FiTrash2 className="bg-[#FF3636] text-white rounded-md size-6 p-1" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Add/Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6 w-[60vw] max-w-2xl">
//             <h2 className="text-2xl mb-4 text-[#0098F1]">
//               {editEventId ? "Edit Event" : "Add Event"}
//             </h2>
//             <div className="grid grid-cols-1 gap-4">
//               <div>
//                 <label className="block mb-2 font-medium">Date</label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={newEvent.date}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none rounded"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2 font-medium">Event Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newEvent.name}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none rounded"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2 font-medium">Assign Employees (Hold Ctrl/Cmd to select multiple)</label>
//                 <select
//                   multiple
//                   value={newEvent.employeeIds.map(String)}
//                   onChange={handleEmployeeSelect}
//                   className="border p-2 w-full border-[#0098F1] border-opacity-40 focus:outline-none rounded h-32"
//                 >
//                   {employees.map((emp) => (
//                     <option key={emp.id} value={emp.id}>
//                       {emp.name} ({emp.email})
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 className="bg-white border border-[#0098F1] font-semibold text-[#0098F1] px-4 py-2 rounded mr-2"
//                 onClick={closeModal}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#0098F1] text-white px-4 py-2 rounded"
//                 onClick={handleAddEvent}
//               >
//                 {editEventId ? "Update" : "Add"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Delete Modal */}
//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-10 w-[400px] flex flex-col items-center justify-center">
//             <h2 className="text-2xl font-semibold mb-4 text-[#0098F1]">Delete Event</h2>
//             <p className="text-[#0098F1]">Are you sure you want to delete?</p>
//             <div className="mt-4 flex gap-5">
//               <button
//                 className="bg-[#0098F1] text-white px-10 py-2 rounded"
//                 onClick={handleDeleteEvent}
//               >
//                 Delete
//               </button>
//               <button
//                 className="bg-white border border-[#0098F1] font-semibold text-[#0098F1] px-10 py-2 rounded mr-2"
//                 onClick={closeDeleteModal}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Messages */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-sky-500 p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <p className="mt-2">{editEventId ? "Event updated successfully!" : "Event added successfully!"}</p>
//           </div>
//         </div>
//       )}

//       {showDeleteSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-500 p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <p className="mt-2">Event deleted successfully!</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Events;




// import React, { useState, useEffect } from "react";
// import { GoChevronLeft, GoChevronRight } from "react-icons/go";
// import { FiEdit, FiTrash2, FiPlusCircle, FiCalendar, FiUsers, FiX } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { eventsAPI, employeesAPI, authAPI } from "../../../services/api";

// // ──────────────────────── Calendar Component ────────────────────────
// const ReactCalendar = ({ onEventClick, events }) => {
//   const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
//   const currentDate = new Date();
//   const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
//   const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

//   const months = [
//     "January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December",
//   ];

//   const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
//   const startDay = new Date(currentYear, currentMonth, 1).getDay();

//   const goToPreviousMonth = () => {
//     if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
//     else { setCurrentMonth(currentMonth - 1); }
//   };

//   const goToNextMonth = () => {
//     if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
//     else { setCurrentMonth(currentMonth + 1); }
//   };

//   const renderDays = () => {
//     const daysArray = [];

//     for (let i = 0; i < startDay; i++) {
//       daysArray.push(<div key={`empty-${i}`} className="h-10 w-10 sm:h-12 sm:w-12"></div>);
//     }

//     for (let i = 1; i <= daysInMonth; i++) {
//       const isToday = i === currentDate.getDate() && currentMonth === currentDate.getMonth() && currentYear === currentDate.getFullYear();

//       const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
//       const hasEvent = events.some((e) => e.date === dateString);

//       daysArray.push(
//         <div
//           key={i}
//           onClick={() => onEventClick(i, currentMonth, currentYear)}
//           className={`relative h-10 w-10 sm:h-12 sm:w-12 flex flex-col items-center justify-center rounded-full cursor-pointer transition-all text-sm sm:text-base font-medium
//             ${isToday
//               ? "bg-brand-gradient text-white shadow-md shadow-[var(--primary-rgb)]/30"
//               : "text-slate-700 hover:bg-slate-100"}`}
//         >
//           <span>{i}</span>
//           {hasEvent && !isToday && (
//             <span className="absolute bottom-1 w-1.5 h-1.5 bg-[var(--primary)] rounded-full"></span>
//           )}
//           {hasEvent && isToday && (
//             <span className="absolute bottom-1 w-1.5 h-1.5 bg-white rounded-full"></span>
//           )}
//         </div>
//       );
//     }
//     return daysArray;
//   };

//   return (
//     <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 w-full">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="font-bold text-xl text-slate-800">
//           {months[currentMonth]} {currentYear}
//         </h2>
//         <div className="flex gap-2">
//           <button onClick={goToPreviousMonth} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors">
//             <GoChevronLeft size={18} />
//           </button>
//           <button onClick={goToNextMonth} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors">
//             <GoChevronRight size={18} />
//           </button>
//         </div>
//       </div>

//       <div className="grid grid-cols-7 gap-y-4 gap-x-1 sm:gap-x-2 text-center">
//         {days.map((day, index) => (
//           <div key={index} className="text-[10px] sm:text-xs font-bold text-slate-400 tracking-wider mb-2">{day}</div>
//         ))}
//         {renderDays()}
//       </div>
//     </div>
//   );
// };

// // ────────────────────────── Main Component ──────────────────────────
// const Events = () => {
//   const [events, setEvents] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [editEventId, setEditEventId] = useState(null);
//   const [deleteEventId, setDeleteEventId] = useState(null);

//   const [newEvent, setNewEvent] = useState({ day: "", date: "", name: "", employeeIds: [] });

//   useEffect(() => {
//     loadEvents();
//     loadEmployees();
//     loadCurrentUser();
//   }, []);

//   const loadCurrentUser = async () => {
//     const storedUser = localStorage.getItem("user") || localStorage.getItem("currentUser");
//     if (storedUser) {
//       try { setCurrentUser(JSON.parse(storedUser)); return; }
//       catch (e) { console.error("Failed to parse stored user"); }
//     }
//     try {
//       const res = await authAPI.getProfile();
//       setCurrentUser(res.data);
//       localStorage.setItem("user", JSON.stringify(res.data));
//     } catch (err) { console.error("Failed to fetch user profile", err); }
//   };

//   const loadEvents = async () => {
//     setLoading(true);
//     try {
//       const res = await eventsAPI.getAll();
//       const formatted = res.data.map((e) => ({
//         id: e.id,
//         name: e.name,
//         date: e.event_date,
//         day: new Date(e.event_date).toLocaleString("default", { weekday: "long" }),
//         assigned_employees: e.assigned_employees || [],
//       }));
//       setEvents(formatted);
//     } catch (err) { toast.error("Failed to load events"); }
//     finally { setLoading(false); }
//   };

//   const loadEmployees = async () => {
//     try {
//       const res = await employeesAPI.getAll();
//       setEmployees(Array.isArray(res.data) ? res.data : []);
//     } catch (err) { console.error("Failed to load employees", err); }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewEvent((prev) => ({ ...prev, [name]: value }));
//   };

//   const toggleEmployeeSelection = (id) => {
//     setNewEvent((prev) => {
//       const isSelected = prev.employeeIds.includes(id);
//       return {
//         ...prev,
//         employeeIds: isSelected
//           ? prev.employeeIds.filter((empId) => empId !== id)
//           : [...prev.employeeIds, id],
//       };
//     });
//   };

//   const handleAddEvent = async () => {
//     if (!newEvent.name || !newEvent.date) {
//       toast.error("Name and Date are required");
//       return;
//     }
//     try {
//       const payload = { name: newEvent.name, date: newEvent.date, employeeIds: newEvent.employeeIds };
//       if (editEventId !== null) {
//         await eventsAPI.update(editEventId, payload);
//         toast.success("Event updated successfully!");
//       } else {
//         await eventsAPI.create(payload);
//         toast.success("Event added successfully!");
//       }
//       closeModal();
//       loadEvents();
//     } catch (err) { toast.error("Failed to save event"); }
//   };

//   const openEditModal = (eventId) => {
//     const eventToEdit = events.find((event) => event.id === eventId);
//     setEditEventId(eventId);
//     setNewEvent({
//       day: eventToEdit.day,
//       date: eventToEdit.date,
//       name: eventToEdit.name,
//       employeeIds: eventToEdit.assigned_employees.map((emp) => emp.id),
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditEventId(null);
//     setNewEvent({ day: "", date: "", name: "", employeeIds: [] });
//   };

//   const handleDeleteEvent = async () => {
//     try {
//       await eventsAPI.remove(deleteEventId);
//       toast.success("Event deleted successfully!");
//       setIsDeleteModalOpen(false);
//       setDeleteEventId(null);
//       loadEvents();
//     } catch (err) { toast.error("Failed to delete event"); }
//   };

//   const handleEventClick = (day, month, year) => {
//     const selectedDate = new Date(year, month, day);
//     const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
//     const dayName = selectedDate.toLocaleString("default", { weekday: "long" });
//     setNewEvent((prev) => ({ ...prev, date: dateString, day: dayName }));
//     setIsModalOpen(true);
//   };

//   const userProfileImage = currentUser?.profileImage || currentUser?.profile_image ||
//     `https://ui-avatars.com/api/?background=f8fafc&color=0098F1&name=${encodeURIComponent(currentUser?.name || "User")}`;

//   return (
//     <div className="p-4 mt-4 min-h-screen app-bg-tint rounded-2xl">
//       {/* ─── Page Header ─── */}
//       <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
//         <div>
//           <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
//             HR · Management
//           </p>
//           <h1 className="text-2xl font-bold text-slate-900 mt-1">Events</h1>
//           <p className="text-sm text-slate-500 mt-0.5">Manage company events, meetings, and schedules.</p>
//         </div>
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="flex items-center gap-2 bg-brand-gradient text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg"
//         >
//           <FiPlusCircle size={16} /> Add New Event
//         </button>
//       </div>

//       <div className="flex flex-col xl:flex-row gap-5 mb-6">
//         {/* Calendar Container */}
//         <div className="w-full xl:w-2/3">
//           <ReactCalendar onEventClick={handleEventClick} events={events} />
//         </div>

//         {/* Profile/Stats Card — now theme-gradient */}
//         <div className="w-full xl:w-1/3 bg-brand-gradient rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg shadow-[var(--primary-rgb)]/30 text-white relative overflow-hidden">
//           <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

//           <div className="relative z-10 flex flex-col items-center text-center">
//             <div className="rounded-full overflow-hidden w-24 h-24 border-4 border-white/30 shadow-xl mb-3">
//               <img className="w-full h-full object-cover" src={userProfileImage} alt="User" />
//             </div>
//             <h1 className="text-xl font-bold">{currentUser?.name || "Loading..."}</h1>
//             <p className="text-sm text-white/80">{currentUser?.designation || currentUser?.role || "Employee"}</p>

//             <div className="mt-5 bg-white/10 rounded-xl px-6 py-3 border border-white/20 backdrop-blur-sm">
//               <h1 className="font-bold text-3xl">{events.length}</h1>
//               <h1 className="text-xs uppercase tracking-wider text-white/70 mt-1">Total Events</h1>
//             </div>

//             <hr className="w-full border-white/20 my-5" />

//             <div className="w-full">
//               <div className="flex items-center justify-between mb-3">
//                 <h2 className="text-sm font-semibold tracking-wide">Team</h2>
//                 <span className="text-xs text-white/70">{employees.length} members</span>
//               </div>
//               <div className="flex -space-x-3 justify-start pl-2">
//                 {employees.slice(0, 6).map((emp, index) => (
//                   <img
//                     key={index}
//                     src={emp.profileImage || `https://ui-avatars.com/api/?background=fff&color=0098F1&name=${encodeURIComponent(emp.name)}`}
//                     alt={emp.name}
//                     title={emp.name}
//                     className="w-10 h-10 rounded-full border-2 border-white/60 shadow-sm relative hover:-translate-y-1 transition-transform"
//                     style={{ zIndex: 10 - index }}
//                   />
//                 ))}
//                 {employees.length > 6 && (
//                   <div className="w-10 h-10 rounded-full border-2 border-white/60 bg-white text-brand flex items-center justify-center text-xs font-bold shadow-sm relative z-0">
//                     +{employees.length - 6}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ─── Events Table ─── */}
//       <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
//         <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
//           <h2 className="text-lg font-bold text-slate-800">Upcoming Events</h2>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="py-4 px-6 text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-32">Date</th>
//                 <th className="py-4 px-6 text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-32">Day</th>
//                 <th className="py-4 px-6 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Event Name</th>
//                 <th className="py-4 px-6 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Assigned To</th>
//                 <th className="py-4 px-6 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right w-32">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {loading ? (
//                 <tr><td colSpan={5} className="py-10 text-center text-slate-500">Loading events...</td></tr>
//               ) : events.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="py-16 text-center">
//                     <div className="flex flex-col items-center justify-center text-slate-400">
//                       <FiCalendar size={32} className="mb-3 opacity-20" />
//                       <p className="text-sm font-medium text-slate-600">No events scheduled</p>
//                       <p className="text-xs mt-1">Click "Add New Event" to create one.</p>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 events.map((event) => (
//                   <tr key={event.id} className="hover:bg-slate-50/70 transition-colors group">
//                     <td className="py-4 px-6 font-semibold text-slate-800">{event.date}</td>
//                     <td className="py-4 px-6 text-slate-600">
//                       <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-gradient-soft text-brand">
//                         {event.day}
//                       </span>
//                     </td>
//                     <td className="py-4 px-6 font-medium text-slate-800">{event.name}</td>
//                     <td className="py-4 px-6">
//                       <div className="flex -space-x-2">
//                         {event.assigned_employees.length === 0 ? (
//                           <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-md">All Employees</span>
//                         ) : (
//                           event.assigned_employees.slice(0, 4).map((emp) => (
//                             <img
//                               key={emp.id}
//                               src={emp.profileImage || `https://ui-avatars.com/api/?background=0098F1&color=fff&name=${encodeURIComponent(emp.name)}`}
//                               title={emp.name}
//                               className="w-8 h-8 rounded-full border-2 border-white shadow-sm ring-1 ring-slate-100"
//                             />
//                           ))
//                         )}
//                         {event.assigned_employees.length > 4 && (
//                           <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 text-slate-600 text-xs font-semibold flex items-center justify-center shadow-sm">
//                             +{event.assigned_employees.length - 4}
//                           </div>
//                         )}
//                       </div>
//                     </td>
//                     <td className="py-4 px-6 text-right">
//                       <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                         <button onClick={() => openEditModal(event.id)} className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)] transition-colors" title="Edit">
//                           <FiEdit size={15} />
//                         </button>
//                         <button onClick={() => { setDeleteEventId(event.id); setIsDeleteModalOpen(true); }} className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-50 transition-colors" title="Delete">
//                           <FiTrash2 size={15} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ─── Add/Edit Modal ─── */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
//           <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">

//             <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
//               <h2 className="text-lg font-bold text-slate-900">
//                 {editEventId ? "Edit Event" : "Add New Event"}
//               </h2>
//               <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors">
//                 <FiX size={18} />
//               </button>
//             </div>

//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">
//                   Event Name <span className="text-rose-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newEvent.name}
//                   onChange={handleInputChange}
//                   placeholder="e.g. Annual Meeting"
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none transition-all text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">
//                   Date <span className="text-rose-500">*</span>
//                 </label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={newEvent.date}
//                   onChange={handleInputChange}
//                   className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none transition-all text-sm"
//                 />
//               </div>

//               {/* Multi-Select Employee List */}
//               <div>
//                 <div className="flex justify-between items-end mb-1">
//                   <label className="block text-xs font-semibold text-slate-700">Assign Employees</label>
//                   <span className="text-[10px] font-semibold text-brand bg-brand-gradient-soft px-2 py-0.5 rounded-full">
//                     {newEvent.employeeIds.length} selected
//                   </span>
//                 </div>
//                 <div className="border border-slate-200 rounded-lg bg-slate-50 h-40 overflow-y-auto p-2 space-y-1 scrollbar-thin scrollbar-thumb-slate-300">
//                   {employees.map((emp) => (
//                     <label key={emp.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-md cursor-pointer transition-colors border border-transparent hover:border-slate-200">
//                       <input
//                         type="checkbox"
//                         className="w-4 h-4 text-[var(--primary)] rounded border-slate-300 focus:ring-[var(--primary)]"
//                         checked={newEvent.employeeIds.includes(emp.id)}
//                         onChange={() => toggleEmployeeSelection(emp.id)}
//                       />
//                       <div className="flex items-center gap-2 min-w-0">
//                         <img
//                           src={emp.profileImage || `https://ui-avatars.com/api/?background=f1f5f9&color=0098F1&name=${encodeURIComponent(emp.name)}`}
//                           alt=""
//                           className="w-6 h-6 rounded-full"
//                         />
//                         <span className="text-sm text-slate-700 truncate font-medium">{emp.name}</span>
//                       </div>
//                     </label>
//                   ))}
//                   {employees.length === 0 && <p className="text-xs text-center text-slate-400 py-4">No employees found.</p>}
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
//               <button onClick={closeModal} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors">
//                 Cancel
//               </button>
//               <button onClick={handleAddEvent} className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-brand-gradient transition-all shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg">
//                 {editEventId ? "Save Changes" : "Create Event"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ─── Delete Modal ─── */}
//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
//           <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in-95 duration-200">
//             <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
//               <FiTrash2 size={24} />
//             </div>
//             <h2 className="text-xl font-bold text-slate-900 mb-2">Delete Event</h2>
//             <p className="text-sm text-slate-500 mb-6">Are you sure you want to delete this event? This action cannot be undone.</p>
//             <div className="flex gap-3 justify-center">
//               <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors">
//                 Cancel
//               </button>
//               <button onClick={handleDeleteEvent} className="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition-colors shadow-sm shadow-rose-500/20">
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Events;




import React, { useState, useEffect } from "react";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { FiEdit, FiTrash2, FiPlusCircle, FiCalendar, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { eventsAPI, employeesAPI, authAPI } from "../../../services/api";

// ──────────────────────── Calendar Component ────────────────────────
const ReactCalendar = ({ onEventClick, events }) => {
  const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
  const currentDate = new Date();
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDay = new Date(currentYear, currentMonth, 1).getDay();

  const goToPreviousMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
    else { setCurrentMonth(currentMonth - 1); }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
    else { setCurrentMonth(currentMonth + 1); }
  };

  const renderDays = () => {
    const daysArray = [];
    for (let i = 0; i < startDay; i++) {
      daysArray.push(<div key={`empty-${i}`} className="h-10 w-10 sm:h-12 sm:w-12" />);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = i === currentDate.getDate() && currentMonth === currentDate.getMonth() && currentYear === currentDate.getFullYear();
      const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
      const hasEvent = events.some((e) => e.date === dateString);

      daysArray.push(
        <div
          key={i}
          onClick={() => onEventClick(i, currentMonth, currentYear)}
          className={`relative h-10 w-10 sm:h-12 sm:w-12 flex flex-col items-center justify-center rounded-full cursor-pointer transition-all text-sm sm:text-base font-medium border ${
            isToday ? "shadow-md border-transparent text-white" : "hover:bg-[var(--glass-hover)] border-transparent"
          }`}
          style={{
            background: isToday ? "var(--gradient, var(--primary))" : "transparent",
            color: isToday ? "#fff" : "var(--glass-text)",
          }}
        >
          <span>{i}</span>
          {hasEvent && (
            <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full" style={{ background: isToday ? "#fff" : "var(--primary)" }} />
          )}
        </div>
      );
    }
    return daysArray;
  };

  return (
    <div className="rounded-2xl border shadow-sm p-5 w-full backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-bold text-xl" style={{ color: "var(--glass-text)" }}>
          {months[currentMonth]} {currentYear}
        </h2>
        <div className="flex gap-2">
          <button onClick={goToPreviousMonth} className="w-8 h-8 flex items-center justify-center rounded-lg border transition-colors hover:bg-[var(--glass-hover)]" style={{ borderColor: "var(--glass-border)", color: "var(--glass-text-muted)" }}>
            <GoChevronLeft size={18} />
          </button>
          <button onClick={goToNextMonth} className="w-8 h-8 flex items-center justify-center rounded-lg border transition-colors hover:bg-[var(--glass-hover)]" style={{ borderColor: "var(--glass-border)", color: "var(--glass-text-muted)" }}>
            <GoChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-4 gap-x-1 sm:gap-x-2 text-center">
        {days.map((day, index) => (
          <div key={index} className="text-[10px] sm:text-xs font-bold tracking-wider mb-2" style={{ color: "var(--glass-text-muted)" }}>
            {day}
          </div>
        ))}
        {renderDays()}
      </div>
    </div>
  );
};

// ────────────────────────── Main Component ──────────────────────────
const Events = () => {
  const [events, setEvents] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editEventId, setEditEventId] = useState(null);
  const [deleteEventId, setDeleteEventId] = useState(null);

  const [newEvent, setNewEvent] = useState({ day: "", date: "", name: "", employeeIds: [] });

  useEffect(() => {
    loadEvents();
    loadEmployees();
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    const storedUser = localStorage.getItem("user") || localStorage.getItem("currentUser");
    if (storedUser) {
      try { setCurrentUser(JSON.parse(storedUser)); return; } catch (e) {}
    }
    try {
      const res = await authAPI.getProfile();
      setCurrentUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
    } catch (err) { console.error("Failed to fetch user", err); }
  };

  const loadEvents = async () => {
    setLoading(true);
    try {
      const res = await eventsAPI.getAll();
      setEvents(res.data.map((e) => ({
        id: e.id,
        name: e.name,
        date: e.event_date,
        day: new Date(e.event_date).toLocaleString("default", { weekday: "long" }),
        assigned_employees: e.assigned_employees || [],
      })));
    } catch (err) { toast.error("Failed to load events"); }
    finally { setLoading(false); }
  };

  const loadEmployees = async () => {
    try {
      const res = await employeesAPI.getAll();
      setEmployees(Array.isArray(res.data) ? res.data : []);
    } catch (err) { console.error("Failed to load employees", err); }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({ ...prev, [name]: value }));
  };

  const toggleEmployeeSelection = (id) => {
    setNewEvent((prev) => ({
      ...prev,
      employeeIds: prev.employeeIds.includes(id)
        ? prev.employeeIds.filter((empId) => empId !== id)
        : [...prev.employeeIds, id],
    }));
  };

  const handleAddEvent = async () => {
    if (!newEvent.name || !newEvent.date) return toast.error("Name and Date are required");
    try {
      const payload = { name: newEvent.name, date: newEvent.date, employeeIds: newEvent.employeeIds };
      if (editEventId !== null) {
        await eventsAPI.update(editEventId, payload);
        toast.success("Event updated!");
      } else {
        await eventsAPI.create(payload);
        toast.success("Event created!");
      }
      closeModal();
      loadEvents();
    } catch (err) { toast.error("Failed to save event"); }
  };

  const openEditModal = (eventId) => {
    const ev = events.find((e) => e.id === eventId);
    setEditEventId(eventId);
    setNewEvent({ day: ev.day, date: ev.date, name: ev.name, employeeIds: ev.assigned_employees.map((emp) => emp.id) });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditEventId(null);
    setNewEvent({ day: "", date: "", name: "", employeeIds: [] });
  };

  const handleDeleteEvent = async () => {
    try {
      await eventsAPI.remove(deleteEventId);
      toast.success("Event deleted!");
      setIsDeleteModalOpen(false);
      loadEvents();
    } catch (err) { toast.error("Failed to delete event"); }
  };

  const handleEventClick = (day, month, year) => {
    const selectedDate = new Date(year, month, day);
    const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setNewEvent((prev) => ({ ...prev, date: dateString, day: selectedDate.toLocaleString("default", { weekday: "long" }) }));
    setIsModalOpen(true);
  };

  const userProfileImage = currentUser?.profileImage || currentUser?.profile_image ||
    `https://ui-avatars.com/api/?background=f8fafc&color=0098F1&name=${encodeURIComponent(currentUser?.name || "User")}`;

  const inputStyle = { background: "var(--glass-hover)", borderColor: "var(--glass-border)", color: "var(--glass-text)" };
  const inputCls = "w-full h-10 px-3 rounded-lg outline-none transition-all text-sm border focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)]";

  return (
    <div className="p-4 mt-4 min-h-screen rounded-2xl" style={{ background: "var(--app-bg)", color: "var(--glass-text)" }}>
      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>HR · Management</p>
          <h1 className="text-2xl font-bold mt-1">Events</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>Manage company events, meetings, and schedules.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md hover:shadow-lg text-white"
          style={{ background: "var(--gradient)", color: "var(--primary-foreground, #fff)" }}
        >
          <FiPlusCircle size={16} /> Add New Event
        </button>
      </div>

      <div className="flex flex-col xl:flex-row gap-5 mb-6">
        <div className="w-full xl:w-2/3">
          <ReactCalendar onEventClick={handleEventClick} events={events} />
        </div>

        {/* Profile Card */}
        <div 
          className="w-full xl:w-1/3 rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg relative overflow-hidden"
          style={{ background: "var(--gradient)", color: "var(--primary-foreground, #fff)" }}
        >
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center text-center w-full">
            <div className="rounded-full overflow-hidden w-24 h-24 border-4 border-white/30 shadow-xl mb-3 bg-white">
              <img className="w-full h-full object-cover" src={userProfileImage} alt="User" />
            </div>
            <h1 className="text-xl font-bold">{currentUser?.name || "Loading..."}</h1>
            <p className="text-sm opacity-80">{currentUser?.designation || currentUser?.role || "Employee"}</p>

            <div className="mt-5 bg-black/10 rounded-xl px-6 py-3 border border-white/20 backdrop-blur-sm">
              <h1 className="font-bold text-3xl">{events.length}</h1>
              <h1 className="text-xs uppercase tracking-wider opacity-70 mt-1">Total Events</h1>
            </div>

            <hr className="w-full border-white/20 my-5" />

            <div className="w-full text-left">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold tracking-wide">Team</h2>
                <span className="text-xs opacity-70">{employees.length} members</span>
              </div>
              <div className="flex -space-x-3 justify-start pl-2">
                {employees.slice(0, 6).map((emp, index) => (
                  <img
                    key={index}
                    src={emp.profileImage || `https://ui-avatars.com/api/?background=fff&color=0098F1&name=${encodeURIComponent(emp.name)}`}
                    alt={emp.name} title={emp.name}
                    className="w-10 h-10 rounded-full border-2 border-white/60 shadow-sm relative hover:-translate-y-1 transition-transform object-cover bg-white"
                    style={{ zIndex: 10 - index }}
                  />
                ))}
                {employees.length > 6 && (
                  <div className="w-10 h-10 rounded-full border-2 border-white/60 bg-white flex items-center justify-center text-xs font-bold shadow-sm relative z-0" style={{ color: "var(--primary)" }}>
                    +{employees.length - 6}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border shadow-sm overflow-hidden backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
        <div className="px-6 py-5 border-b flex justify-between items-center" style={{ borderColor: "var(--glass-border)" }}>
          <h2 className="text-lg font-bold">Upcoming Events</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead style={{ background: "var(--glass-hover)" }}>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                {["Date", "Day", "Event Name", "Assigned To", "Actions"].map((h, i) => (
                  <th key={h} className={`py-4 px-6 text-[11px] font-semibold uppercase tracking-wider ${i === 4 ? "text-right w-32" : ""}`} style={{ color: "var(--glass-text-muted)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="py-10 text-center" style={{ color: "var(--glass-text-muted)" }}>Loading events...</td></tr>
              ) : events.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center" style={{ color: "var(--glass-text-muted)" }}>
                      <FiCalendar size={32} className="mb-3 opacity-20" />
                      <p className="text-sm font-medium">No events scheduled</p>
                    </div>
                  </td>
                </tr>
              ) : (
                events.map((event) => (
                  <tr key={event.id} className="transition-colors group hover:bg-[var(--glass-hover)]" style={{ borderBottom: "1px solid var(--glass-border)" }}>
                    <td className="py-4 px-6 font-semibold">{event.date}</td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold" style={{ background: "var(--glass-active)", color: "var(--primary)" }}>
                        {event.day}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-medium">{event.name}</td>
                    <td className="py-4 px-6">
                      <div className="flex -space-x-2">
                        {event.assigned_employees.length === 0 ? (
                          <span className="text-xs font-medium px-2 py-1 rounded-md" style={{ background: "var(--glass-hover)", color: "var(--glass-text-muted)" }}>All Employees</span>
                        ) : (
                          event.assigned_employees.slice(0, 4).map((emp) => (
                            <img key={emp.id} src={emp.profileImage || `https://ui-avatars.com/api/?background=0098F1&color=fff&name=${encodeURIComponent(emp.name)}`} alt={emp.name} className="w-8 h-8 rounded-full border-2 shadow-sm" style={{ borderColor: "var(--glass-bg)" }} />
                          ))
                        )}
                        {event.assigned_employees.length > 4 && (
                          <div className="w-8 h-8 rounded-full border-2 text-xs font-semibold flex items-center justify-center shadow-sm" style={{ borderColor: "var(--glass-bg)", background: "var(--glass-hover)", color: "var(--glass-text)" }}>
                            +{event.assigned_employees.length - 4}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEditModal(event.id)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--glass-active)]" style={{ color: "var(--primary)" }}>
                          <FiEdit size={15} />
                        </button>
                        <button onClick={() => { setDeleteEventId(event.id); setIsDeleteModalOpen(true); }} className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-500 hover:bg-rose-500/10 transition-colors">
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border backdrop-blur-2xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
            <div className="flex justify-between items-center px-6 py-4 border-b" style={{ borderColor: "var(--glass-border)" }}>
              <h2 className="text-lg font-bold">{editEventId ? "Edit Event" : "Add New Event"}</h2>
              <button onClick={closeModal} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[var(--glass-hover)]" style={{ color: "var(--glass-text-muted)" }}><FiX size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Event Name <span className="text-rose-500">*</span></label>
                <input type="text" name="name" value={newEvent.name} onChange={handleInputChange} className={inputCls} style={inputStyle} placeholder="e.g. Annual Meeting" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Date <span className="text-rose-500">*</span></label>
                <input type="date" name="date" value={newEvent.date} onChange={handleInputChange} className={inputCls} style={inputStyle} />
              </div>
              <div>
                <div className="flex justify-between items-end mb-1">
                  <label className="block text-xs font-semibold">Assign Employees</label>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--glass-active)", color: "var(--primary)" }}>{newEvent.employeeIds.length} selected</span>
                </div>
                <div className="border rounded-lg h-40 overflow-y-auto p-2 space-y-1 scrollbar-thin" style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}>
                  {employees.map((emp) => (
                    <label key={emp.id} className="flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors border border-transparent hover:border-[var(--glass-border)]">
                      <input type="checkbox" className="w-4 h-4 rounded accent-[var(--primary)]" checked={newEvent.employeeIds.includes(emp.id)} onChange={() => toggleEmployeeSelection(emp.id)} />
                      <div className="flex items-center gap-2 min-w-0">
                        <img src={emp.profileImage || `https://ui-avatars.com/api/?background=f1f5f9&color=0098F1&name=${encodeURIComponent(emp.name)}`} alt="" className="w-6 h-6 rounded-full" />
                        <span className="text-sm truncate font-medium">{emp.name}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 px-6 py-4 border-t" style={{ borderColor: "var(--glass-border)" }}>
              <button onClick={closeModal} className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[var(--glass-active)]" style={{ background: "var(--glass-hover)", color: "var(--glass-text)" }}>Cancel</button>
              <button onClick={handleAddEvent} className="px-6 py-2 rounded-lg text-sm font-semibold transition-all shadow-md hover:shadow-lg text-white" style={{ background: "var(--gradient)", color: "var(--primary-foreground, #fff)" }}>
                {editEventId ? "Save Changes" : "Create Event"}
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center border backdrop-blur-2xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
            <div className="w-16 h-16 rounded-full bg-rose-500/15 text-rose-500 flex items-center justify-center mx-auto mb-4"><FiTrash2 size={24} /></div>
            <h2 className="text-xl font-bold mb-2">Delete Event</h2>
            <p className="text-sm mb-6" style={{ color: "var(--glass-text-muted)" }}>Are you sure you want to delete this event? This action cannot be undone.</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[var(--glass-active)]" style={{ background: "var(--glass-hover)", color: "var(--glass-text)" }}>Cancel</button>
              <button onClick={handleDeleteEvent} className="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-sm">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;