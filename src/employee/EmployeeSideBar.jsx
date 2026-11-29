// // /* eslint-disable no-unused-vars */
// // import React, { useState, useEffect } from "react";
// // import { IoMdMenu } from "react-icons/io";
// // import profile from "../employeeAssets/profile/boy.png";
// // import EmployeeNavBar from "./EmployeeNavBar";
// // // import Main from "./options/payslips/Main";
// // // import Attendance from "./options/attendance/Attendance";
// // import AllEmployees from "./options/allEmployees/AllEmployees";
// // import ApplyLeave from "./options/applyLeave/ApplyLeave";
// // import Main from "./options/payslips/Main";
// // import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
// // import Inbox from "./options/employe_inbox/EmployeInbox";
// // import {
// //   FaUsers,
// //   FaCalendarAlt,
// //   FaCalendarCheck,
// //   FaTasks,
// //   FaMoneyCheckAlt,
// //   FaSignOutAlt,
// //   FaProjectDiagram,
// //   FaClipboardList,
// //   FaGavel,
// //   FaTicketAlt,
// // } from "react-icons/fa";
// // import { FaEnvelope } from "react-icons/fa";
// // import { BsCalendarEvent } from "react-icons/bs";
// // import { MdEvent } from "react-icons/md";
// // import { FaMoneyBillTransfer } from "react-icons/fa6";
// // import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// // import { PiHandDepositFill } from "react-icons/pi";
// // import { BsFileEarmarkSpreadsheet } from "react-icons/bs";
// // import SalaryStructure from "./options/payslips/SalaryStructure";
// // import Event from "./options/events/Events";
// // import Declaration from "./options/payslips/Declaration";
// // import BankAccount from "./options/payslips/BankAccount";
// // import Chat from "./options/chat/Chat";
// // import Rules from "./options/rules/Rules";
// // import ProjectList from "./options/projectList/ProjectList";
// // import Profile from "./options/profile/Profile";
// // import Tickets from "./options/tickets/Tickets";
// // import { useDispatch, useSelector } from "react-redux";
// //  //import { getEmployee, logout } from "../store/slices/employeeSlice";
// // import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
// // import { useNavigate } from "react-router-dom";
// // import { MdSpaceDashboard } from "react-icons/md";
// // import { ImProfile } from "react-icons/im";
// // import { TiMessages } from "react-icons/ti";
// // import Attendance from "./options/attendance/Attendance";
// // import Activities from "./options/employeActivites/EmployeeActivities";
// // const EmployeeSideBar = () => {
// //   const [activeTab, setActiveTab] = useState(
// //     localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
// //   );
// //   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
// //   const [openDropdown, setOpenDropdown] = useState(
// //     localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
// //   );
// //   const [tooltip, setTooltip] = useState({
// //     show: false,
// //     title: "",
// //     position: { x: 0, y: 0 },
// //   });
// //   const [profileImage, setProfileImage] = useState(profile);

// //   const handleImageUpload = (event) => {
// //     const file = event.target.files[0];
// //     if (file) {
// //       const reader = new FileReader();
// //       reader.onload = (e) => {
// //         setProfileImage(e.target.result); // Set the image URL
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   };

// //   const triggerFileInput = () => {
// //     document.getElementById("fileInput").click();
// //   };

// //   const jwt = localStorage.getItem("employeeJwt");
// //   const dispatch = useDispatch();
// //   const auth = useSelector((state) => state.auth);
// //   const navigate = useNavigate();

// //   const options = [
// //     { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },

// //     { title: "All Employees", icon: <FaUsers /> },
// //     { title: "Attendance", icon: <FaClipboardList /> },
// //     { title: "Apply Leave", icon: <FaCalendarCheck /> },
// //     { title: "Activities", icon: <FaTasks /> },
// //     { title: "Holidays", icon: <FaCalendarAlt /> },

// //     {
// //       title: "Payroll",
// //       icon: <FaMoneyCheckAlt />,
// //       subOptions: [
// //         { name: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
// //         { name: "Salary Structure", icon: <FaMoneyBillTransfer /> },
// //         { name: "Declaration", icon: <BsFileEarmarkSpreadsheet /> },
// //         { name: "Bank Account", icon: <PiHandDepositFill /> },
// //       ],
// //       showAlways: true,
// //     },
// //     { title: "Profile", icon: <ImProfile /> },

// //     { title: "Projects", icon: <FaProjectDiagram /> },
// //     { title: "Events", icon: <BsCalendarEvent /> },
// //     // { title: "Inbox", icon: <FaEnvelope /> },
// //     // { title: "Chats", icon: <TiMessages /> },

// //     { title: "Tickets", icon: <FaTicketAlt /> },
// //     { title: "Rules", icon: <FaGavel /> },
// //     { title: "Logout", icon: <FaSignOutAlt /> },
// //   ];

// //   useEffect(() => {
// //     if (jwt) {
// //       dispatch(getEmployee(jwt));
// //     }
// //   }, [jwt, auth.jwt, dispatch]);

// //   useEffect(() => {
// //     const handleResize = () => {
// //       if (window.innerWidth < 768) {
// //         setIsSidebarCollapsed(true);
// //       }
// //     };

// //     handleResize();
// //     window.addEventListener("resize", handleResize);

// //     return () => {
// //       window.removeEventListener("resize", handleResize);
// //     };
// //   }, []);

// //   const handleMouseOver = (event, title) => {
// //     if (isSidebarCollapsed) {
// //       const rect = event.currentTarget.getBoundingClientRect();
// //       setTooltip({
// //         show: true,
// //         title,
// //         position: { x: rect.right + 10, y: rect.top },
// //       });
// //     }
// //   };

// //   const handleSubOptionMouseOver = (event, subOptionTitle) => {
// //     event.stopPropagation();
// //     handleMouseOver(event, subOptionTitle);
// //   };

// //   const handleMouseOut = () => {
// //     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
// //   };

// //   const handleOptionClick = (option) => {
// //     if (option.subOptions) {
// //       const newDropdownState =
// //         openDropdown === option.title ? "" : option.title;
// //       setOpenDropdown(newDropdownState);
// //       localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
// //     } else {
// //       setActiveTab(option.title);
// //       localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
// //       setOpenDropdown("");
// //       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
// //       if (option.title === "Logout") {
// //         handleLogout();
// //       }
// //     }
// //   };

// //   const handleSubOptionClick = (event, subOption) => {
// //     event.stopPropagation();
// //     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.title);
// //     setActiveTab(subOption.name);
// //     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
// //   };

// //   const toggleSidebar = () => {
// //     if (window.innerWidth >= 768) {
// //       setIsSidebarCollapsed(!isSidebarCollapsed);
// //     }
// //   };

// //   const handleLogout = () => {
// //     dispatch(logout());
// //     localStorage.removeItem("employeeJwt");
// //     localStorage.removeItem("employee");
// //     localStorage.removeItem("EMPLOYEE_ACTIVE_TAB")
// //     navigate("/");
// //   };

// //   const handleIconClick = (iconTitle) => {
// //     setActiveTab(iconTitle);
// //     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle);
// //   };
// //   const handleSetActiveTab = (tab) => {
// //     setActiveTab(tab);
// //     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab);
// //   };

// //   return (
// //     <div className="relative bg-[#2A546D] bg-opacity-10">
// //       <EmployeeNavBar onIconClick={handleIconClick} options={options} />
// //       <div
// //         className={`flex flex-col h-screen fixed bg-[#2A546D] mr-20 transition-all duration-300 ${isSidebarCollapsed ? "w-16" : "w-[240px]"
// //           } pb-10 h-screen fixed z-10 top-0 overflow-y-auto overflow-x-hidden bg-[#2A546D] scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
// //       >
// //         <div className="flex flex-col pr-3 text-white">
// //           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
// //             <IoMdMenu
// //               className="text-white h-[30px] absolute top-4 cursor-pointer"
// //               onClick={toggleSidebar}
// //             />
// //           </div>
// //           <div>
// //             {!isSidebarCollapsed && (
// //               <>
// //                 <div className="flex items-center   w-64  relative top-0 pb-4 px-2">
// //                   <img
// //                     src={profileImage}
// //                     className="rounded-full w-[50px] h-[50px] cursor-pointer"
// //                     alt="Profile"
// //                     onClick={triggerFileInput}
// //                   />
// //                   <input
// //                     id="fileInput"
// //                     type="file"
// //                     accept="image/*"
// //                     style={{ display: "none" }}
// //                     onChange={handleImageUpload}
// //                   />
// //                   <p className="text-[16px] leading-4   font-bold text-wrap text-white pb-8 pl-2">
// //                     {/* Welcome{" "} */}
// //                     {auth.employee
// //                       ? auth.employee.firstName.toUpperCase() +
// //                       " " +
// //                       auth.employee.lastName.toUpperCase()
// //                       : "User Name"}
// //                   </p>
// //                 </div>
// //                 <div className=" flex relative bottom-10 left-14">
// //                   <p className="text-[16px] leading-4 text-wrap w-[180px]   text-white pl-2">
// //                     {auth.employee
// //                       ? auth.employee.designation
// //                       : "user designation"}
// //                   </p>
// //                 </div>
// //               </>
// //             )}
// //           </div>

// //           <div className="flex flex-col">
// //             {options.map((option, index) => (
// //               <div
// //                 key={index}
// //                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${activeTab === option.title ||
// //                     (option.subOptions && openDropdown === option.title)
// //                     ? "bg-white text-[#2A546D] rounded-r-3xl"
// //                     : "hover:bg-white hover:text-[#2A546D] rounded-r-3xl"
// //                   }`}
// //                 onClick={() => handleOptionClick(option)}
// //                 onMouseOver={(event) => handleMouseOver(event, option.title)}
// //                 onMouseOut={handleMouseOut}
// //               >
// //                 <div className="p-3 pl-4 text-[16px] flex items-center">
// //                   {option.icon}

// //                   {!isSidebarCollapsed && (
// //                     <span className="ml-3">{option.title}</span>
// //                   )}

// //                   {option.subOptions && !isSidebarCollapsed && (
// //                     <span className="ml-auto">
// //                       {openDropdown === option.title ? "▲" : "▼"}
// //                     </span>
// //                   )}
// //                 </div>

// //                 {option.subOptions && openDropdown === option.title && (
// //                   <div
// //                     className={`bg-[#2A546D] text-white transition-all duration-300`}
// //                   >
// //                     {option.subOptions.map((subOption, subIndex) => (
// //                       <div
// //                         key={subIndex}
// //                         className={`p-3 text-nowrap pl-4 flex items-center my-1 cursor-pointer ${activeTab === subOption.name
// //                             ? "bg-white bg-opacity-60 text-[#2A546D] rounded-r-full"
// //                             : "hover:bg-white hover:bg-opacity-60 hover:rounded-r-full hover:text-[#2A546D]"
// //                           }`}
// //                         onClick={(event) =>
// //                           handleSubOptionClick(event, subOption)
// //                         }
// //                         onMouseOver={(event) =>
// //                           handleSubOptionMouseOver(event, subOption.name)
// //                         }
// //                         onMouseOut={handleMouseOut}
// //                       >
// //                         <span className="mr-2">{subOption.icon}</span>
// //                         {!isSidebarCollapsed && (
// //                           <span className="text-[14px]">{subOption.name}</span>
// //                         )}
// //                       </div>
// //                     ))}
// //                   </div>
// //                 )}
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //       <div
// //         className={`flex-1  p-4 transition-all duration-300 ${isSidebarCollapsed ? "ml-16" : "ml-[240px]"
// //           }`}
// //       >
// //         {activeTab === "Employees Dashboard" && (
// //           <EmployeDashboard
// //             onViewProfile={() => handleSetActiveTab("Profile")}
// //             onLeave={() => handleSetActiveTab("Apply Leave")}
// //             onHoliday={() => handleSetActiveTab("Holidays")}
// //           />
// //         )}
// //         {activeTab === "All Employees" && <AllEmployees />}
// //         {activeTab === "Holidays" && <EmployeHoliday />}
// //         {activeTab === "Events" && <Event />}
// //         {activeTab === "Activities" && <Activities />}
// //         {activeTab === "Payslips" && <Main />}
// //         {activeTab === "Profile" && <Profile />}
// //         {activeTab === "Apply Leave" && <ApplyLeave />}
// //         {activeTab === "Salary Structure" && <SalaryStructure />}
// //         {activeTab === "Declaration" && <Declaration />}
// //         {activeTab === "Bank Account" && <BankAccount />}
// //         {activeTab === "Projects" && <ProjectList />}
// //         {activeTab === "Inbox" && <Inbox />}
// //         {activeTab === "Chats" && <Chat />}
// //         {activeTab === "Attendance" && <Attendance />}
// //         {activeTab === "Rules" && <Rules />}
// //         {activeTab === "Tickets" && <Tickets />}
// //       </div>
// //       {tooltip.show && (
// //         <div
// //           className="fixed p-2 bg-[#2A546D] text-white rounded-lg shadow-md z-50"
// //           style={{
// //             left: `${tooltip.position.x}px`,
// //             top: `${tooltip.position.y}px`,
// //           }}
// //         >
// //           {tooltip.title}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default EmployeeSideBar;












// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../employeeAssets/profile/boy.png";
// import EmployeeNavBar from "./EmployeeNavBar";
// import AllEmployees from "./options/allEmployees/AllEmployees";
// import ApplyLeave from "./options/applyLeave/ApplyLeave";
// import Main from "./options/payslips/Main";
// import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
// import Inbox from "./options/employe_inbox/EmployeInbox";
// import {
//   FaUsers,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
//   FaMoneyCheckAlt,
//   FaSignOutAlt,
//   FaProjectDiagram,
//   FaClipboardList,
//   FaGavel,
//   FaTicketAlt,
// } from "react-icons/fa";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { PiHandDepositFill } from "react-icons/pi";
// import SalaryStructure from "./options/payslips/SalaryStructure";
// import Event from "./options/events/Events";
// import Declaration from "./options/payslips/Declaration";
// import BankAccount from "./options/payslips/BankAccount";
// import Chat from "./options/chat/Chat";
// import Rules from "./options/rules/Rules";
// import ProjectList from "./options/projectList/ProjectList";
// import Profile from "./options/profile/Profile";
// import Tickets from "./options/tickets/Tickets";
// import { useDispatch, useSelector } from "react-redux";
// import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
// import { useNavigate } from "react-router-dom";
// import { MdSpaceDashboard } from "react-icons/md";
// import { ImProfile } from "react-icons/im";
// import Attendance from "./options/attendance/Attendance";
// import Activities from "./options/employeActivites/EmployeeActivities";
// import { getUser, logoutUser } from "../store/slices/authSlice";

// const EmployeeSideBar = () => {
//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(
//     localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });
//   const [profileImage, setProfileImage] = useState(profile);

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const navigate = useNavigate();

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => {
//     document.getElementById("fileInput").click();
//   };

//   const options = [
//     { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Attendance", icon: <FaClipboardList /> },
//     { title: "Apply Leave", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Holidays", icon: <FaCalendarAlt /> },
//     {
//       title: "Payroll",
//       icon: <FaMoneyCheckAlt />,
//       subOptions: [
//         { name: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//         { name: "Salary Structure", icon: <FaMoneyBillTransfer /> },
//         { name: "Declaration", icon: <BsFileEarmarkSpreadsheet /> },
//         { name: "Bank Account", icon: <PiHandDepositFill /> },
//       ],
//       showAlways: true,
//     },
//     { title: "Profile", icon: <ImProfile /> },
//     { title: "Projects", icon: <FaProjectDiagram /> },
//     { title: "Events", icon: <BsCalendarEvent /> },
//     { title: "Tickets", icon: <FaTicketAlt /> },
//     { title: "Rules", icon: <FaGavel /> },
//     { title: "Logout", icon: <FaSignOutAlt /> },
//   ];

//   // Rehydrate user if token present but Redux lost state (page refresh)
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) {
//       dispatch(getUser());
//     }
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({
//         show: true,
//         title,
//         position: { x: rect.right + 10, y: rect.top },
//       });
//     }
//   };

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       if (option.title === "Logout") handleLogout();
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleLogout = async () => {
//     try {
//       await dispatch(logoutUser()).unwrap();
//     } catch {
//       // ignore
//     } finally {
//       localStorage.removeItem("employeeJwt");
//       localStorage.removeItem("employee");
//       localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       navigate("/");
//     }
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle);
//   };

//   const handleSetActiveTab = (tab) => {
//     setActiveTab(tab);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab);
//   };

//   const displayName = auth.user
//     ? `${auth.user.firstName || auth.user.name || "User"} ${
//         auth.user.lastName || ""
//       }`.trim().toUpperCase()
//     : "USER NAME";

//   const displayDesignation = auth.user?.designation || "—";

//   return (
//     <div className="relative bg-[#2A546D] bg-opacity-10">
//       <EmployeeNavBar onIconClick={handleIconClick} options={options} />
//       <div
//         className={`flex flex-col h-screen fixed bg-[#2A546D] mr-20 transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 z-10 top-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
//       >
//         <div className="flex flex-col pr-3 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <IoMdMenu
//               className="text-white h-[30px] absolute top-4 cursor-pointer"
//               onClick={toggleSidebar}
//             />
//           </div>

//           <div>
//             {!isSidebarCollapsed && (
//               <>
//                 <div className="flex items-center w-64 relative top-0 pb-4 px-2">
//                   <img
//                     src={profileImage}
//                     className="rounded-full w-[50px] h-[50px] cursor-pointer"
//                     alt="Profile"
//                     onClick={triggerFileInput}
//                   />
//                   <input
//                     id="fileInput"
//                     type="file"
//                     accept="image/*"
//                     style={{ display: "none" }}
//                     onChange={handleImageUpload}
//                   />
//                   <p className="text-[16px] leading-4 font-bold text-wrap text-white pb-8 pl-2">
//                     {displayName}
//                   </p>
//                 </div>
//                 <div className="flex relative bottom-10 left-14">
//                   <p className="text-[16px] leading-4 text-wrap w-[180px] text-white pl-2">
//                     {displayDesignation}
//                   </p>
//                 </div>
//               </>
//             )}
//           </div>

//           <div className="flex flex-col">
//             {options.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${
//                   activeTab === option.title ||
//                   (option.subOptions && openDropdown === option.title)
//                     ? "bg-white text-[#2A546D] rounded-r-3xl"
//                     : "hover:bg-white hover:text-[#2A546D] rounded-r-3xl"
//                 }`}
//                 onClick={() => handleOptionClick(option)}
//                 onMouseOver={(event) => handleMouseOver(event, option.title)}
//                 onMouseOut={handleMouseOut}
//               >
//                 <div className="p-3 pl-4 text-[16px] flex items-center">
//                   {option.icon}
//                   {!isSidebarCollapsed && <span className="ml-3">{option.title}</span>}
//                   {option.subOptions && !isSidebarCollapsed && (
//                     <span className="ml-auto">
//                       {openDropdown === option.title ? "▲" : "▼"}
//                     </span>
//                   )}
//                 </div>

//                 {option.subOptions && openDropdown === option.title && (
//                   <div className="bg-[#2A546D] text-white transition-all duration-300">
//                     {option.subOptions.map((subOption, subIndex) => (
//                       <div
//                         key={subIndex}
//                         className={`p-3 text-nowrap pl-4 flex items-center my-1 cursor-pointer ${
//                           activeTab === subOption.name
//                             ? "bg-white bg-opacity-60 text-[#2A546D] rounded-r-full"
//                             : "hover:bg-white hover:bg-opacity-60 hover:rounded-r-full hover:text-[#2A546D]"
//                         }`}
//                         onClick={(event) => handleSubOptionClick(event, subOption)}
//                         onMouseOver={(event) =>
//                           handleSubOptionMouseOver(event, subOption.name)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         <span className="mr-2">{subOption.icon}</span>
//                         {!isSidebarCollapsed && (
//                           <span className="text-[14px]">{subOption.name}</span>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div
//         className={`flex-1 p-4 transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         {activeTab === "Employees Dashboard" && (
//           <EmployeDashboard
//             onViewProfile={() => handleSetActiveTab("Profile")}
//             onLeave={() => handleSetActiveTab("Apply Leave")}
//             onHoliday={() => handleSetActiveTab("Holidays")}
//           />
//         )}
//         {activeTab === "All Employees" && <AllEmployees />}
//         {activeTab === "Holidays" && <EmployeHoliday />}
//         {activeTab === "Events" && <Event />}
//         {activeTab === "Activities" && <Activities />}
//         {activeTab === "Payslips" && <Main />}
//         {activeTab === "Profile" && <Profile />}
//         {activeTab === "Apply Leave" && <ApplyLeave />}
//         {activeTab === "Salary Structure" && <SalaryStructure />}
//         {activeTab === "Declaration" && <Declaration />}
//         {activeTab === "Bank Account" && <BankAccount />}
//         {activeTab === "Projects" && <ProjectList />}
//         {activeTab === "Inbox" && <Inbox />}
//         {activeTab === "Chats" && <Chat />}
//         {activeTab === "Attendance" && <Attendance />}
//         {activeTab === "Rules" && <Rules />}
//         {activeTab === "Tickets" && <Tickets />}
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed p-2 bg-[#2A546D] text-white rounded-lg shadow-md z-50"
//           style={{ left: `${tooltip.position.x}px`, top: `${tooltip.position.y}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeSideBar;








// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../employeeAssets/profile/boy.png";
// import EmployeeNavBar from "./EmployeeNavBar";
// import AllEmployees from "./options/allEmployees/AllEmployees";
// import ApplyLeave from "./options/applyLeave/ApplyLeave";
// import Main from "./options/payslips/Main";
// import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
// import Inbox from "./options/employe_inbox/EmployeInbox";
// import {
//   FaUsers,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
//   FaMoneyCheckAlt,
//   FaSignOutAlt,
//   FaProjectDiagram,
//   FaClipboardList,
//   FaGavel,
//   FaTicketAlt,
//   FaRegCommentDots, // 👈 Added Chat Icon
// } from "react-icons/fa";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { PiHandDepositFill } from "react-icons/pi";
// import SalaryStructure from "./options/payslips/SalaryStructure";
// import Event from "./options/events/Events";
// import Declaration from "./options/payslips/Declaration";
// import BankAccount from "./options/payslips/BankAccount";
// import Chat from "./options/chat/Chat";
// import Rules from "./options/rules/Rules";
// import ProjectList from "./options/projectList/ProjectList";
// import Profile from "./options/profile/Profile";
// import Tickets from "./options/tickets/Tickets";
// import { useDispatch, useSelector } from "react-redux";
// import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
// import { useNavigate } from "react-router-dom";
// import { MdSpaceDashboard } from "react-icons/md";
// import { ImProfile } from "react-icons/im";
// import Attendance from "./options/attendance/Attendance";
// import Activities from "./options/employeActivites/EmployeeActivities";
// import { getUser, logoutUser } from "../store/slices/authSlice";

// const EmployeeSideBar = () => {
//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(
//     localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });
//   const [profileImage, setProfileImage] = useState(profile);

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const navigate = useNavigate();

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => {
//     document.getElementById("fileInput").click();
//   };

//   const options = [
//     { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Attendance", icon: <FaClipboardList /> },
//     { title: "Apply Leave", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Holidays", icon: <FaCalendarAlt /> },
//     {
//       title: "Payroll",
//       icon: <FaMoneyCheckAlt />,
//       subOptions: [
//         { name: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//         { name: "Salary Structure", icon: <FaMoneyBillTransfer /> },
//         { name: "Declaration", icon: <BsFileEarmarkSpreadsheet /> },
//         { name: "Bank Account", icon: <PiHandDepositFill /> },
//       ],
//       showAlways: true,
//     },
//     { title: "Profile", icon: <ImProfile /> },
//     { title: "Projects", icon: <FaProjectDiagram /> },
//     { title: "Events", icon: <BsCalendarEvent /> },
//     { title: "Chat", icon: <FaRegCommentDots /> }, // 👈 Added Chat to Sidebar
//     { title: "Tickets", icon: <FaTicketAlt /> },
//     { title: "Rules", icon: <FaGavel /> },
//     { title: "Logout", icon: <FaSignOutAlt /> },
//   ];

//   // Rehydrate user if token present but Redux lost state (page refresh)
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) {
//       dispatch(getUser());
//     }
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({
//         show: true,
//         title,
//         position: { x: rect.right + 10, y: rect.top },
//       });
//     }
//   };

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       if (option.title === "Logout") handleLogout();
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleLogout = async () => {
//     try {
//       await dispatch(logoutUser()).unwrap();
//     } catch {
//       // ignore
//     } finally {
//       localStorage.removeItem("employeeJwt");
//       localStorage.removeItem("employee");
//       localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       navigate("/");
//     }
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle);
//   };

//   const handleSetActiveTab = (tab) => {
//     setActiveTab(tab);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab);
//   };

//   const displayName = auth.user
//     ? `${auth.user.firstName || auth.user.name || "User"} ${
//         auth.user.lastName || ""
//       }`.trim().toUpperCase()
//     : "USER NAME";

//   const displayDesignation = auth.user?.designation || "—";

//   return (
//     <div className="relative bg-[#2A546D] bg-opacity-10">
//       <EmployeeNavBar onIconClick={handleIconClick} options={options} />
//       <div
//         className={`flex flex-col h-screen fixed bg-[#2A546D] mr-20 transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 z-10 top-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
//       >
//         <div className="flex flex-col pr-3 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <IoMdMenu
//               className="text-white h-[30px] absolute top-4 cursor-pointer"
//               onClick={toggleSidebar}
//             />
//           </div>

//           <div>
//             {!isSidebarCollapsed && (
//               <>
//                 <div className="flex items-center w-64 relative top-0 pb-4 px-2">
//                   <img
//                     src={profileImage}
//                     className="rounded-full w-[50px] h-[50px] cursor-pointer"
//                     alt="Profile"
//                     onClick={triggerFileInput}
//                   />
//                   <input
//                     id="fileInput"
//                     type="file"
//                     accept="image/*"
//                     style={{ display: "none" }}
//                     onChange={handleImageUpload}
//                   />
//                   <p className="text-[16px] leading-4 font-bold text-wrap text-white pb-8 pl-2">
//                     {displayName}
//                   </p>
//                 </div>
//                 <div className="flex relative bottom-10 left-14">
//                   <p className="text-[16px] leading-4 text-wrap w-[180px] text-white pl-2">
//                     {displayDesignation}
//                   </p>
//                 </div>
//               </>
//             )}
//           </div>

//           <div className="flex flex-col">
//             {options.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${
//                   activeTab === option.title ||
//                   (option.subOptions && openDropdown === option.title)
//                     ? "bg-white text-[#2A546D] rounded-r-3xl"
//                     : "hover:bg-white hover:text-[#2A546D] rounded-r-3xl"
//                 }`}
//                 onClick={() => handleOptionClick(option)}
//                 onMouseOver={(event) => handleMouseOver(event, option.title)}
//                 onMouseOut={handleMouseOut}
//               >
//                 <div className="p-3 pl-4 text-[16px] flex items-center">
//                   {option.icon}
//                   {!isSidebarCollapsed && <span className="ml-3">{option.title}</span>}
//                   {option.subOptions && !isSidebarCollapsed && (
//                     <span className="ml-auto">
//                       {openDropdown === option.title ? "▲" : "▼"}
//                     </span>
//                   )}
//                 </div>

//                 {option.subOptions && openDropdown === option.title && (
//                   <div className="bg-[#2A546D] text-white transition-all duration-300">
//                     {option.subOptions.map((subOption, subIndex) => (
//                       <div
//                         key={subIndex}
//                         className={`p-3 text-nowrap pl-4 flex items-center my-1 cursor-pointer ${
//                           activeTab === subOption.name
//                             ? "bg-white bg-opacity-60 text-[#2A546D] rounded-r-full"
//                             : "hover:bg-white hover:bg-opacity-60 hover:rounded-r-full hover:text-[#2A546D]"
//                         }`}
//                         onClick={(event) => handleSubOptionClick(event, subOption)}
//                         onMouseOver={(event) =>
//                           handleSubOptionMouseOver(event, subOption.name)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         <span className="mr-2">{subOption.icon}</span>
//                         {!isSidebarCollapsed && (
//                           <span className="text-[14px]">{subOption.name}</span>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div
//         className={`flex-1 p-4 transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         {activeTab === "Employees Dashboard" && (
//           <EmployeDashboard
//             onViewProfile={() => handleSetActiveTab("Profile")}
//             onLeave={() => handleSetActiveTab("Apply Leave")}
//             onHoliday={() => handleSetActiveTab("Holidays")}
//           />
//         )}
//         {activeTab === "All Employees" && <AllEmployees />}
//         {activeTab === "Holidays" && <EmployeHoliday />}
//         {activeTab === "Events" && <Event />}
//         {activeTab === "Activities" && <Activities />}
//         {activeTab === "Payslips" && <Main />}
//         {activeTab === "Profile" && <Profile />}
//         {activeTab === "Apply Leave" && <ApplyLeave />}
//         {activeTab === "Salary Structure" && <SalaryStructure />}
//         {activeTab === "Declaration" && <Declaration />}
//         {activeTab === "Bank Account" && <BankAccount />}
//         {activeTab === "Projects" && <ProjectList />}
//         {activeTab === "Inbox" && <Inbox />}
        
//         {/* 👈 Added Chat Conditional Render */}
//         {activeTab === "Chat" && <Chat />} 
        
//         {activeTab === "Attendance" && <Attendance />}
//         {activeTab === "Rules" && <Rules />}
//         {activeTab === "Tickets" && <Tickets />}
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed p-2 bg-[#2A546D] text-white rounded-lg shadow-md z-50"
//           style={{ left: `${tooltip.position.x}px`, top: `${tooltip.position.y}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeSideBar;





// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../employeeAssets/profile/boy.png";
// import EmployeeNavBar from "./EmployeeNavBar";
// import AllEmployees from "./options/allEmployees/AllEmployees";
// import ApplyLeave from "./options/applyLeave/ApplyLeave";
// import Main from "./options/payslips/Main";
// import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
// import Inbox from "./options/employe_inbox/EmployeInbox";
// import {
//   FaUsers,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
//   FaMoneyCheckAlt,
//   FaSignOutAlt,
//   FaProjectDiagram,
//   FaClipboardList,
//   FaGavel,
//   FaTicketAlt,
//   FaRegCommentDots,
//   FaNewspaper,                                                       // 👈
// } from "react-icons/fa";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { PiHandDepositFill } from "react-icons/pi";
// import SalaryStructure from "./options/payslips/SalaryStructure";
// import Event from "./options/events/Events";
// import Declaration from "./options/payslips/Declaration";
// import BankAccount from "./options/payslips/BankAccount";
// import Chat from "./options/chat/Chat";
// import PostsFeed from "../employee/options/postfeed/PostsFeed";              // 👈
// import Rules from "./options/rules/Rules";
// import ProjectList from "./options/projectList/ProjectList";
// import Profile from "./options/profile/Profile";
// import Tickets from "./options/tickets/Tickets";
// import { useDispatch, useSelector } from "react-redux";
// import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
// import { useNavigate } from "react-router-dom";
// import { MdSpaceDashboard } from "react-icons/md";
// import { ImProfile } from "react-icons/im";
// import Attendance from "./options/attendance/Attendance";
// import Activities from "./options/employeActivites/EmployeeActivities";
// import { getUser, logoutUser } from "../store/slices/authSlice";

// const EmployeeSideBar = () => {
//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(
//     localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });
//   const [profileImage, setProfileImage] = useState(profile);

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const navigate = useNavigate();

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => {
//     document.getElementById("fileInput").click();
//   };

//   const options = [
//     { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Attendance", icon: <FaClipboardList /> },
//     { title: "Apply Leave", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Holidays", icon: <FaCalendarAlt /> },
//     {
//       title: "Payroll",
//       icon: <FaMoneyCheckAlt />,
//       subOptions: [
//         { name: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//         { name: "Salary Structure", icon: <FaMoneyBillTransfer /> },
//         { name: "Declaration", icon: <BsFileEarmarkSpreadsheet /> },
//         { name: "Bank Account", icon: <PiHandDepositFill /> },
//       ],
//       showAlways: true,
//     },
//     { title: "Profile", icon: <ImProfile /> },
//     { title: "Projects", icon: <FaProjectDiagram /> },
//     { title: "Events", icon: <BsCalendarEvent /> },
//     { title: "Chat", icon: <FaRegCommentDots /> },
//     { title: "Posts", icon: <FaNewspaper /> },                       // 👈
//     { title: "Tickets", icon: <FaTicketAlt /> },
//     { title: "Rules", icon: <FaGavel /> },
//     { title: "Logout", icon: <FaSignOutAlt /> },
//   ];

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) {
//       dispatch(getUser());
//     }
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({
//         show: true,
//         title,
//         position: { x: rect.right + 10, y: rect.top },
//       });
//     }
//   };

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       if (option.title === "Logout") handleLogout();
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleLogout = async () => {
//     try {
//       await dispatch(logoutUser()).unwrap();
//     } catch {
//       // ignore
//     } finally {
//       localStorage.removeItem("employeeJwt");
//       localStorage.removeItem("employee");
//       localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       navigate("/");
//     }
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle);
//   };

//   const handleSetActiveTab = (tab) => {
//     setActiveTab(tab);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab);
//   };

//   const displayName = auth.user
//     ? `${auth.user.firstName || auth.user.name || "User"} ${
//         auth.user.lastName || ""
//       }`.trim().toUpperCase()
//     : "USER NAME";

//   const displayDesignation = auth.user?.designation || "—";

//   return (
//     <div className="relative bg-[#2A546D] bg-opacity-10">
//       <EmployeeNavBar onIconClick={handleIconClick} options={options} />
//       <div
//         className={`flex flex-col h-screen fixed bg-[#2A546D] mr-20 transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 z-10 top-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
//       >
//         <div className="flex flex-col pr-3 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <IoMdMenu
//               className="text-white h-[30px] absolute top-4 cursor-pointer"
//               onClick={toggleSidebar}
//             />
//           </div>

//           <div>
//             {!isSidebarCollapsed && (
//               <>
//                 <div className="flex items-center w-64 relative top-0 pb-4 px-2">
//                   <img
//                     src={profileImage}
//                     className="rounded-full w-[50px] h-[50px] cursor-pointer"
//                     alt="Profile"
//                     onClick={triggerFileInput}
//                   />
//                   <input
//                     id="fileInput"
//                     type="file"
//                     accept="image/*"
//                     style={{ display: "none" }}
//                     onChange={handleImageUpload}
//                   />
//                   <p className="text-[16px] leading-4 font-bold text-wrap text-white pb-8 pl-2">
//                     {displayName}
//                   </p>
//                 </div>
//                 <div className="flex relative bottom-10 left-14">
//                   <p className="text-[16px] leading-4 text-wrap w-[180px] text-white pl-2">
//                     {displayDesignation}
//                   </p>
//                 </div>
//               </>
//             )}
//           </div>

//           <div className="flex flex-col">
//             {options.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${
//                   activeTab === option.title ||
//                   (option.subOptions && openDropdown === option.title)
//                     ? "bg-white text-[#2A546D] rounded-r-3xl"
//                     : "hover:bg-white hover:text-[#2A546D] rounded-r-3xl"
//                 }`}
//                 onClick={() => handleOptionClick(option)}
//                 onMouseOver={(event) => handleMouseOver(event, option.title)}
//                 onMouseOut={handleMouseOut}
//               >
//                 <div className="p-3 pl-4 text-[16px] flex items-center">
//                   {option.icon}
//                   {!isSidebarCollapsed && (
//                     <span className="ml-3">{option.title}</span>
//                   )}
//                   {option.subOptions && !isSidebarCollapsed && (
//                     <span className="ml-auto">
//                       {openDropdown === option.title ? "▲" : "▼"}
//                     </span>
//                   )}
//                 </div>

//                 {option.subOptions && openDropdown === option.title && (
//                   <div className="bg-[#2A546D] text-white transition-all duration-300">
//                     {option.subOptions.map((subOption, subIndex) => (
//                       <div
//                         key={subIndex}
//                         className={`p-3 text-nowrap pl-4 flex items-center my-1 cursor-pointer ${
//                           activeTab === subOption.name
//                             ? "bg-white bg-opacity-60 text-[#2A546D] rounded-r-full"
//                             : "hover:bg-white hover:bg-opacity-60 hover:rounded-r-full hover:text-[#2A546D]"
//                         }`}
//                         onClick={(event) =>
//                           handleSubOptionClick(event, subOption)
//                         }
//                         onMouseOver={(event) =>
//                           handleSubOptionMouseOver(event, subOption.name)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         <span className="mr-2">{subOption.icon}</span>
//                         {!isSidebarCollapsed && (
//                           <span className="text-[14px]">{subOption.name}</span>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div
//         className={`flex-1 p-4 transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         {activeTab === "Employees Dashboard" && (
//           <EmployeDashboard
//             onViewProfile={() => handleSetActiveTab("Profile")}
//             onLeave={() => handleSetActiveTab("Apply Leave")}
//             onHoliday={() => handleSetActiveTab("Holidays")}
//           />
//         )}
//         {activeTab === "All Employees" && <AllEmployees />}
//         {activeTab === "Holidays" && <EmployeHoliday />}
//         {activeTab === "Events" && <Event />}
//         {activeTab === "Activities" && <Activities />}
//         {activeTab === "Posts" && <PostsFeed />}                     {/* 👈 */}
//         {activeTab === "Payslips" && <Main />}
//         {activeTab === "Profile" && <Profile />}
//         {activeTab === "Apply Leave" && <ApplyLeave />}
//         {activeTab === "Salary Structure" && <SalaryStructure />}
//         {activeTab === "Declaration" && <Declaration />}
//         {activeTab === "Bank Account" && <BankAccount />}
//         {activeTab === "Projects" && <ProjectList />}
//         {activeTab === "Inbox" && <Inbox />}
//         {activeTab === "Chat" && <Chat />}
//         {activeTab === "Attendance" && <Attendance />}
//         {activeTab === "Rules" && <Rules />}
//         {activeTab === "Tickets" && <Tickets />}
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed p-2 bg-[#2A546D] text-white rounded-lg shadow-md z-50"
//           style={{
//             left: `${tooltip.position.x}px`,
//             top: `${tooltip.position.y}px`,
//           }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };





// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profileFallback from "../employeeAssets/profile/boy.png";
// import EmployeeNavBar from "./EmployeeNavBar";
// import AllEmployees from "./options/allEmployees/AllEmployees";
// import ApplyLeave from "./options/applyLeave/ApplyLeave";
// import Main from "./options/payslips/Main";
// import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
// import Inbox from "./options/employe_inbox/EmployeInbox";
// import {
//   FaUsers,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
//   FaMoneyCheckAlt,
//   FaSignOutAlt,
//   FaProjectDiagram,
//   FaClipboardList,
//   FaGavel,
//   FaTicketAlt,
//   FaRegCommentDots,
//   FaNewspaper,
// } from "react-icons/fa";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { PiHandDepositFill } from "react-icons/pi";
// import SalaryStructure from "./options/payslips/SalaryStructure";
// import Event from "./options/events/Events";
// import Declaration from "./options/payslips/Declaration";
// import BankAccount from "./options/payslips/BankAccount";
// import Chat from "./options/chat/Chat";
// import PostsFeed from "./options/postfeed/PostsFeed";
// import Rules from "./options/rules/Rules";
// import ProjectList from "./options/projectList/ProjectList";
// import Profile from "./options/profile/Profile";
// import Tickets from "./options/tickets/Tickets";
// import { useDispatch, useSelector } from "react-redux";
// import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
// import { useNavigate } from "react-router-dom";
// import { MdSpaceDashboard } from "react-icons/md";
// import { ImProfile } from "react-icons/im";
// import Attendance from "./options/attendance/Attendance";
// import Activities from "./options/employeActivites/EmployeeActivities";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import { useTheme } from "../context/ThemeContext";

// // ---------- helpers ----------
// const readLocalUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}") || {};
//   } catch {
//     return {};
//   }
// };

// const displayNameOf = (u) => {
//   if (!u) return "USER NAME";
//   const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
//   const name = fromParts || u.name || u.email?.split("@")[0] || "USER NAME";
//   return name.toUpperCase();
// };

// const displayEmployeeId = (u) => u?.employeeId || u?.employee_id || "—";

// const displayDesignationOf = (u) => {
//   if (!u) return "—";
//   if (u.designation) return u.designation;
//   if (u.role) {
//     const s = String(u.role).replace(/_/g, " ");
//     return s.charAt(0).toUpperCase() + s.slice(1);
//   }
//   return "—";
// };

// const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;

// // hex → "r, g, b" string
// const hexToRgbString = (hex) => {
//   const h = (hex || "#0098F1").replace("#", "");
//   const r = parseInt(h.slice(0, 2), 16) || 0;
//   const g = parseInt(h.slice(2, 4), 16) || 0;
//   const b = parseInt(h.slice(4, 6), 16) || 0;
//   return `${r}, ${g}, ${b}`;
// };

// // ---------- component ----------
// const EmployeeSideBar = () => {
//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(
//     localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const navigate = useNavigate();

//   const { theme, themes, customColors, darken } = useTheme();

//   // Resolve active theme stops (handles custom theme correctly)
//   const glassStops = useMemo(() => {
//     const t = theme === "custom"
//       ? { stops: customColors.length > 1
//           ? customColors
//           : [customColors[0] || "#0098F1", darken(customColors[0] || "#0098F1", 25)] }
//       : themes[theme] || themes.blue;
//     return t?.stops || ["#0098F1", "#0077cc"];
//   }, [theme, themes, customColors, darken]);

//   // Glass gradient — same stops, at 88% opacity
//   const glassGradient = useMemo(() => {
//     const parts = glassStops.map((c, i) => {
//       const pct = glassStops.length > 1
//         ? Math.round((i / (glassStops.length - 1)) * 100)
//         : 0;
//       return `rgba(${hexToRgbString(c)}, 0.88) ${pct}%`;
//     });
//     return `linear-gradient(to bottom, ${parts.join(", ")})`;
//   }, [glassStops]);

//   // First + last RGB for the sidebar's ring glow
//   const fromRgb = hexToRgbString(glassStops[0]);
//   const toRgb = hexToRgbString(glassStops[glassStops.length - 1]);

//   const localUser = useState(() => readLocalUser())[0];
//   const user = auth?.user?.id ? auth.user : localUser || {};

//   const [profileImage, setProfileImage] = useState(() => avatarOf(user));

//   useEffect(() => {
//     const next = avatarOf(user);
//     if (next) setProfileImage(next);
//   }, [user?.profileImage, user?.profile_image]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (e) => setProfileImage(e.target.result);
//     reader.readAsDataURL(file);
//   };

//   const triggerFileInput = () => {
//     document.getElementById("fileInput")?.click();
//   };

//   const options = [
//     { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Attendance", icon: <FaClipboardList /> },
//     { title: "Apply Leave", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Holidays", icon: <FaCalendarAlt /> },
//     {
//       title: "Payroll",
//       icon: <FaMoneyCheckAlt />,
//       subOptions: [
//         { name: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//         { name: "Salary Structure", icon: <FaMoneyBillTransfer /> },
//         { name: "Declaration", icon: <BsFileEarmarkSpreadsheet /> },
//         { name: "Bank Account", icon: <PiHandDepositFill /> },
//       ],
//       showAlways: true,
//     },
//     { title: "Profile", icon: <ImProfile /> },
//     { title: "Projects", icon: <FaProjectDiagram /> },
//     { title: "Events", icon: <BsCalendarEvent /> },
//     { title: "Chat", icon: <FaRegCommentDots /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "Tickets", icon: <FaTicketAlt /> },
//     { title: "Rules", icon: <FaGavel /> },
//     { title: "Logout", icon: <FaSignOutAlt /> },
//   ];

//   useEffect(() => {
//     const token =
//       localStorage.getItem("token") || localStorage.getItem("employeeJwt");
//     if (token && !auth.user) {
//       dispatch(getUser());
//     }
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({
//         show: true,
//         title,
//         position: { x: rect.right + 12, y: rect.top },
//       });
//     }
//   };

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       if (option.title === "Logout") handleLogout();
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleLogout = async () => {
//     try {
//       await dispatch(logoutUser()).unwrap();
//     } catch {
//       /* ignore */
//     } finally {
//       localStorage.removeItem("employeeJwt");
//       localStorage.removeItem("employee");
//       localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       navigate("/");
//     }
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle);
//   };

//   const handleSetActiveTab = (tab) => {
//     setActiveTab(tab);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab);
//   };

//   const displayName = displayNameOf(user);
//   const displayId = displayEmployeeId(user);
//   const displayDesignation = displayDesignationOf(user);

//   return (
//     <div className="relative min-h-screen">

//       {/* ── Full-viewport themed background (glass needs something behind it) ── */}
//       <div
//         className="fixed inset-0 pointer-events-none"
//         style={{
//           zIndex: 0,
//           background: `
//             radial-gradient(ellipse 1400px 800px at 8% -20%, rgba(var(--primary-rgb), 0.22), transparent 65%),
//             radial-gradient(ellipse 1200px 700px at 92% -15%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.16), transparent 65%),
//             radial-gradient(ellipse 900px 600px at 50% 110%, rgba(var(--primary-rgb), 0.08), transparent 60%),
//             #f8fafc
//           `,
//         }}
//       />

//       <EmployeeNavBar onIconClick={handleIconClick} options={options} />

//       {/* ── Glass sidebar — semi-transparent gradient over the page background ── */}
//       <div
//         className={`flex flex-col h-screen fixed transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 z-10 top-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-track-transparent shadow-2xl shadow-black/20`}
//         style={{
//           backgroundImage: glassGradient,
//           backdropFilter: "blur(24px)",
//           WebkitBackdropFilter: "blur(24px)",
//           borderRight: "1px solid rgba(255,255,255,0.20)",
//           boxShadow: `
//             0 20px 60px rgba(${fromRgb}, 0.15),
//             0 0 0 1px rgba(255,255,255,0.10),
//             inset 1px 0 0 rgba(255,255,255,0.15)
//           `,
//         }}
//       >
//         <div className="flex flex-col pr-3 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <button
//               onClick={toggleSidebar}
//               className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center
//                          backdrop-blur-md bg-white/15 border border-white/20
//                          hover:bg-white/25 active:scale-95 transition-all duration-200"
//             >
//               <IoMdMenu className="text-white h-[22px]" />
//             </button>
//           </div>

//           {/* Glass profile card */}
//           {!isSidebarCollapsed && (
//             <div className="mx-3 mb-4 p-3 rounded-2xl backdrop-blur-md bg-white/15 border border-white/25 shadow-lg shadow-black/10">
//               <div className="flex items-start gap-2.5">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-[50px] h-[50px] cursor-pointer object-cover flex-shrink-0 border-2 border-white/40 shadow-md shadow-black/20"
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                   onError={(e) => {
//                     e.currentTarget.onerror = null;
//                     e.currentTarget.src = profileFallback;
//                   }}
//                 />
//                 <input
//                   id="fileInput"
//                   type="file"
//                   accept="image/*"
//                   style={{ display: "none" }}
//                   onChange={handleImageUpload}
//                 />
//                 <div className="flex flex-col gap-0.5 min-w-0 flex-1">
//                   <p className="text-[13px] leading-5 font-bold text-white truncate drop-shadow-sm">
//                     {displayName}
//                   </p>
//                   <p className="text-[11px] leading-4 text-white/85 truncate">
//                     ID: {displayId}
//                   </p>
//                   <p className="text-[11px] leading-4 text-white/75 truncate">
//                     {displayDesignation}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Nav items */}
//           <div className="flex flex-col mt-2 gap-0.5">
//             {options.map((option, index) => {
//               const isActive =
//                 activeTab === option.title ||
//                 (option.subOptions && openDropdown === option.title);

//               return (
//                 <div
//                   key={index}
//                   className={`mx-2 flex flex-col transition-all duration-200 cursor-pointer rounded-xl ${
//                     isActive
//                       ? "backdrop-blur-xl bg-white/25 border border-white/40 shadow-lg shadow-black/20 text-white"
//                       : "text-white/85 hover:bg-white/10 hover:border hover:border-white/20"
//                   }`}
//                   onClick={() => handleOptionClick(option)}
//                   onMouseOver={(event) => handleMouseOver(event, option.title)}
//                   onMouseOut={handleMouseOut}
//                 >
//                   <div className="p-2.5 pl-3 text-[15px] flex items-center">
//                     <span className="text-[17px] flex-shrink-0">{option.icon}</span>
//                     {!isSidebarCollapsed && (
//                       <span className="ml-3 font-medium">{option.title}</span>
//                     )}
//                     {option.subOptions && !isSidebarCollapsed && (
//                       <span className="ml-auto text-[10px] opacity-80">
//                         {openDropdown === option.title ? "▲" : "▼"}
//                       </span>
//                     )}
//                   </div>

//                   {option.subOptions && openDropdown === option.title && (
//                     <div className="mx-1.5 mb-1.5 rounded-xl bg-black/15 backdrop-blur-md border border-white/15 transition-all duration-300 overflow-hidden">
//                       {option.subOptions.map((subOption, subIndex) => {
//                         const isSubActive = activeTab === subOption.name;
//                         return (
//                           <div
//                             key={subIndex}
//                             className={`p-2.5 text-nowrap pl-3 flex items-center my-0.5 mx-1 rounded-lg cursor-pointer transition-all duration-150 ${
//                               isSubActive
//                                 ? "bg-white/30 text-white border border-white/40 shadow-sm"
//                                 : "text-white/90 hover:bg-white/15 hover:border hover:border-white/20"
//                             }`}
//                             onClick={(event) =>
//                               handleSubOptionClick(event, subOption)
//                             }
//                             onMouseOver={(event) =>
//                               handleSubOptionMouseOver(event, subOption.name)
//                             }
//                             onMouseOut={handleMouseOut}
//                           >
//                             <span className="mr-2.5 text-[14px]">{subOption.icon}</span>
//                             {!isSidebarCollapsed && (
//                               <span className="text-[13px] font-medium">{subOption.name}</span>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* ── Content — sits above the fixed glass layer ── */}
//       <div
//         className={`relative flex-1 p-4 transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//         style={{ zIndex: 1 }}
//       >
//         {activeTab === "Employees Dashboard" && (
//           <EmployeDashboard
//             onViewProfile={() => handleSetActiveTab("Profile")}
//             onLeave={() => handleSetActiveTab("Apply Leave")}
//             onHoliday={() => handleSetActiveTab("Holidays")}
//           />
//         )}
//         {activeTab === "All Employees" && <AllEmployees />}
//         {activeTab === "Holidays" && <EmployeHoliday />}
//         {activeTab === "Events" && <Event />}
//         {activeTab === "Activities" && <Activities />}
//         {activeTab === "Posts" && <PostsFeed />}
//         {activeTab === "Payslips" && <Main />}
//         {activeTab === "Profile" && <Profile />}
//         {activeTab === "Apply Leave" && <ApplyLeave />}
//         {activeTab === "Salary Structure" && <SalaryStructure />}
//         {activeTab === "Declaration" && <Declaration />}
//         {activeTab === "Bank Account" && <BankAccount />}
//         {activeTab === "Projects" && <ProjectList />}
//         {activeTab === "Inbox" && <Inbox />}
//         {activeTab === "Chat" && <Chat />}
//         {activeTab === "Attendance" && <Attendance />}
//         {activeTab === "Rules" && <Rules />}
//         {activeTab === "Tickets" && <Tickets />}
//       </div>

//       {/* ── Glass tooltip ── */}
//       {tooltip.show && (
//         <div
//           className="fixed p-2 px-3 backdrop-blur-2xl bg-white/90 border border-white/60 text-slate-800 rounded-xl shadow-2xl shadow-black/20 z-50 text-xs font-semibold whitespace-nowrap ring-1 ring-white/40"
//           style={{
//             left: `${tooltip.position.x}px`,
//             top: `${tooltip.position.y}px`,
//           }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeSideBar;






// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profileFallback from "../employeeAssets/profile/boy.png";
// import EmployeeNavBar from "./EmployeeNavBar";
// import AllEmployees from "./options/allEmployees/AllEmployees";
// import ApplyLeave from "./options/applyLeave/ApplyLeave";
// import Main from "./options/payslips/Main";
// import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
// import Inbox from "./options/employe_inbox/EmployeInbox";
// import {
//   FaUsers, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaSignOutAlt, FaProjectDiagram,
//   FaClipboardList, FaGavel, FaTicketAlt, FaRegCommentDots, FaNewspaper,
// } from "react-icons/fa";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { PiHandDepositFill } from "react-icons/pi";
// import SalaryStructure from "./options/payslips/SalaryStructure";
// import Event from "./options/events/Events";
// import Declaration from "./options/payslips/Declaration";
// import BankAccount from "./options/payslips/BankAccount";
// import Chat from "./options/chat/Chat";
// import PostsFeed from "./options/postfeed/PostsFeed";
// import Rules from "./options/rules/Rules";
// import ProjectList from "./options/projectList/ProjectList";
// import Profile from "./options/profile/Profile";
// import Tickets from "./options/tickets/Tickets";
// import { useDispatch, useSelector } from "react-redux";
// import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
// import { useNavigate } from "react-router-dom";
// import { MdSpaceDashboard } from "react-icons/md";
// import { ImProfile } from "react-icons/im";
// import Attendance from "./options/attendance/Attendance";
// import Activities from "./options/employeActivites/EmployeeActivities";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import { useTheme } from "../context/ThemeContext";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import PermissionGate from "../components/PermissionGate";

// const readLocalUser = () => {
//   try { return JSON.parse(localStorage.getItem("user") || "{}") || {}; }
//   catch { return {}; }
// };
// const displayNameOf = (u) => {
//   if (!u) return "USER NAME";
//   const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
//   const name = fromParts || u.name || u.email?.split("@")[0] || "USER NAME";
//   return name.toUpperCase();
// };
// const displayEmployeeId = (u) => u?.employeeId || u?.employee_id || "—";
// const displayDesignationOf = (u) => {
//   if (!u) return "—";
//   if (u.designation) return u.designation;
//   if (u.role) { const s = String(u.role).replace(/_/g, " "); return s.charAt(0).toUpperCase() + s.slice(1); }
//   return "—";
// };
// const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;
// const hexToRgbString = (hex) => {
//   const h = (hex || "#0098F1").replace("#", "");
//   const r = parseInt(h.slice(0, 2), 16) || 0;
//   const g = parseInt(h.slice(2, 4), 16) || 0;
//   const b = parseInt(h.slice(4, 6), 16) || 0;
//   return `${r}, ${g}, ${b}`;
// };

// const EmployeeSideBar = () => {
//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(
//     localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const navigate = useNavigate();
//   const { theme, themes, customColors, darken } = useTheme();
//   const { loading: permsLoading, has } = usePermissionsContext();

//   const glassStops = useMemo(() => {
//     const t = theme === "custom"
//       ? { stops: customColors.length > 1
//           ? customColors
//           : [customColors[0] || "#0098F1", darken(customColors[0] || "#0098F1", 25)] }
//       : themes[theme] || themes.blue;
//     return t?.stops || ["#0098F1", "#0077cc"];
//   }, [theme, themes, customColors, darken]);

//   const glassGradient = useMemo(() => {
//     const parts = glassStops.map((c, i) => {
//       const pct = glassStops.length > 1
//         ? Math.round((i / (glassStops.length - 1)) * 100)
//         : 0;
//       return `rgba(${hexToRgbString(c)}, 0.88) ${pct}%`;
//     });
//     return `linear-gradient(to bottom, ${parts.join(", ")})`;
//   }, [glassStops]);

//   const fromRgb = hexToRgbString(glassStops[0]);
//   const toRgb = hexToRgbString(glassStops[glassStops.length - 1]);

//   const localUser = useState(() => readLocalUser())[0];
//   const user = auth?.user?.id ? auth.user : localUser || {};
//   const [profileImage, setProfileImage] = useState(() => avatarOf(user));

//   useEffect(() => {
//     const next = avatarOf(user);
//     if (next) setProfileImage(next);
//   }, [user?.profileImage, user?.profile_image]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (e) => setProfileImage(e.target.result);
//     reader.readAsDataURL(file);
//   };

//   const triggerFileInput = () => document.getElementById("fileInput")?.click();

//   // Permission-aware options.
//   const ALL_OPTIONS = [
//     { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },
//     { title: "All Employees", icon: <FaUsers />, anyOf: ["employees.list", "employees.compensation"] },
//     { title: "Attendance", icon: <FaClipboardList /> },
//     { title: "Apply Leave", icon: <FaCalendarCheck />, anyOf: ["hr.my_requests", "hr.create_request"] },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Holidays", icon: <FaCalendarAlt /> },
//     {
//       title: "Payroll",
//       icon: <FaMoneyCheckAlt />,
//       subOptions: [
//         { name: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
//         { name: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
//         { name: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
//         { name: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
//       ],
//       showAlways: false,
//     },
//     { title: "Profile", icon: <ImProfile /> },
//     { title: "Projects", icon: <FaProjectDiagram /> },
//     { title: "Events", icon: <BsCalendarEvent /> },
//     { title: "Chat", icon: <FaRegCommentDots /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "Tickets", icon: <FaTicketAlt /> },
//     { title: "Rules", icon: <FaGavel /> },
//     { title: "Logout", icon: <FaSignOutAlt /> },
//   ];

//   const options = ALL_OPTIONS.map((opt) => {
//     if (!opt.anyOf && !opt.subOptions) return opt;
//     if (opt.anyOf) {
//       const ok = has(opt.anyOf[0]) || opt.anyOf.some((k) => has(k));
//       return ok ? opt : null;
//     }
//     if (opt.subOptions) {
//       const subs = opt.subOptions.filter((s) => !s.anyOf || s.anyOf.some((k) => has(k)));
//       if (subs.length === 0 && !opt.showAlways) return null;
//       return { ...opt, subOptions: subs };
//     }
//     return opt;
//   }).filter(Boolean);

//   useEffect(() => {
//     const token = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 12, y: rect.top } });
//     }
//   };
//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState = openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       if (option.title === "Logout") handleLogout();
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
//   };

//   const toggleSidebar = () => { if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed); };

//   const handleLogout = async () => {
//     try { await dispatch(logoutUser()).unwrap(); }
//     catch { /* ignore */ }
//     finally {
//       localStorage.removeItem("employeeJwt");
//       localStorage.removeItem("employee");
//       localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       navigate("/");
//     }
//   };

//   const handleIconClick = (iconTitle) => { setActiveTab(iconTitle); localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle); };
//   const handleSetActiveTab = (tab) => { setActiveTab(tab); localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab); };

//   const displayName = displayNameOf(user);
//   const displayId = displayEmployeeId(user);
//   const displayDesignation = displayDesignationOf(user);

//   return (
//     <div className="relative min-h-screen">
//       <div className="fixed inset-0 pointer-events-none" style={{
//         zIndex: 0,
//         background: `
//           radial-gradient(ellipse 1400px 800px at 8% -20%, rgba(var(--primary-rgb), 0.22), transparent 65%),
//           radial-gradient(ellipse 1200px 700px at 92% -15%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.16), transparent 65%),
//           radial-gradient(ellipse 900px 600px at 50% 110%, rgba(var(--primary-rgb), 0.08), transparent 60%),
//           #f8fafc
//         `,
//       }} />

//       <EmployeeNavBar onIconClick={handleIconClick} options={options} />

//       <div className={`flex flex-col h-screen fixed transition-all duration-300 ${isSidebarCollapsed ? "w-16" : "w-[240px]"} pb-10 z-10 top-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-track-transparent shadow-2xl shadow-black/20`}
//            style={{
//              backgroundImage: glassGradient,
//              backdropFilter: "blur(24px)",
//              WebkitBackdropFilter: "blur(24px)",
//              borderRight: "1px solid rgba(255,255,255,0.20)",
//              boxShadow: `0 20px 60px rgba(${fromRgb}, 0.15), 0 0 0 1px rgba(255,255,255,0.10), inset 1px 0 0 rgba(255,255,255,0.15)`,
//            }}>
//         <div className="flex flex-col pr-3 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <button onClick={toggleSidebar}
//                     className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md bg-white/15 border border-white/20 hover:bg-white/25 active:scale-95 transition-all duration-200">
//               <IoMdMenu className="text-white h-[22px]" />
//             </button>
//           </div>

//           {!isSidebarCollapsed && (
//             <div className="mx-3 mb-4 p-3 rounded-2xl backdrop-blur-md bg-white/15 border border-white/25 shadow-lg shadow-black/10">
//               <div className="flex items-start gap-2.5">
//                 <img src={profileImage}
//                      className="rounded-full w-[50px] h-[50px] cursor-pointer object-cover flex-shrink-0 border-2 border-white/40 shadow-md shadow-black/20"
//                      alt="Profile" onClick={triggerFileInput}
//                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = profileFallback; }} />
//                 <input id="fileInput" type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageUpload} />
//                 <div className="flex flex-col gap-0.5 min-w-0 flex-1">
//                   <p className="text-[13px] leading-5 font-bold text-white truncate drop-shadow-sm">{displayName}</p>
//                   <p className="text-[11px] leading-4 text-white/85 truncate">ID: {displayId}</p>
//                   <p className="text-[11px] leading-4 text-white/75 truncate">{displayDesignation}</p>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="flex flex-col mt-2 gap-0.5">
//             {options.map((option, index) => {
//               const isActive = activeTab === option.title || (option.subOptions && openDropdown === option.title);
//               return (
//                 <div key={index}
//                      className={`mx-2 flex flex-col transition-all duration-200 cursor-pointer rounded-xl ${
//                        isActive
//                          ? "backdrop-blur-xl bg-white/25 border border-white/40 shadow-lg shadow-black/20 text-white"
//                          : "text-white/85 hover:bg-white/10 hover:border hover:border-white/20"
//                      }`}
//                      onClick={() => handleOptionClick(option)}
//                      onMouseOver={(event) => handleMouseOver(event, option.title)}
//                      onMouseOut={handleMouseOut}>
//                   <div className="p-2.5 pl-3 text-[15px] flex items-center">
//                     <span className="text-[17px] flex-shrink-0">{option.icon}</span>
//                     {!isSidebarCollapsed && <span className="ml-3 font-medium">{option.title}</span>}
//                     {option.subOptions && !isSidebarCollapsed && (
//                       <span className="ml-auto text-[10px] opacity-80">{openDropdown === option.title ? "▲" : "▼"}</span>
//                     )}
//                   </div>
//                   {option.subOptions && openDropdown === option.title && (
//                     <div className="mx-1.5 mb-1.5 rounded-xl bg-black/15 backdrop-blur-md border border-white/15 transition-all duration-300 overflow-hidden">
//                       {option.subOptions.map((subOption, subIndex) => {
//                         const isSubActive = activeTab === subOption.name;
//                         return (
//                           <div key={subIndex}
//                                className={`p-2.5 text-nowrap pl-3 flex items-center my-0.5 mx-1 rounded-lg cursor-pointer transition-all duration-150 ${
//                                  isSubActive
//                                    ? "bg-white/30 text-white border border-white/40 shadow-sm"
//                                    : "text-white/90 hover:bg-white/15 hover:border hover:border-white/20"
//                                }`}
//                                onClick={(event) => handleSubOptionClick(event, subOption)}
//                                onMouseOver={(event) => handleSubOptionMouseOver(event, subOption.name)}
//                                onMouseOut={handleMouseOut}>
//                             <span className="mr-2.5 text-[14px]">{subOption.icon}</span>
//                             {!isSidebarCollapsed && <span className="text-[13px] font-medium">{subOption.name}</span>}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       <div className={`relative flex-1 p-4 transition-all duration-300 ${isSidebarCollapsed ? "ml-16" : "ml-[240px]"}`} style={{ zIndex: 1 }}>
//         {activeTab === "Employees Dashboard" && (
//           <EmployeDashboard
//             onViewProfile={() => handleSetActiveTab("Profile")}
//             onLeave={() => handleSetActiveTab("Apply Leave")}
//             onHoliday={() => handleSetActiveTab("Holidays")}
//           />
//         )}
//         {activeTab === "All Employees" && (
//           <PermissionGate anyOf={["employees.list", "employees.compensation"]}><AllEmployees /></PermissionGate>
//         )}
//         {activeTab === "Holidays" && <EmployeHoliday />}
//         {activeTab === "Events" && <Event />}
//         {activeTab === "Activities" && <Activities />}
//         {activeTab === "Posts" && <PostsFeed />}
//         {activeTab === "Profile" && <Profile />}
//         {activeTab === "Projects" && <ProjectList />}
//         {activeTab === "Inbox" && <Inbox />}
//         {activeTab === "Chat" && <Chat />}
//         {activeTab === "Attendance" && <Attendance />}
//         {activeTab === "Rules" && <Rules />}
//         {activeTab === "Tickets" && <Tickets />}
//         {activeTab === "Apply Leave" && (
//           <PermissionGate anyOf={["hr.my_requests", "hr.create_request"]}><ApplyLeave /></PermissionGate>
//         )}
//         {activeTab === "Payslips" && (
//           <PermissionGate anyOf={["payroll.payslips"]}><Main /></PermissionGate>
//         )}
//         {activeTab === "Salary Structure" && (
//           <PermissionGate anyOf={["employees.view_compensation"]}><SalaryStructure /></PermissionGate>
//         )}
//         {activeTab === "Declaration" && (
//           <PermissionGate anyOf={["employees.it_declarations"]}><Declaration /></PermissionGate>
//         )}
//         {activeTab === "Bank Account" && (
//           <PermissionGate anyOf={["employees.compensation"]}><BankAccount /></PermissionGate>
//         )}
//       </div>

//       {tooltip.show && (
//         <div className="fixed p-2 px-3 backdrop-blur-2xl bg-white/90 border border-white/60 text-slate-800 rounded-xl shadow-2xl shadow-black/20 z-50 text-xs font-semibold whitespace-nowrap ring-1 ring-white/40"
//              style={{ left: `${tooltip.position.x}px`, top: `${tooltip.position.y}px` }}>
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeSideBar;




// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { IoMdMenu } from "react-icons/io";
// import { FiArrowLeft } from "react-icons/fi";
// import profileFallback from "../employeeAssets/profile/boy.png";
// import EmployeeNavBar from "./EmployeeNavBar";
// import AllEmployees from "./options/allEmployees/AllEmployees";
// import ApplyLeave from "./options/applyLeave/ApplyLeave";
// import Main from "./options/payslips/Main";
// import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
// import Inbox from "./options/employe_inbox/EmployeInbox";
// import {
//   FaUsers, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaSignOutAlt, FaProjectDiagram,
//   FaClipboardList, FaGavel, FaTicketAlt, FaRegCommentDots, FaNewspaper,
// } from "react-icons/fa";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { PiHandDepositFill } from "react-icons/pi";
// import SalaryStructure from "./options/payslips/SalaryStructure";
// import Event from "./options/events/Events";
// import Declaration from "./options/payslips/Declaration";
// import BankAccount from "./options/payslips/BankAccount";
// import Chat from "./options/chat/Chat";
// import PostsFeed from "./options/postfeed/PostsFeed";
// import Rules from "./options/rules/Rules";
// import ProjectList from "./options/projectList/ProjectList";
// import Profile from "./options/profile/Profile";
// import Tickets from "./options/tickets/Tickets";
// import { useDispatch, useSelector } from "react-redux";
// import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
// import { useNavigate } from "react-router-dom";
// import { MdSpaceDashboard } from "react-icons/md";
// import { ImProfile } from "react-icons/im";
// import Attendance from "./options/attendance/Attendance";
// import Activities from "./options/employeActivites/EmployeeActivities";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import { useTheme } from "../context/ThemeContext";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import PermissionGate from "../components/PermissionGate";

// const readLocalUser = () => {
//   try { return JSON.parse(localStorage.getItem("user") || "{}") || {}; }
//   catch { return {}; }
// };
// const displayNameOf = (u) => {
//   if (!u) return "USER NAME";
//   const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
//   const name = fromParts || u.name || u.email?.split("@")[0] || "USER NAME";
//   return name.toUpperCase();
// };
// const displayEmployeeId = (u) => u?.employeeId || u?.employee_id || "—";
// const displayDesignationOf = (u) => {
//   if (!u) return "—";
//   if (u.designation) return u.designation;
//   if (u.role) { const s = String(u.role).replace(/_/g, " "); return s.charAt(0).toUpperCase() + s.slice(1); }
//   return "—";
// };
// const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;
// const hexToRgbString = (hex) => {
//   const h = (hex || "#0098F1").replace("#", "");
//   const r = parseInt(h.slice(0, 2), 16) || 0;
//   const g = parseInt(h.slice(2, 4), 16) || 0;
//   const b = parseInt(h.slice(4, 6), 16) || 0;
//   return `${r}, ${g}, ${b}`;
// };

// const EmployeeSideBar = ({ isImpersonating }) => {
//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(
//     localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);
//   const navigate = useNavigate();
//   const { theme, themes, customColors, darken } = useTheme();
//   const { has, setView } = usePermissionsContext();

//   const glassStops = useMemo(() => {
//     const t = theme === "custom"
//       ? { stops: customColors.length > 1
//           ? customColors
//           : [customColors[0] || "#0098F1", darken(customColors[0] || "#0098F1", 25)] }
//       : themes[theme] || themes.blue;
//     return t?.stops || ["#0098F1", "#0077cc"];
//   }, [theme, themes, customColors, darken]);

//   const glassGradient = useMemo(() => {
//     const parts = glassStops.map((c, i) => {
//       const pct = glassStops.length > 1
//         ? Math.round((i / (glassStops.length - 1)) * 100)
//         : 0;
//       return `rgba(${hexToRgbString(c)}, 0.88) ${pct}%`;
//     });
//     return `linear-gradient(to bottom, ${parts.join(", ")})`;
//   }, [glassStops]);

//   const fromRgb = hexToRgbString(glassStops[0]);

//   const localUser = useState(() => readLocalUser())[0];
//   const user = auth?.user?.id ? auth.user : localUser || {};
//   const [profileImage, setProfileImage] = useState(() => avatarOf(user));

//   useEffect(() => {
//     const next = avatarOf(user);
//     if (next) setProfileImage(next);
//   }, [user?.profileImage, user?.profile_image]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (e) => setProfileImage(e.target.result);
//     reader.readAsDataURL(file);
//   };

//   const triggerFileInput = () => document.getElementById("fileInput")?.click();

//   const ALL_OPTIONS = [
//     { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },
//     { title: "All Employees", icon: <FaUsers />, anyOf: ["employees.list", "employees.compensation"] },
//     { title: "Attendance", icon: <FaClipboardList /> },
//     { title: "Apply Leave", icon: <FaCalendarCheck />, anyOf: ["hr.my_requests", "hr.create_request"] },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Holidays", icon: <FaCalendarAlt /> },
//     {
//       title: "Payroll",
//       icon: <FaMoneyCheckAlt />,
//       subOptions: [
//         { name: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
//         { name: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
//         { name: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
//         { name: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
//       ],
//       showAlways: false,
//     },
//     { title: "Profile", icon: <ImProfile /> },
//     { title: "Projects", icon: <FaProjectDiagram /> },
//     { title: "Events", icon: <BsCalendarEvent /> },
//     { title: "Chat", icon: <FaRegCommentDots /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "Tickets", icon: <FaTicketAlt /> },
//     { title: "Rules", icon: <FaGavel /> },
//     { title: "Logout", icon: <FaSignOutAlt /> },
//   ];

//   const options = ALL_OPTIONS.map((opt) => {
//     if (!opt.anyOf && !opt.subOptions) return opt;
//     if (opt.anyOf) return opt.anyOf.some((k) => has(k)) ? opt : null;
//     if (opt.subOptions) {
//       const subs = opt.subOptions.filter((s) => !s.anyOf || s.anyOf.some((k) => has(k)));
//       if (subs.length === 0 && !opt.showAlways) return null;
//       return { ...opt, subOptions: subs };
//     }
//     return opt;
//   }).filter(Boolean);

//   useEffect(() => {
//     const token = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 12, y: rect.top } });
//     }
//   };
//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState = openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       if (option.title === "Logout") handleLogout();
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//     localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
//   };

//   const toggleSidebar = () => { if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed); };

//   const handleLogout = async () => {
//     try { await dispatch(logoutUser()).unwrap(); }
//     catch { /* ignore */ }
//     finally {
//       localStorage.removeItem("employeeJwt");
//       localStorage.removeItem("employee");
//       localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
//       localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
//       navigate("/");
//     }
//   };

//   const handleExitImpersonate = () => {
//     setView("hr");
//     navigate("/hr");
//   };

//   const handleIconClick = (iconTitle) => { setActiveTab(iconTitle); localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle); };
//   const handleSetActiveTab = (tab) => { setActiveTab(tab); localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab); };

//   const displayName = displayNameOf(user);
//   const displayId = displayEmployeeId(user);
//   const displayDesignation = displayDesignationOf(user);

//   return (
//     <div className="relative min-h-screen">
//       <div className="fixed inset-0 pointer-events-none" style={{
//         zIndex: 0,
//         background: `
//           radial-gradient(ellipse 1400px 800px at 8% -20%, rgba(var(--primary-rgb), 0.22), transparent 65%),
//           radial-gradient(ellipse 1200px 700px at 92% -15%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.16), transparent 65%),
//           radial-gradient(ellipse 900px 600px at 50% 110%, rgba(var(--primary-rgb), 0.08), transparent 60%),
//           #f8fafc
//         `,
//       }} />

//       <EmployeeNavBar onIconClick={handleIconClick} options={options} />

//       <div className={`flex flex-col h-screen fixed transition-all duration-300 ${isSidebarCollapsed ? "w-16" : "w-[240px]"} pb-10 z-10 top-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-track-transparent shadow-2xl shadow-black/20`}
//            style={{
//              backgroundImage: glassGradient,
//              backdropFilter: "blur(24px)",
//              WebkitBackdropFilter: "blur(24px)",
//              borderRight: "1px solid rgba(255,255,255,0.20)",
//              boxShadow: `0 20px 60px rgba(${fromRgb}, 0.15), 0 0 0 1px rgba(255,255,255,0.10), inset 1px 0 0 rgba(255,255,255,0.15)`,
//            }}>

//         {isImpersonating && (
//           <div className="px-4 pt-4">
//             <button
//               onClick={handleExitImpersonate}
//               className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-500 text-white font-semibold text-sm shadow-md hover:bg-rose-600 transition-all"
//             >
//               <FiArrowLeft /> Exit Employee View
//             </button>
//           </div>
//         )}

//         <div className="flex flex-col pr-3 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <button onClick={toggleSidebar}
//                     className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md bg-white/15 border border-white/20 hover:bg-white/25 active:scale-95 transition-all duration-200">
//               <IoMdMenu className="text-white h-[22px]" />
//             </button>
//           </div>

//           {!isSidebarCollapsed && (
//             <div className="mx-3 mb-4 p-3 rounded-2xl backdrop-blur-md bg-white/15 border border-white/25 shadow-lg shadow-black/10">
//               <div className="flex items-start gap-2.5">
//                 <img src={profileImage}
//                      className="rounded-full w-[50px] h-[50px] cursor-pointer object-cover flex-shrink-0 border-2 border-white/40 shadow-md shadow-black/20"
//                      alt="Profile" onClick={triggerFileInput}
//                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = profileFallback; }} />
//                 <input id="fileInput" type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageUpload} />
//                 <div className="flex flex-col gap-0.5 min-w-0 flex-1">
//                   <p className="text-[13px] leading-5 font-bold text-white truncate drop-shadow-sm">{displayName}</p>
//                   <p className="text-[11px] leading-4 text-white/85 truncate">ID: {displayId}</p>
//                   <p className="text-[11px] leading-4 text-white/75 truncate">{displayDesignation}</p>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="flex flex-col mt-2 gap-0.5">
//             {options.map((option, index) => {
//               const isActive = activeTab === option.title || (option.subOptions && openDropdown === option.title);
//               return (
//                 <div key={index}
//                      className={`mx-2 flex flex-col transition-all duration-200 cursor-pointer rounded-xl ${
//                        isActive
//                          ? "backdrop-blur-xl bg-white/25 border border-white/40 shadow-lg shadow-black/20 text-white"
//                          : "text-white/85 hover:bg-white/10 hover:border hover:border-white/20"
//                      }`}
//                      onClick={() => handleOptionClick(option)}
//                      onMouseOver={(event) => handleMouseOver(event, option.title)}
//                      onMouseOut={handleMouseOut}>
//                   <div className="p-2.5 pl-3 text-[15px] flex items-center">
//                     <span className="text-[17px] flex-shrink-0">{option.icon}</span>
//                     {!isSidebarCollapsed && <span className="ml-3 font-medium">{option.title}</span>}
//                     {option.subOptions && !isSidebarCollapsed && (
//                       <span className="ml-auto text-[10px] opacity-80">{openDropdown === option.title ? "▲" : "▼"}</span>
//                     )}
//                   </div>
//                   {option.subOptions && openDropdown === option.title && (
//                     <div className="mx-1.5 mb-1.5 rounded-xl bg-black/15 backdrop-blur-md border border-white/15 transition-all duration-300 overflow-hidden">
//                       {option.subOptions.map((subOption, subIndex) => {
//                         const isSubActive = activeTab === subOption.name;
//                         return (
//                           <div key={subIndex}
//                                className={`p-2.5 text-nowrap pl-3 flex items-center my-0.5 mx-1 rounded-lg cursor-pointer transition-all duration-150 ${
//                                  isSubActive
//                                    ? "bg-white/30 text-white border border-white/40 shadow-sm"
//                                    : "text-white/90 hover:bg-white/15 hover:border hover:border-white/20"
//                                }`}
//                                onClick={(event) => handleSubOptionClick(event, subOption)}
//                                onMouseOver={(event) => handleSubOptionMouseOver(event, subOption.name)}
//                                onMouseOut={handleMouseOut}>
//                             <span className="mr-2.5 text-[14px]">{subOption.icon}</span>
//                             {!isSidebarCollapsed && <span className="text-[13px] font-medium">{subOption.name}</span>}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       <div className={`relative flex-1 p-4 transition-all duration-300 ${isSidebarCollapsed ? "ml-16" : "ml-[240px]"}`} style={{ zIndex: 1 }}>
//         {activeTab === "Employees Dashboard" && (
//           <EmployeDashboard
//             onViewProfile={() => handleSetActiveTab("Profile")}
//             onLeave={() => handleSetActiveTab("Apply Leave")}
//             onHoliday={() => handleSetActiveTab("Holidays")}
//           />
//         )}
//         {activeTab === "All Employees" && (
//           <PermissionGate anyOf={["employees.list", "employees.compensation"]}><AllEmployees /></PermissionGate>
//         )}
//         {activeTab === "Holidays" && <EmployeHoliday />}
//         {activeTab === "Events" && <Event />}
//         {activeTab === "Activities" && <Activities />}
//         {activeTab === "Posts" && <PostsFeed />}
//         {activeTab === "Profile" && <Profile />}
//         {activeTab === "Projects" && <ProjectList />}
//         {activeTab === "Inbox" && <Inbox />}
//         {activeTab === "Chat" && <Chat />}
//         {activeTab === "Attendance" && <Attendance />}
//         {activeTab === "Rules" && <Rules />}
//         {activeTab === "Tickets" && <Tickets />}
//         {activeTab === "Apply Leave" && (
//           <PermissionGate anyOf={["hr.my_requests", "hr.create_request"]}><ApplyLeave /></PermissionGate>
//         )}
//         {activeTab === "Payslips" && (
//           <PermissionGate anyOf={["payroll.payslips"]}><Main /></PermissionGate>
//         )}
//         {activeTab === "Salary Structure" && (
//           <PermissionGate anyOf={["employees.view_compensation"]}><SalaryStructure /></PermissionGate>
//         )}
//         {activeTab === "Declaration" && (
//           <PermissionGate anyOf={["employees.it_declarations"]}><Declaration /></PermissionGate>
//         )}
//         {activeTab === "Bank Account" && (
//           <PermissionGate anyOf={["employees.compensation"]}><BankAccount /></PermissionGate>
//         )}
//       </div>

//       {tooltip.show && (
//         <div className="fixed p-2 px-3 backdrop-blur-2xl bg-white/90 border border-white/60 text-slate-800 rounded-xl shadow-2xl shadow-black/20 z-50 text-xs font-semibold whitespace-nowrap ring-1 ring-white/40"
//              style={{ left: `${tooltip.position.x}px`, top: `${tooltip.position.y}px` }}>
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeSideBar;








/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from "react";
import { IoMdMenu } from "react-icons/io";
import { FiArrowLeft } from "react-icons/fi";
import profileFallback from "../employeeAssets/profile/boy.png";
import EmployeeNavBar from "./EmployeeNavBar";
import AllEmployees from "./options/allEmployees/AllEmployees";
import ApplyLeave from "./options/applyLeave/ApplyLeave";
import Main from "./options/payslips/Main";
import EmployeHoliday from "./options/employe_holiday/EmployeHoliday";
import Inbox from "./options/employe_inbox/EmployeInbox";
import {
  FaUsers, FaCalendarAlt, FaCalendarCheck, FaTasks,
  FaMoneyCheckAlt, FaSignOutAlt, FaProjectDiagram,
  FaClipboardList, FaGavel, FaTicketAlt, FaRegCommentDots, FaNewspaper,
} from "react-icons/fa";
import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { PiHandDepositFill } from "react-icons/pi";
import SalaryStructure from "./options/payslips/SalaryStructure";
import Event from "./options/events/Events";
import Declaration from "./options/payslips/Declaration";
import BankAccount from "./options/payslips/BankAccount";
import Chat from "./options/chat/Chat";
import PostsFeed from "./options/postfeed/PostsFeed";
import Rules from "./options/rules/Rules";
import ProjectList from "./options/projectList/ProjectList";
import Profile from "./options/profile/Profile";
import Tickets from "./options/tickets/Tickets";
import { useDispatch, useSelector } from "react-redux";
import EmployeDashboard from "./options/employe_dashboard/EmployeDashboard";
import { useNavigate } from "react-router-dom";
import { MdSpaceDashboard } from "react-icons/md";
import { ImProfile } from "react-icons/im";
import Attendance from "./options/attendance/Attendance";
import Activities from "./options/employeActivites/EmployeeActivities";
import { getUser, logoutUser } from "../store/slices/authSlice";
import { useTheme } from "../context/ThemeContext";
import { usePermissionsContext } from "../context/PermissionsContext";
import PermissionGate from "../components/PermissionGate";

const readLocalUser = () => {
  try { return JSON.parse(localStorage.getItem("user") || "{}") || {}; }
  catch { return {}; }
};
const displayNameOf = (u) => {
  if (!u) return "USER NAME";
  const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
  const name = fromParts || u.name || u.email?.split("@")[0] || "USER NAME";
  return name.toUpperCase();
};
const displayEmployeeId = (u) => u?.employeeId || u?.employee_id || "—";
const displayDesignationOf = (u) => {
  if (!u) return "—";
  if (u.designation) return u.designation;
  if (u.role) { const s = String(u.role).replace(/_/g, " "); return s.charAt(0).toUpperCase() + s.slice(1); }
  return "—";
};
const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;
const hexToRgbString = (hex) => {
  const h = (hex || "#0098F1").replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) || 0;
  const g = parseInt(h.slice(2, 4), 16) || 0;
  const b = parseInt(h.slice(4, 6), 16) || 0;
  return `${r}, ${g}, ${b}`;
};

const EmployeeSideBar = ({ isImpersonating }) => {
  const [activeTab, setActiveTab] = useState(
    localStorage.getItem("EMPLOYEE_ACTIVE_TAB") || "Employees Dashboard"
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(
    localStorage.getItem("EMPLOYEE_OPEN_DROPDOWN") || ""
  );
  const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });

  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { theme, themes, customColors, darken } = useTheme();
  const { has, setView } = usePermissionsContext();

  const glassStops = useMemo(() => {
    const t = theme === "custom"
      ? { stops: customColors.length > 1
          ? customColors
          : [customColors[0] || "#0098F1", darken(customColors[0] || "#0098F1", 25)] }
      : themes[theme] || themes.blue;
    return t?.stops || ["#0098F1", "#0077cc"];
  }, [theme, themes, customColors, darken]);

  const glassGradient = useMemo(() => {
    const parts = glassStops.map((c, i) => {
      const pct = glassStops.length > 1
        ? Math.round((i / (glassStops.length - 1)) * 100)
        : 0;
      return `rgba(${hexToRgbString(c)}, 0.88) ${pct}%`;
    });
    return `linear-gradient(to bottom, ${parts.join(", ")})`;
  }, [glassStops]);

  const fromRgb = hexToRgbString(glassStops[0]);

  const localUser = useState(() => readLocalUser())[0];
  const user = auth?.user?.id ? auth.user : localUser || {};
  const [profileImage, setProfileImage] = useState(() => avatarOf(user));

  useEffect(() => {
    const next = avatarOf(user);
    if (next) setProfileImage(next);
  }, [user?.profileImage, user?.profile_image]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setProfileImage(e.target.result);
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => document.getElementById("fileInput")?.click();

  const ALL_OPTIONS = [
    { title: "Employees Dashboard", icon: <MdSpaceDashboard /> },
    { title: "All Employees", icon: <FaUsers />, anyOf: ["employees.list", "employees.compensation"] },
    { title: "Attendance", icon: <FaClipboardList /> },
    { title: "Apply Leave", icon: <FaCalendarCheck />, anyOf: ["hr.my_requests", "hr.create_request"] },
    { title: "Activities", icon: <FaTasks /> },
    { title: "Holidays", icon: <FaCalendarAlt /> },
    {
      title: "Payroll",
      icon: <FaMoneyCheckAlt />,
      subOptions: [
        { name: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
        { name: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
        { name: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
        { name: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
      ],
      showAlways: false,
    },
    { title: "Profile", icon: <ImProfile /> },
    { title: "Projects", icon: <FaProjectDiagram /> },
    { title: "Events", icon: <BsCalendarEvent /> },
    { title: "Chat", icon: <FaRegCommentDots /> },
    { title: "Posts", icon: <FaNewspaper /> },
    { title: "Tickets", icon: <FaTicketAlt /> },
    { title: "Rules", icon: <FaGavel /> },
    { title: "Logout", icon: <FaSignOutAlt /> },
  ];

  const options = ALL_OPTIONS.map((opt) => {
    if (!opt.anyOf && !opt.subOptions) return opt;
    if (opt.anyOf) return opt.anyOf.some((k) => has(k)) ? opt : null;
    if (opt.subOptions) {
      const subs = opt.subOptions.filter((s) => !s.anyOf || s.anyOf.some((k) => has(k)));
      if (subs.length === 0 && !opt.showAlways) return null;
      return { ...opt, subOptions: subs };
    }
    return opt;
  }).filter(Boolean);

  useEffect(() => {
    const token = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
    if (token && !auth.user) dispatch(getUser());
  }, [dispatch, auth.user]);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseOver = (event, title) => {
    if (isSidebarCollapsed) {
      const rect = event.currentTarget.getBoundingClientRect();
      setTooltip({ show: true, title, position: { x: rect.right + 12, y: rect.top } });
    }
  };
  const handleSubOptionMouseOver = (event, subOptionTitle) => {
    event.stopPropagation();
    handleMouseOver(event, subOptionTitle);
  };
  const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

  const handleOptionClick = (option) => {
    if (option.subOptions) {
      const newDropdownState = openDropdown === option.title ? "" : option.title;
      setOpenDropdown(newDropdownState);
      localStorage.setItem("EMPLOYEE_OPEN_DROPDOWN", newDropdownState);
    } else {
      setActiveTab(option.title);
      localStorage.setItem("EMPLOYEE_ACTIVE_TAB", option.title);
      setOpenDropdown("");
      localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
      if (option.title === "Logout") handleLogout();
    }
  };

  const handleSubOptionClick = (event, subOption) => {
    event.stopPropagation();
    setActiveTab(subOption.name);
    localStorage.setItem("EMPLOYEE_ACTIVE_TAB", subOption.name);
  };

  const toggleSidebar = () => { if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed); };

  const handleLogout = async () => {
    try { await dispatch(logoutUser()).unwrap(); }
    catch { /* ignore */ }
    finally {
      localStorage.removeItem("employeeJwt");
      localStorage.removeItem("employee");
      localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
      localStorage.removeItem("EMPLOYEE_OPEN_DROPDOWN");
      localStorage.removeItem("view_mode");
      navigate("/");
    }
  };

  const handleExitImpersonate = () => {
    setView("hr");
    navigate("/hr");
  };

  const handleIconClick = (iconTitle) => { setActiveTab(iconTitle); localStorage.setItem("EMPLOYEE_ACTIVE_TAB", iconTitle); };
  const handleSetActiveTab = (tab) => { setActiveTab(tab); localStorage.setItem("EMPLOYEE_ACTIVE_TAB", tab); };

  const displayName = displayNameOf(user);
  const displayId = displayEmployeeId(user);
  const displayDesignation = displayDesignationOf(user);

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 pointer-events-none" style={{
        zIndex: 0,
        background: `
          radial-gradient(ellipse 1400px 800px at 8% -20%, rgba(var(--primary-rgb), 0.22), transparent 65%),
          radial-gradient(ellipse 1200px 700px at 92% -15%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.16), transparent 65%),
          radial-gradient(ellipse 900px 600px at 50% 110%, rgba(var(--primary-rgb), 0.08), transparent 60%),
          #f8fafc
        `,
      }} />

      <EmployeeNavBar onIconClick={handleIconClick} options={options} />

      <div className={`flex flex-col h-screen fixed transition-all duration-300 ${isSidebarCollapsed ? "w-16" : "w-[240px]"} pb-10 z-10 top-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-track-transparent shadow-2xl shadow-black/20`}
           style={{
             backgroundImage: glassGradient,
             backdropFilter: "blur(24px)",
             WebkitBackdropFilter: "blur(24px)",
             borderRight: "1px solid rgba(255,255,255,0.20)",
             boxShadow: `0 20px 60px rgba(${fromRgb}, 0.15), 0 0 0 1px rgba(255,255,255,0.10), inset 1px 0 0 rgba(255,255,255,0.15)`,
           }}>

        {isImpersonating && (
          <div className="px-4 pt-4">
            <button
              onClick={handleExitImpersonate}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-500 text-white font-semibold text-sm shadow-md hover:bg-rose-600 transition-all"
            >
              <FiArrowLeft /> Exit Employee View
            </button>
          </div>
        )}

        <div className="flex flex-col pr-3 text-white">
          <div className="flex justify-between items-center pt-10 pb-5 pl-4">
            <button onClick={toggleSidebar}
                    className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md bg-white/15 border border-white/20 hover:bg-white/25 active:scale-95 transition-all duration-200">
              <IoMdMenu className="text-white h-[22px]" />
            </button>
          </div>

          {!isSidebarCollapsed && (
            <div className="mx-3 mb-4 p-3 rounded-2xl backdrop-blur-md bg-white/15 border border-white/25 shadow-lg shadow-black/10">
              <div className="flex items-start gap-2.5">
                <img src={profileImage}
                     className="rounded-full w-[50px] h-[50px] cursor-pointer object-cover flex-shrink-0 border-2 border-white/40 shadow-md shadow-black/20"
                     alt="Profile" onClick={triggerFileInput}
                     onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = profileFallback; }} />
                <input id="fileInput" type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageUpload} />
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  <p className="text-[13px] leading-5 font-bold text-white truncate drop-shadow-sm">{displayName}</p>
                  <p className="text-[11px] leading-4 text-white/85 truncate">ID: {displayId}</p>
                  <p className="text-[11px] leading-4 text-white/75 truncate">{displayDesignation}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col mt-2 gap-0.5">
            {options.map((option, index) => {
              const isActive = activeTab === option.title || (option.subOptions && openDropdown === option.title);
              return (
                <div key={index}
                     className={`mx-2 flex flex-col transition-all duration-200 cursor-pointer rounded-xl ${
                       isActive
                         ? "backdrop-blur-xl bg-white/25 border border-white/40 shadow-lg shadow-black/20 text-white"
                         : "text-white/85 hover:bg-white/10 hover:border hover:border-white/20"
                     }`}
                     onClick={() => handleOptionClick(option)}
                     onMouseOver={(event) => handleMouseOver(event, option.title)}
                     onMouseOut={handleMouseOut}>
                  <div className="p-2.5 pl-3 text-[15px] flex items-center">
                    <span className="text-[17px] flex-shrink-0">{option.icon}</span>
                    {!isSidebarCollapsed && <span className="ml-3 font-medium">{option.title}</span>}
                    {option.subOptions && !isSidebarCollapsed && (
                      <span className="ml-auto text-[10px] opacity-80">{openDropdown === option.title ? "▲" : "▼"}</span>
                    )}
                  </div>
                  {option.subOptions && openDropdown === option.title && (
                    <div className="mx-1.5 mb-1.5 rounded-xl bg-black/15 backdrop-blur-md border border-white/15 transition-all duration-300 overflow-hidden">
                      {option.subOptions.map((subOption, subIndex) => {
                        const isSubActive = activeTab === subOption.name;
                        return (
                          <div key={subIndex}
                               className={`p-2.5 text-nowrap pl-3 flex items-center my-0.5 mx-1 rounded-lg cursor-pointer transition-all duration-150 ${
                                 isSubActive
                                   ? "bg-white/30 text-white border border-white/40 shadow-sm"
                                   : "text-white/90 hover:bg-white/15 hover:border hover:border-white/20"
                               }`}
                               onClick={(event) => handleSubOptionClick(event, subOption)}
                               onMouseOver={(event) => handleSubOptionMouseOver(event, subOption.name)}
                               onMouseOut={handleMouseOut}>
                            <span className="mr-2.5 text-[14px]">{subOption.icon}</span>
                            {!isSidebarCollapsed && <span className="text-[13px] font-medium">{subOption.name}</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`relative flex-1 p-4 transition-all duration-300 ${isSidebarCollapsed ? "ml-16" : "ml-[240px]"}`} style={{ zIndex: 1 }}>
        {activeTab === "Employees Dashboard" && (
          <EmployeDashboard
            onViewProfile={() => handleSetActiveTab("Profile")}
            onLeave={() => handleSetActiveTab("Apply Leave")}
            onHoliday={() => handleSetActiveTab("Holidays")}
          />
        )}
        {activeTab === "All Employees" && (
          <PermissionGate anyOf={["employees.list", "employees.compensation"]}><AllEmployees /></PermissionGate>
        )}
        {activeTab === "Holidays" && <EmployeHoliday />}
        {activeTab === "Events" && <Event />}
        {activeTab === "Activities" && <Activities />}
        {activeTab === "Posts" && <PostsFeed />}
        {activeTab === "Profile" && <Profile />}
        {activeTab === "Projects" && <ProjectList />}
        {activeTab === "Inbox" && <Inbox />}
        {activeTab === "Chat" && <Chat />}
        {activeTab === "Attendance" && <Attendance />}
        {activeTab === "Rules" && <Rules />}
        {activeTab === "Tickets" && <Tickets />}
        {activeTab === "Apply Leave" && (
          <PermissionGate anyOf={["hr.my_requests", "hr.create_request"]}><ApplyLeave /></PermissionGate>
        )}
        {activeTab === "Payslips" && (
          <PermissionGate anyOf={["payroll.payslips"]}><Main /></PermissionGate>
        )}
        {activeTab === "Salary Structure" && (
          <PermissionGate anyOf={["employees.view_compensation"]}><SalaryStructure /></PermissionGate>
        )}
        {activeTab === "Declaration" && (
          <PermissionGate anyOf={["employees.it_declarations"]}><Declaration /></PermissionGate>
        )}
        {activeTab === "Bank Account" && (
          <PermissionGate anyOf={["employees.compensation"]}><BankAccount /></PermissionGate>
        )}
      </div>

      {tooltip.show && (
        <div className="fixed p-2 px-3 backdrop-blur-2xl bg-white/90 border border-white/60 text-slate-800 rounded-xl shadow-2xl shadow-black/20 z-50 text-xs font-semibold whitespace-nowrap ring-1 ring-white/40"
             style={{ left: `${tooltip.position.x}px`, top: `${tooltip.position.y}px` }}>
          {tooltip.title}
        </div>
      )}
    </div>
  );
};

export default EmployeeSideBar;