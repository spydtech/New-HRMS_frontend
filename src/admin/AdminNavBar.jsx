// import React, { useState, useEffect, useMemo } from "react";
// import { FaBars } from "react-icons/fa";

// import { FaPeopleGroup } from "react-icons/fa6";
// import { MdManageAccounts } from "react-icons/md";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";

// import { FaUserCircle } from "react-icons/fa";
// function AdminNavBar({ onIconClick, options }) {
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const excludedTitles = ["Payroll"]; // Titles to exclude

//   const flattenedOptions = useMemo(() => {
//     return options.flatMap((option) => {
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
//     color: hoveredIcon === iconName ? "#ef5f2b" : "#ef5f2b",
//     fontSize: "1.5rem",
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
//   //   // setDropdownOpen(false);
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
//           <div
//             style={{
//               backgroundImage: "linear-gradient(to right, #E65F2B, #FFC252)",
//             }}
//             className="h-[42px] ml-10 md:ml-60   w-[180px] sm:w-[300px] lg:w-[560px]   rounded-lg flex justify-center items-center relative"
//           >
//             <input
//               style={{
//                 backgroundImage: "linear-gradient(to right, #E65F2B, #FFC252)",
//               }}
//               className="pl-4 px-4 text-sm placeholder:text-white outline-none placeholder:text-start w-full rounded-xl text-white border-none bg-[#ef5f2b]"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] scrollbar-thin scrollbar-track-white scrollbar-thumb-[#e65f2b] overflow-y-scroll h-32 left-0 bg-white w-full shadow-lg rounded-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className={`py-2 px-4 hover:bg-gray-200 cursor-pointer text-[#e65f2b] ${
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
//             className="text-[#e65f2b] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => {
//                   onIconClick("Company Information");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out pb-1 px-2"
//               >
//                 <IoInformationCircle
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Company Information</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Account Details");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 pt-1 px-2"
//               >
//                 <MdManageAccounts
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Account Details</p>
//               </div>

//               <div
//                 onClick={() => {
//                   onIconClick("Roles");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaPeopleGroup
//                   className="hover:cursor-pointer"
//                   style={iconStyle("mail")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Roles</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("User");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaUserCircle
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Notification</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Company Settings");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <IoSettings
//                   className="hover:cursor-pointer"
//                   style={iconStyle("message")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Company Settings</p>
//               </div>
//             </div>
//           )}
//         </div>
//         <div
//           id="icons"
//           className="hidden md:flex justify-around items-center w-auto space-x-4 md:space-x-3 mr-10"
//         >
//           <div className="relative">
//             <IoInformationCircle
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Company Information")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Company Information", "Company Information")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Company Information")}
//             />
//             {hoveredIcon === "Company Information" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <MdManageAccounts
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Account Details")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Account Details", "Account Details")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Account Details")}
//             />
//             {hoveredIcon === "Account Details" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaPeopleGroup
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Roles")}
//               onMouseEnter={() => handleMouseEnter("Roles", "Roles")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Roles")}
//             />
//             {hoveredIcon === "Roles" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaUserCircle
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("User")}
//               onMouseEnter={() => handleMouseEnter("User", "User")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("User")}
//             />
//             {hoveredIcon === "User" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoSettings
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Company Settings")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Company Settings", "Company Settings")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Company Settings")}
//             />
//             {hoveredIcon === "Company Settings" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default AdminNavBar;





// import React, { useState, useEffect, useMemo } from "react";
// import { FaBars } from "react-icons/fa";
// import { FaPeopleGroup } from "react-icons/fa6";
// import { MdManageAccounts } from "react-icons/md";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";
// import { FaUserCircle } from "react-icons/fa";
// import { FiLogOut } from "react-icons/fi"; // ✅ Added Logout Icon

// function AdminNavBar({ onIconClick, options }) {
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const excludedTitles = ["Payroll"];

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
//     color: hoveredIcon === iconName ? "#ef5f2b" : "#ef5f2b",
//     fontSize: "1.5rem",
//   });

//   const toggleDropdown = () => {
//     setDropdownOpen(!dropdownOpen);
//   };

//   // ✅ Logout Handler
//   const handleLogout = () => {
//     // Clear all auth-related local storage
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("lastLogin");
//     localStorage.removeItem("employeeJwt");
    
//     // Redirect to login page
//     window.location.href = "/login";
//   };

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

//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   const handleSuggestionClick = (suggestion) => {
//     if (suggestion.isSubOption) {
//       onIconClick(suggestion.name);
//     } else {
//       onIconClick(suggestion.title);
//     }
//     setSearchQuery("");
//     setFilteredOptions([]);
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
//           <div
//             style={{
//               backgroundImage: "linear-gradient(to right, #E65F2B, #FFC252)",
//             }}
//             className="h-[42px] ml-10 md:ml-60 w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative"
//           >
//             <input
//               style={{
//                 backgroundImage: "linear-gradient(to right, #E65F2B, #FFC252)",
//               }}
//               className="pl-4 px-4 text-sm placeholder:text-white outline-none placeholder:text-start w-full rounded-xl text-white border-none bg-[#ef5f2b]"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] scrollbar-thin scrollbar-track-white scrollbar-thumb-[#e65f2b] overflow-y-scroll h-32 left-0 bg-white w-full shadow-lg rounded-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className={`py-2 px-4 hover:bg-gray-200 cursor-pointer text-[#e65f2b] ${
//                       option.isSubOption ? "" : ""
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
        
//         {/* Mobile Menu */}
//         <div className="flex justify-start md:hidden z-50 mr-2">
//           <FaBars
//             className="text-[#e65f2b] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => {
//                   onIconClick("Company Information");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out pb-1 px-2"
//               >
//                 <IoInformationCircle
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Company Information</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Account Details");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 pt-1 px-2"
//               >
//                 <MdManageAccounts
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Account Details</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Roles");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaPeopleGroup
//                   className="hover:cursor-pointer"
//                   style={iconStyle("mail")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Roles</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("User");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaUserCircle
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Notification</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Company Settings");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <IoSettings
//                   className="hover:cursor-pointer"
//                   style={iconStyle("message")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Company Settings</p>
//               </div>

//               {/* ✅ Mobile Logout Button */}
//               <div
//                 onClick={handleLogout}
//                 className="hover:bg-gray-200 flex transition-all duration-1000 ease-in-out py-1 px-2 mt-1"
//               >
//                 <FiLogOut
//                   className="hover:cursor-pointer"
//                   style={iconStyle("logout")}
//                 />
//                 <p className="pl-2 text-[#e65f2b] font-medium">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Desktop Icons */}
//         <div
//           id="icons"
//           className="hidden md:flex justify-around items-center w-auto space-x-4 md:space-x-3 mr-10"
//         >
//           <div className="relative">
//             <IoInformationCircle
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Company Information")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Company Information", "Company Information")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Company Information")}
//             />
//             {hoveredIcon === "Company Information" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <MdManageAccounts
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Account Details")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Account Details", "Account Details")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Account Details")}
//             />
//             {hoveredIcon === "Account Details" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaPeopleGroup
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Roles")}
//               onMouseEnter={() => handleMouseEnter("Roles", "Roles")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Roles")}
//             />
//             {hoveredIcon === "Roles" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaUserCircle
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("User")}
//               onMouseEnter={() => handleMouseEnter("User", "User")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("User")}
//             />
//             {hoveredIcon === "User" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoSettings
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Company Settings")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Company Settings", "Company Settings")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Company Settings")}
//             />
//             {hoveredIcon === "Company Settings" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           {/* ✅ Desktop Logout Icon */}
//           <div className="relative border-l border-gray-300 pl-3 ml-1">
//             <FiLogOut
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Logout")}
//               onMouseEnter={() => handleMouseEnter("Logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "Logout" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default AdminNavBar;



// // src/admin/AdminNavBar.jsx
// import React, { useState, useEffect, useMemo } from "react";
// import { FaBars, FaUserCircle } from "react-icons/fa";
// import { FaPeopleGroup } from "react-icons/fa6";
// import { MdManageAccounts } from "react-icons/md";
// import { IoInformationCircle, IoSettings } from "react-icons/io5";
// import { FiLogOut } from "react-icons/fi";
// import NotificationBell from "../components/NotificationBell";

// function AdminNavBar({ onIconClick, options }) {
//   const [hoveredIcon, setHoveredIcon] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filteredOptions, setFilteredOptions] = useState([]);
//   const [tooltip, setTooltip] = useState("");
//   const excludedTitles = ["Payroll"];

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
//     color: hoveredIcon === iconName ? "#ef5f2b" : "#ef5f2b",
//     fontSize: "1.5rem",
//   });

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("lastLogin");
//     localStorage.removeItem("employeeJwt");
//     window.location.href = "/login";
//   };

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
//           <div
//             style={{
//               backgroundImage: "linear-gradient(to right, #E65F2B, #FFC252)",
//             }}
//             className="h-[42px] ml-10 md:ml-60 w-[180px] sm:w-[300px] lg:w-[560px] rounded-lg flex justify-center items-center relative"
//           >
//             <input
//               style={{
//                 backgroundImage: "linear-gradient(to right, #E65F2B, #FFC252)",
//               }}
//               className="pl-4 px-4 text-sm placeholder:text-white outline-none placeholder:text-start w-full rounded-xl text-white border-none bg-[#ef5f2b]"
//               type="search"
//               placeholder="Search Anything here...."
//               value={searchQuery}
//               onChange={handleSearchChange}
//             />

//             {filteredOptions.length > 0 && (
//               <div className="absolute top-[42px] scrollbar-thin scrollbar-track-white scrollbar-thumb-[#e65f2b] overflow-y-scroll h-32 left-0 bg-white w-full shadow-lg rounded-lg z-10">
//                 {filteredOptions.map((option, index) => (
//                   <div
//                     key={index}
//                     className="py-2 px-4 hover:bg-gray-200 cursor-pointer text-[#e65f2b]"
//                     onClick={() => handleSuggestionClick(option)}
//                   >
//                     {option.isSubOption ? option.name : option.title}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Mobile — bell + hamburger */}
//         <div className="flex items-center gap-2 md:hidden z-50 mr-2">
//           <NotificationBell iconColor="#ef5f2b" accentColor="#ef5f2b" />
//           <FaBars
//             className="text-[#e65f2b] text-3xl hover:cursor-pointer"
//             onClick={toggleDropdown}
//           />
//           {dropdownOpen && (
//             <div
//               id="icons"
//               className="absolute right-2 mt-14 py-2 w-auto flex flex-col space-y-0 transition-all duration-1000 ease-in-out bg-white shadow-lg rounded-lg"
//             >
//               <div
//                 onClick={() => {
//                   onIconClick("Company Information");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out pb-1 px-2"
//               >
//                 <IoInformationCircle
//                   className="hover:cursor-pointer"
//                   style={iconStyle("folder")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Company Information</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Account Details");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 pt-1 px-2"
//               >
//                 <MdManageAccounts
//                   className="hover:cursor-pointer"
//                   style={iconStyle("calendar")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Account Details</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Roles");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaPeopleGroup
//                   className="hover:cursor-pointer"
//                   style={iconStyle("mail")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Roles</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("User");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <FaUserCircle
//                   className="hover:cursor-pointer"
//                   style={iconStyle("bell")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">User</p>
//               </div>
//               <div
//                 onClick={() => {
//                   onIconClick("Company Settings");
//                   setDropdownOpen(false);
//                 }}
//                 className="border-b hover:bg-gray-200 flex border-[#e65f2b] transition-all duration-1000 ease-in-out py-1 px-2"
//               >
//                 <IoSettings
//                   className="hover:cursor-pointer"
//                   style={iconStyle("message")}
//                 />
//                 <p className="pl-2 text-[#e65f2b]">Company Settings</p>
//               </div>
//               <div
//                 onClick={handleLogout}
//                 className="hover:bg-gray-200 flex transition-all duration-1000 ease-in-out py-1 px-2 mt-1"
//               >
//                 <FiLogOut
//                   className="hover:cursor-pointer"
//                   style={iconStyle("logout")}
//                 />
//                 <p className="pl-2 text-[#e65f2b] font-medium">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Desktop icons — bell + regular icons */}
//         <div
//           id="icons"
//           className="hidden md:flex justify-around items-center w-auto space-x-4 md:space-x-3 mr-10"
//         >
//           <NotificationBell iconColor="#ef5f2b" accentColor="#ef5f2b" />

//           <div className="relative">
//             <IoInformationCircle
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Company Information")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Company Information", "Company Information")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Company Information")}
//             />
//             {hoveredIcon === "Company Information" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <MdManageAccounts
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Account Details")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Account Details", "Account Details")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Account Details")}
//             />
//             {hoveredIcon === "Account Details" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaPeopleGroup
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Roles")}
//               onMouseEnter={() => handleMouseEnter("Roles", "Roles")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Roles")}
//             />
//             {hoveredIcon === "Roles" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <FaUserCircle
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("User")}
//               onMouseEnter={() => handleMouseEnter("User", "User")}
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("User")}
//             />
//             {hoveredIcon === "User" && (
//               <div className="absolute bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <IoSettings
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Company Settings")}
//               onMouseEnter={() =>
//                 handleMouseEnter("Company Settings", "Company Settings")
//               }
//               onMouseLeave={handleMouseLeave}
//               onClick={() => onIconClick("Company Settings")}
//             />
//             {hoveredIcon === "Company Settings" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>

//           <div className="relative border-l border-gray-300 pl-3 ml-1">
//             <FiLogOut
//               className="hover:cursor-pointer w-8 h-8 pt-1"
//               style={iconStyle("Logout")}
//               onMouseEnter={() => handleMouseEnter("Logout", "Logout")}
//               onMouseLeave={handleMouseLeave}
//               onClick={handleLogout}
//             />
//             {hoveredIcon === "Logout" && (
//               <div className="absolute text-nowrap bottom-[-2.0rem] left-1/2 transform -translate-x-1/2 bg-white text-[#e65f2b] text-xs p-1 rounded shadow-md">
//                 {tooltip}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default AdminNavBar;





// src/admin/AdminNavBar.jsx
import React, { useState, useEffect, useMemo, useRef } from "react";
import { FaBars, FaUserCircle } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { MdManageAccounts } from "react-icons/md";
import { IoInformationCircle, IoSettings } from "react-icons/io5";
import { FiLogOut, FiSearch, FiX } from "react-icons/fi";
import NotificationBell from "./NotificationBell";
import ThemePickerPanel from "../themesettings/ThemePickerPanel";
import CloudMoodIcon from "../components/common/CloudMoodIcon";

function AdminNavBar({ onIconClick, options }) {
  const [hoveredIcon, setHoveredIcon] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [tooltip, setTooltip] = useState("");
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const themeMenuRef = useRef(null);
  const excludedTitles = ["Payroll"];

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

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("lastLogin");
    localStorage.removeItem("employeeJwt");
    window.location.href = "/login";
  };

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
    const handleClickOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.isSubOption) onIconClick(suggestion.name);
    else onIconClick(suggestion.title);
    setSearchQuery("");
    setFilteredOptions([]);
    setMobileSearchOpen(false);
  };

  const NavIcon = ({ id, title, Icon, onClick }) => (
    <div className="relative">
      <button
        onClick={onClick}
        onMouseEnter={() => handleMouseEnter(id, title)}
        onMouseLeave={handleMouseLeave}
        className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
          hoveredIcon === id
            ? "bg-primary text-primary-foreground shadow-sm shadow-primary-sm"
            : "text-slate-600 hover:text-primary hover:bg-primary-soft"
        }`}
        aria-label={title}
      >
        <Icon style={{ fontSize: "1rem" }} />
      </button>
      {hoveredIcon === id && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
          {tooltip}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-1.5 h-1.5 bg-slate-900" />
        </div>
      )}
    </div>
  );

  const MobileItem = ({ Icon, label, onClick, isDestructive }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 text-[13px] font-semibold rounded-lg transition-colors ${
        isDestructive
          ? "text-rose-600 hover:bg-rose-50"
          : "text-slate-700 hover:bg-primary-soft hover:text-primary"
      }`}
    >
      <Icon
        style={{
          color: isDestructive ? "#E11D48" : "var(--primary)",
          fontSize: "1rem",
        }}
      />
      <span>{label}</span>
    </button>
  );

  return (
    <div
      id="main"
      className="glass-nav sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3 px-4 md:px-6 h-16">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0"
            aria-label="Search"
          >
            <FiSearch size={16} />
          </button>

          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary-soft border border-primary-border text-primary text-[10px] font-black uppercase tracking-wider">
              Admin
            </span>
          </div>

          <div className="hidden md:block flex-1 max-w-lg relative">
            <FiSearch
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search admin panel…"
              className="w-full pl-9 pr-9 h-9 bg-slate-100 hover:bg-slate-50 focus:bg-white border border-transparent focus:border-primary focus:ring-2 focus:ring-primary-ring rounded-lg text-[13px] text-slate-700 placeholder:text-slate-400 outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
              >
                <FiX size={11} />
              </button>
            )}

            {filteredOptions.length > 0 && (
              <div className="absolute top-[42px] left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 max-h-64 overflow-y-auto">
                <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  {filteredOptions.length} result
                  {filteredOptions.length !== 1 ? "s" : ""}
                </div>
                {filteredOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(option)}
                    className="w-full text-left px-3 py-2.5 text-[13px] text-slate-700 hover:bg-primary-soft hover:text-primary transition-colors flex items-center gap-2"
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

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="hidden md:flex items-center gap-1.5">
            <NotificationBell
              iconColor="var(--primary)"
              accentColor="var(--primary)"
            />

            {/* Theme picker */}
            <div className="relative" ref={themeMenuRef}>
              <button
                onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-primary hover:bg-primary-soft transition-all"
                title="Choose cloud mood"
                aria-label="Choose cloud mood"
              >
                <CloudMoodIcon size={18} />
              </button>
              {themeMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95">
                  <ThemePickerPanel onClose={() => setThemeMenuOpen(false)} />
                </div>
              )}
            </div>

            <div className="w-px h-6 bg-slate-200 mx-1" />
            <NavIcon
              id="Company Information"
              title="Company Information"
              Icon={IoInformationCircle}
              onClick={() => onIconClick("Company Information")}
            />
            <NavIcon
              id="Account Details"
              title="Account Details"
              Icon={MdManageAccounts}
              onClick={() => onIconClick("Account Details")}
            />
            <NavIcon
              id="Roles"
              title="Roles"
              Icon={FaPeopleGroup}
              onClick={() => onIconClick("Roles")}
            />
            <NavIcon
              id="User"
              title="User"
              Icon={FaUserCircle}
              onClick={() => onIconClick("User")}
            />
            <NavIcon
              id="Company Settings"
              title="Company Settings"
              Icon={IoSettings}
              onClick={() => onIconClick("Company Settings")}
            />
            <div className="w-px h-6 bg-slate-200 mx-1" />
            <button
              onClick={handleLogout}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-all"
              title="Logout"
            >
              <FiLogOut size={15} />
            </button>
          </div>

          <div className="flex items-center gap-1.5 md:hidden relative">
            <NotificationBell
              iconColor="var(--primary)"
              accentColor="var(--primary)"
            />
            <button
              onClick={() => setDropdownOpen((open) => !open)}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-primary hover:bg-primary-soft transition-colors"
              aria-label="Open cloud moods"
              title="Open cloud moods"
            >
              <CloudMoodIcon size={18} />
            </button>
            <button
              onClick={toggleDropdown}
              className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-primary transition-colors"
              aria-label="Menu"
            >
              {dropdownOpen ? <FiX size={18} /> : <FaBars size={18} />}
            </button>

            {dropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-1.5 z-50">
                  <div className="p-2 mb-1 border-b border-slate-200">
                    <ThemePickerPanel
                      onClose={() => setDropdownOpen(false)}
                    />
                  </div>
                  <MobileItem
                    Icon={IoInformationCircle}
                    label="Company Information"
                    onClick={() => {
                      onIconClick("Company Information");
                      setDropdownOpen(false);
                    }}
                  />
                  <MobileItem
                    Icon={MdManageAccounts}
                    label="Account Details"
                    onClick={() => {
                      onIconClick("Account Details");
                      setDropdownOpen(false);
                    }}
                  />
                  <MobileItem
                    Icon={FaPeopleGroup}
                    label="Roles"
                    onClick={() => {
                      onIconClick("Roles");
                      setDropdownOpen(false);
                    }}
                  />
                  <MobileItem
                    Icon={FaUserCircle}
                    label="User"
                    onClick={() => {
                      onIconClick("User");
                      setDropdownOpen(false);
                    }}
                  />
                  <MobileItem
                    Icon={IoSettings}
                    label="Company Settings"
                    onClick={() => {
                      onIconClick("Company Settings");
                      setDropdownOpen(false);
                    }}
                  />
                  <div className="my-1 border-t border-slate-100" />
                  <MobileItem
                    Icon={FiLogOut}
                    label="Logout"
                    isDestructive
                    onClick={handleLogout}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100 bg-white">
          <div className="relative">
            <FiSearch
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search admin panel…"
              autoFocus
              className="w-full pl-9 pr-8 h-10 bg-slate-100 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary-ring rounded-lg text-[13px] text-slate-700 outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 p-1"
              >
                <FiX size={12} />
              </button>
            )}
          </div>

          {filteredOptions.length > 0 && (
            <div className="mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {filteredOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(option)}
                  className="w-full text-left px-3 py-2.5 text-[13px] text-slate-700 hover:bg-primary-soft hover:text-primary border-b border-slate-50 last:border-0"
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

export default AdminNavBar;