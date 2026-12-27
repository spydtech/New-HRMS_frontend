// import React from "react";
// // import teamImage from '../assets/image1.png'; // Replace with your actual team image path
// import teamImage from "../../../assets/project/projectGrid/profile.jpg";
// const EmployeeActivities = () => {
//   const activities = [
//     {
//       time: "Just Now",
//       title: "Add New Task",
//       description:
//         "Web by far While that's mock-ups and this is politics Lorem card.",
//       team: true,
//       teamMembers: 4,
//       dotColor: "bg-green-500",
//     },
//     {
//       time: "6 mins ago",
//       title: "Lucid Admin Code Upload on Github",
//       description:
//         "web by far While that's mock-ups and this is politics, are they really so different? I think the only card she has is the Lorem card.",
//       by: "By : Venu",
//       team: false,
//       dotColor: "bg-yellow-500",
//     },
//     {
//       time: "15 mins ago",
//       title: "Assigning a project team",
//       description:
//         "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
//       by: "Team Leader : kumar",
//       team: true,
//       teamMembers: 4,
//       dotColor: "bg-orange-500",
//     },
//     {
//       dotColor: "bg-red-500",
//     },
//   ];

//   return (
//     <div className="p-4 mt-4 w-full min-h-screen">
//       <h2 className="text-[#2A546D] font-medium lg:text-lg text-sm mb-4">
//         Employee / Activities
//       </h2>
//       <div className="relative">
//         <div className="absolute left-5 top-1 h-full  border-l-2 border-zinc-300"></div>
//         {activities.map((activity, index) => (
//           <div className="flex items-start  mb-8 ml-8" key={index}>
//             <div
//               className={`w-3 h-3 ${activity.dotColor} rounded-full z-10 mt-1.5 pl-[9px] -ml-[17px] `}
//             ></div>
//             <div className=" grid ml-2 gap-2 text-[#2A546D]">
//               <p className="">{activity.time}</p>
//               <p className="font-bold">{activity.title}</p>
//               {activity.by && <p>{activity.by}</p>}
//               <p className="text-black">{activity.description}</p>
//               {activity.team && (
//                 <div className="flex   items-center mt-2">
//                   <span className="text-black mr-3">Team :</span>
//                   {[...Array(activity.teamMembers)].map((_, i) => (
//                     <img
//                       key={i}
//                       src={teamImage}
//                       alt="team-member"
//                       className="w-6 h-6 rounded-full ml-3 bg-slate-300"
//                     />
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default EmployeeActivities;





// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import relativeTime from "dayjs/plugin/relativeTime";
// import {
//   MdOutlineCameraAlt,
//   MdOutlineFileDownload,
// } from "react-icons/md";
// import { activitiesAPI } from "../../../services/api";

// dayjs.extend(relativeTime);

// const AVATAR =
//   "https://ui-avatars.com/api/?background=0098F1&color=fff&name=";

// const dotColorFor = (type) => {
//   switch ((type || "").toLowerCase()) {
//     case "message":
//       return "bg-green-500";
//     case "task":
//       return "bg-yellow-500";
//     case "assign":
//       return "bg-orange-500";
//     case "status":
//       return "bg-red-500";
//     case "comment":
//       return "bg-blue-500";
//     default:
//       return "bg-green-500";
//   }
// };

// const EmployeeActivities = () => {
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [limit, setLimit] = useState(50);

//   const loadActivities = async () => {
//     setLoading(true);
//     try {
//       const res = await activitiesAPI.listAll(limit);
//       setActivities(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Load activities failed:", err);
//       toast.error(
//         err?.response?.data?.detail || "Failed to load activities"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadActivities();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [limit]);

//   return (
//     <div className="p-4 mt-4 w-full min-h-screen">
//       <h2 className="text-[#2A546D] font-medium lg:text-lg text-sm mb-4">
//         Employee / Activities
//       </h2>

//       {loading && (
//         <div className="text-center text-gray-500 py-10">Loading...</div>
//       )}

//       {!loading && activities.length === 0 && (
//         <div className="text-center text-gray-500 py-10">
//           No activities yet. Post one from a project detail page.
//         </div>
//       )}

//       {!loading && activities.length > 0 && (
//         <div className="relative">
//           <div className="absolute left-5 top-1 h-full border-l-2 border-zinc-300"></div>

//           {activities.map((activity) => {
//             const author = activity.user || {};
//             const authorName = author.name || "Unknown";
//             const authorImg =
//               author.profileImage ||
//               `${AVATAR}${encodeURIComponent(authorName)}`;
//             const project = activity.project || null;
//             const teamMembers = project?.teamMembers || [];
//             const dotClass = dotColorFor(activity.activityType);

//             return (
//               <div
//                 className="flex items-start mb-8 ml-8"
//                 key={activity.id}
//               >
//                 <div
//                   className={`w-3 h-3 ${dotClass} rounded-full z-10 mt-1.5 -ml-[17px] flex-shrink-0`}
//                 ></div>

//                 <div className="grid ml-2 gap-2 text-[#2A546D] flex-1">
//                   {/* Time */}
//                   <p className="text-xs text-gray-500">
//                     {dayjs(activity.createdAt).fromNow()}
//                     {" · "}
//                     {dayjs(activity.createdAt).format("DD MMM YYYY, HH:mm")}
//                   </p>

//                   {/* Author row */}
//                   <div className="flex items-center gap-2">
//                     <img
//                       src={authorImg}
//                       alt={authorName}
//                       className="w-8 h-8 rounded-full object-cover border-2 border-[#0098F1]"
//                     />
//                     <div>
//                       <p className="font-bold text-sm sm:text-base text-[#2A546D]">
//                         {authorName}
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {author.designation || author.email || "Employee"}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Activity content */}
//                   <p className="text-black text-sm sm:text-base mt-1">
//                     {activity.content}
//                   </p>

//                   {/* Project badge */}
//                   {project && (
//                     <div className="flex items-center gap-2 mt-1 flex-wrap">
//                       <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#0098F1]/10 text-[#0098F1]">
//                         Project: {project.name}
//                       </span>
//                       {project.status && (
//                         <span
//                           className={`text-xs font-semibold px-2 py-0.5 rounded ${
//                             project.status === "Active"
//                               ? "bg-green-100 text-green-700"
//                               : project.status === "Closed"
//                               ? "bg-red-100 text-red-700"
//                               : project.status === "Pending"
//                               ? "bg-orange-100 text-orange-700"
//                               : "bg-blue-100 text-blue-700"
//                           }`}
//                         >
//                           {project.status}
//                         </span>
//                       )}
//                       {project.teamName && (
//                         <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-100 text-purple-700">
//                           Team: {project.teamName}
//                         </span>
//                       )}
//                     </div>
//                   )}

//                   {/* Project team members who are involved */}
//                   {teamMembers.length > 0 && (
//                     <div className="flex items-center gap-2 mt-2 flex-wrap">
//                       <span className="text-xs font-semibold text-[#2A546D]">
//                         Team Members ({teamMembers.length}):
//                       </span>
//                       <div className="flex items-center">
//                         {teamMembers.slice(0, 6).map((m, idx) => {
//                           const mName = m.name || "Unknown";
//                           const mImg =
//                             m.profileImage ||
//                             `${AVATAR}${encodeURIComponent(mName)}`;
//                           return (
//                             <img
//                               key={m.id ?? idx}
//                               src={mImg}
//                               alt={mName}
//                               title={`${mName}${
//                                 m.designation ? " — " + m.designation : ""
//                               }`}
//                               className="w-6 h-6 rounded-full border-2 border-white object-cover -ml-2 first:ml-0"
//                             />
//                           );
//                         })}
//                         {teamMembers.length > 6 && (
//                           <span className="ml-2 text-xs font-semibold text-[#0098F1]">
//                             +{teamMembers.length - 6}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   )}

//                   {/* Attachments */}
//                   {activity.attachments?.length > 0 && (
//                     <div className="flex flex-col gap-1 mt-1">
//                       {activity.attachments.map((att, i) => (
//                         <div
//                           key={i}
//                           className="flex items-center gap-2 text-sm text-[#0098F1]"
//                         >
//                           {att.kind === "image" ? (
//                             <MdOutlineCameraAlt className="w-4 h-4" />
//                           ) : (
//                             <MdOutlineFileDownload className="w-4 h-4" />
//                           )}
//                           <span>{att.name}</span>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Load more */}
//       {!loading && activities.length > 0 && activities.length >= limit && (
//         <div className="flex justify-center mt-6">
//           <button
//             onClick={() => setLimit((l) => Math.min(l + 50, 200))}
//             className="px-4 py-2 bg-[#0098F1] text-white rounded-md hover:bg-[#007cc4]"
//           >
//             Load more
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeActivities;




// import React, { useEffect, useState, useRef } from "react";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import relativeTime from "dayjs/plugin/relativeTime";
// import { FiPlus, FiLink } from "react-icons/fi";
// import {
//   MdOutlineCameraAlt,
//   MdOutlineFileDownload,
//   MdOutlineCancel,
// } from "react-icons/md";
// import { activitiesAPI } from "../../../services/api";

// dayjs.extend(relativeTime);

// const AVATAR =
//   "https://ui-avatars.com/api/?background=0098F1&color=fff&name=";

// const dotColorFor = (type) => {
//   switch ((type || "").toLowerCase()) {
//     case "message":
//       return "bg-green-500";
//     case "task":
//       return "bg-yellow-500";
//     case "assign":
//       return "bg-orange-500";
//     case "status":
//       return "bg-red-500";
//     case "comment":
//       return "bg-blue-500";
//     default:
//       return "bg-green-500";
//   }
// };

// const EMPTY_POST = {
//   projectId: "",
//   content: "",
//   activityType: "message",
//   progress: 0,
// };

// const EmployeeActivities = () => {
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [limit, setLimit] = useState(50);

//   // Add-activity modal
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [myProjects, setMyProjects] = useState([]);
//   const [loadingProjects, setLoadingProjects] = useState(false);
//   const [postForm, setPostForm] = useState(EMPTY_POST);
//   const [alsoUpdateProgress, setAlsoUpdateProgress] = useState(false);
//   const [posting, setPosting] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [uploadedImages, setUploadedImages] = useState([]);

//   const fileInputRef = useRef(null);
//   const imageInputRef = useRef(null);

//   // ---------------------------------------------------------------
//   // Load feed
//   // ---------------------------------------------------------------
//   const loadActivities = async () => {
//     setLoading(true);
//     try {
//       const res = await activitiesAPI.listAll(limit);
//       setActivities(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Load activities failed:", err);
//       toast.error(err?.response?.data?.detail || "Failed to load activities");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadActivities();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [limit]);

//   // ---------------------------------------------------------------
//   // Modal open/close
//   // ---------------------------------------------------------------
//   const openModal = async () => {
//     setPostForm(EMPTY_POST);
//     setUploadedFiles([]);
//     setUploadedImages([]);
//     setAlsoUpdateProgress(false);
//     setIsModalOpen(true);

//     setLoadingProjects(true);
//     try {
//       const res = await activitiesAPI.myProjects();
//       setMyProjects(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Load my projects failed:", err);
//       toast.error(
//         err?.response?.data?.detail || "Failed to load your projects"
//       );
//       setMyProjects([]);
//     } finally {
//       setLoadingProjects(false);
//     }
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setPostForm(EMPTY_POST);
//     setUploadedFiles([]);
//     setUploadedImages([]);
//     setAlsoUpdateProgress(false);
//   };

//   // ---------------------------------------------------------------
//   // Attachments
//   // ---------------------------------------------------------------
//   const handleFileUpload = (e) => {
//     setUploadedFiles((prev) => [...prev, ...Array.from(e.target.files)]);
//   };
//   const handleImageUpload = (e) => {
//     const imgs = Array.from(e.target.files).filter((f) =>
//       f.type.startsWith("image/")
//     );
//     setUploadedImages((prev) => [...prev, ...imgs]);
//   };
//   const removeFile = (i) =>
//     setUploadedFiles((prev) => prev.filter((_, idx) => idx !== i));
//   const removeImage = (i) =>
//     setUploadedImages((prev) => prev.filter((_, idx) => idx !== i));

//   // ---------------------------------------------------------------
//   // Submit
//   // ---------------------------------------------------------------
//   const handlePost = async () => {
//     if (!postForm.projectId) {
//       toast.error("Please select a project");
//       return;
//     }
//     if (!postForm.content.trim()) {
//       toast.error("Please type a message first");
//       return;
//     }

//     const attachments = [
//       ...uploadedImages.map((f) => ({
//         name: f.name,
//         size: f.size,
//         type: f.type,
//         kind: "image",
//       })),
//       ...uploadedFiles.map((f) => ({
//         name: f.name,
//         size: f.size,
//         type: f.type,
//         kind: "file",
//       })),
//     ];

//     const payload = {
//       content: postForm.content.trim(),
//       activityType: postForm.activityType || "message",
//       attachments,
//     };
//     if (alsoUpdateProgress) {
//       payload.progress = Number(postForm.progress) || 0;
//     }

//     setPosting(true);
//     try {
//       await activitiesAPI.postForProject(postForm.projectId, payload);
//       toast.success(
//         alsoUpdateProgress
//           ? `Activity posted · progress set to ${payload.progress}%`
//           : "Activity posted"
//       );
//       closeModal();
//       await loadActivities();
//     } catch (err) {
//       console.error("Post activity failed:", err);
//       toast.error(err?.response?.data?.detail || "Failed to post activity");
//     } finally {
//       setPosting(false);
//     }
//   };

//   // ---------------------------------------------------------------
//   // Render
//   // ---------------------------------------------------------------
//   return (
//     <div className="p-4 mt-4 w-full min-h-screen">
//       <div className="flex justify-between items-center mb-4 gap-3 flex-wrap">
//         <h2 className="text-[#2A546D] font-medium lg:text-lg text-sm">
//           Employee / Activities
//         </h2>
//         <button
//           onClick={openModal}
//           className="flex items-center gap-2 bg-[#0098F1] text-white px-4 py-2 rounded-md hover:bg-[#007cc4] shadow"
//         >
//           <FiPlus className="text-lg" />
//           Add Activity
//         </button>
//       </div>

//       {loading && (
//         <div className="text-center text-gray-500 py-10">Loading...</div>
//       )}

//       {!loading && activities.length === 0 && (
//         <div className="text-center text-gray-500 py-10">
//           No activities yet. Click <b>Add Activity</b> to post your first
//           update.
//         </div>
//       )}

//       {!loading && activities.length > 0 && (
//         <div className="relative">
//           <div className="absolute left-5 top-1 h-full border-l-2 border-zinc-300"></div>

//           {activities.map((activity) => {
//             const author = activity.user || {};
//             const authorName = author.name || "Unknown";
//             const authorImg =
//               author.profileImage ||
//               `${AVATAR}${encodeURIComponent(authorName)}`;
//             const project = activity.project || null;
//             const teamMembers = project?.teamMembers || [];
//             const dotClass = dotColorFor(activity.activityType);

//             return (
//               <div className="flex items-start mb-8 ml-8" key={activity.id}>
//                 <div
//                   className={`w-3 h-3 ${dotClass} rounded-full z-10 mt-1.5 -ml-[17px] flex-shrink-0`}
//                 ></div>

//                 <div className="grid ml-2 gap-2 text-[#2A546D] flex-1">
//                   <p className="text-xs text-gray-500">
//                     {dayjs(activity.createdAt).fromNow()}
//                     {" · "}
//                     {dayjs(activity.createdAt).format("DD MMM YYYY, HH:mm")}
//                   </p>

//                   <div className="flex items-center gap-2">
//                     <img
//                       src={authorImg}
//                       alt={authorName}
//                       className="w-8 h-8 rounded-full object-cover border-2 border-[#0098F1]"
//                     />
//                     <div>
//                       <p className="font-bold text-sm sm:text-base text-[#2A546D]">
//                         {authorName}
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {author.designation || author.email || "Employee"}
//                       </p>
//                     </div>
//                   </div>

//                   <p className="text-black text-sm sm:text-base mt-1">
//                     {activity.content}
//                   </p>

//                   {project && (
//                     <div className="flex items-center gap-2 mt-1 flex-wrap">
//                       <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#0098F1]/10 text-[#0098F1]">
//                         Project: {project.name}
//                       </span>
//                       {project.status && (
//                         <span
//                           className={`text-xs font-semibold px-2 py-0.5 rounded ${
//                             project.status === "Active"
//                               ? "bg-green-100 text-green-700"
//                               : project.status === "Closed"
//                               ? "bg-red-100 text-red-700"
//                               : project.status === "Pending"
//                               ? "bg-orange-100 text-orange-700"
//                               : "bg-blue-100 text-blue-700"
//                           }`}
//                         >
//                           {project.status}
//                         </span>
//                       )}
//                       {project.progress !== undefined && (
//                         <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#0098F1] text-white">
//                           {project.progress}%
//                         </span>
//                       )}
//                       {project.teamName && (
//                         <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-100 text-purple-700">
//                           Team: {project.teamName}
//                         </span>
//                       )}
//                     </div>
//                   )}

//                   {teamMembers.length > 0 && (
//                     <div className="flex items-center gap-2 mt-2 flex-wrap">
//                       <span className="text-xs font-semibold text-[#2A546D]">
//                         Team Members ({teamMembers.length}):
//                       </span>
//                       <div className="flex items-center">
//                         {teamMembers.slice(0, 6).map((m, idx) => {
//                           const mName = m.name || "Unknown";
//                           const mImg =
//                             m.profileImage ||
//                             `${AVATAR}${encodeURIComponent(mName)}`;
//                           return (
//                             <img
//                               key={m.id ?? idx}
//                               src={mImg}
//                               alt={mName}
//                               title={`${mName}${
//                                 m.designation ? " — " + m.designation : ""
//                               }`}
//                               className="w-6 h-6 rounded-full border-2 border-white object-cover -ml-2 first:ml-0"
//                             />
//                           );
//                         })}
//                         {teamMembers.length > 6 && (
//                           <span className="ml-2 text-xs font-semibold text-[#0098F1]">
//                             +{teamMembers.length - 6}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   )}

//                   {activity.attachments?.length > 0 && (
//                     <div className="flex flex-col gap-1 mt-1">
//                       {activity.attachments.map((att, i) => (
//                         <div
//                           key={i}
//                           className="flex items-center gap-2 text-sm text-[#0098F1]"
//                         >
//                           {att.kind === "image" ? (
//                             <MdOutlineCameraAlt className="w-4 h-4" />
//                           ) : (
//                             <MdOutlineFileDownload className="w-4 h-4" />
//                           )}
//                           <span>{att.name}</span>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {!loading && activities.length > 0 && activities.length >= limit && (
//         <div className="flex justify-center mt-6">
//           <button
//             onClick={() => setLimit((l) => Math.min(l + 50, 200))}
//             className="px-4 py-2 bg-[#0098F1] text-white rounded-md hover:bg-[#007cc4]"
//           >
//             Load more
//           </button>
//         </div>
//       )}

//       {/* ============== Add Activity Modal ============== */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
//             <h3 className="text-xl font-bold text-[#0098F1] mb-4">
//               Post Project Update
//             </h3>

//             <div className="mb-3">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Project *
//               </label>
//               <select
//                 value={postForm.projectId}
//                 onChange={(e) =>
//                   setPostForm((p) => ({ ...p, projectId: e.target.value }))
//                 }
//                 disabled={loadingProjects}
//                 className="border border-[#0098F1] rounded-lg w-full p-2 focus:outline-none"
//               >
//                 <option value="">
//                   {loadingProjects
//                     ? "Loading your projects..."
//                     : myProjects.length === 0
//                     ? "You are not assigned to any project"
//                     : "— Select a project —"}
//                 </option>
//                 {myProjects.map((p) => (
//                   <option key={p.id} value={p.id}>
//                     {p.name} ({p.status})
//                   </option>
//                 ))}
//               </select>
//               {!loadingProjects && myProjects.length === 0 && (
//                 <p className="text-xs text-orange-600 mt-1">
//                   You must be a team lead or a team member on a project to
//                   post updates.
//                 </p>
//               )}
//             </div>

//             <div className="mb-3">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Message *
//               </label>
//               <textarea
//                 className="border border-[#0098F1] rounded-lg w-full p-3 focus:outline-none"
//                 placeholder="What's the latest on this project?"
//                 rows="4"
//                 value={postForm.content}
//                 onChange={(e) =>
//                   setPostForm((p) => ({ ...p, content: e.target.value }))
//                 }
//               ></textarea>
//             </div>

//             <div className="flex flex-row gap-2 mb-3">
//               <div
//                 className="flex justify-center items-center text-2xl text-white w-[45px] rounded-md h-[35px] bg-[#0098F1] cursor-pointer"
//                 onClick={() => imageInputRef.current?.click()}
//                 title="Attach image"
//               >
//                 <MdOutlineCameraAlt />
//                 <input
//                   type="file"
//                   className="hidden"
//                   ref={imageInputRef}
//                   onChange={handleImageUpload}
//                   multiple
//                   accept="image/*"
//                 />
//               </div>
//               <div
//                 className="flex justify-center items-center text-2xl text-white w-[45px] rounded-md h-[35px] bg-[#0098F1] cursor-pointer"
//                 onClick={() => fileInputRef.current?.click()}
//                 title="Attach file"
//               >
//                 <FiLink />
//                 <input
//                   type="file"
//                   className="hidden"
//                   ref={fileInputRef}
//                   onChange={handleFileUpload}
//                   multiple
//                 />
//               </div>
//             </div>

//             {uploadedImages.length > 0 && (
//               <div className="mb-3">
//                 {uploadedImages.map((img, i) => (
//                   <div key={i} className="flex items-center gap-2 mb-1">
//                     <MdOutlineCameraAlt className="w-4 h-4 text-[#0098F1]" />
//                     <span className="text-sm text-[#0098F1]">{img.name}</span>
//                     <button
//                       className="text-red-500"
//                       onClick={() => removeImage(i)}
//                     >
//                       <MdOutlineCancel className="w-4 h-4" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//             {uploadedFiles.length > 0 && (
//               <div className="mb-3">
//                 {uploadedFiles.map((f, i) => (
//                   <div key={i} className="flex items-center gap-2 mb-1">
//                     <MdOutlineFileDownload className="w-4 h-4 text-[#0098F1]" />
//                     <span className="text-sm text-[#0098F1]">{f.name}</span>
//                     <button
//                       className="text-red-500"
//                       onClick={() => removeFile(i)}
//                     >
//                       <MdOutlineCancel className="w-4 h-4" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}

//             <div className="border-t pt-3 mt-3">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={alsoUpdateProgress}
//                   onChange={(e) => setAlsoUpdateProgress(e.target.checked)}
//                 />
//                 <span className="text-sm font-medium text-gray-700">
//                   Also update project progress
//                 </span>
//               </label>

//               {alsoUpdateProgress && (
//                 <div className="mt-3">
//                   <div className="flex justify-between mb-1">
//                     <span className="text-sm text-gray-600">Progress</span>
//                     <span className="text-sm font-bold text-[#0098F1]">
//                       {postForm.progress}%
//                     </span>
//                   </div>
//                   <input
//                     type="range"
//                     min="0"
//                     max="100"
//                     step="5"
//                     value={postForm.progress}
//                     onChange={(e) =>
//                       setPostForm((p) => ({
//                         ...p,
//                         progress: Number(e.target.value),
//                       }))
//                     }
//                     className="w-full accent-[#0098F1]"
//                   />
//                   <div className="mt-2 flex gap-2 flex-wrap">
//                     {[0, 25, 50, 75, 100].map((p) => (
//                       <button
//                         key={p}
//                         type="button"
//                         onClick={() =>
//                           setPostForm((prev) => ({ ...prev, progress: p }))
//                         }
//                         className={`px-3 py-1 text-xs rounded border ${
//                           postForm.progress === p
//                             ? "bg-[#0098F1] text-white border-[#0098F1]"
//                             : "bg-white text-[#0098F1] border-[#0098F1]"
//                         }`}
//                       >
//                         {p}%
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="flex justify-end gap-3 mt-6">
//               <button
//                 onClick={closeModal}
//                 className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handlePost}
//                 disabled={posting || !postForm.projectId}
//                 className={`px-4 py-2 text-white rounded-md ${
//                   posting || !postForm.projectId
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-[#0098F1] hover:bg-[#007cc4]"
//                 }`}
//               >
//                 {posting ? "Posting..." : "Post"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeActivities;




// import React, { useEffect, useState, useRef, useMemo } from "react";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import relativeTime from "dayjs/plugin/relativeTime";
// import {
//   FiPlus, FiLink, FiFilter, FiX, FiCheck,
//   FiActivity, FiMessageCircle, FiCheckSquare, FiUserPlus,
//   FiFlag, FiImage, FiFile, FiChevronDown, FiUsers,
// } from "react-icons/fi";
// import {
//   MdOutlineCameraAlt,
//   MdOutlineFileDownload,
//   MdOutlineCancel,
// } from "react-icons/md";
// import { activitiesAPI } from "../../../services/api";
// import { useTheme } from "../../../context/ThemeContext";

// dayjs.extend(relativeTime);

// // ─── activity-type meta (icon + color, semantic — theme-independent) ──
// const TYPE_META = {
//   message: {
//     label: "Message",
//     icon: FiMessageCircle,
//     bg: "bg-emerald-50",
//     text: "text-emerald-600",
//     border: "border-emerald-200",
//     dot: "bg-emerald-500",
//     ring: "ring-emerald-100",
//   },
//   task: {
//     label: "Task",
//     icon: FiCheckSquare,
//     bg: "bg-amber-50",
//     text: "text-amber-600",
//     border: "border-amber-200",
//     dot: "bg-amber-500",
//     ring: "ring-amber-100",
//   },
//   assign: {
//     label: "Assign",
//     icon: FiUserPlus,
//     bg: "bg-orange-50",
//     text: "text-orange-600",
//     border: "border-orange-200",
//     dot: "bg-orange-500",
//     ring: "ring-orange-100",
//   },
//   status: {
//     label: "Status",
//     icon: FiFlag,
//     bg: "bg-rose-50",
//     text: "text-rose-600",
//     border: "border-rose-200",
//     dot: "bg-rose-500",
//     ring: "ring-rose-100",
//   },
//   comment: {
//     label: "Comment",
//     icon: FiMessageCircle,
//     bg: "bg-blue-50",
//     text: "text-blue-600",
//     border: "border-blue-200",
//     dot: "bg-blue-500",
//     ring: "ring-blue-100",
//   },
// };

// const typeMeta = (type) => {
//   const key = (type || "message").toLowerCase();
//   return TYPE_META[key] || TYPE_META.message;
// };

// // ─── project status pill ────────────────────────────────────────
// const PROJECT_STATUS_STYLES = {
//   Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
//   Closed: "bg-rose-50 text-rose-700 border-rose-200",
//   Pending: "bg-amber-50 text-amber-700 border-amber-200",
//   InActive: "bg-slate-100 text-slate-600 border-slate-200",
// };

// const EMPTY_POST = {
//   projectId: "",
//   content: "",
//   activityType: "message",
//   progress: 0,
// };

// const cardShadow =
//   "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

// const EmployeeActivities = () => {
//   const { themes, theme } = useTheme();
//   const primaryHex = themes[theme]?.primary || "#0098F1";

//   const avatarFor = (name, image) => {
//     if (image) return image;
//     const hex = (primaryHex || "#0098F1").replace("#", "");
//     return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
//       name || "?"
//     )}`;
//   };

//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [limit, setLimit] = useState(50);
//   const [typeFilter, setTypeFilter] = useState("all");

//   // Add-activity modal
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [myProjects, setMyProjects] = useState([]);
//   const [loadingProjects, setLoadingProjects] = useState(false);
//   const [postForm, setPostForm] = useState(EMPTY_POST);
//   const [alsoUpdateProgress, setAlsoUpdateProgress] = useState(false);
//   const [posting, setPosting] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [uploadedImages, setUploadedImages] = useState([]);

//   const fileInputRef = useRef(null);
//   const imageInputRef = useRef(null);

//   // ─── Load feed ─────────────────────────────────────────────────
//   const loadActivities = async () => {
//     setLoading(true);
//     try {
//       const res = await activitiesAPI.listAll(limit);
//       setActivities(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Load activities failed:", err);
//       toast.error(err?.response?.data?.detail || "Failed to load activities");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadActivities();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [limit]);

//   // ─── Modal ─────────────────────────────────────────────────────
//   const openModal = async () => {
//     setPostForm(EMPTY_POST);
//     setUploadedFiles([]);
//     setUploadedImages([]);
//     setAlsoUpdateProgress(false);
//     setIsModalOpen(true);

//     setLoadingProjects(true);
//     try {
//       const res = await activitiesAPI.myProjects();
//       setMyProjects(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("Load my projects failed:", err);
//       toast.error(
//         err?.response?.data?.detail || "Failed to load your projects"
//       );
//       setMyProjects([]);
//     } finally {
//       setLoadingProjects(false);
//     }
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setPostForm(EMPTY_POST);
//     setUploadedFiles([]);
//     setUploadedImages([]);
//     setAlsoUpdateProgress(false);
//   };

//   // ─── Attachments ──────────────────────────────────────────────
//   const handleFileUpload = (e) => {
//     setUploadedFiles((prev) => [...prev, ...Array.from(e.target.files)]);
//   };
//   const handleImageUpload = (e) => {
//     const imgs = Array.from(e.target.files).filter((f) =>
//       f.type.startsWith("image/")
//     );
//     setUploadedImages((prev) => [...prev, ...imgs]);
//   };
//   const removeFile = (i) =>
//     setUploadedFiles((prev) => prev.filter((_, idx) => idx !== i));
//   const removeImage = (i) =>
//     setUploadedImages((prev) => prev.filter((_, idx) => idx !== i));

//   // ─── Submit ────────────────────────────────────────────────────
//   const handlePost = async () => {
//     if (!postForm.projectId) {
//       toast.error("Please select a project");
//       return;
//     }
//     if (!postForm.content.trim()) {
//       toast.error("Please type a message first");
//       return;
//     }

//     const attachments = [
//       ...uploadedImages.map((f) => ({
//         name: f.name,
//         size: f.size,
//         type: f.type,
//         kind: "image",
//       })),
//       ...uploadedFiles.map((f) => ({
//         name: f.name,
//         size: f.size,
//         type: f.type,
//         kind: "file",
//       })),
//     ];

//     const payload = {
//       content: postForm.content.trim(),
//       activityType: postForm.activityType || "message",
//       attachments,
//     };
//     if (alsoUpdateProgress) {
//       payload.progress = Number(postForm.progress) || 0;
//     }

//     setPosting(true);
//     try {
//       await activitiesAPI.postForProject(postForm.projectId, payload);
//       toast.success(
//         alsoUpdateProgress
//           ? `Activity posted · progress set to ${payload.progress}%`
//           : "Activity posted"
//       );
//       closeModal();
//       await loadActivities();
//     } catch (err) {
//       console.error("Post activity failed:", err);
//       toast.error(err?.response?.data?.detail || "Failed to post activity");
//     } finally {
//       setPosting(false);
//     }
//   };

//   // ─── Filter chips with counts ──────────────────────────────────
//   const typeCounts = useMemo(() => {
//     const c = { all: activities.length };
//     Object.keys(TYPE_META).forEach((k) => (c[k] = 0));
//     activities.forEach((a) => {
//       const k = (a.activityType || "message").toLowerCase();
//       if (c[k] !== undefined) c[k]++;
//     });
//     return c;
//   }, [activities]);

//   const filteredActivities = useMemo(() => {
//     if (typeFilter === "all") return activities;
//     return activities.filter(
//       (a) => (a.activityType || "message").toLowerCase() === typeFilter
//     );
//   }, [activities, typeFilter]);

//   const filterChips = [
//     { id: "all", label: "All", icon: FiActivity },
//     ...Object.keys(TYPE_META).map((k) => ({
//       id: k,
//       label: TYPE_META[k].label,
//       icon: TYPE_META[k].icon,
//     })),
//   ];

//   // ═════════════════════════════════════════════════════════════
//   // Render
//   // ═════════════════════════════════════════════════════════════
//   return (
//     <div className="p-4 mt-4 min-h-screen pb-10 relative">

//       {/* Ambient glow */}
//       <div
//         className="pointer-events-none absolute top-0 left-0 right-0 h-[400px] -z-10"
//         style={{
//           background: `radial-gradient(ellipse 800px 300px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%),
//                        radial-gradient(ellipse 700px 260px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.05), transparent 70%)`,
//         }}
//       />

//       {/* ─── Page Header ─── */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
//         <div>
//           <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
//             Employee · Activities
//           </p>
//           <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
//             Team Feed
//           </h1>
//           <p className="text-sm text-slate-500 mt-1">
//             {activities.length} {activities.length === 1 ? "activity" : "activities"} in your feed
//           </p>
//         </div>

//         <button
//           onClick={openModal}
//           className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground
//                      font-bold text-[13px] shadow-lg shadow-primary/30
//                      hover:bg-primary-hover active:scale-[0.97]
//                      transition-all duration-200"
//         >
//           <FiPlus size={16} />
//           Add Activity
//         </button>
//       </div>

//       {/* ─── Filter chips ─── */}
//       <div className="flex flex-wrap items-center gap-2 mb-6">
//         {filterChips.map((chip) => {
//           const Icon = chip.icon;
//           const count = typeCounts[chip.id] || 0;
//           const isActive = typeFilter === chip.id;
//           const meta = chip.id !== "all" ? TYPE_META[chip.id] : null;
//           return (
//             <button
//               key={chip.id}
//               onClick={() => setTypeFilter(chip.id)}
//               className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-xl text-[12px] font-bold transition-all duration-200 ${
//                 isActive
//                   ? meta
//                     ? `${meta.bg} ${meta.text} border ${meta.border} shadow-sm`
//                     : "bg-slate-900 text-white shadow-md shadow-slate-900/20"
//                   : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
//               }`}
//             >
//               <Icon size={12} />
//               {chip.label}
//               {count > 0 && (
//                 <span
//                   className={`text-[9px] font-black rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center ${
//                     isActive
//                       ? meta
//                         ? "bg-white/80"
//                         : "bg-white/20"
//                       : "bg-slate-100 text-slate-600"
//                   }`}
//                 >
//                   {count}
//                 </span>
//               )}
//             </button>
//           );
//         })}
//       </div>

//       {/* ─── Feed ─── */}
//       {loading ? (
//         <div className="space-y-4">
//           {[1, 2, 3].map((i) => (
//             <div
//               key={i}
//               className={`bg-white rounded-2xl border border-slate-200/80 p-5 ${cardShadow} animate-pulse`}
//             >
//               <div className="flex items-start gap-4">
//                 <div className="w-11 h-11 rounded-full bg-slate-200/70 flex-shrink-0" />
//                 <div className="flex-1 space-y-2">
//                   <div className="h-4 bg-slate-200/70 rounded w-1/3" />
//                   <div className="h-3 bg-slate-200/50 rounded w-1/4" />
//                   <div className="h-3 bg-slate-200/50 rounded w-3/4 mt-3" />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : filteredActivities.length === 0 ? (
//         <div className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} py-20 px-6 text-center`}>
//           <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
//             <FiActivity className="text-slate-400" size={26} />
//           </div>
//           <h3 className="text-slate-800 font-bold text-base mb-1">
//             {typeFilter === "all" ? "No activities yet" : `No ${TYPE_META[typeFilter]?.label || ""} activities`}
//           </h3>
//           <p className="text-slate-500 text-sm max-w-md mx-auto">
//             {typeFilter === "all"
//               ? "Post your first update to get the team feed going."
//               : "Try a different filter or post a new update."}
//           </p>
//           {typeFilter === "all" && (
//             <button
//               onClick={openModal}
//               className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-[13px] font-bold shadow-sm shadow-primary/30 hover:bg-primary-hover transition-colors"
//             >
//               <FiPlus size={14} /> Add Activity
//             </button>
//           )}
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {filteredActivities.map((activity) => {
//             const author = activity.user || {};
//             const authorName = author.name || "Unknown";
//             const authorImg = avatarFor(
//               authorName,
//               author.profileImage
//             );
//             const project = activity.project || null;
//             const teamMembers = project?.teamMembers || [];
//             const meta = typeMeta(activity.activityType);
//             const TypeIcon = meta.icon;

//             return (
//               <div
//                 key={activity.id}
//                 className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow}
//                             p-5 hover:-translate-y-0.5 transition-transform duration-200`}
//               >
//                 {/* Top row — author + timestamp */}
//                 <div className="flex items-start gap-3 mb-3">
//                   <div className="relative flex-shrink-0">
//                     <img
//                       src={authorImg}
//                       alt={authorName}
//                       className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-md"
//                     />
//                     <div
//                       className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${meta.dot} ${meta.ring} ring-2 flex items-center justify-center shadow-sm`}
//                     >
//                       <TypeIcon size={10} className="text-white" />
//                     </div>
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <p className="font-bold text-slate-900 text-[14px] truncate">
//                         {authorName}
//                       </p>
//                       <span
//                         className={`inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.08em] px-2 py-0.5 rounded-md ${meta.bg} ${meta.text} border ${meta.border}`}
//                       >
//                         {meta.label}
//                       </span>
//                     </div>
//                     <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
//                       <p className="text-[11px] font-semibold text-slate-500 truncate">
//                         {author.designation || author.email || "Employee"}
//                       </p>
//                       <span className="text-slate-300">·</span>
//                       <p className="text-[11px] text-slate-400 font-medium">
//                         {dayjs(activity.createdAt).fromNow()}
//                       </p>
//                       <span className="text-slate-300">·</span>
//                       <p className="text-[11px] text-slate-400 font-medium tabular-nums">
//                         {dayjs(activity.createdAt).format("DD MMM YYYY, HH:mm")}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <p className="text-slate-800 text-[14px] leading-relaxed whitespace-pre-line mb-3">
//                   {activity.content}
//                 </p>

//                 {/* Project badges */}
//                 {project && (
//                   <div className="flex flex-wrap items-center gap-1.5 mb-3">
//                     <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-md bg-primary-soft text-primary border border-primary-border">
//                       <FiActivity size={10} /> {project.name}
//                     </span>
//                     {project.status && (
//                       <span
//                         className={`text-[11px] font-bold px-2 py-1 rounded-md border ${
//                           PROJECT_STATUS_STYLES[project.status] ||
//                           PROJECT_STATUS_STYLES.InActive
//                         }`}
//                       >
//                         {project.status}
//                       </span>
//                     )}
//                     {project.progress !== undefined && (
//                       <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 rounded-md bg-slate-900 text-white">
//                         <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
//                         {project.progress}% complete
//                       </span>
//                     )}
//                     {project.teamName && (
//                       <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-md bg-purple-50 text-purple-700 border border-purple-200">
//                         <FiUsers size={10} /> {project.teamName}
//                       </span>
//                     )}
//                   </div>
//                 )}

//                 {/* Progress bar if project has progress */}
//                 {project?.progress !== undefined && (
//                   <div className="mb-3">
//                     <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
//                       <div
//                         className="h-full rounded-full transition-all duration-500"
//                         style={{
//                           width: `${project.progress}%`,
//                           background:
//                             "linear-gradient(90deg, rgba(var(--primary-rgb), 1), rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85))",
//                         }}
//                       />
//                     </div>
//                   </div>
//                 )}

//                 {/* Team members */}
//                 {teamMembers.length > 0 && (
//                   <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
//                     <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                       Team ({teamMembers.length})
//                     </span>
//                     <div className="flex items-center -space-x-2">
//                       {teamMembers.slice(0, 6).map((m, idx) => {
//                         const mName = m.name || "Unknown";
//                         const mImg = avatarFor(mName, m.profileImage);
//                         return (
//                           <img
//                             key={m.id ?? idx}
//                             src={mImg}
//                             alt={mName}
//                             title={`${mName}${
//                               m.designation ? " — " + m.designation : ""
//                             }`}
//                             className="w-6 h-6 rounded-full border-2 border-white object-cover shadow-sm"
//                           />
//                         );
//                       })}
//                       {teamMembers.length > 6 && (
//                         <span className="ml-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-soft text-primary text-[10px] font-black border-2 border-white shadow-sm">
//                           +{teamMembers.length - 6}
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 )}

//                 {/* Attachments */}
//                 {activity.attachments?.length > 0 && (
//                   <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100">
//                     {activity.attachments.map((att, i) => (
//                       <div
//                         key={i}
//                         className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-50 text-slate-700 border border-slate-200"
//                       >
//                         {att.kind === "image" ? (
//                           <FiImage size={11} className="text-primary" />
//                         ) : (
//                           <FiFile size={11} className="text-primary" />
//                         )}
//                         <span className="truncate max-w-[140px]">{att.name}</span>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* ─── Load more ─── */}
//       {!loading &&
//         activities.length > 0 &&
//         activities.length >= limit &&
//         limit < 200 && (
//           <div className="flex justify-center mt-6">
//             <button
//               onClick={() => setLimit((l) => Math.min(l + 50, 200))}
//               className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200
//                          text-slate-700 text-[13px] font-bold shadow-sm hover:bg-slate-50
//                          hover:border-slate-300 active:scale-[0.97] transition-all"
//             >
//               Load more
//               <FiChevronDown size={14} />
//             </button>
//           </div>
//         )}

//       {/* ═══════════════════════════════════════════════════════
//           Add Activity Modal
//           ═══════════════════════════════════════════════════════ */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">

//             {/* Header */}
//             <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
//               <div>
//                 <h2 className="text-lg font-black text-slate-900 tracking-tight">
//                   Post Project Update
//                 </h2>
//                 <p className="text-[11px] text-slate-500 mt-0.5">
//                   Share your progress with the team
//                 </p>
//               </div>
//               <button
//                 onClick={closeModal}
//                 className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
//               >
//                 <FiX size={18} />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="p-6 overflow-y-auto space-y-4">

//               {/* Project select */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                   Project <span className="text-rose-500">*</span>
//                 </label>
//                 <select
//                   value={postForm.projectId}
//                   onChange={(e) =>
//                     setPostForm((p) => ({ ...p, projectId: e.target.value }))
//                   }
//                   disabled={loadingProjects}
//                   className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
//                              focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
//                              transition-all cursor-pointer"
//                 >
//                   <option value="">
//                     {loadingProjects
//                       ? "Loading your projects..."
//                       : myProjects.length === 0
//                       ? "You are not assigned to any project"
//                       : "— Select a project —"}
//                   </option>
//                   {myProjects.map((p) => (
//                     <option key={p.id} value={p.id}>
//                       {p.name} ({p.status})
//                     </option>
//                   ))}
//                 </select>
//                 {!loadingProjects && myProjects.length === 0 && (
//                   <p className="text-[11px] text-amber-600 mt-1.5 flex items-center gap-1">
//                     <FiActivity size={11} />
//                     You must be a team lead or member of a project to post updates.
//                   </p>
//                 )}
//               </div>

//               {/* Activity type selector */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                   Activity Type
//                 </label>
//                 <div className="grid grid-cols-5 gap-1.5">
//                   {Object.entries(TYPE_META).map(([key, meta]) => {
//                     const Icon = meta.icon;
//                     const isActive = (postForm.activityType || "message") === key;
//                     return (
//                       <button
//                         key={key}
//                         type="button"
//                         onClick={() =>
//                           setPostForm((p) => ({ ...p, activityType: key }))
//                         }
//                         className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl border transition-all ${
//                           isActive
//                             ? `${meta.bg} ${meta.text} ${meta.border} shadow-sm`
//                             : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
//                         }`}
//                       >
//                         <Icon size={14} />
//                         <span className="text-[9px] font-black uppercase tracking-wider">
//                           {meta.label}
//                         </span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               {/* Message */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                   Message <span className="text-rose-500">*</span>
//                 </label>
//                 <textarea
//                   className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800
//                              placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
//                              focus:ring-2 focus:ring-primary-ring transition-all resize-none"
//                   placeholder="What's the latest on this project?"
//                   rows={4}
//                   value={postForm.content}
//                   onChange={(e) =>
//                     setPostForm((p) => ({ ...p, content: e.target.value }))
//                   }
//                 />
//               </div>

//               {/* Attach buttons */}
//               <div className="flex gap-2">
//                 <button
//                   type="button"
//                   onClick={() => imageInputRef.current?.click()}
//                   className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[12px] font-bold transition-colors"
//                 >
//                   <MdOutlineCameraAlt size={14} /> Image
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => fileInputRef.current?.click()}
//                   className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[12px] font-bold transition-colors"
//                 >
//                   <FiLink size={14} /> File
//                 </button>
//                 <input
//                   type="file"
//                   className="hidden"
//                   ref={imageInputRef}
//                   onChange={handleImageUpload}
//                   multiple
//                   accept="image/*"
//                 />
//                 <input
//                   type="file"
//                   className="hidden"
//                   ref={fileInputRef}
//                   onChange={handleFileUpload}
//                   multiple
//                 />
//               </div>

//               {/* Attachment previews */}
//               {(uploadedImages.length > 0 || uploadedFiles.length > 0) && (
//                 <div className="space-y-1.5">
//                   {uploadedImages.map((img, i) => (
//                     <div
//                       key={`img-${i}`}
//                       className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-primary-soft border border-primary-border"
//                     >
//                       <MdOutlineCameraAlt className="w-4 h-4 text-primary flex-shrink-0" />
//                       <span className="text-[12px] font-semibold text-primary truncate flex-1">
//                         {img.name}
//                       </span>
//                       <button
//                         onClick={() => removeImage(i)}
//                         className="text-rose-500 hover:text-rose-700 transition-colors flex-shrink-0"
//                       >
//                         <MdOutlineCancel className="w-4 h-4" />
//                       </button>
//                     </div>
//                   ))}
//                   {uploadedFiles.map((f, i) => (
//                     <div
//                       key={`file-${i}`}
//                       className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-slate-50 border border-slate-200"
//                     >
//                       <MdOutlineFileDownload className="w-4 h-4 text-slate-500 flex-shrink-0" />
//                       <span className="text-[12px] font-semibold text-slate-700 truncate flex-1">
//                         {f.name}
//                       </span>
//                       <button
//                         onClick={() => removeFile(i)}
//                         className="text-rose-500 hover:text-rose-700 transition-colors flex-shrink-0"
//                       >
//                         <MdOutlineCancel className="w-4 h-4" />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}

//               {/* Progress update */}
//               <div className="pt-4 border-t border-slate-100">
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={alsoUpdateProgress}
//                     onChange={(e) => setAlsoUpdateProgress(e.target.checked)}
//                     className="w-4 h-4 accent-[var(--primary)] rounded cursor-pointer"
//                   />
//                   <span className="text-[13px] font-bold text-slate-700">
//                     Also update project progress
//                   </span>
//                 </label>

//                 {alsoUpdateProgress && (
//                   <div className="mt-3 pl-6">
//                     <div className="flex justify-between items-center mb-1.5">
//                       <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
//                         Progress
//                       </span>
//                       <span className="text-[13px] font-black text-primary tabular-nums">
//                         {postForm.progress}%
//                       </span>
//                     </div>
//                     <input
//                       type="range"
//                       min="0"
//                       max="100"
//                       step="5"
//                       value={postForm.progress}
//                       onChange={(e) =>
//                         setPostForm((p) => ({
//                           ...p,
//                           progress: Number(e.target.value),
//                         }))
//                       }
//                       className="w-full accent-[var(--primary)] cursor-pointer"
//                     />
//                     <div className="mt-2 flex gap-1.5 flex-wrap">
//                       {[0, 25, 50, 75, 100].map((p) => {
//                         const isActive = postForm.progress === p;
//                         return (
//                           <button
//                             key={p}
//                             type="button"
//                             onClick={() =>
//                               setPostForm((prev) => ({ ...prev, progress: p }))
//                             }
//                             className={`px-2.5 py-1 text-[11px] font-bold rounded-md border transition-all ${
//                               isActive
//                                 ? "bg-primary text-primary-foreground border-primary shadow-sm"
//                                 : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
//                             }`}
//                           >
//                             {p}%
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2 flex-shrink-0">
//               <button
//                 onClick={closeModal}
//                 className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-600
//                            hover:bg-slate-100 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handlePost}
//                 disabled={posting || !postForm.projectId}
//                 className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold
//                            hover:bg-primary-hover shadow-sm shadow-primary/30
//                            disabled:opacity-60 disabled:cursor-not-allowed
//                            transition-all duration-200 active:scale-[0.97]
//                            flex items-center gap-2"
//               >
//                 {posting ? (
//                   <>
//                     <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
//                     Posting...
//                   </>
//                 ) : (
//                   <>
//                     <FiCheck size={14} /> Post Activity
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmployeeActivities;







/* eslint-disable react/prop-types */
import React, { useEffect, useState, useRef, useMemo } from "react";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import {
  FiPlus, FiLink, FiFilter, FiX, FiCheck,
  FiActivity, FiMessageCircle, FiCheckSquare, FiUserPlus,
  FiFlag, FiImage, FiFile, FiChevronDown, FiUsers,
  FiTrendingUp, FiClock, FiSettings,
} from "react-icons/fi";
import {
  MdOutlineCameraAlt, MdOutlineFileDownload, MdOutlineCancel,
} from "react-icons/md";
import { activitiesAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

dayjs.extend(relativeTime);

/* ─────────── activity-type metadata ─────────── */
const TYPE_META = {
  message: {
    label: "Message", icon: FiMessageCircle,
    bg: "bg-emerald-50", text: "text-emerald-600",
    border: "border-emerald-200", dot: "bg-emerald-500", ring: "ring-emerald-100",
  },
  task: {
    label: "Task", icon: FiCheckSquare,
    bg: "bg-amber-50", text: "text-amber-600",
    border: "border-amber-200", dot: "bg-amber-500", ring: "ring-amber-100",
  },
  assign: {
    label: "Assign", icon: FiUserPlus,
    bg: "bg-orange-50", text: "text-orange-600",
    border: "border-orange-200", dot: "bg-orange-500", ring: "ring-orange-100",
  },
  status: {
    label: "Status", icon: FiFlag,
    bg: "bg-rose-50", text: "text-rose-600",
    border: "border-rose-200", dot: "bg-rose-500", ring: "ring-rose-100",
  },
  comment: {
    label: "Comment", icon: FiMessageCircle,
    bg: "bg-blue-50", text: "text-blue-600",
    border: "border-blue-200", dot: "bg-blue-500", ring: "ring-blue-100",
  },
  system: {
    label: "System", icon: FiSettings,
    bg: "bg-slate-100", text: "text-slate-700",
    border: "border-slate-200", dot: "bg-slate-500", ring: "ring-slate-100",
  },
  progress: {
    label: "Progress", icon: FiTrendingUp,
    bg: "bg-emerald-50", text: "text-emerald-700",
    border: "border-emerald-200", dot: "bg-emerald-600", ring: "ring-emerald-100",
  },
  milestone: {
    label: "Milestone", icon: FiFlag,
    bg: "bg-violet-50", text: "text-violet-700",
    border: "border-violet-200", dot: "bg-violet-500", ring: "ring-violet-100",
  },
  stale: {
    label: "Stale", icon: FiClock,
    bg: "bg-amber-50", text: "text-amber-700",
    border: "border-amber-200", dot: "bg-amber-500", ring: "ring-amber-100",
  },
};

const typeMeta = (t) => TYPE_META[(t || "message").toLowerCase()] || TYPE_META.message;

const PROJECT_STATUS_STYLES = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Closed: "bg-rose-50 text-rose-700 border-rose-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  InActive: "bg-slate-100 text-slate-600 border-slate-200",
};

const EMPTY_POST = {
  projectId: "", content: "", activityType: "message", progress: 0,
};

const cardShadow =
  "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.05),0_24px_48px_-12px_rgba(15,23,42,0.08)]";

export default function EmployeeActivities() {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarFor = (name, image) => {
    if (image) return image;
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
      name || "?"
    )}`;
  };

  const systemAvatar =
    "https://ui-avatars.com/api/?background=e2e8f0&color=475569&name=SYS";

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(50);
  const [typeFilter, setTypeFilter] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [myProjects, setMyProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [postForm, setPostForm] = useState(EMPTY_POST);
  const [alsoUpdateProgress, setAlsoUpdateProgress] = useState(false);
  const [posting, setPosting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);

  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);

  /* ── Load feed ── */
  const loadActivities = async () => {
    setLoading(true);
    try {
      const res = await activitiesAPI.listAll(limit);
      setActivities(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load activities failed:", err);
      toast.error(err?.response?.data?.detail || "Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivities();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  /* ── Modal ── */
  const openModal = async () => {
    setPostForm(EMPTY_POST);
    setUploadedFiles([]);
    setUploadedImages([]);
    setAlsoUpdateProgress(false);
    setIsModalOpen(true);

    setLoadingProjects(true);
    try {
      const res = await activitiesAPI.myProjects();
      setMyProjects(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to load your projects");
      setMyProjects([]);
    } finally {
      setLoadingProjects(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setPostForm(EMPTY_POST);
    setUploadedFiles([]);
    setUploadedImages([]);
    setAlsoUpdateProgress(false);
  };

  /* ── Attachments ── */
  const handleFileUpload = (e) =>
    setUploadedFiles((prev) => [...prev, ...Array.from(e.target.files)]);
  const handleImageUpload = (e) => {
    const imgs = Array.from(e.target.files).filter((f) =>
      f.type.startsWith("image/")
    );
    setUploadedImages((prev) => [...prev, ...imgs]);
  };
  const removeFile = (i) =>
    setUploadedFiles((prev) => prev.filter((_, idx) => idx !== i));
  const removeImage = (i) =>
    setUploadedImages((prev) => prev.filter((_, idx) => idx !== i));

  /* ── Submit ── */
  const handlePost = async () => {
    if (!postForm.projectId) return toast.error("Please select a project");
    if (!postForm.content.trim()) return toast.error("Please type a message first");

    const attachments = [
      ...uploadedImages.map((f) => ({
        name: f.name, size: f.size, type: f.type, kind: "image",
      })),
      ...uploadedFiles.map((f) => ({
        name: f.name, size: f.size, type: f.type, kind: "file",
      })),
    ];

    const payload = {
      content: postForm.content.trim(),
      activityType: postForm.activityType || "message",
      attachments,
    };
    if (alsoUpdateProgress) payload.progress = Number(postForm.progress) || 0;

    setPosting(true);
    try {
      await activitiesAPI.postForProject(postForm.projectId, payload);
      toast.success(
        alsoUpdateProgress
          ? `Activity posted · progress set to ${payload.progress}%`
          : "Activity posted"
      );
      closeModal();
      await loadActivities();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to post activity");
    } finally {
      setPosting(false);
    }
  };

  /* ── Filters ── */
  const typeCounts = useMemo(() => {
    const c = { all: activities.length };
    Object.keys(TYPE_META).forEach((k) => (c[k] = 0));
    activities.forEach((a) => {
      const k = (a.activityType || "message").toLowerCase();
      if (c[k] !== undefined) c[k]++;
    });
    return c;
  }, [activities]);

  const filteredActivities = useMemo(() => {
    if (typeFilter === "all") return activities;
    return activities.filter(
      (a) => (a.activityType || "message").toLowerCase() === typeFilter
    );
  }, [activities, typeFilter]);

  const filterChips = [
    { id: "all", label: "All", icon: FiActivity },
    ...Object.keys(TYPE_META).map((k) => ({
      id: k, label: TYPE_META[k].label, icon: TYPE_META[k].icon,
    })),
  ];

  return (
    <div className="p-4 mt-4 min-h-screen pb-10 relative">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[400px] -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 300px at 20% 0%, rgba(var(--primary-rgb), 0.08), transparent 70%),
                       radial-gradient(ellipse 700px 260px at 80% 0%, rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.05), transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Activities
          </p>
          <h1 className="text-[28px] md:text-[34px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Company Feeds
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {activities.length}{" "}
            {activities.length === 1 ? "activity" : "activities"} in your feed
          </p>
        </div>

        <button
          onClick={openModal}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-[13px] shadow-lg shadow-primary/30 hover:bg-primary-hover active:scale-[0.97] transition-all duration-200"
        >
          <FiPlus size={16} /> Add Activity
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {filterChips.map((chip) => {
          const Icon = chip.icon;
          const count = typeCounts[chip.id] || 0;
          const isActive = typeFilter === chip.id;
          const meta = chip.id !== "all" ? TYPE_META[chip.id] : null;
          return (
            <button
              key={chip.id}
              onClick={() => setTypeFilter(chip.id)}
              className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-xl text-[12px] font-bold transition-all duration-200 ${
                isActive
                  ? meta
                    ? `${meta.bg} ${meta.text} border ${meta.border} shadow-sm`
                    : "bg-slate-900 text-white shadow-md shadow-slate-900/20"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              <Icon size={12} />
              {chip.label}
              {count > 0 && (
                <span
                  className={`text-[9px] font-black rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center ${
                    isActive
                      ? meta
                        ? "bg-white/80"
                        : "bg-white/20"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Feed */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border border-slate-200/80 p-5 ${cardShadow} animate-pulse`}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-slate-200/70 flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-200/70 rounded w-1/3" />
                  <div className="h-3 bg-slate-200/50 rounded w-1/4" />
                  <div className="h-3 bg-slate-200/50 rounded w-3/4 mt-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredActivities.length === 0 ? (
        <div
          className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} py-20 px-6 text-center`}
        >
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
            <FiActivity className="text-slate-400" size={26} />
          </div>
          <h3 className="text-slate-800 font-bold text-base mb-1">
            {typeFilter === "all"
              ? "No activities yet"
              : `No ${TYPE_META[typeFilter]?.label || ""} activities`}
          </h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            {typeFilter === "all"
              ? "Post your first update to get the team feed going."
              : "Try a different filter or post a new update."}
          </p>
          {typeFilter === "all" && (
            <button
              onClick={openModal}
              className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-[13px] font-bold shadow-sm shadow-primary/30 hover:bg-primary-hover transition-colors"
            >
              <FiPlus size={14} /> Add Activity
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredActivities.map((activity) => {
            const isSystem = !activity.user;
            const author = activity.user || { name: "System" };
            const authorName = author.name || "System";
            const authorImg = isSystem
              ? systemAvatar
              : avatarFor(authorName, author.profileImage);

            const project = activity.project || null;
            const teamMembers = project?.teamMembers || [];
            const meta = typeMeta(activity.activityType);
            const TypeIcon = meta.icon;

            return (
              <div
                key={activity.id}
                className={`bg-white rounded-2xl border border-slate-200/80 ${cardShadow} p-5 hover:-translate-y-0.5 transition-transform duration-200`}
              >
                {/* Top row */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="relative flex-shrink-0">
                    <img
                      src={authorImg}
                      alt={authorName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div
                      className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${meta.dot} ${meta.ring} ring-2 flex items-center justify-center shadow-sm`}
                    >
                      <TypeIcon size={10} className="text-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-slate-900 text-[14px] truncate">
                        {authorName}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.08em] px-2 py-0.5 rounded-md ${meta.bg} ${meta.text} border ${meta.border}`}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                      <p className="text-[11px] font-semibold text-slate-500 truncate">
                        {author.designation || author.email || (isSystem ? "Automation" : "Employee")}
                      </p>
                      <span className="text-slate-300">·</span>
                      <p className="text-[11px] text-slate-400 font-medium">
                        {dayjs(activity.createdAt).fromNow()}
                      </p>
                      <span className="text-slate-300">·</span>
                      <p className="text-[11px] text-slate-400 font-medium tabular-nums">
                        {dayjs(activity.createdAt).format("DD MMM YYYY, HH:mm")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <p className="text-slate-800 text-[14px] leading-relaxed whitespace-pre-line mb-3">
                  {activity.content}
                </p>

                {/* Project chips */}
                {project && (
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-md bg-primary-soft text-primary border border-primary-border">
                      <FiActivity size={10} /> {project.name}
                    </span>
                    {project.status && (
                      <span
                        className={`text-[11px] font-bold px-2 py-1 rounded-md border ${
                          PROJECT_STATUS_STYLES[project.status] ||
                          PROJECT_STATUS_STYLES.InActive
                        }`}
                      >
                        {project.status}
                      </span>
                    )}
                    {project.progress !== undefined && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 rounded-md bg-slate-900 text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {project.progress}% complete
                      </span>
                    )}
                    {project.teamName && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-md bg-purple-50 text-purple-700 border border-purple-200">
                        <FiUsers size={10} /> {project.teamName}
                      </span>
                    )}
                  </div>
                )}

                {/* Progress bar */}
                {project?.progress !== undefined && (
                  <div className="mb-3">
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${project.progress}%`,
                          background:
                            "linear-gradient(90deg, rgba(var(--primary-rgb), 1), rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.85))",
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Team members */}
                {teamMembers.length > 0 && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Team ({teamMembers.length})
                    </span>
                    <div className="flex items-center -space-x-2">
                      {teamMembers.slice(0, 6).map((m, idx) => {
                        const mImg = avatarFor(m.name, m.profileImage);
                        return (
                          <img
                            key={m.id ?? idx}
                            src={mImg}
                            alt={m.name || ""}
                            title={m.name}
                            className="w-6 h-6 rounded-full border-2 border-white object-cover shadow-sm"
                          />
                        );
                      })}
                      {teamMembers.length > 6 && (
                        <span className="ml-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-soft text-primary text-[10px] font-black border-2 border-white shadow-sm">
                          +{teamMembers.length - 6}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Attachments */}
                {activity.attachments?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100">
                    {activity.attachments
                      .filter((att) => !att._meta)
                      .map((att, i) => (
                        <div
                          key={i}
                          className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-50 text-slate-700 border border-slate-200"
                        >
                          {att.kind === "image" ? (
                            <FiImage size={11} className="text-primary" />
                          ) : (
                            <FiFile size={11} className="text-primary" />
                          )}
                          <span className="truncate max-w-[140px]">{att.name}</span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Load more */}
      {!loading &&
        activities.length > 0 &&
        activities.length >= limit &&
        limit < 200 && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setLimit((l) => Math.min(l + 50, 200))}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-[13px] font-bold shadow-sm hover:bg-slate-50 hover:border-slate-300 active:scale-[0.97] transition-all"
            >
              Load more
              <FiChevronDown size={14} />
            </button>
          </div>
        )}

      {/* Add Activity Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50">
              <div>
                <h2 className="text-lg font-black text-slate-900 tracking-tight">
                  Post Project Update
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Share your progress with the team
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Project
                </label>
                <select
                  value={postForm.projectId}
                  onChange={(e) =>
                    setPostForm((p) => ({ ...p, projectId: e.target.value }))
                  }
                  disabled={loadingProjects}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring disabled:opacity-60"
                >
                  <option value="">
                    {loadingProjects ? "Loading..." : "Select a project"}
                  </option>
                  {myProjects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Type
                </label>
                <select
                  value={postForm.activityType}
                  onChange={(e) =>
                    setPostForm((p) => ({ ...p, activityType: e.target.value }))
                  }
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring"
                >
                  {Object.entries(TYPE_META).map(([k, m]) => (
                    <option key={k} value={k}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  value={postForm.content}
                  onChange={(e) =>
                    setPostForm((p) => ({ ...p, content: e.target.value }))
                  }
                  placeholder="What's happening on this project?"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring resize-none"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => imageInputRef.current?.click()}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg"
                >
                  <MdOutlineCameraAlt size={14} /> Image
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg"
                >
                  <FiLink size={14} /> File
                </button>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  ref={imageInputRef}
                  onChange={handleImageUpload}
                />
                <input
                  type="file"
                  multiple
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
              </div>

              {(uploadedImages.length > 0 || uploadedFiles.length > 0) && (
                <div className="space-y-1.5">
                  {uploadedImages.map((img, i) => (
                    <div
                      key={`img-${i}`}
                      className="flex justify-between items-center bg-primary-soft px-3 py-1.5 rounded-lg text-xs border border-primary-border"
                    >
                      <span className="text-primary font-medium truncate">
                        {img.name}
                      </span>
                      <button onClick={() => removeImage(i)}>
                        <MdOutlineCancel className="text-rose-500" />
                      </button>
                    </div>
                  ))}
                  {uploadedFiles.map((f, i) => (
                    <div
                      key={`file-${i}`}
                      className="flex justify-between items-center bg-slate-50 px-3 py-1.5 rounded-lg text-xs border border-slate-200"
                    >
                      <span className="text-slate-700 font-medium truncate">
                        {f.name}
                      </span>
                      <button onClick={() => removeFile(i)}>
                        <MdOutlineCancel className="text-rose-500" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={alsoUpdateProgress}
                    onChange={(e) => setAlsoUpdateProgress(e.target.checked)}
                    className="w-4 h-4 accent-[var(--primary)] rounded border-slate-300"
                  />
                  <span className="text-sm font-bold text-slate-700">
                    Also update project progress
                  </span>
                </label>
                {alsoUpdateProgress && (
                  <div className="mt-3 pl-6">
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-500">Progress</span>
                      <span className="text-primary">
                        {postForm.progress}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={postForm.progress}
                      onChange={(e) =>
                        setPostForm((p) => ({
                          ...p,
                          progress: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[var(--primary)]"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handlePost}
                disabled={posting}
                className="px-6 py-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-bold rounded-lg shadow-sm shadow-primary-sm disabled:opacity-50"
              >
                {posting ? "Posting..." : "Post Activity"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}