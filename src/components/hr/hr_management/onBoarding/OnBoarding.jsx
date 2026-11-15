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

// Reusable Form Field Component — MOVED OUTSIDE to keep focus stable while typing
const FormField = ({ label, name, type = "text", value, onChange, options, required = true, placeholder }) => (
  <div>
    <label className="block text-xs font-semibold text-slate-700 mb-1">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    {options ? (
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none transition-all cursor-pointer"
      >
        <option value="" disabled>— Select {label} —</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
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
        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none transition-all"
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
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Management
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Employee Onboarding</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Complete this form for new employees who are not currently on Spyd Technology.
          </p>
        </div>
        <button
          onClick={() => { setFormData(EMPTY_FORM); setEditIndex(null); setNewModal(true); }}
          className="flex items-center gap-2 bg-brand-gradient text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg transition-all"
        >
          <FiUserPlus size={16} /> Onboarding Request
        </button>
      </div>

      {/* ─── Table Card ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {savedData.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <div className="w-16 h-16 rounded-full bg-brand-gradient-soft flex items-center justify-center mb-4">
              <FiUserPlus size={28} className="text-brand" />
            </div>
            <h3 className="text-base font-semibold text-slate-700">No onboarding records yet</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm text-center">
              Click "Onboarding Request" to start adding new employees.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200">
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
                        className={`py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider ${
                          h === "Actions" ? "text-right" : ""
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentRecords.map((record, localIdx) => {
                    const globalIdx = indexOfFirstRecord + localIdx;
                    return (
                      <tr key={globalIdx} className="hover:bg-slate-50/70 transition-colors group">
                        <td className="py-3 px-4 font-semibold text-slate-800">{record.firstName || "—"}</td>
                        <td className="py-3 px-4 text-slate-700">{record.lastName || "—"}</td>
                        <td className="py-3 px-4 text-slate-600">{record.personalEmail || "—"}</td>
                        <td className="py-3 px-4 text-slate-600">{record.companyEmail || "—"}</td>
                        <td className="py-3 px-4 text-slate-600">{record.estStartDate || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 capitalize">{record.department || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 capitalize">{record.workLocation || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 capitalize">{record.employeeType || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 capitalize">{record.shift || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 capitalize">{record.workSchedulePolicy || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 capitalize">{record.holidayPolicy || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 capitalize">{record.attendanceSource || "—"}</td>
                        <td className="py-3 px-4 text-slate-600">{record.jobTitle || "—"}</td>
                        <td className="py-3 px-4 font-semibold text-slate-800">{record.ctc ? `₹${Number(record.ctc).toLocaleString()}` : "—"}</td>
                        <td className="py-3 px-4 text-slate-600 max-w-[200px] truncate" title={record.jobDescription}>{record.jobDescription || "—"}</td>
                        <td className="py-3 px-4 text-slate-600 max-w-[200px] truncate" title={record.assetDescription}>{record.assetDescription || "—"}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-brand-gradient-soft text-brand">
                            {record.employeeID || "—"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => openEditModal(globalIdx)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)] transition-colors"
                              title="Edit"
                            >
                              <FiEdit2 size={15} />
                            </button>
                            <button
                              onClick={() => openDeleteModal(globalIdx)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-50 transition-colors"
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
            <div className="px-5 py-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/40">
              <div className="text-xs font-semibold text-slate-500">
                Total: <span className="text-slate-900">{savedData.length}</span> records
              </div>
              <div className="text-xs font-semibold text-slate-500">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                >
                  <FaAngleLeft />
                </button>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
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
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FiUserPlus className="text-brand" />
                  {editIndex !== null ? "Edit Onboarding Record" : "New Onboarding Record"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Fill in the following information to proceed with onboarding
                </p>
              </div>
              <button
                onClick={handleCancel}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors flex-shrink-0"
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
              <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex-shrink-0">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-brand-gradient shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg transition-all"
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
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <FiTrash2 size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Delete Record</h2>
            <p className="text-sm text-slate-500 mb-6">Are you sure you want to delete this onboarding record? This cannot be undone.</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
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
          <div className="flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl">
            <FiCheckCircle className="text-emerald-400" size={18} />
            <span className="text-sm font-semibold">{successMsg}</span>
            <button onClick={() => setSuccessMsg("")} className="ml-2 text-white/60 hover:text-white transition-colors">
              <FiX size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnBoarding;