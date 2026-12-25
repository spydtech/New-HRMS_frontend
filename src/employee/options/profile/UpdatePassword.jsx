// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { useSelector } from "react-redux";
// import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"; // Add these imports for the eye icons
// import axios from "axios";
// //import { API_BASE_URL } from "../../../Config/api";

// const UpdatePassword = () => {
//   const [currentPassword, setCurrentPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [showPopup, setShowPopup] = useState(false);
//   const [popupMessage, setPopupMessage] = useState("");
//   const [formError, setFormError] = useState("");

//   // Separate states for toggling password visibility for each input box
//   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const jwt = localStorage.getItem("employeeJwt");
//   const auth = useSelector((state) => state.auth);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (newPassword !== confirmPassword) {
//       setMessage("New passwords do not match");
//       return;
//     }

//     try {
//       const email = auth.employee.email; // Get the user's email dynamically
//       const response = await axios.put(
//         `${API_BASE_URL}/employee/password/${email}`,
//         {
//           currentPassword,
//           newPassword,
//           confirmPassword,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${jwt}`, // Pass the JWT token in the Authorization header
//           },
//         }
//       );

//       if (response.data === "password updated successfully") {
//         setPopupMessage("Password updated successfully!");
//         setShowPopup(true); // Show the popup

//         setCurrentPassword("");
//         setNewPassword("");
//         setConfirmPassword("");

//         // Hide popup after 2 seconds
//         setTimeout(() => {
//           setShowPopup(false);
//         }, 2000);
//       } else {
//         setMessage(response.data);
//       }
//     } catch (error) {
//       if (error.response && error.response.data) {
//         setMessage(
//           "Error updating password: " + JSON.stringify(error.response.data)
//         );
//       } else {
//         setMessage("Error updating password: " + error.message);
//       }
//     }
//   };

//   return (
//     <div className="bg-white p-6 lg:mx-10">
//       <div className="flex justify-between items-center py-2 m-2">
//         <h1 className="text-lg font-semibold text-[#2A546D]">UPDATE PASSWORD</h1>
//       </div>

//       <hr className="border-t-2 border-[#2A546D] mb-4" />

//       <form onSubmit={handleSubmit} className="mt-4">
//         <div className="flex flex-col items-center">
//           <div className="relative w-full max-w-md">
//             <label
//               htmlFor="currentPassword"
//               className="block text-lg font-medium text-[#2A546D] mb-3"
//             >
//               Current Password
//             </label>
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer">
//                 {showCurrentPassword ? (
//                   <AiOutlineEyeInvisible
//                     onClick={() => setShowCurrentPassword(false)}
//                     className="text-gray-500"
//                   />
//                 ) : (
//                   <AiOutlineEye
//                     onClick={() => setShowCurrentPassword(true)}
//                     className="text-gray-500"
//                   />
//                 )}
//               </span>
//               <input
//                 required
//                 id="currentPassword"
//                 type={showCurrentPassword ? "text" : "password"}
//                 value={currentPassword}
//                 onChange={(e) => setCurrentPassword(e.target.value)}
//                 className="block w-full pl-10 border border-[#2A546D] rounded-lg h-[40px] text-lg px-3 focus:outline-[#2a546d]"
//               />
//             </div>
//           </div>
//         </div>

//         <div className="mt-4 flex flex-col items-center">
//           <div className="relative w-full max-w-md">
//             <label
//               htmlFor="newPassword"
//               className="block text-lg font-medium text-[#2A546D] mb-3"
//             >
//               New Password
//             </label>
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer">
//                 {showNewPassword ? (
//                   <AiOutlineEyeInvisible
//                     onClick={() => setShowNewPassword(false)}
//                     className="text-gray-500"
//                   />
//                 ) : (
//                   <AiOutlineEye
//                     onClick={() => setShowNewPassword(true)}
//                     className="text-gray-500"
//                   />
//                 )}
//               </span>
//               <input
//                 required
//                 id="newPassword"
//                 type={showNewPassword ? "text" : "password"}
//                 value={newPassword}
//                 onChange={(e) => setNewPassword(e.target.value)}
//                 className="block w-full pl-10 border border-[#2A546D] rounded-lg h-[40px] text-lg px-3 focus:outline-[#2a546d]"
//               />
//             </div>
//           </div>
//         </div>

//         <div className="mt-4 flex flex-col items-center">
//           <div className="relative w-full max-w-md">
//             <label
//               htmlFor="confirmPassword"
//               className="block text-lg font-medium text-[#2A546D] mb-3"
//             >
//               Confirm New Password
//             </label>
//             <div className="relative">
//               <span className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer">
//                 {showConfirmPassword ? (
//                   <AiOutlineEyeInvisible
//                     onClick={() => setShowConfirmPassword(false)}
//                     className="text-gray-500"
//                   />
//                 ) : (
//                   <AiOutlineEye
//                     onClick={() => setShowConfirmPassword(true)}
//                     className="text-gray-500"
//                   />
//                 )}
//               </span>
//               <input
//                 required
//                 id="confirmPassword"
//                 type={showConfirmPassword ? "text" : "password"}
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 className="block w-full pl-10 border border-[#2A546D] rounded-lg h-[40px] text-lg px-3 focus:outline-[#2a546d]"
//               />
//             </div>
//           </div>
//         </div>

//         {formError && (
//           <p className="text-red-500 text-center mt-4">{formError}</p>
//         )}

//         <div className="mt-4 text-center">
//           <button
//             type="submit"
//             disabled={!(currentPassword && newPassword && confirmPassword)}
//             className={`px-4 py-2 ${currentPassword && newPassword && confirmPassword
//               ? "bg-[#2A546D]"
//               : "bg-gray-400"
//               } text-white rounded-lg`}
//           >
//             Update Password
//           </button>
//         </div>
//       </form>

//       {showPopup && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-[#2A546D] p-8 rounded-lg text-center text-white">
//             <h2 className="text-3xl mb-2">
//               <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             </h2>
//             <h2 className="text-lg font-semibold text-white">
//               {popupMessage.includes("successfully") ? "Success!" : "Error!"}
//             </h2>
//             <p className="mt-2 text-white">{popupMessage}</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UpdatePassword;







// /* eslint-disable no-unused-vars */
// import { useState } from "react";
// import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// import { useSelector } from "react-redux";
// import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
// import api from "../../../services/api";

// const UpdatePassword = () => {
//   const [currentPassword, setCurrentPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [showPopup, setShowPopup] = useState(false);
//   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const auth = useSelector((state) => state.auth);
//   const userEmail = auth.user?.email;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     if (newPassword !== confirmPassword) {
//       setMessage("New passwords do not match");
//       return;
//     }
//     if (!userEmail) {
//       setMessage("User email not found");
//       return;
//     }

//     try {
//       await api.put(`/employee/password/${userEmail}`, {
//         currentPassword,
//         newPassword,
//         confirmPassword,
//       });
//       setShowPopup(true);
//       setCurrentPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//       setTimeout(() => setShowPopup(false), 2000);
//     } catch (error) {
//       setMessage(
//         error.response?.data?.detail ||
//           error.message ||
//           "Error updating password"
//       );
//     }
//   };

//   const pwdInput = (label, id, value, setValue, show, setShow) => (
//     <div className="mt-4 flex flex-col items-center">
//       <div className="relative w-full max-w-md">
//         <label className="block text-lg font-medium text-[#2A546D] mb-3">
//           {label}
//         </label>
//         <div className="relative">
//           <span className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer">
//             {show ? (
//               <AiOutlineEyeInvisible
//                 onClick={() => setShow(false)}
//                 className="text-gray-500"
//               />
//             ) : (
//               <AiOutlineEye
//                 onClick={() => setShow(true)}
//                 className="text-gray-500"
//               />
//             )}
//           </span>
//           <input
//             required
//             id={id}
//             type={show ? "text" : "password"}
//             value={value}
//             onChange={(e) => setValue(e.target.value)}
//             className="block w-full pl-10 border border-[#2A546D] rounded-lg h-[40px] text-lg px-3"
//           />
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="bg-white p-6 lg:mx-10">
//       <div className="flex justify-between items-center py-2 m-2">
//         <h1 className="text-lg font-semibold text-[#2A546D]">UPDATE PASSWORD</h1>
//       </div>
//       <hr className="border-t-2 border-[#2A546D] mb-4" />

//       <form onSubmit={handleSubmit} className="mt-4">
//         {pwdInput(
//           "Current Password",
//           "currentPassword",
//           currentPassword,
//           setCurrentPassword,
//           showCurrentPassword,
//           setShowCurrentPassword
//         )}
//         {pwdInput(
//           "New Password",
//           "newPassword",
//           newPassword,
//           setNewPassword,
//           showNewPassword,
//           setShowNewPassword
//         )}
//         {pwdInput(
//           "Confirm New Password",
//           "confirmPassword",
//           confirmPassword,
//           setConfirmPassword,
//           showConfirmPassword,
//           setShowConfirmPassword
//         )}

//         {message && <p className="text-red-500 text-center mt-4">{message}</p>}

//         <div className="mt-4 text-center">
//           <button
//             type="submit"
//             disabled={!(currentPassword && newPassword && confirmPassword)}
//             className={`px-4 py-2 ${
//               currentPassword && newPassword && confirmPassword
//                 ? "bg-[#2A546D]"
//                 : "bg-gray-400"
//             } text-white rounded-lg`}
//           >
//             Update Password
//           </button>
//         </div>
//       </form>

//       {showPopup && (
//         <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-[#2A546D] p-8 rounded-lg text-center text-white">
//             <IoMdCheckmarkCircleOutline className="inline-block text-6xl" />
//             <p className="mt-2">Password updated successfully!</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UpdatePassword;




// import { useState } from "react";
// import { FiCheckCircle, FiEye, FiEyeOff, FiLock } from "react-icons/fi";
// import { useSelector } from "react-redux";
// import api from "../../../services/api";

// const UpdatePassword = () => {
//   const [currentPassword, setCurrentPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [showPopup, setShowPopup] = useState(false);
//   const [showCurrent, setShowCurrent] = useState(false);
//   const [showNew, setShowNew] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);

//   const auth = useSelector((state) => state.auth);
//   const userEmail = auth.user?.email;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     if (newPassword !== confirmPassword) {
//       setMessage("New passwords do not match");
//       return;
//     }
//     if (!userEmail) {
//       setMessage("User email not found");
//       return;
//     }
//     try {
//       await api.put(`/employee/password/${userEmail}`, {
//         currentPassword, newPassword, confirmPassword,
//       });
//       setShowPopup(true);
//       setCurrentPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//       setTimeout(() => setShowPopup(false), 2000);
//     } catch (error) {
//       setMessage(
//         error.response?.data?.detail || error.message || "Error updating password"
//       );
//     }
//   };

//   const PasswordField = ({ label, value, setValue, show, setShow }) => (
//     <div>
//       <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//         {label}
//       </label>
//       <div className="relative">
//         <input
//           type={show ? "text" : "password"}
//           value={value}
//           onChange={(e) => setValue(e.target.value)}
//           required
//           className="w-full h-10 pl-3 pr-10 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
//         />
//         <button
//           type="button"
//           onClick={() => setShow(!show)}
//           className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700 transition-colors"
//         >
//           {show ? <FiEyeOff size={14} /> : <FiEye size={14} />}
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden max-w-2xl">
//       <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100">
//         <div>
//           <h2 className="text-[13px] font-bold text-slate-800">
//             Update Password
//           </h2>
//           <p className="text-[11px] text-slate-500 mt-0.5">
//             Choose a strong password you don't use elsewhere
//           </p>
//         </div>
//         <div className="w-8 h-8 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center">
//           <FiLock size={14} className="text-primary" />
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="p-5 space-y-4">
//         <PasswordField
//           label="Current Password"
//           value={currentPassword}
//           setValue={setCurrentPassword}
//           show={showCurrent}
//           setShow={setShowCurrent}
//         />
//         <PasswordField
//           label="New Password"
//           value={newPassword}
//           setValue={setNewPassword}
//           show={showNew}
//           setShow={setShowNew}
//         />
//         <PasswordField
//           label="Confirm New Password"
//           value={confirmPassword}
//           setValue={setConfirmPassword}
//           show={showConfirm}
//           setShow={setShowConfirm}
//         />

//         {message && (
//           <div className="flex items-center gap-2 text-[12px] font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
//             <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
//             {message}
//           </div>
//         )}

//         <div className="flex justify-end pt-2">
//           <button
//             type="submit"
//             disabled={!(currentPassword && newPassword && confirmPassword)}
//             className="px-5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold shadow-sm shadow-primary-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Update Password
//           </button>
//         </div>
//       </form>

//       {showPopup && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="p-6 text-center">
//               <div className="w-14 h-14 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto mb-3">
//                 <FiCheckCircle size={26} className="text-emerald-500" />
//               </div>
//               <h3 className="text-[14px] font-bold text-slate-900 mb-1">
//                 Password updated
//               </h3>
//               <p className="text-[12px] text-slate-500">
//                 Your password has been changed successfully.
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UpdatePassword;




import { useState } from "react";
import PropTypes from "prop-types";
import {
  FiCheckCircle, FiEye, FiEyeOff, FiLock, FiShield,
} from "react-icons/fi";
import { authAPI } from "../../../services/api";

const PasswordField = ({ label, value, setValue, show, setShow, hint, autoComplete }) => {
  const id = label.toLowerCase().replaceAll(" ", "-");
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
        <FiLock size={10} className="text-slate-400" />
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete={autoComplete}
          minLength={label === "Current Password" ? undefined : 8}
          maxLength={72}
          required
          className="w-full h-10 pl-3 pr-10 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none transition-all"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={`${show ? "Hide" : "Show"} ${label.toLowerCase()}`}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700 transition-colors"
        >
          {show ? <FiEyeOff size={14} /> : <FiEye size={14} />}
        </button>
      </div>
      {hint && <p className="text-[10px] text-slate-400 mt-1">{hint}</p>}
    </div>
  );
};

PasswordField.propTypes = {
  label: PropTypes.string.isRequired, value: PropTypes.string.isRequired,
  setValue: PropTypes.func.isRequired, show: PropTypes.bool.isRequired, setShow: PropTypes.func.isRequired,
  hint: PropTypes.string, autoComplete: PropTypes.string,
};

const UpdatePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (newPassword.length < 8) return setMessage("New password must be at least 8 characters");
    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match");
      return;
    }
    setSaving(true);
    try {
      await authAPI.changePassword({
        currentPassword, newPassword, confirmPassword,
      });
      setShowPopup(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setShowPopup(false), 2000);
    } catch (error) {
      setMessage(
        error.response?.data?.detail || error.message || "Error updating password"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden max-w-2xl">
      <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h2 className="text-[14px] font-bold text-slate-900">
            Update Password
          </h2>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Choose a strong password you don&apos;t use elsewhere
          </p>
        </div>
        <div className="w-9 h-9 rounded-lg bg-primary-soft border border-primary-border flex items-center justify-center">
          <FiShield size={15} className="text-primary" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        <PasswordField
          label="Current Password"
          value={currentPassword}
          setValue={setCurrentPassword}
          show={showCurrent}
          setShow={setShowCurrent}
          autoComplete="current-password"
        />
        <PasswordField
          label="New Password"
          value={newPassword}
          setValue={setNewPassword}
          show={showNew}
          setShow={setShowNew}
          autoComplete="new-password"
          hint="Use 8+ characters with a mix of letters, numbers & symbols"
        />
        <PasswordField
          label="Confirm New Password"
          value={confirmPassword}
          setValue={setConfirmPassword}
          show={showConfirm}
          setShow={setShowConfirm}
          autoComplete="new-password"
        />

        {message && (
          <div role="alert" className="flex items-center gap-2 text-[12px] font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            {message}
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving || !(currentPassword && newPassword && confirmPassword)}
            className="px-5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-[12px] font-semibold shadow-sm shadow-primary-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? "Updating..." : "Update Password"}
          </button>
        </div>
      </form>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto mb-3">
                <FiCheckCircle size={26} className="text-emerald-500" />
              </div>
              <h3 className="text-[14px] font-bold text-slate-900 mb-1">
                Password updated
              </h3>
              <p className="text-[12px] text-slate-500">
                Your password has been changed successfully.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdatePassword;