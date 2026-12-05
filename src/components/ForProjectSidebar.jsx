// /* eslint-disable react/prop-types */
// import React, { useState, useEffect } from "react";
// import {
//   FaTasks, FaUserFriends, FaChevronRight, FaUsers, FaClipboardList,
// } from "react-icons/fa";
// import { GoProjectSymlink, GoProjectRoadmap } from "react-icons/go";
// import { GrProjects, GrDashboard } from "react-icons/gr";
// import { TbListDetails } from "react-icons/tb";

// const NavItem = ({
//   title, icon, isActive, onClick, isCollapsed,
//   hasSubOptions, isOpen, depth = 0, onMouseOver, onMouseOut,
// }) => {
//   const paddingLeft = isCollapsed
//     ? "px-0 justify-center"
//     : depth === 0 ? "pl-3 pr-2" : "pl-6 pr-2";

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

// const ForProjectSidebar = ({
//   isSidebarCollapsed, activeTab, setActiveTab,
//   handleMouseOver, handleMouseOut, expandSidebar,
// }) => {
//   const [showProjectOptions, setShowProjectOptions] = useState(false);

//   const projectOptions = [
//     { title: "Dashboard", icon: <GrDashboard /> },
//     { title: "Project", icon: <FaTasks />, hasSubOptions: true },
//     { title: "Clients", icon: <FaUserFriends /> },
//     { title: "Teams", icon: <FaUsers /> },
//     { title: "Tickets", icon: <FaClipboardList /> },
//   ];

//   const projectDropdownOptions = [
//     { title: "Add Project", icon: <GoProjectSymlink /> },
//     { title: "Project List", icon: <GoProjectRoadmap /> },
//     { title: "Project Grid", icon: <GrProjects /> },
//     { title: "Project Detail", icon: <TbListDetails /> },
//   ];

//   useEffect(() => {
//     const isProjectOption = projectDropdownOptions.find((op) => op.title === activeTab);
//     if (isProjectOption) setShowProjectOptions(true);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [activeTab]);

//   const handleOptionClick = (option) => {
//     if (option.hasSubOptions) {
//       if (isSidebarCollapsed && expandSidebar) expandSidebar();
//       setShowProjectOptions(!showProjectOptions);
//     } else {
//       localStorage.setItem("HR_ACTIVE_TAB", option.title);
//       setActiveTab(option.title);
//     }
//   };

//   return (
//     <div className="pb-4">
//       <ul className="pt-1">
//         {projectOptions.map((option) => (
//           <React.Fragment key={option.title}>
//             <NavItem
//               title={option.title}
//               icon={option.icon}
//               isActive={activeTab === option.title}
//               isCollapsed={isSidebarCollapsed}
//               hasSubOptions={option.hasSubOptions}
//               isOpen={showProjectOptions}
//               onClick={() => handleOptionClick(option)}
//               onMouseOver={(e) => handleMouseOver(e, option.title)}
//               onMouseOut={handleMouseOut}
//             />

//             {option.title === "Project" && showProjectOptions && (
//               <ul className="relative">
//                 {!isSidebarCollapsed && (
//                   <span className="absolute left-[22px] top-1 bottom-1 w-px bg-white/15" aria-hidden />
//                 )}
//                 {projectDropdownOptions.map((dropdownOption) => (
//                   <NavItem
//                     key={dropdownOption.title}
//                     title={dropdownOption.title}
//                     icon={dropdownOption.icon}
//                     isActive={activeTab === dropdownOption.title}
//                     isCollapsed={isSidebarCollapsed}
//                     depth={1}
//                     onClick={() => {
//                       localStorage.setItem("HR_ACTIVE_TAB", dropdownOption.title);
//                       setActiveTab(dropdownOption.title);
//                     }}
//                     onMouseOver={(e) => handleMouseOver(e, dropdownOption.title)}
//                     onMouseOut={handleMouseOut}
//                   />
//                 ))}
//               </ul>
//             )}
//           </React.Fragment>
//         ))}
//       </ul>
//     </div>
//   );
// };



/* eslint-disable react/prop-types */
import React from "react";
import {
  FaTasks, FaUserFriends, FaUsers, FaClipboardList,
  FaTachometerAlt, FaComments, FaInbox,
} from "react-icons/fa";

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
      { title: "Dashboard", icon: <FaTachometerAlt />, direct: true },
      { title: "Inbox",     icon: <FaInbox />,         direct: true },
      { title: "Chat",      icon: <FaComments />,      direct: true },
    ],
  },
  {
    label: "Work",
    items: [
      { title: "Projects", icon: <FaTasks />,        isGroup: true, group: "Projects", hasSubOptions: true },
      { title: "Clients",  icon: <FaUserFriends />,  isGroup: true, group: "Clients",  hasSubOptions: true },
      { title: "Teams",    icon: <FaUsers />,        isGroup: true, group: "Teams",    hasSubOptions: true },
    ],
  },
  {
    label: "Support",
    items: [
      { title: "Tickets",  icon: <FaClipboardList />, isGroup: true, group: "Tickets", hasSubOptions: true },
    ],
  },
];

const ForProjectSidebar = ({
  isSidebarCollapsed, activeTab, setActiveTab,
  handleMouseOver, handleMouseOut, expandSidebar,
  onSelectGroup,
}) => {
  const handleRowClick = (option) => {
    if (option.isGroup) {
      if (isSidebarCollapsed && expandSidebar) expandSidebar();
      onSelectGroup?.(option.group || "Projects");
      return;
    }
    localStorage.setItem("HR_ACTIVE_TAB", option.title);
    setActiveTab(option.title);
  };

  return (
    <div className="pb-6">
      {MENU_SECTIONS.map((section) => (
        <React.Fragment key={section.label}>
          <SectionLabel collapsed={isSidebarCollapsed}>{section.label}</SectionLabel>
          <ul>
            {section.items.map((option) => (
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
      ))}
    </div>
  );
};

export default ForProjectSidebar;