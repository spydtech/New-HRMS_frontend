// import React, { useState } from "react";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { AiFillEdit, AiFillDelete } from "react-icons/ai"; // Import React Icons

// const departmentOptions = [
//   "Marketing",
//   "Human Resources",
//   "Administration",
//   "Accounts",
//   "Sales",
//   "Finance",
//   "IT",
//   "Customer Support",
//   "Operations",
//   "Legal",
//   "Product Management",
// ];

// const Departments = ({ isModalOpen, setIsModalOpen, logActivity }) => {
//   const [departmentDetails, setDepartmentDetails] = useState([
//     {
//       id: "1",
//       DepartmentName: "Marketing",
//       EmployeeCount: "0",
//       Status: "Active",
//       Action: "Make Inactive",
//     },
//   ]);
//   const [selectedDepartment, setSelectedDepartment] = useState("");
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [selectedDepartmentId, setSelectedDepartmentId] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [editDepartment, setEditDepartment] = useState(null);

//   const handleDepartmentChange = (e) => setSelectedDepartment(e.target.value);

//   const handleDepartmentSubmit = () => {
//     if (selectedDepartment) {
//       const newDepartment = {
//         id: (departmentDetails.length + 1).toString(),
//         DepartmentName: selectedDepartment,
//         EmployeeCount: "0",
//         Status: "Active",
//         Action: "Make Inactive",
//       };

//       setDepartmentDetails([...departmentDetails, newDepartment]);
//       setSuccessMessage("Department Successfully Added");
//       setShowSuccessMessage(true);
//       setIsModalOpen(false); // Close the modal after submission

//       // Log the activity
//       logActivity(`Added new department: ${newDepartment.DepartmentName}`);

//       // Hide the success message after 2 seconds
//       setTimeout(() => setShowSuccessMessage(false), 2000);
//     }
//   };

//   const toggleStatus = (id) => {
//     setSelectedDepartmentId(id);
//     setShowConfirmModal(true);
//   };

//   const handleConfirmAction = () => {
//     setDepartmentDetails((prevDetails) =>
//       prevDetails.map((department) =>
//         department.id === selectedDepartmentId
//           ? {
//               ...department,
//               Status: department.Status === "Active" ? "Inactive" : "Active",
//               Action:
//                 department.Status === "Active"
//                   ? "Make Active"
//                   : "Make Inactive",
//             }
//           : department
//       )
//     );

//     const department = departmentDetails.find(
//       (dept) => dept.id === selectedDepartmentId
//     );
//     const message =
//       department.Status === "Active"
//         ? "Department Inactivated"
//         : "Department Activated";

//     setSuccessMessage(message);
//     setShowSuccessMessage(true);
//     setShowConfirmModal(false);
//     setSelectedDepartmentId(null);

//     // Log the activity
//     logActivity(`${message}: ${department.DepartmentName}`);

//     // Hide the success message after 2 seconds
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const handleCancelAction = () => {
//     setShowConfirmModal(false);
//     setSelectedDepartmentId(null);
//   };

//   const startEditing = (id) => {
//     const departmentToEdit = departmentDetails.find((dept) => dept.id === id);
//     setEditDepartment(departmentToEdit);
//     setIsEditing(true);
//   };

//   const handleEditChange = (e) => {
//     setEditDepartment({
//       ...editDepartment,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSaveEdit = () => {
//     setDepartmentDetails((prevDetails) =>
//       prevDetails.map((department) =>
//         department.id === editDepartment.id
//           ? {
//               ...editDepartment,
//               Action:
//                 editDepartment.Status === "Active"
//                   ? "Make Inactive"
//                   : "Make Active",
//             }
//           : department
//       )
//     );

//     // Log the activity
//     logActivity(`Updated department: ${editDepartment.DepartmentName}`);

//     // Notify user of success
//     setSuccessMessage("Department updated successfully");
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 2000);

//     setIsEditing(false);
//     setEditDepartment(null);
//   };

//   const handleDelete = (id) => {
//     setDepartmentDetails((prevDetails) =>
//       prevDetails.filter((department) => department.id !== id)
//     );

//     // Log the activity
//     logActivity(`Deleted department with ID: ${id}`);

//     // Notify user of success
//     setSuccessMessage("Department deleted successfully");
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const totalDepartmentRecords = departmentDetails.length;
//   const selectedDepartmentDetail = departmentDetails.find(
//     (dept) => dept.id === selectedDepartmentId
//   );

//   return (
//     <div className="flex flex-col flex-grow">
//       <div className="overflow-x-auto flex-grow">
//         <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//             <thead className="text-[#E65F2B]">
//               <tr>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Department Name
//                 </th>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Employee Count
//                 </th>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Status
//                 </th>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Toggle Status
//                 </th>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {departmentDetails.map((department) => (
//                 <tr key={department.id}>
//                   <td className="p-2 text-center text-[#E65F2B] whitespace-nowrap overflow-hidden text-ellipsis">
//                     {department.DepartmentName}
//                   </td>
//                   <td className="p-2 text-center text-[#E65F2B] whitespace-nowrap overflow-hidden text-ellipsis">
//                     {department.EmployeeCount}
//                   </td>
//                   <td
//                     className={`p-2 text-center whitespace-nowrap overflow-hidden text-ellipsis ${
//                       department.Status === "Active"
//                         ? "text-green-500"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {department.Status}
//                   </td>
//                   <td className="p-2 text-center whitespace-nowrap overflow-hidden text-ellipsis">
//                     <button
//                       onClick={() => toggleStatus(department.id)}
//                       className="text-[#E65F2B] underline hover:text-[#d4551a]"
//                     >
//                       {department.Status === "Active"
//                         ? "Make Inactive"
//                         : "Make Active"}
//                     </button>
//                   </td>
//                   <td className="p-2 justify-center   flex gap-2 items-center whitespace-nowrap overflow-hidden text-ellipsis">
//                     <button
//                       onClick={() => startEditing(department.id)}
//                       className="text-[#E65F2B] hover:text-[#d4551a]"
//                     >
//                       <AiFillEdit size={20} className="text-green-600" />
//                     </button>
//                     <button
//                       onClick={() => handleDelete(department.id)}
//                       className="text-[#E65F2B] hover:text-[#d4551a]"
//                     >
//                       <AiFillDelete size={20} className="text-red-600" />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//       <div className="mt-4 self-start text-[#E65F2B]">
//         <h1>Total Records: {totalDepartmentRecords}</h1>
//       </div>

//       {/* Modal for adding new department */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//             <h2 className="text-2xl mb-4 text-[#E65F2B]">Add New Department</h2>
//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-40">
//                 Department Name
//               </label>
//               <select
//                 value={selectedDepartment}
//                 onChange={handleDepartmentChange}
//                 className="block border-[#E65F2B] border rounded-md shadow-sm h-[50px] px-2 flex-1"
//               >
//                 <option value="">Select Department</option>
//                 {departmentOptions.map((dept) => (
//                   <option key={dept} value={dept}>
//                     {dept}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={handleDepartmentSubmit}
//                 className="px-4 py-2 bg-[#E65F2B]  text-white rounded-md hover:bg-[#d4551a]"
//               >
//                 Save
//               </button>
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Modal for editing department */}
//       {isEditing && editDepartment && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//             <h2 className="text-2xl mb-4 text-[#E65F2B]">Edit Department</h2>
//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-40">
//                 Department Name
//               </label>
//               <input
//                 type="text"
//                 name="DepartmentName"
//                 value={editDepartment.DepartmentName}
//                 onChange={handleEditChange}
//                 className="block border-[#E65F2B] border rounded-md shadow-sm h-[50px] px-2 flex-1"
//               />
//             </div>

//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={() => setIsEditing(false)}
//                 className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSaveEdit}
//                 className="px-4 py-2 bg-[#E65F2B]  text-white rounded-md hover:bg-[#d4551a]"
//               >
//                 Save Changes
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Message */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div
//             className="p-8 rounded-lg text-center text-white"
//             style={{
//               background: "linear-gradient(180deg, #E65F2B 0%, #FFC252 100%)",
//             }}
//           >
//             <h2 className="text-3xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>{successMessage}</p>
//           </div>
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirmModal && selectedDepartmentDetail && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//             <h2 className="text-xl mb-4 text-[#E65F2B]">Department Status</h2>
//             <p className="mb-6">
//               Are you sure you want to make this department <br />
//               <span className="font-semibold">
//                 {selectedDepartmentDetail.DepartmentName}
//               </span>
//               {selectedDepartmentDetail.Status === "Active"
//                 ? " Inactive?"
//                 : " Active?"}
//             </p>
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={handleConfirmAction}
//                 className={`px-4 py-2 text-white rounded-md ${
//                   selectedDepartmentDetail.Status === "Active"
//                     ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                     : "bg-gradient-to-r from-[#FFC252] to-[#E65F2B]"
//                 }`}
//               >
//                 {selectedDepartmentDetail.Status === "Active"
//                   ? "Make Inactive"
//                   : "Make Active"}
//               </button>
//               <button
//                 onClick={handleCancelAction}
//                 className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Departments;





// src/admin/options/company_settings/company/Departments.jsx
import React, { useEffect, useRef, useState } from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import {
  AiOutlineAppstore,
  AiOutlineEdit,
  AiOutlineDelete,
  AiOutlineClose,
  AiOutlinePlus,
} from "react-icons/ai";

const departmentOptions = [
  "Marketing",
  "Human Resources",
  "Administration",
  "Accounts",
  "Sales",
  "Finance",
  "IT",
  "Customer Support",
  "Operations",
  "Legal",
  "Product Management",
];

// Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  primaryBorder: "var(--primary-border, #fed7aa)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const Departments = ({ isModalOpen, setIsModalOpen, logActivity }) => {
  const [departmentDetails, setDepartmentDetails] = useState([
    {
      id: "1",
      DepartmentName: "Marketing",
      EmployeeCount: "0",
      Status: "Active",
      Action: "Make Inactive",
    },
  ]);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editDepartment, setEditDepartment] = useState(null);
  const toastTimerRef = useRef(null);

  const triggerToast = (message) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setShowSuccessMessage(false);
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (showConfirmModal) {
        setShowConfirmModal(false);
        setSelectedDepartmentId(null);
      } else if (isEditing) {
        setIsEditing(false);
        setEditDepartment(null);
      } else if (isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, isEditing, showConfirmModal, setIsModalOpen]);

  const handleDepartmentChange = (e) => setSelectedDepartment(e.target.value);

  const handleCloseAddModal = () => {
    setSelectedDepartment("");
    setIsModalOpen(false);
  };

  const handleDepartmentSubmit = (e) => {
    e?.preventDefault();
    if (!selectedDepartment) return;

    const newDepartment = {
      id: Date.now().toString(),
      DepartmentName: selectedDepartment,
      EmployeeCount: "0",
      Status: "Active",
      Action: "Make Inactive",
    };

    setDepartmentDetails((prev) => [...prev, newDepartment]);
    setSelectedDepartment("");
    setIsModalOpen(false);
    triggerToast("Department successfully added");

    if (typeof logActivity === "function") {
      logActivity(`Added new department: ${newDepartment.DepartmentName}`);
    }
  };

  const toggleStatus = (id) => {
    setSelectedDepartmentId(id);
    setShowConfirmModal(true);
  };

  const handleConfirmAction = () => {
    const department = departmentDetails.find(
      (dept) => dept.id === selectedDepartmentId
    );
    if (!department) return;

    const nextStatus = department.Status === "Active" ? "Inactive" : "Active";

    setDepartmentDetails((prevDetails) =>
      prevDetails.map((dept) =>
        dept.id === selectedDepartmentId
          ? {
              ...dept,
              Status: nextStatus,
              Action:
                nextStatus === "Active" ? "Make Inactive" : "Make Active",
            }
          : dept
      )
    );

    const message =
      nextStatus === "Inactive"
        ? "Department inactivated"
        : "Department activated";

    setShowConfirmModal(false);
    setSelectedDepartmentId(null);
    triggerToast(message);

    if (typeof logActivity === "function") {
      logActivity(`${message}: ${department.DepartmentName}`);
    }
  };

  const handleCancelAction = () => {
    setShowConfirmModal(false);
    setSelectedDepartmentId(null);
  };

  const startEditing = (id) => {
    const departmentToEdit = departmentDetails.find((dept) => dept.id === id);
    if (!departmentToEdit) return;
    setEditDepartment({ ...departmentToEdit });
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    setEditDepartment((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSaveEdit = (e) => {
    e?.preventDefault();
    if (!editDepartment?.DepartmentName?.trim()) return;

    const trimmedName = editDepartment.DepartmentName.trim();

    setDepartmentDetails((prevDetails) =>
      prevDetails.map((department) =>
        department.id === editDepartment.id
          ? {
              ...editDepartment,
              DepartmentName: trimmedName,
              Action:
                editDepartment.Status === "Active"
                  ? "Make Inactive"
                  : "Make Active",
            }
          : department
      )
    );

    if (typeof logActivity === "function") {
      logActivity(`Updated department: ${trimmedName}`);
    }

    triggerToast("Department updated successfully");
    setIsEditing(false);
    setEditDepartment(null);
  };

  const handleDelete = (id) => {
    const target = departmentDetails.find((dept) => dept.id === id);
    setDepartmentDetails((prevDetails) =>
      prevDetails.filter((department) => department.id !== id)
    );

    if (typeof logActivity === "function") {
      logActivity(
        `Deleted department: ${target?.DepartmentName ?? `ID ${id}`}`
      );
    }

    triggerToast("Department deleted successfully");
  };

  const totalDepartmentRecords = departmentDetails.length;
  const activeCount = departmentDetails.filter(
    (d) => d.Status === "Active"
  ).length;
  const selectedDepartmentDetail = departmentDetails.find(
    (dept) => dept.id === selectedDepartmentId
  );

  return (
    <div className="space-y-4">
      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        {departmentDetails.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <span
              className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <AiOutlineAppstore className="text-2xl" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-slate-800">
              No departments found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Add a department to organize your teams.
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
              style={{
                background: T.gradient,
                boxShadow: `0 6px 16px -8px ${T.primaryRing}`,
              }}
            >
              <AiOutlinePlus className="text-sm" aria-hidden="true" />
              Add Department
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
              <thead className="bg-slate-50/80">
                <tr>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Department Name
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Employees
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Toggle Status
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {departmentDetails.map((department) => {
                  const isActive = department.Status === "Active";
                  return (
                    <tr
                      key={department.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: T.primarySoft,
                              color: T.primary,
                            }}
                          >
                            <AiOutlineAppstore
                              className="text-base"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="font-medium text-slate-900">
                            {department.DepartmentName}
                          </span>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-center">
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                          {department.EmployeeCount}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-center">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActive ? "bg-emerald-500" : "bg-rose-500"
                            }`}
                          />
                          {department.Status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => toggleStatus(department.id)}
                          className="rounded-lg px-2.5 py-1 text-xs font-semibold transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          style={{
                            backgroundColor: T.primarySoft,
                            color: T.primary,
                          }}
                        >
                          {isActive ? "Make Inactive" : "Make Active"}
                        </button>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => startEditing(department.id)}
                            aria-label={`Edit ${department.DepartmentName}`}
                            title="Edit department"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          >
                            <AiOutlineEdit className="text-base" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(department.id)}
                            aria-label={`Delete ${department.DepartmentName}`}
                            title="Delete department"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          >
                            <AiOutlineDelete className="text-base" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
        <span>
          Total Records:{" "}
          <strong className="font-semibold text-slate-800">
            {totalDepartmentRecords}
          </strong>
        </span>
        {totalDepartmentRecords > 0 && (
          <span
            className="rounded-full px-2.5 py-0.5 font-semibold"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            {activeCount} Active
          </span>
        )}
      </div>

      {/* Add New Department Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-department-title"
          onClick={handleCloseAddModal}
        >
          <form
            onSubmit={handleDepartmentSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <AiOutlineAppstore className="text-lg" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="add-department-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Add New Department
                  </h2>
                  <p className="text-xs text-slate-500">
                    Choose a department to add to your organization.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseAddModal}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <AiOutlineClose className="text-base" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <label
                htmlFor="department-select"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                Department Name
              </label>
              <select
                id="department-select"
                value={selectedDepartment}
                onChange={handleDepartmentChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
              >
                <option value="">Select Department</option>
                {departmentOptions.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCloseAddModal}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!selectedDepartment}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                Save Department
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Department Modal */}
      {isEditing && editDepartment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-department-title"
          onClick={() => {
            setIsEditing(false);
            setEditDepartment(null);
          }}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <AiOutlineEdit className="text-lg" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="edit-department-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Edit Department
                  </h2>
                  <p className="text-xs text-slate-500">
                    Update the department name below.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setEditDepartment(null);
                }}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <AiOutlineClose className="text-base" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <label
                htmlFor="edit-department-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
              >
                Department Name
              </label>
              <input
                id="edit-department-name"
                type="text"
                name="DepartmentName"
                value={editDepartment.DepartmentName}
                onChange={handleEditChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
              />
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setEditDepartment(null);
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!editDepartment.DepartmentName?.trim()}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && selectedDepartmentDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-status-title"
          onClick={handleCancelAction}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
          >
            <div className="flex items-start gap-3.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <AiOutlineAppstore className="text-lg" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  id="confirm-status-title"
                  className="text-base font-bold text-slate-900"
                >
                  Update Department Status
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Are you sure you want to make{" "}
                  <span className="font-semibold text-slate-800">
                    {selectedDepartmentDetail.DepartmentName}
                  </span>{" "}
                  {selectedDepartmentDetail.Status === "Active"
                    ? "Inactive"
                    : "Active"}
                  ?
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCancelAction}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                {selectedDepartmentDetail.Status === "Active"
                  ? "Make Inactive"
                  : "Make Active"}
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
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <AiOutlineClose className="text-sm" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Departments;