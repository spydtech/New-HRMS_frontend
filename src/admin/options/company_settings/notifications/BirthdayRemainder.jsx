// import React, { useState, useEffect } from "react";
// import { FaPencilAlt } from "react-icons/fa";

// const initialEmail = "BirthdayRemainder@company.com";

// function BirthdayRemainder() {
//   const [email, setEmail] = useState(initialEmail);
//   const [editing, setEditing] = useState(false);
//   const [isEmailUpdated, setIsEmailUpdated] = useState(false); // Track if the email has been updated

//   const handleEmailChange = (e) => {
//     setEmail(e.target.value);
//   };

//   const handleEdit = () => {
//     setEditing(true);
//   };

//   const handleBlur = () => {
//     setEditing(false);
//     setIsEmailUpdated(true); // Mark that the email was updated
//   };

//   useEffect(() => {
//     if (isEmailUpdated) {
//       logActivity(`Updated email to: ${email}`);
//       setIsEmailUpdated(false); // Reset the flag after logging
//     }
//   }, [isEmailUpdated, email]); // Log only when isEmailUpdated is true

//   const logActivity = (action) => {
//     const timestamp = new Date().toLocaleString();
//     const admin = "Mounika Ch";
//     const activity = { timestamp, admin, action };

//     let activityLog =
//       JSON.parse(localStorage.getItem("activityLogBirthDayRemainderMail")) ||
//       [];
//     activityLog.push(activity);
//     localStorage.setItem(
//       "activityLogBirthDayRemainderMail",
//       JSON.stringify(activityLog)
//     );
//   };

//   return (
//     <div className="ml-20 mt-4 p-5">
//       <div className="flex items-center mb-2 justify-between">
//         <label className="w-48 font-semibold text-[#e65f2b]">
//           Recipient (Email)
//         </label>
//         <div className="flex w-96 items-center border border-[#e65f2b] rounded-md p-2">
//           <input
//             type="text"
//             value={email}
//             onChange={handleEmailChange}
//             onBlur={handleBlur}
//             readOnly={!editing}
//             className={`flex-1 w-96 text-[#e65f2b] bg-transparent focus:outline-none ${
//               editing ? "border-b-2 border-[#e65f2b]" : "cursor-pointer"
//             }`}
//           />
//           <FaPencilAlt
//             className="ml-2 text-[#e65f2b] cursor-pointer"
//             onClick={handleEdit}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// // export default BirthdayRemainder;
// import React, { useState, useEffect } from "react";
// import { FaPencilAlt } from "react-icons/fa";

// const initialEmail = "BirthdayRemainder@company.com";

// function BirthdayRemainder() {
//   const [email, setEmail] = useState(initialEmail);
//   const [editing, setEditing] = useState(false);
//   const [isEmailUpdated, setIsEmailUpdated] = useState(false);

//   const handleEmailChange = (e) => {
//     setEmail(e.target.value);
//   };

//   const handleEdit = () => {
//     setEditing(true);
//   };

//   const handleBlur = () => {
//     setEditing(false);
//     setIsEmailUpdated(true);
//   };

//   useEffect(() => {
//     if (isEmailUpdated) {
//       logActivity(`Updated email to: ${email}`);
//       setIsEmailUpdated(false);
//     }
//   }, [isEmailUpdated, email]);

//   const logActivity = (action) => {
//     const timestamp = new Date().toLocaleString();
//     const admin = "Mounika Ch";
//     const activity = { timestamp, admin, action };

//     let activityLog =
//       JSON.parse(localStorage.getItem("activityLogBirthDayRemainderMail")) ||
//       [];
//     activityLog.push(activity);
//     localStorage.setItem(
//       "activityLogBirthDayRemainderMail",
//       JSON.stringify(activityLog)
//     );
//   };

//   return (
//     <div className="lg:ml-20 mt-4 p-2">
//       <div className="flex flex-col sm:flex-row sm:items-center mb-2 justify-between">
//         <label className="w-full sm:w-48 font-semibold text-lg text-[#e65f2b] mb-2 sm:mb-0">
//           Recipient (Email)
//         </label>
//         <div className="flex w-full sm:w-96 items-center border border-[#e65f2b] rounded-md p-2">
//           <input
//             type="text"
//             value={email}
//             onChange={handleEmailChange}
//             onBlur={handleBlur}
//             readOnly={!editing}
//             className={`flex-1 w-full sm:w-96 text-[#e65f2b] bg-transparent focus:outline-none ${
//               editing ? "border-b-2 border-[#e65f2b]" : "cursor-pointer"
//             }`}
//           />
//           <FaPencilAlt
//             className="ml-2 text-[#e65f2b] cursor-pointer"
//             onClick={handleEdit}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default BirthdayRemainder;





// src/admin/options/company_settings/notifications/BirthdayRemainder.jsx
import React, { useCallback, useState } from "react";
import { FaPencilAlt, FaCheck, FaTimes, FaEnvelope } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

const initialEmail = "BirthdayRemainder@company.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Theme tokens with safe fallbacks
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

function BirthdayRemainder() {
  const [email, setEmail] = useState(initialEmail);
  const [draft, setDraft] = useState(initialEmail);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const logActivity = useCallback((action) => {
    const timestamp = new Date().toLocaleString();
    const admin = "Mounika Ch";
    const activity = { timestamp, admin, action };
    try {
      const activityLog =
        JSON.parse(localStorage.getItem("activityLogBirthDayRemainderMail")) ||
        [];
      activityLog.push(activity);
      localStorage.setItem(
        "activityLogBirthDayRemainderMail",
        JSON.stringify(activityLog)
      );
    } catch {
      /* ignore quota / parse errors */
    }
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2200);
  };

  const handleEdit = () => {
    setDraft(email);
    setError("");
    setEditing(true);
  };

  const handleCancel = () => {
    setDraft(email);
    setError("");
    setEditing(false);
  };

  const handleSave = () => {
    const value = draft.trim();
    if (!value) {
      setError("Email is required");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setError("Enter a valid email address");
      return;
    }
    if (value === email) {
      setEditing(false);
      return;
    }
    setEmail(value);
    setEditing(false);
    setError("");
    logActivity(`Updated email to: ${value}`);
    showToast("Recipient email updated");
  };

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
          <span
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            <FaEnvelope className="text-sm" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900">
              Birthday Reminder
            </h3>
            <p className="truncate text-[11px] text-slate-500">
              Email that receives daily birthday notifications.
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5">
          <label
            htmlFor="birthday-email"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Recipient (Email)
          </label>

          <div
            className={`flex items-center gap-2 rounded-xl border bg-white px-3 transition ${
              error
                ? "border-rose-400 ring-2 ring-rose-100"
                : "border-slate-200 focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-ring)]"
            }`}
          >
            <input
              id="birthday-email"
              type="email"
              value={editing ? draft : email}
              onChange={(e) => editing && setDraft(e.target.value)}
              readOnly={!editing}
              aria-readonly={!editing}
              aria-invalid={!!error}
              onKeyDown={(e) => {
                if (!editing) return;
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
              }}
              className={`h-11 flex-1 bg-transparent text-sm outline-none ${
                editing ? "text-slate-800" : "cursor-default text-slate-700"
              }`}
              placeholder="name@company.com"
            />

            {!editing ? (
              <button
                type="button"
                onClick={handleEdit}
                aria-label="Edit email"
                title="Edit email"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-[var(--primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
              >
                <FaPencilAlt className="text-xs" aria-hidden="true" />
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleCancel}
                  aria-label="Cancel"
                  title="Cancel"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100"
                >
                  <FaTimes className="text-xs" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white transition hover:brightness-110"
                  style={{ background: T.gradient }}
                >
                  <FaCheck className="text-[10px]" aria-hidden="true" />
                  Save
                </button>
              </div>
            )}
          </div>

          {error ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>
          ) : (
            <p className="mt-1.5 text-xs text-slate-400">
              {editing
                ? "Press Enter to save, Esc to cancel."
                : "Click the pencil icon to edit the recipient email."}
            </p>
          )}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-xl ${
            toast.type === "error" ? "bg-rose-600" : "bg-emerald-600"
          }`}
          role="status"
        >
          <IoMdCheckmarkCircleOutline className="text-lg" aria-hidden="true" />
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default BirthdayRemainder;