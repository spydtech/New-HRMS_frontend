// /* eslint-disable react/prop-types */
// import { useState, useCallback } from 'react';
// import { useSelector } from 'react-redux';


// const OfficialInformation = () => {
//     const auth = useSelector((state) => state.auth)
//     // State for official information
//     const [officialInfo, setOfficialInfo] = useState({
//         dateOfJoining: auth.employee.joinDate,
//         designation: auth.employee.designation,
//         department: auth.employee.role,
//         reportingTo: ''
//     });


//     // Handler for input changes
//     const handleChange = useCallback((e) => {
//         const { id, value } = e.target;
//         setOfficialInfo(prev => ({ ...prev, [id]: value }));
//     }, []);



//     return (
//         <div className="bg-white p-6 ml-0 mr-0 md:ml-10 md:mr-10">
//             <div className="flex justify-between items-center py-2 m-2">
//                 <h1 className="text-lg text-[#2A546D]">OFFICIAL INFO</h1>
//             </div>
//             <hr className="border-t-2 border-[#2A546D] mb-4" />

//             <div className="flex flex-col items-center space-y-4">
//                 <div className="w-full lg:w-1/2">
//                     <label htmlFor="dateOfJoining" className="block text-lg font-medium text-[#2A546D] mb-2">
//                         Date of Joining
//                     </label>
//                     <input
//                         id="dateOfJoining"
//                         type="date"
//                         value={officialInfo.dateOfJoining}
//                         onChange={handleChange}
//                         className="block w-full border border-[#2A546D] rounded-lg h-[40px] text-lg px-3"
//                     />
//                 </div>

//                 <div className="w-full lg:w-1/2">
//                     <label htmlFor="designation" className="block text-lg font-medium text-[#2A546D] mb-2">
//                         Designation
//                     </label>
//                     <input
//                         id="designation"
//                         type="text"
//                         value={officialInfo.designation}
//                         onChange={handleChange}
//                         className="block w-full border border-[#2A546D] rounded-lg h-[40px] text-lg px-3"
//                     />
//                 </div>
//                 <div className="w-full lg:w-1/2">
//                     <label htmlFor="dateOfJoining" className="block text-lg font-medium text-[#2A546D] mb-2">
//                         Department
//                     </label>
//                     <input
//                         id="department"
//                         type="text"
//                         value={officialInfo.department}
//                         onChange={handleChange}
//                         className="block w-full border border-[#2A546D] rounded-lg h-[40px] text-lg px-3"
//                     />
//                 </div>
//                 <div className="w-full lg:w-1/2">
//                     <label htmlFor="reportingTo" className="block text-lg font-medium text-[#2A546D] mb-2">
//                         Reporting To
//                     </label>
//                     <input
//                         id="reportingTo"
//                         type="text"
//                         value={officialInfo.reportingTo}
//                         onChange={handleChange}
//                         className="block w-full border border-[#2A546D] rounded-lg h-[40px] text-lg px-3"
//                     />
//                 </div>

//             </div>


//         </div>
//     );
// };

// export default OfficialInformation;






// /* eslint-disable react/prop-types */
// import { useSelector } from "react-redux";

// const OfficialInformation = () => {
//   const auth = useSelector((state) => state.auth);
//   const u = auth.user || {};

//   const info = {
//     dateOfJoining: (u.joinDate || u.date_of_joining || "").toString().slice(0, 10),
//     designation: u.designation || "",
//     department: u.role || "",
//     reportingTo: u.reportingTo || "",
//   };

//   return (
//     <div className="bg-white p-6 ml-0 mr-0 md:ml-10 md:mr-10">
//       <div className="flex justify-between items-center py-2 m-2">
//         <h1 className="text-lg text-[#2A546D]">OFFICIAL INFO</h1>
//       </div>
//       <hr className="border-t-2 border-[#2A546D] mb-4" />

//       <div className="flex flex-col items-center space-y-4">
//         {[
//           ["Date of Joining", "dateOfJoining", info.dateOfJoining, "date"],
//           ["Designation", "designation", info.designation, "text"],
//           ["Department", "department", info.department, "text"],
//           ["Reporting To", "reportingTo", info.reportingTo, "text"],
//         ].map(([label, id, value, type]) => (
//           <div className="w-full lg:w-1/2" key={id}>
//             <label className="block text-lg font-medium text-[#2A546D] mb-2">
//               {label}
//             </label>
//             <input
//               id={id}
//               type={type}
//               value={value || ""}
//               readOnly
//               className="block w-full border border-[#2A546D] rounded-lg h-[40px] text-lg px-3"
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OfficialInformation;




// import { useSelector } from "react-redux";
// import { FiBriefcase, FiCalendar, FiUsers, FiAward } from "react-icons/fi";

// const OfficialInformation = () => {
//   const auth = useSelector((state) => state.auth);
//   const u = auth.user || {};

//   const info = [
//     {
//       label: "Date of Joining",
//       value: (u.joinDate || u.date_of_joining || "").toString().slice(0, 10),
//       icon: FiCalendar,
//     },
//     {
//       label: "Designation",
//       value: u.designation || "",
//       icon: FiAward,
//     },
//     {
//       label: "Department",
//       value: u.role || "",
//       icon: FiBriefcase,
//     },
//     {
//       label: "Reporting To",
//       value: u.reportingTo || "",
//       icon: FiUsers,
//     },
//   ];

//   return (
//     <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//       <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100">
//         <div>
//           <h2 className="text-[13px] font-bold text-slate-800">
//             Official Information
//           </h2>
//           <p className="text-[11px] text-slate-500 mt-0.5">
//             Company-assigned details — read-only
//           </p>
//         </div>
//       </div>

//       <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
//         {info.map(({ label, value, icon: Icon }) => (
//           <div key={label}>
//             <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//               {label}
//             </label>
//             <div className="flex items-center gap-2 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-700">
//               <Icon size={12} className="text-slate-400 flex-shrink-0" />
//               <span className="truncate">{value || "—"}</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100">
//         <p className="text-[11px] text-slate-500">
//           Contact HR if any of these details are incorrect.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default OfficialInformation;



import { useSelector } from "react-redux";
import {
  FiBriefcase, FiCalendar, FiUsers, FiAward,
} from "react-icons/fi";

const OfficialInformation = () => {
  const auth = useSelector((state) => state.auth);
  const u = auth.user || {};

  const info = [
    {
      label: "Date of Joining",
      value: (u.joinDate || u.date_of_joining || "").toString().slice(0, 10),
      icon: FiCalendar,
    },
    {
      label: "Designation",
      value: u.designation || "",
      icon: FiAward,
    },
    {
      label: "Department",
      value: u.role || "",
      icon: FiBriefcase,
    },
    {
      label: "Reporting To",
      value: u.reportingTo || "",
      icon: FiUsers,
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="text-[14px] font-bold text-slate-900">
          Official Information
        </h2>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Company-assigned details — read-only
        </p>
      </div>

      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {info.map(({ label, value, icon: Icon }) => (
          <div key={label}>
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              <Icon size={10} className="text-slate-400" />
              {label}
            </label>
            <div className="flex items-center gap-2 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-700">
              <span className="truncate">{value || "—"}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100">
        <p className="text-[11px] text-slate-500">
          Contact HR if any of these details are incorrect.
        </p>
      </div>
    </div>
  );
};

export default OfficialInformation;