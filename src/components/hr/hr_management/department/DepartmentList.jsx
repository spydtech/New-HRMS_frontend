import React, { useState } from "react";
import { FiPlusCircle, FiEdit, FiTrash2, FiX, FiCheckCircle, FiBriefcase, FiUser, FiUsers } from "react-icons/fi";
import { useTheme } from "../../../../context/ThemeContext";

const initialData = [
  {
    id: 1,
    dp: "https://via.placeholder.com/40",
    name: "John Doe",
    email: "john@example.com",
    phone: "123-456-7890",
    employeeId: "EMP001",
    joiningDate: "2023-01-01",
    role: "Developer",
    leaveType: "Sick Leave",
    date: "2023-05-15",
    reason: "Fever",
    department: "Engineering",
    departmentHead: "Jack Johnson",
    totalEmployees: 10,
  },
  {
    id: 2,
    dp: "https://via.placeholder.com/40",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "098-765-4321",
    employeeId: "EMP002",
    joiningDate: "2023-02-01",
    role: "Designer",
    leaveType: "Casual Leave",
    date: "2023-07-20",
    reason: "Travel",
    department: "Design",
    departmentHead: "Emma Watson",
    totalEmployees: 8,
  },
];

function DepartmentList() {
  const { theme, themes } = useTheme();
  const primaryHex = (themes[theme]?.primary || "#0098F1").replace("#", "");

  const [showModal, setShowModal] = useState(false);
  const [departmentName, setDepartmentName] = useState("");
  const [departmentHead, setDepartmentHead] = useState("");
  const [totalEmployees, setTotalEmployees] = useState("");
  const [departments, setDepartments] = useState(initialData);
  const [editId, setEditId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errors, setErrors] = useState({});

  const handleAddDepartment = () => {
    setEditId(null);
    setDepartmentName("");
    setDepartmentHead("");
    setTotalEmployees("");
    setErrors({});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setDepartmentName("");
    setDepartmentHead("");
    setTotalEmployees("");
    setErrors({});
  };

  const handleSaveDepartment = () => {
    const newErrors = {};
    if (!departmentName) newErrors.departmentName = "Department Name is required.";
    if (!departmentHead) newErrors.departmentHead = "Department Head is required.";
    if (!totalEmployees) newErrors.totalEmployees = "Total Employees is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editId !== null) {
      setDepartments(
        departments.map((department) =>
          department.id === editId
            ? {
                ...department,
                department: departmentName,
                departmentHead: departmentHead,
                totalEmployees: parseInt(totalEmployees, 10) || 0,
              }
            : department
        )
      );
      setSuccessMsg("Department Updated Successfully");
    } else {
      const newId =
        departments.length > 0 ? departments[departments.length - 1].id + 1 : 1;
      const newDepartment = {
        id: newId,
        dp: "https://via.placeholder.com/40",
        department: departmentName,
        departmentHead: departmentHead,
        totalEmployees: parseInt(totalEmployees, 10) || 0,
      };
      setDepartments([...departments, newDepartment]);
      setSuccessMsg("Department Added Successfully");
    }
    handleCloseModal();
  };

  const handleEdit = (id) => {
    const departmentToEdit = departments.find((department) => department.id === id);
    if (departmentToEdit) {
      setEditId(id);
      setDepartmentName(departmentToEdit.department);
      setDepartmentHead(departmentToEdit.departmentHead);
      setTotalEmployees(departmentToEdit.totalEmployees);
      setErrors({});
      setShowModal(true);
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this department?")) return;
    setDepartments(departments.filter((department) => department.id !== id));
    setSuccessMsg("Department Deleted Successfully");
  };

  return (
    <div id="main" className="min-h-screen p-4 mt-4 max-w-[1600px] mx-auto app-bg-tint rounded-2xl">

      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Management
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Departments</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage company departments, heads, and employee counts.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddDepartment}
          className="flex items-center gap-2 bg-brand-gradient text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg transition-all"
        >
          <FiPlusCircle size={16} /> Add Department
        </button>
      </div>

      {/* ─── Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {["Department Name", "Department Head", "Total Employees", "Actions"].map((h) => (
                  <th
                    key={h}
                    className={`py-4 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider ${
                      h === "Actions" ? "text-right" : ""
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {departments.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <FiBriefcase size={32} className="mb-3 opacity-20" />
                      <p className="text-sm font-medium text-slate-600">No departments yet</p>
                      <p className="text-xs mt-1">Click "Add Department" to create one.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                departments.map((department) => (
                  <tr
                    key={department.id}
                    className="hover:bg-slate-50/70 transition-colors group"
                  >
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-brand-gradient-soft text-brand flex items-center justify-center font-bold flex-shrink-0">
                          <FiBriefcase size={16} />
                        </div>
                        <span className="font-semibold text-slate-800">
                          {department.department}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-slate-600 font-medium">
                      {department.departmentHead}
                    </td>
                    <td className="py-3 px-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                        <FiUsers size={12} /> {department.totalEmployees}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(department.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)] transition-colors"
                          title="Edit"
                        >
                          <FiEdit size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(department.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Add/Edit Modal ─── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FiBriefcase className="text-brand" /> {editId ? "Edit Department" : "Add New Department"}
              </h2>
              <button
                onClick={handleCloseModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="departmentName">
                  Department Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="departmentName"
                  value={departmentName}
                  onChange={(e) => setDepartmentName(e.target.value)}
                  placeholder="e.g. Engineering"
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none text-sm transition-all"
                />
                {errors.departmentName && (
                  <p className="text-rose-600 text-xs mt-1 font-medium">{errors.departmentName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="departmentHead">
                  Department Head <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="departmentHead"
                  value={departmentHead}
                  onChange={(e) => setDepartmentHead(e.target.value)}
                  placeholder="e.g. Jack Johnson"
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none text-sm transition-all"
                />
                {errors.departmentHead && (
                  <p className="text-rose-600 text-xs mt-1 font-medium">{errors.departmentHead}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="totalEmployees">
                  Total Employees <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  id="totalEmployees"
                  value={totalEmployees}
                  onChange={(e) => setTotalEmployees(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none text-sm transition-all"
                />
                {errors.totalEmployees && (
                  <p className="text-rose-600 text-xs mt-1 font-medium">{errors.totalEmployees}</p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveDepartment}
                className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-brand-gradient shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg transition-all"
              >
                {editId ? "Save Changes" : "Add Department"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Success Overlay ─── */}
      {successMsg && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-8 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-brand-gradient-soft flex items-center justify-center mx-auto mb-4">
              <FiCheckCircle className="text-brand" size={32} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">{successMsg}</h2>
            <button
              onClick={() => setSuccessMsg("")}
              className="w-full mt-4 py-2.5 rounded-lg bg-brand-gradient text-white text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DepartmentList;