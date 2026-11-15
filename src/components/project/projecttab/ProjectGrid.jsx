// import React from "react";
// import image3 from "../../../assets/project/projectGrid/img1.png";
// import image4 from "../../../assets/project/projectGrid/profile.jpg";

// const projects = [
//   {
//     title: "Word press - Theme Design",
//     description:
//       "Lorem Ipsum is simply dummy text of the printing and typesetting.",
//     teamMembers: [image4, image4, image4, image4],
//     progress: 50,
//   },
//   {
//     title: "Word press - Theme Design",
//     description:
//       "Lorem Ipsum is simply dummy text of the printing and typesetting.",
//     teamMembers: [image4, image4, image4, image4],
//     progress: 75,
//   },
//   {
//     title: "Word press - Theme Design",
//     description:
//       "Lorem Ipsum is simply dummy text of the printing and typesetting.",
//     teamMembers: [image4, image4, image4, image4],
//     progress: 30,
//   },
//   {
//     title: "Word press - Theme Design",
//     description:
//       "Lorem Ipsum is simply dummy text of the printing and typesetting.",
//     teamMembers: [image4, image4, image4, image4],
//     progress: 90,
//   },
//   {
//     title: "Word press - Theme Design",
//     description:
//       "Lorem Ipsum is simply dummy text of the printing and typesetting.",
//     teamMembers: [image4, image4, image4, image4],
//     progress: 60,
//   },
//   {
//     title: "Word press - Theme Design",
//     description:
//       "Lorem Ipsum is simply dummy text of the printing and typesetting.",
//     teamMembers: [image4, image4, image4, image4],
//     progress: 40,
//   },
//   // Add more project objects here
// ];

// const ProjectGrid = () => {
//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <h2 className="text-[#0098f1] font-bold text-sm lg:text-lg mb-2">
//         Projects / Project Grid
//       </h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
//         {projects.map((project, index) => (
//           <div key={index} className="bg-white p-4 rounded-lg shadow-md">
//             <div className="flex justify-center">
//               <img src={image3} alt="Project" className="" />
//             </div>
//             <h3 className="text-[#0098F1] text-xl font-semibold mb-4">
//               {project.title}
//             </h3>
//             <p className="text-gray-500 mb-4">{project.description}</p>
//             <div className="relative">
//               <div className="h-2 w-full rounded-xl bg-[#0098f1] opacity-35 mb-4"></div>
//               <div
//                 className="absolute top-0 left-0 h-2 rounded-xl bg-[#0098f1]"
//                 style={{ width: `${project.progress}%` }}
//               ></div>
//             </div>
//             <div className="flex items-center">
//               <span className="text-gray-700 mr-2">Team :</span>
//               <div className="flex">
//                 {project.teamMembers.map((member, idx) => (
//                   <img
//                     key={idx}
//                     src={member}
//                     alt={`Team member ${idx + 1}`}
//                     className="w-8 h-8 rounded-full border-2 border-white -ml-2"
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProjectGrid;



import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiSearch, FiUsers, FiArrowRight } from "react-icons/fi";
import { projectsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

const computeProgress = (start, end) => {
  if (!start || !end) return 0;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) return 0;
  const now = Date.now();
  const pct = ((now - s) / (e - s)) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
};

const StatusBadge = ({ status }) => {
  const styles = {
    Active:   "bg-emerald-50 text-emerald-700 border-emerald-200",
    InActive: "bg-slate-100 text-slate-600 border-slate-200",
    Pending:  "bg-amber-50 text-amber-700 border-amber-200",
    Closed:   "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border backdrop-blur-sm ${styles[status] || styles.InActive}`}>
      {status || "—"}
    </span>
  );
};

const ProjectGrid = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarFor = (name, image) => {
    if (image) return image;
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "?")}`;
  };

  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await projectsAPI.getAll();
        if (!cancelled) {
          setProjects(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.error("Load projects failed:", err);
        toast.error(err?.response?.data?.detail || "Failed to load projects");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(
      (p) =>
        (p.projectName || p.project_name || "").toLowerCase().includes(search.toLowerCase()) ||
        (p.client?.name || "").toLowerCase().includes(search.toLowerCase())
    );
  }, [projects, search]);

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto">

      {/* ─── Page Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Projects · Overview
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Project Grid</h1>
        </div>

        <div className="relative w-full md:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search projects or clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none shadow-sm transition-all"
          />
        </div>
      </div>

      {/* ─── Loading State ─── */}
      {loading && (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
          <p className="text-sm font-medium text-slate-600">Loading projects...</p>
        </div>
      )}

      {/* ─── Empty State ─── */}
      {!loading && filteredProjects.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
            <FiUsers size={28} className="text-slate-300" />
          </div>
          <h3 className="text-base font-semibold text-slate-800 mb-1">No projects found</h3>
          <p className="text-sm text-slate-500">Try adjusting your search or create a new project.</p>
        </div>
      )}

      {/* ─── Grid View ─── */}
      {!loading && filteredProjects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map((project) => {
            const progress = computeProgress(project.startDate, project.endDate);
            const leadName = project.teamLead?.name || "Unassigned";
            const leadImg = avatarFor(leadName, project.teamLead?.profileImage);

            const memberAvatars = Array.from({ length: 4 }).map(() => leadImg);

            return (
              <div
                key={project.id}
                onClick={() => navigate(`/hr/project-detail/${project.id}`)}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all duration-300 flex flex-col overflow-hidden group"
              >

                {/* Image / Fallback Header */}
                <div className="h-44 w-full relative overflow-hidden bg-slate-100">
                  {project.projectImage ? (
                    <img
                      src={project.projectImage}
                      alt={project.projectName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-soft to-primary-soft/30">
                      <span className="text-primary font-bold text-2xl tracking-widest uppercase opacity-60">
                        {project.projectName?.slice(0, 2) || "PR"}
                      </span>
                    </div>
                  )}
                  {/* Status Badge overlay */}
                  <div className="absolute top-3 right-3">
                    <StatusBadge status={project.status} />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1 truncate group-hover:text-primary transition-colors">
                    {project.projectName || project.project_name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 mb-3">
                    {project.client?.name || "Internal Project"}
                  </p>

                  <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
                    {project.description || "No description provided."}
                  </p>

                  {/* Progress Bar */}
                  <div className="mb-5">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-1.5">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-primary">{progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Footer: Team & Action */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Team</span>
                      <div className="flex -space-x-2">
                        {memberAvatars.map((src, idx) => (
                          <img
                            key={idx}
                            src={src}
                            alt="Member"
                            className="w-7 h-7 rounded-full border-2 border-white shadow-sm object-cover"
                            style={{ zIndex: 10 - idx }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center text-primary text-xs font-bold gap-1 group-hover:translate-x-1 transition-transform">
                      View <FiArrowRight />
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProjectGrid;