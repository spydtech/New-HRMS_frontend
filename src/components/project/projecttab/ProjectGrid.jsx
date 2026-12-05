import React, { useCallback, useEffect, useMemo, useState } from "react";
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
  const pct = ((Date.now() - s) / (e - s)) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
};

const StatusBadge = ({ status }) => {
  const map = {
    Active:   { bg: "rgba(16,185,129,.12)",  fg: "#059669", bd: "rgba(16,185,129,.3)" },
    InActive: { bg: "rgba(100,116,139,.12)", fg: "#64748b", bd: "rgba(100,116,139,.3)" },
    Pending:  { bg: "rgba(245,158,11,.12)",  fg: "#d97706", bd: "rgba(245,158,11,.3)" },
    Closed:   { bg: "rgba(244,63,94,.12)",   fg: "#e11d48", bd: "rgba(244,63,94,.3)" },
  };
  const c = map[status] || map.InActive;
  return (
    <span className="inline-flex px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border backdrop-blur-sm"
      style={{ background: c.bg, color: c.fg, borderColor: c.bd }}>
      {status || "—"}
    </span>
  );
};

const ProjectGrid = ({ setActiveTab }) => {
  const { themes, theme } = useTheme();
  const palette = {
    primary:      themes?.[theme]?.primary      || "#0098F1",
    primaryHover: themes?.[theme]?.primaryHover || "#0077c2",
    primarySoft:  themes?.[theme]?.primarySoft  || "rgba(0,152,241,.08)",
    primaryBorder:themes?.[theme]?.primaryBorder|| "rgba(0,152,241,.28)",
  };

  const avatarFor = (name, image) => {
    if (image) return image;
    const hex = palette.primary.replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "?")}`;
  };

  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await projectsAPI.getAll();
      setProjects(Array.isArray(r.data) ? r.data : []);
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to load projects");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() =>
    projects.filter((p) =>
      (p.projectName || p.project_name || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.client?.name || "").toLowerCase().includes(search.toLowerCase())
    ), [projects, search]);

  const openProject = (id) => {
    localStorage.setItem("HR_SELECTED_PROJECT_ID", String(id));
    if (typeof setActiveTab === "function") setActiveTab("Project Detail");
    else navigate(`/hr/project-detail/${id}`);
  };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">Projects · Overview</p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>Project Grid</h1>
        </div>
        <div className="relative w-full md:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input type="text" placeholder="Search projects or clients..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-3 rounded-lg text-sm outline-none shadow-sm"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)",
              color: "var(--glass-text)" }} />
        </div>
      </div>

      {loading && (
        <div className="py-20 flex flex-col items-center justify-center rounded-2xl border backdrop-blur-2xl shadow-lg"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mb-4"
            style={{ borderColor: palette.primarySoft, borderTopColor: palette.primary }} />
          <p className="text-sm font-medium text-slate-500">Loading projects...</p>
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center rounded-2xl border backdrop-blur-2xl shadow-lg"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{ background: palette.primarySoft }}>
            <FiUsers size={28} style={{ color: palette.primary }} />
          </div>
          <h3 className="text-base font-semibold mb-1" style={{ color: "var(--glass-text)" }}>No projects found</h3>
          <p className="text-sm text-slate-500">Try adjusting your search or create a new project.</p>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => {
            const progress = computeProgress(p.startDate, p.endDate);
            const leadName = p.teamLead?.name || "Unassigned";
            const leadImg = avatarFor(leadName, p.teamLead?.profileImage);
            const mems = Array.isArray(p.members) && p.members.length ? p.members : p.teamLead ? [p.teamLead] : [];
            const avatars = mems.slice(0, 4).map((m) => avatarFor(m.name, m.profileImage));

            return (
              <div key={p.id} onClick={() => openProject(p.id)}
                className="rounded-2xl border backdrop-blur-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 cursor-pointer transition-all duration-300 flex flex-col overflow-hidden group"
                style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
                <div className="h-44 w-full relative overflow-hidden">
                  {p.projectImage ? (
                    <img src={p.projectImage} alt={p.projectName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${palette.primarySoft}, transparent)` }}>
                      <span className="font-bold text-2xl tracking-widest uppercase opacity-70"
                        style={{ color: palette.primary }}>
                        {(p.projectName || "PR").slice(0, 2)}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3"><StatusBadge status={p.status} /></div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold leading-tight mb-1 truncate"
                    style={{ color: "var(--glass-text)" }}>
                    {p.projectName || p.project_name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mb-3">{p.client?.name || "Internal Project"}</p>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
                    {p.description || "No description provided."}
                  </p>

                  <div className="mb-5">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-1.5">
                      <span className="text-slate-500">Progress</span>
                      <span style={{ color: palette.primary }}>{progress}%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: palette.primarySoft }}>
                      <div className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${progress}%`,
                          background: `linear-gradient(90deg, ${palette.primary}, ${palette.primaryHover})` }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--glass-border)" }}>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Team</span>
                      <div className="flex -space-x-2">
                        {(avatars.length ? avatars : [leadImg]).map((src, i) => (
                          <img key={i} src={src} alt="Member"
                            className="w-7 h-7 rounded-full border-2 border-white/60 shadow-sm object-cover"
                            style={{ zIndex: 10 - i }} />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center text-xs font-bold gap-1 group-hover:translate-x-1 transition-transform"
                      style={{ color: palette.primary }}>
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