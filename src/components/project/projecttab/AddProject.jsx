import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { FiUploadCloud, FiX, FiBriefcase, FiCalendar, FiFileText } from "react-icons/fi";
import { clientsAPI, teamsAPI, employeesAPI, projectsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

const EMPTY_FORM = {
  projectName: "", clientId: "", startDate: "", endDate: "",
  projectPriority: "", rate: "", rateType: "", teamLeadId: "",
  teamId: "", projectImage: "", projectDescription: "",
};

const empKey = (e) => {
  if (e == null) return null;
  const raw = e.id ?? e.ID;
  const n = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(n) ? n : null;
};

const AddProject = ({ onBack }) => {
  const { themes, theme } = useTheme();
  const t = themes[theme] || {};
  const primary = t.primary || "#0098F1";
  const primaryHover = t.primaryHover || "#0077c2";
  const primarySoft = t.primarySoft || "rgba(0,152,241,0.08)";
  const primaryBorder = t.primaryBorder || "rgba(0,152,241,0.25)";
  const primaryRing = t.primaryRing || "rgba(0,152,241,0.15)";

  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [clients, setClients] = useState([]);
  const [teams, setTeams] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoadingOptions(true);
      try {
        const [clientsRes, teamsRes, employeesRes] = await Promise.all([
          clientsAPI.getAll(), teamsAPI.getAll(), employeesAPI.getAll(),
        ]);
        if (cancelled) return;
        setClients(Array.isArray(clientsRes.data) ? clientsRes.data : []);
        setTeams(Array.isArray(teamsRes.data) ? teamsRes.data : []);
        setEmployees(Array.isArray(employeesRes.data) ? employeesRes.data : []);
      } catch { toast.error("Failed to load options"); }
      finally { if (!cancelled) setLoadingOptions(false); }
    })();
    return () => { cancelled = true; };
  }, []);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setFormData((prev) => ({ ...prev, projectImage: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.projectName.trim() || !formData.clientId || !formData.teamId || !formData.teamLeadId) {
      return toast.error("Please fill all required fields (Name, Client, Team, Lead)");
    }
    const payload = {
      projectName: formData.projectName.trim(),
      clientId: Number(formData.clientId),
      teamId: Number(formData.teamId),
      teamLeadId: Number(formData.teamLeadId),
      startDate: formData.startDate || null,
      endDate: formData.endDate || null,
      projectPriority: formData.projectPriority || "Medium",
      rate: formData.rate ? Number(formData.rate) : null,
      rateType: formData.rateType || null,
      projectImage: formData.projectImage || null,
      description: formData.projectDescription.trim() || null,
    };
    setSaving(true);
    try {
      await projectsAPI.create(payload);
      toast.success("Project created successfully");
      setFormData(EMPTY_FORM);
      if (onBack) onBack();
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(Array.isArray(detail) ? detail.map((d) => d.msg).join(" | ") : detail || "Failed to create project");
    } finally { setSaving(false); }
  };

  const inputStyle = {
    background: "var(--glass-hover)",
    border: "1px solid var(--glass-border)",
    color: "var(--glass-text)",
  };

  const InputField = ({ label, name, type = "text", required, placeholder }) => (
    <div>
      <label className="block text-xs font-bold mb-1.5 text-slate-500">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input type={type} name={name} required={required} placeholder={placeholder}
        value={formData[name]} onChange={handleChange}
        className="w-full h-11 px-3 rounded-xl text-sm outline-none transition-all"
        style={inputStyle} />
    </div>
  );

  const SelectField = ({ label, name, options, required, placeholder }) => (
    <div>
      <label className="block text-xs font-bold mb-1.5 text-slate-500">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <select name={name} required={required} value={formData[name]} onChange={handleChange}
        disabled={loadingOptions}
        className="w-full h-11 px-3 rounded-xl text-sm outline-none transition-all cursor-pointer disabled:opacity-60"
        style={inputStyle}>
        <option value="">{loadingOptions ? "Loading..." : placeholder}</option>
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    </div>
  );

  return (
    <div className="p-4 mt-4 min-h-screen max-w-4xl mx-auto pb-20">
      <div className="mb-6">
        {onBack && (
          <button onClick={onBack} className="text-[11px] font-bold mb-1 hover:underline" style={{ color: primary }}>
            ← Back to Projects
          </button>
        )}
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">Projects</p>
        <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>Create New Project</h1>
      </div>

      <form onSubmit={handleSubmit}
        className="rounded-2xl border backdrop-blur-2xl shadow-xl overflow-hidden"
        style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>

        <div className="p-6 border-b" style={{ borderColor: "var(--glass-border)" }}>
          <h2 className="text-sm font-bold mb-5 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
            <FiBriefcase style={{ color: primary }} /> Basic Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <InputField label="Project Name" name="projectName" required placeholder="e.g. Website Redesign" />
            </div>
            <SelectField label="Client" name="clientId" required placeholder="— Select Client —"
              options={clients.map((c) => ({ value: c.id, label: `${c.name} (${c.email})` }))} />
            <SelectField label="Assigned Team" name="teamId" required placeholder="— Select Team —"
              options={teams.map((tm) => ({ value: tm.id, label: tm.teamName }))} />
            <SelectField label="Team Lead" name="teamLeadId" required placeholder="— Select Lead —"
              options={employees.filter((e) => empKey(e)).map((e) => ({ value: empKey(e), label: `${e.name} (${e.email})` }))} />
            <SelectField label="Priority" name="projectPriority" placeholder="— Select Priority —"
              options={[
                { value: "Low", label: "Low" }, { value: "Medium", label: "Medium" },
                { value: "High", label: "High" }, { value: "Urgent", label: "Urgent" },
              ]} />
          </div>
        </div>

        <div className="p-6 border-b" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
          <h2 className="text-sm font-bold mb-5 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
            <FiCalendar style={{ color: primary }} /> Timeline & Budget
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField label="Start Date" name="startDate" type="date" />
            <InputField label="Deadline" name="endDate" type="date" />
            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-500">Rate (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                <input type="number" name="rate" value={formData.rate} onChange={handleChange}
                  placeholder="0.00"
                  className="w-full h-11 pl-8 pr-3 rounded-xl text-sm outline-none transition-all"
                  style={inputStyle} />
              </div>
            </div>
            <SelectField label="Rate Type" name="rateType" placeholder="— Select Type —"
              options={[
                { value: "Hourly", label: "Hourly" }, { value: "Daily", label: "Daily" },
                { value: "Weekly", label: "Weekly" }, { value: "Monthly", label: "Monthly" },
                { value: "Fixed", label: "Fixed" },
              ]} />
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-sm font-bold mb-5 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
            <FiFileText style={{ color: primary }} /> Description & Media
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-500">Project Description</label>
              <textarea name="projectDescription" required value={formData.projectDescription}
                onChange={handleChange} rows="4"
                className="w-full p-3 rounded-xl text-sm outline-none resize-none transition-all"
                style={inputStyle}
                placeholder="Describe the project goals..." />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-500">Project Cover Image</label>
              <div className="relative border-2 border-dashed rounded-xl p-6 transition-all flex flex-col items-center justify-center text-center cursor-pointer group"
                style={{ borderColor: primaryBorder, background: primarySoft }}>
                <input type="file" accept="image/*" onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <FiUploadCloud size={24} className="mb-2 transition-colors" style={{ color: primary }} />
                <p className="text-sm font-semibold" style={{ color: "var(--glass-text)" }}>
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 5MB</p>
              </div>
              {formData.projectImage && (
                <div className="relative mt-4 inline-block">
                  <img src={formData.projectImage} alt="Preview"
                    className="h-32 rounded-lg border border-white/40 object-cover" />
                  <button type="button" onClick={() => setFormData((prev) => ({ ...prev, projectImage: "" }))}
                    className="absolute -top-2 -right-2 bg-rose-500 text-white p-1 rounded-full shadow-md hover:bg-rose-600 transition-colors">
                    <FiX size={12} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 border-t flex justify-end gap-3" style={{ borderColor: "var(--glass-border)", background: "var(--glass-hover)" }}>
          <button type="button" onClick={() => setFormData(EMPTY_FORM)}
            className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:bg-white/10 transition-colors">
            Clear Form
          </button>
          <button type="submit" disabled={saving}
            className="px-8 py-2.5 rounded-xl text-sm font-bold shadow-lg disabled:opacity-60 transition-all"
            style={{ background: `linear-gradient(135deg, ${primary}, ${primaryHover})`, color: "#fff", boxShadow: `0 10px 24px -10px ${primaryRing}` }}>
            {saving ? "Creating..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProject;