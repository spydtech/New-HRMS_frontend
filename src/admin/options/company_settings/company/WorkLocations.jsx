// import React, { useState } from "react";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { AiFillEdit, AiFillDelete } from "react-icons/ai"; // Import React Icons

// const statesInIndia = [
//   "Andhra Pradesh",
//   "Arunachal Pradesh",
//   "Assam",
//   "Bihar",
//   "Chhattisgarh",
//   "Goa",
//   "Gujarat",
//   "Haryana",
//   "Himachal Pradesh",
//   "Jharkhand",
//   "Karnataka",
//   "Kerala",
//   "Madhya Pradesh",
//   "Maharashtra",
//   "Manipur",
//   "Meghalaya",
//   "Mizoram",
//   "Nagaland",
//   "Odisha",
//   "Punjab",
//   "Rajasthan",
//   "Sikkim",
//   "Tamil Nadu",
//   "Telangana",
//   "Tripura",
//   "Uttar Pradesh",
//   "Uttarakhand",
//   "West Bengal",
// ];

// const WorkLocations = ({ isModalOpen, setIsModalOpen, logActivity }) => {
//   const [locationDetails, setLocationDetails] = useState([
//     {
//       id: "1",
//       workLocation: "Hyderabad, Telangana, India",
//       Status: "Active",
//       Action: "Make Inactive",
//       city: "Hyderabad",
//       state: "Telangana",
//     },
//   ]);
//   const [selectedState, setSelectedState] = useState("");
//   const [city, setCity] = useState("");
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [selectedLocationId, setSelectedLocationId] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [editLocation, setEditLocation] = useState(null);

//   const handleStateChange = (e) => setSelectedState(e.target.value);
//   const handleCityChange = (e) => setCity(e.target.value);

//   const handleLocationSubmit = () => {
//     const newLocation = {
//       id: (locationDetails.length + 1).toString(),
//       workLocation: [city, selectedState, "India"].filter(Boolean).join(", "),
//       Status: "Active",
//       Action: "Make Inactive",
//       city,
//       state: selectedState,
//     };

//     setLocationDetails([...locationDetails, newLocation]);
//     setSuccessMessage("Successfully Added Location");
//     setShowSuccessMessage(true);
//     setIsModalOpen(false); // Close the modal after submission

//     // Log the activity
//     logActivity(`Added new work location: ${newLocation.workLocation}`);

//     // Hide the success message after 2 seconds
//     setTimeout(() => setShowSuccessMessage(false), 2000);

//     // Clear the input fields
//     setSelectedState("");
//     setCity("");
//   };

//   const toggleStatus = (id) => {
//     setSelectedLocationId(id);
//     setShowConfirmModal(true);
//   };

//   const handleConfirmAction = () => {
//     setLocationDetails((prevDetails) =>
//       prevDetails.map((location) =>
//         location.id === selectedLocationId
//           ? {
//               ...location,
//               Status: location.Status === "Active" ? "Inactive" : "Active",
//               Action:
//                 location.Status === "Active" ? "Make Active" : "Make Inactive",
//             }
//           : location
//       )
//     );

//     const location = locationDetails.find(
//       (loc) => loc.id === selectedLocationId
//     );
//     const message =
//       location.Status === "Active"
//         ? "Work Location Inactivated"
//         : "Work Location Activated";

//     setSuccessMessage(message);
//     setShowSuccessMessage(true);
//     setShowConfirmModal(false);
//     setSelectedLocationId(null);

//     // Log the activity
//     logActivity(`${message}: ${location.workLocation}`);

//     // Hide the success message after 2 seconds
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const handleCancelAction = () => {
//     setShowConfirmModal(false);
//     setSelectedLocationId(null);
//   };

//   const startEditing = (id) => {
//     const locationToEdit = locationDetails.find((loc) => loc.id === id);
//     setEditLocation(locationToEdit);
//     setIsEditing(true);
//   };

//   const handleEditChange = (e) => {
//     setEditLocation({
//       ...editLocation,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSaveEdit = () => {
//     setLocationDetails((prevDetails) =>
//       prevDetails.map((location) =>
//         location.id === editLocation.id
//           ? {
//               ...editLocation,
//               workLocation: [editLocation.city, editLocation.state, "India"]
//                 .filter(Boolean)
//                 .join(", "),
//             }
//           : location
//       )
//     );

//     // Log the activity
//     logActivity(`Updated work location: ${editLocation.workLocation}`);

//     // Notify user of success
//     setSuccessMessage("Location updated successfully");
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 2000);

//     setIsEditing(false);
//     setEditLocation(null);
//   };

//   const handleDelete = (id) => {
//     setLocationDetails((prevDetails) =>
//       prevDetails.filter((location) => location.id !== id)
//     );

//     // Log the activity
//     logActivity(`Deleted work location with ID: ${id}`);

//     // Notify user of success
//     setSuccessMessage("Location deleted successfully");
//     setShowSuccessMessage(true);
//     setTimeout(() => setShowSuccessMessage(false), 2000);
//   };

//   const totalLocationRecords = locationDetails.length;

//   return (
//     <div className="flex flex-col flex-grow">
//       <div className="overflow-x-auto flex-grow">
//         <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//           <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//             <thead className="text-[#E65F2B]">
//               <tr>
//                 <th className=" p-2 whitespace-nowrap py-3 border-r border-white bg-[#E65F2B] text-white">
//                   Work Location
//                 </th>
//                 <th className=" p-2 whitespace-nowrap py-3 border-r border-white bg-[#E65F2B] text-white">
//                   Status
//                 </th>
//                 <th className=" p-2 whitespace-nowrap py-3 border-r border-white bg-[#E65F2B] text-white">
//                   Action
//                 </th>
//                 <th className=" p-2 whitespace-nowrap py-3 border-r border-white bg-[#E65F2B] text-white">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {locationDetails.map((location) => (
//                 <tr key={location.id}>
//                   <td className="p-2 text-center  text-[#E65F2B] whitespace-nowrap overflow-hidden text-ellipsis">
//                     {location.workLocation}
//                   </td>
//                   <td
//                     className={`p-2 text-center whitespace-nowrap overflow-hidden text-ellipsis ${
//                       location.Status === "Active"
//                         ? "text-green-500"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {location.Status}
//                   </td>
//                   <td className="p-2 text-center  text-[#E65F2B] whitespace-nowrap overflow-hidden text-ellipsis">
//                     <h1
//                       onClick={() => toggleStatus(location.id)}
//                       className="cursor-pointer text-[#E65F2B] underline hover:text-[#d4551a]"
//                     >
//                       {location.Action}
//                     </h1>
//                   </td>
//                   <td className="p-2 justify-center text-center  flex gap-2 items-center whitespace-nowrap overflow-hidden text-ellipsis">
//                     <button
//                       onClick={() => startEditing(location.id)}
//                       className="text-[#E65F2B] hover:text-[#d4551a]"
//                     >
//                       <AiFillEdit size={20} className="text-green-600" />
//                     </button>
//                     <button
//                       onClick={() => handleDelete(location.id)}
//                       className="text-[#E65F2B] hover:text-[#d4551a]"
//                     >
//                       <AiFillDelete size={20} className="text-red-600" />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//       <div className="mt-4 self-start text-[#E65F2B]">
//         <h1>Total Records: {totalLocationRecords}</h1>
//       </div>

//       {/* Modal for adding new location */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[70] max-w-md">
//             <h2 className="text-2xl mb-4 text-[#E65F2B]">Add New Location</h2>
//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-24">
//                 State
//               </label>
//               <select
//                 value={selectedState}
//                 onChange={handleStateChange}
//                 className="block border-[#E65F2B] border rounded-md shadow-sm h-[50px] px-2 flex-1"
//               >
//                 <option value="">Select State</option>
//                 {statesInIndia.map((state) => (
//                   <option key={state} value={state}>
//                     {state}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-24">
//                 City
//               </label>
//               <input
//                 type="text"
//                 value={city}
//                 onChange={handleCityChange}
//                 className="block border-[#E65F2B] border rounded-md shadow-sm h-[50px] px-2 flex-1"
//               />
//             </div>

//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleLocationSubmit}
//                 className="px-4 py-2 bg-[#E65F2B]  text-white rounded-md hover:bg-[#d4551a]"
//               >
//                 Add Location
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Modal for editing location */}
//       {isEditing && editLocation && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[70] max-w-md">
//             <h2 className="text-2xl mb-4 text-[#E65F2B]">Edit Location</h2>
//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-24">
//                 State
//               </label>
//               <select
//                 name="state"
//                 value={editLocation.state}
//                 onChange={handleEditChange}
//                 className="block border-[#E65F2B] border rounded-md shadow-sm h-[50px] px-2 flex-1"
//               >
//                 <option value="">Select State</option>
//                 {statesInIndia.map((state) => (
//                   <option key={state} value={state}>
//                     {state}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="mb-4 flex items-center gap-4">
//               <label className="text-lg font-medium text-[#E65F2B] w-24">
//                 City
//               </label>
//               <input
//                 type="text"
//                 name="city"
//                 value={editLocation.city}
//                 onChange={handleEditChange}
//                 className="block border-[#E65F2B] border rounded-md shadow-sm h-[50px] px-2 flex-1"
//               />
//             </div>

//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={() => setIsEditing(false)}
//                 className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSaveEdit}
//                 className="px-4 py-2 bg-[#E65F2B]  text-white rounded-md hover:bg-[#d4551a]"
//               >
//                 Save Changes
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Message */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div
//             className="p-8 rounded-lg text-center text-white"
//             style={{
//               background: "linear-gradient(180deg, #E65F2B 0%, #FFC252 100%)",
//             }}
//           >
//             <h2 className="text-3xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>{successMessage}</p>
//           </div>
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirmModal && (
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[50] max-w-md">
//             <h2 className="text-xl mb-4 text-[#E65F2B]">Work Location</h2>
//             <p className="mb-6">
//               Are you sure you want to make this work location <br />
//               <span className="font-semibold">
//                 {
//                   locationDetails.find((loc) => loc.id === selectedLocationId)
//                     ?.workLocation
//                 }
//               </span>
//               {locationDetails.find((loc) => loc.id === selectedLocationId)
//                 ?.Status === "Active"
//                 ? " Inactive?"
//                 : " Active?"}
//             </p>
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={handleConfirmAction}
//                 className={`px-4 py-2 text-white rounded-md ${
//                   locationDetails.find((loc) => loc.id === selectedLocationId)
//                     ?.Status === "Active"
//                     ? "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                     : "bg-gradient-to-r from-[#E65F2B] to-[#FFC252]"
//                 }`}
//               >
//                 {locationDetails.find((loc) => loc.id === selectedLocationId)
//                   ?.Status === "Active"
//                   ? "Inactivate"
//                   : "Activate"}
//               </button>
//               <button
//                 onClick={handleCancelAction}
//                 className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default WorkLocations;






// // src/admin/options/company_settings/company/WorkLocations.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import {
//   AiOutlineEnvironment,
//   AiOutlineEdit,
//   AiOutlineDelete,
//   AiOutlineClose,
//   AiOutlinePlus,
//   AiOutlineSearch,
//   AiOutlineAim,
// } from "react-icons/ai";

// const statesInIndia = [
//   "Andhra Pradesh",
//   "Arunachal Pradesh",
//   "Assam",
//   "Bihar",
//   "Chhattisgarh",
//   "Goa",
//   "Gujarat",
//   "Haryana",
//   "Himachal Pradesh",
//   "Jharkhand",
//   "Karnataka",
//   "Kerala",
//   "Madhya Pradesh",
//   "Maharashtra",
//   "Manipur",
//   "Meghalaya",
//   "Mizoram",
//   "Nagaland",
//   "Odisha",
//   "Punjab",
//   "Rajasthan",
//   "Sikkim",
//   "Tamil Nadu",
//   "Telangana",
//   "Tripura",
//   "Uttar Pradesh",
//   "Uttarakhand",
//   "West Bengal",
// ];

// // Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
//   primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
//   primaryBorder: "var(--primary-border, #fed7aa)",
//   gradient:
//     "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// const DEFAULT_COORDS = { lat: 17.385, lng: 78.4867 }; // Hyderabad

// // Dynamically loads Leaflet from CDN once so no extra npm install is required
// let leafletPromise = null;
// const loadLeaflet = () => {
//   if (typeof window === "undefined") return Promise.reject();
//   if (window.L) return Promise.resolve(window.L);
//   if (leafletPromise) return leafletPromise;

//   leafletPromise = new Promise((resolve, reject) => {
//     if (!document.getElementById("leaflet-cdn-css")) {
//       const link = document.createElement("link");
//       link.id = "leaflet-cdn-css";
//       link.rel = "stylesheet";
//       link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
//       document.head.appendChild(link);
//     }

//     const script = document.createElement("script");
//     script.id = "leaflet-cdn-js";
//     script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
//     script.async = true;
//     script.onload = () =>
//       window.L ? resolve(window.L) : reject(new Error("Leaflet failed to load"));
//     script.onerror = () => reject(new Error("Leaflet CDN unreachable"));
//     document.body.appendChild(script);
//   });

//   return leafletPromise;
// };

// const matchIndianState = (rawState = "") => {
//   const normalized = rawState.trim().toLowerCase();
//   return (
//     statesInIndia.find((s) => s.toLowerCase() === normalized) ||
//     statesInIndia.find((s) => normalized.includes(s.toLowerCase())) ||
//     ""
//   );
// };

// const formatCoords = (lat, lng) =>
//   typeof lat === "number" && typeof lng === "number"
//     ? `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`
//     : "No pin set";

// /**
//  * Interactive Map Picker (click or drag pin to set location, or search)
//  */
// const LocationMapPicker = ({ lat, lng, onSelectCoords, onAddressResolved }) => {
//   const containerRef = useRef(null);
//   const mapRef = useRef(null);
//   const markerRef = useRef(null);
//   const [mapReady, setMapReady] = useState(false);
//   const [mapError, setMapError] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [isLocating, setIsLocating] = useState(false);

//   const reverseGeocode = async (nextLat, nextLng) => {
//     try {
//       const res = await fetch(
//         `https://nominatim.openstreetmap.org/reverse?format=json&lat=${nextLat}&lon=${nextLng}&addressdetails=1`
//       );
//       if (!res.ok) return;
//       const data = await res.json();
//       const addr = data?.address || {};
//       const resolvedCity =
//         addr.city ||
//         addr.town ||
//         addr.village ||
//         addr.suburb ||
//         addr.county ||
//         "";
//       const resolvedState = matchIndianState(addr.state || "");
//       onAddressResolved?.({ city: resolvedCity, state: resolvedState });
//     } catch {
//       /* ignore network errors */
//     }
//   };

//   useEffect(() => {
//     let cancelled = false;

//     loadLeaflet()
//       .then((L) => {
//         if (cancelled || !containerRef.current || mapRef.current) return;

//         const map = L.map(containerRef.current, {
//           center: [lat, lng],
//           zoom: 12,
//         });

//         L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//           attribution: "&copy; OpenStreetMap",
//           maxZoom: 19,
//         }).addTo(map);

//         const marker = L.marker([lat, lng], { draggable: true }).addTo(map);

//         const handlePinMove = (nextLat, nextLng) => {
//           onSelectCoords(nextLat, nextLng);
//           reverseGeocode(nextLat, nextLng);
//         };

//         map.on("click", (e) => {
//           const { lat: clickedLat, lng: clickedLng } = e.latlng;
//           marker.setLatLng([clickedLat, clickedLng]);
//           handlePinMove(clickedLat, clickedLng);
//         });

//         marker.on("dragend", () => {
//           const pos = marker.getLatLng();
//           handlePinMove(pos.lat, pos.lng);
//         });

//         mapRef.current = map;
//         markerRef.current = marker;
//         setMapReady(true);

//         setTimeout(() => map.invalidateSize(), 150);
//       })
//       .catch(() => {
//         if (!cancelled) setMapError(true);
//       });

//     return () => {
//       cancelled = true;
//       if (mapRef.current) {
//         mapRef.current.remove();
//         mapRef.current = null;
//         markerRef.current = null;
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // Sync marker & map view when lat/lng changes externally
//   useEffect(() => {
//     if (mapRef.current && markerRef.current) {
//       markerRef.current.setLatLng([lat, lng]);
//       mapRef.current.setView([lat, lng], mapRef.current.getZoom(), {
//         animate: true,
//       });
//     }
//   }, [lat, lng]);

//   const handleSearch = async () => {
//     const q = searchQuery.trim();
//     if (!q) return;
//     setIsSearching(true);
//     try {
//       const res = await fetch(
//         `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
//           q
//         )}&countrycodes=in&addressdetails=1&limit=5`
//       );
//       if (res.ok) {
//         const data = await res.json();
//         setSearchResults(Array.isArray(data) ? data : []);
//       }
//     } catch {
//       setSearchResults([]);
//     } finally {
//       setIsSearching(false);
//     }
//   };

//   const handlePickResult = (item) => {
//     const nextLat = parseFloat(item.lat);
//     const nextLng = parseFloat(item.lon);
//     if (Number.isNaN(nextLat) || Number.isNaN(nextLng)) return;

//     onSelectCoords(nextLat, nextLng);
//     const addr = item.address || {};
//     const resolvedCity =
//       addr.city ||
//       addr.town ||
//       addr.village ||
//       addr.suburb ||
//       addr.county ||
//       item.display_name?.split(",")[0]?.trim() ||
//       "";
//     const resolvedState = matchIndianState(addr.state || "");
//     onAddressResolved?.({ city: resolvedCity, state: resolvedState });
//     setSearchResults([]);
//     setSearchQuery(item.display_name?.split(",").slice(0, 2).join(", ") || "");
//   };

//   const handleUseCurrentLocation = () => {
//     if (!navigator.geolocation) return;
//     setIsLocating(true);
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         const { latitude, longitude } = pos.coords;
//         onSelectCoords(latitude, longitude);
//         reverseGeocode(latitude, longitude);
//         setIsLocating(false);
//       },
//       () => setIsLocating(false),
//       { enableHighAccuracy: true, timeout: 8000 }
//     );
//   };

//   return (
//     <div className="space-y-2.5">
//       {/* Search bar + GPS */}
//       <div className="relative flex gap-2">
//         <div className="relative flex-1">
//           <AiOutlineSearch
//             className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-slate-400"
//             aria-hidden="true"
//           />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 e.preventDefault();
//                 handleSearch();
//               }
//             }}
//             placeholder="Search city, area, or address on map..."
//             className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//           />
//         </div>
//         <button
//           type="button"
//           onClick={handleSearch}
//           disabled={isSearching || !searchQuery.trim()}
//           className="rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
//           style={{ background: T.gradient }}
//         >
//           {isSearching ? "..." : "Find"}
//         </button>
//         <button
//           type="button"
//           onClick={handleUseCurrentLocation}
//           disabled={isLocating}
//           title="Use my current location"
//           aria-label="Use my current location"
//           className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
//         >
//           <AiOutlineAim className="text-base" style={{ color: T.primary }} />
//           <span className="hidden sm:inline">
//             {isLocating ? "Locating..." : "GPS"}
//           </span>
//         </button>

//         {/* Search dropdown */}
//         {searchResults.length > 0 && (
//           <ul className="absolute left-0 right-0 top-full z-30 mt-1 max-h-44 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
//             {searchResults.map((item) => (
//               <li key={item.place_id}>
//                 <button
//                   type="button"
//                   onClick={() => handlePickResult(item)}
//                   className="flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-700 transition hover:bg-slate-50"
//                 >
//                   <AiOutlineEnvironment
//                     className="mt-0.5 shrink-0 text-sm"
//                     style={{ color: T.primary }}
//                   />
//                   <span className="line-clamp-2">{item.display_name}</span>
//                 </button>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {/* Interactive Map Canvas */}
//       <div className="relative isolate h-56 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
//         {mapError ? (
//           <iframe
//             title="Location Map Preview"
//             className="h-full w-full border-0"
//             src={`https://www.openstreetmap.org/export/embed.html?bbox=${
//               lng - 0.05
//             }%2C${lat - 0.05}%2C${lng + 0.05}%2C${
//               lat + 0.05
//             }&layer=mapnik&marker=${lat}%2C${lng}`}
//           />
//         ) : (
//           <>
//             <div ref={containerRef} className="h-full w-full z-0" />
//             {!mapReady && (
//               <div className="absolute inset-0 flex items-center justify-center bg-slate-50 text-xs text-slate-400">
//                 Loading interactive map...
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
//         <span>Click anywhere on the map or drag the pin to set exact coordinates.</span>
//         <span
//           className="rounded-full px-2.5 py-0.5 font-mono font-semibold"
//           style={{ backgroundColor: T.primarySoft, color: T.primary }}
//         >
//           {formatCoords(lat, lng)}
//         </span>
//       </div>
//     </div>
//   );
// };

// /**
//  * Overview Map showing all saved Work Locations & focusing the selected one
//  */
// const LocationsOverviewMap = ({ locations, focusedLocation }) => {
//   const containerRef = useRef(null);
//   const mapRef = useRef(null);
//   const layerGroupRef = useRef(null);
//   const [mapError, setMapError] = useState(false);

//   const activeCenter = focusedLocation
//     ? [focusedLocation.lat, focusedLocation.lng]
//     : locations[0]
//     ? [locations[0].lat, locations[0].lng]
//     : [DEFAULT_COORDS.lat, DEFAULT_COORDS.lng];

//   useEffect(() => {
//     let cancelled = false;

//     loadLeaflet()
//       .then((L) => {
//         if (cancelled || !containerRef.current || mapRef.current) return;

//         const map = L.map(containerRef.current, {
//           center: activeCenter,
//           zoom: 11,
//         });

//         L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//           attribution: "&copy; OpenStreetMap",
//           maxZoom: 19,
//         }).addTo(map);

//         layerGroupRef.current = L.layerGroup().addTo(map);
//         mapRef.current = map;
//       })
//       .catch(() => {
//         if (!cancelled) setMapError(true);
//       });

//     return () => {
//       cancelled = true;
//       if (mapRef.current) {
//         mapRef.current.remove();
//         mapRef.current = null;
//         layerGroupRef.current = null;
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const L = window.L;
//     if (!L || !mapRef.current || !layerGroupRef.current) return;

//     layerGroupRef.current.clearLayers();
//     locations.forEach((loc) => {
//       if (typeof loc.lat !== "number" || typeof loc.lng !== "number") return;
//       const marker = L.marker([loc.lat, loc.lng]).addTo(layerGroupRef.current);
//       marker.bindPopup(
//         `<strong>${loc.workLocation}</strong><br/><span style="font-size:11px;color:#64748b">${loc.Status}</span>`
//       );
//       if (focusedLocation?.id === loc.id) {
//         marker.openPopup();
//       }
//     });

//     if (focusedLocation) {
//       mapRef.current.setView([focusedLocation.lat, focusedLocation.lng], 12, {
//         animate: true,
//       });
//     }
//   }, [locations, focusedLocation]);

//   return (
//     <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//       <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
//         <div className="flex items-center gap-2">
//           <span
//             className="flex h-7 w-7 items-center justify-center rounded-lg"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <AiOutlineEnvironment className="text-sm" aria-hidden="true" />
//           </span>
//           <div>
//             <h3 className="text-xs font-semibold text-slate-900 sm:text-sm">
//               Locations Map
//             </h3>
//             <p className="text-[11px] text-slate-400">
//               {focusedLocation
//                 ? `Showing ${focusedLocation.workLocation}`
//                 : "Click any location row to focus on the map"}
//             </p>
//           </div>
//         </div>
//         {focusedLocation && (
//           <span
//             className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             {formatCoords(focusedLocation.lat, focusedLocation.lng)}
//           </span>
//         )}
//       </div>

//       <div className="relative isolate h-56 w-full bg-slate-100">
//         {mapError ? (
//           <iframe
//             title="Work Locations Map"
//             className="h-full w-full border-0"
//             src={`https://www.openstreetmap.org/export/embed.html?bbox=${
//               activeCenter[1] - 0.08
//             }%2C${activeCenter[0] - 0.08}%2C${activeCenter[1] + 0.08}%2C${
//               activeCenter[0] + 0.08
//             }&layer=mapnik&marker=${activeCenter[0]}%2C${activeCenter[1]}`}
//           />
//         ) : (
//           <div ref={containerRef} className="h-full w-full z-0" />
//         )}
//       </div>
//     </div>
//   );
// };

// const WorkLocations = ({ isModalOpen, setIsModalOpen, logActivity }) => {
//   const [locationDetails, setLocationDetails] = useState([
//     {
//       id: "1",
//       workLocation: "Hyderabad, Telangana, India",
//       Status: "Active",
//       Action: "Make Inactive",
//       city: "Hyderabad",
//       state: "Telangana",
//       lat: DEFAULT_COORDS.lat,
//       lng: DEFAULT_COORDS.lng,
//     },
//   ]);
//   const [focusedLocationId, setFocusedLocationId] = useState("1");

//   // Add modal state
//   const [selectedState, setSelectedState] = useState("");
//   const [city, setCity] = useState("");
//   const [addCoords, setAddCoords] = useState(DEFAULT_COORDS);

//   // Toast & modals
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [selectedLocationId, setSelectedLocationId] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [editLocation, setEditLocation] = useState(null);
//   const toastTimerRef = useRef(null);

//   const triggerToast = (message) => {
//     setSuccessMessage(message);
//     setShowSuccessMessage(true);
//     if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     toastTimerRef.current = setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 2500);
//   };

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
//     };
//   }, []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key !== "Escape") return;
//       if (showConfirmModal) {
//         setShowConfirmModal(false);
//         setSelectedLocationId(null);
//       } else if (isEditing) {
//         setIsEditing(false);
//         setEditLocation(null);
//       } else if (isModalOpen) {
//         setIsModalOpen(false);
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [isModalOpen, isEditing, showConfirmModal, setIsModalOpen]);

//   const handleStateChange = (e) => setSelectedState(e.target.value);
//   const handleCityChange = (e) => setCity(e.target.value);

//   const handleCloseAddModal = () => {
//     setSelectedState("");
//     setCity("");
//     setAddCoords(DEFAULT_COORDS);
//     setIsModalOpen(false);
//   };

//   const handleLocationSubmit = (e) => {
//     e?.preventDefault();
//     const trimmedCity = city.trim();
//     if (!trimmedCity && !selectedState) return;

//     const newLocation = {
//       id: Date.now().toString(),
//       workLocation: [trimmedCity, selectedState, "India"]
//         .filter(Boolean)
//         .join(", "),
//       Status: "Active",
//       Action: "Make Inactive",
//       city: trimmedCity,
//       state: selectedState,
//       lat: addCoords.lat,
//       lng: addCoords.lng,
//     };

//     setLocationDetails((prev) => [...prev, newLocation]);
//     setFocusedLocationId(newLocation.id);
//     setSelectedState("");
//     setCity("");
//     setAddCoords(DEFAULT_COORDS);
//     setIsModalOpen(false);
//     triggerToast("Successfully added location");

//     if (typeof logActivity === "function") {
//       logActivity(`Added new work location: ${newLocation.workLocation}`);
//     }
//   };

//   const toggleStatus = (id) => {
//     setSelectedLocationId(id);
//     setShowConfirmModal(true);
//   };

//   const handleConfirmAction = () => {
//     const location = locationDetails.find(
//       (loc) => loc.id === selectedLocationId
//     );
//     if (!location) return;

//     const nextStatus = location.Status === "Active" ? "Inactive" : "Active";

//     setLocationDetails((prevDetails) =>
//       prevDetails.map((loc) =>
//         loc.id === selectedLocationId
//           ? {
//               ...loc,
//               Status: nextStatus,
//               Action:
//                 nextStatus === "Active" ? "Make Inactive" : "Make Active",
//             }
//           : loc
//       )
//     );

//     const message =
//       nextStatus === "Inactive"
//         ? "Work location inactivated"
//         : "Work location activated";

//     setShowConfirmModal(false);
//     setSelectedLocationId(null);
//     triggerToast(message);

//     if (typeof logActivity === "function") {
//       logActivity(`${message}: ${location.workLocation}`);
//     }
//   };

//   const handleCancelAction = () => {
//     setShowConfirmModal(false);
//     setSelectedLocationId(null);
//   };

//   const startEditing = (id) => {
//     const locationToEdit = locationDetails.find((loc) => loc.id === id);
//     if (!locationToEdit) return;
//     setEditLocation({
//       ...locationToEdit,
//       lat: locationToEdit.lat ?? DEFAULT_COORDS.lat,
//       lng: locationToEdit.lng ?? DEFAULT_COORDS.lng,
//     });
//     setIsEditing(true);
//   };

//   const handleEditChange = (e) => {
//     setEditLocation((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSaveEdit = (e) => {
//     e?.preventDefault();
//     if (!editLocation) return;

//     const trimmedCity = editLocation.city?.trim() ?? "";
//     const stateVal = editLocation.state ?? "";
//     if (!trimmedCity && !stateVal) return;

//     const updatedWorkLocation = [trimmedCity, stateVal, "India"]
//       .filter(Boolean)
//       .join(", ");

//     setLocationDetails((prevDetails) =>
//       prevDetails.map((location) =>
//         location.id === editLocation.id
//           ? {
//               ...editLocation,
//               city: trimmedCity,
//               workLocation: updatedWorkLocation,
//             }
//           : location
//       )
//     );
//     setFocusedLocationId(editLocation.id);

//     if (typeof logActivity === "function") {
//       logActivity(`Updated work location: ${updatedWorkLocation}`);
//     }

//     triggerToast("Location updated successfully");
//     setIsEditing(false);
//     setEditLocation(null);
//   };

//   const handleDelete = (id) => {
//     const target = locationDetails.find((loc) => loc.id === id);
//     setLocationDetails((prevDetails) => {
//       const remaining = prevDetails.filter((location) => location.id !== id);
//       if (focusedLocationId === id) {
//         setFocusedLocationId(remaining[0]?.id ?? null);
//       }
//       return remaining;
//     });

//     if (typeof logActivity === "function") {
//       logActivity(
//         `Deleted work location: ${target?.workLocation ?? `ID ${id}`}`
//       );
//     }

//     triggerToast("Location deleted successfully");
//   };

//   const totalLocationRecords = locationDetails.length;
//   const activeCount = locationDetails.filter(
//     (loc) => loc.Status === "Active"
//   ).length;
//   const selectedLocationDetail = locationDetails.find(
//     (loc) => loc.id === selectedLocationId
//   );
//   const focusedLocation =
//     locationDetails.find((loc) => loc.id === focusedLocationId) ??
//     locationDetails[0] ??
//     null;

//   return (
//     <div className="space-y-4">
//       {/* Interactive Overview Map */}
//       {locationDetails.length > 0 && (
//         <LocationsOverviewMap
//           locations={locationDetails}
//           focusedLocation={focusedLocation}
//         />
//       )}

//       {/* Table */}
//       <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//         {locationDetails.length === 0 ? (
//           <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
//             <span
//               className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//               style={{ backgroundColor: T.primarySoft, color: T.primary }}
//             >
//               <AiOutlineEnvironment className="text-2xl" aria-hidden="true" />
//             </span>
//             <p className="text-sm font-semibold text-slate-800">
//               No work locations found
//             </p>
//             <p className="mt-1 text-xs text-slate-400">
//               Add an office or branch location and pin it on the map.
//             </p>
//             <button
//               type="button"
//               onClick={() => setIsModalOpen(true)}
//               className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//               style={{
//                 background: T.gradient,
//                 boxShadow: `0 6px 16px -8px ${T.primaryRing}`,
//               }}
//             >
//               <AiOutlinePlus className="text-sm" aria-hidden="true" />
//               Add Location
//             </button>
//           </div>
//         ) : (
//           <div className="overflow-x-auto scrollbar-thin">
//             <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
//               <thead className="bg-slate-50/80">
//                 <tr>
//                   <th
//                     scope="col"
//                     className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
//                   >
//                     Work Location
//                   </th>
//                   <th
//                     scope="col"
//                     className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
//                   >
//                     Status
//                   </th>
//                   <th
//                     scope="col"
//                     className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
//                   >
//                     Toggle Status
//                   </th>
//                   <th
//                     scope="col"
//                     className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
//                   >
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100 bg-white">
//                 {locationDetails.map((location) => {
//                   const isActive = location.Status === "Active";
//                   const isFocused = focusedLocation?.id === location.id;
//                   return (
//                     <tr
//                       key={location.id}
//                       onClick={() => setFocusedLocationId(location.id)}
//                       className={`cursor-pointer transition-colors hover:bg-slate-50/70 ${
//                         isFocused ? "bg-slate-50/80" : ""
//                       }`}
//                     >
//                       <td className="whitespace-nowrap px-4 py-3.5">
//                         <div className="flex items-center gap-3">
//                           <span
//                             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//                             style={{
//                               backgroundColor: T.primarySoft,
//                               color: T.primary,
//                             }}
//                           >
//                             <AiOutlineEnvironment
//                               className="text-base"
//                               aria-hidden="true"
//                             />
//                           </span>
//                           <div>
//                             <span className="block font-medium text-slate-900">
//                               {location.workLocation}
//                             </span>
//                             <span className="block font-mono text-[11px] text-slate-400">
//                               {formatCoords(location.lat, location.lng)}
//                             </span>
//                           </div>
//                         </div>
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-3.5 text-center">
//                         <span
//                           className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
//                             isActive
//                               ? "bg-emerald-50 text-emerald-700"
//                               : "bg-rose-50 text-rose-700"
//                           }`}
//                         >
//                           <span
//                             className={`h-1.5 w-1.5 rounded-full ${
//                               isActive ? "bg-emerald-500" : "bg-rose-500"
//                             }`}
//                           />
//                           {location.Status}
//                         </span>
//                       </td>

//                       <td
//                         className="whitespace-nowrap px-4 py-3.5 text-center"
//                         onClick={(e) => e.stopPropagation()}
//                       >
//                         <button
//                           type="button"
//                           onClick={() => toggleStatus(location.id)}
//                           className="rounded-lg px-2.5 py-1 text-xs font-semibold transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                           style={{
//                             backgroundColor: T.primarySoft,
//                             color: T.primary,
//                           }}
//                         >
//                           {location.Action}
//                         </button>
//                       </td>

//                       <td
//                         className="whitespace-nowrap px-4 py-3.5 text-right"
//                         onClick={(e) => e.stopPropagation()}
//                       >
//                         <div className="inline-flex items-center justify-end gap-1">
//                           <button
//                             type="button"
//                             onClick={() => startEditing(location.id)}
//                             aria-label={`Edit ${location.workLocation}`}
//                             title="Edit location"
//                             className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                           >
//                             <AiOutlineEdit
//                               className="text-base"
//                               aria-hidden="true"
//                             />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(location.id)}
//                             aria-label={`Delete ${location.workLocation}`}
//                             title="Delete location"
//                             className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
//                           >
//                             <AiOutlineDelete
//                               className="text-base"
//                               aria-hidden="true"
//                             />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Footer summary */}
//       <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
//         <span>
//           Total Records:{" "}
//           <strong className="font-semibold text-slate-800">
//             {totalLocationRecords}
//           </strong>
//         </span>
//         {totalLocationRecords > 0 && (
//           <span
//             className="rounded-full px-2.5 py-0.5 font-semibold"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             {activeCount} Active
//           </span>
//         )}
//       </div>

//       {/* Add New Location Modal */}
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="add-location-title"
//           onClick={handleCloseAddModal}
//         >
//           <form
//             onSubmit={handleLocationSubmit}
//             onClick={(e) => e.stopPropagation()}
//             className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <AiOutlineEnvironment
//                     className="text-lg"
//                     aria-hidden="true"
//                   />
//                 </span>
//                 <div>
//                   <h2
//                     id="add-location-title"
//                     className="text-base font-bold text-slate-900"
//                   >
//                     Add New Location
//                   </h2>
//                   <p className="text-xs text-slate-500">
//                     Search or drop a pin on the map to set your work location.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={handleCloseAddModal}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" aria-hidden="true" />
//               </button>
//             </div>

//             <div className="mt-5 space-y-4">
//               <LocationMapPicker
//                 lat={addCoords.lat}
//                 lng={addCoords.lng}
//                 onSelectCoords={(lat, lng) => setAddCoords({ lat, lng })}
//                 onAddressResolved={({ city: c, state: s }) => {
//                   if (c) setCity(c);
//                   if (s) setSelectedState(s);
//                 }}
//               />

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="add-location-state"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                   >
//                     State
//                   </label>
//                   <select
//                     id="add-location-state"
//                     value={selectedState}
//                     onChange={handleStateChange}
//                     className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                   >
//                     <option value="">Select State</option>
//                     {statesInIndia.map((state) => (
//                       <option key={state} value={state}>
//                         {state}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="add-location-city"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                   >
//                     City
//                   </label>
//                   <input
//                     id="add-location-city"
//                     type="text"
//                     value={city}
//                     onChange={handleCityChange}
//                     placeholder="e.g. Bengaluru"
//                     className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={handleCloseAddModal}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={!selectedState && !city.trim()}
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 Add Location
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Edit Location Modal */}
//       {isEditing && editLocation && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="edit-location-title"
//           onClick={() => {
//             setIsEditing(false);
//             setEditLocation(null);
//           }}
//         >
//           <form
//             onSubmit={handleSaveEdit}
//             onClick={(e) => e.stopPropagation()}
//             className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start justify-between gap-3">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                   style={{ backgroundColor: T.primarySoft, color: T.primary }}
//                 >
//                   <AiOutlineEdit className="text-lg" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h2
//                     id="edit-location-title"
//                     className="text-base font-bold text-slate-900"
//                   >
//                     Edit Location
//                   </h2>
//                   <p className="text-xs text-slate-500">
//                     Adjust the map pin, state, or city for this work location.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setIsEditing(false);
//                   setEditLocation(null);
//                 }}
//                 aria-label="Close modal"
//                 className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//               >
//                 <AiOutlineClose className="text-base" aria-hidden="true" />
//               </button>
//             </div>

//             <div className="mt-5 space-y-4">
//               <LocationMapPicker
//                 lat={editLocation.lat}
//                 lng={editLocation.lng}
//                 onSelectCoords={(lat, lng) =>
//                   setEditLocation((prev) => ({ ...prev, lat, lng }))
//                 }
//                 onAddressResolved={({ city: c, state: s }) =>
//                   setEditLocation((prev) => ({
//                     ...prev,
//                     city: c || prev.city,
//                     state: s || prev.state,
//                   }))
//                 }
//               />

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div>
//                   <label
//                     htmlFor="edit-location-state"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                   >
//                     State
//                   </label>
//                   <select
//                     id="edit-location-state"
//                     name="state"
//                     value={editLocation.state}
//                     onChange={handleEditChange}
//                     className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                   >
//                     <option value="">Select State</option>
//                     {statesInIndia.map((state) => (
//                       <option key={state} value={state}>
//                         {state}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="edit-location-city"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
//                   >
//                     City
//                   </label>
//                   <input
//                     id="edit-location-city"
//                     type="text"
//                     name="city"
//                     value={editLocation.city}
//                     onChange={handleEditChange}
//                     placeholder="e.g. Hyderabad"
//                     className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => {
//                   setIsEditing(false);
//                   setEditLocation(null);
//                 }}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={!editLocation.state && !editLocation.city?.trim()}
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 Save Changes
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Confirmation Modal */}
//       {showConfirmModal && selectedLocationDetail && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="confirm-location-title"
//           onClick={handleCancelAction}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
//           >
//             <div className="flex items-start gap-3.5">
//               <span
//                 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
//                 style={{ backgroundColor: T.primarySoft, color: T.primary }}
//               >
//                 <AiOutlineEnvironment className="text-lg" aria-hidden="true" />
//               </span>
//               <div className="min-w-0 flex-1">
//                 <h2
//                   id="confirm-location-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   Update Work Location Status
//                 </h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Are you sure you want to make{" "}
//                   <span className="font-semibold text-slate-800">
//                     {selectedLocationDetail.workLocation}
//                   </span>{" "}
//                   {selectedLocationDetail.Status === "Active"
//                     ? "Inactive"
//                     : "Active"}
//                   ?
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={handleCancelAction}
//                 className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="button"
//                 onClick={handleConfirmAction}
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
//                 style={{
//                   background: T.gradient,
//                   boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
//                 }}
//               >
//                 {selectedLocationDetail.Status === "Active"
//                   ? "Inactivate"
//                   : "Activate"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Toast */}
//       {showSuccessMessage && (
//         <div
//           role="status"
//           aria-live="polite"
//           className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100"
//         >
//           <span
//             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <IoMdCheckmarkCircleOutline
//               className="text-xl"
//               aria-hidden="true"
//             />
//           </span>
//           <p className="text-sm font-medium text-slate-800">{successMessage}</p>
//           <button
//             type="button"
//             onClick={() => setShowSuccessMessage(false)}
//             aria-label="Dismiss notification"
//             className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
//           >
//             <AiOutlineClose className="text-sm" aria-hidden="true" />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default WorkLocations;






// // src/admin/options/company_settings/company/WorkLocations.jsx
// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   AiOutlineAim,
//   AiOutlineClose,
//   AiOutlineDelete,
//   AiOutlineEdit,
//   AiOutlineEnvironment,
//   AiOutlinePlus,
//   AiOutlineSearch,
// } from "react-icons/ai";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { companySettingsAPI } from "../../../../services/api";

// const STATES_IN_INDIA = [
//   "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
//   "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
//   "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
//   "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
//   "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
// ];

// const DEFAULT_COORDS = { lat: 17.385, lng: 78.4867 };
// const THEME = {
//   primary: "var(--primary, #E65F2B)",
//   soft: "var(--primary-soft, #fff3ec)",
//   gradient: "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
// };

// let leafletPromise;

// function loadLeaflet() {
//   if (typeof window === "undefined") {
//     return Promise.reject(new Error("Maps are available only in a browser."));
//   }
//   if (window.L) return Promise.resolve(window.L);
//   if (leafletPromise) return leafletPromise;

//   leafletPromise = new Promise((resolve, reject) => {
//     if (!document.getElementById("work-locations-leaflet-css")) {
//       const link = document.createElement("link");
//       link.id = "work-locations-leaflet-css";
//       link.rel = "stylesheet";
//       link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
//       document.head.appendChild(link);
//     }

//     let script = document.getElementById("work-locations-leaflet-js");
//     if (script) {
//       if (window.L) {
//         resolve(window.L);
//         return;
//       }
//       script.addEventListener("load", () => {
//         if (window.L) resolve(window.L);
//         else reject(new Error("Leaflet could not be initialized."));
//       }, { once: true });
//       script.addEventListener("error", () => reject(new Error("Unable to load the map library.")), { once: true });
//       return;
//     }

//     script = document.createElement("script");
//     script.id = "work-locations-leaflet-js";
//     script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
//     script.async = true;
//     script.onload = () => window.L ? resolve(window.L) : reject(new Error("Leaflet could not be initialized."));
//     script.onerror = () => reject(new Error("Unable to load the map library."));
//     document.body.appendChild(script);
//   }).catch((error) => {
//     leafletPromise = null;
//     throw error;
//   });

//   return leafletPromise;
// }

// function getErrorMessage(error) {
//   return (
//     error?.response?.data?.detail ||
//     error?.response?.data?.message ||
//     error?.message ||
//     "Something went wrong. Please try again."
//   );
// }

// function normalizeLocation(item) {
//   const lat = Number(item.latitude);
//   const lng = Number(item.longitude);
//   return {
//     id: String(item.id),
//     serverId: item.id,
//     locationName: item.location_name || item.city || "Work location",
//     city: item.city || item.location_name || "",
//     state: item.state || "",
//     lat,
//     lng,
//     isActive: item.is_active !== false,
//   };
// }

// function formatCoordinates(lat, lng) {
//   if (!Number.isFinite(lat) || !Number.isFinite(lng)) return "Coordinates unavailable";
//   return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
// }

// function getStateName(value = "") {
//   const normalized = value.trim().toLowerCase();
//   return (
//     STATES_IN_INDIA.find((state) => state.toLowerCase() === normalized) ||
//     STATES_IN_INDIA.find((state) => normalized.includes(state.toLowerCase())) ||
//     ""
//   );
// }

// function isValidCoordinates(lat, lng) {
//   return Number.isFinite(Number(lat)) &&
//     Number.isFinite(Number(lng)) &&
//     Number(lat) >= -90 && Number(lat) <= 90 &&
//     Number(lng) >= -180 && Number(lng) <= 180;
// }

// async function reverseGeocode(lat, lng) {
//   const url = new URL("https://nominatim.openstreetmap.org/reverse");
//   url.search = new URLSearchParams({
//     format: "jsonv2",
//     lat: String(lat),
//     lon: String(lng),
//     addressdetails: "1",
//   }).toString();

//   const response = await fetch(url.toString(), {
//     headers: { Accept: "application/json" },
//   });
//   if (!response.ok) throw new Error("Address lookup failed");

//   const result = await response.json();
//   const address = result.address || {};
//   return {
//     city:
//       address.city ||
//       address.town ||
//       address.village ||
//       address.municipality ||
//       address.suburb ||
//       address.county ||
//       "",
//     state: getStateName(address.state || ""),
//   };
// }

// async function searchPlaces(query) {
//   const url = new URL("https://nominatim.openstreetmap.org/search");
//   url.search = new URLSearchParams({
//     format: "jsonv2",
//     q: query,
//     countrycodes: "in",
//     addressdetails: "1",
//     limit: "5",
//   }).toString();

//   const response = await fetch(url.toString(), {
//     headers: { Accept: "application/json" },
//   });
//   if (!response.ok) throw new Error("Place search failed");
//   return response.json();
// }

// function MapPicker({ coordinates, onCoordinatesChange, onAddressChange }) {
//   const mapElement = useRef(null);
//   const mapInstance = useRef(null);
//   const markerInstance = useRef(null);
//   const callbacks = useRef({ onCoordinatesChange, onAddressChange });
//   const [mapReady, setMapReady] = useState(false);
//   const [mapError, setMapError] = useState("");
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState([]);
//   const [searching, setSearching] = useState(false);
//   const [locating, setLocating] = useState(false);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     callbacks.current = { onCoordinatesChange, onAddressChange };
//   }, [onCoordinatesChange, onAddressChange]);

//   useEffect(() => {
//     let cancelled = false;

//     loadLeaflet()
//       .then((L) => {
//         if (cancelled || !mapElement.current || mapInstance.current) return;

//         const map = L.map(mapElement.current).setView(
//           [coordinates.lat, coordinates.lng],
//           12
//         );
//         L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//           attribution: "&copy; OpenStreetMap contributors",
//           maxZoom: 19,
//         }).addTo(map);

//         const marker = L.marker(
//           [coordinates.lat, coordinates.lng],
//           { draggable: true }
//         ).addTo(map);

//         const handleMove = async (lat, lng) => {
//           callbacks.current.onCoordinatesChange({ lat, lng });
//           try {
//             const address = await reverseGeocode(lat, lng);
//             callbacks.current.onAddressChange(address);
//           } catch {
//             // Coordinates remain usable even if reverse geocoding is unavailable.
//           }
//         };

//         map.on("click", (event) => {
//           marker.setLatLng(event.latlng);
//           handleMove(event.latlng.lat, event.latlng.lng);
//         });

//         marker.on("dragend", () => {
//           const point = marker.getLatLng();
//           handleMove(point.lat, point.lng);
//         });

//         mapInstance.current = map;
//         markerInstance.current = marker;
//         setMapReady(true);
//         window.setTimeout(() => map.invalidateSize(), 150);
//       })
//       .catch((error) => {
//         if (!cancelled) setMapError(getErrorMessage(error));
//       });

//     return () => {
//       cancelled = true;
//       if (mapInstance.current) {
//         mapInstance.current.remove();
//         mapInstance.current = null;
//         markerInstance.current = null;
//       }
//     };
//     // Initialize the Leaflet map once; later coordinate changes are handled below.
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     if (!mapInstance.current || !markerInstance.current) return;
//     if (!isValidCoordinates(coordinates.lat, coordinates.lng)) return;

//     markerInstance.current.setLatLng([coordinates.lat, coordinates.lng]);
//     mapInstance.current.setView(
//       [coordinates.lat, coordinates.lng],
//       mapInstance.current.getZoom()
//     );
//   }, [coordinates.lat, coordinates.lng]);

//   const handleSearch = async (event) => {
//     event?.preventDefault();
//     if (!query.trim()) return;

//     setSearching(true);
//     setMessage("");
//     try {
//       const places = await searchPlaces(query.trim());
//       setResults(Array.isArray(places) ? places : []);
//       if (!places.length) setMessage("No matching places found.");
//     } catch (error) {
//       setResults([]);
//       setMessage(getErrorMessage(error));
//     } finally {
//       setSearching(false);
//     }
//   };

//   const selectPlace = (place) => {
//     const lat = Number(place.lat);
//     const lng = Number(place.lon);
//     if (!isValidCoordinates(lat, lng)) return;

//     onCoordinatesChange({ lat, lng });
//     const address = place.address || {};
//     onAddressChange({
//       city:
//         address.city ||
//         address.town ||
//         address.village ||
//         address.municipality ||
//         address.suburb ||
//         place.display_name?.split(",")[0] ||
//         "",
//       state: getStateName(address.state || ""),
//     });
//     setQuery(place.display_name || "");
//     setResults([]);
//   };

//   const useCurrentLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage("Your browser does not support location access.");
//       return;
//     }

//     setLocating(true);
//     setMessage("");
//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         const lat = position.coords.latitude;
//         const lng = position.coords.longitude;
//         onCoordinatesChange({ lat, lng });
//         try {
//           onAddressChange(await reverseGeocode(lat, lng));
//         } catch {
//           setMessage("Coordinates selected. Address could not be detected automatically.");
//         } finally {
//           setLocating(false);
//         }
//       },
//       () => {
//         setLocating(false);
//         setMessage("Location permission was denied or the current location is unavailable.");
//       },
//       { enableHighAccuracy: true, timeout: 12000 }
//     );
//   };

//   const fallbackMapUrl = useMemo(() => {
//     const lat = Number(coordinates.lat);
//     const lng = Number(coordinates.lng);
//     const bbox = `${lng - 0.05}%2C${lat - 0.05}%2C${lng + 0.05}%2C${lat + 0.05}`;
//     return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
//   }, [coordinates.lat, coordinates.lng]);

//   return (
//     <div className="space-y-2.5">
//       <form onSubmit={handleSearch} className="relative flex flex-wrap gap-2">
//         <div className="relative min-w-[180px] flex-1">
//           <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//           <input
//             value={query}
//             onChange={(event) => setQuery(event.target.value)}
//             placeholder="Search city, area or address..."
//             className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-orange-400"
//           />
//         </div>
//         <button
//           type="submit"
//           disabled={searching || !query.trim()}
//           className="rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
//           style={{ background: THEME.gradient }}
//         >
//           {searching ? "Searching..." : "Find"}
//         </button>
//         <button
//           type="button"
//           onClick={useCurrentLocation}
//           disabled={locating}
//           className="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs disabled:opacity-50"
//         >
//           <AiOutlineAim style={{ color: THEME.primary }} />
//           {locating ? "Locating..." : "Use GPS"}
//         </button>

//         {results.length > 0 && (
//           <ul className="absolute left-0 right-0 top-full z-[1000] mt-1 max-h-48 overflow-auto rounded-xl border bg-white p-1 shadow-lg">
//             {results.map((place) => (
//               <li key={place.place_id}>
//                 <button
//                   type="button"
//                   onClick={() => selectPlace(place)}
//                   className="w-full rounded-lg p-2 text-left text-xs hover:bg-slate-50"
//                 >
//                   {place.display_name}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         )}
//       </form>

//       {message && <p className="text-xs text-amber-700">{message}</p>}

//       <div className="relative h-56 overflow-hidden rounded-2xl border bg-slate-100">
//         {mapError ? (
//           <iframe
//             title="Work location map"
//             className="h-full w-full border-0"
//             src={fallbackMapUrl}
//           />
//         ) : (
//           <>
//             <div ref={mapElement} className="h-full w-full" />
//             {!mapReady && (
//               <div className="absolute inset-0 flex items-center justify-center bg-slate-50 text-xs text-slate-500">
//                 Loading map...
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       <div className="flex flex-wrap justify-between gap-2 text-[11px] text-slate-500">
//         <span>Click the map or drag the pin to select coordinates.</span>
//         <span
//           className="rounded-full px-2 py-1 font-mono"
//           style={{ background: THEME.soft, color: THEME.primary }}
//         >
//           {formatCoordinates(coordinates.lat, coordinates.lng)}
//         </span>
//       </div>
//     </div>
//   );
// }

// function OverviewMap({ locations, focused }) {
//   const mapElement = useRef(null);
//   const mapInstance = useRef(null);
//   const markerLayer = useRef(null);
//   const [mapError, setMapError] = useState("");

//   useEffect(() => {
//     let cancelled = false;

//     loadLeaflet()
//       .then((L) => {
//         if (cancelled || !mapElement.current || mapInstance.current) return;

//         const initial = focused || locations[0];
//         const center = initial
//           ? [initial.lat, initial.lng]
//           : [DEFAULT_COORDS.lat, DEFAULT_COORDS.lng];

//         const map = L.map(mapElement.current).setView(center, 11);
//         L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//           attribution: "&copy; OpenStreetMap contributors",
//           maxZoom: 19,
//         }).addTo(map);

//         markerLayer.current = L.layerGroup().addTo(map);
//         mapInstance.current = map;
//         window.setTimeout(() => map.invalidateSize(), 150);
//       })
//       .catch((error) => {
//         if (!cancelled) setMapError(getErrorMessage(error));
//       });

//     return () => {
//       cancelled = true;
//       if (mapInstance.current) {
//         mapInstance.current.remove();
//         mapInstance.current = null;
//         markerLayer.current = null;
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const L = window.L;
//     const map = mapInstance.current;
//     const layer = markerLayer.current;
//     if (!L || !map || !layer) return;

//     layer.clearLayers();
//     const validLocations = locations.filter((location) =>
//       isValidCoordinates(location.lat, location.lng)
//     );

//     validLocations.forEach((location) => {
//       const marker = L.marker([location.lat, location.lng]).addTo(layer);

//       // Use DOM nodes rather than interpolating user-controlled strings into HTML.
//       const popup = document.createElement("div");
//       const heading = document.createElement("strong");
//       heading.textContent = `${location.city}, ${location.state}`;
//       const status = document.createElement("div");
//       status.textContent = location.isActive ? "Active" : "Inactive";
//       popup.append(heading, status);
//       marker.bindPopup(popup);

//       if (focused?.id === location.id) marker.openPopup();
//     });

//     if (focused && isValidCoordinates(focused.lat, focused.lng)) {
//       map.setView([focused.lat, focused.lng], 13);
//     } else if (validLocations.length > 1) {
//       map.fitBounds(
//         validLocations.map((location) => [location.lat, location.lng]),
//         { padding: [24, 24] }
//       );
//     } else if (validLocations.length === 1) {
//       map.setView([validLocations[0].lat, validLocations[0].lng], 13);
//     }
//   }, [locations, focused]);

//   const center = focused || locations[0];
//   const fallbackUrl = center && isValidCoordinates(center.lat, center.lng)
//     ? `https://www.openstreetmap.org/export/embed.html?bbox=${center.lng - 0.08}%2C${center.lat - 0.08}%2C${center.lng + 0.08}%2C${center.lat + 0.08}&layer=mapnik&marker=${center.lat}%2C${center.lng}`
//     : "https://www.openstreetmap.org/export/embed.html?bbox=78.40%2C17.30%2C78.56%2C17.47&layer=mapnik";

//   return (
//     <section className="overflow-hidden rounded-2xl border bg-white">
//       <div className="border-b px-4 py-3">
//         <h3 className="text-sm font-semibold">Work locations map</h3>
//         <p className="text-xs text-slate-500">
//           {focused ? `Focused: ${focused.city}, ${focused.state}` : "All company locations"}
//         </p>
//       </div>
//       <div className="relative h-56 bg-slate-100">
//         {mapError ? (
//           <iframe title="Work locations overview" className="h-full w-full border-0" src={fallbackUrl} />
//         ) : (
//           <div ref={mapElement} className="h-full w-full" />
//         )}
//       </div>
//     </section>
//   );
// }

// export default function WorkLocations({
//   isModalOpen: controlledModalOpen,
//   setIsModalOpen: setControlledModalOpen,
// }) {
//   const [locations, setLocations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [apiError, setApiError] = useState("");
//   const [focusedId, setFocusedId] = useState(null);

//   const [internalModalOpen, setInternalModalOpen] = useState(false);
//   const [city, setCity] = useState("");
//   const [state, setState] = useState("");
//   const [coordinates, setCoordinates] = useState(DEFAULT_COORDS);
//   const [editing, setEditing] = useState(null);
//   const [confirmDelete, setConfirmDelete] = useState(null);
//   const [toast, setToast] = useState("");
//   const toastTimer = useRef(null);

//   const isControlled = typeof controlledModalOpen === "boolean";
//   const modalOpen = isControlled ? controlledModalOpen : internalModalOpen;

//   const setModalOpen = useCallback((open) => {
//     if (typeof setControlledModalOpen === "function") {
//       setControlledModalOpen(open);
//     } else {
//       setInternalModalOpen(open);
//     }
//   }, [setControlledModalOpen]);

//   const notify = useCallback((message) => {
//     setToast(message);
//     if (toastTimer.current) window.clearTimeout(toastTimer.current);
//     toastTimer.current = window.setTimeout(() => setToast(""), 3500);
//   }, []);

//   const loadLocations = useCallback(async () => {
//     setLoading(true);
//     setApiError("");
//     try {
//       const response = await companySettingsAPI.getLocations();
//       const data = response?.data;
//       const rows = Array.isArray(data) ? data : data?.items || [];
//       const mapped = rows.map(normalizeLocation);
//       setLocations(mapped);
//       setFocusedId((current) =>
//         mapped.some((location) => location.id === current)
//           ? current
//           : mapped[0]?.id || null
//       );
//     } catch (error) {
//       setApiError(getErrorMessage(error));
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadLocations();
//     return () => {
//       if (toastTimer.current) window.clearTimeout(toastTimer.current);
//     };
//   }, [loadLocations]);

//   useEffect(() => {
//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setModalOpen(false);
//         setEditing(null);
//         setConfirmDelete(null);
//       }
//     };
//     window.addEventListener("keydown", handleEscape);
//     return () => window.removeEventListener("keydown", handleEscape);
//   }, [setModalOpen]);

//   const resetAddForm = () => {
//     setCity("");
//     setState("");
//     setCoordinates(DEFAULT_COORDS);
//     setModalOpen(false);
//   };

//   const buildPayload = (locationCity, locationState, point) => ({
//     location_name: `${locationCity}, ${locationState}`,
//     city: locationCity,
//     state: locationState,
//     latitude: Number(point.lat),
//     longitude: Number(point.lng),
//   });

//   const handleAdd = async (event) => {
//     event.preventDefault();
//     if (!city.trim() || !state) {
//       notify("Please enter a city and select a state.");
//       return;
//     }
//     if (!isValidCoordinates(coordinates.lat, coordinates.lng)) {
//       notify("Please select a valid location on the map.");
//       return;
//     }

//     setSaving(true);
//     try {
//       await companySettingsAPI.createLocation(
//         buildPayload(city.trim(), state, coordinates)
//       );
//       await loadLocations();
//       resetAddForm();
//       notify("Work location added successfully.");
//     } catch (error) {
//       notify(getErrorMessage(error));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const startEdit = (location) => {
//     setEditing({
//       ...location,
//       coordinates: { lat: location.lat, lng: location.lng },
//     });
//   };

//   const handleEdit = async (event) => {
//     event.preventDefault();
//     if (!editing?.city?.trim() || !editing?.state) {
//       notify("Please enter a city and select a state.");
//       return;
//     }
//     if (!isValidCoordinates(editing.coordinates.lat, editing.coordinates.lng)) {
//       notify("Please select valid map coordinates.");
//       return;
//     }

//     setSaving(true);
//     try {
//       await companySettingsAPI.updateLocation(
//         editing.serverId,
//         buildPayload(editing.city.trim(), editing.state, editing.coordinates)
//       );
//       await loadLocations();
//       setEditing(null);
//       notify("Work location updated successfully.");
//     } catch (error) {
//       notify(getErrorMessage(error));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!confirmDelete) return;

//     setSaving(true);
//     try {
//       await companySettingsAPI.deleteLocation(confirmDelete.serverId);
//       setLocations((current) =>
//         current.filter((location) => location.id !== confirmDelete.id)
//       );
//       setFocusedId((current) =>
//         current === confirmDelete.id
//           ? locations.find((location) => location.id !== confirmDelete.id)?.id || null
//           : current
//       );
//       setConfirmDelete(null);
//       notify("Work location deleted successfully.");
//     } catch (error) {
//       notify(getErrorMessage(error));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const focused = locations.find((location) => location.id === focusedId) || locations[0] || null;
//   const activeCount = locations.filter((location) => location.isActive).length;

//   const closeEdit = () => setEditing(null);

//   const renderFormModal = (title, onSubmit, onClose, formCity, formState, formCoordinates, onCityChange, onStateChange, onCoordinatesChange, onAddressChange) => (
//     <div
//       className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
//       role="presentation"
//       onMouseDown={(event) => {
//         if (event.target === event.currentTarget) onClose();
//       }}
//     >
//       <form
//         onSubmit={onSubmit}
//         className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl"
//         role="dialog"
//         aria-modal="true"
//         aria-label={title}
//       >
//         <div className="mb-4 flex items-center justify-between">
//           <div>
//             <h2 className="font-bold text-slate-900">{title}</h2>
//             <p className="text-xs text-slate-500">Search for an address or select the exact point on the map.</p>
//           </div>
//           <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Close">
//             <AiOutlineClose />
//           </button>
//         </div>

//         <MapPicker
//           coordinates={formCoordinates}
//           onCoordinatesChange={onCoordinatesChange}
//           onAddressChange={onAddressChange}
//         />

//         <div className="mt-4 grid gap-3 sm:grid-cols-2">
//           <div>
//             <label className="mb-1 block text-xs font-semibold" htmlFor="work-location-state">State</label>
//             <select
//               id="work-location-state"
//               required
//               value={formState}
//               onChange={(event) => onStateChange(event.target.value)}
//               className="w-full rounded-xl border px-3 py-2.5 text-sm"
//             >
//               <option value="">Select state</option>
//               {STATES_IN_INDIA.map((item) => <option key={item} value={item}>{item}</option>)}
//             </select>
//           </div>
//           <div>
//             <label className="mb-1 block text-xs font-semibold" htmlFor="work-location-city">City</label>
//             <input
//               id="work-location-city"
//               required
//               value={formCity}
//               onChange={(event) => onCityChange(event.target.value)}
//               className="w-full rounded-xl border px-3 py-2.5 text-sm"
//               placeholder="Enter city"
//             />
//           </div>
//         </div>

//         <div className="mt-5 flex justify-end gap-2">
//           <button type="button" onClick={onClose} className="rounded-xl border px-4 py-2 text-sm">Cancel</button>
//           <button
//             type="submit"
//             disabled={saving}
//             className="rounded-xl px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
//             style={{ background: THEME.gradient }}
//           >
//             {saving ? "Saving..." : title.startsWith("Add") ? "Add location" : "Save changes"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );

//   return (
//     <div className="space-y-4">
//       {apiError && (
//         <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
//           {apiError}
//           <button type="button" onClick={loadLocations} className="ml-3 underline">Retry</button>
//         </div>
//       )}

//       {locations.length > 0 && <OverviewMap locations={locations} focused={focused} />}

//       <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
//         <div className="flex items-center justify-between border-b px-4 py-3">
//           <div>
//             <h3 className="font-semibold text-slate-900">Company work locations</h3>
//             <p className="text-xs text-slate-500">Manage office and branch locations.</p>
//           </div>
//           <button
//             type="button"
//             onClick={() => {
//               setCity("");
//               setState("");
//               setCoordinates(DEFAULT_COORDS);
//               setModalOpen(true);
//             }}
//             className="flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-white"
//             style={{ background: THEME.gradient }}
//           >
//             <AiOutlinePlus /> Add location
//           </button>
//         </div>

//         {loading ? (
//           <div className="p-8 text-center text-sm text-slate-500">Loading work locations...</div>
//         ) : locations.length === 0 ? (
//           <div className="p-10 text-center">
//             <AiOutlineEnvironment className="mx-auto mb-3 text-3xl" style={{ color: THEME.primary }} />
//             <h3 className="font-semibold">No work locations found</h3>
//             <p className="mt-1 text-sm text-slate-500">Add your first office or branch location.</p>
//             <button
//               type="button"
//               onClick={() => setModalOpen(true)}
//               className="mt-4 rounded-xl px-4 py-2 text-sm font-semibold text-white"
//               style={{ background: THEME.gradient }}
//             >
//               <AiOutlinePlus className="mr-1 inline" /> Add location
//             </button>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="min-w-full text-left text-sm">
//               <thead className="bg-slate-50 text-xs uppercase text-slate-500">
//                 <tr>
//                   <th className="px-4 py-3">Work location</th>
//                   <th className="px-4 py-3 text-center">Coordinates</th>
//                   <th className="px-4 py-3 text-center">Status</th>
//                   <th className="px-4 py-3 text-right">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y">
//                 {locations.map((location) => (
//                   <tr
//                     key={location.id}
//                     onClick={() => setFocusedId(location.id)}
//                     className={`cursor-pointer hover:bg-slate-50 ${focusedId === location.id ? "bg-orange-50/40" : ""}`}
//                   >
//                     <td className="px-4 py-3">
//                       <div className="font-medium">{location.city}, {location.state}</div>
//                       <div className="text-xs text-slate-500">{location.locationName}</div>
//                     </td>
//                     <td className="px-4 py-3 text-center font-mono text-xs text-slate-500">
//                       {formatCoordinates(location.lat, location.lng)}
//                     </td>
//                     <td className="px-4 py-3 text-center">
//                       <span className={`rounded-full px-2.5 py-1 text-xs ${location.isActive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
//                         {location.isActive ? "Active" : "Inactive"}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3 text-right">
//                       <button
//                         type="button"
//                         title="Edit location"
//                         aria-label="Edit location"
//                         onClick={(event) => {
//                           event.stopPropagation();
//                           startEdit(location);
//                         }}
//                         className="rounded-lg p-2 hover:bg-slate-100"
//                       >
//                         <AiOutlineEdit />
//                       </button>
//                       <button
//                         type="button"
//                         title="Delete location"
//                         aria-label="Delete location"
//                         onClick={(event) => {
//                           event.stopPropagation();
//                           setConfirmDelete(location);
//                         }}
//                         className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
//                       >
//                         <AiOutlineDelete />
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       <div className="flex justify-between px-1 text-xs text-slate-500">
//         <span>Total records: <strong>{locations.length}</strong></span>
//         <span className="rounded-full px-2 py-1" style={{ background: THEME.soft, color: THEME.primary }}>
//           {activeCount} active
//         </span>
//       </div>

//       {modalOpen && renderFormModal(
//         "Add work location",
//         handleAdd,
//         resetAddForm,
//         city,
//         state,
//         coordinates,
//         setCity,
//         setState,
//         setCoordinates,
//         (address) => {
//           if (address.city) setCity(address.city);
//           if (address.state) setState(address.state);
//         }
//       )}

//       {editing && renderFormModal(
//         "Edit work location",
//         handleEdit,
//         closeEdit,
//         editing.city,
//         editing.state,
//         editing.coordinates,
//         (value) => setEditing((current) => ({ ...current, city: value })),
//         (value) => setEditing((current) => ({ ...current, state: value })),
//         (value) => setEditing((current) => ({ ...current, coordinates: value })),
//         (address) => setEditing((current) => ({
//           ...current,
//           city: address.city || current.city,
//           state: address.state || current.state,
//         }))
//       )}

//       {confirmDelete && (
//         <div
//           className="fixed inset-0 z-[1200] flex items-center justify-center bg-slate-900/40 p-4"
//           role="presentation"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) setConfirmDelete(null);
//           }}
//         >
//           <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl" role="dialog" aria-modal="true" aria-label="Confirm delete">
//             <h3 className="font-semibold">Delete location?</h3>
//             <p className="mt-2 text-sm text-slate-500">
//               Delete <strong>{confirmDelete.city}, {confirmDelete.state}</strong> from your company locations?
//             </p>
//             <div className="mt-5 flex justify-end gap-2">
//               <button type="button" onClick={() => setConfirmDelete(null)} className="rounded-xl border px-3 py-2 text-sm">
//                 Cancel
//               </button>
//               <button
//                 type="button"
//                 disabled={saving}
//                 onClick={handleDelete}
//                 className="rounded-xl bg-rose-600 px-3 py-2 text-sm text-white disabled:opacity-50"
//               >
//                 {saving ? "Deleting..." : "Delete"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {toast && (
//         <div role="status" className="fixed bottom-5 right-5 z-[1300] flex items-center gap-3 rounded-xl bg-white p-3 shadow-lg">
//           <IoMdCheckmarkCircleOutline className="text-xl text-emerald-600" />
//           <span className="text-sm">{toast}</span>
//           <button type="button" onClick={() => setToast("")} aria-label="Dismiss notification">
//             <AiOutlineClose />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }







// src/admin/options/company_settings/company/WorkLocations.jsx

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  AiOutlineAim,
  AiOutlineClose,
  AiOutlineDelete,
  AiOutlineEdit,
  AiOutlineEnvironment,
  AiOutlineHistory,   // <-- add
  AiOutlinePlus,
  AiOutlineSearch,
} from "react-icons/ai";

import { companySettingsAPI } from "../../../../services/api";

const STATES_IN_INDIA = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam",
  "Bihar", "Chhattisgarh", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal",
];

const DEFAULT_COORDS = {
  lat: 17.385,
  lng: 78.4867,
};

const THEME = {
  primary: "var(--primary, #E65F2B)",
  soft: "var(--primary-soft, #fff3ec)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

let leafletPromise;

function loadLeaflet() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser required"));
  }

  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;

  leafletPromise = new Promise((resolve, reject) => {
    if (!document.getElementById("work-locations-css")) {
      const link = document.createElement("link");
      link.id = "work-locations-css";
      link.rel = "stylesheet";
      link.href =
        "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";

      document.head.appendChild(link);
    }

    let script = document.getElementById("work-locations-js");

    if (script) {
      if (window.L) {
        resolve(window.L);
      } else {
        script.addEventListener(
          "load",
          () => window.L
            ? resolve(window.L)
            : reject(new Error("Leaflet failed")),
          { once: true }
        );

        script.addEventListener(
          "error",
          () => reject(new Error("Unable to load map")),
          { once: true }
        );
      }

      return;
    }

    script = document.createElement("script");
    script.id = "work-locations-js";
    script.src =
      "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;

    script.onload = () => window.L
      ? resolve(window.L)
      : reject(new Error("Leaflet failed"));

    script.onerror = () =>
      reject(new Error("Unable to load map"));

    document.body.appendChild(script);
  }).catch((error) => {
    leafletPromise = null;
    throw error;
  });

  return leafletPromise;
}

function getErrorMessage(error) {
  const detail = error?.response?.data?.detail;

  if (Array.isArray(detail)) {
    return detail.map((item) => item.msg).join(", ");
  }

  return (
    detail ||
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong"
  );
}

function isValidCoordinates(lat, lng) {
  return (
    Number.isFinite(Number(lat)) &&
    Number.isFinite(Number(lng)) &&
    Number(lat) >= -90 &&
    Number(lat) <= 90 &&
    Number(lng) >= -180 &&
    Number(lng) <= 180
  );
}

function normalizeLocation(item) {
  return {
    id: String(item.id),
    serverId: item.id,
    locationName:
      item.location_name || item.city || "Work location",
    city: item.city || "",
    state: item.state || "",
    lat: Number(item.latitude),
    lng: Number(item.longitude),
    isActive: item.is_active !== false,
  };
}

function formatCoordinates(lat, lng) {
  if (!isValidCoordinates(lat, lng)) {
    return "Coordinates unavailable";
  }

  return `${Number(lat).toFixed(5)}, ${Number(lng).toFixed(5)}`;
}

function getStateName(value = "") {
  const normalized = value.trim().toLowerCase();

  return (
    STATES_IN_INDIA.find(
      (item) => item.toLowerCase() === normalized
    ) ||
    STATES_IN_INDIA.find(
      (item) => normalized.includes(item.toLowerCase())
    ) ||
    ""
  );
}

async function reverseGeocode(lat, lng) {
  const url = new URL(
    "https://nominatim.openstreetmap.org/reverse"
  );

  url.search = new URLSearchParams({
    format: "jsonv2",
    lat: String(lat),
    lon: String(lng),
    addressdetails: "1",
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Address lookup failed");
  }

  const result = await response.json();
  const address = result.address || {};

  return {
    city:
      address.city ||
      address.town ||
      address.village ||
      address.municipality ||
      address.suburb ||
      address.county ||
      "",
    state: getStateName(address.state || ""),
  };
}

async function searchPlaces(query) {
  const url = new URL(
    "https://nominatim.openstreetmap.org/search"
  );

  url.search = new URLSearchParams({
    format: "jsonv2",
    q: query,
    countrycodes: "in",
    addressdetails: "1",
    limit: "5",
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Place search failed");
  }

  return response.json();
}

// ─────────────────────────────────────────────
// MAP PICKER
// ─────────────────────────────────────────────

function MapPicker({
  coordinates,
  onCoordinatesChange,
  onAddressChange,
}) {
  const mapElement = useRef(null);
  const mapInstance = useRef(null);
  const markerInstance = useRef(null);

  const callbacks = useRef({
    onCoordinatesChange,
    onAddressChange,
  });

  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [locating, setLocating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    callbacks.current = {
      onCoordinatesChange,
      onAddressChange,
    };
  }, [onCoordinatesChange, onAddressChange]);

  useEffect(() => {
    let cancelled = false;

    loadLeaflet()
      .then((L) => {
        if (cancelled || !mapElement.current) return;

        if (mapInstance.current) return;

        const map = L.map(mapElement.current).setView(
          [coordinates.lat, coordinates.lng],
          12
        );

        L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution: "&copy; OpenStreetMap contributors",
            maxZoom: 19,
          }
        ).addTo(map);

        const marker = L.marker(
          [coordinates.lat, coordinates.lng],
          { draggable: true }
        ).addTo(map);

        const handleMove = async (lat, lng) => {
          callbacks.current.onCoordinatesChange({
            lat,
            lng,
          });

          try {
            const address = await reverseGeocode(lat, lng);
            callbacks.current.onAddressChange(address);
          } catch {
            // Coordinates remain valid even if lookup fails.
          }
        };

        map.on("click", (event) => {
          marker.setLatLng(event.latlng);

          handleMove(
            event.latlng.lat,
            event.latlng.lng
          );
        });

        marker.on("dragend", () => {
          const point = marker.getLatLng();

          handleMove(point.lat, point.lng);
        });

        mapInstance.current = map;
        markerInstance.current = marker;

        setMapReady(true);

        window.setTimeout(() => {
          map.invalidateSize();
        }, 200);
      })
      .catch((error) => {
        if (!cancelled) {
          setMapError(getErrorMessage(error));
        }
      });

    return () => {
      cancelled = true;

      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
        markerInstance.current = null;
      }
    };
    // Map is initialized once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mapInstance.current || !markerInstance.current) return;

    if (
      !isValidCoordinates(
        coordinates.lat,
        coordinates.lng
      )
    ) {
      return;
    }

    markerInstance.current.setLatLng([
      coordinates.lat,
      coordinates.lng,
    ]);

    mapInstance.current.setView(
      [coordinates.lat, coordinates.lng],
      mapInstance.current.getZoom()
    );
  }, [coordinates.lat, coordinates.lng]);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setSearching(true);
    setMessage("");

    try {
      const places = await searchPlaces(query.trim());

      setResults(Array.isArray(places) ? places : []);

      if (!places.length) {
        setMessage("No matching places found.");
      }
    } catch (error) {
      setResults([]);
      setMessage(getErrorMessage(error));
    } finally {
      setSearching(false);
    }
  };

  const selectPlace = (place) => {
    const lat = Number(place.lat);
    const lng = Number(place.lon);

    if (!isValidCoordinates(lat, lng)) return;

    onCoordinatesChange({ lat, lng });

    const address = place.address || {};

    onAddressChange({
      city:
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        address.suburb ||
        place.display_name?.split(",")[0] ||
        "",
      state: getStateName(address.state || ""),
    });

    setQuery(place.display_name || "");
    setResults([]);
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setMessage("Your browser does not support GPS.");
      return;
    }

    setLocating(true);
    setMessage("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        onCoordinatesChange({ lat, lng });

        try {
          onAddressChange(
            await reverseGeocode(lat, lng)
          );
        } catch {
          setMessage("Address could not be detected.");
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        setMessage("Location permission denied or unavailable.");
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
      }
    );
  };

  const fallbackMapUrl = useMemo(() => {
    const lat = Number(coordinates.lat);
    const lng = Number(coordinates.lng);

    const bbox =
      `${lng - 0.05}%2C${lat - 0.05}%2C` +
      `${lng + 0.05}%2C${lat + 0.05}`;

    return (
      "https://www.openstreetmap.org/export/embed.html?" +
      `bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
    );
  }, [coordinates.lat, coordinates.lng]);

  return (
    <div className="space-y-2.5">

      {/* Do not use a nested form here.
          The modal already contains the main form. */}

      <div className="relative flex flex-wrap gap-2">

        <div className="relative min-w-[180px] flex-1">
          <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleSearch();
              }
            }}
            placeholder="Search city, area or address..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm"
          />
        </div>

        <button
          type="button"
          onClick={handleSearch}
          disabled={searching || !query.trim()}
          className="rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
          style={{ background: THEME.gradient }}
        >
          {searching ? "Searching..." : "Find"}
        </button>

        <button
          type="button"
          onClick={useCurrentLocation}
          disabled={locating}
          className="flex items-center gap-1 rounded-xl border px-3 py-2 text-xs"
        >
          <AiOutlineAim />
          {locating ? "Locating..." : "Use GPS"}
        </button>

        {results.length > 0 && (
          <ul className="absolute left-0 right-0 top-full z-[1000] mt-1 max-h-48 overflow-auto rounded-xl border bg-white p-1 shadow-lg">
            {results.map((place) => (
              <li key={place.place_id}>
                <button
                  type="button"
                  onClick={() => selectPlace(place)}
                  className="w-full rounded-lg p-2 text-left text-xs hover:bg-slate-50"
                >
                  {place.display_name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {message && (
        <p className="text-xs text-amber-700">{message}</p>
      )}

      <div className="relative h-56 overflow-hidden rounded-2xl border bg-slate-100">
        {mapError ? (
          <iframe
            title="Work location map"
            className="h-full w-full border-0"
            src={fallbackMapUrl}
          />
        ) : (
          <>
            <div
              ref={mapElement}
              className="h-full w-full"
            />

            {!mapReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50 text-xs text-slate-500">
                Loading map...
              </div>
            )}
          </>
        )}
      </div>

      <div className="flex flex-wrap justify-between gap-2 text-[11px] text-slate-500">
        <span>
          Click the map or drag the pin to select coordinates.
        </span>

        <span
          className="rounded-full px-2 py-1 font-mono"
          style={{
            background: THEME.soft,
            color: THEME.primary,
          }}
        >
          {formatCoordinates(
            coordinates.lat,
            coordinates.lng
          )}
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN WORK LOCATIONS COMPONENT
// ─────────────────────────────────────────────

export default function WorkLocations({
  isModalOpen: controlledModalOpen,
  setIsModalOpen: setControlledModalOpen,
}) {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState("");
  const [focusedId, setFocusedId] = useState(null);
  const [activityLogs, setActivityLogs] = useState([]);
  const [activityLoading, setActivityLoading] = useState(true);

  const [internalModalOpen, setInternalModalOpen] =
    useState(false);

  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [coordinates, setCoordinates] =
    useState(DEFAULT_COORDS);

  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toast, setToast] = useState("");

  const toastTimer = useRef(null);


    // GET RECENT ACTIVITY
  const loadActivityLogs = useCallback(async () => {
    setActivityLoading(true);
    try {
      const response = await companySettingsAPI.getActivityLogs({
        entity_type: "company_location",
        limit: 10,
      });
      const rows = Array.isArray(response?.data) ? response.data : [];
      setActivityLogs(rows);
    } catch {
      setActivityLogs([]);
    } finally {
      setActivityLoading(false);
    }
  }, []);

  const isControlled =
    typeof controlledModalOpen === "boolean";

  const modalOpen = isControlled
    ? controlledModalOpen
    : internalModalOpen;

  const setModalOpen = useCallback(
    (open) => {
      if (typeof setControlledModalOpen === "function") {
        setControlledModalOpen(open);
      } else {
        setInternalModalOpen(open);
      }
    },
    [setControlledModalOpen]
  );

  const notify = useCallback((message) => {
    setToast(message);

    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }

    toastTimer.current = window.setTimeout(
      () => setToast(""),
      3500
    );
  }, []);

   

  // GET LOCATIONS
  const loadLocations = useCallback(async () => {
    setLoading(true);
    setApiError("");

    try {
      const response =
        await companySettingsAPI.getLocations();

      const data = response?.data;

      const rows = Array.isArray(data)
        ? data
        : data?.items || [];

      const mapped = rows.map(normalizeLocation);

      setLocations(mapped);

      setFocusedId((current) =>
        mapped.some((location) => location.id === current)
          ? current
          : mapped[0]?.id || null
      );
    } catch (error) {
      setApiError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

    useEffect(() => {
    loadLocations();
    loadActivityLogs();

    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, [loadLocations, loadActivityLogs]);
  // ESCAPE KEY
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModalOpen(false);
        setEditing(null);
        setConfirmDelete(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [setModalOpen]);

  const buildPayload = (
    locationCity,
    locationState,
    point
  ) => ({
    location_name:
      `${locationCity}, ${locationState}`,
    city: locationCity,
    state: locationState,
    latitude: Number(point.lat),
    longitude: Number(point.lng),
  });

  const resetAddForm = () => {
    setCity("");
    setState("");
    setCoordinates(DEFAULT_COORDS);
    setModalOpen(false);
  };

  // ADD LOCATION
  const handleAdd = async (event) => {
    event.preventDefault();

    if (!city.trim() || !state) {
      notify("Please enter a city and select a state.");
      return;
    }

    if (
      !isValidCoordinates(
        coordinates.lat,
        coordinates.lng
      )
    ) {
      notify("Please select a valid location on the map.");
      return;
    }

    setSaving(true);

    try {
      await companySettingsAPI.createLocation(
        buildPayload(
          city.trim(),
          state,
          coordinates
        )
      );

      await loadLocations();
      await loadActivityLogs();

      resetAddForm();
      notify("Work location added successfully.");
    } catch (error) {
      notify(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  // OPEN EDIT MODAL
  const startEdit = (location) => {
    setEditing({
      ...location,
      coordinates: {
        lat: location.lat,
        lng: location.lng,
      },
    });
  };

  // UPDATE LOCATION - REAL PUT REQUEST
  const handleEdit = async (event) => {
    event.preventDefault();

    if (!editing?.city?.trim() || !editing?.state) {
      notify("Please enter a city and select a state.");
      return;
    }

    if (
      !isValidCoordinates(
        editing.coordinates.lat,
        editing.coordinates.lng
      )
    ) {
      notify("Please select valid map coordinates.");
      return;
    }

    setSaving(true);

    try {
      const response =
        await companySettingsAPI.updateLocation(
          editing.serverId,
          buildPayload(
            editing.city.trim(),
            editing.state,
            editing.coordinates
          )
        );

      // Update the existing row with the server response.
      const updated = normalizeLocation(response.data);

      setLocations((current) =>
        current.map((location) =>
          location.id === editing.id
            ? updated
            : location
        )
      );

      setFocusedId(updated.id);
      setEditing(null);

      notify("Work location updated successfully.");
      await loadActivityLogs();
    } catch (error) {
      notify(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  // DELETE LOCATION
  const handleDelete = async () => {
    if (!confirmDelete) return;

    setSaving(true);

    try {
      await companySettingsAPI.deleteLocation(
        confirmDelete.serverId
      );

      const remaining = locations.filter(
        (location) =>
          location.id !== confirmDelete.id
      );

      setLocations(remaining);

      setFocusedId((current) =>
        current === confirmDelete.id
          ? remaining[0]?.id || null
          : current
      );

      setConfirmDelete(null);

      notify("Work location deleted successfully.");
      await loadActivityLogs(); 
    } catch (error) {
      notify(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const focused =
    locations.find(
      (location) => location.id === focusedId
    ) || locations[0] || null;

  const activeCount = locations.filter(
    (location) => location.isActive
  ).length;

  const closeEdit = () => setEditing(null);

  // FORM MODAL
  const renderFormModal = (
    title,
    onSubmit,
    onClose,
    formCity,
    formState,
    formCoordinates,
    onCityChange,
    onStateChange,
    onCoordinatesChange,
    onAddressChange
  ) => (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <form
        onSubmit={onSubmit}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">
              {title}
            </h2>

            <p className="text-xs text-slate-500">
              Search for an address or select a point on the map.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <AiOutlineClose />
          </button>
        </div>

        <MapPicker
          coordinates={formCoordinates}
          onCoordinatesChange={onCoordinatesChange}
          onAddressChange={onAddressChange}
        />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold">
              State
            </label>

            <select
              required
              value={formState}
              onChange={(event) =>
                onStateChange(event.target.value)
              }
              className="w-full rounded-xl border px-3 py-2.5 text-sm"
            >
              <option value="">Select state</option>

              {STATES_IN_INDIA.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">
              City
            </label>

            <input
              required
              value={formCity}
              onChange={(event) =>
                onCityChange(event.target.value)
              }
              className="w-full rounded-xl border px-3 py-2.5 text-sm"
              placeholder="Enter city"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border px-4 py-2 text-sm"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            style={{ background: THEME.gradient }}
          >
            {saving
              ? "Saving..."
              : title.startsWith("Add")
                ? "Add location"
                : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="space-y-4">

      {toast && (
        <div className="fixed right-5 top-5 z-[1500] rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl">
          {toast}
        </div>
      )}

      {apiError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {apiError}

          <button
            type="button"
            onClick={loadLocations}
            className="ml-3 underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">

        <div className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <h3 className="font-semibold text-slate-900">
              Company work locations
            </h3>

            <p className="text-xs text-slate-500">
              Manage office and branch locations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setCity("");
              setState("");
              setCoordinates(DEFAULT_COORDS);
              setModalOpen(true);
            }}
            className="flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-white"
            style={{ background: THEME.gradient }}
          >
            <AiOutlinePlus />
            Add location
          </button>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Loading work locations...
          </div>
        ) : locations.length === 0 ? (
          <div className="p-10 text-center">
            <AiOutlineEnvironment
              className="mx-auto mb-3 text-3xl"
              style={{ color: THEME.primary }}
            />

            <h3 className="font-semibold">
              No work locations found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Add your first office or branch location.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Work location</th>
                  <th className="px-4 py-3 text-center">Coordinates</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {locations.map((location) => (
                  <tr
                    key={location.id}
                    onClick={() =>
                      setFocusedId(location.id)
                    }
                    className={`cursor-pointer hover:bg-slate-50 ${
                      focusedId === location.id
                        ? "bg-orange-50/40"
                        : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium">
                        {location.city}, {location.state}
                      </div>

                      <div className="text-xs text-slate-500">
                        {location.locationName}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-center font-mono text-xs text-slate-500">
                      {formatCoordinates(
                        location.lat,
                        location.lng
                      )}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs ${
                          location.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {location.isActive
                          ? "Active"
                          : "Inactive"}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        title="Edit location"
                        onClick={(event) => {
                          event.stopPropagation();
                          startEdit(location);
                        }}
                        className="rounded-lg p-2 hover:bg-slate-100"
                      >
                        <AiOutlineEdit />
                      </button>

                      <button
                        type="button"
                        title="Delete location"
                        onClick={(event) => {
                          event.stopPropagation();
                          setConfirmDelete(location);
                        }}
                        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                      >
                        <AiOutlineDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {/* ─── Recent activity ─── */}
<div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
  <div className="flex items-center justify-between border-b px-4 py-3">
    <div className="flex items-center gap-2">
      <AiOutlineHistory size={16} style={{ color: THEME.primary }} />
      <h3 className="font-semibold text-slate-900">Recent activity</h3>
    </div>
    <button
      type="button"
      onClick={loadActivityLogs}
      disabled={activityLoading}
      className="rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 disabled:opacity-50"
    >
      Refresh
    </button>
  </div>

  {activityLoading ? (
    <div className="p-6 text-center text-sm text-slate-500">
      Loading activity...
    </div>
  ) : activityLogs.length === 0 ? (
    <div className="p-6 text-center text-sm text-slate-500">
      No activity recorded yet. Add or edit a location to see entries here.
    </div>
  ) : (
    <ul className="divide-y">
      {activityLogs.map((entry) => {
        const when = entry.created_at
          ? new Date(entry.created_at).toLocaleString()
          : "";
        const label =
          entry.diff?.title ||
          entry.diff?.location_name ||
          entry.action ||
          "Activity";

        // FIX: proper parentheses around the ternary
        const detail = entry.diff?.description
          ? entry.diff.description
          : entry.diff?.city
            ? `${entry.diff.city}${
                entry.diff.state ? `, ${entry.diff.state}` : ""
              }`.trim()
            : "";

        // FIX: static class map instead of .replace() (Tailwind can't
        // generate classes dynamically via string replace)
        const action = entry.action || "";
        const dotClass = action.includes("delete")
          ? "bg-rose-500"
          : action.includes("create")
            ? "bg-emerald-500"
            : "bg-sky-500";

        return (
          <li
            key={entry.id}
            className="flex items-start gap-3 px-4 py-3 text-sm"
          >
            <span
              className={`mt-1 inline-block h-2 w-2 shrink-0 rounded-full ${dotClass}`}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-800">{label}</p>
              {detail && (
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {detail}
                </p>
              )}
            </div>
            <span className="shrink-0 text-[11px] text-slate-400">{when}</span>
          </li>
        );
      })}
    </ul>
  )}
</div>

      <div className="flex justify-between px-1 text-xs text-slate-500">
        <span>
          Total records: <strong>{locations.length}</strong>
        </span>

        <span
          className="rounded-full px-2 py-1"
          style={{
            background: THEME.soft,
            color: THEME.primary,
          }}
        >
          {activeCount} active
        </span>
      </div>

      {/* ADD MODAL */}
      {modalOpen &&
        renderFormModal(
          "Add work location",
          handleAdd,
          resetAddForm,
          city,
          state,
          coordinates,
          setCity,
          setState,
          setCoordinates,
          (address) => {
            if (address.city) setCity(address.city);
            if (address.state) setState(address.state);
          }
        )}

      {/* EDIT MODAL */}
      {editing &&
        renderFormModal(
          "Edit work location",
          handleEdit,
          closeEdit,
          editing.city,
          editing.state,
          editing.coordinates,
          (value) =>
            setEditing((current) => ({
              ...current,
              city: value,
            })),
          (value) =>
            setEditing((current) => ({
              ...current,
              state: value,
            })),
          (value) =>
            setEditing((current) => ({
              ...current,
              coordinates: value,
            })),
          (address) =>
            setEditing((current) => ({
              ...current,
              city: address.city || current.city,
              state: address.state || current.state,
            }))
        )}

      {/* DELETE CONFIRMATION */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <h3 className="font-semibold">
              Delete location?
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Delete{" "}
              <strong>
                {confirmDelete.city}, {confirmDelete.state}
              </strong>{" "}
              from your company locations?
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl border px-3 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={saving}
                onClick={handleDelete}
                className="rounded-xl bg-rose-600 px-3 py-2 text-sm text-white disabled:opacity-50"
              >
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
