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






// src/admin/options/company_settings/company/WorkLocations.jsx
import React, { useEffect, useRef, useState } from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import {
  AiOutlineEnvironment,
  AiOutlineEdit,
  AiOutlineDelete,
  AiOutlineClose,
  AiOutlinePlus,
  AiOutlineSearch,
  AiOutlineAim,
} from "react-icons/ai";

const statesInIndia = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

// Theme tokens matching Company.jsx & CompanySettingsNavigation.jsx
const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  primaryBorder: "var(--primary-border, #fed7aa)",
  gradient:
    "linear-gradient(to right, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

const DEFAULT_COORDS = { lat: 17.385, lng: 78.4867 }; // Hyderabad

// Dynamically loads Leaflet from CDN once so no extra npm install is required
let leafletPromise = null;
const loadLeaflet = () => {
  if (typeof window === "undefined") return Promise.reject();
  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;

  leafletPromise = new Promise((resolve, reject) => {
    if (!document.getElementById("leaflet-cdn-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-cdn-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    const script = document.createElement("script");
    script.id = "leaflet-cdn-js";
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () =>
      window.L ? resolve(window.L) : reject(new Error("Leaflet failed to load"));
    script.onerror = () => reject(new Error("Leaflet CDN unreachable"));
    document.body.appendChild(script);
  });

  return leafletPromise;
};

const matchIndianState = (rawState = "") => {
  const normalized = rawState.trim().toLowerCase();
  return (
    statesInIndia.find((s) => s.toLowerCase() === normalized) ||
    statesInIndia.find((s) => normalized.includes(s.toLowerCase())) ||
    ""
  );
};

const formatCoords = (lat, lng) =>
  typeof lat === "number" && typeof lng === "number"
    ? `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`
    : "No pin set";

/**
 * Interactive Map Picker (click or drag pin to set location, or search)
 */
const LocationMapPicker = ({ lat, lng, onSelectCoords, onAddressResolved }) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const reverseGeocode = async (nextLat, nextLng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${nextLat}&lon=${nextLng}&addressdetails=1`
      );
      if (!res.ok) return;
      const data = await res.json();
      const addr = data?.address || {};
      const resolvedCity =
        addr.city ||
        addr.town ||
        addr.village ||
        addr.suburb ||
        addr.county ||
        "";
      const resolvedState = matchIndianState(addr.state || "");
      onAddressResolved?.({ city: resolvedCity, state: resolvedState });
    } catch {
      /* ignore network errors */
    }
  };

  useEffect(() => {
    let cancelled = false;

    loadLeaflet()
      .then((L) => {
        if (cancelled || !containerRef.current || mapRef.current) return;

        const map = L.map(containerRef.current, {
          center: [lat, lng],
          zoom: 12,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap",
          maxZoom: 19,
        }).addTo(map);

        const marker = L.marker([lat, lng], { draggable: true }).addTo(map);

        const handlePinMove = (nextLat, nextLng) => {
          onSelectCoords(nextLat, nextLng);
          reverseGeocode(nextLat, nextLng);
        };

        map.on("click", (e) => {
          const { lat: clickedLat, lng: clickedLng } = e.latlng;
          marker.setLatLng([clickedLat, clickedLng]);
          handlePinMove(clickedLat, clickedLng);
        });

        marker.on("dragend", () => {
          const pos = marker.getLatLng();
          handlePinMove(pos.lat, pos.lng);
        });

        mapRef.current = map;
        markerRef.current = marker;
        setMapReady(true);

        setTimeout(() => map.invalidateSize(), 150);
      })
      .catch(() => {
        if (!cancelled) setMapError(true);
      });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync marker & map view when lat/lng changes externally
  useEffect(() => {
    if (mapRef.current && markerRef.current) {
      markerRef.current.setLatLng([lat, lng]);
      mapRef.current.setView([lat, lng], mapRef.current.getZoom(), {
        animate: true,
      });
    }
  }, [lat, lng]);

  const handleSearch = async () => {
    const q = searchQuery.trim();
    if (!q) return;
    setIsSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          q
        )}&countrycodes=in&addressdetails=1&limit=5`
      );
      if (res.ok) {
        const data = await res.json();
        setSearchResults(Array.isArray(data) ? data : []);
      }
    } catch {
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handlePickResult = (item) => {
    const nextLat = parseFloat(item.lat);
    const nextLng = parseFloat(item.lon);
    if (Number.isNaN(nextLat) || Number.isNaN(nextLng)) return;

    onSelectCoords(nextLat, nextLng);
    const addr = item.address || {};
    const resolvedCity =
      addr.city ||
      addr.town ||
      addr.village ||
      addr.suburb ||
      addr.county ||
      item.display_name?.split(",")[0]?.trim() ||
      "";
    const resolvedState = matchIndianState(addr.state || "");
    onAddressResolved?.({ city: resolvedCity, state: resolvedState });
    setSearchResults([]);
    setSearchQuery(item.display_name?.split(",").slice(0, 2).join(", ") || "");
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        onSelectCoords(latitude, longitude);
        reverseGeocode(latitude, longitude);
        setIsLocating(false);
      },
      () => setIsLocating(false),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div className="space-y-2.5">
      {/* Search bar + GPS */}
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <AiOutlineSearch
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearch();
              }
            }}
            placeholder="Search city, area, or address on map..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
          />
        </div>
        <button
          type="button"
          onClick={handleSearch}
          disabled={isSearching || !searchQuery.trim()}
          className="rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
          style={{ background: T.gradient }}
        >
          {isSearching ? "..." : "Find"}
        </button>
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={isLocating}
          title="Use my current location"
          aria-label="Use my current location"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <AiOutlineAim className="text-base" style={{ color: T.primary }} />
          <span className="hidden sm:inline">
            {isLocating ? "Locating..." : "GPS"}
          </span>
        </button>

        {/* Search dropdown */}
        {searchResults.length > 0 && (
          <ul className="absolute left-0 right-0 top-full z-30 mt-1 max-h-44 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
            {searchResults.map((item) => (
              <li key={item.place_id}>
                <button
                  type="button"
                  onClick={() => handlePickResult(item)}
                  className="flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-700 transition hover:bg-slate-50"
                >
                  <AiOutlineEnvironment
                    className="mt-0.5 shrink-0 text-sm"
                    style={{ color: T.primary }}
                  />
                  <span className="line-clamp-2">{item.display_name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Interactive Map Canvas */}
      <div className="relative isolate h-56 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        {mapError ? (
          <iframe
            title="Location Map Preview"
            className="h-full w-full border-0"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${
              lng - 0.05
            }%2C${lat - 0.05}%2C${lng + 0.05}%2C${
              lat + 0.05
            }&layer=mapnik&marker=${lat}%2C${lng}`}
          />
        ) : (
          <>
            <div ref={containerRef} className="h-full w-full z-0" />
            {!mapReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50 text-xs text-slate-400">
                Loading interactive map...
              </div>
            )}
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <span>Click anywhere on the map or drag the pin to set exact coordinates.</span>
        <span
          className="rounded-full px-2.5 py-0.5 font-mono font-semibold"
          style={{ backgroundColor: T.primarySoft, color: T.primary }}
        >
          {formatCoords(lat, lng)}
        </span>
      </div>
    </div>
  );
};

/**
 * Overview Map showing all saved Work Locations & focusing the selected one
 */
const LocationsOverviewMap = ({ locations, focusedLocation }) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);
  const [mapError, setMapError] = useState(false);

  const activeCenter = focusedLocation
    ? [focusedLocation.lat, focusedLocation.lng]
    : locations[0]
    ? [locations[0].lat, locations[0].lng]
    : [DEFAULT_COORDS.lat, DEFAULT_COORDS.lng];

  useEffect(() => {
    let cancelled = false;

    loadLeaflet()
      .then((L) => {
        if (cancelled || !containerRef.current || mapRef.current) return;

        const map = L.map(containerRef.current, {
          center: activeCenter,
          zoom: 11,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap",
          maxZoom: 19,
        }).addTo(map);

        layerGroupRef.current = L.layerGroup().addTo(map);
        mapRef.current = map;
      })
      .catch(() => {
        if (!cancelled) setMapError(true);
      });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerGroupRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const L = window.L;
    if (!L || !mapRef.current || !layerGroupRef.current) return;

    layerGroupRef.current.clearLayers();
    locations.forEach((loc) => {
      if (typeof loc.lat !== "number" || typeof loc.lng !== "number") return;
      const marker = L.marker([loc.lat, loc.lng]).addTo(layerGroupRef.current);
      marker.bindPopup(
        `<strong>${loc.workLocation}</strong><br/><span style="font-size:11px;color:#64748b">${loc.Status}</span>`
      );
      if (focusedLocation?.id === loc.id) {
        marker.openPopup();
      }
    });

    if (focusedLocation) {
      mapRef.current.setView([focusedLocation.lat, focusedLocation.lng], 12, {
        animate: true,
      });
    }
  }, [locations, focusedLocation]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            <AiOutlineEnvironment className="text-sm" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xs font-semibold text-slate-900 sm:text-sm">
              Locations Map
            </h3>
            <p className="text-[11px] text-slate-400">
              {focusedLocation
                ? `Showing ${focusedLocation.workLocation}`
                : "Click any location row to focus on the map"}
            </p>
          </div>
        </div>
        {focusedLocation && (
          <span
            className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            {formatCoords(focusedLocation.lat, focusedLocation.lng)}
          </span>
        )}
      </div>

      <div className="relative isolate h-56 w-full bg-slate-100">
        {mapError ? (
          <iframe
            title="Work Locations Map"
            className="h-full w-full border-0"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${
              activeCenter[1] - 0.08
            }%2C${activeCenter[0] - 0.08}%2C${activeCenter[1] + 0.08}%2C${
              activeCenter[0] + 0.08
            }&layer=mapnik&marker=${activeCenter[0]}%2C${activeCenter[1]}`}
          />
        ) : (
          <div ref={containerRef} className="h-full w-full z-0" />
        )}
      </div>
    </div>
  );
};

const WorkLocations = ({ isModalOpen, setIsModalOpen, logActivity }) => {
  const [locationDetails, setLocationDetails] = useState([
    {
      id: "1",
      workLocation: "Hyderabad, Telangana, India",
      Status: "Active",
      Action: "Make Inactive",
      city: "Hyderabad",
      state: "Telangana",
      lat: DEFAULT_COORDS.lat,
      lng: DEFAULT_COORDS.lng,
    },
  ]);
  const [focusedLocationId, setFocusedLocationId] = useState("1");

  // Add modal state
  const [selectedState, setSelectedState] = useState("");
  const [city, setCity] = useState("");
  const [addCoords, setAddCoords] = useState(DEFAULT_COORDS);

  // Toast & modals
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editLocation, setEditLocation] = useState(null);
  const toastTimerRef = useRef(null);

  const triggerToast = (message) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setShowSuccessMessage(false);
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (showConfirmModal) {
        setShowConfirmModal(false);
        setSelectedLocationId(null);
      } else if (isEditing) {
        setIsEditing(false);
        setEditLocation(null);
      } else if (isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, isEditing, showConfirmModal, setIsModalOpen]);

  const handleStateChange = (e) => setSelectedState(e.target.value);
  const handleCityChange = (e) => setCity(e.target.value);

  const handleCloseAddModal = () => {
    setSelectedState("");
    setCity("");
    setAddCoords(DEFAULT_COORDS);
    setIsModalOpen(false);
  };

  const handleLocationSubmit = (e) => {
    e?.preventDefault();
    const trimmedCity = city.trim();
    if (!trimmedCity && !selectedState) return;

    const newLocation = {
      id: Date.now().toString(),
      workLocation: [trimmedCity, selectedState, "India"]
        .filter(Boolean)
        .join(", "),
      Status: "Active",
      Action: "Make Inactive",
      city: trimmedCity,
      state: selectedState,
      lat: addCoords.lat,
      lng: addCoords.lng,
    };

    setLocationDetails((prev) => [...prev, newLocation]);
    setFocusedLocationId(newLocation.id);
    setSelectedState("");
    setCity("");
    setAddCoords(DEFAULT_COORDS);
    setIsModalOpen(false);
    triggerToast("Successfully added location");

    if (typeof logActivity === "function") {
      logActivity(`Added new work location: ${newLocation.workLocation}`);
    }
  };

  const toggleStatus = (id) => {
    setSelectedLocationId(id);
    setShowConfirmModal(true);
  };

  const handleConfirmAction = () => {
    const location = locationDetails.find(
      (loc) => loc.id === selectedLocationId
    );
    if (!location) return;

    const nextStatus = location.Status === "Active" ? "Inactive" : "Active";

    setLocationDetails((prevDetails) =>
      prevDetails.map((loc) =>
        loc.id === selectedLocationId
          ? {
              ...loc,
              Status: nextStatus,
              Action:
                nextStatus === "Active" ? "Make Inactive" : "Make Active",
            }
          : loc
      )
    );

    const message =
      nextStatus === "Inactive"
        ? "Work location inactivated"
        : "Work location activated";

    setShowConfirmModal(false);
    setSelectedLocationId(null);
    triggerToast(message);

    if (typeof logActivity === "function") {
      logActivity(`${message}: ${location.workLocation}`);
    }
  };

  const handleCancelAction = () => {
    setShowConfirmModal(false);
    setSelectedLocationId(null);
  };

  const startEditing = (id) => {
    const locationToEdit = locationDetails.find((loc) => loc.id === id);
    if (!locationToEdit) return;
    setEditLocation({
      ...locationToEdit,
      lat: locationToEdit.lat ?? DEFAULT_COORDS.lat,
      lng: locationToEdit.lng ?? DEFAULT_COORDS.lng,
    });
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    setEditLocation((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSaveEdit = (e) => {
    e?.preventDefault();
    if (!editLocation) return;

    const trimmedCity = editLocation.city?.trim() ?? "";
    const stateVal = editLocation.state ?? "";
    if (!trimmedCity && !stateVal) return;

    const updatedWorkLocation = [trimmedCity, stateVal, "India"]
      .filter(Boolean)
      .join(", ");

    setLocationDetails((prevDetails) =>
      prevDetails.map((location) =>
        location.id === editLocation.id
          ? {
              ...editLocation,
              city: trimmedCity,
              workLocation: updatedWorkLocation,
            }
          : location
      )
    );
    setFocusedLocationId(editLocation.id);

    if (typeof logActivity === "function") {
      logActivity(`Updated work location: ${updatedWorkLocation}`);
    }

    triggerToast("Location updated successfully");
    setIsEditing(false);
    setEditLocation(null);
  };

  const handleDelete = (id) => {
    const target = locationDetails.find((loc) => loc.id === id);
    setLocationDetails((prevDetails) => {
      const remaining = prevDetails.filter((location) => location.id !== id);
      if (focusedLocationId === id) {
        setFocusedLocationId(remaining[0]?.id ?? null);
      }
      return remaining;
    });

    if (typeof logActivity === "function") {
      logActivity(
        `Deleted work location: ${target?.workLocation ?? `ID ${id}`}`
      );
    }

    triggerToast("Location deleted successfully");
  };

  const totalLocationRecords = locationDetails.length;
  const activeCount = locationDetails.filter(
    (loc) => loc.Status === "Active"
  ).length;
  const selectedLocationDetail = locationDetails.find(
    (loc) => loc.id === selectedLocationId
  );
  const focusedLocation =
    locationDetails.find((loc) => loc.id === focusedLocationId) ??
    locationDetails[0] ??
    null;

  return (
    <div className="space-y-4">
      {/* Interactive Overview Map */}
      {locationDetails.length > 0 && (
        <LocationsOverviewMap
          locations={locationDetails}
          focusedLocation={focusedLocation}
        />
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        {locationDetails.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <span
              className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <AiOutlineEnvironment className="text-2xl" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-slate-800">
              No work locations found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Add an office or branch location and pin it on the map.
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
              style={{
                background: T.gradient,
                boxShadow: `0 6px 16px -8px ${T.primaryRing}`,
              }}
            >
              <AiOutlinePlus className="text-sm" aria-hidden="true" />
              Add Location
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
              <thead className="bg-slate-50/80">
                <tr>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Work Location
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Toggle Status
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {locationDetails.map((location) => {
                  const isActive = location.Status === "Active";
                  const isFocused = focusedLocation?.id === location.id;
                  return (
                    <tr
                      key={location.id}
                      onClick={() => setFocusedLocationId(location.id)}
                      className={`cursor-pointer transition-colors hover:bg-slate-50/70 ${
                        isFocused ? "bg-slate-50/80" : ""
                      }`}
                    >
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: T.primarySoft,
                              color: T.primary,
                            }}
                          >
                            <AiOutlineEnvironment
                              className="text-base"
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <span className="block font-medium text-slate-900">
                              {location.workLocation}
                            </span>
                            <span className="block font-mono text-[11px] text-slate-400">
                              {formatCoords(location.lat, location.lng)}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-center">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActive ? "bg-emerald-500" : "bg-rose-500"
                            }`}
                          />
                          {location.Status}
                        </span>
                      </td>

                      <td
                        className="whitespace-nowrap px-4 py-3.5 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => toggleStatus(location.id)}
                          className="rounded-lg px-2.5 py-1 text-xs font-semibold transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          style={{
                            backgroundColor: T.primarySoft,
                            color: T.primary,
                          }}
                        >
                          {location.Action}
                        </button>
                      </td>

                      <td
                        className="whitespace-nowrap px-4 py-3.5 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => startEditing(location.id)}
                            aria-label={`Edit ${location.workLocation}`}
                            title="Edit location"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          >
                            <AiOutlineEdit
                              className="text-base"
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(location.id)}
                            aria-label={`Delete ${location.workLocation}`}
                            title="Delete location"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
                          >
                            <AiOutlineDelete
                              className="text-base"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
        <span>
          Total Records:{" "}
          <strong className="font-semibold text-slate-800">
            {totalLocationRecords}
          </strong>
        </span>
        {totalLocationRecords > 0 && (
          <span
            className="rounded-full px-2.5 py-0.5 font-semibold"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            {activeCount} Active
          </span>
        )}
      </div>

      {/* Add New Location Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-location-title"
          onClick={handleCloseAddModal}
        >
          <form
            onSubmit={handleLocationSubmit}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <AiOutlineEnvironment
                    className="text-lg"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2
                    id="add-location-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Add New Location
                  </h2>
                  <p className="text-xs text-slate-500">
                    Search or drop a pin on the map to set your work location.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseAddModal}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <AiOutlineClose className="text-base" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <LocationMapPicker
                lat={addCoords.lat}
                lng={addCoords.lng}
                onSelectCoords={(lat, lng) => setAddCoords({ lat, lng })}
                onAddressResolved={({ city: c, state: s }) => {
                  if (c) setCity(c);
                  if (s) setSelectedState(s);
                }}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="add-location-state"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    State
                  </label>
                  <select
                    id="add-location-state"
                    value={selectedState}
                    onChange={handleStateChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  >
                    <option value="">Select State</option>
                    {statesInIndia.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="add-location-city"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    City
                  </label>
                  <input
                    id="add-location-city"
                    type="text"
                    value={city}
                    onChange={handleCityChange}
                    placeholder="e.g. Bengaluru"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCloseAddModal}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!selectedState && !city.trim()}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                Add Location
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Location Modal */}
      {isEditing && editLocation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-location-title"
          onClick={() => {
            setIsEditing(false);
            setEditLocation(null);
          }}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <AiOutlineEdit className="text-lg" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="edit-location-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Edit Location
                  </h2>
                  <p className="text-xs text-slate-500">
                    Adjust the map pin, state, or city for this work location.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setEditLocation(null);
                }}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <AiOutlineClose className="text-base" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <LocationMapPicker
                lat={editLocation.lat}
                lng={editLocation.lng}
                onSelectCoords={(lat, lng) =>
                  setEditLocation((prev) => ({ ...prev, lat, lng }))
                }
                onAddressResolved={({ city: c, state: s }) =>
                  setEditLocation((prev) => ({
                    ...prev,
                    city: c || prev.city,
                    state: s || prev.state,
                  }))
                }
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-location-state"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    State
                  </label>
                  <select
                    id="edit-location-state"
                    name="state"
                    value={editLocation.state}
                    onChange={handleEditChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  >
                    <option value="">Select State</option>
                    {statesInIndia.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="edit-location-city"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    City
                  </label>
                  <input
                    id="edit-location-city"
                    type="text"
                    name="city"
                    value={editLocation.city}
                    onChange={handleEditChange}
                    placeholder="e.g. Hyderabad"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setEditLocation(null);
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!editLocation.state && !editLocation.city?.trim()}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && selectedLocationDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-location-title"
          onClick={handleCancelAction}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100"
          >
            <div className="flex items-start gap-3.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: T.primarySoft, color: T.primary }}
              >
                <AiOutlineEnvironment className="text-lg" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  id="confirm-location-title"
                  className="text-base font-bold text-slate-900"
                >
                  Update Work Location Status
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Are you sure you want to make{" "}
                  <span className="font-semibold text-slate-800">
                    {selectedLocationDetail.workLocation}
                  </span>{" "}
                  {selectedLocationDetail.Status === "Active"
                    ? "Inactive"
                    : "Active"}
                  ?
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCancelAction}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                style={{
                  background: T.gradient,
                  boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
                }}
              >
                {selectedLocationDetail.Status === "Active"
                  ? "Inactivate"
                  : "Activate"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: T.primarySoft, color: T.primary }}
          >
            <IoMdCheckmarkCircleOutline
              className="text-xl"
              aria-hidden="true"
            />
          </span>
          <p className="text-sm font-medium text-slate-800">{successMessage}</p>
          <button
            type="button"
            onClick={() => setShowSuccessMessage(false)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <AiOutlineClose className="text-sm" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default WorkLocations;