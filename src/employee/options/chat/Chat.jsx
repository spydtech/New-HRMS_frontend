// import React, { useEffect, useState, useRef } from "react";
// import { IoSearchSharp } from "react-icons/io5";
// import { LuCamera } from "react-icons/lu";
// import { BiVideo } from "react-icons/bi";
// import { FiSettings } from "react-icons/fi";
// import { IoMdHelpCircleOutline } from "react-icons/io";
// import { RiAddCircleLine } from "react-icons/ri";

// const chatPersons = [
//   {
//     id: 1,
//     name: "Alice",
//     photo: "https://ui-avatars.com/api/?name=Alice&background=2A546D&color=fff",
//     online: true,
//   },
//   { 
//     id: 2, 
//     name: "Bob", 
//     photo: "https://ui-avatars.com/api/?name=Bob&background=2A546D&color=fff", 
//     online: false 
//   },
//   {
//     id: 3,
//     name: "Charlie",
//     photo: "https://ui-avatars.com/api/?name=Charlie&background=2A546D&color=fff",
//     online: true,
//   },
//   {
//     id: 4,
//     name: "David",
//     photo: "https://ui-avatars.com/api/?name=David&background=2A546D&color=fff",
//     online: false,
//   },
//   { 
//     id: 5, 
//     name: "Eve", 
//     photo: "https://ui-avatars.com/api/?name=Eve&background=2A546D&color=fff", 
//     online: true 
//   },
// ];

// const Chat = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filteredChatPersons, setFilteredChatPersons] = useState(chatPersons);
//   const [selectedPerson, setSelectedPerson] = useState(chatPersons[0]);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const fileInputRef = useRef(null);

//   useEffect(() => {
//     const results = chatPersons.filter((person) =>
//       person.name.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFilteredChatPersons(results);
//   }, [searchTerm]);

//   const handlePersonClick = (person) => {
//     setSelectedPerson(person);
//     setMessages([]);
//     setNewMessage("");
//   };

//   const handleSendMessage = (e) => {
//     if (e.key === "Enter" && newMessage.trim()) {
//       const newMsg = { text: newMessage, sender: "me" };
//       setMessages([...messages, newMsg]);
//       setNewMessage("");
//     }
//   };

//   const handleAddFile = () => {
//     if (fileInputRef.current) {
//       fileInputRef.current.click();
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const newMsg = { file, sender: "me" };
//       setMessages([...messages, newMsg]);
//       e.target.value = null;
//     }
//   };

//   return (
//     <div className="mx-8 min-h-screen text-lg font-normal">
//       <h2 className="text-xl font-bold mb-2">Employee</h2>
//       <h3 className="text-lg font-semibold mb-8">Dashboard/Chat</h3>
      
//       <div className="flex w-full gap-1 border rounded-lg overflow-hidden shadow-sm">
//         {/* Sidebar */}
//         <div className="flex border-r-2 flex-col bg-white overflow-y-auto h-[500px] w-[300px] p-3">
//           <div className="flex flex-row justify-center items-center">
//             <IoSearchSharp className="bg-[#E65F2B] rounded-l text-white w-[47px] h-full p-3" />
//             <input
//               className="rounded-r w-5/6 h-full p-3 border border-[#E65F2B] bg-opacity-20 focus:outline-none"
//               type="text"
//               placeholder="search here...."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <div className="mt-4">
//             {filteredChatPersons.map((person) => (
//               <button
//                 key={person.id} // 👈 Moved key to the button wrapper
//                 onClick={() => handlePersonClick(person)}
//                 className="w-full text-left"
//               >
//                 <div className="cursor-pointer flex items-center py-2 border-b hover:bg-gray-50 transition">
//                   <img
//                     src={person.photo}
//                     alt={person.name}
//                     className="w-10 h-10 rounded-full mr-3"
//                   />
//                   <div className="flex flex-col items-start">
//                     <span className="font-medium text-[#2A546D]">{person.name}</span>
//                     <span className="flex justify-start items-center gap-1 text-sm">
//                       <span
//                         className={`ml-1 w-2 h-2 rounded-full ${
//                           person.online ? "bg-[#1D7616]" : "bg-[#FF9900]"
//                         }`}
//                       ></span>
//                       <span className="text-gray-500">{person.online ? "online" : "offline"}</span>
//                     </span>
//                   </div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Main Chat Area */}
//         <div className="flex flex-col w-full gap-1">
//           <div className="bg-white flex justify-between items-center h-[60px] border-b-2">
//             <div className="flex items-center p-2 py-1">
//               <img
//                 src={selectedPerson.photo}
//                 alt={selectedPerson.name}
//                 className="w-10 h-10 rounded-full mr-3"
//               />
//               <div className="flex flex-col items-start">
//                 <span className="font-semibold text-[#2A546D]">{selectedPerson.name}</span>
//                 <span className="flex justify-start items-center gap-1 text-sm">
//                   <span
//                     className={`ml-1 w-2 h-2 rounded-full ${
//                       selectedPerson.online ? "bg-[#1D7616]" : "bg-[#FF9900]"
//                     }`}
//                   ></span>
//                   <span className="text-gray-500">{selectedPerson.online ? "online" : "offline"}</span>
//                 </span>
//               </div>
//             </div>
//             <div className="flex flex-row gap-x-3 w-[175px] mr-6">
//               <button><LuCamera className="bg-[#E65F2B] h-[32px] w-[35px] p-[4px] rounded text-white" /></button>
//               <button><BiVideo className="bg-[#E65F2B] h-[32px] w-[35px] p-[4px] rounded text-white" /></button>
//               <button><FiSettings className="bg-[#E65F2B] h-[32px] w-[35px] p-[6px] rounded text-white" /></button>
//               <button><IoMdHelpCircleOutline className="bg-[#E65F2B] h-[32px] p-[4px] w-[35px] rounded text-white" /></button>
//             </div>
//           </div>

//           <div>
//             <div className="bg-white p-3 flex-grow">
//               <div className="h-[370px] overflow-y-auto mb-3 p-2">
//                 {messages.map((message, index) => (
//                   <div
//                     key={index}
//                     className={`flex gap-x-3 p-2 my-1 ${
//                       message.sender === "me" ? "text-left" : "text-right"
//                     }`}
//                   >
//                     <img
//                       src={selectedPerson.photo}
//                       alt=""
//                       className="w-[45px] h-[45px] rounded-full"
//                     />
//                     {message.file ? (
//                       message.file.type.startsWith("image/") ? (
//                         <img
//                           src={URL.createObjectURL(message.file)}
//                           alt="Uploaded"
//                           className="max-w-xs rounded-lg border border-[#E65F2B] shadow-md cursor-pointer"
//                           onClick={() => window.open(URL.createObjectURL(message.file))}
//                         />
//                       ) : (
//                         <div className="flex items-center gap-2 p-2 border border-[#E65F2B] rounded-lg shadow-md bg-gray-50 cursor-pointer">
//                           <a
//                             href={URL.createObjectURL(message.file)}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-black hover:underline"
//                           >
//                             <div className="flex-grow">
//                               <span className="font-medium">{message.file.name}</span>
//                             </div>
//                           </a>
//                         </div>
//                       )
//                     ) : (
//                       <div
//                         className={`inline-block px-4 py-2 rounded-lg ${
//                           message.sender === "me"
//                             ? "border border-[#E65F2B] text-black"
//                             : "border border-[#E65F2B] text-black"
//                         }`}
//                       >
//                         {message.text}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>

//               <div className="relative w-full">
//                 <input
//                   type="text"
//                   className="w-full border-2 border-[#E65F2B] p-2 rounded outline-none"
//                   placeholder="Type a message..."
//                   onChange={(e) => setNewMessage(e.target.value)}
//                   onKeyUp={handleSendMessage}
//                   value={newMessage}
//                 />
//                 <button
//                   className="absolute right-2 text-3xl top-1/2 transform -translate-y-1/2 p-2 text-[#E65F2B] hover:scale-110 transition"
//                   onClick={handleAddFile}
//                 >
//                   <RiAddCircleLine />
//                 </button>
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   className="hidden"
//                   onChange={handleFileChange}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;









// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { IoSearchSharp } from "react-icons/io5";
// import { LuCamera } from "react-icons/lu";
// import { BiVideo } from "react-icons/bi";
// import { FiSettings } from "react-icons/fi";
// import { IoMdHelpCircleOutline } from "react-icons/io";
// import { RiAddCircleLine } from "react-icons/ri";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { MdOutlineCancel } from "react-icons/md";
// import { chatAPI } from "../../../services/api";

// const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB — matches backend
// const POLL_INTERVAL_MS = 4000;
// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?name=?&background=2A546D&color=fff";

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const avatarFor = (user) =>
//   user?.profileImage || user?.profile_image || FALLBACK_AVATAR;

// const timeOf = (iso) =>
//   iso
//     ? new Date(iso).toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//       })
//     : "";

// const Chat = () => {
//   // ---- current user (from login) ----
//   const currentUser = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);
//   const myId = currentUser?.id;

//   // ---- state ----
//   const [contacts, setContacts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedPerson, setSelectedPerson] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [showIcons, setShowIcons] = useState(false);

//   const [loadingContacts, setLoadingContacts] = useState(true);
//   const [loadingHistory, setLoadingHistory] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState("");

//   const fileInputRef = useRef(null);
//   const scrollRef = useRef(null);

//   // ---- contacts ----
//   const loadContacts = useCallback(async () => {
//     setLoadingContacts(true);
//     setError("");
//     try {
//       const { data } = await chatAPI.contacts();
//       setContacts(data || []);
//       if (!selectedPerson && data?.length) {
//         setSelectedPerson(data[0]);
//       }
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setLoadingContacts(false);
//     }
//   }, [selectedPerson]);

//   useEffect(() => {
//     loadContacts();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // ---- filtered list ----
//   const filteredContacts = useMemo(() => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return contacts;
//     return contacts.filter((c) => (c.name || "").toLowerCase().includes(q));
//   }, [contacts, searchTerm]);

//   // ---- history ----
//   const loadHistory = useCallback(async (otherId, { silent = false } = {}) => {
//     if (!otherId) return;
//     if (!silent) setLoadingHistory(true);
//     try {
//       const { data } = await chatAPI.history(otherId, { limit: 200 });
//       setMessages(data || []);
//       // Clear unread locally
//       setContacts((prev) =>
//         prev.map((c) =>
//           c.id === otherId
//             ? { ...c, unread_count: 0, unreadCount: 0 }
//             : c
//         )
//       );
//       if (!silent) {
//         // Mark read on server (side effect of /history already does this,
//         // but this is explicit and cheap)
//         chatAPI.markRead(otherId).catch(() => {});
//       }
//     } catch (e) {
//       if (!silent) setError(errMsg(e));
//     } finally {
//       if (!silent) setLoadingHistory(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (!selectedPerson) return;
//     loadHistory(selectedPerson.id);
//   }, [selectedPerson, loadHistory]);

//   // ---- polling for new messages while a conversation is open ----
//   useEffect(() => {
//     if (!selectedPerson) return;
//     const id = setInterval(() => {
//       loadHistory(selectedPerson.id, { silent: true });
//     }, POLL_INTERVAL_MS);
//     return () => clearInterval(id);
//   }, [selectedPerson, loadHistory]);

//   // ---- auto-scroll to bottom ----
//   useEffect(() => {
//     const el = scrollRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   // ---- send text ----
//   const handleSendMessage = async (e) => {
//     if (e.key !== "Enter" || e.shiftKey) return;
//     const text = newMessage.trim();
//     if (!text || !selectedPerson || sending) return;

//     setSending(true);
//     setError("");
//     try {
//       const fd = new FormData();
//       fd.append("receiver_id", selectedPerson.id);
//       fd.append("content", text);
//       await chatAPI.send(fd);
//       setNewMessage("");
//       await loadHistory(selectedPerson.id, { silent: true });
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setSending(false);
//     }
//   };

//   // ---- send file ----
//   const handleAddFile = () => fileInputRef.current?.click();

//   const handleFileChange = async (e) => {
//     const file = e.target.files?.[0];
//     e.target.value = ""; // reset immediately so same file can be re-picked
//     if (!file || !selectedPerson || sending) return;

//     if (file.size > MAX_FILE_SIZE) {
//       setError("File exceeds the 20 MB limit");
//       return;
//     }

//     setSending(true);
//     setError("");
//     try {
//       const fd = new FormData();
//       fd.append("receiver_id", selectedPerson.id);
//       const text = newMessage.trim();
//       if (text) fd.append("content", text);
//       fd.append("file", file);
//       await chatAPI.send(fd);
//       setNewMessage("");
//       await loadHistory(selectedPerson.id, { silent: true });
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setSending(false);
//     }
//   };

//   // ---- render helpers ----
//   const isMine = (m) => m.sender_id === myId;

//   const renderAttachment = (m) => {
//     const url = m.file_url;
//     const name = m.file_name || "file";
//     const isImage = (m.file_type || "").startsWith("image/");

//     if (isImage) {
//       return (
//         <img
//           src={url}
//           alt={name}
//           className="max-w-[240px] md:max-w-xs rounded-lg border border-[#E65F2B] shadow-md cursor-pointer"
//           onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
//         />
//       );
//     }
//     return (
//       <a
//         href={url}
//         target="_blank"
//         rel="noopener noreferrer"
//         download={name}
//         className="flex items-center gap-2 p-2 border border-[#E65F2B] rounded-lg shadow-md bg-gray-50 text-sm"
//       >
//         <span className="font-medium break-all">{name}</span>
//       </a>
//     );
//   };

//   return (
//     <div className="mt-4 w-auto p-4 h-auto">
//       <h2 className="text-[#e65f2b] font-bold text-sm lg:text-lg">Chat</h2>

//       {error && (
//         <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {error}
//         </div>
//       )}

//       <div className="md:flex w-full mt-4 gap-1">
//         {/* ---------------- Sidebar ---------------- */}
//         <div className="flex border-r-2 flex-col bg-white overflow-y-auto h-[500px] w-auto md:w-[300px] p-3 shadow-md">
//           <div className="flex flex-row justify-center items-center">
//             <IoSearchSharp className="bg-[#E65F2B] rounded-l text-white w-[47px] h-full p-3" />
//             <input
//               className="rounded-r w-5/6 h-full p-3 border border-[#E65F2B] bg-opacity-20 focus:outline-none"
//               type="text"
//               placeholder="search here...."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>

//           <div className="mt-4">
//             {loadingContacts && (
//               <p className="text-sm text-gray-500 text-center py-4">
//                 Loading contacts…
//               </p>
//             )}

//             {!loadingContacts && filteredContacts.length === 0 && (
//               <p className="text-sm text-gray-500 text-center py-4">
//                 No contacts found.
//               </p>
//             )}

//             {filteredContacts.map((person) => {
//               const active = selectedPerson?.id === person.id;
//               const unread =
//                 person.unread_count ?? person.unreadCount ?? 0;
//               return (
//                 <button
//                   key={person.id}
//                   onClick={() => setSelectedPerson(person)}
//                   className="w-full text-left"
//                 >
//                   <div
//                     className={`cursor-pointer flex items-center py-2 border-b transition ${
//                       active ? "bg-orange-50" : "hover:bg-gray-50"
//                     }`}
//                   >
//                     <img
//                       src={avatarFor(person)}
//                       alt={person.name}
//                       className="w-10 h-10 rounded-full mr-3 object-cover"
//                     />
//                     <div className="flex flex-col items-start flex-1 min-w-0">
//                       <span className="font-medium text-[#2A546D] truncate">
//                         {person.name}
//                       </span>
//                       <span className="flex justify-start items-center gap-1 text-xs text-gray-500">
//                         <span
//                           className={`ml-1 w-2 h-2 rounded-full ${
//                             person.online ? "bg-[#1D7616]" : "bg-[#FF9900]"
//                           }`}
//                         />
//                         {person.online ? "online" : "offline"}
//                         {person.role ? ` · ${person.role}` : ""}
//                       </span>
//                     </div>
//                     {unread > 0 && (
//                       <span className="ml-2 bg-[#E65F2B] text-white text-xs px-2 py-0.5 rounded-full">
//                         {unread}
//                       </span>
//                     )}
//                   </div>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* ---------------- Main area ---------------- */}
//         <div className="flex flex-col w-auto md:w-full h-auto gap-1 md:mt-0 mt-4 shadow-md">
//           {/* Header */}
//           <div className="bg-white flex justify-between items-center h-[60px] border-b-2">
//             {selectedPerson ? (
//               <div className="flex items-center p-2 py-1">
//                 <img
//                   src={avatarFor(selectedPerson)}
//                   alt={selectedPerson.name}
//                   className="w-10 h-10 rounded-full mr-3 object-cover"
//                 />
//                 <div className="flex flex-col items-start">
//                   <span className="font-semibold text-[#2A546D]">
//                     {selectedPerson.name}
//                   </span>
//                   <span className="flex justify-start items-center gap-1 text-xs text-gray-500">
//                     <span
//                       className={`ml-1 w-2 h-2 rounded-full ${
//                         selectedPerson.online ? "bg-[#1D7616]" : "bg-[#FF9900]"
//                       }`}
//                     />
//                     {selectedPerson.online ? "online" : "offline"}
//                   </span>
//                 </div>
//               </div>
//             ) : (
//               <div className="p-3 text-gray-500 text-sm">
//                 Select a contact to start chatting
//               </div>
//             )}

//             <div className="hidden md:flex flex-row gap-x-2 mr-6">
//               <button title="Camera">
//                 <LuCamera className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button title="Video">
//                 <BiVideo className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button title="Settings">
//                 <FiSettings className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button title="Help">
//                 <IoMdHelpCircleOutline className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//             </div>

//             <div className="md:hidden flex items-center relative">
//               <button onClick={() => setShowIcons(!showIcons)}>
//                 <BsThreeDotsVertical className="mr-2 bg-orange-500 h-[24px] w-[26px] p-[4px] rounded text-white" />
//               </button>
//               {showIcons && (
//                 <div className="absolute top-10 right-2 z-50 bg-white border rounded shadow-md">
//                   <button className="block w-full p-2">
//                     <LuCamera className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button className="block w-full p-2">
//                     <BiVideo className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button className="block w-full p-2">
//                     <FiSettings className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button className="block w-full p-2">
//                     <IoMdHelpCircleOutline className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Messages */}
//           <div className="bg-white p-3 flex-grow">
//             <div
//               ref={scrollRef}
//               className="h-[370px] overflow-y-auto mb-3 px-2"
//             >
//               {loadingHistory && (
//                 <p className="text-sm text-gray-500 text-center py-4">
//                   Loading messages…
//                 </p>
//               )}

//               {!loadingHistory && messages.length === 0 && selectedPerson && (
//                 <p className="text-sm text-gray-500 text-center py-4">
//                   No messages yet. Say hi 👋
//                 </p>
//               )}

//               {messages.map((m) => {
//                 const mine = isMine(m);
//                 return (
//                   <div
//                     key={m.id}
//                     className={`flex gap-x-3 p-2 my-1 ${
//                       mine ? "flex-row-reverse" : "flex-row"
//                     }`}
//                   >
//                     <img
//                       src={
//                         mine
//                           ? avatarFor(currentUser)
//                           : avatarFor(selectedPerson)
//                       }
//                       alt=""
//                       className="w-[40px] h-[40px] rounded-full object-cover flex-shrink-0"
//                     />
//                     <div
//                       className={`flex flex-col max-w-[75%] ${
//                         mine ? "items-end" : "items-start"
//                       }`}
//                     >
//                       {m.file_url && (
//                         <div className="mb-1">{renderAttachment(m)}</div>
//                       )}
//                       {m.content && (
//                         <div
//                           className={`inline-block px-4 py-2 rounded-lg text-sm break-words ${
//                             mine
//                               ? "bg-[#E65F2B] text-white"
//                               : "bg-gray-100 border border-gray-200 text-black"
//                           }`}
//                         >
//                           {m.content}
//                         </div>
//                       )}
//                       <span className="text-[10px] text-gray-400 mt-1">
//                         {timeOf(m.created_at)}
//                         {mine && m.is_read ? " · Read" : ""}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Composer */}
//             {selectedPerson && (
//               <div className="flex items-center justify-between w-auto">
//                 <input
//                   className="flex-grow md:w-auto w-5/6 p-2 border focus:outline-[#e65f2b] rounded"
//                   type="text"
//                   placeholder={
//                     sending ? "Sending…" : "Type a message..."
//                   }
//                   value={newMessage}
//                   disabled={sending}
//                   onChange={(e) => setNewMessage(e.target.value)}
//                   onKeyDown={handleSendMessage}
//                 />
//                 <button
//                   className="p-2 ml-2 md:w-auto w-1/6 disabled:opacity-50"
//                   onClick={handleAddFile}
//                   disabled={sending}
//                 >
//                   <RiAddCircleLine className="text-[#e65f2b] h-[30px] w-[30px]" />
//                 </button>
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   style={{ display: "none" }}
//                   onChange={handleFileChange}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;



// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { IoSearchSharp } from "react-icons/io5";
// import {
//   BiVideo,
//   BiPhoneCall,
//   BiMicrophone,
//   BiMicrophoneOff,
// } from "react-icons/bi";
// import {
//   FiSettings,
//   FiX,
//   FiPhoneOff,
//   FiVideo,
//   FiVideoOff,
// } from "react-icons/fi";
// import { IoMdHelpCircleOutline } from "react-icons/io";
// import { RiAddCircleLine, RiLink } from "react-icons/ri";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { chatAPI, WS_CHAT_URL } from "../../../services/api";
// import useWebRTC from "../../../hooks/useWebRTC";

// const MAX_FILE_SIZE = 20 * 1024 * 1024;
// const POLL_INTERVAL_MS = 4000;
// const CONTACTS_POLL_MS = 15000;
// const HEARTBEAT_MS = 60000;
// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?name=?&background=2A546D&color=fff";

// const URL_ONLY_RE = /^(https?:\/\/[^\s<>"']+)$/;
// const URL_SPLIT_RE = /(https?:\/\/[^\s<>"']+)/g;

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const avatarFor = (user) =>
//   user?.profileImage || user?.profile_image || FALLBACK_AVATAR;

// const timeOf = (iso) =>
//   iso
//     ? new Date(iso).toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//       })
//     : "";

// const fileIcon = (fileName, fileType) => {
//   const name = (fileName || "").toLowerCase();
//   const type = (fileType || "").toLowerCase();
//   if (type.startsWith("image/")) return "🖼️";
//   if (name.endsWith(".pdf") || type.includes("pdf")) return "📄";
//   if (/\.(doc|docx)$/.test(name) || type.includes("word")) return "📝";
//   if (/\.(xls|xlsx)$/.test(name) || type.includes("excel")) return "📊";
//   if (/\.(ppt|pptx)$/.test(name) || type.includes("powerpoint")) return "📽️";
//   if (/\.(zip|rar|7z)$/.test(name) || type.includes("zip")) return "🗜️";
//   return "📎";
// };

// const renderTextWithLinks = (text) => {
//   if (!text) return null;
//   const parts = text.split(URL_SPLIT_RE);
//   return parts.map((part, i) => {
//     if (URL_ONLY_RE.test(part)) {
//       return (
//         <a
//           key={i}
//           href={part}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="underline break-all"
//         >
//           {part}
//         </a>
//       );
//     }
//     return <span key={i}>{part}</span>;
//   });
// };

// // ---------------------------------------------------------------------------
// // Call modal
// // ---------------------------------------------------------------------------
// const CallModal = ({
//   callState,
//   callType,
//   peerName,
//   localStream,
//   remoteStream,
//   muted,
//   cameraOff,
//   mediaError,
//   onToggleMute,
//   onToggleCamera,
//   onEnd,
// }) => {
//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const isAudio = callType === "audio";

//   useEffect(() => {
//     if (localVideoRef.current && localStream) {
//       localVideoRef.current.srcObject = localStream;
//     }
//   }, [localStream]);

//   useEffect(() => {
//     if (remoteVideoRef.current && remoteStream) {
//       remoteVideoRef.current.srcObject = remoteStream;
//     }
//   }, [remoteStream]);

//   const statusText =
//     callState === "calling"
//       ? `Calling ${peerName}…`
//       : callState === "connected"
//       ? `Connected to ${peerName}`
//       : callState === "unavailable"
//       ? `${peerName} is offline`
//       : callState === "ended"
//       ? "Call ended"
//       : isAudio
//       ? `Audio call with ${peerName}`
//       : `Video call with ${peerName}`;

//   return (
//     <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
//       <div className="relative w-full max-w-4xl aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
//         {/* Remote media area */}
//         {isAudio ? (
//           <div className="w-full h-full flex flex-col items-center justify-center text-white">
//             <div className="w-32 h-32 rounded-full bg-[#2A546D] flex items-center justify-center text-6xl mb-4">
//               {peerName?.[0]?.toUpperCase() || "?"}
//             </div>
//             <p className="text-lg">{statusText}</p>
//             {/* Play remote audio even when hidden */}
//             {remoteStream && (
//               <audio
//                 autoPlay
//                 playsInline
//                 ref={(el) => {
//                   if (el && remoteStream) el.srcObject = remoteStream;
//                 }}
//               />
//             )}
//           </div>
//         ) : remoteStream ? (
//           <video
//             ref={remoteVideoRef}
//             autoPlay
//             playsInline
//             className="w-full h-full object-cover"
//           />
//         ) : (
//           <div className="w-full h-full flex flex-col items-center justify-center text-white">
//             <div className="w-24 h-24 rounded-full bg-[#2A546D] flex items-center justify-center text-4xl mb-4">
//               {peerName?.[0]?.toUpperCase() || "?"}
//             </div>
//             <p className="text-lg">{statusText}</p>
//           </div>
//         )}

//         {/* Local PiP video (video calls only) */}
//         {!isAudio && localStream && (
//           <video
//             ref={localVideoRef}
//             autoPlay
//             playsInline
//             muted
//             className="absolute bottom-4 right-4 w-40 h-28 md:w-56 md:h-40 object-cover rounded-lg border-2 border-white shadow-lg bg-black"
//           />
//         )}

//         {/* Header label */}
//         <div className="absolute top-3 left-4 text-white text-sm md:text-base font-medium bg-black/40 px-3 py-1 rounded">
//           {statusText}
//         </div>

//         {mediaError && (
//           <div className="absolute top-14 left-4 right-4 bg-red-600/90 text-white text-xs md:text-sm p-2 rounded">
//             {mediaError}
//           </div>
//         )}

//         {/* Controls */}
//         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
//           <button
//             onClick={onToggleMute}
//             title={muted ? "Unmute" : "Mute"}
//             className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${
//               muted ? "bg-red-600" : "bg-gray-700 hover:bg-gray-600"
//             }`}
//           >
//             {muted ? <BiMicrophoneOff size={22} /> : <BiMicrophone size={22} />}
//           </button>
//           {!isAudio && (
//             <button
//               onClick={onToggleCamera}
//               title={cameraOff ? "Turn camera on" : "Turn camera off"}
//               className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${
//                 cameraOff ? "bg-red-600" : "bg-gray-700 hover:bg-gray-600"
//               }`}
//             >
//               {cameraOff ? <FiVideoOff size={22} /> : <FiVideo size={22} />}
//             </button>
//           )}
//           <button
//             onClick={onEnd}
//             title="End call"
//             className="w-12 h-12 rounded-full flex items-center justify-center text-white bg-red-600 hover:bg-red-700"
//           >
//             <FiPhoneOff size={22} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ---------------------------------------------------------------------------
// // Incoming call modal
// // ---------------------------------------------------------------------------
// const IncomingCallModal = ({ incoming, onAccept, onReject }) => {
//   if (!incoming) return null;
//   const isAudio = incoming.callType === "audio";
//   return (
//     <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
//       <div className="bg-white rounded-lg shadow-xl p-6 w-[320px] text-center">
//         <div className="w-20 h-20 rounded-full bg-[#2A546D] mx-auto flex items-center justify-center text-white text-3xl mb-4">
//           {incoming.fromName?.[0]?.toUpperCase() || "?"}
//         </div>
//         <h3 className="text-lg font-semibold text-[#2A546D]">
//           {incoming.fromName}
//         </h3>
//         <p className="text-sm text-gray-500 mb-6">
//           Incoming {isAudio ? "audio" : "video"} call…
//         </p>
//         <div className="flex justify-center gap-4">
//           <button
//             onClick={onReject}
//             className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700"
//             title="Reject"
//           >
//             <FiPhoneOff size={22} />
//           </button>
//           <button
//             onClick={onAccept}
//             className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700"
//             title="Accept"
//           >
//             {isAudio ? <BiPhoneCall size={22} /> : <FiVideo size={22} />}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ---------------------------------------------------------------------------
// // Chat
// // ---------------------------------------------------------------------------
// const Chat = () => {
//   const currentUser = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);
//   const myId = currentUser?.id;
//   const token =
//     typeof window !== "undefined"
//       ? localStorage.getItem("token") ||
//         localStorage.getItem("employeeJwt")
//       : null;

//   const {
//     callState,
//     signalingState,
//     callType,
//     incomingCall,
//     localStream,
//     remoteStream,
//     muted,
//     cameraOff,
//     peerName,
//     mediaError,
//     startCall,
//     acceptCall,
//     rejectCall,
//     endCall,
//     toggleMute,
//     toggleCamera,
//   } = useWebRTC({ userId: myId, token, wsBase: WS_CHAT_URL });

//   const [contacts, setContacts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [selectedPersonId, setSelectedPersonId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [showIcons, setShowIcons] = useState(false);

//   const [loadingContacts, setLoadingContacts] = useState(true);
//   const [loadingHistory, setLoadingHistory] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState("");

//   const [showNewChatModal, setShowNewChatModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false);

//   const [prefs, setPrefs] = useState(() => {
//     try {
//       return {
//         notifications: true,
//         sound: true,
//         enterToSend: true,
//         readReceipts: true,
//         ...JSON.parse(localStorage.getItem("chat.settings") || "{}"),
//       };
//     } catch {
//       return {
//         notifications: true,
//         sound: true,
//         enterToSend: true,
//         readReceipts: true,
//       };
//     }
//   });

//   const fileInputRef = useRef(null);
//   const scrollRef = useRef(null);

//   const selectedPerson = useMemo(
//     () => contacts.find((c) => c.id === selectedPersonId) || null,
//     [contacts, selectedPersonId]
//   );

//   useEffect(() => {
//     localStorage.setItem("chat.settings", JSON.stringify(prefs));
//   }, [prefs]);

//   const loadContacts = useCallback(async ({ silent = false } = {}) => {
//     if (!silent) {
//       setLoadingContacts(true);
//       setError("");
//     }
//     try {
//       const { data } = await chatAPI.contacts();
//       setContacts(data || []);
//     } catch (e) {
//       if (!silent) setError(errMsg(e));
//     } finally {
//       if (!silent) setLoadingContacts(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadContacts();
//   }, [loadContacts]);

//   useEffect(() => {
//     const id = setInterval(
//       () => loadContacts({ silent: true }),
//       CONTACTS_POLL_MS
//     );
//     return () => clearInterval(id);
//   }, [loadContacts]);

//   useEffect(() => {
//     const beat = () => chatAPI.heartbeat().catch(() => {});
//     beat();
//     const id = setInterval(beat, HEARTBEAT_MS);
//     return () => clearInterval(id);
//   }, []);

//   useEffect(() => {
//     if (!selectedPersonId && contacts.length > 0) {
//       // pick the first non-self contact
//       const first = contacts.find((c) => String(c.id) !== String(myId));
//       if (first) setSelectedPersonId(first.id);
//     }
//   }, [contacts, selectedPersonId, myId]);

//   const filteredContacts = useMemo(() => {
//     let list = contacts;
//     // Safety net: hide self even if backend returned them
//     if (myId != null) {
//       list = list.filter((c) => String(c.id) !== String(myId));
//     } else {
//       console.warn(
//         "[chat] myId is undefined — cannot filter self from contacts. " +
//           "Check that localStorage.user has an `id` field."
//       );
//     }
//     const q = searchTerm.trim().toLowerCase();
//     if (q) list = list.filter((c) => (c.name || "").toLowerCase().includes(q));
//     if (statusFilter === "online") list = list.filter((c) => c.online);
//     else if (statusFilter === "offline") list = list.filter((c) => !c.online);
//     return list;
//   }, [contacts, searchTerm, statusFilter, myId]);

//   const loadHistory = useCallback(
//     async (otherId, { silent = false } = {}) => {
//       if (!otherId) return;
//       if (!silent) setLoadingHistory(true);
//       try {
//         const { data } = await chatAPI.history(otherId, { limit: 200 });
//         setMessages(data || []);
//         setContacts((prev) =>
//           prev.map((c) =>
//             c.id === otherId ? { ...c, unread_count: 0, unreadCount: 0 } : c
//           )
//         );
//         if (!silent) chatAPI.markRead(otherId).catch(() => {});
//       } catch (e) {
//         if (!silent) setError(errMsg(e));
//       } finally {
//         if (!silent) setLoadingHistory(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     if (!selectedPersonId) return;
//     loadHistory(selectedPersonId);
//   }, [selectedPersonId, loadHistory]);

//   useEffect(() => {
//     if (!selectedPersonId) return;
//     const id = setInterval(
//       () => loadHistory(selectedPersonId, { silent: true }),
//       POLL_INTERVAL_MS
//     );
//     return () => clearInterval(id);
//   }, [selectedPersonId, loadHistory]);

//   useEffect(() => {
//     const el = scrollRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   const sendFormData = async (fd) => {
//     setSending(true);
//     setError("");
//     try {
//       await chatAPI.send(fd);
//       setNewMessage("");
//       await loadHistory(selectedPersonId, { silent: true });
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleSendMessage = async (e) => {
//     if (e.key !== "Enter" || e.shiftKey) return;
//     const text = newMessage.trim();
//     if (!text || !selectedPersonId || sending) return;
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     fd.append("content", text);
//     await sendFormData(fd);
//   };

//   const handleAddFile = () => fileInputRef.current?.click();

//   const handleFileChange = async (e) => {
//     const file = e.target.files?.[0];
//     e.target.value = "";
//     if (!file || !selectedPersonId || sending) return;
//     if (file.size > MAX_FILE_SIZE) {
//       setError("File exceeds the 20 MB limit");
//       return;
//     }
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     const text = newMessage.trim();
//     if (text) fd.append("content", text);
//     fd.append("file", file);
//     await sendFormData(fd);
//   };

//   const handleInsertLink = () => {
//     if (!selectedPersonId) return;
//     const url = window.prompt("Paste URL to send:");
//     if (!url) return;
//     const trimmed = url.trim();
//     if (!/^https?:\/\//i.test(trimmed)) {
//       setError("URL must start with http:// or https://");
//       return;
//     }
//     const combined = newMessage.trim()
//       ? `${newMessage.trim()} ${trimmed}`
//       : trimmed;
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     fd.append("content", combined);
//     sendFormData(fd);
//   };

//   const handleStartCall = async (kind) => {
//     if (!selectedPerson) return;
//     try {
//       await startCall(selectedPerson.id, selectedPerson.name, {
//         callType: kind,
//       });
//     } catch (e) {
//       setError(
//         e?.message || "Could not start the call. Check camera permissions."
//       );
//       setTimeout(() => setError(""), 5000);
//     }
//   };

//   const isMine = (m) => m.sender_id === myId;

//   const renderAttachment = (m) => {
//     const url = m.file_url;
//     const name = m.file_name || "file";
//     const isImage = (m.file_type || "").startsWith("image/");
//     if (isImage) {
//       return (
//         <img
//           src={url}
//           alt={name}
//           className="max-w-[240px] md:max-w-xs rounded-lg border border-[#E65F2B] shadow-md cursor-pointer"
//           onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
//         />
//       );
//     }
//     return (
//       <a
//         href={url}
//         target="_blank"
//         rel="noopener noreferrer"
//         download={name}
//         className="flex items-center gap-2 p-2 border border-[#E65F2B] rounded-lg shadow-md bg-gray-50 text-sm"
//       >
//         <span className="text-xl">{fileIcon(name, m.file_type)}</span>
//         <span className="font-medium break-all">{name}</span>
//       </a>
//     );
//   };

//   const openChatWith = (person) => {
//     setSelectedPersonId(person.id);
//     setShowNewChatModal(false);
//   };

//   const callInProgress = callState !== "idle" && callState !== "ended";
//   const canCall = selectedPerson && !callInProgress && signalingState === "open";

//   return (
//     <div className="mt-4 w-auto p-4 h-auto">
//       <div className="flex items-center justify-between">
//         <h2 className="text-[#e65f2b] font-bold text-sm lg:text-lg">Chat</h2>
//         {signalingState !== "open" && (
//           <span
//             className={`text-xs font-medium px-2 py-1 rounded ${
//               signalingState === "connecting"
//                 ? "bg-yellow-100 text-yellow-800"
//                 : "bg-red-100 text-red-700"
//             }`}
//           >
//             {signalingState === "connecting"
//               ? "Connecting call service…"
//               : "Call service offline — retrying…"}
//           </span>
//         )}
//       </div>

//       {(error || mediaError) && (
//         <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {mediaError || error}
//         </div>
//       )}

//       <div className="md:flex w-full mt-4 gap-1">
//         {/* Sidebar */}
//         <div className="flex border-r-2 flex-col bg-white overflow-y-auto h-[560px] w-auto md:w-[300px] p-3 shadow-md">
//           <div className="flex flex-row justify-center items-center">
//             <IoSearchSharp className="bg-[#E65F2B] rounded-l text-white w-[47px] h-full p-3" />
//             <input
//               className="rounded-r w-5/6 h-full p-3 border border-[#E65F2B] bg-opacity-20 focus:outline-none"
//               type="text"
//               placeholder="search here...."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>

//           <button
//             onClick={() => setShowNewChatModal(true)}
//             className="mt-2 w-full bg-[#E65F2B] text-white text-sm font-medium p-2 rounded hover:bg-[#d04a1a] transition"
//           >
//             + New Chat
//           </button>

//           <div className="mt-3 flex justify-between border rounded overflow-hidden text-xs">
//             {[
//               { key: "all", label: "All" },
//               { key: "online", label: "Online" },
//               { key: "offline", label: "Offline" },
//             ].map((f) => (
//               <button
//                 key={f.key}
//                 onClick={() => setStatusFilter(f.key)}
//                 className={`flex-1 p-2 font-medium ${
//                   statusFilter === f.key
//                     ? "bg-[#E65F2B] text-white"
//                     : "bg-gray-50 text-gray-600 hover:bg-gray-100"
//                 }`}
//               >
//                 {f.label}
//               </button>
//             ))}
//           </div>

//           <div className="mt-3">
//             {loadingContacts && (
//               <p className="text-sm text-gray-500 text-center py-4">
//                 Loading contacts…
//               </p>
//             )}
//             {!loadingContacts && filteredContacts.length === 0 && (
//               <p className="text-sm text-gray-500 text-center py-4">
//                 No contacts found.
//               </p>
//             )}
//             {filteredContacts.map((person) => {
//               const active = selectedPersonId === person.id;
//               const unread = person.unread_count ?? person.unreadCount ?? 0;
//               return (
//                 <button
//                   key={person.id}
//                   onClick={() => setSelectedPersonId(person.id)}
//                   className="w-full text-left"
//                 >
//                   <div
//                     className={`cursor-pointer flex items-center py-2 border-b transition ${
//                       active ? "bg-orange-50" : "hover:bg-gray-50"
//                     }`}
//                   >
//                     <div className="relative">
//                       <img
//                         src={avatarFor(person)}
//                         alt={person.name}
//                         className="w-10 h-10 rounded-full mr-3 object-cover"
//                       />
//                       <span
//                         className={`absolute bottom-0 right-2 w-2.5 h-2.5 rounded-full border border-white ${
//                           person.online ? "bg-[#1D7616]" : "bg-gray-400"
//                         }`}
//                       />
//                     </div>
//                     <div className="flex flex-col items-start flex-1 min-w-0">
//                       <span className="font-medium text-[#2A546D] truncate">
//                         {person.name}
//                       </span>
//                       <span className="flex justify-start items-center gap-1 text-xs text-gray-500">
//                         {person.online ? "online" : "offline"}
//                         {person.role ? ` · ${person.role}` : ""}
//                       </span>
//                     </div>
//                     {unread > 0 && (
//                       <span className="ml-2 bg-[#E65F2B] text-white text-xs px-2 py-0.5 rounded-full">
//                         {unread}
//                       </span>
//                     )}
//                   </div>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Main */}
//         <div className="flex flex-col w-auto md:w-full h-auto gap-1 md:mt-0 mt-4 shadow-md">
//           <div className="bg-white flex justify-between items-center h-[60px] border-b-2">
//             {selectedPerson ? (
//               <div className="flex items-center p-2 py-1">
//                 <img
//                   src={avatarFor(selectedPerson)}
//                   alt={selectedPerson.name}
//                   className="w-10 h-10 rounded-full mr-3 object-cover"
//                 />
//                 <div className="flex flex-col items-start">
//                   <span className="font-semibold text-[#2A546D]">
//                     {selectedPerson.name}
//                   </span>
//                   <span className="flex justify-start items-center gap-1 text-xs text-gray-500">
//                     <span
//                       className={`ml-1 w-2 h-2 rounded-full ${
//                         selectedPerson.online
//                           ? "bg-[#1D7616]"
//                           : "bg-gray-400"
//                       }`}
//                     />
//                     {selectedPerson.online ? "online" : "offline"}
//                   </span>
//                 </div>
//               </div>
//             ) : (
//               <div className="p-3 text-gray-500 text-sm">
//                 Select a contact to start chatting
//               </div>
//             )}

//             <div className="hidden md:flex flex-row gap-x-2 mr-6">
//               <button
//                 title={
//                   canCall
//                     ? "Audio Call"
//                     : "Audio call unavailable"
//                 }
//                 onClick={() => handleStartCall("audio")}
//                 disabled={!canCall}
//                 className="disabled:opacity-40 disabled:cursor-not-allowed"
//               >
//                 <BiPhoneCall className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button
//                 title={
//                   canCall
//                     ? "Video Call"
//                     : "Video call unavailable"
//                 }
//                 onClick={() => handleStartCall("video")}
//                 disabled={!canCall}
//                 className="disabled:opacity-40 disabled:cursor-not-allowed"
//               >
//                 <BiVideo className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button
//                 title="Settings"
//                 onClick={() => setShowSettingsModal(true)}
//               >
//                 <FiSettings className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button
//                 title="Help"
//                 onClick={() => alert("Contact support for help.")}
//               >
//                 <IoMdHelpCircleOutline className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//             </div>

//             <div className="md:hidden flex items-center relative">
//               <button onClick={() => setShowIcons(!showIcons)}>
//                 <BsThreeDotsVertical className="mr-2 bg-orange-500 h-[24px] w-[26px] p-[4px] rounded text-white" />
//               </button>
//               {showIcons && (
//                 <div className="absolute top-10 right-2 z-50 bg-white border rounded shadow-md">
//                   <button
//                     className="block w-full p-2 disabled:opacity-50"
//                     onClick={() => {
//                       handleStartCall("audio");
//                       setShowIcons(false);
//                     }}
//                     disabled={!canCall}
//                   >
//                     <BiPhoneCall className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button
//                     className="block w-full p-2 disabled:opacity-50"
//                     onClick={() => {
//                       handleStartCall("video");
//                       setShowIcons(false);
//                     }}
//                     disabled={!canCall}
//                   >
//                     <BiVideo className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button
//                     className="block w-full p-2"
//                     onClick={() => {
//                       setShowSettingsModal(true);
//                       setShowIcons(false);
//                     }}
//                   >
//                     <FiSettings className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button
//                     className="block w-full p-2"
//                     onClick={() => {
//                       alert("Contact support for help.");
//                       setShowIcons(false);
//                     }}
//                   >
//                     <IoMdHelpCircleOutline className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="bg-white p-3 flex-grow">
//             <div
//               ref={scrollRef}
//               className="h-[400px] overflow-y-auto mb-3 px-2"
//             >
//               {loadingHistory && (
//                 <p className="text-sm text-gray-500 text-center py-4">
//                   Loading messages…
//                 </p>
//               )}
//               {!loadingHistory && messages.length === 0 && selectedPerson && (
//                 <p className="text-sm text-gray-500 text-center py-4">
//                   No messages yet. Say hi 👋
//                 </p>
//               )}
//               {messages.map((m) => {
//                 const mine = isMine(m);
//                 return (
//                   <div
//                     key={m.id}
//                     className={`flex gap-x-3 p-2 my-1 ${
//                       mine ? "flex-row-reverse" : "flex-row"
//                     }`}
//                   >
//                     <img
//                       src={
//                         mine
//                           ? avatarFor(currentUser)
//                           : avatarFor(selectedPerson)
//                       }
//                       alt=""
//                       className="w-[40px] h-[40px] rounded-full object-cover flex-shrink-0"
//                     />
//                     <div
//                       className={`flex flex-col max-w-[75%] ${
//                         mine ? "items-end" : "items-start"
//                       }`}
//                     >
//                       {m.file_url && (
//                         <div className="mb-1">{renderAttachment(m)}</div>
//                       )}
//                       {m.content && (
//                         <div
//                           className={`inline-block px-4 py-2 rounded-lg text-sm break-words whitespace-pre-wrap ${
//                             mine
//                               ? "bg-[#E65F2B] text-white"
//                               : "bg-gray-100 border border-gray-200 text-black"
//                           }`}
//                         >
//                           {renderTextWithLinks(m.content)}
//                         </div>
//                       )}
//                       <span className="text-[10px] text-gray-400 mt-1">
//                         {timeOf(m.created_at)}
//                         {mine && m.is_read ? " · Read" : ""}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {selectedPerson && (
//               <div className="flex items-center justify-between w-auto">
//                 <input
//                   className="flex-grow md:w-auto w-5/6 p-2 border focus:outline-[#e65f2b] rounded"
//                   type="text"
//                   placeholder={sending ? "Sending…" : "Type a message..."}
//                   value={newMessage}
//                   disabled={sending}
//                   onChange={(e) => setNewMessage(e.target.value)}
//                   onKeyDown={handleSendMessage}
//                 />
//                 <button
//                   className="p-2 ml-2 md:w-auto w-1/6 disabled:opacity-50"
//                   onClick={handleAddFile}
//                   disabled={sending}
//                   title="Attach file"
//                 >
//                   <RiAddCircleLine className="text-[#e65f2b] h-[30px] w-[30px]" />
//                 </button>
//                 <button
//                   className="p-2 md:w-auto disabled:opacity-50"
//                   onClick={handleInsertLink}
//                   disabled={sending}
//                   title="Send link"
//                 >
//                   <RiLink className="text-[#e65f2b] h-[26px] w-[26px]" />
//                 </button>
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   style={{ display: "none" }}
//                   onChange={handleFileChange}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Call overlays */}
//       {callInProgress && (
//         <CallModal
//           callState={callState}
//           callType={callType}
//           peerName={peerName}
//           localStream={localStream}
//           remoteStream={remoteStream}
//           muted={muted}
//           cameraOff={cameraOff}
//           mediaError={mediaError}
//           onToggleMute={toggleMute}
//           onToggleCamera={toggleCamera}
//           onEnd={endCall}
//         />
//       )}

//       {incomingCall && !callInProgress && (
//         <IncomingCallModal
//           incoming={incomingCall}
//           onAccept={acceptCall}
//           onReject={rejectCall}
//         />
//       )}

//       {/* New Chat Modal */}
//       {showNewChatModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white w-[90%] md:w-[500px] max-h-[80vh] rounded-lg shadow-xl flex flex-col">
//             <div className="flex justify-between items-center p-4 border-b">
//               <h2 className="text-lg font-semibold text-[#2A546D]">
//                 New Chat
//               </h2>
//               <button
//                 onClick={() => setShowNewChatModal(false)}
//                 className="text-gray-500 hover:text-black"
//               >
//                 <FiX size={20} />
//               </button>
//             </div>
//             <div className="p-3">
//               <input
//                 type="text"
//                 placeholder="Search employee by name..."
//                 className="w-full p-2 border rounded focus:outline-[#E65F2B]"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {filteredContacts.length === 0 && (
//                 <p className="text-center text-gray-500 py-4 text-sm">
//                   No matches.
//                 </p>
//               )}
//               {filteredContacts.map((person) => (
//                 <button
//                   key={person.id}
//                   onClick={() => openChatWith(person)}
//                   className="w-full text-left px-4 py-2 hover:bg-orange-50 flex items-center"
//                 >
//                   <img
//                     src={avatarFor(person)}
//                     alt={person.name}
//                     className="w-9 h-9 rounded-full mr-3 object-cover"
//                   />
//                   <div className="flex-1">
//                     <p className="font-medium text-[#2A546D]">
//                       {person.name}
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       {person.role} · {person.online ? "online" : "offline"}
//                     </p>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Chat Settings Modal */}
//       {showSettingsModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white w-[90%] md:w-[450px] rounded-lg shadow-xl">
//             <div className="flex justify-between items-center p-4 border-b">
//               <h2 className="text-lg font-semibold text-[#2A546D]">
//                 Chat Settings
//               </h2>
//               <button
//                 onClick={() => setShowSettingsModal(false)}
//                 className="text-gray-500 hover:text-black"
//               >
//                 <FiX size={20} />
//               </button>
//             </div>
//             <div className="p-4 space-y-3">
//               {[
//                 { key: "notifications", label: "Desktop notifications" },
//                 { key: "sound", label: "Sound" },
//                 { key: "enterToSend", label: "Press Enter to send" },
//                 { key: "readReceipts", label: "Read receipts" },
//               ].map(({ key, label }) => (
//                 <div key={key} className="flex items-center justify-between">
//                   <span className="text-sm text-gray-700">{label}</span>
//                   <button
//                     onClick={() =>
//                       setPrefs((p) => ({ ...p, [key]: !p[key] }))
//                     }
//                     className={`px-3 py-1 rounded text-sm font-medium ${
//                       prefs[key]
//                         ? "bg-green-100 text-green-700"
//                         : "bg-gray-100 text-gray-600"
//                     }`}
//                   >
//                     {prefs[key] ? "On" : "Off"}
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Chat;







// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { IoSearchSharp } from "react-icons/io5";
// import {
//   BiVideo,
//   BiPhoneCall,
//   BiMicrophone,
//   BiMicrophoneOff,
// } from "react-icons/bi";
// import {
//   FiSettings,
//   FiX,
//   FiPhoneOff,
//   FiVideo,
//   FiVideoOff,
// } from "react-icons/fi";
// import { IoMdHelpCircleOutline } from "react-icons/io";
// import { RiAddCircleLine, RiLink } from "react-icons/ri";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { chatAPI, WS_CHAT_URL } from "../../../services/api";
// import useWebRTC from "../../../hooks/useWebRTC";

// const MAX_FILE_SIZE = 20 * 1024 * 1024;
// const POLL_INTERVAL_MS = 4000;
// const CONTACTS_POLL_MS = 15000;
// const HEARTBEAT_MS = 60000;
// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?name=?&background=2A546D&color=fff";

// const URL_ONLY_RE = /^(https?:\/\/[^\s<>"']+)$/;
// const URL_SPLIT_RE = /(https?:\/\/[^\s<>"']+)/g;

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const avatarFor = (user) =>
//   user?.profileImage || user?.profile_image || FALLBACK_AVATAR;

// const timeOf = (iso) =>
//   iso
//     ? new Date(iso).toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//       })
//     : "";

// const fileIcon = (fileName, fileType) => {
//   const name = (fileName || "").toLowerCase();
//   const type = (fileType || "").toLowerCase();
//   if (type.startsWith("image/")) return "🖼️";
//   if (name.endsWith(".pdf") || type.includes("pdf")) return "📄";
//   if (/\.(doc|docx)$/.test(name) || type.includes("word")) return "📝";
//   if (/\.(xls|xlsx)$/.test(name) || type.includes("excel")) return "📊";
//   if (/\.(ppt|pptx)$/.test(name) || type.includes("powerpoint")) return "📽️";
//   if (/\.(zip|rar|7z)$/.test(name) || type.includes("zip")) return "🗜️";
//   return "📎";
// };

// const renderTextWithLinks = (text) => {
//   if (!text) return null;
//   const parts = text.split(URL_SPLIT_RE);
//   return parts.map((part, i) => {
//     if (URL_ONLY_RE.test(part)) {
//       return (
//         <a
//           key={i}
//           href={part}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="underline break-all"
//         >
//           {part}
//         </a>
//       );
//     }
//     return <span key={i}>{part}</span>;
//   });
// };

// // ---------------------------------------------------------------------------
// // CallModal — active call UI
// // ---------------------------------------------------------------------------
// const CallModal = ({
//   callState,
//   callType,
//   peerName,
//   localStream,
//   remoteStream,
//   muted,
//   cameraOff,
//   mediaError,
//   onToggleMute,
//   onToggleCamera,
//   onEnd,
// }) => {
//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const isAudio = callType === "audio";

//   useEffect(() => {
//     if (localVideoRef.current && localStream) {
//       localVideoRef.current.srcObject = localStream;
//     }
//   }, [localStream]);

//   useEffect(() => {
//     if (remoteVideoRef.current && remoteStream) {
//       remoteVideoRef.current.srcObject = remoteStream;
//     }
//   }, [remoteStream]);

//   const statusText =
//     callState === "calling"
//       ? `Calling ${peerName}…`
//       : callState === "connected"
//       ? `Connected to ${peerName}`
//       : callState === "unavailable"
//       ? `${peerName} is offline`
//       : callState === "no-answer"
//       ? `${peerName} did not answer`
//       : callState === "failed"
//       ? `Call failed — connection lost`
//       : callState === "ended"
//       ? `Call ended`
//       : isAudio
//       ? `Audio call with ${peerName}`
//       : `Video call with ${peerName}`;

//   const isTerminal = ["unavailable", "no-answer", "failed", "ended"].includes(
//     callState
//   );

//   return (
//     <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
//       <div className="relative w-full max-w-4xl aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
//         {isAudio ? (
//           <div className="w-full h-full flex flex-col items-center justify-center text-white">
//             <div className="w-32 h-32 rounded-full bg-[#2A546D] flex items-center justify-center text-6xl mb-4">
//               {peerName?.[0]?.toUpperCase() || "?"}
//             </div>
//             <p className="text-lg">{statusText}</p>
//             {remoteStream && (
//               <audio
//                 autoPlay
//                 playsInline
//                 ref={(el) => {
//                   if (el && remoteStream) el.srcObject = remoteStream;
//                 }}
//               />
//             )}
//           </div>
//         ) : remoteStream ? (
//           <video
//             ref={remoteVideoRef}
//             autoPlay
//             playsInline
//             className="w-full h-full object-cover"
//           />
//         ) : (
//           <div className="w-full h-full flex flex-col items-center justify-center text-white">
//             <div className="w-24 h-24 rounded-full bg-[#2A546D] flex items-center justify-center text-4xl mb-4">
//               {peerName?.[0]?.toUpperCase() || "?"}
//             </div>
//             <p className="text-lg text-center px-4">{statusText}</p>
//           </div>
//         )}

//         {!isAudio && localStream && !isTerminal && (
//           <video
//             ref={localVideoRef}
//             autoPlay
//             playsInline
//             muted
//             className="absolute bottom-4 right-4 w-40 h-28 md:w-56 md:h-40 object-cover rounded-lg border-2 border-white shadow-lg bg-black"
//           />
//         )}

//         <div className="absolute top-3 left-4 text-white text-sm md:text-base font-medium bg-black/40 px-3 py-1 rounded">
//           {statusText}
//         </div>

//         {mediaError && (
//           <div className="absolute top-14 left-4 right-4 bg-red-600/90 text-white text-xs md:text-sm p-2 rounded">
//             {mediaError}
//           </div>
//         )}

//         {!isTerminal && (
//           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
//             <button
//               onClick={onToggleMute}
//               title={muted ? "Unmute" : "Mute"}
//               className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${
//                 muted ? "bg-red-600" : "bg-gray-700 hover:bg-gray-600"
//               }`}
//             >
//               {muted ? (
//                 <BiMicrophoneOff size={22} />
//               ) : (
//                 <BiMicrophone size={22} />
//               )}
//             </button>
//             {!isAudio && (
//               <button
//                 onClick={onToggleCamera}
//                 title={cameraOff ? "Turn camera on" : "Turn camera off"}
//                 className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${
//                   cameraOff ? "bg-red-600" : "bg-gray-700 hover:bg-gray-600"
//                 }`}
//               >
//                 {cameraOff ? <FiVideoOff size={22} /> : <FiVideo size={22} />}
//               </button>
//             )}
//             <button
//               onClick={onEnd}
//               title="End call"
//               className="w-12 h-12 rounded-full flex items-center justify-center text-white bg-red-600 hover:bg-red-700"
//             >
//               <FiPhoneOff size={22} />
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // ---------------------------------------------------------------------------
// // IncomingCallModal
// // ---------------------------------------------------------------------------
// const IncomingCallModal = ({ incoming, onAccept, onReject }) => {
//   if (!incoming) return null;
//   const isAudio = incoming.callType === "audio";
//   return (
//     <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
//       <div className="bg-white rounded-lg shadow-xl p-6 w-[320px] text-center">
//         <div className="w-20 h-20 rounded-full bg-[#2A546D] mx-auto flex items-center justify-center text-white text-3xl mb-4">
//           {incoming.fromName?.[0]?.toUpperCase() || "?"}
//         </div>
//         <h3 className="text-lg font-semibold text-[#2A546D]">
//           {incoming.fromName}
//         </h3>
//         <p className="text-sm text-gray-500 mb-6">
//           Incoming {isAudio ? "audio" : "video"} call…
//         </p>
//         <div className="flex justify-center gap-4">
//           <button
//             onClick={onReject}
//             className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700"
//             title="Reject"
//           >
//             <FiPhoneOff size={22} />
//           </button>
//           <button
//             onClick={onAccept}
//             className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700"
//             title="Accept"
//           >
//             {isAudio ? <BiPhoneCall size={22} /> : <FiVideo size={22} />}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ---------------------------------------------------------------------------
// // Chat
// // ---------------------------------------------------------------------------
// const Chat = () => {
//   const currentUser = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);
//   const myId = currentUser?.id;
//   const token =
//     typeof window !== "undefined"
//       ? localStorage.getItem("token") ||
//         localStorage.getItem("employeeJwt")
//       : null;

//   const {
//     callState,
//     signalingState,
//     callType,
//     incomingCall,
//     localStream,
//     remoteStream,
//     muted,
//     cameraOff,
//     peerName,
//     mediaError,
//     startCall,
//     acceptCall,
//     rejectCall,
//     endCall,
//     toggleMute,
//     toggleCamera,
//   } = useWebRTC({ userId: myId, token, wsBase: WS_CHAT_URL });

//   const [contacts, setContacts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [selectedPersonId, setSelectedPersonId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [showIcons, setShowIcons] = useState(false);

//   const [loadingContacts, setLoadingContacts] = useState(true);
//   const [loadingHistory, setLoadingHistory] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState("");

//   const [showNewChatModal, setShowNewChatModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false);

//   const [prefs, setPrefs] = useState(() => {
//     try {
//       return {
//         notifications: true,
//         sound: true,
//         enterToSend: true,
//         readReceipts: true,
//         ...JSON.parse(localStorage.getItem("chat.settings") || "{}"),
//       };
//     } catch {
//       return {
//         notifications: true,
//         sound: true,
//         enterToSend: true,
//         readReceipts: true,
//       };
//     }
//   });

//   const fileInputRef = useRef(null);
//   const scrollRef = useRef(null);

//   const selectedPerson = useMemo(
//     () => contacts.find((c) => c.id === selectedPersonId) || null,
//     [contacts, selectedPersonId]
//   );

//   useEffect(() => {
//     localStorage.setItem("chat.settings", JSON.stringify(prefs));
//   }, [prefs]);

//   const loadContacts = useCallback(async ({ silent = false } = {}) => {
//     if (!silent) {
//       setLoadingContacts(true);
//       setError("");
//     }
//     try {
//       const { data } = await chatAPI.contacts();
//       setContacts(data || []);
//     } catch (e) {
//       if (!silent) setError(errMsg(e));
//     } finally {
//       if (!silent) setLoadingContacts(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadContacts();
//   }, [loadContacts]);

//   useEffect(() => {
//     const id = setInterval(
//       () => loadContacts({ silent: true }),
//       CONTACTS_POLL_MS
//     );
//     return () => clearInterval(id);
//   }, [loadContacts]);

//   useEffect(() => {
//     const beat = () => chatAPI.heartbeat().catch(() => {});
//     beat();
//     const id = setInterval(beat, HEARTBEAT_MS);
//     return () => clearInterval(id);
//   }, []);

//   useEffect(() => {
//     if (!selectedPersonId && contacts.length > 0) {
//       const first = contacts.find((c) => String(c.id) !== String(myId));
//       if (first) setSelectedPersonId(first.id);
//     }
//   }, [contacts, selectedPersonId, myId]);

//   const filteredContacts = useMemo(() => {
//     let list = contacts;
//     if (myId != null) {
//       list = list.filter((c) => String(c.id) !== String(myId));
//     }
//     const q = searchTerm.trim().toLowerCase();
//     if (q) list = list.filter((c) => (c.name || "").toLowerCase().includes(q));
//     if (statusFilter === "online") list = list.filter((c) => c.online);
//     else if (statusFilter === "offline") list = list.filter((c) => !c.online);
//     return list;
//   }, [contacts, searchTerm, statusFilter, myId]);

//   const loadHistory = useCallback(
//     async (otherId, { silent = false } = {}) => {
//       if (!otherId) return;
//       if (!silent) setLoadingHistory(true);
//       try {
//         const { data } = await chatAPI.history(otherId, { limit: 200 });
//         setMessages(data || []);
//         setContacts((prev) =>
//           prev.map((c) =>
//             c.id === otherId ? { ...c, unread_count: 0, unreadCount: 0 } : c
//           )
//         );
//         if (!silent) chatAPI.markRead(otherId).catch(() => {});
//       } catch (e) {
//         if (!silent) setError(errMsg(e));
//       } finally {
//         if (!silent) setLoadingHistory(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     if (!selectedPersonId) return;
//     loadHistory(selectedPersonId);
//   }, [selectedPersonId, loadHistory]);

//   useEffect(() => {
//     if (!selectedPersonId) return;
//     const id = setInterval(
//       () => loadHistory(selectedPersonId, { silent: true }),
//       POLL_INTERVAL_MS
//     );
//     return () => clearInterval(id);
//   }, [selectedPersonId, loadHistory]);

//   useEffect(() => {
//     const el = scrollRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   const sendFormData = async (fd) => {
//     setSending(true);
//     setError("");
//     try {
//       await chatAPI.send(fd);
//       setNewMessage("");
//       await loadHistory(selectedPersonId, { silent: true });
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleSendMessage = async (e) => {
//     if (e.key !== "Enter" || e.shiftKey) return;
//     const text = newMessage.trim();
//     if (!text || !selectedPersonId || sending) return;
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     fd.append("content", text);
//     await sendFormData(fd);
//   };

//   const handleAddFile = () => fileInputRef.current?.click();

//   const handleFileChange = async (e) => {
//     const file = e.target.files?.[0];
//     e.target.value = "";
//     if (!file || !selectedPersonId || sending) return;
//     if (file.size > MAX_FILE_SIZE) {
//       setError("File exceeds the 20 MB limit");
//       return;
//     }
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     const text = newMessage.trim();
//     if (text) fd.append("content", text);
//     fd.append("file", file);
//     await sendFormData(fd);
//   };

//   const handleInsertLink = () => {
//     if (!selectedPersonId) return;
//     const url = window.prompt("Paste URL to send:");
//     if (!url) return;
//     const trimmed = url.trim();
//     if (!/^https?:\/\//i.test(trimmed)) {
//       setError("URL must start with http:// or https://");
//       return;
//     }
//     const combined = newMessage.trim()
//       ? `${newMessage.trim()} ${trimmed}`
//       : trimmed;
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     fd.append("content", combined);
//     sendFormData(fd);
//   };

//   const handleStartCall = async (kind) => {
//     if (!selectedPerson) return;
//     try {
//       await startCall(selectedPerson.id, selectedPerson.name, {
//         callType: kind,
//       });
//     } catch (e) {
//       setError(
//         e?.message || "Could not start the call. Check camera permissions."
//       );
//       setTimeout(() => setError(""), 5000);
//     }
//   };

//   const isMine = (m) => m.sender_id === myId;

//   const renderAttachment = (m) => {
//     const url = m.file_url;
//     const name = m.file_name || "file";
//     const isImage = (m.file_type || "").startsWith("image/");
//     if (isImage) {
//       return (
//         <img
//           src={url}
//           alt={name}
//           className="max-w-[240px] md:max-w-xs rounded-lg border border-[#E65F2B] shadow-md cursor-pointer"
//           onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
//         />
//       );
//     }
//     return (
//       <a
//         href={url}
//         target="_blank"
//         rel="noopener noreferrer"
//         download={name}
//         className="flex items-center gap-2 p-2 border border-[#E65F2B] rounded-lg shadow-md bg-gray-50 text-sm"
//       >
//         <span className="text-xl">{fileIcon(name, m.file_type)}</span>
//         <span className="font-medium break-all">{name}</span>
//       </a>
//     );
//   };

//   const openChatWith = (person) => {
//     setSelectedPersonId(person.id);
//     setShowNewChatModal(false);
//   };

//   const showCallModal = [
//     "calling",
//     "connected",
//     "unavailable",
//     "no-answer",
//     "failed",
//     "ended",
//   ].includes(callState);
//   const showIncomingModal = !!incomingCall && callState === "ringing";
//   const canCall =
//     selectedPerson && callState === "idle" && signalingState === "open";

//   const signalingLabel =
//     signalingState === "open"
//       ? null
//       : signalingState === "closed"
//       ? "Call service offline — retrying…"
//       : "Connecting call service…";

//   return (
//     <div className="mt-4 w-auto p-4 h-auto">
//       <div className="flex items-center justify-between">
//         <h2 className="text-[#e65f2b] font-bold text-sm lg:text-lg">Chat</h2>
//         {signalingLabel && (
//           <span
//             className={`text-xs font-medium px-2 py-1 rounded ${
//               signalingState === "closed"
//                 ? "bg-red-100 text-red-700"
//                 : "bg-yellow-100 text-yellow-800"
//             }`}
//           >
//             {signalingLabel}
//           </span>
//         )}
//       </div>

//       {(error || mediaError) && (
//         <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {mediaError || error}
//         </div>
//       )}

//       <div className="md:flex w-full mt-4 gap-1">
//         {/* Sidebar */}
//         <div className="flex border-r-2 flex-col bg-white overflow-y-auto h-[560px] w-auto md:w-[300px] p-3 shadow-md">
//           <div className="flex flex-row justify-center items-center">
//             <IoSearchSharp className="bg-[#E65F2B] rounded-l text-white w-[47px] h-full p-3" />
//             <input
//               className="rounded-r w-5/6 h-full p-3 border border-[#E65F2B] bg-opacity-20 focus:outline-none"
//               type="text"
//               placeholder="search here...."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>

//           <button
//             onClick={() => setShowNewChatModal(true)}
//             className="mt-2 w-full bg-[#E65F2B] text-white text-sm font-medium p-2 rounded hover:bg-[#d04a1a] transition"
//           >
//             + New Chat
//           </button>

//           <div className="mt-3 flex justify-between border rounded overflow-hidden text-xs">
//             {[
//               { key: "all", label: "All" },
//               { key: "online", label: "Online" },
//               { key: "offline", label: "Offline" },
//             ].map((f) => (
//               <button
//                 key={f.key}
//                 onClick={() => setStatusFilter(f.key)}
//                 className={`flex-1 p-2 font-medium ${
//                   statusFilter === f.key
//                     ? "bg-[#E65F2B] text-white"
//                     : "bg-gray-50 text-gray-600 hover:bg-gray-100"
//                 }`}
//               >
//                 {f.label}
//               </button>
//             ))}
//           </div>

//           <div className="mt-3">
//             {loadingContacts && (
//               <p className="text-sm text-gray-500 text-center py-4">
//                 Loading contacts…
//               </p>
//             )}
//             {!loadingContacts && filteredContacts.length === 0 && (
//               <p className="text-sm text-gray-500 text-center py-4">
//                 No contacts found.
//               </p>
//             )}
//             {filteredContacts.map((person) => {
//               const active = selectedPersonId === person.id;
//               const unread = person.unread_count ?? person.unreadCount ?? 0;
//               return (
//                 <button
//                   key={person.id}
//                   onClick={() => setSelectedPersonId(person.id)}
//                   className="w-full text-left"
//                 >
//                   <div
//                     className={`cursor-pointer flex items-center py-2 border-b transition ${
//                       active ? "bg-orange-50" : "hover:bg-gray-50"
//                     }`}
//                   >
//                     <div className="relative">
//                       <img
//                         src={avatarFor(person)}
//                         alt={person.name}
//                         className="w-10 h-10 rounded-full mr-3 object-cover"
//                       />
//                       <span
//                         className={`absolute bottom-0 right-2 w-2.5 h-2.5 rounded-full border border-white ${
//                           person.online ? "bg-[#1D7616]" : "bg-gray-400"
//                         }`}
//                       />
//                     </div>
//                     <div className="flex flex-col items-start flex-1 min-w-0">
//                       <span className="font-medium text-[#2A546D] truncate">
//                         {person.name}
//                       </span>
//                       <span className="flex justify-start items-center gap-1 text-xs text-gray-500">
//                         {person.online ? "online" : "offline"}
//                         {person.role ? ` · ${person.role}` : ""}
//                       </span>
//                     </div>
//                     {unread > 0 && (
//                       <span className="ml-2 bg-[#E65F2B] text-white text-xs px-2 py-0.5 rounded-full">
//                         {unread}
//                       </span>
//                     )}
//                   </div>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Main */}
//         <div className="flex flex-col w-auto md:w-full h-auto gap-1 md:mt-0 mt-4 shadow-md">
//           <div className="bg-white flex justify-between items-center h-[60px] border-b-2">
//             {selectedPerson ? (
//               <div className="flex items-center p-2 py-1">
//                 <img
//                   src={avatarFor(selectedPerson)}
//                   alt={selectedPerson.name}
//                   className="w-10 h-10 rounded-full mr-3 object-cover"
//                 />
//                 <div className="flex flex-col items-start">
//                   <span className="font-semibold text-[#2A546D]">
//                     {selectedPerson.name}
//                   </span>
//                   <span className="flex justify-start items-center gap-1 text-xs text-gray-500">
//                     <span
//                       className={`ml-1 w-2 h-2 rounded-full ${
//                         selectedPerson.online
//                           ? "bg-[#1D7616]"
//                           : "bg-gray-400"
//                       }`}
//                     />
//                     {selectedPerson.online ? "online" : "offline"}
//                   </span>
//                 </div>
//               </div>
//             ) : (
//               <div className="p-3 text-gray-500 text-sm">
//                 Select a contact to start chatting
//               </div>
//             )}

//             <div className="hidden md:flex flex-row gap-x-2 mr-6">
//               <button
//                 title={canCall ? "Audio Call" : "Audio call unavailable"}
//                 onClick={() => handleStartCall("audio")}
//                 disabled={!canCall}
//                 className="disabled:opacity-40 disabled:cursor-not-allowed"
//               >
//                 <BiPhoneCall className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button
//                 title={canCall ? "Video Call" : "Video call unavailable"}
//                 onClick={() => handleStartCall("video")}
//                 disabled={!canCall}
//                 className="disabled:opacity-40 disabled:cursor-not-allowed"
//               >
//                 <BiVideo className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button
//                 title="Settings"
//                 onClick={() => setShowSettingsModal(true)}
//               >
//                 <FiSettings className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//               <button
//                 title="Help"
//                 onClick={() => alert("Contact support for help.")}
//               >
//                 <IoMdHelpCircleOutline className="bg-orange-500 w-[35px] h-[32px] p-[4px] rounded text-white" />
//               </button>
//             </div>

//             <div className="md:hidden flex items-center relative">
//               <button onClick={() => setShowIcons(!showIcons)}>
//                 <BsThreeDotsVertical className="mr-2 bg-orange-500 h-[24px] w-[26px] p-[4px] rounded text-white" />
//               </button>
//               {showIcons && (
//                 <div className="absolute top-10 right-2 z-50 bg-white border rounded shadow-md">
//                   <button
//                     className="block w-full p-2 disabled:opacity-50"
//                     onClick={() => {
//                       handleStartCall("audio");
//                       setShowIcons(false);
//                     }}
//                     disabled={!canCall}
//                   >
//                     <BiPhoneCall className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button
//                     className="block w-full p-2 disabled:opacity-50"
//                     onClick={() => {
//                       handleStartCall("video");
//                       setShowIcons(false);
//                     }}
//                     disabled={!canCall}
//                   >
//                     <BiVideo className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button
//                     className="block w-full p-2"
//                     onClick={() => {
//                       setShowSettingsModal(true);
//                       setShowIcons(false);
//                     }}
//                   >
//                     <FiSettings className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                   <button
//                     className="block w-full p-2"
//                     onClick={() => {
//                       alert("Contact support for help.");
//                       setShowIcons(false);
//                     }}
//                   >
//                     <IoMdHelpCircleOutline className="bg-orange-500 h-[32px] w-[32px] p-[4px] rounded text-white" />
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="bg-white p-3 flex-grow">
//             <div
//               ref={scrollRef}
//               className="h-[400px] overflow-y-auto mb-3 px-2"
//             >
//               {loadingHistory && (
//                 <p className="text-sm text-gray-500 text-center py-4">
//                   Loading messages…
//                 </p>
//               )}
//               {!loadingHistory && messages.length === 0 && selectedPerson && (
//                 <p className="text-sm text-gray-500 text-center py-4">
//                   No messages yet. Say hi 👋
//                 </p>
//               )}
//               {messages.map((m) => {
//                 const mine = isMine(m);
//                 return (
//                   <div
//                     key={m.id}
//                     className={`flex gap-x-3 p-2 my-1 ${
//                       mine ? "flex-row-reverse" : "flex-row"
//                     }`}
//                   >
//                     <img
//                       src={
//                         mine
//                           ? avatarFor(currentUser)
//                           : avatarFor(selectedPerson)
//                       }
//                       alt=""
//                       className="w-[40px] h-[40px] rounded-full object-cover flex-shrink-0"
//                     />
//                     <div
//                       className={`flex flex-col max-w-[75%] ${
//                         mine ? "items-end" : "items-start"
//                       }`}
//                     >
//                       {m.file_url && (
//                         <div className="mb-1">{renderAttachment(m)}</div>
//                       )}
//                       {m.content && (
//                         <div
//                           className={`inline-block px-4 py-2 rounded-lg text-sm break-words whitespace-pre-wrap ${
//                             mine
//                               ? "bg-[#E65F2B] text-white"
//                               : "bg-gray-100 border border-gray-200 text-black"
//                           }`}
//                         >
//                           {renderTextWithLinks(m.content)}
//                         </div>
//                       )}
//                       <span className="text-[10px] text-gray-400 mt-1">
//                         {timeOf(m.created_at)}
//                         {mine && m.is_read ? " · Read" : ""}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {selectedPerson && (
//               <div className="flex items-center justify-between w-auto">
//                 <input
//                   className="flex-grow md:w-auto w-5/6 p-2 border focus:outline-[#e65f2b] rounded"
//                   type="text"
//                   placeholder={sending ? "Sending…" : "Type a message..."}
//                   value={newMessage}
//                   disabled={sending}
//                   onChange={(e) => setNewMessage(e.target.value)}
//                   onKeyDown={handleSendMessage}
//                 />
//                 <button
//                   className="p-2 ml-2 md:w-auto w-1/6 disabled:opacity-50"
//                   onClick={handleAddFile}
//                   disabled={sending}
//                   title="Attach file"
//                 >
//                   <RiAddCircleLine className="text-[#e65f2b] h-[30px] w-[30px]" />
//                 </button>
//                 <button
//                   className="p-2 md:w-auto disabled:opacity-50"
//                   onClick={handleInsertLink}
//                   disabled={sending}
//                   title="Send link"
//                 >
//                   <RiLink className="text-[#e65f2b] h-[26px] w-[26px]" />
//                 </button>
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   style={{ display: "none" }}
//                   onChange={handleFileChange}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {showCallModal && (
//         <CallModal
//           callState={callState}
//           callType={callType}
//           peerName={peerName}
//           localStream={localStream}
//           remoteStream={remoteStream}
//           muted={muted}
//           cameraOff={cameraOff}
//           mediaError={mediaError}
//           onToggleMute={toggleMute}
//           onToggleCamera={toggleCamera}
//           onEnd={endCall}
//         />
//       )}

//       {showIncomingModal && (
//         <IncomingCallModal
//           incoming={incomingCall}
//           onAccept={acceptCall}
//           onReject={rejectCall}
//         />
//       )}

//       {showNewChatModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white w-[90%] md:w-[500px] max-h-[80vh] rounded-lg shadow-xl flex flex-col">
//             <div className="flex justify-between items-center p-4 border-b">
//               <h2 className="text-lg font-semibold text-[#2A546D]">
//                 New Chat
//               </h2>
//               <button
//                 onClick={() => setShowNewChatModal(false)}
//                 className="text-gray-500 hover:text-black"
//               >
//                 <FiX size={20} />
//               </button>
//             </div>
//             <div className="p-3">
//               <input
//                 type="text"
//                 placeholder="Search employee by name..."
//                 className="w-full p-2 border rounded focus:outline-[#E65F2B]"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {filteredContacts.length === 0 && (
//                 <p className="text-center text-gray-500 py-4 text-sm">
//                   No matches.
//                 </p>
//               )}
//               {filteredContacts.map((person) => (
//                 <button
//                   key={person.id}
//                   onClick={() => openChatWith(person)}
//                   className="w-full text-left px-4 py-2 hover:bg-orange-50 flex items-center"
//                 >
//                   <img
//                     src={avatarFor(person)}
//                     alt={person.name}
//                     className="w-9 h-9 rounded-full mr-3 object-cover"
//                   />
//                   <div className="flex-1">
//                     <p className="font-medium text-[#2A546D]">
//                       {person.name}
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       {person.role} · {person.online ? "online" : "offline"}
//                     </p>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {showSettingsModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white w-[90%] md:w-[450px] rounded-lg shadow-xl">
//             <div className="flex justify-between items-center p-4 border-b">
//               <h2 className="text-lg font-semibold text-[#2A546D]">
//                 Chat Settings
//               </h2>
//               <button
//                 onClick={() => setShowSettingsModal(false)}
//                 className="text-gray-500 hover:text-black"
//               >
//                 <FiX size={20} />
//               </button>
//             </div>
//             <div className="p-4 space-y-3">
//               {[
//                 { key: "notifications", label: "Desktop notifications" },
//                 { key: "sound", label: "Sound" },
//                 { key: "enterToSend", label: "Press Enter to send" },
//                 { key: "readReceipts", label: "Read receipts" },
//               ].map(({ key, label }) => (
//                 <div key={key} className="flex items-center justify-between">
//                   <span className="text-sm text-gray-700">{label}</span>
//                   <button
//                     onClick={() =>
//                       setPrefs((p) => ({ ...p, [key]: !p[key] }))
//                     }
//                     className={`px-3 py-1 rounded text-sm font-medium ${
//                       prefs[key]
//                         ? "bg-green-100 text-green-700"
//                         : "bg-gray-100 text-gray-600"
//                     }`}
//                   >
//                     {prefs[key] ? "On" : "Off"}
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Chat;







// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import {
//   FiSearch, FiPlus, FiX, FiPhoneOff, FiVideo, FiVideoOff,
//   FiPhone, FiPaperclip, FiLink, FiSettings, FiInfo, FiSend,
//   FiHelpCircle, FiMoreVertical, FiInbox, FiCheck,
// } from "react-icons/fi";
// import {
//   BiVideo, BiPhoneCall, BiMicrophone, BiMicrophoneOff,
// } from "react-icons/bi";
// import { chatAPI, WS_CHAT_URL } from "../../../services/api";
// import useWebRTC from "../../../hooks/useWebRTC";
// import { useTheme } from "../../../context/ThemeContext";

// // ─────────────────────────────────────────────────────────────────
// // Constants & helpers
// // ─────────────────────────────────────────────────────────────────
// const MAX_FILE_SIZE = 20 * 1024 * 1024;
// const POLL_INTERVAL_MS = 4000;
// const CONTACTS_POLL_MS = 15000;
// const HEARTBEAT_MS = 60000;

// const URL_ONLY_RE = /^(https?:\/\/[^\s<>"']+)$/;
// const URL_SPLIT_RE = /(https?:\/\/[^\s<>"']+)/g;

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const avatarFor = (user, primaryHex = "#0098F1") => {
//   if (user?.profileImage) return user.profileImage;
//   if (user?.profile_image) return user.profile_image;
//   const hex = (primaryHex || "#0098F1").replace("#", "");
//   return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
//     user?.name || "?"
//   )}`;
// };

// const timeOf = (iso) =>
//   iso
//     ? new Date(iso).toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//       })
//     : "";

// const fileIcon = (fileName, fileType) => {
//   const name = (fileName || "").toLowerCase();
//   const type = (fileType || "").toLowerCase();
//   if (type.startsWith("image/")) return "🖼️";
//   if (name.endsWith(".pdf") || type.includes("pdf")) return "📄";
//   if (/\.(doc|docx)$/.test(name) || type.includes("word")) return "📝";
//   if (/\.(xls|xlsx)$/.test(name) || type.includes("excel")) return "📊";
//   if (/\.(ppt|pptx)$/.test(name) || type.includes("powerpoint")) return "📽️";
//   if (/\.(zip|rar|7z)$/.test(name) || type.includes("zip")) return "🗜️";
//   return "📎";
// };

// const renderTextWithLinks = (text) => {
//   if (!text) return null;
//   const parts = text.split(URL_SPLIT_RE);
//   return parts.map((part, i) => {
//     if (URL_ONLY_RE.test(part)) {
//       return (
//         <a
//           key={i}
//           href={part}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="underline break-all hover:opacity-80 transition-opacity"
//         >
//           {part}
//         </a>
//       );
//     }
//     return <span key={i}>{part}</span>;
//   });
// };

// // ─────────────────────────────────────────────────────────────────
// // CallModal — dark cinematic with theme mesh
// // ─────────────────────────────────────────────────────────────────
// const CallModal = ({
//   callState, callType, peerName, localStream, remoteStream,
//   muted, cameraOff, mediaError, onToggleMute, onToggleCamera, onEnd,
// }) => {
//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const isAudio = callType === "audio";

//   useEffect(() => {
//     if (localVideoRef.current && localStream) {
//       localVideoRef.current.srcObject = localStream;
//     }
//   }, [localStream]);

//   useEffect(() => {
//     if (remoteVideoRef.current && remoteStream) {
//       remoteVideoRef.current.srcObject = remoteStream;
//     }
//   }, [remoteStream]);

//   const statusText =
//     callState === "calling" ? `Calling ${peerName}…`
//     : callState === "connected" ? `Connected to ${peerName}`
//     : callState === "unavailable" ? `${peerName} is offline`
//     : callState === "no-answer" ? `${peerName} did not answer`
//     : callState === "failed" ? `Call failed — connection lost`
//     : callState === "ended" ? `Call ended`
//     : isAudio ? `Audio call with ${peerName}`
//     : `Video call with ${peerName}`;

//   const isTerminal = ["unavailable", "no-answer", "failed", "ended"].includes(callState);

//   return (
//     <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
//       <div
//         className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden border border-white/10"
//         style={{ background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)" }}
//       >
//         {/* Mesh glows */}
//         <div
//           className="absolute -top-32 -right-20 w-[400px] h-[400px] rounded-full blur-[90px] pointer-events-none"
//           style={{ background: "rgba(var(--primary-rgb), 0.45)" }}
//         />
//         <div
//           className="absolute -bottom-32 -left-20 w-[380px] h-[380px] rounded-full blur-[100px] pointer-events-none"
//           style={{ background: "rgba(var(--primary-hover-rgb, var(--primary-rgb)), 0.35)" }}
//         />

//         {/* Media area */}
//         <div className="relative w-full h-full flex items-center justify-center">
//           {isAudio ? (
//             <div className="flex flex-col items-center text-white">
//               <div
//                 className="w-32 h-32 rounded-full flex items-center justify-center text-5xl mb-5 shadow-2xl border border-white/20"
//                 style={{ background: "rgba(var(--primary-rgb), 0.9)" }}
//               >
//                 {peerName?.[0]?.toUpperCase() || "?"}
//               </div>
//               <p className="text-lg font-semibold">{statusText}</p>
//               {remoteStream && (
//                 <audio
//                   autoPlay
//                   playsInline
//                   ref={(el) => { if (el && remoteStream) el.srcObject = remoteStream; }}
//                 />
//               )}
//             </div>
//           ) : remoteStream ? (
//             <video
//               ref={remoteVideoRef}
//               autoPlay
//               playsInline
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="flex flex-col items-center text-white">
//               <div
//                 className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-4 shadow-2xl border border-white/20"
//                 style={{ background: "rgba(var(--primary-rgb), 0.9)" }}
//               >
//                 {peerName?.[0]?.toUpperCase() || "?"}
//               </div>
//               <p className="text-base text-center px-4 text-white/80">{statusText}</p>
//             </div>
//           )}

//           {!isAudio && localStream && !isTerminal && (
//             <video
//               ref={localVideoRef}
//               autoPlay
//               playsInline
//               muted
//               className="absolute bottom-24 right-6 w-40 h-28 md:w-56 md:h-40 object-cover rounded-2xl border-2 border-white/20 shadow-2xl bg-black"
//             />
//           )}
//         </div>

//         {/* Status pill */}
//         <div className="absolute top-4 left-4 text-white text-[11px] font-bold uppercase tracking-wider bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
//           {statusText}
//         </div>

//         {mediaError && (
//           <div className="absolute top-16 left-4 right-4 bg-rose-500/90 text-white text-xs md:text-sm p-2.5 rounded-lg backdrop-blur-sm">
//             {mediaError}
//           </div>
//         )}

//         {/* Controls */}
//         {!isTerminal && (
//           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
//             <button
//               onClick={onToggleMute}
//               title={muted ? "Unmute" : "Mute"}
//               className={`w-14 h-14 rounded-full flex items-center justify-center text-white backdrop-blur-md border border-white/20 transition-all active:scale-95 ${
//                 muted
//                   ? "bg-rose-500 hover:bg-rose-600"
//                   : "bg-white/10 hover:bg-white/20"
//               }`}
//             >
//               {muted ? <BiMicrophoneOff size={22} /> : <BiMicrophone size={22} />}
//             </button>
//             {!isAudio && (
//               <button
//                 onClick={onToggleCamera}
//                 title={cameraOff ? "Turn camera on" : "Turn camera off"}
//                 className={`w-14 h-14 rounded-full flex items-center justify-center text-white backdrop-blur-md border border-white/20 transition-all active:scale-95 ${
//                   cameraOff
//                     ? "bg-rose-500 hover:bg-rose-600"
//                     : "bg-white/10 hover:bg-white/20"
//                 }`}
//               >
//                 {cameraOff ? <FiVideoOff size={22} /> : <FiVideo size={22} />}
//               </button>
//             )}
//             <button
//               onClick={onEnd}
//               title="End call"
//               className="w-14 h-14 rounded-full flex items-center justify-center text-white bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-500/40 transition-all active:scale-95"
//             >
//               <FiPhoneOff size={22} />
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // ─────────────────────────────────────────────────────────────────
// // IncomingCallModal
// // ─────────────────────────────────────────────────────────────────
// const IncomingCallModal = ({ incoming, onAccept, onReject }) => {
//   if (!incoming) return null;
//   const isAudio = incoming.callType === "audio";
//   return (
//     <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
//       <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center animate-in zoom-in-95 duration-200">
//         <div
//           className="w-24 h-24 rounded-full mx-auto flex items-center justify-center text-4xl mb-4 shadow-lg border-4 border-white"
//           style={{ background: "rgba(var(--primary-rgb), 0.9)", color: "white" }}
//         >
//           {incoming.fromName?.[0]?.toUpperCase() || "?"}
//         </div>
//         <h3 className="text-xl font-bold text-slate-900">{incoming.fromName}</h3>
//         <p className="text-sm text-slate-500 mb-8 mt-1">
//           Incoming {isAudio ? "audio" : "video"} call…
//         </p>
//         <div className="flex justify-center gap-6">
//           <button
//             onClick={onReject}
//             className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center hover:bg-rose-200 active:scale-95 transition-all"
//             title="Reject"
//           >
//             <FiPhoneOff size={22} />
//           </button>
//           <button
//             onClick={onAccept}
//             className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 shadow-lg shadow-emerald-500/30 active:scale-95 transition-all"
//             title="Accept"
//           >
//             {isAudio ? <BiPhoneCall size={22} /> : <FiVideo size={22} />}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ─────────────────────────────────────────────────────────────────
// // Chat
// // ─────────────────────────────────────────────────────────────────
// const Chat = () => {
//   const { themes, theme } = useTheme();
//   const primaryHex = themes[theme]?.primary || "#0098F1";

//   const currentUser = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);
//   const myId = currentUser?.id;
//   const token =
//     typeof window !== "undefined"
//       ? localStorage.getItem("token") || localStorage.getItem("employeeJwt")
//       : null;

//   const {
//     callState, signalingState, callType, incomingCall, localStream,
//     remoteStream, muted, cameraOff, peerName, mediaError,
//     startCall, acceptCall, rejectCall, endCall, toggleMute, toggleCamera,
//   } = useWebRTC({ userId: myId, token, wsBase: WS_CHAT_URL });

//   const [contacts, setContacts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [selectedPersonId, setSelectedPersonId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [showIcons, setShowIcons] = useState(false);

//   const [loadingContacts, setLoadingContacts] = useState(true);
//   const [loadingHistory, setLoadingHistory] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState("");

//   const [showNewChatModal, setShowNewChatModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false);

//   const [prefs, setPrefs] = useState(() => {
//     try {
//       return {
//         notifications: true, sound: true, enterToSend: true, readReceipts: true,
//         ...JSON.parse(localStorage.getItem("chat.settings") || "{}"),
//       };
//     } catch {
//       return { notifications: true, sound: true, enterToSend: true, readReceipts: true };
//     }
//   });

//   const fileInputRef = useRef(null);
//   const scrollRef = useRef(null);

//   const selectedPerson = useMemo(
//     () => contacts.find((c) => c.id === selectedPersonId) || null,
//     [contacts, selectedPersonId]
//   );

//   useEffect(() => {
//     localStorage.setItem("chat.settings", JSON.stringify(prefs));
//   }, [prefs]);

//   // Data loading
//   const loadContacts = useCallback(async ({ silent = false } = {}) => {
//     if (!silent) { setLoadingContacts(true); setError(""); }
//     try {
//       const { data } = await chatAPI.contacts();
//       setContacts(data || []);
//     } catch (e) {
//       if (!silent) setError(errMsg(e));
//     } finally {
//       if (!silent) setLoadingContacts(false);
//     }
//   }, []);

//   useEffect(() => { loadContacts(); }, [loadContacts]);
//   useEffect(() => {
//     const id = setInterval(() => loadContacts({ silent: true }), CONTACTS_POLL_MS);
//     return () => clearInterval(id);
//   }, [loadContacts]);
//   useEffect(() => {
//     const beat = () => chatAPI.heartbeat().catch(() => {});
//     beat();
//     const id = setInterval(beat, HEARTBEAT_MS);
//     return () => clearInterval(id);
//   }, []);

//   useEffect(() => {
//     if (!selectedPersonId && contacts.length > 0) {
//       const first = contacts.find((c) => String(c.id) !== String(myId));
//       if (first) setSelectedPersonId(first.id);
//     }
//   }, [contacts, selectedPersonId, myId]);

//   const filteredContacts = useMemo(() => {
//     let list = contacts;
//     if (myId != null) {
//       list = list.filter((c) => String(c.id) !== String(myId));
//     }
//     const q = searchTerm.trim().toLowerCase();
//     if (q) list = list.filter((c) => (c.name || "").toLowerCase().includes(q));
//     if (statusFilter === "online") list = list.filter((c) => c.online);
//     else if (statusFilter === "offline") list = list.filter((c) => !c.online);
//     return list;
//   }, [contacts, searchTerm, statusFilter, myId]);

//   const loadHistory = useCallback(async (otherId, { silent = false } = {}) => {
//     if (!otherId) return;
//     if (!silent) setLoadingHistory(true);
//     try {
//       const { data } = await chatAPI.history(otherId, { limit: 200 });
//       setMessages(data || []);
//       setContacts((prev) =>
//         prev.map((c) =>
//           c.id === otherId ? { ...c, unread_count: 0, unreadCount: 0 } : c
//         )
//       );
//       if (!silent) chatAPI.markRead(otherId).catch(() => {});
//     } catch (e) {
//       if (!silent) setError(errMsg(e));
//     } finally {
//       if (!silent) setLoadingHistory(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (selectedPersonId) loadHistory(selectedPersonId);
//   }, [selectedPersonId, loadHistory]);

//   useEffect(() => {
//     if (!selectedPersonId) return;
//     const id = setInterval(
//       () => loadHistory(selectedPersonId, { silent: true }),
//       POLL_INTERVAL_MS
//     );
//     return () => clearInterval(id);
//   }, [selectedPersonId, loadHistory]);

//   useEffect(() => {
//     const el = scrollRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   const sendFormData = async (fd) => {
//     setSending(true); setError("");
//     try {
//       await chatAPI.send(fd);
//       setNewMessage("");
//       await loadHistory(selectedPersonId, { silent: true });
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleSendMessage = async (e) => {
//     if (e.key !== "Enter" || e.shiftKey) return;
//     const text = newMessage.trim();
//     if (!text || !selectedPersonId || sending) return;
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     fd.append("content", text);
//     await sendFormData(fd);
//   };

//   const handleAddFile = () => fileInputRef.current?.click();

//   const handleFileChange = async (e) => {
//     const file = e.target.files?.[0];
//     e.target.value = "";
//     if (!file || !selectedPersonId || sending) return;
//     if (file.size > MAX_FILE_SIZE) {
//       setError("File exceeds the 20 MB limit");
//       return;
//     }
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     const text = newMessage.trim();
//     if (text) fd.append("content", text);
//     fd.append("file", file);
//     await sendFormData(fd);
//   };

//   const handleInsertLink = () => {
//     if (!selectedPersonId) return;
//     const url = window.prompt("Paste URL to send:");
//     if (!url) return;
//     const trimmed = url.trim();
//     if (!/^https?:\/\//i.test(trimmed)) {
//       setError("URL must start with http:// or https://");
//       return;
//     }
//     const combined = newMessage.trim() ? `${newMessage.trim()} ${trimmed}` : trimmed;
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     fd.append("content", combined);
//     sendFormData(fd);
//   };

//   const handleStartCall = async (kind) => {
//     if (!selectedPerson) return;
//     try {
//       await startCall(selectedPerson.id, selectedPerson.name, { callType: kind });
//     } catch (e) {
//       setError(e?.message || "Could not start the call. Check camera permissions.");
//       setTimeout(() => setError(""), 5000);
//     }
//   };

//   const isMine = (m) => m.sender_id === myId;

//   const renderAttachment = (m) => {
//     const url = m.file_url;
//     const name = m.file_name || "file";
//     const isImage = (m.file_type || "").startsWith("image/");
//     if (isImage) {
//       return (
//         <img
//           src={url}
//           alt={name}
//           className="max-w-[240px] md:max-w-xs rounded-2xl border border-white/50 shadow-md cursor-pointer hover:opacity-90 transition-opacity"
//           onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
//         />
//       );
//     }
//     return (
//       <a
//         href={url}
//         target="_blank"
//         rel="noopener noreferrer"
//         download={name}
//         className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors"
//       >
//         <span className="text-2xl">{fileIcon(name, m.file_type)}</span>
//         <span className="text-[12px] font-semibold text-slate-800 break-all">
//           {name}
//         </span>
//       </a>
//     );
//   };

//   const openChatWith = (person) => {
//     setSelectedPersonId(person.id);
//     setShowNewChatModal(false);
//   };

//   const showCallModal = ["calling", "connected", "unavailable", "no-answer", "failed", "ended"].includes(callState);
//   const showIncomingModal = !!incomingCall && callState === "ringing";
//   const canCall = selectedPerson && callState === "idle" && signalingState === "open";

//   const signalingLabel =
//     signalingState === "open" ? null
//     : signalingState === "closed" ? "Call service offline — retrying…"
//     : "Connecting call service…";

//   return (
//     <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto pb-10">
//       {/* ─── Page Header ─── */}
//       <div className="flex flex-wrap justify-between items-end gap-3 mb-5">
//         <div>
//           <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
//             Employee · Messages
//           </p>
//           <h1 className="text-[28px] md:text-[32px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
//             Chat
//           </h1>
//           <p className="text-sm text-slate-500 mt-1">
//             Message your team, share files, and start calls.
//           </p>
//         </div>
//         {signalingLabel && (
//           <span
//             className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border ${
//               signalingState === "closed"
//                 ? "bg-rose-50 text-rose-700 border-rose-200"
//                 : "bg-amber-50 text-amber-700 border-amber-200"
//             }`}
//           >
//             {signalingLabel}
//           </span>
//         )}
//       </div>

//       {(error || mediaError) && (
//         <div className="mb-4 flex items-start gap-2 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
//           <FiInfo size={16} className="flex-shrink-0 mt-0.5" />
//           <span>{mediaError || error}</span>
//         </div>
//       )}

//       {/* ─── Chat Container ─── */}
//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex h-[calc(100vh-220px)] min-h-[560px]">

//         {/* ═══════ Sidebar ═══════ */}
//         <aside className="w-full md:w-80 border-r border-slate-200 flex flex-col flex-shrink-0 bg-slate-50/30">
//           {/* Search + New chat */}
//           <div className="p-3 border-b border-slate-200 space-y-2">
//             <div className="relative">
//               <FiSearch
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//                 size={14}
//               />
//               <input
//                 type="text"
//                 placeholder="Search contacts…"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full h-9 pl-9 pr-3 rounded-lg bg-white border border-slate-200 text-[13px] text-slate-800
//                            placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-ring
//                            transition-all"
//               />
//             </div>

//             <button
//               onClick={() => setShowNewChatModal(true)}
//               className="w-full flex items-center justify-center gap-1.5 h-9 bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-bold rounded-lg shadow-sm shadow-primary-sm transition-colors"
//             >
//               <FiPlus size={13} /> New Chat
//             </button>
//           </div>

//           {/* Filter tabs */}
//           <div className="px-3 py-2 border-b border-slate-200">
//             <div className="flex gap-0.5 p-0.5 bg-slate-100 rounded-lg">
//               {[
//                 { key: "all", label: "All" },
//                 { key: "online", label: "Online" },
//                 { key: "offline", label: "Offline" },
//               ].map((f) => (
//                 <button
//                   key={f.key}
//                   onClick={() => setStatusFilter(f.key)}
//                   className={`flex-1 py-1 rounded-md text-[11px] font-bold transition-all ${
//                     statusFilter === f.key
//                       ? "bg-white text-primary shadow-sm"
//                       : "text-slate-500 hover:text-slate-700"
//                   }`}
//                 >
//                   {f.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Contact list */}
//           <div className="flex-1 overflow-y-auto scrollbar-thin">
//             {loadingContacts && (
//               <p className="p-4 text-center text-[12px] text-slate-400">Loading contacts…</p>
//             )}
//             {!loadingContacts && filteredContacts.length === 0 && (
//               <p className="p-4 text-center text-[12px] text-slate-400">No contacts found.</p>
//             )}
//             {filteredContacts.map((person) => {
//               const active = selectedPersonId === person.id;
//               const unread = person.unread_count ?? person.unreadCount ?? 0;
//               return (
//                 <button
//                   key={person.id}
//                   onClick={() => setSelectedPersonId(person.id)}
//                   className={`w-full text-left p-2.5 border-b border-slate-100 transition-colors ${
//                     active
//                       ? "bg-primary-soft border-l-4 border-l-primary"
//                       : "hover:bg-white border-l-4 border-l-transparent"
//                   }`}
//                 >
//                   <div className="flex items-center gap-2.5">
//                     <div className="relative flex-shrink-0">
//                       <img
//                         src={avatarFor(person, primaryHex)}
//                         alt={person.name}
//                         className="w-10 h-10 rounded-full object-cover border border-white shadow-sm"
//                       />
//                       <span
//                         className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
//                           person.online ? "bg-emerald-500" : "bg-slate-300"
//                         }`}
//                       />
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p
//                         className={`text-[13px] font-bold truncate ${
//                           active ? "text-primary" : "text-slate-800"
//                         }`}
//                       >
//                         {person.name}
//                       </p>
//                       <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
//                         <span
//                           className={`w-1 h-1 rounded-full ${
//                             person.online ? "bg-emerald-500" : "bg-slate-300"
//                           }`}
//                         />
//                         {person.online ? "Online" : "Offline"}
//                         {person.role ? ` · ${person.role}` : ""}
//                       </p>
//                     </div>
//                     {unread > 0 && (
//                       <span className="bg-primary text-primary-foreground text-[10px] font-bold px-1.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full flex-shrink-0">
//                         {unread > 99 ? "99+" : unread}
//                       </span>
//                     )}
//                   </div>
//                 </button>
//               );
//             })}
//           </div>
//         </aside>

//         {/* ═══════ Main chat area ═══════ */}
//         <main className="hidden md:flex flex-1 flex-col bg-white">
//           {/* Header */}
//           <div className="h-16 px-5 border-b border-slate-200 flex justify-between items-center flex-shrink-0 bg-white">
//             {selectedPerson ? (
//               <div className="flex items-center gap-3">
//                 <div className="relative">
//                   <img
//                     src={avatarFor(selectedPerson, primaryHex)}
//                     alt={selectedPerson.name}
//                     className="w-9 h-9 rounded-full object-cover border border-white shadow-sm"
//                   />
//                   <span
//                     className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
//                       selectedPerson.online ? "bg-emerald-500" : "bg-slate-300"
//                     }`}
//                   />
//                 </div>
//                 <div>
//                   <p className="text-[14px] font-bold text-slate-900">
//                     {selectedPerson.name}
//                   </p>
//                   <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
//                     {selectedPerson.online ? "Online" : "Offline"}
//                     {selectedPerson.role ? ` · ${selectedPerson.role}` : ""}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div className="text-[13px] text-slate-400 font-medium">
//                 Select a contact to start chatting
//               </div>
//             )}

//             <div className="hidden md:flex items-center gap-1">
//               <button
//                 onClick={() => handleStartCall("audio")}
//                 disabled={!canCall}
//                 title={canCall ? "Audio Call" : "Audio call unavailable"}
//                 className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
//               >
//                 <FiPhone size={16} />
//               </button>
//               <button
//                 onClick={() => handleStartCall("video")}
//                 disabled={!canCall}
//                 title={canCall ? "Video Call" : "Video call unavailable"}
//                 className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
//               >
//                 <FiVideo size={16} />
//               </button>
//               <div className="w-px h-5 bg-slate-200 mx-1" />
//               <button
//                 onClick={() => setShowSettingsModal(true)}
//                 title="Settings"
//                 className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
//               >
//                 <FiSettings size={16} />
//               </button>
//               <button
//                 onClick={() => alert("Contact support for help.")}
//                 title="Help"
//                 className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft transition-colors"
//               >
//                 <FiHelpCircle size={16} />
//               </button>
//             </div>

//             {/* Mobile menu */}
//             <div className="md:hidden relative">
//               <button
//                 onClick={() => setShowIcons(!showIcons)}
//                 className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
//               >
//                 <FiMoreVertical size={16} />
//               </button>
//               {showIcons && (
//                 <div className="absolute top-11 right-0 z-50 bg-white rounded-xl shadow-xl border border-slate-200 p-1 min-w-[180px]">
//                   <button
//                     onClick={() => { handleStartCall("audio"); setShowIcons(false); }}
//                     disabled={!canCall}
//                     className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                   >
//                     <FiPhone size={14} /> Audio Call
//                   </button>
//                   <button
//                     onClick={() => { handleStartCall("video"); setShowIcons(false); }}
//                     disabled={!canCall}
//                     className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                   >
//                     <FiVideo size={14} /> Video Call
//                   </button>
//                   <button
//                     onClick={() => { setShowSettingsModal(true); setShowIcons(false); }}
//                     className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
//                   >
//                     <FiSettings size={14} /> Settings
//                   </button>
//                   <button
//                     onClick={() => { alert("Contact support for help."); setShowIcons(false); }}
//                     className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
//                   >
//                     <FiHelpCircle size={14} /> Help
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Messages */}
//           <div
//             ref={scrollRef}
//             className="flex-1 overflow-y-auto p-5 bg-slate-50/40 space-y-3"
//           >
//             {loadingHistory && (
//               <p className="text-center text-[12px] text-slate-400 py-4">
//                 Loading messages…
//               </p>
//             )}
//             {!loadingHistory && messages.length === 0 && selectedPerson && (
//               <div className="flex flex-col items-center justify-center h-full text-slate-400">
//                 <FiInfo size={28} className="mb-2 opacity-40" />
//                 <p className="text-[13px]">No messages yet. Say hi 👋</p>
//               </div>
//             )}
//             {messages.map((m) => {
//               const mine = isMine(m);
//               return (
//                 <div
//                   key={m.id}
//                   className={`flex gap-2.5 ${mine ? "flex-row-reverse" : "flex-row"}`}
//                 >
//                   <img
//                     src={mine ? avatarFor(currentUser, primaryHex) : avatarFor(selectedPerson, primaryHex)}
//                     alt=""
//                     className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-1 border border-white shadow-sm"
//                   />
//                   <div className={`flex flex-col max-w-[70%] ${mine ? "items-end" : "items-start"}`}>
//                     {m.file_url && <div className="mb-1.5">{renderAttachment(m)}</div>}
//                     {m.content && (
//                       <div
//                         className={`px-3.5 py-2 text-[13px] break-words whitespace-pre-wrap shadow-sm ${
//                           mine
//                             ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
//                             : "bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-sm"
//                         }`}
//                       >
//                         {renderTextWithLinks(m.content)}
//                       </div>
//                     )}
//                     <span className="text-[10px] text-slate-400 mt-1 px-1">
//                       {timeOf(m.created_at)}
//                       {mine && m.is_read ? " · Read" : ""}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Composer */}
//           {selectedPerson && (
//             <div className="p-3 border-t border-slate-200 bg-white">
//               <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-2xl px-2 py-1.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-ring transition-all">
//                 <button
//                   onClick={handleAddFile}
//                   disabled={sending}
//                   className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft disabled:opacity-40 transition-colors flex-shrink-0"
//                   title="Attach file"
//                 >
//                   <FiPaperclip size={16} />
//                 </button>
//                 <button
//                   onClick={handleInsertLink}
//                   disabled={sending}
//                   className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary-soft disabled:opacity-40 transition-colors flex-shrink-0"
//                   title="Send link"
//                 >
//                   <FiLink size={16} />
//                 </button>
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   style={{ display: "none" }}
//                   onChange={handleFileChange}
//                 />
//                 <input
//                   type="text"
//                   placeholder={sending ? "Sending…" : "Type a message…"}
//                   value={newMessage}
//                   disabled={sending}
//                   onChange={(e) => setNewMessage(e.target.value)}
//                   onKeyDown={handleSendMessage}
//                   className="flex-1 bg-transparent border-none outline-none text-[13px] text-slate-800 placeholder:text-slate-400 px-2 h-9"
//                 />
//                 <button
//                   onClick={(e) => handleSendMessage({ key: "Enter", shiftKey: false, preventDefault: () => {} })}
//                   disabled={sending || !newMessage.trim()}
//                   className="w-9 h-9 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed text-primary-foreground flex items-center justify-center shadow-sm shadow-primary-sm transition-colors flex-shrink-0"
//                   title="Send"
//                 >
//                   <FiSend size={15} />
//                 </button>
//               </div>
//             </div>
//           )}
//         </main>

//         {/* Mobile placeholder */}
//         <div className="md:hidden flex-1 flex items-center justify-center text-slate-400 text-[13px] p-6 text-center">
//           Select a contact from the sidebar to start messaging.
//         </div>
//       </div>

//       {/* ─── Modals ─── */}
//       {showCallModal && (
//         <CallModal
//           callState={callState}
//           callType={callType}
//           peerName={peerName}
//           localStream={localStream}
//           remoteStream={remoteStream}
//           muted={muted}
//           cameraOff={cameraOff}
//           mediaError={mediaError}
//           onToggleMute={toggleMute}
//           onToggleCamera={toggleCamera}
//           onEnd={endCall}
//         />
//       )}

//       {showIncomingModal && (
//         <IncomingCallModal
//           incoming={incomingCall}
//           onAccept={acceptCall}
//           onReject={rejectCall}
//         />
//       )}

//       {/* New Chat Modal */}
//       {showNewChatModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
//             <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100">
//               <div>
//                 <h2 className="text-[15px] font-bold text-slate-900">New Chat</h2>
//                 <p className="text-[11px] text-slate-500 mt-0.5">
//                   Pick a contact to start messaging
//                 </p>
//               </div>
//               <button
//                 onClick={() => setShowNewChatModal(false)}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>

//             <div className="p-4 border-b border-slate-100">
//               <div className="relative">
//                 <FiSearch
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//                   size={14}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Search employee by name…"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full h-10 pl-9 pr-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-800
//                              placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary
//                              focus:ring-2 focus:ring-primary-ring transition-all"
//                 />
//               </div>
//             </div>

//             <div className="overflow-y-auto flex-1 p-2">
//               {filteredContacts.length === 0 && (
//                 <div className="py-10 text-center">
//                   <FiInbox size={24} className="mx-auto text-slate-300 mb-2" />
//                   <p className="text-[12px] text-slate-400">No matches found.</p>
//                 </div>
//               )}
//               {filteredContacts.map((person) => (
//                 <button
//                   key={person.id}
//                   onClick={() => openChatWith(person)}
//                   className="w-full text-left p-2.5 rounded-xl hover:bg-primary-soft/60 transition-colors flex items-center gap-3"
//                 >
//                   <div className="relative flex-shrink-0">
//                     <img
//                       src={avatarFor(person, primaryHex)}
//                       alt={person.name}
//                       className="w-9 h-9 rounded-full object-cover border border-white shadow-sm"
//                     />
//                     <span
//                       className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border-2 border-white ${
//                         person.online ? "bg-emerald-500" : "bg-slate-300"
//                       }`}
//                     />
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="text-[13px] font-bold text-slate-900 truncate">
//                       {person.name}
//                     </p>
//                     <p className="text-[11px] text-slate-500 truncate">
//                       {person.role || "Employee"} · {person.online ? "Online" : "Offline"}
//                     </p>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Settings Modal */}
//       {showSettingsModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
//           <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100">
//               <div>
//                 <h2 className="text-[15px] font-bold text-slate-900">
//                   Chat Settings
//                 </h2>
//                 <p className="text-[11px] text-slate-500 mt-0.5">
//                   Personalize your chat experience
//                 </p>
//               </div>
//               <button
//                 onClick={() => setShowSettingsModal(false)}
//                 className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>

//             <div className="p-5 space-y-3">
//               {[
//                 { key: "notifications", label: "Desktop notifications" },
//                 { key: "sound", label: "Message sound" },
//                 { key: "enterToSend", label: "Press Enter to send" },
//                 { key: "readReceipts", label: "Read receipts" },
//               ].map(({ key, label }) => (
//                 <div key={key} className="flex items-center justify-between">
//                   <span className="text-[13px] font-medium text-slate-700">
//                     {label}
//                   </span>
//                   <button
//                     onClick={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
//                       prefs[key] ? "bg-primary" : "bg-slate-300"
//                     }`}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
//                         prefs[key] ? "translate-x-6" : "translate-x-1"
//                       }`}
//                     />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Chat;






// src/components/project/chat/Chat.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  FiSearch, FiPlus, FiX, FiPhoneOff, FiVideo, FiVideoOff,
  FiPhone, FiPaperclip, FiInfo, FiCheckCircle, FiUsers,
  FiPhoneCall, FiMonitor, FiUserPlus, FiSettings, FiVolume2
} from "react-icons/fi";
import { BiMicrophone, BiMicrophoneOff } from "react-icons/bi";
import { chatAPI, WS_CHAT_URL } from "../../../services/api";
import useWebRTC from "../../../hooks/useWebRTC";
import { IncomingCallSound, RemoteMedia } from "../../../components/chat/CallMedia";
import { useTheme } from "../../../context/ThemeContext";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const POLL_INTERVAL_MS = 4000;
const CONTACTS_POLL_MS = 15000;
const HEARTBEAT_MS = 60000;

const URL_ONLY_RE = /^(https?:\/\/[^\s<>"']+)$/;
const URL_SPLIT_RE = /(https?:\/\/[^\s<>"']+)/g;

const errMsg = (e) => e?.response?.data?.detail || e?.message || "Something went wrong";

const avatarFor = (u, primaryHex = "#0098F1") => {
  if (u?.profileImage) return u.profileImage;
  if (u?.profile_image) return u.profile_image;
  const hex = (primaryHex || "#0098F1").replace("#", "");
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(u?.name || "?")}`;
};

const timeOf = (iso) => iso ? new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";

const fileIcon = (name, type) => {
  const n = (name || "").toLowerCase();
  const t = (type || "").toLowerCase();
  if (t.startsWith("image/")) return "🖼️";
  if (n.endsWith(".pdf") || t.includes("pdf")) return "📄";
  if (/\.(doc|docx)$/.test(n) || t.includes("word")) return "📝";
  if (/\.(xls|xlsx)$/.test(n) || t.includes("excel")) return "📊";
  if (/\.(zip|rar|7z)$/.test(n)) return "🗜️";
  return "📎";
};

const renderTextWithLinks = (text) => {
  if (!text) return null;
  return text.split(URL_SPLIT_RE).map((part, i) =>
    URL_ONLY_RE.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="underline font-bold hover:opacity-80">{part}</a>
    ) : <span key={i}>{part}</span>
  );
};

/* ─────────────── CALL MODAL (FIXED) ─────────────── */
const CallModal = ({
  callState, callType, participants, peerName,
  localStream, remoteStreams, muted, cameraOff, screenSharing,
  mediaError, onToggleMute, onToggleCamera, onToggleScreen, onEnd,
}) => {
  const localRef = useRef(null);

  useEffect(() => {
    const el = localRef.current;
    if (el) el.srcObject = localStream || null;
    return () => { if (el) el.srcObject = null; };
  }, [localStream]);

  const isAudio = callType === "audio";
  const peerCount = Object.keys(remoteStreams).length;
  const gridCols = peerCount <= 1 ? "grid-cols-1" : peerCount <= 4 ? "grid-cols-2" : "grid-cols-3";
  const isTerminal = ["unavailable", "no-answer", "failed", "ended"].includes(callState);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-6xl h-[85vh] bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
        <div className={`flex-1 grid ${gridCols} gap-2 p-2 overflow-auto`}>
          {isAudio || peerCount === 0 ? (
            <div className="flex flex-col items-center justify-center text-white col-span-full">
              <div className="w-32 h-32 rounded-full bg-slate-700 flex items-center justify-center text-5xl mb-6">
                {peerName?.[0]?.toUpperCase() || "?"}
              </div>
              <p className="text-lg font-medium text-slate-300">
                {callState === "calling" ? `Calling ${peerName}...` : callState === "connecting" ? "Connecting call..." : isTerminal ? "Call ended" : `${peerName} · ${peerCount} participant${peerCount !== 1 ? "s" : ""}`}
              </p>
              {isAudio && Object.entries(remoteStreams).map(([pid, stream]) => (
                <RemoteMedia key={pid} stream={stream} name={participants[pid]?.name || `User ${pid}`} audioOnly />
              ))}
            </div>
          ) : (
            Object.entries(remoteStreams).map(([pid, stream]) => (
              <RemoteMedia key={pid} stream={stream} name={participants[pid]?.name || `User ${pid}`} />
            ))
          )}
        </div>

        {!isAudio && localStream && !isTerminal && (
          <video
            ref={localRef}
            autoPlay
            playsInline
            muted
            className="absolute bottom-6 right-6 w-32 md:w-48 aspect-video object-cover rounded-2xl border-2 border-slate-700 shadow-2xl bg-black"
          />
        )}

        {mediaError && (
          <div className="absolute top-4 left-4 right-4 bg-rose-500/90 text-white text-sm p-3 rounded-xl">{mediaError}</div>
        )}

        {isTerminal && <button type="button" onClick={onEnd} className="mx-auto mb-8 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900">Back to chat</button>}
        {!isTerminal && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
            <button onClick={onToggleMute} className={`w-14 h-14 rounded-full flex items-center justify-center text-white ${muted ? "bg-rose-500/90" : "bg-white/10 hover:bg-white/20"}`}>
              {muted ? <BiMicrophoneOff size={24} /> : <BiMicrophone size={24} />}
            </button>
            {!isAudio && (
              <button onClick={onToggleCamera} className={`w-14 h-14 rounded-full flex items-center justify-center text-white ${cameraOff ? "bg-rose-500/90" : "bg-white/10 hover:bg-white/20"}`}>
                {cameraOff ? <FiVideoOff size={24} /> : <FiVideo size={24} />}
              </button>
            )}
            {!isAudio && (
              <button onClick={onToggleScreen} className={`w-14 h-14 rounded-full flex items-center justify-center text-white ${screenSharing ? "bg-primary/90" : "bg-white/10 hover:bg-white/20"}`} title={screenSharing ? "Stop sharing" : "Share screen"}>
                {screenSharing ? <FiVideoOff size={24} /> : <FiMonitor size={24} />}
              </button>
            )}
            <button onClick={onEnd} className="w-14 h-14 rounded-full flex items-center justify-center text-white bg-rose-600 hover:bg-rose-700">
              <FiPhoneOff size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const IncomingCallModal = ({ incoming, mediaError, onAccept, onReject }) => {
  if (!incoming) return null;
  const isAudio = incoming.callType === "audio";
  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center">
        <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center text-4xl mb-4 animate-pulse">
          {incoming.fromName?.[0]?.toUpperCase() || "?"}
        </div>
        <h3 className="text-xl font-bold text-slate-800">{incoming.fromName}</h3>
        <p className="text-sm text-slate-500 mb-8">Incoming {isAudio ? "audio" : "video"} call...</p>
        <IncomingCallSound />
        {mediaError && <p role="alert" className="mb-4 text-sm text-rose-700">{mediaError}</p>}
        <div className="flex justify-center gap-6">
          <button aria-label="Decline call" onClick={onReject} className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center"><FiPhoneOff size={24} /></button>
          <button aria-label={mediaError ? "Retry answering call" : "Answer call"} onClick={() => onAccept(false)} className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-bounce">{isAudio ? <FiPhone size={24} /> : <FiVideo size={24} />}</button>
        </div>
        {mediaError && !isAudio && <button type="button" onClick={() => onAccept(true)} className="mt-4 text-sm font-semibold text-primary underline">Answer without camera</button>}
      </div>
    </div>
  );
};

/* ─────────────── MAIN CHAT ─────────────── */
const Chat = ({ notificationConversation }) => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const currentUser = useMemo(() => { try { return JSON.parse(localStorage.getItem("user") || "{}"); } catch { return {}; } }, []);
  const myId = currentUser?.id;
  const token = localStorage.getItem("token") || localStorage.getItem("employeeJwt");

  const {
    callState, signalingState, callType, incomingCall,
    localStream, remoteStreams, participants,
    muted, cameraOff, screenSharing, peerName, mediaError,
    startCall, startGroupCall, acceptCall, rejectCall, endCall,
    toggleMute, toggleCamera, startScreenShare, stopScreenShare,
  } = useWebRTC({ userId: myId, token, wsBase: WS_CHAT_URL });

  const [tab, setTab] = useState("chats");
  const [conversations, setConversations] = useState([]);
  const [calls, setCalls] = useState([]);
  const [groups, setGroups] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const messageRequestRef = useRef(0);

  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showMembersModal, setShowMembersModal] = useState(false);
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [contacts, setContacts] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (notificationConversation) {
      setTab("chats");
      setSelected(notificationConversation);
    }
  }, [notificationConversation]);

  const [prefs, setPrefs] = useState(() => {
    try { return { sound: true, enterToSend: true, ...JSON.parse(localStorage.getItem("chat.settings") || "{}") }; }
    catch { return { sound: true, enterToSend: true }; }
  });

  const fileInputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => { localStorage.setItem("chat.settings", JSON.stringify(prefs)); }, [prefs]);

  useEffect(() => {
    if (callState === "idle") setError("");
  }, [callState]);

  const loadConversations = useCallback(async () => {
    try {
      const [{ data: convs }, { data: grps }] = await Promise.all([
        chatAPI.conversations(),
        chatAPI.listGroups(),
      ]);
      setConversations(convs || []);
      setGroups(grps || []);
    } catch (e) { setError(errMsg(e)); }
    finally { setLoading(false); }
  }, []);

  const loadContacts = useCallback(async () => {
    try { const { data } = await chatAPI.contacts(); setContacts(data || []); }
    catch (e) { setError(errMsg(e)); }
  }, []);

  const loadCalls = useCallback(async () => {
    try { const { data } = await chatAPI.listCalls({ limit: 100 }); setCalls(data || []); }
    catch (e) { setError(errMsg(e)); }
  }, []);

  const loadMessages = useCallback(async (sel, { silent = false } = {}) => {
    if (!sel) return;
    const requestId = ++messageRequestRef.current;
    try {
      const { data } = sel?.kind === "group"
        ? await chatAPI.groupHistory(sel.group_id, { limit: 200 })
        : await chatAPI.history(sel.user_id, { limit: 200 });
      if (requestId !== messageRequestRef.current) return;
      setMessages(data || []);
      if (!silent && sel?.kind === "dm") {
        chatAPI.markRead(sel.user_id).catch((e) => {
          if (requestId === messageRequestRef.current) setError(errMsg(e));
        });
      }
    } catch (e) {
      if (requestId === messageRequestRef.current && !silent) setError(errMsg(e));
    }
  }, []);

  useEffect(() => { loadConversations(); loadContacts(); }, [loadConversations, loadContacts]);

  useEffect(() => {
    const t = setInterval(() => {
      loadConversations();
      if (tab === "calls") loadCalls();
    }, CONTACTS_POLL_MS);
    return () => clearInterval(t);
  }, [loadConversations, loadCalls, tab]);

  useEffect(() => {
    const beat = () => chatAPI.heartbeat().catch(() => {});
    beat();
    const id = setInterval(beat, HEARTBEAT_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    messageRequestRef.current += 1;
    setMessages([]);
    if (!selected) {
      return;
    }
    loadMessages(selected);
    const id = setInterval(() => loadMessages(selected, { silent: true }), POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [selected, loadMessages]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendFormData = async (fd) => {
    setSending(true); setError("");
    try {
      await chatAPI.send(fd);
      setNewMessage("");
      await loadMessages(selected, { silent: true });
      loadConversations();
    } catch (e) { setError(errMsg(e)); }
    finally { setSending(false); }
  };

  const handleSend = async () => {
    const text = newMessage.trim();
    if (!text || !selected || sending) return;
    const fd = new FormData();
    if (selected?.kind === "group") fd.append("group_id", selected.group_id);
    else if (selected?.kind === "dm") fd.append("receiver_id", selected.user_id);
    else return;
    fd.append("content", text);
    await sendFormData(fd);
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !selected) return;
    if (file.size > MAX_FILE_SIZE) return setError("File exceeds 20 MB");
    const fd = new FormData();
    if (selected?.kind === "group") fd.append("group_id", selected.group_id);
    else if (selected?.kind === "dm") fd.append("receiver_id", selected.user_id);
    else return;
    if (newMessage.trim()) fd.append("content", newMessage.trim());
    fd.append("file", file);
    await sendFormData(fd);
  };

  const selectedPerson = selected?.kind === "dm" ? contacts.find((c) => c.id === selected.user_id) || { id: selected.user_id, name: "User" } : null;
  const selectedGroup = selected?.kind === "group" ? groups.find((g) => g.id === selected.group_id) || null : null;

  const canCall = !!selected && (selected.kind === "dm" ? !!selectedPerson : !!selectedGroup) && callState === "idle" && signalingState === "open";

  const handleAudioCall = () => {
    if (!canCall || !selected) return;
    if (selected?.kind === "group") startGroupCall(selectedGroup, "audio");
    else if (selected?.kind === "dm") startCall(selectedPerson.id, selectedPerson.name, { callType: "audio" });
  };

  const handleVideoCall = () => {
    if (!canCall || !selected) return;
    if (selected?.kind === "group") startGroupCall(selectedGroup, "video");
    else if (selected?.kind === "dm") startCall(selectedPerson.id, selectedPerson.name, { callType: "video" });
  };

  const showCallModal = ["calling", "connecting", "connected", "unavailable", "no-answer", "failed", "ended"].includes(callState);
  const showIncoming = !!incomingCall && callState === "ringing";

  const filteredChats = useMemo(() => {
    const dmMap = new Map();
    conversations.filter(c => c.kind === "dm").forEach(c => dmMap.set(c.user_id, c));

    groups.forEach(g => {
      const existingConv = conversations.find(c => c.kind === "group" && c.group_id === g.id);
      dmMap.set(`group-${g.id}`, {
        kind: "group",
        group_id: g.id,
        name: g.name,
        last_message: existingConv?.last_message || "No messages yet",
        last_message_at: existingConv?.last_message_at || new Date().toISOString(),
        unread_count: existingConv?.unread_count || 0,
      });
    });

    let list = Array.from(dmMap.values()).sort((a, b) => new Date(b.last_message_at) - new Date(a.last_message_at));

    if (searchTerm.trim()) {
      list = list.filter(c => c.name.toLowerCase().includes(searchTerm.trim().toLowerCase()));
    }
    return list;
  }, [conversations, groups, searchTerm]);

  return (
    <div className="p-2 sm:p-4 mt-2 sm:mt-4 max-w-[1600px] mx-auto pb-4">
      <div className="mb-4 flex justify-between items-end">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">Projects · Chat</p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Messages</h1>
        </div>
        <div className="flex gap-2 items-center">
          {signalingState !== "open" && (
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">{signalingState === "closed" ? "Calling unavailable. Check your access and sign in again." : "Connecting calls..."}</span>
          )}
          <button onClick={() => setShowSettingsModal(true)} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
            <FiSettings size={20} />
          </button>
        </div>
      </div>

      {(error || mediaError) && (
        <div className="mb-4 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiInfo /> {mediaError || error}
          </div>
          <button onClick={() => setError("")} className="p-1 hover:bg-rose-100 rounded">
            <FiX size={16} />
          </button>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex h-[calc(100dvh-190px)] min-h-[320px] md:h-[calc(100dvh-180px)] md:min-h-[420px]">
        {/* LEFT SIDEBAR */}
        <div className={`${selected ? "hidden md:flex" : "flex"} w-full md:w-80 min-h-0 border-r border-slate-200 flex-col flex-shrink-0 bg-slate-50/30`}>
          <div className="flex border-b border-slate-200">
            {["chats", "calls"].map((t) => (
              <button key={t} onClick={() => { setTab(t); if (t === "calls") loadCalls(); }}
                className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider ${tab === t ? "text-primary border-b-2 border-primary" : "text-slate-500"}`}>
                {t}
              </button>
            ))}
          </div>

          {tab === "chats" && (
            <>
              <div className="p-3 border-b border-slate-200">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="text" placeholder="Search chats..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-10 pl-9 pr-3 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-primary transition-colors" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {loading ? (
                  <p className="p-4 text-sm text-slate-400 text-center">Loading...</p>
                ) : filteredChats.length === 0 ? (
                  <p className="p-4 text-sm text-slate-400 text-center">{searchTerm ? "No results found." : "No conversations."}</p>
                ) : filteredChats.map((c) => {
                  const active = !!selected && ((selected?.kind === "dm" && c.kind === "dm" && selected.user_id === c.user_id) || (selected?.kind === "group" && c.kind === "group" && selected.group_id === c.group_id));
                  return (
                    <button key={`${c.kind}-${c.user_id || c.group_id}`} onClick={() => setSelected({ kind: c.kind, user_id: c.user_id, group_id: c.group_id })}
                      className={`w-full text-left p-3 flex items-center gap-3 border-b border-slate-100 ${active ? "bg-primary-soft border-l-4 border-l-primary" : "hover:bg-white"}`}>
                      <div className="relative flex-shrink-0">
                        {c.kind === "group" ? (
                          <div className="w-11 h-11 rounded-full bg-primary-soft text-primary flex items-center justify-center font-bold"><FiUsers /></div>
                        ) : (
                          <img src={avatarFor(c, primaryHex)} alt={c.name} className="w-11 h-11 rounded-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate text-slate-800">{c.name}</p>
                        <p className="text-xs text-slate-500 truncate">{c.last_message}</p>
                      </div>
                      {c.unread_count > 0 && (
                        <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{c.unread_count}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-3 border-t border-slate-200 bg-white flex gap-2">
                <button onClick={() => setShowNewChatModal(true)} className="flex-1 flex items-center justify-center gap-1 bg-slate-100 text-slate-700 py-2 rounded-lg text-xs font-bold">
                  <FiPlus size={14} /> New Chat
                </button>
                <button onClick={() => setShowGroupModal(true)} className="flex-1 flex items-center justify-center gap-1 bg-primary text-white py-2 rounded-lg text-xs font-bold">
                  <FiUsers size={14} /> New Group
                </button>
              </div>
            </>
          )}

          {tab === "calls" && (
            <div className="flex-1 overflow-y-auto p-3">
              {calls.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-6">No call history.</p>
              ) : calls.map((call) => (
                <div key={call.id} className="flex items-center gap-3 p-3 border-b border-slate-100">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${call.outcome === "missed" ? "bg-rose-100 text-rose-600" : call.outcome === "completed" ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>
                    <FiPhoneCall size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate">{call.direction === "in" ? "Incoming" : "Outgoing"} {call.call_type} call</p>
                    <p className="text-xs text-slate-500">{call.outcome} · {call.duration_sec}s · {new Date(call.started_at).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MAIN AREA */}
        <div className={`${selected ? "flex" : "hidden md:flex"} min-w-0 min-h-0 flex-1 flex-col bg-white`}>
          <div className="min-h-[4rem] px-3 sm:px-6 border-b border-slate-200 flex justify-between items-center gap-2">
            {selected ? (
              <div className="flex min-w-0 items-center gap-3">
                <button onClick={() => { setSelected(null); setMessages([]); }} className="md:hidden shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-primary hover:bg-primary-soft">
                  Back
                </button>
                {selected?.kind === "group" ? (
                  <div className="w-9 h-9 rounded-full bg-primary-soft text-primary flex items-center justify-center"><FiUsers /></div>
                ) : (
                  <img src={avatarFor(selectedPerson, primaryHex)} alt="" className="w-9 h-9 rounded-full object-cover" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-800">{selected?.kind === "group" ? selectedGroup?.name : selectedPerson?.name}</p>
                  <p className="text-[11px] font-medium text-slate-500">
                    {selected?.kind === "group" ? `${selectedGroup?.members?.length || 0} members` : selectedPerson?.online ? "Online" : "Offline"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-400">Select a conversation</p>
            )}

            <div className="flex items-center gap-2">
              <button onClick={handleAudioCall} disabled={!canCall} className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-primary hover:bg-primary-soft disabled:opacity-30"><FiPhone size={18} /></button>
              <button onClick={handleVideoCall} disabled={!canCall} className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-primary hover:bg-primary-soft disabled:opacity-30"><FiVideo size={18} /></button>
              {selected?.kind === "group" && (
                <button onClick={() => setShowMembersModal(true)} className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-primary hover:bg-primary-soft"><FiUserPlus size={18} /></button>
              )}
            </div>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-6 bg-slate-50/50 space-y-4">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <FiInfo size={32} className="mb-2 opacity-30" />
                <p className="text-sm">No messages yet.</p>
              </div>
            ) : messages.map((m) => {
              const mine = m.sender_id === myId;
              return (
                <div key={m.id} className={`flex gap-3 ${mine ? "flex-row-reverse" : ""}`}>
                  <div className={`flex min-w-0 flex-col max-w-[85%] sm:max-w-[70%] ${mine ? "items-end" : "items-start"}`}>
                    {m.file_url && (
                      <div className="mb-2">
                        {(m.file_type || "").startsWith("image/") ? (
                          <img src={m.file_url} alt="" onClick={() => window.open(m.file_url, "_blank")} className="max-w-[250px] rounded-2xl border border-slate-200 cursor-pointer" />
                        ) : (
                          <a href={m.file_url} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl">
                            <span className="text-2xl">{fileIcon(m.file_name, m.file_type)}</span>
                            <span className="text-xs font-bold text-slate-700 truncate max-w-[150px]">{m.file_name}</span>
                          </a>
                        )}
                      </div>
                    )}
                    {m.content && (
                      <div className={`px-4 py-2.5 text-sm break-words whitespace-pre-wrap ${mine ? "bg-primary text-white rounded-2xl rounded-tr-sm" : "bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-sm"}`}>
                        {renderTextWithLinks(m.content)}
                      </div>
                    )}
                    <span className="text-[10px] text-slate-400 mt-1 px-1">{timeOf(m.created_at)} {mine && m.is_read && "· Read"}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {selected && (
            <div className="p-3 sm:p-4 border-t border-slate-200">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1.5">
                <button onClick={() => fileInputRef.current?.click()} className="p-2 text-slate-400 hover:text-primary"><FiPaperclip size={18} /></button>
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFile} />
                <input type="text" placeholder={sending ? "Sending..." : "Type a message..."} value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && prefs.enterToSend && handleSend()} disabled={sending} className="flex-1 bg-transparent outline-none text-sm h-8 px-2" />
                <button onClick={handleSend} disabled={!newMessage.trim() || sending} className="p-2 bg-primary text-white rounded-lg disabled:opacity-50"><FiCheckCircle size={18} /></button>
              </div>
            </div>
          )}
        </div>

      </div>

      {showCallModal && (
        <CallModal callState={callState} callType={callType} participants={participants} peerName={peerName} localStream={localStream} remoteStreams={remoteStreams} muted={muted} cameraOff={cameraOff} screenSharing={screenSharing} mediaError={mediaError}
          onToggleMute={toggleMute} onToggleCamera={toggleCamera} onToggleScreen={screenSharing ? stopScreenShare : startScreenShare} onEnd={endCall} />
      )}
      {showIncoming && <IncomingCallModal incoming={incomingCall} mediaError={mediaError} onAccept={(audioOnly) => { setTab("chats"); setSelected(incomingCall.groupId ? { kind: "group", group_id: incomingCall.groupId } : { kind: "dm", user_id: incomingCall.from }); acceptCall(audioOnly); }} onReject={rejectCall} />}

      {showNewChatModal && (
        <NewChatModal contacts={contacts} primaryHex={primaryHex} onClose={() => setShowNewChatModal(false)} onSelect={(uid) => { setSelected({ kind: "dm", user_id: uid }); setShowNewChatModal(false); }} />
      )}
      {showGroupModal && (
        <CreateGroupModal contacts={contacts} primaryHex={primaryHex} onClose={() => setShowGroupModal(false)} onCreated={() => { setShowGroupModal(false); loadConversations(); }} />
      )}
      {showMembersModal && selectedGroup && (
        <ManageMembersModal group={selectedGroup} contacts={contacts} primaryHex={primaryHex} onClose={() => setShowMembersModal(false)} onUpdated={() => { loadConversations(); setShowMembersModal(false); }} />
      )}

      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-base font-bold text-slate-800">Chat Settings</h2>
              <button onClick={() => setShowSettingsModal(false)} className="text-slate-400 hover:bg-slate-200 p-1.5 rounded-lg"><FiX size={18} /></button>
            </div>
            <div className="p-5 space-y-5">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-slate-700">Message Sound</p>
                  <p className="text-xs text-slate-500">Play sound on new message</p>
                </div>
                <button onClick={() => setPrefs(p => ({ ...p, sound: !p.sound }))} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${prefs.sound ? "bg-primary" : "bg-slate-300"}`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${prefs.sound ? "translate-x-6" : "translate-x-1"}`} />
                </button>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-slate-700">Enter to Send</p>
                  <p className="text-xs text-slate-500">Press Enter to send message</p>
                </div>
                <button onClick={() => setPrefs(p => ({ ...p, enterToSend: !p.enterToSend }))} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${prefs.enterToSend ? "bg-primary" : "bg-slate-300"}`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${prefs.enterToSend ? "translate-x-6" : "translate-x-1"}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

/* ─────────── MODALS ─────────── */
const NewChatModal = ({ contacts, primaryHex, onClose, onSelect }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden max-h-[80vh] flex flex-col">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-base font-bold">Start New Chat</h2>
        <button onClick={onClose}><FiX size={18} /></button>
      </div>
      <div className="overflow-y-auto flex-1 p-2">
        {contacts.map((c) => (
          <button key={c.id} onClick={() => onSelect(c.id)} className="w-full p-3 hover:bg-slate-50 rounded-xl flex items-center gap-3">
            <img src={avatarFor(c, primaryHex)} className="w-10 h-10 rounded-full" alt="" />
            <div className="text-left">
              <p className="text-sm font-bold">{c.name}</p>
              <p className="text-xs text-slate-500">{c.role}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  </div>
);

const CreateGroupModal = ({ contacts, primaryHex, onClose, onCreated }) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [picked, setPicked] = useState(new Set());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const toggle = (id) => setPicked((prev) => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  const submit = async () => {
    if (!name.trim()) return setError("Name required");
    if (picked.size === 0) return setError("Pick at least one member");
    setSaving(true);
    try {
      await chatAPI.createGroup({ name: name.trim(), description: desc.trim(), member_ids: Array.from(picked) });
      onCreated();
    } catch (e) { setError(errMsg(e)); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl max-h-[90vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-base font-bold">New Group</h2>
          <button onClick={onClose}><FiX size={18} /></button>
        </div>
        <div className="p-4 overflow-y-auto flex-1 space-y-3">
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Group name" className="w-full h-10 px-3 border rounded-lg text-sm" />
          <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description (optional)" className="w-full h-10 px-3 border rounded-lg text-sm" />
          <p className="text-xs font-bold text-slate-500 mt-2">Members</p>
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {contacts.map((c) => (
              <label key={c.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" checked={picked.has(c.id)} onChange={() => toggle(c.id)} />
                <img src={avatarFor(c, primaryHex)} className="w-8 h-8 rounded-full" alt="" />
                <span className="text-sm">{c.name}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="p-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
          <button onClick={submit} disabled={saving} className="px-4 py-2 text-sm bg-primary text-white rounded-lg disabled:opacity-50">{saving ? "Creating..." : "Create"}</button>
        </div>
      </div>
    </div>
  );
};

const ManageMembersModal = ({ group, contacts, primaryHex, onClose, onUpdated }) => {
  const [extra, setExtra] = useState(new Set());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const current = new Set((group?.members || []).map((m) => m.user_id));
  const available = contacts.filter((c) => !current.has(c.id));

  const save = async () => {
    if (extra.size === 0) return onClose();
    setSaving(true);
    try {
      await chatAPI.updateGroupMembers(group.id, { add_ids: Array.from(extra) });
      onUpdated();
    } catch (e) { setError(errMsg(e)); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl max-h-[90vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-base font-bold">{group?.name} · Members</h2>
          <button onClick={onClose}><FiX size={18} /></button>
        </div>
        <div className="p-4 overflow-y-auto flex-1 space-y-2">
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <p className="text-xs font-bold text-slate-500">Current members ({current.size})</p>
          {(group?.members || []).map((m) => (
            <div key={m.user_id} className="flex items-center gap-3 p-2">
              <img src={avatarFor(m, primaryHex)} className="w-8 h-8 rounded-full" alt="" />
              <span className="text-sm flex-1">{m.name}</span>
              {m.is_admin && <span className="text-[10px] text-primary font-bold">ADMIN</span>}
            </div>
          ))}
          {available.length > 0 && (
            <>
              <p className="text-xs font-bold text-slate-500 mt-4">Add new members</p>
              {available.map((c) => (
                <label key={c.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                  <input type="checkbox" checked={extra.has(c.id)} onChange={() => setExtra((p) => { const n = new Set(p); n.has(c.id) ? n.delete(c.id) : n.add(c.id); return n; })} />
                  <img src={avatarFor(c, primaryHex)} className="w-8 h-8 rounded-full" alt="" />
                  <span className="text-sm">{c.name}</span>
                </label>
              ))}
            </>
          )}
        </div>
        <div className="p-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
          <button onClick={save} disabled={saving || extra.size === 0} className="px-4 py-2 text-sm bg-primary text-white rounded-lg disabled:opacity-50">{saving ? "Saving..." : "Add"}</button>
        </div>
      </div>
    </div>
  );
};

Chat.propTypes = {
  notificationConversation: PropTypes.shape({
    kind: PropTypes.oneOf(["dm", "group"]).isRequired,
    user_id: PropTypes.number,
    group_id: PropTypes.number,
  }),
};

export default Chat;