// // /* eslint-disable no-unused-vars */
// // import React, { useState, useEffect } from "react";
// // import { IoMdMenu } from "react-icons/io";
// // import profile from "../assets/hr/employee/profile/profile.jpg";
// // import NavBar from "./NavBar";
// // import { useDispatch } from "react-redux";
// // import { BsCalendar2CheckFill } from "react-icons/bs";
// // import HolidayTab from "../components/hr/holiday/HolidayList";
// // import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// // import LeaveRequest from "../components/hr/hr_management/leaveRequest/LeaveRequest";
// // import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// // import Attendance from "./hr/hr_management/employeAttandance/Attendance";

// // import AccountPayments from "../components/hr/account/AccountPayments";
// // import AccountExpenses from "../components/hr/account/AccountExpenses";
// // import AccountInvoice from "../components/hr/account/AccountInvoice";
// // import ReportInvoice from "../components/hr/report/ReportInvoice";
// // import ReportExpenses from "../components/hr/report/ReportExpenses";
// // import { useSelector } from "react-redux";
// // import ForHrSidebar from "./ForHrSidebar";
// // import ForProjectSidebar from "./ForProjectSidebar";
// // import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// // import Activities from "../components/hr/activities/Activities";
// // import Events from "../components/hr/events/Events";
// // import HrSocial from "../components/hr/hr_social/HrSocial";
// // import UserList from "../components/hr/user/UserList";
// // import Dashboard from "../components/project/projectDashboard/Dashboard";
// // import AddProject from "./project/projecttab/AddProject";
// // import ProjectGrid from "./project/projecttab/ProjectGrid";
// // import Tickets from "./project/tickets/Tickets";
// // import Teams from "./project/teams/Teams";
// // import Chat from "./project/chat/Chat";
// // import ProjectList from "./project/projecttab/ProjectList";
// // import ProjectDetails from "./project/projecttab/ProjectDetail";
// // import Attandance from "./hr/hr_management/employeAttandance/Attendance";
// // import Inbox from "./project/inbox/Inbox";
// // //import { getUser } from "../State/Auth/Action";
// // import Compensation from "./hr/hr_management/compensation/Compensation";
// // import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// // import PaySlip from "./hr/payroll/paySlips/PaySlips";
// // import Settlement from "./hr/payroll/settlement/Settlement";
// // import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// // import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// // import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// // import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// // import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// // import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// // import Department from "./hr/hr_management/department/DepartmentList";
// // import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";

// // import { useNavigate } from "react-router-dom";
// // import {
// //   FaTachometerAlt,
// //   FaCalendarAlt,
// //   FaCalendarCheck,
// //   FaMoneyCheckAlt,
// //   FaLock,
// //   FaUsers,
// //   FaBuilding,
// // } from "react-icons/fa";
// // import { GiPayMoney } from "react-icons/gi";
// // import { MdOutlinePayment } from "react-icons/md";
// // import { MdAdminPanelSettings } from "react-icons/md";
// // import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// // import { FaMoneyBillTransfer } from "react-icons/fa6";
// // import { GiTakeMyMoney } from "react-icons/gi";
// // import { TbMoneybag } from "react-icons/tb";
// // import { MdOutlineSocialDistance } from "react-icons/md";
// // import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// // import { GrProjects } from "react-icons/gr";
// // import { TbListDetails } from "react-icons/tb";
// // import {
// //   FaTasks,
// //   FaUserFriends,
// //   FaFileAlt,
// //   FaUser,
// //   FaClipboardList,
// // } from "react-icons/fa";
// // const SideBar = () => {
// //   const [activeTab, setActiveTab] = useState(
// //     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
// //   );
// //   const [selectedHeader, setSelectedHeader] = useState(
// //     localStorage.getItem("HR_HEADER") || "Hr"
// //   );
// //   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
// //   const [profileImage, setProfileImage] = useState(profile);
// //   const [tooltip, setTooltip] = useState({
// //     show: false,
// //     title: "",
// //     position: { x: 0, y: 0 },
// //   });
// //   const payrollOptions = [
// //     { title: "DashBoard", icon: <TbMoneybag /> },
// //     { title: "Run payroll", icon: <GiPayMoney /> },
// //     { title: "Payroll Summary", icon: <MdOutlinePayment /> },
// //     { title: "Payroll settings", icon: <MdAdminPanelSettings /> },

// //     { title: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
// //     { title: "Settlements", icon: <FaMoneyBillTransfer /> },
// //     { title: "Payroll Forms", icon: <GiTakeMyMoney /> },
// //   ];

// //   const authOptions = [
// //     { title: "Logout", link: "/option", icon: <FaBuilding /> },
// //     { title: "Register", link: "/register", icon: <FaBuilding /> },
// //     {
// //       title: "Forgot Password",
// //       link: "/forget-password",
// //       icon: <FaBuilding />,
// //     },
// //     { title: "Page 404", link: "/404", icon: <FaBuilding /> },
// //   ];
// //   const employeeOptions = [
// //     { title: "All Employees", icon: <FaUsers /> },
// //     { title: "Compensation", icon: <FaBuilding /> },

// //     { title: "IT Declarations", icon: <FaBuilding /> },
// //     { title: "Leaves", icon: <FaBuilding /> },
// //     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
// //     { title: "Department", icon: <FaBuilding /> },
// //     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },

// //     { title: "Onboarding", icon: <FaBuilding /> },
// //   ];

// //   const reportOptions = [
// //     { title: "Report Invoice", icon: <FaFileAlt /> },
// //     { title: "Report Expenses", icon: <FaFileAlt /> },
// //   ];

// //   const accountOptions = [
// //     { title: "Account Payment", icon: <FaMoneyCheckAlt /> },
// //     { title: "Account Expenses", icon: <FaMoneyCheckAlt /> },
// //     { title: "Account Invoice", icon: <FaMoneyCheckAlt /> },
// //   ];
// //   const options = [
// //     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
// //     { title: "Holiday", icon: <FaCalendarAlt /> },
// //     { title: "Events", icon: <FaCalendarCheck /> },
// //     { title: "Activities", icon: <FaTasks /> },
// //     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
// //     {
// //       title: "HR Management",
// //       icon: <FaUserFriends />,
// //       subOptions: employeeOptions,
// //     },
// //     {
// //       title: "PayRoll",
// //       icon: <FaMoneyCheckAlt />,
// //       subOptions: payrollOptions,
// //     },
// //     {
// //       title: "Reports",
// //       icon: <FaFileAlt />,
// //       subOptions: reportOptions,
// //     },
// //     {
// //       title: "Accounts",
// //       icon: <FaMoneyCheckAlt />,
// //       subOptions: accountOptions,
// //     },
// //     {
// //       title: "Authentication",
// //       icon: <FaLock />,
// //       subOptions: authOptions,
// //     },
// //   ];
// //   const projectDropdownOptions = [
// //     { title: "Add Project", icon: <GoProjectSymlink /> },
// //     { title: "Project List", icon: <GoProjectRoadmap /> },
// //     { title: "Project Grid", icon: <GrProjects /> },
// //     { title: "Project Detail", icon: <TbListDetails /> },
// //   ];

// //   const projectOptions = [
// //     { title: "Dashboard", icon: <FaTachometerAlt /> },
// //     // { title: "Inbox", icon: <FaFileAlt /> },
// //     { title: "Chat", icon: <FaUser /> },
// //     {
// //       title: "Project",
// //       icon: <FaTasks />,
// //       subOptions: projectDropdownOptions,
// //     },
// //     { title: "Clients", icon: <FaUserFriends /> },
// //     { title: "Teams", icon: <FaUsers /> },
// //     { title: "Tickets", icon: <FaClipboardList /> },
// //   ];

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
// //   const jwt = localStorage.getItem("hrJwt");
// //   const auth = useSelector((state) => state.auth);
// //   const dispatch = useDispatch();

// //   const handleHeaderClick = (header) => {
// //     localStorage.setItem("HR_HEADER", header);
// //     setSelectedHeader(header);
// //   };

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

// //   const handleMouseOut = () => {
// //     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
// //   };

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

// //   const toggleSidebar = () => {
// //     if (window.innerWidth >= 768) {
// //       setIsSidebarCollapsed(!isSidebarCollapsed);
// //     }
// //   };

// //   useEffect(() => {
// //     if (jwt) {
// //       dispatch(getUser(jwt));
// //     }
// //   }, [jwt, auth.jwt, dispatch]);

// //   const handleIconClick = (iconTitle) => {
// //     setActiveTab(iconTitle);
// //   };

// //   return (
// //     <div className="relative h-auto bg-[#0088f1] bg-opacity-10">
// //       <NavBar
// //         onIconClick={handleIconClick}
// //         options={options}
// //         projectOptions={projectOptions}
// //       />
// //       <div
// //         className={`fixed top-0 h-screen pb-10 bg-[#0098f1] text-white overflow-x-hidden scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent ${
// //           isSidebarCollapsed ? "w-16" : "w-[240px]"
// //         } transition-all duration-300 ease-in-out`}
// //       >
// //         <div className="flex justify-between items-center pt-10 pb-5 pl-5">
// //           <IoMdMenu
// //             className="text-white h-[30px] absolute top-4 cursor-pointer"
// //             onClick={toggleSidebar}
// //           />
// //         </div>
// //         <div>
// //           {!isSidebarCollapsed && (
// //             <>
// //               <div className="flex items-center  w-64 relative top-0 pb-4 px-2">
// //                 <img
// //                   src={profileImage}
// //                   className="rounded-full w-[50px] h-[50px] cursor-pointer"
// //                   alt="Profile"
// //                   onClick={triggerFileInput}
// //                 />
// //                 <input
// //                   id="fileInput"
// //                   type="file"
// //                   accept="image/*"
// //                   style={{ display: "none" }}
// //                   onChange={handleImageUpload}
// //                 />

// //                 <p className="text-[16px] uppercase leading-4 font-bold text-wrap text-white pb-8 pl-2">
// //                   {/* Welcome{" "} */}
// //                   {auth.user ? auth.user.firstName : "User"}
// //                   {/* {auth.employee
// //                       ? auth.employee.firstName.toUpperCase() +
// //                         " " +
// //                         auth.employee.lastName.toUpperCase()
// //                       : "User Name"} */}
// //                 </p>
// //               </div>
// //               <div className=" flex relative bottom-10 left-14">
// //                 <p className="text-[16px] leading-4 text-wrap w-48  text-white pl-2">
// //                   {/* {auth.employee
// //                       ? auth.employee.designation
// //                       : "user designation"} */}
// //                   Super Admin
// //                 </p>
// //               </div>
// //             </>
// //           )}
// //         </div>

// //         {!isSidebarCollapsed && (
// //           <div className="text-[16px] text-white flex justify-around pr-5 pb-3 items-center">
// //             <span
// //               className={`cursor-pointer ${
// //                 selectedHeader === "Hr"
// //                   ? "underline decoration-2 underline-offset-8"
// //                   : ""
// //               }`}
// //               onClick={() => handleHeaderClick("Hr")}
// //             >
// //               Hr
// //             </span>
// //             <span
// //               className={`cursor-pointer ${
// //                 selectedHeader === "Project"
// //                   ? "underline decoration-3 underline-offset-8"
// //                   : ""
// //               }`}
// //               onClick={() => handleHeaderClick("Project")}
// //             >
// //               Projects
// //             </span>
// //           </div>
// //         )}
// //         {selectedHeader === "Hr" && (
// //           <ForHrSidebar
// //             isSidebarCollapsed={isSidebarCollapsed}
// //             activeTab={activeTab}
// //             setActiveTab={setActiveTab}
// //             handleMouseOver={handleMouseOver}
// //             handleMouseOut={handleMouseOut}
// //           />
// //         )}
// //         {selectedHeader === "Project" && (
// //           <ForProjectSidebar
// //             isSidebarCollapsed={isSidebarCollapsed}
// //             activeTab={activeTab}
// //             setActiveTab={setActiveTab}
// //             handleMouseOver={handleMouseOver}
// //             handleMouseOut={handleMouseOut}
// //           />
// //         )}
// //       </div>

// //       <div
// //         className={`flex-1  ml-4 transition-all ${
// //           isSidebarCollapsed ? "ml-[70px]" : "ml-[240px]"
// //         }`}
// //       >
// //         {activeTab === "Holiday" && <HolidayTab />}
// //         {activeTab === "Events" && <Events />}
// //         {activeTab === "Department" && <Department />}
// //         {activeTab === "Activities" && <Activities />}
// //         {activeTab === "HR Social" && <HrSocial />}
// //         {activeTab === "All Employees" && <AllEmployee />}
// //         {activeTab === "Emp password Request" && <EmployeePasswordReq />}

// //         {activeTab === "Report Invoice" && <ReportInvoice />}
// //         {activeTab === "Report Expenses" && <ReportExpenses />}
// //         {activeTab === "Account Payment" && <AccountPayments />}
// //         {activeTab === "Account Expenses" && <AccountExpenses />}
// //         {activeTab === "Account Invoice" && <AccountInvoice />}
// //         {activeTab === "Dashboard" && <Dashboard />}
// //         {activeTab === "Inbox" && <Inbox />}
// //         {activeTab === "Chat" && <Chat />}
// //         {activeTab === "Add Project" && <AddProject />}
// //         {activeTab === "Project List" && <ProjectList />}
// //         {activeTab === "Project Grid" && <ProjectGrid />}
// //         {activeTab === "Project Detail" && <ProjectDetails />}
// //         {activeTab === "Clients" && <UserList />}
// //         {activeTab === "Teams" && <Teams />}
// //         {activeTab === "Tickets" && <Tickets />}
// //         {activeTab === "Compensation" && <Compensation />}
// //         {activeTab === "DashBoard" && <PayrollDashboard />}
// //         {activeTab === "Payslips" && <PaySlip />}
// //         {activeTab === "Settlements" && <Settlement />}
// //         {activeTab === "Payroll settings" && <PayrollSettings />}
// //         {activeTab === "Payroll Forms" && <PayrollForms />}
// //         {activeTab === "Onboarding" && <OnBoarding />}
// //         {activeTab === "IT Declarations" && <ITDeclarations />}
// //         {activeTab === "Payroll Summary" && <PayrollSummary />}
// //         {activeTab === "Run payroll" && <RunPayRoll />}
// //         {activeTab === "Emp Attendance" && <Attandance />}
// //         {activeTab === "Leaves" && <Leaves />}
// //         {activeTab === "Hr Dashboard" && <HrDashboard />}
// //       </div>

// //       {tooltip.show && (
// //         <div
// //           className="absolute  bg-white text-[#0098f1] p-2  rounded-md shadow-lg z-50"
// //           style={{
// //             top: `${tooltip.position.y}px`,
// //             left: `${tooltip.position.x}px`,
// //           }}
// //         >
// //           {tooltip.title}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default SideBar;





// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import LeaveRequest from "../components/hr/hr_management/leaveRequest/LeaveRequest";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Attandance from "./hr/hr_management/employeAttandance/Attendance";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import { useNavigate } from "react-router-dom";
// import { FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaMoneyCheckAlt, FaLock, FaUsers, FaBuilding } from "react-icons/fa";
// import { GiPayMoney } from "react-icons/gi";
// import { MdOutlinePayment, MdAdminPanelSettings, MdOutlineSocialDistance } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { GiTakeMyMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import { TbListDetails } from "react-icons/tb";
// import { FaTasks, FaUserFriends, FaFileAlt, FaUser, FaClipboardList } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";

// const SideBar = () => {
//     const [activeTab, setActiveTab] = useState(
//         localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//     );
//     const [selectedHeader, setSelectedHeader] = useState(
//         localStorage.getItem("HR_HEADER") || "Hr"
//     );
//     const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//     const [profileImage, setProfileImage] = useState(profile);
//     const [tooltip, setTooltip] = useState({
//         show: false,
//         title: "",
//         position: { x: 0, y: 0 },
//     });

//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const auth = useSelector((state) => state.auth);

//     // Payroll options
//     const payrollOptions = [
//         { title: "DashBoard", icon: <TbMoneybag /> },
//         { title: "Run payroll", icon: <GiPayMoney /> },
//         { title: "Payroll Summary", icon: <MdOutlinePayment /> },
//         { title: "Payroll settings", icon: <MdAdminPanelSettings /> },
//         { title: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//         { title: "Settlements", icon: <FaMoneyBillTransfer /> },
//         { title: "Payroll Forms", icon: <GiTakeMyMoney /> },
//     ];

//     // Auth options
//     const authOptions = [
//         { title: "Logout", link: "/logout", icon: <FaBuilding /> },
//         { title: "Register", link: "/register", icon: <FaBuilding /> },
//         { title: "Forgot Password", link: "/forgot-password", icon: <FaBuilding /> },
//         { title: "Page 404", link: "/404", icon: <FaBuilding /> },
//     ];

//     // Employee options
//     const employeeOptions = [
//         { title: "All Employees", icon: <FaUsers /> },
//         { title: "Compensation", icon: <FaBuilding /> },
//         { title: "IT Declarations", icon: <FaBuilding /> },
//         { title: "Leaves", icon: <FaBuilding /> },
//         { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//         { title: "Department", icon: <FaBuilding /> },
//         { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//         { title: "Onboarding", icon: <FaBuilding /> },
//     ];

//     // Report options
//     const reportOptions = [
//         { title: "Report Invoice", icon: <FaFileAlt /> },
//         { title: "Report Expenses", icon: <FaFileAlt /> },
//     ];

//     // Account options
//     const accountOptions = [
//         { title: "Account Payment", icon: <FaMoneyCheckAlt /> },
//         { title: "Account Expenses", icon: <FaMoneyCheckAlt /> },
//         { title: "Account Invoice", icon: <FaMoneyCheckAlt /> },
//     ];

//     // HR options
//     const options = [
//         { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//         { title: "Holiday", icon: <FaCalendarAlt /> },
//         { title: "Events", icon: <FaCalendarCheck /> },
//         { title: "Activities", icon: <FaTasks /> },
//         { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//         { title: "HR Management", icon: <FaUserFriends />, subOptions: employeeOptions },
//         { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: payrollOptions },
//         { title: "Reports", icon: <FaFileAlt />, subOptions: reportOptions },
//         { title: "Accounts", icon: <FaMoneyCheckAlt />, subOptions: accountOptions },
//         { title: "Authentication", icon: <FaLock />, subOptions: authOptions },
//     ];

//     // Project dropdown options
//     const projectDropdownOptions = [
//         { title: "Add Project", icon: <GoProjectSymlink /> },
//         { title: "Project List", icon: <GoProjectRoadmap /> },
//         { title: "Project Grid", icon: <GrProjects /> },
//         { title: "Project Detail", icon: <TbListDetails /> },
//     ];

//     // Project options
//     const projectOptions = [
//         { title: "Dashboard", icon: <FaTachometerAlt /> },
//         { title: "Chat", icon: <FaUser /> },
//         { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//         { title: "Clients", icon: <FaUserFriends /> },
//         { title: "Teams", icon: <FaUsers /> },
//         { title: "Tickets", icon: <FaClipboardList /> },
//     ];

//     // Handle image upload
//     const handleImageUpload = (event) => {
//         const file = event.target.files[0];
//         if (file) {
//             const reader = new FileReader();
//             reader.onload = (e) => {
//                 setProfileImage(e.target.result);
//             };
//             reader.readAsDataURL(file);
//         }
//     };

//     const triggerFileInput = () => {
//         document.getElementById("fileInput").click();
//     };

//     // Handle header click
//     const handleHeaderClick = (header) => {
//         localStorage.setItem("HR_HEADER", header);
//         setSelectedHeader(header);
//     };

//     // Tooltip handlers
//     const handleMouseOver = (event, title) => {
//         if (isSidebarCollapsed) {
//             const rect = event.currentTarget.getBoundingClientRect();
//             setTooltip({
//                 show: true,
//                 title,
//                 position: { x: rect.right + 10, y: rect.top },
//             });
//         }
//     };

//     const handleMouseOut = () => {
//         setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//     };

//     // Toggle sidebar
//     const toggleSidebar = () => {
//         if (window.innerWidth >= 768) {
//             setIsSidebarCollapsed(!isSidebarCollapsed);
//         }
//     };

//     // Check authentication and fetch user
//     useEffect(() => {
//         const token = localStorage.getItem('token');
        
//         if (token && !auth.user) {
//             console.log('🔄 SideBar: Token found, fetching user...');
//             dispatch(getUser());
//         } else if (!token) {
//             console.log('⚠️ SideBar: No token found, user not authenticated');
//         }
//     }, [dispatch, auth.user]);

//     // Handle window resize
//     useEffect(() => {
//         const handleResize = () => {
//             if (window.innerWidth < 768) {
//                 setIsSidebarCollapsed(true);
//             }
//         };

//         handleResize();
//         window.addEventListener("resize", handleResize);

//         return () => {
//             window.removeEventListener("resize", handleResize);
//         };
//     }, []);

//     // Handle icon click
//     const handleIconClick = (iconTitle) => {
//         setActiveTab(iconTitle);
//         localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     };

//     // Get user display name
//     const getUserDisplayName = () => {
//         if (auth.user) {
//             return `${auth.user.firstName || ''} ${auth.user.lastName || ''}`.trim() || 
//                    auth.user.name || 
//                    auth.user.email?.split('@')[0] || 
//                    "User";
//         }
//         return "User";
//     };

//     // Get user designation
//     const getUserDesignation = () => {
//         if (auth.user) {
//             return auth.user.designation || 
//                    auth.user.role || 
//                    "Super Admin";
//         }
//         return "User Designation";
//     };

//     return (
//         <div className="relative h-auto bg-[#0088f1] bg-opacity-10 min-h-screen">
//             <NavBar
//                 onIconClick={handleIconClick}
//                 options={options}
//                 projectOptions={projectOptions}
//             />
            
//             {/* Sidebar */}
//             <div
//                 className={`fixed top-0 h-screen bg-[#0098f1] text-white overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col ${
//                     isSidebarCollapsed ? "w-16" : "w-[240px]"
//                 }`}
//             >
//                 {/* Menu Toggle */}
//                 <div className="flex justify-between items-center pt-10 pb-5 pl-5 flex-shrink-0">
//                     <IoMdMenu
//                         className="text-white h-7 w-7 cursor-pointer hover:bg-white/10 rounded p-1 transition-colors"
//                         onClick={toggleSidebar}
//                         title="Toggle Sidebar"
//                     />
//                 </div>

//                 {/* User Profile Section */}
//                 {!isSidebarCollapsed && (
//                     <div className="px-4 pb-6 border-b border-white/20 flex-shrink-0">
//                         <div className="flex items-center space-x-3">
//                             <div className="relative">
//                                 <img
//                                     src={profileImage}
//                                     className="rounded-full w-14 h-14 cursor-pointer border-2 border-white shadow-md"
//                                     alt="Profile"
//                                     onClick={triggerFileInput}
//                                     title="Change Profile Picture"
//                                 />
//                                 <input
//                                     id="fileInput"
//                                     type="file"
//                                     accept="image/*"
//                                     className="hidden"
//                                     onChange={handleImageUpload}
//                                 />
//                                 <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
//                             </div>
//                             <div className="flex-1 min-w-0">
//                                 <p className="text-lg font-semibold truncate text-white">
//                                     {getUserDisplayName()}
//                                 </p>
//                                 <p className="text-sm text-white/80 truncate">
//                                     {getUserDesignation()}
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 )}

//                 {/* Header Tabs */}
//                 {!isSidebarCollapsed && (
//                     <div className="flex border-b border-white/20 flex-shrink-0">
//                         <button
//                             className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
//                                 selectedHeader === "Hr"
//                                     ? "bg-white/10 text-white border-b-2 border-white"
//                                     : "text-white/70 hover:text-white hover:bg-white/5"
//                             }`}
//                             onClick={() => handleHeaderClick("Hr")}
//                         >
//                             HR
//                         </button>
//                         <button
//                             className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
//                                 selectedHeader === "Project"
//                                     ? "bg-white/10 text-white border-b-2 border-white"
//                                     : "text-white/70 hover:text-white hover:bg-white/5"
//                             }`}
//                             onClick={() => handleHeaderClick("Project")}
//                         >
//                             Projects
//                         </button>
//                     </div>
//                 )}

//                 {/* Sidebar Content - Scrollable Area */}
//                 <div className="flex-1 overflow-y-auto overflow-x-hidden py-4">
//                     {selectedHeader === "Hr" && (
//                         <ForHrSidebar
//                             isSidebarCollapsed={isSidebarCollapsed}
//                             activeTab={activeTab}
//                             setActiveTab={setActiveTab}
//                             handleMouseOver={handleMouseOver}
//                             handleMouseOut={handleMouseOut}
//                         />
//                     )}
//                     {selectedHeader === "Project" && (
//                         <ForProjectSidebar
//                             isSidebarCollapsed={isSidebarCollapsed}
//                             activeTab={activeTab}
//                             setActiveTab={setActiveTab}
//                             handleMouseOver={handleMouseOver}
//                             handleMouseOut={handleMouseOut}
//                         />
//                     )}
//                 </div>

//                 {/* Footer - Always at the bottom */}
//                 {!isSidebarCollapsed && (
//                     <div className="p-4 border-t border-white/20 bg-[#0088f1] flex-shrink-0">
//                         <p className="text-xs text-white/60 text-center">
//                             HRMS v1.0.0
//                         </p>
//                     </div>
//                 )}
//             </div>

//             {/* Main Content */}
//             <div
//                 className={`min-h-screen transition-all duration-300 ${
//                     isSidebarCollapsed ? "ml-[70px]" : "ml-[240px]"
//                 } p-6`}
//             >
//                 <div className="max-w-7xl mx-auto">
//                     {/* Route-based Content */}
//                     {activeTab === "Holiday" && <HolidayTab />}
//                     {activeTab === "Events" && <Events />}
//                     {activeTab === "Department" && <Department />}
//                     {activeTab === "Activities" && <Activities />}
//                     {activeTab === "HR Social" && <HrSocial />}
//                     {activeTab === "All Employees" && <AllEmployee />}
//                     {activeTab === "Emp password Request" && <EmployeePasswordReq />}
//                     {activeTab === "Report Invoice" && <ReportInvoice />}
//                     {activeTab === "Report Expenses" && <ReportExpenses />}
//                     {activeTab === "Account Payment" && <AccountPayments />}
//                     {activeTab === "Account Expenses" && <AccountExpenses />}
//                     {activeTab === "Account Invoice" && <AccountInvoice />}
//                     {activeTab === "Dashboard" && <Dashboard />}
//                     {activeTab === "Inbox" && <Inbox />}
//                     {activeTab === "Chat" && <Chat />}
//                     {activeTab === "Add Project" && <AddProject />}
//                     {activeTab === "Project List" && <ProjectList />}
//                     {activeTab === "Project Grid" && <ProjectGrid />}
//                     {activeTab === "Project Detail" && <ProjectDetails />}
//                     {activeTab === "Clients" && <UserList />}
//                     {activeTab === "Teams" && <Teams />}
//                     {activeTab === "Tickets" && <Tickets />}
//                     {activeTab === "Compensation" && <Compensation />}
//                     {activeTab === "DashBoard" && <PayrollDashboard />}
//                     {activeTab === "Payslips" && <PaySlip />}
//                     {activeTab === "Settlements" && <Settlement />}
//                     {activeTab === "Payroll settings" && <PayrollSettings />}
//                     {activeTab === "Payroll Forms" && <PayrollForms />}
//                     {activeTab === "Onboarding" && <OnBoarding />}
//                     {activeTab === "IT Declarations" && <ITDeclarations />}
//                     {activeTab === "Payroll Summary" && <PayrollSummary />}
//                     {activeTab === "Run payroll" && <RunPayRoll />}
//                     {activeTab === "Emp Attendance" && <Attendance />}
//                     {activeTab === "Leaves" && <Leaves />}
//                     {activeTab === "Hr Dashboard" && <HrDashboard />}
                    
//                     {/* Default content when no tab is selected */}
//                     {!activeTab && (
//                         <div className="flex flex-col items-center justify-center h-96">
//                             <h1 className="text-3xl font-bold text-gray-800 mb-4">
//                                 Welcome to HRMS Dashboard
//                             </h1>
//                             <p className="text-gray-600 text-center max-w-md">
//                                 Select an option from the sidebar to get started.
//                             </p>
//                         </div>
//                     )}
//                 </div>
//             </div>

//             {/* Tooltip */}
//             {tooltip.show && (
//                 <div
//                     className="fixed bg-gray-900 text-white px-3 py-2 rounded-md shadow-lg z-50 text-sm max-w-xs"
//                     style={{
//                         top: `${tooltip.position.y}px`,
//                         left: `${tooltip.position.x}px`,
//                     }}
//                 >
//                     {tooltip.title}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default SideBar;




// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import LeaveRequest from "../components/hr/hr_management/leaveRequest/LeaveRequest";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Attandance from "./hr/hr_management/employeAttandance/Attendance";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";

// import { useParams, useNavigate, useLocation } from "react-router-dom";

// import {
//   FaTachometerAlt,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaMoneyCheckAlt,
//   FaLock,
//   FaUsers,
//   FaBuilding,
// } from "react-icons/fa";
// import { GiPayMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment,
//   MdAdminPanelSettings,
//   MdOutlineSocialDistance,
// } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { GiTakeMyMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import { TbListDetails } from "react-icons/tb";
// import {
//   FaTasks,
//   FaUserFriends,
//   FaFileAlt,
//   FaUser,
//   FaClipboardList,
// } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";

// const SideBar = () => {
//   // ------------------------------------------------------------------
//   // URL params — needed to open Project Detail from a real URL
//   // ------------------------------------------------------------------
//   const { id: urlProjectId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//   );
//   const [selectedHeader, setSelectedHeader] = useState(
//     localStorage.getItem("HR_HEADER") || "Hr"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   // ------------------------------------------------------------------
//   // Options (unchanged)
//   // ------------------------------------------------------------------
//   const payrollOptions = [
//     { title: "DashBoard", icon: <TbMoneybag /> },
//     { title: "Run payroll", icon: <GiPayMoney /> },
//     { title: "Payroll Summary", icon: <MdOutlinePayment /> },
//     { title: "Payroll settings", icon: <MdAdminPanelSettings /> },
//     { title: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//     { title: "Settlements", icon: <FaMoneyBillTransfer /> },
//     { title: "Payroll Forms", icon: <GiTakeMyMoney /> },
//   ];

//   const authOptions = [
//     { title: "Logout", link: "/logout", icon: <FaBuilding /> },
//     { title: "Register", link: "/register", icon: <FaBuilding /> },
//     { title: "Forgot Password", link: "/forgot-password", icon: <FaBuilding /> },
//     { title: "Page 404", link: "/404", icon: <FaBuilding /> },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <FaBuilding /> },
//     { title: "IT Declarations", icon: <FaBuilding /> },
//     { title: "Leaves", icon: <FaBuilding /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Onboarding", icon: <FaBuilding /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <FaFileAlt /> },
//     { title: "Report Expenses", icon: <FaFileAlt /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Expenses", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Invoice", icon: <FaMoneyCheckAlt /> },
//   ];

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     {
//       title: "HR Management",
//       icon: <FaUserFriends />,
//       subOptions: employeeOptions,
//     },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: payrollOptions },
//     { title: "Reports", icon: <FaFileAlt />, subOptions: reportOptions },
//     {
//       title: "Accounts",
//       icon: <FaMoneyCheckAlt />,
//       subOptions: accountOptions,
//     },
//     { title: "Authentication", icon: <FaLock />, subOptions: authOptions },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];

//   const projectOptions = [
//     { title: "Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Chat", icon: <FaUser /> },
//     { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   // ------------------------------------------------------------------
//   // URL → tab sync
//   // ------------------------------------------------------------------
//   useEffect(() => {
//     if (location.pathname.startsWith("/hr/project-detail/") && urlProjectId) {
//       localStorage.setItem("HR_SELECTED_PROJECT_ID", String(urlProjectId));
//       localStorage.setItem("HR_ACTIVE_TAB", "Project Detail");
//       localStorage.setItem("HR_HEADER", "Project");
//       setActiveTab("Project Detail");
//       setSelectedHeader("Project");
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.pathname, urlProjectId]);

//   // ------------------------------------------------------------------
//   // Handlers
//   // ------------------------------------------------------------------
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

//   const handleHeaderClick = (header) => {
//     localStorage.setItem("HR_HEADER", header);
//     setSelectedHeader(header);
//     // If we're leaving Project Detail via the header, reset URL
//     if (location.pathname.startsWith("/hr/project-detail/")) {
//       navigate("/hr");
//     }
//   };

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

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) {
//       setIsSidebarCollapsed(!isSidebarCollapsed);
//     }
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     // If leaving project-detail page, reset the URL
//     if (!iconTitle.toLowerCase().includes("project detail")) {
//       if (location.pathname.startsWith("/hr/project-detail/")) {
//         navigate("/hr");
//       }
//     }
//   };

//   // ------------------------------------------------------------------
//   // Auth bootstrap
//   // ------------------------------------------------------------------
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) {
//       dispatch(getUser());
//     }
//   }, [dispatch, auth.user]);

//   // ------------------------------------------------------------------
//   // Resize → collapse on small screens
//   // ------------------------------------------------------------------
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getUserDisplayName = () => {
//     if (auth.user) {
//       return (
//         `${auth.user.firstName || ""} ${auth.user.lastName || ""}`.trim() ||
//         auth.user.name ||
//         auth.user.email?.split("@")[0] ||
//         "User"
//       );
//     }
//     return "User";
//   };

//   const getUserDesignation = () => {
//     if (auth.user) {
//       return auth.user.designation || auth.user.role || "Super Admin";
//     }
//     return "User Designation";
//   };

//   return (
//     <div className="relative h-auto bg-[#0088f1] bg-opacity-10 min-h-screen">
//       <NavBar
//         onIconClick={handleIconClick}
//         options={options}
//         projectOptions={projectOptions}
//       />

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 h-screen bg-[#0098f1] text-white overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         }`}
//       >
//         <div className="flex justify-between items-center pt-10 pb-5 pl-5 flex-shrink-0">
//           <IoMdMenu
//             className="text-white h-7 w-7 cursor-pointer hover:bg-white/10 rounded p-1 transition-colors"
//             onClick={toggleSidebar}
//             title="Toggle Sidebar"
//           />
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="px-4 pb-6 border-b border-white/20 flex-shrink-0">
//             <div className="flex items-center space-x-3">
//               <div className="relative">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-14 h-14 cursor-pointer border-2 border-white shadow-md"
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                   title="Change Profile Picture"
//                 />
//                 <input
//                   id="fileInput"
//                   type="file"
//                   accept="image/*"
//                   className="hidden"
//                   onChange={handleImageUpload}
//                 />
//                 <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-lg font-semibold truncate text-white">
//                   {getUserDisplayName()}
//                 </p>
//                 <p className="text-sm text-white/80 truncate">
//                   {getUserDesignation()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {!isSidebarCollapsed && (
//           <div className="flex border-b border-white/20 flex-shrink-0">
//             <button
//               className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
//                 selectedHeader === "Hr"
//                   ? "bg-white/10 text-white border-b-2 border-white"
//                   : "text-white/70 hover:text-white hover:bg-white/5"
//               }`}
//               onClick={() => handleHeaderClick("Hr")}
//             >
//               HR
//             </button>
//             <button
//               className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
//                 selectedHeader === "Project"
//                   ? "bg-white/10 text-white border-b-2 border-white"
//                   : "text-white/70 hover:text-white hover:bg-white/5"
//               }`}
//               onClick={() => handleHeaderClick("Project")}
//             >
//               Projects
//             </button>
//           </div>
//         )}

//         <div className="flex-1 overflow-y-auto overflow-x-hidden py-4">
//           {selectedHeader === "Hr" && (
//             <ForHrSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//             />
//           )}
//           {selectedHeader === "Project" && (
//             <ForProjectSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//             />
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t border-white/20 bg-[#0088f1] flex-shrink-0">
//             <p className="text-xs text-white/60 text-center">HRMS v1.0.0</p>
//           </div>
//         )}
//       </div>

//       {/* Main Content */}
//       <div
//         className={`min-h-screen transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-[70px]" : "ml-[240px]"
//         } p-6`}
//       >
//         <div className="max-w-7xl mx-auto">
//           {activeTab === "Holiday" && <HolidayTab />}
//           {activeTab === "Events" && <Events />}
//           {activeTab === "Department" && <Department />}
//           {activeTab === "Activities" && <Activities />}
//           {activeTab === "HR Social" && <HrSocial />}
//           {activeTab === "All Employees" && <AllEmployee />}
//           {activeTab === "Emp password Request" && <EmployeePasswordReq />}
//           {activeTab === "Report Invoice" && <ReportInvoice />}
//           {activeTab === "Report Expenses" && <ReportExpenses />}
//           {activeTab === "Account Payment" && <AccountPayments />}
//           {activeTab === "Account Expenses" && <AccountExpenses />}
//           {activeTab === "Account Invoice" && <AccountInvoice />}
//           {activeTab === "Dashboard" && <Dashboard />}
//           {activeTab === "Inbox" && <Inbox />}
//           {activeTab === "Chat" && <Chat />}
//           {activeTab === "Add Project" && <AddProject />}
//           {activeTab === "Project List" && (
//             <ProjectList setActiveTab={setActiveTab} />
//           )}
//           {activeTab === "Project Grid" && (
//             <ProjectGrid setActiveTab={setActiveTab} />
//           )}
//           {activeTab === "Project Detail" && (
//             <ProjectDetails
//               projectId={
//                 urlProjectId ||
//                 localStorage.getItem("HR_SELECTED_PROJECT_ID")
//               }
//             />
//           )}
//           {activeTab === "Clients" && <UserList />}
//           {activeTab === "Teams" && <Teams />}
//           {activeTab === "Tickets" && <Tickets />}
//           {activeTab === "Compensation" && <Compensation />}
//           {activeTab === "DashBoard" && <PayrollDashboard />}
//           {activeTab === "Payslips" && <PaySlip />}
//           {activeTab === "Settlements" && <Settlement />}
//           {activeTab === "Payroll settings" && <PayrollSettings />}
//           {activeTab === "Payroll Forms" && <PayrollForms />}
//           {activeTab === "Onboarding" && <OnBoarding />}
//           {activeTab === "IT Declarations" && <ITDeclarations />}
//           {activeTab === "Payroll Summary" && <PayrollSummary />}
//           {activeTab === "Run payroll" && <RunPayRoll />}
//           {activeTab === "Emp Attendance" && <Attendance />}
//           {activeTab === "Leaves" && <Leaves />}
//           {activeTab === "Hr Dashboard" && <HrDashboard />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-gray-900 text-white px-3 py-2 rounded-md shadow-lg z-50 text-sm max-w-xs"
//           style={{
//             top: `${tooltip.position.y}px`,
//             left: `${tooltip.position.x}px`,
//           }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;






// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import LeaveRequest from "../components/hr/hr_management/leaveRequest/LeaveRequest";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import PostsFeed from "./hr/posts/PostsFeed";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";

// import { useParams, useNavigate, useLocation } from "react-router-dom";

// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaMoneyCheckAlt,
//   FaLock, FaUsers, FaBuilding, FaNewspaper,
// } from "react-icons/fa";
// import { GiPayMoney, GiTakeMyMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment, MdAdminPanelSettings, MdOutlineSocialDistance,
// } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { TbMoneybag, TbListDetails } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import {
//   FaTasks, FaUserFriends, FaFileAlt, FaUser, FaClipboardList,
// } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";

// const SideBar = () => {
//   const { id: urlProjectId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//   );
//   const [selectedHeader, setSelectedHeader] = useState(
//     localStorage.getItem("HR_HEADER") || "Hr"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [tooltip, setTooltip] = useState({
//     show: false, title: "", position: { x: 0, y: 0 },
//   });

//   const [hiringJobId, setHiringJobId] = useState(() => {
//     const saved = localStorage.getItem("HR_HIRING_JOB_ID");
//     return saved ? Number(saved) : null;
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (hiringJobId != null) {
//       localStorage.setItem("HR_HIRING_JOB_ID", String(hiringJobId));
//     } else {
//       localStorage.removeItem("HR_HIRING_JOB_ID");
//     }
//   }, [hiringJobId]);

//   const payrollOptions = [
//     { title: "DashBoard", icon: <TbMoneybag /> },
//     { title: "Run payroll", icon: <GiPayMoney /> },
//     { title: "Payroll Summary", icon: <MdOutlinePayment /> },
//     { title: "Payroll settings", icon: <MdAdminPanelSettings /> },
//     { title: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//     { title: "Settlements", icon: <FaMoneyBillTransfer /> },
//     { title: "Payroll Forms", icon: <GiTakeMyMoney /> },
//   ];

//   const authOptions = [
//     { title: "Logout", link: "/logout", icon: <FaBuilding /> },
//     { title: "Register", link: "/register", icon: <FaBuilding /> },
//     { title: "Forgot Password", link: "/forgot-password", icon: <FaBuilding /> },
//     { title: "Page 404", link: "/404", icon: <FaBuilding /> },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <FaBuilding /> },
//     { title: "IT Declarations", icon: <FaBuilding /> },
//     { title: "Leaves", icon: <FaBuilding /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Onboarding", icon: <FaBuilding /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <FaFileAlt /> },
//     { title: "Report Expenses", icon: <FaFileAlt /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Expenses", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Invoice", icon: <FaMoneyCheckAlt /> },
//   ];

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, subOptions: employeeOptions },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: payrollOptions },
//     { title: "Reports", icon: <FaFileAlt />, subOptions: reportOptions },
//     { title: "Accounts", icon: <FaMoneyCheckAlt />, subOptions: accountOptions },
//     { title: "Authentication", icon: <FaLock />, subOptions: authOptions },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];

//   const projectOptions = [
//     { title: "Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Chat", icon: <FaUser /> },
//     { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   useEffect(() => {
//     if (location.pathname.startsWith("/hr/project-detail/") && urlProjectId) {
//       localStorage.setItem("HR_SELECTED_PROJECT_ID", String(urlProjectId));
//       localStorage.setItem("HR_ACTIVE_TAB", "Project Detail");
//       localStorage.setItem("HR_HEADER", "Project");
//       setActiveTab("Project Detail");
//       setSelectedHeader("Project");
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.pathname, urlProjectId]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => document.getElementById("fileInput").click();

//   const handleHeaderClick = (header) => {
//     localStorage.setItem("HR_HEADER", header);
//     setSelectedHeader(header);
//     if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//   };

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };

//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     if (!iconTitle.toLowerCase().includes("project detail")) {
//       if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//     }
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getUserDisplayName = () => {
//     if (auth.user) {
//       return (
//         `${auth.user.firstName || ""} ${auth.user.lastName || ""}`.trim() ||
//         auth.user.name ||
//         auth.user.email?.split("@")[0] ||
//         "User"
//       );
//     }
//     return "User";
//   };

//   const getUserDesignation = () => {
//     if (auth.user) return auth.user.designation || auth.user.role || "Super Admin";
//     return "User Designation";
//   };

//   const getInitials = () => {
//     const name = getUserDisplayName();
//     return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
//   };

//   return (
//     <div className="relative min-h-screen bg-slate-50">
//       <NavBar onIconClick={handleIconClick} options={options} projectOptions={projectOptions} />

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 h-screen bg-gradient-to-b from-[#0098F1] to-[#0077cc] text-white overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col shadow-2xl shadow-blue-900/20 ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[248px]"
//         }`}
//       >
//         {/* Menu toggle */}
//         <div className="flex items-center justify-between pt-8 pb-4 px-4 flex-shrink-0">
//           <button
//             onClick={toggleSidebar}
//             className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors"
//             title="Toggle Sidebar"
//           >
//             <IoMdMenu size={22} />
//           </button>
//           {!isSidebarCollapsed && (
//             <span className="text-[11px] font-bold tracking-widest uppercase text-white/60">
//               HRMS
//             </span>
//           )}
//         </div>

//         {/* User profile card */}
//         {!isSidebarCollapsed ? (
//           <div className="mx-3 mb-4 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex-shrink-0">
//             <div className="flex items-center gap-3">
//               <div className="relative flex-shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-11 h-11 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                   title="Change Profile Picture"
//                 />
//                 <input
//                   id="fileInput"
//                   type="file"
//                   accept="image/*"
//                   className="hidden"
//                   onChange={handleImageUpload}
//                 />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0088e8]" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold truncate text-white leading-tight">
//                   {getUserDisplayName()}
//                 </p>
//                 <p className="text-[11px] text-white/70 truncate mt-0.5">
//                   {getUserDesignation()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mb-4 flex-shrink-0">
//             <div className="relative">
//               <img
//                 src={profileImage}
//                 className="rounded-full w-9 h-9 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
//                 alt="Profile"
//                 onClick={triggerFileInput}
//                 title={getUserDisplayName()}
//               />
//               <input
//                 id="fileInput"
//                 type="file"
//                 accept="image/*"
//                 className="hidden"
//                 onChange={handleImageUpload}
//               />
//               <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0088e8]" />
//             </div>
//           </div>
//         )}

//         {/* HR / Project switcher */}
//         {!isSidebarCollapsed && (
//           <div className="mx-3 mb-4 p-1 bg-white/10 rounded-lg flex-shrink-0 border border-white/10">
//             {["Hr", "Project"].map((h) => (
//               <button
//                 key={h}
//                 className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
//                   selectedHeader === h
//                     ? "bg-white text-[#0098F1] shadow-sm"
//                     : "text-white/70 hover:text-white"
//                 }`}
//                 style={{ width: "50%" }}
//                 onClick={() => handleHeaderClick(h)}
//               >
//                 {h === "Hr" ? "HR" : "Projects"}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Nav content */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin">
//           {selectedHeader === "Hr" && (
//             <ForHrSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//           {selectedHeader === "Project" && (
//             <ForProjectSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//         </div>

//         {/* Footer */}
//         {!isSidebarCollapsed && (
//           <div className="p-3 border-t border-white/10 flex-shrink-0">
//             <div className="flex items-center justify-between text-[10px] text-white/50">
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Main content */}
//       <div
//         className={`min-h-screen transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-[72px]" : "ml-[248px]"
//         }`}
//       >
//         <div className="max-w-[1600px] mx-auto">
//           {activeTab === "Holiday" && <HolidayTab />}
//           {activeTab === "Events" && <Events />}
//           {activeTab === "Department" && <Department />}
//           {activeTab === "Activities" && <Activities />}
//           {activeTab === "Posts" && <PostsFeed />}
//           {activeTab === "HR Social" && <HrSocial />}
//           {activeTab === "All Employees" && <AllEmployee />}
//           {activeTab === "Emp password Request" && <EmployeePasswordReq />}
//           {activeTab === "Report Invoice" && <ReportInvoice />}
//           {activeTab === "Report Expenses" && <ReportExpenses />}
//           {activeTab === "Account Payment" && <AccountPayments />}
//           {activeTab === "Account Expenses" && <AccountExpenses />}
//           {activeTab === "Account Invoice" && <AccountInvoice />}
//           {activeTab === "Dashboard" && <Dashboard />}
//           {activeTab === "Inbox" && <Inbox />}
//           {activeTab === "Chat" && <Chat />}
//           {activeTab === "Add Project" && <AddProject />}
//           {activeTab === "Project List" && <ProjectList setActiveTab={setActiveTab} />}
//           {activeTab === "Project Grid" && <ProjectGrid setActiveTab={setActiveTab} />}
//           {activeTab === "Project Detail" && (
//             <ProjectDetails projectId={urlProjectId || localStorage.getItem("HR_SELECTED_PROJECT_ID")} />
//           )}
//           {activeTab === "Clients" && <UserList />}
//           {activeTab === "Teams" && <Teams />}
//           {activeTab === "Tickets" && <Tickets />}
//           {activeTab === "Compensation" && <Compensation />}
//           {activeTab === "DashBoard" && <PayrollDashboard />}
//           {activeTab === "Payslips" && <PaySlip />}
//           {activeTab === "Settlements" && <Settlement />}
//           {activeTab === "Payroll settings" && <PayrollSettings />}
//           {activeTab === "Payroll Forms" && <PayrollForms />}
//           {activeTab === "Onboarding" && <OnBoarding />}
//           {activeTab === "IT Declarations" && <ITDeclarations />}
//           {activeTab === "Payroll Summary" && <PayrollSummary />}
//           {activeTab === "Run payroll" && <RunPayRoll />}
//           {activeTab === "Emp Attendance" && <Attendance />}
//           {activeTab === "Leaves" && <Leaves />}
//           {activeTab === "Hr Dashboard" && <HrDashboard />}

//           {activeTab === "Job Openings" && (
//             <JobOpenings
//               onViewApplications={(jobId) => {
//                 setHiringJobId(jobId);
//                 setActiveTab("Applications");
//                 localStorage.setItem("HR_ACTIVE_TAB", "Applications");
//               }}
//             />
//           )}
//           {activeTab === "Applications" && <Applications initialJobId={hiringJobId} />}
//           {activeTab === "Automation" && <AutomationSettings />}
//         </div>
//       </div>

//       {/* Tooltip for collapsed state */}
//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: `${tooltip.position.y}px`, left: `${tooltip.position.x}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;




// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import LeaveRequest from "../components/hr/hr_management/leaveRequest/LeaveRequest";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import PostsFeed from "./hr/posts/PostsFeed";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";

// import { useParams, useNavigate, useLocation } from "react-router-dom";

// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaMoneyCheckAlt,
//   FaLock, FaUsers, FaBuilding, FaNewspaper,
// } from "react-icons/fa";
// import { GiPayMoney, GiTakeMyMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment, MdAdminPanelSettings, MdOutlineSocialDistance,
// } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { TbMoneybag, TbListDetails } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import {
//   FaTasks, FaUserFriends, FaFileAlt, FaUser, FaClipboardList,
// } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";

// const SideBar = () => {
//   const { id: urlProjectId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//   );
//   const [selectedHeader, setSelectedHeader] = useState(
//     localStorage.getItem("HR_HEADER") || "Hr"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [tooltip, setTooltip] = useState({
//     show: false, title: "", position: { x: 0, y: 0 },
//   });

//   const [hiringJobId, setHiringJobId] = useState(() => {
//     const saved = localStorage.getItem("HR_HIRING_JOB_ID");
//     return saved ? Number(saved) : null;
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (hiringJobId != null) {
//       localStorage.setItem("HR_HIRING_JOB_ID", String(hiringJobId));
//     } else {
//       localStorage.removeItem("HR_HIRING_JOB_ID");
//     }
//   }, [hiringJobId]);

//   const payrollOptions = [
//     { title: "DashBoard", icon: <TbMoneybag /> },
//     { title: "Run payroll", icon: <GiPayMoney /> },
//     { title: "Payroll Summary", icon: <MdOutlinePayment /> },
//     { title: "Payroll settings", icon: <MdAdminPanelSettings /> },
//     { title: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//     { title: "Settlements", icon: <FaMoneyBillTransfer /> },
//     { title: "Payroll Forms", icon: <GiTakeMyMoney /> },
//   ];

//   const authOptions = [
//     { title: "Logout", link: "/logout", icon: <FaBuilding /> },
//     { title: "Register", link: "/register", icon: <FaBuilding /> },
//     { title: "Forgot Password", link: "/forgot-password", icon: <FaBuilding /> },
//     { title: "Page 404", link: "/404", icon: <FaBuilding /> },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <FaBuilding /> },
//     { title: "IT Declarations", icon: <FaBuilding /> },
//     { title: "Leaves", icon: <FaBuilding /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Onboarding", icon: <FaBuilding /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <FaFileAlt /> },
//     { title: "Report Expenses", icon: <FaFileAlt /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Expenses", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Invoice", icon: <FaMoneyCheckAlt /> },
//   ];

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, subOptions: employeeOptions },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: payrollOptions },
//     { title: "Reports", icon: <FaFileAlt />, subOptions: reportOptions },
//     { title: "Accounts", icon: <FaMoneyCheckAlt />, subOptions: accountOptions },
//     { title: "Authentication", icon: <FaLock />, subOptions: authOptions },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];

//   const projectOptions = [
//     { title: "Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Chat", icon: <FaUser /> },
//     { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   useEffect(() => {
//     if (location.pathname.startsWith("/hr/project-detail/") && urlProjectId) {
//       localStorage.setItem("HR_SELECTED_PROJECT_ID", String(urlProjectId));
//       localStorage.setItem("HR_ACTIVE_TAB", "Project Detail");
//       localStorage.setItem("HR_HEADER", "Project");
//       setActiveTab("Project Detail");
//       setSelectedHeader("Project");
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.pathname, urlProjectId]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => document.getElementById("fileInput").click();

//   const handleHeaderClick = (header) => {
//     localStorage.setItem("HR_HEADER", header);
//     setSelectedHeader(header);
//     if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//   };

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };

//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     if (!iconTitle.toLowerCase().includes("project detail")) {
//       if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//     }
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getUserDisplayName = () => {
//     if (auth.user) {
//       return (
//         `${auth.user.firstName || ""} ${auth.user.lastName || ""}`.trim() ||
//         auth.user.name ||
//         auth.user.email?.split("@")[0] ||
//         "User"
//       );
//     }
//     return "User";
//   };

//   const getUserDesignation = () => {
//     if (auth.user) return auth.user.designation || auth.user.role || "Super Admin";
//     return "User Designation";
//   };

//   return (
//     <div className="relative min-h-screen bg-slate-50">
//       <NavBar onIconClick={handleIconClick} options={options} projectOptions={projectOptions} />

//       <div
//         className={`fixed top-0 h-screen text-white overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col shadow-2xl shadow-black/20 ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[248px]"
//         }`}
//         style={{ background: `linear-gradient(to bottom, var(--sidebar-from), var(--sidebar-to))` }}
//       >
//         <div className="flex items-center justify-between pt-8 pb-4 px-4 flex-shrink-0">
//           <button
//             onClick={toggleSidebar}
//             className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors"
//             title="Toggle Sidebar"
//           >
//             <IoMdMenu size={22} />
//           </button>
//           {!isSidebarCollapsed && (
//             <span className="text-[11px] font-bold tracking-widest uppercase text-white/60">
//               HRMS
//             </span>
//           )}
//         </div>

//         {!isSidebarCollapsed ? (
//           <div className="mx-3 mb-4 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex-shrink-0">
//             <div className="flex items-center gap-3">
//               <div className="relative flex-shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-11 h-11 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                   title="Change Profile Picture"
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold truncate text-white leading-tight">
//                   {getUserDisplayName()}
//                 </p>
//                 <p className="text-[11px] text-white/70 truncate mt-0.5">
//                   {getUserDesignation()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mb-4 flex-shrink-0">
//             <div className="relative">
//               <img src={profileImage} className="rounded-full w-9 h-9 cursor-pointer border-2 border-white/40 shadow-sm object-cover" alt="Profile" onClick={triggerFileInput} title={getUserDisplayName()} />
//               <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//               <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//             </div>
//           </div>
//         )}

//         {!isSidebarCollapsed && (
//           <div className="mx-3 mb-4 p-1 bg-white/10 rounded-lg flex-shrink-0 border border-white/10">
//             {["Hr", "Project"].map((h) => (
//               <button
//                 key={h}
//                 className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
//                   selectedHeader === h
//                     ? "bg-white text-[var(--primary)] shadow-sm"
//                     : "text-white/70 hover:text-white"
//                 }`}
//                 style={{ width: "50%" }}
//                 onClick={() => handleHeaderClick(h)}
//               >
//                 {h === "Hr" ? "HR" : "Projects"}
//               </button>
//             ))}
//           </div>
//         )}

//         <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin">
//           {selectedHeader === "Hr" && (
//             <ForHrSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//           {selectedHeader === "Project" && (
//             <ForProjectSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-3 border-t border-white/10 flex-shrink-0">
//             <div className="flex items-center justify-between text-[10px] text-white/50">
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       <div className={`min-h-screen transition-all duration-300 ${isSidebarCollapsed ? "ml-[72px]" : "ml-[248px]"}`}>
//         <div className="max-w-[1600px] mx-auto">
//           {activeTab === "Holiday" && <HolidayTab />}
//           {activeTab === "Events" && <Events />}
//           {activeTab === "Department" && <Department />}
//           {activeTab === "Activities" && <Activities />}
//           {activeTab === "Posts" && <PostsFeed />}
//           {activeTab === "HR Social" && <HrSocial />}
//           {activeTab === "All Employees" && <AllEmployee />}
//           {activeTab === "Emp password Request" && <EmployeePasswordReq />}
//           {activeTab === "Report Invoice" && <ReportInvoice />}
//           {activeTab === "Report Expenses" && <ReportExpenses />}
//           {activeTab === "Account Payment" && <AccountPayments />}
//           {activeTab === "Account Expenses" && <AccountExpenses />}
//           {activeTab === "Account Invoice" && <AccountInvoice />}
//           {activeTab === "Dashboard" && <Dashboard />}
//           {activeTab === "Inbox" && <Inbox />}
//           {activeTab === "Chat" && <Chat />}
//           {activeTab === "Add Project" && <AddProject />}
//           {activeTab === "Project List" && <ProjectList setActiveTab={setActiveTab} />}
//           {activeTab === "Project Grid" && <ProjectGrid setActiveTab={setActiveTab} />}
//           {activeTab === "Project Detail" && (
//             <ProjectDetails projectId={urlProjectId || localStorage.getItem("HR_SELECTED_PROJECT_ID")} />
//           )}
//           {activeTab === "Clients" && <UserList />}
//           {activeTab === "Teams" && <Teams />}
//           {activeTab === "Tickets" && <Tickets />}
//           {activeTab === "Compensation" && <Compensation />}
//           {activeTab === "DashBoard" && <PayrollDashboard />}
//           {activeTab === "Payslips" && <PaySlip />}
//           {activeTab === "Settlements" && <Settlement />}
//           {activeTab === "Payroll settings" && <PayrollSettings />}
//           {activeTab === "Payroll Forms" && <PayrollForms />}
//           {activeTab === "Onboarding" && <OnBoarding />}
//           {activeTab === "IT Declarations" && <ITDeclarations />}
//           {activeTab === "Payroll Summary" && <PayrollSummary />}
//           {activeTab === "Run payroll" && <RunPayRoll />}
//           {activeTab === "Emp Attendance" && <Attendance />}
//           {activeTab === "Leaves" && <Leaves />}
//           {activeTab === "Hr Dashboard" && <HrDashboard />}

//           {activeTab === "Job Openings" && (
//             <JobOpenings
//               onViewApplications={(jobId) => {
//                 setHiringJobId(jobId);
//                 setActiveTab("Applications");
//                 localStorage.setItem("HR_ACTIVE_TAB", "Applications");
//               }}
//             />
//           )}
//           {activeTab === "Applications" && <Applications initialJobId={hiringJobId} />}
//           {activeTab === "Automation" && <AutomationSettings />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: `${tooltip.position.y}px`, left: `${tooltip.position.x}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;




// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import LeaveRequest from "../components/hr/hr_management/leaveRequest/LeaveRequest";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import PostsFeed from "./hr/posts/PostsFeed";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";

// import { useParams, useNavigate, useLocation } from "react-router-dom";

// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaMoneyCheckAlt,
//   FaLock, FaUsers, FaBuilding, FaNewspaper,
// } from "react-icons/fa";
// import { GiPayMoney, GiTakeMyMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment, MdAdminPanelSettings, MdOutlineSocialDistance,
// } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { TbMoneybag, TbListDetails } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import {
//   FaTasks, FaUserFriends, FaFileAlt, FaUser, FaClipboardList,
// } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";

// const SideBar = () => {
//   const { id: urlProjectId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//   );
//   const [selectedHeader, setSelectedHeader] = useState(
//     localStorage.getItem("HR_HEADER") || "Hr"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [tooltip, setTooltip] = useState({
//     show: false, title: "", position: { x: 0, y: 0 },
//   });

//   const [hiringJobId, setHiringJobId] = useState(() => {
//     const saved = localStorage.getItem("HR_HIRING_JOB_ID");
//     return saved ? Number(saved) : null;
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (hiringJobId != null) {
//       localStorage.setItem("HR_HIRING_JOB_ID", String(hiringJobId));
//     } else {
//       localStorage.removeItem("HR_HIRING_JOB_ID");
//     }
//   }, [hiringJobId]);

//   const payrollOptions = [
//     { title: "DashBoard", icon: <TbMoneybag /> },
//     { title: "Run payroll", icon: <GiPayMoney /> },
//     { title: "Payroll Summary", icon: <MdOutlinePayment /> },
//     { title: "Payroll settings", icon: <MdAdminPanelSettings /> },
//     { title: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//     { title: "Settlements", icon: <FaMoneyBillTransfer /> },
//     { title: "Payroll Forms", icon: <GiTakeMyMoney /> },
//   ];

//   const authOptions = [
//     { title: "Logout", link: "/logout", icon: <FaBuilding /> },
//     { title: "Register", link: "/register", icon: <FaBuilding /> },
//     { title: "Forgot Password", link: "/forgot-password", icon: <FaBuilding /> },
//     { title: "Page 404", link: "/404", icon: <FaBuilding /> },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <FaBuilding /> },
//     { title: "IT Declarations", icon: <FaBuilding /> },
//     { title: "Leaves", icon: <FaBuilding /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Onboarding", icon: <FaBuilding /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <FaFileAlt /> },
//     { title: "Report Expenses", icon: <FaFileAlt /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Expenses", icon: <FaMoneyCheckAlt /> },
//     { title: "Account Invoice", icon: <FaMoneyCheckAlt /> },
//   ];

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, subOptions: employeeOptions },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: payrollOptions },
//     { title: "Reports", icon: <FaFileAlt />, subOptions: reportOptions },
//     { title: "Accounts", icon: <FaMoneyCheckAlt />, subOptions: accountOptions },
//     { title: "Authentication", icon: <FaLock />, subOptions: authOptions },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];

//   const projectOptions = [
//     { title: "Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Chat", icon: <FaUser /> },
//     { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   useEffect(() => {
//     if (location.pathname.startsWith("/hr/project-detail/") && urlProjectId) {
//       localStorage.setItem("HR_SELECTED_PROJECT_ID", String(urlProjectId));
//       localStorage.setItem("HR_ACTIVE_TAB", "Project Detail");
//       localStorage.setItem("HR_HEADER", "Project");
//       setActiveTab("Project Detail");
//       setSelectedHeader("Project");
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.pathname, urlProjectId]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => document.getElementById("fileInput").click();

//   const handleHeaderClick = (header) => {
//     localStorage.setItem("HR_HEADER", header);
//     setSelectedHeader(header);
//     if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//   };

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };

//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     if (!iconTitle.toLowerCase().includes("project detail")) {
//       if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//     }
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getUserDisplayName = () => {
//     if (auth.user) {
//       return (
//         `${auth.user.firstName || ""} ${auth.user.lastName || ""}`.trim() ||
//         auth.user.name ||
//         auth.user.email?.split("@")[0] ||
//         "User"
//       );
//     }
//     return "User";
//   };

//   const getUserDesignation = () => {
//     if (auth.user) return auth.user.designation || auth.user.role || "Super Admin";
//     return "User Designation";
//   };

//   return (
//     <div className="relative min-h-screen">

//       {/* ✨ Fixed themed page background — accounts for sidebar offset */}
//       <div
//         className="fixed inset-0 pointer-events-none"
//         style={{
//           marginLeft: isSidebarCollapsed ? "72px" : "248px",
//           background: `
//             radial-gradient(ellipse 1200px 700px at 10% -15%, rgba(var(--primary-rgb), 0.18), transparent 60%),
//             radial-gradient(ellipse 1000px 600px at 90% -10%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.12), transparent 60%),
//             #f8fafc
//           `,
//           zIndex: 0,
//         }}
//       />

//       <NavBar onIconClick={handleIconClick} options={options} projectOptions={projectOptions} />

//       <div
//         className={`fixed top-0 h-screen text-white overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col shadow-2xl shadow-black/20 ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[248px]"
//         }`}
//         style={{
//           background:
//             "var(--gradient-vertical, linear-gradient(to bottom, var(--sidebar-from), var(--sidebar-to)))",
//         }}
//       >
//         <div className="flex items-center justify-between pt-8 pb-4 px-4 flex-shrink-0">
//           <button
//             onClick={toggleSidebar}
//             className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors"
//             title="Toggle Sidebar"
//           >
//             <IoMdMenu size={22} />
//           </button>
//           {!isSidebarCollapsed && (
//             <span className="text-[11px] font-bold tracking-widest uppercase text-white/60">
//               HRMS
//             </span>
//           )}
//         </div>

//         {!isSidebarCollapsed ? (
//           <div className="mx-3 mb-4 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex-shrink-0">
//             <div className="flex items-center gap-3">
//               <div className="relative flex-shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-11 h-11 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                   title="Change Profile Picture"
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold truncate text-white leading-tight">
//                   {getUserDisplayName()}
//                 </p>
//                 <p className="text-[11px] text-white/70 truncate mt-0.5">
//                   {getUserDesignation()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mb-4 flex-shrink-0">
//             <div className="relative">
//               <img src={profileImage} className="rounded-full w-9 h-9 cursor-pointer border-2 border-white/40 shadow-sm object-cover" alt="Profile" onClick={triggerFileInput} title={getUserDisplayName()} />
//               <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//               <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//             </div>
//           </div>
//         )}

//         {!isSidebarCollapsed && (
//           <div className="mx-3 mb-4 p-1 bg-white/10 rounded-lg flex-shrink-0 border border-white/10">
//             {["Hr", "Project"].map((h) => (
//               <button
//                 key={h}
//                 className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
//                   selectedHeader === h
//                     ? "bg-white text-[var(--primary)] shadow-sm"
//                     : "text-white/70 hover:text-white"
//                 }`}
//                 style={{ width: "50%" }}
//                 onClick={() => handleHeaderClick(h)}
//               >
//                 {h === "Hr" ? "HR" : "Projects"}
//               </button>
//             ))}
//           </div>
//         )}

//         <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin">
//           {selectedHeader === "Hr" && (
//             <ForHrSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//           {selectedHeader === "Project" && (
//             <ForProjectSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-3 border-t border-white/10 flex-shrink-0">
//             <div className="flex items-center justify-between text-[10px] text-white/50">
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       <div
//         className={`relative min-h-screen transition-all duration-300 ${isSidebarCollapsed ? "ml-[72px]" : "ml-[248px]"}`}
//         style={{ zIndex: 1 }}
//       >
//         <div className="max-w-[1600px] mx-auto">
//           {activeTab === "Holiday" && <HolidayTab />}
//           {activeTab === "Events" && <Events />}
//           {activeTab === "Department" && <Department />}
//           {activeTab === "Activities" && <Activities />}
//           {activeTab === "Posts" && <PostsFeed />}
//           {activeTab === "HR Social" && <HrSocial />}
//           {activeTab === "All Employees" && <AllEmployee />}
//           {activeTab === "Emp password Request" && <EmployeePasswordReq />}
//           {activeTab === "Report Invoice" && <ReportInvoice />}
//           {activeTab === "Report Expenses" && <ReportExpenses />}
//           {activeTab === "Account Payment" && <AccountPayments />}
//           {activeTab === "Account Expenses" && <AccountExpenses />}
//           {activeTab === "Account Invoice" && <AccountInvoice />}
//           {activeTab === "Dashboard" && <Dashboard />}
//           {activeTab === "Inbox" && <Inbox />}
//           {activeTab === "Chat" && <Chat />}
//           {activeTab === "Add Project" && <AddProject />}
//           {activeTab === "Project List" && <ProjectList setActiveTab={setActiveTab} />}
//           {activeTab === "Project Grid" && <ProjectGrid setActiveTab={setActiveTab} />}
//           {activeTab === "Project Detail" && (
//             <ProjectDetails projectId={urlProjectId || localStorage.getItem("HR_SELECTED_PROJECT_ID")} />
//           )}
//           {activeTab === "Clients" && <UserList />}
//           {activeTab === "Teams" && <Teams />}
//           {activeTab === "Tickets" && <Tickets />}
//           {activeTab === "Compensation" && <Compensation />}
//           {activeTab === "DashBoard" && <PayrollDashboard />}
//           {activeTab === "Payslips" && <PaySlip />}
//           {activeTab === "Settlements" && <Settlement />}
//           {activeTab === "Payroll settings" && <PayrollSettings />}
//           {activeTab === "Payroll Forms" && <PayrollForms />}
//           {activeTab === "Onboarding" && <OnBoarding />}
//           {activeTab === "IT Declarations" && <ITDeclarations />}
//           {activeTab === "Payroll Summary" && <PayrollSummary />}
//           {activeTab === "Run payroll" && <RunPayRoll />}
//           {activeTab === "Emp Attendance" && <Attendance />}
//           {activeTab === "Leaves" && <Leaves />}
//           {activeTab === "Hr Dashboard" && <HrDashboard />}

//           {activeTab === "Job Openings" && (
//             <JobOpenings
//               onViewApplications={(jobId) => {
//                 setHiringJobId(jobId);
//                 setActiveTab("Applications");
//                 localStorage.setItem("HR_ACTIVE_TAB", "Applications");
//               }}
//             />
//           )}
//           {activeTab === "Applications" && <Applications initialJobId={hiringJobId} />}
//           {activeTab === "Automation" && <AutomationSettings />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: `${tooltip.position.y}px`, left: `${tooltip.position.x}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;





// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import LeaveRequest from "../components/hr/hr_management/leaveRequest/LeaveRequest";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import PostsFeed from "./hr/posts/PostsFeed";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";

// import { useParams, useNavigate, useLocation } from "react-router-dom";

// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaMoneyCheckAlt,
//   FaLock, FaUsers, FaBuilding, FaNewspaper,
// } from "react-icons/fa";
// import { GiPayMoney, GiTakeMyMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment, MdAdminPanelSettings, MdOutlineSocialDistance,
// } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { TbMoneybag, TbListDetails } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import {
//   FaTasks, FaUserFriends, FaFileAlt, FaUser, FaClipboardList,
// } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";
// import PermissionGate from "./PermissionGate";    // ✅ NEW

// const SideBar = () => {
//   const { id: urlProjectId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//   );
//   const [selectedHeader, setSelectedHeader] = useState(
//     localStorage.getItem("HR_HEADER") || "Hr"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });

//   const [hiringJobId, setHiringJobId] = useState(() => {
//     const saved = localStorage.getItem("HR_HIRING_JOB_ID");
//     return saved ? Number(saved) : null;
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (hiringJobId != null) localStorage.setItem("HR_HIRING_JOB_ID", String(hiringJobId));
//     else localStorage.removeItem("HR_HIRING_JOB_ID");
//   }, [hiringJobId]);

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, subOptions: [] },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: [] },
//     { title: "Reports", icon: <FaFileAlt />, subOptions: [] },
//     { title: "Accounts", icon: <FaMoneyCheckAlt />, subOptions: [] },
//     { title: "Authentication", icon: <FaLock />, subOptions: [] },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];
//   const projectOptions = [
//     { title: "Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Chat", icon: <FaUser /> },
//     { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   useEffect(() => {
//     if (location.pathname.startsWith("/hr/project-detail/") && urlProjectId) {
//       localStorage.setItem("HR_SELECTED_PROJECT_ID", String(urlProjectId));
//       localStorage.setItem("HR_ACTIVE_TAB", "Project Detail");
//       localStorage.setItem("HR_HEADER", "Project");
//       setActiveTab("Project Detail");
//       setSelectedHeader("Project");
//     }
//   }, [location.pathname, urlProjectId]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => document.getElementById("fileInput").click();

//   const handleHeaderClick = (header) => {
//     localStorage.setItem("HR_HEADER", header);
//     setSelectedHeader(header);
//     if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//   };

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   const toggleSidebar = () => window.innerWidth >= 768 && setIsSidebarCollapsed(!isSidebarCollapsed);
//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     if (!iconTitle.toLowerCase().includes("project detail")) {
//       if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//     }
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => window.innerWidth < 768 && setIsSidebarCollapsed(true);
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getUserDisplayName = () => {
//     if (auth.user) {
//       return (
//         `${auth.user.firstName || ""} ${auth.user.lastName || ""}`.trim() ||
//         auth.user.name ||
//         auth.user.email?.split("@")[0] ||
//         "User"
//       );
//     }
//     return "User";
//   };
//   const getUserDesignation = () => auth.user?.designation || auth.user?.role || "Super Admin";

//   /* Helper for denied page */
//   const denied = (label) => (
//     <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-rose-200">
//       <p className="text-sm font-semibold text-rose-700">Access denied</p>
//       <p className="mt-1 text-xs text-slate-500">
//         Your role doesn't include permission to open "{label}".
//       </p>
//     </div>
//   );

//   return (
//     <div className="relative min-h-screen">
//       <div
//         className="fixed inset-0 pointer-events-none"
//         style={{
//           marginLeft: isSidebarCollapsed ? "72px" : "248px",
//           background: `
//             radial-gradient(ellipse 1200px 700px at 10% -15%, rgba(var(--primary-rgb), 0.18), transparent 60%),
//             radial-gradient(ellipse 1000px 600px at 90% -10%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.12), transparent 60%),
//             #f8fafc
//           `,
//           zIndex: 0,
//         }}
//       />

//       <NavBar onIconClick={handleIconClick} options={options} projectOptions={projectOptions} />

//       <div
//         className={`fixed top-0 h-screen text-white overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col shadow-2xl shadow-black/20 ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[248px]"
//         }`}
//         style={{
//           background:
//             "var(--gradient-vertical, linear-gradient(to bottom, var(--sidebar-from), var(--sidebar-to)))",
//         }}
//       >
//         <div className="flex items-center justify-between pt-8 pb-4 px-4 flex-shrink-0">
//           <button
//             onClick={toggleSidebar}
//             className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors"
//             title="Toggle Sidebar"
//           >
//             <IoMdMenu size={22} />
//           </button>
//           {!isSidebarCollapsed && (
//             <span className="text-[11px] font-bold tracking-widest uppercase text-white/60">
//               HRMS
//             </span>
//           )}
//         </div>

//         {!isSidebarCollapsed ? (
//           <div className="mx-3 mb-4 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex-shrink-0">
//             <div className="flex items-center gap-3">
//               <div className="relative flex-shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-11 h-11 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                   title="Change Profile Picture"
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold truncate text-white leading-tight">{getUserDisplayName()}</p>
//                 <p className="text-[11px] text-white/70 truncate mt-0.5">{getUserDesignation()}</p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mb-4 flex-shrink-0">
//             <div className="relative">
//               <img src={profileImage} className="rounded-full w-9 h-9 cursor-pointer border-2 border-white/40 shadow-sm object-cover" alt="Profile" onClick={triggerFileInput} title={getUserDisplayName()} />
//               <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//               <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//             </div>
//           </div>
//         )}

//         {!isSidebarCollapsed && (
//           <div className="mx-3 mb-4 p-1 bg-white/10 rounded-lg flex-shrink-0 border border-white/10">
//             {["Hr", "Project"].map((h) => (
//               <button
//                 key={h}
//                 className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
//                   selectedHeader === h
//                     ? "bg-white text-[var(--primary)] shadow-sm"
//                     : "text-white/70 hover:text-white"
//                 }`}
//                 style={{ width: "50%" }}
//                 onClick={() => handleHeaderClick(h)}
//               >
//                 {h === "Hr" ? "HR" : "Projects"}
//               </button>
//             ))}
//           </div>
//         )}

//         <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin">
//           {selectedHeader === "Hr" && (
//             <ForHrSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//           {selectedHeader === "Project" && (
//             <ForProjectSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={setActiveTab}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//             />
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-3 border-t border-white/10 flex-shrink-0">
//             <div className="flex items-center justify-between text-[10px] text-white/50">
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       <div className={`relative min-h-screen transition-all duration-300 ${isSidebarCollapsed ? "ml-[72px]" : "ml-[248px]"}`} style={{ zIndex: 1 }}>
//         <div className="max-w-[1600px] mx-auto">
//           {/* Global / shared pages */}
//           {activeTab === "Hr Dashboard"    && <HrDashboard />}
//           {activeTab === "Holiday"         && <HolidayTab />}
//           {activeTab === "Events"          && <Events />}
//           {activeTab === "Activities"      && <Activities />}
//           {activeTab === "Posts"           && <PostsFeed />}
//           {activeTab === "HR Social"       && <HrSocial />}

//           {/* Gated pages */}
//           {activeTab === "All Employees" &&
//             <PermissionGate permission="employees.list" fallback={denied("All Employees")}>
//               <AllEmployee />
//             </PermissionGate>}

//           {activeTab === "Compensation" &&
//             <PermissionGate permission="employees.compensation" fallback={denied("Compensation")}>
//               <Compensation />
//             </PermissionGate>}

//           {activeTab === "IT Declarations" &&
//             <PermissionGate permission="employees.it_declarations" fallback={denied("IT Declarations")}>
//               <ITDeclarations />
//             </PermissionGate>}

//           {activeTab === "Leaves" &&
//             <PermissionGate anyOf={["hr.my_requests", "hr.company_requests"]} fallback={denied("Leaves")}>
//               <Leaves />
//             </PermissionGate>}

//           {activeTab === "Emp password Request" &&
//             <PermissionGate permission="admin.users" fallback={denied("Employee Password Requests")}>
//               <EmployeePasswordReq />
//             </PermissionGate>}

//           {activeTab === "Emp Attendance" &&
//             <PermissionGate permission="attendance.report" fallback={denied("Employee Attendance")}>
//               <Attendance />
//             </PermissionGate>}

//           {activeTab === "Department" &&
//             <PermissionGate permission="employees.list" fallback={denied("Department")}>
//               <Department />
//             </PermissionGate>}

//           {activeTab === "Onboarding" &&
//             <PermissionGate permission="employees.onboarding" fallback={denied("Onboarding")}>
//               <OnBoarding />
//             </PermissionGate>}

//           {activeTab === "Job Openings" &&
//             <PermissionGate permission="employees.onboarding" fallback={denied("Job Openings")}>
//               <JobOpenings
//                 onViewApplications={(jobId) => {
//                   setHiringJobId(jobId);
//                   setActiveTab("Applications");
//                   localStorage.setItem("HR_ACTIVE_TAB", "Applications");
//                 }}
//               />
//             </PermissionGate>}

//           {activeTab === "Applications" &&
//             <PermissionGate permission="employees.list" fallback={denied("Applications")}>
//               <Applications initialJobId={hiringJobId} />
//             </PermissionGate>}

//           {activeTab === "Automation" &&
//             <PermissionGate permission="employees.broadcast_notification" fallback={denied("Automation")}>
//               <AutomationSettings />
//             </PermissionGate>}

//           {/* Payroll */}
//           {activeTab === "DashBoard" &&
//             <PermissionGate anyOf={["payroll.create", "payroll.summary"]} fallback={denied("Payroll Dashboard")}>
//               <PayrollDashboard />
//             </PermissionGate>}

//           {activeTab === "Run payroll" &&
//             <PermissionGate permission="payroll.create" fallback={denied("Run Payroll")}>
//               <RunPayRoll />
//             </PermissionGate>}

//           {activeTab === "Payroll Summary" &&
//             <PermissionGate permission="payroll.summary" fallback={denied("Payroll Summary")}>
//               <PayrollSummary />
//             </PermissionGate>}

//           {activeTab === "Payroll settings" &&
//             <PermissionGate permission="payroll.settings" fallback={denied("Payroll Settings")}>
//               <PayrollSettings />
//             </PermissionGate>}

//           {activeTab === "Payslips" &&
//             <PermissionGate permission="payroll.payslips" fallback={denied("Payslips")}>
//               <PaySlip />
//             </PermissionGate>}

//           {activeTab === "Settlements" &&
//             <PermissionGate permission="payroll.settlements" fallback={denied("Settlements")}>
//               <Settlement />
//             </PermissionGate>}

//           {activeTab === "Payroll Forms" &&
//             <PermissionGate permission="payroll.forms" fallback={denied("Payroll Forms")}>
//               <PayrollForms />
//             </PermissionGate>}

//           {/* Reports / Accounts */}
//           {activeTab === "Report Invoice" &&
//             <PermissionGate permission="payroll.cash_report" fallback={denied("Report Invoice")}>
//               <ReportInvoice />
//             </PermissionGate>}

//           {activeTab === "Report Expenses" &&
//             <PermissionGate permission="payroll.deductions_report" fallback={denied("Report Expenses")}>
//               <ReportExpenses />
//             </PermissionGate>}

//           {activeTab === "Account Payment" &&
//             <PermissionGate permission="payroll.cash_report" fallback={denied("Account Payment")}>
//               <AccountPayments />
//             </PermissionGate>}

//           {activeTab === "Account Expenses" &&
//             <PermissionGate permission="payroll.allowances_report" fallback={denied("Account Expenses")}>
//               <AccountExpenses />
//             </PermissionGate>}

//           {activeTab === "Account Invoice" &&
//             <PermissionGate permission="payroll.settlements" fallback={denied("Account Invoice")}>
//               <AccountInvoice />
//             </PermissionGate>}

//           {/* Project-side (always visible if HR has project access) */}
//           {activeTab === "Dashboard"      && <Dashboard />}
//           {activeTab === "Inbox"          && <Inbox />}
//           {activeTab === "Chat"           && <Chat />}
//           {activeTab === "Add Project"    && <AddProject />}
//           {activeTab === "Project List"   && <ProjectList setActiveTab={setActiveTab} />}
//           {activeTab === "Project Grid"   && <ProjectGrid setActiveTab={setActiveTab} />}
//           {activeTab === "Project Detail" && (
//             <ProjectDetails projectId={urlProjectId || localStorage.getItem("HR_SELECTED_PROJECT_ID")} />
//           )}
//           {activeTab === "Clients"        && <UserList />}
//           {activeTab === "Teams"          && <Teams />}
//           {activeTab === "Tickets"        && <Tickets />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: `${tooltip.position.y}px`, left: `${tooltip.position.x}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;










// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import PostsFeed from "./hr/posts/PostsFeed";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";
// import HrGroupCards from "./hr/HrGroupCards";
// import AuthService from "../services/authService";

// import { useParams, useNavigate, useLocation } from "react-router-dom";

// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaMoneyCheckAlt,
//   FaLock, FaUsers, FaBuilding, FaNewspaper,
// } from "react-icons/fa";
// import { MdOutlineSocialDistance } from "react-icons/md";
// import { TbListDetails } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import {
//   FaTasks, FaUserFriends, FaFileAlt, FaUser, FaClipboardList,
// } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";
// import PermissionGate from "./PermissionGate";

// const SideBar = () => {
//   const { id: urlProjectId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//   );
//   const [activeGroup, setActiveGroup] = useState(null);
//   const [selectedHeader, setSelectedHeader] = useState(
//     localStorage.getItem("HR_HEADER") || "Hr"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });

//   const [hiringJobId, setHiringJobId] = useState(() => {
//     const saved = localStorage.getItem("HR_HIRING_JOB_ID");
//     return saved ? Number(saved) : null;
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (hiringJobId != null) localStorage.setItem("HR_HIRING_JOB_ID", String(hiringJobId));
//     else localStorage.removeItem("HR_HIRING_JOB_ID");
//   }, [hiringJobId]);

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, subOptions: [] },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: [] },
//     { title: "Reports", icon: <FaFileAlt />, subOptions: [] },
//     { title: "Accounts", icon: <FaMoneyCheckAlt />, subOptions: [] },
//     { title: "Authentication", icon: <FaLock />, subOptions: [] },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];
//   const projectOptions = [
//     { title: "Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Chat", icon: <FaUser /> },
//     { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   useEffect(() => {
//     if (location.pathname.startsWith("/hr/project-detail/") && urlProjectId) {
//       localStorage.setItem("HR_SELECTED_PROJECT_ID", String(urlProjectId));
//       localStorage.setItem("HR_ACTIVE_TAB", "Project Detail");
//       localStorage.setItem("HR_HEADER", "Project");
//       setActiveTab("Project Detail");
//       setSelectedHeader("Project");
//     }
//   }, [location.pathname, urlProjectId]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => document.getElementById("fileInput").click();

//   const handleHeaderClick = (header) => {
//     localStorage.setItem("HR_HEADER", header);
//     setSelectedHeader(header);
//     setActiveGroup(null);
//     if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//   };

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   const toggleSidebar = () => window.innerWidth >= 768 && setIsSidebarCollapsed(!isSidebarCollapsed);

//   const handleIconClick = (iconTitle) => {
//     setActiveGroup(null);
//     setActiveTab(iconTitle);
//     localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     if (!iconTitle.toLowerCase().includes("project detail")) {
//       if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//     }
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => window.innerWidth < 768 && setIsSidebarCollapsed(true);
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getUserDisplayName = () => {
//     if (auth.user) {
//       return (
//         `${auth.user.firstName || ""} ${auth.user.lastName || ""}`.trim() ||
//         auth.user.name ||
//         auth.user.email?.split("@")[0] ||
//         "User"
//       );
//     }
//     return "User";
//   };
//   const getUserDesignation = () => auth.user?.designation || auth.user?.role || "Super Admin";

//   const denied = (label) => (
//     <div className="rounded-2xl border p-10 text-center shadow-sm backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
//       <p className="text-sm font-semibold text-rose-600">Access denied</p>
//       <p className="mt-1 text-xs opacity-80">
//         Your role doesn't include permission to open "{label}".
//       </p>
//     </div>
//   );

//   const handleCardSelect = (title) => {
//     setActiveGroup(null);
//     setActiveTab(title);
//     localStorage.setItem("HR_ACTIVE_TAB", title);
//   };

//   const handleCardAction = async (action, item) => {
//     if (action === "logout") {
//       try { await AuthService.logout(); }
//       catch (e) { console.error("Logout error:", e); }
//       finally { navigate("/login"); }
//       return;
//     }
//     if (action === "navigate" && item?.link) {
//       navigate(item.link);
//       return;
//     }
//   };

//   return (
//     <div className="relative min-h-screen">
//       {/* Dynamic Weather Background */}
//       <div
//         className="fixed inset-0 pointer-events-none transition-all duration-500"
//         style={{
//           marginLeft: isSidebarCollapsed ? "72px" : "260px",
//           background: "var(--weather-bg, #f8fafc)",
//           zIndex: 0,
//         }}
//       />

//       <NavBar onIconClick={handleIconClick} options={options} projectOptions={projectOptions} />

//       {/* Adaptive White/Dark Glass Sidebar Frame */}
//       <div
//         className={`fixed top-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
//         }`}
//         style={{
//           background: "var(--glass-bg)",
//           borderColor: "var(--glass-border)",
//           color: "var(--glass-text)"
//         }}
//       >
//         <div className="flex items-center justify-between pt-6 pb-2 px-4 flex-shrink-0">
//           <button
//             onClick={toggleSidebar}
//             className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
//             style={{ color: "var(--glass-text)" }}
//             onMouseEnter={(e) => e.currentTarget.style.background = "var(--glass-hover)"}
//             onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
//           >
//             <IoMdMenu size={22} />
//           </button>
//           {!isSidebarCollapsed && (
//             <span 
//               className="text-[12px] font-bold tracking-[0.2em] uppercase"
//               style={{ color: "var(--glass-text-muted)" }}
//             >
//               HRMS
//             </span>
//           )}
//         </div>

//         {/* Profile Card */}
//         {!isSidebarCollapsed ? (
//           <div 
//             className="mx-4 mb-4 p-3 rounded-2xl border flex-shrink-0 backdrop-blur-md"
//             style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="relative flex-shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-10 h-10 cursor-pointer border-2 object-cover shadow-sm"
//                   style={{ borderColor: "var(--glass-border)" }}
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2" style={{ borderColor: "var(--glass-bg)" }} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold truncate leading-tight" style={{ color: "var(--glass-text)" }}>
//                   {getUserDisplayName()}
//                 </p>
//                 <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//                   {getUserDesignation()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mb-4 flex-shrink-0">
//             <div className="relative">
//               <img
//                 src={profileImage}
//                 className="rounded-full w-9 h-9 cursor-pointer border-2 object-cover shadow-sm"
//                 style={{ borderColor: "var(--glass-border)" }}
//                 alt="Profile"
//                 onClick={triggerFileInput}
//               />
//               <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//               <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2" style={{ borderColor: "var(--glass-bg)" }} />
//             </div>
//           </div>
//         )}

//         {/* HR / Project Switch */}
//         {!isSidebarCollapsed && (
//           <div 
//             className="mx-4 mb-4 p-1 rounded-xl border flex-shrink-0 backdrop-blur-md"
//             style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
//           >
//             {["Hr", "Project"].map((h) => (
//               <button
//                 key={h}
//                 className={`flex-1 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-150 ${
//                   selectedHeader === h ? "shadow-sm" : ""
//                 }`}
//                 style={{
//                   width: "50%",
//                   background: selectedHeader === h ? "var(--glass-bg)" : "transparent",
//                   color: selectedHeader === h ? "var(--primary)" : "var(--glass-text-muted)",
//                 }}
//                 onClick={() => handleHeaderClick(h)}
//               >
//                 {h === "Hr" ? "HR" : "Projects"}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Menu */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
//           {selectedHeader === "Hr" && (
//             <ForHrSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={(tab) => { setActiveGroup(null); setActiveTab(tab); }}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//               onSelectGroup={(g) => setActiveGroup(g)}
//             />
//           )}
//           {selectedHeader === "Project" && (
//             <ForProjectSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={(tab) => { setActiveGroup(null); setActiveTab(tab); }}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//               onSelectGroup={(g) => setActiveGroup(g)}
//             />
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t flex-shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Content Area */}
//       <div
//         className={`relative min-h-screen transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"
//         }`}
//         style={{ zIndex: 1, color: "var(--glass-text)" }}
//       >
//         <div className="max-w-[1600px] mx-auto">
//           {activeGroup && (
//             <HrGroupCards
//               group={activeGroup}
//               onBack={() => setActiveGroup(null)}
//               onSelect={handleCardSelect}
//               onAction={handleCardAction}
//             />
//           )}

//           {!activeGroup && (
//             <>
//               {activeTab === "Hr Dashboard"    && <HrDashboard />}
//               {activeTab === "Holiday"         && <HolidayTab />}
//               {activeTab === "Events"          && <Events />}
//               {activeTab === "Activities"      && <Activities />}
//               {activeTab === "Posts"           && <PostsFeed />}
//               {activeTab === "HR Social"       && <HrSocial />}

//               {activeTab === "All Employees" &&
//                 <PermissionGate permission="employees.list" fallback={denied("All Employees")}>
//                   <AllEmployee />
//                 </PermissionGate>}

//               {activeTab === "Compensation" &&
//                 <PermissionGate permission="employees.compensation" fallback={denied("Compensation")}>
//                   <Compensation />
//                 </PermissionGate>}

//               {activeTab === "IT Declarations" &&
//                 <PermissionGate permission="employees.it_declarations" fallback={denied("IT Declarations")}>
//                   <ITDeclarations />
//                 </PermissionGate>}

//               {activeTab === "Leaves" &&
//                 <PermissionGate anyOf={["hr.my_requests", "hr.company_requests"]} fallback={denied("Leaves")}>
//                   <Leaves />
//                 </PermissionGate>}

//               {activeTab === "Emp password Request" &&
//                 <PermissionGate permission="admin.users" fallback={denied("Employee Password Requests")}>
//                   <EmployeePasswordReq />
//                 </PermissionGate>}

//               {activeTab === "Emp Attendance" &&
//                 <PermissionGate permission="attendance.report" fallback={denied("Employee Attendance")}>
//                   <Attendance />
//                 </PermissionGate>}

//               {activeTab === "Department" &&
//                 <PermissionGate permission="employees.list" fallback={denied("Department")}>
//                   <Department />
//                 </PermissionGate>}

//               {activeTab === "Onboarding" &&
//                 <PermissionGate permission="employees.onboarding" fallback={denied("Onboarding")}>
//                   <OnBoarding />
//                 </PermissionGate>}

//               {activeTab === "Job Openings" &&
//                 <PermissionGate permission="employees.onboarding" fallback={denied("Job Openings")}>
//                   <JobOpenings
//                     onViewApplications={(jobId) => {
//                       setHiringJobId(jobId);
//                       setActiveTab("Applications");
//                       localStorage.setItem("HR_ACTIVE_TAB", "Applications");
//                     }}
//                   />
//                 </PermissionGate>}

//               {activeTab === "Applications" &&
//                 <PermissionGate permission="employees.list" fallback={denied("Applications")}>
//                   <Applications initialJobId={hiringJobId} />
//                 </PermissionGate>}

//               {activeTab === "Automation" &&
//                 <PermissionGate permission="employees.broadcast_notification" fallback={denied("Automation")}>
//                   <AutomationSettings />
//                 </PermissionGate>}

//               {activeTab === "DashBoard" &&
//                 <PermissionGate anyOf={["payroll.create", "payroll.summary"]} fallback={denied("Payroll Dashboard")}>
//                   <PayrollDashboard />
//                 </PermissionGate>}

//               {activeTab === "Run payroll" &&
//                 <PermissionGate permission="payroll.create" fallback={denied("Run Payroll")}>
//                   <RunPayRoll />
//                 </PermissionGate>}

//               {activeTab === "Payroll Summary" &&
//                 <PermissionGate permission="payroll.summary" fallback={denied("Payroll Summary")}>
//                   <PayrollSummary />
//                 </PermissionGate>}

//               {activeTab === "Payroll settings" &&
//                 <PermissionGate permission="payroll.settings" fallback={denied("Payroll Settings")}>
//                   <PayrollSettings />
//                 </PermissionGate>}

//               {activeTab === "Payslips" &&
//                 <PermissionGate permission="payroll.payslips" fallback={denied("Payslips")}>
//                   <PaySlip />
//                 </PermissionGate>}

//               {activeTab === "Settlements" &&
//                 <PermissionGate permission="payroll.settlements" fallback={denied("Settlements")}>
//                   <Settlement />
//                 </PermissionGate>}

//               {activeTab === "Payroll Forms" &&
//                 <PermissionGate permission="payroll.forms" fallback={denied("Payroll Forms")}>
//                   <PayrollForms />
//                 </PermissionGate>}

//               {activeTab === "Report Invoice" &&
//                 <PermissionGate permission="payroll.cash_report" fallback={denied("Report Invoice")}>
//                   <ReportInvoice />
//                 </PermissionGate>}

//               {activeTab === "Report Expenses" &&
//                 <PermissionGate permission="payroll.deductions_report" fallback={denied("Report Expenses")}>
//                   <ReportExpenses />
//                 </PermissionGate>}

//               {activeTab === "Account Payment" &&
//                 <PermissionGate permission="payroll.cash_report" fallback={denied("Account Payment")}>
//                   <AccountPayments />
//                 </PermissionGate>}

//               {activeTab === "Account Expenses" &&
//                 <PermissionGate permission="payroll.allowances_report" fallback={denied("Account Expenses")}>
//                   <AccountExpenses />
//                 </PermissionGate>}

//               {activeTab === "Account Invoice" &&
//                 <PermissionGate permission="payroll.settlements" fallback={denied("Account Invoice")}>
//                   <AccountInvoice />
//                 </PermissionGate>}

//               {activeTab === "Dashboard"      && <Dashboard />}
//               {activeTab === "Inbox"          && <Inbox />}
//               {activeTab === "Chat"           && <Chat />}
//               {activeTab === "Add Project"    && <AddProject />}
//               {activeTab === "Project List"   && <ProjectList setActiveTab={setActiveTab} />}
//               {activeTab === "Project Grid"   && <ProjectGrid setActiveTab={setActiveTab} />}
//               {activeTab === "Project Detail" && (
//                 <ProjectDetails projectId={urlProjectId || localStorage.getItem("HR_SELECTED_PROJECT_ID")} />
//               )}
//               {activeTab === "Clients"        && <UserList />}
//               {activeTab === "Teams"          && <Teams />}
//               {activeTab === "Tickets"        && <Tickets />}
//             </>
//           )}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl border border-white/10 backdrop-blur-md z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: `${tooltip.position.y}px`, left: `${tooltip.position.x}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;






// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { useDispatch, useSelector } from "react-redux";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import ForHrSidebar from "./ForHrSidebar";
// import ForProjectSidebar from "./ForProjectSidebar";
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import Activities from "../components/hr/activities/Activities";
// import Events from "../components/hr/events/Events";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import PostsFeed from "./hr/posts/PostsFeed";
// import UserList from "../components/hr/user/UserList";
// import Dashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import Tickets from "./project/tickets/Tickets";
// import Teams from "./project/teams/Teams";
// import Chat from "./project/chat/Chat";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import Inbox from "./project/inbox/Inbox";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";
// import HrGroupCards from "./hr/HrGroupCards";
// import AuthService from "../services/authService";

// import { useParams, useNavigate, useLocation } from "react-router-dom";

// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaMoneyCheckAlt,
//   FaLock, FaUsers, FaBuilding, FaNewspaper,
// } from "react-icons/fa";
// import { MdOutlineSocialDistance } from "react-icons/md";
// import { TbListDetails } from "react-icons/tb";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects } from "react-icons/gr";
// import {
//   FaTasks, FaUserFriends, FaFileAlt, FaUser, FaClipboardList,
// } from "react-icons/fa";
// import { getUser } from "../store/slices/authSlice";
// import PermissionGate from "./PermissionGate";

// const SideBar = () => {
//   const { id: urlProjectId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("HR_ACTIVE_TAB") || "Hr Dashboard"
//   );
//   const [activeGroup, setActiveGroup] = useState(null);
//   const [selectedHeader, setSelectedHeader] = useState(
//     localStorage.getItem("HR_HEADER") || "Hr"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });

//   const [hiringJobId, setHiringJobId] = useState(() => {
//     const saved = localStorage.getItem("HR_HIRING_JOB_ID");
//     return saved ? Number(saved) : null;
//   });

//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (hiringJobId != null) localStorage.setItem("HR_HIRING_JOB_ID", String(hiringJobId));
//     else localStorage.removeItem("HR_HIRING_JOB_ID");
//   }, [hiringJobId]);

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, subOptions: [] },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, subOptions: [] },
//     { title: "Reports", icon: <FaFileAlt />, subOptions: [] },
//     { title: "Accounts", icon: <FaMoneyCheckAlt />, subOptions: [] },
//     { title: "Authentication", icon: <FaLock />, subOptions: [] },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];
//   const projectOptions = [
//     { title: "Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Chat", icon: <FaUser /> },
//     { title: "Project", icon: <FaTasks />, subOptions: projectDropdownOptions },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   useEffect(() => {
//     if (location.pathname.startsWith("/hr/project-detail/") && urlProjectId) {
//       localStorage.setItem("HR_SELECTED_PROJECT_ID", String(urlProjectId));
//       localStorage.setItem("HR_ACTIVE_TAB", "Project Detail");
//       localStorage.setItem("HR_HEADER", "Project");
//       setActiveTab("Project Detail");
//       setSelectedHeader("Project");
//     }
//   }, [location.pathname, urlProjectId]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => setProfileImage(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => document.getElementById("fileInput").click();

//   const handleHeaderClick = (header) => {
//     localStorage.setItem("HR_HEADER", header);
//     setSelectedHeader(header);
//     setActiveGroup(null);
//     if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//   };

//   const handleMouseOver = (event, title) => {
//     if (isSidebarCollapsed) {
//       const rect = event.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   const toggleSidebar = () => window.innerWidth >= 768 && setIsSidebarCollapsed(!isSidebarCollapsed);

//   const handleIconClick = (iconTitle) => {
//     setActiveGroup(null);
//     setActiveTab(iconTitle);
//     localStorage.setItem("HR_ACTIVE_TAB", iconTitle);
//     if (!iconTitle.toLowerCase().includes("project detail")) {
//       if (location.pathname.startsWith("/hr/project-detail/")) navigate("/hr");
//     }
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     const handleResize = () => window.innerWidth < 768 && setIsSidebarCollapsed(true);
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getUserDisplayName = () => {
//     if (auth.user) {
//       return (
//         `${auth.user.firstName || ""} ${auth.user.lastName || ""}`.trim() ||
//         auth.user.name ||
//         auth.user.email?.split("@")[0] ||
//         "User"
//       );
//     }
//     return "User";
//   };
//   const getUserDesignation = () => auth.user?.designation || auth.user?.role || "Super Admin";

//   const denied = (label) => (
//     <div className="rounded-2xl border p-10 text-center shadow-sm backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
//       <p className="text-sm font-semibold text-rose-600">Access denied</p>
//       <p className="mt-1 text-xs opacity-80">
//         Your role doesn't include permission to open "{label}".
//       </p>
//     </div>
//   );

//   const handleCardSelect = (title) => {
//     setActiveGroup(null);
//     setActiveTab(title);
//     localStorage.setItem("HR_ACTIVE_TAB", title);
//   };

//   const handleCardAction = async (action, item) => {
//     if (action === "logout") {
//       try { await AuthService.logout(); }
//       catch (e) { console.error("Logout error:", e); }
//       finally { navigate("/login"); }
//       return;
//     }
//     if (action === "navigate" && item?.link) {
//       navigate(item.link);
//       return;
//     }
//   };

//   return (
//     <div className="relative min-h-screen">
//       {/* Dynamic Weather Background */}
//       <div
//         className="fixed inset-0 pointer-events-none transition-all duration-500"
//         style={{
//           marginLeft: isSidebarCollapsed ? "72px" : "260px",
//           background: "var(--weather-bg, #f8fafc)",
//           zIndex: 0,
//         }}
//       />

//       <NavBar onIconClick={handleIconClick} options={options} projectOptions={projectOptions} />

//       {/* Adaptive White/Dark Glass Sidebar Frame */}
//       <div
//         className={`fixed top-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
//         }`}
//         style={{
//           background: "var(--glass-bg)",
//           borderColor: "var(--glass-border)",
//           color: "var(--glass-text)"
//         }}
//       >
//         <div className="flex items-center justify-between pt-6 pb-2 px-4 flex-shrink-0">
//           <button
//             onClick={toggleSidebar}
//             className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
//             style={{ color: "var(--glass-text)" }}
//             onMouseEnter={(e) => e.currentTarget.style.background = "var(--glass-hover)"}
//             onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
//           >
//             <IoMdMenu size={22} />
//           </button>
//           {!isSidebarCollapsed && (
//             <span
//               className="text-[12px] font-bold tracking-[0.2em] uppercase"
//               style={{ color: "var(--glass-text-muted)" }}
//             >
//               HRMS
//             </span>
//           )}
//         </div>

//         {/* Profile Card */}
//         {!isSidebarCollapsed ? (
//           <div
//             className="mx-4 mb-4 p-3 rounded-2xl border flex-shrink-0 backdrop-blur-md"
//             style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="relative flex-shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-10 h-10 cursor-pointer border-2 object-cover shadow-sm"
//                   style={{ borderColor: "var(--glass-border)" }}
//                   alt="Profile"
//                   onClick={triggerFileInput}
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2" style={{ borderColor: "var(--glass-bg)" }} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold truncate leading-tight" style={{ color: "var(--glass-text)" }}>
//                   {getUserDisplayName()}
//                 </p>
//                 <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//                   {getUserDesignation()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mb-4 flex-shrink-0">
//             <div className="relative">
//               <img
//                 src={profileImage}
//                 className="rounded-full w-9 h-9 cursor-pointer border-2 object-cover shadow-sm"
//                 style={{ borderColor: "var(--glass-border)" }}
//                 alt="Profile"
//                 onClick={triggerFileInput}
//               />
//               <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//               <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2" style={{ borderColor: "var(--glass-bg)" }} />
//             </div>
//           </div>
//         )}

//         {/* HR / Project Switch */}
//         {!isSidebarCollapsed && (
//           <div
//             className="mx-4 mb-4 p-1 rounded-xl border flex-shrink-0 backdrop-blur-md"
//             style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
//           >
//             {["Hr", "Project"].map((h) => (
//               <button
//                 key={h}
//                 className={`flex-1 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-150 ${
//                   selectedHeader === h ? "shadow-sm" : ""
//                 }`}
//                 style={{
//                   width: "50%",
//                   background: selectedHeader === h ? "var(--glass-bg)" : "transparent",
//                   color: selectedHeader === h ? "var(--primary)" : "var(--glass-text-muted)",
//                 }}
//                 onClick={() => handleHeaderClick(h)}
//               >
//                 {h === "Hr" ? "HR" : "Projects"}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Menu */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
//           {selectedHeader === "Hr" && (
//             <ForHrSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={(tab) => { setActiveGroup(null); setActiveTab(tab); }}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//               onSelectGroup={(g) => setActiveGroup(g)}
//             />
//           )}
//           {selectedHeader === "Project" && (
//             <ForProjectSidebar
//               isSidebarCollapsed={isSidebarCollapsed}
//               activeTab={activeTab}
//               setActiveTab={(tab) => { setActiveGroup(null); setActiveTab(tab); }}
//               handleMouseOver={handleMouseOver}
//               handleMouseOut={handleMouseOut}
//               expandSidebar={() => setIsSidebarCollapsed(false)}
//               onSelectGroup={(g) => setActiveGroup(g)}
//             />
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t flex-shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Content Area */}
//       <div
//         className={`relative min-h-screen transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"
//         }`}
//         style={{ zIndex: 1, color: "var(--glass-text)" }}
//       >
//         <div className="max-w-[1600px] mx-auto">
//           {activeGroup && (
//             <HrGroupCards
//               group={activeGroup}
//               onBack={() => setActiveGroup(null)}
//               onSelect={handleCardSelect}
//               onAction={handleCardAction}
//             />
//           )}

//           {!activeGroup && (
//             <>
//               {activeTab === "Hr Dashboard"    && <HrDashboard />}
//               {activeTab === "Holiday"         && <HolidayTab />}
//               {activeTab === "Events"          && <Events />}
//               {activeTab === "Activities"      && <Activities />}
//               {activeTab === "Posts"           && <PostsFeed />}
//               {activeTab === "HR Social"       && <HrSocial />}

//               {activeTab === "All Employees" &&
//                 <PermissionGate permission="employees.list" fallback={denied("All Employees")}>
//                   <AllEmployee />
//                 </PermissionGate>}

//               {activeTab === "Compensation" &&
//                 <PermissionGate permission="employees.compensation" fallback={denied("Compensation")}>
//                   <Compensation />
//                 </PermissionGate>}

//               {activeTab === "IT Declarations" &&
//                 <PermissionGate permission="employees.it_declarations" fallback={denied("IT Declarations")}>
//                   <ITDeclarations />
//                 </PermissionGate>}

//               {activeTab === "Leaves" &&
//                 <PermissionGate anyOf={["hr.my_requests", "hr.company_requests"]} fallback={denied("Leaves")}>
//                   <Leaves />
//                 </PermissionGate>}

//               {activeTab === "Emp password Request" &&
//                 <PermissionGate permission="admin.users" fallback={denied("Employee Password Requests")}>
//                   <EmployeePasswordReq />
//                 </PermissionGate>}

//               {activeTab === "Emp Attendance" &&
//                 <PermissionGate permission="attendance.report" fallback={denied("Employee Attendance")}>
//                   <Attendance />
//                 </PermissionGate>}

//               {activeTab === "Department" &&
//                 <PermissionGate permission="employees.list" fallback={denied("Department")}>
//                   <Department />
//                 </PermissionGate>}

//               {activeTab === "Onboarding" &&
//                 <PermissionGate permission="employees.onboarding" fallback={denied("Onboarding")}>
//                   <OnBoarding />
//                 </PermissionGate>}

//               {activeTab === "Job Openings" &&
//                 <PermissionGate permission="employees.onboarding" fallback={denied("Job Openings")}>
//                   <JobOpenings
//                     onViewApplications={(jobId) => {
//                       setHiringJobId(jobId);
//                       setActiveTab("Applications");
//                       localStorage.setItem("HR_ACTIVE_TAB", "Applications");
//                     }}
//                   />
//                 </PermissionGate>}

//               {activeTab === "Applications" &&
//                 <PermissionGate permission="employees.list" fallback={denied("Applications")}>
//                   <Applications initialJobId={hiringJobId} />
//                 </PermissionGate>}

//               {activeTab === "Automation" &&
//                 <PermissionGate permission="employees.broadcast_notification" fallback={denied("Automation")}>
//                   <AutomationSettings />
//                 </PermissionGate>}

//               {activeTab === "DashBoard" &&
//                 <PermissionGate anyOf={["payroll.create", "payroll.summary"]} fallback={denied("Payroll Dashboard")}>
//                   <PayrollDashboard />
//                 </PermissionGate>}

//               {activeTab === "Run payroll" &&
//                 <PermissionGate permission="payroll.create" fallback={denied("Run Payroll")}>
//                   <RunPayRoll />
//                 </PermissionGate>}

//               {activeTab === "Payroll Summary" &&
//                 <PermissionGate permission="payroll.summary" fallback={denied("Payroll Summary")}>
//                   <PayrollSummary />
//                 </PermissionGate>}

//               {activeTab === "Payroll settings" &&
//                 <PermissionGate permission="payroll.settings" fallback={denied("Payroll Settings")}>
//                   <PayrollSettings />
//                 </PermissionGate>}

//               {activeTab === "Payslips" &&
//                 <PermissionGate permission="payroll.payslips" fallback={denied("Payslips")}>
//                   <PaySlip />
//                 </PermissionGate>}

//               {activeTab === "Settlements" &&
//                 <PermissionGate permission="payroll.settlements" fallback={denied("Settlements")}>
//                   <Settlement />
//                 </PermissionGate>}

//               {activeTab === "Payroll Forms" &&
//                 <PermissionGate permission="payroll.forms" fallback={denied("Payroll Forms")}>
//                   <PayrollForms />
//                 </PermissionGate>}

//               {activeTab === "Report Invoice" &&
//                 <PermissionGate permission="payroll.cash_report" fallback={denied("Report Invoice")}>
//                   <ReportInvoice />
//                 </PermissionGate>}

//               {activeTab === "Report Expenses" &&
//                 <PermissionGate permission="payroll.deductions_report" fallback={denied("Report Expenses")}>
//                   <ReportExpenses />
//                 </PermissionGate>}

//               {activeTab === "Account Payment" &&
//                 <PermissionGate permission="payroll.cash_report" fallback={denied("Account Payment")}>
//                   <AccountPayments />
//                 </PermissionGate>}

//               {activeTab === "Account Expenses" &&
//                 <PermissionGate permission="payroll.allowances_report" fallback={denied("Account Expenses")}>
//                   <AccountExpenses />
//                 </PermissionGate>}

//               {activeTab === "Account Invoice" &&
//                 <PermissionGate permission="payroll.settlements" fallback={denied("Account Invoice")}>
//                   <AccountInvoice />
//                 </PermissionGate>}

//               {activeTab === "Dashboard"      && <Dashboard />}
//               {activeTab === "Inbox"          && <Inbox />}
//               {activeTab === "Chat"           && <Chat />}
//               {activeTab === "Add Project"    && <AddProject />}
//               {activeTab === "Project List"   && <ProjectList setActiveTab={setActiveTab} />}
//               {activeTab === "Project Grid"   && <ProjectGrid setActiveTab={setActiveTab} />}
//               {activeTab === "Project Detail" && (
//                 <ProjectDetails projectId={urlProjectId || localStorage.getItem("HR_SELECTED_PROJECT_ID")} />
//               )}
//               {activeTab === "Clients"        && <UserList />}
//               {activeTab === "Teams"          && <Teams />}
//               {activeTab === "Tickets"        && <Tickets />}
//             </>
//           )}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl border border-white/10 backdrop-blur-md z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: `${tooltip.position.y}px`, left: `${tooltip.position.x}px` }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;







// // src/components/SideBar.jsx
// /* eslint-disable react/prop-types */
// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { useNavigate, useLocation, useParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaFileAlt, FaLock, FaUsers, FaUserFriends,
//   FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
//   FaEnvelopeOpenText, FaShieldAlt, FaClock, FaPlaneDeparture,
//   FaRegCalendarAlt, FaHourglassHalf, FaMoneyBillWave, FaReceipt,
//   FaHandHoldingUsd, FaUserGraduate, FaUserPlus, FaProjectDiagram,
//   FaInbox, FaComments, FaTicketAlt, FaGavel, FaSignOutAlt,
//   FaUser, FaCog, FaInfoCircle,
// } from "react-icons/fa";
// import { MdSpaceDashboard, MdManageAccounts, MdOutlinePayment, MdOutlineSocialDistance, MdAdminPanelSettings } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { HiOutlineDocumentReport } from "react-icons/hi";
// import { GiPayMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { PiHandDepositFill } from "react-icons/pi";
// import { ImProfile } from "react-icons/im";

// import profile from "../assets/hr/employee/profile/profile.jpg";
// import NavBar from "./NavBar";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import PermissionGate from "./PermissionGate";
// import AuthService from "../services/authService";

// // ── HR modules ────────────────────────────────────────────
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import Events from "../components/hr/events/Events";
// import Activities from "../components/hr/activities/Activities";
// import PostsFeed from "./hr/posts/PostsFeed";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";

// // ── Project modules ──────────────────────────────────────
// import ProjectDashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import UserList from "../components/hr/user/UserList";
// import Teams from "./project/teams/Teams";
// import Tickets from "./project/tickets/Tickets";
// import Chat from "./project/chat/Chat";
// import Inbox from "./project/inbox/Inbox";

// // ── Employee modules ──────────────────────────────────────
// import EmployeDashboard from "../employee/options/employe_dashboard/EmployeDashboard";
// import Profile from "../employee/options/profile/Profile";
// import ApplyLeave from "../employee/options/applyLeave/ApplyLeave";
// import EmployeePayslips from "../employee/options/payslips/Main";
// import SalaryStructure from "../employee/options/payslips/SalaryStructure";
// import Declaration from "../employee/options/payslips/Declaration";
// import BankAccount from "../employee/options/payslips/BankAccount";
// import EmployeeAttendance from "../employee/options/attendance/Attendance";
// import EmployeeActivities from "../employee/options/employeActivites/EmployeeActivities";
// import EmployeHoliday from "../employee/options/employe_holiday/EmployeHoliday";
// import EmployeeEvent from "../employee/options/events/Events";
// import EmployeeChat from "../employee/options/chat/Chat";
// import EmployeePosts from "../employee/options/postfeed/PostsFeed";
// import EmployeeRules from "../employee/options/rules/Rules";
// import EmployeeProjectList from "../employee/options/projectList/ProjectList";
// import EmployeeTickets from "../employee/options/tickets/Tickets";
// import EmployeeInbox from "../employee/options/employe_inbox/EmployeInbox";

// // ── Admin modules ─────────────────────────────────────────
// import CompanyInformation from "../admin/options/company_info/CompanyInformation";
// import CompanySettingsNavigation from "../admin/options/company_settings/CompanySettingsNavigation";
// import AdminUsers from "../admin/options/users/User";
// import Roles from "../admin/options/roles/Roles";
// import AccountDetails from "../admin/options/accountdetailes/AccountDetails";
// import Support from "../admin/options/support/Support";
// import TicketManagement from "../admin/options/tickets/Tickets";
// import AdminChat from "../admin/options/chat/Chat";
// import AdminPayrollDashboard from "../admin/options/pay_roll/payroll_dashboard/payrolldashboard";
// import AdminRunPayroll from "../admin/options/pay_roll/runPayRoll/RunPayroll";
// import AdminPayrollSummary from "../admin/options/pay_roll/payrollSummary/PayrollSummary";
// import AdminPayrollSettings from "../admin/options/pay_roll/payroll_setting/PayrollSettings";
// import AdminPaySlips from "../admin/options/pay_roll/paySlips/PaySlips";
// import AdminSettlement from "../admin/options/pay_roll/settlement/Settlements";

// const ACTIVE_TAB_KEY = "ACTIVE_TAB";

// const roleOf = (user) =>
//   String(user?.role || "").toLowerCase().replace(/\s+/g, "_");

// // ─────────────────────────────────────────────────────────────
// // Module registry — the *single* source of truth for what shows
// // ─────────────────────────────────────────────────────────────
// const SECTIONS = [
//   {
//     label: "Overview",
//     items: [
//       { title: "Dashboard", icon: <MdSpaceDashboard />, roles: ["employee"] },
//       { title: "Hr Dashboard", icon: <FaTachometerAlt />, roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"] },
//       { title: "Inbox", icon: <FaInbox />, always: true },
//       { title: "Chat", icon: <FaComments />, always: true },
//     ],
//   },
//   {
//     label: "My Workspace",
//     roles: ["employee"],
//     items: [
//       { title: "My Profile", icon: <ImProfile />, always: true },
//       { title: "Apply Leave", icon: <FaCalendarCheck />, anyOf: ["hr.my_requests", "hr.create_request"] },
//       { title: "Attendance", icon: <FaClipboardList />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Holidays", icon: <FaCalendarAlt />, always: true },
//       { title: "Events", icon: <BsCalendarEvent />, always: true },
//       { title: "Rules", icon: <FaGavel />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "Tickets", icon: <FaTicketAlt />, always: true },
//     ],
//   },
//   {
//     label: "My Payroll",
//     roles: ["employee"],
//     items: [
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
//       { title: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
//       { title: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
//       { title: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
//     ],
//   },
//   {
//     label: "Core HR",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Onboarding", icon: <FaUserGraduate />, required: "employees.onboarding" },
//       { title: "All Employees", icon: <FaUsers />, required: "employees.list" },
//       { title: "Compensation", icon: <FaMoneyBillWave />, required: "employees.compensation" },
//       { title: "IT Declarations", icon: <FaShieldAlt />, required: "employees.it_declarations" },
//       { title: "Leaves", icon: <FaEnvelopeOpenText />, anyOf: ["hr.my_requests", "hr.company_requests"] },
//       { title: "Emp Attendance", icon: <FaClock />, required: "attendance.report" },
//       { title: "Department", icon: <FaBuilding />, required: "employees.list" },
//       { title: "Emp password Request", icon: <FaLock />, required: "admin.users" },
//     ],
//   },
//   {
//     label: "Hiring",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Job Openings", icon: <FaUserPlus />, required: "employees.onboarding" },
//       { title: "Applications", icon: <FaClipboardList />, required: "employees.list" },
//       { title: "Automation", icon: <FaCog />, required: "employees.broadcast_notification" },
//     ],
//   },
//   {
//     label: "Payroll",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Payroll DashBoard", icon: <TbMoneybag />, anyOf: ["payroll.create", "payroll.summary"] },
//       { title: "Run Payroll", icon: <GiPayMoney />, required: "payroll.create" },
//       { title: "Payroll Summary", icon: <HiOutlineDocumentReport />, required: "payroll.summary" },
//       { title: "Payroll Settings", icon: <MdAdminPanelSettings />, required: "payroll.settings" },
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, required: "payroll.payslips" },
//       { title: "Settlements", icon: <FaMoneyBillTransfer />, required: "payroll.settlements" },
//       { title: "Payroll Forms", icon: <FaFileAlt />, required: "payroll.forms" },
//     ],
//   },
//   {
//     label: "Reports & Accounts",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Report Invoice", icon: <FaFileAlt />, required: "payroll.cash_report" },
//       { title: "Report Expenses", icon: <FaFileAlt />, required: "payroll.deductions_report" },
//       { title: "Account Payment", icon: <FaMoneyCheckAlt />, required: "payroll.cash_report" },
//       { title: "Account Expenses", icon: <FaMoneyCheckAlt />, required: "payroll.allowances_report" },
//       { title: "Account Invoice", icon: <FaMoneyCheckAlt />, required: "payroll.settlements" },
//     ],
//   },
//   {
//     label: "Projects",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Project Dashboard", icon: <FaTachometerAlt />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Add Project", icon: <FaProjectDiagram />, always: true },
//       { title: "Clients", icon: <FaUserFriends />, always: true },
//       { title: "Teams", icon: <FaUsers />, always: true },
//       { title: "Project Tickets", icon: <FaClipboardList />, always: true },
//     ],
//   },
//   {
//     label: "Social",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "HR Social", icon: <MdOutlineSocialDistance />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Events", icon: <FaCalendarCheck />, always: true },
//       { title: "Holiday", icon: <FaCalendarAlt />, always: true },
//     ],
//   },
//   {
//     label: "Administration",
//     roles: ["admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Company Information", icon: <FaInfoCircle />, always: true },
//       { title: "Company Settings", icon: <FaCog />, always: true },
//       { title: "Account Details", icon: <MdManageAccounts />, always: true },
//       { title: "Roles", icon: <FaUserFriends />, always: true },
//       { title: "User Management", icon: <FaUserCircle />, always: true },
//     ],
//   },
//   {
//     label: "Support",
//     roles: ["admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Ticket Management", icon: <FaTicketAlt />, always: true },
//       { title: "Support", icon: <FaInbox />, always: true },
//     ],
//   },
// ];

// // ─────────────────────────────────────────────────────────────
// // Component
// // ─────────────────────────────────────────────────────────────
// const SideBar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const dispatch = useDispatch();
//   const auth = useSelector((s) => s.auth);
//   const { has, isFullAccess, activeView, setView } = usePermissionsContext();

//   const [activeTab, setActiveTab] = useState(() => {
//     try {
//       return (
//         localStorage.getItem(ACTIVE_TAB_KEY) ||
//         localStorage.getItem("HR_ACTIVE_TAB") ||
//         localStorage.getItem("EMPLOYEE_ACTIVE_TAB") ||
//         localStorage.getItem("ADMIN_ACTIVE_TAB") ||
//         "Dashboard"
//       );
//     } catch {
//       return "Dashboard";
//     }
//   });
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });
//   const [profileImage, setProfileImage] = useState(profile);

//   const user = auth?.user || {};
//   const role = roleOf(user);
//   const isEmployeeView = activeView === "employee" || role === "employee";

//   useEffect(() => {
//     if (localStorage.getItem("token") && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     try { localStorage.setItem(ACTIVE_TAB_KEY, activeTab); } catch { /* ignore */ }
//   }, [activeTab]);

//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
//     onResize();
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed((s) => !s);
//   };

//   const handleMouseOver = (e, title) => {
//     if (isSidebarCollapsed) {
//       const rect = e.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () =>
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const handleLogout = async () => {
//     try { await AuthService.logout(); } catch { /* ignore */ }
//     try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("employeeJwt");
//     localStorage.removeItem("view_mode");
//     localStorage.removeItem(ACTIVE_TAB_KEY);
//     navigate("/login");
//   };

//   const handleItemClick = (title) => {
//     if (title === "Logout") return handleLogout();
//     setActiveTab(title);
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (evt) => setProfileImage(evt.target.result);
//     reader.readAsDataURL(file);
//   };

//   // Filter a section per role + permission
//   const allowed = (item) => {
//     if (item.always) {
//       // role gating still applies at section level
//       return true;
//     }
//     if (item.roles && !item.roles.includes(role)) return false;
//     if (isFullAccess) return true;
//     if (item.required) return !!has(item.required);
//     if (item.anyOf) return item.anyOf.some((k) => has(k));
//     return true;
//   };

//   const sectionAllowed = (section) => {
//     if (!section.roles) return true;
//     if (section.roles.includes(role)) return true;
//     // admin/hr can preview employee sections when activeView=employee
//     if (isEmployeeView && section.roles.includes("employee") && isFullAccess) return true;
//     return false;
//   };

//   const visibleSections = useMemo(() => {
//     return SECTIONS
//       .filter(sectionAllowed)
//       .map((s) => ({
//         ...s,
//         items: s.items.filter((item) => {
//           if (item.roles && !item.roles.includes(role)) {
//             // allow employee preview for full-access users
//             if (!(isEmployeeView && isFullAccess && item.roles.includes("employee"))) return false;
//           }
//           return allowed(item);
//         }),
//       }))
//       .filter((s) => s.items.length > 0);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [role, isFullAccess, isEmployeeView, activeView]);

//   const flatOptions = useMemo(
//     () => visibleSections.flatMap((s) => s.items),
//     [visibleSections]
//   );

//   // ─── Content router ───────────────────────────────────────
//   const renderContent = () => {
//     if (!activeTab) return null;

//     const hrOrAdmin = ["hr", "hr_admin", "admin", "company_admin", "super_admin"].includes(role);
//     const adminOnly = ["admin", "company_admin", "super_admin"].includes(role);
//     const employee = role === "employee" || (isFullAccess && activeView === "employee");

//     // Employee-only modules
//     if (employee) {
//       switch (activeTab) {
//         case "Dashboard": return <EmployeDashboard />;
//         case "My Profile": return <Profile />;
//         case "Apply Leave": return <ApplyLeave />;
//         case "Attendance": return <EmployeeAttendance />;
//         case "Activities": return <EmployeeActivities />;
//         case "Holidays": return <EmployeHoliday />;
//         case "Events": return <EmployeeEvent />;
//         case "Rules": return <EmployeeRules />;
//         case "Projects": return <EmployeeProjectList />;
//         case "Posts": return <EmployeePosts />;
//         case "Tickets": return <EmployeeTickets />;
//         case "Payslips": return <EmployeePayslips />;
//         case "Salary Structure": return <SalaryStructure />;
//         case "Declaration": return <Declaration />;
//         case "Bank Account": return <BankAccount />;
//         case "Chat": return <EmployeeChat />;
//         case "Inbox": return <EmployeeInbox />;
//         default: break;
//       }
//     }

//     // HR modules (also visible to admins)
//     if (hrOrAdmin) {
//       switch (activeTab) {
//         case "Hr Dashboard": return <HrDashboard />;
//         case "Holiday": return <HolidayTab />;
//         case "Events": return <Events />;
//         case "Activities": return <Activities />;
//         case "Posts": return <PostsFeed />;
//         case "HR Social": return <HrSocial />;
//         case "All Employees": return <AllEmployee />;
//         case "Leaves": return <Leaves />;
//         case "Emp Attendance": return <Attendance />;
//         case "Compensation": return <Compensation />;
//         case "IT Declarations": return <ITDeclarations />;
//         case "Department": return <Department />;
//         case "Emp password Request": return <EmployeePasswordReq />;
//         case "Onboarding": return <OnBoarding />;
//         case "Job Openings": return <JobOpenings />;
//         case "Applications": return <Applications />;
//         case "Automation": return <AutomationSettings />;
//         case "Payroll DashBoard": return <PayrollDashboard />;
//         case "Run Payroll": return <RunPayRoll />;
//         case "Payroll Summary": return <PayrollSummary />;
//         case "Payroll Settings": return <PayrollSettings />;
//         case "Payslips": return <PaySlip />;
//         case "Settlements": return <Settlement />;
//         case "Payroll Forms": return <PayrollForms />;
//         case "Report Invoice": return <ReportInvoice />;
//         case "Report Expenses": return <ReportExpenses />;
//         case "Account Payment": return <AccountPayments />;
//         case "Account Expenses": return <AccountExpenses />;
//         case "Account Invoice": return <AccountInvoice />;
//         case "Project Dashboard": return <ProjectDashboard />;
//         case "Projects": return <ProjectList setActiveTab={setActiveTab} />;
//         case "Add Project": return <AddProject />;
//         case "Clients": return <UserList />;
//         case "Teams": return <Teams />;
//         case "Project Tickets": return <Tickets />;
//         case "Chat": return <Chat />;
//         case "Inbox": return <Inbox />;
//         default: break;
//       }
//     }

//     // Admin-only
//     if (adminOnly) {
//       switch (activeTab) {
//         case "Company Information": return <CompanyInformation />;
//         case "Company Settings": return <CompanySettingsNavigation />;
//         case "Account Details": return <AccountDetails />;
//         case "Roles": return <Roles />;
//         case "User Management": return <AdminUsers />;
//         case "Ticket Management": return <TicketManagement />;
//         case "Support": return <Support />;
//         default: break;
//       }
//     }

//     return (
//       <div className="rounded-2xl border p-10 text-center bg-white/80">
//         <p className="text-sm font-semibold text-slate-600">
//           "{activeTab}" is not available for your role.
//         </p>
//         <p className="mt-1 text-xs text-slate-400">
//           Pick a module from the sidebar.
//         </p>
//       </div>
//     );
//   };

//   const displayName = useMemo(() => {
//     if (!user) return "User";
//     const fromParts = `${user.firstName || ""} ${user.lastName || ""}`.trim();
//     return fromParts || user.name || user.email?.split("@")[0] || "User";
//   }, [user]);

//   const displayRole = useMemo(() => {
//     const r = user?.designation || user?.role || "Member";
//     const s = String(r).replace(/_/g, " ");
//     return s.charAt(0).toUpperCase() + s.slice(1);
//   }, [user]);

//   return (
//     <div className="relative min-h-screen">
//       <div
//         className="fixed inset-0 pointer-events-none transition-all duration-500"
//         style={{
//           marginLeft: isSidebarCollapsed ? "72px" : "260px",
//           background: "var(--weather-bg, #f8fafc)",
//           zIndex: 0,
//         }}
//       />

//       <NavBar onIconClick={handleItemClick} options={flatOptions} />

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
//         }`}
//         style={{
//           background: "var(--glass-bg)",
//           borderColor: "var(--glass-border)",
//           color: "var(--glass-text)",
//         }}
//       >
//         <div className="flex items-center justify-between pt-6 pb-2 px-4 flex-shrink-0">
//           <button
//             onClick={toggleSidebar}
//             className="w-9 h-9 rounded-xl flex items-center justify-center"
//             style={{ color: "var(--glass-text)" }}
//           >
//             <IoMdMenu size={22} />
//           </button>
//           {!isSidebarCollapsed && (
//             <span className="text-[12px] font-bold tracking-[0.2em] uppercase" style={{ color: "var(--glass-text-muted)" }}>
//               HRMS
//             </span>
//           )}
//         </div>

//         {/* Profile card */}
//         {!isSidebarCollapsed ? (
//           <div
//             className="mx-4 mb-4 p-3 rounded-2xl border flex-shrink-0"
//             style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="relative flex-shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-10 h-10 cursor-pointer border-2 object-cover"
//                   style={{ borderColor: "var(--glass-border)" }}
//                   alt="Profile"
//                   onClick={() => document.getElementById("fileInput")?.click()}
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2" style={{ borderColor: "var(--glass-bg)" }} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold truncate" style={{ color: "var(--glass-text)" }}>
//                   {displayName}
//                 </p>
//                 <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//                   {displayRole}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mb-4 flex-shrink-0">
//             <img
//               src={profileImage}
//               className="rounded-full w-9 h-9 cursor-pointer border-2 object-cover"
//               style={{ borderColor: "var(--glass-border)" }}
//               alt="Profile"
//               onClick={() => document.getElementById("fileInput")?.click()}
//             />
//           </div>
//         )}

//         {/* Menu */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
//           {visibleSections.map((section) => (
//             <div key={section.label}>
//               {isSidebarCollapsed ? (
//                 <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               ) : (
//                 <div
//                   className="mt-4 mb-2 px-5 text-[10px] font-bold uppercase tracking-[0.12em]"
//                   style={{ color: "var(--glass-text-muted)" }}
//                 >
//                   {section.label}
//                 </div>
//               )}
//               <ul>
//                 {section.items.map((item) => {
//                   const isActive = activeTab === item.title;
//                   return (
//                     <li
//                       key={item.title}
//                       onClick={() => handleItemClick(item.title)}
//                       onMouseOver={(e) => handleMouseOver(e, item.title)}
//                       onMouseOut={handleMouseOut}
//                       className={`mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl transition-all py-2.5 border ${
//                         isSidebarCollapsed ? "px-0 justify-center" : "pl-3 pr-2"
//                       }`}
//                       style={{
//                         background: isActive ? "var(--glass-active)" : "transparent",
//                         borderColor: isActive ? "rgba(var(--primary-rgb), 0.3)" : "transparent",
//                         color: isActive ? "var(--primary)" : "var(--glass-text)",
//                       }}
//                     >
//                       <span className="flex-shrink-0 text-[15px]" style={{ color: isActive ? "var(--primary)" : "var(--glass-text-muted)" }}>
//                         {item.icon}
//                       </span>
//                       {!isSidebarCollapsed && (
//                         <span className="flex-1 truncate text-[13.5px] font-medium">{item.title}</span>
//                       )}
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>
//           ))}

//           {!isSidebarCollapsed && (
//             <>
//               <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               <li
//                 onClick={handleLogout}
//                 className="mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl py-2.5 pl-3 pr-2 text-rose-500 hover:bg-rose-50/10"
//               >
//                 <FaSignOutAlt size={15} />
//                 <span className="text-[13.5px] font-medium">Logout</span>
//               </li>
//             </>
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t flex-shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Content area */}
//       <div
//         className={`relative min-h-screen transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"
//         }`}
//         style={{ zIndex: 1, color: "var(--glass-text)" }}
//       >
//         <div className="max-w-[1600px] mx-auto p-6">{renderContent()}</div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: tooltip.position.y, left: tooltip.position.x }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;






// // src/components/SideBar.jsx
// /* eslint-disable react/prop-types */
// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import {
//   FaHome, FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaFileAlt, FaLock, FaUsers, FaUserFriends,
//   FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
//   FaEnvelopeOpenText, FaShieldAlt, FaClock, FaPlaneDeparture,
//   FaRegCalendarAlt, FaHourglassHalf, FaMoneyBillWave, FaReceipt,
//   FaHandHoldingUsd, FaUserGraduate, FaUserPlus, FaProjectDiagram,
//   FaInbox, FaComments, FaTicketAlt, FaGavel, FaSignOutAlt,
//   FaUser, FaCog, FaInfoCircle,
// } from "react-icons/fa";
// import { MdSpaceDashboard, MdManageAccounts, MdOutlinePayment, MdOutlineSocialDistance, MdAdminPanelSettings } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { HiOutlineDocumentReport } from "react-icons/hi";
// import { GiPayMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { PiHandDepositFill } from "react-icons/pi";
// import { ImProfile } from "react-icons/im";

// import profile from "../assets/hr/employee/profile/profile.jpg";
// import logoImg from "../assets/logo/RubicHR-logo.png";
// import NavBar from "./NavBar";
// import HomeDashboard from "./HomeDashboard";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import AuthService from "../services/authService";

// // ── Auth modules ──────────────────────────────────────────
// import Register from "./hr/authentication/register/Register"; // Adjust path if necessary

// // ── HR modules ────────────────────────────────────────────
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import Events from "../components/hr/events/Events";
// import Activities from "../components/hr/activities/Activities";
// import PostsFeed from "./hr/posts/PostsFeed";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import Department from "./hr/hr_management/department/DepartmentList";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";

// // ── Project modules ──────────────────────────────────────
// import ProjectDashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import UserList from "../components/hr/user/UserList";
// import Teams from "./project/teams/Teams";
// import Tickets from "./project/tickets/Tickets";
// import Chat from "./project/chat/Chat";
// import Inbox from "./project/inbox/Inbox";

// // ── Employee modules ──────────────────────────────────────
// import EmployeDashboard from "../employee/options/employe_dashboard/EmployeDashboard";
// import Profile from "../employee/options/profile/Profile";
// import ApplyLeave from "../employee/options/applyLeave/ApplyLeave";
// import EmployeePayslips from "../employee/options/payslips/Main";
// import SalaryStructure from "../employee/options/payslips/SalaryStructure";
// import Declaration from "../employee/options/payslips/Declaration";
// import BankAccount from "../employee/options/payslips/BankAccount";
// import EmployeeAttendance from "../employee/options/attendance/Attendance";
// import EmployeeActivities from "../employee/options/employeActivites/EmployeeActivities";
// import EmployeHoliday from "../employee/options/employe_holiday/EmployeHoliday";
// import EmployeeEvent from "../employee/options/events/Events";
// import EmployeeChat from "../employee/options/chat/Chat";
// import EmployeePosts from "../employee/options/postfeed/PostsFeed";
// import EmployeeRules from "../employee/options/rules/Rules";
// import EmployeeProjectList from "../employee/options/projectList/ProjectList";
// import EmployeeTickets from "../employee/options/tickets/Tickets";
// import EmployeeInbox from "../employee/options/employe_inbox/EmployeInbox";

// // ── Admin modules ─────────────────────────────────────────
// import CompanyInformation from "../admin/options/company_info/CompanyInformation";
// import CompanySettingsNavigation from "../admin/options/company_settings/CompanySettingsNavigation";
// import AdminUsers from "../admin/options/users/User";
// import Roles from "../admin/options/roles/Roles";
// import AccountDetails from "../admin/options/accountdetailes/AccountDetails";
// import Support from "../admin/options/support/Support";
// import TicketManagement from "../admin/options/tickets/Tickets";
// import AdminChat from "../admin/options/chat/Chat";
// import AdminPayrollDashboard from "../admin/options/pay_roll/payroll_dashboard/payrolldashboard";
// import AdminRunPayroll from "../admin/options/pay_roll/runPayRoll/RunPayroll";
// import AdminPayrollSummary from "../admin/options/pay_roll/payrollSummary/PayrollSummary";
// import AdminPayrollSettings from "../admin/options/pay_roll/payroll_setting/PayrollSettings";
// import AdminPaySlips from "../admin/options/pay_roll/paySlips/PaySlips";
// import AdminSettlement from "../admin/options/pay_roll/settlement/Settlements";

// const ACTIVE_TAB_KEY = "ACTIVE_TAB";

// const roleOf = (user) =>
//   String(user?.role || "").toLowerCase().replace(/\s+/g, "_");

// // const COMPANY_NAME = "HRMS";
// const LOGO_FALLBACK_TEXT = "HR";

// // ─────────────────────────────────────────────────────────────
// // Module registry
// // ─────────────────────────────────────────────────────────────
// const SECTIONS = [
//   {
//     label: "Overview",
//     items: [
//       { title: "Home", icon: <FaHome />, always: true },
//       { title: "Dashboard", icon: <MdSpaceDashboard />, roles: ["employee"] },
//       { title: "Hr Dashboard", icon: <FaTachometerAlt />, roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"] },
//       { title: "Inbox", icon: <FaInbox />, always: true },
//       { title: "Chat", icon: <FaComments />, always: true },
//     ],
//   },
//   {
//     label: "My Workspace",
//     roles: ["employee"],
//     items: [
//       { title: "My Profile", icon: <ImProfile />, always: true },
//       { title: "Apply Leave", icon: <FaCalendarCheck />, anyOf: ["hr.my_requests", "hr.create_request"] },
//       { title: "Attendance", icon: <FaClipboardList />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Holidays", icon: <FaCalendarAlt />, always: true },
//       { title: "Events", icon: <BsCalendarEvent />, always: true },
//       { title: "Rules", icon: <FaGavel />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "Tickets", icon: <FaTicketAlt />, always: true },
//     ],
//   },
//   {
//     label: "My Payroll",
//     roles: ["employee"],
//     items: [
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
//       { title: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
//       { title: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
//       { title: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
//     ],
//   },
//   {
//     label: "Core HR",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Onboarding", icon: <FaUserGraduate />, required: "employees.onboarding" },
//       { title: "All Employees", icon: <FaUsers />, required: "employees.list" },
//       { title: "Compensation", icon: <FaMoneyBillWave />, required: "employees.compensation" },
//       { title: "IT Declarations", icon: <FaShieldAlt />, required: "employees.it_declarations" },
//       { title: "Leaves", icon: <FaEnvelopeOpenText />, anyOf: ["hr.my_requests", "hr.company_requests"] },
//       { title: "Emp Attendance", icon: <FaClock />, required: "attendance.report" },
//       { title: "Department", icon: <FaBuilding />, required: "employees.list" },
//       { title: "Emp password Request", icon: <FaLock />, required: "admin.users" },
//     ],
//   },
//   {
//     label: "Hiring",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Job Openings", icon: <FaUserPlus />, required: "employees.onboarding" },
//       { title: "Applications", icon: <FaClipboardList />, required: "employees.list" },
//       { title: "Automation", icon: <FaCog />, required: "employees.broadcast_notification" },
//     ],
//   },
//   {
//     label: "Payroll",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Payroll DashBoard", icon: <TbMoneybag />, anyOf: ["payroll.create", "payroll.summary"] },
//       { title: "Run Payroll", icon: <GiPayMoney />, required: "payroll.create" },
//       { title: "Payroll Summary", icon: <HiOutlineDocumentReport />, required: "payroll.summary" },
//       { title: "Payroll Settings", icon: <MdAdminPanelSettings />, required: "payroll.settings" },
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, required: "payroll.payslips" },
//       { title: "Settlements", icon: <FaMoneyBillTransfer />, required: "payroll.settlements" },
//       { title: "Payroll Forms", icon: <FaFileAlt />, required: "payroll.forms" },
//     ],
//   },
//   {
//     label: "Reports & Accounts",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Report Invoice", icon: <FaFileAlt />, required: "payroll.cash_report" },
//       { title: "Report Expenses", icon: <FaFileAlt />, required: "payroll.deductions_report" },
//       { title: "Account Payment", icon: <FaMoneyCheckAlt />, required: "payroll.cash_report" },
//       { title: "Account Expenses", icon: <FaMoneyCheckAlt />, required: "payroll.allowances_report" },
//       { title: "Account Invoice", icon: <FaMoneyCheckAlt />, required: "payroll.settlements" },
//     ],
//   },
//   {
//     label: "Projects",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Project Dashboard", icon: <FaTachometerAlt />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Add Project", icon: <FaProjectDiagram />, always: true },
//       { title: "Clients", icon: <FaUserFriends />, always: true },
//       { title: "Teams", icon: <FaUsers />, always: true },
//       { title: "Project Tickets", icon: <FaClipboardList />, always: true },
//     ],
//   },
//   {
//     label: "Social",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "HR Social", icon: <MdOutlineSocialDistance />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Events", icon: <FaCalendarCheck />, always: true },
//       { title: "Holiday", icon: <FaCalendarAlt />, always: true },
//     ],
//   },
//   {
//     label: "Administration",
//     roles: ["admin", "company_admin", "super_admin", "hr_admin"],
//     items: [
//       { title: "Company Information", icon: <FaInfoCircle />, always: true },
//       { title: "Company Settings", icon: <FaCog />, always: true },
//       { title: "Account Details", icon: <MdManageAccounts />, always: true },
//       { title: "Roles", icon: <FaUserFriends />, always: true },
//       { title: "User Management", icon: <FaUserCircle />, always: true },
//       { title: "Register User", icon: <FaUserPlus />, always: true },
//     ],
//   },
//   {
//     label: "Support",
//     roles: ["admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Ticket Management", icon: <FaTicketAlt />, always: true },
//       { title: "Support", icon: <FaInbox />, always: true },
//     ],
//   },
// ];

// const SideBar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const auth = useSelector((s) => s.auth);
//   const { has, isFullAccess, activeView, setView } = usePermissionsContext();

//   const [activeTab, setActiveTab] = useState(() => {
//     try {
//       return (
//         localStorage.getItem(ACTIVE_TAB_KEY) ||
//         localStorage.getItem("HR_ACTIVE_TAB") ||
//         localStorage.getItem("EMPLOYEE_ACTIVE_TAB") ||
//         localStorage.getItem("ADMIN_ACTIVE_TAB") ||
//         "Home"
//       );
//     } catch {
//       return "Home";
//     }
//   });
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });
//   const [profileImage, setProfileImage] = useState(profile);
//   const [logoError, setLogoError] = useState(false);

//   const user = auth?.user || {};
//   const role = roleOf(user);
//   const isEmployeeView = activeView === "employee" || role === "employee";

//   useEffect(() => {
//     if (localStorage.getItem("token") && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     try { localStorage.setItem(ACTIVE_TAB_KEY, activeTab); } catch { /* ignore */ }
//   }, [activeTab]);

//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
//     onResize();
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed((s) => !s);
//   };

//   const handleMouseOver = (e, title) => {
//     if (isSidebarCollapsed) {
//       const rect = e.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const handleLogout = async () => {
//     try { await AuthService.logout(); } catch { /* ignore */ }
//     try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("employeeJwt");
//     localStorage.removeItem("view_mode");
//     localStorage.removeItem(ACTIVE_TAB_KEY);
//     navigate("/login");
//   };

//   const handleItemClick = (title) => {
//     if (title === "Logout") return handleLogout();
//     setActiveTab(title);
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (evt) => setProfileImage(evt.target.result);
//     reader.readAsDataURL(file);
//   };

//   const allowed = (item) => {
//     if (item.always) return true;
//     if (item.roles && !item.roles.includes(role)) return false;
//     if (isFullAccess) return true;
//     if (item.required) return !!has(item.required);
//     if (item.anyOf) return item.anyOf.some((k) => has(k));
//     return true;
//   };

//   const sectionAllowed = (section) => {
//     if (!section.roles) return true;
//     if (section.roles.includes(role)) return true;
//     if (isEmployeeView && section.roles.includes("employee") && isFullAccess) return true;
//     return false;
//   };

//   const visibleSections = useMemo(() => {
//     return SECTIONS
//       .filter(sectionAllowed)
//       .map((s) => ({
//         ...s,
//         items: s.items.filter((item) => {
//           if (item.roles && !item.roles.includes(role)) {
//             if (!(isEmployeeView && isFullAccess && item.roles.includes("employee"))) return false;
//           }
//           return allowed(item);
//         }),
//       }))
//       .filter((s) => s.items.length > 0);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [role, isFullAccess, isEmployeeView, activeView]);

//   const flatOptions = useMemo(
//     () => visibleSections.flatMap((s) => s.items),
//     [visibleSections]
//   );

//   const renderContent = () => {
//     if (!activeTab) return null;

//     if (activeTab === "Home") {
//       return <HomeDashboard onNavigate={setActiveTab} visibleSections={visibleSections} />;
//     }

//     const hrOrAdmin = ["hr", "hr_admin", "admin", "company_admin", "super_admin"].includes(role);
//     const adminOnly = ["admin", "company_admin", "super_admin"].includes(role);
//     const employee = role === "employee" || (isFullAccess && activeView === "employee");

//     if (employee) {
//       switch (activeTab) {
//         case "Dashboard": return <EmployeDashboard />;
//         case "My Profile": return <Profile />;
//         case "Apply Leave": return <ApplyLeave />;
//         case "Attendance": return <EmployeeAttendance />;
//         case "Activities": return <EmployeeActivities />;
//         case "Holidays": return <EmployeHoliday />;
//         case "Events": return <EmployeeEvent />;
//         case "Rules": return <EmployeeRules />;
//         case "Projects": return <EmployeeProjectList />;
//         case "Posts": return <EmployeePosts />;
//         case "Tickets": return <EmployeeTickets />;
//         case "Payslips": return <EmployeePayslips />;
//         case "Salary Structure": return <SalaryStructure />;
//         case "Declaration": return <Declaration />;
//         case "Bank Account": return <BankAccount />;
//         case "Chat": return <EmployeeChat />;
//         case "Inbox": return <EmployeeInbox />;
//         default: break;
//       }
//     }

//     if (hrOrAdmin) {
//       switch (activeTab) {
//         case "Hr Dashboard": return <HrDashboard />;
//         case "Holiday": return <HolidayTab />;
//         case "Events": return <Events />;
//         case "Activities": return <Activities />;
//         case "Posts": return <PostsFeed />;
//         case "HR Social": return <HrSocial />;
//         case "All Employees": return <AllEmployee />;
//         case "Leaves": return <Leaves />;
//         case "Emp Attendance": return <Attendance />;
//         case "Compensation": return <Compensation />;
//         case "IT Declarations": return <ITDeclarations />;
//         case "Department": return <Department />;
//         case "Emp password Request": return <EmployeePasswordReq />;
//         case "Onboarding": return <OnBoarding />;
//         case "Job Openings": return <JobOpenings />;
//         case "Applications": return <Applications />;
//         case "Automation": return <AutomationSettings />;
//         case "Payroll DashBoard": return <PayrollDashboard />;
//         case "Run Payroll": return <RunPayRoll />;
//         case "Payroll Summary": return <PayrollSummary />;
//         case "Payroll Settings": return <PayrollSettings />;
//         case "Payslips": return <PaySlip />;
//         case "Settlements": return <Settlement />;
//         case "Payroll Forms": return <PayrollForms />;
//         case "Report Invoice": return <ReportInvoice />;
//         case "Report Expenses": return <ReportExpenses />;
//         case "Account Payment": return <AccountPayments />;
//         case "Account Expenses": return <AccountExpenses />;
//         case "Account Invoice": return <AccountInvoice />;
//         case "Project Dashboard": return <ProjectDashboard />;
//         case "Projects": return <ProjectList setActiveTab={setActiveTab} />;
//         case "Add Project": return <AddProject />;
//         case "Clients": return <UserList />;
//         case "Teams": return <Teams />;
//         case "Project Tickets": return <Tickets />;
//         case "Chat": return <Chat />;
//         case "Inbox": return <Inbox />;
//         default: break;
//       }
//     }

//     if (adminOnly || role === "hr_admin") {
//       switch (activeTab) {
//         case "Company Information": return <CompanyInformation />;
//         case "Company Settings": return <CompanySettingsNavigation />;
//         case "Account Details": return <AccountDetails />;
//         case "Roles": return <Roles />;
//         case "User Management": return <AdminUsers />;
//         case "Ticket Management": return <TicketManagement />;
//         case "Support": return <Support />;
//         case "Register User": return <Register />;
//         default: break;
//       }
//     }

//     return (
//       <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-10 text-center">
//         <p className="text-sm font-semibold text-slate-600">
//           "{activeTab}" is not available for your role.
//         </p>
//         <p className="mt-1 text-xs text-slate-400">
//           Pick a module from the sidebar.
//         </p>
//       </div>
//     );
//   };

//   const displayName = useMemo(() => {
//     if (!user) return "User";
//     const fromParts = `${user.firstName || ""} ${user.lastName || ""}`.trim();
//     return fromParts || user.name || user.email?.split("@")[0] || "User";
//   }, [user]);

//   const displayRole = useMemo(() => {
//     const r = user?.designation || user?.role || "Member";
//     const s = String(r).replace(/_/g, " ");
//     return s.charAt(0).toUpperCase() + s.slice(1);
//   }, [user]);

//   return (
//     <div className="relative min-h-screen">
//       <div
//         className="fixed inset-0 pointer-events-none transition-all duration-500"
//         style={{
//           top: "64px",
//           left: isSidebarCollapsed ? "72px" : "260px",
//           background: "var(--weather-bg, #f8fafc)",
//           zIndex: 0,
//         }}
//       />

//       <NavBar
//         onIconClick={handleItemClick}
//         options={flatOptions}
//         isSidebarCollapsed={isSidebarCollapsed}
//       />

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
//         }`}
//         style={{
//           background: "var(--glass-bg)",
//           borderColor: "var(--glass-border)",
//           color: "var(--glass-text)",
//         }}
//       >
//         {/* Sidebar Header with Logo */}
//         <div className="flex items-center justify-between px-4 h-16 shrink-0 border-b border-white/20">
//           {!isSidebarCollapsed ? (
//             <div className="flex items-center gap-2">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img
//                   src={logoImg}
//                   // alt={COMPANY_NAME}
//                   className="h-[60px] w-[100px] rounded-lg object-contain shrink-0"
//                   onError={() => setLogoError(true)}
//                 />
//               )}
//               {/* <span className="text-[10px] font-bold text-slate-800 truncate ml-1">
//                 {COMPANY_NAME}
//               </span> */}
//             </div>
//           ) : (
//             <div className="mx-auto">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img
//                   src={logoImg}
//                   alt={COMPANY_NAME}
//                   className="h-8 w-8 rounded-lg object-contain shrink-0"
//                   onError={() => setLogoError(true)}
//                 />
//               )}
//             </div>
//           )}

//           {/* Toggle Button */}
//           <button
//             onClick={toggleSidebar}
//             className="hidden md:flex w-8 h-8 rounded-lg items-center justify-center hover:bg-slate-100/50"
//             style={{ color: "var(--glass-text)" }}
//           >
//             <IoMdMenu size={20} />
//           </button>
//           <button
//             onClick={toggleSidebar}
//             className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center"
//             style={{ color: "var(--glass-text)" }}
//           >
//             <IoMdMenu size={20} />
//           </button>
//         </div>

//         {/* Profile card */}
//         {!isSidebarCollapsed ? (
//           <div
//             className="mx-4 mt-4 mb-2 p-3 rounded-2xl border shrink-0"
//             style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="relative shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-10 h-10 cursor-pointer border-2 object-cover"
//                   style={{ borderColor: "var(--glass-border)" }}
//                   alt="Profile"
//                   onClick={() => document.getElementById("fileInput")?.click()}
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2" style={{ borderColor: "var(--glass-bg)" }} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold truncate" style={{ color: "var(--glass-text)" }}>
//                   {displayName}
//                 </p>
//                 <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//                   {displayRole}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mt-4 mb-2 shrink-0">
//             <img
//               src={profileImage}
//               className="rounded-full w-9 h-9 cursor-pointer border-2 object-cover"
//               style={{ borderColor: "var(--glass-border)" }}
//               alt="Profile"
//               onClick={() => document.getElementById("fileInput")?.click()}
//             />
//           </div>
//         )}

//         {/* Menu */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
//           {visibleSections.map((section) => (
//             <div key={section.label}>
//               {isSidebarCollapsed ? (
//                 <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               ) : (
//                 <div
//                   className="mt-4 mb-2 px-5 text-[10px] font-bold uppercase tracking-[0.12em]"
//                   style={{ color: "var(--glass-text-muted)" }}
//                 >
//                   {section.label}
//                 </div>
//               )}
//               <ul>
//                 {section.items.map((item) => {
//                   const isActive = activeTab === item.title;
//                   return (
//                     <li
//                       key={item.title}
//                       onClick={() => handleItemClick(item.title)}
//                       onMouseOver={(e) => handleMouseOver(e, item.title)}
//                       onMouseOut={handleMouseOut}
//                       className={`mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl transition-all py-2.5 border ${
//                         isSidebarCollapsed ? "px-0 justify-center" : "pl-3 pr-2"
//                       }`}
//                       style={{
//                         background: isActive ? "var(--glass-active)" : "transparent",
//                         borderColor: isActive ? "rgba(var(--primary-rgb), 0.3)" : "transparent",
//                         color: isActive ? "var(--primary)" : "var(--glass-text)",
//                       }}
//                     >
//                       <span className="shrink-0 text-[15px]" style={{ color: isActive ? "var(--primary)" : "var(--glass-text-muted)" }}>
//                         {item.icon}
//                       </span>
//                       {!isSidebarCollapsed && (
//                         <span className="flex-1 truncate text-[13.5px] font-medium">{item.title}</span>
//                       )}
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>
//           ))}

//           {!isSidebarCollapsed && (
//             <>
//               <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               <li
//                 onClick={handleLogout}
//                 className="mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl py-2.5 pl-3 pr-2 text-rose-500 hover:bg-rose-50/10"
//               >
//                 <FaSignOutAlt size={15} />
//                 <span className="text-[13.5px] font-medium">Logout</span>
//               </li>
//             </>
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Content area */}
//       <div
//         className={`relative min-h-screen pt-16 transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"
//         }`}
//         style={{ zIndex: 1, color: "var(--glass-text)" }}
//       >
//         <div className="max-w-[1600px] mx-auto p-4 sm:p-6">{renderContent()}</div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: tooltip.position.y, left: tooltip.position.x }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;





// // src/components/SideBar.jsx
// /* eslint-disable react/prop-types */
// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import {
//   FaHome, FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaFileAlt, FaLock, FaUsers, FaUserFriends,
//   FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
//   FaEnvelopeOpenText, FaShieldAlt, FaClock, FaPlaneDeparture,
//   FaRegCalendarAlt, FaHourglassHalf, FaMoneyBillWave, FaReceipt,
//   FaHandHoldingUsd, FaUserGraduate, FaUserPlus, FaProjectDiagram,
//   FaInbox, FaComments, FaTicketAlt, FaGavel, FaSignOutAlt,
//   FaUser, FaCog, FaInfoCircle, FaSitemap,
// } from "react-icons/fa";
// import { MdSpaceDashboard, MdManageAccounts, MdOutlinePayment, MdOutlineSocialDistance, MdAdminPanelSettings } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { HiOutlineDocumentReport } from "react-icons/hi";
// import { GiPayMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { PiHandDepositFill } from "react-icons/pi";
// import { ImProfile } from "react-icons/im";

// import profile from "../assets/hr/employee/profile/profile.jpg";
// import logoImg from "../assets/logo/RubicHR-logo.png";
// import NavBar from "./NavBar";
// import HomeDashboard from "./HomeDashboard";
// import ThemeToggle from "./common/ThemeToggle";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import AuthService from "../services/authService";

// // ── Auth modules ──────────────────────────────────────────
// import Register from "./hr/authentication/register/Register";

// // ── HR modules ────────────────────────────────────────────
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import Events from "../components/hr/events/Events";
// import Activities from "../components/hr/activities/Activities";
// import PostsFeed from "./hr/posts/PostsFeed";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// import Department from "./hr/hr_management/department/DepartmentList";
// import OrgManagement from "./hr/hr_management/org/OrgManagement";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";

// // ── Project modules ──────────────────────────────────────
// import ProjectDashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import UserList from "../components/hr/user/UserList";
// import Teams from "./project/teams/Teams";
// import Tickets from "./project/tickets/Tickets";
// import Chat from "./project/chat/Chat";
// import Inbox from "./project/inbox/Inbox";

// // ── Employee modules ──────────────────────────────────────
// import EmployeDashboard from "../employee/options/employe_dashboard/EmployeDashboard";
// import Profile from "../employee/options/profile/Profile";
// import ApplyLeave from "../employee/options/applyLeave/ApplyLeave";
// import EmployeePayslips from "../employee/options/payslips/Main";
// import SalaryStructure from "../employee/options/payslips/SalaryStructure";
// import Declaration from "../employee/options/payslips/Declaration";
// import BankAccount from "../employee/options/payslips/BankAccount";
// import EmployeeAttendance from "../employee/options/attendance/Attendance";
// import EmployeeActivities from "../employee/options/employeActivites/EmployeeActivities";
// import EmployeHoliday from "../employee/options/employe_holiday/EmployeHoliday";
// import EmployeeEvent from "../employee/options/events/Events";
// import EmployeeChat from "../employee/options/chat/Chat";
// import EmployeePosts from "../employee/options/postfeed/PostsFeed";
// import EmployeeRules from "../employee/options/rules/Rules";
// import EmployeeProjectList from "../employee/options/projectList/ProjectList";
// import EmployeeTickets from "../employee/options/tickets/Tickets";
// import EmployeeInbox from "../employee/options/employe_inbox/EmployeInbox";

// // ── Admin modules ─────────────────────────────────────────
// import CompanyInformation from "../admin/options/company_info/CompanyInformation";
// import CompanySettingsNavigation from "../admin/options/company_settings/CompanySettingsNavigation";
// import AdminUsers from "../admin/options/users/User";
// import Roles from "../admin/options/roles/Roles";
// import AccountDetails from "../admin/options/accountdetailes/AccountDetails";
// import Support from "../admin/options/support/Support";
// import TicketManagement from "../admin/options/tickets/Tickets";
// import AdminChat from "../admin/options/chat/Chat";
// import AdminPayrollDashboard from "../admin/options/pay_roll/payroll_dashboard/payrolldashboard";
// import AdminRunPayroll from "../admin/options/pay_roll/runPayRoll/RunPayroll";
// import AdminPayrollSummary from "../admin/options/pay_roll/payrollSummary/PayrollSummary";
// import AdminPayrollSettings from "../admin/options/pay_roll/payroll_setting/PayrollSettings";
// import AdminPaySlips from "../admin/options/pay_roll/paySlips/PaySlips";
// import AdminSettlement from "../admin/options/pay_roll/settlement/Settlements";

// const ACTIVE_TAB_KEY = "ACTIVE_TAB";

// const roleOf = (user) =>
//   String(user?.role || "").toLowerCase().replace(/\s+/g, "_");

// const LOGO_FALLBACK_TEXT = "HR";

// // ─────────────────────────────────────────────────────────────
// // Module registry
// // ─────────────────────────────────────────────────────────────
// const SECTIONS = [
//   {
//     label: "Overview",
//     items: [
//       { title: "Home", icon: <FaHome />, always: true },
//       { title: "Dashboard", icon: <MdSpaceDashboard />, roles: ["employee"] },
//       { title: "Hr Dashboard", icon: <FaTachometerAlt />, roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"] },
//       { title: "Inbox", icon: <FaInbox />, always: true },
//       { title: "Chat", icon: <FaComments />, always: true },
//     ],
//   },
//   {
//     label: "My Workspace",
//     roles: ["employee"],
//     items: [
//       { title: "My Profile", icon: <ImProfile />, always: true },
//       { title: "Apply Leave", icon: <FaCalendarCheck />, anyOf: ["hr.my_requests", "hr.create_request"] },
//       { title: "Attendance", icon: <FaClipboardList />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Holidays", icon: <FaCalendarAlt />, always: true },
//       { title: "Events", icon: <BsCalendarEvent />, always: true },
//       { title: "Rules", icon: <FaGavel />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "Tickets", icon: <FaTicketAlt />, always: true },
//     ],
//   },
//   {
//     label: "My Payroll",
//     roles: ["employee"],
//     items: [
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
//       { title: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
//       { title: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
//       { title: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
//     ],
//   },
//   {
//     label: "Core HR",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Onboarding", icon: <FaUserGraduate />, required: "employees.onboarding" },
//       { title: "All Employees", icon: <FaUsers />, required: "employees.list" },
//       { title: "Compensation", icon: <FaMoneyBillWave />, required: "employees.compensation" },
//       { title: "IT Declarations", icon: <FaShieldAlt />, required: "employees.it_declarations" },
//       { title: "Leaves", icon: <FaEnvelopeOpenText />, anyOf: ["hr.my_requests", "hr.company_requests"] },
//       { title: "Emp Attendance", icon: <FaClock />, required: "attendance.report" },
//       { title: "Department", icon: <FaBuilding />, required: "employees.list" },
//       { title: "Organization", icon: <FaSitemap />, required: "employees.list" },
//       { title: "Emp password Request", icon: <FaLock />, required: "admin.users" },
//     ],
//   },
//   {
//     label: "Hiring",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Job Openings", icon: <FaUserPlus />, required: "employees.onboarding" },
//       { title: "Applications", icon: <FaClipboardList />, required: "employees.list" },
//       { title: "Automation", icon: <FaCog />, required: "employees.broadcast_notification" },
//     ],
//   },
//   {
//     label: "Payroll",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Payroll DashBoard", icon: <TbMoneybag />, anyOf: ["payroll.create", "payroll.summary"] },
//       { title: "Run Payroll", icon: <GiPayMoney />, required: "payroll.create" },
//       { title: "Payroll Summary", icon: <HiOutlineDocumentReport />, required: "payroll.summary" },
//       { title: "Payroll Settings", icon: <MdAdminPanelSettings />, required: "payroll.settings" },
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, required: "payroll.payslips" },
//       { title: "Settlements", icon: <FaMoneyBillTransfer />, required: "payroll.settlements" },
//       { title: "Payroll Forms", icon: <FaFileAlt />, required: "payroll.forms" },
//     ],
//   },
//   {
//     label: "Reports & Accounts",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Report Invoice", icon: <FaFileAlt />, required: "payroll.cash_report" },
//       { title: "Report Expenses", icon: <FaFileAlt />, required: "payroll.deductions_report" },
//       { title: "Account Payment", icon: <FaMoneyCheckAlt />, required: "payroll.cash_report" },
//       { title: "Account Expenses", icon: <FaMoneyCheckAlt />, required: "payroll.allowances_report" },
//       { title: "Account Invoice", icon: <FaMoneyCheckAlt />, required: "payroll.settlements" },
//     ],
//   },
//   {
//     label: "Projects",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Project Dashboard", icon: <FaTachometerAlt />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Add Project", icon: <FaProjectDiagram />, always: true },
//       { title: "Clients", icon: <FaUserFriends />, always: true },
//       { title: "Teams", icon: <FaUsers />, always: true },
//       { title: "Project Tickets", icon: <FaClipboardList />, always: true },
//     ],
//   },
//   {
//     label: "Social",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "HR Social", icon: <MdOutlineSocialDistance />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Events", icon: <FaCalendarCheck />, always: true },
//       { title: "Holiday", icon: <FaCalendarAlt />, always: true },
//     ],
//   },
//   {
//     label: "Administration",
//     roles: ["admin", "company_admin", "super_admin", "hr_admin"],
//     items: [
//       { title: "Company Information", icon: <FaInfoCircle />, always: true },
//       { title: "Company Settings", icon: <FaCog />, always: true },
//       { title: "Account Details", icon: <MdManageAccounts />, always: true },
//       { title: "Roles", icon: <FaUserFriends />, always: true },
//       { title: "User Management", icon: <FaUserCircle />, always: true },
//       { title: "Register User", icon: <FaUserPlus />, always: true },
//     ],
//   },
//   {
//     label: "Support",
//     roles: ["admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Ticket Management", icon: <FaTicketAlt />, always: true },
//       { title: "Support", icon: <FaInbox />, always: true },
//     ],
//   },
// ];

// const SideBar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const auth = useSelector((s) => s.auth);
//   const { has, isFullAccess, activeView, setView } = usePermissionsContext();

//   const [activeTab, setActiveTab] = useState(() => {
//     try {
//       return (
//         localStorage.getItem(ACTIVE_TAB_KEY) ||
//         localStorage.getItem("HR_ACTIVE_TAB") ||
//         localStorage.getItem("EMPLOYEE_ACTIVE_TAB") ||
//         localStorage.getItem("ADMIN_ACTIVE_TAB") ||
//         "Home"
//       );
//     } catch {
//       return "Home";
//     }
//   });
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });
//   const [profileImage, setProfileImage] = useState(profile);
//   const [logoError, setLogoError] = useState(false);

//   const user = auth?.user || {};
//   const role = roleOf(user);
//   const isEmployeeView = activeView === "employee" || role === "employee";

//   useEffect(() => {
//     if (localStorage.getItem("token") && !auth.user) dispatch(getUser());
//   }, [dispatch, auth.user]);

//   useEffect(() => {
//     try { localStorage.setItem(ACTIVE_TAB_KEY, activeTab); } catch { /* ignore */ }
//   }, [activeTab]);

//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
//     onResize();
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed((s) => !s);
//   };

//   const handleMouseOver = (e, title) => {
//     if (isSidebarCollapsed) {
//       const rect = e.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const handleLogout = async () => {
//     try { await AuthService.logout(); } catch { /* ignore */ }
//     try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("employeeJwt");
//     localStorage.removeItem("view_mode");
//     localStorage.removeItem(ACTIVE_TAB_KEY);
//     navigate("/login");
//   };

//   const handleItemClick = (title) => {
//     if (title === "Logout") return handleLogout();
//     setActiveTab(title);
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (evt) => setProfileImage(evt.target.result);
//     reader.readAsDataURL(file);
//   };

//   const allowed = (item) => {
//     if (item.always) return true;
//     if (item.roles && !item.roles.includes(role)) return false;
//     if (isFullAccess) return true;
//     if (item.required) return !!has(item.required);
//     if (item.anyOf) return item.anyOf.some((k) => has(k));
//     return true;
//   };

//   const sectionAllowed = (section) => {
//     if (!section.roles) return true;
//     if (section.roles.includes(role)) return true;
//     if (isEmployeeView && section.roles.includes("employee") && isFullAccess) return true;
//     return false;
//   };

//   const visibleSections = useMemo(() => {
//     return SECTIONS
//       .filter(sectionAllowed)
//       .map((s) => ({
//         ...s,
//         items: s.items.filter((item) => {
//           if (item.roles && !item.roles.includes(role)) {
//             if (!(isEmployeeView && isFullAccess && item.roles.includes("employee"))) return false;
//           }
//           return allowed(item);
//         }),
//       }))
//       .filter((s) => s.items.length > 0);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [role, isFullAccess, isEmployeeView, activeView]);

//   const flatOptions = useMemo(
//     () => visibleSections.flatMap((s) => s.items),
//     [visibleSections]
//   );

//   const renderContent = () => {
//     if (!activeTab) return null;

//     if (activeTab === "Home") {
//       return <HomeDashboard onNavigate={setActiveTab} visibleSections={visibleSections} />;
//     }

//     const hrOrAdmin = ["hr", "hr_admin", "admin", "company_admin", "super_admin"].includes(role);
//     const adminOnly = ["admin", "company_admin", "super_admin"].includes(role);
//     const employee = role === "employee" || (isFullAccess && activeView === "employee");

//     if (employee) {
//       switch (activeTab) {
//         case "Dashboard": return <EmployeDashboard />;
//         case "My Profile": return <Profile />;
//         case "Apply Leave": return <ApplyLeave />;
//         case "Attendance": return <EmployeeAttendance />;
//         case "Activities": return <EmployeeActivities />;
//         case "Holidays": return <EmployeHoliday />;
//         case "Events": return <EmployeeEvent />;
//         case "Rules": return <EmployeeRules />;
//         case "Projects": return <EmployeeProjectList />;
//         case "Posts": return <EmployeePosts />;
//         case "Tickets": return <EmployeeTickets />;
//         case "Payslips": return <EmployeePayslips />;
//         case "Salary Structure": return <SalaryStructure />;
//         case "Declaration": return <Declaration />;
//         case "Bank Account": return <BankAccount />;
//         case "Chat": return <EmployeeChat />;
//         case "Inbox": return <EmployeeInbox />;
//         default: break;
//       }
//     }

//     if (hrOrAdmin) {
//       switch (activeTab) {
//         case "Hr Dashboard": return <HrDashboard />;
//         case "Holiday": return <HolidayTab />;
//         case "Events": return <Events />;
//         case "Activities": return <Activities />;
//         case "Posts": return <PostsFeed />;
//         case "HR Social": return <HrSocial />;
//         case "All Employees": return <AllEmployee />;
//         case "Leaves": return <Leaves />;
//         case "Emp Attendance": return <Attendance />;
//         case "Compensation": return <Compensation />;
//         case "IT Declarations": return <ITDeclarations />;
//         case "Department": return <Department />;
//         case "Organization": return <OrgManagement />;
//         case "Emp password Request": return <EmployeePasswordReq />;
//         case "Onboarding": return <OnBoarding />;
//         case "Job Openings": return <JobOpenings />;
//         case "Applications": return <Applications />;
//         case "Automation": return <AutomationSettings />;
//         case "Payroll DashBoard": return <PayrollDashboard />;
//         case "Run Payroll": return <RunPayRoll />;
//         case "Payroll Summary": return <PayrollSummary />;
//         case "Payroll Settings": return <PayrollSettings />;
//         case "Payslips": return <PaySlip />;
//         case "Settlements": return <Settlement />;
//         case "Payroll Forms": return <PayrollForms />;
//         case "Report Invoice": return <ReportInvoice />;
//         case "Report Expenses": return <ReportExpenses />;
//         case "Account Payment": return <AccountPayments />;
//         case "Account Expenses": return <AccountExpenses />;
//         case "Account Invoice": return <AccountInvoice />;
//         case "Project Dashboard": return <ProjectDashboard />;
//         case "Projects": return <ProjectList setActiveTab={setActiveTab} />;
//         case "Add Project": return <AddProject />;
//         case "Clients": return <UserList />;
//         case "Teams": return <Teams />;
//         case "Project Tickets": return <Tickets />;
//         case "Chat": return <Chat />;
//         case "Inbox": return <Inbox />;
//         default: break;
//       }
//     }

//     if (adminOnly || role === "hr_admin") {
//       switch (activeTab) {
//         case "Company Information": return <CompanyInformation />;
//         case "Company Settings": return <CompanySettingsNavigation />;
//         case "Account Details": return <AccountDetails />;
//         case "Roles": return <Roles />;
//         case "User Management": return <AdminUsers />;
//         case "Ticket Management": return <TicketManagement />;
//         case "Support": return <Support />;
//         case "Register User": return <Register />;
//         default: break;
//       }
//     }

//     return (
//       <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-10 text-center">
//         <p className="text-sm font-semibold text-slate-600">
//           "{activeTab}" is not available for your role.
//         </p>
//         <p className="mt-1 text-xs text-slate-400">
//           Pick a module from the sidebar.
//         </p>
//       </div>
//     );
//   };

//   const displayName = useMemo(() => {
//     if (!user) return "User";
//     const fromParts = `${user.firstName || ""} ${user.lastName || ""}`.trim();
//     return fromParts || user.name || user.email?.split("@")[0] || "User";
//   }, [user]);

//   const displayRole = useMemo(() => {
//     const r = user?.designation || user?.role || "Member";
//     const s = String(r).replace(/_/g, " ");
//     return s.charAt(0).toUpperCase() + s.slice(1);
//   }, [user]);

//   return (
//     <div className="relative min-h-screen">
//       <div
//         className="fixed inset-0 pointer-events-none transition-all duration-500"
//         style={{
//           top: "64px",
//           left: isSidebarCollapsed ? "72px" : "260px",
//           background: "var(--weather-bg, #f8fafc)",
//           zIndex: 0,
//         }}
//       />

//       <NavBar
//         onIconClick={handleItemClick}
//         options={flatOptions}
//         isSidebarCollapsed={isSidebarCollapsed}
//       />

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
//         }`}
//         style={{
//           background: "var(--glass-bg)",
//           borderColor: "var(--glass-border)",
//           color: "var(--glass-text)",
//         }}
//       >
//         {/* Sidebar Header with Logo */}
//         <div className="flex items-center justify-between px-4 h-16 shrink-0 border-b border-white/20">
//           {!isSidebarCollapsed ? (
//             <div className="flex items-center gap-2">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img
//                   src={logoImg}
//                   className="h-[60px] w-[100px] rounded-lg object-contain shrink-0"
//                   onError={() => setLogoError(true)}
//                   alt="Logo"
//                 />
//               )}
//             </div>
//           ) : (
//             <div className="mx-auto">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img
//                   src={logoImg}
//                   alt="Logo"
//                   className="h-8 w-8 rounded-lg object-contain shrink-0"
//                   onError={() => setLogoError(true)}
//                 />
//               )}
//             </div>
//           )}

//           {/* Toggle Button */}
//           <button
//             onClick={toggleSidebar}
//             className="hidden md:flex w-8 h-8 rounded-lg items-center justify-center hover:bg-slate-100/50"
//             style={{ color: "var(--glass-text)" }}
//           >
//             <IoMdMenu size={20} />
//           </button>
//           <button
//             onClick={toggleSidebar}
//             className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center"
//             style={{ color: "var(--glass-text)" }}
//           >
//             <IoMdMenu size={20} />
//           </button>
//         </div>

//         {/* Profile card */}
//         {!isSidebarCollapsed ? (
//           <div
//             className="mx-4 mt-4 mb-2 p-3 rounded-2xl border shrink-0"
//             style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="relative shrink-0">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-10 h-10 cursor-pointer border-2 object-cover"
//                   style={{ borderColor: "var(--glass-border)" }}
//                   alt="Profile"
//                   onClick={() => document.getElementById("fileInput")?.click()}
//                 />
//                 <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2" style={{ borderColor: "var(--glass-bg)" }} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold truncate" style={{ color: "var(--glass-text)" }}>
//                   {displayName}
//                 </p>
//                 <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
//                   {displayRole}
//                 </p>
//               </div>
//               <ThemeToggle />
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mt-4 mb-2 shrink-0 flex flex-col items-center gap-2">
//             <img
//               src={profileImage}
//               className="rounded-full w-9 h-9 cursor-pointer border-2 object-cover"
//               style={{ borderColor: "var(--glass-border)" }}
//               alt="Profile"
//               onClick={() => document.getElementById("fileInput")?.click()}
//             />
//             <ThemeToggle />
//           </div>
//         )}

//         {/* Menu */}
//         <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
//           {visibleSections.map((section) => (
//             <div key={section.label}>
//               {isSidebarCollapsed ? (
//                 <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               ) : (
//                 <div
//                   className="mt-4 mb-2 px-5 text-[10px] font-bold uppercase tracking-[0.12em]"
//                   style={{ color: "var(--glass-text-muted)" }}
//                 >
//                   {section.label}
//                 </div>
//               )}
//               <ul>
//                 {section.items.map((item) => {
//                   const isActive = activeTab === item.title;
//                   return (
//                     <li
//                       key={item.title}
//                       onClick={() => handleItemClick(item.title)}
//                       onMouseOver={(e) => handleMouseOver(e, item.title)}
//                       onMouseOut={handleMouseOut}
//                       className={`mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl transition-all py-2.5 border ${
//                         isSidebarCollapsed ? "px-0 justify-center" : "pl-3 pr-2"
//                       }`}
//                       style={{
//                         background: isActive ? "var(--glass-active)" : "transparent",
//                         borderColor: isActive ? "rgba(var(--primary-rgb), 0.3)" : "transparent",
//                         color: isActive ? "var(--primary)" : "var(--glass-text)",
//                       }}
//                     >
//                       <span className="shrink-0 text-[15px]" style={{ color: isActive ? "var(--primary)" : "var(--glass-text-muted)" }}>
//                         {item.icon}
//                       </span>
//                       {!isSidebarCollapsed && (
//                         <span className="flex-1 truncate text-[13.5px] font-medium">{item.title}</span>
//                       )}
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>
//           ))}

//           {!isSidebarCollapsed && (
//             <>
//               <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               <li
//                 onClick={handleLogout}
//                 className="mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl py-2.5 pl-3 pr-2 text-rose-500 hover:bg-rose-50/10"
//               >
//                 <FaSignOutAlt size={15} />
//                 <span className="text-[13.5px] font-medium">Logout</span>
//               </li>
//             </>
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Content area */}
//       <div
//         className={`relative min-h-screen pt-16 transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"
//         }`}
//         style={{ zIndex: 1, color: "var(--glass-text)" }}
//       >
//         <div className="max-w-[1600px] mx-auto p-4 sm:p-6">{renderContent()}</div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
//           style={{ top: tooltip.position.y, left: tooltip.position.x }}
//         >
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;






// // src/components/SideBar.jsx
// /* eslint-disable react/prop-types */
// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import {
//   FaHome, FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaFileAlt, FaLock, FaUsers, FaUserFriends,
//   FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
//   FaEnvelopeOpenText, FaShieldAlt, FaClock, FaPlaneDeparture,
//   FaRegCalendarAlt, FaHourglassHalf, FaMoneyBillWave, FaReceipt,
//   FaHandHoldingUsd, FaUserGraduate, FaUserPlus, FaProjectDiagram,
//   FaInbox, FaComments, FaTicketAlt, FaGavel, FaSignOutAlt,
//   FaUser, FaCog, FaInfoCircle, FaSitemap,
// } from "react-icons/fa";
// import { MdSpaceDashboard, MdManageAccounts, MdOutlinePayment, MdOutlineSocialDistance, MdAdminPanelSettings } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { HiOutlineDocumentReport } from "react-icons/hi";
// import { GiPayMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { PiHandDepositFill } from "react-icons/pi";
// import { ImProfile } from "react-icons/im";

// import profile from "../assets/hr/employee/profile/profile.jpg";
// import logoImg from "../assets/logo/RubicHR-logo.png";
// import NavBar from "./NavBar";
// import HomeDashboard from "./HomeDashboard";
// import ThemeToggle from "./common/ThemeToggle";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import AuthService from "../services/authService";

// // ── Auth modules ──────────────────────────────────────────
// import Register from "./hr/authentication/register/Register";

// // ── HR modules ────────────────────────────────────────────
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import Events from "../components/hr/events/Events";
// import Activities from "../components/hr/activities/Activities";
// import PostsFeed from "./hr/posts/PostsFeed";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// // import Department from "./hr/hr_management/department/DepartmentList";
// import OrgManagement from "./hr/hr_management/org/OrgManagement";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";

// // ── Project modules ──────────────────────────────────────
// import ProjectDashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import UserList from "../components/hr/user/UserList";
// import Teams from "./project/teams/Teams";
// import Tickets from "./project/tickets/Tickets";
// import Chat from "./project/chat/Chat";
// import Inbox from "./project/inbox/Inbox";

// // ── Employee modules ──────────────────────────────────────
// import EmployeDashboard from "../employee/options/employe_dashboard/EmployeDashboard";
// import Profile from "../employee/options/profile/Profile";
// import CompanyInfo from "../employee/company_info/CompanyInfo"; // ✅ new
// import ApplyLeave from "../employee/options/applyLeave/ApplyLeave";
// import EmployeePayslips from "../employee/options/payslips/Main";
// import SalaryStructure from "../employee/options/payslips/SalaryStructure";
// import Declaration from "../employee/options/payslips/Declaration";
// import BankAccount from "../employee/options/payslips/BankAccount";
// import EmployeeAttendance from "../employee/options/attendance/Attendance";
// import EmployeeActivities from "../employee/options/employeActivites/EmployeeActivities";
// import EmployeHoliday from "../employee/options/employe_holiday/EmployeHoliday";
// import EmployeeEvent from "../employee/options/events/Events";
// import EmployeeChat from "../employee/options/chat/Chat";
// import EmployeePosts from "../employee/options/postfeed/PostsFeed";
// import EmployeeRules from "../employee/options/rules/Rules";
// import EmployeeProjectList from "../employee/options/projectList/ProjectList";
// import EmployeeTickets from "../employee/options/tickets/Tickets";
// import EmployeeInbox from "../employee/options/employe_inbox/EmployeInbox";

// // ── Admin modules ─────────────────────────────────────────
// import CompanyInformation from "../admin/options/company_info/CompanyInformation";
// import CompanySettingsNavigation from "../admin/options/company_settings/CompanySettingsNavigation";
// import AdminUsers from "../admin/options/users/User";
// import Roles from "../admin/options/roles/Roles";
// import AccountDetails from "../admin/options/accountdetailes/AccountDetails";
// import Support from "../admin/options/support/Support";
// import TicketManagement from "../admin/options/tickets/Tickets";
// import Assets from "../admin/options/tickets/Assets";
// import AdminChat from "../admin/options/chat/Chat";
// import AdminPayrollDashboard from "../admin/options/pay_roll/payroll_dashboard/payrolldashboard";
// import AdminRunPayroll from "../admin/options/pay_roll/runPayRoll/RunPayroll";
// import AdminPayrollSummary from "../admin/options/pay_roll/payrollSummary/PayrollSummary";
// import AdminPayrollSettings from "../admin/options/pay_roll/payroll_setting/PayrollSettings";
// import AdminPaySlips from "../admin/options/pay_roll/paySlips/PaySlips";
// import AdminSettlement from "../admin/options/pay_roll/settlement/Settlements";
// import { authAPI } from "../services/api";

// const ACTIVE_TAB_KEY = "ACTIVE_TAB";

// const roleOf = (user) =>
//   String(user?.role || "").toLowerCase().replace(/\s+/g, "_");

// const FULL_ACCESS_ROLES_LOCAL = new Set(["super_admin", "company_admin", "admin"]);

// const LOGO_FALLBACK_TEXT = "HR";

// // ─────────────────────────────────────────────────────────────
// // Module registry
// // ─────────────────────────────────────────────────────────────
// const SECTIONS = [
//   {
//     label: "Overview",
//     items: [
//       { title: "Home", icon: <FaHome />, always: true },
//       { title: "Dashboard", icon: <MdSpaceDashboard />, roles: ["employee"] },
//       { title: "Hr Dashboard", icon: <FaTachometerAlt />, roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"] },
//       { title: "Inbox", icon: <FaInbox />, always: true },
//       { title: "Chat", icon: <FaComments />, always: true },
//     ],
//   },
//   {
//     label: "My Workspace",
//     roles: ["employee"],
//     items: [
//       { title: "My Profile", icon: <ImProfile />, always: true },
//       { title: "Company Info", icon: <FaInfoCircle />, always: true },
//       // ✅ FIX: Apply Leave is a core employee feature — do not permission-gate it.
//       //    The whole "My Workspace" section is already restricted to employee roles,
//       //    so `always: true` here simply means "every employee sees it".
//       { title: "Apply Leave", icon: <FaCalendarCheck />, always: true },
//       { title: "Attendance", icon: <FaClipboardList />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Holidays", icon: <FaCalendarAlt />, always: true },
//       { title: "Events", icon: <BsCalendarEvent />, always: true },
//       { title: "Rules", icon: <FaGavel />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "Tickets", icon: <FaTicketAlt />, always: true },
//       { title: "Organization", icon: <FaSitemap />, always: true },
//     ],
//   },
//   {
//     label: "My Payroll",
//     roles: ["employee"],
//     items: [
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
//       { title: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
//       { title: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
//       { title: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
//     ],
//   },
//   {
//     label: "Core HR",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Onboarding", icon: <FaUserGraduate />, required: "employees.onboarding" },
//       { title: "All Employees", icon: <FaUsers />, required: "employees.list" },
//       { title: "Compensation", icon: <FaMoneyBillWave />, required: "employees.compensation" },
//       { title: "IT Declarations", icon: <FaShieldAlt />, required: "employees.it_declarations" },
//       { title: "Leaves", icon: <FaEnvelopeOpenText />, anyOf: ["hr.my_requests", "hr.company_requests"] },
//       { title: "Emp Attendance", icon: <FaClock />, required: "attendance.report" },
//       // { title: "Department", icon: <FaBuilding />, required: "employees.list" },
//       { title: "Organization", icon: <FaSitemap />, required: "employees.list" },
//       { title: "Emp password Request", icon: <FaLock />, required: "admin.users" },
//     ],
//   },
//   {
//     label: "Hiring",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Job Openings", icon: <FaUserPlus />, required: "employees.onboarding" },
//       { title: "Applications", icon: <FaClipboardList />, required: "employees.list" },
//       { title: "Automation", icon: <FaCog />, required: "employees.broadcast_notification" },
//     ],
//   },
//   {
//     label: "Payroll",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Payroll DashBoard", icon: <TbMoneybag />, anyOf: ["payroll.create", "payroll.summary"] },
//       { title: "Run Payroll", icon: <GiPayMoney />, required: "payroll.create" },
//       { title: "Payroll Summary", icon: <HiOutlineDocumentReport />, required: "payroll.summary" },
//       { title: "Payroll Settings", icon: <MdAdminPanelSettings />, required: "payroll.settings" },
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, required: "payroll.payslips" },
//       { title: "Settlements", icon: <FaMoneyBillTransfer />, required: "payroll.settlements" },
//       { title: "Payroll Forms", icon: <FaFileAlt />, required: "payroll.forms" },
//     ],
//   },
//   {
//     label: "Reports & Accounts",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Report Invoice", icon: <FaFileAlt />, required: "payroll.cash_report" },
//       { title: "Report Expenses", icon: <FaFileAlt />, required: "payroll.deductions_report" },
//       { title: "Account Payment", icon: <FaMoneyCheckAlt />, required: "payroll.cash_report" },
//       { title: "Account Expenses", icon: <FaMoneyCheckAlt />, required: "payroll.allowances_report" },
//       { title: "Account Invoice", icon: <FaMoneyCheckAlt />, required: "payroll.settlements" },
//     ],
//   },
//   {
//     label: "Projects",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Project Dashboard", icon: <FaTachometerAlt />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Project Grid", icon: <FaProjectDiagram />, always: true },
//       { title: "Project Detail", icon: <FaProjectDiagram />, always: true },
//       { title: "Add Project", icon: <FaProjectDiagram />, always: true },
//       { title: "Clients", icon: <FaUserFriends />, always: true },
//       { title: "Teams", icon: <FaUsers />, always: true },
//       { title: "Project Tickets", icon: <FaClipboardList />, always: true },
//     ],
//   },
//   {
//     label: "Social",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "HR Social", icon: <MdOutlineSocialDistance />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Events", icon: <FaCalendarCheck />, always: true },
//       { title: "Holiday", icon: <FaCalendarAlt />, always: true },
//     ],
//   },
//   {
//     label: "Administration",
//     roles: ["admin", "company_admin", "super_admin", "hr_admin"],
//     items: [
//       { title: "Company Information", icon: <FaInfoCircle />, always: true },
//       { title: "Company Settings", icon: <FaCog />, always: true },
//       { title: "Account Details", icon: <MdManageAccounts />, always: true },
//       { title: "Roles", icon: <FaUserFriends />, always: true },
//       { title: "User Management", icon: <FaUserCircle />, always: true },
//       { title: "Register User", icon: <FaUserPlus />, always: true },
//     ],
//   },
//   {
//     label: "Support",
//     roles: ["admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Ticket Management", icon: <FaTicketAlt />, always: true },
//       { title: "Assets", icon: <FaTicketAlt />, always: true },
//       { title: "Support", icon: <FaInbox />, always: true },
//     ],
//   },
// ];

// const SideBar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const auth = useSelector((s) => s.auth);
//   const { has, activeView, setView } = usePermissionsContext();

//   const [activeTab, setActiveTab] = useState(() => {
//     try {
//       return (
//         localStorage.getItem(ACTIVE_TAB_KEY) ||
//         localStorage.getItem("HR_ACTIVE_TAB") ||
//         localStorage.getItem("EMPLOYEE_ACTIVE_TAB") ||
//         localStorage.getItem("ADMIN_ACTIVE_TAB") ||
//         "Home"
//       );
//     } catch {
//       return "Home";
//     }
//   });
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });
//   const [profileImage, setProfileImage] = useState(profile);
//   const [logoError, setLogoError] = useState(false);
//   const [uploadingImage, setUploadingImage] = useState(false);
//   const fileInputRef = useRef(null);

//   const user = auth?.user || {};
//   const role = roleOf(user);
//   const roleReady = Boolean(role);

//   const isFullAccess = useMemo(() => FULL_ACCESS_ROLES_LOCAL.has(role), [role]);

//   const isEmployeeView = activeView === "employee" || role === "employee";

//   useEffect(() => {
//     if (localStorage.getItem("token") || localStorage.getItem("employeeJwt")) {
//       dispatch(getUser());
//     }
//   }, [dispatch]);

//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       try {
//         const response = await authAPI.getProfile();
//         const userData = response?.data?.data || response?.data?.user || response?.data;
//         const image = userData?.profile_image || userData?.profileImage;
//         if (mounted && image) setProfileImage(image);
//       } catch (err) {
//         console.error("Profile image loading failed:", err?.response?.data || err);
//       }
//     })();
//     return () => { mounted = false; };
//   }, []);

//   useEffect(() => {
//     try { localStorage.setItem(ACTIVE_TAB_KEY, activeTab); } catch { /* ignore */ }
//   }, [activeTab]);

//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
//     onResize();
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed((s) => !s);
//   };

//   const handleMouseOver = (e, title) => {
//     if (isSidebarCollapsed) {
//       const rect = e.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const handleLogout = async () => {
//     try { await AuthService.logout(); } catch { /* ignore */ }
//     try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("employeeJwt");
//     localStorage.removeItem("view_mode");
//     localStorage.removeItem(ACTIVE_TAB_KEY);
//     navigate("/login");
//   };

//   const handleItemClick = (title) => {
//     if (title === "Logout") return handleLogout();
//     setActiveTab(title);
//   };

//   const handleImageUpload = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
//       alert("Please select JPG, PNG or WEBP image.");
//       e.target.value = "";
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image size must be less than 5 MB.");
//       e.target.value = "";
//       return;
//     }

//     setUploadingImage(true);
//     try {
//       const formData = new FormData();
//       formData.append("profile_image", file);
//       const response = await authAPI.uploadProfileImage(formData);
//       const userData = response?.data?.data || response?.data?.user || response?.data;
//       const image = userData?.profile_image || userData?.profileImage;
//       if (!image) throw new Error("Profile image was not returned by the server.");
//       setProfileImage(image);
//       await dispatch(getUser());
//       alert("Profile image updated successfully!");
//     } catch (error) {
//       console.error("Profile image upload failed:", error.response?.data || error);
//       alert(
//         error.response?.data?.detail?.[0]?.msg ||
//         error.response?.data?.detail ||
//         error.message ||
//         "Failed to update profile image."
//       );
//     } finally {
//       setUploadingImage(false);
//       e.target.value = "";
//     }
//   };

//   const allowed = (item) => {
//     if (item.always) return true;
//     if (item.roles && !item.roles.includes(role)) return false;
//     if (isFullAccess) return true;
//     if (item.required) return !!has(item.required);
//     if (item.anyOf) return item.anyOf.some((k) => has(k));
//     return true;
//   };

//   const sectionAllowed = (section) => {
//     if (!section.roles) return true;
//     if (section.roles.includes(role)) return true;
//     if (isFullAccess && activeView === "employee" && section.roles.includes("employee")) {
//       return true;
//     }
//     return false;
//   };

//   const visibleSections = useMemo(() => {
//     if (!roleReady) return [];
//     return SECTIONS
//       .filter(sectionAllowed)
//       .map((s) => ({
//         ...s,
//         items: s.items.filter((item) => {
//           if (item.roles && !item.roles.includes(role)) {
//             if (!(isFullAccess && activeView === "employee" && item.roles.includes("employee"))) {
//               return false;
//             }
//           }
//           return allowed(item);
//         }),
//       }))
//       .filter((s) => s.items.length > 0);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [role, roleReady, isFullAccess, activeView]);

//   const flatOptions = useMemo(
//     () => visibleSections.flatMap((s) => s.items),
//     [visibleSections]
//   );

//   const renderContent = () => {
//     if (!roleReady) {
//       return (
//         <div className="flex items-center justify-center py-16">
//           <div className="w-8 h-8 border-2 border-slate-300 border-t-[var(--primary)] rounded-full animate-spin" />
//         </div>
//       );
//     }
//     if (!activeTab) return null;

//     if (activeTab === "Home") {
//       return <HomeDashboard onNavigate={setActiveTab} visibleSections={visibleSections} />;
//     }

//     const hrOrAdmin = ["hr", "hr_admin", "admin", "company_admin", "super_admin"].includes(role);
//     const adminOnly = ["admin", "company_admin", "super_admin"].includes(role);
//     const employee = role === "employee" || (isFullAccess && activeView === "employee");

//     if (employee) {
//       switch (activeTab) {
//         case "Dashboard": return <EmployeDashboard />;
//         case "My Profile": return <Profile />;
//         case "Company Info": return <CompanyInfo />;
//         case "Apply Leave": return <ApplyLeave />;
//         case "Attendance": return <EmployeeAttendance />;
//         case "Activities": return <EmployeeActivities />;
//         case "Holidays": return <EmployeHoliday />;
//         case "Events": return <EmployeeEvent />;
//         case "Rules": return <EmployeeRules />;
//         case "Projects": return <EmployeeProjectList />;
//         case "Posts": return <EmployeePosts />;
//         case "Tickets": return <EmployeeTickets />;
//         case "Payslips": return <EmployeePayslips />;
//         case "Salary Structure": return <SalaryStructure />;
//         case "Declaration": return <Declaration />;
//         case "Bank Account": return <BankAccount />;
//         case "Chat": return <EmployeeChat />;
//         case "Inbox": return <EmployeeInbox />;
//         case "Organization": return <OrgManagement readOnly />;
//         default: break;
//       }
//     }

//     if (hrOrAdmin) {
//       switch (activeTab) {
//         case "Hr Dashboard": return <HrDashboard />;
//         case "Holiday": return <HolidayTab />;
//         case "Events": return <Events />;
//         case "Activities": return <Activities />;
//         case "Posts": return <PostsFeed />;
//         case "HR Social": return <HrSocial />;
//         case "All Employees": return <AllEmployee />;
//         case "Leaves": return <Leaves />;
//         case "Emp Attendance": return <Attendance />;
//         case "Compensation": return <Compensation />;
//         case "IT Declarations": return <ITDeclarations />;
//         case "Department": return <Department />;
//         case "Organization": return <OrgManagement />;
//         case "Emp password Request": return <EmployeePasswordReq />;
//         case "Onboarding": return <OnBoarding />;
//         case "Job Openings": return <JobOpenings />;
//         case "Applications": return <Applications />;
//         case "Automation": return <AutomationSettings />;
//         case "Payroll DashBoard": return <PayrollDashboard />;
//         case "Run Payroll": return <RunPayRoll />;
//         case "Payroll Summary": return <PayrollSummary />;
//         case "Payroll Settings": return <PayrollSettings />;
//         case "Payslips": return <PaySlip />;
//         case "Settlements": return <Settlement />;
//         case "Payroll Forms": return <PayrollForms />;
//         case "Report Invoice": return <ReportInvoice />;
//         case "Report Expenses": return <ReportExpenses />;
//         case "Account Payment": return <AccountPayments />;
//         case "Account Expenses": return <AccountExpenses />;
//         case "Account Invoice": return <AccountInvoice />;
//         case "Project Dashboard": return <ProjectDashboard />;
//         case "Projects": return <ProjectList setActiveTab={setActiveTab} />;
//         case "Project Grid": return <ProjectGrid setActiveTab={setActiveTab} />;
//         case "Project Detail": return <ProjectDetails setActiveTab={setActiveTab} />;
//         case "Add Project": return <AddProject />;
//         case "Clients": return <UserList />;
//         case "Teams": return <Teams />;
//         case "Project Tickets": return <Tickets />;
//         case "Assets": return <Assets />;
//         case "Chat": return <Chat />;
//         case "Inbox": return <Inbox />;
//         default: break;
//       }
//     }

//     if (adminOnly || role === "hr_admin") {
//       switch (activeTab) {
//         case "Company Information": return <CompanyInformation />;
//         case "Company Settings": return <CompanySettingsNavigation />;
//         case "Account Details": return <AccountDetails />;
//         case "Roles": return <Roles />;
//         case "User Management": return <AdminUsers />;
//         case "Ticket Management": return <TicketManagement />;
//         case "Support": return <Support />;
//         case "Register User": return <Register />;
//         default: break;
//       }
//     }

//     return (
//       <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-10 text-center">
//         <p className="text-sm font-semibold text-slate-600">
//           "{activeTab}" is not available for your role.
//         </p>
//         <p className="mt-1 text-xs text-slate-400">
//           Pick a module from the sidebar.
//         </p>
//       </div>
//     );
//   };

//   const displayName = useMemo(() => {
//     if (!user) return "User";
//     const fromParts = `${user.firstName || ""} ${user.lastName || ""}`.trim();
//     return fromParts || user.name || user.email?.split("@")[0] || "User";
//   }, [user]);

//   const displayRole = useMemo(() => {
//     const r = user?.designation || user?.role || "Member";
//     const s = String(r).replace(/_/g, " ");
//     return s.charAt(0).toUpperCase() + s.slice(1);
//   }, [user]);

//   return (
//     <div className="relative min-h-screen">
//       <div
//         className="fixed inset-0 pointer-events-none transition-all duration-500"
//         style={{
//           top: "64px",
//           left: isSidebarCollapsed ? "72px" : "260px",
//           background: "var(--weather-bg, #f8fafc)",
//           zIndex: 0,
//         }}
//       />

//       <NavBar
//         onIconClick={handleItemClick}
//         options={flatOptions}
//         isSidebarCollapsed={isSidebarCollapsed}
//       />

//       <div
//         className={`fixed top-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
//         }`}
//         style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//       >
//         <div className="flex items-center justify-between px-4 h-16 shrink-0 border-b border-white/20">
//           {!isSidebarCollapsed ? (
//             <div className="flex items-center gap-2">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img src={logoImg} className="h-[60px] w-[100px] rounded-lg object-contain shrink-0" onError={() => setLogoError(true)} alt="Logo" />
//               )}
//             </div>
//           ) : (
//             <div className="mx-auto">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img src={logoImg} alt="Logo" className="h-8 w-8 rounded-lg object-contain shrink-0" onError={() => setLogoError(true)} />
//               )}
//             </div>
//           )}
//           <button onClick={toggleSidebar} className="hidden md:flex w-8 h-8 rounded-lg items-center justify-center hover:bg-slate-100/50" style={{ color: "var(--glass-text)" }}>
//             <IoMdMenu size={20} />
//           </button>
//           <button onClick={toggleSidebar} className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center" style={{ color: "var(--glass-text)" }}>
//             <IoMdMenu size={20} />
//           </button>
//         </div>

//         {!isSidebarCollapsed ? (
//           <div className="mx-4 mt-4 mb-2 p-3 rounded-2xl border shrink-0" style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center gap-3">
//               <div className="relative shrink-0">
//                 <button type="button" disabled={uploadingImage} onClick={() => fileInputRef.current?.click()} className="relative rounded-full overflow-hidden" title="Change profile image">
//                   <img src={profileImage} alt="Profile" className="rounded-full w-10 h-10 border-2 object-cover" style={{ borderColor: "var(--glass-border)" }} onError={(e) => { e.currentTarget.src = profile; }} />
//                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
//                     {uploadingImage ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaUser size={14} className="text-white" />}
//                   </div>
//                 </button>
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 pointer-events-none" style={{ borderColor: "var(--glass-bg)" }} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold truncate" style={{ color: "var(--glass-text)" }}>{displayName}</p>
//                 <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>{displayRole}</p>
//                 {uploadingImage && <p className="text-[10px] text-blue-500 mt-1">Uploading...</p>}
//               </div>
//               <ThemeToggle />
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mt-4 mb-2 shrink-0 flex flex-col items-center gap-2">
//             <button type="button" disabled={uploadingImage} onClick={() => fileInputRef.current?.click()} title="Change profile image" className="relative rounded-full overflow-hidden">
//               <img src={profileImage} alt="Profile" className="rounded-full w-9 h-9 border-2 object-cover" style={{ borderColor: "var(--glass-border)" }} onError={(e) => { e.currentTarget.src = profile; }} />
//               {uploadingImage && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /></div>}
//             </button>
//             <ThemeToggle />
//           </div>
//         )}

//         <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleImageUpload} />

//         <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
//           {visibleSections.map((section) => (
//             <div key={section.label}>
//               {isSidebarCollapsed ? (
//                 <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               ) : (
//                 <div className="mt-4 mb-2 px-5 text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "var(--glass-text-muted)" }}>
//                   {section.label}
//                 </div>
//               )}
//               <ul>
//                 {section.items.map((item) => {
//                   const isActive = activeTab === item.title;
//                   return (
//                     <li
//                       key={item.title}
//                       onClick={() => handleItemClick(item.title)}
//                       onMouseOver={(e) => handleMouseOver(e, item.title)}
//                       onMouseOut={handleMouseOut}
//                       className={`mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl transition-all py-2.5 border ${isSidebarCollapsed ? "px-0 justify-center" : "pl-3 pr-2"}`}
//                       style={{
//                         background: isActive ? "var(--glass-active)" : "transparent",
//                         borderColor: isActive ? "rgba(var(--primary-rgb), 0.3)" : "transparent",
//                         color: isActive ? "var(--primary)" : "var(--glass-text)",
//                       }}
//                     >
//                       <span className="shrink-0 text-[15px]" style={{ color: isActive ? "var(--primary)" : "var(--glass-text-muted)" }}>{item.icon}</span>
//                       {!isSidebarCollapsed && <span className="flex-1 truncate text-[13.5px] font-medium">{item.title}</span>}
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>
//           ))}

//           {!isSidebarCollapsed && (
//             <>
//               <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               <li onClick={handleLogout} className="mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl py-2.5 pl-3 pr-2 text-rose-500 hover:bg-rose-50/10">
//                 <FaSignOutAlt size={15} />
//                 <span className="text-[13.5px] font-medium">Logout</span>
//               </li>
//             </>
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       <div
//         className={`relative min-h-screen pt-16 transition-all duration-300 ${isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"}`}
//         style={{ zIndex: 1, color: "var(--glass-text)" }}
//       >
//         <div className="max-w-[1600px] mx-auto p-4 sm:p-6">{renderContent()}</div>
//       </div>

//       {tooltip.show && (
//         <div className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none" style={{ top: tooltip.position.y, left: tooltip.position.x }}>
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;





// // src/components/SideBar.jsx
// /* eslint-disable react/prop-types */
// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import {
//   FaHome, FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaMoneyCheckAlt, FaFileAlt, FaLock, FaUsers, FaUserFriends,
//   FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
//   FaEnvelopeOpenText, FaShieldAlt, FaClock, FaPlaneDeparture,
//   FaRegCalendarAlt, FaHourglassHalf, FaMoneyBillWave, FaReceipt,
//   FaHandHoldingUsd, FaUserGraduate, FaUserPlus, FaProjectDiagram,
//   FaInbox, FaComments, FaTicketAlt, FaGavel, FaSignOutAlt,
//   FaUser, FaCog, FaInfoCircle, FaSitemap,
//   FaExternalLinkAlt, // 👈 added
// } from "react-icons/fa";
// import { MdSpaceDashboard, MdManageAccounts, MdOutlinePayment, MdOutlineSocialDistance, MdAdminPanelSettings } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { HiOutlineDocumentReport } from "react-icons/hi";
// import { GiPayMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
// import { PiHandDepositFill } from "react-icons/pi";
// import { ImProfile } from "react-icons/im";

// import profile from "../assets/hr/employee/profile/profile.jpg";
// import logoImg from "../assets/logo/RubicHR-logo.png";
// import NavBar from "./NavBar";
// import HomeDashboard from "./HomeDashboard";
// import ThemeToggle from "./common/ThemeToggle";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import { getUser, logoutUser } from "../store/slices/authSlice";
// import AuthService from "../services/authService";

// // ── Auth modules ──────────────────────────────────────────
// import Register from "./hr/authentication/register/Register";

// // ── HR modules ────────────────────────────────────────────
// import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
// import HolidayTab from "../components/hr/holiday/HolidayList";
// import Events from "../components/hr/events/Events";
// import Activities from "../components/hr/activities/Activities";
// import PostsFeed from "./hr/posts/PostsFeed";
// import HrSocial from "../components/hr/hr_social/HrSocial";
// import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
// import Leaves from "../components/hr/hr_management/Leaves/Leaves";
// import Attendance from "./hr/hr_management/employeAttandance/Attendance";
// import Compensation from "./hr/hr_management/compensation/Compensation";
// import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
// // import Department from "./hr/hr_management/department/DepartmentList";
// import OrgManagement from "./hr/hr_management/org/OrgManagement";
// import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
// import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
// import JobOpenings from "./hr/hiring management/JobOpenings";
// import Applications from "./hr/hiring management/Applications";
// import AutomationSettings from "./hr/hiring management/AutomationSettings";
// import PayrollDashboard from "./hr/payroll/payroll_dashboard/PayrollDashboard";
// import RunPayRoll from "./hr/payroll/runPayRoll/RunPayroll";
// import PayrollSummary from "./hr/payroll/payrollSummary/PayrollSummary";
// import PayrollSettings from "./hr/payroll/payroll_setting/PayrollSettings";
// import PaySlip from "./hr/payroll/paySlips/PaySlips";
// import Settlement from "./hr/payroll/settlement/Settlement";
// import PayrollForms from "./hr/payroll/payroll_forms/PayrollForms";
// import ReportInvoice from "../components/hr/report/ReportInvoice";
// import ReportExpenses from "../components/hr/report/ReportExpenses";
// import AccountPayments from "../components/hr/account/AccountPayments";
// import AccountExpenses from "../components/hr/account/AccountExpenses";
// import AccountInvoice from "../components/hr/account/AccountInvoice";

// // ── Project modules ──────────────────────────────────────
// import ProjectDashboard from "../components/project/projectDashboard/Dashboard";
// import AddProject from "./project/projecttab/AddProject";
// import ProjectList from "./project/projecttab/ProjectList";
// import ProjectGrid from "./project/projecttab/ProjectGrid";
// import ProjectDetails from "./project/projecttab/ProjectDetail";
// import UserList from "../components/hr/user/UserList";
// import Teams from "./project/teams/Teams";
// import Tickets from "./project/tickets/Tickets";
// import Chat from "./project/chat/Chat";
// import Inbox from "./project/inbox/Inbox";

// // ── Employee modules ──────────────────────────────────────
// import EmployeDashboard from "../employee/options/employe_dashboard/EmployeDashboard";
// import Profile from "../employee/options/profile/Profile";
// import CompanyInfo from "../employee/company_info/CompanyInfo"; // ✅ new
// import ApplyLeave from "../employee/options/applyLeave/ApplyLeave";
// import EmployeePayslips from "../employee/options/payslips/Main";
// import SalaryStructure from "../employee/options/payslips/SalaryStructure";
// import Declaration from "../employee/options/payslips/Declaration";
// import BankAccount from "../employee/options/payslips/BankAccount";
// import EmployeeAttendance from "../employee/options/attendance/Attendance";
// import EmployeeActivities from "../employee/options/employeActivites/EmployeeActivities";
// import EmployeHoliday from "../employee/options/employe_holiday/EmployeHoliday";
// import EmployeeEvent from "../employee/options/events/Events";
// import EmployeeChat from "../employee/options/chat/Chat";
// import EmployeePosts from "../employee/options/postfeed/PostsFeed";
// import EmployeeRules from "../employee/options/rules/Rules";
// import EmployeeProjectList from "../employee/options/projectList/ProjectList";
// import EmployeeTickets from "../employee/options/tickets/Tickets";
// import EmployeeInbox from "../employee/options/employe_inbox/EmployeInbox";
// import Payslips from "../employee/options/payslips/Main";

// // ── Admin modules ─────────────────────────────────────────
// import CompanyInformation from "../admin/options/company_info/CompanyInformation";
// import CompanySettingsNavigation from "../admin/options/company_settings/CompanySettingsNavigation";
// import AdminUsers from "../admin/options/users/User";
// import Roles from "../admin/options/roles/Roles";
// import AccountDetails from "../admin/options/accountdetailes/AccountDetails";
// import Support from "../admin/options/support/Support";
// import TicketManagement from "../admin/options/tickets/Tickets";
// import Assets from "../admin/options/tickets/Assets";
// import AdminChat from "../admin/options/chat/Chat";
// import AdminPayrollDashboard from "../admin/options/pay_roll/payroll_dashboard/payrolldashboard";
// import AdminRunPayroll from "../admin/options/pay_roll/runPayRoll/RunPayroll";
// import AdminPayrollSummary from "../admin/options/pay_roll/payrollSummary/PayrollSummary";
// import AdminPayrollSettings from "../admin/options/pay_roll/payroll_setting/PayrollSettings";
// import AdminPaySlips from "../admin/options/pay_roll/paySlips/PaySlips";
// import AdminSettlement from "../admin/options/pay_roll/settlement/Settlements";
// import { authAPI } from "../services/api";

// const ACTIVE_TAB_KEY = "ACTIVE_TAB";

// const roleOf = (user) =>
//   String(user?.role || "").toLowerCase().replace(/\s+/g, "_");

// const FULL_ACCESS_ROLES_LOCAL = new Set(["super_admin", "company_admin", "admin", "hr_admin"]);

// const LOGO_FALLBACK_TEXT = "HR";

// // 🔗 Items that should open an external site instead of rendering a module
// const EXTERNAL_LINKS = {
//   Inbox: "https://exp.mail.mailbux.com/en/login",
// };

// // ─────────────────────────────────────────────────────────────
// // Module registry
// // ─────────────────────────────────────────────────────────────
// const SECTIONS = [
//   {
//     label: "Overview",
//     items: [
//       { title: "Home", icon: <FaHome />, always: true },
//       { title: "Dashboard", icon: <MdSpaceDashboard />, roles: ["employee"] },
//       { title: "Hr Dashboard", icon: <FaTachometerAlt />, roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"] },
//       { title: "Inbox", icon: <FaInbox />, always: true },
//       { title: "Chat", icon: <FaComments />, always: true },
//     ],
//   },
//   {
//     label: "My Workspace",
//     roles: ["employee"],
//     items: [
//       { title: "My Profile", icon: <ImProfile />, always: true },
//       { title: "Company Info", icon: <FaInfoCircle />, always: true },
//       // ✅ FIX: Apply Leave is a core employee feature — do not permission-gate it.
//       //    The whole "My Workspace" section is already restricted to employee roles,
//       //    so `always: true` here simply means "every employee sees it".
//       { title: "Apply Leave", icon: <FaCalendarCheck />, always: true },
//       { title: "Attendance", icon: <FaClipboardList />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Holidays", icon: <FaCalendarAlt />, always: true },
//       { title: "Events", icon: <BsCalendarEvent />, always: true },
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, always: true },
//       { title: "Rules", icon: <FaGavel />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "Tickets", icon: <FaTicketAlt />, always: true },
//       { title: "Organization", icon: <FaSitemap />, always: true },
//     ],
//   },
//   {
//     label: "My Payroll",
//     roles: ["employee"],
//     items: [
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
//       { title: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
//       { title: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
//       { title: "Bank Account", icon: <PiHandDepositFill />, anyOf: ["employees.compensation"] },
//     ],
//   },
//   {
//     label: "Core HR",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Onboarding", icon: <FaUserGraduate />, required: "employees.onboarding" },
//       { title: "All Employees", icon: <FaUsers />, required: "employees.list" },
//       { title: "Compensation", icon: <FaMoneyBillWave />, required: "employees.compensation" },
//       { title: "IT Declarations", icon: <FaShieldAlt />, required: "employees.it_declarations" },
//       { title: "Leaves", icon: <FaEnvelopeOpenText />, anyOf: ["hr.my_requests", "hr.company_requests"] },
//       { title: "Emp Attendance", icon: <FaClock />, required: "attendance.report" },
//       // { title: "Department", icon: <FaBuilding />, required: "employees.list" },
//       { title: "Organization", icon: <FaSitemap />, required: "employees.list" },
//       { title: "Emp password Request", icon: <FaLock />, required: "admin.users" },
//     ],
//   },
//   {
//     label: "Hiring",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Job Openings", icon: <FaUserPlus />, required: "employees.onboarding" },
//       { title: "Applications", icon: <FaClipboardList />, required: "employees.list" },
//       { title: "Automation", icon: <FaCog />, required: "employees.broadcast_notification" },
//     ],
//   },
//   {
//     label: "Payroll",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Payroll DashBoard", icon: <TbMoneybag />, anyOf: ["payroll.create", "payroll.summary"] },
//       { title: "Run Payroll", icon: <GiPayMoney />, required: "payroll.create" },
//       { title: "Payroll Summary", icon: <HiOutlineDocumentReport />, required: "payroll.summary" },
//       { title: "Payroll Settings", icon: <MdAdminPanelSettings />, required: "payroll.settings" },
//       { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, required: "payroll.payslips" },
//       { title: "Settlements", icon: <FaMoneyBillTransfer />, required: "payroll.settlements" },
//       { title: "Payroll Forms", icon: <FaFileAlt />, required: "payroll.forms" },
//     ],
//   },
//   {
//     label: "Reports & Accounts",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Report Invoice", icon: <FaFileAlt />, required: "payroll.cash_report" },
//       { title: "Report Expenses", icon: <FaFileAlt />, required: "payroll.deductions_report" },
//       { title: "Account Payment", icon: <FaMoneyCheckAlt />, required: "payroll.cash_report" },
//       { title: "Account Expenses", icon: <FaMoneyCheckAlt />, required: "payroll.allowances_report" },
//       { title: "Account Invoice", icon: <FaMoneyCheckAlt />, required: "payroll.settlements" },
//     ],
//   },
//   {
//     label: "Projects",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Project Dashboard", icon: <FaTachometerAlt />, always: true },
//       { title: "Projects", icon: <FaProjectDiagram />, always: true },
//       { title: "Project Grid", icon: <FaProjectDiagram />, always: true },
//       { title: "Project Detail", icon: <FaProjectDiagram />, always: true },
//       { title: "Add Project", icon: <FaProjectDiagram />, always: true },
//       { title: "Clients", icon: <FaUserFriends />, always: true },
//       { title: "Teams", icon: <FaUsers />, always: true },
//       { title: "Project Tickets", icon: <FaClipboardList />, always: true },
//     ],
//   },
//   {
//     label: "Social",
//     roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Posts", icon: <FaNewspaper />, always: true },
//       { title: "HR Social", icon: <MdOutlineSocialDistance />, always: true },
//       { title: "Activities", icon: <FaTasks />, always: true },
//       { title: "Events", icon: <FaCalendarCheck />, always: true },
//       { title: "Holiday", icon: <FaCalendarAlt />, always: true },
//     ],
//   },
//   {
//     label: "Administration",
//     roles: ["admin", "company_admin", "super_admin", "hr_admin"],
//     items: [
//       { title: "Company Information", icon: <FaInfoCircle />, always: true },
//       { title: "Company Settings", icon: <FaCog />, always: true },
//       { title: "Account Details", icon: <MdManageAccounts />, always: true },
//       { title: "Roles", icon: <FaUserFriends />, always: true },
//       { title: "User Management", icon: <FaUserCircle />, always: true },
//       { title: "Register User", icon: <FaUserPlus />, always: true },
//     ],
//   },
//   {
//     label: "Support",
//     roles: ["admin", "company_admin", "super_admin"],
//     items: [
//       { title: "Ticket Management", icon: <FaTicketAlt />, always: true },
//       { title: "Assets", icon: <FaTicketAlt />, always: true },
//       { title: "Support", icon: <FaInbox />, always: true },
//     ],
//   },
// ];

// const SideBar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const auth = useSelector((s) => s.auth);
//   const { has, activeView, setView } = usePermissionsContext();

//   const [activeTab, setActiveTab] = useState(() => {
//     try {
//       return (
//         localStorage.getItem(ACTIVE_TAB_KEY) ||
//         localStorage.getItem("HR_ACTIVE_TAB") ||
//         localStorage.getItem("EMPLOYEE_ACTIVE_TAB") ||
//         localStorage.getItem("ADMIN_ACTIVE_TAB") ||
//         "Home"
//       );
//     } catch {
//       return "Home";
//     }
//   });
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });
//   const [profileImage, setProfileImage] = useState(profile);
//   const [logoError, setLogoError] = useState(false);
//   const [uploadingImage, setUploadingImage] = useState(false);
//   const fileInputRef = useRef(null);

//   const user = auth?.user || {};
//   const role = roleOf(user);
//   const roleReady = Boolean(role);

//   const isFullAccess = useMemo(() => FULL_ACCESS_ROLES_LOCAL.has(role), [role]);

//   const isEmployeeView = activeView === "employee" || role === "employee";

//   useEffect(() => {
//     if (localStorage.getItem("token") || localStorage.getItem("employeeJwt")) {
//       dispatch(getUser());
//     }
//   }, [dispatch]);

//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       try {
//         const response = await authAPI.getProfile();
//         const userData = response?.data?.data || response?.data?.user || response?.data;
//         const image = userData?.profile_image || userData?.profileImage;
//         if (mounted && image) setProfileImage(image);
//       } catch (err) {
//         console.error("Profile image loading failed:", err?.response?.data || err);
//       }
//     })();
//     return () => { mounted = false; };
//   }, []);

//   useEffect(() => {
//     try { localStorage.setItem(ACTIVE_TAB_KEY, activeTab); } catch { /* ignore */ }
//   }, [activeTab]);

//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth < 768) setIsSidebarCollapsed(true); };
//     onResize();
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) setIsSidebarCollapsed((s) => !s);
//   };

//   const handleMouseOver = (e, title) => {
//     if (isSidebarCollapsed) {
//       const rect = e.currentTarget.getBoundingClientRect();
//       setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
//     }
//   };
//   const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

//   const handleLogout = async () => {
//     try { await AuthService.logout(); } catch { /* ignore */ }
//     try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("employeeJwt");
//     localStorage.removeItem("view_mode");
//     localStorage.removeItem(ACTIVE_TAB_KEY);
//     navigate("/login");
//   };

//   const handleItemClick = (title) => {
//     if (title === "Logout") return handleLogout();

//     // 🔗 External link (e.g. Inbox → mail login)
//     const externalUrl = EXTERNAL_LINKS[title];
//     if (externalUrl) {
//       window.open(externalUrl, "_blank", "noopener,noreferrer");
//       return;
//     }

//     setActiveTab(title);
//   };

//   const handleImageUpload = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
//       alert("Please select JPG, PNG or WEBP image.");
//       e.target.value = "";
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image size must be less than 5 MB.");
//       e.target.value = "";
//       return;
//     }

//     setUploadingImage(true);
//     try {
//       const formData = new FormData();
//       formData.append("profile_image", file);
//       const response = await authAPI.uploadProfileImage(formData);
//       const userData = response?.data?.data || response?.data?.user || response?.data;
//       const image = userData?.profile_image || userData?.profileImage;
//       if (!image) throw new Error("Profile image was not returned by the server.");
//       setProfileImage(image);
//       await dispatch(getUser());
//       alert("Profile image updated successfully!");
//     } catch (error) {
//       console.error("Profile image upload failed:", error.response?.data || error);
//       alert(
//         error.response?.data?.detail?.[0]?.msg ||
//         error.response?.data?.detail ||
//         error.message ||
//         "Failed to update profile image."
//       );
//     } finally {
//       setUploadingImage(false);
//       e.target.value = "";
//     }
//   };

//   const allowed = (item) => {
//     if (item.always) return true;
//     if (item.roles && !item.roles.includes(role)) return false;
//     if (isFullAccess) return true;
//     if (item.required) return !!has(item.required);
//     if (item.anyOf) return item.anyOf.some((k) => has(k));
//     return true;
//   };

//   const sectionAllowed = (section) => {
//     if (!section.roles) return true;
//     if (section.roles.includes(role)) return true;
//     if (isFullAccess && activeView === "employee" && section.roles.includes("employee")) {
//       return true;
//     }
//     return false;
//   };

//   const visibleSections = useMemo(() => {
//     if (!roleReady) return [];
//     return SECTIONS
//       .filter(sectionAllowed)
//       .map((s) => ({
//         ...s,
//         items: s.items.filter((item) => {
//           if (item.roles && !item.roles.includes(role)) {
//             if (!(isFullAccess && activeView === "employee" && item.roles.includes("employee"))) {
//               return false;
//             }
//           }
//           return allowed(item);
//         }),
//       }))
//       .filter((s) => s.items.length > 0);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [role, roleReady, isFullAccess, activeView]);

//   const flatOptions = useMemo(
//     () => visibleSections.flatMap((s) => s.items),
//     [visibleSections]
//   );

//   const renderContent = () => {
//     if (!roleReady) {
//       return (
//         <div className="flex items-center justify-center py-16">
//           <div className="w-8 h-8 border-2 border-slate-300 border-t-[var(--primary)] rounded-full animate-spin" />
//         </div>
//       );
//     }
//     if (!activeTab) return null;

//     if (activeTab === "Home") {
//       return (
//         <HomeDashboard
//           onNavigate={handleItemClick}      // 👈 was setActiveTab
//           visibleSections={visibleSections}
//         />
//       );
//     }

//     const hrOrAdmin = ["hr", "hr_admin", "admin", "company_admin", "super_admin"].includes(role);
//     const adminOnly = ["admin", "company_admin", "super_admin", "hr_admin"].includes(role);
//     const employee = role === "employee" || (isFullAccess && activeView === "employee");

//     if (employee) {
//       switch (activeTab) {
//         case "Dashboard": return <EmployeDashboard />;
//         case "My Profile": return <Profile />;
//         case "Company Info": return <CompanyInfo />;
//         case "Apply Leave": return <ApplyLeave />;
//         case "Attendance": return <EmployeeAttendance />;
//         case "Activities": return <EmployeeActivities />;
//         case "Holidays": return <EmployeHoliday />;
//         case "Events": return <EmployeeEvent />;
//         case "Rules": return <EmployeeRules />;
//         case "Projects": return <EmployeeProjectList />;
//         case "Posts": return <EmployeePosts />;
//         case "Tickets": return <EmployeeTickets />;
//         case "Payslips": return <EmployeePayslips />;
//         case "Salary Structure": return <SalaryStructure />;
//         case "Declaration": return <Declaration />;
//         case "Bank Account": return <BankAccount />;
//         case "Chat": return <EmployeeChat />;
//         case "Inbox": return <EmployeeInbox />;
//         case "Organization": return <OrgManagement readOnly />;
//         default: break;
//       }
//     }

//     if (hrOrAdmin) {
//       switch (activeTab) {
//         case "Hr Dashboard": return <HrDashboard />;
//         case "Holiday": return <HolidayTab />;
//         case "Events": return <Events />;
//         case "Activities": return <Activities />;
//         case "Posts": return <PostsFeed />;
//         case "HR Social": return <HrSocial />;
//         case "All Employees": return <AllEmployee />;
//         case "Leaves": return <Leaves />;
//         case "Emp Attendance": return <Attendance />;
//         case "Compensation": return <Compensation />;
//         case "IT Declarations": return <ITDeclarations />;
//         case "Department": return <Department />;
//         case "Organization": return <OrgManagement />;
//         case "Emp password Request": return <EmployeePasswordReq />;
//         case "Onboarding": return <OnBoarding />;
//         case "Job Openings": return <JobOpenings />;
//         case "Applications": return <Applications />;
//         case "Automation": return <AutomationSettings />;
//         case "Payroll DashBoard": return <PayrollDashboard />;
//         case "Run Payroll": return <RunPayRoll />;
//         case "Payroll Summary": return <PayrollSummary />;
//         case "Payroll Settings": return <PayrollSettings />;
//         case "Payslips": return <PaySlip />;
//         case "Settlements": return <Settlement />;
//         case "Payroll Forms": return <PayrollForms />;
//         case "Report Invoice": return <ReportInvoice />;
//         case "Report Expenses": return <ReportExpenses />;
//         case "Account Payment": return <AccountPayments />;
//         case "Account Expenses": return <AccountExpenses />;
//         case "Account Invoice": return <AccountInvoice />;
//         case "Project Dashboard": return <ProjectDashboard />;
//         case "Projects": return <ProjectList setActiveTab={setActiveTab} />;
//         case "Project Grid": return <ProjectGrid setActiveTab={setActiveTab} />;
//         case "Project Detail": return <ProjectDetails setActiveTab={setActiveTab} />;
//         case "Add Project": return <AddProject />;
//         case "Clients": return <UserList />;
//         case "Teams": return <Teams />;
//         case "Project Tickets": return <Tickets />;
//         case "Assets": return <Assets />;
//         case "Chat": return <Chat />;
//         case "Inbox": return <Inbox />;
//         default: break;
//       }
//     }

//     if (adminOnly || role === "hr_admin") {
//       switch (activeTab) {
//         case "Company Information": return <CompanyInformation />;
//         case "Company Settings": return <CompanySettingsNavigation />;
//         case "Account Details": return <AccountDetails />;
//         case "Roles": return <Roles />;
//         case "User Management": return <AdminUsers />;
//         case "Ticket Management": return <TicketManagement />;
//         case "Support": return <Support />;
//         case "Register User": return <Register />;
//         default: break;
//       }
//     }

//     return (
//       <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-10 text-center">
//         <p className="text-sm font-semibold text-slate-600">
//           "{activeTab}" is not available for your role.
//         </p>
//         <p className="mt-1 text-xs text-slate-400">
//           Pick a module from the sidebar.
//         </p>
//       </div>
//     );
//   };

//   const displayName = useMemo(() => {
//     if (!user) return "User";
//     const fromParts = `${user.firstName || ""} ${user.lastName || ""}`.trim();
//     return fromParts || user.name || user.email?.split("@")[0] || "User";
//   }, [user]);

//   const displayRole = useMemo(() => {
//     const r = user?.designation || user?.role || "Member";
//     const s = String(r).replace(/_/g, " ");
//     return s.charAt(0).toUpperCase() + s.slice(1);
//   }, [user]);

//   return (
//     <div className="relative min-h-screen">
//       <div
//         className="fixed inset-0 pointer-events-none transition-all duration-500"
//         style={{
//           top: "64px",
//           left: isSidebarCollapsed ? "72px" : "260px",
//           background: "var(--weather-bg, #f8fafc)",
//           zIndex: 0,
//         }}
//       />

//       <NavBar
//         onIconClick={handleItemClick}
//         options={flatOptions}
//         isSidebarCollapsed={isSidebarCollapsed}
//       />

//       <div
//         className={`fixed top-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
//           isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
//         }`}
//         style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
//       >
//         <div className="flex items-center justify-between px-4 h-16 shrink-0 border-b border-white/20">
//           {!isSidebarCollapsed ? (
//             <div className="flex items-center gap-2">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img src={logoImg} className="h-[60px] w-[100px] rounded-lg object-contain shrink-0" onError={() => setLogoError(true)} alt="Logo" />
//               )}
//             </div>
//           ) : (
//             <div className="mx-auto">
//               {logoError ? (
//                 <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
//                   <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
//                 </div>
//               ) : (
//                 <img src={logoImg} alt="Logo" className="h-8 w-8 rounded-lg object-contain shrink-0" onError={() => setLogoError(true)} />
//               )}
//             </div>
//           )}
//           <button onClick={toggleSidebar} className="hidden md:flex w-8 h-8 rounded-lg items-center justify-center hover:bg-slate-100/50" style={{ color: "var(--glass-text)" }}>
//             <IoMdMenu size={20} />
//           </button>
//           <button onClick={toggleSidebar} className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center" style={{ color: "var(--glass-text)" }}>
//             <IoMdMenu size={20} />
//           </button>
//         </div>

//         {!isSidebarCollapsed ? (
//           <div className="mx-4 mt-4 mb-2 p-3 rounded-2xl border shrink-0" style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center gap-3">
//               <div className="relative shrink-0">
//                 <button type="button" disabled={uploadingImage} onClick={() => fileInputRef.current?.click()} className="relative rounded-full overflow-hidden" title="Change profile image">
//                   <img src={profileImage} alt="Profile" className="rounded-full w-10 h-10 border-2 object-cover" style={{ borderColor: "var(--glass-border)" }} onError={(e) => { e.currentTarget.src = profile; }} />
//                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
//                     {uploadingImage ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaUser size={14} className="text-white" />}
//                   </div>
//                 </button>
//                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 pointer-events-none" style={{ borderColor: "var(--glass-bg)" }} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold truncate" style={{ color: "var(--glass-text)" }}>{displayName}</p>
//                 <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>{displayRole}</p>
//                 {uploadingImage && <p className="text-[10px] text-blue-500 mt-1">Uploading...</p>}
//               </div>
//               <ThemeToggle />
//             </div>
//           </div>
//         ) : (
//           <div className="mx-auto mt-4 mb-2 shrink-0 flex flex-col items-center gap-2">
//             <button type="button" disabled={uploadingImage} onClick={() => fileInputRef.current?.click()} title="Change profile image" className="relative rounded-full overflow-hidden">
//               <img src={profileImage} alt="Profile" className="rounded-full w-9 h-9 border-2 object-cover" style={{ borderColor: "var(--glass-border)" }} onError={(e) => { e.currentTarget.src = profile; }} />
//               {uploadingImage && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /></div>}
//             </button>
//             <ThemeToggle />
//           </div>
//         )}

//         <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleImageUpload} />

//         <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
//           {visibleSections.map((section) => (
//             <div key={section.label}>
//               {isSidebarCollapsed ? (
//                 <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               ) : (
//                 <div className="mt-4 mb-2 px-5 text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "var(--glass-text-muted)" }}>
//                   {section.label}
//                 </div>
//               )}
//               <ul>
//                 {section.items.map((item) => {
//                   const isActive = activeTab === item.title;
//                   return (
//                     <li
//                       key={item.title}
//                       onClick={() => handleItemClick(item.title)}
//                       onMouseOver={(e) => handleMouseOver(e, item.title)}
//                       onMouseOut={handleMouseOut}
//                       className={`mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl transition-all py-2.5 border ${isSidebarCollapsed ? "px-0 justify-center" : "pl-3 pr-2"}`}
//                       style={{
//                         background: isActive ? "var(--glass-active)" : "transparent",
//                         borderColor: isActive ? "rgba(var(--primary-rgb), 0.3)" : "transparent",
//                         color: isActive ? "var(--primary)" : "var(--glass-text)",
//                       }}
//                     >
//                       <span className="shrink-0 text-[15px]" style={{ color: isActive ? "var(--primary)" : "var(--glass-text-muted)" }}>{item.icon}</span>
//                       {!isSidebarCollapsed && <span className="flex-1 truncate text-[13.5px] font-medium">{item.title}</span>}

//                       {/* 🔗 external link indicator */}
//                       {!isSidebarCollapsed && EXTERNAL_LINKS[item.title] && (
//                         <FaExternalLinkAlt
//                           size={10}
//                           className="shrink-0 opacity-50"
//                           aria-hidden="true"
//                         />
//                       )}
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>
//           ))}

//           {!isSidebarCollapsed && (
//             <>
//               <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
//               <li onClick={handleLogout} className="mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl py-2.5 pl-3 pr-2 text-rose-500 hover:bg-rose-50/10">
//                 <FaSignOutAlt size={15} />
//                 <span className="text-[13.5px] font-medium">Logout</span>
//               </li>
//             </>
//           )}
//         </div>

//         {!isSidebarCollapsed && (
//           <div className="p-4 border-t shrink-0" style={{ borderColor: "var(--glass-border)" }}>
//             <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
//               <span>HRMS</span>
//               <span>v1.0.0</span>
//             </div>
//           </div>
//         )}
//       </div>

//       <div
//         className={`relative min-h-screen pt-16 transition-all duration-300 ${isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"}`}
//         style={{ zIndex: 1, color: "var(--glass-text)" }}
//       >
//         <div className="max-w-[1600px] mx-auto p-4 sm:p-6">{renderContent()}</div>
//       </div>

//       {tooltip.show && (
//         <div className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none" style={{ top: tooltip.position.y, left: tooltip.position.x }}>
//           {tooltip.title}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SideBar;












// src/components/SideBar.jsx
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { IoMdMenu } from "react-icons/io";
import {
  FaHome, FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
  FaMoneyCheckAlt, FaFileAlt, FaLock, FaUsers, FaUserFriends,
  FaNewspaper, FaClipboardList, FaUserCircle, FaBuilding,
  FaEnvelopeOpenText, FaShieldAlt, FaClock, FaPlaneDeparture,
  FaRegCalendarAlt, FaHourglassHalf, FaMoneyBillWave, FaReceipt,
  FaHandHoldingUsd, FaUserGraduate, FaUserPlus, FaProjectDiagram,
  FaInbox, FaComments, FaTicketAlt, FaGavel, FaSignOutAlt,
  FaUser, FaCog, FaInfoCircle, FaSitemap, FaBell,
  FaExternalLinkAlt, FaMapMarkerAlt,
} from "react-icons/fa";
import { MdSpaceDashboard, MdManageAccounts, MdOutlinePayment, MdAdminPanelSettings } from "react-icons/md";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { GiPayMoney } from "react-icons/gi";
import { TbMoneybag } from "react-icons/tb";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { BsCalendarEvent, BsFileEarmarkSpreadsheet } from "react-icons/bs";
import { PiHandDepositFill } from "react-icons/pi";
import { ImProfile } from "react-icons/im";

import profile from "../assets/hr/employee/profile/profile.jpg";
import logoImg from "../assets/logo/RubicHR-logo.png";
import NavBar from "./NavBar";
import HomeDashboard from "./HomeDashboard";
import ThemeToggle from "./common/ThemeToggle";
import { usePermissionsContext } from "../context/PermissionsContext";
import { getUser, logoutUser } from "../store/slices/authSlice";

// ── Auth modules ──────────────────────────────────────────
import Register from "./hr/authentication/register/Register";

// ── HR modules ────────────────────────────────────────────
import HrDashboard from "../components/hr/hr_dashboard/HRDashboard";
import HolidayTab from "../components/hr/holiday/HolidayList";
import Events from "../components/hr/events/Events";
import Activities from "../components/hr/activities/Activities";
import PostsFeed from "./hr/posts/PostsFeed";
import AllEmployee from "../components/hr/hr_management/allEmployee/AllEmployee";
import DocumentReviews from "./hr/hr_management/DocumentReviews";
import PreboardingQueue from "./hr/hiring management/PreboardingQueue";
import Leaves from "../components/hr/hr_management/Leaves/Leaves";
import Attendance from "./hr/hr_management/employeAttandance/Attendance";
import Compensation from "./hr/hr_management/compensation/Compensation";
import ITDeclarations from "./hr/hr_management/it_Declarations/ITDeclarations";
import Department from "./hr/hr_management/department/DepartmentList";
import OrgManagement from "./hr/hr_management/org/OrgManagement";
import EmployeePasswordReq from "./hr/hr_management/employePasswordReq/EmployeePasswordReq";
import OnBoarding from "./hr/hr_management/onBoarding/OnBoarding";
import JobOpenings from "./hr/hiring management/JobOpenings";
import Applications from "./hr/hiring management/Applications";
import AutomationSettings from "./hr/hiring management/AutomationSettings";
// add near your other imports
import PayrollManagement from "./hr/payroll/PayrollManagement";
import EmployeeBankAccounts from "./hr/payroll/EmployeeBankAccounts";
import EmployeeLocationMap from "./hr/locations/EmployeeLocationMap";
import PerformanceReviews from "./hr/performance/PerformanceReviews";
import PeopleGrowth from "./hr/people/PeopleGrowth";
import PeopleAnalytics from "./hr/people/PeopleAnalytics";
import AccountsPage from "../components/hr/account/AccountsPage";

// ── Project modules ──────────────────────────────────────
import ProjectDashboard from "../components/project/projectDashboard/Dashboard";
import AddProject from "./project/projecttab/AddProject";
import ProjectList from "./project/projecttab/ProjectList";
import ProjectGrid from "./project/projecttab/ProjectGrid";
import ProjectDetails from "./project/projecttab/ProjectDetail";
import UserList from "../components/hr/user/UserList";
import Teams from "./project/teams/Teams";
import Tickets from "./project/tickets/Tickets";
import Chat from "./project/chat/Chat";
import Inbox from "./project/inbox/Inbox";

// ── Employee modules ──────────────────────────────────────
import EmployeDashboard from "../employee/options/employe_dashboard/EmployeDashboard";
import Profile from "../employee/options/profile/Profile";
import MyIdCard from "../employee/options/profile/MyIdCard";
import SupportCenter from "./support/SupportCenter";
import AppreciationCenter from "./support/AppreciationCenter";
import CompanyInfo from "../employee/company_info/CompanyInfo"; // ✅ new
import ApplyLeave from "../employee/options/applyLeave/ApplyLeave";
import EmployeePayslips from "../employee/options/payslips/Main";
import SalaryStructure from "../employee/options/payslips/SalaryStructure";
import Declaration from "../employee/options/payslips/Declaration";
import BankAccount from "../employee/options/payslips/BankAccount";
import EmployeeAttendance from "../employee/options/attendance/Attendance";
import EmployeeActivities from "../employee/options/employeActivites/EmployeeActivities";
import EmployeHoliday from "../employee/options/employe_holiday/EmployeHoliday";
import EmployeeEvent from "../employee/options/events/Events";
import EmployeeChat from "../employee/options/chat/Chat";
import EmployeePosts from "../employee/options/postfeed/PostsFeed";
import EmployeeRules from "../employee/options/rules/Rules";
import EmployeeProjectList from "../employee/options/projectList/ProjectList";
import EmployeeTickets from "../employee/options/tickets/Tickets";
import EmployeeInbox from "../employee/options/employe_inbox/EmployeInbox";
import Payslips from "../employee/options/payslips/Main";

// ── Admin modules ─────────────────────────────────────────
import CompanyInformation from "../admin/options/company_info/CompanyInformation";
import CompanySettingsNavigation from "../admin/options/company_settings/CompanySettingsNavigation";
import AdminUsers from "../admin/options/users/User";
import Roles from "../admin/options/roles/Roles";
import AccountDetails from "../admin/options/accountdetailes/AccountDetails";
import SubscriptionHistory from "../admin/options/accountdetailes/SubscriptionHistory";
import TicketManagement from "../admin/options/tickets/Tickets";
import Assets from "../admin/options/tickets/Assets";
import AdminChat from "../admin/options/chat/Chat";
import AdminPayrollDashboard from "../admin/options/pay_roll/payroll_dashboard/payrolldashboard";
import AdminRunPayroll from "../admin/options/pay_roll/runPayRoll/RunPayroll";
import AdminPayrollSummary from "../admin/options/pay_roll/payrollSummary/PayrollSummary";
import AdminPayrollSettings from "../admin/options/pay_roll/payroll_setting/PayrollSettings";
import AdminPaySlips from "../admin/options/pay_roll/paySlips/PaySlips";
import AdminSettlement from "../admin/options/pay_roll/settlement/Settlements";
import { authAPI, companySettingsAPI, notificationsAPI, platformAPI } from "../services/api";
import { resolveNotificationDestination } from "../services/notificationNavigation.mjs";
import { useToast } from "../super_admin/ui/Toast";
import NotificationsPage from "./NotificationsPage";
import PlatformOffersPrompt from "../admin/options/accountdetailes/PlatformOffersPrompt";
import AIAssistant from "./ai/AIAssistant";
import TaskManagement from "./project/TaskManagement";
import AndroidDownload from "./common/AndroidDownload";
import { orderSidebarSections } from "./sidebarOrder.mjs";

const ACTIVE_TAB_KEY = "ACTIVE_TAB";

const roleOf = (user) =>
  String(user?.role || "").toLowerCase().replace(/\s+/g, "_");

const FULL_ACCESS_ROLES_LOCAL = new Set(["super_admin", "company_admin", "admin", "hr_admin"]);

const LOGO_FALLBACK_TEXT = "HR";

// 🔗 Items that should open an external site instead of rendering a module
const EXTERNAL_LINKS = {
  Inbox: "https://exp.mail.mailbux.com/en/login",
};

// ─────────────────────────────────────────────────────────────
// Module registry
// ─────────────────────────────────────────────────────────────
const SECTIONS = [
  {
    label: "Tasks",
    roles: ["employee", "manager", "hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [{ title: "Task Management", icon: <FaTasks />, always: true }],
  },
  {
    label: "Overview",
    items: [
      { title: "Home", icon: <FaHome />, always: true },
      { title: "Notifications", icon: <FaBell />, always: true },
      { title: "Dashboard", icon: <MdSpaceDashboard />, roles: ["employee"] },
      { title: "Hr Dashboard", icon: <FaTachometerAlt />, roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"] },
      { title: "Inbox", icon: <FaInbox />, always: true },
      { title: "Chat", icon: <FaComments />, always: true, service: "social" },
    ],
  },
  {
    label: "My Workspace",
    roles: ["employee"],
    items: [
      { title: "My Profile", icon: <ImProfile />, always: true },
      { title: "My ID Card", icon: <ImProfile />, always: true },
      { title: "Company Info", icon: <FaInfoCircle />, always: true },
      // ✅ FIX: Apply Leave is a core employee feature — do not permission-gate it.
      //    The whole "My Workspace" section is already restricted to employee roles,
      //    so `always: true` here simply means "every employee sees it".
      { title: "Apply Leave", icon: <FaCalendarCheck />, always: true },
      { title: "Attendance", icon: <FaClipboardList />, always: true, service: "attendance" },
      { title: "Activities", icon: <FaTasks />, always: true },
      { title: "Holidays", icon: <FaCalendarAlt />, always: true },
      { title: "Events", icon: <BsCalendarEvent />, always: true, service: "social" },
      { title: "Rules", icon: <FaGavel />, always: true },
      { title: "Projects", icon: <FaProjectDiagram />, always: true, service: "projects" },
      { title: "Posts", icon: <FaNewspaper />, always: true, service: "social" },
      { title: "Tickets", icon: <FaTicketAlt />, always: true },
      { title: "Organization", icon: <FaSitemap />, always: true },
      { title: "My Performance", icon: <FaTachometerAlt />, always: true },
    ],
  },
  {
    label: "Recognition",
    roles: ["employee", "hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Appreciation", icon: <ImProfile />, always: true },
    ],
  },
  {
    label: "My Payroll",
    service: "payroll",
    roles: ["employee"],
    items: [
      { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, anyOf: ["payroll.payslips"] },
      { title: "Salary Structure", icon: <FaMoneyBillTransfer />, anyOf: ["employees.view_compensation"] },
      { title: "Declaration", icon: <BsFileEarmarkSpreadsheet />, anyOf: ["employees.it_declarations"] },
      { title: "Bank Account", icon: <PiHandDepositFill />, always: true },
    ],
  },
  {
    label: "Core HR",
    service: "core_hr",
    roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Onboarding", icon: <FaUserGraduate />, required: "employees.onboarding" },
      { title: "All Employees", icon: <FaUsers />, required: "employees.list" },
      { title: "Document verification", icon: <FaShieldAlt />, required: "employees.list" },
      { title: "Pre-onboarding verification", icon: <FaShieldAlt />, roles: ["hr", "hr_admin", "admin", "company_admin"], required: "employees.list" },
      { title: "Performance", icon: <FaTachometerAlt />, required: "employees.list" },
      { title: "Complaint Management", icon: <FaTicketAlt />, required: "employees.list" },
      { title: "Compensation", icon: <FaMoneyBillWave />, required: "employees.compensation" },
      { title: "IT Declarations", icon: <FaShieldAlt />, required: "employees.it_declarations" },
      { title: "Leaves", icon: <FaEnvelopeOpenText />, anyOf: ["hr.my_requests", "hr.company_requests"] },
      { title: "Emp Attendance", icon: <FaClock />, required: "attendance.report", service: "attendance" },
      { title: "Employee Locations", icon: <FaMapMarkerAlt />, required: "attendance.report", service: "attendance" },
      { title: "Department", icon: <FaBuilding />, required: "employees.list" },
      { title: "Organization", icon: <FaSitemap />, required: "employees.list" },
      { title: "Emp password Request", icon: <FaLock />, required: "admin.users" },
    ],
  },
  {
    label: "Talent & Growth",
    roles: ["employee", "hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Talent & Growth", icon: <FaUserGraduate />, always: true },
      { title: "Performance & OKRs", icon: <FaTachometerAlt />, always: true },
      { title: "People Analytics", icon: <FaTachometerAlt />, roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"], always: true },
    ],
  },
  {
    label: "Hiring",
    service: "hiring",
    roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Job Openings", icon: <FaUserPlus />, required: "employees.onboarding" },
      { title: "Applications", icon: <FaClipboardList />, required: "employees.list" },
      { title: "Automation", icon: <FaCog />, required: "employees.broadcast_notification" },
    ],
  },
  {
    label: "Payroll",
    service: "payroll",
    roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Payroll DashBoard", icon: <TbMoneybag />, anyOf: ["payroll.create", "payroll.summary"] },
      { title: "Run Payroll", icon: <GiPayMoney />, required: "payroll.create" },
      { title: "Payroll Summary", icon: <HiOutlineDocumentReport />, required: "payroll.summary" },
      { title: "Payroll Settings", icon: <MdAdminPanelSettings />, required: "payroll.settings" },
      { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, required: "payroll.payslips" },
      { title: "Employee Bank Accounts", icon: <PiHandDepositFill />, required: "employees.compensation" },
      { title: "Settlements", icon: <FaMoneyBillTransfer />, required: "payroll.settlements" },
      { title: "Payroll Forms", icon: <FaFileAlt />, required: "payroll.forms" },
    ],
  },
  {
    label: "Reports & Accounts",
    roles: ["hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Report Invoice", icon: <FaFileAlt />, required: "payroll.cash_report" },
      { title: "Report Expenses", icon: <FaFileAlt />, required: "payroll.deductions_report" },
      { title: "Account Payment", icon: <FaMoneyCheckAlt />, required: "payroll.cash_report" },
      { title: "Account Expenses", icon: <FaMoneyCheckAlt />, required: "payroll.allowances_report" },
      { title: "Account Invoice", icon: <FaMoneyCheckAlt />, required: "payroll.settlements" },
    ],
  },
  {
    label: "Projects",
    service: "projects",
    roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Project Dashboard", icon: <FaTachometerAlt />, always: true },
      { title: "Projects", icon: <FaProjectDiagram />, always: true },
      { title: "Project Grid", icon: <FaProjectDiagram />, always: true },
      { title: "Project Detail", icon: <FaProjectDiagram />, always: true },
      { title: "Add Project", icon: <FaProjectDiagram />, always: true },
      { title: "Clients", icon: <FaUserFriends />, always: true },
      { title: "Teams", icon: <FaUsers />, always: true },
      { title: "Project Tickets", icon: <FaClipboardList />, always: true },
    ],
  },
  {
    label: "Social",
    service: "social",
    roles: ["hr", "hr_admin", "admin", "company_admin", "super_admin"],
    items: [
      { title: "Posts", icon: <FaNewspaper />, always: true },
      { title: "Activities", icon: <FaTasks />, always: true },
      { title: "Events", icon: <FaCalendarCheck />, always: true },
      { title: "Holiday", icon: <FaCalendarAlt />, always: true },
    ],
  },
  {
    label: "Administration",
    roles: ["admin", "company_admin", "super_admin", "hr_admin"],
    items: [
      { title: "Company Information", icon: <FaInfoCircle />, always: true },
      { title: "Company Settings", icon: <FaCog />, always: true },
      { title: "Account Details", icon: <MdManageAccounts />, always: true },
      { title: "Upgrade Plan", icon: <MdOutlinePayment />, always: true, upgrade: true },
      { title: "Automation Settings", icon: <FaCog />, always: true },
      { title: "Roles", icon: <FaUserFriends />, always: true },
      { title: "User Management", icon: <FaUserCircle />, always: true },
      { title: "Register User", icon: <FaUserPlus />, always: true },
    ],
  },
  {
    label: "Support",
    roles: ["admin", "company_admin", "hr_admin"],
    items: [
      { title: "Ticket Management", icon: <FaTicketAlt />, roles: ["admin", "company_admin"], always: true },
      { title: "Assets", icon: <FaTicketAlt />, roles: ["admin", "company_admin"], always: true },
      { title: "Support", icon: <FaInbox />, always: true },
    ],
  },
];

const SideBar = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);
  const { has, hasService, activeServices, activeView, setView } = usePermissionsContext();

  const [activeTab, setActiveTab] = useState(() => {
    try {
      return (
        localStorage.getItem(ACTIVE_TAB_KEY) ||
        localStorage.getItem("HR_ACTIVE_TAB") ||
        localStorage.getItem("EMPLOYEE_ACTIVE_TAB") ||
        localStorage.getItem("ADMIN_ACTIVE_TAB") ||
        "Home"
      );
    } catch {
      return "Home";
    }
  });
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => window.innerWidth < 768);
  const [tooltip, setTooltip] = useState({ show: false, title: "", position: { x: 0, y: 0 } });
  const [profileImage, setProfileImage] = useState(profile);
  const [logoError, setLogoError] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [notificationTarget, setNotificationTarget] = useState(null);
  const fileInputRef = useRef(null);

  const user = useMemo(() => auth?.user || {}, [auth?.user]);
  const role = roleOf(user);
  const roleReady = Boolean(role);
  const isPaymentAdminRole = ["admin", "company_admin", "hr_admin"].includes(role);
  const [planState, setPlanState] = useState({ loading: true, subscription: null, error: false });
  const [planRefresh, setPlanRefresh] = useState(0);
  const [inboxEnabled, setInboxEnabled] = useState(false);
  const canUpgradePlan = !planState.loading && !planState.error
    ? planState.subscription?.plan?.code?.toLowerCase() !== "enterprise"
    : Boolean(user.can_upgrade);

  useEffect(() => {
    if (!isPaymentAdminRole || !user.company_id) return undefined;
    let active = true;
    setPlanState({ loading: true, subscription: null, error: false });
    platformAPI.getMySubscription()
      .then(({ data }) => {
        if (active) setPlanState({ loading: false, subscription: data?.data ?? null, error: false });
      })
      .catch(() => {
        if (active) setPlanState({ loading: false, subscription: null, error: true });
      });
    return () => { active = false; };
  }, [isPaymentAdminRole, user.company_id, planRefresh]);

  useEffect(() => {
    if (!user.company_id || user.company_suspended) {
      setInboxEnabled(false);
      return undefined;
    }
    let active = true;
    let requestId = 0;
    setInboxEnabled(false);
    const loadInbox = async () => {
      const currentRequest = ++requestId;
      try {
        const { data } = await companySettingsAPI.getInboxSetting();
        if (active && currentRequest === requestId) setInboxEnabled(data.enabled === true);
      } catch (error) {
        if (active && currentRequest === requestId) {
          setInboxEnabled(false);
          console.error("Could not load company Inbox setting:", error);
          toast.error("Could not load company Inbox settings.");
        }
      }
    };
    loadInbox();
    window.addEventListener("hrms:inbox-settings-changed", loadInbox);
    window.addEventListener("focus", loadInbox);
    return () => {
      active = false;
      window.removeEventListener("hrms:inbox-settings-changed", loadInbox);
      window.removeEventListener("focus", loadInbox);
    };
  }, [user.company_id, user.company_suspended, toast]);

  const isFullAccess = useMemo(() => FULL_ACCESS_ROLES_LOCAL.has(role), [role]);

  const isEmployeeView = role === "employee" || (isFullAccess && activeView === "employee");
  const canUseAssistant =
    ["employee", "manager", "hr", "hr_admin", "admin", "company_admin"].includes(role) ||
    (isFullAccess && activeView === "employee");

  useEffect(() => {
    if (localStorage.getItem("token") || localStorage.getItem("employeeJwt")) {
      dispatch(getUser());
    }
  }, [dispatch]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const response = await authAPI.getProfile();
        const userData = response?.data?.data || response?.data?.user || response?.data;
        const image = userData?.profile_image || userData?.profileImage;
        if (mounted && image) setProfileImage(image);
      } catch (err) {
        console.error("Profile image loading failed:", err?.response?.data || err);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (activeTab === "AI Assistant") {
      setActiveTab("Home");
    }
  }, [activeTab]);

  useEffect(() => {
    try { localStorage.setItem(ACTIVE_TAB_KEY, activeTab); } catch { /* ignore */ }
  }, [activeTab]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const onChange = (event) => {
      setIsMobile(event.matches);
      setIsSidebarCollapsed(event.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isMobile || isSidebarCollapsed) return undefined;
    const closeOnBack = (event) => {
      event.preventDefault();
      setIsSidebarCollapsed(true);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsSidebarCollapsed(true);
    };
    window.addEventListener("hrms:back", closeOnBack);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("hrms:back", closeOnBack);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMobile, isSidebarCollapsed]);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((s) => !s);
  };

  const handleMouseOver = (e, title) => {
    if (isSidebarCollapsed) {
      const rect = e.currentTarget.getBoundingClientRect();
      setTooltip({ show: true, title, position: { x: rect.right + 10, y: rect.top } });
    }
  };
  const handleMouseOut = () => setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });

  const handleLogout = async () => {
    try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("employeeJwt");
    localStorage.removeItem("view_mode");
    localStorage.removeItem(ACTIVE_TAB_KEY);
    navigate("/login", { replace: true });
  };

  const handleItemClick = (title) => {
    if (title === "Logout") return handleLogout();
    if (title === "Inbox" && (!inboxEnabled || user.company_suspended)) {
      toast.info("Inbox is not enabled for your company.");
      return;
    }

    // 🔗 External link (e.g. Inbox → mail login)
    const externalUrl = EXTERNAL_LINKS[title];
    if (externalUrl) {
      window.open(externalUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setNotificationTarget(null);
    setActiveTab(title);
    if (isMobile) setIsSidebarCollapsed(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Please select JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("profile_image", file);
      const response = await authAPI.uploadProfileImage(formData);
      const userData = response?.data?.data || response?.data?.user || response?.data;
      const image = userData?.profile_image || userData?.profileImage;
      if (!image) throw new Error("Profile image was not returned by the server.");
      setProfileImage(image);
      await dispatch(getUser());
      alert("Profile image updated successfully!");
    } catch (error) {
      console.error("Profile image upload failed:", error.response?.data || error);
      alert(
        error.response?.data?.detail?.[0]?.msg ||
        error.response?.data?.detail ||
        error.message ||
        "Failed to update profile image."
      );
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const allowed = (item) => {
    if (user?.company_suspended) {
      return item.title === "Account Details" || item.title === "Upgrade Plan";
    }
    if (item.title === "Inbox" && !inboxEnabled) return false;
    if (item.upgrade && !canUpgradePlan) return false;
    if (item.service && !hasService(item.service)) return false;
    if (item.always) return true;
    if (item.roles && !item.roles.includes(role)) return false;
    if (isFullAccess) return true;
    if (item.required) return !!has(item.required);
    if (item.anyOf) return item.anyOf.some((k) => has(k));
    return true;
  };

  const sectionAllowed = (section) => {
    if (user?.company_suspended) return section.label === "Administration";
    if (section.service && !hasService(section.service)) return false;
    if (!section.roles) return true;
    if (section.roles.includes(role)) return true;
    if (isFullAccess && activeView === "employee" && section.roles.includes("employee")) {
      return true;
    }
    return false;
  };

  const visibleSections = useMemo(() => {
    if (!roleReady) return [];
    return orderSidebarSections(SECTIONS
      .filter(sectionAllowed)
      .map((s) => ({
        ...s,
        items: s.items.filter((item) => {
          if (item.roles && !item.roles.includes(role)) {
            if (!(isFullAccess && activeView === "employee" && item.roles.includes("employee"))) {
              return false;
            }
          }
          return allowed(item);
        }),
      }))
      .filter((s) => s.items.length > 0));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, roleReady, isFullAccess, activeServices, activeView, canUpgradePlan, inboxEnabled, user?.company_suspended]);

  const flatOptions = useMemo(
    () => visibleSections.flatMap((s) => s.items),
    [visibleSections]
  );

  const handleNotificationOpen = async (notification) => {
    const destination = resolveNotificationDestination(notification, isEmployeeView, role);
    if (destination?.error) {
      toast.info(destination.error);
      return false;
    }
    if (destination && !flatOptions.some((item) => item.title === destination.tab)) {
      toast.info("This module is unavailable for your account or company.");
      return false;
    }
    let marked = false;
    if (!notification.is_read) {
      try {
        await notificationsAPI.markOneRead(notification.id);
        marked = true;
        window.dispatchEvent(new Event("hrms:notifications-changed"));
      } catch (error) {
        console.error("Could not mark notification as read:", error);
        toast.error("Could not mark the notification as read.");
      }
    }
    if (!destination) return marked;
    if (destination.projectId) {
      try {
        localStorage.setItem("HR_SELECTED_PROJECT_ID", String(destination.projectId));
      } catch (error) {
        console.error("Could not save the selected project:", error);
      }
    }
    setNotificationTarget(destination);
    setActiveTab(destination.tab);
    if (isMobile) setIsSidebarCollapsed(true);
    if (isEmployeeView && destination.tab === "Projects") {
      toast.info("Select the project from the projects list.");
    }
    return marked;
  };

  useEffect(() => {
    const fallback = user?.company_suspended ? "Account Details" : "Home";
    if (roleReady && activeTab !== fallback && !flatOptions.some((item) => item.title === activeTab)) {
      setActiveTab(fallback);
    }
  }, [activeTab, flatOptions, roleReady, user?.company_suspended]);

  const renderContent = () => {
    if (!roleReady) {
      return (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-2 border-slate-300 border-t-[var(--primary)] rounded-full animate-spin" />
        </div>
      );
    }
    if (!flatOptions.some((item) => item.title === activeTab)) {
      return (
        <div className="mx-auto max-w-xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="status">
          This module is not enabled for your company. Contact your company administrator.
        </div>
      );
    }
    if (!activeTab) return null;

    if (activeTab === "Notifications") {
      return <NotificationsPage onOpenNotification={handleNotificationOpen} />;
    }

    if (activeTab === "Home") {
      return (
        <HomeDashboard
          onNavigate={handleItemClick}      // 👈 was setActiveTab
          visibleSections={visibleSections}
        />
      );
    }

    if (activeTab === "Appreciation") return <AppreciationCenter />;
    if (activeTab === "Task Management") return <TaskManagement />;
    if (activeTab === "Support") return <SupportCenter />;
    if (activeTab === "Upgrade Plan") return <SubscriptionHistory />;

    const hrOrAdmin = ["hr", "hr_admin", "admin", "company_admin", "super_admin"].includes(role);
    const adminOnly = ["admin", "company_admin", "super_admin", "hr_admin"].includes(role);
    const employee = role === "employee" || (isFullAccess && activeView === "employee");

    if (employee) {
      switch (activeTab) {
        case "Dashboard": return <EmployeDashboard onOpenNotification={handleNotificationOpen} onViewNotifications={() => handleItemClick("Notifications")} />;
        case "My Profile": return <Profile />;
        case "My ID Card": return <MyIdCard />;
        case "Company Info": return <CompanyInfo />;
        case "Apply Leave": return <ApplyLeave />;
        case "Attendance": return <EmployeeAttendance />;
        case "Activities": return <EmployeeActivities />;
        case "Holidays": return <EmployeHoliday />;
        case "Events": return <EmployeeEvent />;
        case "Rules": return <EmployeeRules />;
        case "Projects": return <EmployeeProjectList />;
        case "Posts": return <EmployeePosts />;
        case "Tickets": return <EmployeeTickets />;
        case "Payslips": return <EmployeePayslips />;
        case "Salary Structure": return <SalaryStructure />;
        case "Declaration": return <Declaration />;
        case "Bank Account": return <BankAccount />;
        case "Chat": return <EmployeeChat notificationConversation={notificationTarget?.conversation} />;
        case "Inbox": return <EmployeeInbox />;
        case "Organization": return <OrgManagement readOnly />;
        case "My Performance": return <PerformanceReviews />;
        case "Talent & Growth": return <PeopleGrowth />;
        case "Performance & OKRs": return <PeopleGrowth initialPanel="Objectives & key results" />;
        default: break;
      }
    }

    if (hrOrAdmin) {
      switch (activeTab) {
        case "Hr Dashboard": return <HrDashboard onOpenNotification={handleNotificationOpen} onViewNotifications={() => handleItemClick("Notifications")} />;
        case "Holiday": return <HolidayTab />;
        case "Events": return <Events />;
        case "Activities": return <Activities />;
        case "Posts": return <PostsFeed />;
        case "All Employees": return <AllEmployee />;
        case "Document verification": return <DocumentReviews />;
        case "Pre-onboarding verification": return <PreboardingQueue />;
        case "Leaves": return <Leaves />;
        case "Emp Attendance": return <Attendance />;
        case "Employee Locations": return <EmployeeLocationMap />;
        case "Performance": return <PerformanceReviews />;
        case "Talent & Growth": return <PeopleGrowth />;
        case "Performance & OKRs": return <PeopleGrowth initialPanel="Objectives & key results" />;
        case "People Analytics": return <PeopleAnalytics />;
        case "Complaint Management": return <TicketManagement key="complaints" initialCategory="Complaint" />;
        case "Compensation": return <Compensation />;
        case "IT Declarations": return <ITDeclarations />;
        case "Department": return <Department />;
        case "Organization": return <OrgManagement />;
        case "Emp password Request": return <EmployeePasswordReq />;
        case "Onboarding": return <OnBoarding />;
        case "Job Openings": return <JobOpenings />;
        case "Applications": return <Applications />;
        case "Automation": return <AutomationSettings />;
        // case "Payroll DashBoard": return <PayrollDashboard />;
        // case "Run Payroll": return <RunPayRoll />;
        // case "Payroll Summary": return <PayrollSummary />;
        // case "Payroll Settings": return <PayrollSettings />;
        // case "Payslips": return <PaySlip />;
        // case "Settlements": return <Settlement />;
        // case "Payroll Forms": return <PayrollForms />;
        case "Payroll DashBoard":   return <PayrollManagement initialTab="dashboard" />;
        case "Run Payroll":         return <PayrollManagement initialTab="run" />;
        case "Payroll Summary":     return <PayrollManagement initialTab="reports" />;
        case "Payroll Settings":    return <PayrollManagement initialTab="settings" />;
        case "Payslips":            return <PayrollManagement initialTab="payslips" />;
        case "Employee Bank Accounts": return <EmployeeBankAccounts />;
        case "Settlements":         return <PayrollManagement initialTab="reports" />;
        case "Payroll Forms":       return <PayrollManagement initialTab="reports" />;
        case "Report Invoice": return <AccountsPage key="report-invoices" kind="invoices" report />;
        case "Report Expenses": return <AccountsPage key="report-expenses" kind="expenses" report />;
        case "Account Payment": return <AccountsPage key="payments" kind="payments" />;
        case "Account Expenses": return <AccountsPage key="expenses" kind="expenses" />;
        case "Account Invoice": return <AccountsPage key="invoices" kind="invoices" />;
        case "Project Dashboard": return <ProjectDashboard />;
        case "Projects": return <ProjectList setActiveTab={setActiveTab} />;
        case "Project Grid": return <ProjectGrid setActiveTab={setActiveTab} />;
        case "Project Detail": return <ProjectDetails projectId={notificationTarget?.projectId} onBack={() => handleItemClick("Projects")} />;
        case "Add Project": return <AddProject />;
        case "Clients": return <UserList />;
        case "Teams": return <Teams />;
        case "Project Tickets": return <Tickets />;
        case "Assets": return <Assets />;
        case "Chat": return <Chat notificationConversation={notificationTarget?.conversation} />;
        case "Inbox": return <Inbox />;
        default: break;
      }
    }

    if (adminOnly || role === "hr_admin") {
      switch (activeTab) {
        case "Company Information": return <CompanyInformation />;
        case "Company Settings": return <CompanySettingsNavigation />;
        case "Account Details": return <AccountDetails />;
        case "Automation Settings": return <AutomationSettings />;
        case "Roles": return <Roles />;
        case "User Management": return <AdminUsers />;
        case "Ticket Management": return <TicketManagement />;
        case "Register User": return <Register />;
        default: break;
      }
    }

    return (
      <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-10 text-center">
        <p className="text-sm font-semibold text-slate-600">
          &quot;{activeTab}&quot; is not available for your role.
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Pick a module from the sidebar.
        </p>
      </div>
    );
  };

  const displayName = useMemo(() => {
    if (!user) return "User";
    const fromParts = `${user.firstName || ""} ${user.lastName || ""}`.trim();
    return fromParts || user.name || user.email?.split("@")[0] || "User";
  }, [user]);

  const displayRole = useMemo(() => {
    const r = user?.designation || user?.role || "Member";
    const s = String(r).replace(/_/g, " ");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }, [user]);

  return (
    <div className="relative min-h-screen">
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none transition-all duration-500 app-bg-tint"
        style={{
          top: "64px",
          left: isMobile ? "0" : isSidebarCollapsed ? "72px" : "260px",
          zIndex: 0,
        }}
      />

      <NavBar
        onIconClick={handleItemClick}
        onOpenNotification={handleNotificationOpen}
        onViewNotifications={() => handleItemClick("Notifications")}
        options={flatOptions}
        isSidebarCollapsed={isSidebarCollapsed}
        isMobile={isMobile}
        onOpenNavigation={() => setIsSidebarCollapsed(false)}
      />
      {user.company_id && <PlatformOffersPrompt key={user.company_id} role={role} suspended={!!user.company_suspended} />}

      {isMobile && !isSidebarCollapsed && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsSidebarCollapsed(true)}
          className="fixed inset-0 z-[45] bg-slate-950/40"
        />
      )}
      <div
        className={`fixed top-0 left-0 h-screen overflow-x-hidden transition-all duration-300 ease-in-out z-50 flex flex-col border-r shadow-2xl backdrop-blur-2xl ${
          isMobile
            ? `w-[min(260px,85vw)] ${isSidebarCollapsed ? "invisible -translate-x-full" : "translate-x-0"}`
            : isSidebarCollapsed ? "w-[72px]" : "w-[260px]"
        }`}
        aria-hidden={isMobile && isSidebarCollapsed}
        style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
      >
        <div className="flex items-center justify-between px-4 h-16 shrink-0 border-b border-white/20">
          {!isSidebarCollapsed ? (
            <div className="flex items-center gap-2">
              {logoError ? (
                <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
                  <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
                </div>
              ) : (
                <img src={logoImg} className="h-[60px] w-[100px] rounded-lg object-contain shrink-0" onError={() => setLogoError(true)} alt="Logo" />
              )}
            </div>
          ) : (
            <div className="hidden md:block mx-auto">
              {logoError ? (
                <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] shrink-0">
                  <span className="text-white font-bold text-xs">{LOGO_FALLBACK_TEXT}</span>
                </div>
              ) : (
                <img src={logoImg} alt="Logo" className="h-8 w-8 rounded-lg object-contain shrink-0" onError={() => setLogoError(true)} />
              )}
            </div>
          )}
          <button onClick={toggleSidebar} aria-label={isSidebarCollapsed ? "Expand navigation" : "Collapse navigation"} aria-expanded={!isSidebarCollapsed} className="hidden md:flex w-8 h-8 rounded-lg items-center justify-center hover:bg-slate-100/50" style={{ color: "var(--glass-text)" }}>
            <IoMdMenu size={20} />
          </button>
          <button onClick={toggleSidebar} aria-label={isSidebarCollapsed ? "Open navigation" : "Close navigation"} aria-expanded={!isSidebarCollapsed} className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center" style={{ color: "var(--glass-text)" }}>
            <IoMdMenu size={20} />
          </button>
        </div>

        {!isSidebarCollapsed ? (
          <div className="mx-4 mt-4 mb-2 p-3 rounded-2xl border shrink-0" style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}>
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <button type="button" disabled={uploadingImage} onClick={() => fileInputRef.current?.click()} className="relative rounded-full overflow-hidden" title="Change profile image">
                  <img src={profileImage} alt="Profile" className="rounded-full w-10 h-10 border-2 object-cover" style={{ borderColor: "var(--glass-border)" }} onError={(e) => { e.currentTarget.src = profile; }} />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    {uploadingImage ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FaUser size={14} className="text-white" />}
                  </div>
                </button>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 pointer-events-none" style={{ borderColor: "var(--glass-bg)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold truncate" style={{ color: "var(--glass-text)" }}>{displayName}</p>
                <p className="text-[11px] truncate mt-0.5" style={{ color: "var(--glass-text-muted)" }}>{displayRole}</p>
                {uploadingImage && <p className="text-[10px] text-blue-500 mt-1">Uploading...</p>}
              </div>
              <ThemeToggle variant="picker" />
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-4 mb-2 shrink-0 flex flex-col items-center gap-2">
            <button type="button" disabled={uploadingImage} onClick={() => fileInputRef.current?.click()} title="Change profile image" className="relative rounded-full overflow-hidden">
              <img src={profileImage} alt="Profile" className="rounded-full w-9 h-9 border-2 object-cover" style={{ borderColor: "var(--glass-border)" }} onError={(e) => { e.currentTarget.src = profile; }} />
              {uploadingImage && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /></div>}
            </button>
            <ThemeToggle variant="picker" />
          </div>
        )}

        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleImageUpload} />

        <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
          {!isSidebarCollapsed && <div className="px-3 pb-2"><AndroidDownload /></div>}
          {visibleSections.map((section) => (
            <div key={section.label}>
              {isSidebarCollapsed ? (
                <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
              ) : (
                <div className="mt-4 mb-2 px-5 text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "var(--glass-text-muted)" }}>
                  {section.label}
                </div>
              )}
              <ul>
                {section.items.map((item) => {
                  const isActive = activeTab === item.title;
                  return (
                    <li
                      key={item.title}
                      onClick={() => handleItemClick(item.title)}
                      onMouseOver={(e) => handleMouseOver(e, item.title)}
                      onMouseOut={handleMouseOut}
                      className={`mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl transition-all py-2.5 border ${isSidebarCollapsed ? "px-0 justify-center" : "pl-3 pr-2"}`}
                      title={isSidebarCollapsed ? item.title : undefined}
                      style={{
                        background: isActive ? "var(--glass-active)" : "transparent",
                        borderColor: isActive ? "rgba(var(--primary-rgb), 0.3)" : "transparent",
                        color: isActive ? "var(--primary)" : "var(--glass-text)",
                      }}
                    >
                      <span className="shrink-0 text-[15px]" style={{ color: isActive ? "var(--primary)" : "var(--glass-text-muted)" }}>{item.icon}</span>
                      {!isSidebarCollapsed && <span className="flex-1 truncate text-[13.5px] font-medium">{item.title}</span>}

                      {/* 🔗 external link indicator */}
                      {!isSidebarCollapsed && EXTERNAL_LINKS[item.title] && (
                        <FaExternalLinkAlt
                          size={10}
                          className="shrink-0 opacity-50"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {!isSidebarCollapsed && (
            <>
              <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />
              <li onClick={handleLogout} className="mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl py-2.5 pl-3 pr-2 text-rose-500 hover:bg-rose-50/10">
                <FaSignOutAlt size={15} />
                <span className="text-[13.5px] font-medium">Logout</span>
              </li>
            </>
          )}
        </div>

        {!isSidebarCollapsed && isPaymentAdminRole && user.company_id && (
          <div className="mx-3 mb-3 shrink-0 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 p-3 text-white shadow-lg">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-violet-100">Current plan</p>
              <button type="button" onClick={() => setPlanRefresh((value) => value + 1)} className="text-[10px] underline" aria-label="Refresh current plan">Refresh</button>
            </div>
            {planState.loading ? (
              <p className="mt-1 text-xs" role="status">Loading plan...</p>
            ) : planState.error ? (
              <div role="alert" className="mt-1 text-xs">
                <p>Could not load your plan.</p>
                <button type="button" onClick={() => setPlanRefresh((value) => value + 1)} className="mt-2 underline">Retry</button>
              </div>
            ) : (
              <>
                <p className="mt-1 text-sm font-semibold">
                  {planState.subscription?.plan?.name || "No plan assigned"}
                </p>
                {planState.subscription?.billed_seats != null && (
                  <p className="text-xs text-violet-100">{planState.subscription.billed_seats} billed seats</p>
                )}
                {canUpgradePlan && (
                  <button type="button" onClick={() => handleItemClick("Upgrade Plan")} className="mt-2 w-full rounded-lg bg-white/20 px-2 py-2 text-xs font-semibold hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                    Upgrade plan
                  </button>
                )}
              </>
            )}
          </div>
        )}
        {!isSidebarCollapsed && (
          <div className="p-4 border-t shrink-0" style={{ borderColor: "var(--glass-border)" }}>
            <div className="flex items-center justify-between text-[10px] font-medium" style={{ color: "var(--glass-text-muted)" }}>
              <span>HRMS</span>
              <span>v1.0.0</span>
            </div>
          </div>
        )}
      </div>

      <div
        className={`relative min-h-screen min-w-0 pt-16 transition-all duration-300 ${isMobile ? "ml-0" : isSidebarCollapsed ? "ml-[72px]" : "ml-[260px]"}`}
        style={{ zIndex: 1, color: "var(--glass-text)" }}
      >
        <div className="max-w-[1600px] mx-auto p-4 sm:p-6">
          {user?.payment_due && isPaymentAdminRole && (
            <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {user.company_suspended
                ? "Your company is suspended due to pending payment. Only payment access is available until the dues are cleared."
                : `Payment is due${user.amount_due ? ` (₹${Number(user.amount_due).toLocaleString("en-IN")})` : ""}. Please pay to avoid suspension.`}
            </div>
          )}
          {renderContent()}
        </div>
      </div>

      {canUseAssistant && (
        <AIAssistant
          canManageDocuments={["hr", "hr_admin", "admin", "company_admin"].includes(role)}
          canManageSupport={["hr_admin", "admin", "company_admin"].includes(role)}
        />
      )}

      {tooltip.show && (
        <div className="fixed bg-slate-900/90 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none" style={{ top: tooltip.position.y, left: tooltip.position.x }}>
          {tooltip.title}
        </div>
      )}
    </div>
  );
};

export default SideBar;