// import React, { useState } from "react";
// // import ProjectData from "../jsonFiles/ProjectData.json";
// import { FiEye } from "react-icons/fi";
// import { TbEdit } from "react-icons/tb";
// import { RiDeleteBinLine } from "react-icons/ri";
// import dayjs from "dayjs";

// const ProjectData = [
//   {
//     project: "InfiniO 4.1",
//     createdBy: "14 July, 2024",
//     Deadline: "14 Aug, 2021",
//     Progress: "60%",
//     Lead: "src/assets/hr/employee/profile/profile.jpg",
//     Team: "src/assets/hr/employee/profile/profile.jpg",
//     TeamMembers: 4,
//     Status: "Active",
//   },
//   {
//     project: "InfiniO 4.1",
//     createdBy: "14 July, 2024",
//     Deadline: "14 Aug, 2021",
//     Progress: "70%",
//     Lead: "src/assets/hr/employee/profile/profile.jpg",
//     Team: "src/assets/hr/employee/profile/profile.jpg",
//     TeamMembers: 4,
//     Status: "InActive",
//   },
//   {
//     project: "InfiniO 4.1",
//     createdBy: "14 July, 2024",
//     Deadline: "14 Aug, 2021",
//     Progress: "30%",
//     Lead: "src/assets/hr/employee/profile/profile.jpg",
//     Team: "src/assets/hr/employee/profile/profile.jpg",
//     TeamMembers: 4,
//     Status: "Active",
//   },
//   {
//     project: "InfiniO 4.1",
//     createdBy: "14 July, 2024",
//     Deadline: "14 Aug, 2021",
//     Progress: "40%",
//     Lead: "src/assets/hr/employee/profile/profile.jpg",
//     Team: "src/assets/hr/employee/profile/profile.jpg",
//     TeamMembers: 4,
//     Status: "Pending",
//   },
//   {
//     project: "InfiniO 4.1",
//     createdBy: "14 July, 2024",
//     Deadline: "14 Aug, 2021",
//     Progress: "80%",
//     Lead: "src/assets/hr/employee/profile/profile.jpg",
//     Team: "src/assets/hr/employee/profile/profile.jpg",
//     TeamMembers: 4,
//     Status: "Closed",
//   },
//   {
//     project: "InfiniO 4.1",
//     createdBy: "14 July, 2024",
//     Deadline: "14 Aug, 2021",
//     Progress: "100%",
//     Lead: "src/assets/hr/employee/profile/profile.jpg",
//     Team: "src/assets/hr/employee/profile/profile.jpg",
//     TeamMembers: 3,
//     Status: "Active",
//   },
//   {
//     project: "InfiniO 4.1",
//     createdBy: "14 July, 2024",
//     Deadline: "14 Aug, 2021",
//     Progress: "60%",
//     Lead: "src/assets/hr/employee/profile/profile.jpg",
//     Team: "src/assets/hr/employee/profile/profile.jpg",
//     TeamMembers: 4,
//     Status: "Pending",
//   },
// ];

// const ProjectList = () => {
//   const [projects, setProjects] = useState(ProjectData);
//   const [editOption, setEditOption] = useState(false);
//   const [editIndex, setEditIndex] = useState(null);
//   const [currentProject, setCurrentProject] = useState(null);

//   const GetStatus = (statusid) => {
//     switch (statusid) {
//       case "Active":
//         return (
//           <button className="w-20 rounded bg-green-600 text-white font-normal text-sm p-2">
//             Active
//           </button>
//         );
//       case "InActive":
//         return (
//           <button className="w-20 rounded bg-blue-400 text-white font-normal text-sm p-2">
//             InActive
//           </button>
//         );
//       case "Pending":
//         return (
//           <button className="w-20 rounded bg-orange-400 text-white font-normal text-sm p-2">
//             Pending
//           </button>
//         );
//       case "Closed":
//         return (
//           <button className="w-20 rounded bg-red-600 text-white font-normal text-sm p-2">
//             Closed
//           </button>
//         );
//       default:
//         return null;
//     }
//   };

//   const editOpen = (project, index) => {
//     setCurrentProject({ ...project });
//     setEditIndex(index);
//     setEditOption(true);
//   };

//   const editClose = () => {
//     setEditOption(false);
//     setCurrentProject(null);
//     setEditIndex(null);
//   };

//   const handleDelete = (index) => {
//     setProjects((prevProjects) => prevProjects.filter((_, i) => i !== index));
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setCurrentProject({ ...currentProject, [name]: value });
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     setProjects((prevProjects) =>
//       prevProjects.map((project, index) =>
//         index === editIndex ? currentProject : project
//       )
//     );
//     editClose();
//   };

//   return (
//     <div id="main" className=" min-h-screen mt-4 p-4 ">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Projects
//           </span>
//         </div>
//       </div>
//       <div className="   overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#2A546D] pt-4 mx-4">
//         <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//           <thead>
//             <tr className="bg-[#2A546D] text-white">
//               <th className="p-3 border border-r-white border-[#2a546d] ">
//                 Project
//               </th>
//               <th className="p-3 border-r border-white ">Created</th>
//               <th className="p-3 border-r border-white ">Deadline</th>
//               <th className="p-3 border-r border-white ">Progress</th>
//               <th className="p-3 border-r border-white ">Lead</th>
//               <th className="p-3 border-r border-white px-20">Team</th>
//               <th className="p-3  border  border-[#2a546d] ">Status</th>
//               {/* <th className="p-2 ">Action</th> */}
//             </tr>
//           </thead>
//           <tbody>
//             {projects.map((item, index) => {
//               const progressString = item.Progress;
//               const percentage = progressString.endsWith("%")
//                 ? parseInt(progressString, 10)
//                 : 0;
//               return (
//                 <tr
//                   key={index}
//                   className="text-center text-black border  border-[#2a546d] "
//                 >
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {item.project}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {dayjs(item.createdBy).format("DD MMM, YYYY")}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {dayjs(item.Deadline).format("DD MMM, YYYY")}
//                   </td>
//                   <td className="py-2 px-2 p-3 border-r border-[#2a546d]">
//                     <div className="relative w-full h-4 bg-white border border-gray-300 rounded-full">
//                       <div
//                         className={`h-full bg-[#1D7616] rounded-full`}
//                         style={{ width: `${percentage}%` }}
//                       />
//                       <span
//                         className={`absolute inset-0 flex items-center justify-center text-xs font-medium ${
//                           percentage <= 50 ? "text-black" : "text-white"
//                         }`}
//                       >
//                         {percentage}%
//                       </span>
//                     </div>
//                   </td>
//                   <td className="px-2 border-x-[1px] border-[#2A546D] flex-row justify-center items-center">
//                     <img
//                       src={item.Lead}
//                       alt="Type"
//                       className="w-10 h-10 mx-auto"
//                     />
//                   </td>
//                   <td className=" flex justify-center p-3 border-r border-[#2a546d] items-center space-x-1 ">
//                     {Array.from({ length: item.TeamMembers }).map(
//                       (_, memberIndex) => (
//                         <img
//                           key={memberIndex}
//                           src={item.Team}
//                           alt="Team Member"
//                           className="w-8 h-8 rounded-full"
//                         />
//                       )
//                     )}
//                   </td>
//                   <td className=" text-center  p-3 border-r  border-[#2A546D]">
//                     {GetStatus(item.Status)}
//                   </td>
//                   {/* <td className="px-2 text-white flex mt-2 justify-center items-center space-x-2 pb-1">
//                     <FiEye className="p-[10px] text-[35px] rounded bg-green-600 cursor-pointer" />
//                     <TbEdit
//                       onClick={() => editOpen(item, index)}
//                       className="p-[10px] text-[35px] rounded bg-blue-400 cursor-pointer"
//                     />
//                     <RiDeleteBinLine
//                       onClick={() => handleDelete(index)}
//                       className="p-[10px] text-[35px] rounded bg-red-600 cursor-pointer"
//                     />
//                   </td> */}
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//       {editOption && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-25"
//           onClick={editClose}
//         >
//           <form
//             className="bg-white w-1/2 p-4 pb-12 inset-0 m-auto flex flex-col space-y-4"
//             onClick={(e) => e.stopPropagation()}
//             onSubmit={handleFormSubmit}
//           >
//             <h2 className="text-lg font-semibold mb-4">Edit Project</h2>
//             <div>
//               <label className="block text-sm font-medium mb-1">Project</label>
//               <input
//                 type="text"
//                 name="project"
//                 value={currentProject.project}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border rounded"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium mb-1">Created</label>
//               <input
//                 type="date"
//                 name="createdBy"
//                 value={dayjs(currentProject.createdBy).format("DD MMM, YYYY")}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border rounded"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium mb-1">Deadline</label>
//               <input
//                 type="date"
//                 name="Deadline"
//                 value={dayjs(currentProject.Deadline).format("DD MMM, YYYY")}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border rounded"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium mb-1">Status</label>
//               <select
//                 name="Status"
//                 value={currentProject.Status}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 border rounded"
//               >
//                 <option value="Active">Active</option>
//                 <option value="InActive">InActive</option>
//                 <option value="Pending">Pending</option>
//                 <option value="Closed">Closed</option>
//               </select>
//             </div>
//             <div className="flex justify-end space-x-4">
//               <button
//                 type="button"
//                 onClick={editClose}
//                 className="px-4 py-2 bg-gray-300 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-blue-500 text-white rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProjectList;







// import React, { useState, useEffect } from "react";
// import dayjs from "dayjs";
// import { toast } from "react-toastify";
// import { projectsAPI } from "../../../services/api";

// const AVATAR = "https://ui-avatars.com/api/?background=2A546D&color=fff&name=";

// const ProjectList = () => {
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   const fetchProjects = async () => {
//     setLoading(true);
//     try {
//       const res = await projectsAPI.getAll();
//       setProjects(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Failed to load projects:", err);
//       toast.error("Failed to load projects");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const GetStatus = (status) => {
//     const colors = {
//       Active: "bg-green-600",
//       InActive: "bg-blue-400",
//       Pending: "bg-orange-400",
//       Closed: "bg-red-600",
//     };
//     return (
//       <button
//         className={`w-20 rounded ${colors[status] || "bg-gray-400"} text-white font-normal text-sm p-2`}
//       >
//         {status || "Unknown"}
//       </button>
//     );
//   };

//   return (
//     <div id="main" className="min-h-screen mt-4 p-4">
//       <div className="flex flex-col md:flex-row justify-between mb-4">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Projects
//           </span>
//         </div>
//       </div>

//       <div className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] mx-4">
//         <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//           <thead>
//             <tr className="bg-[#2A546D] text-white">
//               <th className="p-3 border border-r-white border-[#2a546d]">Project</th>
//               <th className="p-3 border-r border-white">Created</th>
//               <th className="p-3 border-r border-white">Deadline</th>
//               <th className="p-3 border-r border-white">Progress</th>
//               <th className="p-3 border-r border-white">Lead</th>
//               <th className="p-3 border-r border-white px-10">Team Members</th>
//               <th className="p-3 border border-[#2a546d]">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={7} className="text-center py-8 text-gray-500">
//                   Loading projects...
//                 </td>
//               </tr>
//             )}

//             {!loading && projects.length === 0 && (
//               <tr>
//                 <td colSpan={7} className="text-center py-8 text-gray-500">
//                   No projects found.
//                 </td>
//               </tr>
//             )}

//             {!loading &&
//               projects.map((item) => {
//                 const percentage = Number(item.progress) || 0;
                
//                 // Lead info
//                 const leadName = item.teamLead?.name || "Unassigned";
//                 const leadImg = item.teamLead?.profileImage || `${AVATAR}${encodeURIComponent(leadName)}`;
                
//                 // Team members
//                 const members = item.team?.members || [];

//                 return (
//                   <tr key={item.id} className="text-center text-black border border-[#2a546d]">
//                     <td className="p-3 border-r border-[#2a546d] font-medium">
//                       {item.projectName || item.project_name}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {item.createdAt ? dayjs(item.createdAt).format("DD MMM, YYYY") : "—"}
//                     </td>
//                     <td className="p-3 border-r border-[#2a546d]">
//                       {item.endDate ? dayjs(item.endDate).format("DD MMM, YYYY") : "—"}
//                     </td>
//                     <td className="py-2 px-2 p-3 border-r border-[#2a546d] w-[150px]">
//                       <div className="relative w-full h-4 bg-white border border-gray-300 rounded-full">
//                         <div
//                           className="h-full bg-[#1D7616] rounded-full"
//                           style={{ width: `${percentage}%` }}
//                         />
//                         <span className={`absolute inset-0 flex items-center justify-center text-xs font-medium ${percentage <= 50 ? "text-black" : "text-white"}`}>
//                           {percentage}%
//                         </span>
//                       </div>
//                     </td>
                    
//                     {/* Team Lead Avatar */}
//                     <td className="px-2 border-x-[1px] border-[#2A546D] flex-row justify-center items-center py-2">
//                       <img
//                         src={leadImg}
//                         alt={leadName}
//                         title={leadName}
//                         className="w-10 h-10 mx-auto rounded-full object-cover"
//                       />
//                     </td>
                    
//                     {/* Team Members Avatars Stack */}
//                     <td className="flex justify-center p-3 border-r border-[#2a546d] items-center">
//                       <div className="flex -space-x-2">
//                         {members.length === 0 ? (
//                           <span className="text-gray-400 text-sm">No members</span>
//                         ) : (
//                           members.slice(0, 4).map((m, idx) => (
//                             <img
//                               key={m.id ?? idx}
//                               src={m.profileImage || `${AVATAR}${encodeURIComponent(m.name)}`}
//                               alt={m.name}
//                               title={`${m.name} ${m.designation ? `(${m.designation})` : ""}`}
//                               className="w-8 h-8 rounded-full border-2 border-white object-cover"
//                               style={{ zIndex: 10 - idx }}
//                             />
//                           ))
//                         )}
//                         {members.length > 4 && (
//                           <div 
//                             className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold" 
//                             style={{ zIndex: 5 }}
//                           >
//                             +{members.length - 4}
//                           </div>
//                         )}
//                       </div>
//                     </td>

//                     <td className="text-center p-3 border-[#2A546D]">
//                       {GetStatus(item.status)}
//                     </td>
//                   </tr>
//                 );
//               })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ProjectList;




import React, { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import {
  FiSearch, FiRefreshCw, FiX, FiFolder, FiClock, FiAlertCircle,
  FiCheckCircle, FiUsers, FiCalendar, FiLayout, FiInbox,
} from "react-icons/fi";
import { projectsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

// ─── theme-aware avatar builder ─────────────────────────────────
const avatarUrl = (name, primaryHex = "#0098F1") => {
  const hex = (primaryHex || "#0098F1").replace("#", "");
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
    name || "?"
  )}`;
};

// ─── column definitions ────────────────────────────────────────
const COLUMNS = [
  {
    id: "Active",
    label: "Active",
    icon: FiCheckCircle,
    accent: "emerald",
    badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotCls: "bg-emerald-500",
    headBg: "bg-emerald-50/50",
  },
  {
    id: "Pending",
    label: "Pending",
    icon: FiClock,
    accent: "amber",
    badgeCls: "bg-amber-50 text-amber-700 border-amber-200",
    dotCls: "bg-amber-500",
    headBg: "bg-amber-50/50",
  },
  {
    id: "InActive",
    label: "Inactive",
    icon: FiAlertCircle,
    accent: "slate",
    badgeCls: "bg-slate-100 text-slate-600 border-slate-200",
    dotCls: "bg-slate-400",
    headBg: "bg-slate-50/70",
  },
  {
    id: "Closed",
    label: "Closed",
    icon: FiFolder,
    accent: "rose",
    badgeCls: "bg-rose-50 text-rose-700 border-rose-200",
    dotCls: "bg-rose-500",
    headBg: "bg-rose-50/40",
  },
];

// ─── deadline urgency helper ───────────────────────────────────
const deadlineMeta = (iso) => {
  if (!iso) return { label: "—", cls: "text-slate-400" };
  const d = dayjs(iso);
  const today = dayjs().startOf("day");
  const diff = d.startOf("day").diff(today, "day");
  const formatted = d.format("DD MMM");

  if (diff < 0) {
    return {
      label: `${formatted} · overdue`,
      cls: "text-rose-600 font-bold",
    };
  }
  if (diff === 0) {
    return { label: `${formatted} · today`, cls: "text-amber-600 font-bold" };
  }
  if (diff <= 7) {
    return { label: `${formatted} · ${diff}d`, cls: "text-amber-600" };
  }
  return { label: formatted, cls: "text-slate-500" };
};

// ─── avatar stack ──────────────────────────────────────────────
const AvatarStack = ({ members, primaryHex }) => {
  if (!members || members.length === 0) {
    return (
      <span className="text-[10px] text-slate-400 italic">No members</span>
    );
  }
  const visible = members.slice(0, 3);
  const extra = members.length - 3;
  return (
    <div className="flex -space-x-1.5 items-center">
      {visible.map((m, idx) => {
        const name = m.name || "Unknown";
        const img = m.profileImage || avatarUrl(name, primaryHex);
        return (
          <img
            key={m.id ?? idx}
            src={img}
            alt={name}
            title={name}
            className="w-6 h-6 rounded-full border-2 border-white shadow-sm object-cover"
            style={{ zIndex: 10 - idx }}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = avatarUrl(name, primaryHex);
            }}
          />
        );
      })}
      {extra > 0 && (
        <div
          className="w-6 h-6 rounded-full border-2 border-white bg-primary-soft text-primary flex items-center justify-center text-[9px] font-bold shadow-sm"
          style={{ zIndex: 5 }}
          title={`${extra} more`}
        >
          +{extra}
        </div>
      )}
    </div>
  );
};

// ─── project card ──────────────────────────────────────────────
const ProjectCard = ({ project, primaryHex }) => {
  const name = project.projectName || project.project_name || "Untitled";
  const leadName = project.teamLead?.name || "Unassigned";
  const leadImg =
    project.teamLead?.profileImage || avatarUrl(leadName, primaryHex);
  const members = project.team?.members || [];
  const pct = Math.max(0, Math.min(100, Number(project.progress) || 0));
  const isComplete = pct >= 100;
  const deadline = deadlineMeta(project.endDate);

  return (
    <div
      className="group bg-white rounded-xl border border-slate-200/80 p-3.5
                 hover:border-primary-border hover:shadow-md hover:-translate-y-0.5
                 transition-all duration-200 cursor-pointer"
    >
      {/* Title row */}
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="flex items-start gap-2 min-w-0 flex-1">
          <div className="w-7 h-7 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center flex-shrink-0 mt-0.5">
            <FiFolder size={11} className="text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[13px] font-bold text-slate-900 leading-tight truncate group-hover:text-primary transition-colors">
              {name}
            </h3>
            <p className="text-[10px] text-slate-400 mt-0.5">ID: {project.id}</p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
            Progress
          </span>
          <span
            className={`text-[10px] font-bold tabular-nums ${
              isComplete ? "text-emerald-600" : "text-primary"
            }`}
          >
            {pct}%
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: isComplete
                ? "linear-gradient(90deg, #10B981 0%, #059669 100%)"
                : "linear-gradient(90deg, rgba(var(--primary-rgb), 1) 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85) 100%)",
            }}
          />
        </div>
      </div>

      {/* Deadline + created */}
      <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-1.5 text-[10.5px]">
          <FiCalendar size={10} className="text-slate-400" />
          <span className={deadline.cls}>{deadline.label}</span>
        </div>
        <div className="text-[10px] text-slate-400 tabular-nums">
          {project.createdAt
            ? dayjs(project.createdAt).format("DD MMM, YY")
            : "—"}
        </div>
      </div>

      {/* Lead + members */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <img
            src={leadImg}
            alt={leadName}
            className="w-6 h-6 rounded-full border-2 border-white shadow-sm object-cover flex-shrink-0"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = avatarUrl(leadName, primaryHex);
            }}
          />
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">
              Lead
            </p>
            <p className="text-[10.5px] text-slate-700 font-semibold truncate">
              {leadName}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end flex-shrink-0">
          <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold mb-0.5 flex items-center gap-1">
            <FiUsers size={8} /> Team
          </p>
          <AvatarStack members={members} primaryHex={primaryHex} />
        </div>
      </div>
    </div>
  );
};

// ─── column ────────────────────────────────────────────────────
const Column = ({ column, projects, primaryHex }) => {
  const Icon = column.icon;
  return (
    <div className="flex flex-col bg-slate-50/60 rounded-2xl border border-slate-200/70 min-w-[280px] w-[280px] flex-shrink-0">
      {/* Column header */}
      <div
        className={`px-4 py-3 border-b border-slate-200/70 rounded-t-2xl ${column.headBg}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${column.dotCls}`} />
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-700">
              {column.label}
            </span>
          </div>
          <span
            className={`text-[10px] font-black tabular-nums px-2 py-0.5 rounded-md border ${column.badgeCls}`}
          >
            {projects.length}
          </span>
        </div>
      </div>

      {/* Column body */}
      <div className="flex-1 p-2.5 space-y-2.5 overflow-y-auto max-h-[calc(100vh-320px)] scrollbar-thin">
        {projects.length === 0 ? (
          <div className="py-10 px-3 text-center">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto mb-2">
              <Icon size={16} className="text-slate-300" />
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              No {column.label.toLowerCase()} projects
            </p>
          </div>
        ) : (
          projects.map((p) => (
            <ProjectCard key={p.id} project={p} primaryHex={primaryHex} />
          ))
        )}
      </div>
    </div>
  );
};

// ─── stat tile ─────────────────────────────────────────────────
const StatTile = ({ label, value, tint, bg, border }) => (
  <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl backdrop-blur-md bg-white/70 border border-white/60 shadow-sm">
    <div
      className={`w-2 h-2 rounded-full ${bg.replace("bg-", "bg-").replace("-50", "-500")}`}
    />
    <div>
      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">
        {label}
      </p>
      <p className="text-[14px] font-black text-slate-800 -mt-0.5 tabular-nums">
        {value}
      </p>
    </div>
  </div>
);

// ─── main component ────────────────────────────────────────────
const ProjectList = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await projectsAPI.getAll();
      setProjects(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load projects:", err);
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Search filter
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) => {
      const name = (p.projectName || p.project_name || "").toLowerCase();
      const lead = (p.teamLead?.name || "").toLowerCase();
      return name.includes(q) || lead.includes(q);
    });
  }, [projects, search]);

  // Group by status
  const grouped = useMemo(() => {
    const map = { Active: [], Pending: [], InActive: [], Closed: [] };
    filtered.forEach((p) => {
      const status = p.status || "InActive";
      if (!map[status]) map[status] = [];
      map[status].push(p);
    });
    return map;
  }, [filtered]);

  const stats = useMemo(
    () => ({
      total: projects.length,
      active: projects.filter((p) => p.status === "Active").length,
      pending: projects.filter((p) => p.status === "Pending").length,
    }),
    [projects]
  );

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[320px] -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 260px at 20% 0%, rgba(var(--primary-rgb), 0.06), transparent 70%),
                       radial-gradient(ellipse 700px 220px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.04), transparent 70%)`,
        }}
      />

      {/* ─── Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Projects
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <h1 className="text-[28px] md:text-[32px] font-black text-slate-900 tracking-tighter leading-tight">
              Project Board
            </h1>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white/70 border border-white/60 px-2 py-0.5 rounded-md">
              <FiLayout size={10} />
              Kanban
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Projects grouped by status — scan, prioritize, and stay in sync.
          </p>
        </div>

        {/* Stat chips */}
        <div className="flex flex-wrap items-center gap-2">
          <StatTile
            label="Total"
            value={stats.total}
            tint="text-primary"
            bg="bg-primary-soft"
          />
          <StatTile
            label="Active"
            value={stats.active}
            tint="text-emerald-600"
            bg="bg-emerald-50"
          />
          <StatTile
            label="Pending"
            value={stats.pending}
            tint="text-amber-600"
            bg="bg-amber-50"
          />
        </div>
      </div>

      {/* ─── Toolbar ─── */}
      <div className="backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-sm p-3 mb-5 flex flex-col md:flex-row items-stretch md:items-center gap-2">
        <div className="relative flex-1">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            size={15}
          />
          <input
            type="text"
            placeholder="Search project or team lead..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-9 bg-white/80 border border-white/60 rounded-lg text-sm text-slate-800
                       placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
                       focus:ring-2 focus:ring-primary-ring transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center
                         text-slate-400 hover:text-primary hover:bg-primary-soft transition-colors"
              title="Clear search"
            >
              <FiX size={12} />
            </button>
          )}
        </div>

        <button
          onClick={fetchProjects}
          disabled={loading}
          className="flex items-center justify-center gap-1.5 h-10 px-4 bg-white border border-slate-200 rounded-lg
                     text-slate-700 text-[12px] font-bold hover:border-primary hover:text-primary
                     disabled:opacity-50 transition-colors flex-shrink-0"
        >
          <FiRefreshCw size={12} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* ─── Board ─── */}
      {loading ? (
        <div className="backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-sm py-20 flex flex-col items-center justify-center">
          <div className="w-8 h-8 border-[3px] border-slate-200 border-t-primary rounded-full animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-500">Loading projects...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-sm py-20 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-4">
            <FiInbox size={26} className="text-slate-400" />
          </div>
          <h3 className="text-slate-800 font-bold text-base mb-1">
            {search ? "No matching projects" : "No projects yet"}
          </h3>
          <p className="text-slate-500 text-sm max-w-sm">
            {search
              ? "Try a different search term."
              : "You'll see projects here once you're assigned to one."}
          </p>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
          {COLUMNS.map((col) => (
            <Column
              key={col.id}
              column={col}
              projects={grouped[col.id] || []}
              primaryHex={primaryHex}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectList;