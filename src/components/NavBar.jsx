// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo } from "react";

// import { useNavigate } from "react-router-dom";
// import {
//   FaEnvelope,
//   FaBars,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import { IoMdLogOut } from "react-icons/io";
// // import { logout } from "../State/Auth/Action";
// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const excludedTitles = [
//     "PayRoll",
//     "HR Management",
//     "Reports",
//     "Accounts",
//     "Authentication",
//     "Project",
//     "Logout",
//     "Register",
//     "Forgot Password",
//     "Page 404",
//   ];

//   const jwt = localStorage.getItem("hrjwt");
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     dispatch(logout(jwt));
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     navigate("/option");
//   };
//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
//       if (option.subOptions) {
//         return [
//           option,
//           ...option.subOptions.map((subOption) => ({
//             ...subOption,
//             isSubOption: true, // Flag to identify if it's a subOption
//             parentTitle: option.title, // Store parent title to use if needed
//           })),
//         ];
//       }
//       return option;
//     });
//   }, [options, projectOptions]);

//   // Handle search input change
//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   // Filter options based on search query
//   // useEffect(() => {
//   //   if (searchQuery) {
//   //     const query = searchQuery.toLowerCase();
//   //     const filtered = flattenedOptions.filter(
//   //       (option) =>
//   //         option.title?.toLowerCase().includes(query) ||
//   //         option.name?.toLowerCase().includes(query) ||
//   //         (option.isSubOption &&
//   //           option.parentTitle?.toLowerCase().includes(query) &&
//   //           !excludedTitles.includes(option.title))
//   //     );
//   //     setFilteredOptions(filtered);
//   //   } else {
//   //     setFilteredOptions([]);
//   //   }
//   // }, [searchQuery, flattenedOptions]);
//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);

//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);

//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) ||
//             option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]);

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//   };

//   const iconStyle = (iconName) => ({
//     color: hoveredIcon === iconName ? "#0098f1" : "#0098f1",
//     fontSize: "1.5rem",
//   });

//   const toggleDropdown = () => {
//     setDropdownOpen(!dropdownOpen);
//   };

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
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
//           <div className="h-[42px]  bg-[#0098f1] ml-10 md:ml-60   w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative">
//             <input
//               className="pl-4 px-4  bg-[#0098f1]  text-sm placeholder:text-white outline-none placeholder:text-left w-full rounded-xl text-white border-none"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] rounded-lg overflow-y-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#0098f1] h-32 left-0 bg-white w-full shadow-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className={`py-2 px-4 hover:bg-[#0098f1] hover:bg-opacity-10 cursor-pointer text-[#0098f1] ${
//                       option.isSubOption ? "" : ""
//                     }`}
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.isSubOption ? option.title : option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="flex justify-start md:hidden z-50 mr-2">
//           <FaBars
//             className="text-[#0098f1] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => onIconClick("Events")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out pb-1 px-2"
//               >
//                 <FaCalendarCheck
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Events</p>
//               </div>

//               <div
//                 onClick={() => onIconClick("Chat")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <TiMessages
//                   className="hover:cursor-pointer"
//                   style={iconStyle("message")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Messages</p>
//               </div>
//               {/* <div
//                 onClick={() => onIconClick("Inbox")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaEnvelope
//                   className="hover:cursor-pointer"
//                   style={iconStyle("mail")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Mails</p>
//               </div> */}
//               <div
//                 onClick={() => onIconClick("Holiday")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 pt-1 px-2"
//               >
//                 <FaCalendarAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                   onMouseEnter={() => handleMouseEnter("calendar")}
//                   onMouseLeave={handleMouseLeave}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Holidays</p>
//               </div>
//               <div
//                 onClick={() => onIconClick("Activities")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaTasks
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Activities</p>
//               </div>
//               <div
//                 onClick={handleLogout}
//                 className="py-1 border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out px-2"
//               >
//                 <IoMdLogOut
//                   className="hover:cursor-pointer"
//                   style={iconStyle("filter")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         <div
//           id="icons"
//           className="hidden md:flex md:mt-2 justify-around items-center w-auto space-x-4 md:space-x-5 mr-10"
//         >
//           <div className="relative">
//             <FaCalendarCheck
//               className="hover:cursor-pointer"
//               style={iconStyle("Events")}
//               onMouseEnter={() => handleMouseEnter("Events", "Events")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Events")}
//             />
//             {hoveredIcon === "Events" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <TiMessages
//               className="hover:cursor-pointer"
//               style={iconStyle("Chat")}
//               onMouseEnter={() => handleMouseEnter("Chat", "Chat")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Chat")}
//             />
//             {hoveredIcon === "Chat" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           {/* <div className="relative">
//             <FaEnvelope
//               className="hover:cursor-pointer"
//               style={iconStyle("Inbox")}
//               onMouseEnter={() => handleMouseEnter("Inbox", "Inbox")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Inbox")}
//             />
//             {hoveredIcon === "Inbox" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div> */}

//           <div className="relative">
//             <FaCalendarAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("Holiday")}
//               onMouseEnter={() => handleMouseEnter("Holiday", "Holiday")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Holiday")}
//             />
//             {hoveredIcon === "Holiday" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaTasks
//               className="hover:cursor-pointer"
//               style={iconStyle("Activities")}
//               onMouseEnter={() => handleMouseEnter("Activities", "Activities")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Activities")}
//             />
//             {hoveredIcon === "Activities" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoMdLogOut
//               className="hover:cursor-pointer"
//               style={iconStyle("Logout")}
//               onMouseEnter={() => handleMouseEnter("Logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "Logout" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default NavBar;




// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaEnvelope,
//   FaBars,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import { IoMdLogOut } from "react-icons/io";
// // import { logout } from "../State/Auth/Action";

// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
  
//   // Fix: Wrap excludedTitles in useMemo to prevent recreation on every render
//   const excludedTitles = useMemo(() => [
//     "PayRoll",
//     "HR Management",
//     "Reports",
//     "Accounts",
//     "Authentication",
//     "Project",
//     "Logout",
//     "Register",
//     "Forgot Password",
//     "Page 404",
//   ], []);

//   const jwt = localStorage.getItem("hrjwt");
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     // Fix: Make sure you import the correct logout action
//     // dispatch(logout(jwt));
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     localStorage.removeItem("token"); // Add this if you're using token
//     localStorage.removeItem("user"); // Add this if you're using user
//     navigate("/option");
//   };

//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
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
//   }, [options, projectOptions]);

//   // Handle search input change
//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   // Filter options based on search query - FIXED
//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);
//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);

//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) ||
//             option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]); // Now excludedTitles is stable

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//   };

//   const iconStyle = (iconName) => ({
//     color: hoveredIcon === iconName ? "#0098f1" : "#0098f1",
//     fontSize: "1.5rem",
//   });

//   const toggleDropdown = () => {
//     setDropdownOpen(!dropdownOpen);
//   };

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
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
//           <div className="h-[42px]  bg-[#0098f1] ml-10 md:ml-60   w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative">
//             <input
//               className="pl-4 px-4  bg-[#0098f1]  text-sm placeholder:text-white outline-none placeholder:text-left w-full rounded-xl text-white border-none"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] rounded-lg overflow-y-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#0098f1] h-32 left-0 bg-white w-full shadow-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className={`py-2 px-4 hover:bg-[#0098f1] hover:bg-opacity-10 cursor-pointer text-[#0098f1] ${
//                       option.isSubOption ? "" : ""
//                     }`}
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.isSubOption ? option.title : option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="flex justify-start md:hidden z-50 mr-2">
//           <FaBars
//             className="text-[#0098f1] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => onIconClick("Events")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out pb-1 px-2"
//               >
//                 <FaCalendarCheck
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Events</p>
//               </div>

//               <div
//                 onClick={() => onIconClick("Chat")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <TiMessages
//                   className="hover:cursor-pointer"
//                   style={iconStyle("message")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Messages</p>
//               </div>
              
//               <div
//                 onClick={() => onIconClick("Holiday")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 pt-1 px-2"
//               >
//                 <FaCalendarAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                   onMouseEnter={() => handleMouseEnter("calendar")}
//                   onMouseLeave={handleMouseLeave}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Holidays</p>
//               </div>
//               <div
//                 onClick={() => onIconClick("Activities")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaTasks
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Activities</p>
//               </div>
//               <div
//                 onClick={handleLogout}
//                 className="py-1 border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out px-2"
//               >
//                 <IoMdLogOut
//                   className="hover:cursor-pointer"
//                   style={iconStyle("filter")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         <div
//           id="icons"
//           className="hidden md:flex md:mt-2 justify-around items-center w-auto space-x-4 md:space-x-5 mr-10"
//         >
//           <div className="relative">
//             <FaCalendarCheck
//               className="hover:cursor-pointer"
//               style={iconStyle("Events")}
//               onMouseEnter={() => handleMouseEnter("Events", "Events")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Events")}
//             />
//             {hoveredIcon === "Events" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <TiMessages
//               className="hover:cursor-pointer"
//               style={iconStyle("Chat")}
//               onMouseEnter={() => handleMouseEnter("Chat", "Chat")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Chat")}
//             />
//             {hoveredIcon === "Chat" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaCalendarAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("Holiday")}
//               onMouseEnter={() => handleMouseEnter("Holiday", "Holiday")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Holiday")}
//             />
//             {hoveredIcon === "Holiday" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaTasks
//               className="hover:cursor-pointer"
//               style={iconStyle("Activities")}
//               onMouseEnter={() => handleMouseEnter("Activities", "Activities")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Activities")}
//             />
//             {hoveredIcon === "Activities" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoMdLogOut
//               className="hover:cursor-pointer"
//               style={iconStyle("Logout")}
//               onMouseEnter={() => handleMouseEnter("Logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "Logout" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default NavBar;




// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaEnvelope,
//   FaBars,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaTasks,
//   FaNewspaper,
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import { IoMdLogOut } from "react-icons/io";

// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");

//   const excludedTitles = useMemo(
//     () => [
//       "PayRoll",
//       "HR Management",
//       "Reports",
//       "Accounts",
//       "Authentication",
//       "Project",
//       "Logout",
//       "Register",
//       "Forgot Password",
//       "Page 404",
//     ],
//     []
//   );

//   const jwt = localStorage.getItem("hrjwt");
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/option");
//   };

//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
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
//   }, [options, projectOptions]);

//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);
//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);

//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) ||
//             option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]);

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//   };

//   const iconStyle = (iconName) => ({
//     color: hoveredIcon === iconName ? "#0098f1" : "#0098f1",
//     fontSize: "1.5rem",
//   });

//   const toggleDropdown = () => {
//     setDropdownOpen(!dropdownOpen);
//   };

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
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
//           <div className="h-[42px] bg-[#0098f1] ml-10 md:ml-60 w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative">
//             <input
//               className="pl-4 px-4 bg-[#0098f1] text-sm placeholder:text-white outline-none placeholder:text-left w-full rounded-xl text-white border-none"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] rounded-lg overflow-y-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098f1] h-32 left-0 bg-white w-full shadow-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className={`py-2 px-4 hover:bg-[#0098f1] hover:bg-opacity-10 cursor-pointer text-[#0098f1] ${
//                       option.isSubOption ? "" : ""
//                     }`}
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="flex justify-start md:hidden z-50 mr-2">
//           <FaBars
//             className="text-[#0098f1] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => onIconClick("Events")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out pb-1 px-2"
//               >
//                 <FaCalendarCheck
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Events</p>
//               </div>

//               <div
//                 onClick={() => onIconClick("Chat")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <TiMessages
//                   className="hover:cursor-pointer"
//                   style={iconStyle("message")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Messages</p>
//               </div>

//               {/* 👈 NEW Mobile Posts Icon */}
//               <div
//                 onClick={() => onIconClick("Posts")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaNewspaper
//                   className="hover:cursor-pointer"
//                   style={iconStyle("posts")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Posts</p>
//               </div>

//               <div
//                 onClick={() => onIconClick("Holiday")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 pt-1 px-2"
//               >
//                 <FaCalendarAlt
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                   onMouseEnter={() => handleMouseEnter("calendar")}
//                   onMouseLeave={handleMouseLeave}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Holidays</p>
//               </div>
//               <div
//                 onClick={() => onIconClick("Activities")}
//                 className="border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaTasks
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Activities</p>
//               </div>
//               <div
//                 onClick={handleLogout}
//                 className="py-1 border-b hover:bg-gray-200 flex border-[#0098f1] transition-all duration-1000 ease-in-out px-2"
//               >
//                 <IoMdLogOut
//                   className="hover:cursor-pointer"
//                   style={iconStyle("filter")}
//                 />
//                 <p className="pl-2 text-[#0098f1]">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         <div
//           id="icons"
//           className="hidden md:flex md:mt-2 justify-around items-center w-auto space-x-4 md:space-x-5 mr-10"
//         >
//           <div className="relative">
//             <FaCalendarCheck
//               className="hover:cursor-pointer"
//               style={iconStyle("Events")}
//               onMouseEnter={() => handleMouseEnter("Events", "Events")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Events")}
//             />
//             {hoveredIcon === "Events" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <TiMessages
//               className="hover:cursor-pointer"
//               style={iconStyle("Chat")}
//               onMouseEnter={() => handleMouseEnter("Chat", "Chat")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Chat")}
//             />
//             {hoveredIcon === "Chat" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           {/* 👈 NEW Desktop Posts Icon */}
//           <div className="relative">
//             <FaNewspaper
//               className="hover:cursor-pointer"
//               style={iconStyle("Posts")}
//               onMouseEnter={() => handleMouseEnter("Posts", "Posts")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Posts")}
//             />
//             {hoveredIcon === "Posts" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaCalendarAlt
//               className="hover:cursor-pointer"
//               style={iconStyle("Holiday")}
//               onMouseEnter={() => handleMouseEnter("Holiday", "Holiday")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Holiday")}
//             />
//             {hoveredIcon === "Holiday" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaTasks
//               className="hover:cursor-pointer"
//               style={iconStyle("Activities")}
//               onMouseEnter={() => handleMouseEnter("Activities", "Activities")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Activities")}
//             />
//             {hoveredIcon === "Activities" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoMdLogOut
//               className="hover:cursor-pointer"
//               style={iconStyle("Logout")}
//               onMouseEnter={() => handleMouseEnter("Logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "Logout" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#0098f1] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // export default NavBar;
// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaBars, FaCalendarAlt, FaCalendarCheck,
//   FaTasks, FaNewspaper, FaSearch, FaTimes, FaSignOutAlt,
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import NotificationBell from "./NotificationBell";

// // ── Company logo ──
// import logoImg from "../assets/logo/HRMS_logo.jpeg";
// const COMPANY_NAME = "HRMS";
// const LOGO_FALLBACK_TEXT = "HR";

// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const [logoError, setLogoError] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

//   const excludedTitles = useMemo(
//     () => [
//       "PayRoll", "HR Management", "Reports", "Accounts", "Authentication",
//       "Project", "Logout", "Register", "Forgot Password", "Page 404",
//     ],
//     []
//   );

//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/option");
//   };

//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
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
//   }, [options, projectOptions]);

//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);
//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);
//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) ||
//             option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]);

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//     setMobileSearchOpen(false);
//   };

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };
//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   // ── Company logo ──
//   const CompanyLogo = () => {
//     if (logoError) {
//       return (
//         <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#0098F1] to-[#0077cc] flex items-center justify-center shadow-sm flex-shrink-0">
//           <span className="text-white font-bold text-sm">{LOGO_FALLBACK_TEXT}</span>
//         </div>
//       );
//     }
//     return (
//       <img
//         src={logoImg}
//         alt={COMPANY_NAME}
//         className="h-[50px] w-[100px] rounded-lg object-contain flex-shrink-0"
//         onError={() => setLogoError(true)}
//       />
//     );
//   };

//   // ── Desktop icon ──
//   const NavIcon = ({ id, title, Icon, onClick }) => (
//     <div className="relative">
//       <button
//         onClick={onClick}
//         onMouseEnter={() => handleMouseEnter(id, title)}
//         onMouseLeave={handleMouseLeave}
//         className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
//           hoveredIcon === id
//             ? "bg-[#0098F1] text-white shadow-md shadow-blue-500/20"
//             : "text-slate-600 hover:text-[#0098F1] hover:bg-[#0098F1]/10"
//         }`}
//         aria-label={title}
//       >
//         <Icon size={16} />
//       </button>
//       {hoveredIcon === id && (
//         <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
//           {tooltip}
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-1.5 h-1.5 bg-slate-900" />
//         </div>
//       )}
//     </div>
//   );

//   // ── Mobile menu item ──
//   const MobileItem = ({ Icon, label, onClick }) => (
//     <button
//       onClick={onClick}
//       className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0098F1] transition-colors rounded-lg"
//     >
//       <span className="text-[#0098F1] text-base">{Icon}</span>
//       <span>{label}</span>
//     </button>
//   );

//   return (
//     <div id="main" className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm">
//       <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-16">
        
//         {/* ── Left Side: Logo & Search ── */}
//         <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
          
//           {/* Mobile: Search Icon */}
//           <button
//             onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
//             className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0"
//             aria-label="Search"
//           >
//             <FaSearch size={16} />
//           </button>

//           <div className="relative flex items-center md:gap-4 gap-2 md:ml-[30%] ml-0 max-w-lg md:max-w-2xl">

//           {/* Logo */}
//           <div className="flex items-center gap-2 flex-shrink-0 ">
//             <CompanyLogo className ="md:w-[200px] md:h-[50px] " />
//             <span className="hidden sm:inline text-[16px] font-bold text-slate-800 tracking-tight">
//               {COMPANY_NAME}
//             </span>
//           </div>

//           {/* Desktop Divider */}
//           <div className="hidden md:block w-px h-6 bg-slate-200 flex-shrink-0 mx-1" />

//           {/* Desktop Search */}
//           <div className="hidden md:block flex-1 max-w-lg relative md:max-w-xl lg:max-w-3xl  ">
//             <div className="relative">
//               <FaSearch
//                 size={13}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//               />
//               <input
//                 type="search"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search anything…"
//                 className="w-full pl-9 pr-3 h-9 bg-slate-100 hover:bg-slate-50 focus:bg-white border border-transparent focus:border-[#0098F1] focus:ring-2 focus:ring-[#0098F1]/20 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
//               />
//               {searchQuery && (
//                 <button
//                   onClick={() => setSearchQuery("")}
//                   className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
//                   aria-label="Clear search"
//                 >
//                   <FaTimes size={10} />
//                 </button>
//               )}
//             </div>

//             {/* Desktop Suggestions Dropdown */}
//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
//                 <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
//                   {filteredOptions.length} result{filteredOptions.length !== 1 ? "s" : ""}
//                 </div>
//                 {filteredOptions.map((option, index) => (
//                   <button
//                     key={index}
//                     onClick={() => handleSuggestionClick(option)}
//                     className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0098F1] transition-colors flex items-center gap-2"
//                   >
//                     <span className="w-1 h-1 rounded-full bg-slate-300" />
//                     {option.title}
//                     {option.isSubOption && (
//                       <span className="ml-auto text-[10px] text-slate-400">
//                         in {option.parentTitle}
//                       </span>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//         </div>

//         {/* ── Right Side: Icons ── */}
//         <div className="flex items-center gap-1.5 flex-shrink-0">
          
//           {/* Desktop Nav Icons */}
//           <div className="hidden md:flex items-center gap-1.5">
//             <NotificationBell iconColor="#0098F1" accentColor="#0098F1" />
//             <div className="w-px h-6 bg-slate-200 mx-1" />
//             <NavIcon id="Events" title="Events" Icon={FaCalendarCheck} onClick={() => onIconClick("Events")} />
//             <NavIcon id="Chat" title="Chat" Icon={TiMessages} onClick={() => onIconClick("Chat")} />
//             <NavIcon id="Posts" title="Posts" Icon={FaNewspaper} onClick={() => onIconClick("Posts")} />
//             <NavIcon id="Holiday" title="Holiday" Icon={FaCalendarAlt} onClick={() => onIconClick("Holiday")} />
//             <NavIcon id="Activities" title="Activities" Icon={FaTasks} onClick={() => onIconClick("Activities")} />
//             <div className="w-px h-6 bg-slate-200 mx-1" />
//             <button
//               onClick={handleLogout}
//               className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all"
//               aria-label="Logout"
//             >
//               <FaSignOutAlt size={15} />
//             </button>
//           </div>

//           {/* Mobile: Bell + Hamburger */}
//           <div className="flex items-center gap-1.5 md:hidden relative">
//             <NotificationBell iconColor="#0098F1" accentColor="#0098F1" />
//             <button
//               onClick={toggleDropdown}
//               className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#0098F1] transition-colors"
//               aria-label="Menu"
//             >
//               {dropdownOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
//             </button>

//             {/* Mobile Dropdown Menu */}
//             {dropdownOpen && (
//               <>
//                 <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
//                 <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 p-1.5 z-50">
//                   <MobileItem Icon={<FaCalendarCheck />} label="Events" onClick={() => { onIconClick("Events"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<TiMessages />} label="Messages" onClick={() => { onIconClick("Chat"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaNewspaper />} label="Posts" onClick={() => { onIconClick("Posts"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaCalendarAlt />} label="Holidays" onClick={() => { onIconClick("Holiday"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaTasks />} label="Activities" onClick={() => { onIconClick("Activities"); setDropdownOpen(false); }} />
//                   <div className="my-1 border-t border-slate-100" />
//                   <button
//                     onClick={handleLogout}
//                     className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
//                   >
//                     <FaSignOutAlt className="text-base" />
//                     <span>Logout</span>
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ── Mobile Search Overlay ── */}
//       {mobileSearchOpen && (
//         <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100 bg-white">
//           <div className="relative">
//             <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="search"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search anything…"
//               autoFocus
//               className="w-full pl-9 pr-8 h-10 bg-slate-100 border border-slate-200 focus:border-[#0098F1] rounded-lg text-sm text-slate-700 outline-none"
//             />
//             {searchQuery && (
//               <button
//                 onClick={() => setSearchQuery("")}
//                 className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 p-1"
//               >
//                 <FaTimes size={12} />
//               </button>
//             )}
//           </div>

//           {/* Mobile Search Results */}
//           {filteredOptions.length > 0 && (
//             <div className="mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
//               {filteredOptions.map((option, index) => (
//                 <button
//                   key={index}
//                   onClick={() => handleSuggestionClick(option)}
//                   className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0098F1] border-b border-slate-50 last:border-0"
//                 >
//                   {option.title}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default NavBar;



// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaBars, FaCalendarAlt, FaCalendarCheck,
//   FaTasks, FaNewspaper, FaSearch, FaTimes, FaSignOutAlt, FaPalette, FaCheck
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import NotificationBell from "./NotificationBell";
// import { useTheme } from "../context/ThemeContext";

// // ── Company logo ──
// import logoImg from "../assets/logo/HRMS_logo.jpeg";
// const COMPANY_NAME = "HRMS";
// const LOGO_FALLBACK_TEXT = "HR";

// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const [logoError, setLogoError] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  
//   // Theme State
//   const { theme, setTheme, themes, customColor, setCustomColor } = useTheme();
//   const [themeMenuOpen, setThemeMenuOpen] = useState(false);
//   const themeMenuRef = useRef(null);

//   const excludedTitles = useMemo(
//     () => [
//       "PayRoll", "HR Management", "Reports", "Accounts", "Authentication",
//       "Project", "Logout", "Register", "Forgot Password", "Page 404",
//     ],
//     []
//   );

//   const handleLogout = () => {
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/option");
//   };

//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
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
//   }, [options, projectOptions]);

//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);
//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);
//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) ||
//             option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]);

//   // Close theme menu on click outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
//         setThemeMenuOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//     setMobileSearchOpen(false);
//   };

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };
//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   const CompanyLogo = () => {
//     if (logoError) {
//       return (
//         <div className="h-9 w-9 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0" style={{ background: `linear-gradient(to bottom right, var(--primary), var(--primary-hover))` }}>
//           <span className="text-white font-bold text-sm">{LOGO_FALLBACK_TEXT}</span>
//         </div>
//       );
//     }
//     return (
//       <img
//         src={logoImg}
//         alt={COMPANY_NAME}
//         className="h-[50px] w-[100px] rounded-lg object-contain flex-shrink-0"
//         onError={() => setLogoError(true)}
//       />
//     );
//   };

//   const NavIcon = ({ id, title, Icon, onClick }) => (
//     <div className="relative">
//       <button
//         onClick={onClick}
//         onMouseEnter={() => handleMouseEnter(id, title)}
//         onMouseLeave={handleMouseLeave}
//         className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
//           hoveredIcon === id
//             ? "bg-[var(--primary)] text-white shadow-md shadow-[var(--primary-rgb)]/20"
//             : "text-slate-600 hover:text-[var(--primary)] hover:bg-[rgb(var(--primary-rgb))]/10"
//         }`}
//         aria-label={title}
//       >
//         <Icon size={16} />
//       </button>
//       {hoveredIcon === id && (
//         <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
//           {tooltip}
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-1.5 h-1.5 bg-slate-900" />
//         </div>
//       )}
//     </div>
//   );

//   const MobileItem = ({ Icon, label, onClick }) => (
//     <button
//       onClick={onClick}
//       className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors rounded-lg"
//     >
//       <span className="text-[var(--primary)] text-base">{Icon}</span>
//       <span>{label}</span>
//     </button>
//   );

//   return (
//     <div id="main" className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm">
//       <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-16">
        
//         <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
//           <button
//             onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
//             className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0"
//             aria-label="Search"
//           >
//             <FaSearch size={16} />
//           </button>

//           <div className="relative flex items-center md:gap-4 gap-2 md:ml-[30%] ml-0 max-w-lg md:max-w-2xl">
//             <div className="flex items-center gap-2 flex-shrink-0 ">
//               <CompanyLogo className="md:w-[200px] md:h-[50px] " />
//               <span className="hidden sm:inline text-[16px] font-bold text-slate-800 tracking-tight">
//                 {COMPANY_NAME}
//               </span>
//             </div>

//             <div className="hidden md:block w-px h-6 bg-slate-200 flex-shrink-0 mx-1" />

//             <div className="hidden md:block flex-1 max-w-lg relative md:max-w-xl lg:max-w-3xl">
//               <div className="relative">
//                 <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
//                 <input
//                   type="search"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search anything…"
//                   className="w-full pl-9 pr-3 h-9 bg-slate-100 hover:bg-slate-50 focus:bg-white border border-transparent focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-rgb)]/20 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
//                 />
//                 {searchQuery && (
//                   <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">
//                     <FaTimes size={10} />
//                   </button>
//                 )}
//               </div>

//               {filteredOptions.length > 0 && (
//                 <div className="absolute top-[42px] left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
//                   <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
//                     {filteredOptions.length} result{filteredOptions.length !== 1 ? "s" : ""}
//                   </div>
//                   {filteredOptions.map((option, index) => (
//                     <button
//                       key={index}
//                       onClick={() => handleSuggestionClick(option)}
//                       className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors flex items-center gap-2"
//                     >
//                       <span className="w-1 h-1 rounded-full bg-slate-300" />
//                       {option.title}
//                       {option.isSubOption && <span className="ml-auto text-[10px] text-slate-400">in {option.parentTitle}</span>}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           <div className="hidden md:flex items-center gap-1.5">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />
            
//             {/* ── Theme Switcher ── */}
//             <div className="relative" ref={themeMenuRef}>
//               <button
//                 onClick={() => setThemeMenuOpen(!themeMenuOpen)}
//                 className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-[var(--primary)] hover:bg-[rgb(var(--primary-rgb))]/10 transition-all"
//                 title="Change Theme"
//               >
//                 <FaPalette size={16} />
//               </button>
//               {themeMenuOpen && (
//                 <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95">
//                   <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Theme</div>
//                   <div className="grid grid-cols-3 gap-2 p-1">
//                     {Object.entries(themes).filter(([k]) => k !== 'custom').map(([key, t]) => (
//                       <button
//                         key={key}
//                         onClick={() => { setTheme(key); setThemeMenuOpen(false); }}
//                         className={`h-10 rounded-lg border-2 transition-all flex items-center justify-center ${theme === key ? 'border-slate-800' : 'border-transparent hover:border-slate-300'}`}
//                         style={{ backgroundColor: t.primary }}
//                         title={t.name}
//                       >
//                         {theme === key && <FaCheck size={16} className="text-white drop-shadow-md" />}
//                       </button>
//                     ))}
//                   </div>
                  
//                   <div className="border-t border-slate-100 mt-2 pt-2 px-2">
//                     <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Custom Color</div>
//                     <div className="flex items-center gap-2">
//                       <input 
//                         type="color" 
//                         value={customColor} 
//                         onChange={(e) => setCustomColor(e.target.value)}
//                         className="w-8 h-8 rounded cursor-pointer border-0 p-0"
//                       />
//                       <button 
//                         onClick={() => { setTheme('custom'); setThemeMenuOpen(false); }}
//                         className={`flex-1 text-xs font-semibold py-1.5 rounded-md ${theme === 'custom' ? 'bg-slate-800 text-white' : 'bg-slate-100 hover:bg-slate-200'}`}
//                       >
//                         Apply Custom
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
            
//             <div className="w-px h-6 bg-slate-200 mx-1" />
//             <NavIcon id="Events" title="Events" Icon={FaCalendarCheck} onClick={() => onIconClick("Events")} />
//             <NavIcon id="Chat" title="Chat" Icon={TiMessages} onClick={() => onIconClick("Chat")} />
//             <NavIcon id="Posts" title="Posts" Icon={FaNewspaper} onClick={() => onIconClick("Posts")} />
//             <NavIcon id="Holiday" title="Holiday" Icon={FaCalendarAlt} onClick={() => onIconClick("Holiday")} />
//             <NavIcon id="Activities" title="Activities" Icon={FaTasks} onClick={() => onIconClick("Activities")} />
//             <div className="w-px h-6 bg-slate-200 mx-1" />
//             <button onClick={handleLogout} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all">
//               <FaSignOutAlt size={15} />
//             </button>
//           </div>

//           <div className="flex items-center gap-1.5 md:hidden relative">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />
//             <button onClick={toggleDropdown} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[var(--primary)] transition-colors">
//               {dropdownOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
//             </button>

//             {dropdownOpen && (
//               <>
//                 <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
//                 <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 p-1.5 z-50">
//                   <MobileItem Icon={<FaCalendarCheck />} label="Events" onClick={() => { onIconClick("Events"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<TiMessages />} label="Messages" onClick={() => { onIconClick("Chat"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaNewspaper />} label="Posts" onClick={() => { onIconClick("Posts"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaCalendarAlt />} label="Holidays" onClick={() => { onIconClick("Holiday"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaTasks />} label="Activities" onClick={() => { onIconClick("Activities"); setDropdownOpen(false); }} />
//                   <div className="my-1 border-t border-slate-100" />
//                   <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
//                     <FaSignOutAlt className="text-base" />
//                     <span>Logout</span>
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>

//       {mobileSearchOpen && (
//         <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100 bg-white">
//           <div className="relative">
//             <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="search"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search anything…"
//               autoFocus
//               className="w-full pl-9 pr-8 h-10 bg-slate-100 border border-slate-200 focus:border-[var(--primary)] rounded-lg text-sm text-slate-700 outline-none"
//             />
//             {searchQuery && (
//               <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 p-1">
//                 <FaTimes size={12} />
//               </button>
//             )}
//           </div>

//           {filteredOptions.length > 0 && (
//             <div className="mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
//               {filteredOptions.map((option, index) => (
//                 <button
//                   key={index}
//                   onClick={() => handleSuggestionClick(option)}
//                   className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] border-b border-slate-50 last:border-0"
//                 >
//                   {option.title}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default NavBar;





// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaBars, FaCalendarAlt, FaCalendarCheck,
//   FaTasks, FaNewspaper, FaSearch, FaTimes, FaSignOutAlt, FaPalette, FaCheck
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import NotificationBell from "./NotificationBell";
// import { useTheme, buildGradient, darken } from "../context/ThemeContext";

// // ── Company logo ──
// import logoImg from "../assets/logo/HRMS_logo.jpeg";
// const COMPANY_NAME = "HRMS";
// const LOGO_FALLBACK_TEXT = "HR";

// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const [logoError, setLogoError] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

//   // Theme State
//   const {
//     theme, setTheme, themes,
//     customColors, setCustomColors,
//   } = useTheme();
//   const [themeMenuOpen, setThemeMenuOpen] = useState(false);
//   const themeMenuRef = useRef(null);

//   const excludedTitles = useMemo(
//     () => [
//       "PayRoll", "HR Management", "Reports", "Accounts", "Authentication",
//       "Project", "Logout", "Register", "Forgot Password", "Page 404",
//     ],
//     []
//   );

//   const handleLogout = () => {
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/option");
//   };

//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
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
//   }, [options, projectOptions]);

//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);
//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);
//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) ||
//             option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]);

//   // Close theme menu on click outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
//         setThemeMenuOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//     setMobileSearchOpen(false);
//   };

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };
//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   const CompanyLogo = () => {
//     if (logoError) {
//       return (
//         <div className="h-9 w-9 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0" style={{ background: `linear-gradient(to bottom right, var(--primary), var(--primary-hover))` }}>
//           <span className="text-white font-bold text-sm">{LOGO_FALLBACK_TEXT}</span>
//         </div>
//       );
//     }
//     return (
//       <img
//         src={logoImg}
//         alt={COMPANY_NAME}
//         className="h-[50px] w-[100px] rounded-lg object-contain flex-shrink-0"
//         onError={() => setLogoError(true)}
//       />
//     );
//   };

//   const NavIcon = ({ id, title, Icon, onClick }) => (
//     <div className="relative">
//       <button
//         onClick={onClick}
//         onMouseEnter={() => handleMouseEnter(id, title)}
//         onMouseLeave={handleMouseLeave}
//         className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
//           hoveredIcon === id
//             ? "bg-[var(--primary)] text-white shadow-md shadow-[var(--primary-rgb)]/20"
//             : "text-slate-600 hover:text-[var(--primary)] hover:bg-[rgb(var(--primary-rgb))]/10"
//         }`}
//         aria-label={title}
//       >
//         <Icon size={16} />
//       </button>
//       {hoveredIcon === id && (
//         <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
//           {tooltip}
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-1.5 h-1.5 bg-slate-900" />
//         </div>
//       )}
//     </div>
//   );

//   const MobileItem = ({ Icon, label, onClick }) => (
//     <button
//       onClick={onClick}
//       className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors rounded-lg"
//     >
//       <span className="text-[var(--primary)] text-base">{Icon}</span>
//       <span>{label}</span>
//     </button>
//   );

//   return (
//     <div id="main" className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm">
//       <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-16">

//         <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
//           <button
//             onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
//             className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0"
//             aria-label="Search"
//           >
//             <FaSearch size={16} />
//           </button>

//           <div className="relative flex items-center md:gap-4 gap-2 md:ml-[30%] ml-0 max-w-lg md:max-w-2xl">
//             <div className="flex items-center gap-2 flex-shrink-0 ">
//               <CompanyLogo className="md:w-[200px] md:h-[50px] " />
//               <span className="hidden sm:inline text-[16px] font-bold text-slate-800 tracking-tight">
//                 {COMPANY_NAME}
//               </span>
//             </div>

//             <div className="hidden md:block w-px h-6 bg-slate-200 flex-shrink-0 mx-1" />

//             <div className="hidden md:block flex-1 max-w-lg relative md:max-w-xl lg:max-w-3xl">
//               <div className="relative">
//                 <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
//                 <input
//                   type="search"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search anything…"
//                   className="w-full pl-9 pr-3 h-9 bg-slate-100 hover:bg-slate-50 focus:bg-white border border-transparent focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-rgb)]/20 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
//                 />
//                 {searchQuery && (
//                   <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">
//                     <FaTimes size={10} />
//                   </button>
//                 )}
//               </div>

//               {filteredOptions.length > 0 && (
//                 <div className="absolute top-[42px] left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
//                   <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
//                     {filteredOptions.length} result{filteredOptions.length !== 1 ? "s" : ""}
//                   </div>
//                   {filteredOptions.map((option, index) => (
//                     <button
//                       key={index}
//                       onClick={() => handleSuggestionClick(option)}
//                       className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors flex items-center gap-2"
//                     >
//                       <span className="w-1 h-1 rounded-full bg-slate-300" />
//                       {option.title}
//                       {option.isSubOption && <span className="ml-auto text-[10px] text-slate-400">in {option.parentTitle}</span>}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           <div className="hidden md:flex items-center gap-1.5">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />

//             {/* ── Theme Switcher ── */}
//             <div className="relative" ref={themeMenuRef}>
//               <button
//                 onClick={() => setThemeMenuOpen(!themeMenuOpen)}
//                 className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-[var(--primary)] hover:bg-[rgb(var(--primary-rgb))]/10 transition-all"
//                 title="Change Theme"
//               >
//                 <FaPalette size={16} />
//               </button>
//               {themeMenuOpen && (
//                 <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95">
//                   <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Theme</div>
//                   <div className="grid grid-cols-3 gap-2 p-1">
//                     {Object.entries(themes).filter(([k]) => k !== 'custom').map(([key, t]) => (
//                       <button
//                         key={key}
//                         onClick={() => { setTheme(key); setThemeMenuOpen(false); }}
//                         className={`h-10 rounded-lg border-2 transition-all flex items-center justify-center ${
//                           theme === key ? 'border-slate-800' : 'border-transparent hover:border-slate-300'
//                         }`}
//                         style={{ backgroundColor: t.primary }}
//                         title={t.name}
//                       >
//                         {theme === key && <FaCheck size={16} className="text-white drop-shadow-md" />}
//                       </button>
//                     ))}
//                   </div>

//                   {/* ─── Custom Gradient ─── */}
//                   <div className="border-t border-slate-100 mt-2 pt-2 px-2">
//                     <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
//                       Custom Gradient
//                     </div>

//                     {/* Mode selector: 1 / 2 / 3 colors */}
//                     <div className="flex gap-0.5 mb-2 bg-slate-100 p-0.5 rounded-md">
//                       {[1, 2, 3].map((n) => (
//                         <button
//                           key={n}
//                           onClick={() => {
//                             const next = customColors.slice(0, n);
//                             while (next.length < n) {
//                               const last = next[next.length - 1] || "#0098F1";
//                               next.push(darken(last, 15));
//                             }
//                             setCustomColors(next);
//                           }}
//                           className={`flex-1 text-[10px] font-bold py-1 rounded transition-colors ${
//                             customColors.length === n
//                               ? "bg-white text-slate-800 shadow-sm"
//                               : "text-slate-500 hover:text-slate-700"
//                           }`}
//                         >
//                           {n} Color{n > 1 ? "s" : ""}
//                         </button>
//                       ))}
//                     </div>

//                     {/* Color pickers + gradient preview */}
//                     <div className="flex items-center gap-1.5 mb-2">
//                       {customColors.map((c, i) => (
//                         <input
//                           key={i}
//                           type="color"
//                           value={c}
//                           onChange={(e) => {
//                             const next = [...customColors];
//                             next[i] = e.target.value;
//                             setCustomColors(next);
//                           }}
//                           className="w-7 h-7 rounded cursor-pointer border border-slate-200 p-0.5 bg-white"
//                           title={`Color ${i + 1}`}
//                         />
//                       ))}
//                       <div
//                         className="flex-1 h-7 rounded-md border border-slate-200"
//                         style={{ background: buildGradient(customColors) }}
//                         title="Gradient preview"
//                       />
//                     </div>

//                     <button
//                       onClick={() => { setTheme("custom"); setThemeMenuOpen(false); }}
//                       className={`w-full text-xs font-semibold py-1.5 rounded-md transition-colors ${
//                         theme === "custom"
//                           ? "bg-slate-800 text-white"
//                           : "bg-slate-100 hover:bg-slate-200"
//                       }`}
//                     >
//                       Apply Custom
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="w-px h-6 bg-slate-200 mx-1" />
//             <NavIcon id="Events" title="Events" Icon={FaCalendarCheck} onClick={() => onIconClick("Events")} />
//             <NavIcon id="Chat" title="Chat" Icon={TiMessages} onClick={() => onIconClick("Chat")} />
//             <NavIcon id="Posts" title="Posts" Icon={FaNewspaper} onClick={() => onIconClick("Posts")} />
//             <NavIcon id="Holiday" title="Holiday" Icon={FaCalendarAlt} onClick={() => onIconClick("Holiday")} />
//             <NavIcon id="Activities" title="Activities" Icon={FaTasks} onClick={() => onIconClick("Activities")} />
//             <div className="w-px h-6 bg-slate-200 mx-1" />
//             <button onClick={handleLogout} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all">
//               <FaSignOutAlt size={15} />
//             </button>
//           </div>

//           <div className="flex items-center gap-1.5 md:hidden relative">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />
//             <button onClick={toggleDropdown} className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[var(--primary)] transition-colors">
//               {dropdownOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
//             </button>

//             {dropdownOpen && (
//               <>
//                 <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
//                 <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 p-1.5 z-50">
//                   <MobileItem Icon={<FaCalendarCheck />} label="Events" onClick={() => { onIconClick("Events"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<TiMessages />} label="Messages" onClick={() => { onIconClick("Chat"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaNewspaper />} label="Posts" onClick={() => { onIconClick("Posts"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaCalendarAlt />} label="Holidays" onClick={() => { onIconClick("Holiday"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaTasks />} label="Activities" onClick={() => { onIconClick("Activities"); setDropdownOpen(false); }} />
//                   <div className="my-1 border-t border-slate-100" />
//                   <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
//                     <FaSignOutAlt className="text-base" />
//                     <span>Logout</span>
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>

//       {mobileSearchOpen && (
//         <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100 bg-white">
//           <div className="relative">
//             <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="search"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search anything…"
//               autoFocus
//               className="w-full pl-9 pr-8 h-10 bg-slate-100 border border-slate-200 focus:border-[var(--primary)] rounded-lg text-sm text-slate-700 outline-none"
//             />
//             {searchQuery && (
//               <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 p-1">
//                 <FaTimes size={12} />
//               </button>
//             )}
//           </div>

//           {filteredOptions.length > 0 && (
//             <div className="mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
//               {filteredOptions.map((option, index) => (
//                 <button
//                   key={index}
//                   onClick={() => handleSuggestionClick(option)}
//                   className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] border-b border-slate-50 last:border-0"
//                 >
//                   {option.title}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default NavBar;







// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaBars, FaCalendarAlt, FaCalendarCheck,
//   FaTasks, FaNewspaper, FaSearch, FaTimes, FaSignOutAlt, FaPalette, FaCheck
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import NotificationBell from "./NotificationBell";
// import { useTheme, buildGradient, darken } from "../context/ThemeContext";

// import logoImg from "../assets/logo/HRMS_logo.jpeg";
// const COMPANY_NAME = "HRMS";
// const LOGO_FALLBACK_TEXT = "HR";

// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const [logoError, setLogoError] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

//   const { theme, setTheme, themes, customColors, setCustomColors } = useTheme();
//   const [themeMenuOpen, setThemeMenuOpen] = useState(false);
//   const themeMenuRef = useRef(null);

//   const excludedTitles = useMemo(
//     () => [
//       "PayRoll", "HR Management", "Reports", "Accounts", "Authentication",
//       "Project", "Logout", "Register", "Forgot Password", "Page 404",
//     ],
//     []
//   );

//   const handleLogout = () => {
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/option");
//   };

//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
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
//   }, [options, projectOptions]);

//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);
//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);
//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) ||
//             option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
//         setThemeMenuOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//     setMobileSearchOpen(false);
//   };

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   const handleMouseEnter = (iconName, tooltipText) => {
//     setHoveredIcon(iconName);
//     setTooltip(tooltipText);
//   };
//   const handleMouseLeave = () => {
//     setHoveredIcon("");
//     setTooltip("");
//   };

//   const CompanyLogo = () => {
//     if (logoError) {
//       return (
//         <div className="h-9 w-9 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0" style={{ background: `linear-gradient(to bottom right, var(--primary), var(--primary-hover))` }}>
//           <span className="text-white font-bold text-sm">{LOGO_FALLBACK_TEXT}</span>
//         </div>
//       );
//     }
//     return (
//       <img
//         src={logoImg}
//         alt={COMPANY_NAME}
//         className="h-[50px] w-[100px] rounded-lg object-contain flex-shrink-0"
//         onError={() => setLogoError(true)}
//       />
//     );
//   };

//   const NavIcon = ({ id, title, Icon, onClick }) => (
//     <div className="relative">
//       <button
//         onClick={onClick}
//         onMouseEnter={() => handleMouseEnter(id, title)}
//         onMouseLeave={handleMouseLeave}
//         className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
//           hoveredIcon === id
//             ? "bg-[var(--primary)] text-white shadow-md shadow-[rgba(var(--primary-rgb),0.3)]"
//             : "text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)]"
//         }`}
//         aria-label={title}
//       >
//         <Icon size={16} />
//       </button>
//       {hoveredIcon === id && (
//         <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
//           {tooltip}
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-1.5 h-1.5 bg-slate-900/90" />
//         </div>
//       )}
//     </div>
//   );

//   const MobileItem = ({ Icon, label, onClick }) => (
//     <button
//       onClick={onClick}
//       className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors rounded-lg"
//     >
//       <span className="text-[var(--primary)] text-base">{Icon}</span>
//       <span>{label}</span>
//     </button>
//   );

//   return (
//     <div id="main" className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm transition-colors duration-300">
//       <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-16">

//         <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
//           <button
//             onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
//             className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0"
//             aria-label="Search"
//           >
//             <FaSearch size={16} />
//           </button>

//           <div className="relative flex items-center md:gap-4 gap-2 md:ml-[30%] ml-0 max-w-lg md:max-w-2xl">
//             <div className="flex items-center gap-2 flex-shrink-0 ">
//               <CompanyLogo className="md:w-[200px] md:h-[50px] " />
//               <span className="hidden sm:inline text-[16px] font-bold text-slate-800 tracking-tight">
//                 {COMPANY_NAME}
//               </span>
//             </div>

//             <div className="hidden md:block w-px h-6 bg-slate-200/60 flex-shrink-0 mx-1" />

//             <div className="hidden md:block flex-1 max-w-lg relative md:max-w-xl lg:max-w-3xl">
//               <div className="relative">
//                 <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
//                 <input
//                   type="search"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search anything…"
//                   className="w-full pl-9 pr-3 h-9 bg-slate-100/50 hover:bg-slate-100/80 focus:bg-white border border-transparent focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] rounded-xl text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
//                 />
//                 {searchQuery && (
//                   <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">
//                     <FaTimes size={10} />
//                   </button>
//                 )}
//               </div>

//               {filteredOptions.length > 0 && (
//                 <div className="absolute top-[42px] left-0 right-0 bg-white/90 backdrop-blur-xl border border-white/60 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
//                   <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100/50 bg-slate-50/50">
//                     {filteredOptions.length} result{filteredOptions.length !== 1 ? "s" : ""}
//                   </div>
//                   {filteredOptions.map((option, index) => (
//                     <button
//                       key={index}
//                       onClick={() => handleSuggestionClick(option)}
//                       className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] transition-colors flex items-center gap-2"
//                     >
//                       <span className="w-1 h-1 rounded-full bg-slate-300" />
//                       {option.title}
//                       {option.isSubOption && <span className="ml-auto text-[10px] text-slate-400">in {option.parentTitle}</span>}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           <div className="hidden md:flex items-center gap-1.5">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />

//             {/* ── Theme Switcher ── */}
//             <div className="relative" ref={themeMenuRef}>
//               <button
//                 onClick={() => setThemeMenuOpen(!themeMenuOpen)}
//                 className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)] transition-all"
//                 title="Change Theme"
//               >
//                 <FaPalette size={16} />
//               </button>
//               {themeMenuOpen && (
//                 <div className="absolute right-0 top-full mt-2 w-72 bg-white/90 backdrop-blur-2xl rounded-2xl shadow-xl border border-white/60 p-3 z-50 animate-in fade-in zoom-in-95">
//                   <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Weather & Themes</div>
//                   <div className="grid grid-cols-4 gap-2 mb-3">
//                     {Object.entries(themes).filter(([k]) => k !== 'custom').map(([key, t]) => (
//                       <button
//                         key={key}
//                         onClick={() => { setTheme(key); setThemeMenuOpen(false); }}
//                         className={`relative h-12 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-1 overflow-hidden ${
//                           theme === key ? 'border-slate-800 shadow-inner' : 'border-transparent hover:border-slate-300'
//                         }`}
//                         style={{ background: buildGradient(t.stops || [t.primary, t.hover]) }}
//                         title={t.name}
//                       >
//                         {theme === key && <FaCheck size={14} className="text-white drop-shadow-md z-10" />}
//                         <span className="text-[8px] font-bold text-white drop-shadow-md z-10 truncate px-1 w-full text-center">{t.name.split(" ")[0]}</span>
//                       </button>
//                     ))}
//                   </div>

//                   <div className="border-t border-slate-200/60 pt-3 px-1">
//                     <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
//                       Custom Gradient
//                     </div>

//                     <div className="flex gap-0.5 mb-3 bg-slate-100/50 p-1 rounded-xl">
//                       {[1, 2, 3].map((n) => (
//                         <button
//                           key={n}
//                           onClick={() => {
//                             const next = customColors.slice(0, n);
//                             while (next.length < n) {
//                               const last = next[next.length - 1] || "#0098F1";
//                               next.push(darken(last, 15));
//                             }
//                             setCustomColors(next);
//                           }}
//                           className={`flex-1 text-[10px] font-bold py-1.5 rounded-lg transition-colors ${
//                             customColors.length === n
//                               ? "bg-white text-slate-800 shadow-sm"
//                               : "text-slate-500 hover:text-slate-700"
//                           }`}
//                         >
//                           {n} Color{n > 1 ? "s" : ""}
//                         </button>
//                       ))}
//                     </div>

//                     <div className="flex items-center gap-2 mb-3">
//                       {customColors.map((c, i) => (
//                         <input
//                           key={i}
//                           type="color"
//                           value={c}
//                           onChange={(e) => {
//                             const next = [...customColors];
//                             next[i] = e.target.value;
//                             setCustomColors(next);
//                           }}
//                           className="w-8 h-8 rounded-xl cursor-pointer border border-slate-200 p-0.5 bg-white shadow-sm"
//                           title={`Color ${i + 1}`}
//                         />
//                       ))}
//                       <div
//                         className="flex-1 h-8 rounded-xl border border-slate-200/50 shadow-inner"
//                         style={{ background: buildGradient(customColors) }}
//                         title="Gradient preview"
//                       />
//                     </div>

//                     <button
//                       onClick={() => { setTheme("custom"); setThemeMenuOpen(false); }}
//                       className={`w-full text-xs font-bold py-2 rounded-xl transition-colors ${
//                         theme === "custom"
//                           ? "bg-slate-800 text-white shadow-md"
//                           : "bg-slate-100 hover:bg-slate-200 text-slate-700"
//                       }`}
//                     >
//                       Apply Custom
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="w-px h-6 bg-slate-200/60 mx-1" />
//             <NavIcon id="Events" title="Events" Icon={FaCalendarCheck} onClick={() => onIconClick("Events")} />
//             <NavIcon id="Chat" title="Chat" Icon={TiMessages} onClick={() => onIconClick("Chat")} />
//             <NavIcon id="Posts" title="Posts" Icon={FaNewspaper} onClick={() => onIconClick("Posts")} />
//             <NavIcon id="Holiday" title="Holiday" Icon={FaCalendarAlt} onClick={() => onIconClick("Holiday")} />
//             <NavIcon id="Activities" title="Activities" Icon={FaTasks} onClick={() => onIconClick("Activities")} />
//             <div className="w-px h-6 bg-slate-200/60 mx-1" />
//             <button onClick={handleLogout} className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all">
//               <FaSignOutAlt size={15} />
//             </button>
//           </div>

//           <div className="flex items-center gap-1.5 md:hidden relative">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />
//             <button onClick={toggleDropdown} className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-[var(--primary)] transition-colors">
//               {dropdownOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
//             </button>

//             {dropdownOpen && (
//               <>
//                 <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
//                 <div className="absolute top-full right-0 mt-2 w-56 bg-white/90 backdrop-blur-xl rounded-xl shadow-xl border border-white/60 p-1.5 z-50">
//                   <MobileItem Icon={<FaCalendarCheck />} label="Events" onClick={() => { onIconClick("Events"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<TiMessages />} label="Messages" onClick={() => { onIconClick("Chat"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaNewspaper />} label="Posts" onClick={() => { onIconClick("Posts"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaCalendarAlt />} label="Holidays" onClick={() => { onIconClick("Holiday"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaTasks />} label="Activities" onClick={() => { onIconClick("Activities"); setDropdownOpen(false); }} />
//                   <div className="my-1 border-t border-slate-100/50" />
//                   <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
//                     <FaSignOutAlt className="text-base" />
//                     <span>Logout</span>
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>

//       {mobileSearchOpen && (
//         <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100/50 bg-white/80 backdrop-blur-xl">
//           <div className="relative">
//             <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="search"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search anything…"
//               autoFocus
//               className="w-full pl-9 pr-8 h-10 bg-slate-100/50 border border-slate-200 focus:border-[var(--primary)] rounded-xl text-sm text-slate-700 outline-none"
//             />
//             {searchQuery && (
//               <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 p-1">
//                 <FaTimes size={12} />
//               </button>
//             )}
//           </div>

//           {filteredOptions.length > 0 && (
//             <div className="mt-2 bg-white/90 backdrop-blur-xl border border-white/60 rounded-xl shadow-lg max-h-60 overflow-y-auto">
//               {filteredOptions.map((option, index) => (
//                 <button
//                   key={index}
//                   onClick={() => handleSuggestionClick(option)}
//                   className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] border-b border-slate-50 last:border-0"
//                 >
//                   {option.title}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default NavBar;






// /* eslint-disable no-unused-vars */
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaBars, FaCalendarAlt, FaCalendarCheck,
//   FaTasks, FaNewspaper, FaSearch, FaTimes, FaSignOutAlt, FaPalette, FaCheck, FaUserTag
// } from "react-icons/fa";
// import { WiDaySunny, WiDayCloudy, WiNightClear, WiRain, WiCloudy } from "react-icons/wi";
// import { useDispatch } from "react-redux";
// import { TiMessages } from "react-icons/ti";
// import NotificationBell from "./NotificationBell";
// import { useTheme, buildGradient, darken } from "../context/ThemeContext";
// import { usePermissionsContext } from "../context/PermissionsContext";

// import logoImg from "../assets/logo/HRMS_logo.jpeg";
// const COMPANY_NAME = "HRMS";
// const LOGO_FALLBACK_TEXT = "HR";

// const ICON_MAP = {
//   sun: <WiDaySunny size={28} />,
//   "cloud-sun": <WiDayCloudy size={28} />,
//   "cloud-moon": <WiNightClear size={28} />,
//   moon: <WiNightClear size={28} />,
//   "cloud-rain": <WiRain size={28} />,
//   droplet: <WiCloudy size={28} />,
//   leaf: <WiCloudy size={28} />,
//   crown: <WiCloudy size={28} />,
//   heart: <WiCloudy size={28} />,
//   mountain: <WiCloudy size={28} />,
//   palette: <FaPalette size={20} />
// };

// function NavBar({ onIconClick, options, projectOptions }) {
//   const navigate = useNavigate();
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const [logoError, setLogoError] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

//   const { theme, setTheme, themes, customColors, setCustomColors } = useTheme();
//   const { setView } = usePermissionsContext();
//   const [themeMenuOpen, setThemeMenuOpen] = useState(false);
//   const themeMenuRef = useRef(null);

//   const excludedTitles = useMemo(
//     () => ["PayRoll", "HR Management", "Reports", "Accounts", "Authentication", "Project", "Logout", "Register", "Forgot Password", "Page 404"],
//     []
//   );

//   const handleLogout = () => {
//     localStorage.removeItem("hrJwt");
//     localStorage.removeItem("profile");
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("view_mode");
//     navigate("/option");
//   };

//   const handleSwitchToEmployee = () => {
//     setView("employee");
//     navigate("/employee");
//   };

//   const flattenedOptions = useMemo(() => {
//     return [...options, ...projectOptions].flatMap((option) => {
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
//   }, [options, projectOptions]);

//   useEffect(() => {
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       const filtered = flattenedOptions.filter((option) => {
//         const isExcluded = excludedTitles.includes(option.title);
//         const isSubOptionExcluded =
//           option.isSubOption && excludedTitles.includes(option.parentTitle);
//         return (
//           !isExcluded &&
//           !isSubOptionExcluded &&
//           (option.title?.toLowerCase().includes(query) || option.name?.toLowerCase().includes(query))
//         );
//       });
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions, excludedTitles]);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
//         setThemeMenuOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSuggestionClick = (suggestion) => {
//     onIconClick(suggestion.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//     setMobileSearchOpen(false);
//   };

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
//   const handleMouseEnter = (iconName, tooltipText) => { setHoveredIcon(iconName); setTooltip(tooltipText); };
//   const handleMouseLeave = () => { setHoveredIcon(""); setTooltip(""); };

//   const CompanyLogo = () => {
//     if (logoError) {
//       return (
//         <div className="h-9 w-9 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0" style={{ background: `linear-gradient(to bottom right, var(--primary), var(--primary-hover))` }}>
//           <span className="text-white font-bold text-sm">{LOGO_FALLBACK_TEXT}</span>
//         </div>
//       );
//     }
//     return (
//       <img src={logoImg} alt={COMPANY_NAME} className="h-[50px] w-[100px] rounded-lg object-contain flex-shrink-0" onError={() => setLogoError(true)} />
//     );
//   };

//   const NavIcon = ({ id, title, Icon, onClick }) => (
//     <div className="relative">
//       <button
//         onClick={onClick}
//         onMouseEnter={() => handleMouseEnter(id, title)}
//         onMouseLeave={handleMouseLeave}
//         className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
//           hoveredIcon === id
//             ? "bg-[var(--primary)] text-white shadow-md shadow-[rgba(var(--primary-rgb),0.3)]"
//             : "text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)]"
//         }`}
//         aria-label={title}
//       >
//         <Icon size={16} />
//       </button>
//       {hoveredIcon === id && (
//         <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
//           {tooltip}
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-1.5 h-1.5 bg-slate-900/90" />
//         </div>
//       )}
//     </div>
//   );

//   const MobileItem = ({ Icon, label, onClick }) => (
//     <button
//       onClick={onClick}
//       className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] transition-colors rounded-lg"
//     >
//       <span className="text-[var(--primary)] text-base">{Icon}</span>
//       <span>{label}</span>
//     </button>
//   );

//   return (
//     <div id="main" className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm transition-colors duration-300">
//       <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-16">
//         <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
//           <button
//             onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
//             className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0"
//             aria-label="Search"
//           >
//             <FaSearch size={16} />
//           </button>

//           <div className="relative flex items-center md:gap-4 gap-2 md:ml-[30%] ml-0 max-w-lg md:max-w-2xl">
//             <div className="flex items-center gap-2 flex-shrink-0">
//               <CompanyLogo className="md:w-[200px] md:h-[50px]" />
//               <span className="hidden sm:inline text-[16px] font-bold text-slate-800 tracking-tight">{COMPANY_NAME}</span>
//             </div>

//             <div className="hidden md:block w-px h-6 bg-slate-200/60 flex-shrink-0 mx-1" />

//             <div className="hidden md:block flex-1 max-w-lg relative md:max-w-xl lg:max-w-3xl">
//               <div className="relative">
//                 <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
//                 <input
//                   type="search"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search anything…"
//                   className="w-full pl-9 pr-3 h-9 bg-slate-100/50 hover:bg-slate-100/80 focus:bg-white border border-transparent focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] rounded-xl text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
//                 />
//                 {searchQuery && (
//                   <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">
//                     <FaTimes size={10} />
//                   </button>
//                 )}
//               </div>

//               {filteredOptions.length > 0 && (
//                 <div className="absolute top-[42px] left-0 right-0 bg-white/90 backdrop-blur-xl border border-white/60 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
//                   <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100/50 bg-slate-50/50">
//                     {filteredOptions.length} result{filteredOptions.length !== 1 ? "s" : ""}
//                   </div>
//                   {filteredOptions.map((option, index) => (
//                     <button
//                       key={index}
//                       onClick={() => handleSuggestionClick(option)}
//                       className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] transition-colors flex items-center gap-2"
//                     >
//                       <span className="w-1 h-1 rounded-full bg-slate-300" />
//                       {option.title}
//                       {option.isSubOption && <span className="ml-auto text-[10px] text-slate-400">in {option.parentTitle}</span>}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           <div className="hidden md:flex items-center gap-1.5">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />

//             <div className="relative" ref={themeMenuRef}>
//               <button
//                 onClick={() => setThemeMenuOpen(!themeMenuOpen)}
//                 className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)] transition-all"
//                 title="Change Theme"
//               >
//                 <FaPalette size={16} />
//               </button>
//               {themeMenuOpen && (
//                 <div className="absolute right-0 top-full mt-2 w-72 bg-white/90 backdrop-blur-2xl rounded-2xl shadow-xl border border-white/60 p-3 z-50 animate-in fade-in zoom-in-95">
//                   <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Weather & Themes</div>
//                   <div className="grid grid-cols-4 gap-2 mb-3">
//                     {Object.entries(themes).filter(([k]) => k !== 'custom').map(([key, t]) => (
//                       <button
//                         key={key}
//                         onClick={() => { setTheme(key); setThemeMenuOpen(false); }}
//                         className={`relative h-16 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-1 overflow-hidden ${
//                           theme === key ? 'border-slate-800 shadow-inner' : 'border-transparent hover:border-slate-300'
//                         }`}
//                         style={{ background: buildGradient(t.stops || [t.primary, t.hover]) }}
//                         title={t.name}
//                       >
//                         <div className="text-white drop-shadow-md z-10">{ICON_MAP[t.icon] || <WiCloudy size={28} />}</div>
//                         <span className="text-[8px] font-bold text-white drop-shadow-md z-10 truncate px-1 w-full text-center">{t.name.split(" ")[0]}</span>
//                         {theme === key && <div className="absolute top-1 right-1 bg-white/20 rounded-full p-0.5"><FaCheck size={8} className="text-white" /></div>}
//                       </button>
//                     ))}
//                   </div>
//                   <div className="border-t border-slate-200/60 pt-3 px-1">
//                     <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Custom Gradient</div>
//                     <div className="flex gap-0.5 mb-3 bg-slate-100/50 p-1 rounded-xl">
//                       {[1, 2, 3].map((n) => (
//                         <button
//                           key={n}
//                           onClick={() => {
//                             const next = customColors.slice(0, n);
//                             while (next.length < n) {
//                               const last = next[next.length - 1] || "#0098F1";
//                               next.push(darken(last, 15));
//                             }
//                             setCustomColors(next);
//                           }}
//                           className={`flex-1 text-[10px] font-bold py-1.5 rounded-lg transition-colors ${
//                             customColors.length === n ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
//                           }`}
//                         >
//                           {n} Color{n > 1 ? "s" : ""}
//                         </button>
//                       ))}
//                     </div>
//                     <div className="flex items-center gap-2 mb-3">
//                       {customColors.map((c, i) => (
//                         <input key={i} type="color" value={c} onChange={(e) => {
//                           const next = [...customColors]; next[i] = e.target.value; setCustomColors(next);
//                         }} className="w-8 h-8 rounded-xl cursor-pointer border border-slate-200 p-0.5 bg-white shadow-sm" title={`Color ${i + 1}`} />
//                       ))}
//                       <div className="flex-1 h-8 rounded-xl border border-slate-200/50 shadow-inner" style={{ background: buildGradient(customColors) }} />
//                     </div>
//                     <button
//                       onClick={() => { setTheme("custom"); setThemeMenuOpen(false); }}
//                       className={`w-full text-xs font-bold py-2 rounded-xl transition-colors ${
//                         theme === "custom" ? "bg-slate-800 text-white shadow-md" : "bg-slate-100 hover:bg-slate-200 text-slate-700"
//                       }`}
//                     >
//                       Apply Custom
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="w-px h-6 bg-slate-200/60 mx-1" />
//             <NavIcon id="Events" title="Events" Icon={FaCalendarCheck} onClick={() => onIconClick("Events")} />
//             <NavIcon id="Chat" title="Chat" Icon={TiMessages} onClick={() => onIconClick("Chat")} />
//             <NavIcon id="Posts" title="Posts" Icon={FaNewspaper} onClick={() => onIconClick("Posts")} />
//             <NavIcon id="Holiday" title="Holiday" Icon={FaCalendarAlt} onClick={() => onIconClick("Holiday")} />
//             <NavIcon id="Activities" title="Activities" Icon={FaTasks} onClick={() => onIconClick("Activities")} />
//             <div className="w-px h-6 bg-slate-200/60 mx-1" />

//             <button
//               onClick={handleSwitchToEmployee}
//               className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)] transition-all text-xs font-semibold"
//               title="View as Employee"
//             >
//               <FaUserTag size={14} />
//               <span>Employee View</span>
//             </button>

//             <div className="w-px h-6 bg-slate-200/60 mx-1" />
//             <button onClick={handleLogout} className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all">
//               <FaSignOutAlt size={15} />
//             </button>
//           </div>

//           <div className="flex items-center gap-1.5 md:hidden relative">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />
//             <button onClick={toggleDropdown} className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-[var(--primary)] transition-colors">
//               {dropdownOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
//             </button>
//             {dropdownOpen && (
//               <>
//                 <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
//                 <div className="absolute top-full right-0 mt-2 w-56 bg-white/90 backdrop-blur-xl rounded-xl shadow-xl border border-white/60 p-1.5 z-50">
//                   <MobileItem Icon={<FaCalendarCheck />} label="Events" onClick={() => { onIconClick("Events"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<TiMessages />} label="Messages" onClick={() => { onIconClick("Chat"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaNewspaper />} label="Posts" onClick={() => { onIconClick("Posts"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaCalendarAlt />} label="Holidays" onClick={() => { onIconClick("Holiday"); setDropdownOpen(false); }} />
//                   <MobileItem Icon={<FaTasks />} label="Activities" onClick={() => { onIconClick("Activities"); setDropdownOpen(false); }} />
//                   <div className="my-1 border-t border-slate-100/50" />
//                   <button onClick={handleSwitchToEmployee} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[var(--primary)] rounded-lg transition-colors">
//                     <FaUserTag className="text-base" />
//                     <span>Employee View</span>
//                   </button>
//                   <div className="my-1 border-t border-slate-100/50" />
//                   <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
//                     <FaSignOutAlt className="text-base" />
//                     <span>Logout</span>
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>

//       {mobileSearchOpen && (
//         <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100/50 bg-white/80 backdrop-blur-xl">
//           <div className="relative">
//             <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search anything…" autoFocus
//               className="w-full pl-9 pr-8 h-10 bg-slate-100/50 border border-slate-200 focus:border-[var(--primary)] rounded-xl text-sm text-slate-700 outline-none" />
//             {searchQuery && (
//               <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 p-1"><FaTimes size={12} /></button>
//             )}
//           </div>
//           {filteredOptions.length > 0 && (
//             <div className="mt-2 bg-white/90 backdrop-blur-xl border border-white/60 rounded-xl shadow-lg max-h-60 overflow-y-auto">
//               {filteredOptions.map((option, index) => (
//                 <button key={index} onClick={() => handleSuggestionClick(option)} className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] border-b border-slate-50 last:border-0">
//                   {option.title}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default NavBar;






// // src/components/NavBar.jsx
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect, useMemo, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaBars, FaCalendarAlt, FaCalendarCheck, FaTasks, FaNewspaper,
//   FaSearch, FaTimes, FaSignOutAlt, FaPalette, FaCheck, FaUserTag,
// } from "react-icons/fa";
// import { TiMessages } from "react-icons/ti";
// import { useDispatch, useSelector } from "react-redux";
// import { useTheme, buildGradient, darken } from "../context/ThemeContext";
// import { usePermissionsContext } from "../context/PermissionsContext";
// import NotificationBell from "./NotificationBell";
// import { logoutUser } from "../store/slices/authSlice";
// import logoImg from "../assets/logo/HRMS_logo.jpeg";

// const COMPANY_NAME = "HRMS";
// const LOGO_FALLBACK_TEXT = "HR";

// function NavBar({ onIconClick, options = [] }) {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const user = useSelector((state) => state.auth?.user);
//   const { activeView, setView, isFullAccess } = usePermissionsContext();

//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const [logoError, setLogoError] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
//   const [themeMenuOpen, setThemeMenuOpen] = useState(false);
//   const themeMenuRef = useRef(null);

//   const { theme, setTheme, themes, customColors, setCustomColors } = useTheme();

//   const handleLogout = async () => {
//     try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("employeeJwt");
//     localStorage.removeItem("view_mode");
//     localStorage.removeItem("ACTIVE_TAB");
//     navigate("/login");
//   };

//   const handleSwitchView = (view) => {
//     setView(view);
//     localStorage.setItem("view_mode", view);
//     navigate(view === "employee" ? "/employee" : "/hr");
//   };

//   const flattenedOptions = useMemo(() => {
//     return options.flatMap((option) => {
//       if (option.subOptions) {
//         return [
//           option,
//           ...option.subOptions.map((s) => ({
//             ...s,
//             isSubOption: true,
//             parentTitle: option.title,
//           })),
//         ];
//       }
//       return option;
//     });
//   }, [options]);

//   useEffect(() => {
//     if (searchQuery) {
//       const q = searchQuery.toLowerCase();
//       setFilteredOptions(
//         flattenedOptions.filter(
//           (o) =>
//             (o.title?.toLowerCase().includes(q) ||
//               o.name?.toLowerCase().includes(q)) &&
//             o.title !== "Logout"
//         )
//       );
//     } else {
//       setFilteredOptions([]);
//     }
//   }, [searchQuery, flattenedOptions]);

//   useEffect(() => {
//     const handleClick = (e) => {
//       if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
//         setThemeMenuOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClick);
//     return () => document.removeEventListener("mousedown", handleClick);
//   }, []);

//   const handleSuggestionClick = (s) => {
//     onIconClick(s.isSubOption ? s.name : s.title);
//     setSearchQuery("");
//     setFilteredOptions([]);
//     setMobileSearchOpen(false);
//   };

//   const CompanyLogo = () =>
//     logoError ? (
//       <div className="h-9 w-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)]">
//         <span className="text-white font-bold text-sm">{LOGO_FALLBACK_TEXT}</span>
//       </div>
//     ) : (
//       <img
//         src={logoImg}
//         alt={COMPANY_NAME}
//         className="h-[42px] w-[90px] rounded-lg object-contain"
//         onError={() => setLogoError(true)}
//       />
//     );

//   const NavIcon = ({ id, title, Icon, onClick }) => (
//     <div className="relative">
//       <button
//         onClick={onClick}
//         onMouseEnter={() => { setHoveredIcon(id); setTooltip(title); }}
//         onMouseLeave={() => { setHoveredIcon(""); setTooltip(""); }}
//         className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
//           hoveredIcon === id
//             ? "bg-[var(--primary)] text-white shadow-md"
//             : "text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)]"
//         }`}
//         aria-label={title}
//       >
//         <Icon size={16} />
//       </button>
//       {hoveredIcon === id && (
//         <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900/90 text-white text-[11px] px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
//           {tooltip}
//         </div>
//       )}
//     </div>
//   );

//   return (
//     <div className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm">
//       <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-16">
//         {/* Left: logo + search */}
//         <div className="flex items-center gap-3 flex-1 min-w-0">
//           <button
//             onClick={() => setMobileSearchOpen((s) => !s)}
//             className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100"
//             aria-label="Search"
//           >
//             <FaSearch size={16} />
//           </button>

//           <div className="flex items-center gap-2 flex-shrink-0">
//             <CompanyLogo />
//             <span className="hidden sm:inline text-[16px] font-bold text-slate-800">
//               {COMPANY_NAME}
//             </span>
//           </div>

//           <div className="hidden md:block w-px h-6 bg-slate-200/60 mx-1" />

//           <div className="hidden md:block flex-1 max-w-xl relative">
//             <FaSearch
//               size={13}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//             />
//             <input
//               type="search"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search anything…"
//               className="w-full pl-9 pr-9 h-9 bg-slate-100/50 hover:bg-slate-100/80 focus:bg-white border border-transparent focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] rounded-xl text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
//             />
//             {searchQuery && (
//               <button
//                 onClick={() => setSearchQuery("")}
//                 className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500"
//               >
//                 <FaTimes size={10} />
//               </button>
//             )}

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] left-0 right-0 bg-white/95 backdrop-blur-xl border border-white/60 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
//                 <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100/50 bg-slate-50/50">
//                   {filteredOptions.length} result{filteredOptions.length !== 1 ? "s" : ""}
//                 </div>
//                 {filteredOptions.map((option, i) => (
//                   <button
//                     key={i}
//                     onClick={() => handleSuggestionClick(option)}
//                     className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] transition-colors flex items-center gap-2"
//                   >
//                     <span className="w-1 h-1 rounded-full bg-slate-300" />
//                     {option.isSubOption ? option.name : option.title}
//                     {option.isSubOption && (
//                       <span className="ml-auto text-[10px] text-slate-400">
//                         in {option.parentTitle}
//                       </span>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Right: quick actions + profile */}
//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           <div className="hidden md:flex items-center gap-1.5">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />

//             <div className="relative" ref={themeMenuRef}>
//               <button
//                 onClick={() => setThemeMenuOpen((o) => !o)}
//                 className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)]"
//                 title="Change Theme"
//               >
//                 <FaPalette size={16} />
//               </button>
//               {themeMenuOpen && (
//                 <div className="absolute right-0 top-full mt-2 w-72 bg-white/90 backdrop-blur-2xl rounded-2xl shadow-xl border border-white/60 p-3 z-50">
//                   <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
//                     Themes
//                   </div>
//                   <div className="grid grid-cols-4 gap-2 mb-3">
//                     {Object.entries(themes)
//                       .filter(([k]) => k !== "custom")
//                       .map(([key, t]) => (
//                         <button
//                           key={key}
//                           onClick={() => { setTheme(key); setThemeMenuOpen(false); }}
//                           className={`relative h-16 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-1 ${
//                             theme === key
//                               ? "border-slate-800"
//                               : "border-transparent hover:border-slate-300"
//                           }`}
//                           style={{ background: buildGradient(t.stops || [t.primary, t.hover]) }}
//                           title={t.name}
//                         >
//                           <span className="text-[8px] font-bold text-white drop-shadow-md z-10 truncate px-1 w-full text-center">
//                             {t.name?.split(" ")[0]}
//                           </span>
//                           {theme === key && (
//                             <div className="absolute top-1 right-1 bg-white/20 rounded-full p-0.5">
//                               <FaCheck size={8} className="text-white" />
//                             </div>
//                           )}
//                         </button>
//                       ))}
//                   </div>
//                   <div className="border-t border-slate-200/60 pt-3 px-1">
//                     <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
//                       Custom
//                     </div>
//                     <div className="flex items-center gap-2 mb-3">
//                       {customColors.map((c, i) => (
//                         <input
//                           key={i}
//                           type="color"
//                           value={c}
//                           onChange={(e) => {
//                             const next = [...customColors];
//                             next[i] = e.target.value;
//                             setCustomColors(next);
//                           }}
//                           className="w-8 h-8 rounded-xl cursor-pointer border border-slate-200 p-0.5 bg-white"
//                         />
//                       ))}
//                       <div
//                         className="flex-1 h-8 rounded-xl border border-slate-200/50"
//                         style={{ background: buildGradient(customColors) }}
//                       />
//                     </div>
//                     <button
//                       onClick={() => { setTheme("custom"); setThemeMenuOpen(false); }}
//                       className="w-full text-xs font-bold py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
//                     >
//                       Apply Custom
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="w-px h-6 bg-slate-200/60 mx-1" />
//             <NavIcon id="Events" title="Events" Icon={FaCalendarCheck} onClick={() => onIconClick("Events")} />
//             <NavIcon id="Chat" title="Chat" Icon={TiMessages} onClick={() => onIconClick("Chat")} />
//             <NavIcon id="Posts" title="Posts" Icon={FaNewspaper} onClick={() => onIconClick("Posts")} />
//             <NavIcon id="Holiday" title="Holiday" Icon={FaCalendarAlt} onClick={() => onIconClick("Holiday")} />
//             <NavIcon id="Activities" title="Activities" Icon={FaTasks} onClick={() => onIconClick("Activities")} />
//             <div className="w-px h-6 bg-slate-200/60 mx-1" />

//             {/* View switcher — only for admin / hr */}
//             {isFullAccess && (
//               <button
//                 onClick={() =>
//                   handleSwitchView(activeView === "employee" ? "hr" : "employee")
//                 }
//                 className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)] transition-all text-xs font-semibold"
//                 title={activeView === "employee" ? "Back to HR view" : "View as employee"}
//               >
//                 <FaUserTag size={14} />
//                 <span>
//                   {activeView === "employee" ? "HR View" : "Employee View"}
//                 </span>
//               </button>
//             )}

//             <div className="w-px h-6 bg-slate-200/60 mx-1" />
//             <button
//               onClick={handleLogout}
//               className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50"
//               title="Logout"
//             >
//               <FaSignOutAlt size={15} />
//             </button>

//             {user?.email && (
//               <span className="hidden lg:inline text-[11px] text-slate-500 ml-2 truncate max-w-[140px]">
//                 {user.email}
//               </span>
//             )}
//           </div>

//           {/* Mobile */}
//           <div className="flex items-center gap-1.5 md:hidden relative">
//             <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" />
//             <button
//               onClick={() => setDropdownOpen((o) => !o)}
//               className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-[var(--primary)]"
//             >
//               {dropdownOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
//             </button>
//             {dropdownOpen && (
//               <>
//                 <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
//                 <div className="absolute top-full right-0 mt-2 w-56 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-white/60 p-1.5 z-50">
//                   {isFullAccess && (
//                     <button
//                       onClick={() => {
//                         handleSwitchView(activeView === "employee" ? "hr" : "employee");
//                         setDropdownOpen(false);
//                       }}
//                       className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
//                     >
//                       <FaUserTag /> {activeView === "employee" ? "HR View" : "Employee View"}
//                     </button>
//                   )}
//                   <button
//                     onClick={handleLogout}
//                     className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg"
//                   >
//                     <FaSignOutAlt /> Logout
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>

//       {mobileSearchOpen && (
//         <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100/50 bg-white/80 backdrop-blur-xl">
//           <div className="relative">
//             <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="search"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search anything…"
//               autoFocus
//               className="w-full pl-9 pr-8 h-10 bg-slate-100/50 border border-slate-200 focus:border-[var(--primary)] rounded-xl text-sm text-slate-700 outline-none"
//             />
//           </div>
//           {filteredOptions.length > 0 && (
//             <div className="mt-2 bg-white/95 backdrop-blur-xl border border-white/60 rounded-xl shadow-lg max-h-60 overflow-y-auto">
//               {filteredOptions.map((option, i) => (
//                 <button
//                   key={i}
//                   onClick={() => handleSuggestionClick(option)}
//                   className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] border-b border-slate-50 last:border-0"
//                 >
//                   {option.isSubOption ? option.name : option.title}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default NavBar;





// src/components/NavBar.jsx
/* eslint-disable react/prop-types */
import { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars, FaCalendarAlt, FaCalendarCheck, FaTasks, FaNewspaper,
  FaSearch, FaTimes, FaSignOutAlt, FaCheck, FaUserTag,
} from "react-icons/fa";
import { TiMessages } from "react-icons/ti";
import { useDispatch, useSelector } from "react-redux";
import { useTheme, buildGradient } from "../context/ThemeContext";
import { usePermissionsContext } from "../context/PermissionsContext";
import NotificationBell from "./NotificationBell";
import { logoutUser } from "../store/slices/authSlice";
import CloudMoodIcon from "./common/CloudMoodIcon";
import AndroidDownload from "./common/AndroidDownload";

// ✅ Local check to guarantee the switch button shows
const FULL_ACCESS_ROLES = new Set(["super_admin", "company_admin", "admin","hr_amin"]);

function NavBar({ onIconClick, options = [], isSidebarCollapsed, isMobile, onOpenNavigation, onOpenNotification, onViewNotifications }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth?.user);
  
  // Get activeView and setView from context, but ignore context's isFullAccess
  const { activeView, setView } = usePermissionsContext();

  // ✅ Compute role and full access locally
  const role = String(user?.role || "").toLowerCase().replace(/\s+/g, "_");
  const isFullAccess = FULL_ACCESS_ROLES.has(role);

  const [hoveredIcon, setHoveredIcon] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);
  const mobileThemeMenuRef = useRef(null);

  const { theme, setTheme, themes, customColors, setCustomColors } = useTheme();

  const handleLogout = async () => {
    try { await dispatch(logoutUser()).unwrap(); } catch { /* ignore */ }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("employeeJwt");
    localStorage.removeItem("view_mode");
    localStorage.removeItem("ACTIVE_TAB");
    navigate("/login", { replace: true });
  };

  const handleSwitchView = (view) => {
    setView(view);
    localStorage.setItem("view_mode", view);
    navigate(view === "employee" ? "/employee" : "/hr");
  };

  const flattenedOptions = useMemo(() => {
    return options.flatMap((option) => {
      if (option.subOptions) {
        return [
          option,
          ...option.subOptions.map((s) => ({
            ...s,
            isSubOption: true,
            parentTitle: option.title,
          })),
        ];
      }
      return option;
    });
  }, [options]);

  useEffect(() => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      setFilteredOptions(
        flattenedOptions.filter(
          (o) =>
            (o.title?.toLowerCase().includes(q) ||
              o.name?.toLowerCase().includes(q)) &&
            o.title !== "Logout"
        )
      );
    } else {
      setFilteredOptions([]);
    }
  }, [searchQuery, flattenedOptions]);

  useEffect(() => {
    const handleClick = (e) => {
      if (
        !themeMenuRef.current?.contains(e.target) &&
        !mobileThemeMenuRef.current?.contains(e.target)
      ) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
  }, [activeView]);

  const handleSuggestionClick = (s) => {
    onIconClick(s.isSubOption ? s.name : s.title);
    setSearchQuery("");
    setFilteredOptions([]);
    setMobileSearchOpen(false);
  };

  const NavIcon = ({ id, title, Icon, onClick }) => (
    <div className="relative hidden lg:block shrink-0">
      <button
        onClick={onClick}
        onMouseEnter={() => setHoveredIcon(id)}
        onMouseLeave={() => setHoveredIcon("")}
        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
          hoveredIcon === id
            ? "bg-[var(--primary)] text-white shadow-md"
            : "text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)]"
        }`}
        aria-label={title}
      >
        <Icon size={16} />
      </button>
      {hoveredIcon === id && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900/90 text-white text-[11px] px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
          {title}
        </div>
      )}
    </div>
  );

  return (
    <div
      className={`glass-nav fixed top-0 right-0 z-40 h-16 bg-white/80 backdrop-blur-xl border-b border-white/40 shadow-sm transition-all duration-300 ${
        isMobile ? "left-0" : isSidebarCollapsed ? "left-[72px]" : "left-[260px]"
      }`}
    >
      <div className="flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 md:px-6 h-full">
        {/* Left: Search */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={onOpenNavigation}
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 shrink-0"
            aria-label="Open navigation"
            aria-expanded={!isSidebarCollapsed}
          >
            <FaBars size={18} />
          </button>
          <button
            onClick={() => setMobileSearchOpen((s) => !s)}
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 shrink-0"
            aria-label="Toggle search"
          >
            {mobileSearchOpen ? <FaTimes size={16} /> : <FaSearch size={16} />}
          </button>

          <div className="hidden md:block flex-1 min-w-0 max-w-xl relative">
            <FaSearch
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything…"
              className="w-full pl-9 pr-9 h-9 bg-slate-100/50 hover:bg-slate-100/80 focus:bg-white border border-transparent focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] rounded-xl text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500"
              >
                <FaTimes size={10} />
              </button>
            )}

            {filteredOptions.length > 0 && (
              <div className="absolute top-[42px] left-0 right-0 bg-white/95 backdrop-blur-xl border border-white/60 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
                <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100/50 bg-slate-50/50">
                  {filteredOptions.length} result{filteredOptions.length !== 1 ? "s" : ""}
                </div>
                {filteredOptions.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(option)}
                    className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    {option.isSubOption ? option.name : option.title}
                    {option.isSubOption && (
                      <span className="ml-auto text-[10px] text-slate-400">
                        in {option.parentTitle}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: quick actions + profile */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <div className="hidden xl:flex items-center gap-1.5">
            <AndroidDownload compact />
            <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" onOpenNotification={onOpenNotification} onViewNotifications={onViewNotifications} />

            <div className="relative" ref={themeMenuRef}>
              <button
                onClick={() => setThemeMenuOpen((o) => !o)}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)]"
                title={`Cloud mood: ${themes[theme]?.name || "Choose a theme"}`}
                aria-label={`Cloud mood: ${themes[theme]?.name || "Choose a theme"}`}
              >
                <CloudMoodIcon size={18} />
              </button>
              {themeMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-24px)] bg-white/90 backdrop-blur-2xl rounded-2xl shadow-xl border border-white/60 p-3 z-50">
                  <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Cloud moods
                  </div>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {Object.entries(themes)
                      .filter(([k]) => k !== "custom")
                      .map(([key, t]) => (
                        <button
                          key={key}
                          onClick={() => { setTheme(key); setThemeMenuOpen(false); }}
                          className={`relative h-16 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-1 ${
                            theme === key
                              ? "border-slate-800"
                              : "border-transparent hover:border-slate-300"
                          }`}
                          style={{ background: buildGradient(t.stops || [t.primary, t.hover]) }}
                          title={t.name}
                          aria-label={`Apply ${t.name} cloud mood`}
                          aria-pressed={theme === key}
                        >
                          <CloudMoodIcon mood={t.icon} size={19} style={{ color: "#334155" }} />
                          <span className="text-[8px] font-bold text-slate-800 z-10 truncate px-1 w-full text-center">
                            {t.name}
                          </span>
                          {theme === key && (
                            <div className="absolute top-1 right-1 bg-white/20 rounded-full p-0.5">
                              <FaCheck size={8} className="text-white" />
                            </div>
                          )}
                        </button>
                      ))}
                  </div>
                  <div className="border-t border-slate-200/60 pt-3 px-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Custom
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      {customColors.map((c, i) => (
                        <input
                          key={i}
                          type="color"
                          value={c}
                          onChange={(e) => {
                            const next = [...customColors];
                            next[i] = e.target.value;
                            setCustomColors(next);
                          }}
                          className="w-8 h-8 rounded-xl cursor-pointer border border-slate-200 p-0.5 bg-white"
                        />
                      ))}
                      <div
                        className="flex-1 h-8 rounded-xl border border-slate-200/50"
                        style={{ background: buildGradient(customColors) }}
                      />
                    </div>
                    <button
                      onClick={() => { setTheme("custom"); setThemeMenuOpen(false); }}
                      className="w-full text-xs font-bold py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                    >
                      Apply Custom
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="w-px h-6 bg-slate-200/60 mx-1" />
            <NavIcon id="Events" title="Events" Icon={FaCalendarCheck} onClick={() => onIconClick("Events")} />
            <NavIcon id="Chat" title="Chat" Icon={TiMessages} onClick={() => onIconClick("Chat")} />
            <NavIcon id="Posts" title="Posts" Icon={FaNewspaper} onClick={() => onIconClick("Posts")} />
            <NavIcon id="Holiday" title="Holiday" Icon={FaCalendarAlt} onClick={() => onIconClick("Holiday")} />
            <NavIcon id="Activities" title="Activities" Icon={FaTasks} onClick={() => onIconClick("Activities")} />
            <div className="w-px h-6 bg-slate-200/60 mx-1" />

            {/* ✅ Toggle Button — now guaranteed to show for admins */}
            {isFullAccess && (
              <button
                onClick={() => handleSwitchView(activeView === "employee" ? "hr" : "employee")}
                className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)] transition-all text-xs font-semibold whitespace-nowrap"
                title={activeView === "employee" ? "Back to HR view" : "View as employee"}
              >
                <FaUserTag size={14} />
                <span>{activeView === "employee" ? "HR View" : "Employee View"}</span>
              </button>
            )}

            <div className="w-px h-6 bg-slate-200/60 mx-1" />
            <button
              onClick={handleLogout}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50"
              title="Logout"
            >
              <FaSignOutAlt size={15} />
            </button>

            {user?.email && (
              <span className="hidden 2xl:inline text-[11px] text-slate-500 ml-2 truncate max-w-[140px]">
                {user.email}
              </span>
            )}
          </div>

          {/* Tablet / mobile menu */}
          <div className="flex items-center gap-1 md:gap-1.5 xl:hidden relative">
            <AndroidDownload compact />
            <NotificationBell iconColor="var(--primary)" accentColor="var(--primary)" onOpenNotification={onOpenNotification} onViewNotifications={onViewNotifications} />
            <div className="relative" ref={mobileThemeMenuRef}>
              <button
                onClick={() => setThemeMenuOpen((o) => !o)}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--primary)] hover:bg-primary-soft"
                title={`Cloud mood: ${themes[theme]?.name || "Choose a theme"}`}
                aria-label={`Cloud mood: ${themes[theme]?.name || "Choose a theme"}`}
              >
                <CloudMoodIcon size={18} />
              </button>
              {themeMenuOpen && (
                <div className="fixed left-3 right-3 top-16 mt-2 max-h-[75vh] overflow-y-auto bg-white/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/60 p-3 z-50 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:w-72 sm:max-w-[calc(100vw-24px)]">
                  <div className="px-1 py-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Choose a cloud mood
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {Object.entries(themes)
                      .filter(([key]) => key !== "custom")
                      .map(([key, mood]) => (
                        <button
                          key={key}
                          onClick={() => { setTheme(key); setThemeMenuOpen(false); }}
                          className={`relative flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl border-2 text-white ${
                            theme === key ? "border-slate-700" : "border-white/60"
                          }`}
                          style={{ background: buildGradient(mood.stops || [mood.primary, mood.hover]) }}
                          title={mood.name}
                          aria-label={`Apply ${mood.name} cloud mood`}
                          aria-pressed={theme === key}
                        >
                          <CloudMoodIcon mood={mood.icon} size={16} style={{ color: "#334155" }} />
                          <span className="max-w-full truncate px-1 text-[8px] font-semibold leading-none text-slate-800">
                            {mood.name}
                          </span>
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={() => setDropdownOpen((o) => !o)}
              className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-[var(--primary)]"
              aria-label="Menu"
            >
              {dropdownOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                <div className="absolute top-full right-0 mt-2 w-64 max-w-[calc(100vw-24px)] bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-white/60 p-1.5 z-50">
                  <div className="px-3 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Quick Links
                  </div>
                  {[
                    { label: "Events", icon: <FaCalendarCheck /> },
                    { label: "Chat", icon: <TiMessages /> },
                    { label: "Posts", icon: <FaNewspaper /> },
                    { label: "Holiday", icon: <FaCalendarAlt /> },
                    { label: "Activities", icon: <FaTasks /> },
                  ].map((l) => (
                    <button
                      key={l.label}
                      onClick={() => { onIconClick(l.label); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                    >
                      <span className="text-slate-500">{l.icon}</span> {l.label}
                    </button>
                  ))}

                  <div className="my-1.5 h-px bg-slate-200/60" />
                  <button
                    onClick={() => { setDropdownOpen(false); setThemeMenuOpen(true); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                  >
                    <CloudMoodIcon size={16} /> Change cloud mood
                  </button>

                  {isFullAccess && (
                    <button
                      onClick={() => {
                        handleSwitchView(activeView === "employee" ? "hr" : "employee");
                        setDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                    >
                      <FaUserTag /> {activeView === "employee" ? "HR View" : "Employee View"}
                    </button>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile search drawer */}
      {mobileSearchOpen && (
        <div className="md:hidden px-3 sm:px-4 pb-3 pt-1 border-t border-slate-100/50 bg-white/80 backdrop-blur-xl">
          <div className="relative">
            <FaSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything…"
              autoFocus
              className="w-full pl-9 pr-8 h-10 bg-slate-100/50 border border-slate-200 focus:border-[var(--primary)] rounded-xl text-sm text-slate-700 outline-none"
            />
          </div>
          {filteredOptions.length > 0 && (
            <div className="mt-2 bg-white/95 backdrop-blur-xl border border-white/60 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {filteredOptions.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(option)}
                  className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-white hover:text-[var(--primary)] border-b border-slate-50 last:border-0"
                >
                  {option.isSubOption ? option.name : option.title}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NavBar;