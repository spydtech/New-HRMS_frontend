// import React, { useState } from "react";
// import { AiFillPlusCircle } from "react-icons/ai";
// import { IoMdInformationCircleOutline } from "react-icons/io";
// import { FiEdit, FiTrash2 } from "react-icons/fi";
// // import { TiDeleteOutline } from "react-icons/ti";
// // import { MdOutlineCheckCircle } from "react-icons/md";
// import { MdRemoveRedEye } from "react-icons/md";
// import { MdKeyboardArrowRight } from "react-icons/md";
// import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
// import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
// import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";

// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// const initialValues = [
//   {
//     id: 1,
//     DisplayName: "Provident fund",
//     DeductionCode: "Section 43B",
//     Type: "Percentage",
//     DeductionOn: "Post Tax",
//     Amount: "12% of Basic",
//   },
// ];

// const Deduction = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [values, setValues] = useState(initialValues);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [newAllowance, setNewAllowance] = useState({
//     DisplayName: "",
//     DeductionCode: "",
//     Type: "",
//     DeductionOn: "",
//     Amount: "",
//   });
//   const [editAllowanceId, setEditAllowanceId] = useState(null);
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [deleteId, setDeleteId] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [viewAllowance, setViewAllowance] = useState(null);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] =
//     useState(false);
//   const recordsPerPage = 10;

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewAllowance({ ...newAllowance, [name]: value });
//   };

//   const handleAddAllowance = () => {
//     if (editAllowanceId) {
//       setValues(
//         values.map((allowance) =>
//           allowance.id === editAllowanceId
//             ? { ...allowance, ...newAllowance }
//             : allowance
//         )
//       );
//       setEditAllowanceId(null);
//     } else {
//       setValues([...values, { ...newAllowance, id: values.length + 1 }]);
//     }
//     setShowModal(false);
//     setNewAllowance({
//       DisplayName: "",
//       DeductionCode: "",
//       Type: "",
//       DeductionOn: "",
//       Amount: "",
//     });
//     setShowSuccess(true);
//     setTimeout(() => {
//       setShowSuccess(false);
//     }, 2000);
//   };
//   const handleEditAllowance = (id) => {
//     const allowance = values.find((allowance) => allowance.id === id);
//     setNewAllowance(allowance);
//     setEditAllowanceId(id);
//     setShowModal(true);
//   };

//   const handleDeleteAllowance = () => {
//     setValues(values.filter((allowance) => allowance.id !== deleteId));
//     setIsDeleteModalOpen(false);
//     setDeleteId(null);
//     setShowDeleteSuccessMessage(true);

//     setTimeout(() => {
//       setShowDeleteSuccessMessage(false);
//     }, 3000);
//   };

//   const openDeleteModal = (id) => {
//     setIsDeleteModalOpen(true);
//     setDeleteId(id);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setEditAllowanceId(null);
//     setNewAllowance({
//       DisplayName: "",
//       DeductionCode: "",
//       Type: "",
//       DeductionOn: "",
//       Amount: "",
//     });
//   };

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handleViewAllowance = (allowance) => {
//     setViewAllowance(allowance);
//   };

//   const currentRecords = values.slice(
//     (currentPage - 1) * recordsPerPage,
//     currentPage * recordsPerPage
//   );

//   const totalPages = Math.ceil(values.length / recordsPerPage);

//   return (
//     <div className="md:my-5 py-3">
//       <div className="flex flex-row justify-between mb-7">
//         <div className="flex gap-x-2 items-center">
//           <h3 className="md:text-lg font-semibold text-[#E65F2B]">Deduction</h3>
//           <button
//             type="button"
//             className="flex items-center md:gap-1 gap-x-[2px] max-md:mt-1"
//           >
//             <IoMdInformationCircleOutline className="max-md:text-xs" />
//             <span className="max-md:text-xs">info</span>
//           </button>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowModal(true)}
//           className="flex items-center md:gap-2 gap-1 bg-[#e65f2b] md:p-2 p-1 md:px-4  rounded-lg text-white "
//         >
//           <AiFillPlusCircle className="md:text-xl" />
//           <span className="max-md:text-xs font-bold ">Add</span>
//         </button>
//       </div>
//       <div className="overflow-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-[#E65F2B]">
//         <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//           <thead className="text-white lg:text-lg font-medium">
//             <tr className="">
//               <th className="bg-[#e65f2b] py-3 px-2 text-center w-[100px] border-r border-white border-opacity-60">
//                 Display Name
//               </th>
//               <th className="bg-[#e65f2b] py-3 px-2 text-center w-[120px] border-r border-white border-opacity-60">
//                 Deduction Code
//               </th>
//               <th className="bg-[#e65f2b] py-3 px-2 text-center w-[40px] border-r border-white border-opacity-60">
//                 Type
//               </th>
//               <th className="bg-[#e65f2b] py-3 px-2 text-center w-[10px] border-r border-white border-opacity-60">
//                 Deduction On
//               </th>
//               <th className="bg-[#e65f2b] py-3 px-4 w-[110px] text-center border-r border-white border-opacity-60">
//                 Amount
//               </th>
//               <th className="bg-[#e65f2b] py-3 px-4 text-center w-[10px]">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {currentRecords.map((value) => (
//               <tr key={value.id} className=" md:text-lg font-normal">
//                 <td className="py-2 px-2 border-b bg-transparent text-center border-r border-[#E65F2B] border-opacity-80">
//                   {value.DisplayName}
//                 </td>
//                 <td className="py-2 px-2 border-b bg-transparent text-center border-r border-[#E65F2B] border-opacity-80">
//                   {value.DeductionCode}
//                 </td>
//                 <td className="py-2 px-2 border-b bg-transparent text-center border-r border-[#E65F2B] border-opacity-80">
//                   {value.Type}
//                 </td>
//                 <td className="py-2 px-2 border-b bg-transparent text-center border-r border-[#E65F2B] border-opacity-80">
//                   {value.DeductionOn}
//                 </td>
//                 <td className="py-2 px-2 border-b bg-transparent text-center border-r border-[#E65F2B] border-opacity-80">
//                   {value.Amount}
//                 </td>
//                 <td className="py-2 px-4 border-b bg-transparent text-center border-[#E65F2B]">
//                   <div className="flex justify-center items-center space-x-2">
//                     <button
//                       className="flex items-center justify-center"
//                       onClick={() => handleViewAllowance(value)}
//                     >
//                       <MdRemoveRedEye className="mr-1 bg-[#E65F2B] text-white flex items-center size-6 p-1 rounded-md" />
//                     </button>
//                     <button
//                       className="text-blue-500 flex py-3 items-center"
//                       onClick={() => handleEditAllowance(value.id)}
//                     >
//                       <FiEdit className="mr-1 bg-[#2A8F4C] text-white rounded-md size-6 p-1" />
//                     </button>
//                     <button
//                       className="flex items-center justify-center"
//                       onClick={() => openDeleteModal(value.id)}
//                     >
//                       <FiTrash2 className="mr-1 bg-[#FF3636] text-white flex items-center size-6 p-1 rounded-md" />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       <div className="flex justify-center my-4">
//         <button
//           className="px-2 py-1 mx-1 bg-[#E65F2B] text-white rounded-md"
//           onClick={() => handlePageChange(1)}
//           disabled={currentPage === 1}
//         >
//           <MdOutlineKeyboardDoubleArrowLeft />
//         </button>
//         <button
//           className="px-2 py-1 mx-1 bg-[#E65F2B] text-white rounded-md"
//           onClick={() => handlePageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//         >
//           <MdOutlineKeyboardArrowLeft />
//         </button>
//         {Array.from({ length: totalPages }, (_, index) => (
//           <button
//             key={index + 1}
//             className={`px-3 py-1 mx-1 rounded-md ${
//               currentPage === index + 1
//                 ? "bg-[#E65F2B] text-white"
//                 : "bg-gray-200 text-black"
//             }`}
//             onClick={() => handlePageChange(index + 1)}
//           >
//             {index + 1}
//           </button>
//         ))}
//         <button
//           className="px-2 py-1 mx-1 bg-[#E65F2B] text-white rounded-md"
//           onClick={() => handlePageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//         >
//           <MdKeyboardArrowRight />
//         </button>
//         <button
//           className="px-2 py-1 mx-1 bg-[#E65F2B] text-white rounded-md"
//           onClick={() => handlePageChange(totalPages)}
//           disabled={currentPage === totalPages}
//         >
//           <MdOutlineKeyboardDoubleArrowRight />
//         </button>
//       </div>
//       {showModal && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-blue-100 bg-opacity-50 text-lg font-normal">
//           <div className="bg-white rounded-lg p-6 md:px-10 md:w-[700px]">
//             <h2 className="text-2xl md:mb-4 mb-2 text-[#E65F2B]">
//               {editAllowanceId ? "Edit Allowance" : "Add Allowance"}
//             </h2>
//             <div className="grid grid-cols-1 space-y-4">
//               <div className="relative text-[#E65F2B]">
//                 <input
//                   type="text"
//                   name="DisplayName"
//                   placeholder="Display Name"
//                   value={newAllowance.DisplayName}
//                   onChange={handleInputChange}
//                   className="block w-full border border-[#E65F2B] placeholder-[#E65F2B] rounded-md focus:outline-none p-2 placeholder-opacity-60"
//                 />
//               </div>
//               <div className="relative text-[#E65F2B]">
//                 <input
//                   type="text"
//                   name="DeductionCode"
//                   placeholder="Deduction Code"
//                   value={newAllowance.DeductionCode}
//                   onChange={handleInputChange}
//                   className="block w-full border border-[#E65F2B] placeholder-[#E65F2B] rounded-md focus:outline-none p-2 placeholder-opacity-60"
//                 />
//               </div>
//               <div className="relative text-[#E65F2B]">
//                 <input
//                   type="text"
//                   name="Type"
//                   placeholder="Type"
//                   value={newAllowance.Type}
//                   onChange={handleInputChange}
//                   className="block w-full border border-[#E65F2B] placeholder-[#E65F2B] rounded-md focus:outline-none p-2 placeholder-opacity-60"
//                 />
//               </div>
//               <div className="relative text-[#E65F2B]">
//                 <input
//                   type="text"
//                   name="DeductionOn"
//                   placeholder="Deduction On"
//                   value={newAllowance.DeductionOn}
//                   onChange={handleInputChange}
//                   className="block w-full border border-[#E65F2B] placeholder-[#E65F2B] rounded-md focus:outline-none p-2 placeholder-opacity-60"
//                 />
//               </div>
//               <div className="relative text-[#E65F2B]">
//                 <input
//                   type="text"
//                   name="Amount"
//                   placeholder="Amount"
//                   value={newAllowance.Amount}
//                   onChange={handleInputChange}
//                   className="block w-full border border-[#E65F2B] placeholder-[#E65F2B] rounded-md focus:outline-none p-2 placeholder-opacity-60"
//                 />
//               </div>
//               <div className="flex justify-center space-x-4">
//                 <button
//                   type="button"
//                   onClick={handleAddAllowance}
//                   className="p-1 md:px-6 md:py-2 bg-[#E65F2B] text-white rounded-md"
//                 >
//                   {editAllowanceId ? "Update" : "Add"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="p-1 md:px-4 md:py-2 bg-white border border-[#E65F2B] text-[#E65F2B] rounded-md"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-6">
//             <h2 className="text-xl mb-4 font-semibold text-[#E65F2B]">Confirm Deletion</h2>
//             <p className="font-normal">
//               Are you sure you want to delete this allowance?
//             </p>
//             <div className="flex justify-center space-x-4 mt-4">
//               <button
//                 type="button"
//                 onClick={handleDeleteAllowance}
//                 className="px-4 py-2 bg-[#E65F2B] font-semibold text-white rounded-md"
//               >
//                 Delete
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setIsDeleteModalOpen(false)}
//                 className="px-4 py-2 bg-white border border-[#E65F2B] font-semibold text-[#E65F2B] rounded-md"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {viewAllowance && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-8 rounded-lg shadow-lg w-1/2">
//             <h3 className="text-xl font-semibold mb-4 text-[#E65F2B]">
//               Allowance Details
//             </h3>
//             <div className="mb-4 flex items-center space-x-3">
//               <h2 className="text-lg font-semibold">Display Name:</h2>
//               <span> {viewAllowance.DisplayName} </span>
//             </div>
//             <div className="mb-4 flex items-center space-x-3">
//               <h2 className="text-lg font-semibold">Deduction Code:</h2>
//               <span> {viewAllowance.DeductionCode}</span>
//             </div>
//             <div className="mb-4 flex items-center space-x-3">
//               <h2 className="text-lg font-semibold">Type:</h2>
//               <span> {viewAllowance.Type}</span>
//             </div>
//             <div className="mb-4 flex items-center space-x-3">
//               <h2 className="text-lg font-semibold">Deduction On:</h2>
//               <span> {viewAllowance.DeductionOn}</span>
//             </div>
//             <div className="mb-4 flex items-center space-x-3">
//               <h2 className="text-lg font-semibold">Amount:</h2>
//               <span> {viewAllowance.Amount}</span>
//             </div>
//             <button
//               className="bg-[#E65F2B] text-white font-semibold px-4 py-2 rounded-lg"
//               onClick={() => setViewAllowance(null)}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//       {showSuccess && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-sky-500 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>
//             Batch Added Successfully
//             </p>
//           </div>
//         </div>
//       )}
//       {showDeleteSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-red-500 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>Event deleted successfully!</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Deduction;












import React, { useEffect, useState } from "react";
import { FiPlus, FiEdit, FiTrash2, FiEye, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../../services/api";

const EMPTY = { DisplayName: "", DeductionCode: "", Type: "Percentage", DeductionOn: "Post Tax", Amount: "0" };

const Deduction = () => {
  const [values, setValues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [viewItem, setViewItem] = useState(null);

  const load = async () => {
    setLoading(true);
    try { const res = await payrollAPI.listDeductions(); setValues(Array.isArray(res.data) ? res.data : []); }
    catch { toast.error("Failed to load"); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.DisplayName.trim()) return toast.error("Required");
    setSaving(true);
    try {
      const payload = { displayName: form.DisplayName, deductionCode: form.DeductionCode, dtype: form.Type, deductionOn: form.DeductionOn, amount: form.Amount, isActive: true };
      if (editId) await payrollAPI.updateDeduction(editId, payload); else await payrollAPI.createDeduction(payload);
      await load(); setShowModal(false); setForm(EMPTY); setEditId(null); toast.success("Saved");
    } catch (e) { toast.error("Save failed"); } finally { setSaving(false); }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h3 className="font-bold text-slate-800">Deductions</h3>
        <button onClick={() => { setForm(EMPTY); setEditId(null); setShowModal(true); }} className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold shadow-sm"><FiPlus size={16}/> Add</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-center whitespace-nowrap">
          <thead className="bg-slate-50 border-b border-slate-200"><tr>{["Name","Code","Type","Deduction On","Amount","Action"].map(h => <th key={h} className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? <tr><td colSpan={6} className="py-8 text-slate-500">Loading...</td></tr> :
             values.length === 0 ? <tr><td colSpan={6} className="py-8 text-slate-500">No deductions yet.</td></tr> :
             values.map(v => (
              <tr key={v.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-3 px-4 font-semibold text-slate-800 text-left">{v.display_name}</td>
                <td className="py-3 px-4 text-slate-600">{v.deduction_code}</td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-bold rounded border border-purple-200">{v.dtype}</span></td>
                <td className="py-3 px-4 text-slate-600">{v.deduction_on}</td>
                <td className="py-3 px-4 font-bold text-slate-800">₹{v.amount}</td>
                <td className="py-3 px-4">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => setViewItem(v)} className="p-1.5 text-primary hover:bg-primary-soft rounded-md"><FiEye size={16}/></button>
                    <button onClick={() => { setForm({ DisplayName: v.display_name, DeductionCode: v.deduction_code, Type: v.dtype, DeductionOn: v.deduction_on, Amount: v.amount }); setEditId(v.id); setShowModal(true); }} className="p-1.5 text-emerald-500 hover:bg-emerald-50 rounded-md"><FiEdit size={16}/></button>
                    <button onClick={() => setDeleteId(v.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-md"><FiTrash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50/50"><h2 className="font-bold text-slate-800">{editId ? "Edit" : "Add"} Deduction</h2><button onClick={() => setShowModal(false)}><FiX size={18}/></button></div>
            <div className="p-6 space-y-4">
              {["DisplayName","DeductionCode","Type","DeductionOn","Amount"].map(f => <div key={f}><label className="block text-xs font-bold text-slate-700 mb-1">{f.replace(/([A-Z])/g," $1").trim()}</label><input name={f} value={form[f]} onChange={(e) => setForm(p => ({...p, [e.target.name]: e.target.value}))} className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none" /></div>)}
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-2"><button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm font-bold text-slate-600">Cancel</button><button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-bold rounded-lg shadow-sm shadow-primary-sm disabled:opacity-50">{saving ? "Saving..." : "Save"}</button></div>
          </div>
        </div>
      )}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm"><div className="bg-white p-6 rounded-2xl shadow-xl text-center"><p className="text-lg font-bold text-slate-800 mb-4">Delete Deduction?</p><div className="flex gap-2 justify-center"><button onClick={() => setDeleteId(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button><button onClick={async () => { await payrollAPI.deleteDeduction(deleteId); load(); setDeleteId(null); }} className="px-4 py-2 bg-rose-500 text-white rounded-lg text-sm font-bold">Delete</button></div></div></div>
      )}
    </div>
  );
};
export default Deduction;