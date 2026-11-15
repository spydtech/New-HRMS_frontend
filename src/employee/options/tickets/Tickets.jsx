// import React, { useState } from "react";
// import { FaPlusCircle, FaTimes } from "react-icons/fa";

// const initialTicketsData = [
//   {
//     id: 1,
//     email: "support@acmecorp.com",
//     ticketSubject: "Login Issue",
//     assignStaff: "Hr",
//     Description:
//       "Client is unable to log into their account. The error message indicates an authentication failure.",
//     date: "2024-09-01",
//     status: "Pending", // Default status
//   },
// ];

// const Tickets = () => {
//   const [tickets, setTickets] = useState(initialTicketsData);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [newTicket, setNewTicket] = useState({
//     email: "",
//     ticketSubject: "",
//     assignStaff: "",
//     Description: "",
//     date: "",
//   });

//   const openModal = () => {
//     setNewTicket({
//       email: "",
//       ticketSubject: "",
//       assignStaff: "",
//       Description: "",
//       date: "",
//     });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setNewTicket({
//       email: "",
//       ticketSubject: "",
//       assignStaff: "",
//       Description: "",
//       date: "",
//     });
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setNewTicket((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const maxId = tickets.reduce((max, ticket) => Math.max(max, ticket.id), 0);
//     const newId = maxId + 1;
//     setTickets((prev) => [
//       ...prev,
//       {
//         ...newTicket,
//         id: newId,
//         status: "Pending", // Default status
//       },
//     ]);
//     closeModal();
//   };

//   const getStatusButtonClass = (status) => {
//     switch (status) {
//       case "Pending":
//         return "bg-yellow-500 text-white";
//       case "Rejected":
//         return "bg-red-500 text-white";
//       case "Success":
//         return "bg-[#04b440] text-white";
//       default:
//         return "bg-gray-400 text-white";
//     }
//   };

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       <div className="flex flex-col md:flex-row justify-between">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Tickets
//           </span>
//         </div>
//       </div>

//       <div className="flex justify-end mb-4">
//         <button
//           className="flex items-center py-3 mr-2 bg-[#2A546D] text-white px-6  rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A546D]"
//           onClick={openModal}
//         >
//           <FaPlusCircle className="text-xl mr-2" aria-hidden="true" />
//           Add Ticket
//         </button>
//       </div>

//       <div className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] pt-4 mx-2">
//         {tickets.length > 0 ? (
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead>
//               <tr className="bg-[#2a546d] text-white">
//                 {[
//                   "S.No",
//                   "Employee Email",
//                   "Subject",
//                   "Description",
//                   "Assign Staff",
//                   "Date",
//                   "Status",
//                 ].map((header, index) => (
//                   <th key={index} className="p-3 border-r border-white">
//                     {header}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="text-sm md:text-base">
//               {tickets.map((ticket, index) => (
//                 <tr
//                   key={ticket.id}
//                   className="text-center text-black border border-[#2a546d]"
//                 >
//                   <td className="p-3 border-r border-[#2a546d]">{index + 1}</td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {ticket.email}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {ticket.ticketSubject}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {ticket.Description}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {ticket.assignStaff}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     {ticket.date}
//                   </td>
//                   <td className="p-3 border-r border-[#2a546d]">
//                     <button
//                       className={`px-4 py-1 text-white rounded-lg ${getStatusButtonClass(
//                         ticket.status
//                       )}`}
//                     >
//                       {ticket.status}
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         ) : (
//           <p className="text-center text-lg">No tickets available</p>
//         )}
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-lg w-auto h-80 relative overflow-y-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D]">
//             <button
//               className="absolute top-2  right-2 text-gray-500 hover:text-gray-700"
//               onClick={closeModal}
//             >
//               <FaTimes aria-hidden="true" />
//             </button>
//             <h2 className="text-xl mb-4  flex items-center text-[#2A546D]">
//               <FaPlusCircle className="text-xl mr-2" aria-hidden="true" />
//               Add New Ticket
//             </h2>
//             <form onSubmit={handleSubmit}>
//               <div className="grid grid-cols-1 gap-4">
//                 {[
//                   { name: "email", label: "Employee Email" },
//                   { name: "ticketSubject", label: "Subject" },
//                   { name: "Description", label: "Description" },
//                   { name: "date", label: "Date" },
//                 ].map((field, index) => (
//                   <div key={index} className="flex flex-col">
//                     <label className="mb-1 font-semibold text-[#2A546D] capitalize">
//                       {field.label}
//                     </label>
//                     <input
//                       required
//                       type="text"
//                       name={field.name}
//                       value={newTicket[field.name]}
//                       onChange={handleChange}
//                       className="border border-[#2A546D] p-2 rounded focus:outline-[#2a546d]"
//                     />
//                   </div>
//                 ))}
//                 <div className="flex flex-col">
//                   <label className="mb-1 font-semibold text-[#2A546D]">
//                     Assign Staff
//                   </label>
//                   <select
//                     name="assignStaff"
//                     required
//                     value={newTicket.assignStaff}
//                     onChange={handleChange}
//                     className="border border-[#2A546D] p-2 rounded focus:outline-[#2a546d]"
//                   >
//                     <option disabled value="">
//                       Select
//                     </option>
//                     <option value="HR">HR</option>
//                     <option value="Admin">Admin</option>
//                     <option value="Freelancer">Freelancer</option>
//                   </select>
//                 </div>
//                 <button
//                   type="submit"
//                   className="bg-[#2A546D] text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A546D]"
//                 >
//                   Add Ticket
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Tickets;







// // src/employee/options/tickets/Tickets.jsx
// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   FaPlusCircle,
//   FaTimes,
//   FaComment,
//   FaPaperPlane,
//   FaArrowLeft,
//   FaSyncAlt,
//   FaTicketAlt,
//   FaClock,
//   FaCheckDouble,
//   FaSpinner,
// } from "react-icons/fa";
// import { ticketsAPI } from "../../../services/api";

// const POLL_MS = 15000;
// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?background=2A546D&color=fff&name=";

// const priorityColor = {
//   High: "bg-red-100 text-red-700",
//   Medium: "bg-amber-100 text-amber-700",
//   Low: "bg-emerald-100 text-emerald-700",
// };
// const statusColor = {
//   Pending: "bg-amber-500 text-white",
//   "In Progress": "bg-blue-500 text-white",
//   Resolved: "bg-[#04b440] text-white",
//   Rejected: "bg-red-500 text-white",
//   Closed: "bg-gray-400 text-white",
// };

// const avatarFor = (name, image) =>
//   image || `${FALLBACK_AVATAR}${encodeURIComponent(name || "?")}`;

// const fmtDate = (iso) =>
//   iso ? new Date(iso).toLocaleDateString("en-GB") : "—";

// const fmtWhen = (iso) => {
//   if (!iso) return "";
//   const d = new Date(iso);
//   const diff = (Date.now() - d.getTime()) / 1000;
//   if (diff < 60) return "just now";
//   if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
//   if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
//   return d.toLocaleDateString();
// };

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const EMPTY_FORM = {
//   subject: "",
//   category: "IT Support",
//   priority: "Medium",
//   description: "",
// };

// const CATEGORIES = ["IT Support", "Computer", "Payment", "Complaint", "Internet Issue"];
// const PRIORITIES = ["Low", "Medium", "High"];

// const Tickets = () => {
//   const [tickets, setTickets] = useState([]);
//   const [stats, setStats] = useState({
//     total: 0, pending: 0, in_progress: 0, resolved: 0, rejected: 0, closed: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [statusFilter, setStatusFilter] = useState("All");
//   const [search, setSearch] = useState("");

//   // create modal
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [form, setForm] = useState(EMPTY_FORM);

//   // chat drawer
//   const [chatTicket, setChatTicket] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [chatLoading, setChatLoading] = useState(false);
//   const [newMessage, setNewMessage] = useState("");
//   const [sending, setSending] = useState(false);
//   const chatScrollRef = useRef(null);

//   const currentUser = useMemo(() => {
//     try { return JSON.parse(localStorage.getItem("user") || "{}"); }
//     catch { return {}; }
//   }, []);

//   // ---------- Load ----------
//   const loadTickets = useCallback(async ({ silent = false } = {}) => {
//     if (!silent) setLoading(true);
//     setError("");
//     try {
//       const params = { limit: 200 };
//       if (statusFilter !== "All") params.status = statusFilter;
//       if (search.trim()) params.search = search.trim();

//       const [listRes, statsRes] = await Promise.all([
//         ticketsAPI.list(params),
//         ticketsAPI.stats(),
//       ]);
//       setTickets(listRes.data?.items || []);
//       setStats(statsRes.data || stats);
//     } catch (err) {
//       if (!silent) setError(errMsg(err));
//     } finally {
//       if (!silent) setLoading(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [statusFilter, search]);

//   useEffect(() => { loadTickets(); }, [loadTickets]);

//   // Poll every 15s to reflect HR/admin replies
//   useEffect(() => {
//     const id = setInterval(() => loadTickets({ silent: true }), POLL_MS);
//     return () => clearInterval(id);
//   }, [loadTickets]);

//   // ---------- Chat ----------
//   const loadMessages = useCallback(async (ticketId, { silent = false } = {}) => {
//     if (!ticketId) return;
//     if (!silent) setChatLoading(true);
//     try {
//       const { data } = await ticketsAPI.messages(ticketId);
//       setMessages(data || []);
//       setTickets((prev) =>
//         prev.map((t) => (t.id === ticketId ? { ...t, unread_count: 0 } : t))
//       );
//     } catch (err) {
//       if (!silent) setError(errMsg(err));
//     } finally {
//       if (!silent) setChatLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (!chatTicket) return;
//     loadMessages(chatTicket.id);
//     const id = setInterval(
//       () => loadMessages(chatTicket.id, { silent: true }),
//       4000
//     );
//     return () => clearInterval(id);
//   }, [chatTicket, loadMessages]);

//   useEffect(() => {
//     const el = chatScrollRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   const openChat = (t) => {
//     setChatTicket(t);
//     setMessages([]);
//     setNewMessage("");
//   };
//   const closeChat = () => {
//     setChatTicket(null);
//     setMessages([]);
//     setNewMessage("");
//   };

//   const handleSend = async () => {
//     const text = newMessage.trim();
//     if (!text || !chatTicket || sending) return;
//     setSending(true);
//     try {
//       await ticketsAPI.sendMessage(chatTicket.id, text);
//       setNewMessage("");
//       await loadMessages(chatTicket.id, { silent: true });
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setSending(false);
//     }
//   };

//   // ---------- Create ----------
//   const openModal = () => {
//     setForm(EMPTY_FORM);
//     setIsModalOpen(true);
//   };
//   const closeModal = () => setIsModalOpen(false);

//   const handleChange = (e) =>
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError("");
//     try {
//       await ticketsAPI.create({
//         subject: form.subject.trim(),
//         description: form.description.trim(),
//         category: form.category,
//         priority: form.priority,
//       });
//       closeModal();
//       await loadTickets();
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const isMine = (m) => m.sender_id === currentUser?.id;

//   const statCards = [
//     { label: "Total", value: stats.total, bg: "bg-[#2A546D]", icon: FaTicketAlt },
//     { label: "Pending", value: stats.pending, bg: "bg-amber-500", icon: FaClock },
//     { label: "In Progress", value: stats.in_progress, bg: "bg-blue-500", icon: FaSpinner },
//     { label: "Resolved", value: stats.resolved + stats.closed, bg: "bg-emerald-500", icon: FaCheckDouble },
//   ];

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4">
//         <div>
//           <span className="text-[#2A546D] text-sm lg:text-lg font-medium">
//             Employee / Tickets
//           </span>
//           <p className="text-xs text-gray-500 mt-1">
//             Raise a ticket and chat with support
//           </p>
//         </div>
//         <button
//           onClick={openModal}
//           className="flex items-center gap-2 bg-[#2A546D] hover:bg-[#1f4256] text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
//         >
//           <FaPlusCircle size={14} /> Add Ticket
//         </button>
//       </div>

//       {error && (
//         <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {error}
//         </div>
//       )}

//       {/* Stats cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
//         {statCards.map((c) => {
//           const Icon = c.icon;
//           return (
//             <div
//               key={c.label}
//               className={`${c.bg} text-white rounded-lg p-4 flex flex-col justify-center items-center`}
//             >
//               <Icon size={22} />
//               <span className="text-2xl font-bold mt-1">{c.value}</span>
//               <span className="text-xs">{c.label}</span>
//             </div>
//           );
//         })}
//       </div>

//       {/* Filters */}
//       <div className="flex flex-wrap items-center gap-2 mb-4">
//         <select
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//           className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#2A546D]"
//         >
//           <option value="All">All Statuses</option>
//           <option value="Pending">Pending</option>
//           <option value="In Progress">In Progress</option>
//           <option value="Resolved">Resolved</option>
//           <option value="Rejected">Rejected</option>
//           <option value="Closed">Closed</option>
//         </select>
//         <input
//           type="text"
//           placeholder="Search subject or ticket #..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#2A546D] w-[220px]"
//         />
//         <button
//           onClick={() => loadTickets()}
//           className="flex items-center gap-1 text-sm text-[#2A546D] hover:underline"
//         >
//           <FaSyncAlt size={12} /> Refresh
//         </button>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#2A546D] pt-2 mx-2">
//         {loading && (
//           <p className="text-center py-8 text-gray-500 text-sm">
//             Loading tickets…
//           </p>
//         )}

//         {!loading && tickets.length === 0 && (
//           <div className="text-center py-12 bg-white rounded-lg">
//             <FaTicketAlt size={40} className="mx-auto text-gray-300 mb-3" />
//             <p className="text-gray-500 text-sm">
//               You haven't raised any tickets yet.
//             </p>
//             <button
//               onClick={openModal}
//               className="mt-3 text-sm text-[#2A546D] hover:underline"
//             >
//               + Create your first ticket
//             </button>
//           </div>
//         )}

//         {!loading && tickets.length > 0 && (
//           <table className="min-w-full w-screen text-nowrap bg-white rounded-lg overflow-hidden shadow-sm">
//             <thead>
//               <tr className="bg-[#2A546D] text-white">
//                 {[
//                   "S.No", "Ticket #", "Subject", "Category", "Priority",
//                   "Status", "Assigned To", "Date", "Messages", "Action",
//                 ].map((h) => (
//                   <th key={h} className="p-3 border-r border-white text-sm text-center">
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="text-sm">
//               {tickets.map((t, index) => (
//                 <tr key={t.id} className="text-center border-b border-gray-200 hover:bg-blue-50/30">
//                   <td className="p-3 border-r border-gray-100">{index + 1}</td>
//                   <td className="p-3 border-r border-gray-100 font-mono text-xs">
//                     {t.ticket_no}
//                   </td>
//                   <td className="p-3 border-r border-gray-100 text-left max-w-[200px] truncate">
//                     {t.subject}
//                   </td>
//                   <td className="p-3 border-r border-gray-100">{t.category}</td>
//                   <td className="p-3 border-r border-gray-100">
//                     <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${priorityColor[t.priority] || "bg-gray-100 text-gray-700"}`}>
//                       {t.priority}
//                     </span>
//                   </td>
//                   <td className="p-3 border-r border-gray-100">
//                     <span className={`px-2 py-1 rounded-md text-xs font-semibold ${statusColor[t.status] || "bg-gray-200 text-gray-700"}`}>
//                       {t.status}
//                     </span>
//                   </td>
//                   <td className="p-3 border-r border-gray-100">
//                     {t.assigned_to_name || (
//                       <span className="text-gray-400 text-xs">Not assigned</span>
//                     )}
//                   </td>
//                   <td className="p-3 border-r border-gray-100 text-xs">
//                     {fmtDate(t.created_at)}
//                   </td>
//                   <td className="p-3 border-r border-gray-100">
//                     <span className="inline-flex items-center gap-1">
//                       {t.message_count || 0}
//                       {t.unread_count > 0 && (
//                         <span className="bg-red-500 text-white text-[10px] rounded-full px-1.5">
//                           {t.unread_count}
//                         </span>
//                       )}
//                     </span>
//                   </td>
//                   <td className="p-3">
//                     <button
//                       onClick={() => openChat(t)}
//                       className="flex items-center gap-1 bg-[#2A546D] hover:bg-[#1f4256] text-white text-xs px-3 py-1.5 rounded-md"
//                     >
//                       <FaComment size={11} /> Chat
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {/* Create Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center px-6 py-4 border-b">
//               <h2 className="text-lg font-bold text-[#2A546D] flex items-center gap-2">
//                 <FaPlusCircle /> Add New Ticket
//               </h2>
//               <button
//                 onClick={closeModal}
//                 className="text-gray-400 hover:text-gray-700"
//               >
//                 <FaTimes size={18} />
//               </button>
//             </div>
//             <form onSubmit={handleSubmit} className="p-6 space-y-3">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Subject
//                 </label>
//                 <input
//                   name="subject"
//                   value={form.subject}
//                   onChange={handleChange}
//                   placeholder="Brief summary of the issue"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2A546D]"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Category
//                   </label>
//                   <select
//                     name="category"
//                     value={form.category}
//                     onChange={handleChange}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#2A546D]"
//                   >
//                     {CATEGORIES.map((c) => (
//                       <option key={c}>{c}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Priority
//                   </label>
//                   <select
//                     name="priority"
//                     value={form.priority}
//                     onChange={handleChange}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#2A546D]"
//                   >
//                     {PRIORITIES.map((p) => (
//                       <option key={p}>{p}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Description
//                 </label>
//                 <textarea
//                   name="description"
//                   value={form.description}
//                   onChange={handleChange}
//                   rows={5}
//                   required
//                   placeholder="Describe the issue in detail"
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2A546D] resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-2 pt-3">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50"
//                   disabled={submitting}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="px-4 py-2 rounded-lg bg-[#2A546D] hover:bg-[#1f4256] text-white text-sm font-semibold disabled:opacity-60"
//                 >
//                   {submitting ? "Creating…" : "Create Ticket"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Chat Drawer */}
//       {chatTicket && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 z-40 flex justify-end">
//           <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col">
//             <div className="flex items-center gap-3 px-4 py-3 border-b bg-[#2A546D] text-white">
//               <button onClick={closeChat} className="p-1">
//                 <FaArrowLeft size={16} />
//               </button>
//               <img
//                 src={avatarFor(chatTicket.assigned_to_name, chatTicket.assigned_to_image)}
//                 alt={chatTicket.assigned_to_name || "Support"}
//                 className="w-9 h-9 rounded-full object-cover border-2 border-white"
//                 onError={(e) => {
//                   e.currentTarget.onerror = null;
//                   e.currentTarget.src = avatarFor(chatTicket.assigned_to_name || "Support");
//                 }}
//               />
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold truncate">
//                   {chatTicket.assigned_to_name || "Support Team"}
//                 </p>
//                 <p className="text-[11px] text-white/80 truncate">
//                   {chatTicket.ticket_no} · {chatTicket.subject}
//                 </p>
//               </div>
//               <button onClick={closeChat} className="p-1">
//                 <FaTimes size={16} />
//               </button>
//             </div>

//             <div
//               ref={chatScrollRef}
//               className="flex-1 overflow-y-auto px-3 py-4 bg-gray-50 space-y-2"
//             >
//               {chatLoading && (
//                 <p className="text-center text-xs text-gray-500 py-2">Loading…</p>
//               )}
//               {!chatLoading && messages.length === 0 && (
//                 <p className="text-center text-xs text-gray-500 py-8">
//                   No messages yet. Describe the issue in detail here.
//                 </p>
//               )}
//               {messages.map((m) => {
//                 const mine = isMine(m);
//                 return (
//                   <div
//                     key={m.id}
//                     className={`flex gap-2 ${mine ? "flex-row-reverse" : "flex-row"}`}
//                   >
//                     <img
//                       src={avatarFor(m.sender_name, m.sender_image)}
//                       alt={m.sender_name}
//                       className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-1"
//                       onError={(e) => {
//                         e.currentTarget.onerror = null;
//                         e.currentTarget.src = avatarFor(m.sender_name);
//                       }}
//                     />
//                     <div className={`flex flex-col max-w-[75%] ${mine ? "items-end" : "items-start"}`}>
//                       <span className="text-[10px] text-gray-500 mb-0.5">{m.sender_name}</span>
//                       <div
//                         className={`px-3 py-2 rounded-lg text-sm break-words ${
//                           mine
//                             ? "bg-[#2A546D] text-white"
//                             : "bg-white border border-gray-200 text-gray-800"
//                         }`}
//                       >
//                         {m.content}
//                       </div>
//                       <span className="text-[10px] text-gray-400 mt-0.5">
//                         {fmtWhen(m.created_at)}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="border-t p-3 flex items-end gap-2 bg-white">
//               <textarea
//                 rows={1}
//                 value={newMessage}
//                 onChange={(e) => setNewMessage(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" && !e.shiftKey) {
//                     e.preventDefault();
//                     handleSend();
//                   }
//                 }}
//                 placeholder={sending ? "Sending…" : "Type a message…"}
//                 className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#2A546D] max-h-24"
//                 disabled={sending}
//               />
//               <button
//                 onClick={handleSend}
//                 disabled={sending || !newMessage.trim()}
//                 className="bg-[#2A546D] hover:bg-[#1f4256] text-white p-2.5 rounded-lg disabled:opacity-50"
//               >
//                 <FaPaperPlane size={14} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Tickets;





// src/employee/options/tickets/Tickets.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FiPlus, FiX, FiMessageCircle, FiSend, FiArrowLeft,
  FiRefreshCw, FiFilter, FiSearch, FiClock, FiCheckCircle,
  FiInbox, FiUser, FiInfo, FiAlertCircle, FiFileText,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { ticketsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

const POLL_MS = 15000;

// ─── theme-aware avatar ────────────────────────────────────────
const avatarFor = (name, image, primaryHex = "#0098F1") => {
  if (image) return image;
  const hex = (primaryHex || "#0098F1").replace("#", "");
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
    name || "?"
  )}`;
};

const fmtDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("en-GB") : "—";

const fmtWhen = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString();
};

const errMsg = (err) =>
  err?.response?.data?.detail ||
  err?.response?.data?.message ||
  err?.message ||
  "Something went wrong";

const EMPTY_FORM = {
  subject: "",
  category: "IT Support",
  priority: "Medium",
  description: "",
};

const CATEGORIES = ["IT Support", "Computer", "Payment", "Complaint", "Internet Issue"];
const PRIORITIES = ["Low", "Medium", "High"];

// ─── semantic pill styles ──────────────────────────────────────
const PRIORITY_STYLES = {
  High:   { bg: "bg-rose-50",    text: "text-rose-700",    border: "border-rose-200",    dot: "bg-rose-500" },
  Medium: { bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-200",   dot: "bg-amber-500" },
  Low:    { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
};

const STATUS_STYLES = {
  Pending:       { bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-200",   dot: "bg-amber-500" },
  "In Progress": { bg: "bg-blue-50",    text: "text-blue-700",    border: "border-blue-200",    dot: "bg-blue-500" },
  Resolved:      { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  Rejected:      { bg: "bg-rose-50",    text: "text-rose-700",    border: "border-rose-200",    dot: "bg-rose-500" },
  Closed:        { bg: "bg-slate-100",  text: "text-slate-600",   border: "border-slate-200",   dot: "bg-slate-400" },
};

const PriorityPill = ({ priority }) => {
  const style = PRIORITY_STYLES[priority] || PRIORITY_STYLES.Low;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${style.bg} ${style.text} ${style.border}`}
    >
      <span className={`w-1 h-1 rounded-full ${style.dot}`} />
      {priority}
    </span>
  );
};

const StatusPill = ({ status }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${style.bg} ${style.text} ${style.border}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
};

// ─── stat tile ─────────────────────────────────────────────────
const StatTile = ({ label, value, icon: Icon, tint, bg, border }) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
    <div className="flex items-center justify-between mb-2">
      <div
        className={`w-8 h-8 rounded-lg ${bg} ${border} border flex items-center justify-center`}
      >
        <Icon className={tint} size={14} />
      </div>
      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">
        {label}
      </span>
    </div>
    <p className="text-[24px] font-black text-slate-900 tabular-nums leading-none">
      {value}
    </p>
  </div>
);

// ─── main component ───────────────────────────────────────────
const Tickets = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    total: 0, pending: 0, in_progress: 0, resolved: 0, rejected: 0, closed: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const [chatTicket, setChatTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const chatScrollRef = useRef(null);

  const currentUser = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("user") || "{}"); }
    catch { return {}; }
  }, []);

  // ---------- Load ----------
  const loadTickets = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError("");
    try {
      const params = { limit: 200 };
      if (statusFilter !== "All") params.status = statusFilter;
      if (search.trim()) params.search = search.trim();

      const [listRes, statsRes] = await Promise.all([
        ticketsAPI.list(params),
        ticketsAPI.stats(),
      ]);
      setTickets(listRes.data?.items || []);
      setStats(statsRes.data || stats);
    } catch (err) {
      if (!silent) setError(errMsg(err));
    } finally {
      if (!silent) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, search]);

  useEffect(() => { loadTickets(); }, [loadTickets]);

  useEffect(() => {
    const id = setInterval(() => loadTickets({ silent: true }), POLL_MS);
    return () => clearInterval(id);
  }, [loadTickets]);

  // ---------- Chat ----------
  const loadMessages = useCallback(async (ticketId, { silent = false } = {}) => {
    if (!ticketId) return;
    if (!silent) setChatLoading(true);
    try {
      const { data } = await ticketsAPI.messages(ticketId);
      setMessages(data || []);
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? { ...t, unread_count: 0 } : t))
      );
    } catch (err) {
      if (!silent) setError(errMsg(err));
    } finally {
      if (!silent) setChatLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!chatTicket) return;
    loadMessages(chatTicket.id);
    const id = setInterval(
      () => loadMessages(chatTicket.id, { silent: true }),
      4000
    );
    return () => clearInterval(id);
  }, [chatTicket, loadMessages]);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const openChat = (t) => {
    setChatTicket(t);
    setMessages([]);
    setNewMessage("");
  };
  const closeChat = () => {
    setChatTicket(null);
    setMessages([]);
    setNewMessage("");
  };

  const handleSend = async () => {
    const text = newMessage.trim();
    if (!text || !chatTicket || sending) return;
    setSending(true);
    try {
      await ticketsAPI.sendMessage(chatTicket.id, text);
      setNewMessage("");
      await loadMessages(chatTicket.id, { silent: true });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSending(false);
    }
  };

  // ---------- Create ----------
  const openModal = () => { setForm(EMPTY_FORM); setIsModalOpen(true); };
  const closeModal = () => setIsModalOpen(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await ticketsAPI.create({
        subject: form.subject.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority,
      });
      closeModal();
      toast.success("Ticket created");
      await loadTickets();
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSubmitting(false);
    }
  };

  const isMine = (m) => m.sender_id === currentUser?.id;

  return (
    <div className="p-4 mt-4 min-h-screen pb-10">
      {/* ─── Page Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Tickets
          </p>
          <h1 className="text-[26px] md:text-[30px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Support Tickets
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Raise a ticket and chat directly with support.
          </p>
        </div>
        <button
          onClick={openModal}
          className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-primary-foreground
                     text-[12px] font-bold px-4 py-2.5 rounded-lg shadow-sm shadow-primary-sm transition-colors"
        >
          <FiPlus size={14} /> Add Ticket
        </button>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2 text-[13px] text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
          <FiAlertCircle size={14} className="flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* ─── Stats ─── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <StatTile
          label="Total"
          value={stats.total}
          icon={FiInbox}
          tint="text-primary"
          bg="bg-primary-soft"
          border="border-primary-border"
        />
        <StatTile
          label="Pending"
          value={stats.pending}
          icon={FiClock}
          tint="text-amber-600"
          bg="bg-amber-50"
          border="border-amber-200"
        />
        <StatTile
          label="In Progress"
          value={stats.in_progress}
          icon={FiRefreshCw}
          tint="text-blue-600"
          bg="bg-blue-50"
          border="border-blue-200"
        />
        <StatTile
          label="Resolved"
          value={(stats.resolved || 0) + (stats.closed || 0)}
          icon={FiCheckCircle}
          tint="text-emerald-600"
          bg="bg-emerald-50"
          border="border-emerald-200"
        />
      </div>

      {/* ─── Toolbar ─── */}
      <div className="backdrop-blur-xl bg-white/70 border border-white/60 rounded-2xl shadow-sm p-3 mb-4 flex flex-col md:flex-row items-stretch md:items-center gap-2">
        <div className="relative md:w-44 flex-shrink-0">
          <FiFilter
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            size={13}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full h-10 pl-8 pr-3 bg-white border border-slate-200 rounded-lg text-[12px] font-semibold text-slate-700
                       focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div className="relative flex-1">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            size={14}
          />
          <input
            type="text"
            placeholder="Search subject or ticket #..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-3 bg-white border border-slate-200 rounded-lg text-[12px] text-slate-800
                       placeholder:text-slate-400 focus:outline-none focus:border-primary
                       focus:ring-2 focus:ring-primary-ring transition-all"
          />
        </div>

        <button
          onClick={() => loadTickets()}
          disabled={loading}
          className="flex items-center justify-center gap-1.5 h-10 px-3 bg-white border border-slate-200 rounded-lg
                     text-slate-700 text-[12px] font-bold hover:border-primary hover:text-primary
                     disabled:opacity-50 transition-colors flex-shrink-0"
        >
          <FiRefreshCw size={12} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* ─── Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <div className="w-8 h-8 border-[3px] border-slate-200 border-t-primary rounded-full animate-spin mb-3" />
            <p className="text-[13px] font-medium text-slate-500">Loading tickets...</p>
          </div>
        ) : tickets.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-4">
              <FiInbox size={26} className="text-slate-400" />
            </div>
            <h3 className="text-slate-800 font-bold text-base mb-1">
              No tickets yet
            </h3>
            <p className="text-slate-500 text-sm max-w-sm mb-4">
              You haven't raised any support tickets.
            </p>
            <button
              onClick={openModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground
                         text-[12px] font-bold shadow-sm shadow-primary-sm hover:bg-primary-hover transition-colors"
            >
              <FiPlus size={13} /> Create your first ticket
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {["S.No", "Ticket #", "Subject", "Category", "Priority", "Status", "Assigned To", "Date", "Messages", ""].map((h, i) => (
                    <th
                      key={h || i}
                      className={`py-3 px-4 text-[10px] font-black text-slate-500 uppercase tracking-wider ${
                        i === 9 ? "text-right" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tickets.map((t, index) => (
                  <tr
                    key={t.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-3 px-4 text-[11px] text-slate-400 font-mono">
                      {String(index + 1).padStart(2, "0")}
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] font-bold text-slate-700">
                      {t.ticket_no}
                    </td>
                    <td className="py-3 px-4 text-[13px] text-slate-800 max-w-[240px] truncate font-medium">
                      {t.subject}
                    </td>
                    <td className="py-3 px-4 text-[12px] text-slate-600">
                      {t.category}
                    </td>
                    <td className="py-3 px-4">
                      <PriorityPill priority={t.priority} />
                    </td>
                    <td className="py-3 px-4">
                      <StatusPill status={t.status} />
                    </td>
                    <td className="py-3 px-4">
                      {t.assigned_to_name ? (
                        <div className="flex items-center gap-2">
                          <img
                            src={avatarFor(t.assigned_to_name, t.assigned_to_image, primaryHex)}
                            alt={t.assigned_to_name}
                            className="w-6 h-6 rounded-full border border-white shadow-sm object-cover"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = avatarFor(t.assigned_to_name, null, primaryHex);
                            }}
                          />
                          <span className="text-[12px] text-slate-700 font-medium truncate max-w-[120px]">
                            {t.assigned_to_name}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-[11px] italic">
                          Unassigned
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-[11px] text-slate-500 tabular-nums">
                      {fmtDate(t.created_at)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="text-[12px] font-semibold text-slate-700 tabular-nums">
                          {t.message_count || 0}
                        </span>
                        {t.unread_count > 0 && (
                          <span className="bg-rose-500 text-white text-[9px] font-bold rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center">
                            {t.unread_count > 9 ? "9+" : t.unread_count}
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => openChat(t)}
                        className="inline-flex items-center gap-1 bg-primary hover:bg-primary-hover text-primary-foreground
                                   text-[11px] font-bold px-2.5 py-1.5 rounded-md shadow-sm shadow-primary-sm transition-colors"
                      >
                        <FiMessageCircle size={11} /> Chat
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ─── Create Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-[15px] font-bold text-slate-900 flex items-center gap-2">
                  <FiFileText size={15} className="text-primary" />
                  Add New Ticket
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Describe the issue you're facing
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Brief summary of the issue"
                  required
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-800
                             placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary
                             focus:ring-2 focus:ring-primary-ring transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Category
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-800
                               focus:bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring
                               transition-all cursor-pointer"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-800
                               focus:bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring
                               transition-all cursor-pointer"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  required
                  placeholder="Describe the issue in detail..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-800
                             placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary
                             focus:ring-2 focus:ring-primary-ring transition-all resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitting}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600
                             hover:bg-slate-100 disabled:opacity-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover
                             text-primary-foreground text-[12px] font-bold shadow-sm shadow-primary-sm
                             disabled:opacity-50 transition-colors"
                >
                  {submitting ? (
                    <>
                      <div className="w-3 h-3 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Creating…
                    </>
                  ) : (
                    <>
                      <FiPlus size={12} /> Create Ticket
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── Chat Drawer ─── */}
      {chatTicket && (
        <div className="fixed inset-0 z-40 flex justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 bg-primary text-primary-foreground flex-shrink-0">
              <button
                onClick={closeChat}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <FiArrowLeft size={15} />
              </button>
              <img
                src={avatarFor(
                  chatTicket.assigned_to_name,
                  chatTicket.assigned_to_image,
                  primaryHex
                )}
                alt={chatTicket.assigned_to_name || "Support"}
                className="w-9 h-9 rounded-full object-cover border-2 border-white/40"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = avatarFor(
                    chatTicket.assigned_to_name || "Support",
                    null,
                    primaryHex
                  );
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold truncate">
                  {chatTicket.assigned_to_name || "Support Team"}
                </p>
                <p className="text-[10.5px] opacity-80 truncate">
                  {chatTicket.ticket_no} · {chatTicket.subject}
                </p>
              </div>
              <button
                onClick={closeChat}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto px-3 py-4 bg-slate-50 space-y-3"
            >
              {chatLoading && (
                <div className="flex justify-center py-3">
                  <div className="w-5 h-5 border-2 border-slate-200 border-t-primary rounded-full animate-spin" />
                </div>
              )}
              {!chatLoading && messages.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                  <FiMessageCircle size={28} className="mb-2 opacity-40" />
                  <p className="text-[12px] text-center">
                    No messages yet. Describe the issue in detail here.
                  </p>
                </div>
              )}
              {messages.map((m) => {
                const mine = isMine(m);
                return (
                  <div
                    key={m.id}
                    className={`flex gap-2 ${mine ? "flex-row-reverse" : "flex-row"}`}
                  >
                    <img
                      src={avatarFor(m.sender_name, m.sender_image, primaryHex)}
                      alt={m.sender_name}
                      className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-1 border border-white shadow-sm"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = avatarFor(m.sender_name, null, primaryHex);
                      }}
                    />
                    <div className={`flex flex-col max-w-[75%] ${mine ? "items-end" : "items-start"}`}>
                      <span className="text-[10px] font-semibold text-slate-500 mb-0.5 px-1">
                        {m.sender_name}
                      </span>
                      <div
                        className={`px-3 py-2 rounded-2xl text-[13px] break-words shadow-sm ${
                          mine
                            ? "bg-primary text-primary-foreground rounded-tr-sm"
                            : "bg-white border border-slate-200 text-slate-800 rounded-tl-sm"
                        }`}
                      >
                        {m.content}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-0.5 px-1">
                        {fmtWhen(m.created_at)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Composer */}
            <div className="border-t border-slate-200 p-3 flex items-end gap-2 bg-white flex-shrink-0">
              <textarea
                rows={1}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={sending ? "Sending…" : "Type a message…"}
                className="flex-1 resize-none bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[13px] text-slate-800
                           placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary
                           focus:ring-2 focus:ring-primary-ring transition-all max-h-24"
                disabled={sending}
              />
              <button
                onClick={handleSend}
                disabled={sending || !newMessage.trim()}
                className="bg-primary hover:bg-primary-hover text-primary-foreground p-2.5 rounded-xl
                           shadow-sm shadow-primary-sm disabled:opacity-40 disabled:cursor-not-allowed
                           transition-colors flex-shrink-0"
                title="Send"
              >
                <FiSend size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tickets;