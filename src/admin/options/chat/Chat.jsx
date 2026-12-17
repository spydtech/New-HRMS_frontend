// // src/hr/project/chat/Chat.jsx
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
//       : callState === "rejected"
//       ? `Call rejected`
//       : callState === "ended"
//       ? `Call ended`
//       : isAudio
//       ? `Audio call with ${peerName}`
//       : `Video call with ${peerName}`;

//   const isTerminal = [
//     "unavailable",
//     "no-answer",
//     "rejected",
//     "failed",
//     "ended",
//   ].includes(callState);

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
//     "rejected",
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






// // src/hr/project/chat/Chat.jsx
// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
//   FiSend,
// } from "react-icons/fi";
// import { IoMdHelpCircleOutline } from "react-icons/io";
// import { RiAddCircleLine, RiLink } from "react-icons/ri";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { FaCheck, FaExclamationCircle, FaChevronLeft } from "react-icons/fa";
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

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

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
//           className="break-all underline"
//         >
//           {part}
//         </a>
//       );
//     }
//     return <span key={i}>{part}</span>;
//   });
// };

// /* ============================================================
//    CallModal
//    ============================================================ */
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
//       : callState === "rejected"
//       ? `Call rejected`
//       : callState === "ended"
//       ? `Call ended`
//       : isAudio
//       ? `Audio call with ${peerName}`
//       : `Video call with ${peerName}`;

//   const isTerminal = [
//     "unavailable",
//     "no-answer",
//     "rejected",
//     "failed",
//     "ended",
//   ].includes(callState);

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-sm">
//       <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl ring-1 ring-white/10">
//         {isAudio ? (
//           <div className="flex h-full w-full flex-col items-center justify-center text-white">
//             <div
//               className="mb-4 flex h-32 w-32 items-center justify-center rounded-full text-6xl font-bold uppercase shadow-2xl"
//               style={{ background: T.gradient }}
//             >
//               {peerName?.[0]?.toUpperCase() || "?"}
//             </div>
//             <p className="px-4 text-center text-lg font-medium">{statusText}</p>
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
//             className="h-full w-full object-cover"
//           />
//         ) : (
//           <div className="flex h-full w-full flex-col items-center justify-center text-white">
//             <div
//               className="mb-4 flex h-24 w-24 items-center justify-center rounded-full text-4xl font-bold uppercase shadow-2xl"
//               style={{ background: T.gradient }}
//             >
//               {peerName?.[0]?.toUpperCase() || "?"}
//             </div>
//             <p className="px-4 text-center text-lg">{statusText}</p>
//           </div>
//         )}

//         {!isAudio && localStream && !isTerminal && (
//           <video
//             ref={localVideoRef}
//             autoPlay
//             playsInline
//             muted
//             className="absolute bottom-4 right-4 h-28 w-40 rounded-xl border-2 border-white/60 bg-black object-cover shadow-lg md:h-40 md:w-56"
//           />
//         )}

//         <div className="absolute left-4 top-3 rounded-lg bg-black/50 px-3 py-1 text-sm font-medium text-white backdrop-blur md:text-base">
//           {statusText}
//         </div>

//         {mediaError && (
//           <div className="absolute left-4 right-4 top-14 flex items-start gap-2 rounded-lg bg-rose-600/90 px-3 py-2 text-xs text-white md:text-sm">
//             <FaExclamationCircle className="mt-0.5 shrink-0" />
//             <span>{mediaError}</span>
//           </div>
//         )}

//         {!isTerminal && (
//           <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3">
//             <button
//               onClick={onToggleMute}
//               title={muted ? "Unmute" : "Mute"}
//               className={`flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:brightness-110 ${
//                 muted ? "bg-rose-600" : "bg-white/15 backdrop-blur hover:bg-white/25"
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
//                 className={`flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:brightness-110 ${
//                   cameraOff
//                     ? "bg-rose-600"
//                     : "bg-white/15 backdrop-blur hover:bg-white/25"
//                 }`}
//               >
//                 {cameraOff ? <FiVideoOff size={22} /> : <FiVideo size={22} />}
//               </button>
//             )}
//             <button
//               onClick={onEnd}
//               title="End call"
//               className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-600 text-white transition hover:bg-rose-700"
//             >
//               <FiPhoneOff size={22} />
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// /* ============================================================
//    IncomingCallModal
//    ============================================================ */
// const IncomingCallModal = ({ incoming, onAccept, onReject }) => {
//   if (!incoming) return null;
//   const isAudio = incoming.callType === "audio";
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
//       <div className="w-[340px] rounded-2xl bg-white p-6 text-center shadow-2xl">
//         <div
//           className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold uppercase text-white shadow-lg"
//           style={{ background: T.gradient }}
//         >
//           {incoming.fromName?.[0]?.toUpperCase() || "?"}
//         </div>
//         <h3 className="text-lg font-bold text-slate-900">{incoming.fromName}</h3>
//         <p className="mb-6 text-sm text-slate-500">
//           Incoming {isAudio ? "audio" : "video"} call…
//         </p>
//         <div className="flex justify-center gap-6">
//           <button
//             onClick={onReject}
//             className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-600 text-white transition hover:bg-rose-700"
//             title="Reject"
//           >
//             <FiPhoneOff size={22} />
//           </button>
//           <button
//             onClick={onAccept}
//             className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-700"
//             title="Accept"
//           >
//             {isAudio ? <BiPhoneCall size={22} /> : <FiVideo size={22} />}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// /* ============================================================
//    Small shared bits
//    ============================================================ */
// const Toggle = ({ enabled, onChange, label }) => (
//   <button
//     type="button"
//     role="switch"
//     aria-checked={enabled}
//     aria-label={label}
//     onClick={onChange}
//     className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)] ${
//       enabled ? "" : "bg-slate-200"
//     }`}
//     style={enabled ? { background: T.gradient } : undefined}
//   >
//     <span
//       className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
//         enabled ? "translate-x-6" : "translate-x-1"
//       }`}
//     />
//   </button>
// );

// const ConnectionBadge = ({ state }) => {
//   if (state === "open") return null;
//   const isError = state === "closed";
//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
//         isError
//           ? "bg-rose-50 text-rose-700"
//           : "bg-amber-50 text-amber-700"
//       }`}
//     >
//       <span
//         className={`h-1.5 w-1.5 rounded-full ${
//           isError ? "bg-rose-500" : "bg-amber-500"
//         } animate-pulse`}
//       />
//       {isError ? "Call service offline — retrying…" : "Connecting call service…"}
//     </span>
//   );
// };

// const EmptyChat = () => (
//   <div className="flex h-full flex-col items-center justify-center px-6 py-10 text-center">
//     <div
//       className="mb-4 flex h-16 w-16 items-center justify-center rounded-full"
//       style={{ backgroundColor: T.primarySoft, color: T.primary }}
//     >
//       <IoSearchSharp size={26} />
//     </div>
//     <h3 className="text-base font-semibold text-slate-900">
//       Select a contact to start chatting
//     </h3>
//     <p className="mt-1 max-w-xs text-sm text-slate-500">
//       Pick someone from the list to view messages and start a conversation.
//     </p>
//   </div>
// );

// /* ============================================================
//    Chat
//    ============================================================ */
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
//       ? localStorage.getItem("token") || localStorage.getItem("employeeJwt")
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
//   const [mobileChatOpen, setMobileChatOpen] = useState(false);

//   const [loadingContacts, setLoadingContacts] = useState(true);
//   const [loadingHistory, setLoadingHistory] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState("");
//   const [toast, setToast] = useState(null);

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

//   const showToast = (message, type = "success") => {
//     setToast({ message, type });
//     setTimeout(() => setToast(null), 2400);
//   };

//   /* ---------- Contacts ---------- */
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

//   /* ---------- History ---------- */
//   const loadHistory = useCallback(
//     async (otherId, { silent = false } = {}) => {
//       if (!otherId) return;
//       if (!silent) setLoadingHistory(true);
//       try {
//         const { data } = await chatAPI.history(otherId, { limit: 200 });
//         setMessages(data || []);
//         setContacts((prev) =>
//           prev.map((c) =>
//             String(c.id) === String(otherId)
//               ? { ...c, unread_count: 0, unreadCount: 0 }
//               : c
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

//   /* ---------- Send helpers ---------- */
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

//   const doSendText = async () => {
//     const text = newMessage.trim();
//     if (!text || !selectedPersonId || sending) return;
//     const fd = new FormData();
//     fd.append("receiver_id", selectedPersonId);
//     fd.append("content", text);
//     await sendFormData(fd);
//   };

//   const handleSendMessage = async (e) => {
//     if (e.key !== "Enter" || e.shiftKey) return;
//     if (!prefs.enterToSend) return;
//     await doSendText();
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
//           className="max-w-[240px] cursor-pointer rounded-xl ring-1 ring-slate-200 shadow-sm transition hover:opacity-90 md:max-w-xs"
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
//         className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 text-sm shadow-sm transition hover:bg-slate-50"
//       >
//         <span className="text-xl">{fileIcon(name, m.file_type)}</span>
//         <span className="break-all font-medium text-slate-700">{name}</span>
//       </a>
//     );
//   };

//   const openChatWith = (person) => {
//     setSelectedPersonId(person.id);
//     setShowNewChatModal(false);
//     setMobileChatOpen(true);
//   };

//   const handleSelectContact = (person) => {
//     setSelectedPersonId(person.id);
//     setMobileChatOpen(true);
//   };

//   const showCallModal = [
//     "calling",
//     "connected",
//     "unavailable",
//     "no-answer",
//     "failed",
//     "rejected",
//     "ended",
//   ].includes(callState);
//   const showIncomingModal = !!incomingCall && callState === "ringing";
//   const canCall =
//     selectedPerson && callState === "idle" && signalingState === "open";

//   const isListVisible = !mobileChatOpen;
//   const isChatVisible = !!selectedPersonId;

//   return (
//     <div className="w-full space-y-4">
//       {/* Header */}
//       <div className="flex flex-wrap items-start justify-between gap-3">
//         <div>
//           <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
//             HR · Messages
//           </p>
//           <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
//             Chat
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Message teammates, share files, and start voice or video calls.
//           </p>
//         </div>
//         <div className="flex items-center gap-2">
//           <ConnectionBadge state={signalingState} />
//         </div>
//       </div>

//       {/* Error banner */}
//       {error && (
//         <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-700">
//           <FaExclamationCircle className="mt-0.5 shrink-0 text-sm" />
//           <p className="flex-1">{error}</p>
//           <button
//             type="button"
//             onClick={() => setError("")}
//             aria-label="Dismiss"
//             className="shrink-0 rounded-md p-0.5 hover:bg-rose-100"
//           >
//             <FiX size={11} />
//           </button>
//         </div>
//       )}

//       {/* Split layout */}
//       <div className="grid gap-4 md:grid-cols-[minmax(280px,320px)_minmax(0,1fr)]">
//         {/* ---------------- Contacts panel ---------------- */}
//         <div
//           className={`${
//             isListVisible ? "flex" : "hidden"
//           } md:flex h-[calc(100vh-280px)] min-h-[560px] max-h-[780px] flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70`}
//         >
//           {/* Search + new chat */}
//           <div className="space-y-2 border-b border-slate-100 p-3">
//             <div className="relative">
//               <IoSearchSharp
//                 size={13}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 type="text"
//                 placeholder="Search contacts..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-[13px] text-slate-700 outline-none transition focus:border-[var(--primary)] focus:bg-white focus:ring-2 focus:ring-[var(--primary-ring)]"
//               />
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowNewChatModal(true)}
//               className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-[12.5px] font-semibold text-white transition hover:brightness-110 active:scale-[0.99]"
//               style={{ background: T.gradient }}
//             >
//               <RiAddCircleLine className="text-sm" />
//               New Chat
//             </button>
//           </div>

//           {/* Filter tabs */}
//           <div className="flex gap-1 border-b border-slate-100 p-2">
//             {[
//               { key: "all", label: "All" },
//               { key: "online", label: "Online" },
//               { key: "offline", label: "Offline" },
//             ].map((f) => {
//               const active = statusFilter === f.key;
//               return (
//                 <button
//                   key={f.key}
//                   onClick={() => setStatusFilter(f.key)}
//                   className={`flex-1 rounded-full py-1.5 text-[11.5px] font-semibold transition-colors ${
//                     active
//                       ? "text-white"
//                       : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
//                   }`}
//                   style={active ? { background: T.gradient } : undefined}
//                 >
//                   {f.label}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Contact list */}
//           <div className="flex-1 overflow-y-auto">
//             {loadingContacts && (
//               <div className="flex flex-col items-center justify-center py-14">
//                 <span
//                   className="h-7 w-7 animate-spin rounded-full border-2 border-slate-200"
//                   style={{ borderTopColor: T.primary }}
//                   aria-hidden="true"
//                 />
//                 <p className="mt-3 text-[11px] text-slate-500">
//                   Loading contacts…
//                 </p>
//               </div>
//             )}
//             {!loadingContacts && filteredContacts.length === 0 && (
//               <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
//                 <div
//                   className="mb-2 flex h-11 w-11 items-center justify-center rounded-full"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <IoSearchSharp size={16} />
//                 </div>
//                 <p className="text-[12.5px] font-semibold text-slate-800">
//                   No contacts found
//                 </p>
//                 <p className="mt-0.5 text-[11px] text-slate-500">
//                   Try a different search or filter.
//                 </p>
//               </div>
//             )}

//             {filteredContacts.map((person) => {
//               const active = String(selectedPersonId) === String(person.id);
//               const unread = person.unread_count ?? person.unreadCount ?? 0;
//               return (
//                 <button
//                   key={person.id}
//                   type="button"
//                   onClick={() => handleSelectContact(person)}
//                   className={`relative flex w-full items-center gap-2.5 border-b border-slate-100 px-3 py-2.5 text-left transition ${
//                     active ? "bg-[var(--primary-soft)]" : "hover:bg-slate-50"
//                   }`}
//                 >
//                   {active && (
//                     <span
//                       aria-hidden="true"
//                       className="absolute inset-y-0 left-0 w-[3px]"
//                       style={{ background: T.gradient }}
//                     />
//                   )}

//                   <div className="relative shrink-0">
//                     <img
//                       src={avatarFor(person)}
//                       alt={person.name}
//                       className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
//                     />
//                     <span
//                       className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${
//                         person.online ? "bg-emerald-500" : "bg-slate-400"
//                       }`}
//                     />
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <div className="flex items-center justify-between gap-2">
//                       <span className="truncate text-[13px] font-semibold text-slate-900">
//                         {person.name}
//                       </span>
//                       {unread > 0 && (
//                         <span
//                           className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold text-white"
//                           style={{ background: T.gradient }}
//                         >
//                           {unread}
//                         </span>
//                       )}
//                     </div>
//                     <div className="flex items-center gap-1 truncate text-[11px] text-slate-500">
//                       <span
//                         className={`h-1.5 w-1.5 rounded-full ${
//                           person.online ? "bg-emerald-500" : "bg-slate-400"
//                         }`}
//                       />
//                       {person.online ? "Online" : "Offline"}
//                       {person.role ? ` · ${person.role}` : ""}
//                     </div>
//                   </div>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* ---------------- Chat panel ---------------- */}
//         <div
//           className={`${
//             isChatVisible ? "flex" : "hidden md:flex"
//           } h-[calc(100vh-280px)] min-h-[560px] max-h-[780px] flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70`}
//         >
//           {!selectedPerson ? (
//             <EmptyChat />
//           ) : (
//             <div className="flex h-full flex-col">
//               {/* Chat header */}
//               <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3 py-2.5">
//                 <div className="flex min-w-0 flex-1 items-center gap-2.5">
//                   <button
//                     type="button"
//                     onClick={() => setMobileChatOpen(false)}
//                     aria-label="Back"
//                     className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 md:hidden"
//                   >
//                     <FaChevronLeft size={12} />
//                   </button>

//                   <div className="relative shrink-0">
//                     <img
//                       src={avatarFor(selectedPerson)}
//                       alt={selectedPerson.name}
//                       className="h-9 w-9 rounded-full object-cover"
//                     />
//                     <span
//                       className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${
//                         selectedPerson.online
//                           ? "bg-emerald-500"
//                           : "bg-slate-400"
//                       }`}
//                     />
//                   </div>

//                   <div className="min-w-0">
//                     <p className="truncate text-[13.5px] font-bold text-slate-900">
//                       {selectedPerson.name}
//                     </p>
//                     <p className="flex items-center gap-1 truncate text-[11px] text-slate-500">
//                       <span
//                         className={`h-1.5 w-1.5 rounded-full ${
//                           selectedPerson.online
//                             ? "bg-emerald-500"
//                             : "bg-slate-400"
//                         }`}
//                       />
//                       {selectedPerson.online ? "Online" : "Offline"}
//                       {selectedPerson.role ? ` · ${selectedPerson.role}` : ""}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Desktop actions */}
//                 <div className="hidden items-center gap-1 md:flex">
//                   <button
//                     type="button"
//                     title={canCall ? "Audio Call" : "Audio call unavailable"}
//                     onClick={() => handleStartCall("audio")}
//                     disabled={!canCall}
//                     className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40"
//                   >
//                     <BiPhoneCall size={16} />
//                   </button>
//                   <button
//                     type="button"
//                     title={canCall ? "Video Call" : "Video call unavailable"}
//                     onClick={() => handleStartCall("video")}
//                     disabled={!canCall}
//                     className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40"
//                   >
//                     <BiVideo size={16} />
//                   </button>
//                   <button
//                     type="button"
//                     title="Settings"
//                     onClick={() => setShowSettingsModal(true)}
//                     className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
//                   >
//                     <FiSettings size={15} />
//                   </button>
//                   <button
//                     type="button"
//                     title="Help"
//                     onClick={() =>
//                       showToast("Contact support for help.", "info")
//                     }
//                     className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
//                   >
//                     <IoMdHelpCircleOutline size={16} />
//                   </button>
//                 </div>

//                 {/* Mobile actions */}
//                 <div className="relative md:hidden">
//                   <button
//                     type="button"
//                     onClick={() => setShowIcons(!showIcons)}
//                     aria-label="More"
//                     className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
//                   >
//                     <BsThreeDotsVertical size={14} />
//                   </button>
//                   {showIcons && (
//                     <>
//                       <div
//                         className="fixed inset-0 z-40"
//                         onClick={() => setShowIcons(false)}
//                       />
//                       <div className="absolute right-0 top-full z-50 mt-1 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
//                         <button
//                           className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12.5px] text-slate-700 hover:bg-slate-50 disabled:opacity-50"
//                           onClick={() => {
//                             handleStartCall("audio");
//                             setShowIcons(false);
//                           }}
//                           disabled={!canCall}
//                         >
//                           <BiPhoneCall size={14} /> Audio Call
//                         </button>
//                         <button
//                           className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12.5px] text-slate-700 hover:bg-slate-50 disabled:opacity-50"
//                           onClick={() => {
//                             handleStartCall("video");
//                             setShowIcons(false);
//                           }}
//                           disabled={!canCall}
//                         >
//                           <BiVideo size={14} /> Video Call
//                         </button>
//                         <div className="my-1 border-t border-slate-100" />
//                         <button
//                           className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12.5px] text-slate-700 hover:bg-slate-50"
//                           onClick={() => {
//                             setShowSettingsModal(true);
//                             setShowIcons(false);
//                           }}
//                         >
//                           <FiSettings size={14} /> Settings
//                         </button>
//                         <button
//                           className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12.5px] text-slate-700 hover:bg-slate-50"
//                           onClick={() => {
//                             showToast("Contact support for help.", "info");
//                             setShowIcons(false);
//                           }}
//                         >
//                           <IoMdHelpCircleOutline size={14} /> Help
//                         </button>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>

//               {/* Messages */}
//               <div
//                 ref={scrollRef}
//                 className="flex-1 overflow-y-auto bg-slate-50 px-3 py-4"
//               >
//                 {loadingHistory && (
//                   <p className="py-3 text-center text-[11px] text-slate-500">
//                     Loading messages…
//                   </p>
//                 )}
//                 {!loadingHistory &&
//                   messages.length === 0 &&
//                   selectedPerson && (
//                     <div className="flex flex-col items-center justify-center py-10 text-center">
//                       <div
//                         className="mb-2 flex h-12 w-12 items-center justify-center rounded-full"
//                         style={{
//                           backgroundColor: T.primarySoft,
//                           color: T.primary,
//                         }}
//                       >
//                         <FiSend size={18} />
//                       </div>
//                       <p className="text-[13px] font-semibold text-slate-800">
//                         No messages yet
//                       </p>
//                       <p className="text-[11px] text-slate-500">
//                         Say hi 👋 to {selectedPerson.name}
//                       </p>
//                     </div>
//                   )}

//                 {messages.map((m) => {
//                   const mine = isMine(m);
//                   return (
//                     <div
//                       key={m.id}
//                       className={`my-2 flex gap-2 ${
//                         mine ? "flex-row-reverse" : "flex-row"
//                       }`}
//                     >
//                       <img
//                         src={
//                           mine
//                             ? avatarFor(currentUser)
//                             : avatarFor(selectedPerson)
//                         }
//                         alt=""
//                         className="mt-1 h-8 w-8 shrink-0 rounded-full object-cover"
//                       />
//                       <div
//                         className={`flex max-w-[78%] flex-col ${
//                           mine ? "items-end" : "items-start"
//                         }`}
//                       >
//                         {m.file_url && (
//                           <div className="mb-1">{renderAttachment(m)}</div>
//                         )}
//                         {m.content && (
//                           <div
//                             className={`inline-block whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-[13.5px] ${
//                               mine
//                                 ? "rounded-tr-sm text-white"
//                                 : "rounded-tl-sm border border-slate-200 bg-white text-slate-800"
//                             }`}
//                             style={
//                               mine ? { background: T.gradient } : undefined
//                             }
//                           >
//                             {renderTextWithLinks(m.content)}
//                           </div>
//                         )}
//                         <div className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
//                           <span>{timeOf(m.created_at)}</span>
//                           {mine && m.is_read && (
//                             <>
//                               <span>·</span>
//                               <span className="flex items-center gap-0.5">
//                                 <FaCheck size={8} />
//                                 Read
//                               </span>
//                             </>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               {/* Composer */}
//               {selectedPerson && (
//                 <div className="flex items-end gap-2 border-t border-slate-100 bg-white p-2.5">
//                   <button
//                     type="button"
//                     className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] disabled:opacity-50"
//                     onClick={handleAddFile}
//                     disabled={sending}
//                     title="Attach file"
//                   >
//                     <RiAddCircleLine size={18} />
//                   </button>

//                   <input
//                     type="text"
//                     className="h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                     placeholder={sending ? "Sending…" : "Type a message..."}
//                     value={newMessage}
//                     disabled={sending}
//                     onChange={(e) => setNewMessage(e.target.value)}
//                     onKeyDown={handleSendMessage}
//                   />

//                   <button
//                     type="button"
//                     className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] disabled:opacity-50"
//                     onClick={handleInsertLink}
//                     disabled={sending}
//                     title="Send link"
//                   >
//                     <RiLink size={16} />
//                   </button>

//                   <button
//                     type="button"
//                     onClick={doSendText}
//                     disabled={sending || !newMessage.trim()}
//                     aria-label="Send"
//                     className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
//                     style={{ background: T.gradient }}
//                   >
//                     <FiSend size={15} />
//                   </button>

//                   <input
//                     type="file"
//                     ref={fileInputRef}
//                     style={{ display: "none" }}
//                     onChange={handleFileChange}
//                   />
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Call modals */}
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

//       {/* New chat modal */}
//       {showNewChatModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="new-chat-title"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) setShowNewChatModal(false);
//           }}
//         >
//           <div className="flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//               <div>
//                 <h2
//                   id="new-chat-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   New Chat
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Choose a teammate to message.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowNewChatModal(false)}
//                 aria-label="Close"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
//               >
//                 <FiX size={15} />
//               </button>
//             </div>

//             <div className="border-b border-slate-100 p-3">
//               <div className="relative">
//                 <IoSearchSharp
//                   size={12}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Search by name..."
//                   className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-[13px] text-slate-700 outline-none transition focus:border-[var(--primary)] focus:bg-white focus:ring-2 focus:ring-[var(--primary-ring)]"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   autoFocus
//                 />
//               </div>
//             </div>

//             <div className="flex-1 overflow-y-auto">
//               {filteredContacts.length === 0 && (
//                 <p className="py-8 text-center text-[12.5px] text-slate-500">
//                   No matches found.
//                 </p>
//               )}
//               {filteredContacts.map((person) => (
//                 <button
//                   key={person.id}
//                   type="button"
//                   onClick={() => openChatWith(person)}
//                   className="flex w-full items-center gap-2.5 border-b border-slate-50 px-4 py-2.5 text-left transition hover:bg-slate-50 last:border-0"
//                 >
//                   <div className="relative shrink-0">
//                     <img
//                       src={avatarFor(person)}
//                       alt={person.name}
//                       className="h-9 w-9 rounded-full object-cover"
//                     />
//                     <span
//                       className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white ${
//                         person.online ? "bg-emerald-500" : "bg-slate-400"
//                       }`}
//                     />
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="truncate text-[13px] font-semibold text-slate-900">
//                       {person.name}
//                     </p>
//                     <p className="truncate text-[11px] text-slate-500">
//                       {person.role} · {person.online ? "Online" : "Offline"}
//                     </p>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Settings modal */}
//       {showSettingsModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="chat-settings-title"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) setShowSettingsModal(false);
//           }}
//         >
//           <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//               <div>
//                 <h2
//                   id="chat-settings-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   Chat Settings
//                 </h2>
//                 <p className="text-xs text-slate-500">
//                   Customize your chat experience.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShowSettingsModal(false)}
//                 aria-label="Close"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
//               >
//                 <FiX size={15} />
//               </button>
//             </div>

//             <div className="space-y-1 p-2">
//               {[
//                 { key: "notifications", label: "Desktop notifications" },
//                 { key: "sound", label: "Sound" },
//                 { key: "enterToSend", label: "Press Enter to send" },
//                 { key: "readReceipts", label: "Read receipts" },
//               ].map(({ key, label }) => (
//                 <div
//                   key={key}
//                   className="flex items-center justify-between rounded-lg px-3 py-2.5 hover:bg-slate-50"
//                 >
//                   <span className="text-[13px] font-medium text-slate-700">
//                     {label}
//                   </span>
//                   <Toggle
//                     enabled={!!prefs[key]}
//                     onChange={() =>
//                       setPrefs((p) => ({ ...p, [key]: !p[key] }))
//                     }
//                     label={label}
//                   />
//                 </div>
//               ))}
//             </div>

//             <div className="border-t border-slate-100 bg-slate-50 px-5 py-3">
//               <button
//                 type="button"
//                 onClick={() => setShowSettingsModal(false)}
//                 className="w-full rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
//                 style={{ background: T.gradient }}
//               >
//                 Done
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Toast */}
//       {toast && (
//         <div
//           role="status"
//           className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-xl ${
//             toast.type === "error"
//               ? "bg-rose-600"
//               : toast.type === "info"
//               ? "bg-slate-800"
//               : "bg-emerald-600"
//           }`}
//         >
//           {toast.type === "error" ? (
//             <FiX className="text-xs" />
//           ) : (
//             <FaCheck className="text-xs" />
//           )}
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Chat;






// src/components/project/chat/Chat.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
const Chat = () => {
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

export default Chat;