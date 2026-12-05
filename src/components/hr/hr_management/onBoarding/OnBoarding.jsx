import React, { useState } from "react";
import { FiMail, FiEdit2, FiTrash2, FiX, FiPlusCircle, FiCheckCircle, FiUserPlus } from "react-icons/fi";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";
import { useTheme } from "../../../../context/ThemeContext";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  personalEmail: "",
  companyEmail: "",
  estStartDate: "",
  department: "",
  workLocation: "",
  employeeType: "",
  shift: "",
  workSchedulePolicy: "",
  holidayPolicy: "",
  attendanceSource: "",
  jobTitle: "",
  ctc: "",
  jobDescription: "",
  assetDescription: "",
  employeeID: "",
};

// Reusable Form Field Component
const FormField = ({ label, name, type = "text", value, onChange, options, required = true, placeholder }) => (
  <div>
    <label className="block text-xs font-semibold mb-1" style={{ color: "var(--glass-text)" }}>
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    {options ? (
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full h-10 px-3 rounded-lg text-sm outline-none transition-all cursor-pointer backdrop-blur-md"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          color: "var(--glass-text)",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "var(--primary)";
          e.target.style.boxShadow = "0 0 0 3px rgba(var(--primary-rgb), 0.15)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "var(--glass-border)";
          e.target.style.boxShadow = "none";
        }}
      >
        <option value="" disabled style={{ color: "#64748b" }}>— Select {label} —</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} style={{ color: "#0f172a" }}>{o.label}</option>
        ))}
      </select>
    ) : (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full h-10 px-3 rounded-lg text-sm placeholder:text-slate-400 outline-none transition-all backdrop-blur-md"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          color: "var(--glass-text)",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "var(--primary)";
          e.target.style.boxShadow = "0 0 0 3px rgba(var(--primary-rgb), 0.15)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "var(--glass-border)";
          e.target.style.boxShadow = "none";
        }}
      />
    )}
  </div>
);

const OnBoarding = () => {
  const { theme, themes } = useTheme();
  const primaryHex = (themes[theme]?.primary || "#0098F1").replace("#", "");

  const [newModal, setNewModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [savedData, setSavedData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setFormData(EMPTY_FORM);
    setEditIndex(null);
    setNewModal(false);
  };

  const handleSave = (e) => {
    e?.preventDefault();
    if (editIndex !== null) {
      setSavedData((prev) =>
        prev.map((item, index) => (index === editIndex ? formData : item))
      );
      setSuccessMsg("Onboarding record updated successfully!");
    } else {
      setSavedData((prev) => [...prev, formData]);
      setSuccessMsg("Onboarding record added successfully!");
    }
    setFormData(EMPTY_FORM);
    setEditIndex(null);
    setNewModal(false);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = savedData.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.max(1, Math.ceil(savedData.length / recordsPerPage));

  const openEditModal = (globalIndex) => {
    setFormData(savedData[globalIndex]);
    setEditIndex(globalIndex);
    setNewModal(true);
  };

  const openDeleteModal = (globalIndex) => {
    setDeleteIndex(globalIndex);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = () => {
    setSavedData((prev) => prev.filter((_, index) => index !== deleteIndex));
    setIsDeleteModalOpen(false);
    setDeleteIndex(null);
    setSuccessMsg("Onboarding record deleted successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto app-bg-tint rounded-2xl">
      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--glass-text-muted)" }}>
            HR · Management
          </p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>Employee Onboarding</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
            Complete this form for new employees who are not currently on Spyd Technology.
          </p>
        </div>
        <button
          onClick={() => { setFormData(EMPTY_FORM); setEditIndex(null); setNewModal(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] text-white"
        >
          <FiUserPlus size={16} /> Onboarding Request
        </button>
      </div>

      {/* ─── Table Card ─── */}
      <div className="rounded-2xl shadow-sm overflow-hidden backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
        {savedData.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
              <FiUserPlus size={28} />
            </div>
            <h3 className="text-base font-semibold" style={{ color: "var(--glass-text)" }}>No onboarding records yet</h3>
            <p className="text-sm mt-1 max-w-sm text-center" style={{ color: "var(--glass-text-muted)" }}>
              Click "Onboarding Request" to start adding new employees.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="border-b" style={{ background: "rgba(0,0,0,0.05)", borderColor: "var(--glass-border)" }}>
                  <tr>
                    {[
                      "First Name", "Last Name", "Personal Email", "Company Email",
                      "Est. Start Date", "Department", "Work Location", "Employee Type",
                      "Shift", "Work Schedule", "Holiday Policy", "Attendance Source",
                      "Job Title", "CTC", "Job Description", "Asset Description",
                      "Employee ID", "Actions"
                    ].map((h) => (
                      <th
                        key={h}
                        className={`py-3 px-4 text-[11px] font-bold uppercase tracking-wider ${
                          h === "Actions" ? "text-right" : ""
                        }`}
                        style={{ color: "var(--glass-text-muted)" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
                  {currentRecords.map((record, localIdx) => {
                    const globalIdx = indexOfFirstRecord + localIdx;
                    return (
                      <tr key={globalIdx} className="transition-colors hover:bg-black/5">
                        <td className="py-3 px-4 font-semibold" style={{ color: "var(--glass-text)" }}>{record.firstName || "—"}</td>
                        <td className="py-3 px-4" style={{ color: "var(--glass-text)" }}>{record.lastName || "—"}</td>
                        <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{record.personalEmail || "—"}</td>
                        <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{record.companyEmail || "—"}</td>
                        <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{record.estStartDate || "—"}</td>
                        <td className="py-3 px-4 capitalize opacity-80" style={{ color: "var(--glass-text)" }}>{record.department || "—"}</td>
                        <td className="py-3 px-4 capitalize opacity-80" style={{ color: "var(--glass-text)" }}>{record.workLocation || "—"}</td>
                        <td className="py-3 px-4 capitalize opacity-80" style={{ color: "var(--glass-text)" }}>{record.employeeType || "—"}</td>
                        <td className="py-3 px-4 capitalize opacity-80" style={{ color: "var(--glass-text)" }}>{record.shift || "—"}</td>
                        <td className="py-3 px-4 capitalize opacity-80" style={{ color: "var(--glass-text)" }}>{record.workSchedulePolicy || "—"}</td>
                        <td className="py-3 px-4 capitalize opacity-80" style={{ color: "var(--glass-text)" }}>{record.holidayPolicy || "—"}</td>
                        <td className="py-3 px-4 capitalize opacity-80" style={{ color: "var(--glass-text)" }}>{record.attendanceSource || "—"}</td>
                        <td className="py-3 px-4 opacity-80" style={{ color: "var(--glass-text)" }}>{record.jobTitle || "—"}</td>
                        <td className="py-3 px-4 font-semibold" style={{ color: "var(--glass-text)" }}>{record.ctc ? `₹${Number(record.ctc).toLocaleString()}` : "—"}</td>
                        <td className="py-3 px-4 max-w-[200px] truncate" title={record.jobDescription} style={{ color: "var(--glass-text-muted)" }}>{record.jobDescription || "—"}</td>
                        <td className="py-3 px-4 max-w-[200px] truncate" title={record.assetDescription} style={{ color: "var(--glass-text-muted)" }}>{record.assetDescription || "—"}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex px-2 py-0.5 rounded text-xs font-semibold" style={{ background: "rgba(var(--primary-rgb), 0.1)", color: "var(--primary)" }}>
                            {record.employeeID || "—"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => openEditModal(globalIdx)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[rgba(var(--primary-rgb),0.1)]"
                              style={{ color: "var(--primary)" }}
                              title="Edit"
                            >
                              <FiEdit2 size={15} />
                            </button>
                            <button
                              onClick={() => openDeleteModal(globalIdx)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-rose-50/50"
                              style={{ color: "#e11d48" }}
                              title="Delete"
                            >
                              <FiTrash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ─── Pagination ─── */}
            <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3" style={{ background: "rgba(0,0,0,0.02)", borderColor: "var(--glass-border)" }}>
              <div className="text-xs font-semibold" style={{ color: "var(--glass-text-muted)" }}>
                Total: <span style={{ color: "var(--glass-text)" }}>{savedData.length}</span> records
              </div>
              <div className="text-xs font-semibold" style={{ color: "var(--glass-text-muted)" }}>
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                >
                  <FaAngleLeft />
                </button>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}
                >
                  <FaAngleRight />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ─── Add/Edit Modal ─── */}
      {newModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b flex-shrink-0" style={{ borderColor: "var(--glass-border)" }}>
              <div>
                <h2 className="text-lg font-bold flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
                  <FiUserPlus style={{ color: "var(--primary)" }} />
                  {editIndex !== null ? "Edit Onboarding Record" : "New Onboarding Record"}
                </h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
                  Fill in the following information to proceed with onboarding
                </p>
              </div>
              <button
                onClick={handleCancel}
                className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 hover:bg-black/5"
                style={{ color: "var(--glass-text-muted)" }}
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSave} className="flex flex-col overflow-hidden flex-1">
              <div className="p-6 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                  <FormField label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Enter First Name" />
                  <FormField label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Enter Last Name" />
                  <FormField label="Personal Email" name="personalEmail" type="email" value={formData.personalEmail} onChange={handleChange} placeholder="Enter Email Address" />
                  <FormField label="Company Email" name="companyEmail" type="email" value={formData.companyEmail} onChange={handleChange} placeholder="Enter Email Address" />
                  <FormField label="Est. Start Date" name="estStartDate" type="date" value={formData.estStartDate} onChange={handleChange} />
                  <FormField label="Department" name="department" value={formData.department} onChange={handleChange} options={[
                    { value: "hr", label: "HR" },
                    { value: "engineering", label: "Engineering" },
                    { value: "marketing", label: "Marketing" },
                  ]} />
                  <FormField label="Work Location" name="workLocation" value={formData.workLocation} onChange={handleChange} options={[
                    { value: "office", label: "Office" },
                    { value: "remote", label: "Remote" },
                    { value: "hybrid", label: "Hybrid" },
                  ]} />
                  <FormField label="Employee Type" name="employeeType" value={formData.employeeType} onChange={handleChange} options={[
                    { value: "full-time", label: "Full-Time" },
                    { value: "part-time", label: "Part-Time" },
                    { value: "contract", label: "Contract" },
                  ]} />
                  <FormField label="Shift" name="shift" value={formData.shift} onChange={handleChange} options={[
                    { value: "morning", label: "Morning" },
                    { value: "afternoon", label: "Afternoon" },
                    { value: "night", label: "Night" },
                  ]} />
                  <FormField label="Work Schedule Policy" name="workSchedulePolicy" value={formData.workSchedulePolicy} onChange={handleChange} options={[
                    { value: "flexible", label: "Flexible" },
                    { value: "fixed", label: "Fixed" },
                    { value: "hybrid", label: "Hybrid" },
                  ]} />
                  <FormField label="Holiday Policy" name="holidayPolicy" value={formData.holidayPolicy} onChange={handleChange} options={[
                    { value: "paid", label: "Paid" },
                    { value: "unpaid", label: "Unpaid" },
                    { value: "none", label: "None" },
                  ]} />
                  <FormField label="Attendance Source" name="attendanceSource" value={formData.attendanceSource} onChange={handleChange} options={[
                    { value: "biometric", label: "Biometric" },
                    { value: "manual", label: "Manual" },
                    { value: "system", label: "System" },
                  ]} />
                  <FormField label="Job Title" name="jobTitle" value={formData.jobTitle} onChange={handleChange} placeholder="Enter Job Title" />
                  <FormField label="Cost To Company (CTC)" name="ctc" value={formData.ctc} onChange={handleChange} placeholder="Enter CTC" />
                  <FormField label="Job Description" name="jobDescription" value={formData.jobDescription} onChange={handleChange} placeholder="Enter Job Description" />
                  <FormField label="Asset Description" name="assetDescription" value={formData.assetDescription} onChange={handleChange} placeholder="Enter Asset Description" required={false} />
                  <FormField label="Employee ID" name="employeeID" value={formData.employeeID} onChange={handleChange} placeholder="Enter Employee ID" required={false} />
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-2 px-6 py-4 border-t flex-shrink-0" style={{ borderColor: "var(--glass-border)", background: "rgba(0,0,0,0.02)" }}>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-black/5"
                  style={{ color: "var(--glass-text)" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-lg text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)]"
                >
                  {editIndex !== null ? "Save Changes" : "Add Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── Delete Modal ─── */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in-95 duration-200 backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(225,29,72,0.1)", color: "#e11d48" }}>
              <FiTrash2 size={24} />
            </div>
            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--glass-text)" }}>Delete Record</h2>
            <p className="text-sm mb-6" style={{ color: "var(--glass-text-muted)" }}>Are you sure you want to delete this onboarding record? This cannot be undone.</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors hover:bg-black/5"
                style={{ color: "var(--glass-text)", background: "rgba(0,0,0,0.05)" }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition-colors shadow-sm shadow-rose-500/20"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Success Toast ─── */}
      {successMsg && (
        <div className="fixed bottom-6 right-6 z-[60] animate-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-xl" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--glass-text)" }}>
            <FiCheckCircle className="text-emerald-500" size={18} />
            <span className="text-sm font-semibold">{successMsg}</span>
            <button onClick={() => setSuccessMsg("")} className="ml-2 opacity-60 hover:opacity-100 transition-colors">
              <FiX size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnBoarding;