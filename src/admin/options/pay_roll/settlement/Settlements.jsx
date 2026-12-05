// import React, { useState } from "react";

// import Select from "react-select";
// import { FiPlusCircle } from "react-icons/fi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// const userdata = [
//   {
//     id: 1,
//     employerName: "seoling duja",
//     payperiod: "01 Jan, 2024 to 31 Jan, 2024",
//   },
//   {
//     id: 2,
//     employerName: "Lena Smith",
//     payperiod: "01 Feb, 2024 to 29 Feb, 2024",
//   },
//   {
//     id: 3,
//     employerName: "John Doe",
//     payperiod: "01 Mar, 2024 to 31 Mar, 2024",
//   },
//   {
//     id: 4,
//     employerName: "Emily Johnson",
//     payperiod: "01 Apr, 2024 to 30 Apr, 2024",
//   },
//   {
//     id: 5,
//     employerName: "Michael Brown",
//     payperiod: "01 May, 2024 to 31 May, 2024",
//   },
//   {
//     id: 6,
//     employerName: "Sarah Davis",
//     payperiod: "01 Jun, 2024 to 30 Jun, 2024",
//   },
//   {
//     id: 7,
//     employerName: "David Wilson",
//     payperiod: "01 Jul, 2024 to 31 Jul, 2024",
//   },
//   {
//     id: 8,
//     employerName: "Olivia Martinez",
//     payperiod: "01 Aug, 2024 to 31 Aug, 2024",
//   },
//   {
//     id: 9,
//     employerName: "James Taylor",
//     payperiod: "01 Sep, 2024 to 30 Sep, 2024",
//   },
//   {
//     id: 10,
//     employerName: "Sophia Anderson",
//     payperiod: "01 Oct, 2024 to 31 Oct, 2024",
//   },
// ];

// const initialData = [
//   {
//     employeeName: "John Doe",
//     runDate: "2023-07-01",
//     status: "Completed",
//     payPeriod: "June 2023",
//     gross: 5000,
//     incomeTax: 500,
//     surge: 50,
//     cess: 20,
//     netAmount: 4430,
//   },
//   {
//     employeeName: "Jane Smith",
//     runDate: "2023-07-01",
//     status: "Pending",
//     payPeriod: "June 2023",
//     gross: 5500,
//     incomeTax: 550,
//     surge: 55,
//     cess: 22,
//     netAmount: 4873,
//   },
//   // More data objects can be added here
// ];

// function Settlement() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedEmployer, setSelectedEmployer] = useState(null);
//   const [selectedPayPeriod, setSelectedPayPeriod] = useState(null);
//   const [payPeriods, setPayPeriods] = useState([]);
//   const [tableData, setTableData] = useState(initialData);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);

//   const handleOpenModal = () => setIsModalOpen(true);
//   const handleCloseModal = () => setIsModalOpen(false);

//   const handleEmployerChange = (selectedOption) => {
//     setSelectedEmployer(selectedOption);

//     const relatedPayPeriods = userdata
//       .filter((user) => user.employerName === selectedOption?.value)
//       .map((user) => ({ value: user.payperiod, label: user.payperiod }));
//     setPayPeriods(relatedPayPeriods);
//     setSelectedPayPeriod(null);
//   };

//   const handlePayPeriodChange = (selectedOption) => {
//     setSelectedPayPeriod(selectedOption);
//   };

//   const handleStart = () => {
//     if (selectedEmployer && selectedPayPeriod) {
//       const newEntry = {
//         employeeName: selectedEmployer.value,
//         runDate: new Date().toISOString().split("T")[0], // Current date as runDate
//         status: "Pending",
//         payPeriod: selectedPayPeriod.value,
//         gross: 0, // Default values
//         incomeTax: 0,
//         surge: 0,
//         cess: 0,
//         netAmount: 0,
//       };

//       // Add the new entry to the table data
//       setTableData([...tableData, newEntry]);
//       setShowSuccessMessage(true);
//     }
//     setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 3000);
//     handleCloseModal();
//   };

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div className="mb-4 lg:mb-0">
//         <span className="text-[#E65F2B] text-sm lg:text-lg font-semibold">
//           Payroll / Settlements
//         </span>
//       </div>
//       <div id="submain1" className="flex    justify-end items-center">
//         <div className="  lg:w-auto  flex rounded-lg bg-[#e65f2b]">
//           <button
//             className="flex items-center  text-sm lg:text-lg bg-[#e65f2b] text-white p-2  rounded-lg "
//             onClick={handleOpenModal}
//           >
//             <FiPlusCircle className="text-white text-xl mr-2" />
//             <span className="text-white bg-[#e65f2b] font-medium text-sm lg:text-lg">
//               Add Settlement
//             </span>
//           </button>
//         </div>
//       </div>

//       <div
//         id="table"
//         className="mt-4 w-full overflow-x-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-[#e65f2b]"
//       >
//         <table className="min-w-full w-screen overflow-x-scroll text-nowrap ">
//           <thead>
//             <tr>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Employee Name
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Run Date
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Status
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Pay Period
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Gross
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Income Tax
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Surge
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Cess
//               </th>
//               <th className="px-4 bg-[#E65F2B]  border-r border-white text-white py-3">
//                 Net Amount
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {tableData.map((item, index) => (
//               <tr
//                 key={index}
//                 className="text-[#e65f2b] border-b border-[#e65f2b]"
//               >
//                 <td className="px-4 py-3 text-center border  border-[#e65f2b]">
//                   {item.employeeName}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.runDate}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.status}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.payPeriod}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.gross}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.incomeTax}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.surge}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.cess}
//                 </td>
//                 <td className="px-4 py-3 text-center border-r border-[#e65f2b]">
//                   {item.netAmount}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0  z-50 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white  p-4 md:p-8 rounded-lg shadow-lg w-[90vw] md:w-[60vw]">
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-lg font-bold text-[#e65f2b]">Settlement</h2>
//               <button
//                 className="font-bold cursor-pointer text-xl md:text-xl"
//                 onClick={handleCloseModal}
//               >
//                 X
//               </button>
//             </div>
//             <hr className="my-4" />
//             <div className="flex flex-col w-auto items-center mb-4">
//               <div className="flex items-center justify-between w-full space-x-2 md:space-x-4 mb-4">
//                 <label
//                   htmlFor="employer"
//                   className="block text-lg  font-medium text-[#e65f2b] whitespace-nowrap"
//                 >
//                   Employer Name
//                 </label>
//                 <Select
//                   id="employer"
//                   className="react-select-container  w-auto "
//                   classNamePrefix="react-select"
//                   options={userdata.map((user) => ({
//                     value: user.employerName,
//                     label: user.employerName,
//                   }))}
//                   value={selectedEmployer}
//                   onChange={handleEmployerChange}
//                   placeholder="Select an employer"
//                   isClearable
//                 />
//               </div>

//               {selectedEmployer && (
//                 <div className="flex items-center justify-between w-full space-x-2 md:space-x-4 mb-4">
//                   <label
//                     htmlFor="payperiod"
//                     className="block text-lg  font-medium text-[#e65f2b] whitespace-nowrap"
//                   >
//                     Pay Period
//                   </label>
//                   <Select
//                     id="payperiod"
//                     className="react-select-container w-auto "
//                     classNamePrefix="react-select"
//                     options={payPeriods}
//                     value={selectedPayPeriod}
//                     onChange={handlePayPeriodChange}
//                     placeholder="Select a pay period"
//                     isClearable
//                   />
//                 </div>
//               )}
//             </div>
//             <div className="flex flex-col md:flex-row justify-end space-x-0 md:space-x-4">
//               <button
//                 className=" border  text-white bg-gray-400 h-[40px] w-full md:w-[120px] rounded-lg mb-4 md:mb-0"
//                 onClick={handleCloseModal}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-[#e65f2b] text-white h-[40px] w-full md:w-[120px] rounded-lg"
//                 onClick={handleStart}
//                 disabled={!selectedEmployer || !selectedPayPeriod}
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div
//             style={{
//               background: "linear-gradient(180deg, #E65F2B 0%, #FFC252 100%)",
//             }}
//             className=" p-8 rounded-lg text-center text-white"
//           >
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <span>Settlement Added Successfully!</span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Settlement;






import React, { useEffect, useState } from "react";
import Select from "react-select";
import { FiPlusCircle, FiXCircle, FiCheckCircle } from "react-icons/fi";
import { toast } from "react-toastify";
import { payrollAPI, employeesAPI } from "../../../../services/api";

const fmt = (n) =>
  Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });

function Settlement() {
  const [employees, setEmployees] = useState([]);
  const [settlements, setSettlements] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [period, setPeriod] = useState({ start: "", end: "" });
  const [showSuccess, setShowSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await payrollAPI.listSettlements();
      setSettlements(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast.error("Failed to load settlements");
    }
  };

  useEffect(() => {
    load();
    (async () => {
      try {
        const res = await employeesAPI.getAll();
        setEmployees(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const handleStart = async () => {
    if (!selectedEmployee) return;
    setSaving(true);
    try {
      await payrollAPI.createSettlement({
        userId: Number(selectedEmployee.value),
        payPeriodStart: period.start || null,
        payPeriodEnd: period.end || null,
        gross: 0,
        incomeTax: 0,
        surcharge: 0,
        cess: 0,
        netAmount: 0,
      });
      await load();
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      setIsModalOpen(false);
      setSelectedEmployee(null);
      setPeriod({ start: "", end: "" });
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to create settlement");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">

      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Payroll · Settlements
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Settlements</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Generate final settlements for exiting employees.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm shadow-primary-sm"
        >
          <FiPlusCircle size={16} /> Add Settlement
        </button>
      </div>

      {/* ─── Data Table ─── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {[
                  "Employee",
                  "Run Date",
                  "Status",
                  "Gross",
                  "Income Tax",
                  "Surcharge",
                  "Cess",
                  "Net Amount",
                ].map((h) => (
                  <th
                    key={h}
                    className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {settlements.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-500">
                    No settlements yet. Click{" "}
                    <span className="font-semibold text-primary">Add Settlement</span> to
                    create one.
                  </td>
                </tr>
              ) : (
                settlements.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      {s.user?.name || `User #${s.user_id}`}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{s.run_date}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">₹{fmt(s.gross)}</td>
                    <td className="py-3 px-4 text-slate-600">₹{fmt(s.income_tax)}</td>
                    <td className="py-3 px-4 text-slate-600">₹{fmt(s.surcharge)}</td>
                    <td className="py-3 px-4 text-slate-600">₹{fmt(s.cess)}</td>
                    <td className="py-3 px-4 font-bold text-primary">
                      ₹{fmt(s.net_amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Add Settlement Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-900">New Settlement</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
              >
                <FiXCircle size={18} />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Employee <span className="text-rose-500">*</span>
                </label>
                <Select
                  options={employees.map((e) => ({ value: e.id, label: e.name }))}
                  value={selectedEmployee}
                  onChange={setSelectedEmployee}
                  isClearable
                  placeholder="Search employee..."
                  className="text-sm"
                  classNamePrefix="rs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Period Start
                  </label>
                  <input
                    type="date"
                    value={period.start}
                    onChange={(e) =>
                      setPeriod((p) => ({ ...p, start: e.target.value }))
                    }
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Period End
                  </label>
                  <input
                    type="date"
                    value={period.end}
                    onChange={(e) =>
                      setPeriod((p) => ({ ...p, end: e.target.value }))
                    }
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleStart}
                disabled={!selectedEmployee || saving}
                className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-semibold disabled:opacity-60 transition-all shadow-sm shadow-primary-sm"
              >
                {saving ? "Saving..." : "Save Settlement"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Success Toast (overlay) ─── */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-sm">
              <FiCheckCircle size={32} />
            </div>
            <p className="text-slate-800 font-bold">Settlement Added Successfully!</p>
            <p className="text-sm text-slate-500 mt-1">
              You can view it in the table above.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settlement;