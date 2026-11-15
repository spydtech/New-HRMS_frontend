// import React, { useState } from "react";
// import { IoMdMail } from "react-icons/io";
// import { FaPhoneAlt } from "react-icons/fa";
// import { BsCheck2Circle } from "react-icons/bs";

// const Support = () => {
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [selectedDesignation, setSelectedDesignation] = useState("");
//   const [designationDetails, setDesignationDetails] = useState({
//     "Sathish Chiluveru (Account Owner)": {
//       email: "sathish@spydtech.com",
//       phone: "+91 9912457579",
//     },
//     "Balaji (Sales Associate)": {
//       email: "balaji@spydtech.com",
//       phone: "+91 8712457779",
//     },
//   });

//   const showsuccess = (e) => {
//     e.preventDefault();
//     setSuccessMessage("Saved Successfully");
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const handleSave = () => {
//     setSuccessMessage("Saved Successfully");
//     setShowSuccessMessage(true);
//     setShowModal(false);
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const onclicking = () => {
//     setShowModal(true);
//   };

//   const handleDesignationChange = (e) => {
//     setSelectedDesignation(e.target.value);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setDesignationDetails((prevState) => ({
//       ...prevState,
//       [selectedDesignation]: {
//         ...prevState[selectedDesignation],
//         [name]: value,
//       },
//     }));
//   };

//   return (
//     <div className="mt-4 p-4   min-h-screen text-lg font-normal">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#E65F2B] text-sm lg:text-lg font-medium">
//             Admin / Support
//           </span>
//         </div>
//       </div>
//       <div className="flex justify-between items-center p-4 flex-wrap">
//         <button
//           onClick={onclicking}
//           className="bg-[#E65F2B]  px-6 sm:px-12 text-white font-semibold py-2 sm:py-3 rounded-lg"
//         >
//           Edit
//         </button>
//       </div>
//       <div className="flex flex-wrap md:mt-0 mx-4 p-4 lg:flex-nowrap w-full">
//         <div className="flex-col w-full lg:w-3/5 gap-1">
//           <div className="mb-9">
//             <h3 className="md:text-xl text-lg mb-3">
//               Sathish Chiluveru (Account Owner)
//             </h3>
//             <h3 className="flex items-center gap-3 text-base md:text-lg underline mb-2">
//               <IoMdMail className="text-[#E65F2B]" />
//               {designationDetails["Sathish Chiluveru (Account Owner)"].email}
//             </h3>
//             <h3 className="flex items-center gap-3 text-base md:text-lg">
//               <FaPhoneAlt className="text-[#E65F2B]" />
//               {designationDetails["Sathish Chiluveru (Account Owner)"].phone}
//             </h3>
//           </div>
//           <div>
//             <h3 className="md:text-xl text-lg mb-3">
//               Balaji (Sales Associate)
//             </h3>
//             <h3 className="flex items-center gap-3 text-base md:text-lg underline mb-2">
//               <IoMdMail className="text-[#E65F2B]" />
//               {designationDetails["Balaji (Sales Associate)"].email}
//             </h3>
//             <h3 className="flex items-center gap-3 text-base md:text-lg">
//               <FaPhoneAlt className="text-[#E65F2B]" />
//               {designationDetails["Balaji (Sales Associate)"].phone}
//             </h3>
//           </div>
//         </div>
//         <div className="bg-white shadow-xl w-full lg:mt-0 mt-10 lg:w-[550px] px-4 py-6 sm:px-6 sm:py-8">
//           <form onSubmit={showsuccess}>
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-2 sm:px-7 mb-4 sm:mb-7">
//               <label className="sm:mb-0 mb-2 md:text-lg text-base">
//                 Subject
//               </label>
//               <input
//                 type="text"
//                 className="border-2 md:text-lg text-base border-[#E65F2B] rounded-md w-full sm:w-auto"
//               />
//             </div>
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-2 sm:px-7 mb-4 sm:mb-7">
//               <label className="sm:mb-0 mb-2 md:text-lg text-base">
//                 Explain it for us
//               </label>
//               <input
//                 type="text"
//                 className="border-2 md:text-lg text-base border-[#E65F2B] rounded-md w-full sm:w-auto"
//               />
//             </div>
//             <div className="flex justify-center mt-6">
//               <button
//                 type="submit"
//                 className="bg-[#E65F2B] px-8 sm:px-12 text-white font-semibold py-2 sm:py-3 rounded-lg"
//               >
//                 Save
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] sm:w-[600px]">
//             <h3 className="text-lg font-semibold mb-4">Select Designation</h3>
//             <select
//               className="w-full p-2 border border-gray-300 rounded-lg mb-4"
//               value={selectedDesignation}
//               onChange={handleDesignationChange}
//             >
//               <option value="" disabled>
//                 Select Designation
//               </option>
//               {Object.keys(designationDetails).map((designation) => (
//                 <option key={designation} value={designation}>
//                   {designation}
//                 </option>
//               ))}
//             </select>

//             {selectedDesignation && (
//               <div>
//                 <div className="mb-4">
//                   <label>Email:</label>
//                   <input
//                     type="text"
//                     className="w-full p-2 border border-gray-300 rounded-lg"
//                     name="email"
//                     value={designationDetails[selectedDesignation].email}
//                     onChange={handleInputChange}
//                   />
//                 </div>
//                 <div className="mb-4">
//                   <label>Phone:</label>
//                   <input
//                     type="text"
//                     className="w-full p-2 border border-gray-300 rounded-lg"
//                     name="phone"
//                     value={designationDetails[selectedDesignation].phone}
//                     onChange={handleInputChange}
//                   />
//                 </div>
//               </div>
//             )}
//             <div className="flex justify-end mt-6">
//               <button
//                 onClick={handleSave}
//                 className="bg-gradient-to-r focus:outline-none from-[#E65F2B] to-[#FFC252] px-6 sm:px-8 text-white font-semibold py-2 rounded-xl"
//               >
//                 Confirm Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {showSuccessMessage && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 w-auto h-full flex justify-center items-center">
//           <div className="text-white bg-gradient-to-b from-[#E65F2B] to-[#FFC252] w-[280px] sm:w-[320px] h-[180px] sm:h-[240px] py-4 sm:py-8 px-4 sm:px-16 rounded-lg flex flex-col justify-center items-center relative">
//             <BsCheck2Circle className="text-4xl sm:text-6xl text-white mb-2 sm:mb-4" />
//             <p className="text-center">{successMessage}</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Support;










// src/admin/options/support/Support.jsx
import React, { useEffect, useState } from "react";
import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { FiEdit2, FiX, FiCheck, FiSend, FiUser } from "react-icons/fi";
import { BsCheck2Circle } from "react-icons/bs";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const CONTACTS = [
  {
    key: "Sathish Chiluveru (Account Owner)",
    name: "Sathish Chiluveru",
    role: "Account Owner",
    initials: "SC",
  },
  {
    key: "Balaji (Sales Associate)",
    name: "Balaji",
    role: "Sales Associate",
    initials: "B",
  },
];

const fieldClass =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]";

const ContactCard = ({ contact, details }) => (
  <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/70 transition-all duration-200 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.15)]">
    <div className="flex items-start gap-3">
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold uppercase text-white shadow-sm"
        style={{ background: T.gradient }}
      >
        {contact.initials}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-[15px] font-bold text-slate-900">
          {contact.name}
        </h3>
        <p className="text-xs font-medium text-slate-500">{contact.role}</p>
      </div>
    </div>

    <div className="mt-4 space-y-2">
      <a
        href={`mailto:${details.email}`}
        className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-slate-700 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
      >
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: T.primarySoft, color: T.primary }}
        >
          <IoMdMail size={13} />
        </span>
        <span className="truncate font-medium">{details.email}</span>
      </a>

      <a
        href={`tel:${details.phone.replace(/\s/g, "")}`}
        className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-slate-700 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
      >
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: T.primarySoft, color: T.primary }}
        >
          <FaPhoneAlt size={12} />
        </span>
        <span className="truncate font-medium">{details.phone}</span>
      </a>
    </div>
  </div>
);

const Support = () => {
  const [toast, setToast] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedDesignation, setSelectedDesignation] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [designationDetails, setDesignationDetails] = useState({
    "Sathish Chiluveru (Account Owner)": {
      email: "sathish@spydtech.com",
      phone: "+91 9912457579",
    },
    "Balaji (Sales Associate)": {
      email: "balaji@spydtech.com",
      phone: "+91 8712457779",
    },
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2200);
  };

  // Escape closes edit modal
  useEffect(() => {
    if (!showModal) return;
    const onKey = (e) => {
      if (e.key === "Escape") setShowModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showModal]);

  const showsuccess = (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      showToast("Please fill in both fields", "error");
      return;
    }
    showToast("Support request sent successfully");
    setSubject("");
    setDescription("");
  };

  const handleSave = () => {
    if (!selectedDesignation) {
      showToast("Please select a designation first", "error");
      return;
    }
    showToast("Saved successfully");
    setShowModal(false);
    setSelectedDesignation("");
  };

  const onclicking = () => {
    setShowModal(true);
  };

  const handleDesignationChange = (e) => {
    setSelectedDesignation(e.target.value);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDesignationDetails((prevState) => ({
      ...prevState,
      [selectedDesignation]: {
        ...prevState[selectedDesignation],
        [name]: value,
      },
    }));
  };

  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Admin · Support
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            Support
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Contact your account team or send us a support request.
          </p>
        </div>
        <button
          type="button"
          onClick={onclicking}
          className="flex items-center gap-2 rounded-full px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:brightness-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
          style={{
            background: T.gradient,
            boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
          }}
        >
          <FiEdit2 size={13} />
          Edit Contacts
        </button>
      </div>

      {/* Main grid */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* Contacts column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <FiUser size={15} />
            </span>
            <h2 className="text-[15px] font-bold text-slate-900">
              Your account team
            </h2>
          </div>

          <div className="space-y-3">
            {CONTACTS.map((contact) => (
              <ContactCard
                key={contact.key}
                contact={contact}
                details={designationDetails[contact.key]}
              />
            ))}
          </div>
        </div>

        {/* Contact form */}
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <FiSend size={15} />
            </span>
            <div>
              <h2 className="text-[15px] font-bold text-slate-900">
                Send a support request
              </h2>
              <p className="text-xs text-slate-500">
                We usually reply within one business day.
              </p>
            </div>
          </div>

          <form onSubmit={showsuccess} className="space-y-3 p-5">
            <div>
              <label
                className="mb-1.5 block text-xs font-semibold text-slate-600"
                htmlFor="support-subject"
              >
                Subject
              </label>
              <input
                id="support-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of your issue"
                className={fieldClass}
                required
              />
            </div>

            <div>
              <label
                className="mb-1.5 block text-xs font-semibold text-slate-600"
                htmlFor="support-description"
              >
                Explain it for us
              </label>
              <textarea
                id="support-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us what you're facing…"
                rows={4}
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                required
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:brightness-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                style={{ background: T.gradient }}
              >
                <FiSend size={12} />
                Send
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Edit contacts modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-contacts-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2
                  id="edit-contacts-title"
                  className="text-base font-bold text-slate-900"
                >
                  Edit contact details
                </h2>
                <p className="text-xs text-slate-500">
                  Update the email and phone for a contact.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <FiX size={15} />
              </button>
            </div>

            <div className="space-y-3 p-5">
              <div>
                <label
                  className="mb-1.5 block text-xs font-semibold text-slate-600"
                  htmlFor="designation-select"
                >
                  Designation
                </label>
                <select
                  id="designation-select"
                  className={fieldClass}
                  value={selectedDesignation}
                  onChange={handleDesignationChange}
                >
                  <option value="" disabled>
                    Select designation
                  </option>
                  {Object.keys(designationDetails).map((designation) => (
                    <option key={designation} value={designation}>
                      {designation}
                    </option>
                  ))}
                </select>
              </div>

              {selectedDesignation && (
                <>
                  <div>
                    <label
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                      htmlFor="edit-email"
                    >
                      Email
                    </label>
                    <input
                      id="edit-email"
                      type="email"
                      name="email"
                      className={fieldClass}
                      value={designationDetails[selectedDesignation].email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                      htmlFor="edit-phone"
                    >
                      Phone
                    </label>
                    <input
                      id="edit-phone"
                      type="tel"
                      name="phone"
                      className={fieldClass}
                      value={designationDetails[selectedDesignation].phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </>
              )}

              {!selectedDesignation && (
                <div className="rounded-lg bg-slate-50 px-3 py-2.5 text-[12px] text-slate-500">
                  Select a contact above to edit its email and phone.
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
                style={{ background: T.gradient }}
                disabled={!selectedDesignation}
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-xl ${
            toast.type === "error" ? "bg-rose-600" : "bg-emerald-600"
          }`}
        >
          {toast.type === "error" ? (
            <FiX className="text-xs" />
          ) : (
            <BsCheck2Circle className="text-sm" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Support;