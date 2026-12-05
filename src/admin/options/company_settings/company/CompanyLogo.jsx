// import React, { useState } from "react";
// import { v4 as uuidv4 } from "uuid";
// import Cropper from "react-easy-crop";
// import { FaPlusCircle } from "react-icons/fa";
// import { format } from "date-fns";

// const getCroppedImg = (imageSrc, pixelCrop) => {
//   const canvas = document.createElement("canvas");
//   const ctx = canvas.getContext("2d");
//   const image = new Image();

//   return new Promise((resolve, reject) => {
//     image.onload = () => {
//       const { width, height } = image;
//       const cropX = pixelCrop.x;
//       const cropY = pixelCrop.y;
//       const cropWidth = pixelCrop.width;
//       const cropHeight = pixelCrop.height;

//       canvas.width = cropWidth;
//       canvas.height = cropHeight;

//       ctx.drawImage(
//         image,
//         cropX,
//         cropY,
//         cropWidth,
//         cropHeight,
//         0,
//         0,
//         cropWidth,
//         cropHeight
//       );

//       canvas.toBlob((blob) => {
//         if (blob) {
//           const croppedImageUrl = URL.createObjectURL(blob);
//           resolve(croppedImageUrl);
//         } else {
//           reject(new Error("Failed to crop image"));
//         }
//       }, "image/jpeg");
//     };

//     image.src = imageSrc;
//   });
// };

// const CompanyLogo = ({ isModalOpen, setIsModalOpen, logActivity }) => {
//   const [logos, setLogos] = useState([]);
//   const [image, setImage] = useState(null);
//   const [croppedImage, setCroppedImage] = useState(null);
//   const [crop, setCrop] = useState({ x: 0, y: 0 });
//   const [zoom, setZoom] = useState(1);
//   const [isCropping, setIsCropping] = useState(false);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImage(reader.result);
//         setIsCropping(true); // Show cropping modal
//       };
//       reader.readAsDataURL(file); // Read the file as a data URL
//     }
//   };

//   const handleCropComplete = async (croppedArea, croppedAreaPixels) => {
//     const croppedImageUrl = await getCroppedImg(image, croppedAreaPixels);
//     setCroppedImage(croppedImageUrl);
//   };

//   const handleLogoSubmit = () => {
//     if (croppedImage) {
//       const newLogo = {
//         id: uuidv4(),
//         logoUrl: croppedImage,
//         status: "Active",
//       };

//       setLogos([...logos, newLogo]);
//       logActivity("Added a new company logo.");
//       setImage(null);
//       setCroppedImage(null);
//       setIsCropping(false);
//       setIsModalOpen(false); // Close the modal after submission
//     }
//   };

//   const currentDateTime = format(new Date(), "dd/MM/yyyy | hh:mm:ss a");

//   return (
//     <div className="flex flex-col flex-grow p-4 ">
//       {/* Header and Add Logo Button */}
//       <div className="flex items-center mb-4 justify-center">
//         <h1 className="text-lg text-[#E65F2B] mr-2">Company Logo</h1>
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="bg-[#E65F2B]  text-white px-6 py-3 rounded-md hover:from-[#d4551a] hover:to-[#ffc107]"
//         >
//           Add Logo
//         </button>
//       </div>

//       <div className="flex flex-wrap justify-center gap-4">
//         {logos.map((logo) => (
//           <div
//             key={logo.id}
//             className="flex items-center justify-center p-2 rounded-md shadow-sm"
//             style={{ width: "300px", height: "300px" }}
//           >
//             <img
//               src={logo.logoUrl}
//               alt="Company Logo"
//               className="object-contain"
//               style={{ width: "100%", height: "100%" }}
//             />
//           </div>
//         ))}
//       </div>

//       {/* Modal for cropping and adding new company logo */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md ">
//             <h2 className="text-2xl mb-4 text-[#E65F2B]">
//               Add New Company Logo
//             </h2>
//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-40">
//                 Upload Logo
//               </label>
//               <input
//                 type="file"
//                 onChange={handleFileChange}
//                 className="border-[#E65F2B] border rounded-md shadow-sm h-full px-2 flex-1 file:bg-[#E65F2B] file:text-white file:border-[#E65F2B]"
//               />
//             </div>

//             {/* Cropping Modal */}
//             {isCropping && image && (
//               <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//                 <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//                   <h3 className="text-xl mb-4 text-[#E65F2B]">
//                     Crop Your Logo
//                   </h3>
//                   <div
//                     className="relative"
//                     style={{ height: "400px", width: "100%" }}
//                   >
//                     <Cropper
//                       image={image}
//                       crop={crop}
//                       zoom={zoom}
//                       aspect={1}
//                       onCropChange={setCrop}
//                       onZoomChange={setZoom}
//                       onCropComplete={handleCropComplete}
//                     />
//                   </div>
//                   <div className="flex justify-end gap-4 mt-4">
//                     <button
//                       onClick={() => {
//                         setImage(null);
//                         setCroppedImage(null);
//                         setIsCropping(false);
//                       }}
//                       className="bg-gray-300 text-black px-4 py-2 rounded-md hover:bg-gray-400"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       onClick={handleLogoSubmit}
//                       className="bg-[#E65F2B] text-white px-4 py-2 rounded-md hover:bg-[#d4551a]"
//                     >
//                       Add Logo
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Pay Slip Header - Conditional Rendering */}
//       {logos.length > 0 && (
//         <div className="mt-8 p-4 bg-white shadow-md rounded-lg flex items-center justify-between overflow-x-auto">
//           {/* Left Logo */}
//           <div className="flex-shrink-0 flex items-center">
//             <img
//               src={logos[0].logoUrl}
//               alt="Company Logo"
//               className="w-16 h-16 object-contain"
//             />
//           </div>

//           {/* Middle Content */}
//           <div className="flex flex-col items-center mx-4 min-w-max">
//             <h1 className="text-xl font-semibold text-[#E65F2B] whitespace-nowrap">
//               Pay Slip
//             </h1>
//             <h2 className="text-lg text-[#E65F2B] whitespace-nowrap">
//               SpyD Technology
//             </h2>
//           </div>

//           {/* Right End Date and Time */}
//           <div className="text-gray-600 whitespace-nowrap flex-shrink-0">
//             {currentDateTime}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CompanyLogo;






// // src/admin/options/company_settings/company/CompanyLogo.jsx
// import React, { useCallback, useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";
// import Cropper from "react-easy-crop";
// import { FaPlusCircle, FaTrash, FaUpload } from "react-icons/fa";
// import { FiX } from "react-icons/fi";
// import { format } from "date-fns";

// const getCroppedImg = (imageSrc, pixelCrop) => {
//   const canvas = document.createElement("canvas");
//   const ctx = canvas.getContext("2d");
//   const image = new Image();

//   return new Promise((resolve, reject) => {
//     image.onload = () => {
//       const { width, height } = image;
//       const cropX = pixelCrop.x;
//       const cropY = pixelCrop.y;
//       const cropWidth = pixelCrop.width;
//       const cropHeight = pixelCrop.height;

//       canvas.width = cropWidth;
//       canvas.height = cropHeight;

//       ctx.drawImage(
//         image,
//         cropX,
//         cropY,
//         cropWidth,
//         cropHeight,
//         0,
//         0,
//         cropWidth,
//         cropHeight
//       );

//       canvas.toBlob((blob) => {
//         if (blob) {
//           const croppedImageUrl = URL.createObjectURL(blob);
//           resolve(croppedImageUrl);
//         } else {
//           reject(new Error("Failed to crop image"));
//         }
//       }, "image/jpeg");
//     };

//     image.src = imageSrc;
//   });
// };

// // Theme tokens with fallbacks so nothing breaks if a var is missing
// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
//   gradientBr:
//     "linear-gradient(to bottom right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const CompanyLogo = ({ isModalOpen, setIsModalOpen, logActivity }) => {
//   const [logos, setLogos] = useState([]);
//   const [image, setImage] = useState(null);
//   const [croppedImage, setCroppedImage] = useState(null);
//   const [crop, setCrop] = useState({ x: 0, y: 0 });
//   const [zoom, setZoom] = useState(1);

//   // Reset internal state whenever modal closes
//   useEffect(() => {
//     if (!isModalOpen) {
//       setImage(null);
//       setCroppedImage(null);
//       setCrop({ x: 0, y: 0 });
//       setZoom(1);
//     }
//   }, [isModalOpen]);

//   // Escape to close
//   useEffect(() => {
//     if (!isModalOpen) return;
//     const onKey = (e) => {
//       if (e.key === "Escape") setIsModalOpen(false);
//     };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [isModalOpen, setIsModalOpen]);

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setImage(reader.result);
//       setCroppedImage(null);
//       setCrop({ x: 0, y: 0 });
//       setZoom(1);
//     };
//     reader.readAsDataURL(file);
//     e.target.value = ""; // allow re-selecting same file
//   };

//   const handleCropComplete = useCallback(
//     async (_, croppedAreaPixels) => {
//       try {
//         const url = await getCroppedImg(image, croppedAreaPixels);
//         setCroppedImage(url);
//       } catch (err) {
//         console.error("Crop failed:", err);
//       }
//     },
//     [image]
//   );

//   const handleSubmit = () => {
//     if (!croppedImage) return;
//     const newLogo = { id: uuidv4(), logoUrl: croppedImage, status: "Active" };
//     setLogos((prev) => [...prev, newLogo]);
//     logActivity("Added a new company logo.");
//     setIsModalOpen(false);
//   };

//   const handleDelete = (id) => {
//     setLogos((prev) => prev.filter((l) => l.id !== id));
//     logActivity("Removed a company logo.");
//   };

//   const currentDateTime = format(new Date(), "dd/MM/yyyy | hh:mm:ss a");

//   return (
//     <div className="flex flex-col gap-6">
//       {/* Header + Add button */}
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h2 className="text-base font-semibold text-slate-900">
//             Company Logos
//           </h2>
//           <p className="text-xs text-slate-500">
//             Upload and manage your organization's logo.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setIsModalOpen(true)}
//           className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//           style={{
//             background: T.gradient,
//             boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//           }}
//         >
//           <FaPlusCircle />
//           Add Logo
//         </button>
//       </div>

//       {/* Gallery or empty state */}
//       {logos.length === 0 ? (
//         <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">
//           <div
//             className="mb-3 flex h-14 w-14 items-center justify-center rounded-full"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <FaUpload className="text-xl" />
//           </div>
//           <p className="text-sm font-medium text-slate-700">
//             No logo uploaded yet
//           </p>
//           <p className="mb-4 text-xs text-slate-400">
//             Upload a square logo — you can crop it before saving.
//           </p>
//           <button
//             type="button"
//             onClick={() => setIsModalOpen(true)}
//             className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
//             style={{ borderColor: T.primary, color: T.primary }}
//           >
//             Upload logo
//           </button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {logos.map((logo) => (
//             <div
//               key={logo.id}
//               className="group relative aspect-square overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 p-4"
//             >
//               <img
//                 src={logo.logoUrl}
//                 alt="Company logo"
//                 className="h-full w-full object-contain"
//               />
//               <span
//                 className="absolute bottom-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 {logo.status}
//               </span>
//               <button
//                 type="button"
//                 onClick={() => handleDelete(logo.id)}
//                 aria-label="Remove logo"
//                 className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-rose-500 opacity-0 shadow-sm transition hover:bg-rose-50 group-hover:opacity-100"
//               >
//                 <FaTrash className="text-[11px]" />
//               </button>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Pay Slip preview (only when a logo exists) */}
//       {logos.length > 0 && (
//         <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
//           <div className="flex items-center justify-between gap-3 overflow-x-auto">
//             <img
//               src={logos[0].logoUrl}
//               alt="Company logo"
//               className="h-14 w-14 flex-shrink-0 object-contain"
//             />
//             <div className="flex min-w-max flex-col items-center px-2">
//               <h3
//                 className="whitespace-nowrap text-lg font-bold"
//                 style={{ color: T.primary }}
//               >
//                 Pay Slip
//               </h3>
//               <p className="whitespace-nowrap text-xs text-slate-500">
//                 SpyD Technology
//               </p>
//             </div>
//             <p className="flex-shrink-0 whitespace-nowrap text-xs text-slate-500">
//               {currentDateTime}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Modal */}
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="logo-modal-title"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) setIsModalOpen(false);
//           }}
//         >
//           <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
//             {/* Header */}
//             <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//               <div>
//                 <h3
//                   id="logo-modal-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   {image ? "Crop Your Logo" : "Add New Company Logo"}
//                 </h3>
//                 <p className="text-xs text-slate-500">
//                   {image
//                     ? "Adjust the crop area to fit your logo."
//                     : "Select an image to upload."}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 aria-label="Close"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="p-5">
//               {!image ? (
//                 <label
//                   htmlFor="logo-file"
//                   className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center transition hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]"
//                 >
//                   <div
//                     className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//                     style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                   >
//                     <FaUpload />
//                   </div>
//                   <p className="text-sm font-medium text-slate-700">
//                     Click to upload
//                   </p>
//                   <p className="text-xs text-slate-400">
//                     PNG, JPG, SVG up to 5MB
//                   </p>
//                   <input
//                     id="logo-file"
//                     type="file"
//                     accept="image/*"
//                     className="hidden"
//                     onChange={handleFileChange}
//                   />
//                 </label>
//               ) : (
//                 <>
//                   <div className="relative h-72 w-full overflow-hidden rounded-xl bg-slate-900 sm:h-80">
//                     <Cropper
//                       image={image}
//                       crop={crop}
//                       zoom={zoom}
//                       aspect={1}
//                       onCropChange={setCrop}
//                       onZoomChange={setZoom}
//                       onCropComplete={handleCropComplete}
//                     />
//                   </div>

//                   <div className="mt-4 flex items-center gap-3">
//                     <span className="text-xs font-medium text-slate-500">
//                       Zoom
//                     </span>
//                     <input
//                       type="range"
//                       min={1}
//                       max={3}
//                       step={0.05}
//                       value={zoom}
//                       onChange={(e) => setZoom(Number(e.target.value))}
//                       className="flex-1 accent-[var(--primary)]"
//                       aria-label="Zoom"
//                     />
//                     <span className="w-10 text-right text-xs text-slate-500">
//                       {Math.round(zoom * 100)}%
//                     </span>
//                   </div>
//                 </>
//               )}
//             </div>

//             {/* Footer */}
//             <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-3">
//               {image ? (
//                 <>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setImage(null);
//                       setCroppedImage(null);
//                     }}
//                     className="text-xs font-semibold text-slate-500 hover:text-slate-700"
//                   >
//                     Choose different image
//                   </button>
//                   <div className="flex gap-2">
//                     <button
//                       type="button"
//                       onClick={() => setIsModalOpen(false)}
//                       className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="button"
//                       onClick={handleSubmit}
//                       disabled={!croppedImage}
//                       className="rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
//                       style={{ background: T.gradient }}
//                     >
//                       Add Logo
//                     </button>
//                   </div>
//                 </>
//               ) : (
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="ml-auto rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
//                 >
//                   Cancel
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CompanyLogo;






// // src/admin/options/company_settings/company/CompanyLogo.jsx
// import React, { useCallback, useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";
// import Cropper from "react-easy-crop";
// import { FaPlusCircle, FaTrash, FaUpload } from "react-icons/fa";
// import { FiX } from "react-icons/fi";
// import { format } from "date-fns";
// import { toast } from "react-toastify";
// import { companySettingsAPI } from "../../../../services/api";

// const getCroppedImg = (imageSrc, pixelCrop) => {
//   const canvas = document.createElement("canvas");
//   const ctx = canvas.getContext("2d");
//   const image = new Image();

//   return new Promise((resolve, reject) => {
//     image.onload = () => {
//       const { width, height } = image;
//       canvas.width = pixelCrop.width;
//       canvas.height = pixelCrop.height;

//       ctx.drawImage(
//         image,
//         pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height,
//         0, 0, pixelCrop.width, pixelCrop.height
//       );

//       canvas.toBlob((blob) => {
//         if (blob) {
//           const reader = new FileReader();
//           reader.readAsDataURL(blob);
//           reader.onloadend = () => resolve(reader.result);
//         } else {
//           reject(new Error("Failed to crop image"));
//         }
//       }, "image/jpeg");
//     };
//     image.src = imageSrc;
//   });
// };

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const CompanyLogo = ({ isModalOpen, setIsModalOpen, logActivity }) => {
//   const [logos, setLogos] = useState([]);
//   const [image, setImage] = useState(null);
//   const [croppedImage, setCroppedImage] = useState(null);
//   const [crop, setCrop] = useState({ x: 0, y: 0 });
//   const [zoom, setZoom] = useState(1);
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     if (!isModalOpen) {
//       setImage(null);
//       setCroppedImage(null);
//       setCrop({ x: 0, y: 0 });
//       setZoom(1);
//     }
//   }, [isModalOpen]);

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setImage(reader.result);
//       setCroppedImage(null);
//       setCrop({ x: 0, y: 0 });
//       setZoom(1);
//     };
//     reader.readAsDataURL(file);
//     e.target.value = "";
//   };

//   const handleCropComplete = useCallback(async (_, croppedAreaPixels) => {
//     try {
//       const url = await getCroppedImg(image, croppedAreaPixels);
//       setCroppedImage(url);
//     } catch (err) {
//       console.error("Crop failed:", err);
//     }
//   }, [image]);

//   const handleSubmit = async () => {
//     if (!croppedImage) return;
//     setSaving(true);
//     try {
//       await companySettingsAPI.uploadLogo(croppedImage);
//       const newLogo = { id: uuidv4(), logoUrl: croppedImage, status: "Active" };
//       setLogos((prev) => [...prev, newLogo]);
//       logActivity("Added a new company logo.");
//       toast.success("Logo saved successfully");
//       setIsModalOpen(false);
//     } catch (err) {
//       toast.error("Failed to save logo");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const currentDateTime = format(new Date(), "dd/MM/yyyy | hh:mm:ss a");

//   return (
//     <div className="flex flex-col gap-6">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h2 className="text-base font-semibold text-slate-900">Company Logos</h2>
//           <p className="text-xs text-slate-500">Upload and manage your organization's logo.</p>
//         </div>
//         <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: T.gradient }}>
//           <FaPlusCircle /> Add Logo
//         </button>
//       </div>

//       {logos.length === 0 ? (
//         <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">
//           <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: T.primarySoft, color: T.primary }}>
//             <FaUpload className="text-xl" />
//           </div>
//           <p className="text-sm font-medium text-slate-700">No logo uploaded yet</p>
//           <button onClick={() => setIsModalOpen(true)} className="mt-4 rounded-lg border px-3 py-1.5 text-xs font-semibold" style={{ borderColor: T.primary, color: T.primary }}>
//             Upload logo
//           </button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {logos.map((logo) => (
//             <div key={logo.id} className="group relative aspect-square overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 p-4">
//               <img src={logo.logoUrl} alt="Company logo" className="h-full w-full object-contain" />
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Pay Slip preview */}
//       {logos.length > 0 && (
//         <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
//           <div className="flex items-center justify-between gap-3 overflow-x-auto">
//             <img src={logos[0].logoUrl} alt="Company logo" className="h-14 w-14 flex-shrink-0 object-contain" />
//             <div className="flex min-w-max flex-col items-center px-2">
//               <h3 className="whitespace-nowrap text-lg font-bold" style={{ color: T.primary }}>Pay Slip</h3>
//             </div>
//             <p className="flex-shrink-0 whitespace-nowrap text-xs text-slate-500">{currentDateTime}</p>
//           </div>
//         </div>
//       )}

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onClick={(e) => { if (e.target === e.currentTarget) setIsModalOpen(false); }}>
//           <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
//             <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//               <h3 className="text-base font-bold text-slate-900">{image ? "Crop Your Logo" : "Add New Company Logo"}</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:bg-slate-100 p-1 rounded"><FiX size={16} /></button>
//             </div>
//             <div className="p-5">
//               {!image ? (
//                 <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center hover:border-[var(--primary)]">
//                   <FaUpload className="text-xl mb-3" style={{ color: T.primary }} />
//                   <p className="text-sm font-medium text-slate-700">Click to upload</p>
//                   <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
//                 </label>
//               ) : (
//                 <>
//                   <div className="relative h-72 w-full overflow-hidden rounded-xl bg-slate-900 sm:h-80">
//                     <Cropper image={image} crop={crop} zoom={zoom} aspect={1} onCropChange={setCrop} onZoomChange={setZoom} onCropComplete={handleCropComplete} />
//                   </div>
//                 </>
//               )}
//             </div>
//             <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
//               <button onClick={() => setIsModalOpen(false)} className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200">Cancel</button>
//               <button onClick={handleSubmit} disabled={!croppedImage || saving} className="rounded-lg px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-50" style={{ background: T.gradient }}>
//                 {saving ? "Saving..." : "Add Logo"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CompanyLogo;










import React, { useCallback, useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import { FaPlusCircle, FaTrash, FaUpload } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { format } from "date-fns";
import { toast } from "react-toastify";
import { companySettingsAPI } from "../../../../services/api";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

// Crop and compress the image before sending it to the backend.
const getCroppedImg = (imageSrc, pixelCrop) => {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject(new Error("Unable to create image canvas"));
        return;
      }

      const maxSize = 600;
      const scale = Math.min(
        1,
        maxSize / Math.max(pixelCrop.width, pixelCrop.height)
      );

      canvas.width = Math.round(pixelCrop.width * scale);
      canvas.height = Math.round(pixelCrop.height * scale);

      ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        canvas.width,
        canvas.height
      );

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("Image compression failed"));
            return;
          }

          const reader = new FileReader();

          reader.onloadend = () => resolve(reader.result);
          reader.onerror = () =>
            reject(new Error("Unable to read cropped image"));

          reader.readAsDataURL(blob);
        },
        "image/jpeg",
        0.75
      );
    };

    image.onerror = () => reject(new Error("Unable to load image"));
    image.src = imageSrc;
  });
};

const CompanyLogo = ({
  isModalOpen,
  setIsModalOpen,
  logActivity,
}) => {
  const [logoUrl, setLogoUrl] = useState(null);
  const [image, setImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load existing company logo from backend.
  const fetchLogo = useCallback(async () => {
    try {
      setLoading(true);

      const response = await companySettingsAPI.getLogo();

      setLogoUrl(response.data?.logo_url || null);
    } catch (error) {
      console.error("Logo loading error:", error);

      toast.error(
        error.response?.data?.detail ||
        "Unable to load company logo"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLogo();
  }, [fetchLogo]);

  // Reset crop state when modal closes.
  useEffect(() => {
    if (!isModalOpen) {
      setImage(null);
      setCroppedImage(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
    }
  }, [isModalOpen]);

  // Select image.
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image size must be less than 10 MB");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
      setCroppedImage(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
    };

    reader.onerror = () => toast.error("Unable to read image");

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Generate cropped image.
  const handleCropComplete = useCallback(
    async (_, croppedAreaPixels) => {
      if (!image || !croppedAreaPixels) return;

      try {
        const result = await getCroppedImg(
          image,
          croppedAreaPixels
        );

        setCroppedImage(result);
      } catch (error) {
        console.error("Crop error:", error);
        toast.error("Unable to crop image");
      }
    },
    [image]
  );

  // Save logo to backend.
  const handleSubmit = async () => {
    if (!croppedImage) {
      toast.error("Please select and crop a logo first");
      return;
    }

    try {
      setSaving(true);

      const response = await companySettingsAPI.uploadLogo(
        croppedImage
      );

      if (!response.data?.success) {
        throw new Error("Logo save failed");
      }

      setLogoUrl(response.data.logo_url || croppedImage);

      if (typeof logActivity === "function") {
        logActivity("Updated company logo.");
      }

      toast.success("Company logo saved successfully");

      setIsModalOpen(false);
      setImage(null);
      setCroppedImage(null);
    } catch (error) {
      console.error(
        "Logo upload error:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Failed to save company logo"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveLogo = async () => {
    if (!window.confirm("Are you sure you want to remove the company logo?")) {
      return;
    }

    try {
      setSaving(true);

      await companySettingsAPI.uploadLogo(null);

      setLogoUrl(null);

      if (typeof logActivity === "function") {
        logActivity("Removed company logo.");
      }

      toast.success("Company logo removed");
    } catch (error) {
      console.error("Logo removal error:", error);

      toast.error(
        error.response?.data?.detail ||
        "Unable to remove logo"
      );
    } finally {
      setSaving(false);
    }
  };

  const currentDateTime = format(
    new Date(),
    "dd/MM/yyyy | hh:mm:ss a"
  );

  return (
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Company Logos
          </h2>

          <p className="text-xs text-slate-500">
            Upload and manage your organization's logo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          style={{ background: T.gradient }}
        >
          <FaPlusCircle />
          {logoUrl ? "Change Logo" : "Add Logo"}
        </button>
      </div>

      {/* Logo preview */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center text-sm text-slate-500">
          Loading company logo...
        </div>
      ) : logoUrl ? (
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex h-40 w-40 items-center justify-center rounded-xl border bg-white p-4">
              <img
                src={logoUrl}
                alt="Company logo"
                className="h-full w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={handleRemoveLogo}
              disabled={saving}
              className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              <FaTrash />
              Remove Logo
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">
          <div
            className="mb-3 flex h-14 w-14 items-center justify-center rounded-full"
            style={{
              backgroundColor: T.primarySoft,
              color: T.primary,
            }}
          >
            <FaUpload className="text-xl" />
          </div>

          <p className="text-sm font-medium text-slate-700">
            No company logo uploaded yet
          </p>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-4 rounded-lg border px-3 py-1.5 text-xs font-semibold"
            style={{
              borderColor: T.primary,
              color: T.primary,
            }}
          >
            Upload Logo
          </button>
        </div>
      )}

      {/* Payslip preview */}
      {logoUrl && (
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3 overflow-x-auto">
            <img
              src={logoUrl}
              alt="Company logo"
              className="h-14 w-14 flex-shrink-0 object-contain"
            />

            <div className="flex min-w-max flex-col items-center px-2">
              <h3
                className="whitespace-nowrap text-lg font-bold"
                style={{ color: T.primary }}
              >
                Pay Slip
              </h3>
            </div>

            <p className="flex-shrink-0 whitespace-nowrap text-xs text-slate-500">
              {currentDateTime}
            </p>
          </div>
        </div>
      )}

      {/* Upload modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h3 className="text-base font-bold text-slate-900">
                {image ? "Crop Your Logo" : "Add Company Logo"}
              </h3>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded p-1 text-slate-500 hover:bg-slate-100"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-5">
              {!image ? (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center hover:border-[var(--primary)]">
                  <FaUpload
                    className="mb-3 text-xl"
                    style={{ color: T.primary }}
                  />

                  <p className="text-sm font-medium text-slate-700">
                    Click to upload your company logo
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    PNG, JPG or JPEG. Maximum 10 MB.
                  </p>

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>
              ) : (
                <>
                  <div className="relative h-72 w-full overflow-hidden rounded-xl bg-slate-900 sm:h-80">
                    <Cropper
                      image={image}
                      crop={crop}
                      zoom={zoom}
                      aspect={1}
                      onCropChange={setCrop}
                      onZoomChange={setZoom}
                      onCropComplete={handleCropComplete}
                    />
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-xs font-semibold text-slate-600">
                      Zoom
                    </label>

                    <input
                      type="range"
                      min="1"
                      max="3"
                      step="0.1"
                      value={zoom}
                      onChange={(e) =>
                        setZoom(Number(e.target.value))
                      }
                      className="w-full"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setImage(null);
                      setCroppedImage(null);
                    }}
                    className="mt-3 text-xs font-semibold text-slate-500 underline"
                  >
                    Choose another image
                  </button>
                </>
              )}
            </div>

            {/* Modal footer */}
            <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                disabled={saving}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!croppedImage || saving}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-50"
                style={{ background: T.gradient }}
              >
                {saving ? "Saving..." : "Save Logo"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyLogo;
