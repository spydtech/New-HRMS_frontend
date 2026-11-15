// import React, { useState } from "react";
// import { FaCheckCircle, FaEye, FaEyeSlash } from "react-icons/fa";

// const ForgotPassword = () => {
//   const [step, setStep] = useState(1);
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [generatedOtp, setGeneratedOtp] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

//   const handleEmailSubmit = (e) => {
//     e.preventDefault();
//     const otp = Math.floor(1000 + Math.random() * 9000).toString();
//     setGeneratedOtp(otp);
//     alert(`Your OTP is: ${otp}`); // For demo purposes, show OTP in alert
//     setStep(2);
//   };

//   const handleOtpSubmit = (e) => {
//     e.preventDefault();
//     if (otp === generatedOtp) {
//       setStep(3);
//     } else {
//       setMessage("Invalid OTP. Please try again.");
//     }
//   };

//   const handlePasswordSubmit = (e) => {
//     e.preventDefault();
//     if (newPassword === confirmPassword) {
//       setMessage("Password has been changed successfully!");
//       setStep(4);
//     } else {
//       setMessage("Passwords do not match. Please try again.");
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setPasswordVisible(!passwordVisible);
//   };

//   const toggleConfirmPasswordVisibility = () => {
//     setConfirmPasswordVisible(!confirmPasswordVisible);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#0098F1]">
//       <div
//         className="bg-card p-4 m-4 rounded-xl w-full shadow-lg max-w-lg text-white"
//         style={{
//           background:
//             "linear-gradient(180deg, rgba(0, 88, 139, 0.1936) 0%, rgba(0, 88, 139, 0.1936) 100%)",
//         }}
//       >
//         {step === 1 && (
//           <>
//             <h2 className="text-lg text-start pb-4 font-semibold text-primary-foreground mb-4">
//               Reset my password
//             </h2>
//             <p className="text-center pb-2 text-sm text-muted-foreground mb-6">
//               Please enter your email address below to receive instructions for
//               resetting password.
//             </p>
//             <form onSubmit={handleEmailSubmit}>
//               <div className="mb-4 pb-2">
//                 <input
//                   type="email"
//                   placeholder="E-Mail ID"
//                   className="w-full px-4 py-2 border text-black border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="mb-4">
//                 <button
//                   type="submit"
//                   className="w-full font-bold bg-secondary h-14 text-secondary-foreground py-2 text-[#0098F1] rounded-lg bg-white hover:bg-secondary/80 hover:bg-slate-100"
//                 >
//                   Send OTP
//                 </button>
//               </div>
//             </form>
//           </>
//         )}

//         {step === 2 && (
//           <>
//             <h2 className="text-lg text-start pb-4 font-semibold text-primary-foreground mb-4">
//               Enter OTP
//             </h2>
//             <form onSubmit={handleOtpSubmit}>
//               <div className="mb-4 pb-2">
//                 <input
//                   type="text"
//                   placeholder="OTP"
//                   className="w-full px-4 py-2 border text-black border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]"
//                   value={otp}
//                   onChange={(e) => setOtp(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="mb-4">
//                 <button
//                   type="submit"
//                   className="w-full font-bold bg-secondary h-14 text-secondary-foreground py-2 text-[#0098F1] rounded-lg bg-white hover:bg-secondary/80 hover:bg-slate-100"
//                 >
//                   Verify OTP
//                 </button>
//               </div>
//             </form>
//             {message && <p className="text-center text-red-500">{message}</p>}
//           </>
//         )}

//         {step === 3 && (
//           <>
//             <h2 className="text-lg text-start pb-4 font-semibold text-primary-foreground mb-4">
//               Enter New Password
//             </h2>
//             <form onSubmit={handlePasswordSubmit}>
//               <div className="mb-4 pb-2 relative">
//                 <input
//                   type={passwordVisible ? "text" : "password"}
//                   placeholder="New Password"
//                   className="w-full px-4 py-2 border text-black border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
//                   value={newPassword}
//                   onChange={(e) => setNewPassword(e.target.value)}
//                   required
//                 />
//                 <div
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
//                   onClick={togglePasswordVisibility}
//                 >
//                   {passwordVisible ? (
//                     <FaEyeSlash className="text-gray-500" />
//                   ) : (
//                     <FaEye className="text-gray-500" />
//                   )}
//                 </div>
//               </div>
//               <div className="mb-4 pb-2 relative">
//                 <input
//                   type={confirmPasswordVisible ? "text" : "password"}
//                   placeholder="Confirm Password"
//                   className="w-full px-4 py-2 border text-black border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                   required
//                 />
//                 <div
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
//                   onClick={toggleConfirmPasswordVisibility}
//                 >
//                   {confirmPasswordVisible ? (
//                     <FaEyeSlash className="text-gray-500" />
//                   ) : (
//                     <FaEye className="text-gray-500" />
//                   )}
//                 </div>
//               </div>
//               <div className="mb-4">
//                 <button
//                   type="submit"
//                   className="w-full font-bold bg-secondary h-14 text-secondary-foreground py-2 text-[#0098F1] rounded-lg bg-white hover:bg-secondary/80 hover:bg-slate-100"
//                 >
//                   Change Password
//                 </button>
//               </div>
//             </form>
//             {message && <p className="text-center text-red-500">{message}</p>}
//           </>
//         )}

//         {step === 4 && (
//           <div className="text-center">
//             <div className=" p-8 w-full h-full rounded-xl text-center ">
//               <div className="flex justify-center items-center mb-4">
//                 <FaCheckCircle className="w-12 h-12 text-white" />
//               </div>
//               <h2 className="text-white text-lg font-semibold">
//                 Successfully Saved
//               </h2>
//             </div>
//           </div>
//         )}
//       </div>

//       {message && step !== 4 && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-4 rounded-lg text-black text-center">
//             <p>{message}</p>
//             <button
//               onClick={() => setMessage("")}
//               className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ForgotPassword;


import React, { useState } from "react";
import { FaCheckCircle, FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otp);
    toast.info(`Your demo OTP is: ${otp}`, { autoClose: 8000 });
    setStep(2);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      setMessage("");
      setStep(3);
    } else {
      setMessage("Invalid OTP. Please try again.");
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (newPassword === confirmPassword) {
      setMessage("");
      setStep(4);
    } else {
      setMessage("Passwords do not match. Please try again.");
    }
  };

  return (
    <div className="bg-brand-gradient min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">

        {/* Step 1 — Email */}
        {step === 1 && (
          <>
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-slate-900">Password Request</h1>
              <p className="text-sm text-slate-500 mt-1">Enter your details to receive a reset code</p>
            </div>
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Employee Email</label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Employee Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Employee ID</label>
                <input
                  type="text"
                  placeholder="e.g. EMP-1001"
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm"
              >
                Send Request
              </button>
            </form>
          </>
        )}

        {/* Step 2 — OTP */}
        {step === 2 && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Enter OTP</h2>
              <p className="text-sm text-slate-500 mt-1">A 4-digit code was sent (see toast)</p>
            </div>
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Verification Code</label>
                <input
                  type="text"
                  placeholder="0000"
                  className="w-full h-12 px-4 text-center text-2xl tracking-[0.5em] font-mono font-bold bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  maxLength={4}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm"
              >
                Verify OTP
              </button>
            </form>
          </>
        )}

        {/* Step 3 — New Password */}
        {step === 3 && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">New Password</h2>
              <p className="text-sm text-slate-500 mt-1">Choose a strong password you haven't used before</p>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">New Password</label>
                <div className="relative">
                  <input
                    type={passwordVisible ? "text" : "password"}
                    placeholder="Enter new password"
                    className="w-full h-12 px-4 pr-11 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                    onClick={() => setPasswordVisible((v) => !v)}
                  >
                    {passwordVisible ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <input
                    type={confirmPasswordVisible ? "text" : "password"}
                    placeholder="Re-enter password"
                    className="w-full h-12 px-4 pr-11 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                    onClick={() => setConfirmPasswordVisible((v) => !v)}
                  >
                    {confirmPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm"
              >
                Change Password
              </button>
            </form>
          </>
        )}

        {/* Step 4 — Success */}
        {step === 4 && (
          <div className="text-center py-6">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full mx-auto flex items-center justify-center mb-6 border-4 border-white shadow-sm">
              <FaCheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Password Changed</h2>
            <p className="text-sm text-slate-500 mb-6">
              Your password has been updated successfully. You can now log in with your new password.
            </p>
            <a
              href="/"
              className="inline-block px-6 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm"
            >
              Back to Login
            </a>
          </div>
        )}

        {/* Inline error message */}
        {message && step !== 4 && (
          <div className="mt-4 text-sm font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-4 py-2.5">
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;