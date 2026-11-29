import React, { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FiPlus, FiLink, FiClock, FiUsers, FiBriefcase, FiActivity, FiX,
  FiArrowLeft,
} from "react-icons/fi";
import { MdOutlineCameraAlt, MdOutlineFileDownload, MdOutlineCancel } from "react-icons/md";
import dayjs from "dayjs";
import { projectsAPI, projectActivitiesAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

/* ---------- helpers ---------- */
const computeProgress = (start, end) => {
  if (!start || !end) return 0;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) return 0;
  const pct = ((Date.now() - s) / (e - s)) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
};

const StatusPill = ({ status, palette }) => {
  const map = {
    Active:   { bg: "rgba(16,185,129,.12)",  fg: "#059669", bd: "rgba(16,185,129,.3)" },
    InActive: { bg: "rgba(100,116,139,.12)", fg: "#64748b", bd: "rgba(100,116,139,.3)" },
    Pending:  { bg: "rgba(245,158,11,.12)",  fg: "#d97706", bd: "rgba(245,158,11,.3)" },
    Closed:   { bg: "rgba(244,63,94,.12)",   fg: "#e11d48", bd: "rgba(244,63,94,.3)" },
  };
  const c = map[status] || map.InActive;
  return (
    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border"
      style={{ background: c.bg, color: c.fg, borderColor: c.bd }}>
      {status || "—"}
    </span>
  );
};

/* ---------- component ---------- */
const ProjectDetail = ({ projectId, onBack }) => {
  const { themes, theme } = useTheme();
  const palette = {
    primary:      themes?.[theme]?.primary      || "#0098F1",
    primaryHover: themes?.[theme]?.primaryHover || "#0077c2",
    primarySoft:  themes?.[theme]?.primarySoft  || "rgba(0,152,241,.08)",
    primaryBorder:themes?.[theme]?.primaryBorder|| "rgba(0,152,241,.28)",
    primaryRing:  themes?.[theme]?.primaryRing  || "rgba(0,152,241,.18)",
  };

  const avatarFor = useCallback((name, image) => {
    if (image) return image;
    const hex = palette.primary.replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "?")}`;
  }, [palette.primary]);

  const { id: paramId } = useParams();
  const resolvedId =
    projectId || paramId || localStorage.getItem("HR_SELECTED_PROJECT_ID") || null;

  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [posting, setPosting] = useState(false);
  const [content, setContent] = useState("");
  const [progressValue, setProgressValue] = useState(0);
  const [alsoProgress, setAlsoProgress] = useState(false);
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);

  const fileRef = useRef(null);
  const imageRef = useRef(null);

  const load = useCallback(async () => {
    if (!resolvedId) { setLoading(false); return; }
    setLoading(true);
    try {
      const [p, a, m] = await Promise.all([
        projectsAPI.getById(resolvedId),
        projectActivitiesAPI.list(resolvedId),
        projectActivitiesAPI.members(resolvedId),
      ]);
      setProject(p.data);
      setProgressValue(p.data?.progress || 0);
      setActivities(Array.isArray(a.data) ? a.data : a.data?.activities || []);
      setMembers(Array.isArray(m.data?.members) ? m.data.members : Array.isArray(m.data) ? m.data : []);
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to load project");
    } finally { setLoading(false); }
  }, [resolvedId]);

  useEffect(() => { load(); }, [load]);

  const post = async () => {
    if (!content.trim()) return toast.error("Please type a message");
    setPosting(true);
    try {
      if (images.length || files.length) {
        const fd = new FormData();
        fd.append("content", content.trim());
        fd.append("activityType", "message");
        if (alsoProgress) fd.append("progress", String(progressValue));
        images.forEach((f) => fd.append("images", f));
        files.forEach((f) => fd.append("files", f));
        await projectActivitiesAPI.create(resolvedId, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        const payload = { content: content.trim(), activityType: "message", attachments: [] };
        if (alsoProgress) payload.progress = progressValue;
        await projectActivitiesAPI.create(resolvedId, payload);
      }
      toast.success("Activity posted");
      setShowModal(false);
      setContent(""); setFiles([]); setImages([]); setAlsoProgress(false);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to post");
    } finally { setPosting(false); }
  };

  /* ---------- render ---------- */
  if (loading) return <Loader palette={palette} label="Loading project..." />;
  if (!resolvedId) return <Empty label="No project selected." onBack={onBack} palette={palette} />;
  if (!project) return <Empty label="Project not found." onBack={onBack} palette={palette} />;

  const progress = Number(project.progress ?? computeProgress(project.startDate, project.endDate)) || 0;
  const leadName = project.teamLead?.name || "Unassigned";

  const card = "rounded-2xl border backdrop-blur-2xl shadow-lg";
  const cardStyle = { background: "var(--glass-bg)", borderColor: "var(--glass-border)" };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          {onBack && (
            <button onClick={onBack}
              className="inline-flex items-center gap-1 text-[11px] font-bold mb-1 hover:underline"
              style={{ color: palette.primary }}>
              <FiArrowLeft size={12} /> Back to Projects
            </button>
          )}
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Projects · Details
          </p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>
            {project.projectName || project.project_name}
          </h1>
        </div>
        <button onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:-translate-y-0.5"
          style={{
            background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryHover})`,
            color: "#fff",
            boxShadow: `0 10px 24px -10px ${palette.primaryRing}`,
          }}>
          <FiPlus size={16} /> Add Activity
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left */}
        <div className="space-y-6">
          <Section title="Project Info" icon={<FiBriefcase />} palette={palette} className={card} style={cardStyle}>
            <div className="mb-4">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-500">Progress</span>
                <span style={{ color: palette.primary }}>{progress}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: palette.primarySoft }}>
                <div className="h-full rounded-full transition-all"
                  style={{ width: `${progress}%`,
                    background: `linear-gradient(90deg, ${palette.primary}, ${palette.primaryHover})` }} />
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <KV label="Client" value={project.client?.name || "—"} />
              <KV label="Rate" value={project.rate ? `₹${project.rate}` : "—"} />
              <KV label="Priority" value={<StatusPill status={project.projectPriority} palette={palette} />} />
              <KV label="Deadline"
                value={<span className="font-semibold text-rose-500">
                  {project.endDate ? dayjs(project.endDate).format("DD MMM YYYY") : "—"}
                </span>} />
              <KV label="Status" value={<StatusPill status={project.status || "Active"} palette={palette} />} />
            </div>
          </Section>

          <Section title="Team Lead" icon={<FiUsers />} palette={palette} className={card} style={cardStyle}>
            <div className="flex items-center gap-4">
              <img src={avatarFor(leadName, project.teamLead?.profileImage)} alt={leadName}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-white/40" />
              <div>
                <p className="font-bold" style={{ color: "var(--glass-text)" }}>{leadName}</p>
                <p className="text-xs text-slate-500">{project.teamLead?.email || "—"}</p>
                <p className="text-[10px] font-bold uppercase mt-0.5" style={{ color: palette.primary }}>
                  {project.teamLead?.designation || "Lead"}
                </p>
              </div>
            </div>
          </Section>

          <Section title={`Team Members (${members.length})`} icon={<FiUsers />} palette={palette} className={card} style={cardStyle}>
            {members.length === 0
              ? <p className="text-sm text-slate-500">No members assigned.</p>
              : (
                <div className="space-y-3">
                  {members.map((m, i) => (
                    <div key={m.id ?? i} className="flex items-center gap-3">
                      <img src={avatarFor(m.name, m.profileImage)} alt={m.name}
                        className="w-9 h-9 rounded-full object-cover border border-white/40" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate" style={{ color: "var(--glass-text)" }}>{m.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{m.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
          </Section>
        </div>

        {/* Right — activity feed */}
        <div className={`lg:col-span-2 ${card} p-6`} style={cardStyle}>
          <h3 className="text-base font-bold mb-6 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
            <FiActivity style={{ color: palette.primary }} /> Project Activity
          </h3>

          {activities.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ background: palette.primarySoft }}>
                <FiActivity size={24} style={{ color: palette.primary }} />
              </div>
              <p className="text-sm text-slate-500">No activity yet. Post the first update!</p>
            </div>
          ) : (
            <div className="relative border-l ml-3 space-y-8 pb-4" style={{ borderColor: "var(--glass-border)" }}>
              {activities.map((a) => {
                const isSystem = !a.user;
                const name = a.user?.name || "System";
                const img = isSystem
                  ? "https://ui-avatars.com/api/?background=e2e8f0&color=475569&name=SYS"
                  : avatarFor(name, a.user?.profileImage);
                return (
                  <div key={a.id} className="relative pl-6">
                    <span className="absolute -left-[17px] top-0 w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shadow-md"
                      style={{ background: palette.primary, color: "#fff",
                        boxShadow: `0 0 0 4px var(--glass-bg)` }}>
                      {name.slice(0, 2).toUpperCase()}
                    </span>

                    <div className="p-4 rounded-xl border"
                      style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <img src={img} alt={name} className="w-6 h-6 rounded-full border border-white/40" />
                          <span className="font-bold text-sm" style={{ color: "var(--glass-text)" }}>{name}</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500 inline-flex items-center gap-1">
                          <FiClock size={10} /> {dayjs(a.createdAt).format("DD MMM YYYY, HH:mm")}
                        </span>
                      </div>
                      <p className="text-sm whitespace-pre-line" style={{ color: "var(--glass-text)" }}>{a.content}</p>

                      {a.attachments?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t"
                          style={{ borderColor: "var(--glass-border)" }}>
                          {a.attachments.map((att, i) => (
                            <div key={i} className="flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold"
                              style={{ background: palette.primarySoft, color: palette.primary,
                                border: `1px solid ${palette.primaryBorder}` }}>
                              {att.kind === "image" ? <MdOutlineCameraAlt size={12} /> : <FiLink size={12} />}
                              <span className="truncate max-w-[140px]">{att.name}</span>
                              <MdOutlineFileDownload size={12} className="ml-1 cursor-pointer hover:opacity-70" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)} title="Post Activity" palette={palette}>
          <textarea rows="4" value={content} onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening on this project?"
            className="w-full p-3 rounded-xl text-sm outline-none resize-none transition-all"
            style={{ background: "var(--glass-hover)", border: "1px solid var(--glass-border)", color: "var(--glass-text)" }} />

          <div className="flex gap-2 mt-4">
            <SoftBtn onClick={() => imageRef.current?.click()} palette={palette}>
              <MdOutlineCameraAlt size={14} /> Image
            </SoftBtn>
            <SoftBtn onClick={() => fileRef.current?.click()} palette={palette}>
              <FiLink size={14} /> File
            </SoftBtn>
            <input ref={imageRef} type="file" multiple accept="image/*" className="hidden"
              onChange={(e) => setImages((p) => [...p, ...Array.from(e.target.files)])} />
            <input ref={fileRef} type="file" multiple className="hidden"
              onChange={(e) => setFiles((p) => [...p, ...Array.from(e.target.files)])} />
          </div>

          {(images.length > 0 || files.length > 0) && (
            <div className="mt-3 space-y-1.5">
              {images.map((f, i) => (
                <FileRow key={`i${i}`} name={f.name} onRemove={() => setImages((p) => p.filter((_, x) => x !== i))} accent />
              ))}
              {files.map((f, i) => (
                <FileRow key={`f${i}`} name={f.name} onRemove={() => setFiles((p) => p.filter((_, x) => x !== i))} />
              ))}
            </div>
          )}

          <div className="pt-4 mt-4 border-t" style={{ borderColor: "var(--glass-border)" }}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={alsoProgress}
                onChange={(e) => setAlsoProgress(e.target.checked)}
                className="w-4 h-4 rounded" style={{ accentColor: palette.primary }} />
              <span className="text-sm font-bold" style={{ color: "var(--glass-text)" }}>
                Also update project progress
              </span>
            </label>
            {alsoProgress && (
              <div className="mt-3 pl-6">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-500">Progress</span>
                  <span style={{ color: palette.primary }}>{progressValue}%</span>
                </div>
                <input type="range" min="0" max="100" step="5" value={progressValue}
                  onChange={(e) => setProgressValue(Number(e.target.value))}
                  className="w-full" style={{ accentColor: palette.primary }} />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 mt-5">
            <GhostBtn onClick={() => setShowModal(false)}>Cancel</GhostBtn>
            <PrimaryBtn onClick={post} disabled={posting} palette={palette}>
              {posting ? "Posting..." : "Post Activity"}
            </PrimaryBtn>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* ---------- tiny building blocks ---------- */

const Section = ({ title, icon, children, palette, className = "", style = {} }) => (
  <div className={`${className} p-6`} style={style}>
    <h3 className="text-base font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
      <span style={{ color: palette.primary }}>{icon}</span> {title}
    </h3>
    {children}
  </div>
);

const KV = ({ label, value }) => (
  <div className="flex justify-between items-center gap-3">
    <span className="text-slate-500">{label}:</span>
    <span className="text-right" style={{ color: "var(--glass-text)" }}>{value}</span>
  </div>
);

const Loader = ({ palette, label }) => (
  <div className="p-10 flex flex-col items-center justify-center min-h-[400px]">
    <div className="w-9 h-9 border-4 border-t-transparent rounded-full animate-spin mb-4"
      style={{ borderColor: palette.primarySoft, borderTopColor: palette.primary }} />
    <p className="text-sm font-medium text-slate-500">{label}</p>
  </div>
);

const Empty = ({ label, onBack, palette }) => (
  <div className="p-10 text-center text-slate-500">
    {label}
    {onBack && (
      <div className="mt-3">
        <button onClick={onBack} className="font-bold text-sm" style={{ color: palette.primary }}>
          ← Back to Projects
        </button>
      </div>
    )}
  </div>
);

const Modal = ({ children, onClose, title, palette }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
    <div className="w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] backdrop-blur-2xl"
      style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
      <div className="p-5 border-b flex justify-between items-center" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>{title}</h2>
        <button onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 transition-colors">
          <FiX size={18} />
        </button>
      </div>
      <div className="p-6 overflow-y-auto">{children}</div>
    </div>
  </div>
);

const SoftBtn = ({ children, onClick, palette }) => (
  <button onClick={onClick}
    className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors"
    style={{ background: palette.primarySoft, color: palette.primary,
      border: `1px solid ${palette.primaryBorder}` }}>
    {children}
  </button>
);

const PrimaryBtn = ({ children, onClick, disabled, palette }) => (
  <button onClick={onClick} disabled={disabled}
    className="px-6 py-2 text-sm font-bold rounded-lg shadow-lg disabled:opacity-50 transition-all"
    style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryHover})`, color: "#fff" }}>
    {children}
  </button>
);

const GhostBtn = ({ children, onClick }) => (
  <button onClick={onClick}
    className="px-4 py-2 text-sm font-bold text-slate-500 hover:bg-white/10 rounded-lg transition-colors">
    {children}
  </button>
);

const FileRow = ({ name, onRemove, accent }) => (
  <div className="flex justify-between items-center px-3 py-1.5 rounded-lg text-xs"
    style={{
      background: accent ? "var(--glass-hover)" : "var(--glass-bg)",
      border: "1px solid var(--glass-border)",
      color: "var(--glass-text)",
    }}>
    <span className="truncate max-w-[70%]">{name}</span>
    <button onClick={onRemove}><MdOutlineCancel className="text-rose-500" /></button>
  </div>
);

export default ProjectDetail;