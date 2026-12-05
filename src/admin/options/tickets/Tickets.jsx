// // import React, { useMemo, useState } from "react";
// // import {
// //   Ticket,
// //   FolderOpen,
// //   CheckCheck,
// //   Clock3,
// //   MessageSquare,
// //   CalendarDays,
// //   Plus,
// //   ChevronDown,
// //   Search,
// //   X,
// //   UserRound,
// //   RefreshCw,
// // } from "lucide-react";
// // import "../styles/TicketManagement.css";

// // const initialTickets = [
// //   {
// //     id: 1,
// //     ticketNo: "TIC-001",
// //     subject: "Laptop Issue",
// //     category: "Computer",
// //     priority: "High",
// //     status: "In Progress",
// //     assigned_staff: "Edgar Hansel",
// //     employee_email: "employee1@example.com",
// //     description: "Laptop is not starting properly.",
// //     date: "2026-11-04",
// //     comments: 9,
// //     updated: "10 hours ago",
// //   },
// //   {
// //     id: 2,
// //     ticketNo: "TIC-002",
// //     subject: "Payment Issue",
// //     category: "Payment",
// //     priority: "Low",
// //     status: "Pending",
// //     assigned_staff: "Ann Lynch",
// //     employee_email: "employee2@example.com",
// //     description: "Salary payment clarification required.",
// //     date: "2026-11-03",
// //     comments: 9,
// //     updated: "15 hours ago",
// //   },
// //   {
// //     id: 3,
// //     ticketNo: "TIC-003",
// //     subject: "Bug Report",
// //     category: "IT Support",
// //     priority: "Medium",
// //     status: "Resolved",
// //     assigned_staff: "Juan Hermann",
// //     employee_email: "employee3@example.com",
// //     description: "Application is showing an unexpected error.",
// //     date: "2026-11-02",
// //     comments: 9,
// //     updated: "20 hours ago",
// //   },
// //   {
// //     id: 4,
// //     ticketNo: "TIC-004",
// //     subject: "Access Denied",
// //     category: "IT Support",
// //     priority: "Low",
// //     status: "Rejected",
// //     assigned_staff: "Jessie Otero",
// //     employee_email: "employee4@example.com",
// //     description: "Unable to access the HRMS portal.",
// //     date: "2026-11-01",
// //     comments: 9,
// //     updated: "23 hours ago",
// //   },
// // ];

// // const agents = [
// //   { name: "Edgar Hansel", count: 1 },
// //   { name: "Ann Lynch", count: 1 },
// //   { name: "Juan Hermann", count: 0 },
// //   { name: "Jessie Otero", count: 1 },
// // ];

// // const statusClass = {
// //   Pending: "pending",
// //   "In Progress": "open",
// //   Resolved: "resolved",
// //   Rejected: "rejected",
// // };

// // function TicketManagement() {
// //   const [tickets, setTickets] = useState(initialTickets);
// //   const [priorityFilter, setPriorityFilter] = useState("All");
// //   const [statusFilter, setStatusFilter] = useState("All");
// //   const [search, setSearch] = useState("");
// //   const [showForm, setShowForm] = useState(false);
// //   const [visibleCount, setVisibleCount] = useState(4);

// //   const [form, setForm] = useState({
// //     subject: "",
// //     category: "IT Support",
// //     priority: "Medium",
// //     assigned_staff: "",
// //     description: "",
// //     employee_email: "",
// //   });

// //   const filteredTickets = useMemo(() => {
// //     return tickets.filter((ticket) => {
// //       const matchesPriority =
// //         priorityFilter === "All" ||
// //         ticket.priority === priorityFilter;

// //       const matchesStatus =
// //         statusFilter === "All" ||
// //         ticket.status === statusFilter;

// //       const matchesSearch =
// //         ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
// //         ticket.ticketNo.toLowerCase().includes(search.toLowerCase());

// //       return matchesPriority && matchesStatus && matchesSearch;
// //     });
// //   }, [tickets, priorityFilter, statusFilter, search]);

// //   const summary = [
// //     {
// //       title: "New Tickets",
// //       count: tickets.filter((t) => t.status === "Pending").length,
// //       icon: Ticket,
// //       color: "orange",
// //     },
// //     {
// //       title: "Open Tickets",
// //       count: tickets.filter((t) => t.status === "In Progress").length,
// //       icon: FolderOpen,
// //       color: "purple",
// //     },
// //     {
// //       title: "Solved Tickets",
// //       count: tickets.filter((t) => t.status === "Resolved").length,
// //       icon: CheckCheck,
// //       color: "green",
// //     },
// //     {
// //       title: "Pending Tickets",
// //       count: tickets.filter((t) => t.status === "Pending").length,
// //       icon: Clock3,
// //       color: "blue",
// //     },
// //   ];

// //   const categories = [
// //     "Internet Issue",
// //     "Computer",
// //     "Redistribute",
// //     "Payment",
// //     "Complaint",
// //     "IT Support",
// //   ];

// //   const handleFormChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleAddTicket = (e) => {
// //     e.preventDefault();

// //     const newTicket = {
// //       ...form,
// //       id: Date.now(),
// //       ticketNo: `TIC-${String(tickets.length + 1).padStart(3, "0")}`,
// //       status: "Pending",
// //       date: new Date().toISOString().slice(0, 10),
// //       comments: 0,
// //       updated: "Just now",
// //     };

// //     setTickets([newTicket, ...tickets]);
// //     setShowForm(false);
// //     setForm({
// //       subject: "",
// //       category: "IT Support",
// //       priority: "Medium",
// //       assigned_staff: "",
// //       description: "",
// //       employee_email: "",
// //     });
// //   };

// //   const categoryCount = (category) =>
// //     tickets.filter((t) => t.category === category).length;

// //   const agentCount = (agent) =>
// //     tickets.filter((t) => t.assigned_staff === agent).length;

// //   return (
// //     <div className="ticket-page">
// //       {/* Page heading */}
// //       <div className="ticket-heading">
// //         <div>
// //           <h1>Tickets</h1>
// //           <p>Dashboard / Tickets / Ticket Management</p>
// //         </div>

// //         <button
// //           className="add-ticket-btn"
// //           onClick={() => setShowForm(true)}
// //         >
// //           <Plus size={18} /> Add Ticket
// //         </button>
// //       </div>

// //       {/* Summary cards */}
// //       <div className="summary-grid">
// //         {summary.map((item) => {
// //           const Icon = item.icon;

// //           return (
// //             <div className="summary-card" key={item.title}>
// //               <div className={`summary-icon ${item.color}`}>
// //                 <Icon size={23} />
// //               </div>

// //               <div className="summary-content">
// //                 <p>{item.title}</p>
// //                 <h2>{item.count}</h2>
// //               </div>

// //               <div className={`mini-bars ${item.color}`}>
// //                 {[60, 42, 52, 30, 38, 50].map((height, index) => (
// //                   <span key={index} style={{ height: `${height}px` }} />
// //                 ))}
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </div>

// //       {/* Ticket list header */}
// //       <div className="ticket-list-header">
// //         <h2>Ticket List</h2>

// //         <div className="ticket-filters">
// //           <select
// //             value={priorityFilter}
// //             onChange={(e) => setPriorityFilter(e.target.value)}
// //           >
// //             <option value="All">All Priorities</option>
// //             <option value="High">High</option>
// //             <option value="Medium">Medium</option>
// //             <option value="Low">Low</option>
// //           </select>

// //           <select
// //             value={statusFilter}
// //             onChange={(e) => setStatusFilter(e.target.value)}
// //           >
// //             <option value="All">All Statuses</option>
// //             <option value="Pending">Pending</option>
// //             <option value="In Progress">In Progress</option>
// //             <option value="Resolved">Resolved</option>
// //             <option value="Rejected">Rejected</option>
// //           </select>

// //           <div className="search-box">
// //             <Search size={17} />
// //             <input
// //               type="text"
// //               placeholder="Search tickets..."
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* Main ticket layout */}
// //       <div className="ticket-main-grid">
// //         <div className="ticket-list">
// //           {filteredTickets.length === 0 ? (
// //             <div className="empty-state">
// //               No tickets found.
// //             </div>
// //           ) : (
// //             filteredTickets.slice(0, visibleCount).map((ticket) => (
// //               <div className="ticket-card" key={ticket.id}>
// //                 <div className="ticket-card-top">
// //                   <a href={`#ticket-${ticket.id}`}>
// //                     {ticket.category}
// //                   </a>

// //                   <span className={`priority-badge ${ticket.priority.toLowerCase()}`}>
// //                     {ticket.priority}
// //                   </span>
// //                 </div>

// //                 <div className="ticket-card-body">
// //                   <span className="ticket-number">
// //                     {ticket.ticketNo}
// //                   </span>

// //                   <div className="ticket-title-row">
// //                     <h3>{ticket.subject}</h3>
// //                     <span className={`status-badge ${statusClass[ticket.status]}`}>
// //                       {ticket.status}
// //                     </span>
// //                   </div>

// //                   <p className="ticket-description">
// //                     {ticket.description}
// //                   </p>

// //                   <div className="ticket-meta">
// //                     <span><UserRound size={16} /> {ticket.assigned_staff || "Unassigned"}</span>
// //                     <span><CalendarDays size={16} /> {ticket.date}</span>
// //                     <span><MessageSquare size={16} /> {ticket.comments} Comments</span>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))
// //           )}

// //           {visibleCount < filteredTickets.length && (
// //             <button
// //               className="load-more-btn"
// //               onClick={() => setVisibleCount((count) => count + 4)}
// //             >
// //               <RefreshCw size={16} /> Load More
// //             </button>
// //           )}
// //         </div>

// //         {/* Right side panels */}
// //         <aside className="ticket-sidebar">
// //           <div className="side-panel">
// //             <h2>Ticket Categories</h2>

// //             {categories.map((category) => (
// //               <div className="side-panel-row" key={category}>
// //                 <span>{category}</span>
// //                 <strong>{categoryCount(category)}</strong>
// //               </div>
// //             ))}
// //           </div>

// //           <div className="side-panel">
// //             <h2>Support Agents</h2>

// //             {agents.map((agent) => (
// //               <div className="side-panel-row agent-row" key={agent.name}>
// //                 <div className="agent-avatar">
// //                   {agent.name.charAt(0)}
// //                 </div>
// //                 <span>{agent.name}</span>
// //                 <strong>{agentCount(agent.name)}</strong>
// //               </div>
// //             ))}
// //           </div>
// //         </aside>
// //       </div>

// //       {/* Add ticket modal */}
// //       {showForm && (
// //         <div className="modal-overlay">
// //           <div className="ticket-modal">
// //             <div className="modal-header">
// //               <h2>Add New Ticket</h2>
// //               <button onClick={() => setShowForm(false)}>
// //                 <X size={22} />
// //               </button>
// //             </div>

// //             <form onSubmit={handleAddTicket}>
// //               <label>Subject</label>
// //               <input
// //                 name="subject"
// //                 value={form.subject}
// //                 onChange={handleFormChange}
// //                 placeholder="Enter ticket subject"
// //                 required
// //               />

// //               <label>Employee Email</label>
// //               <input
// //                 type="email"
// //                 name="employee_email"
// //                 value={form.employee_email}
// //                 onChange={handleFormChange}
// //                 placeholder="Enter employee email"
// //                 required
// //               />

// //               <label>Category</label>
// //               <select
// //                 name="category"
// //                 value={form.category}
// //                 onChange={handleFormChange}
// //               >
// //                 <option>IT Support</option>
// //                 <option>Computer</option>
// //                 <option>Payment</option>
// //                 <option>Complaint</option>
// //                 <option>Internet Issue</option>
// //               </select>

// //               <label>Priority</label>
// //               <select
// //                 name="priority"
// //                 value={form.priority}
// //                 onChange={handleFormChange}
// //               >
// //                 <option>High</option>
// //                 <option>Medium</option>
// //                 <option>Low</option>
// //               </select>

// //               <label>Assign To</label>
// //               <select
// //                 name="assigned_staff"
// //                 value={form.assigned_staff}
// //                 onChange={handleFormChange}
// //               >
// //                 <option value="">Unassigned</option>
// //                 {agents.map((agent) => (
// //                   <option key={agent.name} value={agent.name}>
// //                     {agent.name}
// //                   </option>
// //                 ))}
// //               </select>

// //               <label>Description</label>
// //               <textarea
// //                 name="description"
// //                 value={form.description}
// //                 onChange={handleFormChange}
// //                 placeholder="Describe the issue"
// //                 rows="4"
// //                 required
// //               />

// //               <div className="modal-actions">
// //                 <button
// //                   type="button"
// //                   className="cancel-btn"
// //                   onClick={() => setShowForm(false)}
// //                 >
// //                   Cancel
// //                 </button>
// //                 <button type="submit" className="add-ticket-btn">
// //                   Create Ticket
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default TicketManagement;





// // src/admin/options/tickets/TicketManagement.jsx
// import React, { useMemo, useState } from "react";
// import {
//   Ticket,
//   FolderOpen,
//   CheckCheck,
//   Clock3,
//   MessageSquare,
//   CalendarDays,
//   Plus,
//   Search,
//   X,
//   UserRound,
//   RefreshCw,
// } from "lucide-react";

// const initialTickets = [
//   {
//     id: 1,
//     ticketNo: "TIC-001",
//     subject: "Laptop Issue",
//     category: "Computer",
//     priority: "High",
//     status: "In Progress",
//     assigned_staff: "Edgar Hansel",
//     employee_email: "employee1@example.com",
//     description: "Laptop is not starting properly.",
//     date: "2026-11-04",
//     comments: 9,
//     updated: "10 hours ago",
//   },
//   {
//     id: 2,
//     ticketNo: "TIC-002",
//     subject: "Payment Issue",
//     category: "Payment",
//     priority: "Low",
//     status: "Pending",
//     assigned_staff: "Ann Lynch",
//     employee_email: "employee2@example.com",
//     description: "Salary payment clarification required.",
//     date: "2026-11-03",
//     comments: 9,
//     updated: "15 hours ago",
//   },
//   {
//     id: 3,
//     ticketNo: "TIC-003",
//     subject: "Bug Report",
//     category: "IT Support",
//     priority: "Medium",
//     status: "Resolved",
//     assigned_staff: "Juan Hermann",
//     employee_email: "employee3@example.com",
//     description: "Application is showing an unexpected error.",
//     date: "2026-11-02",
//     comments: 9,
//     updated: "20 hours ago",
//   },
//   {
//     id: 4,
//     ticketNo: "TIC-004",
//     subject: "Access Denied",
//     category: "IT Support",
//     priority: "Low",
//     status: "Rejected",
//     assigned_staff: "Jessie Otero",
//     employee_email: "employee4@example.com",
//     description: "Unable to access the HRMS portal.",
//     date: "2026-11-01",
//     comments: 9,
//     updated: "23 hours ago",
//   },
// ];

// const agents = [
//   { name: "Edgar Hansel", count: 1 },
//   { name: "Ann Lynch", count: 1 },
//   { name: "Juan Hermann", count: 0 },
//   { name: "Jessie Otero", count: 1 },
// ];

// // ---------- color maps ----------
// const priorityColor = {
//   High: "bg-red-100 text-red-700 border-red-200",
//   Medium: "bg-amber-100 text-amber-700 border-amber-200",
//   Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
// };

// const priorityBar = {
//   High: "border-l-red-500",
//   Medium: "border-l-amber-500",
//   Low: "border-l-emerald-500",
// };

// const statusColor = {
//   Pending: "bg-amber-100 text-amber-700",
//   "In Progress": "bg-blue-100 text-blue-700",
//   Resolved: "bg-emerald-100 text-emerald-700",
//   Rejected: "bg-red-100 text-red-700",
// };

// const summaryTheme = {
//   orange: {
//     bg: "bg-orange-50",
//     icon: "bg-orange-500 text-white",
//     bar: "bg-orange-400",
//   },
//   purple: {
//     bg: "bg-purple-50",
//     icon: "bg-purple-500 text-white",
//     bar: "bg-purple-400",
//   },
//   green: {
//     bg: "bg-emerald-50",
//     icon: "bg-emerald-500 text-white",
//     bar: "bg-emerald-400",
//   },
//   blue: {
//     bg: "bg-blue-50",
//     icon: "bg-blue-500 text-white",
//     bar: "bg-blue-400",
//   },
// };

// function TicketManagement() {
//   const [tickets, setTickets] = useState(initialTickets);
//   const [priorityFilter, setPriorityFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [visibleCount, setVisibleCount] = useState(4);

//   const [form, setForm] = useState({
//     subject: "",
//     category: "IT Support",
//     priority: "Medium",
//     assigned_staff: "",
//     description: "",
//     employee_email: "",
//   });

//   const filteredTickets = useMemo(() => {
//     return tickets.filter((ticket) => {
//       const matchesPriority =
//         priorityFilter === "All" || ticket.priority === priorityFilter;

//       const matchesStatus =
//         statusFilter === "All" || ticket.status === statusFilter;

//       const matchesSearch =
//         ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
//         ticket.ticketNo.toLowerCase().includes(search.toLowerCase());

//       return matchesPriority && matchesStatus && matchesSearch;
//     });
//   }, [tickets, priorityFilter, statusFilter, search]);

//   const summary = [
//     {
//       title: "New Tickets",
//       count: tickets.filter((t) => t.status === "Pending").length,
//       icon: Ticket,
//       color: "orange",
//     },
//     {
//       title: "Open Tickets",
//       count: tickets.filter((t) => t.status === "In Progress").length,
//       icon: FolderOpen,
//       color: "purple",
//     },
//     {
//       title: "Solved Tickets",
//       count: tickets.filter((t) => t.status === "Resolved").length,
//       icon: CheckCheck,
//       color: "green",
//     },
//     {
//       title: "Pending Tickets",
//       count: tickets.filter((t) => t.status === "Pending").length,
//       icon: Clock3,
//       color: "blue",
//     },
//   ];

//   const categories = [
//     "Internet Issue",
//     "Computer",
//     "Redistribute",
//     "Payment",
//     "Complaint",
//     "IT Support",
//   ];

//   const handleFormChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleAddTicket = (e) => {
//     e.preventDefault();

//     const newTicket = {
//       ...form,
//       id: Date.now(),
//       ticketNo: `TIC-${String(tickets.length + 1).padStart(3, "0")}`,
//       status: "Pending",
//       date: new Date().toISOString().slice(0, 10),
//       comments: 0,
//       updated: "Just now",
//     };

//     setTickets([newTicket, ...tickets]);
//     setShowForm(false);
//     setForm({
//       subject: "",
//       category: "IT Support",
//       priority: "Medium",
//       assigned_staff: "",
//       description: "",
//       employee_email: "",
//     });
//   };

//   const categoryCount = (category) =>
//     tickets.filter((t) => t.category === category).length;

//   const agentCount = (agent) =>
//     tickets.filter((t) => t.assigned_staff === agent).length;

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       {/* -------- Page heading -------- */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
//         <div>
//           <h1 className="text-[#e65f2b] text-sm lg:text-lg font-bold">
//             Tickets
//           </h1>
//           <p className="text-xs text-gray-500 mt-1">
//             Dashboard / Tickets / Ticket Management
//           </p>
//         </div>

//         <button
//           onClick={() => setShowForm(true)}
//           className="flex items-center gap-2 bg-[#e65f2b] hover:bg-[#d04f20] text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
//         >
//           <Plus size={18} /> Add Ticket
//         </button>
//       </div>

//       {/* -------- Summary cards -------- */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//         {summary.map((item) => {
//           const Icon = item.icon;
//           const theme = summaryTheme[item.color];

//           return (
//             <div
//               key={item.title}
//               className={`${theme.bg} rounded-lg p-4 shadow-sm flex items-center gap-4 relative overflow-hidden`}
//             >
//               <div
//                 className={`${theme.icon} rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0`}
//               >
//                 <Icon size={23} />
//               </div>

//               <div className="flex-1">
//                 <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
//                   {item.title}
//                 </p>
//                 <h2 className="text-2xl font-bold text-gray-900">
//                   {item.count}
//                 </h2>
//               </div>

//               {/* Mini decorative bars */}
//               <div className="flex items-end gap-0.5 h-[60px] absolute right-2 bottom-2 opacity-40">
//                 {[20, 15, 25, 18, 30, 22].map((h, i) => (
//                   <span
//                     key={i}
//                     className={`${theme.bar} w-1.5 rounded-sm`}
//                     style={{ height: `${h}px` }}
//                   />
//                 ))}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* -------- Ticket list header -------- */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4">
//         <h2 className="text-lg font-bold text-[#e65f2b]">Ticket List</h2>

//         <div className="flex flex-wrap items-center gap-2">
//           <select
//             value={priorityFilter}
//             onChange={(e) => setPriorityFilter(e.target.value)}
//             className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//           >
//             <option value="All">All Priorities</option>
//             <option value="High">High</option>
//             <option value="Medium">Medium</option>
//             <option value="Low">Low</option>
//           </select>

//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//           >
//             <option value="All">All Statuses</option>
//             <option value="Pending">Pending</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Resolved">Resolved</option>
//             <option value="Rejected">Rejected</option>
//           </select>

//           <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-white focus-within:border-[#e65f2b]">
//             <Search size={16} className="text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search tickets..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="text-sm bg-transparent focus:outline-none w-[160px]"
//             />
//           </div>
//         </div>
//       </div>

//       {/* -------- Main ticket layout -------- */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//         {/* Ticket list */}
//         <div className="lg:col-span-2">
//           {filteredTickets.length === 0 && (
//             <div className="bg-white rounded-lg shadow-sm p-12 text-center text-gray-500 text-sm">
//               No tickets found.
//             </div>
//           )}

//           {filteredTickets.slice(0, visibleCount).map((ticket) => (
//             <div
//               key={ticket.id}
//               className={`bg-white rounded-lg shadow-sm mb-4 border-l-4 ${
//                 priorityBar[ticket.priority] || "border-l-gray-300"
//               } overflow-hidden hover:shadow-md transition`}
//             >
//               {/* Card top */}
//               <div className="flex justify-between items-center px-4 pt-4">
//                 <span className="text-xs font-semibold text-[#e65f2b] uppercase tracking-wide">
//                   {ticket.category}
//                 </span>
//                 <span
//                   className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
//                     priorityColor[ticket.priority] ||
//                     "bg-gray-100 text-gray-700 border-gray-200"
//                   }`}
//                 >
//                   {ticket.priority}
//                 </span>
//               </div>

//               {/* Card body */}
//               <div className="px-4 pb-4 pt-2">
//                 <span className="text-[11px] font-mono text-gray-400">
//                   {ticket.ticketNo}
//                 </span>

//                 <div className="flex items-start justify-between gap-3 mt-1">
//                   <h3 className="text-base font-semibold text-gray-900 flex-1">
//                     {ticket.subject}
//                   </h3>
//                   <span
//                     className={`text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
//                       statusColor[ticket.status] ||
//                       "bg-gray-100 text-gray-700"
//                     }`}
//                   >
//                     {ticket.status}
//                   </span>
//                 </div>

//                 <p className="text-sm text-gray-600 mt-2 leading-relaxed">
//                   {ticket.description}
//                 </p>

//                 <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
//                   <span className="flex items-center gap-1">
//                     <UserRound size={14} />
//                     {ticket.assigned_staff || "Unassigned"}
//                   </span>
//                   <span className="flex items-center gap-1">
//                     <CalendarDays size={14} />
//                     {ticket.date}
//                   </span>
//                   <span className="flex items-center gap-1">
//                     <MessageSquare size={14} />
//                     {ticket.comments} Comments
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {visibleCount < filteredTickets.length && (
//             <div className="flex justify-center mt-4">
//               <button
//                 onClick={() => setVisibleCount((count) => count + 4)}
//                 className="flex items-center gap-2 border border-[#e65f2b] text-[#e65f2b] hover:bg-[#e65f2b] hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition"
//               >
//                 <RefreshCw size={16} /> Load More
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Sidebar panels */}
//         <aside className="flex flex-col gap-4">
//           {/* Ticket Categories */}
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <h2 className="text-sm font-bold text-[#e65f2b] mb-3 pb-2 border-b border-gray-100">
//               Ticket Categories
//             </h2>

//             {categories.map((category) => (
//               <div
//                 key={category}
//                 className="flex justify-between items-center py-2 border-b border-gray-50 last:border-b-0 text-sm text-gray-700"
//               >
//                 <span>{category}</span>
//                 <strong className="text-gray-900 font-semibold">
//                   {categoryCount(category)}
//                 </strong>
//               </div>
//             ))}
//           </div>

//           {/* Support Agents */}
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <h2 className="text-sm font-bold text-[#e65f2b] mb-3 pb-2 border-b border-gray-100">
//               Support Agents
//             </h2>

//             {agents.map((agent) => (
//               <div
//                 key={agent.name}
//                 className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-b-0 text-sm text-gray-700"
//               >
//                 <div className="w-8 h-8 rounded-full bg-[#e65f2b] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
//                   {agent.name.charAt(0)}
//                 </div>
//                 <span className="flex-1 truncate">{agent.name}</span>
//                 <strong className="text-gray-900 font-semibold">
//                   {agentCount(agent.name)}
//                 </strong>
//               </div>
//             ))}
//           </div>
//         </aside>
//       </div>

//       {/* -------- Add ticket modal -------- */}
//       {showForm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
//             {/* Modal header */}
//             <div className="flex justify-between items-center px-6 py-4 border-b">
//               <h2 className="text-lg font-bold text-[#e65f2b]">
//                 Add New Ticket
//               </h2>
//               <button
//                 onClick={() => setShowForm(false)}
//                 className="text-gray-400 hover:text-gray-700"
//               >
//                 <X size={22} />
//               </button>
//             </div>

//             <form onSubmit={handleAddTicket} className="p-6 space-y-3">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Subject
//                 </label>
//                 <input
//                   name="subject"
//                   value={form.subject}
//                   onChange={handleFormChange}
//                   placeholder="Enter ticket subject"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Employee Email
//                 </label>
//                 <input
//                   type="email"
//                   name="employee_email"
//                   value={form.employee_email}
//                   onChange={handleFormChange}
//                   placeholder="Enter employee email"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Category
//                 </label>
//                 <select
//                   name="category"
//                   value={form.category}
//                   onChange={handleFormChange}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//                 >
//                   <option>IT Support</option>
//                   <option>Computer</option>
//                   <option>Payment</option>
//                   <option>Complaint</option>
//                   <option>Internet Issue</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Priority
//                 </label>
//                 <select
//                   name="priority"
//                   value={form.priority}
//                   onChange={handleFormChange}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//                 >
//                   <option>High</option>
//                   <option>Medium</option>
//                   <option>Low</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Assign To
//                 </label>
//                 <select
//                   name="assigned_staff"
//                   value={form.assigned_staff}
//                   onChange={handleFormChange}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//                 >
//                   <option value="">Unassigned</option>
//                   {agents.map((agent) => (
//                     <option key={agent.name} value={agent.name}>
//                       {agent.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Description
//                 </label>
//                 <textarea
//                   name="description"
//                   value={form.description}
//                   onChange={handleFormChange}
//                   placeholder="Describe the issue"
//                   rows="4"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b] resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-2 pt-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(false)}
//                   className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 rounded-lg bg-[#e65f2b] hover:bg-[#d04f20] text-white text-sm font-semibold"
//                 >
//                   Create Ticket
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default TicketManagement;



// // src/admin/options/tickets/TicketManagement.jsx
// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   FaTicketAlt,
//   FaFolderOpen,
//   FaCheckDouble,
//   FaClock,
//   FaComment,
//   FaCalendarAlt,
//   FaPlus,
//   FaSearch,
//   FaTimes,
//   FaUser,
//   FaSyncAlt,
//   FaPaperPlane,
//   FaArrowLeft,
// } from "react-icons/fa";
// import { ticketsAPI } from "../../../services/api";

// const POLL_MS = 4000;
// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?background=e65f2b&color=fff&name=";

// const priorityColor = {
//   High: "bg-red-100 text-red-700 border-red-200",
//   Medium: "bg-amber-100 text-amber-700 border-amber-200",
//   Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
// };
// const priorityBar = {
//   High: "border-l-red-500",
//   Medium: "border-l-amber-500",
//   Low: "border-l-emerald-500",
// };
// const statusColor = {
//   Pending: "bg-amber-100 text-amber-700",
//   "In Progress": "bg-blue-100 text-blue-700",
//   Resolved: "bg-emerald-100 text-emerald-700",
//   Rejected: "bg-red-100 text-red-700",
//   Closed: "bg-gray-200 text-gray-700",
// };
// const summaryTheme = {
//   orange: { bg: "bg-orange-50", icon: "bg-orange-500 text-white", bar: "bg-orange-400" },
//   purple: { bg: "bg-purple-50", icon: "bg-purple-500 text-white", bar: "bg-purple-400" },
//   green: { bg: "bg-emerald-50", icon: "bg-emerald-500 text-white", bar: "bg-emerald-400" },
//   blue: { bg: "bg-blue-50", icon: "bg-blue-500 text-white", bar: "bg-blue-400" },
// };

// const avatarFor = (name, image) =>
//   image || `${FALLBACK_AVATAR}${encodeURIComponent(name || "?")}`;

// const fmtWhen = (iso) => {
//   if (!iso) return "";
//   const d = new Date(iso);
//   const diff = (Date.now() - d.getTime()) / 1000;
//   if (diff < 60) return "just now";
//   if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
//   if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
//   if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
//   return d.toLocaleDateString();
// };

// const fmtDate = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB") : "—");

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// // ---------------------------------------------------------------------------
// function TicketManagement() {
//   const [tickets, setTickets] = useState([]);
//   const [stats, setStats] = useState({
//     total: 0,
//     pending: 0,
//     in_progress: 0,
//     resolved: 0,
//     rejected: 0,
//     closed: 0,
//   });

//   const [priorityFilter, setPriorityFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [visibleCount, setVisibleCount] = useState(4);

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const [form, setForm] = useState({
//     subject: "",
//     category: "IT Support",
//     priority: "Medium",
//     assigned_staff: "",
//     description: "",
//     employee_email: "",
//   });

//   // ---- Chat drawer ----
//   const [chatTicket, setChatTicket] = useState(null); // ticket object or null
//   const [messages, setMessages] = useState([]);
//   const [chatLoading, setChatLoading] = useState(false);
//   const [newMessage, setNewMessage] = useState("");
//   const [sending, setSending] = useState(false);
//   const chatScrollRef = useRef(null);
//   const currentUser = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);

//   // ---- Load tickets ----
//   const loadTickets = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const params = { limit: 200 };
//       if (priorityFilter !== "All") params.priority = priorityFilter;
//       if (statusFilter !== "All") params.status = statusFilter;
//       if (search.trim()) params.search = search.trim();

//       const [listRes, statsRes] = await Promise.all([
//         ticketsAPI.list(params),
//         ticketsAPI.stats(),
//       ]);
//       setTickets(listRes.data?.items || []);
//       setStats(statsRes.data || stats);
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setLoading(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [priorityFilter, statusFilter, search]);

//   useEffect(() => {
//     loadTickets();
//   }, [loadTickets]);

//   // ---- Poll chat while drawer open ----
//   const loadMessages = useCallback(async (ticketId, { silent = false } = {}) => {
//     if (!ticketId) return;
//     if (!silent) setChatLoading(true);
//     try {
//       const { data } = await ticketsAPI.messages(ticketId);
//       setMessages(data || []);
//       // refresh ticket list unread badge
//       setTickets((prev) =>
//         prev.map((t) =>
//           t.id === ticketId ? { ...t, unread_count: 0 } : t
//         )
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
//     const id = setInterval(() => loadMessages(chatTicket.id, { silent: true }), POLL_MS);
//     return () => clearInterval(id);
//   }, [chatTicket, loadMessages]);

//   // Auto-scroll chat to bottom
//   useEffect(() => {
//     const el = chatScrollRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   // ---- Filters (server-side, but we keep the input client-resilient) ----
//   const filteredTickets = useMemo(() => {
//     // Server already filters; this is just for live search responsiveness
//     if (!search.trim()) return tickets;
//     const q = search.toLowerCase();
//     return tickets.filter(
//       (t) =>
//         t.subject?.toLowerCase().includes(q) ||
//         t.ticket_no?.toLowerCase().includes(q)
//     );
//   }, [tickets, search]);

//   const summary = [
//     { title: "New Tickets", count: stats.pending, icon: FaTicketAlt, color: "orange" },
//     { title: "Open Tickets", count: stats.in_progress, icon: FaFolderOpen, color: "purple" },
//     { title: "Solved Tickets", count: stats.resolved, icon: FaCheckDouble, color: "green" },
//     { title: "Pending Tickets", count: stats.pending, icon: FaClock, color: "blue" },
//   ];

//   const categories = [
//     "Internet Issue", "Computer", "Redistribute",
//     "Payment", "Complaint", "IT Support",
//   ];

//   const categoryCount = (c) => tickets.filter((t) => t.category === c).length;

//   // ---- Create ticket ----
//   const handleFormChange = (e) =>
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

//   const handleAddTicket = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError("");
//     try {
//       await ticketsAPI.create({
//         subject: form.subject.trim(),
//         description: form.description.trim(),
//         category: form.category,
//         priority: form.priority,
//         employee_email: form.employee_email.trim() || null,
//       });
//       setShowForm(false);
//       setForm({
//         subject: "",
//         category: "IT Support",
//         priority: "Medium",
//         assigned_staff: "",
//         description: "",
//         employee_email: "",
//       });
//       await loadTickets();
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // ---- Chat send ----
//   const handleSend = async () => {
//     const text = newMessage.trim();
//     if (!text || !chatTicket || sending) return;
//     setSending(true);
//     setError("");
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

//   const openChat = (ticket) => {
//     setChatTicket(ticket);
//     setMessages([]);
//     setNewMessage("");
//     setError("");
//   };

//   const closeChat = () => {
//     setChatTicket(null);
//     setMessages([]);
//     setNewMessage("");
//   };

//   const isMine = (m) => m.sender_id === currentUser?.id;

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       {/* -------- Heading -------- */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
//         <div>
//           <h1 className="text-[#e65f2b] text-sm lg:text-lg font-bold">Tickets</h1>
//           <p className="text-xs text-gray-500 mt-1">
//             Dashboard / Tickets / Ticket Management
//           </p>
//         </div>
//         <button
//           onClick={() => setShowForm(true)}
//           className="flex items-center gap-2 bg-[#e65f2b] hover:bg-[#d04f20] text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
//         >
//           <FaPlus size={14} /> Add Ticket
//         </button>
//       </div>

//       {error && (
//         <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {error}
//         </div>
//       )}

//       {/* -------- Summary cards -------- */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//         {summary.map((item) => {
//           const Icon = item.icon;
//           const theme = summaryTheme[item.color];
//           return (
//             <div
//               key={item.title}
//               className={`${theme.bg} rounded-lg p-4 shadow-sm flex items-center gap-4 relative overflow-hidden`}
//             >
//               <div
//                 className={`${theme.icon} rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0`}
//               >
//                 <Icon size={22} />
//               </div>
//               <div className="flex-1">
//                 <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
//                   {item.title}
//                 </p>
//                 <h2 className="text-2xl font-bold text-gray-900">{item.count}</h2>
//               </div>
//               <div className="flex items-end gap-0.5 h-[60px] absolute right-2 bottom-2 opacity-40">
//                 {[20, 15, 25, 18, 30, 22].map((h, i) => (
//                   <span
//                     key={i}
//                     className={`${theme.bar} w-1.5 rounded-sm`}
//                     style={{ height: `${h}px` }}
//                   />
//                 ))}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* -------- Filters -------- */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4">
//         <h2 className="text-lg font-bold text-[#e65f2b]">Ticket List</h2>
//         <div className="flex flex-wrap items-center gap-2">
//           <select
//             value={priorityFilter}
//             onChange={(e) => setPriorityFilter(e.target.value)}
//             className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//           >
//             <option value="All">All Priorities</option>
//             <option value="High">High</option>
//             <option value="Medium">Medium</option>
//             <option value="Low">Low</option>
//           </select>
//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//           >
//             <option value="All">All Statuses</option>
//             <option value="Pending">Pending</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Resolved">Resolved</option>
//             <option value="Rejected">Rejected</option>
//             <option value="Closed">Closed</option>
//           </select>
//           <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-white focus-within:border-[#e65f2b]">
//             <FaSearch size={13} className="text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search tickets..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="text-sm bg-transparent focus:outline-none w-[160px]"
//             />
//           </div>
//           <button
//             onClick={loadTickets}
//             className="flex items-center gap-1 text-sm text-[#e65f2b] hover:underline"
//           >
//             <FaSyncAlt size={12} /> Refresh
//           </button>
//         </div>
//       </div>

//       {/* -------- Main layout -------- */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//         <div className="lg:col-span-2">
//           {loading && (
//             <div className="bg-white rounded-lg shadow-sm p-8 text-center text-gray-500 text-sm">
//               Loading tickets…
//             </div>
//           )}

//           {!loading && filteredTickets.length === 0 && (
//             <div className="bg-white rounded-lg shadow-sm p-12 text-center text-gray-500 text-sm">
//               No tickets found.
//             </div>
//           )}

//           {!loading &&
//             filteredTickets.slice(0, visibleCount).map((ticket) => (
//               <div
//                 key={ticket.id}
//                 className={`bg-white rounded-lg shadow-sm mb-4 border-l-4 ${
//                   priorityBar[ticket.priority] || "border-l-gray-300"
//                 } overflow-hidden hover:shadow-md transition`}
//               >
//                 <div className="flex justify-between items-center px-4 pt-4">
//                   <span className="text-xs font-semibold text-[#e65f2b] uppercase tracking-wide">
//                     {ticket.category}
//                   </span>
//                   <span
//                     className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
//                       priorityColor[ticket.priority] ||
//                       "bg-gray-100 text-gray-700 border-gray-200"
//                     }`}
//                   >
//                     {ticket.priority}
//                   </span>
//                 </div>

//                 <div className="px-4 pb-4 pt-2">
//                   <span className="text-[11px] font-mono text-gray-400">
//                     {ticket.ticket_no}
//                   </span>

//                   <div className="flex items-start justify-between gap-3 mt-1">
//                     <h3 className="text-base font-semibold text-gray-900 flex-1">
//                       {ticket.subject}
//                     </h3>
//                     <span
//                       className={`text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
//                         statusColor[ticket.status] ||
//                         "bg-gray-100 text-gray-700"
//                       }`}
//                     >
//                       {ticket.status}
//                     </span>
//                   </div>

//                   <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-2">
//                     {ticket.description}
//                   </p>

//                   <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
//                     <span className="flex items-center gap-1">
//                       <FaUser size={12} />
//                       {ticket.assigned_to_name || "Unassigned"}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <FaCalendarAlt size={12} />
//                       {fmtDate(ticket.created_at)}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <FaComment size={12} />
//                       {ticket.message_count || 0} Messages
//                     </span>
//                     {ticket.unread_count > 0 && (
//                       <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
//                         {ticket.unread_count} new
//                       </span>
//                     )}
//                   </div>

//                   <div className="flex justify-end mt-3 gap-2">
//                     <button
//                       onClick={() => openChat(ticket)}
//                       className="flex items-center gap-1 text-xs font-semibold bg-[#e65f2b] hover:bg-[#d04f20] text-white px-3 py-1.5 rounded-md transition"
//                     >
//                       <FaComment size={11} /> Chat with{" "}
//                       {ticket.created_by_name?.split(" ")[0] || "Employee"}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}

//           {visibleCount < filteredTickets.length && (
//             <div className="flex justify-center mt-4">
//               <button
//                 onClick={() => setVisibleCount((c) => c + 4)}
//                 className="flex items-center gap-2 border border-[#e65f2b] text-[#e65f2b] hover:bg-[#e65f2b] hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition"
//               >
//                 <FaSyncAlt size={13} /> Load More
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Sidebar panels */}
//         <aside className="flex flex-col gap-4">
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <h2 className="text-sm font-bold text-[#e65f2b] mb-3 pb-2 border-b border-gray-100">
//               Ticket Categories
//             </h2>
//             {categories.map((c) => (
//               <div
//                 key={c}
//                 className="flex justify-between items-center py-2 border-b border-gray-50 last:border-b-0 text-sm text-gray-700"
//               >
//                 <span>{c}</span>
//                 <strong className="text-gray-900 font-semibold">
//                   {categoryCount(c)}
//                 </strong>
//               </div>
//             ))}
//           </div>
//         </aside>
//       </div>

//       {/* -------- Chat drawer -------- */}
//       {chatTicket && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 z-40 flex justify-end">
//           <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col">
//             {/* Header */}
//             <div className="flex items-center gap-3 px-4 py-3 border-b bg-[#e65f2b] text-white">
//               <button onClick={closeChat} className="p-1">
//                 <FaArrowLeft size={16} />
//               </button>
//               <img
//                 src={avatarFor(chatTicket.created_by_name, chatTicket.created_by_image)}
//                 alt={chatTicket.created_by_name}
//                 className="w-9 h-9 rounded-full object-cover border-2 border-white"
//                 onError={(e) => {
//                   e.currentTarget.onerror = null;
//                   e.currentTarget.src = avatarFor(chatTicket.created_by_name);
//                 }}
//               />
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold truncate">
//                   {chatTicket.created_by_name || "Employee"}
//                 </p>
//                 <p className="text-[11px] text-white/80 truncate">
//                   {chatTicket.ticket_no} · {chatTicket.subject}
//                 </p>
//               </div>
//               <button onClick={closeChat} className="p-1">
//                 <FaTimes size={16} />
//               </button>
//             </div>

//             {/* Message list */}
//             <div
//               ref={chatScrollRef}
//               className="flex-1 overflow-y-auto px-3 py-4 bg-gray-50 space-y-2"
//             >
//               {chatLoading && (
//                 <p className="text-center text-xs text-gray-500 py-2">
//                   Loading…
//                 </p>
//               )}
//               {!chatLoading && messages.length === 0 && (
//                 <p className="text-center text-xs text-gray-500 py-8">
//                   No messages yet. Start the conversation to resolve this
//                   ticket.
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
//                     <div
//                       className={`flex flex-col max-w-[75%] ${
//                         mine ? "items-end" : "items-start"
//                       }`}
//                     >
//                       <span className="text-[10px] text-gray-500 mb-0.5">
//                         {m.sender_name}
//                       </span>
//                       <div
//                         className={`px-3 py-2 rounded-lg text-sm break-words ${
//                           mine
//                             ? "bg-[#e65f2b] text-white"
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

//             {/* Composer */}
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
//                 className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b] max-h-24"
//                 disabled={sending}
//               />
//               <button
//                 onClick={handleSend}
//                 disabled={sending || !newMessage.trim()}
//                 className="bg-[#e65f2b] hover:bg-[#d04f20] text-white p-2.5 rounded-lg disabled:opacity-50"
//               >
//                 <FaPaperPlane size={14} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* -------- Add ticket modal -------- */}
//       {showForm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center px-6 py-4 border-b">
//               <h2 className="text-lg font-bold text-[#e65f2b]">Add New Ticket</h2>
//               <button
//                 onClick={() => setShowForm(false)}
//                 className="text-gray-400 hover:text-gray-700"
//               >
//                 <FaTimes size={18} />
//               </button>
//             </div>

//             <form onSubmit={handleAddTicket} className="p-6 space-y-3">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Subject
//                 </label>
//                 <input
//                   name="subject"
//                   value={form.subject}
//                   onChange={handleFormChange}
//                   placeholder="Enter ticket subject"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Employee Email (optional)
//                 </label>
//                 <input
//                   type="email"
//                   name="employee_email"
//                   value={form.employee_email}
//                   onChange={handleFormChange}
//                   placeholder="On behalf of employee"
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Category
//                 </label>
//                 <select
//                   name="category"
//                   value={form.category}
//                   onChange={handleFormChange}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//                 >
//                   <option>IT Support</option>
//                   <option>Computer</option>
//                   <option>Payment</option>
//                   <option>Complaint</option>
//                   <option>Internet Issue</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Priority
//                 </label>
//                 <select
//                   name="priority"
//                   value={form.priority}
//                   onChange={handleFormChange}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//                 >
//                   <option>High</option>
//                   <option>Medium</option>
//                   <option>Low</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Description
//                 </label>
//                 <textarea
//                   name="description"
//                   value={form.description}
//                   onChange={handleFormChange}
//                   placeholder="Describe the issue"
//                   rows="4"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b] resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-2 pt-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(false)}
//                   className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50"
//                   disabled={submitting}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="px-4 py-2 rounded-lg bg-[#e65f2b] hover:bg-[#d04f20] text-white text-sm font-semibold disabled:opacity-60"
//                 >
//                   {submitting ? "Creating…" : "Create Ticket"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default TicketManagement;




// // src/admin/options/tickets/Tickets.jsx
// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   FaTicketAlt,
//   FaFolderOpen,
//   FaCheckDouble,
//   FaClock,
//   FaComment,
//   FaCalendarAlt,
//   FaPlus,
//   FaSearch,
//   FaTimes,
//   FaUser,
//   FaSyncAlt,
//   FaPaperPlane,
//   FaArrowLeft,
//   FaUserCheck,
// } from "react-icons/fa";
// import { ticketsAPI, usersAPI } from "../../../services/api";

// const POLL_MS = 4000;
// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?background=e65f2b&color=fff&name=";

// const priorityColor = {
//   High: "bg-red-100 text-red-700 border-red-200",
//   Medium: "bg-amber-100 text-amber-700 border-amber-200",
//   Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
// };
// const priorityBar = {
//   High: "border-l-red-500",
//   Medium: "border-l-amber-500",
//   Low: "border-l-emerald-500",
// };
// const statusColor = {
//   Pending: "bg-amber-100 text-amber-700",
//   "In Progress": "bg-blue-100 text-blue-700",
//   Resolved: "bg-emerald-100 text-emerald-700",
//   Rejected: "bg-red-100 text-red-700",
//   Closed: "bg-gray-200 text-gray-700",
// };
// const summaryTheme = {
//   orange: { bg: "bg-orange-50", icon: "bg-orange-500 text-white", bar: "bg-orange-400" },
//   purple: { bg: "bg-purple-50", icon: "bg-purple-500 text-white", bar: "bg-purple-400" },
//   green: { bg: "bg-emerald-50", icon: "bg-emerald-500 text-white", bar: "bg-emerald-400" },
//   blue: { bg: "bg-blue-50", icon: "bg-blue-500 text-white", bar: "bg-blue-400" },
// };

// const avatarFor = (name, image) =>
//   image || `${FALLBACK_AVATAR}${encodeURIComponent(name || "?")}`;

// const fmtWhen = (iso) => {
//   if (!iso) return "";
//   const d = new Date(iso);
//   const diff = (Date.now() - d.getTime()) / 1000;
//   if (diff < 60) return "just now";
//   if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
//   if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
//   if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
//   return d.toLocaleDateString();
// };

// const fmtDate = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB") : "—");

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// function TicketManagement() {
//   const [tickets, setTickets] = useState([]);
//   const [stats, setStats] = useState({
//     total: 0, pending: 0, in_progress: 0, resolved: 0, rejected: 0, closed: 0,
//   });
//   const [agents, setAgents] = useState([]);

//   const [priorityFilter, setPriorityFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [visibleCount, setVisibleCount] = useState(4);

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const [form, setForm] = useState({
//     subject: "", category: "IT Support", priority: "Medium",
//     description: "", employee_email: "",
//   });

//   // ---- Chat drawer ----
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

//   // ---- Load agents ----
//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await usersAPI.list();
//         const staff = (data || []).filter((u) =>
//           ["admin", "hr_admin", "super_admin"].includes(
//             String(u.role || "").toLowerCase()
//           )
//         );
//         setAgents(staff);
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.debug("[TicketManagement] agents load failed:", err?.message);
//       }
//     })();
//   }, []);

//   // ---- Load tickets ----
//   const loadTickets = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const params = { limit: 200 };
//       if (priorityFilter !== "All") params.priority = priorityFilter;
//       if (statusFilter !== "All") params.status = statusFilter;
//       if (search.trim()) params.search = search.trim();

//       const [listRes, statsRes] = await Promise.all([
//         ticketsAPI.list(params),
//         ticketsAPI.stats(),
//       ]);
//       setTickets(listRes.data?.items || []);
//       setStats(statsRes.data || stats);
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setLoading(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [priorityFilter, statusFilter, search]);

//   useEffect(() => { loadTickets(); }, [loadTickets]);

//   // ---- Poll messages while chat is open ----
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
//       POLL_MS
//     );
//     return () => clearInterval(id);
//   }, [chatTicket, loadMessages]);

//   useEffect(() => {
//     const el = chatScrollRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   const filteredTickets = useMemo(() => {
//     if (!search.trim()) return tickets;
//     const q = search.toLowerCase();
//     return tickets.filter(
//       (t) =>
//         t.subject?.toLowerCase().includes(q) ||
//         t.ticket_no?.toLowerCase().includes(q)
//     );
//   }, [tickets, search]);

//   const summary = [
//     { title: "New Tickets", count: stats.pending, icon: FaTicketAlt, color: "orange" },
//     { title: "Open Tickets", count: stats.in_progress, icon: FaFolderOpen, color: "purple" },
//     { title: "Solved Tickets", count: stats.resolved, icon: FaCheckDouble, color: "green" },
//     { title: "Pending Tickets", count: stats.pending, icon: FaClock, color: "blue" },
//   ];

//   const categories = [
//     "Internet Issue", "Computer", "Redistribute",
//     "Payment", "Complaint", "IT Support",
//   ];

//   const categoryCount = (c) => tickets.filter((t) => t.category === c).length;

//   const handleFormChange = (e) =>
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

//   const handleAddTicket = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError("");
//     try {
//       await ticketsAPI.create({
//         subject: form.subject.trim(),
//         description: form.description.trim(),
//         category: form.category,
//         priority: form.priority,
//         employee_email: form.employee_email.trim() || null,
//       });
//       setShowForm(false);
//       setForm({
//         subject: "", category: "IT Support", priority: "Medium",
//         description: "", employee_email: "",
//       });
//       await loadTickets();
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleStatusChange = async (ticket, newStatus) => {
//     try {
//       await ticketsAPI.update(ticket.id, { status: newStatus });
//       await loadTickets();
//     } catch (err) {
//       setError(errMsg(err));
//     }
//   };

//   const handleAssigneeChange = async (ticket, agentId) => {
//     try {
//       await ticketsAPI.update(ticket.id, {
//         assigned_to_id: agentId ? Number(agentId) : null,
//       });
//       await loadTickets();
//     } catch (err) {
//       setError(errMsg(err));
//     }
//   };

//   const handleSend = async () => {
//     const text = newMessage.trim();
//     if (!text || !chatTicket || sending) return;
//     setSending(true);
//     setError("");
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

//   const openChat = (ticket) => {
//     setChatTicket(ticket);
//     setMessages([]);
//     setNewMessage("");
//     setError("");
//   };

//   const closeChat = () => {
//     setChatTicket(null);
//     setMessages([]);
//     setNewMessage("");
//   };

//   const isMine = (m) => m.sender_id === currentUser?.id;

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       {/* Heading */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
//         <div>
//           <h1 className="text-[#e65f2b] text-sm lg:text-lg font-bold">Tickets</h1>
//           <p className="text-xs text-gray-500 mt-1">
//             Dashboard / Tickets / Ticket Management
//           </p>
//         </div>
//         <button
//           onClick={() => setShowForm(true)}
//           className="flex items-center gap-2 bg-[#e65f2b] hover:bg-[#d04f20] text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
//         >
//           <FaPlus size={14} /> Add Ticket
//         </button>
//       </div>

//       {error && (
//         <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {error}
//         </div>
//       )}

//       {/* Summary */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//         {summary.map((item) => {
//           const Icon = item.icon;
//           const theme = summaryTheme[item.color];
//           return (
//             <div
//               key={item.title}
//               className={`${theme.bg} rounded-lg p-4 shadow-sm flex items-center gap-4 relative overflow-hidden`}
//             >
//               <div className={`${theme.icon} rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0`}>
//                 <Icon size={22} />
//               </div>
//               <div className="flex-1">
//                 <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
//                   {item.title}
//                 </p>
//                 <h2 className="text-2xl font-bold text-gray-900">{item.count}</h2>
//               </div>
//               <div className="flex items-end gap-0.5 h-[60px] absolute right-2 bottom-2 opacity-40">
//                 {[20, 15, 25, 18, 30, 22].map((h, i) => (
//                   <span key={i} className={`${theme.bar} w-1.5 rounded-sm`} style={{ height: `${h}px` }} />
//                 ))}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Filters */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4">
//         <h2 className="text-lg font-bold text-[#e65f2b]">Ticket List</h2>
//         <div className="flex flex-wrap items-center gap-2">
//           <select
//             value={priorityFilter}
//             onChange={(e) => setPriorityFilter(e.target.value)}
//             className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//           >
//             <option value="All">All Priorities</option>
//             <option value="High">High</option>
//             <option value="Medium">Medium</option>
//             <option value="Low">Low</option>
//           </select>
//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//           >
//             <option value="All">All Statuses</option>
//             <option value="Pending">Pending</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Resolved">Resolved</option>
//             <option value="Rejected">Rejected</option>
//             <option value="Closed">Closed</option>
//           </select>
//           <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-white focus-within:border-[#e65f2b]">
//             <FaSearch size={13} className="text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search tickets..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="text-sm bg-transparent focus:outline-none w-[160px]"
//             />
//           </div>
//           <button
//             onClick={loadTickets}
//             className="flex items-center gap-1 text-sm text-[#e65f2b] hover:underline"
//           >
//             <FaSyncAlt size={12} /> Refresh
//           </button>
//         </div>
//       </div>

//       {/* Main grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//         <div className="lg:col-span-2">
//           {loading && (
//             <div className="bg-white rounded-lg shadow-sm p-8 text-center text-gray-500 text-sm">
//               Loading tickets…
//             </div>
//           )}
//           {!loading && filteredTickets.length === 0 && (
//             <div className="bg-white rounded-lg shadow-sm p-12 text-center text-gray-500 text-sm">
//               No tickets found.
//             </div>
//           )}

//           {!loading && filteredTickets.slice(0, visibleCount).map((ticket) => (
//             <div
//               key={ticket.id}
//               className={`bg-white rounded-lg shadow-sm mb-4 border-l-4 ${
//                 priorityBar[ticket.priority] || "border-l-gray-300"
//               } overflow-hidden hover:shadow-md transition`}
//             >
//               <div className="flex justify-between items-center px-4 pt-4">
//                 <span className="text-xs font-semibold text-[#e65f2b] uppercase tracking-wide">
//                   {ticket.category}
//                 </span>
//                 <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
//                   priorityColor[ticket.priority] || "bg-gray-100 text-gray-700 border-gray-200"
//                 }`}>
//                   {ticket.priority}
//                 </span>
//               </div>

//               <div className="px-4 pb-4 pt-2">
//                 <span className="text-[11px] font-mono text-gray-400">
//                   {ticket.ticket_no}
//                 </span>

//                 <div className="flex items-start justify-between gap-3 mt-1">
//                   <h3 className="text-base font-semibold text-gray-900 flex-1">
//                     {ticket.subject}
//                   </h3>
//                   <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
//                     statusColor[ticket.status] || "bg-gray-100 text-gray-700"
//                   }`}>
//                     {ticket.status}
//                   </span>
//                 </div>

//                 <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-2">
//                   {ticket.description}
//                 </p>

//                 <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
//                   <span className="flex items-center gap-1">
//                     <FaUser size={12} />
//                     {ticket.created_by_name || "Unknown"}
//                   </span>
//                   <span className="flex items-center gap-1">
//                     <FaCalendarAlt size={12} />
//                     {fmtDate(ticket.created_at)}
//                   </span>
//                   <span className="flex items-center gap-1">
//                     <FaComment size={12} />
//                     {ticket.message_count || 0} Messages
//                   </span>
//                   {ticket.unread_count > 0 && (
//                     <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
//                       {ticket.unread_count} new
//                     </span>
//                   )}
//                 </div>

//                 <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-gray-100">
//                   <button
//                     onClick={() => openChat(ticket)}
//                     className="flex items-center gap-1 text-xs font-semibold bg-[#e65f2b] hover:bg-[#d04f20] text-white px-3 py-1.5 rounded-md transition"
//                   >
//                     <FaComment size={11} /> Chat
//                   </button>

//                   <div className="flex items-center gap-1 text-xs">
//                     <FaUserCheck size={11} className="text-gray-400" />
//                     <select
//                       value={ticket.assigned_to_id || ""}
//                       onChange={(e) => handleAssigneeChange(ticket, e.target.value)}
//                       className="border border-gray-300 rounded-md px-2 py-1 text-xs bg-white focus:outline-none focus:border-[#e65f2b]"
//                     >
//                       <option value="">Unassigned</option>
//                       {agents.map((a) => (
//                         <option key={a.id} value={a.id}>
//                           {a.name || a.employee_id || `User ${a.id}`}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <select
//                     value={ticket.status}
//                     onChange={(e) => handleStatusChange(ticket, e.target.value)}
//                     className="border border-gray-300 rounded-md px-2 py-1 text-xs bg-white focus:outline-none focus:border-[#e65f2b] ml-auto"
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="In Progress">In Progress</option>
//                     <option value="Resolved">Resolved</option>
//                     <option value="Rejected">Rejected</option>
//                     <option value="Closed">Closed</option>
//                   </select>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {visibleCount < filteredTickets.length && (
//             <div className="flex justify-center mt-4">
//               <button
//                 onClick={() => setVisibleCount((c) => c + 4)}
//                 className="flex items-center gap-2 border border-[#e65f2b] text-[#e65f2b] hover:bg-[#e65f2b] hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition"
//               >
//                 <FaSyncAlt size={13} /> Load More
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Sidebar */}
//         <aside className="flex flex-col gap-4">
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <h2 className="text-sm font-bold text-[#e65f2b] mb-3 pb-2 border-b border-gray-100">
//               Ticket Categories
//             </h2>
//             {categories.map((c) => (
//               <div key={c} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-b-0 text-sm text-gray-700">
//                 <span>{c}</span>
//                 <strong className="text-gray-900 font-semibold">{categoryCount(c)}</strong>
//               </div>
//             ))}
//           </div>

//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <h2 className="text-sm font-bold text-[#e65f2b] mb-3 pb-2 border-b border-gray-100">
//               Team Agents
//             </h2>
//             {agents.length === 0 && (
//               <p className="text-xs text-gray-500 py-2">No agents available</p>
//             )}
//             {agents.map((a) => (
//               <div key={a.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-b-0 text-sm text-gray-700">
//                 <div className="w-8 h-8 rounded-full bg-[#e65f2b] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
//                   {(a.name || "?").charAt(0)}
//                 </div>
//                 <span className="flex-1 truncate">{a.name || a.employee_id}</span>
//                 <strong className="text-gray-900 font-semibold">
//                   {tickets.filter((t) => t.assigned_to_id === a.id).length}
//                 </strong>
//               </div>
//             ))}
//           </div>
//         </aside>
//       </div>

//       {/* ---- Chat drawer ---- */}
//       {chatTicket && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 z-40 flex justify-end">
//           <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col">
//             <div className="flex items-center gap-3 px-4 py-3 border-b bg-[#e65f2b] text-white">
//               <button onClick={closeChat} className="p-1">
//                 <FaArrowLeft size={16} />
//               </button>
//               <img
//                 src={avatarFor(chatTicket.created_by_name, chatTicket.created_by_image)}
//                 alt={chatTicket.created_by_name}
//                 className="w-9 h-9 rounded-full object-cover border-2 border-white"
//                 onError={(e) => {
//                   e.currentTarget.onerror = null;
//                   e.currentTarget.src = avatarFor(chatTicket.created_by_name);
//                 }}
//               />
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold truncate">
//                   {chatTicket.created_by_name || "Employee"}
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
//                   No messages yet. Start the conversation to resolve this ticket.
//                 </p>
//               )}
//               {messages.map((m) => {
//                 const mine = isMine(m);
//                 return (
//                   <div key={m.id} className={`flex gap-2 ${mine ? "flex-row-reverse" : "flex-row"}`}>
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
//                       <div className={`px-3 py-2 rounded-lg text-sm break-words ${
//                         mine ? "bg-[#e65f2b] text-white" : "bg-white border border-gray-200 text-gray-800"
//                       }`}>
//                         {m.content}
//                       </div>
//                       <span className="text-[10px] text-gray-400 mt-0.5">{fmtWhen(m.created_at)}</span>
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
//                 className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b] max-h-24"
//                 disabled={sending}
//               />
//               <button
//                 onClick={handleSend}
//                 disabled={sending || !newMessage.trim()}
//                 className="bg-[#e65f2b] hover:bg-[#d04f20] text-white p-2.5 rounded-lg disabled:opacity-50"
//               >
//                 <FaPaperPlane size={14} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ---- Add ticket modal ---- */}
//       {showForm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center px-6 py-4 border-b">
//               <h2 className="text-lg font-bold text-[#e65f2b]">Add New Ticket</h2>
//               <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-700">
//                 <FaTimes size={18} />
//               </button>
//             </div>

//             <form onSubmit={handleAddTicket} className="p-6 space-y-3">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
//                 <input
//                   name="subject"
//                   value={form.subject}
//                   onChange={handleFormChange}
//                   placeholder="Enter ticket subject"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Employee Email (optional)
//                 </label>
//                 <input
//                   type="email"
//                   name="employee_email"
//                   value={form.employee_email}
//                   onChange={handleFormChange}
//                   placeholder="On behalf of employee"
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//                 <select
//                   name="category"
//                   value={form.category}
//                   onChange={handleFormChange}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//                 >
//                   <option>IT Support</option>
//                   <option>Computer</option>
//                   <option>Payment</option>
//                   <option>Complaint</option>
//                   <option>Internet Issue</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
//                 <select
//                   name="priority"
//                   value={form.priority}
//                   onChange={handleFormChange}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#e65f2b]"
//                 >
//                   <option>High</option>
//                   <option>Medium</option>
//                   <option>Low</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//                 <textarea
//                   name="description"
//                   value={form.description}
//                   onChange={handleFormChange}
//                   placeholder="Describe the issue"
//                   rows="4"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#e65f2b] resize-none"
//                 />
//               </div>
//               <div className="flex justify-end gap-2 pt-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(false)}
//                   className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50"
//                   disabled={submitting}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="px-4 py-2 rounded-lg bg-[#e65f2b] hover:bg-[#d04f20] text-white text-sm font-semibold disabled:opacity-60"
//                 >
//                   {submitting ? "Creating…" : "Create Ticket"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default TicketManagement;







// src/admin/options/tickets/Tickets.jsx
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  FaTicketAlt, FaFolderOpen, FaCheckDouble, FaClock, FaComment,
  FaPlus, FaSearch, FaTimes, FaSyncAlt,
  FaPaperPlane, FaArrowLeft, FaUserCheck, FaCheck, FaExclamationCircle,
  FaInbox,
} from "react-icons/fa";
import { ticketsAPI, usersAPI } from "../../../services/api";

const POLL_MS = 4000;
const FALLBACK_AVATAR =
  "https://ui-avatars.com/api/?background=e65f2b&color=fff&name=";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const priorityPill = {
  High: "bg-rose-50 text-rose-700 ring-rose-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  Low: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};
const statusPill = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  "In Progress": "bg-blue-50 text-blue-700 ring-blue-200",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  Closed: "bg-slate-100 text-slate-600 ring-slate-200",
};
const statusDot = {
  Pending: "bg-amber-500",
  "In Progress": "bg-blue-500",
  Resolved: "bg-emerald-500",
  Rejected: "bg-rose-500",
  Closed: "bg-slate-400",
};
const SUMMARY_TINTS = {
  orange: "bg-[var(--primary-soft)] text-[var(--primary)]",
  purple: "bg-violet-50 text-violet-600",
  green: "bg-emerald-50 text-emerald-600",
  blue: "bg-blue-50 text-blue-600",
};

const avatarFor = (name, image) =>
  image || `${FALLBACK_AVATAR}${encodeURIComponent(name || "?")}`;

const fmtWhen = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return d.toLocaleDateString();
};

const fmtDate = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB") : "—");

const errMsg = (err) =>
  err?.response?.data?.detail ||
  err?.response?.data?.message ||
  err?.message ||
  "Something went wrong";

const Pill = ({ tone, children, dotClass, small }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full ring-1 font-semibold ${
      small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
    } ${tone}`}
  >
    {dotClass && <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />}
    {children}
  </span>
);

Pill.propTypes = {
  tone: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  dotClass: PropTypes.string,
  small: PropTypes.bool,
};

const fieldClass =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]";
const miniSelect =
  "h-8 rounded-md border border-slate-200 bg-white px-2 text-[11.5px] text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]";

function TicketManagement({ initialCategory = "All" }) {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    total: 0, pending: 0, in_progress: 0, resolved: 0, rejected: 0, closed: 0,
  });
  const [agents, setAgents] = useState([]);

  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    subject: "", category: "IT Support", priority: "Medium",
    description: "", employee_email: "",
  });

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

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2200);
  };

  /* ---------- Load agents ---------- */
  useEffect(() => {
    (async () => {
      try {
        const { data } = await usersAPI.list();
        const staff = (data || []).filter((u) =>
          ["admin", "hr_admin", "super_admin"].includes(
            String(u.role || "").toLowerCase()
          )
        );
        setAgents(staff);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.debug("[TicketManagement] agents load failed:", err?.message);
      }
    })();
  }, []);

  /* ---------- Load tickets ---------- */
  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = { limit: 200 };
      if (priorityFilter !== "All") params.priority = priorityFilter;
      if (statusFilter !== "All") params.status = statusFilter;
      if (categoryFilter !== "All") params.category = categoryFilter;
      if (search.trim()) params.search = search.trim();

      const [listRes, statsRes] = await Promise.all([
        ticketsAPI.list(params),
        ticketsAPI.stats(),
      ]);
      setTickets(listRes.data?.items || []);
      setStats(statsRes.data || stats);
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priorityFilter, statusFilter, categoryFilter, search]);

  useEffect(() => { loadTickets(); }, [loadTickets]);

  /* ---------- Chat polling ---------- */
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
      POLL_MS
    );
    return () => clearInterval(id);
  }, [chatTicket, loadMessages]);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (showForm) setShowForm(false);
      if (chatTicket) setChatTicket(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showForm, chatTicket]);

  const filteredTickets = useMemo(() => {
    if (!search.trim()) return tickets;
    const q = search.toLowerCase();
    return tickets.filter(
      (t) =>
        t.subject?.toLowerCase().includes(q) ||
        t.ticket_no?.toLowerCase().includes(q)
    );
  }, [tickets, search]);

  const selectedTicket = useMemo(
    () => tickets.find((t) => t.id === chatTicket?.id) || chatTicket,
    [tickets, chatTicket]
  );

  const summary = [
    { title: "New", count: stats.pending, Icon: FaTicketAlt, tint: "orange" },
    { title: "Open", count: stats.in_progress, Icon: FaFolderOpen, tint: "purple" },
    { title: "Solved", count: stats.resolved, Icon: FaCheckDouble, tint: "green" },
    { title: "Pending", count: stats.pending, Icon: FaClock, tint: "blue" },
  ];

  const categories = [
    "Internet Issue", "Computer", "Redistribute",
    "Payment", "Complaint", "IT Support",
  ];

  const categoryCount = (c) => tickets.filter((t) => t.category === c).length;

  const handleFormChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAddTicket = async (e) => {
    e?.preventDefault?.();
    setSubmitting(true);
    setError("");
    try {
      await ticketsAPI.create({
        subject: form.subject.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority,
        employee_email: form.employee_email.trim() || null,
      });
      setShowForm(false);
      setForm({
        subject: "", category: "IT Support", priority: "Medium",
        description: "", employee_email: "",
      });
      await loadTickets();
      showToast("Ticket created successfully");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (ticket, newStatus) => {
    try {
      await ticketsAPI.update(ticket.id, { status: newStatus });
      await loadTickets();
      showToast(`Status set to ${newStatus}`);
    } catch (err) {
      setError(errMsg(err));
    }
  };

  const handleAssigneeChange = async (ticket, agentId) => {
    try {
      await ticketsAPI.update(ticket.id, {
        assigned_to_id: agentId ? Number(agentId) : null,
      });
      await loadTickets();
      showToast(agentId ? "Assignee updated" : "Ticket unassigned");
    } catch (err) {
      setError(errMsg(err));
    }
  };

  const handleSend = async () => {
    const text = newMessage.trim();
    if (!text || !chatTicket || sending) return;
    setSending(true);
    setError("");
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

  const openTicket = (ticket) => {
    if (chatTicket?.id === ticket.id) return;
    setChatTicket(ticket);
    setMessages([]);
    setNewMessage("");
    setError("");
  };

  const closeTicket = () => {
    setChatTicket(null);
    setMessages([]);
    setNewMessage("");
  };

  const isMine = (m) => m.sender_id === currentUser?.id;

  /* =================== RENDER =================== */
  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Dashboard · Ticket Management
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            Tickets
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-full px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:brightness-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
          style={{ background: T.gradient, boxShadow: `0 8px 20px -10px ${T.primaryRing}` }}
        >
          <FaPlus size={12} />
          Add Ticket
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-700">
          <FaExclamationCircle className="mt-0.5 shrink-0 text-sm" />
          <p className="flex-1">{error}</p>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss"
            className="shrink-0 rounded-md p-0.5 hover:bg-rose-100"
          >
            <FaTimes size={11} />
          </button>
        </div>
      )}

      {/* Stats strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {summary.map(({ title, count, Icon, tint }) => (
          <div
            key={title}
            className="rounded-2xl bg-white p-3.5 ring-1 ring-slate-200/70"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  {title}
                </p>
                <p className="mt-1 text-[22px] font-bold tracking-tight text-slate-900">
                  {count}
                </p>
              </div>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${SUMMARY_TINTS[tint]}`}
              >
                <Icon size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Split view */}
      <div className="grid gap-4 md:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        {/* ---------------- LEFT: list panel ---------------- */}
        <div
          className={`${
            chatTicket ? "hidden md:flex" : "flex"
          } h-[calc(100vh-280px)] min-h-[520px] max-h-[720px] flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70`}
        >
          {/* Filter header */}
          <div className="space-y-2 border-b border-slate-100 p-3">
            <div className="relative">
              <FaSearch
                size={11}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search tickets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-[12px] text-slate-700 outline-none transition focus:border-[var(--primary)] focus:bg-white focus:ring-2 focus:ring-[var(--primary-ring)]"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className={`${miniSelect} flex-1`}
              >
                <option value="All">Priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`${miniSelect} flex-1`}
              >
                <option value="All">Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
                <option value="Closed">Closed</option>
              </select>
              <button
                type="button"
                onClick={loadTickets}
                title="Refresh"
                aria-label="Refresh"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
              >
                <FaSyncAlt size={10} />
              </button>
            </div>
          </div>

          {/* List body */}
          <div className="flex-1 overflow-y-auto">
            {loading && (
              <div className="flex flex-col items-center justify-center py-16">
                <span
                  className="h-7 w-7 animate-spin rounded-full border-2 border-slate-200"
                  style={{ borderTopColor: T.primary }}
                  aria-hidden="true"
                />
                <p className="mt-3 text-[11px] text-slate-500">Loading…</p>
              </div>
            )}

            {!loading && filteredTickets.length === 0 && (
              <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
                <div
                  className="mb-2 flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <FaInbox size={16} />
                </div>
                <p className="text-[12.5px] font-semibold text-slate-800">
                  No tickets
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Try different filters.
                </p>
              </div>
            )}

            {!loading &&
              filteredTickets.map((ticket) => {
                const selected = chatTicket?.id === ticket.id;
                return (
                  <button
                    key={ticket.id}
                    type="button"
                    onClick={() => openTicket(ticket)}
                    className={`relative flex w-full items-start gap-2.5 border-b border-slate-100 px-3 py-3 text-left transition ${
                      selected
                        ? "bg-[var(--primary-soft)]"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[3px]"
                        style={{ background: T.gradient }}
                      />
                    )}
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        statusDot[ticket.status] || "bg-slate-400"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-slate-400">
                          {ticket.ticket_no}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {fmtWhen(ticket.updated_at || ticket.created_at)}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[13px] font-semibold text-slate-900">
                        {ticket.subject}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">
                        {ticket.created_by_name || "Unknown"} · {ticket.category}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <Pill small tone={statusPill[ticket.status] || "bg-slate-100 text-slate-600 ring-slate-200"}>
                          {ticket.status}
                        </Pill>
                        <Pill small tone={priorityPill[ticket.priority] || "bg-slate-100 text-slate-600 ring-slate-200"}>
                          {ticket.priority}
                        </Pill>
                        {ticket.unread_count > 0 && (
                          <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[9px] font-bold text-white">
                            {ticket.unread_count} new
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
          </div>
        </div>

        {/* ---------------- RIGHT: detail panel ---------------- */}
        <div
          className={`${
            chatTicket ? "flex" : "hidden md:flex"
          } h-[calc(100vh-280px)] min-h-[520px] max-h-[720px] flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70`}
        >
          {!selectedTicket ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
              <div
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <FaComment size={26} />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Select a ticket
              </h3>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Choose a ticket from the list to view details and chat with the
                requester.
              </p>
            </div>
          ) : (
            <div className="flex h-full flex-col">
              {/* Detail header */}
              <div className="border-b border-slate-100 p-4">
                <button
                  type="button"
                  onClick={closeTicket}
                  className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 hover:text-slate-700 md:hidden"
                >
                  <FaArrowLeft size={10} /> Back to list
                </button>

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] text-slate-400">
                        {selectedTicket.ticket_no}
                      </span>
                      <Pill small tone={priorityPill[selectedTicket.priority] || "bg-slate-100 text-slate-600 ring-slate-200"}>
                        {selectedTicket.priority}
                      </Pill>
                      <Pill
                        small
                        tone={statusPill[selectedTicket.status] || "bg-slate-100 text-slate-600 ring-slate-200"}
                        dotClass={statusDot[selectedTicket.status]}
                      >
                        {selectedTicket.status}
                      </Pill>
                    </div>
                    <h2 className="mt-1.5 truncate text-base font-bold text-slate-900 sm:text-lg">
                      {selectedTicket.subject}
                    </h2>
                    <p className="mt-0.5 truncate text-[12px] text-slate-500">
                      {selectedTicket.created_by_name || "Unknown"} ·{" "}
                      {fmtDate(selectedTicket.created_at)} ·{" "}
                      {selectedTicket.category}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeTicket}
                    aria-label="Close"
                    className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 md:flex"
                  >
                    <FaTimes size={13} />
                  </button>
                </div>

                {/* Assignee + status */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <FaUserCheck size={10} className="text-slate-400" />
                    <select
                      value={selectedTicket.assigned_to_id || ""}
                      onChange={(e) =>
                        handleAssigneeChange(selectedTicket, e.target.value)
                      }
                      className={miniSelect}
                    >
                      <option value="">Unassigned</option>
                      {agents.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name || a.employee_id || `User ${a.id}`}
                        </option>
                      ))}
                    </select>
                  </div>
                  <select
                    value={selectedTicket.status}
                    onChange={(e) =>
                      handleStatusChange(selectedTicket, e.target.value)
                    }
                    className={miniSelect}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="border-b border-slate-100 bg-slate-50/60 px-4 py-3">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Description
                </p>
                <p className="text-[13px] leading-relaxed text-slate-700">
                  {selectedTicket.description || "No description provided."}
                </p>
              </div>

              {/* Chat messages */}
              <div
                ref={chatScrollRef}
                className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4"
              >
                {chatLoading && (
                  <p className="py-2 text-center text-xs text-slate-500">
                    Loading…
                  </p>
                )}
                {!chatLoading && messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div
                      className="mb-2 flex h-10 w-10 items-center justify-center rounded-full"
                      style={{ backgroundColor: T.primarySoft, color: T.primary }}
                    >
                      <FaComment size={14} />
                    </div>
                    <p className="text-[12.5px] font-semibold text-slate-800">
                      No messages yet
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Start the conversation below.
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
                        src={avatarFor(m.sender_name, m.sender_image)}
                        alt={m.sender_name}
                        className="mt-1 h-7 w-7 shrink-0 rounded-full object-cover"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = avatarFor(m.sender_name);
                        }}
                      />
                      <div
                        className={`flex max-w-[75%] flex-col ${
                          mine ? "items-end" : "items-start"
                        }`}
                      >
                        <span className="mb-0.5 text-[10px] font-medium text-slate-500">
                          {m.sender_name}
                        </span>
                        <div
                          className={`break-words rounded-2xl px-3 py-2 text-[13px] ${
                            mine
                              ? "rounded-tr-sm text-white"
                              : "rounded-tl-sm border border-slate-200 bg-white text-slate-800"
                          }`}
                          style={mine ? { background: T.gradient } : undefined}
                        >
                          {m.content}
                        </div>
                        <span className="mt-0.5 text-[10px] text-slate-400">
                          {fmtWhen(m.created_at)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Composer */}
              <div className="flex items-end gap-2 border-t border-slate-100 bg-white p-3">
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
                  className="max-h-24 flex-1 resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  disabled={sending}
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={sending || !newMessage.trim()}
                  className="rounded-lg p-2.5 text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ background: T.gradient }}
                  aria-label="Send"
                >
                  <FaPaperPlane size={13} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Categories + Agents below */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70">
          <h2 className="mb-3 border-b border-slate-100 pb-2 text-[13.5px] font-bold text-slate-900">
            Ticket Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setCategoryFilter(categoryFilter === c ? "All" : c)}
                aria-pressed={categoryFilter === c}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium ${
                  categoryFilter === c
                    ? "border-blue-300 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {c}
                <span
                  className="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  {categoryCount(c)}
              </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70">
          <h2 className="mb-3 border-b border-slate-100 pb-2 text-[13.5px] font-bold text-slate-900">
            Team Agents
          </h2>
          {agents.length === 0 ? (
            <p className="py-2 text-xs text-slate-500">No agents available</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {agents.map((a) => (
                <span
                  key={a.id}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-2.5 text-[11.5px] font-medium text-slate-700"
                >
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold uppercase text-white"
                    style={{ background: T.gradient }}
                  >
                    {(a.name || "?").charAt(0)}
                  </span>
                  <span className="max-w-[120px] truncate">
                    {a.name || a.employee_id}
                  </span>
                  <span
                    className="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                    style={{ backgroundColor: T.primarySoft, color: T.primary }}
                  >
                    {tickets.filter((t) => t.assigned_to_id === a.id).length}
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add ticket modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-ticket-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowForm(false);
          }}
        >
          <div className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2
                  id="add-ticket-title"
                  className="text-base font-bold text-slate-900"
                >
                  Add New Ticket
                </h2>
                <p className="text-xs text-slate-500">
                  Report an issue on behalf of an employee.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <FaTimes size={13} />
              </button>
            </div>

            <form
              onSubmit={handleAddTicket}
              className="flex-1 space-y-3 overflow-y-auto p-5"
            >
              <div>
                <label
                  className="mb-1.5 block text-xs font-semibold text-slate-600"
                  htmlFor="subject"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleFormChange}
                  placeholder="Enter ticket subject"
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label
                  className="mb-1.5 block text-xs font-semibold text-slate-600"
                  htmlFor="employee_email"
                >
                  Employee email{" "}
                  <span className="text-slate-400">(optional)</span>
                </label>
                <input
                  id="employee_email"
                  type="email"
                  name="employee_email"
                  value={form.employee_email}
                  onChange={handleFormChange}
                  placeholder="On behalf of employee"
                  className={fieldClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                    htmlFor="category"
                  >
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                    className={fieldClass}
                  >
                    <option>IT Support</option>
                    <option>Computer</option>
                    <option>Payment</option>
                    <option>Complaint</option>
                    <option>Internet Issue</option>
                  </select>
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                    htmlFor="priority"
                  >
                    Priority
                  </label>
                  <select
                    id="priority"
                    name="priority"
                    value={form.priority}
                    onChange={handleFormChange}
                    className={fieldClass}
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="mb-1.5 block text-xs font-semibold text-slate-600"
                  htmlFor="description"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  placeholder="Describe the issue"
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                />
              </div>
            </form>

            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                disabled={submitting}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddTicket}
                disabled={submitting}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                style={{ background: T.gradient }}
              >
                {submitting ? "Creating…" : "Create Ticket"}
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
            <FaTimes className="text-xs" />
          ) : (
            <FaCheck className="text-xs" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}

TicketManagement.propTypes = {
  initialCategory: PropTypes.string,
};

export default TicketManagement;