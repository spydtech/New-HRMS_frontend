// import React, { useState } from "react";
// import { FiPlusCircle } from "react-icons/fi";
// import { FaPen } from "react-icons/fa";

// function User() {
//   const [activeSection, setActiveSection] = useState("users");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [invites, setInvites] = useState([]);
//   const [formData, setFormData] = useState({
//     employee: "",
//     email: "",
//     role: "",
//   });
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [editingRole, setEditingRole] = useState(null);
//   const [newRole, setNewRole] = useState("");
//   const [users, setUsers] = useState([
//     {
//       name: "Ratnapriya",
//       email: "alice@example.com",
//       role: "Developer",
//       joined: "2023-01-15",
//       employee: "E123",
//       status: "Active",
//     },
//     {
//       name: "Ashwini",
//       email: "bob@example.com",
//       role: "Designer",
//       joined: "2022-11-23",
//       employee: "E456",
//       status: "Inactive",
//     },
//     {
//       name: "Raghavendra",
//       email: "charlie@example.com",
//       role: "Project Manager",
//       joined: "2023-03-10",
//       employee: "E789",
//       status: "Active",
//     },
//     {
//       name: "Premchand",
//       email: "david@example.com",
//       role: "QA Engineer",
//       joined: "2023-02-25",
//       employee: "E012",
//       status: "Active",
//     },
//     {
//       name: "NikilRaj",
//       email: "eva@example.com",
//       role: "Business Analyst",
//       joined: "2022-09-30",
//       employee: "E345",
//       status: "Inactive",
//     },
//   ]);

//   const handleSectionChange = (section) => {
//     setActiveSection(section);
//   };

//   const toggleModal = () => {
//     setIsModalOpen(!isModalOpen);
//   };

//   const handleEditClick = (user) => {
//     setEditingRole(user);
//     setNewRole(user.role);
//   };

//   const handleRoleChange = (e) => {
//     setNewRole(e.target.value);
//   };

//   const saveRoleChange = () => {
//     setUsers((prevUsers) =>
//       prevUsers.map((user) =>
//         user.email === editingRole.email ? { ...user, role: newRole } : user
//       )
//     );
//     setEditingRole(null);
//   };

//   const handleInputChange = (e) => {
//     const { id, value } = e.target;
//     setFormData((prevState) => ({
//       ...prevState,
//       [id]: value,
//     }));
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     setInvites((prevInvites) => [
//       ...prevInvites,
//       {
//         email: formData.email,
//         role: formData.role,
//         employee: formData.employee,
//         sentBy: "Admin",
//         sentOn: new Date().toLocaleDateString(),
//         status: "Pending",
//         action: "Send Invite",
//       },
//     ]);
//     setFormData({
//       employee: "",
//       email: "",
//       role: "",
//     });
//     toggleModal();
//   };

//   const filteredUsers =
//     statusFilter === "all"
//       ? users
//       : users.filter((user) => user.status === statusFilter);

//   return (
//     <div className="p-4 mt-4 min-h-screen">
//       <div className="  flex flex-col md:flex-row justify-between">
//         <div>
//           <span className=" text-[#E65F2B] text-sm lg:text-lg font-medium">
//             Admin / Users
//           </span>
//         </div>
//       </div>
//       <div className="flex flex-col md:flex-row mb-5 pt-4 text-lg">
//         <h1
//           className={`font-bold mb-2 md:mb-0 md:mr-[40px] cursor-pointer px-4 py-2 rounded ${
//             activeSection === "users"
//               ? " bg-[#E65F2B]  text-white text-lg"
//               : "text-[#E65F2B]"
//           }`}
//           onClick={() => handleSectionChange("users")}
//         >
//           Users
//         </h1>
//         <h1
//           className={`font-bold cursor-pointer px-4 py-2 rounded ${
//             activeSection === "invites"
//               ? " bg-[#E65F2B] text-white text-lg"
//               : "text-[#E65F2B]"
//           }`}
//           onClick={() => handleSectionChange("invites")}
//         >
//           Invites
//         </h1>
//       </div>

//       {activeSection === "users" && (
//         <div id="table-users">
//           <div className="flex mb-4">
//             <select
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//               className="border-[#FF9900] text-[#FF9900] border-2 focus:border-[#FF9900] focus:ring-0 rounded-md p-2"
//             >
//               <option value="all">All Status</option>
//               <option value="Active">Active</option>
//               <option value="Inactive">Inactive</option>
//             </select>
//           </div>
//           <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//             <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//               <thead className="bg-[#E65F2B] font-normal  text-lg text-white sticky top-0 ">
//                 <tr>
//                   <th className="py-3 px-4  text-center border-r  border-white border-opacity-60">
//                     User Name
//                   </th>
//                   <th className="py-3 px-4  text-center border-r  border-white border-opacity-60">
//                     Email Address
//                   </th>
//                   <th className="py-3 px-4  text-center border-r  border-white border-opacity-60">
//                     User Type (Role)
//                   </th>
//                   <th className="py-3 px-4  text-center border-r  border-white border-opacity-60">
//                     User Since
//                   </th>
//                   <th className="py-3 px-4  text-center border-r  border-white border-opacity-60">
//                     Employee
//                   </th>
//                   <th className="py-3 px-4  text-center ">Login</th>
//                   <th className="py-3 px-4  text-center border-r  border-white border-opacity-60">
//                     Status
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredUsers.map((user, index) => (
//                   <tr key={index}>
//                     <td className="py-3 px-4  text-center text-[#E65F2B] border-r border-gray-300">
//                       {user.name}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B] border-r border-gray-300">
//                       {user.email}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B] border-r border-gray-300">
//                       {user.role}
//                       <button
//                         onClick={() => handleEditClick(user)}
//                         className="ml-2 text-[#E65F2B]"
//                       >
//                         <FaPen />
//                       </button>
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B] border-r border-gray-300">
//                       {user.joined}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B] border-r border-gray-300">
//                       {user.employee}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       N/A
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B] border-r border-gray-300">
//                       {user.status}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {editingRole && (
//             <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4 sm:p-6">
//               <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-lg">
//                 <h2 className="text-lg mt-4 text-[#E65F2B] font-semibold mb-4">
//                   Edit Role for {editingRole.name}
//                 </h2>
//                 <label className="block mb-2">
//                   <span className="text-[#E65F2B] font-semibold">New Role</span>
//                   <select
//                     value={newRole}
//                     onChange={handleRoleChange}
//                     className="block w-full p-2 border-[#FF9900] text-[#FF9900] border-2 focus:border-[#FF9900] focus:ring-0 rounded-md"
//                   >
//                     <option value="Developer">Developer</option>
//                     <option value="Designer">Designer</option>
//                     <option value="Project Manager">Project Manager</option>
//                     <option value="QA Engineer">QA Engineer</option>
//                     <option value="Business Analyst">Business Analyst</option>
//                   </select>
//                 </label>
//                 <div className="flex justify-end mt-4">
//                   <button
//                     onClick={() => setEditingRole(null)}
//                     className="px-4 py-2 text-white bg-gray-500 rounded-md transition"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={saveRoleChange}
//                     className="ml-4 px-4 py-2 text-white bg-[#E65F2B] rounded-md  transition"
//                   >
//                     Save
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {activeSection === "invites" && (
//         <>
//           <div className="flex justify-end mb-4">
//             <button
//               className="flex items-center px-4 py-2 bg-[#E65F2B]   text-white rounded-md hover:bg-[#FF9900] transition"
//               onClick={toggleModal}
//             >
//               <FiPlusCircle className="mr-2" />
//               Add Invite
//             </button>
//           </div>
//           <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//             <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//               <thead className="bg-[#E65F2B] text-white">
//                 <tr>
//                   <th className="py-3  bg-[#E65F2B]  border-r border-white  px-4  text-center">
//                     Email Address
//                   </th>
//                   <th className="py-3 bg-[#E65F2B]  border-r border-white  px-4  text-center">
//                     Role
//                   </th>
//                   <th className="py-3 px-4  border-r border-white bg-[#E65F2B]   text-center">
//                     Employee
//                   </th>
//                   <th className="py-3 px-4  border-r border-white bg-[#E65F2B]  text-center">
//                     Sent By
//                   </th>
//                   <th className="py-3 px-4  border-r border-white bg-[#E65F2B]    text-center">
//                     Sent On
//                   </th>
//                   <th className="py-3 px-4  border-r border-white bg-[#E65F2B]  text-center">
//                     Status
//                   </th>
//                   <th className="py-3 px-4  border-r border-white bg-[#E65F2B]  text-center">
//                     Action
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {invites.map((invite, index) => (
//                   <tr key={index}>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       {invite.email}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       {invite.role}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       {invite.employee}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       {invite.sentBy}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       {invite.sentOn}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       {invite.status}
//                     </td>
//                     <td className="py-3 px-4  text-center text-[#E65F2B]">
//                       {invite.action}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {isModalOpen && (
//               <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4 sm:p-6">
//                 <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-lg">
//                   <h2 className="text-lg text-[#E65F2B] font-semibold mb-4">
//                     Add New Invite
//                   </h2>
//                   <form onSubmit={handleFormSubmit}>
//                     <label className="block mb-2">
//                       <span className="text-[#E65F2B] font-semibold">
//                         Employee
//                       </span>
//                       <input
//                         id="employee"
//                         value={formData.employee}
//                         onChange={handleInputChange}
//                         className="block w-full p-2 border-[#FF9900] text-[#FF9900] border-2 focus:border-[#FF9900] focus:ring-0 rounded-md"
//                       />
//                     </label>
//                     <label className="block mb-2">
//                       <span className="text-[#E65F2B] font-semibold">
//                         Email
//                       </span>
//                       <input
//                         id="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         className="block w-full p-2 border-[#FF9900] text-[#FF9900] border-2 focus:border-[#FF9900] focus:ring-0 rounded-md"
//                       />
//                     </label>
//                     <label className="block mb-4">
//                       <span className="text-[#E65F2B] font-semibold">Role</span>
//                       <select
//                         id="role"
//                         value={formData.role}
//                         onChange={handleInputChange}
//                         className="block w-full p-2 border-[#FF9900] text-[#FF9900] border-2 focus:border-[#FF9900] focus:ring-0 rounded-md"
//                       >
//                         <option value="Developer">Developer</option>
//                         <option value="Designer">Designer</option>
//                         <option value="Project Manager">Project Manager</option>
//                         <option value="QA Engineer">QA Engineer</option>
//                         <option value="Business Analyst">
//                           Business Analyst
//                         </option>
//                       </select>
//                     </label>
//                     <div className="flex justify-end">
//                       <button
//                         type="button"
//                         onClick={toggleModal}
//                         className="px-4 py-2 text-white bg-gray-500 rounded-md  transition"
//                       >
//                         Cancel
//                       </button>
//                       <button
//                         type="submit"
//                         className="ml-4 px-4 py-2 text-white bg-[#E65F2B] rounded-md  transition"
//                       >
//                         Send Invite
//                       </button>
//                     </div>
//                   </form>
//                 </div>
//               </div>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default User;






// src/admin/options/users/User.jsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  FiPlusCircle,
  FiX,
  FiMail,
  FiUserPlus,
  FiCheck,
  FiRefreshCw,
} from "react-icons/fi";
import { FaPen } from "react-icons/fa";
import { MdOutlinePeopleAlt } from "react-icons/md";
import { BsListUl, BsGrid3X3Gap } from "react-icons/bs";

import { employeesAPI, usersAPI } from "../../../services/api"; // ← adjust path if needed

const ROLE_OPTIONS = [
  "Developer",
  "Designer",
  "Project Manager",
  "QA Engineer",
  "Business Analyst",
];

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  primaryRing: "var(--primary-ring, rgba(230,95,43,0.5))",
  gradient:
    "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
};

/* ---------- Small shared bits ---------- */

const StatusPill = ({ status }) => {
  const isActive = status === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        isActive
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />
      {status}
    </span>
  );
};

const PendingPill = () => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
    Pending
  </span>
);

const UserAvatar = ({ name, size = "md" }) => {
  const initials =
    name
      ?.split(" ")
      .filter(Boolean)
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() ?? "?";
  const sz = size === "lg" ? "h-12 w-12 text-sm" : "h-8 w-8 text-[11px]";
  return (
    <span
      className={`flex ${sz} shrink-0 items-center justify-center rounded-full font-bold uppercase tracking-wider text-white`}
      style={{ background: T.gradient }}
    >
      {initials}
    </span>
  );
};

const ViewToggle = ({ view, onChange }) => {
  const options = [
    { key: "list", label: "List", Icon: BsListUl },
    { key: "grid", label: "Grid", Icon: BsGrid3X3Gap },
  ];
  return (
    <div
      role="group"
      aria-label="View mode"
      className="inline-flex rounded-full bg-slate-100/80 p-1 ring-1 ring-slate-200/60"
    >
      {options.map(({ key, label, Icon }) => {
        const isActive = view === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={isActive}
            title={`${label} view`}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
              isActive
                ? "bg-white text-slate-900 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_-2px_rgba(0,0,0,0.08)]"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Icon className="text-sm" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
};

const Modal = ({ children, onClose, labelledBy }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
    role="dialog"
    aria-modal="true"
    aria-labelledby={labelledBy}
    onMouseDown={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}
  >
    {children}
  </div>
);

/* ---------- List + Grid for Users ---------- */

const UsersListView = ({ users, onEdit }) => (
  <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/60">
            {["User", "Email", "Role", "User Since", "Employee", "Login"].map(
              (h) => (
                <th
                  key={h}
                  className="whitespace-nowrap px-4 py-3 text-left text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500"
                >
                  {h}
                </th>
              )
            )}
            <th className="whitespace-nowrap px-4 py-3 text-center text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map((user, index) => (
            <tr
              key={`${user.email}-${index}`}
              className="transition-colors hover:bg-slate-50/60"
            >
              <td className="whitespace-nowrap px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <UserAvatar name={user.name} />
                  <span className="text-[13px] font-semibold text-slate-900">
                    {user.name}
                  </span>
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-600">
                {user.email}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] text-slate-700">
                    {user.role}
                  </span>
                  <button
                    type="button"
                    onClick={() => onEdit(user)}
                    aria-label={`Edit role for ${user.name}`}
                    title="Edit role"
                    className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                  >
                    <FaPen className="text-[10px]" />
                  </button>
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-600">
                {user.joined}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-600">
                {user.employee}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[12px] text-slate-400">
                N/A
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-center">
                <StatusPill status={user.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const UsersGridView = ({ users, onEdit }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {users.map((user, index) => (
      <div
        key={`${user.email}-${index}`}
        className="group flex flex-col rounded-2xl bg-white p-4 ring-1 ring-slate-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.18)]"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <UserAvatar name={user.name} size="lg" />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-bold text-slate-900">
                {user.name}
              </p>
              <p className="truncate text-[12px] text-slate-500">
                {user.email}
              </p>
            </div>
          </div>
          <StatusPill status={user.status} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-[12px]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Role
            </p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="truncate font-medium text-slate-700">
                {user.role}
              </span>
              <button
                type="button"
                onClick={() => onEdit(user)}
                aria-label={`Edit role for ${user.name}`}
                title="Edit role"
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
              >
                <FaPen className="text-[9px]" />
              </button>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Employee
            </p>
            <p className="mt-0.5 font-medium text-slate-700">
              {user.employee}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              User since
            </p>
            <p className="mt-0.5 font-medium text-slate-700">
              {user.joined}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Login
            </p>
            <p className="mt-0.5 font-medium text-slate-400">N/A</p>
          </div>
        </div>
      </div>
    ))}
  </div>
);

/* ---------- List + Grid for Invites ---------- */

const InvitesListView = ({ invites }) => (
  <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/60">
            {[
              "Email",
              "Role",
              "Employee",
              "Sent By",
              "Sent On",
              "Action",
            ].map((h) => (
              <th
                key={h}
                className="whitespace-nowrap px-4 py-3 text-left text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500"
              >
                {h}
              </th>
            ))}
            <th className="whitespace-nowrap px-4 py-3 text-center text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {invites.map((invite, index) => (
            <tr
              key={index}
              className="transition-colors hover:bg-slate-50/60"
            >
              <td className="whitespace-nowrap px-4 py-3 text-[13px] font-medium text-slate-900">
                {invite.email}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-600">
                {invite.role}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-600">
                {invite.employee}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-600">
                {invite.sentBy}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-[13px] text-slate-600">
                {invite.sentOn}
              </td>
              <td
                className="whitespace-nowrap px-4 py-3 text-[13px] font-medium"
                style={{ color: T.primary }}
              >
                {invite.action}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-center">
                <PendingPill />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const InvitesGridView = ({ invites }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {invites.map((invite, index) => (
      <div
        key={index}
        className="flex flex-col rounded-2xl bg-white p-4 ring-1 ring-slate-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.18)]"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: T.primarySoft, color: T.primary }}
            >
              <FiMail className="text-lg" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-bold text-slate-900">
                {invite.email}
              </p>
              <p className="truncate text-[12px] text-slate-500">
                {invite.employee}
              </p>
            </div>
          </div>
          <PendingPill />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-[12px]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Role
            </p>
            <p className="mt-0.5 font-medium text-slate-700">{invite.role}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Sent by
            </p>
            <p className="mt-0.5 font-medium text-slate-700">
              {invite.sentBy}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Sent on
            </p>
            <p className="mt-0.5 font-medium text-slate-700">
              {invite.sentOn}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Action
            </p>
            <p
              className="mt-0.5 font-semibold"
              style={{ color: T.primary }}
            >
              {invite.action}
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>
);

/* ---------- Helpers: map backend → UI shape ---------- */

const unwrapList = (res) => {
  // Handles: [ ... ], { data: [...] }, { data: { data: [...] } }, { items: [...] }
  const d = res?.data;
  if (Array.isArray(d)) return d;
  if (Array.isArray(d?.data)) return d.data;
  if (Array.isArray(d?.items)) return d.items;
  if (Array.isArray(d?.results)) return d.results;
  if (Array.isArray(res)) return res;
  return [];
};

const toTitleCase = (s) =>
  String(s || "")
    .replace(/[_-]+/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const formatDate = (val) => {
  if (!val) return "—";
  try {
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return String(val);
    return d.toISOString().slice(0, 10);
  } catch {
    return String(val);
  }
};

const mapEmployeeToUser = (e) => {
  const name =
    e.name ||
    e.full_name ||
    e.fullName ||
    [e.first_name, e.last_name].filter(Boolean).join(" ") ||
    e.email ||
    "Unnamed";

  const roleRaw =
    e.role ||
    e.designation ||
    e.job_title ||
    e.jobTitle ||
    e.position ||
    "Employee";

  const isActive =
    e.is_active !== undefined
      ? Boolean(e.is_active)
      : e.status
      ? String(e.status).toLowerCase() === "active"
      : true;

  return {
    id: e.id ?? e._id ?? e.user_id ?? e.email,
    name,
    email: e.email || e.work_email || "—",
    role: toTitleCase(roleRaw),
    joined: formatDate(
      e.joined ||
        e.joined_at ||
        e.date_of_joining ||
        e.dateOfJoining ||
        e.created_at
    ),
    employee:
      e.employee_id ||
      e.employeeId ||
      e.employee_code ||
      e.emp_id ||
      `EMP${e.id ?? ""}`,
    status: isActive ? "Active" : "Inactive",
    raw: e, // keep original in case you need it later
  };
};

/* ---------- Main ---------- */

function User() {
  const [activeSection, setActiveSection] = useState("users");
  const [view, setView] = useState("list");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [invites, setInvites] = useState([]);
  const [formData, setFormData] = useState({
    employee: "",
    email: "",
    role: "",
  });
  const [statusFilter, setStatusFilter] = useState("all");
  const [editingRole, setEditingRole] = useState(null);
  const [newRole, setNewRole] = useState("");
  const [toast, setToast] = useState(null);

  // ── backend data ──
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2200);
  }, []);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // 1st attempt: /employee/getAllEmployee  (your primary endpoint)
      let data = [];
      try {
        const res = await employeesAPI.getAll();
        data = unwrapList(res);
      } catch (err1) {
        // fallback: /auth/all-users (works if employee endpoint is broken)
        if (err1?.response?.status === 404 || err1?.response?.status === 405) {
          const res = await usersAPI.list();
          data = unwrapList(res);
        } else {
          throw err1;
        }
      }

      const mapped = data.map(mapEmployeeToUser);
      setUsers(mapped);
    } catch (err) {
      console.error("Failed to load employees:", err);
      setError(
        err?.response?.data?.detail ||
          err?.message ||
          "Could not load employees"
      );
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (isModalOpen) setIsModalOpen(false);
      if (editingRole) setEditingRole(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen, editingRole]);

  const handleSectionChange = (section) => setActiveSection(section);
  const toggleModal = () => setIsModalOpen((v) => !v);

  const handleEditClick = (user) => {
    setEditingRole(user);
    setNewRole(user.role);
  };

  const saveRoleChange = () => {
    if (!editingRole) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.email === editingRole.email ? { ...u, role: newRole } : u
      )
    );
    showToast(`Role updated to ${newRole}`);
    setEditingRole(null);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.employee.trim() || !formData.email.trim() || !formData.role) {
      showToast("Please fill all fields", "error");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      showToast("Please enter a valid email", "error");
      return;
    }
    setInvites((prev) => [
      ...prev,
      {
        email: formData.email.trim(),
        role: formData.role,
        employee: formData.employee.trim(),
        sentBy: "Admin",
        sentOn: new Date().toLocaleDateString(),
        status: "Pending",
        action: "Send Invite",
      },
    ]);
    setFormData({ employee: "", email: "", role: "" });
    setIsModalOpen(false);
    showToast("Invite sent successfully");
  };

  const filteredUsers = useMemo(() => {
    if (statusFilter === "all") return users;
    return users.filter((u) => u.status === statusFilter);
  }, [users, statusFilter]);

  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Admin · Users
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            Users & Invites
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage team members and pending invitations.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchEmployees}
          disabled={loading}
          className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          title="Refresh employees"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Toggle + actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="User sections"
          className="inline-flex rounded-full bg-slate-100/80 p-1 ring-1 ring-slate-200/60"
        >
          {[
            { key: "users", label: "Users" },
            { key: "invites", label: "Invites" },
          ].map(({ key, label }) => {
            const isActive = activeSection === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSectionChange(key)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                  isActive
                    ? "bg-white text-slate-900 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_-2px_rgba(0,0,0,0.08)]"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {label}
                {key === "invites" && invites.length > 0 && (
                  <span
                    className="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                    style={{
                      backgroundColor: isActive
                        ? T.primarySoft
                        : "rgba(0,0,0,0.05)",
                      color: isActive ? T.primary : "#64748b",
                    }}
                  >
                    {invites.length}
                  </span>
                )}
                {key === "users" && users.length > 0 && (
                  <span
                    className="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                    style={{
                      backgroundColor: isActive
                        ? T.primarySoft
                        : "rgba(0,0,0,0.05)",
                      color: isActive ? T.primary : "#64748b",
                    }}
                  >
                    {users.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ViewToggle view={view} onChange={setView} />

          {activeSection === "users" && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 pr-8 text-[13px] font-medium text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          )}

          {activeSection === "invites" && (
            <button
              type="button"
              onClick={toggleModal}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold text-white transition hover:brightness-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-ring)]"
              style={{
                background: T.gradient,
                boxShadow: `0 8px 20px -10px ${T.primaryRing}`,
              }}
            >
              <FiPlusCircle />
              Add Invite
            </button>
          )}
        </div>
      </div>

      {/* Users */}
      {activeSection === "users" && (
        <>
          {loading ? (
            <div className="rounded-2xl bg-white ring-1 ring-slate-200/70">
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <FiRefreshCw className="mb-3 animate-spin text-2xl text-slate-400" />
                <p className="text-sm font-semibold text-slate-800">
                  Loading employees…
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-white ring-1 ring-rose-200">
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                  <FiX className="text-2xl" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  Could not load employees
                </p>
                <p className="mt-1 max-w-md text-xs text-slate-500">{error}</p>
                <button
                  type="button"
                  onClick={fetchEmployees}
                  className="mt-4 flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold text-white transition hover:brightness-110"
                  style={{ background: T.gradient }}
                >
                  <FiRefreshCw /> Try again
                </button>
              </div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="rounded-2xl bg-white ring-1 ring-slate-200/70">
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div
                  className="mb-3 flex h-14 w-14 items-center justify-center rounded-full"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <MdOutlinePeopleAlt
                    className="text-2xl"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  {users.length === 0
                    ? "No employees yet"
                    : "No users match this filter"}
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  {users.length === 0
                    ? "Employees you add will appear here."
                    : "Try changing the status filter to see more results."}
                </p>
              </div>
            </div>
          ) : view === "list" ? (
            <UsersListView users={filteredUsers} onEdit={handleEditClick} />
          ) : (
            <UsersGridView users={filteredUsers} onEdit={handleEditClick} />
          )}
        </>
      )}

      {/* Invites */}
      {activeSection === "invites" && (
        <>
          {invites.length === 0 ? (
            <div className="rounded-2xl bg-white ring-1 ring-slate-200/70">
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div
                  className="mb-3 flex h-14 w-14 items-center justify-center rounded-full"
                  style={{ backgroundColor: T.primarySoft, color: T.primary }}
                >
                  <FiMail className="text-2xl" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  No invites sent yet
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Send your first invite to bring someone onto the team.
                </p>
                <button
                  type="button"
                  onClick={toggleModal}
                  className="mt-4 flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold text-white transition hover:brightness-110"
                  style={{ background: T.gradient }}
                >
                  <FiUserPlus />
                  Send first invite
                </button>
              </div>
            </div>
          ) : view === "list" ? (
            <InvitesListView invites={invites} />
          ) : (
            <InvitesGridView invites={invites} />
          )}
        </>
      )}

      {/* Edit role modal */}
      {editingRole && (
        <Modal
          onClose={() => setEditingRole(null)}
          labelledBy="edit-role-title"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2
                  id="edit-role-title"
                  className="text-base font-bold text-slate-900"
                >
                  Edit role
                </h2>
                <p className="text-xs text-slate-500">
                  Update the role for {editingRole.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingRole(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="p-5">
              <label
                className="mb-1.5 block text-xs font-semibold text-slate-600"
                htmlFor="edit-role-select"
              >
                New role
              </label>
              <select
                id="edit-role-select"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setEditingRole(null)}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveRoleChange}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                style={{ background: T.gradient }}
              >
                Save changes
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add invite modal */}
      {isModalOpen && (
        <Modal
          onClose={() => setIsModalOpen(false)}
          labelledBy="add-invite-title"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2
                  id="add-invite-title"
                  className="text-base font-bold text-slate-900"
                >
                  New invite
                </h2>
                <p className="text-xs text-slate-500">
                  Send an invite to join the team.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <FiX size={16} />
              </button>
            </div>
            <form onSubmit={handleFormSubmit}>
              <div className="space-y-3 p-5">
                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                    htmlFor="employee"
                  >
                    Employee
                  </label>
                  <input
                    id="employee"
                    value={formData.employee}
                    onChange={handleInputChange}
                    placeholder="e.g. E123"
                    className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  />
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  />
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                    htmlFor="role"
                  >
                    Role
                  </label>
                  <select
                    id="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-ring)]"
                  >
                    <option value="">Select a role</option>
                    {ROLE_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                  style={{ background: T.gradient }}
                >
                  Send invite
                </button>
              </div>
            </form>
          </div>
        </Modal>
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
            <FiX className="text-base" />
          ) : (
            <FiCheck className="text-base" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default User;