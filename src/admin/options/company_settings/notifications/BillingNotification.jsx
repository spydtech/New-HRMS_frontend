// import React, { useState, useEffect } from "react";
// import Select, { components } from "react-select";

// const roleOptions = [
//   { value: "selectAll", label: "Select All" }, // "Select All" option
//   { value: "admin", label: "Admin" },
//   { value: "superadmin", label: "Superadmin" },
//   { value: "hr", label: "HR" },
// ];

// const CheckboxOption = (props) => {
//   return (
//     <components.Option {...props}>
//       <input
//         type="checkbox"
//         checked={props.isSelected}
//         onChange={() => null}
//         className="mr-2"
//       />
//       <label>{props.label}</label>
//     </components.Option>
//   );
// };

// function BillingNotification() {
//   const [selectedRoles, setSelectedRoles] = useState([]);
//   const [emails, setEmails] = useState([]);
//   const [emailInput, setEmailInput] = useState("");

//   const handleRoleChange = (selectedOptions) => {
//     if (selectedOptions?.find((option) => option.value === "selectAll")) {
//       if (selectedRoles.length === roleOptions.length - 1) {
//         setSelectedRoles([]);
//         logActivity("Deselected all roles");
//       } else {
//         setSelectedRoles(
//           roleOptions.filter((role) => role.value !== "selectAll")
//         );
//         logActivity("Selected all roles");
//       }
//     } else {
//       setSelectedRoles(selectedOptions ? selectedOptions : []);
//       logActivity("Role selection changed");
//     }
//   };

//   const handleEmailInputChange = (e) => {
//     setEmailInput(e.target.value);
//   };

//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const handleEmailAdd = () => {
//     if (
//       emailInput &&
//       validateEmail(emailInput) &&
//       !emails.includes(emailInput.trim())
//     ) {
//       setEmails([...emails, emailInput.trim()]);
//       setEmailInput("");
//       logActivity(`Added email: ${emailInput.trim()}`);
//     } else {
//       alert("Please enter a valid email address.");
//     }
//   };

//   const removeEmail = (emailToRemove) => {
//     setEmails(emails.filter((email) => email !== emailToRemove));
//     logActivity(`Removed email: ${emailToRemove}`);
//   };

//   const logActivity = (action) => {
//     const timestamp = new Date().toLocaleString();
//     const admin = "Mounika Ch";
//     const activity = { timestamp, admin, action };

//     let activityLog =
//       JSON.parse(localStorage.getItem("activityLogBilling")) || [];
//     activityLog.push(activity);
//     localStorage.setItem("activityLogBilling", JSON.stringify(activityLog));
//   };

//   return (
//     <div className="lg:ml-20 mt-4 mx-auto p-5 text-[#e65f2b] gap-y-10">
//       <div className="flex justify-between items-center">
//         <label className="block">Notification Recipient (Roles):</label>
//         <div className="flex w-96 border border-[#e65f2b] rounded-md p-2 min-h-[40px]">
//           {selectedRoles.map((role) => (
//             <div
//               key={role.value}
//               className="flex items-center bg-transparent border border-[#e65f2b] px-3 py-1 rounded-lg mr-2 mb-2"
//             >
//               {role.label}
//               <button
//                 className="ml-2 text-[#e65f2b] focus:outline-none"
//                 onClick={() =>
//                   setSelectedRoles(
//                     selectedRoles.filter((r) => r.value !== role.value)
//                   )
//                 }
//               >
//                 &times;
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="flex pt-10 justify-end items-center">
//         <Select
//           isMulti
//           options={roleOptions}
//           value={selectedRoles}
//           onChange={handleRoleChange}
//           components={{ Option: CheckboxOption }}
//           closeMenuOnSelect={false}
//           hideSelectedOptions={false}
//           styles={{
//             control: (provided) => ({
//               ...provided,
//               borderColor: "#e65f2b",
//               boxShadow: "none",
//               "&:hover": { borderColor: "#e65f2b" },
//             }),
//             option: (provided, state) => ({
//               ...provided,
//               backgroundColor: state.isSelected
//                 ? "#e65f2b"
//                 : state.isFocused
//                 ? "#f0f0f0"
//                 : "#fff",
//               color: state.isSelected ? "#fff" : "#000",
//               "&:active": {
//                 backgroundColor: "#d35400",
//               },
//             }),
//             multiValue: (provided) => ({
//               ...provided,
//               backgroundColor: "#e65f2b",
//               color: "#fff",
//             }),
//             multiValueLabel: (provided) => ({
//               ...provided,
//               color: "#fff",
//             }),
//             multiValueRemove: (provided) => ({
//               ...provided,
//               color: "#fff",
//               "&:hover": {
//                 backgroundColor: "#d35400",
//                 color: "#fff",
//               },
//             }),
//           }}
//           className="mb-5 w-96"
//         />
//       </div>

//       <div className="mt-5">
//         <div className="flex border-[#e65f2b] border-[1px] py-5 mx-auto mr-0 w-96 mb-3 rounded-md p-2 ">
//           {emails.map((email, index) => (
//             <div
//               key={index}
//               className="flex items-center  bg-green-500 text-white px-3 py-1  mr-2 "
//             >
//               {email}
//               <button
//                 className="ml-2 text-white focus:outline-none"
//                 onClick={() => removeEmail(email)}
//               >
//                 &times;
//               </button>
//             </div>
//           ))}
//         </div>
//         <div className="flex justify-between items-center">
//           <label className="block">Notification Recipient (Email):</label>
//           <div className="flex mb-3">
//             <input
//               type="text"
//               value={emailInput}
//               onChange={handleEmailInputChange}
//               onBlur={handleEmailAdd}
//               placeholder="Enter email"
//               className="flex-1 p-2 border-[1px] border-[#e65f2b] w-96  rounded-lg focus:outline-[#e65f2b]"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// export default BillingNotification;


// src/admin/options/company_settings/notifications/BillingNotification.jsx
import React, { useState } from "react";
import Select, { components } from "react-select";
import { FaPlus, FaTimes } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import {
  IoMdCheckmarkCircleOutline,
  IoMdCloseCircleOutline,
} from "react-icons/io";

const ROLE_OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "superadmin", label: "Superadmin" },
  { value: "hr", label: "HR" },
];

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
      JSON.parse(localStorage.getItem("activityLogBilling")) || [];
    activityLog.push({ timestamp, admin, action });
    localStorage.setItem("activityLogBilling", JSON.stringify(activityLog));
  } catch {
    /* ignore */
  }
};

function BillingNotification() {
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [emails, setEmails] = useState([]);
  const [emailInput, setEmailInput] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2200);
  };

  const allRolesSelected = selectedRoles.length === ROLE_OPTIONS.length;

  const handleRoleChange = (selectedOptions) => {
    const next = selectedOptions || [];
    const justSelectedAll = next.some((o) => o.value === "selectAll");

    if (justSelectedAll) {
      if (allRolesSelected) {
        setSelectedRoles([]);
        logActivity("Deselected all roles");
      } else {
        setSelectedRoles(ROLE_OPTIONS);
        logActivity("Selected all roles");
      }
      return;
    }
    setSelectedRoles(next);
    logActivity("Role selection changed");
  };

  // Inject "Select all" as the first option, checkbox driven by derived state
  const optionsWithSelectAll = [
    { value: "selectAll", label: "Select All" },
    ...ROLE_OPTIONS,
  ];

  const CheckboxOption = (props) => {
    const isSelectAll = props.value === "selectAll";
    const checked = isSelectAll ? allRolesSelected : props.isSelected;
    return (
      <components.Option {...props}>
        <div className="flex items-center gap-2.5">
          <input
            type="checkbox"
            checked={checked}
            onChange={() => null}
            readOnly
            className="h-3.5 w-3.5 rounded border-slate-300 accent-[var(--primary)]"
          />
          <span className={isSelectAll ? "font-semibold" : ""}>
            {props.label}
          </span>
        </div>
      </components.Option>
    );
  };

  const handleAddEmail = () => {
    const value = emailInput.trim();
    if (!value) {
      setError("");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setError("Enter a valid email address");
      return;
    }
    if (emails.includes(value)) {
      setError("This email is already added");
      return;
    }
    setEmails((prev) => [...prev, value]);
    logActivity(`Added email: ${value}`);
    setEmailInput("");
    setError("");
    showToast("Email added");
  };

  const removeEmail = (emailToRemove) => {
    setEmails((prev) => prev.filter((e) => e !== emailToRemove));
    logActivity(`Removed email: ${emailToRemove}`);
    showToast("Email removed");
  };

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      minHeight: 44,
      borderRadius: 12,
      borderColor: state.isFocused ? T.primary : "var(--primary-border, #e2e8f0)",
      boxShadow: state.isFocused ? `0 0 0 3px ${T.primaryRing}` : "none",
      "&:hover": { borderColor: T.primary },
    }),
    option: (base, state) => ({
      ...base,
      fontSize: 13,
      backgroundColor: state.isSelected
        ? T.primarySoft
        : state.isFocused
        ? "var(--primary-soft, #fff3ec)"
        : "#fff",
      color: "#0f172a",
      cursor: "pointer",
      "&:active": { backgroundColor: T.primarySoft },
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: T.primarySoft,
      borderRadius: 8,
      color: T.primary,
    }),
    multiValueLabel: (base) => ({ ...base, color: T.primary, fontWeight: 600 }),
    multiValueRemove: (base) => ({
      ...base,
      color: T.primary,
      borderRadius: 6,
      "&:hover": { backgroundColor: T.primary, color: "#fff" },
    }),
    indicatorSeparator: () => ({ display: "none" }),
    menu: (base) => ({
      ...base,
      borderRadius: 12,
      overflow: "hidden",
      boxShadow: "0 10px 30px -10px rgba(0,0,0,0.15)",
    }),
    menuList: (base) => ({ ...base, padding: 4 }),
  };

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Billing Notification
          </h3>
          <p className="text-[11px] text-slate-500">
            Choose which roles and email addresses receive billing alerts.
          </p>
        </div>

        <div className="space-y-6 p-4 sm:p-5">
          {/* Roles */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">
              Notification Recipient (Roles)
            </label>
            <Select
              isMulti
              options={optionsWithSelectAll}
              value={selectedRoles}
              onChange={handleRoleChange}
              components={{ Option: CheckboxOption }}
              closeMenuOnSelect={false}
              hideSelectedOptions={false}
              isSearchable={false}
              placeholder="Select roles…"
              styles={selectStyles}
              classNamePrefix="roles-select"
            />
          </div>

          {/* Emails */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">
              Notification Recipient (Emails)
            </label>

            {emails.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-2 rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                {emails.map((email) => (
                  <span
                    key={email}
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: T.primarySoft,
                      color: T.primary,
                    }}
                  >
                    {email}
                    <button
                      type="button"
                      onClick={() => removeEmail(email)}
                      aria-label={`Remove ${email}`}
                      className="flex h-4 w-4 items-center justify-center rounded-full transition hover:bg-[var(--primary)] hover:text-white"
                    >
                      <FaTimes size={8} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <div
                className={`flex h-11 flex-1 items-center rounded-xl border px-3 transition ${
                  error
                    ? "border-rose-400 ring-2 ring-rose-100"
                    : "border-slate-200 focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary-ring)]"
                }`}
              >
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (error) setError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleAddEmail()}
                  placeholder="name@company.com"
                  className="flex-1 bg-transparent text-sm text-slate-700 outline-none"
                  aria-invalid={!!error}
                />
              </div>
              <button
                type="button"
                onClick={handleAddEmail}
                className="flex h-11 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white transition hover:brightness-110"
                style={{ background: T.gradient }}
              >
                <FaPlus size={10} />
                Add
              </button>
            </div>
            {error && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>
            )}
          </div>
        </div>
      </div>

      {toast && (
        <div
          className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-xl ${
            toast.type === "error" ? "bg-rose-600" : "bg-emerald-600"
          }`}
          role="status"
        >
          {toast.type === "error" ? (
            <IoMdCloseCircleOutline className="text-lg" />
          ) : (
            <IoMdCheckmarkCircleOutline className="text-lg" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default BillingNotification;