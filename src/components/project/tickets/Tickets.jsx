// import React, { useState } from "react";
// import { FiEdit, FiTrash2 } from "react-icons/fi";

// import { FaTrashAlt } from "react-icons/fa";

// const Tickets = () => {
//   const [tickets, setTickets] = useState([
//     {
//       id: 231,
//       assignBy: "Airi Satou",
//       assignTo: "Angelica Ramos",
//       email: "airi@example.com",
//       subject: "New Code Update",
//       status: "PENDING",
//       date: "24-07-24",
//     },
//     {
//       id: 232,
//       assignBy: "John Doe",
//       assignTo: "Jane Smith",
//       email: "john.doe@example.com",
//       subject: "Bug Fix",
//       status: "RESOLVED",
//       date: "25-07-24",
//     },
//     {
//       id: 233,
//       assignBy: "Alice Johnson",
//       assignTo: "Bob Brown",
//       email: "alice.johnson@example.com",
//       subject: "Feature Request",
//       status: "PENDING",
//       date: "26-07-24",
//     },
//     {
//       id: 234,
//       assignBy: "Emily Davis",
//       assignTo: "Michael Scott",
//       email: "emily.davis@example.com",
//       subject: "UI Improvement",
//       status: "PENDING",
//       date: "27-07-24",
//     },
//     {
//       id: 235,
//       assignBy: "James Brown",
//       assignTo: "Linda Harris",
//       email: "james.brown@example.com",
//       subject: "Security Patch",
//       status: "RESOLVED",
//       date: "28-07-24",
//     },
//     {
//       id: 236,
//       assignBy: "Laura Green",
//       assignTo: "Chris Evans",
//       email: "laura.green@example.com",
//       subject: "Database Update",
//       status: "PENDING",
//       date: "29-07-24",
//     },
//     {
//       id: 237,
//       assignBy: "Daniel Lee",
//       assignTo: "Nancy Drew",
//       email: "daniel.lee@example.com",
//       subject: "Code Review",
//       status: "RESOLVED",
//       date: "30-07-24",
//     },
//     {
//       id: 238,
//       assignBy: "Sophia Wilson",
//       assignTo: "Tom Hardy",
//       email: "sophia.wilson@example.com",
//       subject: "API Integration",
//       status: "PENDING",
//       date: "31-07-24",
//     },
//     {
//       id: 239,
//       assignBy: "Mia Johnson",
//       assignTo: "Paul Allen",
//       email: "mia.johnson@example.com",
//       subject: "Performance Tuning",
//       status: "RESOLVED",
//       date: "01-08-24",
//     },
//   ]);

//   const handleEdit = (id) => {
//     // Replace with your actual edit logic
//     alert(`Edit ticket with ID: ${id}`);
//   };

//   const handleDelete = (id) => {
//     // Confirm before deleting
//     if (
//       window.confirm(`Are you sure you want to delete ticket with ID: ${id}?`)
//     ) {
//       // Replace with your actual delete logic
//       setTickets(tickets.filter((ticket) => ticket.id !== id));
//       alert(`Deleted ticket with ID: ${id}`);
//     }
//   };

//   // Sample card data for visualization
//   const cardsData = [
//     { count: 2078, label: "Total Tickets", color: "#FF1F23" },
//     { count: 1278, label: "Resolved", color: "#FFC252" },
//     { count: 521, label: "Pending", color: "#9038FC" },
//     { count: 978, label: "Responded", color: "#00AAFF" },
//   ];

//   return (
//     <>
//       <div className="flex-1 p-4 mx-4 mt-4">
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 justify-around items-center mb-6">
//           {cardsData.map((card, index) => (
//             <div
//               key={index}
//               className={`w-full h-[140px] text-white rounded-lg flex flex-col justify-center items-center shadow-lg relative ${
//                 card.color.startsWith("#") ? "" : card.color
//               }`}
//               style={
//                 card.color.startsWith("#")
//                   ? { backgroundColor: card.color }
//                   : {}
//               }
//             >
//               <span className="text-2xl md:text-3xl font-bold">
//                 {card.count}
//               </span>
//               <span className="text-lg md:text-xl">{card.label}</span>
//               <div className="absolute bottom-0 right-0 bg-white opacity-20 rounded-full w-16 h-16 md:w-20 md:h-20 transform translate-x-1/4 translate-y-1/4"></div>
//             </div>
//           ))}
//         </div>

//         <div className="  overflow-x-scroll scrollbar-thin scrollbar-track-white scrollbar-thumb-[#0098f1] pt-4 mx-1">
//           <table className="min-w-full w-screen overflow-x-scroll text-nowrap">
//             <thead>
//               <tr className="bg-[#0098F1] text-white ">
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   ID
//                 </th>
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   Assign By
//                 </th>
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   Assign To
//                 </th>
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   E-mail ID
//                 </th>
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   Subject
//                 </th>
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   Status
//                 </th>
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   Date
//                 </th>
//                 <th className="py-2 md:py-4 px-2 md:px-4 text-xs md:text-sm">
//                   Action
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {tickets.map((ticket) => (
//                 <tr key={ticket.id} className="border-b text-center  ">
//                   <td className=" text-xs md:text-sm ">{ticket.id}</td>
//                   <td className=" text-xs md:text-sm ">{ticket.assignBy}</td>
//                   <td className=" text-xs md:text-sm ">{ticket.assignTo}</td>
//                   <td className=" text-xs md:text-sm ">{ticket.email}</td>
//                   <td className=" text-xs md:text-sm ">{ticket.subject}</td>
//                   <td>
//                     <p
//                       className={` text-center text-xs md:text-sm py-1  ${
//                         ticket.status === "PENDING"
//                           ? "text-white   bg-[#2A8F4C]"
//                           : "text-white bg-yellow-500 "
//                       } rounded-lg`}
//                     >
//                       {ticket.status}
//                     </p>
//                   </td>
//                   <td className=" text-xs md:text-sm">{ticket.date}</td>
//                   <td className=" text-xs md:text-sm flex items-center space-x-2 justify-center">
//                     <button
//                       className="text-blue-500 flex py-1 items-center"
//                       onClick={() => handleEdit(ticket.id)}
//                     >
//                       <FiEdit className="mr-1 bg-[#2A8F4C] text-white rounded-md size-6 p-1" />
//                     </button>
//                     <button
//                       className="flex items-center justify-center"
//                       onClick={() => handleDelete(ticket.id)}
//                     >
//                       <FiTrash2 className="mr-1 bg-[#FF3636] text-white flex items-center size-6 p-1 rounded-md" />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Tickets;


// src/hr/options/tickets/Tickets.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FaPlusCircle,
  FaTimes,
  FaComment,
  FaPaperPlane,
  FaArrowLeft,
  FaSyncAlt,
  FaTicketAlt,
  FaClock,
  FaCheckDouble,
  FaSpinner,
  FaUserCheck,
} from "react-icons/fa";
import { ticketsAPI, usersAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

const POLL_MS = 15000;

// Priority — semantic light pills (unchanged meaning)
const priorityColor = {
  High: "bg-rose-50 text-rose-700 border-rose-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Low: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

// Status — semantic light pills (was: saturated bg + white text)
const statusColor = {
  Pending:       "bg-amber-50 text-amber-700 border-amber-200",
  "In Progress": "bg-blue-50 text-blue-700 border-blue-200",
  Resolved:      "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected:      "bg-rose-50 text-rose-700 border-rose-200",
  Closed:        "bg-slate-100 text-slate-600 border-slate-200",
};

const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString("en-GB") : "—";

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
  employee_email: "",
};

const CATEGORIES = ["IT Support", "Computer", "Payment", "Complaint", "Internet Issue"];
const PRIORITIES = ["Low", "Medium", "High"];

const Tickets = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarFor = (name, image) => {
    if (image) return image;
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "?")}`;
  };

  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    total: 0, pending: 0, in_progress: 0, resolved: 0, rejected: 0, closed: 0,
  });
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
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

  // ---------- Load agents ----------
  useEffect(() => {
    (async () => {
      try {
        const { data } = await usersAPI.list();
        const staff = (data || []).filter((u) =>
          ["admin", "hr_admin", "super_admin"].includes(String(u.role || "").toLowerCase())
        );
        setAgents(staff);
      } catch (err) {
        console.debug("[HR Tickets] agents load failed:", err?.message);
      }
    })();
  }, []);

  // ---------- Load tickets ----------
  const loadTickets = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError("");
    try {
      const params = { limit: 300 };
      if (statusFilter !== "All") params.status = statusFilter;
      if (priorityFilter !== "All") params.priority = priorityFilter;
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
  }, [statusFilter, priorityFilter, search]);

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

  // ---------- Update ----------
  const handleStatusChange = async (ticket, newStatus) => {
    try {
      await ticketsAPI.update(ticket.id, { status: newStatus });
      await loadTickets({ silent: true });
    } catch (err) {
      setError(errMsg(err));
    }
  };

  const handleAssigneeChange = async (ticket, agentId) => {
    try {
      await ticketsAPI.update(ticket.id, {
        assigned_to_id: agentId ? Number(agentId) : null,
      });
      await loadTickets({ silent: true });
    } catch (err) {
      setError(errMsg(err));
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
        employee_email: form.employee_email.trim() || null,
      });
      closeModal();
      await loadTickets();
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSubmitting(false);
    }
  };

  const isMine = (m) => m.sender_id === currentUser?.id;

  // Stat cards — semantic colors matching status badges
  const statCards = [
    { label: "Total Tickets", value: stats.total, bg: "bg-primary", icon: FaTicketAlt },
    { label: "Pending", value: stats.pending, bg: "bg-amber-500", icon: FaClock },
    { label: "In Progress", value: stats.in_progress, bg: "bg-blue-500", icon: FaSpinner },
    { label: "Resolved", value: stats.resolved + stats.closed, bg: "bg-emerald-500", icon: FaCheckDouble },
  ];

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto pb-20">

      {/* ─── Page Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Tickets
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Support Tickets</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Assign tickets to admins and monitor resolution.
          </p>
        </div>
        <button
          onClick={openModal}
          className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-bold px-4 py-2.5 rounded-lg transition-colors shadow-sm shadow-primary-sm whitespace-nowrap"
        >
          <FaPlusCircle size={14} /> Add Ticket
        </button>
      </div>

      {error && (
        <div className="mb-4 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-2.5">
          {error}
        </div>
      )}

      {/* ─── Stat Cards ─── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {statCards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className={`${c.bg} text-white rounded-2xl p-4 flex flex-col justify-center items-center shadow-sm`}
            >
              <Icon size={22} />
              <span className="text-2xl font-bold mt-1">{c.value}</span>
              <span className="text-xs opacity-90">{c.label}</span>
            </div>
          );
        })}
      </div>

      {/* ─── Filters ─── */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 px-3 border border-slate-200 rounded-lg text-sm bg-white text-slate-700 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all cursor-pointer"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Rejected">Rejected</option>
          <option value="Closed">Closed</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="h-10 px-3 border border-slate-200 rounded-lg text-sm bg-white text-slate-700 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all cursor-pointer"
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <input
          type="text"
          placeholder="Search subject or ticket #..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 px-3 border border-slate-200 rounded-lg text-sm bg-white text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all w-[240px]"
        />
        <button
          onClick={() => loadTickets()}
          className="flex items-center gap-1.5 h-10 px-3 text-sm font-semibold text-primary hover:bg-primary-soft rounded-lg transition-colors"
        >
          <FaSyncAlt size={12} /> Refresh
        </button>
      </div>

      {/* ─── Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-3"></div>
            <p className="text-sm font-medium">Loading tickets...</p>
          </div>
        )}

        {!loading && tickets.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
              <FaTicketAlt size={28} className="text-slate-300" />
            </div>
            <p className="text-sm text-slate-500">No tickets found.</p>
          </div>
        )}

        {!loading && tickets.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {[
                    "S.No", "Ticket #", "Created By", "Subject", "Category",
                    "Priority", "Status", "Assigned To", "Date", "Messages", "Chat",
                  ].map((h) => (
                    <th
                      key={h}
                      className="py-4 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tickets.map((t, index) => (
                  <tr key={t.id} className="text-center hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 text-slate-500 font-medium">{index + 1}</td>
                    <td className="py-3 px-4 font-mono text-xs font-bold text-slate-700">
                      {t.ticket_no}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <img
                          src={avatarFor(t.created_by_name, t.created_by_image)}
                          alt={t.created_by_name}
                          className="w-7 h-7 rounded-full object-cover border border-slate-200"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = avatarFor(t.created_by_name);
                          }}
                        />
                        <div className="text-left">
                          <p className="text-xs font-bold text-slate-800">{t.created_by_name || "—"}</p>
                          <p className="text-[10px] text-slate-500">{t.created_by_email || ""}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-left text-slate-700 max-w-[220px] truncate font-medium">
                      {t.subject}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">{t.category}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${priorityColor[t.priority] || "bg-slate-100 text-slate-600 border-slate-200"}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={t.status}
                        onChange={(e) => handleStatusChange(t, e.target.value)}
                        className={`text-[11px] font-bold uppercase tracking-wider rounded-md px-2.5 py-1 border cursor-pointer outline-none focus:ring-2 focus:ring-primary-ring transition-all ${statusColor[t.status] || "bg-slate-100 text-slate-600 border-slate-200"}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <FaUserCheck size={11} className="text-slate-400" />
                        <select
                          value={t.assigned_to_id || ""}
                          onChange={(e) => handleAssigneeChange(t, e.target.value)}
                          className="text-xs border border-slate-200 rounded-md px-2 py-1 bg-white text-slate-700 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all max-w-[140px] cursor-pointer"
                        >
                          <option value="">Unassigned</option>
                          {agents.map((a) => (
                            <option key={a.id} value={a.id}>
                              {a.name || a.employee_id || `User ${a.id}`}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {fmtDate(t.created_at)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-xs">
                        <span className="font-semibold text-slate-700">{t.message_count || 0}</span>
                        {t.unread_count > 0 && (
                          <span className="bg-rose-500 text-white text-[10px] rounded-full px-1.5 font-bold">
                            {t.unread_count}
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => openChat(t)}
                        className="inline-flex items-center gap-1 bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-md shadow-sm shadow-primary-sm transition-colors"
                      >
                        <FaComment size={10} /> Chat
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
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <FaPlusCircle className="text-primary" /> Add New Ticket
              </h2>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
              >
                <FaTimes size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Brief summary of the issue"
                  required
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Employee Email{" "}
                  <span className="text-slate-400 font-normal">(optional — on behalf of)</span>
                </label>
                <input
                  type="email"
                  name="employee_email"
                  value={form.employee_email}
                  onChange={handleChange}
                  placeholder="employee@company.com"
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all cursor-pointer"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all cursor-pointer"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  required
                  placeholder="Describe the issue in detail"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-bold shadow-sm shadow-primary-sm transition-all disabled:opacity-60"
                >
                  {submitting ? "Creating..." : "Create Ticket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── Chat Drawer ─── */}
      {chatTicket && (
        <div className="fixed inset-0 z-40 flex justify-end bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

            {/* Drawer Header — theme background */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 bg-primary text-primary-foreground">
              <button onClick={closeChat} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                <FaArrowLeft size={16} />
              </button>
              <img
                src={avatarFor(chatTicket.created_by_name, chatTicket.created_by_image)}
                alt={chatTicket.created_by_name}
                className="w-9 h-9 rounded-full object-cover border-2 border-white/40"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = avatarFor(chatTicket.created_by_name);
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">
                  {chatTicket.created_by_name || "Employee"}
                </p>
                <p className="text-[11px] opacity-80 truncate">
                  {chatTicket.ticket_no} · {chatTicket.subject}
                </p>
              </div>
              <button onClick={closeChat} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                <FaTimes size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto px-3 py-4 bg-slate-50 space-y-2"
            >
              {chatLoading && (
                <p className="text-center text-xs text-slate-500 py-2">Loading…</p>
              )}
              {!chatLoading && messages.length === 0 && (
                <p className="text-center text-xs text-slate-500 py-8">
                  No messages yet. Reply to start resolving this ticket.
                </p>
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
                      className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-1 border border-slate-200"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = avatarFor(m.sender_name);
                      }}
                    />
                    <div className={`flex flex-col max-w-[75%] ${mine ? "items-end" : "items-start"}`}>
                      <span className="text-[10px] font-semibold text-slate-500 mb-0.5 px-1">
                        {m.sender_name}
                      </span>
                      <div
                        className={`px-3 py-2 rounded-2xl text-sm break-words shadow-sm ${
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
            <div className="border-t border-slate-200 p-3 flex items-end gap-2 bg-white">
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
                placeholder={sending ? "Sending..." : "Type a message..."}
                className="flex-1 resize-none bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all max-h-24"
                disabled={sending}
              />
              <button
                onClick={handleSend}
                disabled={sending || !newMessage.trim()}
                className="bg-primary hover:bg-primary-hover text-primary-foreground p-2.5 rounded-lg disabled:opacity-50 transition-colors shadow-sm shadow-primary-sm"
              >
                <FaPaperPlane size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tickets;