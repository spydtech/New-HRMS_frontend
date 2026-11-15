// import React, { useState } from "react";
// import { FaPlusCircle } from "react-icons/fa";
// import { GoChevronLeft, GoChevronRight } from "react-icons/go";
// import { FiEdit, FiTrash2 } from "react-icons/fi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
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
//       ? "text-[#2A546D]"
//       : "text-[#2A546D]";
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
//         isToday ? "bg-[#2A546D] text-white rounded-full" : ""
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
//           <h2 className="font-semibold text-lg sm:text-xl md:text-2xl text-[#2A546D] mb-2 sm:mb-0">
//             {getCurrentDateString()}
//           </h2>
//           <div className="flex space-x-2 mb-2 sm:mb-0">
//             <button
//               className="text-[#2A546D] hover:text-gray-800 focus:outline-none rounded-full border border-[#2A546D] bg-transparent p-2 sm:p-3 text-sm sm:text-base"
//               onClick={goToPreviousMonth}
//             >
//               <GoChevronLeft />
//             </button>
//             <button
//               className="text-[#2A546D] hover:text-gray-800 focus:outline-none rounded-full border border-[#2A546D] bg-transparent p-2 sm:p-3 text-sm sm:text-base"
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
//     <div className="p-4 mt-4 ">
//       <h2 className="text-[#2A546D] lg:text-lg text-sm font-medium  mb-4">
//         Employee / Events
//       </h2>

//       <div className="flex flex-col lg:flex-row gap-4">
//         {/* Calendar Container */}
//         <div className="w-full lg:w-[70vw] bg-white rounded-lg p-4 lg:order-1">
//           <ReactCalendar onEventClick={handleEventClick} />
//         </div>

//         {/* Blue Container */}
//         <div className="w-full lg:w-1/2 bg-[#2A546D] rounded-lg p-4 lg:order-2 flex flex-col items-center">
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

//             <div className="grid text-sm grid-cols-2 gap-1 mt-2 sm:gap-2">
//               {[
//                 "Marketing",
//                 "Design",
//                 "Development",
//                 "Finance",
//                 "Meeting",
//                 "Conference",
//               ].map((item) => (
//                 <button
//                   key={item}
//                   className="bg-transparent border border-white text-white rounded-lg px-2 py-1 text-xs sm:text-sm"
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
//               {[...Array(4)].map((_, index) => (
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

//       <div className="w-full md:w-12/12 mx-auto bg-white  rounded-lg p-4 mt-4">
//         <h1 className="text-xl font-bold mb-4 text-[#2A546D]">Events List</h1>
//         <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2a546d] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//             <thead className="">
//               <tr className="bg-[#2a546d] text-white">
//                 <th className="p-3 border border-r-white border-[#2a546d]">
//                   Day
//                 </th>
//                 <th className="p-3 border-r border-white">Date</th>
//                 <th className="p-3  border  border-[#2a546d]">Event</th>
//                 {/* <th className="p-2 text-center">Actions</th> */}
//               </tr>
//             </thead>
//             <tbody className="text-center">
//               {events.map((event) => (
//                 <tr
//                   key={event.id}
//                   className="text-center text-black border  border-[#2a546d]"
//                 >
//                   <td className="p-3 border-r border-[#2a546d]">{event.day}</td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {event.date}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {event.name}
//                   </td>
//                   {/* <td className="py-2 px-4 border-b bg-transparent text-center border-r-0 border-[#2A546D] border-opacity-80">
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
//                   </td> */}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6 w-[60vw]">
//             <h2 className="text-2xl mb-4 text-[#2A546D]">
//               {editEventId ? "Edit Event" : "Add Event"}
//             </h2>
//             <div className="grid grid-cols-1 gap-4">
//               <div>
//                 <label className="block mb-2">Date</label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={newEvent.date}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#2A546D] border-opacity-40 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2">Event Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newEvent.name}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#2A546D] border-opacity-40 focus:outline-none"
//                 />
//               </div>
//             </div>
//             <div className="mt-4 flex justify-end">
//               <button
//                 className="bg-white border border-[#2A546D] font-semibold text-[#2A546D] px-4 py-2 rounded mr-2"
//                 onClick={closeModal}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#2A546D] text-white px-4 py-2 rounded"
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
//           <div className="bg-white rounded-lg p-6 w-[60vw]">
//             <h2 className="text-2xl mb-4 text-[#2A546D]">Delete Event</h2>
//             <p>Are you sure you want to delete this event?</p>
//             <div className="mt-4 flex justify-end">
//               <button
//                 className="bg-white border border-[#2A546D] font-semibold text-[#2A546D] px-4 py-2 rounded mr-2"
//                 onClick={closeDeleteModal}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#2A546D] text-white px-4 py-2 rounded"
//                 onClick={handleDeleteEvent}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#2A546D] p-8 rounded-lg text-center text-white">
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









// import React, { useState, useEffect, useMemo } from "react";
// import { FaPlusCircle } from "react-icons/fa";
// import { GoChevronLeft, GoChevronRight } from "react-icons/go";
// import { FiEdit, FiTrash2 } from "react-icons/fi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { toast } from "react-toastify";
// import { eventsAPI, authAPI } from "../../../services/api";

// const HR_ROLES = ["super_admin", "hr_admin", "admin"];

// /* -------------------- helpers -------------------- */
// const toDateStr = (d) => {
//   const dt = typeof d === "string" ? new Date(d) : d;
//   const y = dt.getFullYear();
//   const m = String(dt.getMonth() + 1).padStart(2, "0");
//   const day = String(dt.getDate()).padStart(2, "0");
//   return `${y}-${m}-${day}`;
// };

// const formatDateReadable = (iso) => {
//   if (!iso) return "—";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   return d.toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// };

// const formatWeekday = (iso) => {
//   if (!iso) return "—";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return "—";
//   return d.toLocaleDateString("en-GB", { weekday: "long" });
// };

// const getCurrentUser = () => {
//   try {
//     const raw =
//       localStorage.getItem("user") || localStorage.getItem("currentUser");
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// };

// /* -------------------- calendar -------------------- */
// const ReactCalendar = ({ onEventClick, events }) => {
//   const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
//   const abbreviatedDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
//   const months = [
//     "January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December",
//   ];

//   const currentDate = new Date();
//   const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
//   const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

//   const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
//   const startDay = new Date(currentYear, currentMonth, 1).getDay();

//   const eventsByDate = useMemo(() => {
//     const map = {};
//     (events || []).forEach((e) => {
//       const raw = e.event_date || e.eventDate || e.date;
//       if (!raw) return;
//       const key = String(raw).slice(0, 10);
//       map[key] = (map[key] || 0) + 1;
//     });
//     return map;
//   }, [events]);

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

//   const renderDays = () => {
//     const daysArray = [];

//     for (let i = 0; i < startDay; i++) {
//       daysArray.push(<div key={`empty-${i}`} className="day empty"></div>);
//     }

//     for (let i = 1; i <= daysInMonth; i++) {
//       const isToday =
//         i === currentDate.getDate() &&
//         currentMonth === currentDate.getMonth() &&
//         currentYear === currentDate.getFullYear();

//       const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
//       const eventCount = eventsByDate[dateStr] || 0;

//       const dayClasses = `day relative text-center text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl m-1 sm:m-2 text-[#2A546D] cursor-pointer hover:bg-blue-50 rounded-full transition ${
//         isToday ? "bg-[#2A546D] text-white hover:bg-[#2A546D]" : ""
//       }`;

//       daysArray.push(
//         <div
//           key={i}
//           className={dayClasses}
//           onClick={() => onEventClick(new Date(currentYear, currentMonth, i))}
//           title={eventCount > 0 ? `${eventCount} event(s)` : ""}
//         >
//           <span className="font-roboto font-medium">{i}</span>
//           {eventCount > 0 && (
//             <span
//               className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
//                 isToday ? "bg-white" : "bg-[#0098F1]"
//               }`}
//             />
//           )}
//         </div>
//       );
//     }

//     return daysArray;
//   };

//   return (
//     <div className="calendar-container p-2 sm:p-4">
//       <div className="max-w-full mx-auto bg-white rounded-lg overflow-hidden p-4">
//         <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
//           <h2 className="font-semibold text-lg sm:text-xl md:text-2xl text-[#2A546D] mb-2 sm:mb-0">
//             {months[currentMonth]} {currentYear}
//           </h2>
//           <div className="flex space-x-2 mb-2 sm:mb-0">
//             <button
//               className="text-[#2A546D] hover:text-gray-800 focus:outline-none rounded-full border border-[#2A546D] bg-transparent p-2 sm:p-3 text-sm sm:text-base"
//               onClick={goToPreviousMonth}
//             >
//               <GoChevronLeft />
//             </button>
//             <button
//               className="text-[#2A546D] hover:text-gray-800 focus:outline-none rounded-full border border-[#2A546D] bg-transparent p-2 sm:p-3 text-sm sm:text-base"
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

// /* -------------------- main component -------------------- */
// const Events = () => {
//   const [events, setEvents] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [editEventId, setEditEventId] = useState(null);
//   const [deleteEventId, setDeleteEventId] = useState(null);

//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     date: "",
//     description: "",
//     employeeIds: [],
//   });
//   const [employeeSearch, setEmployeeSearch] = useState("");

//   const currentUser = useMemo(() => getCurrentUser(), []);
//   const isHR = HR_ROLES.includes(currentUser?.role);

//   /* ---------- data load ---------- */
//   const reloadEvents = async () => {
//     setLoading(true);
//     try {
//       const res = await eventsAPI.getAll();
//       setEvents(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       const detail = err?.response?.data?.detail;
//       toast.error(typeof detail === "string" ? detail : "Failed to load events");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadEmployees = async () => {
//     if (!isHR) return;
//     try {
//       const res = await authAPI.getAllUsers();
//       const data = res.data;
//       const list = Array.isArray(data) ? data : data?.users || data?.items || [];
//       setEmployees(list);
//     } catch {
//       console.warn("Could not load employees for assignment picker");
//     }
//   };

//   useEffect(() => {
//     reloadEvents();
//     loadEmployees();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   /* ---------- form helpers ---------- */
//   const resetForm = () =>
//     setForm({ name: "", date: "", description: "", employeeIds: [] });

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditEventId(null);
//     setEmployeeSearch("");
//     resetForm();
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setForm((p) => ({ ...p, [name]: value }));
//   };

//   const toggleEmployee = (id) => {
//     setForm((p) => {
//       const has = p.employeeIds.includes(id);
//       return {
//         ...p,
//         employeeIds: has
//           ? p.employeeIds.filter((x) => x !== id)
//           : [...p.employeeIds, id],
//       };
//     });
//   };

//   const filteredEmployees = useMemo(() => {
//     const q = employeeSearch.trim().toLowerCase();
//     if (!q) return employees;
//     return employees.filter(
//       (e) =>
//         (e.name || "").toLowerCase().includes(q) ||
//         (e.email || "").toLowerCase().includes(q)
//     );
//   }, [employees, employeeSearch]);

//   /* ---------- calendar click ---------- */
//   const handleEventClick = (dateObj) => {
//     if (!isHR) {
//       toast.info("Only HR can create events");
//       return;
//     }
//     resetForm();
//     setEditEventId(null);
//     setForm((p) => ({ ...p, date: toDateStr(dateObj) }));
//     setIsModalOpen(true);
//   };

//   /* ---------- open add modal ---------- */
//   const handleOpenAdd = () => {
//     resetForm();
//     setEditEventId(null);
//     setIsModalOpen(true);
//   };

//   /* ---------- open edit modal ---------- */
//   const openEditModal = (event) => {
//     if (!isHR) return;
//     setEditEventId(event.id);
//     setForm({
//       name: event.name || "",
//       date: String(event.event_date || event.eventDate || "").slice(0, 10),
//       description: event.description || "",
//       employeeIds: (event.assigned_employees || []).map((u) => u.id),
//     });
//     setIsModalOpen(true);
//   };

//   /* ---------- save ---------- */
//   const handleSubmit = async (e) => {
//     e?.preventDefault();
//     if (!form.name || !form.date) {
//       toast.error("Event name and date are required");
//       return;
//     }
//     setSubmitting(true);
//     try {
//       const payload = {
//         name: form.name,
//         date: form.date,
//         description: form.description || null,
//         employeeIds: form.employeeIds,
//       };
//       if (editEventId) {
//         await eventsAPI.update(editEventId, payload);
//       } else {
//         await eventsAPI.create(payload);
//       }
//       setShowSuccessMessage(true);
//       setTimeout(() => setShowSuccessMessage(false), 3000);
//       closeModal();
//       await reloadEvents();
//     } catch (err) {
//       const detail = err?.response?.data?.detail;
//       toast.error(typeof detail === "string" ? detail : "Failed to save event");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   /* ---------- delete ---------- */
//   const openDeleteModal = (id) => {
//     if (!isHR) return;
//     setDeleteEventId(id);
//     setIsDeleteModalOpen(true);
//   };

//   const closeDeleteModal = () => {
//     setIsDeleteModalOpen(false);
//     setDeleteEventId(null);
//   };

//   const handleDeleteEvent = async () => {
//     if (!deleteEventId) return;
//     try {
//       await eventsAPI.remove(deleteEventId);
//       setShowDeleteSuccessMessage(true);
//       setTimeout(() => setShowDeleteSuccessMessage(false), 3000);
//       closeDeleteModal();
//       await reloadEvents();
//     } catch (err) {
//       const detail = err?.response?.data?.detail;
//       toast.error(typeof detail === "string" ? detail : "Failed to delete event");
//     }
//   };

//   /* ---------- stats ---------- */
//   const totalEvents = events.length;
//   const todayStr = toDateStr(new Date());
//   const upcomingEvents = events.filter(
//     (e) => String(e.event_date || "").slice(0, 10) >= todayStr
//   ).length;
//   const pastEvents = totalEvents - upcomingEvents;

//   /* ---------- render ---------- */
//   return (
//     <div className="p-4 mt-4">
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="text-[#2A546D] lg:text-lg text-sm font-medium">
//           Employee / Events
//         </h2>
//         {isHR && (
//           <button
//             className="bg-[#2A546D] text-white flex items-center rounded-lg p-2 px-4 hover:opacity-90"
//             onClick={handleOpenAdd}
//           >
//             <FaPlusCircle className="mr-2" />
//             Add Event
//           </button>
//         )}
//       </div>

//       <div className="flex flex-col lg:flex-row gap-4">
//         {/* Calendar */}
//         <div className="w-full lg:w-[70vw] bg-white rounded-lg p-4 lg:order-1">
//           <ReactCalendar onEventClick={handleEventClick} events={events} />
//         </div>

//         {/* Blue card */}
//         <div className="w-full lg:w-1/2 bg-[#2A546D] rounded-lg p-4 lg:order-2 flex flex-col items-center">
//           <div className="flex flex-col items-center justify-center">
//             <div className="rounded-full overflow-hidden w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 flex items-center justify-center">
//               <img
//                 className="rounded-full w-full h-full object-cover"
//                 src={`https://ui-avatars.com/api/?background=0098f1&color=fff&name=${encodeURIComponent(
//                   currentUser?.name || "User"
//                 )}`}
//                 alt="User"
//               />
//             </div>
//             <h1 className="text-white text-md sm:text-lg md:text-xl font-medium mb-2 text-center">
//               {currentUser?.name || "User"}
//             </h1>

//             <div className="flex flex-row gap-2 sm:gap-3 md:gap-4 text-white">
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-medium">{pastEvents}</h1>
//                 <h1>Past</h1>
//               </div>
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-medium">{upcomingEvents}</h1>
//                 <h1>Upcoming</h1>
//               </div>
//               <div className="text-center text-xs sm:text-sm md:text-base">
//                 <h1 className="font-medium">{totalEvents}</h1>
//                 <h1>All Events</h1>
//               </div>
//             </div>

//             <hr className="w-full border-white my-4" style={{ opacity: "0.5" }} />

//             <div className="grid text-sm grid-cols-2 gap-1 mt-2 sm:gap-2">
//               {[
//                 "Marketing",
//                 "Design",
//                 "Development",
//                 "Finance",
//                 "Meeting",
//                 "Conference",
//               ].map((item) => (
//                 <button
//                   key={item}
//                   className="bg-transparent border border-white text-white rounded-lg px-2 py-1 text-xs sm:text-sm"
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Events list */}
//       <div className="w-full mx-auto bg-white rounded-lg p-4 mt-4">
//         <h1 className="text-xl font-bold mb-4 text-[#2A546D]">
//           {isHR ? "All Events" : "My Events"}
//         </h1>
//         <div className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead>
//               <tr className="bg-[#2a546d] text-white">
//                 <th className="p-3 border border-r-white border-[#2a546d]">Day</th>
//                 <th className="p-3 border-r border-white">Date</th>
//                 <th className="p-3 border-r border-white">Event</th>
//                 <th className="p-3 border-r border-white">Description</th>
//                 {isHR && <th className="p-3 border-r border-white">Assigned To</th>}
//                 {isHR && <th className="p-3 border border-[#2a546d]">Actions</th>}
//               </tr>
//             </thead>
//             <tbody className="text-center">
//               {loading ? (
//                 <tr>
//                   <td colSpan={isHR ? 6 : 4} className="p-6 text-gray-500">
//                     Loading events...
//                   </td>
//                 </tr>
//               ) : events.length === 0 ? (
//                 <tr>
//                   <td colSpan={isHR ? 6 : 4} className="p-6 text-gray-500">
//                     {isHR
//                       ? "No events yet. Click 'Add Event' to create one."
//                       : "No events assigned to you yet."}
//                   </td>
//                 </tr>
//               ) : (
//                 events.map((event) => {
//                   const iso = String(event.event_date || "").slice(0, 10);
//                   const assigned = event.assigned_employees || [];
//                   return (
//                     <tr
//                       key={event.id}
//                       className="text-center text-black border border-[#2a546d]"
//                     >
//                       <td className="p-3 border-r border-[#2a546d]">
//                         {formatWeekday(iso)}
//                       </td>
//                       <td className="p-3 border-r border-[#2a546d]">
//                         {formatDateReadable(iso)}
//                       </td>
//                       <td className="p-3 border-r border-[#2a546d]">{event.name}</td>
//                       <td className="p-3 border-r border-[#2a546d]">
//                         {event.description || "—"}
//                       </td>
//                       {isHR && (
//                         <td className="p-3 border-r border-[#2a546d]">
//                           {assigned.length === 0 ? (
//                             <span className="text-gray-400">—</span>
//                           ) : (
//                             <span>
//                               {assigned
//                                 .slice(0, 2)
//                                 .map((u) => u.name)
//                                 .join(", ")}
//                               {assigned.length > 2 &&
//                                 ` +${assigned.length - 2} more`}
//                             </span>
//                           )}
//                         </td>
//                       )}
//                       {isHR && (
//                         <td className="p-3 border-r border-[#2a546d]">
//                           <div className="flex justify-center items-center space-x-2">
//                             <button
//                               className="text-blue-500 flex items-center"
//                               onClick={() => openEditModal(event)}
//                             >
//                               <FiEdit className="bg-[#2A8F4C] text-white rounded-md size-6 p-1" />
//                             </button>
//                             <button
//                               className="flex items-center justify-center"
//                               onClick={() => openDeleteModal(event.id)}
//                             >
//                               <FiTrash2 className="bg-[#FF3636] text-white flex items-center size-6 p-1 rounded-md" />
//                             </button>
//                           </div>
//                         </td>
//                       )}
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Add / Edit modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6 w-[90vw] md:w-[70vw] lg:w-[60vw] max-h-[90vh] overflow-y-auto">
//             <h2 className="text-2xl mb-4 text-[#2A546D]">
//               {editEventId ? "Edit Event" : "Add Event"}
//             </h2>

//             <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
//               <div>
//                 <label className="block mb-2 font-semibold">Date *</label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={form.date}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#2A546D] border-opacity-40 focus:outline-none rounded"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 font-semibold">Event Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={form.name}
//                   onChange={handleInputChange}
//                   className="border p-2 w-full border-[#2A546D] border-opacity-40 focus:outline-none rounded"
//                   placeholder="e.g. Team Meeting"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 font-semibold">Description</label>
//                 <textarea
//                   name="description"
//                   value={form.description}
//                   onChange={handleInputChange}
//                   rows={2}
//                   className="border p-2 w-full border-[#2A546D] border-opacity-40 focus:outline-none rounded"
//                   placeholder="Optional"
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 font-semibold">
//                   Assign to Employees
//                   <span className="text-sm text-gray-500 ml-2">
//                     ({form.employeeIds.length} selected)
//                   </span>
//                 </label>
//                 <input
//                   type="text"
//                   value={employeeSearch}
//                   onChange={(e) => setEmployeeSearch(e.target.value)}
//                   placeholder="Search by name or email..."
//                   className="border p-2 w-full border-[#2A546D] border-opacity-40 focus:outline-none rounded mb-2"
//                 />
//                 <div className="max-h-52 overflow-y-auto border rounded p-2">
//                   {filteredEmployees.length === 0 ? (
//                     <div className="text-gray-500 text-sm p-2">
//                       No employees found.
//                     </div>
//                   ) : (
//                     filteredEmployees.map((emp) => (
//                       <label
//                         key={emp.id}
//                         className="flex items-center gap-2 p-1 hover:bg-gray-50 rounded cursor-pointer"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={form.employeeIds.includes(emp.id)}
//                           onChange={() => toggleEmployee(emp.id)}
//                         />
//                         <img
//                           src={`https://ui-avatars.com/api/?background=0098f1&color=fff&name=${encodeURIComponent(
//                             emp.name || "User"
//                           )}`}
//                           alt=""
//                           className="w-6 h-6 rounded-full"
//                         />
//                         <span className="text-sm">
//                           {emp.name}{" "}
//                           <span className="text-gray-500">({emp.email})</span>
//                         </span>
//                       </label>
//                     ))
//                   )}
//                 </div>
//               </div>

//               <div className="mt-2 flex justify-end">
//                 <button
//                   type="button"
//                   className="bg-white border border-[#2A546D] font-semibold text-[#2A546D] px-4 py-2 rounded mr-2"
//                   onClick={closeModal}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className={`text-white px-4 py-2 rounded ${
//                     submitting
//                       ? "bg-gray-400 cursor-not-allowed"
//                       : "bg-[#2A546D]"
//                   }`}
//                 >
//                   {submitting ? "Saving..." : editEventId ? "Update" : "Add"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Delete modal */}
//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6 w-[90vw] md:w-[60vw] lg:w-[40vw]">
//             <h2 className="text-2xl mb-4 text-[#2A546D]">Delete Event</h2>
//             <p>Are you sure you want to delete this event?</p>
//             <div className="mt-4 flex justify-end">
//               <button
//                 className="bg-white border border-[#2A546D] font-semibold text-[#2A546D] px-4 py-2 rounded mr-2"
//                 onClick={closeDeleteModal}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#2A546D] text-white px-4 py-2 rounded"
//                 onClick={handleDeleteEvent}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success toasts */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#2A546D] p-8 rounded-lg text-center text-white">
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







import React, { useState, useEffect, useMemo } from "react";
import {
  FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiCalendar,
  FiSearch, FiChevronLeft, FiChevronRight, FiAlertCircle,
  FiCheckCircle, FiInbox, FiChevronDown, FiUsers, FiClock,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { eventsAPI, authAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

const HR_ROLES = ["super_admin", "hr_admin", "admin"];

/* -------------------- helpers -------------------- */
const toDateStr = (d) => {
  const dt = typeof d === "string" ? new Date(d) : d;
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const day = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const formatDateReadable = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatWeekday = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", { weekday: "long" });
};

const getCurrentUser = () => {
  try {
    const raw =
      localStorage.getItem("user") || localStorage.getItem("currentUser");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const cardShadow =
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05)]";

/* =================================================
   MINI CALENDAR — compact sidebar picker
   ================================================= */
const MiniCalendar = ({
  events,
  selectedDate,
  onSelectDate,
  onClearDate,
}) => {
  const today = new Date();
  const todayStr = toDateStr(today);

  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const startDay = new Date(viewYear, viewMonth, 1).getDay();

  const eventsByDate = useMemo(() => {
    const map = {};
    (events || []).forEach((e) => {
      const raw = e.event_date || e.eventDate || e.date;
      if (!raw) return;
      const key = String(raw).slice(0, 10);
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  }, [events]);

  const goPrev = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else setViewMonth(viewMonth - 1);
  };
  const goNext = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else setViewMonth(viewMonth + 1);
  };
  const goToday = () => {
    setViewMonth(today.getMonth());
    setViewYear(today.getFullYear());
    onClearDate?.();
  };

  const monthName = new Date(viewYear, viewMonth).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const cells = [];
  for (let i = 0; i < startDay; i++) {
    cells.push(<div key={`e${i}`} />);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
    const isToday = dateStr === todayStr;
    const isSelected = selectedDate === dateStr;
    const hasEvents = (eventsByDate[dateStr] || 0) > 0;

    cells.push(
      <button
        key={i}
        onClick={() => {
          if (isSelected) onClearDate?.();
          else onSelectDate?.(dateStr);
        }}
        className={`relative aspect-square rounded-lg text-[11px] font-bold flex items-center justify-center transition-all
                    ${
                      isSelected
                        ? "bg-primary text-primary-foreground shadow-sm shadow-primary/40"
                        : isToday
                        ? "bg-primary-soft text-primary border border-primary-border"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
      >
        <span className="tabular-nums">{i}</span>
        {hasEvents && (
          <span
            className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
              isSelected ? "bg-white" : "bg-primary"
            }`}
          />
        )}
      </button>
    );
  }

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 ${cardShadow} p-4`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[13px] font-black text-slate-900 tracking-tight">
          {monthName}
        </h3>
        <div className="flex items-center gap-0.5">
          <button
            onClick={goPrev}
            className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary-soft transition-colors"
          >
            <FiChevronLeft size={13} />
          </button>
          <button
            onClick={goNext}
            className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary-soft transition-colors"
          >
            <FiChevronRight size={13} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div
            key={i}
            className="text-center text-[9px] font-black uppercase tracking-wider text-slate-400 py-1"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">{cells}</div>

      <button
        onClick={goToday}
        className="mt-3 w-full h-8 rounded-lg text-[11px] font-bold text-primary bg-primary-soft border border-primary-border hover:bg-primary-soft/70 transition-colors"
      >
        Today
      </button>
    </div>
  );
};

/* =================================================
   EVENT ROW — compact Notion-style
   ================================================= */
const EventRow = ({ event, isHR, isPast, onEdit, onDelete }) => {
  const iso = String(event.event_date || "").slice(0, 10);
  const assigned = event.assigned_employees || [];

  return (
    <div
      className={`group flex items-start gap-3 px-4 py-3 rounded-xl transition-all duration-150 cursor-default
                  ${
                    isPast
                      ? "opacity-60 hover:opacity-80 hover:bg-slate-50"
                      : "hover:bg-slate-50 hover:shadow-sm"
                  }`}
    >
      {/* Left accent bar */}
      <div
        className={`w-1 self-stretch rounded-full flex-shrink-0 ${
          isPast ? "bg-slate-200" : "bg-primary"
        }`}
      />

      {/* Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p
            className={`text-[13.5px] font-bold leading-tight truncate ${
              isPast ? "text-slate-500" : "text-slate-900"
            }`}
          >
            {event.name}
          </p>
          {!isPast && iso === toDateStr(new Date()) && (
            <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-primary bg-primary-soft border border-primary-border px-1.5 py-0.5 rounded">
              <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
              Today
            </span>
          )}
        </div>

        {event.description && (
          <p className="text-[12px] text-slate-500 mt-0.5 line-clamp-1">
            {event.description}
          </p>
        )}

        {isHR && assigned.length > 0 && (
          <div className="flex items-center gap-1.5 mt-1.5">
            <FiUsers size={10} className="text-slate-400 flex-shrink-0" />
            <p className="text-[11px] font-semibold text-slate-500 truncate">
              {assigned.slice(0, 3).map((u) => u.name).join(", ")}
              {assigned.length > 3 && ` +${assigned.length - 3}`}
            </p>
          </div>
        )}
      </div>

      {/* Actions — appear on hover */}
      {isHR && (
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button
            onClick={() => onEdit(event)}
            className="w-7 h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-primary hover:bg-white transition-colors"
            title="Edit"
          >
            <FiEdit2 size={12} />
          </button>
          <button
            onClick={() => onDelete(event.id)}
            className="w-7 h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            title="Delete"
          >
            <FiTrash2 size={12} />
          </button>
        </div>
      )}
    </div>
  );
};

/* =================================================
   AGENDA GROUP — collapsible section
   ================================================= */
const AgendaGroup = ({ title, subtitle, events, isHR, onEdit, onDelete, isPast, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);

  if (events.length === 0) return null;

  return (
    <div className="mb-5">
      {/* Group header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 mb-2 px-1 hover:opacity-80 transition-opacity"
      >
        <FiChevronDown
          size={12}
          className={`text-slate-400 transition-transform duration-200 ${
            open ? "" : "-rotate-90"
          }`}
        />
        <p
          className={`text-[11px] font-black uppercase tracking-[0.12em] ${
            isPast ? "text-slate-400" : "text-slate-700"
          }`}
        >
          {title}
        </p>
        <p className="text-[11px] font-semibold text-slate-400">·</p>
        <p className="text-[11px] font-semibold text-slate-400">{subtitle}</p>
        <span
          className={`ml-2 text-[9px] font-black rounded-full px-1.5 min-w-[18px] h-[18px] flex items-center justify-center tabular-nums ${
            isPast
              ? "bg-slate-100 text-slate-500"
              : "bg-primary text-primary-foreground"
          }`}
        >
          {events.length}
        </span>
      </button>

      {/* Group body */}
      {open && (
        <div className="bg-white rounded-xl border border-slate-200/70 overflow-hidden">
          {events.map((event, i) => (
            <div
              key={event.id}
              className={i > 0 ? "border-t border-slate-100" : ""}
            >
              <EventRow
                event={event}
                isHR={isHR}
                isPast={isPast}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* =================================================
   MAIN COMPONENT
   ================================================= */
const Events = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarFor = (name) => {
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
      name || "User"
    )}`;
  };

  const [events, setEvents] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editEventId, setEditEventId] = useState(null);
  const [deleteEventId, setDeleteEventId] = useState(null);

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessageText, setSuccessMessageText] = useState("");
  const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] = useState(false);

  const [form, setForm] = useState({
    name: "",
    date: "",
    description: "",
    employeeIds: [],
  });
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const currentUser = useMemo(() => getCurrentUser(), []);
  const isHR = HR_ROLES.includes(currentUser?.role);

  /* ---------- data load ---------- */
  const reloadEvents = async () => {
    setLoading(true);
    try {
      const res = await eventsAPI.getAll();
      setEvents(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const loadEmployees = async () => {
    if (!isHR) return;
    try {
      const res = await authAPI.getAllUsers();
      const data = res.data;
      const list = Array.isArray(data) ? data : data?.users || data?.items || [];
      setEmployees(list);
    } catch {
      console.warn("Could not load employees for assignment picker");
    }
  };

  useEffect(() => {
    reloadEvents();
    loadEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- form helpers ---------- */
  const resetForm = () =>
    setForm({ name: "", date: "", description: "", employeeIds: [] });

  const closeModal = () => {
    setIsModalOpen(false);
    setEditEventId(null);
    setEmployeeSearch("");
    resetForm();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const toggleEmployee = (id) => {
    setForm((p) => {
      const has = p.employeeIds.includes(id);
      return {
        ...p,
        employeeIds: has
          ? p.employeeIds.filter((x) => x !== id)
          : [...p.employeeIds, id],
      };
    });
  };

  const filteredEmployees = useMemo(() => {
    const q = employeeSearch.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter(
      (e) =>
        (e.name || "").toLowerCase().includes(q) ||
        (e.email || "").toLowerCase().includes(q)
    );
  }, [employees, employeeSearch]);

  /* ---------- open modal ---------- */
  const handleOpenAdd = () => {
    resetForm();
    setEditEventId(null);
    if (selectedDate) setForm((p) => ({ ...p, date: selectedDate }));
    setIsModalOpen(true);
  };

  const openEditModal = (event) => {
    if (!isHR) return;
    setEditEventId(event.id);
    setForm({
      name: event.name || "",
      date: String(event.event_date || event.eventDate || "").slice(0, 10),
      description: event.description || "",
      employeeIds: (event.assigned_employees || []).map((u) => u.id),
    });
    setIsModalOpen(true);
  };

  /* ---------- save ---------- */
  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!form.name || !form.date) {
      toast.error("Event name and date are required");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        name: form.name,
        date: form.date,
        description: form.description || null,
        employeeIds: form.employeeIds,
      };
      if (editEventId) {
        await eventsAPI.update(editEventId, payload);
        setSuccessMessageText("Event updated successfully!");
      } else {
        await eventsAPI.create(payload);
        setSuccessMessageText("Event created successfully!");
      }
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 2500);
      closeModal();
      await reloadEvents();
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Failed to save event");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- delete ---------- */
  const openDeleteModal = (id) => {
    if (!isHR) return;
    setDeleteEventId(id);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteEventId(null);
  };

  const handleDeleteEvent = async () => {
    if (!deleteEventId) return;
    try {
      await eventsAPI.remove(deleteEventId);
      setShowDeleteSuccessMessage(true);
      setTimeout(() => setShowDeleteSuccessMessage(false), 2500);
      closeDeleteModal();
      await reloadEvents();
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Failed to delete event");
    }
  };

  /* ---------- derived groups ---------- */
  const todayStr = toDateStr(new Date());
  const upcomingEvents = events.filter(
    (e) => String(e.event_date || "").slice(0, 10) >= todayStr
  ).length;
  const pastEvents = events.length - upcomingEvents;

  // Group events for agenda
  const groups = useMemo(() => {
    const tomorrowD = new Date();
    tomorrowD.setDate(tomorrowD.getDate() + 1);
    const tomorrowStr = toDateStr(tomorrowD);

    // endOfWeek = today + days to Sunday
    const dow = new Date().getDay();
    const daysToSunday = dow === 0 ? 0 : 7 - dow;
    const endOfWeek = new Date();
    endOfWeek.setDate(endOfWeek.getDate() + daysToSunday);
    const endOfWeekStr = toDateStr(endOfWeek);

    const buckets = {
      today: [],
      tomorrow: [],
      thisWeek: [],
      later: [],
      past: [],
    };

    events.forEach((e) => {
      const iso = String(e.event_date || "").slice(0, 10);
      if (!iso) return;
      if (iso < todayStr) buckets.past.push(e);
      else if (iso === todayStr) buckets.today.push(e);
      else if (iso === tomorrowStr) buckets.tomorrow.push(e);
      else if (iso <= endOfWeekStr) buckets.thisWeek.push(e);
      else buckets.later.push(e);
    });

    const sortAsc = (a, b) =>
      String(a.event_date || "").slice(0, 10).localeCompare(
        String(b.event_date || "").slice(0, 10)
      );
    const sortDesc = (a, b) => sortAsc(b, a);

    buckets.today.sort(sortAsc);
    buckets.tomorrow.sort(sortAsc);
    buckets.thisWeek.sort(sortAsc);
    buckets.later.sort(sortAsc);
    buckets.past.sort(sortDesc);

    return buckets;
  }, [events, todayStr]);

  // If a date is selected, filter all buckets to that date
  const visibleGroups = useMemo(() => {
    if (!selectedDate) return groups;
    const filter = (list) =>
      list.filter(
        (e) => String(e.event_date || "").slice(0, 10) === selectedDate
      );
    return {
      today: filter(groups.today),
      tomorrow: filter(groups.tomorrow),
      thisWeek: filter(groups.thisWeek),
      later: filter(groups.later),
      past: filter(groups.past),
    };
  }, [groups, selectedDate]);

  const totalVisible =
    visibleGroups.today.length +
    visibleGroups.tomorrow.length +
    visibleGroups.thisWeek.length +
    visibleGroups.later.length +
    visibleGroups.past.length;

  /* ---------- render ---------- */
  return (
    <div className="min-h-screen p-4 mt-4 pb-24 relative">

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[340px] -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 260px at 20% 0%, rgba(var(--primary-rgb), 0.06), transparent 70%),
                       radial-gradient(ellipse 700px 220px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.04), transparent 70%)`,
        }}
      />

      {/* ─── Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Events
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            {isHR ? "Events" : "My Schedule"}
          </h1>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-[12px] text-slate-500">
              <span className="font-black text-emerald-600 tabular-nums">{upcomingEvents}</span> upcoming
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="text-[12px] text-slate-500">
              <span className="font-black text-slate-700 tabular-nums">{pastEvents}</span> past
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="text-[12px] text-slate-500">
              <span className="font-black text-slate-700 tabular-nums">{events.length}</span> total
            </span>
          </div>
        </div>

        {isHR && (
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground
                       font-bold text-[13px] shadow-lg shadow-primary/25
                       hover:bg-primary-hover active:scale-[0.97]
                       transition-all duration-200"
          >
            <FiPlus size={15} /> New Event
          </button>
        )}
      </div>

      {/* ─── Layout ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5">

        {/* Left sidebar — sticky */}
        <div className="lg:sticky lg:top-4 lg:self-start space-y-4">
          <MiniCalendar
            events={events}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onClearDate={() => setSelectedDate("")}
          />

          {/* Selected date banner */}
          {selectedDate && (
            <div className="bg-primary-soft border border-primary-border rounded-xl p-3 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-primary">
                  Filtered to
                </p>
                <p className="text-[12px] font-bold text-slate-800 mt-0.5">
                  {formatWeekday(selectedDate)}, {formatDateReadable(selectedDate)}
                </p>
              </div>
              <button
                onClick={() => setSelectedDate("")}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-primary hover:bg-white transition-colors"
                title="Clear filter"
              >
                <FiX size={13} />
              </button>
            </div>
          )}

          {/* Quick stats */}
          <div className={`bg-white rounded-2xl border border-slate-200 ${cardShadow} p-4 space-y-3`}>
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
              Overview
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <FiClock size={12} className="text-emerald-600" />
                </div>
                <span className="text-[12px] font-semibold text-slate-600">Upcoming</span>
              </div>
              <span className="text-[15px] font-black text-slate-900 tabular-nums">
                {upcomingEvents}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                  <FiCalendar size={12} className="text-slate-500" />
                </div>
                <span className="text-[12px] font-semibold text-slate-600">Past</span>
              </div>
              <span className="text-[15px] font-black text-slate-900 tabular-nums">
                {pastEvents}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-slate-500">Total</span>
              <span className="text-[15px] font-black text-primary tabular-nums">
                {events.length}
              </span>
            </div>
          </div>
        </div>

        {/* Right — agenda */}
        <div className="min-w-0">
          {loading ? (
            <div className={`bg-white rounded-2xl border border-slate-200 ${cardShadow} py-20 flex flex-col items-center justify-center`}>
              <div className="w-8 h-8 border-[3px] border-slate-200 border-t-primary rounded-full animate-spin mb-3" />
              <p className="text-sm font-medium text-slate-500">Loading events...</p>
            </div>
          ) : totalVisible === 0 ? (
            <div className={`bg-white rounded-2xl border border-slate-200 ${cardShadow} py-20 px-6 text-center`}>
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
                <FiInbox size={26} className="text-slate-400" />
              </div>
              <h3 className="text-slate-800 font-bold text-base mb-1">
                {selectedDate ? "No events on this date" : "No events yet"}
              </h3>
              <p className="text-slate-500 text-sm mb-4 max-w-sm mx-auto">
                {selectedDate
                  ? "Try a different date or clear the filter."
                  : isHR
                  ? "Create your first event to get started."
                  : "No events have been assigned to you yet."}
              </p>
              {isHR && !selectedDate && (
                <button
                  onClick={handleOpenAdd}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-[13px] font-bold shadow-sm shadow-primary/30 hover:bg-primary-hover transition-colors"
                >
                  <FiPlus size={14} /> Create Event
                </button>
              )}
            </div>
          ) : (
            <div>
              <AgendaGroup
                title="Today"
                subtitle={formatWeekday(todayStr) + ", " + formatDateReadable(todayStr)}
                events={visibleGroups.today}
                isHR={isHR}
                isPast={false}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
              <AgendaGroup
                title="Tomorrow"
                subtitle={(() => {
                  const t = new Date();
                  t.setDate(t.getDate() + 1);
                  const iso = toDateStr(t);
                  return formatWeekday(iso) + ", " + formatDateReadable(iso);
                })()}
                events={visibleGroups.tomorrow}
                isHR={isHR}
                isPast={false}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
              <AgendaGroup
                title="This Week"
                subtitle="Later this week"
                events={visibleGroups.thisWeek}
                isHR={isHR}
                isPast={false}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
              <AgendaGroup
                title="Upcoming"
                subtitle="Beyond this week"
                events={visibleGroups.later}
                isHR={isHR}
                isPast={false}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
              <AgendaGroup
                title="Past"
                subtitle="Completed"
                events={visibleGroups.past}
                isHR={isHR}
                isPast={true}
                defaultOpen={false}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
            </div>
          )}
        </div>
      </div>

      {/* ─── Floating action button (mobile) ─── */}
      {isHR && (
        <button
          onClick={handleOpenAdd}
          className="lg:hidden fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full
                     bg-primary text-primary-foreground shadow-2xl shadow-primary/40
                     flex items-center justify-center
                     active:scale-95 transition-all"
          aria-label="Create event"
        >
          <FiPlus size={22} />
        </button>
      )}

      {/* ═══════════════════════════════════════════════════
          Add / Edit Modal
          ═══════════════════════════════════════════════════ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full md:max-w-lg rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in slide-in-from-bottom md:zoom-in-95 duration-200">

            {/* Drag handle (mobile) */}
            <div className="md:hidden flex justify-center pt-2 pb-1">
              <div className="w-10 h-1 rounded-full bg-slate-300" />
            </div>

            <div className="flex justify-between items-center px-5 pt-3 md:pt-5 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-[17px] font-black text-slate-900 tracking-tight">
                  {editEventId ? "Edit Event" : "New Event"}
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {editEventId
                    ? "Update event details."
                    : "Add a new event to the calendar."}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <FiX size={17} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">

              {/* Date */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">
                  Date <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleInputChange}
                  required
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
                             focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
                             transition-all"
                />
              </div>

              {/* Name */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">
                  Event Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Team Meeting"
                  required
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
                             placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
                             focus:ring-2 focus:ring-primary-ring transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleInputChange}
                  rows={2}
                  placeholder="Optional"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
                             placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
                             focus:ring-2 focus:ring-primary-ring transition-all resize-none"
                />
              </div>

              {/* Employee assignment */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    Assign to
                  </label>
                  {form.employeeIds.length > 0 && (
                    <span className="text-[10px] font-black text-primary bg-primary-soft border border-primary-border px-1.5 py-0.5 rounded">
                      {form.employeeIds.length} selected
                    </span>
                  )}
                </div>

                <div className="relative mb-2">
                  <FiSearch
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    size={13}
                  />
                  <input
                    type="text"
                    value={employeeSearch}
                    onChange={(e) => setEmployeeSearch(e.target.value)}
                    placeholder="Search employees..."
                    className="w-full h-10 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
                               placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
                               focus:ring-2 focus:ring-primary-ring transition-all"
                  />
                </div>

                <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-xl p-1">
                  {filteredEmployees.length === 0 ? (
                    <div className="text-slate-500 text-[12px] p-3 text-center">
                      No employees found.
                    </div>
                  ) : (
                    filteredEmployees.map((emp) => {
                      const selected = form.employeeIds.includes(emp.id);
                      return (
                        <label
                          key={emp.id}
                          className={`flex items-center gap-2.5 p-2 rounded-lg cursor-pointer transition-colors ${
                            selected
                              ? "bg-primary-soft"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => toggleEmployee(emp.id)}
                            className="w-4 h-4 accent-[var(--primary)] rounded cursor-pointer"
                          />
                          <img
                            src={avatarFor(emp.name)}
                            alt=""
                            className="w-6 h-6 rounded-full border border-white shadow-sm"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-[12px] font-bold text-slate-800 truncate">
                              {emp.name}
                            </p>
                            <p className="text-[10px] text-slate-500 truncate">
                              {emp.email}
                            </p>
                          </div>
                        </label>
                      );
                    })
                  )}
                </div>
              </div>
            </form>

            <div className="px-5 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600
                           hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-[13px] font-bold
                           hover:bg-primary-hover shadow-sm shadow-primary/30
                           disabled:opacity-60 disabled:cursor-not-allowed
                           transition-all duration-200 active:scale-[0.97]
                           flex items-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FiCheck size={13} /> {editEventId ? "Update" : "Create"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="pt-8 pb-4 px-6 text-center">
              <div className="w-16 h-16 rounded-full bg-rose-50 border-4 border-rose-100 flex items-center justify-center mx-auto mb-4">
                <FiAlertCircle size={32} className="text-rose-500" />
              </div>
              <h2 className="text-lg font-black text-slate-900 mb-1">
                Delete Event?
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                This action cannot be undone.
              </p>
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-2">
              <button
                onClick={closeDeleteModal}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteEvent}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-bold hover:bg-rose-700 shadow-sm shadow-rose-500/30 transition-all active:scale-[0.97] flex items-center justify-center gap-1.5"
              >
                <FiTrash2 size={14} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success modal */}
      {showSuccessMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-center">
            <div className="pt-8 pb-6 px-6">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle size={32} className="text-emerald-500" />
              </div>
              <h2 className="text-lg font-black text-slate-900 mb-1">Success</h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                {successMessageText}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Delete success modal */}
      {showDeleteSuccessMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-center">
            <div className="pt-8 pb-6 px-6">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto mb-4">
                <FiTrash2 size={28} className="text-emerald-500" />
              </div>
              <h2 className="text-lg font-black text-slate-900 mb-1">Deleted</h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Event deleted successfully.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;