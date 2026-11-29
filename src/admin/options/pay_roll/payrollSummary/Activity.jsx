// import React, { useState } from "react";
// import { IoIosChatbubbles } from "react-icons/io";
// import { GoChevronRight, GoChevronLeft } from "react-icons/go";

// const Messages = [
//   {
//     name: "Sathish Chiluveru",
//     description: "Payroll Refreshed for all employees.",
//     date: "Jul24,2024 at 06:00 PM",
//   },
//   {
//     name: "Mounika Ch",
//     description: "Payroll Started Full Time Batch.",
//     date: "Jul24,2024 at 06:50 PM",
//   },
//   {
//     name: "Professor Ali",
//     description: "Payroll Refreshed for all employees.",
//     date: "Jul24,2024 at 06:00 PM",
//   },
//   {
//     name: "Shyam Ch",
//     description: "Payroll Started Full Time Batch.",
//     date: "Jul24,2024 at 06:50 PM",
//   },
//   {
//     name: "Captain Jonny",
//     description: "Payroll Refreshed for all employees.",
//     date: "Jul24,2024 at 06:00 PM",
//   },
//   {
//     name: "Jones Marvik",
//     description: "Payroll Started Full Time Batch.",
//     date: "Jul24,2024 at 06:50 PM",
//   },
// ];

// const Activity = () => {
//   const [currentPage, setCurrentPage] = useState(1);

//   const itemsPerPage = 2;
//   const totalPages = Math.ceil(Messages.length / itemsPerPage);
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = Messages.slice(indexOfFirstItem, indexOfLastItem);

//   const handleNextPage = () => {
//     if (currentPage < totalPages) return setCurrentPage(currentPage + 1);
//   };
//   const handlePreviousPage = () => {
//     if (currentPage > 1) return setCurrentPage(currentPage - 1);
//   };

//   return (
//     <div className="my-5">
//       <h1 className="flex items-center gap-[2px] font-bold border-b pb-2 border-gray-400">
//         <IoIosChatbubbles className="text-[#E65F2B] text-xl" />
//         Activity
//       </h1>
//       <div>
//         {currentItems.map((message, index) => {
//           const nameParts = message.name.split(" ");
//           const firstNameLetter = nameParts[0][0];
//           const lastNameLetter = nameParts[nameParts.length - 1][0];
//           return (
//             <div key={index} className="my-2 flex gap-x-3 items-center">
//               <h1 className="bg-[#E65F2B] text-white h-10 w-10 flex justify-center items-center rounded-full text-xl ">
//                 {firstNameLetter}
//                 {lastNameLetter}
//               </h1>
//               <div className="text-xs ">
//                 <h1 className="font-bold">{message.name}</h1>
//                 <p>{message.description}</p>
//                 <p>{message.date}</p>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//       <div className="flex justify-end items-center gap-3 md:mr-5">
//       <p>{currentPage} of {totalPages}</p>
//         <button
//           type="button"
//           onClick={handlePreviousPage}
//           className="h-8 w-8 bg-[#E65F2B] flex items-center justify-center text-white rounded-full"
//         >
//           <GoChevronLeft size={20} />
//         </button>
//         <button
//           type="button"
//           onClick={handleNextPage}
//           className="h-8 w-8 bg-[#E65F2B] flex items-center justify-center text-white rounded-full"
//         >
//           <GoChevronRight size={20} />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Activity;









import React, { useEffect, useState } from "react";
import { FiActivity, FiClock } from "react-icons/fi";
import { payrollAPI } from "../../../../services/api";

const Activity = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await payrollAPI.listActivities(10);
        setMessages(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-6">
        <FiActivity className="text-primary" /> Recent Activity
      </h3>

      {loading ? (
        <p className="text-sm text-slate-500">Loading activity...</p>
      ) : messages.length === 0 ? (
        <p className="text-sm text-slate-500">No activity recorded yet.</p>
      ) : (
        <div className="relative border-l border-slate-200 ml-3 space-y-6">
          {messages.map((m, i) => {
            const name = m.user?.name || "System";
            const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

            return (
              <div key={m.id || i} className="relative pl-7">
                <span className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold ring-4 ring-white shadow-sm">
                  {initials}
                </span>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors">
                  <p className="text-sm font-bold text-slate-800">{name}</p>
                  <p className="text-sm text-slate-600 mt-1">{m.description}</p>
                  <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
                    <FiClock size={10} /> {new Date(m.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Activity;