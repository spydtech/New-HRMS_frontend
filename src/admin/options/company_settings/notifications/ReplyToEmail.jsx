// import React, { useState } from "react";
// import { FaPencilAlt } from "react-icons/fa";

// const initialEmails = {
//   leaves: "leaves@company.com",
//   timesheets: "timesheets@company.com",
//   payroll: "payroll@company.com",
//   expenses: "expenses@company.com",
//   projects: "projects@company.com",
//   itDeclarations: "it@company.com",
//   employees: "employees@company.com",
//   employeeCompensation: "compensation@company.com",
//   employeeOnboarding: "onboarding@company.com",
//   companyPolicy: "policy@company.com",
// };

// function ReplyToEmail() {
//   const [emails, setEmails] = useState(initialEmails);
//   const [editingField, setEditingField] = useState(null);

//   const handleEmailChange = (e, field) => {
//     setEmails({ ...emails, [field]: e.target.value });
//   };

//   const handleEdit = (field) => {
//     setEditingField(field);
//   };

//   const handleBlur = (field) => {
//     setEditingField(null);
//     logActivity(`Updated email for ${field}`);
//   };

//   const logActivity = (action) => {
//     const timestamp = new Date().toLocaleString();
//     const admin = "Mounika Ch"; // Default admin name
//     const activity = { timestamp, admin, action };

//     let activityLog =
//       JSON.parse(localStorage.getItem("activityLogReplyMail")) || [];
//     activityLog.push(activity);
//     localStorage.setItem("activityLogReplyMail", JSON.stringify(activityLog));
//   };

//   const renderInputField = (label, field) => (
//     <div className="flex items-center mb-2 justify-between">
//       <label className="w-48 font-semibold text-[#e65f2b]">{label}</label>
//       <div className="flex w-96 items-center border border-[#e65f2b] rounded-md p-2">
//         <input
//           type="text"
//           value={emails[field]}
//           onChange={(e) => handleEmailChange(e, field)}
//           onBlur={() => handleBlur(field)}
//           readOnly={editingField !== field}
//           className={`flex-1 w-96 text-[#e65f2b] bg-transparent focus:outline-none ${
//             editingField === field
//               ? "border-b-2 border-[#e65f2b]"
//               : "cursor-pointer"
//           }`}
//         />
//         <FaPencilAlt
//           className="ml-2 text-[#e65f2b] cursor-pointer"
//           onClick={() => handleEdit(field)}
//         />
//       </div>
//     </div>
//   );

//   return (
//     <div className="ml-20 p-5">
//       {renderInputField("Leaves", "leaves")}
//       {renderInputField("Timesheets", "timesheets")}
//       {renderInputField("Payroll", "payroll")}
//       {renderInputField("Expenses", "expenses")}
//       {renderInputField("Projects", "projects")}
//       {renderInputField("IT Declarations", "itDeclarations")}
//       {renderInputField("Employees", "employees")}
//       {renderInputField("Employee Compensation", "employeeCompensation")}
//       {renderInputField("Employee Onboarding", "employeeOnboarding")}
//       {renderInputField("Company Policy", "companyPolicy")}
//     </div>
//   );
// }

// export default ReplyToEmail;

// src/admin/options/company_settings/notifications/ReplyToEmail.jsx
import React, { useMemo, useState } from "react";
import { FaPencilAlt, FaCheck, FaTimes } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

const INITIAL_EMAILS = {
  leaves: "leaves@company.com",
  timesheets: "timesheets@company.com",
  payroll: "payroll@company.com",
  expenses: "expenses@company.com",
  projects: "projects@company.com",
  itDeclarations: "it@company.com",
  employees: "employees@company.com",
  employeeCompensation: "compensation@company.com",
  employeeOnboarding: "onboarding@company.com",
  companyPolicy: "policy@company.com",
};

const FIELD_LABELS = {
  leaves: "Leaves",
  timesheets: "Timesheets",
  payroll: "Payroll",
  expenses: "Expenses",
  projects: "Projects",
  itDeclarations: "IT Declarations",
  employees: "Employees",
  employeeCompensation: "Employee Compensation",
  employeeOnboarding: "Employee Onboarding",
  companyPolicy: "Company Policy",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const logActivity = (action) => {
  const timestamp = new Date().toLocaleString();
  const admin = "Mounika Ch";
  try {
    const activityLog =
      JSON.parse(localStorage.getItem("activityLogReplyMail")) || [];
    activityLog.push({ timestamp, admin, action });
    localStorage.setItem("activityLogReplyMail", JSON.stringify(activityLog));
  } catch {
    /* ignore */
  }
};

function ReplyToEmail() {
  const [emails, setEmails] = useState(INITIAL_EMAILS);
  const [editingField, setEditingField] = useState(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2200);
  };

  const fields = useMemo(() => {
    const list = Object.keys(FIELD_LABELS).map((key) => ({
      key,
      label: FIELD_LABELS[key],
    }));
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (f) =>
        f.label.toLowerCase().includes(q) ||
        emails[f.key]?.toLowerCase().includes(q)
    );
  }, [search, emails]);

  const startEdit = (field) => {
    setDraft(emails[field]);
    setError("");
    setEditingField(field);
  };

  const cancelEdit = () => {
    setEditingField(null);
    setDraft("");
    setError("");
  };

  const saveEdit = () => {
    const value = draft.trim();
    if (!value) {
      setError("Email is required");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setError("Enter a valid email address");
      return;
    }
    if (value === emails[editingField]) {
      cancelEdit();
      return;
    }
    setEmails((prev) => ({ ...prev, [editingField]: value }));
    logActivity(`Updated email for ${editingField}`);
    showToast(`${FIELD_LABELS[editingField]} email updated`);
    setEditingField(null);
    setDraft("");
    setError("");
  };

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900">
              Reply-To Emails
            </h3>
            <p className="text-[11px] text-slate-500">
              The address each notification module replies from.
            </p>
          </div>
          <div className="relative w-full max-w-xs">
            <FiSearch
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search modules…"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
            />
          </div>
        </div>

        <ul className="divide-y divide-slate-100">
          {fields.length === 0 && (
            <li className="px-5 py-10 text-center text-sm text-slate-500">
              No modules match "{search}".
            </li>
          )}

          {fields.map(({ key, label }) => {
            const isEditing = editingField === key;
            return (
              <li
                key={key}
                className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
              >
                <span className="w-full shrink-0 text-xs font-semibold text-slate-600 sm:w-48">
                  {label}
                </span>

                {!isEditing ? (
                  <div className="flex flex-1 items-center gap-2">
                    <span className="min-w-0 flex-1 truncate rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
                      {emails[key]}
                    </span>
                    <button
                      type="button"
                      onClick={() => startEdit(key)}
                      aria-label={`Edit ${label}`}
                      className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-[var(--primary)]"
                    >
                      <FaPencilAlt className="text-xs" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <div
                        className={`flex h-9 flex-1 items-center rounded-lg border px-3 transition ${
                          error
                            ? "border-rose-400 ring-2 ring-rose-100"
                            : "border-slate-200 focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-ring)]"
                        }`}
                      >
                        <input
                          autoFocus
                          type="email"
                          value={draft}
                          onChange={(e) => {
                            setDraft(e.target.value);
                            if (error) setError("");
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit();
                            if (e.key === "Escape") cancelEdit();
                          }}
                          className="flex-1 bg-transparent text-sm text-slate-700 outline-none"
                          aria-invalid={!!error}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        aria-label="Cancel"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                      >
                        <FaTimes className="text-xs" />
                      </button>
                      <button
                        type="button"
                        onClick={saveEdit}
                        aria-label="Save"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
                        style={{ background: T.gradient }}
                      >
                        <FaCheck className="text-[11px]" />
                      </button>
                    </div>
                    {error && (
                      <p className="text-[11px] font-medium text-rose-600">
                        {error}
                      </p>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {toast && (
        <div
          className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-xl"
          role="status"
        >
          <IoMdCheckmarkCircleOutline className="text-lg" />
          {toast}
        </div>
      )}
    </div>
  );
}

export default ReplyToEmail;