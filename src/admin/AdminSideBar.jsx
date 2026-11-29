// import React, { useState, useEffect } from "react";
// import { IoMdMenu } from "react-icons/io";
// import profile from "../adminAssets/profile/boy.png";
// import AdminNavBar from "./AdminNavBar";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";
// import { MdManageAccounts, MdOutlinePayment } from "react-icons/md";
// import { FaUser, FaInbox, FaTasks } from "react-icons/fa";
// import { RiMoneyRupeeCircleFill, RiBankFill } from "react-icons/ri";
// import { HiOutlineDocumentReport } from "react-icons/hi";
// import CompanySettingsNavigation from "./options/company_settings/CompanySettingsNavigation";
// import CompanyInformation from "./options/company_info/CompanyInformation";

// import User from "./options/users/User";
// import Roles from "./options/roles/Roles";
// // import Payrolldashboard from "./options/pay_roll/payroll_dashboard/payrolldashboard";

// // import Settlement from "./options/pay_roll/settlement/Settlements";
// // import PaySlips from "./options/pay_roll/paySlips/PaySlips";
// // import PayRollSummary from "./options/pay_roll/payrollSummary/PayrollSummary";
// // import PayRollSettings from "./options/pay_roll/payroll_setting/PayrollSettings";

// // import RunPayRoll from "./options/pay_roll/runPayRoll/RunPayroll";
// import AccountDetails from "./options/accountdetailes/AccountDetails";
// import { FaUserCircle } from "react-icons/fa";
// import { FaPeopleGroup } from "react-icons/fa6";
// import Support from "./options/support/Support";
// import { GiPayMoney } from "react-icons/gi";

// import { MdAdminPanelSettings } from "react-icons/md";
// // import { RiMoneyRupeeCircleFill } from "react-icons/ri";
// import { FaMoneyBillTransfer } from "react-icons/fa6";
// import { GiTakeMyMoney } from "react-icons/gi";
// import { TbMoneybag } from "react-icons/tb";

// const AdminSideBar = () => {
//   // Load from localStorage or use default values
//   const [activeTab, setActiveTab] = useState(
//     localStorage.getItem("ADMIN_ACTIVE_TAB") || "Company Information"
//   );
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [profileImage, setProfileImage] = useState(profile);
//   const [openDropdown, setOpenDropdown] = useState(
//     localStorage.getItem("ADMIN_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) {
//         setIsSidebarCollapsed(true);
//       }
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   const handleIconClick = (iconTitle) => {
//     setActiveTab(iconTitle);
//     localStorage.setItem("ADMIN_ACTIVE_TAB", iconTitle); // Store the active tab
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

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setProfileImage(e.target.result); // Set the image URL
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => {
//     document.getElementById("fileInput").click();
//   };
//   const options = [
//     { title: "Company Information", icon: <IoInformationCircle /> },
//     { title: "Account Details", icon: <MdManageAccounts /> },
//     { title: "Company Settings", icon: <IoSettings /> },
//     { title: "Roles", icon: <FaPeopleGroup /> },
//     { title: "User", icon: <FaUserCircle /> },
//     // {
//     //   title: "Payroll",
//     //   icon: <MdOutlinePayment />,
//     //   subOptions: [
//     //     { name: "DashBoard", icon: <TbMoneybag /> },
//     //     { name: "Run payroll", icon: <GiPayMoney /> },
//     //     { name: "Payroll Summary", icon: <HiOutlineDocumentReport /> },
//     //     { name: "Payroll settings", icon: <MdAdminPanelSettings /> },
//     //     { name: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
//     //     { name: "Settlements", icon: <FaMoneyBillTransfer /> },
//     //     // { name: "Payroll Forms", icon: <GiTakeMyMoney /> },
//     //   ],
//     // },
//     { title: "Support", icon: <FaInbox /> },
//   ];

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("ADMIN_OPEN_DROPDOWN", newDropdownState); // Store dropdown state
//     } else {
//       localStorage.setItem("ADMIN_ACTIVE_TAB", option.title);
//       setActiveTab(option.title);
//       setOpenDropdown(""); // Close any open dropdown
//       localStorage.removeItem("ADMIN_OPEN_DROPDOWN"); // Clear stored dropdown state
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     localStorage.setItem("ADMIN_ACTIVE_TAB", subOption.name);
//     setActiveTab(subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) {
//       setIsSidebarCollapsed(!isSidebarCollapsed);
//     }
//   };

//   return (
//     <div className="relative bg-[#e65f2b] bg-opacity-10">
//       <AdminNavBar onIconClick={handleIconClick} options={options} />
//       <div
//         style={{
//           backgroundImage: "linear-gradient(to bottom, #E65F2B, #FFC252)",
//         }}
//         className={`flex flex-col h-screen fixed mr-20 transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 h-screen fixed top-0 overflow-x-hidden overflow-y-auto scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
//       >
//         <div className="flex flex-col pr-4 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <IoMdMenu
//               className="text-white h-[30px] absolute top-4 cursor-pointer"
//               onClick={toggleSidebar}
//             />
//           </div>
//           <div>
//             {!isSidebarCollapsed && (
//               <>
//                 <div className="flex items-center   w-64 relative top-0 pb-4 px-2">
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
//                   <p className="text-[16px] leading-4   font-bold text-wrap text-white pb-8 pl-2">
//                     {/* Welcome{" "} */}
//                     {/* {auth.employee
//                       ? auth.employee.firstName.toUpperCase() +
//                         " " +
//                         auth.employee.lastName.toUpperCase()
//                       : "User Name"} */}
//                     Admin Name
//                   </p>
//                 </div>
//                 <div className=" flex relative bottom-10 left-14">
//                   <p className="text-[16px] leading-4 text-wrap w-[180px]   text-white pl-2">
//                     {/* {auth.employee
//                       ? auth.employee.designation
//                       : "user designation"} */}
//                     Admin Designation
//                   </p>
//                 </div>
//               </>
//             )}
//           </div>
//           <div className="flex bg-transparent flex-col">
//             {options.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${
//                   activeTab === option.title ||
//                   (option.subOptions && openDropdown === option.title)
//                     ? "bg-white text-[#e65f2b] rounded-r-3xl"
//                     : "hover:bg-white hover:text-[#e65f2b] rounded-r-3xl"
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
//                   {!isSidebarCollapsed && option.subOptions && (
//                     <span className="ml-auto">
//                       {openDropdown === option.title ? "▲" : "▼"}
//                     </span>
//                   )}
//                 </div>

//                 {option.subOptions && openDropdown === option.title && (
//                   <ul className="text-[#e65f2b] pr-2 rounded-br-3xl bg-transparent transition-all duration-1000">
//                     {option.subOptions.map((subOption, subIndex) => (
//                       <li
//                         key={subIndex}
//                         className={`py-2 my-1 text-nowrap pl-4 flex items-center cursor-pointer ${
//                           activeTab === subOption.name
//                             ? "bg-[#e65f2b] bg-opacity-20 rounded-r-full"
//                             : "hover:bg-[#e65f2b] hover:bg-opacity-20  hover:rounded-r-full"
//                         }`}
//                         onClick={(event) =>
//                           handleSubOptionClick(event, subOption)
//                         }
//                         onMouseOver={(event) =>
//                           handleSubOptionMouseOver(event, subOption.name)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         {subOption.icon}
//                         {!isSidebarCollapsed && (
//                           <span className="ml-2">{subOption.name}</span>
//                         )}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div
//         className={`flex-1 py-4 overflow-y-auto transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         <div className="">
//           {activeTab === "Company Settings" && <CompanySettingsNavigation />}
//           {activeTab === "Company Information" && <CompanyInformation />}
//           {activeTab === "User" && <User />}
//           {activeTab === "Roles" && <Roles />}
//           {activeTab === "Account Details" && <AccountDetails />}

//           {activeTab === "DashBoard" && <Payrolldashboard />}
//           {activeTab === "Run payroll" && <RunPayRoll />}
//           {activeTab === "Payroll Summary" && <PayRollSummary />}
//           {activeTab === "Payroll settings" && <PayRollSettings />}
//           {activeTab === "Settlements" && <Settlement />}

//           {activeTab === "Payslips" && <PaySlips />}
//           {activeTab === "Support" && <Support />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="absolute bg-white text-[#e65f2b] p-2 rounded-md shadow-lg z-50"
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

// export default AdminSideBar;









// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import profileFallback from "../adminAssets/profile/boy.png";
// import AdminNavBar from "./AdminNavBar";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";
// import { MdManageAccounts } from "react-icons/md";
// import { FaInbox, FaUserCircle } from "react-icons/fa";
// import { FaPeopleGroup } from "react-icons/fa6";
// import CompanySettingsNavigation from "./options/company_settings/CompanySettingsNavigation";
// import CompanyInformation from "./options/company_info/CompanyInformation";
// import User from "./options/users/User";
// import Roles from "./options/roles/Roles";
// import AccountDetails from "./options/accountdetailes/AccountDetails";
// import Support from "./options/support/Support";
// import { authAPI } from "../services/api"; // ← adjust depth if needed

// // ---------- options (payroll removed) ----------
// const OPTIONS = [
//   { title: "Company Information", icon: <IoInformationCircle /> },
//   { title: "Account Details", icon: <MdManageAccounts /> },
//   { title: "Company Settings", icon: <IoSettings /> },
//   { title: "Roles", icon: <FaPeopleGroup /> },
//   { title: "User", icon: <FaUserCircle /> },
//   { title: "Support", icon: <FaInbox /> },
// ];

// const VALID_TABS = new Set(OPTIONS.map((o) => o.title));

// const resolveInitialTab = () => {
//   try {
//     const saved = localStorage.getItem("ADMIN_ACTIVE_TAB");
//     if (saved && VALID_TABS.has(saved)) return saved;
//   } catch {
//     /* ignore */
//   }
//   return "Company Information";
// };

// // ---------- auth helpers ----------
// const readLocalUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}") || {};
//   } catch {
//     return {};
//   }
// };

// const displayName = (u) => {
//   if (!u) return "Admin";
//   const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
//   return fromParts || u.name || u.email || "Admin";
// };

// const displayCode = (u) => u?.employeeId || u?.employee_id || "—";

// const displayRole = (u) => {
//   if (!u) return "Admin";
//   if (u.designation) return u.designation;
//   const r = u.role;
//   if (!r) return "Admin";
//   const s = String(r).replace(/_/g, " ");
//   return s.charAt(0).toUpperCase() + s.slice(1);
// };

// const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;

// // ---------- component ----------
// const AdminSideBar = () => {
//   const reduxUser = useSelector((state) => state?.auth?.user) || {};

//   const [activeTab, setActiveTab] = useState(resolveInitialTab);
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [user, setUser] = useState(() => reduxUser?.id ? reduxUser : readLocalUser());
//   const [profileImage, setProfileImage] = useState(() => avatarOf(user));
//   const [openDropdown, setOpenDropdown] = useState(
//     () => localStorage.getItem("ADMIN_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });

//   // Sync Redux → local state whenever the auth slice changes.
//   useEffect(() => {
//     if (reduxUser?.id) {
//       setUser(reduxUser);
//       setProfileImage(avatarOf(reduxUser));
//     }
//   }, [reduxUser]);

//   // Refresh from /auth/profile to guarantee fresh data.
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await authAPI.getProfile();
//         const payload = res?.data?.data ?? res?.data ?? null;
//         if (!cancelled && payload && typeof payload === "object") {
//           setUser(payload);
//           setProfileImage(avatarOf(payload));
//           // Keep localStorage in sync for other components that read it
//           try {
//             localStorage.setItem("user", JSON.stringify(payload));
//           } catch {
//             /* ignore quota errors */
//           }
//         }
//       } catch (err) {
//         // 401 → interceptor redirects. Other errors: keep existing state.
//         // eslint-disable-next-line no-console
//         console.debug("[AdminSideBar] profile refresh failed:", err?.message);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   // Keep activeTab synced to localStorage.
//   useEffect(() => {
//     localStorage.setItem("ADMIN_ACTIVE_TAB", activeTab);
//   }, [activeTab]);

//   // Auto-collapse on small screens.
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleIconClick = (iconTitle) => {
//     if (VALID_TABS.has(iconTitle)) setActiveTab(iconTitle);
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

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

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

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("ADMIN_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("ADMIN_OPEN_DROPDOWN");
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) {
//       setIsSidebarCollapsed(!isSidebarCollapsed);
//     }
//   };

//   return (
//     <div className="relative bg-[#e65f2b] bg-opacity-10">
//       <AdminNavBar onIconClick={handleIconClick} options={OPTIONS} />

//       <div
//         style={{
//           backgroundImage: "linear-gradient(to bottom, #E65F2B, #FFC252)",
//         }}
//         className={`flex flex-col h-screen fixed mr-20 transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 h-screen fixed top-0 overflow-x-hidden overflow-y-auto scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
//       >
//         <div className="flex flex-col pr-4 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <IoMdMenu
//               className="text-white h-[30px] absolute top-4 cursor-pointer"
//               onClick={toggleSidebar}
//             />
//           </div>

//           {/* ---- Profile block ---- */}
//           <div>
//             {!isSidebarCollapsed && (
//               <>
//                 <div className="flex items-start w-64 relative top-0 pb-2 px-2">
//                   <img
//                     src={profileImage}
//                     className="rounded-full w-[50px] h-[50px] cursor-pointer object-cover"
//                     alt="Profile"
//                     onClick={triggerFileInput}
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;
//                       e.currentTarget.src = profileFallback;
//                     }}
//                   />
//                   <input
//                     id="fileInput"
//                     type="file"
//                     accept="image/*"
//                     style={{ display: "none" }}
//                     onChange={handleImageUpload}
//                   />
//                   <div className="pl-2 flex flex-col gap-0.5 min-w-0">
//                     <p className="text-[16px] leading-5 font-bold text-white truncate">
//                       {displayName(user)}
//                     </p>
//                     <p className="text-[12px] leading-4 text-white/80 truncate">
//                       ID: {displayCode(user)}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex relative bottom-2 left-14 mb-4">
//                   <p className="text-[14px] leading-4 text-wrap w-[180px] text-white/90 pl-2">
//                     {displayRole(user)}
//                   </p>
//                 </div>
//               </>
//             )}
//           </div>

//           {/* ---- Nav items ---- */}
//           <div className="flex bg-transparent flex-col">
//             {OPTIONS.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${
//                   activeTab === option.title ||
//                   (option.subOptions && openDropdown === option.title)
//                     ? "bg-white text-[#e65f2b] rounded-r-3xl"
//                     : "hover:bg-white hover:text-[#e65f2b] rounded-r-3xl"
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
//                   {!isSidebarCollapsed && option.subOptions && (
//                     <span className="ml-auto">
//                       {openDropdown === option.title ? "▲" : "▼"}
//                     </span>
//                   )}
//                 </div>

//                 {option.subOptions && openDropdown === option.title && (
//                   <ul className="text-[#e65f2b] pr-2 rounded-br-3xl bg-transparent transition-all duration-1000">
//                     {option.subOptions.map((subOption, subIndex) => (
//                       <li
//                         key={subIndex}
//                         className={`py-2 my-1 text-nowrap pl-4 flex items-center cursor-pointer ${
//                           activeTab === subOption.name
//                             ? "bg-[#e65f2b] bg-opacity-20 rounded-r-full"
//                             : "hover:bg-[#e65f2b] hover:bg-opacity-20 hover:rounded-r-full"
//                         }`}
//                         onClick={(event) =>
//                           handleSubOptionClick(event, subOption)
//                         }
//                         onMouseOver={(event) =>
//                           handleSubOptionMouseOver(event, subOption.name)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         {subOption.icon}
//                         {!isSidebarCollapsed && (
//                           <span className="ml-2">{subOption.name}</span>
//                         )}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ---- Content ---- */}
//       <div
//         className={`flex-1 py-4 overflow-y-auto transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         <div>
//           {activeTab === "Company Settings" && <CompanySettingsNavigation />}
//           {activeTab === "Company Information" && <CompanyInformation />}
//           {activeTab === "User" && <User />}
//           {activeTab === "Roles" && <Roles />}
//           {activeTab === "Account Details" && <AccountDetails />}
//           {activeTab === "Support" && <Support />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="absolute bg-white text-[#e65f2b] p-2 rounded-md shadow-lg z-50"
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

// export default AdminSideBar;




// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import profileFallback from "../adminAssets/profile/boy.png";
// import AdminNavBar from "./AdminNavBar";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";
// import { MdManageAccounts } from "react-icons/md";
// import { FaInbox, FaUserCircle, FaTicketAlt } from "react-icons/fa"; // ← NEW: FaTicketAlt
// import { FaPeopleGroup } from "react-icons/fa6";
// import CompanySettingsNavigation from "./options/company_settings/CompanySettingsNavigation";
// import CompanyInformation from "./options/company_info/CompanyInformation";
// import User from "./options/users/User";
// import Roles from "./options/roles/Roles";
// import AccountDetails from "./options/accountdetailes/AccountDetails";
// import Support from "./options/support/Support";
// import TicketManagement from "./options/tickets/Tickets"; // ← NEW
// import { authAPI } from "../services/api";

// // ---------- options ----------
// const OPTIONS = [
//   { title: "Company Information", icon: <IoInformationCircle /> },
//   { title: "Account Details", icon: <MdManageAccounts /> },
//   { title: "Company Settings", icon: <IoSettings /> },
//   { title: "Roles", icon: <FaPeopleGroup /> },
//   { title: "User", icon: <FaUserCircle /> },
//   { title: "Ticket Management", icon: <FaTicketAlt /> }, // ← NEW
//   { title: "Support", icon: <FaInbox /> },
// ];

// const VALID_TABS = new Set(OPTIONS.map((o) => o.title));

// const resolveInitialTab = () => {
//   try {
//     const saved = localStorage.getItem("ADMIN_ACTIVE_TAB");
//     if (saved && VALID_TABS.has(saved)) return saved;
//   } catch {
//     /* ignore */
//   }
//   return "Company Information";
// };

// // ---------- auth helpers ----------
// const readLocalUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}") || {};
//   } catch {
//     return {};
//   }
// };

// const displayName = (u) => {
//   if (!u) return "Admin";
//   const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
//   return fromParts || u.name || u.email || "Admin";
// };

// const displayCode = (u) => u?.employeeId || u?.employee_id || "—";

// const displayRole = (u) => {
//   if (!u) return "Admin";
//   if (u.designation) return u.designation;
//   const r = u.role;
//   if (!r) return "Admin";
//   const s = String(r).replace(/_/g, " ");
//   return s.charAt(0).toUpperCase() + s.slice(1);
// };

// const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;

// // ---------- component ----------
// const AdminSideBar = () => {
//   const reduxUser = useSelector((state) => state?.auth?.user) || {};

//   const [activeTab, setActiveTab] = useState(resolveInitialTab);
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [user, setUser] = useState(() =>
//     reduxUser?.id ? reduxUser : readLocalUser()
//   );
//   const [profileImage, setProfileImage] = useState(() => avatarOf(user));
//   const [openDropdown, setOpenDropdown] = useState(
//     () => localStorage.getItem("ADMIN_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });

//   useEffect(() => {
//     if (reduxUser?.id) {
//       setUser(reduxUser);
//       setProfileImage(avatarOf(reduxUser));
//     }
//   }, [reduxUser]);

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await authAPI.getProfile();
//         const payload = res?.data?.data ?? res?.data ?? null;
//         if (!cancelled && payload && typeof payload === "object") {
//           setUser(payload);
//           setProfileImage(avatarOf(payload));
//           try {
//             localStorage.setItem("user", JSON.stringify(payload));
//           } catch {
//             /* ignore quota errors */
//           }
//         }
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.debug("[AdminSideBar] profile refresh failed:", err?.message);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("ADMIN_ACTIVE_TAB", activeTab);
//   }, [activeTab]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleIconClick = (iconTitle) => {
//     if (VALID_TABS.has(iconTitle)) setActiveTab(iconTitle);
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

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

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

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("ADMIN_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("ADMIN_OPEN_DROPDOWN");
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) {
//       setIsSidebarCollapsed(!isSidebarCollapsed);
//     }
//   };

//   return (
//     <div className="relative bg-[#e65f2b] bg-opacity-10">
//       <AdminNavBar onIconClick={handleIconClick} options={OPTIONS} />

//       <div
//         style={{
//           backgroundImage: "linear-gradient(to bottom, #E65F2B, #FFC252)",
//         }}
//         className={`flex flex-col h-screen fixed mr-20 transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 h-screen fixed top-0 overflow-x-hidden overflow-y-auto scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
//       >
//         <div className="flex flex-col pr-4 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <IoMdMenu
//               className="text-white h-[30px] absolute top-4 cursor-pointer"
//               onClick={toggleSidebar}
//             />
//           </div>

//           {/* ---- Profile block ---- */}
//           <div>
//             {!isSidebarCollapsed && (
//               <>
//                 <div className="flex items-start w-64 relative top-0 pb-2 px-2">
//                   <img
//                     src={profileImage}
//                     className="rounded-full w-[50px] h-[50px] cursor-pointer object-cover"
//                     alt="Profile"
//                     onClick={triggerFileInput}
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;
//                       e.currentTarget.src = profileFallback;
//                     }}
//                   />
//                   <input
//                     id="fileInput"
//                     type="file"
//                     accept="image/*"
//                     style={{ display: "none" }}
//                     onChange={handleImageUpload}
//                   />
//                   <div className="pl-2 flex flex-col gap-0.5 min-w-0">
//                     <p className="text-[16px] leading-5 font-bold text-white truncate">
//                       {displayName(user)}
//                     </p>
//                     <p className="text-[12px] leading-4 text-white/80 truncate">
//                       ID: {displayCode(user)}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex relative bottom-2 left-14 mb-4">
//                   <p className="text-[14px] leading-4 text-wrap w-[180px] text-white/90 pl-2">
//                     {displayRole(user)}
//                   </p>
//                 </div>
//               </>
//             )}
//           </div>

//           {/* ---- Nav items ---- */}
//           <div className="flex bg-transparent flex-col">
//             {OPTIONS.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${
//                   activeTab === option.title ||
//                   (option.subOptions && openDropdown === option.title)
//                     ? "bg-white text-[#e65f2b] rounded-r-3xl"
//                     : "hover:bg-white hover:text-[#e65f2b] rounded-r-3xl"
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
//                   {!isSidebarCollapsed && option.subOptions && (
//                     <span className="ml-auto">
//                       {openDropdown === option.title ? "▲" : "▼"}
//                     </span>
//                   )}
//                 </div>

//                 {option.subOptions && openDropdown === option.title && (
//                   <ul className="text-[#e65f2b] pr-2 rounded-br-3xl bg-transparent transition-all duration-1000">
//                     {option.subOptions.map((subOption, subIndex) => (
//                       <li
//                         key={subIndex}
//                         className={`py-2 my-1 text-nowrap pl-4 flex items-center cursor-pointer ${
//                           activeTab === subOption.name
//                             ? "bg-[#e65f2b] bg-opacity-20 rounded-r-full"
//                             : "hover:bg-[#e65f2b] hover:bg-opacity-20 hover:rounded-r-full"
//                         }`}
//                         onClick={(event) =>
//                           handleSubOptionClick(event, subOption)
//                         }
//                         onMouseOver={(event) =>
//                           handleSubOptionMouseOver(event, subOption.name)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         {subOption.icon}
//                         {!isSidebarCollapsed && (
//                           <span className="ml-2">{subOption.name}</span>
//                         )}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ---- Content ---- */}
//       <div
//         className={`flex-1 py-4 overflow-y-auto transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         <div>
//           {activeTab === "Company Settings" && <CompanySettingsNavigation />}
//           {activeTab === "Company Information" && <CompanyInformation />}
//           {activeTab === "User" && <User />}
//           {activeTab === "Roles" && <Roles />}
//           {activeTab === "Account Details" && <AccountDetails />}
//           {activeTab === "Ticket Management" && <TicketManagement />} {/* ← NEW */}
//           {activeTab === "Support" && <Support />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="absolute bg-white text-[#e65f2b] p-2 rounded-md shadow-lg z-50"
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

// export default AdminSideBar;



// // src/admin/AdminSideBar.jsx
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import profileFallback from "../adminAssets/profile/boy.png";
// import AdminNavBar from "./AdminNavBar";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";
// import { MdManageAccounts } from "react-icons/md";
// import {
//   FaInbox,
//   FaUserCircle,
//   FaTicketAlt,
//   FaComments,
// } from "react-icons/fa";
// import { FaPeopleGroup } from "react-icons/fa6";
// import CompanySettingsNavigation from "./options/company_settings/CompanySettingsNavigation";
// import CompanyInformation from "./options/company_info/CompanyInformation";
// import User from "./options/users/User";
// import Roles from "./options/roles/Roles";
// import AccountDetails from "./options/accountdetailes/AccountDetails";
// import Support from "./options/support/Support";
// import TicketManagement from "./options/tickets/Tickets";
// import Chat from "./options/chat/Chat";
// import { authAPI } from "../services/api";

// // ---------- options ----------
// const OPTIONS = [
//   { title: "Company Information", icon: <IoInformationCircle /> },
//   { title: "Account Details", icon: <MdManageAccounts /> },
//   { title: "Company Settings", icon: <IoSettings /> },
//   { title: "Roles", icon: <FaPeopleGroup /> },
//   { title: "User", icon: <FaUserCircle /> },
//   { title: "Ticket Management", icon: <FaTicketAlt /> },
//   { title: "Chat", icon: <FaComments /> },
//   { title: "Support", icon: <FaInbox /> },
// ];

// const VALID_TABS = new Set(OPTIONS.map((o) => o.title));

// const resolveInitialTab = () => {
//   try {
//     const saved = localStorage.getItem("ADMIN_ACTIVE_TAB");
//     if (saved && VALID_TABS.has(saved)) return saved;
//   } catch {
//     /* ignore */
//   }
//   return "Company Information";
// };

// // ---------- auth helpers ----------
// const readLocalUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}") || {};
//   } catch {
//     return {};
//   }
// };

// const displayName = (u) => {
//   if (!u) return "Admin";
//   const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
//   return fromParts || u.name || u.email || "Admin";
// };

// const displayCode = (u) => u?.employeeId || u?.employee_id || "—";

// const displayRole = (u) => {
//   if (!u) return "Admin";
//   if (u.designation) return u.designation;
//   const r = u.role;
//   if (!r) return "Admin";
//   const s = String(r).replace(/_/g, " ");
//   return s.charAt(0).toUpperCase() + s.slice(1);
// };

// const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;

// // ---------- component ----------
// const AdminSideBar = () => {
//   const reduxUser = useSelector((state) => state?.auth?.user) || {};

//   const [activeTab, setActiveTab] = useState(resolveInitialTab);
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [user, setUser] = useState(() =>
//     reduxUser?.id ? reduxUser : readLocalUser()
//   );
//   const [profileImage, setProfileImage] = useState(() => avatarOf(user));
//   const [openDropdown, setOpenDropdown] = useState(
//     () => localStorage.getItem("ADMIN_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });

//   useEffect(() => {
//     if (reduxUser?.id) {
//       setUser(reduxUser);
//       setProfileImage(avatarOf(reduxUser));
//     }
//   }, [reduxUser]);

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await authAPI.getProfile();
//         const payload = res?.data?.data ?? res?.data ?? null;
//         if (!cancelled && payload && typeof payload === "object") {
//           setUser(payload);
//           setProfileImage(avatarOf(payload));
//           try {
//             localStorage.setItem("user", JSON.stringify(payload));
//           } catch {
//             /* ignore quota errors */
//           }
//         }
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.debug("[AdminSideBar] profile refresh failed:", err?.message);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("ADMIN_ACTIVE_TAB", activeTab);
//   }, [activeTab]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleIconClick = (iconTitle) => {
//     if (VALID_TABS.has(iconTitle)) setActiveTab(iconTitle);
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

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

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

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("ADMIN_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("ADMIN_OPEN_DROPDOWN");
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) {
//       setIsSidebarCollapsed(!isSidebarCollapsed);
//     }
//   };

//   return (
//     <div className="relative bg-[#e65f2b] bg-opacity-10">
//       <AdminNavBar onIconClick={handleIconClick} options={OPTIONS} />

//       <div
//         style={{
//           backgroundImage: "linear-gradient(to bottom, #E65F2B, #FFC252)",
//         }}
//         className={`flex flex-col h-screen fixed mr-20 transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-10 h-screen fixed top-0 overflow-x-hidden overflow-y-auto scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent`}
//       >
//         <div className="flex flex-col pr-4 text-white">
//           <div className="flex justify-between items-center pt-10 pb-5 pl-4">
//             <IoMdMenu
//               className="text-white h-[30px] absolute top-4 cursor-pointer"
//               onClick={toggleSidebar}
//             />
//           </div>

//           {/* ---- Profile block ---- */}
//           <div>
//             {!isSidebarCollapsed && (
//               <>
//                 <div className="flex items-start w-64 relative top-0 pb-2 px-2">
//                   <img
//                     src={profileImage}
//                     className="rounded-full w-[50px] h-[50px] cursor-pointer object-cover"
//                     alt="Profile"
//                     onClick={triggerFileInput}
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;
//                       e.currentTarget.src = profileFallback;
//                     }}
//                   />
//                   <input
//                     id="fileInput"
//                     type="file"
//                     accept="image/*"
//                     style={{ display: "none" }}
//                     onChange={handleImageUpload}
//                   />
//                   <div className="pl-2 flex flex-col gap-0.5 min-w-0">
//                     <p className="text-[16px] leading-5 font-bold text-white truncate">
//                       {displayName(user)}
//                     </p>
//                     <p className="text-[12px] leading-4 text-white/80 truncate">
//                       ID: {displayCode(user)}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex relative bottom-2 left-14 mb-4">
//                   <p className="text-[14px] leading-4 text-wrap w-[180px] text-white/90 pl-2">
//                     {displayRole(user)}
//                   </p>
//                 </div>
//               </>
//             )}
//           </div>

//           {/* ---- Nav items ---- */}
//           <div className="flex bg-transparent flex-col">
//             {OPTIONS.map((option, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col transition-all my-1 duration-500 cursor-pointer ${
//                   activeTab === option.title ||
//                   (option.subOptions && openDropdown === option.title)
//                     ? "bg-white text-[#e65f2b] rounded-r-3xl"
//                     : "hover:bg-white hover:text-[#e65f2b] rounded-r-3xl"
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
//                   {!isSidebarCollapsed && option.subOptions && (
//                     <span className="ml-auto">
//                       {openDropdown === option.title ? "▲" : "▼"}
//                     </span>
//                   )}
//                 </div>

//                 {option.subOptions && openDropdown === option.title && (
//                   <ul className="text-[#e65f2b] pr-2 rounded-br-3xl bg-transparent transition-all duration-1000">
//                     {option.subOptions.map((subOption, subIndex) => (
//                       <li
//                         key={subIndex}
//                         className={`py-2 my-1 text-nowrap pl-4 flex items-center cursor-pointer ${
//                           activeTab === subOption.name
//                             ? "bg-[#e65f2b] bg-opacity-20 rounded-r-full"
//                             : "hover:bg-[#e65f2b] hover:bg-opacity-20 hover:rounded-r-full"
//                         }`}
//                         onClick={(event) =>
//                           handleSubOptionClick(event, subOption)
//                         }
//                         onMouseOver={(event) =>
//                           handleSubOptionMouseOver(event, subOption.name)
//                         }
//                         onMouseOut={handleMouseOut}
//                       >
//                         {subOption.icon}
//                         {!isSidebarCollapsed && (
//                           <span className="ml-2">{subOption.name}</span>
//                         )}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ---- Content ---- */}
//       <div
//         className={`flex-1 py-4 overflow-y-auto transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         <div>
//           {activeTab === "Company Settings" && <CompanySettingsNavigation />}
//           {activeTab === "Company Information" && <CompanyInformation />}
//           {activeTab === "User" && <User />}
//           {activeTab === "Roles" && <Roles />}
//           {activeTab === "Account Details" && <AccountDetails />}
//           {activeTab === "Ticket Management" && <TicketManagement />}
//           {activeTab === "Chat" && <Chat />}
//           {activeTab === "Support" && <Support />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="absolute bg-white text-[#e65f2b] p-2 rounded-md shadow-lg z-50"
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

// export default AdminSideBar;





// // src/admin/AdminSideBar.jsx
// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { IoMdMenu } from "react-icons/io";
// import profileFallback from "../adminAssets/profile/boy.png";
// import AdminNavBar from "./AdminNavBar";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";
// import { MdManageAccounts } from "react-icons/md";
// import {
//   FaInbox,
//   FaUserCircle,
//   FaTicketAlt,
//   FaComments,
// } from "react-icons/fa";
// import { FaPeopleGroup } from "react-icons/fa6";
// import CompanySettingsNavigation from "./options/company_settings/CompanySettingsNavigation";
// import CompanyInformation from "./options/company_info/CompanyInformation";
// import User from "./options/users/User";
// import Roles from "./options/roles/Roles";
// import AccountDetails from "./options/accountdetailes/AccountDetails";
// import Support from "./options/support/Support";
// import TicketManagement from "./options/tickets/Tickets";
// import Chat from "./options/chat/Chat";
// import { authAPI } from "../services/api";

// const OPTIONS = [
//   { title: "Company Information", icon: <IoInformationCircle /> },
//   { title: "Account Details", icon: <MdManageAccounts /> },
//   { title: "Company Settings", icon: <IoSettings /> },
//   { title: "Roles", icon: <FaPeopleGroup /> },
//   { title: "User", icon: <FaUserCircle /> },
//   { title: "Ticket Management", icon: <FaTicketAlt /> },
//   { title: "Chat", icon: <FaComments /> },
//   { title: "Support", icon: <FaInbox /> },
// ];

// const VALID_TABS = new Set(OPTIONS.map((o) => o.title));

// const resolveInitialTab = () => {
//   try {
//     const saved = localStorage.getItem("ADMIN_ACTIVE_TAB");
//     if (saved && VALID_TABS.has(saved)) return saved;
//   } catch {
//     /* ignore */
//   }
//   return "Company Information";
// };

// const readLocalUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}") || {};
//   } catch {
//     return {};
//   }
// };

// const displayName = (u) => {
//   if (!u) return "Admin";
//   const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
//   return fromParts || u.name || u.email || "Admin";
// };

// const displayCode = (u) => u?.employeeId || u?.employee_id || "—";

// const displayRole = (u) => {
//   if (!u) return "Admin";
//   if (u.designation) return u.designation;
//   const r = u.role;
//   if (!r) return "Admin";
//   const s = String(r).replace(/_/g, " ");
//   return s.charAt(0).toUpperCase() + s.slice(1);
// };

// const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;

// const AdminSideBar = () => {
//   const reduxUser = useSelector((state) => state?.auth?.user) || {};

//   const [activeTab, setActiveTab] = useState(resolveInitialTab);
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
//   const [user, setUser] = useState(() =>
//     reduxUser?.id ? reduxUser : readLocalUser()
//   );
//   const [profileImage, setProfileImage] = useState(() => avatarOf(user));
//   const [openDropdown, setOpenDropdown] = useState(
//     () => localStorage.getItem("ADMIN_OPEN_DROPDOWN") || ""
//   );
//   const [tooltip, setTooltip] = useState({
//     show: false,
//     title: "",
//     position: { x: 0, y: 0 },
//   });

//   useEffect(() => {
//     if (reduxUser?.id) {
//       setUser(reduxUser);
//       setProfileImage(avatarOf(reduxUser));
//     }
//   }, [reduxUser]);

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await authAPI.getProfile();
//         const payload = res?.data?.data ?? res?.data ?? null;
//         if (!cancelled && payload && typeof payload === "object") {
//           setUser(payload);
//           setProfileImage(avatarOf(payload));
//           try {
//             localStorage.setItem("user", JSON.stringify(payload));
//           } catch {
//             /* ignore quota errors */
//           }
//         }
//       } catch (err) {
//         console.debug(
//           "[AdminSideBar] profile refresh failed:",
//           err?.message
//         );
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("ADMIN_ACTIVE_TAB", activeTab);
//   }, [activeTab]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) setIsSidebarCollapsed(true);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleIconClick = (iconTitle) => {
//     if (VALID_TABS.has(iconTitle)) setActiveTab(iconTitle);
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

//   const handleSubOptionMouseOver = (event, subOptionTitle) => {
//     event.stopPropagation();
//     handleMouseOver(event, subOptionTitle);
//   };

//   const handleMouseOut = () => {
//     setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
//   };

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

//   const handleOptionClick = (option) => {
//     if (option.subOptions) {
//       const newDropdownState =
//         openDropdown === option.title ? "" : option.title;
//       setOpenDropdown(newDropdownState);
//       localStorage.setItem("ADMIN_OPEN_DROPDOWN", newDropdownState);
//     } else {
//       setActiveTab(option.title);
//       setOpenDropdown("");
//       localStorage.removeItem("ADMIN_OPEN_DROPDOWN");
//     }
//   };

//   const handleSubOptionClick = (event, subOption) => {
//     event.stopPropagation();
//     setActiveTab(subOption.name);
//   };

//   const toggleSidebar = () => {
//     if (window.innerWidth >= 768) {
//       setIsSidebarCollapsed(!isSidebarCollapsed);
//     }
//   };

//   return (
//     <div className="relative min-h-screen">
//       {/* Fixed themed page background */}
//       <div
//         className="fixed inset-0 pointer-events-none -z-10"
//         style={{
//           background: `
//             radial-gradient(ellipse 1400px 800px at 8% -20%, rgba(var(--primary-rgb), 0.20), transparent 65%),
//             radial-gradient(ellipse 1200px 700px at 92% -15%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.14), transparent 65%),
//             #f8fafc
//           `,
//         }}
//         aria-hidden
//       />

//       <AdminNavBar onIconClick={handleIconClick} options={OPTIONS} />

//       {/* Sidebar */}
//       <div
//         style={{
//           background:
//             "var(--gradient-vertical, linear-gradient(to bottom, var(--sidebar-from), var(--sidebar-to)))",
//         }}
//         className={`flex flex-col h-screen fixed transition-all duration-300 ${
//           isSidebarCollapsed ? "w-16" : "w-[240px]"
//         } pb-6 z-30 top-0 overflow-x-hidden overflow-y-auto scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent shadow-2xl shadow-black/20`}
//       >
//         <div className="flex flex-col pr-2 text-white">
//           <div className="flex justify-between items-center pt-8 pb-4 pl-4">
//             <button
//               onClick={toggleSidebar}
//               className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors"
//               title="Toggle Sidebar"
//             >
//               <IoMdMenu className="text-white" size={22} />
//             </button>
//             {!isSidebarCollapsed && (
//               <span className="text-[11px] font-bold tracking-widest uppercase text-white/60 mr-3">
//                 Admin
//               </span>
//             )}
//           </div>

//           {!isSidebarCollapsed ? (
//             <div className="mx-3 mb-4 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
//               <div className="flex items-start gap-2.5">
//                 <div className="relative flex-shrink-0">
//                   <img
//                     src={profileImage}
//                     className="rounded-full w-11 h-11 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
//                     alt="Profile"
//                     onClick={triggerFileInput}
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;
//                       e.currentTarget.src = profileFallback;
//                     }}
//                   />
//                   <input
//                     id="fileInput"
//                     type="file"
//                     accept="image/*"
//                     className="hidden"
//                     onChange={handleImageUpload}
//                   />
//                   <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-[13px] font-bold text-white truncate leading-tight">
//                     {displayName(user)}
//                   </p>
//                   <p className="text-[11px] text-white/75 truncate mt-0.5">
//                     ID: {displayCode(user)}
//                   </p>
//                   <p className="text-[10px] text-white/60 truncate mt-0.5">
//                     {displayRole(user)}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div className="mx-auto mb-4">
//               <div className="relative">
//                 <img
//                   src={profileImage}
//                   className="rounded-full w-9 h-9 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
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
//                   className="hidden"
//                   onChange={handleImageUpload}
//                 />
//                 <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
//               </div>
//             </div>
//           )}

//           <div className="flex flex-col mt-1">
//             {OPTIONS.map((option, index) => {
//               const isActive =
//                 activeTab === option.title ||
//                 (option.subOptions && openDropdown === option.title);
//               return (
//                 <div
//                   key={index}
//                   className={`mx-2 my-0.5 flex flex-col transition-all duration-200 cursor-pointer rounded-lg ${
//                     isActive
//                       ? "bg-white text-primary shadow-sm"
//                       : "text-white/85 hover:bg-white/10 hover:text-white"
//                   }`}
//                   onClick={() => handleOptionClick(option)}
//                   onMouseOver={(event) =>
//                     handleMouseOver(event, option.title)
//                   }
//                   onMouseOut={handleMouseOut}
//                 >
//                   <div className="p-2.5 pl-3 text-[13.5px] flex items-center">
//                     <span
//                       className={`flex-shrink-0 text-[15px] ${
//                         isActive ? "text-primary" : "text-white/80"
//                       }`}
//                     >
//                       {option.icon}
//                     </span>
//                     {!isSidebarCollapsed && (
//                       <span className="ml-2.5 truncate flex-1 font-medium">
//                         {option.title}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <div
//         className={`relative transition-all duration-300 ${
//           isSidebarCollapsed ? "ml-16" : "ml-[240px]"
//         }`}
//       >
//         <div className="p-4 md:p-5">
//           {activeTab === "Company Settings" && <CompanySettingsNavigation />}
//           {activeTab === "Company Information" && <CompanyInformation />}
//           {activeTab === "User" && <User />}
//           {activeTab === "Roles" && <Roles />}
//           {activeTab === "Account Details" && <AccountDetails />}
//           {activeTab === "Ticket Management" && <TicketManagement />}
//           {activeTab === "Chat" && <Chat />}
//           {activeTab === "Support" && <Support />}
//         </div>
//       </div>

//       {tooltip.show && (
//         <div
//           className="fixed bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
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

// export default AdminSideBar;





// src/admin/AdminSideBar.jsx
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { IoMdMenu } from "react-icons/io";
import profileFallback from "../adminAssets/profile/boy.png";
import AdminNavBar from "./AdminNavBar";
import { IoInformationCircle, IoSettings } from "react-icons/io5";
import { MdManageAccounts, MdOutlinePayment, MdAdminPanelSettings } from "react-icons/md";
// fa5 icons stay here
import {
  FaInbox,
  FaUserCircle,
  FaTicketAlt,
  FaComments,
} from "react-icons/fa";

// fa6 icons go here
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { FaPeopleGroup } from "react-icons/fa6";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { GiPayMoney } from "react-icons/gi";
import { TbMoneybag } from "react-icons/tb";

import CompanySettingsNavigation from "./options/company_settings/CompanySettingsNavigation";
import CompanyInformation from "./options/company_info/CompanyInformation";
import User from "./options/users/User";
import Roles from "./options/roles/Roles";
import AccountDetails from "./options/accountdetailes/AccountDetails";
import Support from "./options/support/Support";
import TicketManagement from "./options/tickets/Tickets";
import Chat from "./options/chat/Chat";
import { authAPI } from "../services/api";

// ── Payroll pages ────────────────────────────────────────────────
import Payrolldashboard from "./options/pay_roll/payroll_dashboard/payrolldashboard";
import RunPayRoll from "./options/pay_roll/runPayRoll/RunPayroll";
import PayRollSummary from "./options/pay_roll/payrollSummary/PayrollSummary";
import PayRollSettings from "./options/pay_roll/payroll_setting/PayrollSettings";
import PaySlips from "./options/pay_roll/paySlips/PaySlips";
import Settlement from "./options/pay_roll/settlement/Settlements";
// ─────────────────────────────────────────────────────────────────

const OPTIONS = [
  { title: "Company Information", icon: <IoInformationCircle /> },
  { title: "Account Details", icon: <MdManageAccounts /> },
  { title: "Company Settings", icon: <IoSettings /> },
  { title: "Roles", icon: <FaPeopleGroup /> },
  { title: "User", icon: <FaUserCircle /> },
  {
    title: "Payroll",
    icon: <MdOutlinePayment />,
    subOptions: [
      { name: "DashBoard", icon: <TbMoneybag /> },
      { name: "Run payroll", icon: <GiPayMoney /> },
      { name: "Payroll Summary", icon: <HiOutlineDocumentReport /> },
      { name: "Payroll settings", icon: <MdAdminPanelSettings /> },
      { name: "Payslips", icon: <RiMoneyRupeeCircleFill /> },
      { name: "Settlements", icon: <FaMoneyBillTransfer /> },
    ],
  },
  { title: "Ticket Management", icon: <FaTicketAlt /> },
  { title: "Chat", icon: <FaComments /> },
  { title: "Support", icon: <FaInbox /> },
];

// Valid top-level tabs *and* all sub-option names, so localStorage can restore
// either a top-level page or a payroll sub-page.
const VALID_TABS = new Set(
  OPTIONS.flatMap((o) => [o.title, ...(o.subOptions?.map((s) => s.name) ?? [])])
);

const resolveInitialTab = () => {
  try {
    const saved = localStorage.getItem("ADMIN_ACTIVE_TAB");
    if (saved && VALID_TABS.has(saved)) return saved;
  } catch {
    /* ignore */
  }
  return "Company Information";
};

const resolveInitialDropdown = () => {
  try {
    return localStorage.getItem("ADMIN_OPEN_DROPDOWN") || "";
  } catch {
    return "";
  }
};

const readLocalUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}") || {};
  } catch {
    return {};
  }
};

const displayName = (u) => {
  if (!u) return "Admin";
  const fromParts = `${u.firstName || ""} ${u.lastName || ""}`.trim();
  return fromParts || u.name || u.email || "Admin";
};

const displayCode = (u) => u?.employeeId || u?.employee_id || "—";

const displayRole = (u) => {
  if (!u) return "Admin";
  if (u.designation) return u.designation;
  const r = u.role;
  if (!r) return "Admin";
  const s = String(r).replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

const avatarOf = (u) => u?.profileImage || u?.profile_image || profileFallback;

const AdminSideBar = () => {
  const reduxUser = useSelector((state) => state?.auth?.user) || {};

  const [activeTab, setActiveTab] = useState(resolveInitialTab);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [user, setUser] = useState(() =>
    reduxUser?.id ? reduxUser : readLocalUser()
  );
  const [profileImage, setProfileImage] = useState(() => avatarOf(user));
  const [openDropdown, setOpenDropdown] = useState(resolveInitialDropdown);
  const [tooltip, setTooltip] = useState({
    show: false,
    title: "",
    position: { x: 0, y: 0 },
  });

  useEffect(() => {
    if (reduxUser?.id) {
      setUser(reduxUser);
      setProfileImage(avatarOf(reduxUser));
    }
  }, [reduxUser]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await authAPI.getProfile();
        const payload = res?.data?.data ?? res?.data ?? null;
        if (!cancelled && payload && typeof payload === "object") {
          setUser(payload);
          setProfileImage(avatarOf(payload));
          try {
            localStorage.setItem("user", JSON.stringify(payload));
          } catch {
            /* ignore quota errors */
          }
        }
      } catch (err) {
        console.debug(
          "[AdminSideBar] profile refresh failed:",
          err?.message
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("ADMIN_ACTIVE_TAB", activeTab);
  }, [activeTab]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setIsSidebarCollapsed(true);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleIconClick = (iconTitle) => {
    if (VALID_TABS.has(iconTitle)) setActiveTab(iconTitle);
  };

  const handleMouseOver = (event, title) => {
    if (isSidebarCollapsed) {
      const rect = event.currentTarget.getBoundingClientRect();
      setTooltip({
        show: true,
        title,
        position: { x: rect.right + 10, y: rect.top },
      });
    }
  };

  const handleSubOptionMouseOver = (event, subOptionTitle) => {
    event.stopPropagation();
    handleMouseOver(event, subOptionTitle);
  };

  const handleMouseOut = () => {
    setTooltip({ show: false, title: "", position: { x: 0, y: 0 } });
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setProfileImage(e.target.result);
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    document.getElementById("fileInput")?.click();
  };

  const handleOptionClick = (option) => {
    if (option.subOptions) {
      const newDropdownState =
        openDropdown === option.title ? "" : option.title;
      setOpenDropdown(newDropdownState);
      localStorage.setItem("ADMIN_OPEN_DROPDOWN", newDropdownState);
    } else {
      setActiveTab(option.title);
      setOpenDropdown("");
      localStorage.removeItem("ADMIN_OPEN_DROPDOWN");
    }
  };

  const handleSubOptionClick = (event, subOption) => {
    event.stopPropagation();
    setActiveTab(subOption.name);
  };

  const toggleSidebar = () => {
    if (window.innerWidth >= 768) {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Fixed themed page background */}
      <div
        className="fixed inset-0 pointer-events-none -z-10"
        style={{
          background: `
            radial-gradient(ellipse 1400px 800px at 8% -20%, rgba(var(--primary-rgb), 0.20), transparent 65%),
            radial-gradient(ellipse 1200px 700px at 92% -15%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.14), transparent 65%),
            #f8fafc
          `,
        }}
        aria-hidden
      />

      <AdminNavBar onIconClick={handleIconClick} options={OPTIONS} />

      {/* Sidebar */}
      <div
        style={{
          background:
            "var(--gradient-vertical, linear-gradient(to bottom, var(--sidebar-from), var(--sidebar-to)))",
        }}
        className={`flex flex-col h-screen fixed transition-all duration-300 ${
          isSidebarCollapsed ? "w-16" : "w-[240px]"
        } pb-6 z-30 top-0 overflow-x-hidden overflow-y-auto scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent shadow-2xl shadow-black/20`}
      >
        <div className="flex flex-col pr-2 text-white">
          <div className="flex justify-between items-center pt-8 pb-4 pl-4">
            <button
              onClick={toggleSidebar}
              className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors"
              title="Toggle Sidebar"
            >
              <IoMdMenu className="text-white" size={22} />
            </button>
            {!isSidebarCollapsed && (
              <span className="text-[11px] font-bold tracking-widest uppercase text-white/60 mr-3">
                Admin
              </span>
            )}
          </div>

          {!isSidebarCollapsed ? (
            <div className="mx-3 mb-4 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
              <div className="flex items-start gap-2.5">
                <div className="relative flex-shrink-0">
                  <img
                    src={profileImage}
                    className="rounded-full w-11 h-11 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
                    alt="Profile"
                    onClick={triggerFileInput}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = profileFallback;
                    }}
                  />
                  <input
                    id="fileInput"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-white truncate leading-tight">
                    {displayName(user)}
                  </p>
                  <p className="text-[11px] text-white/75 truncate mt-0.5">
                    ID: {displayCode(user)}
                  </p>
                  <p className="text-[10px] text-white/60 truncate mt-0.5">
                    {displayRole(user)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto mb-4">
              <div className="relative">
                <img
                  src={profileImage}
                  className="rounded-full w-9 h-9 cursor-pointer border-2 border-white/40 shadow-sm object-cover"
                  alt="Profile"
                  onClick={triggerFileInput}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = profileFallback;
                  }}
                />
                <input
                  id="fileInput"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[var(--sidebar-to)]" />
              </div>
            </div>
          )}

          <div className="flex flex-col mt-1">
            {OPTIONS.map((option, index) => {
              const isActive =
                activeTab === option.title ||
                (option.subOptions && openDropdown === option.title);
              const isSubActive =
                option.subOptions?.some((s) => s.name === activeTab);

              return (
                <div key={index} className="mx-2">
                  <div
                    className={`my-0.5 flex flex-col transition-all duration-200 cursor-pointer rounded-lg ${
                      isActive || isSubActive
                        ? "bg-white text-primary shadow-sm"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                    onClick={() => handleOptionClick(option)}
                    onMouseOver={(event) =>
                      handleMouseOver(event, option.title)
                    }
                    onMouseOut={handleMouseOut}
                  >
                    <div className="p-2.5 pl-3 text-[13.5px] flex items-center">
                      <span
                        className={`flex-shrink-0 text-[15px] ${
                          isActive || isSubActive
                            ? "text-primary"
                            : "text-white/80"
                        }`}
                      >
                        {option.icon}
                      </span>
                      {!isSidebarCollapsed && (
                        <span className="ml-2.5 truncate flex-1 font-medium">
                          {option.title}
                        </span>
                      )}
                      {!isSidebarCollapsed && option.subOptions && (
                        <span className="ml-auto text-[10px] text-current opacity-70">
                          {openDropdown === option.title ? "▲" : "▼"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Sub-options (Payroll etc.) */}
                  {option.subOptions &&
                    !isSidebarCollapsed &&
                    openDropdown === option.title && (
                      <ul className="mb-1 ml-3 pl-2 border-l border-white/20">
                        {option.subOptions.map((sub, subIdx) => {
                          const isCurrentSub = activeTab === sub.name;
                          return (
                            <li
                              key={subIdx}
                              onClick={(e) =>
                                handleSubOptionClick(e, sub)
                              }
                              onMouseOver={(e) =>
                                handleSubOptionMouseOver(e, sub.name)
                              }
                              onMouseOut={handleMouseOut}
                              className={`my-0.5 flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12.5px] cursor-pointer transition-colors ${
                                isCurrentSub
                                  ? "bg-white/20 text-white font-semibold"
                                  : "text-white/80 hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              <span className="flex-shrink-0 text-[13px] opacity-90">
                                {sub.icon}
                              </span>
                              <span className="truncate">{sub.name}</span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={`relative transition-all duration-300 ${
          isSidebarCollapsed ? "ml-16" : "ml-[240px]"
        }`}
      >
        <div className="p-4 md:p-5">
          {activeTab === "Company Settings" && <CompanySettingsNavigation />}
          {activeTab === "Company Information" && <CompanyInformation />}
          {activeTab === "User" && <User />}
          {activeTab === "Roles" && <Roles />}
          {activeTab === "Account Details" && <AccountDetails />}
          {activeTab === "Ticket Management" && <TicketManagement />}
          {activeTab === "Chat" && <Chat />}
          {activeTab === "Support" && <Support />}

          {/* Payroll sub-pages */}
          {activeTab === "DashBoard" && <Payrolldashboard />}
          {activeTab === "Run payroll" && <RunPayRoll />}
          {activeTab === "Payroll Summary" && <PayRollSummary />}
          {activeTab === "Payroll settings" && <PayRollSettings />}
          {activeTab === "Payslips" && <PaySlips />}
          {activeTab === "Settlements" && <Settlement />}
        </div>
      </div>

      {tooltip.show && (
        <div
          className="fixed bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl z-[100] text-xs font-medium whitespace-nowrap pointer-events-none"
          style={{
            top: `${tooltip.position.y}px`,
            left: `${tooltip.position.x}px`,
          }}
        >
          {tooltip.title}
        </div>
      )}
    </div>
  );
};

export default AdminSideBar;