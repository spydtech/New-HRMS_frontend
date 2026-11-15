// import React, { useState, useEffect } from "react";
// import { FaPlusCircle } from "react-icons/fa";
// import { RiDeleteBin6Line } from "react-icons/ri";
// import { FiEdit } from "react-icons/fi";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { MdCheck } from "react-icons/md";

// const initialUserData = [
//   {
//     id: 1,
//     name: "Marshall Nichols",
//     email: "marshall@gmail.com",
//     status: "Super Admin",
//     createdDate: "24 Jun, 2015",
//     role: "CEO and Founder",
//   },
//   {
//     id: 2,
//     name: "John Doe",
//     email: "john.doe@example.com",
//     status: "User",
//     createdDate: "10 Aug, 2020",
//     role: "Team Lead",
//   },
//   {
//     id: 3,
//     name: "Jane Smith",
//     email: "jane.smith@example.com",
//     status: "Admin",
//     createdDate: "15 Feb, 2018",
//     role: "Team Lead",
//   },
//   {
//     id: 4,
//     name: "Emily Brown",
//     email: "emily.brown@gmail.com",
//     status: "User",
//     createdDate: "05 May, 2019",
//     role: "Web Developer",
//   },
//   {
//     id: 5,
//     name: "Michael Johnson",
//     email: "michael.johnson@example.com",
//     status: "Super Admin",
//     createdDate: "30 Nov, 2017",
//     role: "HR",
//   },
// ];

// const UserList = () => {
//   // State variables
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [userdata, setUserdata] = useState([]);
//   const [newUser, setNewUser] = useState({
//     firstname: "",
//     lastname: "",
//     email: "",
//     role: "",
//     status: "", // Added status field
//     username: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [showDeleteSuccessMessage, setShowDeleteSuccessMessage] =
//     useState(false);
//   const [editUserId, setEditUserId] = useState(null);

//   useEffect(() => {
//     const storedUserData = JSON.parse(localStorage.getItem("userdata"));
//     if (storedUserData) {
//       setUserdata(storedUserData);
//     } else {
//       setUserdata(initialUserData); // Ensure initialUserData is used here
//     }
//   }, []);

//   // Save userdata to local storage
//   const saveUserDataToLocalStorage = (data) => {
//     localStorage.setItem("userdata", JSON.stringify(data)); // Change key to 'userdata'
//   };

//   // Close modal and reset form
//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditUserId(null);
//     setNewUser({
//       firstname: "",
//       lastname: "",
//       email: "",
//       role: "",
//       status: "", // Reset status field
//       username: "",
//       password: "",
//       confirmPassword: "",
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewUser((prevUser) => ({
//       ...prevUser,
//       [name]: value,
//     }));
//   };

//   const handleAddUser = () => {
//     let formattedDate = new Date().toLocaleDateString("en-GB", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });

//     if (editUserId !== null) {
//       // Update existing user
//       const updatedUsers = userdata.map((user) => {
//         if (user.id === editUserId) {
//           return {
//             ...user,
//             name: newUser.firstname + " " + newUser.lastname,
//             email: newUser.email,
//             status: newUser.status,
//             createdDate: formattedDate,
//             role: newUser.role,
//           };
//         }
//         return user;
//       });
//       setUserdata(updatedUsers);
//       saveUserDataToLocalStorage(updatedUsers);
//       setShowSuccessMessage(true);
//     } else {
//       // Add new user
//       const newUserObject = {
//         id:
//           userdata.length > 0
//             ? Math.max(...userdata.map((user) => user.id)) + 1
//             : 1,
//         name: newUser.firstname + " " + newUser.lastname,
//         email: newUser.email,
//         status: newUser.status,
//         createdDate: formattedDate,
//         role: newUser.role,
//       };
//       setUserdata([...userdata, newUserObject]);
//       saveUserDataToLocalStorage([...userdata, newUserObject]);
//       setShowSuccessMessage(true);
//     }

//     setTimeout(() => {
//       setShowSuccessMessage(false);
//     }, 3000);

//     closeModal();
//   };

//   const openEditModal = (userId) => {
//     const userToEdit = userdata.find((user) => user.id === userId);
//     setEditUserId(userId);
//     const nameParts = userToEdit.name.split(" ");
//     let formattedDate = new Date(userToEdit.createdDate).toLocaleDateString(
//       "en-GB",
//       {
//         day: "numeric",
//         month: "short",
//         year: "numeric",
//       }
//     );

//     setNewUser({
//       firstname: nameParts[0],
//       lastname: nameParts[1] ? nameParts[1] : "",
//       email: userToEdit.email,
//       role: userToEdit.role,
//       status: userToEdit.status,
//       username: "",
//       password: "",
//       confirmPassword: "",
//       createdDate: formattedDate, // Set formatted date here
//     });
//     setIsModalOpen(true);
//   };

//   const handleDeleteUser = (userId) => {
//     const updatedUsers = userdata.filter((user) => user.id !== userId);
//     setUserdata(updatedUsers);
//     saveUserDataToLocalStorage(updatedUsers);
//     setShowDeleteSuccessMessage(true);

//     setTimeout(() => {
//       setShowDeleteSuccessMessage(false);
//     }, 3000);
//   };

//   const [selectedRoles, setSelectedRoles] = useState({
//     "Super Admin": {
//       read: false,
//       write: false,
//       delete: false,
//     },
//     Admin: {
//       read: false,
//       write: false,
//       delete: false,
//     },
//     "HR Admin": {
//       read: false,
//       write: false,
//       delete: false,
//     },
//     "HR Employee": {
//       read: false,
//       write: false,
//       delete: false,
//     },
//   });

//   const toggleSelection = (role, action) => {
//     setSelectedRoles((prevState) => ({
//       ...prevState,
//       [role]: {
//         ...prevState[role],
//         [action]: !prevState[role][action],
//       },
//     }));
//   };

//   return (
//     <div className="p-5 flex flex-col h-screen">
//       <h1 className="text-xl text-[#0098F1] font-bold mb-4">Clients</h1>

//       <div className="flex justify-end mb-4">
//         <button
//           className="bg-[#0098F1] text-white flex items-center rounded-lg md:px-6 md:py-3 max-md:p-1"
//           onClick={() => setIsModalOpen(true)}
//         >
//           <FaPlusCircle className="text-white md:text-xl mr-2" />
//           <span className="text-white font-medium md:text-lg md:mr-2">
//             Add New User
//           </span>
//         </button>
//       </div>

//       <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#0098f1] md:pt-4 md:mx-4">
//         <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//           <thead className="bg-[#0098F1] text-white">
//             <tr className="text-left">
//               <th className="md:text-lg py-2 md:px-4"></th>
//               <th className="md:text-lg text-white py-2 px-8">Name</th>
//               <th className="md:text-lg text-white py-2 px-8">E-mail Id</th>
//               <th className="md:text-lg text-white py-2 px-4">Status</th>
//               <th className="md:text-lg text-white py-2 px-4">Created Date</th>
//               <th className="md:text-lg text-white py-2 px-4 text-center">Role</th>
//               <th className="md:text-lg text-white py-2 px-8">Action</th>
//             </tr>
//           </thead>
//           <tbody className="font-normal">
//             {userdata.map((user) => (
//               <ListItem
//                 key={user.id}
//                 user={user}
//                 onEdit={openEditModal}
//                 onDelete={handleDeleteUser}
//               />
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Success Message */}
//       {showSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-sky-500 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>
//               {editUserId
//                 ? "User Updated Successfully"
//                 : "User Added Successfully"}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Delete Success Message */}
//       {showDeleteSuccessMessage && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-red-500 p-8 rounded-lg text-center text-white">
//             <h2 className="text-xl mb-4">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <p>User Deleted Successfully</p>
//           </div>
//         </div>
//       )}

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0  z-50 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white rounded-lg p-8  w-full max-w-xl  h-[500px] overflow-y-auto">
//             <h2 className="text-2xl mb-4 text-[#0098F1] font-roboto">
//               {editUserId ? "Edit User" : "Add List"}
//             </h2>
//             <form className="grid grid-cols-2 gap-4 w-full">
//               <div className="flex flex-col space-y-4">
//                 <label
//                   htmlFor="firstname"
//                   className="text-lg font-medium font-roboto"
//                 >
//                   First Name
//                 </label>
//                 <input
//                   type="text"
//                   id="firstname"
//                   name="firstname"
//                   value={newUser.firstname}
//                   onChange={handleInputChange}
//                   className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                 />
//               </div>
//               <div className="flex flex-col space-y-4">
//                 <label
//                   htmlFor="lastname"
//                   className="text-lg font-medium  font-roboto"
//                 >
//                   Last Name
//                 </label>
//                 <input
//                   type="text"
//                   id="lastname"
//                   name="lastname"
//                   value={newUser.lastname}
//                   onChange={handleInputChange}
//                   className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                 />
//               </div>
//               <div className="flex flex-col space-y-4">
//                 <label
//                   htmlFor="email"
//                   className="text-lg font-medium font-roboto"
//                 >
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   value={newUser.email}
//                   onChange={handleInputChange}
//                   className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                 />
//               </div>
//               <div className="flex flex-col space-y-4">
//                 <label
//                   htmlFor="mobile"
//                   className="text-lg font-medium font-roboto"
//                 >
//                   Mobile Number
//                 </label>
//                 <input
//                   type="text"
//                   id="mobile"
//                   name="mobile"
//                   value={newUser.mobile}
//                   onChange={handleInputChange}
//                   className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                 />
//               </div>
//               <div className="flex flex-col space-y-4">
//                 <label
//                   htmlFor="role"
//                   className="text-lg font-medium font-roboto"
//                 >
//                   Role
//                 </label>
//                 <input
//                   type="text"
//                   id="role"
//                   name="role"
//                   value={newUser.role}
//                   onChange={handleInputChange}
//                   className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                 />
//               </div>
//               <div className="flex flex-col space-y-4">
//                 <label htmlFor="status" className="text-lg font-medium">
//                   Status
//                 </label>
//                 <select
//                   id="status"
//                   name="status"
//                   value={newUser.status}
//                   onChange={handleInputChange}
//                   className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                 >
//                   <option value="">Select Status</option>
//                   <option value="User">User</option>
//                   <option value="Admin">Admin</option>
//                   <option value="Super Admin">Super Admin</option>
//                 </select>
//               </div>
//               <div className="flex flex-col space-y-4">
//                 <label htmlFor="username" className="text-lg font-medium">
//                   Username
//                 </label>
//                 <input
//                   type="text"
//                   id="username"
//                   name="username"
//                   value={newUser.username}
//                   onChange={handleInputChange}
//                   className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1] w-[490px]"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4 col-span-2">
//                 <div className="flex flex-col space-y-4">
//                   <label htmlFor="password" className="text-lg font-medium">
//                     Password
//                   </label>
//                   <input
//                     type="password"
//                     id="password"
//                     name="password"
//                     value={newUser.password}
//                     onChange={handleInputChange}
//                     className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                   />
//                 </div>
//                 <div className="flex flex-col space-y-4">
//                   <label
//                     htmlFor="confirmPassword"
//                     className="text-lg font-medium"
//                   >
//                     Confirm Password
//                   </label>
//                   <input
//                     type="password"
//                     id="confirmPassword"
//                     name="confirmPassword"
//                     value={newUser.confirmPassword}
//                     onChange={handleInputChange}
//                     className="border border-[#0098F1] px-3 py-2 rounded-lg focus:outline-none focus:border-[#0098F1]"
//                   />
//                 </div>
//               </div>
//             </form>

//             <div className="mt-4">
//               <h2 className="text-[#0098F1] mt-10 ml-0 mb-5 font-roboto text-2xl leading-[38.73px] tracking-[0.5%]">
//                 Module Permission
//               </h2>
//               <table className="w-full">
//                 <thead className="bg-[#0098F1] text-primary-foreground">
//                   <tr>
//                     <th className="px-4 py-2 text-white">Role</th>
//                     <th className="px-4 py-2 text-white">Read</th>
//                     <th className="px-4 py-2 text-white">Write</th>
//                     <th className="px-4 py-2 text-white">Delete</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {Object.keys(selectedRoles).map((role) => (
//                     <tr key={role}>
//                       <td className="px-4 py-2">{role}</td>
//                       <td className="px-4 py-2 text-center">
//                         <MdCheck
//                           className={`h-8 w-8 p-2 rounded-full cursor-pointer ${
//                             selectedRoles[role].read
//                               ? "bg-[#2A8F4C] text-white"
//                               : "bg-[#CCCCCC] text-gray-500"
//                           }`}
//                           onClick={() => toggleSelection(role, "read")}
//                         />
//                       </td>
//                       <td className="px-4 py-2 text-center">
//                         <MdCheck
//                           className={`h-8 w-8 p-2 rounded-full cursor-pointer ${
//                             selectedRoles[role].write
//                               ? "bg-[#2A8F4C] text-white"
//                               : "bg-[#CCCCCC] text-gray-500"
//                           }`}
//                           onClick={() => toggleSelection(role, "write")}
//                         />
//                       </td>
//                       <td className="px-4 py-2 text-center">
//                         <MdCheck
//                           className={`h-8 w-8 p-2 rounded-full cursor-pointer ${
//                             selectedRoles[role].delete
//                               ? "bg-[#2A8F4C] text-white"
//                               : "bg-[#CCCCCC] text-gray-500"
//                           }`}
//                           onClick={() => toggleSelection(role, "delete")}
//                         />
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <div className="col-span-2   gap-4 mt-5  flex justify-center">
//               <button
//                 type="button"
//                 onClick={handleAddUser}
//                 className="bg-[#0098F1] text-white rounded-lg h-[50px] w-[200px]  text-xl flex justify-center items-center"
//               >
//                 Save
//               </button>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="border border-[#0098F1] text-[#0098F1] rounded-lg h-[50px] text-xl w-[200px] flex justify-center items-center"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       {/* End Modal */}
//     </div>
//   );
// };

// const ListItem = ({ user, onEdit, onDelete }) => {
//   const handleEdit = () => {
//     onEdit(user.id);
//   };

//   const handleDelete = () => {
//     onDelete(user.id);
//   };

//   return (
//     <tr className="text-black ">
//       <td className="py-2 px-4">
//         <img
//           src="https://res.cloudinary.com/ds5ooz2ve/image/upload/v1721210639/455d89235a0ce444dea77c01cb59978c_kle7gg.png"
//           alt="User Avatar"
//           style={{
//             width: "5vw", // Relative width based on viewport width
//             height: "5vw", // Relative height based on viewport width
//             maxWidth: "50px", // Maximum width of 50 pixels
//             maxHeight: "50px", // Maximum height of 50 pixels
//             borderRadius: "50%",
//             objectFit: "cover",
//           }}
//         />
//       </td>
//       <td className="py-4 px-8 font-normal">{user.name}</td>
//       <td className="py-2 px-8 font-normal">{user.email}</td>
//       <td className="py-2 px-4 font-normal">{user.status}</td>
//       <td className="py-2 px-4 font-normal">{user.createdDate}</td>
//       <td className="py-2 px-2 font-normal text-white text-center">
//         <div style={{ backgroundColor: "#0098F1", padding: "5px" }}>
//           {user.role}
//         </div>
//       </td>
//       <td className="py-2 px-8 flex">
//         <button
//           className="bg-[#2A8F4C] text-white px-2 py-2 rounded-lg mr-2"
//           onClick={handleEdit}
//         >
//           <FiEdit className="text-2xl" />
//         </button>
//         <button
//           className="bg-[#FF3636] text-white  px-2 py-2 rounded-lg"
//           onClick={handleDelete}
//         >
//           <RiDeleteBin6Line className="text-2xl" />
//         </button>
//       </td>
//     </tr>
//   );
// };

// export default UserList;






import React, { useState, useEffect } from "react";
import {
  FiPlus, FiEdit2, FiTrash2, FiX, FiSearch,
  FiCheck, FiUser, FiShield,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { clientsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";

const EMPTY_FORM = {
  firstname: "", lastname: "", email: "", mobile: "",
  role: "", status: "", username: "", password: "", confirmPassword: "",
};

const StatusBadge = ({ status }) => {
  const styles = {
    "Super Admin": "bg-purple-50 text-purple-700 border-purple-200",
    "Admin":       "bg-blue-50 text-blue-700 border-blue-200",
    "User":        "bg-slate-100 text-slate-600 border-slate-200",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${styles[status] || styles.User}`}>
      {status || "User"}
    </span>
  );
};

const UserList = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarFor = (name, image) => {
    if (image) return image;
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "?")}`;
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userdata, setUserdata] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newUser, setNewUser] = useState(EMPTY_FORM);
  const [editUserId, setEditUserId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedRoles, setSelectedRoles] = useState({
    "Super Admin":  { read: false, write: false, delete: false },
    Admin:          { read: false, write: false, delete: false },
    "HR Admin":     { read: false, write: false, delete: false },
    "HR Employee":  { read: false, write: false, delete: false },
  });

  const loadClients = async () => {
    setLoading(true);
    try {
      const res = await clientsAPI.getAll();
      setUserdata(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to load clients");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadClients(); }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    setEditUserId(null);
    setNewUser(EMPTY_FORM);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddUser = async () => {
    if (!newUser.firstname.trim() || !newUser.email.trim()) {
      return toast.error("Name and Email are required");
    }

    setSaving(true);
    try {
      const payload = {
        name: `${newUser.firstname} ${newUser.lastname}`.trim(),
        email: newUser.email.trim(),
        mobile: newUser.mobile || null,
        designation: newUser.role || null,
        status: newUser.status || "User",
      };

      if (editUserId !== null) {
        await clientsAPI.update(editUserId, payload);
        toast.success("Client updated successfully");
      } else {
        await clientsAPI.create(payload);
        toast.success("Client added successfully");
      }
      await loadClients();
      closeModal();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to save client");
    } finally {
      setSaving(false);
    }
  };

  const openEditModal = (userId) => {
    const user = userdata.find((u) => u.id === userId);
    if (!user) return;
    const parts = (user.name || "").split(" ");
    setEditUserId(userId);
    setNewUser({
      firstname: parts[0] || "", lastname: parts.slice(1).join(" ") || "",
      email: user.email || "", mobile: user.mobile || "",
      role: user.designation || user.role || "", status: user.status || "",
      username: "", password: "", confirmPassword: "",
    });
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    try {
      await clientsAPI.remove(userId);
      toast.success("Client deleted successfully");
      await loadClients();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to delete client");
    }
  };

  const toggleSelection = (role, action) => {
    setSelectedRoles((prev) => ({
      ...prev,
      [role]: { ...prev[role], [action]: !prev[role][action] },
    }));
  };

  const filteredUsers = userdata.filter(u =>
    (u.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (u.email || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto pb-20">

      {/* ─── Page Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Projects · Clients
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Clients</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage client accounts and permissions.</p>
        </div>
        <div className="flex w-full md:w-auto gap-3">
          <div className="relative w-full md:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none shadow-sm transition-all"
            />
          </div>
          <button
            onClick={() => { setNewUser(EMPTY_FORM); setEditUserId(null); setIsModalOpen(true); }}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-bold shadow-sm shadow-primary-sm whitespace-nowrap transition-colors"
          >
            <FiPlus size={16} /> Add Client
          </button>
        </div>
      </div>

      {/* ─── Data Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {["Client Info", "Email", "Status", "Created Date", "Role", "Actions"].map(h => (
                  <th key={h} className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="py-10 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center text-slate-400">
                    <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-3"></div>
                    <p className="text-sm font-medium">Loading clients...</p>
                  </div>
                </td></tr>
              ) : filteredUsers.length === 0 ? (
                <tr><td colSpan={6} className="py-10 text-center text-slate-500">No clients found.</td></tr>
              ) : (
                filteredUsers.map((user) => {
                  const createdDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
                  return (
                    <tr key={user.id} className="hover:bg-slate-50/70 transition-colors group">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={avatarFor(user.name, user.profileImage)}
                            alt=""
                            className="w-9 h-9 rounded-full border border-slate-200"
                          />
                          <div>
                            <p className="font-bold text-slate-800">{user.name}</p>
                            <p className="text-[11px] text-slate-400">{user.mobile || "No mobile"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-5 text-slate-600 font-medium">{user.email}</td>
                      <td className="py-3 px-5"><StatusBadge status={user.status} /></td>
                      <td className="py-3 px-5 text-slate-500 text-xs">{createdDate}</td>
                      <td className="py-3 px-5">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-primary-soft text-primary border border-primary-border">
                          {user.designation || user.role || "—"}
                        </span>
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => openEditModal(user.id)}
                            className="p-2 text-slate-400 hover:text-primary hover:bg-primary-soft rounded-lg transition-colors"
                            title="Edit"
                          >
                            <FiEdit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Add/Edit Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">

            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
              <h2 className="text-lg font-bold text-slate-800">{editUserId ? "Edit Client" : "Add New Client"}</h2>
              <button
                onClick={closeModal}
                className="p-1.5 text-slate-400 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">

              {/* Form Details */}
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <FiUser className="text-primary" /> Client Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      First Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstname"
                      value={newUser.firstname}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      name="lastname"
                      value={newUser.lastname}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={newUser.email}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                    <input
                      type="text"
                      name="mobile"
                      value={newUser.mobile}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Role / Designation</label>
                    <input
                      type="text"
                      name="role"
                      value={newUser.role}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Account Status</label>
                    <select
                      name="status"
                      value={newUser.status}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all cursor-pointer"
                    >
                      <option value="">Select Status</option>
                      <option value="User">User</option>
                      <option value="Admin">Admin</option>
                      <option value="Super Admin">Super Admin</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Permissions Matrix */}
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <FiShield className="text-primary" /> Module Permissions
                </h3>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Role Type</th>
                        {["Read", "Write", "Delete"].map(h => (
                          <th key={h} className="py-3 px-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {Object.keys(selectedRoles).map((role) => (
                        <tr key={role} className="hover:bg-slate-50 transition-colors">
                          <td className="py-2 px-4 font-semibold text-slate-700">{role}</td>
                          {["read", "write", "delete"].map((action) => (
                            <td key={action} className="py-2 px-4 text-center">
                              <button
                                onClick={() => toggleSelection(role, action)}
                                className={`w-6 h-6 rounded-md flex items-center justify-center mx-auto transition-all ${
                                  selectedRoles[role][action]
                                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary-sm"
                                    : "bg-slate-100 text-transparent border border-slate-200 hover:border-primary"
                                }`}
                              >
                                <FiCheck size={14} strokeWidth={3} />
                              </button>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 flex-shrink-0">
              <button
                onClick={closeModal}
                className="px-5 py-2.5 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddUser}
                disabled={saving}
                className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-bold shadow-sm shadow-primary-sm transition-all disabled:opacity-50"
              >
                {saving ? "Saving..." : editUserId ? "Save Changes" : "Create Client"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;