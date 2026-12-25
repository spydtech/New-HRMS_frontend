// /* eslint-disable react/prop-types */
// import { useState, useEffect, useMemo } from "react";
// import { ImProfile } from "react-icons/im";
// import { FaBars, FaSignOutAlt, FaClipboardList } from "react-icons/fa";
// import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// // import { logout } from "../State/Auth/Action";
// import { useNavigate } from "react-router-dom";

// function EmployeeNavBar({ onIconClick, options }) {
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const jwt = localStorage.getItem("employeeJwt");
//   const excludedTitles = ["Payroll"];
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const flattenedOptions = useMemo(() => {
//     return options.flatMap((option) => {
//       if (option.subOptions) {
//         return [
//           option,
//           ...option.subOptions.map((subOption) => ({
//             ...subOption,
//             isSubOption: true,
//             parentTitle: option.title,
//           })),
//         ];
//       }
//       return option;
//     });
//   }, [options]);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   const iconStyle = (iconName) => ({
//     color: hoveredIcon === iconName ? "#2A546D" : "#2A546D",
//     fontSize: "1.5rem",
//     position: "relative",
//   });

//   const toggleDropdown = () => {
//     setDropdownOpen(!dropdownOpen);
//   };

//   // useEffect(() => {
//   //   if (searchQuery) {
//   //     const filtered = flattenedOptions.filter(
//   //       (option) =>
//   //         option.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//   //         option.name?.toLowerCase().includes(searchQuery.toLowerCase())
//   //     );
//   //     setFilteredOptions(filtered);
//   //   } else {
//   //     setFilteredOptions([]);
//   //   }
//   // }, [searchQuery, flattenedOptions]);
//   useEffect(() => {
//     if (searchQuery) {
//       const filtered = flattenedOptions.filter(
//         (option) =>
//           (option.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             option.name?.toLowerCase().includes(searchQuery.toLowerCase())) &&
//           !excludedTitles.includes(option.title) // Ensure excluded titles are not shown
//       );
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions]);
//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   // const handleSuggestionClick = (suggestion) => {
//   //   onIconClick(suggestion.title);
//   //   setSearchQuery("");
//   //   setFilteredOptions([]);
//   // };
//   const handleSuggestionClick = (suggestion) => {
//     if (suggestion.isSubOption) {
//       onIconClick(suggestion.name); // Use name for suboptions
//     } else {
//       onIconClick(suggestion.title); // Use title for main options
//     }
//     setSearchQuery("");
//     setFilteredOptions([]);
//   };

//   const handleLogout = () => {
//     dispatch(logout(jwt));
//     localStorage.removeItem("employeeJwt");
//     localStorage.removeItem("employee");
//     navigate("/");
//   };

//   return (
//     <>
//       <div
//         id="main"
//         className="w-full flex justify-between items-center relative pb-2 top-0"
//       >
//         <div
//           id="topbar"
//           className="flex flex-grow w-full justify-center items-center mt-2 mx-2"
//         >
//           <div className="h-[42px] bg-[#2A546D] ml-10 md:ml-60    w-[180px] sm:w-[300px] lg:w-[560px]   rounded-lg flex justify-center items-center relative">
//             <input
//               className="pl-4 px-4 text-sm placeholder:text-white outline-none placeholder:text-left w-full rounded-xl text-white border-none bg-[#2A546D]"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] overflow-y-scroll  scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2a546d] h-32 left-0 bg-white w-full shadow-lg rounded-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className={`py-2 px-4 hover:bg-gray-200 cursor-pointer text-[#2A546D] ${
//                       option.isSubOption ? "" : "" // Indent subOptions
//                     }`}
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.isSubOption ? option.name : option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="flex justify-start md:hidden z-50 mr-2">
//           <FaBars
//             className="text-[#2A546D] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => {
//                   onIconClick("Attendance");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaClipboardList
//                   className="hover:cursor-pointer"
//                   style={iconStyle("Attendance")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Attendance</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Profile");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] transition-all duration-1000 ease-in-out pb-1 px-2"
//               >
//                 <ImProfile
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Profile</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Apply Leave");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaCalendarCheck
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Apply Leave</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Holidays");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] transition-all duration-1000 ease-in-out py-1 pt-1 px-2"
//               >
//                 <FaCalendarAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Holidays</p>
//               </div>

//               {/* <div
//                 onClick={() => {
//                   onIconClick("Inbox");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaEnvelope
//                   className="hover:cursor-pointer"
//                   style={iconStyle("mail")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Mails</p>
//               </div> */}

//               <div
//                 onClick={() => {
//                   handleLogout();
//                   setDropdownOpen(false);
//                 }}
//                 className="py-1 border-b hover:bg-gray-200 flex border-[#2A546D] transition-all duration-1000 ease-in-out px-2"
//               >
//                 <FaSignOutAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("filter")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         <div
//           id="icons"
//           className="hidden md:flex  md:mt-2  justify-around items-center w-auto space-x-4 md:space-x-5 mr-10"
//         >
//           <div className="relative">
//             <FaClipboardList
//               className="hover:cursor-pointer"
//               style={iconStyle("Attendance")}
//               onMouseEnter={() => handleMouseEnter("Attendance", "Attendance")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Attendance")}
//             />
//             {hoveredIcon === "Attendance" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <ImProfile
//               className="hover:cursor-pointer"
//               style={iconStyle("profile")}
//               onMouseEnter={() => handleMouseEnter("profile", "Profile")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Profile")}
//             />
//             {hoveredIcon === "profile" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarCheck
//               className="hover:cursor-pointer"
//               style={iconStyle("apply-leave")}
//               onMouseEnter={() =>
//                 handleMouseEnter("apply-leave", "Apply Leave")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Apply Leave")}
//             />
//             {hoveredIcon === "apply-leave" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("calendar")}
//               onMouseEnter={() => handleMouseEnter("calendar", "Holidays")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Holidays")}
//             />
//             {hoveredIcon === "calendar" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           {/* <div className="relative">
//             <FaEnvelope
//               className="hover:cursor-pointer"
//               style={iconStyle("mail")}
//               onMouseEnter={() => handleMouseEnter("mail", "Inbox")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Inbox")}
//             />
//             {hoveredIcon === "mail" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div> */}

//           <div className="relative">
//             <FaSignOutAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("logout")}
//               onMouseEnter={() => handleMouseEnter("logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "logout" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default EmployeeNavBar;







// /* eslint-disable react/prop-types */
// import { useState, useEffect, useMemo } from "react";
// import { ImProfile } from "react-icons/im";
// import { FaBars, FaSignOutAlt, FaClipboardList } from "react-icons/fa";
// import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
// import { IoChatbubblesOutline } from "react-icons/io5"; // 👈 Added Chat Icon
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { logoutUser } from "../store/slices/authSlice";

// function EmployeeNavBar({ onIconClick, options }) {
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const excludedTitles = ["Payroll"];
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const flattenedOptions = useMemo(() => {
//     return options.flatMap((option) => {
//       if (option.subOptions) {
//         return [
//           option,
//           ...option.subOptions.map((subOption) => ({
//             ...subOption,
//             isSubOption: true,
//             parentTitle: option.title,
//           })),
//         ];
//       }
//       return option;
//     });
//   }, [options]);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   const iconStyle = (iconName) => ({
//     color: hoveredIcon === iconName ? "#2A546D" : "#2A546D",
//     fontSize: "1.5rem",
//     position: "relative",
//   });

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   useEffect(() => {
//     if (searchQuery) {
//       const filtered = flattenedOptions.filter(
//         (option) =>
//           (option.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             option.name?.toLowerCase().includes(searchQuery.toLowerCase())) &&
//           !excludedTitles.includes(option.title)
//       );
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions]);

//   const handleSearchChange = (e) => setSearchQuery(e.target.value);

//   const handleSuggestionClick = (suggestion) => {
//     if (suggestion.isSubOption) {
//       onIconClick(suggestion.name);
//     } else {
//       onIconClick(suggestion.title);
//     }
//     setSearchQuery("");
//     setFilteredOptions([]);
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
//       navigate("/");
//     }
//   };

//   return (
//     <>
//       <div
//         id="main"
//         className="w-full flex justify-between items-center relative pb-2 top-0"
//       >
//         <div
//           id="topbar"
//           className="flex flex-grow w-full justify-center items-center mt-2 mx-2"
//         >
//           <div className="h-[42px] bg-[#2A546D] ml-10 md:ml-60 w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative">
//             <input
//               className="pl-4 px-4 text-sm placeholder:text-white outline-none placeholder:text-left w-full rounded-xl text-white border-none bg-[#2A546D]"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] overflow-y-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] h-32 left-0 bg-white w-full shadow-lg rounded-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className="py-2 px-4 hover:bg-gray-200 cursor-pointer text-[#2A546D]"
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.isSubOption ? option.name : option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <div className="flex justify-start md:hidden z-50 mr-2">
//           <FaBars
//             className="text-[#2A546D] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => {
//                   onIconClick("Attendance");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaClipboardList className="hover:cursor-pointer" style={iconStyle("Attendance")} />
//                 <p className="pl-2 text-[#2A546D]">Attendance</p>
//               </div>

//               {/* 👈 Mobile Chat Icon */}
//               <div
//                 onClick={() => {
//                   onIconClick("Chat");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <IoChatbubblesOutline className="hover:cursor-pointer" style={iconStyle("Chat")} />
//                 <p className="pl-2 text-[#2A546D]">Chat</p>
//               </div>

//               <div
//                 onClick={() => {
//                   onIconClick("Profile");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] pb-1 px-2"
//               >
//                 <ImProfile className="hover:cursor-pointer" style={iconStyle("folder")} />
//                 <p className="pl-2 text-[#2A546D]">Profile</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Apply Leave");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaCalendarCheck className="hover:cursor-pointer" style={iconStyle("bell")} />
//                 <p className="pl-2 text-[#2A546D]">Apply Leave</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Holidays");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaCalendarAlt className="hover:cursor-pointer" style={iconStyle("calendar")} />
//                 <p className="pl-2 text-[#2A546D]">Holidays</p>
//               </div>
//               <div
//                 onClick={() => {
//                   handleLogout();
//                   setDropdownOpen(false);
//                 }}
//                 className="py-1 border-b hover:bg-gray-200 flex border-[#2A546D] px-2"
//               >
//                 <FaSignOutAlt className="hover:cursor-pointer" style={iconStyle("filter")} />
//                 <p className="pl-2 text-[#2A546D]">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Desktop Icons */}
//         <div
//           id="icons"
//           className="hidden md:flex md:mt-2 justify-around items-center w-auto space-x-4 md:space-x-5 mr-10"
//         >
//           <div className="relative">
//             <FaClipboardList
//               className="hover:cursor-pointer"
//               style={iconStyle("Attendance")}
//               onMouseEnter={() => handleMouseEnter("Attendance", "Attendance")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Attendance")}
//             />
//             {hoveredIcon === "Attendance" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           {/* 👈 Desktop Chat Icon */}
//           <div className="relative">
//             <IoChatbubblesOutline
//               className="hover:cursor-pointer"
//               style={iconStyle("chat")}
//               onMouseEnter={() => handleMouseEnter("chat", "Chat")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Chat")}
//             />
//             {hoveredIcon === "chat" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <ImProfile
//               className="hover:cursor-pointer"
//               style={iconStyle("profile")}
//               onMouseEnter={() => handleMouseEnter("profile", "Profile")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Profile")}
//             />
//             {hoveredIcon === "profile" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarCheck
//               className="hover:cursor-pointer"
//               style={iconStyle("apply-leave")}
//               onMouseEnter={() => handleMouseEnter("apply-leave", "Apply Leave")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Apply Leave")}
//             />
//             {hoveredIcon === "apply-leave" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("calendar")}
//               onMouseEnter={() => handleMouseEnter("calendar", "Holidays")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Holidays")}
//             />
//             {hoveredIcon === "calendar" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaSignOutAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("logout")}
//               onMouseEnter={() => handleMouseEnter("logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "logout" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default EmployeeNavBar;





// /* eslint-disable react/prop-types */
// import { useState, useEffect, useMemo } from "react";
// import { ImProfile } from "react-icons/im";
// import { FaBars, FaSignOutAlt, FaClipboardList } from "react-icons/fa";
// import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
// import { IoChatbubblesOutline, IoNewspaperOutline } from "react-icons/io5";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { logoutUser } from "../store/slices/authSlice";

// function EmployeeNavBar({ onIconClick, options }) {
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const excludedTitles = ["Payroll"];
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const flattenedOptions = useMemo(() => {
//     return options.flatMap((option) => {
//       if (option.subOptions) {
//         return [
//           option,
//           ...option.subOptions.map((subOption) => ({
//             ...subOption,
//             isSubOption: true,
//             parentTitle: option.title,
//           })),
//         ];
//       }
//       return option;
//     });
//   }, [options]);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   const iconStyle = (iconName) => ({
//     color: hoveredIcon === iconName ? "#2A546D" : "#2A546D",
//     fontSize: "1.5rem",
//     position: "relative",
//   });

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   useEffect(() => {
//     if (searchQuery) {
//       const filtered = flattenedOptions.filter(
//         (option) =>
//           (option.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             option.name?.toLowerCase().includes(searchQuery.toLowerCase())) &&
//           !excludedTitles.includes(option.title)
//       );
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions]);

//   const handleSearchChange = (e) => setSearchQuery(e.target.value);

//   const handleSuggestionClick = (suggestion) => {
//     if (suggestion.isSubOption) {
//       onIconClick(suggestion.name);
//     } else {
//       onIconClick(suggestion.title);
//     }
//     setSearchQuery("");
//     setFilteredOptions([]);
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
//       navigate("/");
//     }
//   };

//   return (
//     <>
//       <div
//         id="main"
//         className="w-full flex justify-between items-center relative pb-2 top-0"
//       >
//         <div
//           id="topbar"
//           className="flex flex-grow w-full justify-center items-center mt-2 mx-2"
//         >
//           <div className="h-[42px] bg-[#2A546D] ml-10 md:ml-60 w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative">
//             <input
//               className="pl-4 px-4 text-sm placeholder:text-white outline-none placeholder:text-left w-full rounded-xl text-white border-none bg-[#2A546D]"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] overflow-y-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] h-32 left-0 bg-white w-full shadow-lg rounded-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className="py-2 px-4 hover:bg-gray-200 cursor-pointer text-[#2A546D]"
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.isSubOption ? option.name : option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <div className="flex justify-start md:hidden z-50 mr-2">
//           <FaBars
//             className="text-[#2A546D] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => {
//                   onIconClick("Attendance");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaClipboardList
//                   className="hover:cursor-pointer"
//                   style={iconStyle("Attendance")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Attendance</p>
//               </div>

//               <div
//                 onClick={() => {
//                   onIconClick("Chat");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <IoChatbubblesOutline
//                   className="hover:cursor-pointer"
//                   style={iconStyle("Chat")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Chat</p>
//               </div>

//               {/* 👈 NEW Mobile Posts Icon */}
//               <div
//                 onClick={() => {
//                   onIconClick("Posts");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <IoNewspaperOutline
//                   className="hover:cursor-pointer"
//                   style={iconStyle("Posts")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Posts</p>
//               </div>

//               <div
//                 onClick={() => {
//                   onIconClick("Profile");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] pb-1 px-2"
//               >
//                 <ImProfile
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Profile</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Apply Leave");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaCalendarCheck
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Apply Leave</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Holidays");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaCalendarAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Holidays</p>
//               </div>
//               <div
//                 onClick={() => {
//                   handleLogout();
//                   setDropdownOpen(false);
//                 }}
//                 className="py-1 border-b hover:bg-gray-200 flex border-[#2A546D] px-2"
//               >
//                 <FaSignOutAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("filter")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Desktop Icons */}
//         <div
//           id="icons"
//           className="hidden md:flex md:mt-2 justify-around items-center w-auto space-x-4 md:space-x-5 mr-10"
//         >
//           <div className="relative">
//             <FaClipboardList
//               className="hover:cursor-pointer"
//               style={iconStyle("Attendance")}
//               onMouseEnter={() => handleMouseEnter("Attendance", "Attendance")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Attendance")}
//             />
//             {hoveredIcon === "Attendance" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoChatbubblesOutline
//               className="hover:cursor-pointer"
//               style={iconStyle("chat")}
//               onMouseEnter={() => handleMouseEnter("chat", "Chat")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Chat")}
//             />
//             {hoveredIcon === "chat" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           {/* 👈 NEW Desktop Posts Icon */}
//           <div className="relative">
//             <IoNewspaperOutline
//               className="hover:cursor-pointer"
//               style={iconStyle("posts")}
//               onMouseEnter={() => handleMouseEnter("posts", "Posts")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Posts")}
//             />
//             {hoveredIcon === "posts" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <ImProfile
//               className="hover:cursor-pointer"
//               style={iconStyle("profile")}
//               onMouseEnter={() => handleMouseEnter("profile", "Profile")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Profile")}
//             />
//             {hoveredIcon === "profile" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarCheck
//               className="hover:cursor-pointer"
//               style={iconStyle("apply-leave")}
//               onMouseEnter={() =>
//                 handleMouseEnter("apply-leave", "Apply Leave")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Apply Leave")}
//             />
//             {hoveredIcon === "apply-leave" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("calendar")}
//               onMouseEnter={() => handleMouseEnter("calendar", "Holidays")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Holidays")}
//             />
//             {hoveredIcon === "calendar" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaSignOutAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("logout")}
//               onMouseEnter={() => handleMouseEnter("logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "logout" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default EmployeeNavBar;




// /* eslint-disable react/prop-types */
// import { useState, useEffect, useMemo } from "react";
// import { ImProfile } from "react-icons/im";
// import { FaBars, FaSignOutAlt, FaClipboardList } from "react-icons/fa";
// import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
// import { IoChatbubblesOutline, IoNewspaperOutline } from "react-icons/io5";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { logoutUser } from "../store/slices/authSlice";
// import NotificationBell from "./NotificationBell"; // ← NEW

// function EmployeeNavBar({ onIconClick, options }) {
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const excludedTitles = ["Payroll"];
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const flattenedOptions = useMemo(() => {
//     return options.flatMap((option) => {
//       if (option.subOptions) {
//         return [
//           option,
//           ...option.subOptions.map((subOption) => ({
//             ...subOption,
//             isSubOption: true,
//             parentTitle: option.title,
//           })),
//         ];
//       }
//       return option;
//     });
//   }, [options]);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   const iconStyle = (iconName) => ({
//     color: hoveredIcon === iconName ? "#2A546D" : "#2A546D",
//     fontSize: "1.5rem",
//     position: "relative",
//   });

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   useEffect(() => {
//     if (searchQuery) {
//       const filtered = flattenedOptions.filter(
//         (option) =>
//           (option.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             option.name?.toLowerCase().includes(searchQuery.toLowerCase())) &&
//           !excludedTitles.includes(option.title)
//       );
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions]);

//   const handleSearchChange = (e) => setSearchQuery(e.target.value);

//   const handleSuggestionClick = (suggestion) => {
//     if (suggestion.isSubOption) {
//       onIconClick(suggestion.name);
//     } else {
//       onIconClick(suggestion.title);
//     }
//     setSearchQuery("");
//     setFilteredOptions([]);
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
//       navigate("/");
//     }
//   };

//   return (
//     <>
//       <div
//         id="main"
//         className="w-full flex justify-between items-center relative pb-2 top-0"
//       >
//         <div
//           id="topbar"
//           className="flex flex-grow w-full justify-center items-center mt-2 mx-2"
//         >
//           <div className="h-[42px] bg-[#2A546D] ml-10 md:ml-60 w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative">
//             <input
//               className="pl-4 px-4 text-sm placeholder:text-white outline-none placeholder:text-left w-full rounded-xl text-white border-none bg-[#2A546D]"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] overflow-y-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2a546d] h-32 left-0 bg-white w-full shadow-lg rounded-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className="py-2 px-4 hover:bg-gray-200 cursor-pointer text-[#2A546D]"
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.isSubOption ? option.name : option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Mobile Menu — bell + hamburger */}
//         <div className="flex items-center gap-2 md:hidden z-50 mr-2">
//           <NotificationBell />                                     {/* ← NEW */}
//           <FaBars
//             className="text-[#2A546D] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => {
//                   onIconClick("Attendance");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaClipboardList
//                   className="hover:cursor-pointer"
//                   style={iconStyle("Attendance")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Attendance</p>
//               </div>

//               <div
//                 onClick={() => {
//                   onIconClick("Chat");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <IoChatbubblesOutline
//                   className="hover:cursor-pointer"
//                   style={iconStyle("Chat")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Chat</p>
//               </div>

//               <div
//                 onClick={() => {
//                   onIconClick("Posts");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <IoNewspaperOutline
//                   className="hover:cursor-pointer"
//                   style={iconStyle("Posts")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Posts</p>
//               </div>

//               <div
//                 onClick={() => {
//                   onIconClick("Profile");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] pb-1 px-2"
//               >
//                 <ImProfile
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Profile</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Apply Leave");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaCalendarCheck
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Apply Leave</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Holidays");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#2A546D] py-1 px-2"
//               >
//                 <FaCalendarAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Holidays</p>
//               </div>
//               <div
//                 onClick={() => {
//                   handleLogout();
//                   setDropdownOpen(false);
//                 }}
//                 className="py-1 border-b hover:bg-gray-200 flex border-[#2A546D] px-2"
//               >
//                 <FaSignOutAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("filter")}
//                 />
//                 <p className="pl-2 text-[#2A546D]">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Desktop Icons — bell first, then existing icons */}
//         <div
//           id="icons"
//           className="hidden md:flex md:mt-2 justify-around items-center w-auto space-x-4 md:space-x-5 mr-10"
//         >
//           <NotificationBell />                                     {/* ← NEW */}

//           <div className="relative">
//             <FaClipboardList
//               className="hover:cursor-pointer"
//               style={iconStyle("Attendance")}
//               onMouseEnter={() => handleMouseEnter("Attendance", "Attendance")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Attendance")}
//             />
//             {hoveredIcon === "Attendance" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoChatbubblesOutline
//               className="hover:cursor-pointer"
//               style={iconStyle("chat")}
//               onMouseEnter={() => handleMouseEnter("chat", "Chat")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Chat")}
//             />
//             {hoveredIcon === "chat" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoNewspaperOutline
//               className="hover:cursor-pointer"
//               style={iconStyle("posts")}
//               onMouseEnter={() => handleMouseEnter("posts", "Posts")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Posts")}
//             />
//             {hoveredIcon === "posts" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <ImProfile
//               className="hover:cursor-pointer"
//               style={iconStyle("profile")}
//               onMouseEnter={() => handleMouseEnter("profile", "Profile")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Profile")}
//             />
//             {hoveredIcon === "profile" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarCheck
//               className="hover:cursor-pointer"
//               style={iconStyle("apply-leave")}
//               onMouseEnter={() =>
//                 handleMouseEnter("apply-leave", "Apply Leave")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Apply Leave")}
//             />
//             {hoveredIcon === "apply-leave" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaCalendarAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("calendar")}
//               onMouseEnter={() => handleMouseEnter("calendar", "Holidays")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Holidays")}
//             />
//             {hoveredIcon === "calendar" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//           <div className="relative">
//             <FaSignOutAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("logout")}
//               onMouseEnter={() => handleMouseEnter("logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "logout" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-[#2A546D] text-white text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default EmployeeNavBar;






/* eslint-disable react/prop-types */
import { useState, useEffect, useMemo, useRef } from "react";
import { ImProfile } from "react-icons/im";
import {
  FaBars, FaSignOutAlt, FaClipboardList,
  FaCalendarAlt, FaCalendarCheck, FaCheck,
} from "react-icons/fa";
import { IoChatbubblesOutline, IoNewspaperOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../store/slices/authSlice";
import NotificationBell from "./NotificationBell";
import { useTheme } from "../context/ThemeContext";
import CloudMoodIcon from "../components/common/CloudMoodIcon";

// ─────────────────────────────────────────────────────────────────
// ✨ ThemePickerPanel — HOISTED OUT of EmployeeNavBar to keep
//    native color pickers stable during drag.
//    Now also styled as a glass-morphism card.
// ─────────────────────────────────────────────────────────────────
function ThemePickerPanel({ onClose }) {
  const {
    theme, setTheme, themes,
    customColors, setCustomColors,
    buildGradient, darken,
  } = useTheme();

  const handlePresetClick = (key) => {
    setTheme(key);
    onClose?.();
  };

  const handleModeChange = (n) => {
    const next = customColors.slice(0, n);
    while (next.length < n) {
      const last = next[next.length - 1] || "#0098F1";
      next.push(darken(last, 15));
    }
    setCustomColors(next);
    if (theme !== "custom") setTheme("custom");
  };

  const handleColorChange = (i, value) => {
    const next = [...customColors];
    next[i] = value;
    setCustomColors(next);
    if (theme !== "custom") setTheme("custom");
  };

  const handleApply = () => {
    setTheme("custom");
    onClose?.();
  };

  return (
    <>
      <div className="px-1 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-[0.12em]">
        Choose a cloud mood
      </div>

      {/* Presets grid — glass-tinted tiles with glow on active */}
      <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto p-1 sm:grid-cols-4">
        {Object.entries(themes)
          .filter(([k]) => k !== "custom")
          .map(([key, t]) => (
            <button
              key={key}
              onClick={() => handlePresetClick(key)}
              className={`relative h-12 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-0.5 overflow-hidden ${
                theme === key
                  ? "border-slate-800 scale-105 shadow-lg shadow-black/20"
                  : "border-white/40 hover:border-slate-300 hover:scale-105 hover:shadow-md"
              }`}
              style={{
                background: buildGradient(t.stops || [t.primary, t.hover]),
                boxShadow: theme === key
                  ? `0 6px 20px ${t.primary}60, inset 0 1px 0 rgba(255,255,255,0.3)`
                  : `inset 0 1px 0 rgba(255,255,255,0.2)`,
              }}
              title={t.name}
              aria-label={`Apply ${t.name} cloud mood`}
              aria-pressed={theme === key}
            >
              <CloudMoodIcon mood={t.icon} size={18} style={{ color: t.isDark ? "#fff" : "#334155" }} />
              <span className={`max-w-full truncate px-1 text-[9px] font-semibold leading-none ${t.isDark ? "text-white" : "text-slate-800"}`}>
                {t.name}
              </span>
              {theme === key && (
                <FaCheck size={9} className="absolute right-1 top-1 z-10 text-slate-800 drop-shadow-lg" />
              )}
            </button>
          ))}
      </div>

      {/* Custom gradient section */}
      <div className="border-t border-white/40 mt-3 pt-3 px-1">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.12em] mb-2">
          Custom Gradient
        </div>

        {/* Mode tabs — pill-shaped with glass hover */}
        <div className="flex gap-1 mb-2.5 bg-white/60 p-1 rounded-xl border border-white/50">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => handleModeChange(n)}
              className={`flex-1 text-[10px] font-bold py-1.5 rounded-lg transition-all duration-150 ${
                customColors.length === n
                  ? "bg-white text-slate-800 shadow-md shadow-black/10"
                  : "text-slate-500 hover:text-slate-700 hover:bg-white/60"
              }`}
            >
              {n} Color{n > 1 ? "s" : ""}
            </button>
          ))}
        </div>

        {/* Color pickers + live preview */}
        <div className="flex items-center gap-1.5 mb-2.5">
          {customColors.map((c, i) => (
            <div
              key={i}
              className="relative w-8 h-8 rounded-xl overflow-hidden border border-white/60 shadow-md shadow-black/10 hover:scale-110 transition-transform"
            >
              <input
                type="color"
                value={c}
                onChange={(e) => handleColorChange(i, e.target.value)}
                className="absolute inset-0 w-full h-full cursor-pointer border-0 p-0 bg-transparent"
                style={{ padding: 0 }}
                title={`Color ${i + 1}`}
              />
            </div>
          ))}
          <div
            className="flex-1 h-8 rounded-xl border border-white/60 shadow-inner ring-1 ring-white/40"
            style={{ background: buildGradient(customColors) }}
            title="Gradient preview"
          />
        </div>

        <button
          onClick={handleApply}
          className={`w-full text-xs font-bold py-2 rounded-xl transition-all duration-200 ${
            theme === "custom"
              ? "bg-slate-800 text-white shadow-lg shadow-slate-900/20"
              : "bg-white/80 hover:bg-white text-slate-700 border border-white/60 shadow-md shadow-black/5"
          }`}
        >
          {theme === "custom" ? "✓ Custom Active" : "Apply Custom"}
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────
// Main navbar — glass morphism
// ─────────────────────────────────────────────────────────────────
function EmployeeNavBar({ onIconClick, options }) {
  const [hoveredIcon, setHoveredIcon] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [tooltip, setTooltip] = useState("");
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);
  const excludedTitles = ["Payroll"];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const flattenedOptions = useMemo(() => {
    return options.flatMap((option) => {
      if (option.subOptions) {
        return [
          option,
          ...option.subOptions.map((subOption) => ({
            ...subOption,
            isSubOption: true,
            parentTitle: option.title,
          })),
        ];
      }
      return option;
    });
  }, [options]);

  const handleMouseEnter = (iconName, tooltipText) => {
    setHoveredIcon(iconName);
    setTooltip(tooltipText);
  };

  const handleMouseLeave = () => {
    setHoveredIcon("");
    setTooltip("");
  };

  const iconStyle = (iconName) => ({
    color: "var(--primary)",
    fontSize: "1.5rem",
    position: "relative",
    opacity: hoveredIcon === iconName ? 1 : 0.85,
    transition: "opacity 0.15s ease",
  });

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  useEffect(() => {
    if (searchQuery) {
      const filtered = flattenedOptions.filter(
        (option) =>
          (option.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            option.name?.toLowerCase().includes(searchQuery.toLowerCase())) &&
          !excludedTitles.includes(option.title)
      );
      setFilteredOptions(filtered);
    } else {
      setFilteredOptions([]);
    }
  }, [searchQuery, flattenedOptions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.isSubOption) {
      onIconClick(suggestion.name);
    } else {
      onIconClick(suggestion.title);
    }
    setSearchQuery("");
    setFilteredOptions([]);
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      /* ignore */
    } finally {
      localStorage.removeItem("employeeJwt");
      localStorage.removeItem("employee");
      localStorage.removeItem("EMPLOYEE_ACTIVE_TAB");
      navigate("/login", { replace: true });
    }
  };

  const MobileMenuItem = ({ Icon, label, onClick, isDestructive }) => (
    <div
      onClick={onClick}
      className={`border-b border-white/30 last:border-0 flex items-center py-2.5 px-3 cursor-pointer transition-all duration-150 ${
        isDestructive
          ? "hover:bg-rose-50/70 active:bg-rose-100/70"
          : "hover:bg-primary-soft/60 active:bg-primary-soft/80"
      }`}
    >
      <Icon
        style={{
          color: isDestructive ? "#E11D48" : "var(--primary)",
          fontSize: "1.2rem",
        }}
      />
      <p
        className={`pl-2.5 font-semibold text-sm ${
          isDestructive ? "text-rose-600" : "text-primary"
        }`}
      >
        {label}
      </p>
    </div>
  );

  return (
    <>
      <div
        id="main"
        className="w-full flex justify-between items-center relative pb-2 top-0"
      >
        {/* ── Glass search bar ── */}
        <div
          id="topbar"
          className="flex flex-grow w-full justify-center items-center mt-2 mx-2"
        >
          <div
            className="h-11 ml-10 md:ml-60 w-[180px] sm:w-[300px] lg:w-[560px] rounded-2xl flex justify-center items-center relative
                       backdrop-blur-xl bg-white/70 border border-white/60
                       shadow-lg shadow-primary/10 ring-1 ring-white/40
                       focus-within:border-primary/40 focus-within:shadow-primary/20
                       transition-all duration-300"
          >
            <input
              className="pl-5 pr-4 text-sm placeholder:text-slate-500 outline-none placeholder:text-left w-full rounded-2xl text-slate-800 border-none bg-transparent"
              type="search"
              placeholder="Search Anything here...."
              value={searchQuery}
              onChange={handleSearchChange}
            />

            {filteredOptions.length > 0 && (
              <div
                className="absolute top-[50px] overflow-y-auto scrollbar-thin max-h-44 left-0 w-full
                           backdrop-blur-2xl bg-white/90 border border-white/60
                           shadow-2xl shadow-primary/20 rounded-2xl z-50 overflow-hidden"
              >
                {filteredOptions.map((option, index) => (
                  <div
                    key={index}
                    className="py-2.5 px-4 hover:bg-primary-soft/60 cursor-pointer text-primary text-sm font-medium transition-colors border-b border-white/30 last:border-0"
                    onClick={() => handleSuggestionClick(option)}
                  >
                    {option.isSubOption ? option.name : option.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Mobile controls ── */}
        <div className="flex items-center gap-2 md:hidden z-50 mr-2">
          <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />
          <button
            onClick={() => setDropdownOpen((open) => !open)}
            className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md bg-white/60 border border-white/60 shadow-md shadow-primary/10 text-primary hover:bg-white/80 active:scale-95 transition-all duration-150"
            aria-label="Open cloud moods"
            title="Open cloud moods"
          >
            <CloudMoodIcon size={18} />
          </button>
          <button
            onClick={toggleDropdown}
            className="w-10 h-10 rounded-xl flex items-center justify-center
                       backdrop-blur-md bg-white/60 border border-white/60
                       shadow-md shadow-primary/10 text-primary
                       hover:bg-white/80 active:scale-95 transition-all duration-150"
            aria-label="Menu"
          >
            <FaBars size={18} />
          </button>

          {dropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm"
                onClick={() => setDropdownOpen(false)}
              />
              <div
                id="icons"
                className="absolute right-2 top-full mt-2 w-72 max-h-[75vh] overflow-y-auto flex flex-col
                           backdrop-blur-2xl bg-white/85 border border-white/60
                           shadow-2xl shadow-black/20 rounded-2xl z-50"
              >
                <div className="border-b border-white/40 p-3">
                  <ThemePickerPanel onClose={() => setDropdownOpen(false)} />
                </div>

                <MobileMenuItem
                  Icon={FaClipboardList}
                  label="Attendance"
                  onClick={() => { onIconClick("Attendance"); setDropdownOpen(false); }}
                />
                <MobileMenuItem
                  Icon={IoChatbubblesOutline}
                  label="Chat"
                  onClick={() => { onIconClick("Chat"); setDropdownOpen(false); }}
                />
                <MobileMenuItem
                  Icon={IoNewspaperOutline}
                  label="Posts"
                  onClick={() => { onIconClick("Posts"); setDropdownOpen(false); }}
                />
                <MobileMenuItem
                  Icon={ImProfile}
                  label="Profile"
                  onClick={() => { onIconClick("Profile"); setDropdownOpen(false); }}
                />
                <MobileMenuItem
                  Icon={FaCalendarCheck}
                  label="Apply Leave"
                  onClick={() => { onIconClick("Apply Leave"); setDropdownOpen(false); }}
                />
                <MobileMenuItem
                  Icon={FaCalendarAlt}
                  label="Holidays"
                  onClick={() => { onIconClick("Holidays"); setDropdownOpen(false); }}
                />
                <MobileMenuItem
                  Icon={FaSignOutAlt}
                  label="Logout"
                  isDestructive
                  onClick={() => { handleLogout(); setDropdownOpen(false); }}
                />
              </div>
            </>
          )}
        </div>

        {/* ── Desktop controls ── */}
        <div
          id="icons"
          className="hidden md:flex md:mt-2 justify-around items-center w-auto space-x-3 md:space-x-4 mr-10"
        >
          {/* Theme picker */}
          <div className="relative" ref={themeMenuRef}>
            <button
              onClick={() => setThemeMenuOpen(!themeMenuOpen)}
              className="w-10 h-10 rounded-xl flex items-center justify-center
                         backdrop-blur-md bg-white/60 border border-white/60
                         shadow-md shadow-primary/10 text-primary
                         hover:bg-white/80 hover:shadow-primary/20 active:scale-95
                         transition-all duration-200"
              title="Choose cloud mood"
              aria-label="Choose cloud mood"
            >
              <CloudMoodIcon size={19} />
            </button>
            {themeMenuOpen && (
              <div
                className="absolute right-0 top-full mt-3 w-72 p-3
                           backdrop-blur-2xl bg-white/90 border border-white/60
                           shadow-2xl shadow-black/20 rounded-2xl z-50
                           animate-in fade-in zoom-in-95"
              >
                <ThemePickerPanel onClose={() => setThemeMenuOpen(false)} />
              </div>
            )}
          </div>

          <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />

          {/* Icon buttons — glass pill hover */}
          <button
            onMouseEnter={() => handleMouseEnter("Attendance", "Attendance")}
            onMouseLeave={handleMouseLeave}
            onClick={() => onIconClick("Attendance")}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       hover:bg-white/70 hover:backdrop-blur-md hover:border hover:border-white/60
                       active:scale-95 transition-all duration-200"
          >
            <FaClipboardList style={iconStyle("Attendance")} />
            {hoveredIcon === "Attendance" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-50">
                {tooltip}
              </div>
            )}
          </button>

          <button
            onMouseEnter={() => handleMouseEnter("chat", "Chat")}
            onMouseLeave={handleMouseLeave}
            onClick={() => onIconClick("Chat")}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       hover:bg-white/70 hover:backdrop-blur-md hover:border hover:border-white/60
                       active:scale-95 transition-all duration-200"
          >
            <IoChatbubblesOutline style={iconStyle("chat")} />
            {hoveredIcon === "chat" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-50">
                {tooltip}
              </div>
            )}
          </button>

          <button
            onMouseEnter={() => handleMouseEnter("posts", "Posts")}
            onMouseLeave={handleMouseLeave}
            onClick={() => onIconClick("Posts")}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       hover:bg-white/70 hover:backdrop-blur-md hover:border hover:border-white/60
                       active:scale-95 transition-all duration-200"
          >
            <IoNewspaperOutline style={iconStyle("posts")} />
            {hoveredIcon === "posts" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-50">
                {tooltip}
              </div>
            )}
          </button>

          <button
            onMouseEnter={() => handleMouseEnter("profile", "Profile")}
            onMouseLeave={handleMouseLeave}
            onClick={() => onIconClick("Profile")}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       hover:bg-white/70 hover:backdrop-blur-md hover:border hover:border-white/60
                       active:scale-95 transition-all duration-200"
          >
            <ImProfile style={iconStyle("profile")} />
            {hoveredIcon === "profile" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-50">
                {tooltip}
              </div>
            )}
          </button>

          <button
            onMouseEnter={() => handleMouseEnter("apply-leave", "Apply Leave")}
            onMouseLeave={handleMouseLeave}
            onClick={() => onIconClick("Apply Leave")}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       hover:bg-white/70 hover:backdrop-blur-md hover:border hover:border-white/60
                       active:scale-95 transition-all duration-200"
          >
            <FaCalendarCheck style={iconStyle("apply-leave")} />
            {hoveredIcon === "apply-leave" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-50">
                {tooltip}
              </div>
            )}
          </button>

          <button
            onMouseEnter={() => handleMouseEnter("calendar", "Holidays")}
            onMouseLeave={handleMouseLeave}
            onClick={() => onIconClick("Holidays")}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       hover:bg-white/70 hover:backdrop-blur-md hover:border hover:border-white/60
                       active:scale-95 transition-all duration-200"
          >
            <FaCalendarAlt style={iconStyle("calendar")} />
            {hoveredIcon === "calendar" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-50">
                {tooltip}
              </div>
            )}
          </button>

          <button
            onMouseEnter={() => handleMouseEnter("logout", "Logout")}
            onMouseLeave={handleMouseLeave}
            onClick={handleLogout}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center
                       hover:bg-rose-50/80 hover:backdrop-blur-md hover:border hover:border-rose-200/60
                       active:scale-95 transition-all duration-200"
          >
            <FaSignOutAlt
              style={{
                color: hoveredIcon === "logout" ? "#E11D48" : "var(--primary)",
                fontSize: "1.4rem",
                transition: "color 0.15s ease",
              }}
            />
            {hoveredIcon === "logout" && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-rose-600/95 backdrop-blur-md text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap z-50">
                {tooltip}
              </div>
            )}
          </button>
        </div>
      </div>
    </>
  );
}

export default EmployeeNavBar;