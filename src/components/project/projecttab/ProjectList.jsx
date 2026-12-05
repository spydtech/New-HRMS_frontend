import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FiEye, FiEdit2, FiTrash2, FiPlus, FiSearch, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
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
    <span className="inline-flex px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border"
      style={{ background: c.bg, color: c.fg, borderColor: c.bd }}>
      {status || "—"}
    </span>
  );
};

const ProjectList = ({ setActiveTab }) => {
  const { themes, theme } = useTheme();
  const palette = {
    primary:      themes?.[theme]?.primary      || "#0098F1",
    primaryHover: themes?.[theme]?.primaryHover || "#0077c2",
    primarySoft:  themes?.[theme]?.primarySoft  || "rgba(0,152,241,.08)",
    primaryBorder:themes?.[theme]?.primaryBorder|| "rgba(0,152,241,.28)",
    primaryRing:  themes?.[theme]?.primaryRing  || "rgba(0,152,241,.18)",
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
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await projectsAPI.getAll();
      setProjects(Array.isArray(r.data) ? r.data : []);
    } catch { toast.error("Failed to load projects"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openProject = (id) => {
    localStorage.setItem("HR_SELECTED_PROJECT_ID", String(id));
    if (typeof setActiveTab === "function") setActiveTab("Project Detail");
    else navigate(`/hr/project-detail/${id}`);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try { await projectsAPI.remove(id); toast.success("Deleted"); load(); }
    catch { toast.error("Delete failed"); }
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await projectsAPI.update(editing.id, {
        projectName: editing.projectName || editing.project_name,
        description: editing.description,
        startDate: editing.startDate,
        endDate: editing.endDate,
        projectPriority: editing.projectPriority,
        status: editing.status,
      });
      toast.success("Project updated");
      setEditing(null); load();
    } catch { toast.error("Update failed"); }
    finally { setSaving(false); }
  };

  const filtered = useMemo(() =>
    projects.filter((p) =>
      (p.projectName || p.project_name || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.client?.name || "").toLowerCase().includes(search.toLowerCase())
    ), [projects, search]);

  /* ---------- render ---------- */
  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto">
      <Header
        title="All Projects"
        subtitle="Projects"
        search={search} setSearch={setSearch}
        palette={palette}
        onAdd={() => typeof setActiveTab === "function" ? setActiveTab("Add Project") : navigate("/hr/add-project")}
      />

      <div className="rounded-2xl border backdrop-blur-2xl shadow-lg overflow-hidden"
        style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead style={{ background: "var(--glass-hover)", borderBottom: "1px solid var(--glass-border)" }}>
              <tr>
                {["Project Name", "Client", "Timeline", "Progress", "Team Lead", "Status", "Actions"].map((h) => (
                  <th key={h} className="py-4 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && <SkeletonRow cols={7} palette={palette} />}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan={7} className="py-10 text-center text-slate-500">No projects found.</td></tr>
              )}
              {!loading && filtered.map((p) => {
                const progress = computeProgress(p.startDate, p.endDate);
                const leadName = p.teamLead?.name || "Unassigned";
                return (
                  <tr key={p.id}
                    className="group transition-colors hover:bg-white/[.04]"
                    style={{ borderTop: "1px solid var(--glass-border)" }}>
                    <td className="py-3 px-5">
                      <p className="font-bold" style={{ color: "var(--glass-text)" }}>
                        {p.projectName || p.project_name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {p.team?.teamName || p.team?.team_name || "No Team"}
                      </p>
                    </td>
                    <td className="py-3 px-5 font-medium" style={{ color: "var(--glass-text)" }}>
                      {p.client?.name || "—"}
                    </td>
                    <td className="py-3 px-5 text-xs">
                      <p className="text-slate-500">{dayjs(p.createdAt).format("DD MMM, YYYY")}</p>
                      <p className="text-rose-500 font-semibold mt-0.5">
                        Due: {p.endDate ? dayjs(p.endDate).format("DD MMM, YYYY") : "—"}
                      </p>
                    </td>
                    <td className="py-3 px-5 w-48">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 rounded-full overflow-hidden" style={{ background: palette.primarySoft }}>
                          <div className="h-full rounded-full"
                            style={{ width: `${progress}%`,
                              background: `linear-gradient(90deg, ${palette.primary}, ${palette.primaryHover})` }} />
                        </div>
                        <span className="text-[11px] font-bold w-8" style={{ color: "var(--glass-text)" }}>{progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2">
                        <img src={avatarFor(leadName, p.teamLead?.profileImage)} alt={leadName}
                          className="w-7 h-7 rounded-full border border-white/40 object-cover" />
                        <span className="font-semibold" style={{ color: "var(--glass-text)" }}>{leadName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-5"><StatusBadge status={p.status} /></td>
                    <td className="py-3 px-5 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <IconBtn palette={palette} onClick={() => openProject(p.id)} title="View"><FiEye size={16} /></IconBtn>
                        <IconBtn palette={palette} onClick={() => setEditing({ ...p })} title="Edit"><FiEdit2 size={16} /></IconBtn>
                        <IconBtn palette={palette} onClick={() => remove(p.id)} title="Delete" danger><FiTrash2 size={16} /></IconBtn>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <EditModal palette={palette} data={editing} setData={setEditing}
          onClose={() => setEditing(null)} onSubmit={saveEdit} saving={saving} />
      )}
    </div>
  );
};

/* ---------- helpers ---------- */

const Header = ({ title, subtitle, search, setSearch, palette, onAdd }) => (
  <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
    <div>
      <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">{subtitle}</p>
      <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>{title}</h1>
    </div>
    <div className="flex w-full md:w-auto gap-3">
      <div className="relative w-full md:w-64">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input type="text" placeholder="Search projects..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-10 pl-9 pr-3 rounded-lg text-sm outline-none shadow-sm"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)",
            color: "var(--glass-text)" }} />
      </div>
      <button onClick={onAdd}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all hover:-translate-y-0.5 whitespace-nowrap"
        style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryHover})`,
          color: "#fff", boxShadow: `0 10px 24px -10px ${palette.primaryRing}` }}>
        <FiPlus size={16} /> New Project
      </button>
    </div>
  </div>
);

const SkeletonRow = ({ cols, palette }) => (
  <tr><td colSpan={cols} className="py-10 text-center">
    <div className="flex flex-col items-center">
      <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mb-3"
        style={{ borderColor: palette.primarySoft, borderTopColor: palette.primary }} />
      <p className="text-sm font-medium text-slate-500">Loading projects...</p>
    </div>
  </td></tr>
);

const IconBtn = ({ children, onClick, palette, danger, title }) => (
  <button onClick={onClick} title={title}
    className="p-2 rounded-lg transition-colors"
    onMouseEnter={(e) => {
      e.currentTarget.style.background = danger ? "rgba(244,63,94,.1)" : palette.primarySoft;
      e.currentTarget.style.color = danger ? "#e11d48" : palette.primary;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "transparent";
      e.currentTarget.style.color = "var(--glass-text-muted)";
    }}
    style={{ color: "var(--glass-text-muted)" }}>
    {children}
  </button>
);

const EditModal = ({ palette, data, setData, onClose, onSubmit, saving }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
    <form onSubmit={onSubmit}
      className="w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] backdrop-blur-2xl"
      style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
      <div className="p-5 border-b flex justify-between items-center" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>Edit Project</h2>
        <button type="button" onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10">
          <FiX size={18} />
        </button>
      </div>

      <div className="p-6 overflow-y-auto space-y-4">
        <Field label="Project Name">
          <GlassInput value={data.projectName || data.project_name || ""}
            onChange={(v) => setData({ ...data, projectName: v })} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Start Date">
            <GlassInput type="date" value={data.startDate || ""}
              onChange={(v) => setData({ ...data, startDate: v })} />
          </Field>
          <Field label="Deadline">
            <GlassInput type="date" value={data.endDate || ""}
              onChange={(v) => setData({ ...data, endDate: v })} />
          </Field>
          <Field label="Priority">
            <GlassSelect value={data.projectPriority || "Medium"}
              onChange={(v) => setData({ ...data, projectPriority: v })}
              options={["Low", "Medium", "High", "Urgent"]} />
          </Field>
          <Field label="Status">
            <GlassSelect value={data.status || "Active"}
              onChange={(v) => setData({ ...data, status: v })}
              options={["Active", "InActive", "Pending", "Closed"]} />
          </Field>
        </div>
        <Field label="Description">
          <textarea value={data.description || ""}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows="3" className="w-full p-3 rounded-lg text-sm outline-none resize-none"
            style={{ background: "var(--glass-hover)", border: "1px solid var(--glass-border)",
              color: "var(--glass-text)" }} />
        </Field>
      </div>

      <div className="p-4 border-t flex justify-end gap-2" style={{ borderColor: "var(--glass-border)" }}>
        <button type="button" onClick={onClose}
          className="px-4 py-2 text-sm font-bold text-slate-500 hover:bg-white/10 rounded-lg">Cancel</button>
        <button type="submit" disabled={saving}
          className="px-6 py-2 text-sm font-bold rounded-lg shadow-lg disabled:opacity-50"
          style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryHover})`, color: "#fff" }}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  </div>
);

const Field = ({ label, children }) => (
  <div>
    <label className="block text-xs font-bold mb-1 text-slate-500">{label}</label>
    {children}
  </div>
);

const GlassInput = ({ type = "text", value, onChange }) => (
  <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
    className="w-full h-10 px-3 rounded-lg text-sm outline-none"
    style={{ background: "var(--glass-hover)", border: "1px solid var(--glass-border)",
      color: "var(--glass-text)" }} />
);

const GlassSelect = ({ value, onChange, options }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)}
    className="w-full h-10 px-3 rounded-lg text-sm outline-none cursor-pointer"
    style={{ background: "var(--glass-hover)", border: "1px solid var(--glass-border)",
      color: "var(--glass-text)" }}>
    {options.map((o) => <option key={o} value={o}>{o}</option>)}
  </select>
);

export default ProjectList;