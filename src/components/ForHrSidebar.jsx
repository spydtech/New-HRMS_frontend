// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaTachometerAlt,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
//   FaUserFriends,
//   FaMoneyCheckAlt,
//   FaFileAlt,
//   FaLock,
//   FaChevronDown,
//   FaChevronUp,
//   FaUsers,
//   FaBuilding,
// } from "react-icons/fa";
// import { SlPeople } from "react-icons/sl";
// import { GiPayMoney } from "react-icons/gi";
// import { MdOutlinePayment } from "react-icons/md";
// import { MdAdminPanelSettings } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { GiTakeMyMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { MdOutlineSocialDistance } from "react-icons/md";
// import { logout } from "../store/slices/authSlice";
// import { useDispatch } from "react-redux";
// import { SiReadthedocs } from "react-icons/si";
// import { IoDocumentAttach } from "react-icons/io5";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import { MdDepartureBoard } from "react-icons/md";
// import { TbReportSearch } from "react-icons/tb";
// import { GoChecklist } from "react-icons/go";
// import { FaMoneyCheck } from "react-icons/fa6";
// import { RiSecurePaymentFill } from "react-icons/ri";
// import { MdPayments } from "react-icons/md";
// import { IoMdLogOut } from "react-icons/io";
// import { LiaFileInvoiceSolid } from "react-icons/lia";
// import { FaCashRegister } from "react-icons/fa";
// import { RiLockPasswordFill } from "react-icons/ri";
// import { TbError404 } from "react-icons/tb";
// const ForHrSidebar = ({
//   isSidebarCollapsed,
//   activeTab,
//   setActiveTab,
//   handleMouseOver,
//   handleMouseOut,
// }) => {
//   const navigate = useNavigate();
//   const [showEmployeeOptions, setShowEmployeeOptions] = useState(false);
//   const [showReportOptions, setShowReportOptions] = useState(false);
//   const [showPayrollOptions, setShowPayrollOptions] = useState(false);
//   const [showAccountOptions, setShowAccountOptions] = useState(false);
//   const [showAuthOptions, setShowAuthOptions] = useState(false);
//   const [showHrManagementOptions, setShowHrManagementOptions] = useState(false);
//   const jwt = localStorage.getItem("hrjwt");
//   const dispatch = useDispatch();

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
    
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     {
//       title: "HR Management",
//       icon: <FaUserFriends />,
//       hasSubOptions: true,
//     },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, hasSubOptions: true },
//     { title: "Reports", icon: <FaFileAlt />, hasSubOptions: true },
//     { title: "Accounts", icon: <FaMoneyCheck />, hasSubOptions: true },
//     { title: "Authentication", icon: <FaLock />, hasSubOptions: true },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <SiReadthedocs /> },
//     { title: "IT Declarations", icon: <IoDocumentAttach /> },
//     { title: "Leaves", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Onboarding", icon: <MdDepartureBoard /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <TbReportSearch /> },
//     { title: "Report Expenses", icon: <GoChecklist /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <RiSecurePaymentFill /> },
//     { title: "Account Expenses", icon: <MdPayments /> },
//     { title: "Account Invoice", icon: <LiaFileInvoiceSolid /> },
//   ];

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
//     { title: "Logout", link: "/option", icon: <IoMdLogOut /> },
//     { title: "Register", link: "/register", icon: <FaCashRegister /> },
//     {
//       title: "Forgot Password",
//       link: "/forget-password",
//       icon: <RiLockPasswordFill />,
//     },
//     { title: "Page 404", link: "/404", icon: <TbError404 /> },
//   ];

//   const handleOptionClick = (option) => {
//     switch (option.title) {
//       case "HR Management":
//         setShowHrManagementOptions(!showHrManagementOptions);
//         break;
//       case "Employee":
//         setShowEmployeeOptions(!showEmployeeOptions);
//         break;
//       case "Reports":
//         setShowReportOptions(!showReportOptions);
//         break;
//       case "PayRoll":
//         setShowPayrollOptions(!showPayrollOptions);
//         break;
//       case "Accounts":
//         setShowAccountOptions(!showAccountOptions);
//         break;
//       case "Authentication":
//         setShowAuthOptions(!showAuthOptions);
//         break;
//       default:
//         setActiveTab(option.title);
//         break;
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       // Get token from localStorage (check all possible locations)
//       const token = localStorage.getItem('token') || 
//                    localStorage.getItem('jwt') || 
//                    localStorage.getItem('hrJwt');
      
//       // Dispatch logout thunk with the token
//       await dispatch(logout(token)).unwrap();
      
//       // Navigate to login page
//       navigate("/login"); // Changed from "/option" to "/login"
      
//     } catch (error) {
//       console.error('Logout error:', error);
//       // Even if logout fails, clear localStorage and redirect
//       localStorage.clear();
//       navigate("/login");
//     }
//   };

//   const handleOptionClickNavigate = (authOption) => {
//     if (authOption.title === "Logout") {
//       handleLogout();
//     } else {
//       navigate(authOption.link);
//     }
//   };
//   return (
//     <div className="pr-2">
//       <ul className="pt-3 pr-1">
//         {options.map((option) => (
//           <React.Fragment key={option.title}>
//             <li
//               className={`flex justify-between text-[16px] pl-5 py-3  mb-1 items-center cursor-pointer ${
//                 activeTab === option.title
//                   ? "bg-white rounded-r-full text-[#0098f1]"
//                   : "hover:bg-white hover:text-[#0098f1] hover:rounded-r-full"
//               }`}
//               onClick={() => handleOptionClick(option)}
//               onMouseOver={(event) => handleMouseOver(event, option.title)}
//               onMouseOut={handleMouseOut}
//             >
//               <div className="flex items-center">
//                 {option.icon}
//                 <span
//                   className={`pl-2 ${isSidebarCollapsed ? "hidden" : "inline"}`}
//                 >
//                   {option.title}
//                 </span>
//               </div>
//               {!isSidebarCollapsed && option.hasSubOptions && (
//                 <span className="pr-5">
//                   {option.title === "Employee" && showEmployeeOptions ? (
//                     <FaChevronUp />
//                   ) : option.title === "HR Management" &&
//                     showHrManagementOptions ? (
//                     <FaChevronUp />
//                   ) : option.title === "Reports" && showReportOptions ? (
//                     <FaChevronUp />
//                   ) : option.title === "PayRoll" && showPayrollOptions ? (
//                     <FaChevronUp />
//                   ) : option.title === "Accounts" && showAccountOptions ? (
//                     <FaChevronUp />
//                   ) : option.title === "Authentication" && showAuthOptions ? (
//                     <FaChevronUp />
//                   ) : (
//                     <FaChevronDown />
//                   )}
//                 </span>
//               )}
//             </li>

//             {/* HR Management Dropdown */}
//             {option.title === "HR Management" && showHrManagementOptions && (
//               <ul>
//                 <li
//                   className={`flex justify-between text-[16px] bg-opacity-50  pl-5 py-3 mb-1 cursor-pointer ${
//                     activeTab === "Employee"
//                       ? "bg-white bg-opacity-70 rounded-r-full text-[#0098F1]"
//                       : "hover:bg-white hover:bg-opacity-70 hover:text-[#0098F1] hover:rounded-r-full"
//                   }`}
//                   onClick={() => handleOptionClick({ title: "Employee" })}
//                   onMouseOver={(event) => handleMouseOver(event, "Employee")}
//                   onMouseOut={handleMouseOut}
//                 >
//                   <div className="flex items-center">
//                     <SlPeople />
//                     {!isSidebarCollapsed && (
//                       <span className="pl-2">Employee</span>
//                     )}
//                   </div>

//                   {!isSidebarCollapsed && (
//                     // <span className="pl-2">Employee</span>
//                     <span className="pr-5">
//                       {showEmployeeOptions ? (
//                         <FaChevronUp />
//                       ) : (
//                         <FaChevronDown />
//                       )}
//                     </span>
//                   )}
//                   {/* <span className="pr-5">
//                     {showEmployeeOptions ? <FaChevronUp /> : <FaChevronDown />}
//                   </span> */}
//                 </li>
//                 {showEmployeeOptions && (
//                   <ul>
//                     {employeeOptions.map((employeeOption) => (
//                       <li
//                         key={employeeOption.title}
//                         className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                           activeTab === employeeOption.title
//                             ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                             : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                         }`}
//                         onClick={() => setActiveTab(employeeOption.title)}
//                         onMouseOver={(event) =>
//                           handleMouseOver(event, employeeOption.title)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         <div className="flex items-center">
//                           {employeeOption.icon}
//                           {!isSidebarCollapsed && (
//                             <span className="pl-2">{employeeOption.title}</span>
//                           )}
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </ul>
//             )}

//             {/* PayRoll Dropdown */}
//             {option.title === "PayRoll" && showPayrollOptions && (
//               <ul>
//                 {payrollOptions.map((payrollOption) => (
//                   <li
//                     key={payrollOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === payrollOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => setActiveTab(payrollOption.title)}
//                     onMouseOver={(event) =>
//                       handleMouseOver(event, payrollOption.title)
//                     }
//                     onMouseOut={handleMouseOut}
//                   >
//                     <div className="flex items-center">
//                       {payrollOption.icon}
//                       {!isSidebarCollapsed && (
//                         <span className="pl-2">{payrollOption.title}</span>
//                       )}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {/* Reports Dropdown */}
//             {option.title === "Reports" && showReportOptions && (
//               <ul>
//                 {reportOptions.map((reportOption) => (
//                   <li
//                     key={reportOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === reportOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => setActiveTab(reportOption.title)}
//                     onMouseOver={(event) =>
//                       handleMouseOver(event, reportOption.title)
//                     }
//                     onMouseOut={handleMouseOut}
//                   >
//                     <div className="flex items-center">
//                       {reportOption.icon}
//                       {!isSidebarCollapsed && (
//                         <span className="pl-2">{reportOption.title}</span>
//                       )}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {/* Accounts Dropdown */}
//             {option.title === "Accounts" && showAccountOptions && (
//               <ul>
//                 {accountOptions.map((accountOption) => (
//                   <li
//                     key={accountOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === accountOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => setActiveTab(accountOption.title)}
//                     onMouseOver={(event) =>
//                       handleMouseOver(event, accountOption.title)
//                     }
//                     onMouseOut={handleMouseOut}
//                   >
//                     <div className="flex items-center">
//                       {accountOption.icon}
//                       {!isSidebarCollapsed && (
//                         <span className="pl-2">{accountOption.title}</span>
//                       )}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {option.title === "Authentication" && showAuthOptions && (
//               <ul>
//                 {authOptions.map((authOption) => (
//                   <li
//                     key={authOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === authOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => handleOptionClickNavigate(authOption)}
//                     onMouseOver={(event) =>
//                       handleMouseOver(event, authOption.title)
//                     }
//                     onMouseOut={handleMouseOut}
//                   >
//                     <div className="flex items-center">
//                       {authOption.icon}
//                       {!isSidebarCollapsed && (
//                         <span className="pl-2">{authOption.title}</span>
//                       )}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </React.Fragment>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ForHrSidebar;







// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaUserFriends, FaMoneyCheckAlt, FaFileAlt, FaLock,
//   FaChevronDown, FaChevronUp, FaUsers, FaBuilding, FaNewspaper,
//   FaUserPlus, FaBriefcase, FaClipboardList,
// } from "react-icons/fa";
// import { SlPeople } from "react-icons/sl";
// import { GiPayMoney } from "react-icons/gi";
// import { MdOutlinePayment, MdAdminPanelSettings } from "react-icons/md";
// import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { GiTakeMyMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";
// import { MdOutlineSocialDistance } from "react-icons/md";
// import { SiReadthedocs } from "react-icons/si";
// import { IoDocumentAttach } from "react-icons/io5";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import { MdDepartureBoard } from "react-icons/md";
// import { TbReportSearch } from "react-icons/tb";
// import { GoChecklist } from "react-icons/go";
// import { FaMoneyCheck } from "react-icons/fa6";
// import { RiSecurePaymentFill } from "react-icons/ri";
// import { MdPayments } from "react-icons/md";
// import { IoMdLogOut } from "react-icons/io";
// import { LiaFileInvoiceSolid } from "react-icons/lia";
// import { FaCashRegister } from "react-icons/fa";
// import { RiLockPasswordFill } from "react-icons/ri";
// import { TbError404 } from "react-icons/tb";

// // ← CHANGED: drop Redux logout, use AuthService instead
// import AuthService from "../services/authService";
// // ^ adjust depth if your AuthService lives somewhere else

// const ForHrSidebar = ({
//   isSidebarCollapsed, activeTab, setActiveTab, handleMouseOver, handleMouseOut,
// }) => {
//   const navigate = useNavigate();
//   const [showEmployeeOptions, setShowEmployeeOptions] = useState(false);
//   const [showReportOptions, setShowReportOptions] = useState(false);
//   const [showPayrollOptions, setShowPayrollOptions] = useState(false);
//   const [showAccountOptions, setShowAccountOptions] = useState(false);
//   const [showAuthOptions, setShowAuthOptions] = useState(false);
//   const [showHrManagementOptions, setShowHrManagementOptions] = useState(false);
//   const [showHiringOptions, setShowHiringOptions] = useState(false);

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, hasSubOptions: true },
//     { title: "Hiring", icon: <FaUserPlus />, hasSubOptions: true },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, hasSubOptions: true },
//     { title: "Reports", icon: <FaFileAlt />, hasSubOptions: true },
//     { title: "Accounts", icon: <FaMoneyCheck />, hasSubOptions: true },
//     { title: "Authentication", icon: <FaLock />, hasSubOptions: true },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <SiReadthedocs /> },
//     { title: "IT Declarations", icon: <IoDocumentAttach /> },
//     { title: "Leaves", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Onboarding", icon: <MdDepartureBoard /> },
//   ];

//   const hiringOptions = [
//     { title: "Job Openings", icon: <FaBriefcase /> },
//     { title: "Applications", icon: <FaClipboardList /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <TbReportSearch /> },
//     { title: "Report Expenses", icon: <GoChecklist /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <RiSecurePaymentFill /> },
//     { title: "Account Expenses", icon: <MdPayments /> },
//     { title: "Account Invoice", icon: <LiaFileInvoiceSolid /> },
//   ];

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
//     { title: "Logout", link: "/login", icon: <IoMdLogOut /> },
//     { title: "Register", link: "/register", icon: <FaCashRegister /> },
//     { title: "Forgot Password", link: "/forget-password", icon: <RiLockPasswordFill /> },
//     { title: "Page 404", link: "/404", icon: <TbError404 /> },
//   ];

//   const handleOptionClick = (option) => {
//     switch (option.title) {
//       case "HR Management": setShowHrManagementOptions(!showHrManagementOptions); break;
//       case "Hiring": setShowHiringOptions(!showHiringOptions); break;
//       case "Employee": setShowEmployeeOptions(!showEmployeeOptions); break;
//       case "Reports": setShowReportOptions(!showReportOptions); break;
//       case "PayRoll": setShowPayrollOptions(!showPayrollOptions); break;
//       case "Accounts": setShowAccountOptions(!showAccountOptions); break;
//       case "Authentication": setShowAuthOptions(!showAuthOptions); break;
//       default: setActiveTab(option.title); break;
//     }
//   };

//   // ← CHANGED: use AuthService, no Redux, no .unwrap()
//   const handleLogout = async () => {
//     try {
//       await AuthService.logout();
//     } catch (error) {
//       console.error("Logout error:", error);
//     } finally {
//       navigate("/login");
//     }
//   };

//   const handleOptionClickNavigate = (authOption) => {
//     if (authOption.title === "Logout") handleLogout();
//     else navigate(authOption.link);
//   };

//   const isOpen = (title) => {
//     if (title === "Employee") return showEmployeeOptions;
//     if (title === "HR Management") return showHrManagementOptions;
//     if (title === "Hiring") return showHiringOptions;
//     if (title === "Reports") return showReportOptions;
//     if (title === "PayRoll") return showPayrollOptions;
//     if (title === "Accounts") return showAccountOptions;
//     if (title === "Authentication") return showAuthOptions;
//     return false;
//   };

//   return (
//     <div className="pr-2">
//       <ul className="pt-3 pr-1">
//         {options.map((option) => (
//           <React.Fragment key={option.title}>
//             <li
//               className={`flex justify-between text-[16px] pl-5 py-3 mb-1 items-center cursor-pointer ${
//                 activeTab === option.title
//                   ? "bg-white rounded-r-full text-[#0098f1]"
//                   : "hover:bg-white hover:text-[#0098f1] hover:rounded-r-full"
//               }`}
//               onClick={() => handleOptionClick(option)}
//               onMouseOver={(event) => handleMouseOver(event, option.title)}
//               onMouseOut={handleMouseOut}
//             >
//               <div className="flex items-center">
//                 {option.icon}
//                 <span className={`pl-2 ${isSidebarCollapsed ? "hidden" : "inline"}`}>
//                   {option.title}
//                 </span>
//               </div>
//               {!isSidebarCollapsed && option.hasSubOptions && (
//                 <span className="pr-5">
//                   {isOpen(option.title) ? <FaChevronUp /> : <FaChevronDown />}
//                 </span>
//               )}
//             </li>

//             {option.title === "HR Management" && showHrManagementOptions && (
//               <ul>
//                 <li
//                   className={`flex justify-between text-[16px] bg-opacity-50 pl-5 py-3 mb-1 cursor-pointer ${
//                     activeTab === "Employee"
//                       ? "bg-white bg-opacity-70 rounded-r-full text-[#0098F1]"
//                       : "hover:bg-white hover:bg-opacity-70 hover:text-[#0098F1] hover:rounded-r-full"
//                   }`}
//                   onClick={() => handleOptionClick({ title: "Employee" })}
//                   onMouseOver={(event) => handleMouseOver(event, "Employee")}
//                   onMouseOut={handleMouseOut}
//                 >
//                   <div className="flex items-center">
//                     <SlPeople />
//                     {!isSidebarCollapsed && <span className="pl-2">Employee</span>}
//                   </div>
//                   {!isSidebarCollapsed && (
//                     <span className="pr-5">
//                       {showEmployeeOptions ? <FaChevronUp /> : <FaChevronDown />}
//                     </span>
//                   )}
//                 </li>
//                 {showEmployeeOptions && (
//                   <ul>
//                     {employeeOptions.map((employeeOption) => (
//                       <li key={employeeOption.title}
//                         className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                           activeTab === employeeOption.title
//                             ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                             : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                         }`}
//                         onClick={() => setActiveTab(employeeOption.title)}
//                         onMouseOver={(event) => handleMouseOver(event, employeeOption.title)}
//                         onMouseOut={handleMouseOut}>
//                         <div className="flex items-center">
//                           {employeeOption.icon}
//                           {!isSidebarCollapsed && <span className="pl-2">{employeeOption.title}</span>}
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </ul>
//             )}

//             {option.title === "Hiring" && showHiringOptions && (
//               <ul>
//                 {hiringOptions.map((hiringOption) => (
//                   <li key={hiringOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === hiringOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => setActiveTab(hiringOption.title)}
//                     onMouseOver={(event) => handleMouseOver(event, hiringOption.title)}
//                     onMouseOut={handleMouseOut}>
//                     <div className="flex items-center">
//                       {hiringOption.icon}
//                       {!isSidebarCollapsed && <span className="pl-2">{hiringOption.title}</span>}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {option.title === "PayRoll" && showPayrollOptions && (
//               <ul>
//                 {payrollOptions.map((payrollOption) => (
//                   <li key={payrollOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === payrollOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => setActiveTab(payrollOption.title)}
//                     onMouseOver={(event) => handleMouseOver(event, payrollOption.title)}
//                     onMouseOut={handleMouseOut}>
//                     <div className="flex items-center">
//                       {payrollOption.icon}
//                       {!isSidebarCollapsed && <span className="pl-2">{payrollOption.title}</span>}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {option.title === "Reports" && showReportOptions && (
//               <ul>
//                 {reportOptions.map((reportOption) => (
//                   <li key={reportOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === reportOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => setActiveTab(reportOption.title)}
//                     onMouseOver={(event) => handleMouseOver(event, reportOption.title)}
//                     onMouseOut={handleMouseOut}>
//                     <div className="flex items-center">
//                       {reportOption.icon}
//                       {!isSidebarCollapsed && <span className="pl-2">{reportOption.title}</span>}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {option.title === "Accounts" && showAccountOptions && (
//               <ul>
//                 {accountOptions.map((accountOption) => (
//                   <li key={accountOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === accountOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => setActiveTab(accountOption.title)}
//                     onMouseOver={(event) => handleMouseOver(event, accountOption.title)}
//                     onMouseOut={handleMouseOut}>
//                     <div className="flex items-center">
//                       {accountOption.icon}
//                       {!isSidebarCollapsed && <span className="pl-2">{accountOption.title}</span>}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {option.title === "Authentication" && showAuthOptions && (
//               <ul>
//                 {authOptions.map((authOption) => (
//                   <li key={authOption.title}
//                     className={`text-[16px] pl-5 py-2 mb-1 cursor-pointer ${
//                       activeTab === authOption.title
//                         ? "bg-white bg-opacity-50 rounded-r-full text-[#0098F1]"
//                         : "hover:bg-white hover:bg-opacity-50 hover:text-[#0098F1] hover:rounded-r-full"
//                     }`}
//                     onClick={() => handleOptionClickNavigate(authOption)}
//                     onMouseOver={(event) => handleMouseOver(event, authOption.title)}
//                     onMouseOut={handleMouseOut}>
//                     <div className="flex items-center">
//                       {authOption.icon}
//                       {!isSidebarCollapsed && <span className="pl-2">{authOption.title}</span>}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </React.Fragment>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ForHrSidebar;



// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaUserFriends, FaMoneyCheckAlt, FaFileAlt, FaLock,
//   FaChevronRight, FaUsers, FaBuilding, FaNewspaper,
//   FaUserPlus, FaBriefcase, FaClipboardList, FaRobot,
// } from "react-icons/fa";
// import { GiPayMoney, GiTakeMyMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment, MdAdminPanelSettings, MdDepartureBoard,
//   MdPayments, MdOutlineSocialDistance,
// } from "react-icons/md";
// import {
//   RiMoneyRupeeCircleFill, RiSecurePaymentFill, RiLockPasswordFill,
// } from "react-icons/ri";
// import { FaMoneyBillTransfer, FaMoneyCheck } from "react-icons/fa6";
// import { TbMoneybag, TbReportSearch, TbError404 } from "react-icons/tb";
// import { SiReadthedocs } from "react-icons/si";
// import { IoDocumentAttach, IoLogOut } from "react-icons/io5";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import { GoChecklist } from "react-icons/go";
// import { LiaFileInvoiceSolid } from "react-icons/lia";
// import { FaCashRegister } from "react-icons/fa";

// import AuthService from "../services/authService";

// const NavItem = ({
//   title, icon, isActive, onClick, isCollapsed,
//   hasSubOptions, isOpen, depth = 0, onMouseOver, onMouseOut,
// }) => {
//   const paddingLeft = isCollapsed
//     ? "px-0 justify-center"
//     : depth === 0 ? "pl-3 pr-2" : depth === 1 ? "pl-5 pr-2" : "pl-7 pr-2";

//   return (
//     <li
//       onClick={onClick}
//       onMouseOver={onMouseOver}
//       onMouseOut={onMouseOut}
//       className={`group mx-2 my-0.5 flex items-center gap-2.5 cursor-pointer rounded-lg transition-all duration-150 py-2 border ${paddingLeft} ${
//         isActive
//           ? "bg-white/25 text-white font-semibold shadow-lg shadow-black/20 border-white/40 backdrop-blur-md"
//           : "text-white/80 hover:bg-white/10 hover:text-white border-transparent hover:border-white/20"
//       } ${depth === 0 ? "text-[13.5px]" : "text-[13px]"}`}
//     >
//       <span className="flex-shrink-0 text-[15px]">{icon}</span>
//       {!isCollapsed && (
//         <>
//           <span className="flex-1 truncate">{title}</span>
//           {hasSubOptions && (
//             <FaChevronRight
//               size={10}
//               className={`flex-shrink-0 opacity-70 transition-transform duration-200 ${
//                 isOpen ? "rotate-90" : ""
//               }`}
//             />
//           )}
//         </>
//       )}
//     </li>
//   );
// };

// const ForHrSidebar = ({
//   isSidebarCollapsed, activeTab, setActiveTab,
//   handleMouseOver, handleMouseOut, expandSidebar,
// }) => {
//   const navigate = useNavigate();
//   const [showEmployeeOptions, setShowEmployeeOptions] = useState(false);
//   const [showReportOptions, setShowReportOptions] = useState(false);
//   const [showPayrollOptions, setShowPayrollOptions] = useState(false);
//   const [showAccountOptions, setShowAccountOptions] = useState(false);
//   const [showAuthOptions, setShowAuthOptions] = useState(false);
//   const [showHrManagementOptions, setShowHrManagementOptions] = useState(false);
//   const [showHiringOptions, setShowHiringOptions] = useState(false);

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, hasSubOptions: true },
//     { title: "Hiring", icon: <FaUserPlus />, hasSubOptions: true },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, hasSubOptions: true },
//     { title: "Reports", icon: <FaFileAlt />, hasSubOptions: true },
//     { title: "Accounts", icon: <FaMoneyCheck />, hasSubOptions: true },
//     { title: "Authentication", icon: <FaLock />, hasSubOptions: true },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <SiReadthedocs /> },
//     { title: "IT Declarations", icon: <IoDocumentAttach /> },
//     { title: "Leaves", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Onboarding", icon: <MdDepartureBoard /> },
//   ];

//   const hiringOptions = [
//     { title: "Job Openings", icon: <FaBriefcase /> },
//     { title: "Applications", icon: <FaClipboardList /> },
//     { title: "Automation", icon: <FaRobot /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <TbReportSearch /> },
//     { title: "Report Expenses", icon: <GoChecklist /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <RiSecurePaymentFill /> },
//     { title: "Account Expenses", icon: <MdPayments /> },
//     { title: "Account Invoice", icon: <LiaFileInvoiceSolid /> },
//   ];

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
//     { title: "Logout", link: "/login", icon: <IoLogOut /> },
//     { title: "Register", link: "/register", icon: <FaCashRegister /> },
//     { title: "Forgot Password", link: "/forget-password", icon: <RiLockPasswordFill /> },
//     { title: "Page 404", link: "/404", icon: <TbError404 /> },
//   ];

//   const groupMap = {
//     "HR Management": [showHrManagementOptions, setShowHrManagementOptions],
//     Hiring: [showHiringOptions, setShowHiringOptions],
//     PayRoll: [showPayrollOptions, setShowPayrollOptions],
//     Reports: [showReportOptions, setShowReportOptions],
//     Accounts: [showAccountOptions, setShowAccountOptions],
//     Authentication: [showAuthOptions, setShowAuthOptions],
//   };

//   const handleOptionClick = (option) => {
//     if (option.hasSubOptions) {
//       if (isSidebarCollapsed && expandSidebar) expandSidebar();
//       const [open, setOpen] = groupMap[option.title] || [];
//       if (setOpen) setOpen(!open);
//     } else {
//       setActiveTab(option.title);
//     }
//   };

//   const handleLogout = async () => {
//     try { await AuthService.logout(); }
//     catch (e) { console.error("Logout error:", e); }
//     finally { navigate("/login"); }
//   };

//   const handleAuthClick = (authOption) => {
//     if (authOption.title === "Logout") handleLogout();
//     else navigate(authOption.link);
//   };

//   const renderGroup = (items, isOpen) =>
//     isOpen && (
//       <ul className="relative">
//         {!isSidebarCollapsed && (
//           <span className="absolute left-[22px] top-1 bottom-1 w-px bg-white/15" aria-hidden />
//         )}
//         {items.map((item) => (
//           <NavItem
//             key={item.title}
//             title={item.title}
//             icon={item.icon}
//             isActive={activeTab === item.title}
//             isCollapsed={isSidebarCollapsed}
//             depth={1}
//             onClick={() => setActiveTab(item.title)}
//             onMouseOver={(e) => handleMouseOver(e, item.title)}
//             onMouseOut={handleMouseOut}
//           />
//         ))}
//       </ul>
//     );

//   return (
//     <div className="pb-4">
//       <ul className="pt-1">
//         {options.map((option) => {
//           const [isOpen] = groupMap[option.title] || [false];
//           return (
//             <React.Fragment key={option.title}>
//               <NavItem
//                 title={option.title}
//                 icon={option.icon}
//                 isActive={activeTab === option.title}
//                 isCollapsed={isSidebarCollapsed}
//                 hasSubOptions={option.hasSubOptions}
//                 isOpen={isOpen}
//                 onClick={() => handleOptionClick(option)}
//                 onMouseOver={(e) => handleMouseOver(e, option.title)}
//                 onMouseOut={handleMouseOut}
//               />

//               {option.title === "HR Management" && renderGroup(employeeOptions, showHrManagementOptions)}
//               {option.title === "Hiring" && renderGroup(hiringOptions, showHiringOptions)}
//               {option.title === "PayRoll" && renderGroup(payrollOptions, showPayrollOptions)}
//               {option.title === "Reports" && renderGroup(reportOptions, showReportOptions)}
//               {option.title === "Accounts" && renderGroup(accountOptions, showAccountOptions)}

//               {option.title === "Authentication" && showAuthOptions && (
//                 <ul className="relative">
//                   {!isSidebarCollapsed && (
//                     <span className="absolute left-[22px] top-1 bottom-1 w-px bg-white/15" aria-hidden />
//                   )}
//                   {authOptions.map((authOption) => (
//                     <NavItem
//                       key={authOption.title}
//                       title={authOption.title}
//                       icon={authOption.icon}
//                       isActive={false}
//                       isCollapsed={isSidebarCollapsed}
//                       depth={1}
//                       onClick={() => handleAuthClick(authOption)}
//                       onMouseOver={(e) => handleMouseOver(e, authOption.title)}
//                       onMouseOut={handleMouseOut}
//                     />
//                   ))}
//                 </ul>
//               )}
//             </React.Fragment>
//           );
//         })}
//       </ul>
//     </div>
//   );
// };

// export default ForHrSidebar;



// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaUserFriends, FaMoneyCheckAlt, FaFileAlt, FaLock,
//   FaChevronRight, FaUsers, FaBuilding, FaNewspaper,
//   FaUserPlus, FaBriefcase, FaClipboardList, FaRobot,
// } from "react-icons/fa";
// import { GiPayMoney, GiTakeMyMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment, MdAdminPanelSettings, MdDepartureBoard,
//   MdPayments, MdOutlineSocialDistance,
// } from "react-icons/md";
// import {
//   RiMoneyRupeeCircleFill, RiSecurePaymentFill, RiLockPasswordFill,
// } from "react-icons/ri";
// import { FaMoneyBillTransfer, FaMoneyCheck } from "react-icons/fa6";
// import { TbMoneybag, TbReportSearch, TbError404 } from "react-icons/tb";
// import { SiReadthedocs } from "react-icons/si";
// import { IoDocumentAttach, IoLogOut } from "react-icons/io5";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import { GoChecklist } from "react-icons/go";
// import { LiaFileInvoiceSolid } from "react-icons/lia";
// import { FaCashRegister } from "react-icons/fa";

// import AuthService from "../services/authService";

// const NavItem = ({
//   title, icon, isActive, onClick, isCollapsed,
//   hasSubOptions, isOpen, depth = 0, onMouseOver, onMouseOut,
// }) => {
//   const paddingLeft = isCollapsed
//     ? "px-0 justify-center"
//     : depth === 0 ? "pl-3 pr-2" : depth === 1 ? "pl-5 pr-2" : "pl-7 pr-2";

//   return (
//     <li
//       onClick={onClick}
//       onMouseOver={onMouseOver}
//       onMouseOut={onMouseOut}
//       className={`group mx-2 my-0.5 flex items-center gap-2.5 cursor-pointer rounded-lg transition-all duration-150 py-2 border ${paddingLeft} ${
//         isActive
//           ? "bg-white/25 text-white font-semibold shadow-lg shadow-black/20 border-white/40 backdrop-blur-md"
//           : "text-white/80 hover:bg-white/10 hover:text-white border-transparent hover:border-white/20"
//       } ${depth === 0 ? "text-[13.5px]" : "text-[13px]"}`}
//     >
//       <span className={`flex-shrink-0 text-[15px] ${isActive ? "text-white" : "text-white/70 group-hover:text-white"}`}>
//         {icon}
//       </span>
//       {!isCollapsed && (
//         <>
//           <span className="flex-1 truncate">{title}</span>
//           {hasSubOptions && (
//             <FaChevronRight
//               size={10}
//               className={`flex-shrink-0 opacity-70 transition-transform duration-200 ${
//                 isOpen ? "rotate-90" : ""
//               }`}
//             />
//           )}
//         </>
//       )}
//     </li>
//   );
// };

// const ForHrSidebar = ({
//   isSidebarCollapsed, activeTab, setActiveTab,
//   handleMouseOver, handleMouseOut, expandSidebar,
// }) => {
//   const navigate = useNavigate();
//   const [showEmployeeOptions, setShowEmployeeOptions] = useState(false);
//   const [showReportOptions, setShowReportOptions] = useState(false);
//   const [showPayrollOptions, setShowPayrollOptions] = useState(false);
//   const [showAccountOptions, setShowAccountOptions] = useState(false);
//   const [showAuthOptions, setShowAuthOptions] = useState(false);
//   const [showHrManagementOptions, setShowHrManagementOptions] = useState(false);
//   const [showHiringOptions, setShowHiringOptions] = useState(false);

//   const options = [
//     { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//     { title: "Holiday", icon: <FaCalendarAlt /> },
//     { title: "Events", icon: <FaCalendarCheck /> },
//     { title: "Activities", icon: <FaTasks /> },
//     { title: "Posts", icon: <FaNewspaper /> },
//     { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//     { title: "HR Management", icon: <FaUserFriends />, hasSubOptions: true },
//     { title: "Hiring", icon: <FaUserPlus />, hasSubOptions: true },
//     { title: "PayRoll", icon: <FaMoneyCheckAlt />, hasSubOptions: true },
//     { title: "Reports", icon: <FaFileAlt />, hasSubOptions: true },
//     { title: "Accounts", icon: <FaMoneyCheck />, hasSubOptions: true },
//     { title: "Authentication", icon: <FaLock />, hasSubOptions: true },
//   ];

//   const employeeOptions = [
//     { title: "All Employees", icon: <FaUsers /> },
//     { title: "Compensation", icon: <SiReadthedocs /> },
//     { title: "IT Declarations", icon: <IoDocumentAttach /> },
//     { title: "Leaves", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp password Request", icon: <BsCalendar2CheckFill /> },
//     { title: "Emp Attendance", icon: <FaCalendarCheck /> },
//     { title: "Department", icon: <FaBuilding /> },
//     { title: "Onboarding", icon: <MdDepartureBoard /> },
//   ];

//   const hiringOptions = [
//     { title: "Job Openings", icon: <FaBriefcase /> },
//     { title: "Applications", icon: <FaClipboardList /> },
//     { title: "Automation", icon: <FaRobot /> },
//   ];

//   const reportOptions = [
//     { title: "Report Invoice", icon: <TbReportSearch /> },
//     { title: "Report Expenses", icon: <GoChecklist /> },
//   ];

//   const accountOptions = [
//     { title: "Account Payment", icon: <RiSecurePaymentFill /> },
//     { title: "Account Expenses", icon: <MdPayments /> },
//     { title: "Account Invoice", icon: <LiaFileInvoiceSolid /> },
//   ];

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
//     { title: "Logout", link: "/login", icon: <IoLogOut /> },
//     { title: "Register", link: "/register", icon: <FaCashRegister /> },
//     { title: "Forgot Password", link: "/forget-password", icon: <RiLockPasswordFill /> },
//     { title: "Page 404", link: "/404", icon: <TbError404 /> },
//   ];

//   const groupMap = {
//     "HR Management": [showHrManagementOptions, setShowHrManagementOptions],
//     Hiring: [showHiringOptions, setShowHiringOptions],
//     PayRoll: [showPayrollOptions, setShowPayrollOptions],
//     Reports: [showReportOptions, setShowReportOptions],
//     Accounts: [showAccountOptions, setShowAccountOptions],
//     Authentication: [showAuthOptions, setShowAuthOptions],
//   };

//   const handleOptionClick = (option) => {
//     if (option.hasSubOptions) {
//       if (isSidebarCollapsed && expandSidebar) expandSidebar();
//       const [open, setOpen] = groupMap[option.title] || [];
//       if (setOpen) setOpen(!open);
//     } else {
//       setActiveTab(option.title);
//     }
//   };

//   const handleLogout = async () => {
//     try { await AuthService.logout(); }
//     catch (e) { console.error("Logout error:", e); }
//     finally { navigate("/login"); }
//   };

//   const handleAuthClick = (authOption) => {
//     if (authOption.title === "Logout") handleLogout();
//     else navigate(authOption.link);
//   };

//   const renderGroup = (items, isOpen) =>
//     isOpen && (
//       <ul className="relative">
//         {!isSidebarCollapsed && (
//           <span className="absolute left-[22px] top-1 bottom-1 w-px bg-white/15" aria-hidden />
//         )}
//         {items.map((item) => (
//           <NavItem
//             key={item.title}
//             title={item.title}
//             icon={item.icon}
//             isActive={activeTab === item.title}
//             isCollapsed={isSidebarCollapsed}
//             depth={1}
//             onClick={() => setActiveTab(item.title)}
//             onMouseOver={(e) => handleMouseOver(e, item.title)}
//             onMouseOut={handleMouseOut}
//           />
//         ))}
//       </ul>
//     );

//   return (
//     <div className="pb-4">
//       <ul className="pt-1">
//         {options.map((option) => {
//           const [isOpen] = groupMap[option.title] || [false];
//           return (
//             <React.Fragment key={option.title}>
//               <NavItem
//                 title={option.title}
//                 icon={option.icon}
//                 isActive={activeTab === option.title}
//                 isCollapsed={isSidebarCollapsed}
//                 hasSubOptions={option.hasSubOptions}
//                 isOpen={isOpen}
//                 onClick={() => handleOptionClick(option)}
//                 onMouseOver={(e) => handleMouseOver(e, option.title)}
//                 onMouseOut={handleMouseOut}
//               />

//               {option.title === "HR Management" && renderGroup(employeeOptions, showHrManagementOptions)}
//               {option.title === "Hiring" && renderGroup(hiringOptions, showHiringOptions)}
//               {option.title === "PayRoll" && renderGroup(payrollOptions, showPayrollOptions)}
//               {option.title === "Reports" && renderGroup(reportOptions, showReportOptions)}
//               {option.title === "Accounts" && renderGroup(accountOptions, showAccountOptions)}

//               {option.title === "Authentication" && showAuthOptions && (
//                 <ul className="relative">
//                   {!isSidebarCollapsed && (
//                     <span className="absolute left-[22px] top-1 bottom-1 w-px bg-white/15" aria-hidden />
//                   )}
//                   {authOptions.map((authOption) => (
//                     <NavItem
//                       key={authOption.title}
//                       title={authOption.title}
//                       icon={authOption.icon}
//                       isActive={false}
//                       isCollapsed={isSidebarCollapsed}
//                       depth={1}
//                       onClick={() => handleAuthClick(authOption)}
//                       onMouseOver={(e) => handleMouseOver(e, authOption.title)}
//                       onMouseOut={handleMouseOut}
//                     />
//                   ))}
//                 </ul>
//               )}
//             </React.Fragment>
//           );
//         })}
//       </ul>
//     </div>
//   );
// };

// export default ForHrSidebar;



// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
//   FaUserFriends, FaMoneyCheckAlt, FaFileAlt, FaLock,
//   FaChevronRight, FaUsers, FaBuilding, FaNewspaper,
//   FaUserPlus, FaBriefcase, FaClipboardList, FaRobot,
// } from "react-icons/fa";
// import { GiPayMoney, GiTakeMyMoney } from "react-icons/gi";
// import {
//   MdOutlinePayment, MdAdminPanelSettings, MdDepartureBoard,
//   MdPayments, MdOutlineSocialDistance,
// } from "react-icons/md";
// import {
//   RiMoneyRupeeCircleFill, RiSecurePaymentFill, RiLockPasswordFill,
// } from "react-icons/ri";
// import { FaMoneyBillTransfer, FaMoneyCheck } from "react-icons/fa6";
// import { TbMoneybag, TbReportSearch, TbError404 } from "react-icons/tb";
// import { SiReadthedocs } from "react-icons/si";
// import { IoDocumentAttach, IoLogOut } from "react-icons/io5";
// import { BsCalendar2CheckFill } from "react-icons/bs";
// import { GoChecklist } from "react-icons/go";
// import { LiaFileInvoiceSolid } from "react-icons/lia";
// import { FaCashRegister } from "react-icons/fa";

// import AuthService from "../services/authService";
// import { usePermissionsContext } from "../context/PermissionsContext";

// /* ─────────────── NavItem ─────────────── */
// const NavItem = ({
//   title, icon, isActive, onClick, isCollapsed,
//   hasSubOptions, isOpen, depth = 0, onMouseOver, onMouseOut,
// }) => {
//   const paddingLeft = isCollapsed
//     ? "px-0 justify-center"
//     : depth === 0 ? "pl-3 pr-2" : depth === 1 ? "pl-5 pr-2" : "pl-7 pr-2";

//   return (
//     <li
//       onClick={onClick}
//       onMouseOver={onMouseOver}
//       onMouseOut={onMouseOut}
//       className={`group mx-2 my-0.5 flex items-center gap-2.5 cursor-pointer rounded-lg transition-all duration-150 py-2 border ${paddingLeft} ${
//         isActive
//           ? "bg-white/25 text-white font-semibold shadow-lg shadow-black/20 border-white/40 backdrop-blur-md"
//           : "text-white/80 hover:bg-white/10 hover:text-white border-transparent hover:border-white/20"
//       } ${depth === 0 ? "text-[13.5px]" : "text-[13px]"}`}
//     >
//       <span className={`flex-shrink-0 text-[15px] ${isActive ? "text-white" : "text-white/70 group-hover:text-white"}`}>
//         {icon}
//       </span>
//       {!isCollapsed && (
//         <>
//           <span className="flex-1 truncate">{title}</span>
//           {hasSubOptions && (
//             <FaChevronRight
//               size={10}
//               className={`flex-shrink-0 opacity-70 transition-transform duration-200 ${
//                 isOpen ? "rotate-90" : ""
//               }`}
//             />
//           )}
//         </>
//       )}
//     </li>
//   );
// };

// /* ─────────────── Group permission maps ─────────────── */
// // Each item carries the permission key(s) that gate it.
// // A row with `anyOf: [...]` is shown if the user has ANY of the keys.
// // A row with `required: "..."` is shown if the user has the exact key.

// const HR_TOP = [
//   { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
//   { title: "Holiday", icon: <FaCalendarAlt /> },
//   { title: "Events", icon: <FaCalendarCheck /> },
//   { title: "Activities", icon: <FaTasks /> },
//   { title: "Posts", icon: <FaNewspaper /> },
//   { title: "HR Social", icon: <MdOutlineSocialDistance /> },
//   {
//     title: "HR Management",
//     icon: <FaUserFriends />,
//     hasSubOptions: true,
//     anyOf: ["employees.list", "employees.create", "employees.import"],
//   },
//   {
//     title: "Hiring",
//     icon: <FaUserPlus />,
//     hasSubOptions: true,
//     anyOf: ["employees.onboarding", "employees.list"],
//   },
//   {
//     title: "PayRoll",
//     icon: <FaMoneyCheckAlt />,
//     hasSubOptions: true,
//     anyOf: [
//       "payroll.create", "payroll.summary", "payroll.settings",
//       "payroll.payslips", "payroll.settlements",
//       "payroll.employee_detailed_report",
//     ],
//   },
//   {
//     title: "Reports",
//     icon: <FaFileAlt />,
//     hasSubOptions: true,
//     anyOf: [
//       "payroll.cash_report", "payroll.allowances_report",
//       "payroll.deductions_report",
//     ],
//   },
//   {
//     title: "Accounts",
//     icon: <FaMoneyCheck />,
//     hasSubOptions: true,
//     anyOf: [
//       "payroll.advances_loans", "payroll.settlements",
//       "payroll.cash_report",
//     ],
//   },
//   { title: "Authentication", icon: <FaLock />, hasSubOptions: true },
// ];

// const EMPLOYEE_SUB = [
//   { title: "All Employees", icon: <FaUsers />, required: "employees.list" },
//   { title: "Compensation", icon: <SiReadthedocs />, required: "employees.compensation" },
//   { title: "IT Declarations", icon: <IoDocumentAttach />, required: "employees.it_declarations" },
//   { title: "Leaves", icon: <BsCalendar2CheckFill />, anyOf: ["hr.my_requests", "hr.company_requests"] },
//   { title: "Emp password Request", icon: <BsCalendar2CheckFill />, required: "admin.users" },
//   { title: "Emp Attendance", icon: <FaCalendarCheck />, required: "attendance.report" },
//   { title: "Department", icon: <FaBuilding />, required: "employees.list" },
//   { title: "Onboarding", icon: <MdDepartureBoard />, required: "employees.onboarding" },
// ];

// const HIRING_SUB = [
//   { title: "Job Openings", icon: <FaBriefcase />, required: "employees.onboarding" },
//   { title: "Applications", icon: <FaClipboardList />, required: "employees.list" },
//   { title: "Automation", icon: <FaRobot />, required: "employees.broadcast_notification" },
// ];

// const REPORT_SUB = [
//   { title: "Report Invoice", icon: <TbReportSearch />, required: "payroll.cash_report" },
//   { title: "Report Expenses", icon: <GoChecklist />, required: "payroll.deductions_report" },
// ];

// const ACCOUNT_SUB = [
//   { title: "Account Payment", icon: <RiSecurePaymentFill />, required: "payroll.cash_report" },
//   { title: "Account Expenses", icon: <MdPayments />, required: "payroll.allowances_report" },
//   { title: "Account Invoice", icon: <LiaFileInvoiceSolid />, required: "payroll.settlements" },
// ];

// const PAYROLL_SUB = [
//   { title: "DashBoard", icon: <TbMoneybag />, anyOf: ["payroll.create", "payroll.summary"] },
//   { title: "Run payroll", icon: <GiPayMoney />, required: "payroll.create" },
//   { title: "Payroll Summary", icon: <MdOutlinePayment />, required: "payroll.summary" },
//   { title: "Payroll settings", icon: <MdAdminPanelSettings />, required: "payroll.settings" },
//   { title: "Payslips", icon: <RiMoneyRupeeCircleFill />, required: "payroll.payslips" },
//   { title: "Settlements", icon: <FaMoneyBillTransfer />, required: "payroll.settlements" },
//   { title: "Payroll Forms", icon: <GiTakeMyMoney />, required: "payroll.forms" },
// ];

// const AUTH_SUB = [
//   { title: "Logout", link: "/login", icon: <IoLogOut /> },
//   { title: "Register", link: "/register", icon: <FaCashRegister /> },
//   { title: "Forgot Password", link: "/forget-password", icon: <RiLockPasswordFill /> },
//   { title: "Page 404", link: "/404", icon: <TbError404 /> },
// ];

// /* ─────────────── ForHrSidebar ─────────────── */
// const ForHrSidebar = ({
//   isSidebarCollapsed, activeTab, setActiveTab,
//   handleMouseOver, handleMouseOut, expandSidebar,
// }) => {
//   const navigate = useNavigate();
//   const { loading, isFullAccess, permissions } = usePermissionsContext();

//   const [showEmployeeOptions, setShowEmployeeOptions] = useState(false);
//   const [showReportOptions, setShowReportOptions] = useState(false);
//   const [showPayrollOptions, setShowPayrollOptions] = useState(false);
//   const [showAccountOptions, setShowAccountOptions] = useState(false);
//   const [showAuthOptions, setShowAuthOptions] = useState(false);
//   const [showHrManagementOptions, setShowHrManagementOptions] = useState(false);
//   const [showHiringOptions, setShowHiringOptions] = useState(false);

//   const groupMap = {
//     "HR Management": [showHrManagementOptions, setShowHrManagementOptions],
//     Hiring: [showHiringOptions, setShowHiringOptions],
//     PayRoll: [showPayrollOptions, setShowPayrollOptions],
//     Reports: [showReportOptions, setShowReportOptions],
//     Accounts: [showAccountOptions, setShowAccountOptions],
//     Authentication: [showAuthOptions, setShowAuthOptions],
//   };

//   /* Permission helpers */
//   const allowed = (item) => {
//     if (!item) return true;
//     if (item.title === "Authentication") return true; // always visible
//     if (isFullAccess) return true;
//     if (item.required) return !!permissions[item.required];
//     if (item.anyOf) return item.anyOf.some((k) => permissions[k]);
//     return true;
//   };

//   const visible = (items) => items.filter(allowed);

//   const handleOptionClick = (option) => {
//     if (option.hasSubOptions) {
//       if (isSidebarCollapsed && expandSidebar) expandSidebar();
//       const [open, setOpen] = groupMap[option.title] || [];
//       if (setOpen) setOpen(!open);
//     } else {
//       setActiveTab(option.title);
//     }
//   };

//   const handleLogout = async () => {
//     try { await AuthService.logout(); }
//     catch (e) { console.error("Logout error:", e); }
//     finally { navigate("/login"); }
//   };

//   const handleAuthClick = (authOption) => {
//     if (authOption.title === "Logout") handleLogout();
//     else navigate(authOption.link);
//   };

//   const renderGroup = (items, isOpen) => {
//     const rows = visible(items);
//     if (!isOpen || rows.length === 0) return null;
//     return (
//       <ul className="relative">
//         {!isSidebarCollapsed && (
//           <span className="absolute left-[22px] top-1 bottom-1 w-px bg-white/15" aria-hidden />
//         )}
//         {rows.map((item) => (
//           <NavItem
//             key={item.title}
//             title={item.title}
//             icon={item.icon}
//             isActive={activeTab === item.title}
//             isCollapsed={isSidebarCollapsed}
//             depth={1}
//             onClick={() => setActiveTab(item.title)}
//             onMouseOver={(e) => handleMouseOver(e, item.title)}
//             onMouseOut={handleMouseOut}
//           />
//         ))}
//       </ul>
//     );
//   };

//   if (loading) {
//     return (
//       <div className="px-3 py-4 text-[12px] text-white/60 text-center">
//         Loading…
//       </div>
//     );
//   }

//   const visibleTop = visible(HR_TOP);

//   return (
//     <div className="pb-4">
//       <ul className="pt-1">
//         {visibleTop.map((option) => {
//           const [isOpen] = groupMap[option.title] || [false];
//           return (
//             <React.Fragment key={option.title}>
//               <NavItem
//                 title={option.title}
//                 icon={option.icon}
//                 isActive={activeTab === option.title}
//                 isCollapsed={isSidebarCollapsed}
//                 hasSubOptions={option.hasSubOptions}
//                 isOpen={isOpen}
//                 onClick={() => handleOptionClick(option)}
//                 onMouseOver={(e) => handleMouseOver(e, option.title)}
//                 onMouseOut={handleMouseOut}
//               />

//               {option.title === "HR Management" && renderGroup(EMPLOYEE_SUB, showHrManagementOptions)}
//               {option.title === "Hiring"        && renderGroup(HIRING_SUB, showHiringOptions)}
//               {option.title === "PayRoll"       && renderGroup(PAYROLL_SUB, showPayrollOptions)}
//               {option.title === "Reports"       && renderGroup(REPORT_SUB, showReportOptions)}
//               {option.title === "Accounts"      && renderGroup(ACCOUNT_SUB, showAccountOptions)}

//               {option.title === "Authentication" && showAuthOptions && (
//                 <ul className="relative">
//                   {!isSidebarCollapsed && (
//                     <span className="absolute left-[22px] top-1 bottom-1 w-px bg-white/15" aria-hidden />
//                   )}
//                   {AUTH_SUB.map((authOption) => (
//                     <NavItem
//                       key={authOption.title}
//                       title={authOption.title}
//                       icon={authOption.icon}
//                       isActive={false}
//                       isCollapsed={isSidebarCollapsed}
//                       depth={1}
//                       onClick={() => handleAuthClick(authOption)}
//                       onMouseOver={(e) => handleMouseOver(e, authOption.title)}
//                       onMouseOut={handleMouseOut}
//                     />
//                   ))}
//                 </ul>
//               )}
//             </React.Fragment>
//           );
//         })}
//       </ul>
//     </div>
//   );
// };

// export default ForHrSidebar;



/* eslint-disable react/prop-types */
// src/components/ForHrSidebar.jsx
import React from "react";
import {
  FaTachometerAlt, FaCalendarAlt, FaCalendarCheck, FaTasks,
  FaUserFriends, FaMoneyCheckAlt, FaFileAlt, FaLock,
  FaNewspaper, FaUserPlus, FaUsers, FaBuilding, FaUserCircle,
  FaEnvelopeOpenText, FaShieldAlt, FaClock, FaPlaneDeparture,
  FaRegCalendarAlt, FaHourglassHalf, FaMoneyBillWave, FaReceipt,
  FaHandHoldingUsd, FaUserGraduate,
} from "react-icons/fa";
import { MdOutlineSocialDistance } from "react-icons/md";
import { usePermissionsContext } from "../context/PermissionsContext";

const NavItem = ({
  title, icon, isActive, onClick, isCollapsed, onMouseOver, onMouseOut,
}) => (
  <li
    onClick={onClick}
    onMouseOver={onMouseOver}
    onMouseOut={onMouseOut}
    className={`group mx-2 my-0.5 flex items-center gap-3 cursor-pointer rounded-xl transition-all duration-200 py-2.5 border ${
      isCollapsed ? "px-0 justify-center" : "pl-3 pr-2"
    }`}
    style={{
      background: isActive ? "var(--glass-active)" : "transparent",
      borderColor: isActive ? "rgba(var(--primary-rgb), 0.3)" : "transparent",
      color: isActive ? "var(--primary)" : "var(--glass-text)",
    }}
    onMouseEnter={(e) => {
      if (!isActive) e.currentTarget.style.background = "var(--glass-hover)";
    }}
    onMouseLeave={(e) => {
      if (!isActive) e.currentTarget.style.background = "transparent";
    }}
  >
    <span
      className="flex-shrink-0 text-[15px] transition-colors"
      style={{ color: isActive ? "var(--primary)" : "var(--glass-text-muted)" }}
    >
      {icon}
    </span>
    {!isCollapsed && <span className="flex-1 truncate text-[13.5px] font-medium">{title}</span>}
  </li>
);

const SectionLabel = ({ children, collapsed }) => {
  if (collapsed) return <div className="my-4 h-px mx-4" style={{ background: "var(--glass-border)" }} />;
  return (
    <div className="mt-6 mb-2 px-5 text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "var(--glass-text-muted)" }}>
      {children}
    </div>
  );
};

const MENU_SECTIONS = [
  {
    label: "Overview",
    items: [
      { title: "Hr Dashboard", icon: <FaTachometerAlt /> },
    ],
  },
  {
    label: "Core HR",
    items: [
      { title: "Onboarding",       icon: <FaUserGraduate />,       required: "employees.onboarding" },
      { title: "All Employees",    icon: <FaUsers />,              required: "employees.list" },
      { title: "Company Profile",  icon: <FaBuilding />,           required: "employees.list" },
      { title: "My Profile",       icon: <FaUserCircle />,         always: true },
      { title: "Leaves",           icon: <FaEnvelopeOpenText />,   anyOf: ["hr.my_requests", "hr.company_requests"] },
      { title: "Insurance",        icon: <FaShieldAlt />,          always: true },
    ],
  },
  {
    label: "Time & Attendance",
    items: [
      { title: "Emp Attendance",   icon: <FaClock />,              required: "attendance.report" },
      { title: "Leave",            icon: <FaPlaneDeparture />,     anyOf: ["hr.my_requests", "hr.company_requests"] },
      { title: "Holiday Calendar", icon: <FaRegCalendarAlt />,     always: true },
      { title: "Timesheet",        icon: <FaHourglassHalf />,      required: "attendance.report" },
    ],
  },
  {
    label: "Payroll & Expenses",
    items: [
      {
        title: "Payroll",
        icon: <FaMoneyBillWave />,
        hasSubOptions: true,
        anyOf: [
          "payroll.create", "payroll.summary", "payroll.settings",
          "payroll.payslips", "payroll.settlements",
        ],
      },
      { title: "Expense",          icon: <FaReceipt />,            anyOf: ["payroll.allowances_report", "payroll.cash_report"] },
      { title: "Loans",            icon: <FaHandHoldingUsd />,     required: "payroll.advances_loans" },
    ],
  },
  {
    label: "Talent",
    items: [
      {
        title: "Hiring",
        icon: <FaUserPlus />,
        hasSubOptions: true,
        anyOf: ["employees.onboarding", "employees.list"],
      },
      { title: "HR Management",    icon: <FaUserFriends />,        hasSubOptions: true, anyOf: ["employees.list", "employees.create", "employees.import"] },
      { title: "Posts",            icon: <FaNewspaper />,          always: true },
      { title: "HR Social",        icon: <MdOutlineSocialDistance />, always: true },
      { title: "Activities",       icon: <FaTasks />,              always: true },
      { title: "Events",           icon: <FaCalendarCheck />,      always: true },
    ],
  },
  {
    label: "Reports & Accounts",
    items: [
      { title: "Reports",          icon: <FaFileAlt />,            hasSubOptions: true, anyOf: ["payroll.cash_report", "payroll.allowances_report", "payroll.deductions_report"] },
      { title: "Accounts",         icon: <FaMoneyBillWave />,      hasSubOptions: true, anyOf: ["payroll.advances_loans", "payroll.settlements", "payroll.cash_report"] },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Authentication",   icon: <FaLock />,               hasSubOptions: true, always: true },
    ],
  },
];

const ForHrSidebar = ({
  isSidebarCollapsed, activeTab, setActiveTab,
  handleMouseOver, handleMouseOut, expandSidebar,
  onSelectGroup,
}) => {
  const { loading, isFullAccess, permissions } = usePermissionsContext();

  const allowed = (item) => {
    if (item.always) return true;
    if (item.title === "Authentication") return true;
    if (isFullAccess) return true;
    if (item.required) return !!permissions[item.required];
    if (item.anyOf) return item.anyOf.some((k) => permissions[k]);
    return true;
  };

  const handleRowClick = (option) => {
    if (option.hasSubOptions) {
      if (isSidebarCollapsed && expandSidebar) expandSidebar();
      onSelectGroup?.(option.title);
    } else {
      setActiveTab(option.title);
    }
  };

  if (loading) {
    return (
      <div className="px-3 py-6 flex flex-col items-center gap-2">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-t-transparent" style={{ borderColor: "var(--glass-text-muted)", borderTopColor: "transparent" }} />
        <span className="text-[11px]" style={{ color: "var(--glass-text-muted)" }}>Loading…</span>
      </div>
    );
  }

  return (
    <div className="pb-6">
      {MENU_SECTIONS.map((section) => {
        const rows = section.items.filter(allowed);
        if (rows.length === 0) return null;

        return (
          <React.Fragment key={section.label}>
            <SectionLabel collapsed={isSidebarCollapsed}>{section.label}</SectionLabel>
            <ul>
              {rows.map((option) => (
                <NavItem
                  key={option.title}
                  title={option.title}
                  icon={option.icon}
                  isActive={activeTab === option.title}
                  isCollapsed={isSidebarCollapsed}
                  onClick={() => handleRowClick(option)}
                  onMouseOver={(e) => handleMouseOver(e, option.title)}
                  onMouseOut={handleMouseOut}
                />
              ))}
            </ul>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ForHrSidebar;