// /* eslint-disable react/prop-types */
// import { useRef, useState } from "react";
// import importantprofilepic from "../../../assets/hr/employee/profile/profile.jpg";
// import { GoArrowUpRight } from "react-icons/go";
// import { FaCalendarAlt } from "react-icons/fa";
// import { FaCircleChevronLeft } from "react-icons/fa6";
// import { FaCircleChevronRight } from "react-icons/fa6";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// function EmployeDashboard({ onViewProfile, onLeave, onHoliday }) {
//   const projects = [
//     {
//       deadline: "22 aug 2024",
//       title: "HRMS",
//       description:
//         "Need to add the design and development and testing updates of the project",
//       totalTasks: 20,
//       profilePics: [
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//       ], // Replace with actual images
//     },
//     {
//       deadline: "22 aug 2024",
//       title: "HRMS",
//       description:
//         "Need to add the design and development and testing updates of the project",
//       totalTasks: 20,
//       profilePics: [
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//       ], // Replace with actual images
//     },
//     {
//       deadline: "22 aug 2024",
//       title: "HRMS",
//       description:
//         "Need to add the design and development and testing updates of the project",
//       totalTasks: 20,
//       profilePics: [
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//       ], // Replace with actual images
//     },
//     {
//       deadline: "22 aug 2024",
//       title: "HRMS",
//       description:
//         "Need to add the design and development and testing updates of the project",
//       totalTasks: 20,
//       profilePics: [
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//       ],
//     },
//     {
//       deadline: "22 aug 2024",
//       title: "HRMS",
//       description:
//         "Need to add the design and development and testing updates of the project",
//       totalTasks: 20,
//       profilePics: [
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//       ],
//     },
//     {
//       deadline: "22 aug 2024",
//       title: "HRMS",
//       description:
//         "Need to add the design and development and testing updates of the project",
//       totalTasks: 20,
//       profilePics: [
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//       ],
//     },
//     // Add more projects here
//   ];
//   const containerRef = useRef(null);
//   const auth = useSelector((state) => state.auth);
//   const [activeTab, setActiveTab] = useState("notification");
//   const handleScrollLeft = () => {
//     if (containerRef.current) {
//       containerRef.current.scrollBy({ left: -600, behavior: "smooth" }); // Increased scroll
//     }
//   };

//   const handleScrollRight = () => {
//     if (containerRef.current) {
//       containerRef.current.scrollBy({ left: 600, behavior: "smooth" }); // Increased scroll
//     }
//   };
//   const content = (
//     <div className="mt-4">
//       {Array(4)
//         .fill()
//         .map((_, index) => (
//           <div key={index} className="flex items-center mb-3">
//             <img
//               src={importantprofilepic} // Replace with your image source
//               alt="User Avatar"
//               className="rounded-full h-[40px] w-[40px]"
//             />
//             <div className="ml-3 text-black">
//               <p className="font-medium">Your Leave Request Has Been</p>
//               <span className="text-muted-foreground dark:text-muted text-[12px]">
//                 10:30 21 Aug 2024
//               </span>
//             </div>
//           </div>
//         ))}
//       <span className="block border-b-2 border-[#2A546D] mb-3"></span>
//     </div>
//   );

//   return (
//     <div className="p-4 mt-4">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Dashboard
//           </span>
//         </div>
//       </div>
//       <div className="pt-4 lg:grid-cols-3 grid  gap-4">
//         <div className="flex flex-col items-center bg-[#2a546d] h-[310px]  justify-center p-6 md:p-8   rounded-lg shadow-lg text-center">
//           <div className="flex items-center justify-center mb-4">
//             <img
//               src={importantprofilepic}
//               className="rounded-full h-[70px] w-[70px]   shadow-md"
//               alt="Profile"
//             />
//           </div>
//           <h1 className="text-lg  lg:text-xl font-bold text-white">
//             Welcome Back,{" "}
//             {auth.employee
//               ? auth.employee.firstName + " " + auth.employee.lastName
//               : "user"}
//           </h1>
//           <p className="text-white mt-2 text-sm sm:text-base  lg:text-lg px-2 ">
//             You have 4 meetings today
//           </p>
//           <button
//             onClick={onViewProfile}
//             className="bg-white text-black w-auto  px-10 py-2   rounded-[5px] mt-6"
//           >
//             View Profile
//           </button>
//         </div>

//         <div className="bg-white w-full h-auto lg:h-[310px] rounded-lg p-4  shadow-md">
//           <h1 className="text-[#2A546D] text-[16px] md:text-[18px] font-bold text-center">
//             Attendance & Leaves
//           </h1>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2">
//             <div className=" rounded-lg  h-[70px]  text-center flex items-center justify-center p-2">
//               <h2 className="text-[#1B888F] text-[16px] md:text-[18px] font-semibold">
//                 <span className="block">5.5</span>
//                 <span className="text-nowrap font-normal text-[12px] md:text-[14px]">
//                   Leaves Taken
//                 </span>
//               </h2>
//             </div>
//             <div className=" rounded-lg h-[70px]  text-center flex items-center justify-center p-2">
//               <h2 className="text-[#FF0099] text-[16px] md:text-[18px] font-semibold">
//                 <span className="block">12</span>
//                 <span className="text-nowrap font-normal text-[12px] md:text-[14px]">
//                   Remaining
//                 </span>
//               </h2>
//             </div>
//             <div className=" rounded-lg h-[70px]  text-center flex items-center justify-center p-2">
//               <h2 className="text-[#2A8F4C] text-[16px] md:text-[18px] font-semibold">
//                 <span className="block">5.5</span>
//                 <span className="text-nowrap font-normal text-[12px] md:text-[14px]">
//                   Leaves Taken
//                 </span>
//               </h2>
//             </div>
//             <div className=" rounded-lg h-[70px]  text-center flex items-center justify-center p-2">
//               <h2 className="text-[#9747FF] text-[16px] md:text-[18px] font-semibold">
//                 <span className="block">5.5</span>
//                 <span className="text-nowrap font-normal text-[12px] md:text-[14px]">
//                   Leaves Taken
//                 </span>
//               </h2>
//             </div>
//             <div className=" rounded-lg h-[70px]  text-center flex items-center justify-center p-2">
//               <h2 className="text-[#0098F1] text-[16px] md:text-[18px] font-semibold">
//                 <span className="block">12</span>
//                 <span className="text-nowrap font-normal text-[12px] md:text-[14px]">
//                   Remaining
//                 </span>
//               </h2>
//             </div>
//             <div className=" rounded-lg h-[70px]  text-center flex items-center justify-center p-2">
//               <h2 className="text-[#F20B0B] text-[16px] md:text-[18px] font-semibold">
//                 <span className="block">5.5</span>
//                 <span className="text-nowrap font-normal text-[12px] md:text-[14px]">
//                   Leaves Taken
//                 </span>
//               </h2>
//             </div>
//           </div>
//           <Link onClick={onLeave}>
//             <p className="text-black text-[16px] md:text-[18px] font-semibold flex items-center  justify-center">
//               Apply Leave
//               <GoArrowUpRight className="text-black ml-2 text-[16px]" />
//             </p>
//           </Link>
//         </div>

//         <div className="bg-white w-full overflow-y-auto h-[310px] scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2A546D] text-[#2A546D] rounded-lg p-4  shadow-md">
//           <div className="flex justify-between items-center">
//             <h2 className="text-[18px] font-bold text-[#2A546D]">Important</h2>
//             <a href="#" className="text-[14px]  font-semibold text-[#2A546D]">
//               View More →
//             </a>
//           </div>

//           {/* Tabs */}
//           <div className="flex justify-between items-center mt-2">
//             <div className="flex items-center">
//               <span
//                 onClick={() => setActiveTab("notification")}
//                 className={`cursor-pointer text-[#2A546D] font-semibold text-[14px]  border-b-2 pb-1 ${
//                   activeTab === "notification"
//                     ? "border-[#2A546D]"
//                     : "border-transparent"
//                 }`}
//               >
//                 Notification
//               </span>
//             </div>
//             <span
//               onClick={() => setActiveTab("schedules")}
//               className={`cursor-pointer flex items-center  font-semibold  text-secondary text-[14px]  ${
//                 activeTab === "schedules"
//                   ? "border-b-2 border-[#24546d]"
//                   : "border-transparent"
//               }`}
//             >
//               <FaCalendarAlt className="mr-2" /> Schedules
//             </span>
//           </div>

//           {/* Content based on the active tab */}
//           <div>
//             {activeTab === "notification" && content}
//             {activeTab === "schedules" && content}
//           </div>
//         </div>
//       </div>

//       <div className="grid justify-between   space-x-3  lg:grid-cols-2 grid-cols-1 mt-5 space-y-5 lg:space-y-0">
//         <div className="bg-white w-full  h-auto p-2 lg:h-[420px]  rounded-lg  shadow-md flex flex-col">
//           <h1 className="text-[#24546d] pt-5 text-[18px] font-bold text-center mb-4">
//             Statistics
//           </h1>
//           <div className="flex justify-center lg:pt-10 mb-4">
//             <div
//               className="bg-white shadow-md w-[140px] md:w-[180px] text-center h-[80px] md:h-[100px] pt-[10px] md:pt-[15px] mr-2 md:mr-4"
//               style={{
//                 // background: "radial-gradient(circle, #2A546D 0%, #FF9900 100%)",
//                 borderRadius: "12px",
//                 textAlign: "center",
//               }}
//             >
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 Remaining
//               </span>
//               <br />
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 2 : 36 Min
//               </span>
//             </div>
//             <div
//               className="bg-white shadow-md w-[140px] md:w-[180px] text-center h-[80px] md:h-[100px] pt-[10px] md:pt-[15px]"
//               style={{
//                 // background: "radial-gradient(circle, #2A546D 0%, #FF9900 100%)",
//                 borderRadius: "12px",
//                 textAlign: "center",
//               }}
//             >
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 OverTime
//               </span>
//               <br />
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 0 Hrs 36 Min
//               </span>
//             </div>
//           </div>
//           <div
//             className="bg-white shadow-md w-[140px] md:w-[180px] ml-auto mr-auto mt-[20px] md:mt-[30px] h-[80px] md:h-[100px] pt-[10px] md:pt-[15px]"
//             style={{
//               // background: "radial-gradient(circle, #2A546D 0%, #FF9900 100%)",
//               borderRadius: "12px",
//               textAlign: "center",
//             }}
//           >
//             <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//               Break
//             </span>
//             <br />
//             <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//               0 Hrs 30 Min
//             </span>
//           </div>
//         </div>

//         <div className="bg-white  shadow-md w-auto h-[420px]   rounded-lg">
//           <div className="flex flex-col  h-full">
//             <div className="flex justify-between items-center mb-4 px-2 md:px-4">
//               <span className="text-[#2A546D] pt-5 justify-center flex  text-[14px] md:text-[18px] lg:text-[18px] font-bold">
//                 Weekly Working Hours
//               </span>
//               <select className=" sm:block py-2  mt-10   bg-gradient-to-r from-[#2A546D] to-[#2A546D] outline-none text-white pl-2 rounded-lg  md:mt-4">
//                 <option>This Week</option>
//               </select>
//             </div>
//             <div className="flex flex-grow px-2 md:px-4">
//               <div className="flex flex-col justify-between pr-2 md:pr-4 border-r border-gray-300">
//                 {[12, 10, 8, 6, 4, 2, 0].map((hour) => (
//                   <div
//                     className="text-gray-600 text-[8px] md:text-[10px] lg:text-xs"
//                     key={hour}
//                   >
//                     {hour}
//                   </div>
//                 ))}
//               </div>
//               <div className="flex flex-grow items-end">
//                 <div className="flex flex-grow  justify-between">
//                   {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => {
//                     const heights = ["90%", "90%", "80%", "90%", "70%"]; // Example heights
//                     return (
//                       <div className="flex-1 mx-0.5 md:mx-1" key={day}>
//                         <div className="relative bg-gray-200 w-[10px] md:w-[15px] lg:w-[20px] rounded-lg overflow-hidden  h-[300px] ml-[10px] md:ml-[20px] lg:ml-[30px]">
//                           <div
//                             className="absolute bottom-0 left-0 w-full bg-[#2196f3] rounded-t-lg"
//                             style={{ height: heights[index] }} // Dynamic height
//                           />
//                         </div>
//                         <div className="text-center text-[8px] md:text-[10px] lg:text-xs text-gray-600 mt-1">
//                           {day}
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="w-full   h-auto mt-5  rounded-lg ">
//         <div
//           className=" grid grid-cols-1 bg-[#2a546d]  md:grid-cols-2  items-center  h-full  py-10  rounded-lg"
//           style={{
//             borderRadius: "12px", // Adjust this value as needed
//           }}
//         >
//           <div className="text-center ">
//             <h1 className="text-white   text-lg md:text-[20px]  font-semibold   mb-3 md:mb-0">
//               Upcoming Holidays
//             </h1>
//           </div>
//           <div className="text-center">
//             <Link onClick={onHoliday}>
//               <button className="bg-white text-black w-auto  px-10 py-2   rounded-[5px] mt-3 md:mt-0">
//                 View All
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* On Going Projects */}
//       <div className="bg-white shadow-lg h-auto mt-[18px] rounded-lg lg:h-[460px]">
//         <div className="flex  flex-row justify-between p-3">
//           <h1 className="text-[#2A546D] mt-[20px]  font-semibold text-wrap text-[18px] ">
//             On Going Projects
//           </h1>
//           <div className="flex items-center  space-x-2 mt-6 ">
//             <FaCircleChevronLeft
//               onClick={handleScrollLeft}
//               className="text-[#2A546D] cursor-pointer text-xl lg:text-2xl"
//             />
//             <FaCircleChevronRight
//               onClick={handleScrollRight}
//               className="text-[#2A546D] cursor-pointer text-xl lg:text-2xl"
//             />
//           </div>
//         </div>

//         <div
//           className="flex overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] py-4 mx-4 space-x-4"
//           ref={containerRef}
//         >
//           {projects.map((project, index) => (
//             <div
//               key={index}
//               className="bg-white shadow-lg w-[250px] py-4 sm:w-[300px] lg:w-[350px] min-h-[190px] flex-shrink-0"
//             >
//               <div className="bg-[#2A546D] w-full h-[40px] rounded-br-lg">
//                 <h1 className="text-white p-2">Deadline: {project.deadline}</h1>
//               </div>
//               <h1 className="text-[#2A546D] font-semibold p-2 text-[14px] sm:text-[16px]">
//                 {project.title}
//               </h1>
//               <p className="text-[#2A546D] text-[14px] sm:text-[16px] pl-3 pb-[20px]">
//                 {project.description}
//               </p>
//               <div className="flex pb-[20px] flex-wrap gap-2">
//                 <button className="bg-[#2A546D] bg-opacity-25 ml-[10px] rounded-lg text-[#2A546D] h-[43px] w-[140px] sm:w-[150px]">
//                   {project.totalTasks} total tasks
//                 </button>
//                 <button className="bg-[#2A546D] bg-opacity-25 ml-[10px] rounded-lg text-[#2A546D] h-[43px] w-[140px] sm:w-[150px]">
//                   {project.completedTasks} completed tasks
//                 </button>
//               </div>
//               <div className="flex items-center">
//                 <p className="text-[#2A546D] pl-3">Project Leader:</p>
//                 <div className="flex pl-[10px] sm:pl-[20px] -space-x-4">
//                   {project.profilePics.map((pic, picIndex) => (
//                     <img
//                       key={picIndex}
//                       className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//                       src={pic}
//                     />
//                   ))}
//                 </div>
//               </div>
//               <div className="flex items-center">
//                 <p className="text-[#2A546D] pl-3">Members:</p>
//                 <div className="flex pl-[10px] sm:pl-[20px] -space-x-4">
//                   {project.profilePics.map((pic, picIndex) => (
//                     <img
//                       key={picIndex}
//                       className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//                       src={pic}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Important Container */}

//       <div className="rounded-lg shadow-lg w-auto mt-10 h-auto mx-auto lg:mx-0 px-4 lg:px-0">
//         <div
//           className="flex flex-col  bg-[#2a546d] items-start p-4 md:p-6"
//           style={{
//             // background: "radial-gradient(circle, #2A546D 0%, #FF9900 100%)",
//             borderRadius: "12px",
//           }}
//         >
//           <div className="flex items-center mb-4">
//             <img
//               className="w-12 h-12 rounded-full border-2 border-white"
//               src={importantprofilepic}
//               alt="Profile"
//             />
//             <h1 className="text-white text-lg md:text-xl pl-4 font-semibold">
//               priya
//             </h1>
//           </div>
//           <p className="text-white font-semibold text-lg md:text-xl mb-2">
//             Employee of the Month
//           </p>
//           <p className="text-white font-normal text-sm md:text-base">
//             We are really proud of the difference you have made which gives
//             everybody the reason to applaud & appreciate.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default EmployeDashboard;








// /* eslint-disable react/prop-types */
// import { useRef, useState, useEffect } from "react";
// import importantprofilepic from "../../../assets/hr/employee/profile/profile.jpg";
// import { GoArrowUpRight } from "react-icons/go";
// import { FaCalendarAlt } from "react-icons/fa";
// import { FaCircleChevronLeft } from "react-icons/fa6";
// import { FaCircleChevronRight } from "react-icons/fa6";
// import { Link } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   fetchAttendance,
//   selectAttendanceList,
// } from "../../../store/slices/attendanceSlice";

// // ---------- config ----------
// const OFFICE_HOURS = 9;
// const SESSION_KEY = "attendance.session";

// // ---------- helpers ----------
// const loadSession = () => {
//   try {
//     const raw = localStorage.getItem(SESSION_KEY);
//     if (!raw) return null;
//     const s = JSON.parse(raw);
//     if (!s || typeof s !== "object") return null;
//     return s;
//   } catch {
//     return null;
//   }
// };

// const secondsToParts = (secs) => {
//   secs = Math.max(0, Math.floor(secs));
//   return {
//     hours: Math.floor(secs / 3600),
//     minutes: Math.floor((secs % 3600) / 60),
//     seconds: secs % 60,
//   };
// };

// const fmtHrsMin = (secs) => {
//   const { hours, minutes } = secondsToParts(secs);
//   return `${hours} Hrs ${minutes} Min`;
// };

// const fmtTimeOfDay = (ms) => {
//   if (!ms) return "—";
//   return new Date(ms).toLocaleTimeString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// };

// const isSameDay = (a, b) =>
//   a.getFullYear() === b.getFullYear() &&
//   a.getMonth() === b.getMonth() &&
//   a.getDate() === b.getDate();

// // ---------- component ----------
// function EmployeDashboard({ onViewProfile, onLeave, onHoliday }) {
//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const u = auth.user || {};
//   const employeeId = u.employeeId || u.employee_id || "";
//   const employeeName = `${u.firstName || ""} ${u.lastName || ""}`.trim();

//   const attendanceList = useSelector(selectAttendanceList) || [];

//   const [session, setSession] = useState(() => loadSession());
//   const [now, setNow] = useState(Date.now());

//   const containerRef = useRef(null);
//   const [activeTab, setActiveTab] = useState("notification");

//   useEffect(() => {
//     dispatch(fetchAttendance());
//   }, [dispatch]);

//   useEffect(() => {
//     const id = setInterval(() => setNow(Date.now()), 1000);
//     return () => clearInterval(id);
//   }, []);

//   useEffect(() => {
//     const id = setInterval(() => setSession(loadSession()), 2000);
//     return () => clearInterval(id);
//   }, []);

//   // ---- compute today's totals ----
//   const today = new Date();
//   const todayRecords = attendanceList.filter(
//     (r) =>
//       r.employeeId === employeeId &&
//       r.punchIn &&
//       isSameDay(new Date(r.punchIn), today)
//   );

//   const isLive = !!session?.isPunchedIn;
//   const sessionPunchIn = session?.punchInAt || null;
//   const sessionPunchOut = session?.punchOutAt || null;

//   // live elapsed (only when currently punched in)
//   let liveWorkingSecs = 0;
//   let liveBreakSecs = 0;
//   if (isLive && sessionPunchIn) {
//     const totalSecs = Math.floor((now - sessionPunchIn) / 1000);
//     liveBreakSecs =
//       (session.breakSecondsTotal || 0) +
//       (session.breakStartAt
//         ? Math.floor((now - session.breakStartAt) / 1000)
//         : 0);
//     liveWorkingSecs = Math.max(0, totalSecs - liveBreakSecs);
//   }

//   // completed records today
//   const completedWorkSecs = todayRecords.reduce(
//     (s, r) =>
//       s +
//       (r.workingHours || 0) * 3600 +
//       (r.workingMinutes || 0) * 60 +
//       (r.workingSeconds || 0),
//     0
//   );
//   const completedBreakSecs = todayRecords.reduce(
//     (s, r) =>
//       s +
//       (r.breakHours || 0) * 3600 +
//       (r.breakMinutes || 0) * 60 +
//       (r.breakSeconds || 0),
//     0
//   );
//   const completedOvertimeHrs = todayRecords.reduce(
//     (s, r) => s + (r.overtime || 0),
//     0
//   );

//   const totalWorkingSecs = completedWorkSecs + liveWorkingSecs;
//   const totalBreakSecs = completedBreakSecs + liveBreakSecs;
//   const remainingSecs = Math.max(0, OFFICE_HOURS * 3600 - totalWorkingSecs);

//   const liveOvertimeHrs =
//     totalWorkingSecs / 3600 > OFFICE_HOURS
//       ? Math.floor(totalWorkingSecs / 3600) - OFFICE_HOURS
//       : 0;
//   const totalOvertimeHrs = completedOvertimeHrs + liveOvertimeHrs;

//   // earliest punch-in today
//   const earliestPunchIn = (() => {
//     const times = todayRecords
//       .map((r) => (r.punchIn ? new Date(r.punchIn).getTime() : null))
//       .filter(Boolean);
//     if (sessionPunchIn) times.push(sessionPunchIn);
//     return times.length ? Math.min(...times) : null;
//   })();

//   // latest punch-out today
//   const latestPunchOut = (() => {
//     const times = todayRecords
//       .map((r) => (r.punchOut ? new Date(r.punchOut).getTime() : null))
//       .filter(Boolean);
//     if (!isLive && sessionPunchOut) times.push(sessionPunchOut);
//     return times.length ? Math.max(...times) : null;
//   })();

//   // ---- scroll handlers ----
//   const handleScrollLeft = () => {
//     if (containerRef.current) {
//       containerRef.current.scrollBy({ left: -600, behavior: "smooth" });
//     }
//   };
//   const handleScrollRight = () => {
//     if (containerRef.current) {
//       containerRef.current.scrollBy({ left: 600, behavior: "smooth" });
//     }
//   };

//   // ---- static data ----
//   const projects = [
//     {
//       deadline: "22 aug 2024",
//       title: "HRMS",
//       description:
//         "Need to add the design and development and testing updates of the project",
//       totalTasks: 20,
//       completedTasks: 8,
//       profilePics: [
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//         importantprofilepic,
//       ],
//     },
//   ];

//   const content = (
//     <div className="mt-4">
//       {Array(4)
//         .fill()
//         .map((_, index) => (
//           <div key={index} className="flex items-center mb-3">
//             <img
//               src={importantprofilepic}
//               alt="User Avatar"
//               className="rounded-full h-[40px] w-[40px]"
//             />
//             <div className="ml-3 text-black">
//               <p className="font-medium">Your Leave Request Has Been</p>
//               <span className="text-muted-foreground dark:text-muted text-[12px]">
//                 10:30 21 Aug 2024
//               </span>
//             </div>
//           </div>
//         ))}
//       <span className="block border-b-2 border-[#2A546D] mb-3"></span>
//     </div>
//   );

//   return (
//     <div className="p-4 mt-4">
//       <div className="flex flex-col md:flex-row justify-between">
//         <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//           Employee / Dashboard
//         </span>
//       </div>

//       <div className="pt-4 lg:grid-cols-3 grid gap-4">
//         {/* Welcome card */}
//         <div className="flex flex-col items-center bg-[#2a546d] h-[310px] justify-center p-6 md:p-8 rounded-lg shadow-lg text-center">
//           <div className="flex items-center justify-center mb-4">
//             <img
//               src={importantprofilepic}
//               className="rounded-full h-[70px] w-[70px] shadow-md"
//               alt="Profile"
//             />
//           </div>
//           <h1 className="text-lg lg:text-xl font-bold text-white">
//             Welcome Back, {employeeName || "User"}
//           </h1>

//           {isLive ? (
//             <p className="text-white mt-2 text-sm lg:text-base px-2">
//               Punched in at{" "}
//               <span className="font-semibold">
//                 {fmtTimeOfDay(sessionPunchIn)}
//               </span>
//               <br />
//               Working:{" "}
//               <span className="font-semibold">
//                 {fmtHrsMin(totalWorkingSecs)}
//               </span>
//             </p>
//           ) : earliestPunchIn ? (
//             <p className="text-white mt-2 text-sm lg:text-base px-2">
//               Punched out at{" "}
//               <span className="font-semibold">
//                 {fmtTimeOfDay(latestPunchOut)}
//               </span>
//               <br />
//               Total:{" "}
//               <span className="font-semibold">
//                 {fmtHrsMin(totalWorkingSecs)}
//               </span>
//             </p>
//           ) : (
//             <p className="text-white mt-2 text-sm lg:text-base px-2">
//               Not punched in yet today
//             </p>
//           )}

//           <button
//             onClick={onViewProfile}
//             className="bg-white text-black w-auto px-10 py-2 rounded-[5px] mt-6"
//           >
//             View Profile
//           </button>
//         </div>

//         {/* Attendance & Leaves */}
//         <div className="bg-white w-full h-auto lg:h-[310px] rounded-lg p-4 shadow-md">
//           <h1 className="text-[#2A546D] text-[16px] md:text-[18px] font-bold text-center">
//             Today's Attendance
//           </h1>

//           <div className="grid grid-cols-2 gap-3 mt-3">
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#1B888F] text-[18px] font-semibold">
//                 {fmtTimeOfDay(earliestPunchIn)}
//               </span>
//               <span className="text-[12px] text-gray-500">Punch In</span>
//             </div>
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#FF0099] text-[18px] font-semibold">
//                 {isLive ? "—" : fmtTimeOfDay(latestPunchOut)}
//               </span>
//               <span className="text-[12px] text-gray-500">Punch Out</span>
//             </div>
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#2A8F4C] text-[18px] font-semibold">
//                 {fmtHrsMin(totalWorkingSecs)}
//               </span>
//               <span className="text-[12px] text-gray-500">Worked</span>
//             </div>
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#9747FF] text-[18px] font-semibold">
//                 {fmtHrsMin(totalBreakSecs)}
//               </span>
//               <span className="text-[12px] text-gray-500">Break</span>
//             </div>
//           </div>

//           <Link onClick={onLeave}>
//             <p className="text-black text-[16px] md:text-[18px] font-semibold flex items-center justify-center mt-4">
//               Apply Leave
//               <GoArrowUpRight className="text-black ml-2 text-[16px]" />
//             </p>
//           </Link>
//         </div>

//         {/* Important / Notifications */}
//         <div className="bg-white w-full overflow-y-auto h-[310px] scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] text-[#2A546D] rounded-lg p-4 shadow-md">
//           <div className="flex justify-between items-center">
//             <h2 className="text-[18px] font-bold text-[#2A546D]">Important</h2>
//             <a href="#" className="text-[14px] font-semibold text-[#2A546D]">
//               View More →
//             </a>
//           </div>

//           <div className="flex justify-between items-center mt-2">
//             <span
//               onClick={() => setActiveTab("notification")}
//               className={`cursor-pointer text-[#2A546D] font-semibold text-[14px] border-b-2 pb-1 ${
//                 activeTab === "notification"
//                   ? "border-[#2A546D]"
//                   : "border-transparent"
//               }`}
//             >
//               Notification
//             </span>
//             <span
//               onClick={() => setActiveTab("schedules")}
//               className={`cursor-pointer flex items-center font-semibold text-secondary text-[14px] ${
//                 activeTab === "schedules"
//                   ? "border-b-2 border-[#24546d]"
//                   : "border-transparent"
//               }`}
//             >
//               <FaCalendarAlt className="mr-2" /> Schedules
//             </span>
//           </div>

//           <div>
//             {activeTab === "notification" && content}
//             {activeTab === "schedules" && content}
//           </div>
//         </div>
//       </div>

//       {/* Statistics + Weekly */}
//       <div className="grid justify-between space-x-3 lg:grid-cols-2 grid-cols-1 mt-5 space-y-5 lg:space-y-0">
//         <div className="bg-white w-full h-auto p-2 lg:h-[420px] rounded-lg shadow-md flex flex-col">
//           <h1 className="text-[#24546d] pt-5 text-[18px] font-bold text-center mb-4">
//             Today's Statistics
//           </h1>

//           <div className="flex justify-center lg:pt-10 mb-4">
//             <div
//               className="bg-white shadow-md w-[140px] md:w-[180px] text-center h-[80px] md:h-[100px] pt-[15px] mr-2 md:mr-4"
//               style={{ borderRadius: "12px" }}
//             >
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 Remaining
//               </span>
//               <br />
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 {fmtHrsMin(remainingSecs)}
//               </span>
//             </div>
//             <div
//               className="bg-white shadow-md w-[140px] md:w-[180px] text-center h-[80px] md:h-[100px] pt-[15px]"
//               style={{ borderRadius: "12px" }}
//             >
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 OverTime
//               </span>
//               <br />
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 {totalOvertimeHrs} Hrs
//               </span>
//             </div>
//           </div>

//           <div
//             className="bg-white shadow-md w-[140px] md:w-[180px] ml-auto mr-auto mt-[20px] md:mt-[30px] h-[80px] md:h-[100px] pt-[15px]"
//             style={{ borderRadius: "12px" }}
//           >
//             <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//               Break
//             </span>
//             <br />
//             <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//               {fmtHrsMin(totalBreakSecs)}
//             </span>
//           </div>

//           <div className="flex justify-center mt-6">
//             <span
//               className={`px-3 py-1 rounded-full text-xs font-medium ${
//                 isLive
//                   ? "bg-green-100 text-green-700"
//                   : earliestPunchIn
//                   ? "bg-blue-100 text-blue-700"
//                   : "bg-gray-100 text-gray-600"
//               }`}
//             >
//               {isLive
//                 ? "Currently Working"
//                 : earliestPunchIn
//                 ? "Session Completed"
//                 : "Not Punched In"}
//             </span>
//           </div>
//         </div>

//         {/* Weekly hours */}
//         <div className="bg-white shadow-md w-auto h-[420px] rounded-lg">
//           <div className="flex flex-col h-full">
//             <div className="flex justify-between items-center mb-4 px-2 md:px-4">
//               <span className="text-[#2A546D] pt-5 justify-center flex text-[14px] md:text-[18px] font-bold">
//                 Weekly Working Hours
//               </span>
//               <select className="py-2 mt-10 bg-[#2A546D] outline-none text-white pl-2 rounded-lg md:mt-4">
//                 <option>This Week</option>
//               </select>
//             </div>
//             <div className="flex flex-grow px-2 md:px-4">
//               <div className="flex flex-col justify-between pr-2 md:pr-4 border-r border-gray-300">
//                 {[12, 10, 8, 6, 4, 2, 0].map((hour) => (
//                   <div
//                     className="text-gray-600 text-[8px] md:text-[10px] lg:text-xs"
//                     key={hour}
//                   >
//                     {hour}
//                   </div>
//                 ))}
//               </div>
//               <div className="flex flex-grow items-end">
//                 <div className="flex flex-grow justify-between">
//                   {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => {
//                     const heights = ["90%", "90%", "80%", "90%", "70%"];
//                     return (
//                       <div className="flex-1 mx-0.5 md:mx-1" key={day}>
//                         <div className="relative bg-gray-200 w-[10px] md:w-[15px] lg:w-[20px] rounded-lg overflow-hidden h-[300px] ml-[10px] md:ml-[20px] lg:ml-[30px]">
//                           <div
//                             className="absolute bottom-0 left-0 w-full bg-[#2196f3] rounded-t-lg"
//                             style={{ height: heights[index] }}
//                           />
//                         </div>
//                         <div className="text-center text-[8px] md:text-[10px] lg:text-xs text-gray-600 mt-1">
//                           {day}
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Upcoming Holidays */}
//       <div className="w-full h-auto mt-5 rounded-lg">
//         <div className="grid grid-cols-1 bg-[#2a546d] md:grid-cols-2 items-center h-full py-10 rounded-lg">
//           <div className="text-center">
//             <h1 className="text-white text-lg md:text-[20px] font-semibold mb-3 md:mb-0">
//               Upcoming Holidays
//             </h1>
//           </div>
//           <div className="text-center">
//             <Link onClick={onHoliday}>
//               <button className="bg-white text-black w-auto px-10 py-2 rounded-[5px] mt-3 md:mt-0">
//                 View All
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* On Going Projects */}
//       <div className="bg-white shadow-lg h-auto mt-[18px] rounded-lg lg:h-[460px]">
//         <div className="flex flex-row justify-between p-3">
//           <h1 className="text-[#2A546D] mt-[20px] font-semibold text-wrap text-[18px]">
//             On Going Projects
//           </h1>
//           <div className="flex items-center space-x-2 mt-6">
//             <FaCircleChevronLeft
//               onClick={handleScrollLeft}
//               className="text-[#2A546D] cursor-pointer text-xl lg:text-2xl"
//             />
//             <FaCircleChevronRight
//               onClick={handleScrollRight}
//               className="text-[#2A546D] cursor-pointer text-xl lg:text-2xl"
//             />
//           </div>
//         </div>

//         <div
//           className="flex overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] py-4 mx-4 space-x-4"
//           ref={containerRef}
//         >
//           {projects.map((project, index) => (
//             <div
//               key={index}
//               className="bg-white shadow-lg w-[250px] py-4 sm:w-[300px] lg:w-[350px] min-h-[190px] flex-shrink-0"
//             >
//               <div className="bg-[#2A546D] w-full h-[40px] rounded-br-lg">
//                 <h1 className="text-white p-2">Deadline: {project.deadline}</h1>
//               </div>
//               <h1 className="text-[#2A546D] font-semibold p-2 text-[14px] sm:text-[16px]">
//                 {project.title}
//               </h1>
//               <p className="text-[#2A546D] text-[14px] sm:text-[16px] pl-3 pb-[20px]">
//                 {project.description}
//               </p>
//               <div className="flex pb-[20px] flex-wrap gap-2">
//                 <button className="bg-[#2A546D] bg-opacity-25 ml-[10px] rounded-lg text-[#2A546D] h-[43px] w-[140px] sm:w-[150px]">
//                   {project.totalTasks} total tasks
//                 </button>
//                 <button className="bg-[#2A546D] bg-opacity-25 ml-[10px] rounded-lg text-[#2A546D] h-[43px] w-[140px] sm:w-[150px]">
//                   {project.completedTasks} completed tasks
//                 </button>
//               </div>
//               <div className="flex items-center">
//                 <p className="text-[#2A546D] pl-3">Project Leader:</p>
//                 <div className="flex pl-[10px] sm:pl-[20px] -space-x-4">
//                   {project.profilePics.map((pic, picIndex) => (
//                     <img
//                       key={picIndex}
//                       className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//                       src={pic}
//                       alt=""
//                     />
//                   ))}
//                 </div>
//               </div>
//               <div className="flex items-center">
//                 <p className="text-[#2A546D] pl-3">Members:</p>
//                 <div className="flex pl-[10px] sm:pl-[20px] -space-x-4">
//                   {project.profilePics.map((pic, picIndex) => (
//                     <img
//                       key={picIndex}
//                       className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//                       src={pic}
//                       alt=""
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Employee of the Month */}
//       <div className="rounded-lg shadow-lg w-auto mt-10 h-auto mx-auto lg:mx-0 px-4 lg:px-0">
//         <div className="flex flex-col bg-[#2a546d] items-start p-4 md:p-6 rounded-xl">
//           <div className="flex items-center mb-4">
//             <img
//               className="w-12 h-12 rounded-full border-2 border-white"
//               src={importantprofilepic}
//               alt="Profile"
//             />
//             <h1 className="text-white text-lg md:text-xl pl-4 font-semibold">
//               priya
//             </h1>
//           </div>
//           <p className="text-white font-semibold text-lg md:text-xl mb-2">
//             Employee of the Month
//           </p>
//           <p className="text-white font-normal text-sm md:text-base">
//             We are really proud of the difference you have made which gives
//             everybody the reason to applaud & appreciate.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default EmployeDashboard;







// /* eslint-disable react/prop-types */
// import { useRef, useState, useEffect } from "react";
// import importantprofilepic from "../../../assets/hr/employee/profile/profile.jpg";
// import { GoArrowUpRight } from "react-icons/go";
// import { FaCalendarAlt } from "react-icons/fa";
// import { FaCircleChevronLeft, FaCircleChevronRight } from "react-icons/fa6";
// import { Link } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   fetchAttendance,
//   selectAttendanceList,
// } from "../../../store/slices/attendanceSlice";
// import { activitiesAPI, projectsAPI } from "../../../services/api";

// // ---------- config ----------
// const OFFICE_HOURS = 9;
// const SESSION_KEY = "attendance.session";
// const AVATAR_BASE =
//   "https://ui-avatars.com/api/?background=2A546D&color=fff&name=";

// // ---------- helpers ----------
// const loadSession = () => {
//   try {
//     const raw = localStorage.getItem(SESSION_KEY);
//     if (!raw) return null;
//     const s = JSON.parse(raw);
//     if (!s || typeof s !== "object") return null;
//     return s;
//   } catch {
//     return null;
//   }
// };

// const secondsToParts = (secs) => {
//   secs = Math.max(0, Math.floor(secs));
//   return {
//     hours: Math.floor(secs / 3600),
//     minutes: Math.floor((secs % 3600) / 60),
//     seconds: secs % 60,
//   };
// };

// const fmtHrsMin = (secs) => {
//   const { hours, minutes } = secondsToParts(secs);
//   return `${hours} Hrs ${minutes} Min`;
// };

// const fmtTimeOfDay = (ms) => {
//   if (!ms) return "—";
//   return new Date(ms).toLocaleTimeString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// };

// const isSameDay = (a, b) =>
//   a.getFullYear() === b.getFullYear() &&
//   a.getMonth() === b.getMonth() &&
//   a.getDate() === b.getDate();

// const fmtDeadline = (raw) => {
//   if (!raw) return "—";
//   const d = new Date(raw);
//   if (Number.isNaN(d.getTime())) return String(raw);
//   return d.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const avatarFor = (name) =>
//   `${AVATAR_BASE}${encodeURIComponent(name || "?")}`;

// const firstDefined = (...vals) =>
//   vals.find((v) => v !== undefined && v !== null);

// const pickArray = (...candidates) =>
//   candidates.find((c) => Array.isArray(c)) ?? [];

// // unwraps [..], {data: [..]}, {projects: [..]}, {items: [..]}, {results: [..]}
// const unwrapList = (raw) => {
//   if (Array.isArray(raw)) return raw;
//   if (Array.isArray(raw?.data)) return raw.data;
//   if (Array.isArray(raw?.projects)) return raw.projects;
//   if (Array.isArray(raw?.items)) return raw.items;
//   if (Array.isArray(raw?.results)) return raw.results;
//   return [];
// };

// const normalizeMember = (m) => {
//   if (!m) return null;
//   const name =
//     m.name ||
//     m.user_name ||
//     m.userName ||
//     m.full_name ||
//     m.fullName ||
//     [m.firstName, m.lastName].filter(Boolean).join(" ") ||
//     "";
//   return {
//     id: firstDefined(m.id, m.user_id, m.userId),
//     name,
//     img:
//       firstDefined(
//         m.profile_image,
//         m.profileImage,
//         m.profile_pic,
//         m.profilePic,
//         m.avatar
//       ) || avatarFor(name),
//   };
// };

// const normalizeProject = (p) => {
//   // members can live at p.team.members, p.members, p.employees, ...
//   const rawMembers = pickArray(
//     p?.team?.members,
//     p?.members,
//     p?.employees,
//     p?.team_members,
//     p?.teamMembers,
//     p?.assignees
//   );
//   const members = rawMembers.map(normalizeMember).filter(Boolean);

//   // lead is usually p.teamLead (ProjectList.jsx reads this)
//   const rawLeader = firstDefined(
//     p?.teamLead,
//     p?.team_lead,
//     p?.leader,
//     p?.project_leader,
//     p?.projectLead,
//     p?.lead
//   );
//   const leader = normalizeMember(rawLeader) || members[0] || null;

//   return {
//     id:
//       firstDefined(p?.id, p?.project_id, p?.projectId) ??
//       `tmp-${Math.random().toString(36).slice(2, 10)}`,
//     title:
//       p?.title ||
//       p?.name ||
//       p?.projectName ||
//       p?.project_name ||
//       "Untitled",
//     description:
//       p?.description || p?.project_description || p?.details || "",
//     deadline: fmtDeadline(
//       firstDefined(p?.deadline, p?.end_date, p?.endDate, p?.due_date, p?.dueDate)
//     ),
//     totalTasks:
//       firstDefined(
//         p?.total_tasks,
//         p?.totalTasks,
//         p?.tasks_total,
//         p?.total
//       ) ?? 0,
//     completedTasks:
//       firstDefined(
//         p?.completed_tasks,
//         p?.completedTasks,
//         p?.tasks_completed,
//         p?.completed
//       ) ?? 0,
//     status: p?.status ?? "",
//     progress: p?.progress ?? 0,
//     leader,
//     members,
//   };
// };

// const handleImgError = (e, name) => {
//   e.currentTarget.onerror = null; // prevent infinite loop
//   e.currentTarget.src = avatarFor(name);
// };

// // ---------- component ----------
// function EmployeDashboard({ onViewProfile, onLeave, onHoliday }) {
//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const u = auth.user || {};
//   const employeeId = u.employeeId || u.employee_id || "";
//   const employeeName = `${u.firstName || ""} ${u.lastName || ""}`.trim();

//   const attendanceList = useSelector(selectAttendanceList) || [];

//   const [session, setSession] = useState(() => loadSession());
//   const [now, setNow] = useState(Date.now());

//   const containerRef = useRef(null);
//   const [activeTab, setActiveTab] = useState("notification");

//   // ---- projects ----
//   const [projects, setProjects] = useState([]);
//   const [projectsLoading, setProjectsLoading] = useState(true);
//   const [projectsError, setProjectsError] = useState("");

//   useEffect(() => {
//     dispatch(fetchAttendance());
//   }, [dispatch]);

//   useEffect(() => {
//     const id = setInterval(() => setNow(Date.now()), 1000);
//     return () => clearInterval(id);
//   }, []);

//   useEffect(() => {
//     const id = setInterval(() => setSession(loadSession()), 2000);
//     return () => clearInterval(id);
//   }, []);

//   // ---- fetch projects: myProjects → fallback to getAll ----
//   useEffect(() => {
//     let cancelled = false;

//     (async () => {
//       setProjectsLoading(true);
//       setProjectsError("");

//       let list = [];

//       // 1) Try user-scoped endpoint first
//       try {
//         const res = await activitiesAPI.myProjects();
//         list = unwrapList(res?.data);
//         // eslint-disable-next-line no-console
//         console.debug("[dashboard] /activities/my-projects →", res?.data);
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.debug(
//           "[dashboard] my-projects failed:",
//           err?.response?.status,
//           err?.message
//         );
//       }

//       // 2) If empty or failed, fall back to all projects
//       //    (ProjectList.jsx uses this same endpoint successfully)
//       if (list.length === 0) {
//         try {
//           const res = await projectsAPI.getAll();
//           list = unwrapList(res?.data);
//           // eslint-disable-next-line no-console
//           console.debug("[dashboard] /projects →", res?.data);
//         } catch (err) {
//           if (!cancelled) {
//             setProjectsError(
//               err?.response?.data?.detail ||
//                 err?.response?.data?.message ||
//                 "Could not load ongoing projects"
//             );
//           }
//           if (!cancelled) setProjectsLoading(false);
//           return;
//         }
//       }

//       if (!cancelled) setProjects(list.map(normalizeProject));
//       if (!cancelled) setProjectsLoading(false);
//     })();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   // ---- attendance math (unchanged) ----
//   const today = new Date();
//   const todayRecords = attendanceList.filter(
//     (r) =>
//       r.employeeId === employeeId &&
//       r.punchIn &&
//       isSameDay(new Date(r.punchIn), today)
//   );

//   const isLive = !!session?.isPunchedIn;
//   const sessionPunchIn = session?.punchInAt || null;
//   const sessionPunchOut = session?.punchOutAt || null;

//   let liveWorkingSecs = 0;
//   let liveBreakSecs = 0;
//   if (isLive && sessionPunchIn) {
//     const totalSecs = Math.floor((now - sessionPunchIn) / 1000);
//     liveBreakSecs =
//       (session.breakSecondsTotal || 0) +
//       (session.breakStartAt
//         ? Math.floor((now - session.breakStartAt) / 1000)
//         : 0);
//     liveWorkingSecs = Math.max(0, totalSecs - liveBreakSecs);
//   }

//   const completedWorkSecs = todayRecords.reduce(
//     (s, r) =>
//       s +
//       (r.workingHours || 0) * 3600 +
//       (r.workingMinutes || 0) * 60 +
//       (r.workingSeconds || 0),
//     0
//   );
//   const completedBreakSecs = todayRecords.reduce(
//     (s, r) =>
//       s +
//       (r.breakHours || 0) * 3600 +
//       (r.breakMinutes || 0) * 60 +
//       (r.breakSeconds || 0),
//     0
//   );
//   const completedOvertimeHrs = todayRecords.reduce(
//     (s, r) => s + (r.overtime || 0),
//     0
//   );

//   const totalWorkingSecs = completedWorkSecs + liveWorkingSecs;
//   const totalBreakSecs = completedBreakSecs + liveBreakSecs;
//   const remainingSecs = Math.max(0, OFFICE_HOURS * 3600 - totalWorkingSecs);

//   const liveOvertimeHrs =
//     totalWorkingSecs / 3600 > OFFICE_HOURS
//       ? Math.floor(totalWorkingSecs / 3600) - OFFICE_HOURS
//       : 0;
//   const totalOvertimeHrs = completedOvertimeHrs + liveOvertimeHrs;

//   const earliestPunchIn = (() => {
//     const times = todayRecords
//       .map((r) => (r.punchIn ? new Date(r.punchIn).getTime() : null))
//       .filter(Boolean);
//     if (sessionPunchIn) times.push(sessionPunchIn);
//     return times.length ? Math.min(...times) : null;
//   })();

//   const latestPunchOut = (() => {
//     const times = todayRecords
//       .map((r) => (r.punchOut ? new Date(r.punchOut).getTime() : null))
//       .filter(Boolean);
//     if (!isLive && sessionPunchOut) times.push(sessionPunchOut);
//     return times.length ? Math.max(...times) : null;
//   })();

//   const handleScrollLeft = () => {
//     if (containerRef.current) {
//       containerRef.current.scrollBy({ left: -600, behavior: "smooth" });
//     }
//   };
//   const handleScrollRight = () => {
//     if (containerRef.current) {
//       containerRef.current.scrollBy({ left: 600, behavior: "smooth" });
//     }
//   };

//   const content = (
//     <div className="mt-4">
//       {Array(4)
//         .fill()
//         .map((_, index) => (
//           <div key={index} className="flex items-center mb-3">
//             <img
//               src={importantprofilepic}
//               alt="User Avatar"
//               className="rounded-full h-[40px] w-[40px]"
//             />
//             <div className="ml-3 text-black">
//               <p className="font-medium">Your Leave Request Has Been</p>
//               <span className="text-muted-foreground dark:text-muted text-[12px]">
//                 10:30 21 Aug 2024
//               </span>
//             </div>
//           </div>
//         ))}
//       <span className="block border-b-2 border-[#2A546D] mb-3"></span>
//     </div>
//   );

//   return (
//     <div className="p-4 mt-4">
//       <div className="flex flex-col md:flex-row justify-between">
//         <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//           Employee / Dashboard
//         </span>
//       </div>

//       <div className="pt-4 lg:grid-cols-3 grid gap-4">
//         {/* Welcome card */}
//         <div className="flex flex-col items-center bg-[#2a546d] h-[310px] justify-center p-6 md:p-8 rounded-lg shadow-lg text-center">
//           <div className="flex items-center justify-center mb-4">
//             <img
//               src={importantprofilepic}
//               className="rounded-full h-[70px] w-[70px] shadow-md"
//               alt="Profile"
//             />
//           </div>
//           <h1 className="text-lg lg:text-xl font-bold text-white">
//             Welcome Back, {employeeName || "User"}
//           </h1>

//           {isLive ? (
//             <p className="text-white mt-2 text-sm lg:text-base px-2">
//               Punched in at{" "}
//               <span className="font-semibold">
//                 {fmtTimeOfDay(sessionPunchIn)}
//               </span>
//               <br />
//               Working:{" "}
//               <span className="font-semibold">
//                 {fmtHrsMin(totalWorkingSecs)}
//               </span>
//             </p>
//           ) : earliestPunchIn ? (
//             <p className="text-white mt-2 text-sm lg:text-base px-2">
//               Punched out at{" "}
//               <span className="font-semibold">
//                 {fmtTimeOfDay(latestPunchOut)}
//               </span>
//               <br />
//               Total:{" "}
//               <span className="font-semibold">
//                 {fmtHrsMin(totalWorkingSecs)}
//               </span>
//             </p>
//           ) : (
//             <p className="text-white mt-2 text-sm lg:text-base px-2">
//               Not punched in yet today
//             </p>
//           )}

//           <button
//             onClick={onViewProfile}
//             className="bg-white text-black w-auto px-10 py-2 rounded-[5px] mt-6"
//           >
//             View Profile
//           </button>
//         </div>

//         {/* Attendance & Leaves */}
//         <div className="bg-white w-full h-auto lg:h-[310px] rounded-lg p-4 shadow-md">
//           <h1 className="text-[#2A546D] text-[16px] md:text-[18px] font-bold text-center">
//             Today's Attendance
//           </h1>

//           <div className="grid grid-cols-2 gap-3 mt-3">
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#1B888F] text-[18px] font-semibold">
//                 {fmtTimeOfDay(earliestPunchIn)}
//               </span>
//               <span className="text-[12px] text-gray-500">Punch In</span>
//             </div>
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#FF0099] text-[18px] font-semibold">
//                 {isLive ? "—" : fmtTimeOfDay(latestPunchOut)}
//               </span>
//               <span className="text-[12px] text-gray-500">Punch Out</span>
//             </div>
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#2A8F4C] text-[18px] font-semibold">
//                 {fmtHrsMin(totalWorkingSecs)}
//               </span>
//               <span className="text-[12px] text-gray-500">Worked</span>
//             </div>
//             <div className="rounded-lg h-[70px] flex flex-col justify-center items-center">
//               <span className="text-[#9747FF] text-[18px] font-semibold">
//                 {fmtHrsMin(totalBreakSecs)}
//               </span>
//               <span className="text-[12px] text-gray-500">Break</span>
//             </div>
//           </div>

//           <Link onClick={onLeave}>
//             <p className="text-black text-[16px] md:text-[18px] font-semibold flex items-center justify-center mt-4">
//               Apply Leave
//               <GoArrowUpRight className="text-black ml-2 text-[16px]" />
//             </p>
//           </Link>
//         </div>

//         {/* Important / Notifications */}
//         <div className="bg-white w-full overflow-y-auto h-[310px] scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] text-[#2A546D] rounded-lg p-4 shadow-md">
//           <div className="flex justify-between items-center">
//             <h2 className="text-[18px] font-bold text-[#2A546D]">Important</h2>
//             <a href="#" className="text-[14px] font-semibold text-[#2A546D]">
//               View More →
//             </a>
//           </div>

//           <div className="flex justify-between items-center mt-2">
//             <span
//               onClick={() => setActiveTab("notification")}
//               className={`cursor-pointer text-[#2A546D] font-semibold text-[14px] border-b-2 pb-1 ${
//                 activeTab === "notification"
//                   ? "border-[#2A546D]"
//                   : "border-transparent"
//               }`}
//             >
//               Notification
//             </span>
//             <span
//               onClick={() => setActiveTab("schedules")}
//               className={`cursor-pointer flex items-center font-semibold text-secondary text-[14px] ${
//                 activeTab === "schedules"
//                   ? "border-b-2 border-[#24546d]"
//                   : "border-transparent"
//               }`}
//             >
//               <FaCalendarAlt className="mr-2" /> Schedules
//             </span>
//           </div>

//           <div>
//             {activeTab === "notification" && content}
//             {activeTab === "schedules" && content}
//           </div>
//         </div>
//       </div>

//       {/* Statistics + Weekly */}
//       <div className="grid justify-between space-x-3 lg:grid-cols-2 grid-cols-1 mt-5 space-y-5 lg:space-y-0">
//         <div className="bg-white w-full h-auto p-2 lg:h-[420px] rounded-lg shadow-md flex flex-col">
//           <h1 className="text-[#24546d] pt-5 text-[18px] font-bold text-center mb-4">
//             Today's Statistics
//           </h1>

//           <div className="flex justify-center lg:pt-10 mb-4">
//             <div
//               className="bg-white shadow-md w-[140px] md:w-[180px] text-center h-[80px] md:h-[100px] pt-[15px] mr-2 md:mr-4"
//               style={{ borderRadius: "12px" }}
//             >
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 Remaining
//               </span>
//               <br />
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 {fmtHrsMin(remainingSecs)}
//               </span>
//             </div>
//             <div
//               className="bg-white shadow-md w-[140px] md:w-[180px] text-center h-[80px] md:h-[100px] pt-[15px]"
//               style={{ borderRadius: "12px" }}
//             >
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 OverTime
//               </span>
//               <br />
//               <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//                 {totalOvertimeHrs} Hrs
//               </span>
//             </div>
//           </div>

//           <div
//             className="bg-white shadow-md w-[140px] md:w-[180px] ml-auto mr-auto mt-[20px] md:mt-[30px] h-[80px] md:h-[100px] pt-[15px]"
//             style={{ borderRadius: "12px" }}
//           >
//             <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//               Break
//             </span>
//             <br />
//             <span className="text-gray-950 font-semibold text-[14px] md:text-[16px]">
//               {fmtHrsMin(totalBreakSecs)}
//             </span>
//           </div>

//           <div className="flex justify-center mt-6">
//             <span
//               className={`px-3 py-1 rounded-full text-xs font-medium ${
//                 isLive
//                   ? "bg-green-100 text-green-700"
//                   : earliestPunchIn
//                   ? "bg-blue-100 text-blue-700"
//                   : "bg-gray-100 text-gray-600"
//               }`}
//             >
//               {isLive
//                 ? "Currently Working"
//                 : earliestPunchIn
//                 ? "Session Completed"
//                 : "Not Punched In"}
//             </span>
//           </div>
//         </div>

//         {/* Weekly hours */}
//         <div className="bg-white shadow-md w-auto h-[420px] rounded-lg">
//           <div className="flex flex-col h-full">
//             <div className="flex justify-between items-center mb-4 px-2 md:px-4">
//               <span className="text-[#2A546D] pt-5 justify-center flex text-[14px] md:text-[18px] font-bold">
//                 Weekly Working Hours
//               </span>
//               <select className="py-2 mt-10 bg-[#2A546D] outline-none text-white pl-2 rounded-lg md:mt-4">
//                 <option>This Week</option>
//               </select>
//             </div>
//             <div className="flex flex-grow px-2 md:px-4">
//               <div className="flex flex-col justify-between pr-2 md:pr-4 border-r border-gray-300">
//                 {[12, 10, 8, 6, 4, 2, 0].map((hour) => (
//                   <div
//                     className="text-gray-600 text-[8px] md:text-[10px] lg:text-xs"
//                     key={hour}
//                   >
//                     {hour}
//                   </div>
//                 ))}
//               </div>
//               <div className="flex flex-grow items-end">
//                 <div className="flex flex-grow justify-between">
//                   {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => {
//                     const heights = ["90%", "90%", "80%", "90%", "70%"];
//                     return (
//                       <div className="flex-1 mx-0.5 md:mx-1" key={day}>
//                         <div className="relative bg-gray-200 w-[10px] md:w-[15px] lg:w-[20px] rounded-lg overflow-hidden h-[300px] ml-[10px] md:ml-[20px] lg:ml-[30px]">
//                           <div
//                             className="absolute bottom-0 left-0 w-full bg-[#2196f3] rounded-t-lg"
//                             style={{ height: heights[index] }}
//                           />
//                         </div>
//                         <div className="text-center text-[8px] md:text-[10px] lg:text-xs text-gray-600 mt-1">
//                           {day}
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Upcoming Holidays */}
//       <div className="w-full h-auto mt-5 rounded-lg">
//         <div className="grid grid-cols-1 bg-[#2a546d] md:grid-cols-2 items-center h-full py-10 rounded-lg">
//           <div className="text-center">
//             <h1 className="text-white text-lg md:text-[20px] font-semibold mb-3 md:mb-0">
//               Upcoming Holidays
//             </h1>
//           </div>
//           <div className="text-center">
//             <Link onClick={onHoliday}>
//               <button className="bg-white text-black w-auto px-10 py-2 rounded-[5px] mt-3 md:mt-0">
//                 View All
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* On Going Projects */}
//       <div className="bg-white shadow-lg h-auto mt-[18px] rounded-lg min-h-[460px]">
//         <div className="flex flex-row justify-between p-3">
//           <h1 className="text-[#2A546D] mt-[20px] font-semibold text-wrap text-[18px]">
//             On Going Projects
//           </h1>
//           <div className="flex items-center space-x-2 mt-6">
//             <FaCircleChevronLeft
//               onClick={handleScrollLeft}
//               className="text-[#2A546D] cursor-pointer text-xl lg:text-2xl"
//             />
//             <FaCircleChevronRight
//               onClick={handleScrollRight}
//               className="text-[#2A546D] cursor-pointer text-xl lg:text-2xl"
//             />
//           </div>
//         </div>

//         {projectsLoading && (
//           <div className="px-6 pb-6 text-gray-500 text-sm">
//             Loading projects…
//           </div>
//         )}

//         {!projectsLoading && projectsError && (
//           <div className="mx-4 mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//             {projectsError}
//           </div>
//         )}

//         {!projectsLoading && !projectsError && projects.length === 0 && (
//           <div className="px-6 pb-6 text-gray-500 text-sm">
//             No ongoing projects assigned yet.
//           </div>
//         )}

//         {!projectsLoading && !projectsError && projects.length > 0 && (
//           <div
//             className="flex overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] py-4 mx-4 space-x-4"
//             ref={containerRef}
//           >
//             {projects.map((project) => (
//               <div
//                 key={project.id}
//                 className="bg-white shadow-lg w-[250px] py-4 sm:w-[300px] lg:w-[350px] min-h-[190px] flex-shrink-0"
//               >
//                 <div className="bg-[#2A546D] w-full h-[40px] rounded-br-lg">
//                   <h1 className="text-white p-2">
//                     Deadline: {project.deadline}
//                   </h1>
//                 </div>
//                 <h1 className="text-[#2A546D] font-semibold p-2 text-[14px] sm:text-[16px]">
//                   {project.title}
//                 </h1>
//                 <p className="text-[#2A546D] text-[14px] sm:text-[16px] pl-3 pb-[20px]">
//                   {project.description || "No description"}
//                 </p>
//                 <div className="flex pb-[20px] flex-wrap gap-2">
//                   <button className="bg-[#2A546D] bg-opacity-25 ml-[10px] rounded-lg text-[#2A546D] h-[43px] w-[140px] sm:w-[150px]">
//                     {project.totalTasks} total tasks
//                   </button>
//                   <button className="bg-[#2A546D] bg-opacity-25 ml-[10px] rounded-lg text-[#2A546D] h-[43px] w-[140px] sm:w-[150px]">
//                     {project.completedTasks} completed tasks
//                   </button>
//                 </div>
//                 {project.leader && (
//                   <div className="flex items-center">
//                     <p className="text-[#2A546D] pl-3">Project Leader:</p>
//                     <div className="flex pl-[10px] sm:pl-[20px]">
//                       <img
//                         className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover"
//                         src={project.leader.img}
//                         alt={project.leader.name || "leader"}
//                         title={project.leader.name}
//                         onError={(e) =>
//                           handleImgError(e, project.leader?.name)
//                         }
//                       />
//                     </div>
//                   </div>
//                 )}
//                 {project.members.length > 0 && (
//                   <div className="flex items-center">
//                     <p className="text-[#2A546D] pl-3">Members:</p>
//                     <div className="flex pl-[10px] sm:pl-[20px] -space-x-4">
//                       {project.members.slice(0, 5).map((m) => (
//                         <img
//                           key={m.id ?? m.name}
//                           className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover"
//                           src={m.img}
//                           alt={m.name || "member"}
//                           title={m.name}
//                           onError={(e) => handleImgError(e, m.name)}
//                         />
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Employee of the Month */}
//       <div className="rounded-lg shadow-lg w-auto mt-10 h-auto mx-auto lg:mx-0 px-4 lg:px-0">
//         <div className="flex flex-col bg-[#2a546d] items-start p-4 md:p-6 rounded-xl">
//           <div className="flex items-center mb-4">
//             <img
//               className="w-12 h-12 rounded-full border-2 border-white"
//               src={importantprofilepic}
//               alt="Profile"
//             />
//             <h1 className="text-white text-lg md:text-xl pl-4 font-semibold">
//               priya
//             </h1>
//           </div>
//           <p className="text-white font-semibold text-lg md:text-xl mb-2">
//             Employee of the Month
//           </p>
//           <p className="text-white font-normal text-sm md:text-base">
//             We are really proud of the difference you have made which gives
//             everybody the reason to applaud & appreciate.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default EmployeDashboard;



/* eslint-disable react/prop-types */
import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import importantprofilepic from "../../../assets/hr/employee/profile/profile.jpg";
import { GoArrowUpRight } from "react-icons/go";

// ✅ Icons from react-icons/fa (FA v5)
import {
  FaCalendarAlt,
  FaSignInAlt,
  FaSignOutAlt,
  FaClock,
  FaCoffee,
  FaTrophy,
} from "react-icons/fa";

// ✅ Chevron icons live in fa6 (FA v6)
import { FaCircleChevronLeft, FaCircleChevronRight } from "react-icons/fa6";

import { useSelector, useDispatch } from "react-redux";
import {
  fetchAttendance,
  selectAttendanceList,
} from "../../../store/slices/attendanceSlice";
import {
  activitiesAPI,
  projectsAPI,
  notificationsAPI,
} from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

// ---------- config ----------
const OFFICE_HOURS = 9;
const SESSION_KEY = "attendance.session";
const NOTIF_POLL_MS = 30000;

// ---------- helpers ----------
const loadSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || typeof s !== "object") return null;
    return s;
  } catch {
    return null;
  }
};

const secondsToParts = (secs) => {
  secs = Math.max(0, Math.floor(secs));
  return {
    hours: Math.floor(secs / 3600),
    minutes: Math.floor((secs % 3600) / 60),
    seconds: secs % 60,
  };
};

const fmtHrsMin = (secs) => {
  const { hours, minutes } = secondsToParts(secs);
  return `${hours}h ${minutes}m`;
};

const fmtTimeOfDay = (ms) => {
  if (!ms) return "—";
  return new Date(ms).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const fmtDeadline = (raw) => {
  if (!raw) return "—";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return String(raw);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const fmtWhen = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return d.toLocaleDateString();
};

const avatarFor = (name, primaryHex = "#0098F1") => {
  const hex = (primaryHex || "#0098F1").replace("#", "");
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
    name || "?"
  )}`;
};

const avatarForActor = (actor, primaryHex) =>
  actor?.profile_image || avatarFor(actor?.name, primaryHex);

const firstDefined = (...vals) =>
  vals.find((v) => v !== undefined && v !== null);

const pickArray = (...candidates) =>
  candidates.find((c) => Array.isArray(c)) ?? [];

const unwrapList = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw?.data)) return raw.data;
  if (Array.isArray(raw?.projects)) return raw.projects;
  if (Array.isArray(raw?.items)) return raw.items;
  if (Array.isArray(raw?.results)) return raw.results;
  return [];
};

const normalizeMember = (m, primaryHex) => {
  if (!m) return null;
  const name =
    m.name ||
    m.user_name ||
    m.userName ||
    m.full_name ||
    m.fullName ||
    [m.firstName, m.lastName].filter(Boolean).join(" ") ||
    "";
  return {
    id: firstDefined(m.id, m.user_id, m.userId),
    name,
    img:
      firstDefined(
        m.profile_image,
        m.profileImage,
        m.profile_pic,
        m.profilePic,
        m.avatar
      ) || avatarFor(name, primaryHex),
  };
};

const normalizeProject = (p, primaryHex) => {
  const rawMembers = pickArray(
    p?.team?.members,
    p?.members,
    p?.employees,
    p?.team_members,
    p?.teamMembers,
    p?.assignees
  );
  const members = rawMembers
    .map((m) => normalizeMember(m, primaryHex))
    .filter(Boolean);

  const rawLeader = firstDefined(
    p?.teamLead,
    p?.team_lead,
    p?.leader,
    p?.project_leader,
    p?.projectLead,
    p?.lead
  );
  const leader = normalizeMember(rawLeader, primaryHex) || members[0] || null;

  const total = firstDefined(
    p?.total_tasks,
    p?.totalTasks,
    p?.tasks_total,
    p?.total
  ) ?? 0;
  const completed = firstDefined(
    p?.completed_tasks,
    p?.completedTasks,
    p?.tasks_completed,
    p?.completed
  ) ?? 0;

  return {
    id:
      firstDefined(p?.id, p?.project_id, p?.projectId) ??
      `tmp-${Math.random().toString(36).slice(2, 10)}`,
    title:
      p?.title || p?.name || p?.projectName || p?.project_name || "Untitled",
    description:
      p?.description || p?.project_description || p?.details || "",
    deadline: fmtDeadline(
      firstDefined(p?.deadline, p?.end_date, p?.endDate, p?.due_date, p?.dueDate)
    ),
    totalTasks: total,
    completedTasks: completed,
    progressPct: total > 0 ? Math.round((completed / total) * 100) : (p?.progress ?? 0),
    status: p?.status ?? "",
    leader,
    members,
  };
};

const handleImgError = (e, name, primaryHex) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = avatarFor(name, primaryHex);
};

const SCHEDULE_TYPES = new Set(["new_event", "new_holiday"]);
const translateNotifLink = (link) => (link ? link : null);

// ---------- SVG Progress Ring ----------
const ProgressRing = ({ value, max, size = 90, stroke = 8, color = "var(--primary)" }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const offset = circumference * (1 - pct);

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(148,163,184,0.18)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1)" }}
      />
    </svg>
  );
};

// ---------- component ----------
function EmployeDashboard({ onViewProfile, onLeave, onHoliday }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const u = auth.user || {};
  const employeeId = u.employeeId || u.employee_id || "";
  const employeeName = `${u.firstName || ""} ${u.lastName || ""}`.trim();

  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const attendanceList = useSelector(selectAttendanceList) || [];

  const [session, setSession] = useState(() => loadSession());
  const [now, setNow] = useState(Date.now());

  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState("notification");

  const [rawProjects, setRawProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  const projects = useMemo(
    () => rawProjects.map((p) => normalizeProject(p, primaryHex)),
    [rawProjects, primaryHex]
  );

  const [notifications, setNotifications] = useState([]);
  const [notifUnread, setNotifUnread] = useState(0);
  const [notifLoading, setNotifLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchAttendance());
  }, [dispatch]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setSession(loadSession()), 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setProjectsLoading(true);
      setProjectsError("");

      let list = [];

      try {
        const res = await activitiesAPI.myProjects();
        list = unwrapList(res?.data);
      } catch (err) {
        console.debug(
          "[dashboard] my-projects failed:",
          err?.response?.status,
          err?.message
        );
      }

      if (list.length === 0) {
        try {
          const res = await projectsAPI.getAll();
          list = unwrapList(res?.data);
        } catch (err) {
          if (!cancelled) {
            setProjectsError(
              err?.response?.data?.detail ||
                err?.response?.data?.message ||
                "Could not load ongoing projects"
            );
          }
          if (!cancelled) setProjectsLoading(false);
          return;
        }
      }

      if (!cancelled) setRawProjects(list);
      if (!cancelled) setProjectsLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const loadNotifications = useCallback(async () => {
    try {
      const { data } = await notificationsAPI.list({ limit: 15 });
      setNotifications(data?.items || []);
      setNotifUnread(data?.unread || 0);
    } catch (err) {
      console.debug("[dashboard] notifications failed:", err?.message);
    } finally {
      setNotifLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
    const id = setInterval(loadNotifications, NOTIF_POLL_MS);
    return () => clearInterval(id);
  }, [loadNotifications]);

  const handleNotifClick = async (n) => {
    try {
      if (!n.is_read) {
        await notificationsAPI.markOneRead(n.id);
        setNotifications((prev) =>
          prev.map((x) => (x.id === n.id ? { ...x, is_read: true } : x))
        );
        setNotifUnread((x) => Math.max(0, x - 1));
      }
    } catch {
      /* ignore */
    }
    const target = translateNotifLink(n.link);
    if (target) navigate(target);
  };

  const visibleNotifications =
    activeTab === "schedules"
      ? notifications.filter((n) => SCHEDULE_TYPES.has(n.type))
      : notifications;

  // ---- attendance math ----
  const today = new Date();
  const todayRecords = attendanceList.filter(
    (r) =>
      r.employeeId === employeeId &&
      r.punchIn &&
      isSameDay(new Date(r.punchIn), today)
  );

  const isLive = !!session?.isPunchedIn;
  const sessionPunchIn = session?.punchInAt || null;
  const sessionPunchOut = session?.punchOutAt || null;

  let liveWorkingSecs = 0;
  let liveBreakSecs = 0;
  if (isLive && sessionPunchIn) {
    const totalSecs = Math.floor((now - sessionPunchIn) / 1000);
    liveBreakSecs =
      (session.breakSecondsTotal || 0) +
      (session.breakStartAt
        ? Math.floor((now - session.breakStartAt) / 1000)
        : 0);
    liveWorkingSecs = Math.max(0, totalSecs - liveBreakSecs);
  }

  const completedWorkSecs = todayRecords.reduce(
    (s, r) =>
      s +
      (r.workingHours || 0) * 3600 +
      (r.workingMinutes || 0) * 60 +
      (r.workingSeconds || 0),
    0
  );
  const completedBreakSecs = todayRecords.reduce(
    (s, r) =>
      s +
      (r.breakHours || 0) * 3600 +
      (r.breakMinutes || 0) * 60 +
      (r.breakSeconds || 0),
    0
  );
  const completedOvertimeHrs = todayRecords.reduce(
    (s, r) => s + (r.overtime || 0),
    0
  );

  const totalWorkingSecs = completedWorkSecs + liveWorkingSecs;
  const totalBreakSecs = completedBreakSecs + liveBreakSecs;
  const remainingSecs = Math.max(0, OFFICE_HOURS * 3600 - totalWorkingSecs);
  const workedPct = Math.min(
    100,
    Math.round((totalWorkingSecs / (OFFICE_HOURS * 3600)) * 100)
  );

  const liveOvertimeHrs =
    totalWorkingSecs / 3600 > OFFICE_HOURS
      ? Math.floor(totalWorkingSecs / 3600) - OFFICE_HOURS
      : 0;
  const totalOvertimeHrs = completedOvertimeHrs + liveOvertimeHrs;

  const earliestPunchIn = (() => {
    const times = todayRecords
      .map((r) => (r.punchIn ? new Date(r.punchIn).getTime() : null))
      .filter(Boolean);
    if (sessionPunchIn) times.push(sessionPunchIn);
    return times.length ? Math.min(...times) : null;
  })();

  const latestPunchOut = (() => {
    const times = todayRecords
      .map((r) => (r.punchOut ? new Date(r.punchOut).getTime() : null))
      .filter(Boolean);
    if (!isLive && sessionPunchOut) times.push(sessionPunchOut);
    return times.length ? Math.max(...times) : null;
  })();

  const handleScrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -600, behavior: "smooth" });
    }
  };
  const handleScrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 600, behavior: "smooth" });
    }
  };

  return (
    <div className="p-4 mt-4 pb-10">
      {/* ─── Advanced CSS: entry + micro-interactions ─── */}
      <style>{`
        @keyframes emp-fade-up {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes emp-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .emp-enter { animation: emp-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .emp-hover-lift { transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease; }
        .emp-hover-lift:hover { transform: translateY(-4px); }
      `}</style>

      {/* ─── Page Header ─── */}
      <div className="emp-enter flex flex-col md:flex-row justify-between items-start md:items-end gap-3 mb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.15em] text-slate-400 font-semibold">
            Employee · Dashboard
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1 tracking-tight">
            Good{" "}
            {new Date().getHours() < 12
              ? "morning"
              : new Date().getHours() < 18
              ? "afternoon"
              : "evening"}
            ,
            <span className="text-primary ml-1">
              {(employeeName || "User").split(" ")[0]}
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Here's what's happening with your work today.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md bg-white/70 border border-white/60 shadow-sm">
          <FaCalendarAlt className="text-primary text-xs" />
          <span className="text-sm font-semibold text-slate-700">
            {today.toLocaleDateString("en-GB", {
              weekday: "short",
              day: "numeric",
              month: "short",
            })}
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          Row 1 — Welcome / Attendance / Notifications
          ═══════════════════════════════════════════════════════════ */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* ── Welcome hero card ── */}
        <div
          className="emp-enter emp-hover-lift relative flex flex-col items-center justify-center p-6 rounded-2xl h-[340px] text-center overflow-hidden border border-white/20 backdrop-blur-xl"
          style={{
            animationDelay: "60ms",
            background: `linear-gradient(135deg,
              rgba(var(--primary-rgb), 0.96) 0%,
              rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85) 100%)`,
            boxShadow:
              "0 24px 60px -12px rgba(var(--primary-rgb), 0.45), inset 0 1px 0 rgba(255,255,255,0.25)",
          }}
        >
          <div
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/15 blur-3xl pointer-events-none animate-pulse"
            style={{ animationDuration: "5s" }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none animate-pulse"
            style={{ animationDuration: "7s" }}
          />

          <div className="relative">
            <div className="p-[3px] rounded-full bg-gradient-to-br from-white/60 to-white/10 backdrop-blur-md shadow-xl">
              <img
                src={importantprofilepic}
                className="rounded-full h-[84px] w-[84px] object-cover border-2 border-white/40"
                alt="Profile"
              />
            </div>
            {isLive && (
              <span className="absolute top-1 right-1 flex h-[18px] w-[18px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-[18px] w-[18px] bg-emerald-500 border-[3px] border-white shadow-md" />
              </span>
            )}
          </div>

          <p className="relative text-[10px] uppercase tracking-[0.2em] text-white/70 font-bold mt-4">
            Welcome back
          </p>
          <h2 className="relative text-xl lg:text-2xl font-bold text-white drop-shadow-md mt-1 tracking-tight">
            {employeeName || "User"}
          </h2>

          <div className="relative mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md bg-white/15 border border-white/30 shadow-inner">
            {isLive ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                  Working · {fmtHrsMin(totalWorkingSecs)}
                </span>
              </>
            ) : earliestPunchIn ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
                <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                  Done · {fmtHrsMin(totalWorkingSecs)}
                </span>
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                <span className="text-[11px] font-bold text-white/85 uppercase tracking-wider">
                  Not punched in
                </span>
              </>
            )}
          </div>

          <div className="relative flex gap-2 mt-5">
            <button
              onClick={onViewProfile}
              className="px-5 py-2 rounded-xl font-bold text-[13px] text-slate-900
                         backdrop-blur-md bg-white/95 border border-white/60
                         hover:bg-white active:scale-95
                         shadow-lg shadow-black/20
                         transition-all duration-200"
            >
              View Profile
            </button>
            <button
              onClick={onLeave}
              className="px-5 py-2 rounded-xl font-bold text-[13px] text-white
                         bg-white/15 backdrop-blur-md border border-white/30
                         hover:bg-white/25 active:scale-95
                         transition-all duration-200"
            >
              Apply Leave
            </button>
          </div>
        </div>

        {/* ── Attendance card ── */}
        <div
          className="emp-enter emp-hover-lift backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl p-5 shadow-lg shadow-black/5 w-full lg:h-[340px] flex flex-col"
          style={{ animationDelay: "120ms" }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-slate-800 text-[16px] font-bold tracking-tight">
              Today's Attendance
            </h2>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Live
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4 flex-1">
            <div className="rounded-xl h-[92px] flex flex-col justify-between p-3 backdrop-blur-md bg-white/60 border border-white/60 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-lg bg-teal-50 flex items-center justify-center">
                  <FaSignInAlt className="text-teal-600 text-[11px]" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Punch In
                </span>
              </div>
              <p className="text-teal-600 text-[17px] font-extrabold tracking-tight">
                {fmtTimeOfDay(earliestPunchIn)}
              </p>
            </div>

            <div className="rounded-xl h-[92px] flex flex-col justify-between p-3 backdrop-blur-md bg-white/60 border border-white/60 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-lg bg-pink-50 flex items-center justify-center">
                  <FaSignOutAlt className="text-pink-600 text-[11px]" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Punch Out
                </span>
              </div>
              <p className="text-pink-600 text-[17px] font-extrabold tracking-tight">
                {isLive ? "—" : fmtTimeOfDay(latestPunchOut)}
              </p>
            </div>

            <div className="rounded-xl h-[92px] flex flex-col justify-between p-3 backdrop-blur-md bg-white/60 border border-white/60 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <FaClock className="text-emerald-600 text-[11px]" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Worked
                </span>
              </div>
              <p className="text-emerald-600 text-[17px] font-extrabold tracking-tight">
                {fmtHrsMin(totalWorkingSecs)}
              </p>
            </div>

            <div className="rounded-xl h-[92px] flex flex-col justify-between p-3 backdrop-blur-md bg-white/60 border border-white/60 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-lg bg-purple-50 flex items-center justify-center">
                  <FaCoffee className="text-purple-600 text-[11px]" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Break
                </span>
              </div>
              <p className="text-purple-600 text-[17px] font-extrabold tracking-tight">
                {fmtHrsMin(totalBreakSecs)}
              </p>
            </div>
          </div>

          <Link
            onClick={onLeave}
            className="mt-3 flex items-center justify-center gap-1.5 text-[13px] font-bold text-primary hover:text-primary-hover transition-colors group cursor-pointer"
          >
            Apply Leave
            <GoArrowUpRight className="text-[13px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* ── Notifications card ── */}
        <div
          className="emp-enter emp-hover-lift backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl p-5 shadow-lg shadow-black/5 w-full lg:h-[340px] flex flex-col"
          style={{ animationDelay: "180ms" }}
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-bold text-slate-800 tracking-tight">
                Important
              </h2>
              {notifUnread > 0 && (
                <span className="bg-rose-500 text-white text-[10px] font-bold rounded-full min-w-[20px] h-[20px] flex items-center justify-center px-1.5 shadow-sm shadow-rose-500/40">
                  {notifUnread > 99 ? "99+" : notifUnread}
                </span>
              )}
            </div>
            <button
              onClick={() => navigate("/notifications")}
              className="text-[12px] font-bold text-primary hover:text-primary-hover transition-colors flex items-center gap-0.5 group"
            >
              View More
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </button>
          </div>

          <div className="flex gap-1 mt-3 p-1 rounded-xl bg-white/60 border border-white/50">
            <button
              onClick={() => setActiveTab("notification")}
              className={`flex-1 py-1.5 rounded-lg text-[12px] font-bold transition-all duration-200 ${
                activeTab === "notification"
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Notifications
            </button>
            <button
              onClick={() => setActiveTab("schedules")}
              className={`flex-1 py-1.5 rounded-lg text-[12px] font-bold transition-all duration-200 flex items-center justify-center gap-1 ${
                activeTab === "schedules"
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <FaCalendarAlt size={10} />
              Schedules
            </button>
          </div>

          <div className="mt-2 flex-1 overflow-y-auto scrollbar-thin -mx-1 px-1">
            {notifLoading && (
              <p className="text-sm text-slate-500 text-center py-6">Loading…</p>
            )}

            {!notifLoading && visibleNotifications.length === 0 && (
              <p className="text-sm text-slate-500 text-center py-6">
                {activeTab === "schedules"
                  ? "No upcoming events or holidays"
                  : "No notifications yet"}
              </p>
            )}

            {!notifLoading &&
              visibleNotifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => handleNotifClick(n)}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl cursor-pointer transition-all duration-150 mb-1 group ${
                    !n.is_read
                      ? "bg-primary-soft/50 hover:bg-primary-soft/70 border border-primary-border/30"
                      : "hover:bg-white/70 border border-transparent"
                  }`}
                >
                  <img
                    src={avatarForActor(n.actor, primaryHex)}
                    alt={n.actor?.name || "system"}
                    className="rounded-full h-[34px] w-[34px] flex-shrink-0 object-cover border border-white/60 shadow-sm group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = avatarFor("?", primaryHex);
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-slate-800 truncate">
                      {n.title}
                    </p>
                    {n.body && (
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {n.body}
                      </p>
                    )}
                    <span className="text-[10px] text-slate-400 mt-1 block font-medium">
                      {fmtWhen(n.created_at)}
                      {n.actor?.name && ` · ${n.actor.name}`}
                    </span>
                  </div>
                  {!n.is_read && (
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0 shadow-sm shadow-primary/50 animate-pulse" />
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          Row 2 — Statistics / Weekly Hours
          ═══════════════════════════════════════════════════════════ */}
      <div className="grid lg:grid-cols-2 grid-cols-1 mt-5 gap-4">
        {/* Statistics */}
        <div
          className="emp-enter emp-hover-lift backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl p-5 lg:h-[440px] shadow-lg shadow-black/5 flex flex-col"
          style={{ animationDelay: "240ms" }}
        >
          <h2 className="text-[16px] font-bold text-slate-800 tracking-tight mb-4">
            Today's Progress
          </h2>

          <div className="flex items-center justify-center flex-1">
            <div className="relative">
              <ProgressRing
                value={totalWorkingSecs}
                max={OFFICE_HOURS * 3600}
                size={180}
                stroke={16}
                color="var(--primary)"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-slate-800 tracking-tight">
                  {workedPct}
                  <span className="text-xl text-slate-400">%</span>
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                  of {OFFICE_HOURS}h day
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="rounded-xl p-3 bg-white/60 border border-white/60 backdrop-blur-md text-center">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Remaining
              </p>
              <p className="text-[14px] font-extrabold text-slate-800 mt-0.5">
                {fmtHrsMin(remainingSecs)}
              </p>
            </div>
            <div className="rounded-xl p-3 bg-white/60 border border-white/60 backdrop-blur-md text-center">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Overtime
              </p>
              <p className="text-[14px] font-extrabold text-amber-600 mt-0.5">
                {totalOvertimeHrs}h
              </p>
            </div>
            <div className="rounded-xl p-3 bg-white/60 border border-white/60 backdrop-blur-md text-center">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Break
              </p>
              <p className="text-[14px] font-extrabold text-purple-600 mt-0.5">
                {fmtHrsMin(totalBreakSecs)}
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border ${
                isLive
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : earliestPunchIn
                  ? "bg-primary-soft text-primary border-primary-border"
                  : "bg-slate-100 text-slate-600 border-slate-200"
              }`}
            >
              {isLive && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              )}
              {isLive
                ? "Currently Working"
                : earliestPunchIn
                ? "Session Completed"
                : "Not Punched In"}
            </span>
          </div>
        </div>

        {/* Weekly hours */}
        <div
          className="emp-enter emp-hover-lift backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-lg shadow-black/5 lg:h-[440px] flex flex-col"
          style={{ animationDelay: "300ms" }}
        >
          <div className="flex justify-between items-center p-5 pb-2">
            <h2 className="text-[16px] font-bold text-slate-800 tracking-tight">
              Weekly Hours
            </h2>
            <select className="py-1.5 px-3 bg-primary text-primary-foreground text-[12px] font-bold rounded-lg outline-none cursor-pointer shadow-sm hover:bg-primary-hover transition-colors border border-primary-border">
              <option>This Week</option>
            </select>
          </div>

          <div className="flex flex-grow px-5 pb-5">
            <div className="flex flex-col justify-between pr-3 border-r border-slate-200/60 py-2">
              {[12, 10, 8, 6, 4, 2, 0].map((hour) => (
                <div key={hour} className="text-slate-400 text-[10px] font-semibold">
                  {hour}
                </div>
              ))}
            </div>

            <div className="flex flex-grow items-end pl-2">
              <div className="flex flex-grow justify-between">
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => {
                  const heights = ["92%", "88%", "78%", "90%", "68%"];
                  const isToday = index === new Date().getDay() - 1;
                  return (
                    <div className="flex-1 mx-1 md:mx-2 group" key={day}>
                      <div className="relative w-[16px] md:w-[22px] lg:w-[26px] rounded-lg overflow-hidden h-[270px] mx-auto bg-slate-100/70 backdrop-blur-sm border border-white/40 shadow-inner">
                        <div
                          className="absolute bottom-0 left-0 w-full rounded-t-lg transition-all duration-300 group-hover:brightness-110"
                          style={{
                            height: heights[index],
                            background:
                              "linear-gradient(to top, rgba(var(--primary-rgb), 1) 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.75) 100%)",
                            boxShadow:
                              "inset 0 1px 0 rgba(255,255,255,0.4), 0 -2px 8px rgba(var(--primary-rgb), 0.3)",
                          }}
                        />
                      </div>
                      <div
                        className={`text-center text-[10px] font-bold mt-2 ${
                          isToday ? "text-primary" : "text-slate-500"
                        }`}
                      >
                        {day}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          Holidays Banner
          ═══════════════════════════════════════════════════════════ */}
      <div className="emp-enter emp-hover-lift mt-5" style={{ animationDelay: "360ms" }}>
        <div
          className="grid grid-cols-1 md:grid-cols-2 items-center rounded-2xl py-7 px-7 border border-white/20 backdrop-blur-xl relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg,
              rgba(var(--primary-rgb), 0.94) 0%,
              rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85) 100%)`,
            boxShadow:
              "0 24px 60px -16px rgba(var(--primary-rgb), 0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
          }}
        >
          <div
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/15 blur-3xl pointer-events-none animate-pulse"
            style={{ animationDuration: "6s" }}
          />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />

          <div className="relative">
            <h3 className="text-white text-xl md:text-2xl font-bold tracking-tight drop-shadow-sm">
              Upcoming Holidays
            </h3>
            <p className="text-white/80 text-sm mt-1">
              Plan your time off in advance
            </p>
          </div>
          <div className="relative md:text-right mt-4 md:mt-0">
            <Link onClick={onHoliday}>
              <button className="backdrop-blur-md bg-white/95 border border-white/60 text-slate-900 px-7 py-2.5 rounded-xl font-bold text-sm hover:bg-white active:scale-95 shadow-lg shadow-black/20 transition-all duration-200">
                View All →
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          On Going Projects
          ═══════════════════════════════════════════════════════════ */}
      <div
        className="emp-enter backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-lg shadow-black/5 mt-5 min-h-[480px]"
        style={{ animationDelay: "420ms" }}
      >
        <div className="flex justify-between items-center p-5 pb-2">
          <div>
            <h2 className="text-[18px] font-bold text-slate-800 tracking-tight">
              On Going Projects
            </h2>
            <p className="text-[12px] text-slate-500 mt-0.5">
              {projects.length} active{" "}
              {projects.length === 1 ? "project" : "projects"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleScrollLeft}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-primary
                         bg-white/70 border border-white/60 hover:bg-primary-soft active:scale-95
                         shadow-sm transition-all duration-200"
              aria-label="Scroll left"
            >
              <FaCircleChevronLeft className="text-lg" />
            </button>
            <button
              onClick={handleScrollRight}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-primary
                         bg-white/70 border border-white/60 hover:bg-primary-soft active:scale-95
                         shadow-sm transition-all duration-200"
              aria-label="Scroll right"
            >
              <FaCircleChevronRight className="text-lg" />
            </button>
          </div>
        </div>

        {projectsLoading && (
          <div className="px-6 pb-6 text-slate-500 text-sm">Loading projects…</div>
        )}

        {!projectsLoading && projectsError && (
          <div className="mx-4 mb-4 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
            {projectsError}
          </div>
        )}

        {!projectsLoading && !projectsError && projects.length === 0 && (
          <div className="px-6 pb-6 text-slate-500 text-sm">
            No ongoing projects assigned yet.
          </div>
        )}

        {!projectsLoading && !projectsError && projects.length > 0 && (
          <div
            className="flex overflow-x-auto scrollbar-thin py-4 mx-4 space-x-4"
            ref={containerRef}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="emp-hover-lift backdrop-blur-md bg-white/60 border border-white/60 rounded-2xl shadow-md shadow-black/5 w-[280px] sm:w-[320px] lg:w-[360px] flex-shrink-0 overflow-hidden flex flex-col"
              >
                <div
                  className="w-full h-[42px] flex items-center px-4"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(var(--primary-rgb), 0.95), rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.88))",
                  }}
                >
                  <p className="text-white text-[12px] font-bold drop-shadow-sm uppercase tracking-wider">
                    Deadline: {project.deadline}
                  </p>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-slate-800 font-bold text-[15px] sm:text-[16px] truncate">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-[13px] mt-1 line-clamp-2 leading-relaxed">
                    {project.description || "No description provided"}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span className="bg-primary-soft border border-primary-border text-primary rounded-md text-[10px] font-bold px-2 py-1">
                      {project.totalTasks} total
                    </span>
                    <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-md text-[10px] font-bold px-2 py-1">
                      {project.completedTasks} done
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Progress
                      </span>
                      <span className="text-[10px] font-bold text-primary">
                        {project.progressPct}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200/60 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${project.progressPct}%`,
                          background:
                            "linear-gradient(to right, rgba(var(--primary-rgb), 1), rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85))",
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/50 flex items-center justify-between">
                    {project.leader && (
                      <div className="flex items-center gap-2">
                        <img
                          className="w-7 h-7 rounded-full border-2 border-white shadow-sm object-cover"
                          src={project.leader.img}
                          alt={project.leader.name || "leader"}
                          title={project.leader.name}
                          onError={(e) =>
                            handleImgError(e, project.leader?.name, primaryHex)
                          }
                        />
                        <div>
                          <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">
                            Lead
                          </p>
                          <p className="text-[11px] text-slate-700 font-semibold truncate max-w-[100px]">
                            {project.leader.name || "—"}
                          </p>
                        </div>
                      </div>
                    )}

                    {project.members.length > 0 && (
                      <div className="flex -space-x-2">
                        {project.members.slice(0, 4).map((m) => (
                          <img
                            key={m.id ?? m.name}
                            className="w-6 h-6 rounded-full border-2 border-white shadow-sm object-cover"
                            src={m.img}
                            alt={m.name || "member"}
                            title={m.name}
                            onError={(e) => handleImgError(e, m.name, primaryHex)}
                          />
                        ))}
                        {project.members.length > 4 && (
                          <div className="w-6 h-6 rounded-full border-2 border-white bg-primary-soft text-primary flex items-center justify-center text-[9px] font-bold shadow-sm">
                            +{project.members.length - 4}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════════════════════════
          Employee of the Month
          ═══════════════════════════════════════════════════════════ */}
      <div className="emp-enter emp-hover-lift mt-5 mb-4" style={{ animationDelay: "480ms" }}>
        <div
          className="backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-7 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg,
              rgba(var(--primary-rgb), 0.94) 0%,
              rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85) 100%)`,
            boxShadow:
              "0 24px 60px -16px rgba(var(--primary-rgb), 0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
          }}
        >
          <div
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/15 blur-3xl pointer-events-none animate-pulse"
            style={{ animationDuration: "7s" }}
          />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />

          <div className="relative flex items-center gap-3 mb-3">
            <div className="p-[3px] rounded-full bg-gradient-to-br from-yellow-300/60 to-yellow-500/20 backdrop-blur-md shadow-lg">
              <img
                className="w-14 h-14 rounded-full object-cover border-2 border-white/40"
                src={importantprofilepic}
                alt="Profile"
              />
            </div>
            <div>
              <h2 className="text-white text-lg md:text-xl font-bold drop-shadow-sm tracking-tight">
                priya
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <FaTrophy className="text-yellow-300 text-[10px]" />
                <p className="text-white/80 text-[11px] font-bold uppercase tracking-wider">
                  Employee of the Month
                </p>
              </div>
            </div>
          </div>

          <p className="relative text-white/90 text-sm md:text-base leading-relaxed mt-3">
            We are really proud of the difference you have made which gives
            everybody the reason to applaud & appreciate. 🌟
          </p>
        </div>
      </div>
    </div>
  );
}

export default EmployeDashboard;