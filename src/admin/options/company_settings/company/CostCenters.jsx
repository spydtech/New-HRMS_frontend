// import React, { useState } from "react";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { AiFillEdit, AiFillDelete } from "react-icons/ai"; // Import React Icons

// const CostCenters = ({ isModalOpen, setIsModalOpen, logActivity }) => {
//   const [costCenterDetails, setCostCenterDetails] = useState([
//     {
//       id: "1",
//       costCenter: "Customer Service",
//       Status: "Active",
//       Action: "Make Inactive",
//     },
//   ]);
//   const [costCenter, setCostCenter] = useState("");
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [selectedCostCenterId, setSelectedCostCenterId] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [editCostCenter, setEditCostCenter] = useState(null);

//   const handleCostCenterChange = (e) => setCostCenter(e.target.value);

//   const handleCostCenterSubmit = () => {
//     if (costCenter.trim()) {
//       const newCostCenter = {
//         id: (costCenterDetails.length + 1).toString(),
//         costCenter,
//         Status: "Active",
//         Action: "Make Inactive",
//       };

//       setCostCenterDetails([...costCenterDetails, newCostCenter]);
//       setSuccessMessage("Successfully Added Cost Center");
//       setShowSuccessMessage(true);
//       setIsModalOpen(false); // Close the modal after submission

//       // Log the activity
//       logActivity(`Added new cost center: ${newCostCenter.costCenter}`);

//       // Hide the success message after 2 seconds
//       setTimeout(() => setShowSuccessMessage(false), 2000);
//     }
//   };

//   const toggleStatus = (id) => {
//     setSelectedCostCenterId(id);
//     setShowConfirmModal(true);
//   };

//   const handleConfirmAction = () => {
//     setCostCenterDetails((prevDetails) =>
//       prevDetails.map((costCenter) =>
//         costCenter.id === selectedCostCenterId
//           ? {
//               ...costCenter,
//               Status: costCenter.Status === "Active" ? "Inactive" : "Active",
//               Action:
//                 costCenter.Status === "Active"
//                   ? "Make Active"
//                   : "Make Inactive",
//             }
//           : costCenter
//       )
//     );

//     const costCenter = costCenterDetails.find(
//       (cc) => cc.id === selectedCostCenterId
//     );
//     const message =
//       costCenter.Status === "Active"
//         ? "Cost Center Inactivated"
//         : "Cost Center Activated";

//     setSuccessMessage(message);
//     setShowSuccessMessage(true);
//     setShowConfirmModal(false);
//     setSelectedCostCenterId(null);

//     // Log the activity
//     logActivity(`${message}: ${costCenter.costCenter}`);

//     // Hide the success message after 2 seconds
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const handleCancelAction = () => {
//     setShowConfirmModal(false);
//     setSelectedCostCenterId(null);
//   };

//   const startEditing = (id) => {
//     const costCenterToEdit = costCenterDetails.find((cc) => cc.id === id);
//     setEditCostCenter(costCenterToEdit);
//     setIsEditing(true);
//   };

//   const handleEditChange = (e) => {
//     setEditCostCenter({
//       ...editCostCenter,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSaveEdit = () => {
//     setCostCenterDetails((prevDetails) =>
//       prevDetails.map((costCenter) =>
//         costCenter.id === editCostCenter.id
//           ? {
//               ...editCostCenter,
//               Action:
//                 editCostCenter.Status === "Active"
//                   ? "Make Inactive"
//                   : "Make Active",
//             }
//           : costCenter
//       )
//     );

//     // Log the activity
//     logActivity(`Updated cost center: ${editCostCenter.costCenter}`);

//     // Notify user of success
//     setSuccessMessage("Cost Center updated successfully");
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 2000);

//     setIsEditing(false);
//     setEditCostCenter(null);
//   };

//   const handleDelete = (id) => {
//     setCostCenterDetails((prevDetails) =>
//       prevDetails.filter((costCenter) => costCenter.id !== id)
//     );

//     // Log the activity
//     logActivity(`Deleted cost center with ID: ${id}`);

//     // Notify user of success
//     setSuccessMessage("Cost Center deleted successfully");
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const totalCostCenterRecords = costCenterDetails.length;
//   const selectedCostCenter = costCenterDetails.find(
//     (cc) => cc.id === selectedCostCenterId
//   );

//   return (
//     <div className="flex flex-col flex-grow">
//       <div className="overflow-x-auto flex-grow">
//         <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//             <thead className="text-[#E65F2B]">
//               <tr>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Cost Center
//                 </th>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Status
//                 </th>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Action
//                 </th>
//                 <th className="p-2 whitespace-nowrap py-3 border-r border-white bg-[#e65f2b] text-white">
//                   Edit/Delete
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {costCenterDetails.map((costCenter) => (
//                 <tr key={costCenter.id}>
//                   <td className="p-2 text-center text-[#E65F2B] whitespace-nowrap overflow-hidden text-ellipsis">
//                     {costCenter.costCenter}
//                   </td>
//                   <td
//                     className={`p-2  text-center whitespace-nowrap overflow-hidden text-ellipsis ${
//                       costCenter.Status === "Active"
//                         ? "text-green-500"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {costCenter.Status}
//                   </td>
//                   <td className="p-2  text-center text-[#E65F2B] whitespace-nowrap overflow-hidden text-ellipsis">
//                     <h1
//                       onClick={() => toggleStatus(costCenter.id)}
//                       className="cursor-pointer text-[#E65F2B] underline hover:text-[#d4551a]"
//                     >
//                       {costCenter.Action}
//                     </h1>
//                   </td>
//                   <td className="p-2  justify-center flex gap-2 items-center whitespace-nowrap overflow-hidden text-ellipsis">
//                     <button
//                       onClick={() => startEditing(costCenter.id)}
//                       className="text-[#E65F2B] hover:text-[#d4551a]"
//                     >
//                       <AiFillEdit size={20} className="text-green-600" />
//                     </button>
//                     <button
//                       onClick={() => handleDelete(costCenter.id)}
//                       className=" hover:text-[#d4551a]"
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
//         <h1>Total Records: {totalCostCenterRecords}</h1>
//       </div>

//       {/* Modal for adding new cost center */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//             <h2 className="text-2xl mb-4 text-[#E65F2B]">
//               Add New Cost Center
//             </h2>
//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-40">
//                 Cost Center
//               </label>
//               <input
//                 type="text"
//                 value={costCenter}
//                 onChange={handleCostCenterChange}
//                 className="block border-[#E65F2B] border rounded-md shadow-sm h-[50px] px-2 flex-1"
//                 placeholder="Enter Cost Center Name"
//               />
//             </div>

//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={handleCostCenterSubmit}
//                 className="px-4 py-2 bg-[#E65F2B] text-white rounded-md hover:bg-[#d4551a]"
//               >
//                 Add Cost Center
//               </button>
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Modal for editing cost center */}
//       {isEditing && editCostCenter && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//             <h2 className="text-2xl mb-4 text-[#E65F2B]">Edit Cost Center</h2>
//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-40">
//                 Cost Center
//               </label>
//               <input
//                 type="text"
//                 name="costCenter"
//                 value={editCostCenter.costCenter}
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
//       {showConfirmModal && selectedCostCenter && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//             <h2 className="text-xl mb-4 text-[#E65F2B]">Cost Center Status</h2>
//             <p className="mb-6">
//               Are you sure you want to make this cost center <br />
//               <span className="font-semibold">
//                 {selectedCostCenter.costCenter}
//               </span>
//               {selectedCostCenter.Status === "Active"
//                 ? " Inactive?"
//                 : " Active?"}
//             </p>
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={handleConfirmAction}
//                 className={`px-4 py-2 text-white rounded-md ${
//                   selectedCostCenter.Status === "Active"
//                     ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                     : "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                 }`}
//               >
//                 {selectedCostCenter.Status === "Active"
//                   ? "Inactivate"
//                   : "Activate"}
//               </button>
//               <button
//                 onClick={handleCancelAction}
//                 className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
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

// export default CostCenters;







// src/admin/options/company_settings/company/CostCenters.jsx
import React, { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  IoMdCheckmarkCircleOutline,
  IoMdCloseCircleOutline,
} from "react-icons/io";
import { AiFillEdit, AiFillDelete } from "react-icons/ai";
import { FaPlusCircle } from "react-icons/fa";
import { FiX, FiSearch } from "react-icons/fi";

// Theme tokens with fallbacks
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const StatusPill = ({ status }) => {
  const isActive = status === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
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
      {status}
    </span>
  );
};

const IconButton = ({ onClick, label, children, variant = "default" }) => {
  const variants = {
    default: "text-slate-500 hover:bg-slate-100 hover:text-slate-700",
    edit: "text-emerald-600 hover:bg-emerald-50",
    delete: "text-rose-600 hover:bg-rose-50",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

const Modal = ({ children, onClose, labelledBy }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    aria-labelledby={labelledBy}
    onMouseDown={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}
  >
    {children}
  </div>
);

const CostCenters = ({ isModalOpen, setIsModalOpen, logActivity }) => {
  const [costCenterDetails, setCostCenterDetails] = useState([
    {
      id: uuidv4(),
      costCenter: "Customer Service",
      Status: "Active",
    },
  ]);
  const [costCenter, setCostCenter] = useState("");
  const [search, setSearch] = useState("");

  // Toast (success / error)
  const [toast, setToast] = useState(null); // { type: 'success'|'error', message }

  // Toggle status
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedCostCenterId, setSelectedCostCenterId] = useState(null);

  // Edit
  const [editCostCenter, setEditCostCenter] = useState(null);

  // Delete confirm
  const [deleteId, setDeleteId] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2200);
  };

  // Escape closes any modal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (isModalOpen) setIsModalOpen(false);
      if (editCostCenter) setEditCostCenter(null);
      if (showConfirmModal) setShowConfirmModal(false);
      if (deleteId) setDeleteId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen, editCostCenter, showConfirmModal, deleteId, setIsModalOpen]);

  const resetAddForm = () => {
    setCostCenter("");
  };

  const handleAddClose = () => {
    resetAddForm();
    setIsModalOpen(false);
  };

  const handleCostCenterSubmit = () => {
    const value = costCenter.trim();
    if (!value) {
      showToast("Please enter a cost center name", "error");
      return;
    }
    if (
      costCenterDetails.some(
        (cc) => cc.costCenter.toLowerCase() === value.toLowerCase()
      )
    ) {
      showToast("A cost center with this name already exists", "error");
      return;
    }

    setCostCenterDetails((prev) => [
      ...prev,
      { id: uuidv4(), costCenter: value, Status: "Active" },
    ]);
    logActivity(`Added new cost center: ${value}`);
    showToast("Successfully added cost center");
    resetAddForm();
    setIsModalOpen(false);
  };

  const toggleStatus = (id) => {
    setSelectedCostCenterId(id);
    setShowConfirmModal(true);
  };

  const handleConfirmAction = () => {
    if (!selectedCostCenterId) return;
    const target = costCenterDetails.find((c) => c.id === selectedCostCenterId);
    if (!target) return;
    const willBeActive = target.Status !== "Active";

    setCostCenterDetails((prev) =>
      prev.map((c) =>
        c.id === selectedCostCenterId
          ? { ...c, Status: willBeActive ? "Active" : "Inactive" }
          : c
      )
    );

    const message = willBeActive
      ? "Cost center activated"
      : "Cost center inactivated";
    logActivity(`${message}: ${target.costCenter}`);
    showToast(message);
    setShowConfirmModal(false);
    setSelectedCostCenterId(null);
  };

  const handleCancelAction = () => {
    setShowConfirmModal(false);
    setSelectedCostCenterId(null);
  };

  const startEditing = (id) => {
    const target = costCenterDetails.find((c) => c.id === id);
    if (target) setEditCostCenter({ ...target });
  };

  const handleSaveEdit = () => {
    if (!editCostCenter) return;
    const value = editCostCenter.costCenter.trim();
    if (!value) {
      showToast("Cost center name cannot be empty", "error");
      return;
    }
    setCostCenterDetails((prev) =>
      prev.map((c) =>
        c.id === editCostCenter.id ? { ...c, costCenter: value } : c
      )
    );
    logActivity(`Updated cost center: ${value}`);
    showToast("Cost center updated successfully");
    setEditCostCenter(null);
  };

  const handleDelete = (id) => {
    const target = costCenterDetails.find((c) => c.id === id);
    setCostCenterDetails((prev) => prev.filter((c) => c.id !== id));
    logActivity(`Deleted cost center: ${target?.costCenter ?? id}`);
    showToast("Cost center deleted successfully");
    setDeleteId(null);
  };

  const filteredDetails = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return costCenterDetails;
    return costCenterDetails.filter((c) =>
      c.costCenter.toLowerCase().includes(q)
    );
  }, [costCenterDetails, search]);

  const totalCostCenterRecords = costCenterDetails.length;
  const selectedCostCenter = costCenterDetails.find(
    (c) => c.id === selectedCostCenterId
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-xs">
          <FiSearch
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cost centers…"
            className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
          />
        </div>

        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ backgroundColor: T.primarySoft, color: T.primary }}
        >
          Total records: {totalCostCenterRecords}
        </span>
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {filteredDetails.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div
              className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <FaPlusCircle className="text-lg" />
            </div>
            <p className="text-sm font-medium text-slate-700">
              {search ? "No matching cost centers" : "No cost centers yet"}
            </p>
            <p className="mb-4 text-xs text-slate-400">
              {search
                ? "Try a different search term."
                : "Add your first cost center to get started."}
            </p>
            {!search && (
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
                style={{ background: T.gradient }}
              >
                Add Cost Center
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Cost Center</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3 text-right">Edit / Delete</th>
                </tr>
              </thead>
              <tbody>
                {filteredDetails.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-slate-50 transition-colors last:border-0 hover:bg-slate-50/60"
                  >
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {c.costCenter}
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill status={c.Status} />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleStatus(c.id)}
                        className="text-xs font-semibold underline-offset-2 hover:underline"
                        style={{ color: T.primary }}
                      >
                        {c.Status === "Active" ? "Make Inactive" : "Make Active"}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <IconButton
                          label="Edit cost center"
                          variant="edit"
                          onClick={() => startEditing(c.id)}
                        >
                          <AiFillEdit size={17} />
                        </IconButton>
                        <IconButton
                          label="Delete cost center"
                          variant="delete"
                          onClick={() => setDeleteId(c.id)}
                        >
                          <AiFillDelete size={17} />
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add modal */}
      {isModalOpen && (
        <Modal onClose={handleAddClose} labelledBy="add-cost-center-title">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2
                  id="add-cost-center-title"
                  className="text-base font-bold text-slate-900"
                >
                  Add New Cost Center
                </h2>
                <p className="text-xs text-slate-500">
                  Give it a clear, unique name.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddClose}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="p-5">
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Cost Center
              </label>
              <input
                type="text"
                value={costCenter}
                onChange={(e) => setCostCenter(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCostCenterSubmit()}
                autoFocus
                placeholder="e.g. Customer Service"
                className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
              />
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={handleAddClose}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCostCenterSubmit}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
                style={{ background: T.gradient }}
              >
                Add Cost Center
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Edit modal */}
      {editCostCenter && (
        <Modal
          onClose={() => setEditCostCenter(null)}
          labelledBy="edit-cost-center-title"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2
                id="edit-cost-center-title"
                className="text-base font-bold text-slate-900"
              >
                Edit Cost Center
              </h2>
              <button
                type="button"
                onClick={() => setEditCostCenter(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="p-5">
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Cost Center
              </label>
              <input
                type="text"
                name="costCenter"
                value={editCostCenter.costCenter}
                onChange={(e) =>
                  setEditCostCenter((prev) => ({
                    ...prev,
                    costCenter: e.target.value,
                  }))
                }
                onKeyDown={(e) => e.key === "Enter" && handleSaveEdit()}
                autoFocus
                className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
              />
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setEditCostCenter(null)}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
                style={{ background: T.gradient }}
              >
                Save Changes
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Confirm toggle */}
      {showConfirmModal && selectedCostCenter && (
        <Modal onClose={handleCancelAction} labelledBy="toggle-status-title">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="p-5">
              <h2
                id="toggle-status-title"
                className="mb-2 text-base font-bold text-slate-900"
              >
                Change status
              </h2>
              <p className="text-sm text-slate-600">
                Are you sure you want to make{" "}
                <span className="font-semibold text-slate-900">
                  {selectedCostCenter.costCenter}
                </span>{" "}
                {selectedCostCenter.Status === "Active"
                  ? "inactive"
                  : "active"}
                ?
              </p>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={handleCancelAction}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
                style={{ background: T.gradient }}
              >
                {selectedCostCenter.Status === "Active"
                  ? "Inactivate"
                  : "Activate"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Confirm delete */}
      {deleteId && (
        <Modal onClose={() => setDeleteId(null)} labelledBy="delete-title">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="p-5">
              <h2
                id="delete-title"
                className="mb-2 text-base font-bold text-slate-900"
              >
                Delete cost center
              </h2>
              <p className="text-sm text-slate-600">
                This action can't be undone. Delete{" "}
                <span className="font-semibold text-slate-900">
                  {costCenterDetails.find((c) => c.id === deleteId)?.costCenter}
                </span>
                ?
              </p>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteId)}
                className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Toast */}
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
};

export default CostCenters;