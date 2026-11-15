// import React, { useState, useEffect } from 'react';
// import { IoMdCheckmarkCircleOutline } from 'react-icons/io';

// const EmployeeFeedback = ({ logActivity }) => {
//     const [isChecked, setIsChecked] = useState(true);
//     const [initialCheckedState, setInitialCheckedState] = useState(true);
//     const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
//     const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//     const [successMessage, setSuccessMessage] = useState('');
//     const [isEditMode, setIsEditMode] = useState(false);

//     useEffect(() => {
//         const savedState = localStorage.getItem('isChecked');
//         if (savedState !== null) {
//             setIsChecked(JSON.parse(savedState));
//             setInitialCheckedState(JSON.parse(savedState));
//         }
//     }, []);

//     useEffect(() => {
//         localStorage.setItem('isChecked', JSON.stringify(isChecked));
//     }, [isChecked]);

//     const handleSave = () => {
//         setIsConfirmModalOpen(true);
//     };

//     const handleConfirmSave = () => {
//         setIsConfirmModalOpen(false);

//         if (isChecked !== initialCheckedState) {
//             const message = isChecked ? 'Employee feedback turned on' : 'Employee feedback turned off';
//             logActivity(message);
//         }

//         setSuccessMessage('Successfully updated employee feedback');
//         setShowSuccessMessage(true);

//         setTimeout(() => {
//             setShowSuccessMessage(false);
//         }, 3000);

//         setInitialCheckedState(isChecked); // Update the initial state to current state after saving
//         setIsEditMode(false);
//     };

//     const handleCancelSave = () => {
//         setIsChecked(initialCheckedState); // Revert to initial state if cancelled
//         setIsEditMode(false);
//     };

//     const handleToggleChange = () => {
//         if (isEditMode) {
//             setIsChecked(prev => !prev);
//         }
//     };

//     const handleEditButtonClick = () => {
//         setIsEditMode(true);
//     };

//     return (
//         <div className="flex flex-col items-center p-4 sm:p-2 space-y-6 sm:space-y-4 relative">
//             <div className="flex flex-col items-center space-y-4">
//                 <div className="flex items-center space-x-2">
//                     <h2 className="text-lg sm:text-base text-[#E65F2B]">Employee Feedback</h2>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                         <input
//                             type="checkbox"
//                             className="sr-only peer"
//                             checked={isChecked}
//                             onChange={handleToggleChange}
//                             disabled={!isEditMode}
//                         />
//                         <div
//                             className={`relative flex items-center ${isChecked ? 'bg-gradient-to-r from-[#E65F2B] to-[#FFC252]' : 'bg-black'} transition-colors duration-300`}
//                             style={{ width: '60px', height: '25px', borderRadius: '50px' }}
//                         >
//                             <div
//                                 className={`absolute bg-white rounded-full transition-transform duration-300`}
//                                 style={{ width: '25px', height: '25px', top: '0', left: isChecked ? '35px' : '0' }}
//                             />
//                         </div>
//                     </label>
//                 </div>
//             </div>

//             <div className=" p-5 flex flex-row">
//                 {!isEditMode ? (
//                     <button
//                         onClick={handleEditButtonClick}
//                         className="bg-[#E65F2B]  text-white h-[40px] w-[120px] rounded-md"
//                     >
//                         Edit
//                     </button>
//                 ) : (
//                     <>
//                         <button
//                             onClick={handleCancelSave}
//                             className="bg-gray-300 text-black h-[40px] w-[120px] rounded-md hover:bg-gray-400 mr-1"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             onClick={handleSave}
//                             className="bg-gradient-to-r from-[#E65F2B] to-[#FFC252] text-white h-[40px] w-[120px] rounded-md hover:from-[#d4551a] hover:to-[#ffc107]"
//                         >
//                             Save
//                         </button>
//                     </>
//                 )}
//             </div>

//             {isConfirmModalOpen && (
//                 <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50" aria-labelledby="confirm-modal-title">
//                     <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//                         <h1 id="confirm-modal-title" className="text-[#E65F2B] text-xl font-bold mb-2">Confirm Save</h1>
//                         <p className="mb-4 text-[#E65F2B]">Are you sure you want to save the Employee Feedback Settings?</p>
//                         <div className="flex justify-center space-x-4">
//                             <button
//                                 onClick={handleConfirmSave}
//                                 className="bg-gradient-to-r from-[#E65F2B] to-[#FFC252] text-white h-[40px] w-[120px] rounded-md hover:from-[#d4551a] hover:to-[#ffc107]"
//                             >
//                                 Yes
//                             </button>
//                             <button
//                                 onClick={() => setIsConfirmModalOpen(false)}
//                                 className="bg-gray-300 text-black h-[40px] w-[120px] rounded-md hover:bg-gray-400"
//                             >
//                                 No
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {showSuccessMessage && (
//                 <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//                     <div
//                         className="p-8 rounded-lg text-center text-white"
//                         style={{ background: 'linear-gradient(180deg, #E65F2B 0%, #FFC252 100%)' }}
//                     >
//                         <h2 className="text-3xl mb-4">
//                             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//                         </h2>
//                         <p>{successMessage}</p>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default EmployeeFeedback;



// src/admin/options/company_settings/company/EmployeeFeedback.jsx
import React, { useEffect, useRef, useState } from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { AiOutlineMessage, AiOutlineEdit, AiOutlineClose } from "react-icons/ai";

// Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  primaryBorder: "var(--primary-border, #fed7aa)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const STORAGE_KEY = "isChecked";

const getInitialChecked = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      return Boolean(JSON.parse(saved));
    }
  } catch {
    /* ignore storage errors */
  }
  return true;
};

const EmployeeFeedback = ({ logActivity }) => {
  const [initialCheckedState, setInitialCheckedState] = useState(getInitialChecked);
  const [isChecked, setIsChecked] = useState(initialCheckedState);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCheckedState));
    } catch {
      /* ignore storage errors */
    }
  }, [initialCheckedState]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isConfirmModalOpen) {
        setIsConfirmModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isConfirmModalOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const hasChanges = isChecked !== initialCheckedState;

  const handleToggleChange = () => {
    if (!isEditMode) return;
    setIsChecked((prev) => !prev);
  };

  const handleEditButtonClick = () => {
    setIsEditMode(true);
  };

  const handleCancelSave = () => {
    setIsChecked(initialCheckedState);
    setIsEditMode(false);
  };

  const handleSave = () => {
    setIsConfirmModalOpen(true);
  };

  const handleConfirmSave = () => {
    setIsConfirmModalOpen(false);

    if (hasChanges && typeof logActivity === "function") {
      const message = isChecked
        ? "Employee feedback turned on"
        : "Employee feedback turned off";
      logActivity(message);
    }

    setInitialCheckedState(isChecked);
    setIsEditMode(false);

    setSuccessMessage("Successfully updated employee feedback");
    setShowSuccessMessage(true);

    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  return (
    <div className="space-y-5">
      {/* Setting Card */}
      <div
        className="rounded-2xl border p-5 transition-colors sm:p-6"
        style={{
          borderColor: isEditMode ? T.primaryBorder : "#f1f5f9",
          backgroundColor: isEditMode ? T.primarySoft : "#f8fafc",
        }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-100"
              style={{ color: T.primary }}
            >
              <AiOutlineMessage className="text-lg" aria-hidden="true" />
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  Allow Employee Feedback
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isChecked
                      ? isEditMode
                        ? "bg-white ring-1 ring-slate-200/70"
                        : ""
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                  style={
                    isChecked
                      ? {
                          backgroundColor: isEditMode ? "#ffffff" : T.primarySoft,
                          color: T.primary,
                        }
                      : undefined
                  }
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isChecked ? "" : "bg-slate-400"
                    }`}
                    style={
                      isChecked ? { backgroundColor: T.primary } : undefined
                    }
                  />
                  {isChecked ? "Enabled" : "Disabled"}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                When enabled, employees can submit feedback directly from their
                workspace.
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs font-medium text-slate-500 sm:hidden">
              Status
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isChecked}
              aria-label="Toggle employee feedback"
              disabled={!isEditMode}
              onClick={handleToggleChange}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] ${
                isEditMode
                  ? "cursor-pointer"
                  : "cursor-not-allowed opacity-65"
              }`}
              style={{
                background: isChecked ? T.gradient : "#cbd5e1",
                boxShadow:
                  isEditMode && isChecked
                    ? `0 4px 12px -4px ${T.primaryRing}`
                    : undefined,
              }}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  isChecked ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {isEditMode && (
          <p
            className="mt-4 border-t pt-3 text-xs font-medium"
            style={{ borderColor: T.primaryBorder, color: T.primary }}
          >
            Edit mode active — toggle the switch above and click Save to apply
            changes.
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-end gap-2.5">
        {!isEditMode ? (
          <button
            type="button"
            onClick={handleEditButtonClick}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
            style={{
              background: T.gradient,
              boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
            }}
          >
            <AiOutlineEdit className="text-base" aria-hidden="true" />
            Edit Settings
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={handleCancelSave}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
              style={{
                background: T.gradient,
                boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
              }}
            >
              Save Changes
            </button>
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      {isConfirmModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
          onClick={() => setIsConfirmModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <AiOutlineMessage className="text-lg" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h4
                  id="confirm-modal-title"
                  className="text-base font-bold text-slate-900"
                >
                  Confirm Save
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  {hasChanges
                    ? `Are you sure you want to turn employee feedback ${
                        isChecked ? "on" : "off"
                      }?`
                    : "Are you sure you want to save the Employee Feedback settings?"}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
              >
                No, Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSave}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                Yes, Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            <IoMdCheckmarkCircleOutline className="text-xl" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-slate-800">{successMessage}</p>
          <button
            type="button"
            onClick={() => setShowSuccessMessage(false)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
          >
            <AiOutlineClose className="text-sm" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeFeedback;