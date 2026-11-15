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

// function PayrollNotification() {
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
//       JSON.parse(localStorage.getItem("activityLogPayrollRequest")) || [];
//     activityLog.push(activity);
//     localStorage.setItem(
//       "activityLogPayrollRequest",
//       JSON.stringify(activityLog)
//     );
//   };

//   return (
//     // <div className="ml-20 mt-4 mx-auto p-5 text-[#e65f2b] gap-y-10">
//     //   <div className="flex justify-between items-center">
//     //     <label className="block">Notification Recipient (Roles):</label>
//     //     <div className="flex w-96 border border-[#e65f2b] rounded-md p-2 min-h-[40px]">
//     //       {selectedRoles.map((role) => (
//     //         <div
//     //           key={role.value}
//     //           className="flex items-center bg-transparent border border-[#e65f2b] px-3 py-1 rounded-lg mr-2 mb-2"
//     //         >
//     //           {role.label}
//     //           <button
//     //             className="ml-2 text-[#e65f2b] focus:outline-none"
//     //             onClick={() =>
//     //               setSelectedRoles(
//     //                 selectedRoles.filter((r) => r.value !== role.value)
//     //               )
//     //             }
//     //           >
//     //             &times;
//     //           </button>
//     //         </div>
//     //       ))}
//     //     </div>
//     //   </div>
//     //   <div className="flex pt-10 justify-end items-center">
//     //     <Select
//     //       isMulti
//     //       options={roleOptions}
//     //       value={selectedRoles}
//     //       onChange={handleRoleChange}
//     //       components={{ Option: CheckboxOption }}
//     //       closeMenuOnSelect={false}
//     //       hideSelectedOptions={false}
//     //       styles={{
//     //         control: (provided) => ({
//     //           ...provided,
//     //           borderColor: "#e65f2b",
//     //           boxShadow: "none",
//     //           "&:hover": { borderColor: "#e65f2b" },
//     //         }),
//     //         option: (provided, state) => ({
//     //           ...provided,
//     //           backgroundColor: state.isSelected
//     //             ? "#e65f2b"
//     //             : state.isFocused
//     //             ? "#f0f0f0"
//     //             : "#fff",
//     //           color: state.isSelected ? "#fff" : "#000",
//     //           "&:active": {
//     //             backgroundColor: "#d35400",
//     //           },
//     //         }),
//     //         multiValue: (provided) => ({
//     //           ...provided,
//     //           backgroundColor: "#e65f2b",
//     //           color: "#fff",
//     //         }),
//     //         multiValueLabel: (provided) => ({
//     //           ...provided,
//     //           color: "#fff",
//     //         }),
//     //         multiValueRemove: (provided) => ({
//     //           ...provided,
//     //           color: "#fff",
//     //           "&:hover": {
//     //             backgroundColor: "#d35400",
//     //             color: "#fff",
//     //           },
//     //         }),
//     //       }}
//     //       className="mb-5 w-96"
//     //     />
//     //   </div>

//     //   <div className="mt-5">
//     //     <div className="flex border-[#e65f2b] border-[1px] py-5 mx-auto mr-0 w-96 mb-3 rounded-md p-2 ">
//     //       {emails.map((email, index) => (
//     //         <div
//     //           key={index}
//     //           className="flex items-center  bg-green-500 text-white px-3 py-1  mr-2 "
//     //         >
//     //           {email}
//     //           <button
//     //             className="ml-2 text-white focus:outline-none"
//     //             onClick={() => removeEmail(email)}
//     //           >
//     //             &times;
//     //           </button>
//     //         </div>
//     //       ))}
//     //     </div>
//     //     <div className="flex justify-between items-center">
//     //       <label className="block">Notification Recipient (Email):</label>
//     //       <div className="flex mb-3">
//     //         <input
//     //           type="text"
//     //           value={emailInput}
//     //           onChange={handleEmailInputChange}
//     //           onBlur={handleEmailAdd}
//     //           placeholder="Enter email"
//     //           className="flex-1 p-2 border-[1px] border-[#e65f2b] w-96  rounded-lg focus:outline-[#e65f2b]"
//     //         />
//     //       </div>
//     //     </div>
//     //   </div>
//     // </div>
//     <div className="lg:ml-20 mt-4 mx-auto p-4 text-[#e65f2b] gap-y-10 ">
//       <div className="flex flex-col lg:flex-row justify-between items-center">
//         <label className="block mb-2 lg:mb-0">
//           Notification Recipient (Roles):
//         </label>
//         <div className="flex w-full lg:w-96 border border-[#e65f2b] rounded-md p-2 min-h-[40px] flex-wrap">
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
//           className="mb-5 w-full lg:w-96"
//         />
//       </div>

//       <div className="mt-5">
//         <div className="flex border-[#e65f2b] border-[1px] py-5 mx-auto mr-0 w-full lg:w-96 mb-3 rounded-md p-2 flex-wrap">
//           {emails.map((email, index) => (
//             <div
//               key={index}
//               className="flex items-center bg-green-500 text-white px-3 py-1 mr-2 mb-2"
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

//         <div className="flex flex-col lg:flex-row justify-between items-center">
//           <label className="block mb-2 lg:mb-0">
//             Notification Recipient (Email):
//           </label>
//           <div className="flex w-full lg:w-96">
//             <input
//               type="text"
//               value={emailInput}
//               onChange={handleEmailInputChange}
//               onBlur={handleEmailAdd}
//               placeholder="Enter email"
//               className="flex-1 p-2 border-[1px] border-[#e65f2b] w-full lg:w-96 rounded-lg focus:outline-[#e65f2b]"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PayrollNotification;






// src/admin/options/company_settings/notifications/PayrollNotification.jsx
import React, { useEffect, useState } from "react";
import Select, { components } from "react-select";
import { AiOutlineClose, AiOutlinePlus, AiOutlineMail } from "react-icons/ai";

// Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.2))",
  primaryBorder: "var(--primary-border, #e2e8f0)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const roleOptions = [
  { value: "selectAll", label: "Select All" },
  { value: "admin", label: "Admin" },
  { value: "superadmin", label: "Superadmin" },
  { value: "hr", label: "HR" },
];

const CheckboxOption = (props) => (
  <components.Option {...props}>
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={props.isSelected}
        onChange={() => null}
        className="h-4 w-4 accent-[var(--primary)]"
      />
      <span>{props.label}</span>
    </div>
  </components.Option>
);

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 12,
    borderColor: state.isFocused ? T.primary : T.primaryBorder,
    boxShadow: state.isFocused ? `0 0 0 3px ${T.primaryRing}` : "none",
    backgroundColor: "#fff",
    fontSize: 14,
    "&:hover": { borderColor: T.primary },
  }),
  option: (base, state) => ({
    ...base,
    fontSize: 14,
    borderRadius: 8,
    backgroundColor: state.isSelected
      ? T.primary
      : state.isFocused
      ? T.primarySoft
      : "#fff",
    color: state.isSelected ? "#fff" : "#0f172a",
    cursor: "pointer",
    "&:active": { backgroundColor: T.primarySoft },
  }),
  multiValue: (base) => ({
    ...base,
    borderRadius: 8,
    backgroundColor: T.primarySoft,
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: T.primary,
    fontWeight: 600,
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: T.primary,
    borderRadius: "0 8px 8px 0",
    ":hover": {
      backgroundColor: T.primary,
      color: "#fff",
    },
  }),
  menu: (base) => ({
    ...base,
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.15)",
    border: `1px solid ${T.primaryBorder}`,
  }),
  menuList: (base) => ({ ...base, padding: 6 }),
};

const STORAGE_ROLES_KEY = "payrollNotificationRoles";
const STORAGE_EMAILS_KEY = "payrollNotificationEmails";

function PayrollNotification({ onActivityLogged }) {
  const [selectedRoles, setSelectedRoles] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_ROLES_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [emails, setEmails] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_EMAILS_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [emailInput, setEmailInput] = useState("");
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ROLES_KEY, JSON.stringify(selectedRoles));
    } catch {
      /* ignore */
    }
  }, [selectedRoles]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EMAILS_KEY, JSON.stringify(emails));
    } catch {
      /* ignore */
    }
  }, [emails]);

  const logActivity = (action) => {
    const timestamp = new Date().toLocaleString();
    const admin = "Mounika Ch";
    const activity = { timestamp, admin, action };

    try {
      const activityLog =
        JSON.parse(localStorage.getItem("activityLogPayrollRequest")) || [];
      activityLog.push(activity);
      localStorage.setItem(
        "activityLogPayrollRequest",
        JSON.stringify(activityLog)
      );
    } catch {
      /* ignore */
    }
    onActivityLogged?.();
  };

  const handleRoleChange = (selectedOptions) => {
    const allRealRoles = roleOptions.filter((r) => r.value !== "selectAll");
    if (selectedOptions?.find((option) => option.value === "selectAll")) {
      if (selectedRoles.length === allRealRoles.length) {
        setSelectedRoles([]);
        logActivity("Deselected all roles");
      } else {
        setSelectedRoles(allRealRoles);
        logActivity("Selected all roles");
      }
    } else {
      setSelectedRoles(selectedOptions || []);
      logActivity("Role selection changed");
    }
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleEmailAdd = () => {
    const trimmed = emailInput.trim();
    if (!trimmed) {
      setEmailError("");
      return;
    }
    if (!validateEmail(trimmed)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    if (emails.includes(trimmed)) {
      setEmailError("This email is already added.");
      return;
    }
    setEmails((prev) => [...prev, trimmed]);
    setEmailInput("");
    setEmailError("");
    logActivity(`Added email: ${trimmed}`);
  };

  const removeEmail = (emailToRemove) => {
    setEmails((prev) => prev.filter((email) => email !== emailToRemove));
    logActivity(`Removed email: ${emailToRemove}`);
  };

  return (
    <div className="space-y-6">
      {/* Recipient Roles */}
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Notification Recipient (Roles)
          </h3>
          <p className="text-xs text-slate-500">
            Select admin roles that should receive payroll notifications.
          </p>
        </div>

        <Select
          isMulti
          options={roleOptions}
          value={selectedRoles}
          onChange={handleRoleChange}
          components={{ Option: CheckboxOption }}
          closeMenuOnSelect={false}
          hideSelectedOptions={false}
          placeholder="Select roles..."
          styles={selectStyles}
        />

        {selectedRoles.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedRoles.map((role) => (
              <span
                key={role.value}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                {role.label}
                <button
                  type="button"
                  aria-label={`Remove ${role.label}`}
                  onClick={() => {
                    setSelectedRoles((prev) =>
                      prev.filter((r) => r.value !== role.value)
                    );
                    logActivity(`Removed role: ${role.label}`);
                  }}
                  className="rounded-full p-0.5 hover:bg-white/70"
                >
                  <AiOutlineClose className="text-[11px]" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Recipient Emails */}
      <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Notification Recipient (Emails)
          </h3>
          <p className="text-xs text-slate-500">
            Add specific email addresses to notify for payroll updates.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <AiOutlineMail
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-slate-400"
              aria-hidden="true"
            />
            <input
              type="email"
              value={emailInput}
              onChange={(e) => {
                setEmailInput(e.target.value);
                if (emailError) setEmailError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleEmailAdd();
                }
              }}
              onBlur={handleEmailAdd}
              placeholder="Enter email address and press Enter"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
            />
          </div>
          <button
            type="button"
            onClick={handleEmailAdd}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm"
            style={{
              background: T.gradient,
              boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
            }}
          >
            <AiOutlinePlus className="text-base" aria-hidden="true" />
            Add Email
          </button>
        </div>

        {emailError && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {emailError}
          </p>
        )}

        <div className="mt-4 flex min-h-[48px] flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
          {emails.length === 0 ? (
            <span className="text-xs text-slate-400">
              No recipient emails added yet.
            </span>
          ) : (
            emails.map((email) => (
              <span
                key={email}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
              >
                {email}
                <button
                  type="button"
                  aria-label={`Remove ${email}`}
                  onClick={() => removeEmail(email)}
                  className="rounded-full p-0.5 hover:bg-emerald-100"
                >
                  <AiOutlineClose className="text-[11px]" />
                </button>
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default PayrollNotification;