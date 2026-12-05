// import React, { useState } from "react";
// import { FiEdit } from "react-icons/fi";

// const data = [
//   {
//     hrmsid: "SPYD32323",
//     companyName: "SPY D Technology",
//     Tan: "HYDS75973C",
//     PAN: "ABKCS8757J",
//     Address:
//       "Plot no,518,Meea complex, Madhapur-Hyderabad,Hyderabad,Ts,India-500081",
//     MainPhone: "99124-5759",
//     Industry: "Information Technology",
//     website: "http://spydtech.com",
//     Createdon: "Jul 24, 2024 at 03:28 PM, by Sathish Chiluveru",
//     Modified: "Jul 24, 2024 at 06:11 PM",
//   },
// ];

// const CompanyInformation = () => {
//   const [editable, setEditable] = useState(false);
//   const [companyInfo, setCompanyInfo] = useState(data[0]);
//   const [editedInfo, setEditedInfo] = useState(companyInfo);

//   const handleEdit = () => {
//     setEditable(true);
//   };

//   const handleSave = () => {
//     const options = { year: "numeric", month: "short", day: "2-digit" };
//     const formattedDate = new Date().toLocaleDateString("en-US", options);
//     const formattedTime = new Date().toLocaleTimeString("en-US", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });

//     setCompanyInfo({
//       ...editedInfo,
//       Modified: `${formattedDate} at ${formattedTime}`,
//     });
//     setEditable(false);
//   };

//   const handleCancel = () => {
//     setEditedInfo(companyInfo);
//     setEditable(false);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEditedInfo({ ...editedInfo, [name]: value });
//   };

//   return (
//     <div className="min-h-screen  p-4 mt-4">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#E65F2B] text-sm lg:text-lg font-medium">
//             Admin / Account Details
//           </span>
//         </div>
//       </div>
//       <div className="p-4 flex flex-col items-center">
//         <div>
//           <h2 className="text-center text-lg uppercase font-semibold mb-6 ">
//             SPYD Technology
//           </h2>
//           <div className="space-y-4 text-left rounded-lg bg-white p-4 o overflow-auto">
//             <div className="flex justify-end">
//               {editable ? (
//                 <div className="text-right mr-2 space-x-1">
//                   <button
//                     onClick={handleSave}
//                     className="mr-0 md:mr-4 bg-[#E65F2B] font-semibold w-16 md:w-20 h-9 text-sm md:text-lg text-white rounded-md"
//                   >
//                     Save
//                   </button>
//                   <button
//                     onClick={handleCancel}
//                     className="text-[#E65F2B] font-semibold w-16 md:w-20 h-9 text-sm md:text-lg border border-[#E65F2B] rounded-md"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               ) : (
//                 <FiEdit
//                   className="cursor-pointer text-white text-2xl mr-3 rounded-md p-1.5 bg-[#E65F2B]"
//                   onClick={handleEdit}
//                 />
//               )}
//             </div>
//             {[
//               "hrms id",
//               "companyName",
//               "Tan",
//               "PAN",
//               "MainPhone",
//               "Industry",
//               "website",
//             ].map((field) => (
//               <div
//                 key={field}
//                 className="flex flex-col sm:flex-row items-center md:items-start sm:ml-8"
//               >
//                 <div className="font-semibold text-[#E65F2B] md:text-left text-center sm:pr-4 pr-0 mb-1 text-md md:text-lg sm:w-40">
//                   {field.replace(/^\w/, (c) => c.toUpperCase())}
//                 </div>
//                 <div className="text-[#E65F2B] font-semibold ml-4 sm:ml-12 md:text-left text-center w-full text-sm md:text-lg overflow-auto flex-1">
//                   {editable ? (
//                     <input
//                       type="text"
//                       name={field}
//                       value={editedInfo[field]}
//                       onChange={handleChange}
//                       className="border p-1 border-[#E65F2B] border-opacity-40 rounded-md focus:outline-none w-full"
//                     />
//                   ) : field === "website" ? (
//                     <a href={companyInfo[field]} className="underline">
//                       {companyInfo[field]}
//                     </a>
//                   ) : (
//                     companyInfo[field]
//                   )}
//                 </div>
//               </div>
//             ))}

//             <div className="flex flex-col sm:flex-row items-center md:items-start sm:ml-8">
//               <div className="font-semibold text-[#E65F2B] text-center md:text-left pr-0 md:pr-4 text-lg sm:w-40">
//                 Address
//               </div>
//               <div className="text-[#E65F2B] font-semibold ml-4 sm:ml-12 w-full text-center md:text-left mb-1 overflow-auto flex-1">
//                 {editable ? (
//                   <textarea
//                     name="Address"
//                     value={editedInfo.Address}
//                     onChange={handleChange}
//                     className="border p-1 w-full border-[#E65F2B] border-opacity-40 rounded-md focus:outline-none"
//                   />
//                 ) : (
//                   companyInfo.Address
//                 )}
//               </div>
//             </div>

//             {["Createdon", "Modified"].map((field) => (
//               <div
//                 key={field}
//                 className="flex flex-col md:flex-row md:items-start items-center sm:ml-8"
//               >
//                 <div className="font-semibold text-[#E65F2B] text-center md:text-left pr-0 md:pr-4 text-lg mb-1 sm:w-40">
//                   {field.replace(/^\w/, (c) => c.toUpperCase())}
//                 </div>
//                 <div className="text-[#E65F2B] font-semibold ml-4 sm:ml-12 text-center md:text-left overflow-auto flex-1">
//                   {companyInfo[field]}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompanyInformation;







// import React, { useEffect, useState } from "react";
// import { FiEdit } from "react-icons/fi";
// import { companyInfoAPI } from "../../../services/api";

// const EMPTY = {
//   hrmsid: "",
//   companyName: "",
//   Tan: "",
//   PAN: "",
//   Address: "",
//   MainPhone: "",
//   Industry: "",
//   website: "",
//   Createdon: "",
//   Modified: "",
// };

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const CompanyInformation = () => {
//   const [editable, setEditable] = useState(false);
//   const [companyInfo, setCompanyInfo] = useState(EMPTY);
//   const [editedInfo, setEditedInfo] = useState(EMPTY);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     (async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const { data } = await companyInfoAPI.get();
//         setCompanyInfo(data);
//         setEditedInfo(data);
//       } catch (err) {
//         setError(errMsg(err));
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const handleEdit = () => {
//     setEditedInfo(companyInfo);
//     setEditable(true);
//   };

//   const handleSave = async () => {
//     setSaving(true);
//     setError("");
//     try {
//       const payload = {
//         hrmsid: editedInfo.hrmsid,
//         companyName: editedInfo.companyName,
//         Tan: editedInfo.Tan,
//         PAN: editedInfo.PAN,
//         Address: editedInfo.Address,
//         MainPhone: editedInfo.MainPhone,
//         Industry: editedInfo.Industry,
//         website: editedInfo.website,
//       };
//       const { data } = await companyInfoAPI.update(payload);
//       setCompanyInfo(data);
//       setEditedInfo(data);
//       setEditable(false);
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleCancel = () => {
//     setEditedInfo(companyInfo);
//     setEditable(false);
//     setError("");
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEditedInfo({ ...editedInfo, [name]: value });
//   };

//   const fields = [
//     "hrmsid",          // ← was "hrms id" — bug fix
//     "companyName",
//     "Tan",
//     "PAN",
//     "MainPhone",
//     "Industry",
//     "website",
//   ];

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       <div className="flex flex-col md:flex-row justify-between">
//         <span className="text-[#E65F2B] text-sm lg:text-lg font-medium">
//           Admin / Company Information
//         </span>
//       </div>

//       <div className="p-4 flex flex-col items-center">
//         <div className="w-full max-w-3xl">
//           <h2 className="text-center text-lg uppercase font-semibold mb-6">
//             {companyInfo.companyName || "Company"}
//           </h2>

//           {error && (
//             <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//               {error}
//             </div>
//           )}

//           <div className="space-y-4 text-left rounded-lg bg-white p-4 overflow-auto">
//             <div className="flex justify-end">
//               {editable ? (
//                 <div className="text-right mr-2 space-x-1">
//                   <button
//                     onClick={handleSave}
//                     disabled={saving}
//                     className="mr-0 md:mr-4 bg-[#E65F2B] font-semibold w-16 md:w-20 h-9 text-sm md:text-lg text-white rounded-md disabled:opacity-60"
//                   >
//                     {saving ? "..." : "Save"}
//                   </button>
//                   <button
//                     onClick={handleCancel}
//                     disabled={saving}
//                     className="text-[#E65F2B] font-semibold w-16 md:w-20 h-9 text-sm md:text-lg border border-[#E65F2B] rounded-md"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               ) : (
//                 <FiEdit
//                   className="cursor-pointer text-white text-2xl mr-3 rounded-md p-1.5 bg-[#E65F2B]"
//                   onClick={handleEdit}
//                 />
//               )}
//             </div>

//             {loading ? (
//               <div className="text-center text-gray-500 py-8">
//                 Loading company information…
//               </div>
//             ) : (
//               <>
//                 {fields.map((field) => (
//                   <div
//                     key={field}
//                     className="flex flex-col sm:flex-row items-center md:items-start sm:ml-8"
//                   >
//                     <div className="font-semibold text-[#E65F2B] md:text-left text-center sm:pr-4 pr-0 mb-1 text-md md:text-lg sm:w-40">
//                       {field === "hrmsid"
//                         ? "HRMS ID"
//                         : field.replace(/^\w/, (c) => c.toUpperCase())}
//                     </div>
//                     <div className="text-[#E65F2B] font-semibold ml-4 sm:ml-12 md:text-left text-center w-full text-sm md:text-lg overflow-auto flex-1">
//                       {editable ? (
//                         <input
//                           type="text"
//                           name={field}
//                           value={editedInfo[field] ?? ""}
//                           onChange={handleChange}
//                           className="border p-1 border-[#E65F2B] border-opacity-40 rounded-md focus:outline-none w-full"
//                         />
//                       ) : field === "website" && companyInfo[field] ? (
//                         <a href={companyInfo[field]} className="underline">
//                           {companyInfo[field]}
//                         </a>
//                       ) : (
//                         companyInfo[field] || "—"
//                       )}
//                     </div>
//                   </div>
//                 ))}

//                 <div className="flex flex-col sm:flex-row items-center md:items-start sm:ml-8">
//                   <div className="font-semibold text-[#E65F2B] text-center md:text-left pr-0 md:pr-4 text-lg sm:w-40">
//                     Address
//                   </div>
//                   <div className="text-[#E65F2B] font-semibold ml-4 sm:ml-12 w-full text-center md:text-left mb-1 overflow-auto flex-1">
//                     {editable ? (
//                       <textarea
//                         name="Address"
//                         value={editedInfo.Address ?? ""}
//                         onChange={handleChange}
//                         className="border p-1 w-full border-[#E65F2B] border-opacity-40 rounded-md focus:outline-none"
//                       />
//                     ) : (
//                       companyInfo.Address || "—"
//                     )}
//                   </div>
//                 </div>

//                 {["Createdon", "Modified"].map((field) => (
//                   <div
//                     key={field}
//                     className="flex flex-col md:flex-row md:items-start items-center sm:ml-8"
//                   >
//                     <div className="font-semibold text-[#E65F2B] text-center md:text-left pr-0 md:pr-4 text-lg mb-1 sm:w-40">
//                       {field.replace(/^\w/, (c) => c.toUpperCase())}
//                     </div>
//                     <div className="text-[#E65F2B] font-semibold ml-4 sm:ml-12 text-center md:text-left overflow-auto flex-1">
//                       {companyInfo[field] || "—"}
//                     </div>
//                   </div>
//                 ))}
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompanyInformation;











// import React, { useEffect, useState } from "react";
// import {
//   FiEdit2, FiSave, FiX, FiAlertCircle, FiGlobe, FiExternalLink,
//   FiHash, FiBriefcase, FiFileText, FiShield, FiPhone, FiMapPin,
//   FiCalendar, FiClock,
// } from "react-icons/fi";
// import { toast } from "react-toastify";
// import { companyInfoAPI } from "../../../services/api";

// const EMPTY = {
//   hrmsid: "",
//   companyName: "",
//   Tan: "",
//   PAN: "",
//   Address: "",
//   MainPhone: "",
//   Industry: "",
//   website: "",
//   Createdon: "",
//   Modified: "",
// };

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const formatDate = (value) => {
//   if (!value) return "—";
//   try {
//     return new Date(value).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   } catch {
//     return value;
//   }
// };

// const formatDateTime = (value) => {
//   if (!value) return "—";
//   try {
//     return new Date(value).toLocaleString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   } catch {
//     return value;
//   }
// };

// // ═══════════════════════════════════════════════════════════
// // FieldCard — self-contained bento tile
// // ═══════════════════════════════════════════════════════════
// const FieldCard = ({
//   icon: Icon,
//   label,
//   name,
//   value,
//   mono,
//   editable,
//   onChange,
//   span = 1,
//   multiline = false,
//   isLink = false,
//   accent = "neutral",
//   size = "sm",
// }) => {
//   const spanCls =
//     {
//       1: "md:col-span-1",
//       2: "md:col-span-2",
//       3: "md:col-span-3",
//       4: "md:col-span-4",
//     }[span] || "md:col-span-1";

//   const accentMap = {
//     primary: {
//       iconBg: "bg-primary-soft",
//       iconText: "text-primary",
//       hoverBorder: "hover:border-primary-border",
//     },
//     neutral: {
//       iconBg: "bg-slate-50",
//       iconText: "text-slate-500",
//       hoverBorder: "hover:border-slate-300",
//     },
//   };
//   const a = accentMap[accent] || accentMap.neutral;

//   const isLarge = size === "lg";
//   const valueCls = isLarge
//     ? "text-[20px] md:text-[22px] font-black tracking-tight"
//     : "text-[14px] font-semibold";

//   return (
//     <div
//       className={`${spanCls} group bg-white border border-slate-200 rounded-xl
//                   p-3.5 transition-all duration-200 ${a.hoverBorder}
//                   ${!editable ? "hover:shadow-md" : ""}`}
//     >
//       {/* Header */}
//       <div className="flex items-center gap-2 mb-2.5">
//         <div
//           className={`w-6 h-6 rounded-md ${a.iconBg} flex items-center justify-center flex-shrink-0`}
//         >
//           <Icon size={11} className={a.iconText} />
//         </div>
//         <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//           {label}
//         </span>
//       </div>

//       {/* Body */}
//       {editable ? (
//         multiline ? (
//           <textarea
//             name={name}
//             value={value ?? ""}
//             onChange={onChange}
//             rows={3}
//             placeholder={`Enter ${label.toLowerCase()}…`}
//             className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-900
//                        placeholder:text-slate-400 focus:bg-white focus:border-primary
//                        focus:ring-2 focus:ring-primary-ring outline-none resize-none transition-all"
//           />
//         ) : (
//           <input
//             type="text"
//             name={name}
//             value={value ?? ""}
//             onChange={onChange}
//             placeholder={`Enter ${label.toLowerCase()}…`}
//             className={`w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-lg
//                        text-[13px] text-slate-900 placeholder:text-slate-400
//                        focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring
//                        outline-none transition-all ${mono ? "font-mono" : ""}`}
//           />
//         )
//       ) : isLink && value ? (
//         <a
//           href={value}
//           target="_blank"
//           rel="noreferrer"
//           className="inline-flex items-center gap-1.5 max-w-full text-primary font-semibold text-[13px]
//                      hover:underline underline-offset-2 transition-colors"
//         >
//           <span className="truncate">{value}</span>
//           <FiExternalLink size={10} className="flex-shrink-0 opacity-60" />
//         </a>
//       ) : (
//         <p
//           className={`${valueCls} ${
//             value ? "text-slate-900" : "text-slate-300 italic font-normal text-[13px]"
//           } ${mono ? "font-mono" : ""} truncate leading-tight`}
//           title={value || ""}
//         >
//           {value || "—"}
//         </p>
//       )}
//     </div>
//   );
// };

// // ═══════════════════════════════════════════════════════════
// // Main component
// // ═══════════════════════════════════════════════════════════
// const CompanyInformation = () => {
//   const [editable, setEditable] = useState(false);
//   const [companyInfo, setCompanyInfo] = useState(EMPTY);
//   const [editedInfo, setEditedInfo] = useState(EMPTY);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     (async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const { data } = await companyInfoAPI.get();
//         setCompanyInfo(data);
//         setEditedInfo(data);
//       } catch (err) {
//         setError(errMsg(err));
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const handleEdit = () => {
//     setEditedInfo(companyInfo);
//     setEditable(true);
//   };

//   const handleSave = async () => {
//     setSaving(true);
//     setError("");
//     try {
//       const payload = {
//         hrmsid: editedInfo.hrmsid,
//         companyName: editedInfo.companyName,
//         Tan: editedInfo.Tan,
//         PAN: editedInfo.PAN,
//         Address: editedInfo.Address,
//         MainPhone: editedInfo.MainPhone,
//         Industry: editedInfo.Industry,
//         website: editedInfo.website,
//       };
//       const { data } = await companyInfoAPI.update(payload);
//       setCompanyInfo(data);
//       setEditedInfo(data);
//       setEditable(false);
//       toast.success("Company information updated");
//     } catch (err) {
//       setError(errMsg(err));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleCancel = () => {
//     setEditedInfo(companyInfo);
//     setEditable(false);
//     setError("");
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEditedInfo({ ...editedInfo, [name]: value });
//   };

//   const displayName = companyInfo.companyName || "Company";

//   // ─── Loading skeleton — bento grid ─────────────────────
//   const renderSkeleton = () => (
//     <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//       {[
//         { span: "md:col-span-1", h: "h-20" },
//         { span: "md:col-span-3", h: "h-20" },
//         { span: "md:col-span-1", h: "h-16" },
//         { span: "md:col-span-1", h: "h-16" },
//         { span: "md:col-span-1", h: "h-16" },
//         { span: "md:col-span-1", h: "h-16" },
//         { span: "md:col-span-1", h: "h-16" },
//         { span: "md:col-span-3", h: "h-24" },
//       ].map((item, i) => (
//         <div
//           key={i}
//           className={`${item.span} ${item.h} bg-white rounded-xl border border-slate-200 p-3.5 animate-pulse`}
//         >
//           <div className="flex items-center gap-2 mb-2.5">
//             <div className="w-6 h-6 rounded-md bg-slate-200/70" />
//             <div className="h-2 bg-slate-200/70 rounded w-16" />
//           </div>
//           <div className="h-3 bg-slate-200/60 rounded w-24" />
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <div className="p-4 mt-4 min-h-screen pb-10">
//       <div className="max-w-5xl mx-auto">
//         {/* ═══ Page Header ═══ */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-5">
//           <div>
//             <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
//               Admin · Company Information
//             </p>
//             <h1 className="text-[26px] md:text-[30px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
//               {displayName}
//             </h1>
//             <p className="text-sm text-slate-500 mt-1">
//               Organization profile and registered details.
//             </p>
//           </div>

//           {!loading && (
//             <div className="flex items-center gap-2">
//               {!editable ? (
//                 <button
//                   onClick={handleEdit}
//                   className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-white border border-slate-200
//                              text-slate-700 text-[12px] font-bold shadow-sm
//                              hover:border-primary hover:text-primary transition-colors"
//                 >
//                   <FiEdit2 size={13} /> Edit Details
//                 </button>
//               ) : (
//                 <>
//                   <button
//                     onClick={handleCancel}
//                     disabled={saving}
//                     className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-white border border-slate-200
//                                text-slate-600 text-[12px] font-bold
//                                hover:bg-slate-50 disabled:opacity-40 transition-colors"
//                   >
//                     <FiX size={13} /> Cancel
//                   </button>
//                   <button
//                     onClick={handleSave}
//                     disabled={saving}
//                     className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-primary hover:bg-primary-hover
//                                text-primary-foreground text-[12px] font-bold
//                                shadow-sm shadow-primary-sm disabled:opacity-40 transition-colors"
//                   >
//                     <FiSave size={13} /> {saving ? "Saving…" : "Save Changes"}
//                   </button>
//                 </>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Error */}
//         {error && (
//           <div className="mb-4 flex items-start gap-2 text-[12.5px] text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
//             <FiAlertCircle size={13} className="flex-shrink-0 mt-0.5" />
//             <span>{error}</span>
//           </div>
//         )}

//         {/* ═══ Bento Grid ═══ */}
//         {loading ? (
//           renderSkeleton()
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//             {/* Row 1 — Identity */}
//             <FieldCard
//               icon={FiHash}
//               label="HRMS ID"
//               name="hrmsid"
//               value={editable ? editedInfo.hrmsid : companyInfo.hrmsid}
//               mono
//               editable={editable}
//               onChange={handleChange}
//               span={1}
//               accent="primary"
//             />

//             <FieldCard
//               icon={FiBriefcase}
//               label="Company Name"
//               name="companyName"
//               value={editable ? editedInfo.companyName : companyInfo.companyName}
//               editable={editable}
//               onChange={handleChange}
//               span={3}
//               accent="primary"
//               size="lg"
//             />

//             {/* Row 2 — Compliance & contact */}
//             <FieldCard
//               icon={FiBriefcase}
//               label="Industry"
//               name="Industry"
//               value={editable ? editedInfo.Industry : companyInfo.Industry}
//               editable={editable}
//               onChange={handleChange}
//               span={1}
//             />

//             <FieldCard
//               icon={FiFileText}
//               label="TAN"
//               name="Tan"
//               value={editable ? editedInfo.Tan : companyInfo.Tan}
//               mono
//               editable={editable}
//               onChange={handleChange}
//               span={1}
//             />

//             <FieldCard
//               icon={FiShield}
//               label="PAN"
//               name="PAN"
//               value={editable ? editedInfo.PAN : companyInfo.PAN}
//               mono
//               editable={editable}
//               onChange={handleChange}
//               span={1}
//             />

//             <FieldCard
//               icon={FiPhone}
//               label="Main Phone"
//               name="MainPhone"
//               value={editable ? editedInfo.MainPhone : companyInfo.MainPhone}
//               editable={editable}
//               onChange={handleChange}
//               span={1}
//             />

//             {/* Row 3 — Website + Address */}
//             <FieldCard
//               icon={FiGlobe}
//               label="Website"
//               name="website"
//               value={editable ? editedInfo.website : companyInfo.website}
//               editable={editable}
//               onChange={handleChange}
//               span={1}
//               accent="primary"
//               isLink
//             />

//             <FieldCard
//               icon={FiMapPin}
//               label="Address"
//               name="Address"
//               value={editable ? editedInfo.Address : companyInfo.Address}
//               editable={editable}
//               onChange={handleChange}
//               span={3}
//               multiline
//             />
//           </div>
//         )}

//         {/* ═══ Metadata strip ═══ */}
//         {!loading && (
//           <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3
//                           px-4 py-2.5 bg-white rounded-xl border border-slate-200 shadow-sm">
//             <div className="flex items-center gap-1.5 text-[11px]">
//               <FiCalendar size={11} className="text-slate-400 flex-shrink-0" />
//               <span className="font-bold uppercase tracking-wider text-slate-400 text-[9.5px]">
//                 Created
//               </span>
//               <span className="font-semibold text-slate-700 tabular-nums font-mono">
//                 {companyInfo.Createdon
//                   ? formatDateTime(companyInfo.Createdon)
//                   : "—"}
//               </span>
//             </div>

//             <div className="hidden sm:block w-px h-3 bg-slate-200" />

//             <div className="flex items-center gap-1.5 text-[11px]">
//               <FiClock size={11} className="text-slate-400 flex-shrink-0" />
//               <span className="font-bold uppercase tracking-wider text-slate-400 text-[9.5px]">
//                 Modified
//               </span>
//               <span className="font-semibold text-slate-700 tabular-nums font-mono">
//                 {companyInfo.Modified
//                   ? formatDateTime(companyInfo.Modified)
//                   : "—"}
//               </span>
//             </div>
//           </div>
//         )}

//         {/* ═══ Footer note ═══ */}
//         <p className="text-[10.5px] text-slate-400 mt-3 text-center leading-relaxed">
//           System-managed record · Timestamps update automatically on save.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default CompanyInformation;



// src/admin/options/company_info/CompanyInformation.jsx
import React, { useEffect, useState } from "react";
import {
  FiEdit2, FiSave, FiX, FiAlertCircle, FiGlobe, FiExternalLink,
  FiHash, FiBriefcase, FiFileText, FiShield, FiPhone, FiMapPin,
  FiCalendar, FiClock,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { companyInfoAPI } from "../../../services/api";

const EMPTY = {
  hrmsid: "", companyName: "", Tan: "", PAN: "", Address: "",
  MainPhone: "", Industry: "", website: "", Createdon: "", Modified: "",
  logo_url: "", // ✅ Added logo field
};

const errMsg = (err) => err?.response?.data?.detail || err?.message || "Something went wrong";

const formatDateTime = (value) => {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString("en-GB", {
      day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  } catch { return value; }
};

const FieldCard = ({ icon: Icon, label, name, value, mono, editable, onChange, span = 1, multiline = false, isLink = false }) => {
  const spanCls = { 1: "md:col-span-1", 2: "md:col-span-2", 3: "md:col-span-3" }[span] || "md:col-span-1";
  return (
    <div className={`${spanCls} bg-white border border-slate-200 rounded-xl p-3.5 hover:shadow-md transition-all`}>
      <div className="flex items-center gap-2 mb-2.5">
        <div className="w-6 h-6 rounded-md bg-primary-soft flex items-center justify-center flex-shrink-0">
          <Icon size={11} className="text-primary" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
      </div>
      {editable ? (
        multiline ? (
          <textarea name={name} value={value ?? ""} onChange={onChange} rows={3} className="w-full p-2 bg-slate-50 border rounded-lg text-sm outline-none focus:border-primary" />
        ) : (
          <input type="text" name={name} value={value ?? ""} onChange={onChange} className={`w-full h-9 px-2 bg-slate-50 border rounded-lg text-sm outline-none focus:border-primary ${mono ? "font-mono" : ""}`} />
        )
      ) : isLink && value ? (
        <a href={value} target="_blank" rel="noreferrer" className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
          {value} <FiExternalLink size={10} />
        </a>
      ) : (
        <p className={`text-sm font-semibold text-slate-900 truncate ${mono ? "font-mono" : ""}`}>{value || "—"}</p>
      )}
    </div>
  );
};

const CompanyInformation = () => {
  const [editable, setEditable] = useState(false);
  const [companyInfo, setCompanyInfo] = useState(EMPTY);
  const [editedInfo, setEditedInfo] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await companyInfoAPI.get();
        setCompanyInfo(data);
        setEditedInfo(data);
      } catch (err) {
        toast.error(errMsg(err));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await companyInfoAPI.update(editedInfo);
      setCompanyInfo(data);
      setEditable(false);
      toast.success("Company information updated");
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => setEditedInfo({ ...editedInfo, [e.target.name]: e.target.value });

  if (loading) return <div className="p-10 text-center">Loading company information...</div>;

  return (
    <div className="p-4 mt-4 min-h-screen pb-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">Admin · Company Information</p>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">{companyInfo.companyName || "Company"}</h1>
          </div>
          <div className="flex gap-2">
            {!editable ? (
              <button onClick={() => setEditable(true)} className="flex items-center gap-1.5 h-10 px-4 rounded-lg bg-white border text-sm font-bold shadow-sm hover:border-primary">
                <FiEdit2 size={13} /> Edit Details
              </button>
            ) : (
              <>
                <button onClick={() => { setEditedInfo(companyInfo); setEditable(false); }} className="h-10 px-4 rounded-lg text-sm font-bold bg-white border">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex items-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-white text-sm font-bold disabled:opacity-50">
                  <FiSave size={13} /> {saving ? "Saving..." : "Save"}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* ✅ COMPANY LOGO CARD */}
          <div className="md:col-span-1 bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center shadow-sm">
            {companyInfo.logo_url ? (
              <img src={companyInfo.logo_url} alt="Company Logo" className="w-32 h-32 object-contain mb-3" />
            ) : (
              <div className="w-32 h-32 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <FiBriefcase className="text-slate-300 text-4xl" />
              </div>
            )}
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Company Logo</span>
          </div>

          {/* DETAILS BENTO GRID */}
          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <FieldCard icon={FiHash} label="HRMS ID" name="hrmsid" value={editable ? editedInfo.hrmsid : companyInfo.hrmsid} mono editable={editable} onChange={handleChange} />
            <div className="md:col-span-2">
              <FieldCard icon={FiBriefcase} label="Company Name" name="companyName" value={editable ? editedInfo.companyName : companyInfo.companyName} editable={editable} onChange={handleChange} />
            </div>
            
            <FieldCard icon={FiFileText} label="TAN" name="Tan" value={editable ? editedInfo.Tan : companyInfo.Tan} mono editable={editable} onChange={handleChange} />
            <FieldCard icon={FiShield} label="PAN" name="PAN" value={editable ? editedInfo.PAN : companyInfo.PAN} mono editable={editable} onChange={handleChange} />
            <FieldCard icon={FiPhone} label="Main Phone" name="MainPhone" value={editable ? editedInfo.MainPhone : companyInfo.MainPhone} editable={editable} onChange={handleChange} />
            
            <FieldCard icon={FiGlobe} label="Website" name="website" value={editable ? editedInfo.website : companyInfo.website} isLink editable={editable} onChange={handleChange} />
            <div className="md:col-span-2">
              <FieldCard icon={FiMapPin} label="Address" name="Address" value={editable ? editedInfo.Address : companyInfo.Address} multiline editable={editable} onChange={handleChange} />
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-4 flex items-center justify-between px-4 py-2.5 bg-white rounded-xl border shadow-sm text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <FiCalendar size={12} /> Created: {formatDateTime(companyInfo.Createdon)}
          </div>
          <div className="flex items-center gap-1.5">
            <FiClock size={12} /> Modified: {formatDateTime(companyInfo.Modified)}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CompanyInformation;