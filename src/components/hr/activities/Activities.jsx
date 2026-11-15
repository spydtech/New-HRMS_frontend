// import React from "react";
// // import teamImage from '../assets/image1.png'; // Replace with your actual team image path

// const Activities = () => {
//   const activities = [
//     {
//       time: "Just Now",
//       title: "Add New Task",
//       description:
//         "Web by far While that's mock-ups and this is politics Lorem card.",
//       team: true,
//       teamMembers: 5,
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
//       teamMembers: 5,
//       dotColor: "bg-orange-500",
//     },
//     {
//       dotColor: "bg-red-500",
//     },
//   ];

//   return (
//     <div className="p-4 mt-4 w-full sm:w-fit">
//       <h2 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         Hr / Activities
//       </h2>
//       <div className="relative">
//         <div className="absolute left-5 top-1 h-full border-l-2 border-zinc-300"></div>
//         {activities.map((activity, index) => (
//           <div
//             className="flex flex-col sm:flex-row items-start mb-8 ml-8"
//             key={index}
//           >
//             <div
//               className={`w-3 h-3 ${activity.dotColor} rounded-full z-10 mt-1.5 pl-[9px] -ml-[17px]`}
//             ></div>
//             <div className="grid ml-6 gap-2 mt-4 sm:mt-0">
//               <p className="text-sm sm:text-base">{activity.time}</p>
//               <p className="text-base sm:text-lg font-semibold">
//                 {activity.title}
//               </p>
//               {activity.by && (
//                 <p className="text-sm sm:text-base">{activity.by}</p>
//               )}
//               <p className="text-sm sm:text-base">{activity.description}</p>
//               {activity.team && (
//                 <div className="flex flex-col sm:flex-row items-center mt-2">
//                   <span className="mr-3">Team :</span>
//                   <div className="flex">
//                     {[...Array(activity.teamMembers)].map((_, i) => (
//                       <img
//                         key={i}
//                         // src={teamImage}
//                         alt="team-member"
//                         className="w-6 h-6 rounded-full ml-3"
//                       />
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Activities;





// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import {
//   MdOutlineCameraAlt,
//   MdOutlineFileDownload,
// } from "react-icons/md";
// import { activitiesAPI } from "../../../services/api";

// const AVATAR =
//   "https://ui-avatars.com/api/?background=0098F1&color=fff&name=";

// // Map activity type → dot color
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
//     default:
//       return "bg-green-500";
//   }
// };

// const Activities = () => {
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
//     <div className="p-4 mt-4 w-full sm:w-fit">
//       <h2 className="text-[#0098F1] lg:text-lg text-sm font-bold mb-4">
//         Hr / Activities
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
//             const projectName = activity.project?.name || null;
//             const dotClass = dotColorFor(activity.activityType);

//             return (
//               <div
//                 className="flex flex-col sm:flex-row items-start mb-8 ml-8"
//                 key={activity.id}
//               >
//                 <div
//                   className={`w-3 h-3 ${dotClass} rounded-full z-10 mt-1.5 -ml-[17px] flex-shrink-0`}
//                 ></div>

//                 <div className="grid ml-6 gap-2 mt-4 sm:mt-0 flex-1">
//                   <div className="flex items-center gap-2">
//                     <img
//                       src={authorImg}
//                       alt={authorName}
//                       className="w-8 h-8 rounded-full object-cover"
//                     />
//                     <div>
//                       <p className="text-sm sm:text-base font-semibold text-black">
//                         {authorName}
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {dayjs(activity.createdAt).format(
//                           "DD MMM YYYY, HH:mm"
//                         )}
//                         {projectName && (
//                           <>
//                             {" · "}
//                             <span className="text-[#0098F1]">
//                               {projectName}
//                             </span>
//                           </>
//                         )}
//                       </p>
//                     </div>
//                   </div>

//                   <p className="text-sm sm:text-base text-gray-800 mt-1">
//                     {activity.content}
//                   </p>

//                   {activity.attachments?.length > 0 && (
//                     <div className="flex flex-col gap-1 mt-2">
//                       {activity.attachments.map((att, i) => (
//                         <div
//                           key={i}
//                           className="flex items-center gap-2 text-sm text-[#0098F1]"
//                         >
//                           {att.kind === "image" && (
//                             <MdOutlineCameraAlt className="w-4 h-4" />
//                           )}
//                           <span>{att.name}</span>
//                           <MdOutlineFileDownload className="w-4 h-4" />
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

//       {!loading && activities.length > 0 && (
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

// export default Activities;


import React, { useEffect, useState, useMemo } from "react";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import {
  MdOutlineFileDownload,
  MdOutlineImage,
  MdOutlineInsertDriveFile,
} from "react-icons/md";
import { FiActivity, FiRefreshCw } from "react-icons/fi";
import { activitiesAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

// Map activity type → dot color (default now uses theme primary)
const getDotColor = (type) => {
  switch ((type || "").toLowerCase()) {
    case "message":
      return "bg-emerald-500 ring-emerald-100";
    case "task":
      return "bg-amber-500 ring-amber-100";
    case "assign":
      return "bg-orange-500 ring-orange-100";
    case "status":
      return "bg-rose-500 ring-rose-100";
    default:
      return "bg-[var(--primary)] ring-[rgba(var(--primary-rgb),0.15)]";
  }
};

const SkeletonActivity = () => (
  <div className="relative pl-8 pb-8 animate-pulse">
    <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-slate-200 ring-4 ring-white" />
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0" />
      <div className="flex-1 space-y-3 py-1">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-slate-200 rounded w-1/4" />
          <div className="h-3 bg-slate-100 rounded w-20" />
        </div>
        <div className="h-4 bg-slate-100 rounded w-3/4" />
      </div>
    </div>
  </div>
);

const Activities = () => {
  const { theme, themes } = useTheme();
  const primaryColor = themes[theme]?.primary || "#0098F1";

  // Theme-aware avatar fallback URL (strips the "#" for ui-avatars API)
  const AVATAR = useMemo(
    () =>
      `https://ui-avatars.com/api/?background=f1f5f9&color=${primaryColor.replace(
        "#",
        ""
      )}&name=`,
    [primaryColor]
  );

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(50);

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

  return (
    <div className="p-4 mt-4 min-h-screen app-bg-tint rounded-2xl">
      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Feed
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1 flex items-center gap-2">
            Activities
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Recent updates and progress from across the company.
          </p>
        </div>
        <button
          onClick={loadActivities}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[var(--primary)] border border-slate-200 hover:border-[var(--primary)] px-3 py-2 rounded-lg transition-colors bg-white shadow-sm"
        >
          <FiRefreshCw size={12} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {/* ─── Activity Feed Card ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
        {loading && activities.length === 0 ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonActivity key={i} />
            ))}
          </div>
        ) : activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-brand-gradient-soft border border-slate-100 flex items-center justify-center mb-4">
              <FiActivity className="text-brand" size={28} />
            </div>
            <h3 className="text-base font-semibold text-slate-700">No activities yet</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm">
              When you post updates from a project detail page, they will appear here in the feed.
            </p>
          </div>
        ) : (
          <div className="relative border-l border-slate-200 ml-3 space-y-8 pb-4">
            {activities.map((activity) => {
              const author = activity.user || {};
              const authorName = author.name || "Unknown User";
              const authorImg =
                author.profileImage || `${AVATAR}${encodeURIComponent(authorName)}`;
              const projectName = activity.project?.name || null;
              const dotColor = getDotColor(activity.activityType);

              return (
                <div key={activity.id} className="relative pl-6 sm:pl-8 group">
                  {/* Timeline Dot */}
                  <span
                    className={`absolute -left-[6.5px] top-2 w-3 h-3 rounded-full ring-4 ring-white shadow-sm ${dotColor}`}
                  />

                  <div className="flex flex-col sm:flex-row gap-4 sm:items-start transition-all">
                    {/* Avatar */}
                    <img
                      src={authorImg}
                      alt={authorName}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm flex-shrink-0"
                    />

                    {/* Content */}
                    <div className="flex-1 min-w-0 bg-slate-50/50 hover:bg-slate-50 transition-colors p-4 rounded-xl border border-transparent hover:border-slate-100">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-800 text-sm sm:text-base">
                            {authorName}
                          </span>
                          {projectName && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand-gradient-soft text-brand">
                              {projectName}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400 font-medium">
                          {dayjs(activity.createdAt).format("DD MMM YYYY, HH:mm")}
                        </span>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                        {activity.content}
                      </p>

                      {/* Attachments */}
                      {activity.attachments?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-slate-200/60">
                          {activity.attachments.map((att, i) => (
                            <button
                              key={i}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.05)] text-xs font-medium text-slate-700 hover:text-[var(--primary)] transition-all shadow-sm group/att"
                            >
                              {att.kind === "image" ? (
                                <MdOutlineImage
                                  className="text-slate-400 group-hover/att:text-[var(--primary)]"
                                  size={14}
                                />
                              ) : (
                                <MdOutlineInsertDriveFile
                                  className="text-slate-400 group-hover/att:text-[var(--primary)]"
                                  size={14}
                                />
                              )}
                              <span className="max-w-[150px] truncate">{att.name}</span>
                              <MdOutlineFileDownload
                                className="text-slate-400 group-hover/att:text-[var(--primary)] ml-1"
                                size={14}
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ─── Load More ─── */}
        {!loading && activities.length > 0 && activities.length >= limit && limit < 200 && (
          <div className="mt-8 flex justify-center border-t border-slate-100 pt-6">
            <button
              onClick={() => setLimit((l) => Math.min(l + 50, 200))}
              className="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all shadow-sm flex items-center gap-2"
            >
              Load older activities
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Activities;