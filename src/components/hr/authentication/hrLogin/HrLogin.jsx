// /* eslint-disable react/no-unescaped-entities */
// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import { IoMdContact, IoMdEye, IoMdEyeOff } from "react-icons/io";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { login } from "../../../../State/Auth/Action";

// function HrLogin() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     const data = new FormData(event.currentTarget);
//     const userData = {
//       email: data.get("email"),
//       password: data.get("password"),
//     };

//     const result = await dispatch(login(userData));
//     if (result.success) {
//       navigate("/hr");
//     } else {
//       setError(result.message || "Invalid credentials. Please try again.");
//     }
//   };

//   return (
//     <div className="bg-[#0098f1] w-screen h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
//       <div
//         className="relative  w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-[300px] sm:h-[350px] md:h-[300px] lg:h-[300px] xl:h-[350px] rounded-[20px] md:rounded-[25px] flex flex-col items-center justify-center shadow-xl p-6  md:p-8 "
//         style={{
//           background:
//             "linear-gradient(to bottom, rgba(0, 88, 139, 0.2) 19.36%, rgba(0, 88, 139, 0.2) 19.36%)",
//         }}
//       >


//         <div className="">
//           <h2 className=" text-lg md:text-2xl pb-4 font-medium text-white  ">
//             Login to your account
//           </h2>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="flex flex-col w-full space-y-4"
//         >
//           <div className="relative">
//             <IoMdContact className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#00588B]" />
//             <input
//               id="email"
//               label="Email"
//               name="email"
//               type="email"
//               placeholder="email"
//               required
//               className="w-full h-[50px] px-12 py-2 border bg-[#FFFFFF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00588B]"
//             />
//           </div>
//           <div className="relative">
//             <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
//               {showPassword ? (
//                 <IoMdEyeOff
//                   className="w-6 h-6 mb-4 text-[#00588B] cursor-pointer"
//                   onClick={() => setShowPassword(!showPassword)}
//                 />
//               ) : (
//                 <IoMdEye
//                   className="w-6 h-6 mb-4 text-[#00588B] cursor-pointer"
//                   onClick={() => setShowPassword(!showPassword)}
//                 />
//               )}
//             </div>
//             <input
//               type={showPassword ? "text" : "password"}
//               id="password"
//               name="password"
//               label="Password"
//               placeholder="password"
//               required
//               className="w-full h-[50px] pl-12 pr-4 border bg-[#FFFFFF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00588B]"
//             />
//             <div className="text-sm text-white mt-2 text-right">
//               <Link
//                 to="/forget-password"
//                 className="hover:underline cursor-pointer"
//               >
//                 Forgot Password?
//               </Link>
//             </div>
//           </div>
//           {error && <p className="text-red-500 text-sm text-center">{error}</p>}
//           <button
//             type="submit"
//             className="w-full py-2 bg-[#FFFFFF] text-[#0098F1] transition duration-300 hover:bg-[#e0f7ff] focus:outline-none"
//           >
//             Log In
//           </button>
//         </form>
//         <p className="text-center text-white mt-4">
//           Don't have an account?{" "}
//           <Link to="/register" className="text-[#e0f7ff] hover:underline">
//             Register
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default HrLogin;




// import React, { useState } from "react";
// import { IoMdContact, IoMdEye, IoMdEyeOff } from "react-icons/io";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { login } from "../../../../store/slices/authSlice";
// import { toast } from "react-toastify";

// function HrLogin() {
//     const [showPassword, setShowPassword] = useState(false);
//     const [error, setError] = useState(null);
//     const [isLoading, setIsLoading] = useState(false);
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     // Helper function for redirection
//     const redirectUser = (role) => {
//         console.log('🔀 Redirecting user with role:', role);
        
//         switch (role) {
//             case 'super_admin':
//                 return "/hr";
//             case 'hr_admin':
//                 return "/hr";
//             case 'admin':
//                 return "/admin/dashboard";
//             case 'employee':
//                 return "/employee";
//             default:
//                 console.warn('⚠️ Unknown role, redirecting to /dashboard');
//                 return "/dashboard";
//         }
//     };

//     const handleSubmit = async (event) => {
//         event.preventDefault();
//         setIsLoading(true);
//         setError(null);

//         const formData = new FormData(event.currentTarget);
//         const userData = {
//             email: formData.get("email"),
//             password: formData.get("password"),
//         };

//         try {
//             // Dispatch login
//             const result = await dispatch(login(userData)).unwrap();
            
//             if (result.success) {
//                 toast.success("Login successful!");
//                 console.log('✅ Login successful, user:', result.user);
                
//                 // Redirect based on role
//                 const redirectPath = redirectUser(result.user?.role);
//                 navigate(redirectPath);
//             } else {
//                 throw new Error(result.message || "Login failed");
//             }
//         } catch (error) {
//             setError(error.message || "Invalid credentials. Please try again.");
//             toast.error(error.message || "Login failed!");
//             console.error('❌ Login error:', error);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     return (
//         <div className="bg-[#0098F1] w-screen h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
//             <div
//                 className="relative w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto min-h-[300px] sm:min-h-[350px] rounded-[20px] md:rounded-[25px] flex flex-col items-center justify-center shadow-xl p-6 md:p-8"
//                 style={{
//                     background:
//                         "linear-gradient(to bottom, rgba(0, 88, 139, 0.2) 19.36%, rgba(0, 88, 139, 0.2) 19.36%)",
//                 }}
//             >
//                 <div className="w-full text-center">
//                     <h2 className="text-lg md:text-2xl pb-4 font-medium text-white">
//                         Login to your account
//                     </h2>
//                 </div>
//                 <form
//                     onSubmit={handleSubmit}
//                     className="flex flex-col w-full space-y-4"
//                 >
//                     <div className="relative">
//                         <IoMdContact className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#00588B]" />
//                         <input
//                             id="email"
//                             name="email"
//                             type="email"
//                             placeholder="Email"
//                             required
//                             className="w-full h-[50px] px-12 py-2 border bg-[#FFFFFF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00588B]"
//                             disabled={isLoading}
//                         />
//                     </div>
//                     <div className="relative">
//                         <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
//                             {showPassword ? (
//                                 <IoMdEyeOff
//                                     className="w-6 h-6 text-[#00588B] cursor-pointer"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                 />
//                             ) : (
//                                 <IoMdEye
//                                     className="w-6 h-6 text-[#00588B] cursor-pointer"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                 />
//                             )}
//                         </div>
//                         <input
//                             type={showPassword ? "text" : "password"}
//                             id="password"
//                             name="password"
//                             placeholder="Password"
//                             required
//                             className="w-full h-[50px] pl-12 pr-4 border bg-[#FFFFFF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00588B]"
//                             disabled={isLoading}
//                         />
//                         <div className="text-sm text-white mt-2 text-right">
//                             <Link 
//                                 to="/forgot-password"
//                                 className="hover:underline cursor-pointer"
//                             >
//                                 Forgot Password?
//                             </Link>
//                         </div>
//                     </div>
//                     {error && <p className="text-red-500 text-sm text-center">{error}</p>}
//                     <button
//                         type="submit"
//                         disabled={isLoading}
//                         className="w-full py-3 bg-[#FFFFFF] text-[#0098F1] font-medium rounded-md transition duration-300 hover:bg-[#e0f7ff] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                         {isLoading ? "Logging in..." : "Log In"}
//                     </button>
//                 </form>
//                 <p className="text-center text-white mt-4">
//                     Don't have an account?{" "}
//                     <Link to="/register" className="text-[#e0f7ff] hover:underline">
//                         Register
//                     </Link>
//                 </p>
//             </div>
//         </div>
//     );
// }

// export default HrLogin;




// import React, { useState } from "react";
// import { IoMdContact, IoMdEye, IoMdEyeOff } from "react-icons/io";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { login } from "../../../../store/slices/authSlice";
// import { toast } from "react-toastify";

// function HrLogin() {
//     const [showPassword, setShowPassword] = useState(false);
//     const [error, setError] = useState(null);
//     const [isLoading, setIsLoading] = useState(false);
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     // Helper function for redirection
//     const redirectUser = (role) => {
//         console.log('🔀 Redirecting user with role:', role);
        
//         // Make sure these roles match what your backend returns
//         const normalizedRole = role?.toLowerCase()?.trim();
        
//         switch (normalizedRole) {
//             case 'super_admin':
//             case 'superadmin':
//                 return "/hr";
//             case 'hr_admin':
//             case 'hradmin':
//                 return "/hr";
//             case 'admin':
//                 return "/admin/dashboard";
//             case 'employee':
//                 return "/employee/dashboard";
//             case 'hr':
//                 return "/hr";
//             case 'manager':
//                 return "/manager/dashboard";
//             default:
//                 console.warn('⚠️ Unknown role, redirecting to /dashboard');
//                 return "/dashboard";
//         }
//     };

//     const handleSubmit = async (event) => {
//         event.preventDefault();
//         setIsLoading(true);
//         setError(null);

//         const formData = new FormData(event.currentTarget);
//         const userData = {
//             email: formData.get("email").trim(),
//             password: formData.get("password"),
//         };

//         // Basic validation
//         if (!userData.email || !userData.password) {
//             setError("Please enter both email and password");
//             setIsLoading(false);
//             return;
//         }

//         try {
//             console.log('🔄 Attempting login with email:', userData.email);
            
//             // Dispatch login
//             const result = await dispatch(login(userData)).unwrap();
            
//             console.log('✅ Login dispatch result:', result);
            
//             // Check different possible response structures
//             if (result.success || result.token || result.user) {
//                 toast.success("Login successful!");
                
//                 // Extract user data from different possible response structures
//                 let user = result.user || result.data?.user || result.data;
//                 const token = result.token || result.data?.token;
                
//                 // If no user in response, try to get from localStorage
//                 if (!user) {
//                     const storedUser = localStorage.getItem('user');
//                     if (storedUser) {
//                         try {
//                             user = JSON.parse(storedUser);
//                         } catch (e) {
//                             console.error('Failed to parse stored user:', e);
//                         }
//                     }
//                 }
                
//                 console.log('✅ Login successful, user:', user);
//                 console.log('✅ Token:', token);
                
//                 // Get role from user object
//                 const userRole = user?.role || user?.user_role || user?.userRole || result.role;
//                 console.log('✅ Detected user role:', userRole);
                
//                 // Redirect based on role
//                 const redirectPath = redirectUser(userRole);
//                 console.log('✅ Redirecting to:', redirectPath);
                
//                 // Small delay to ensure state is updated
//                 setTimeout(() => {
//                     navigate(redirectPath, { replace: true });
//                 }, 100);
//             } else {
//                 throw new Error(result.message || "Login failed. Please check your credentials.");
//             }
//         } catch (error) {
//             console.error('❌ Login error:', error);
//             const errorMessage = error.message || 
//                                error.response?.data?.message || 
//                                "Invalid credentials. Please try again.";
//             setError(errorMessage);
//             toast.error(errorMessage);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     return (
//         <div className="bg-[#0098F1] w-screen h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
//             <div
//                 className="relative w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto min-h-[300px] sm:min-h-[350px] rounded-[20px] md:rounded-[25px] flex flex-col items-center justify-center shadow-xl p-6 md:p-8"
//                 style={{
//                     background:
//                         "linear-gradient(to bottom, rgba(0, 88, 139, 0.2) 19.36%, rgba(0, 88, 139, 0.2) 19.36%)",
//                 }}
//             >
//                 <div className="w-full text-center">
//                     <h2 className="text-lg md:text-2xl pb-4 font-medium text-white">
//                         Login to your account
//                     </h2>
//                 </div>
//                 <form
//                     onSubmit={handleSubmit}
//                     className="flex flex-col w-full space-y-4"
//                 >
//                     <div className="relative">
//                         <IoMdContact className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#00588B]" />
//                         <input
//                             id="email"
//                             name="email"
//                             type="email"
//                             placeholder="Email"
//                             required
//                             className="w-full h-[50px] px-12 py-2 border bg-[#FFFFFF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00588B] focus:border-transparent"
//                             disabled={isLoading}
//                             autoComplete="email"
//                         />
//                     </div>
//                     <div className="relative">
//                         <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
//                             {showPassword ? (
//                                 <IoMdEyeOff
//                                     className="w-6 h-6 text-[#00588B] cursor-pointer hover:text-[#004080]"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     title="Hide password"
//                                 />
//                             ) : (
//                                 <IoMdEye
//                                     className="w-6 h-6 text-[#00588B] cursor-pointer hover:text-[#004080]"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     title="Show password"
//                                 />
//                             )}
//                         </div>
//                         <input
//                             type={showPassword ? "text" : "password"}
//                             id="password"
//                             name="password"
//                             placeholder="Password"
//                             required
//                             className="w-full h-[50px] pl-12 pr-4 border bg-[#FFFFFF] border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00588B] focus:border-transparent"
//                             disabled={isLoading}
//                             autoComplete="current-password"
//                         />
//                         <div className="text-sm text-white mt-2 text-right">
//                             <Link 
//                                 to="/forgot-password"
//                                 className="hover:underline cursor-pointer hover:text-[#e0f7ff] transition-colors duration-200"
//                             >
//                                 Forgot Password?
//                             </Link>
//                         </div>
//                     </div>
//                     {error && (
//                         <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-md text-sm">
//                             {error}
//                         </div>
//                     )}
//                     <button
//                         type="submit"
//                         disabled={isLoading}
//                         className={`w-full py-3 bg-[#FFFFFF] text-[#0098F1] font-medium rounded-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0098F1] ${
//                             isLoading 
//                                 ? 'opacity-50 cursor-not-allowed' 
//                                 : 'hover:bg-[#e0f7ff] hover:shadow-md transform hover:-translate-y-0.5'
//                         }`}
//                     >
//                         {isLoading ? (
//                             <span className="flex items-center justify-center">
//                                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-[#0098F1]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                                 </svg>
//                                 Logging in...
//                             </span>
//                         ) : "Log In"}
//                     </button>
//                 </form>
//                 <p className="text-center text-white mt-4">
//                     Don't have an account?{" "}
//                     <Link 
//                         to="/register" 
//                         className="text-[#e0f7ff] hover:underline font-medium transition-colors duration-200"
//                     >
//                         Register
//                     </Link>
//                 </p>
//                 <div className="mt-6 text-xs text-white/80 text-center">
//                     <p>© {new Date().getFullYear()} HRMS System. All rights reserved.</p>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default HrLogin;


// import React, { useState } from "react";
// import { IoMdContact, IoMdEye, IoMdEyeOff } from "react-icons/io";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { toast } from "react-toastify";
// import { login } from "../../../../store/slices/authSlice";

// function HrLogin() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const redirectUser = (role) => {
//     const r = String(role || "").toLowerCase().trim();
//     switch (r) {
//       case "super_admin":
//       case "superadmin":
//       case "hr_admin":
//       case "hradmin":
//       case "hr":
//         return "/hr";
//       case "admin":
//         return "/admin";
//       case "employee":
//         return "/employee";
//       default:
//         return "/";
//     }
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setIsLoading(true);
//     setError(null);

//     const formData = new FormData(event.currentTarget);
//     const payload = {
//       email: (formData.get("email") || "").toString().trim(),
//       password: (formData.get("password") || "").toString(),
//     };

//     if (!payload.email || !payload.password) {
//       setError("Please enter both email and password");
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const result = await dispatch(login(payload)).unwrap();
//       toast.success("Login successful!");
//       const path = redirectUser(result.user?.role);
//       setTimeout(() => navigate(path, { replace: true }), 100);
//     } catch (err) {
//       const msg =
//         typeof err === "string"
//           ? err
//           : err?.payload || err?.message || "Invalid credentials. Please try again.";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="bg-brand-gradient w-screen h-screen flex items-center justify-center px-4">
//       <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-8">
//         {/* Header */}
//         <div className="w-full text-center mb-6">
//           <h2 className="text-2xl font-bold text-slate-900">
//             Welcome back
//           </h2>
//           <p className="text-sm text-slate-500 mt-1">
//             Login to your account to continue
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="flex flex-col w-full space-y-4">
//           {/* Email */}
//           <div className="relative">
//             <IoMdContact className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
//             <input
//               id="email"
//               name="email"
//               type="email"
//               placeholder="Email"
//               required
//               className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               disabled={isLoading}
//               autoComplete="email"
//             />
//           </div>

//           {/* Password */}
//           <div className="relative">
//             <button
//               type="button"
//               className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-primary hover:opacity-70 transition-opacity"
//               onClick={() => setShowPassword((v) => !v)}
//               tabIndex={-1}
//               aria-label={showPassword ? "Hide password" : "Show password"}
//             >
//               {showPassword ? <IoMdEyeOff className="w-5 h-5" /> : <IoMdEye className="w-5 h-5" />}
//             </button>
//             <input
//               type={showPassword ? "text" : "password"}
//               id="password"
//               name="password"
//               placeholder="Password"
//               required
//               className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               disabled={isLoading}
//               autoComplete="current-password"
//             />
//           </div>

//           {/* Error */}
//           {error && (
//             <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2.5 rounded-lg text-sm flex items-start gap-2">
//               <span className="font-bold">!</span>
//               <span>{error}</span>
//             </div>
//           )}

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm disabled:opacity-60 flex items-center justify-center gap-2"
//           >
//             {isLoading ? (
//               <>
//                 <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
//                 Logging in...
//               </>
//             ) : "Log In"}
//           </button>
//         </form>

//         <div className="mt-6 text-xs text-slate-400 text-center">
//           <p>© {new Date().getFullYear()} HRMS System. All rights reserved.</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HrLogin;






// import React, { useState } from "react";
// import { IoMdContact, IoMdEye, IoMdEyeOff } from "react-icons/io";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { toast } from "react-toastify";
// import { login } from "../../../../store/slices/authSlice";

// function HrLogin() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const redirectUser = (role) => {
//     const r = String(role || "").toLowerCase().trim();
//     switch (r) {
//       case "super_admin":
//       case "superadmin":
//         return "/super_admin"; // ✅ FIXED: Super Admins go to the Platform Portal
//       case "hr_admin":
//       case "hradmin":
//       case "hr":
//         return "/hr"; // Company HR goes to HR Dashboard
//       case "admin":
//         return "/admin"; // Company Admin goes to Admin Dashboard
//       case "employee":
//         return "/employee"; // Employee goes to Employee Portal
//       default:
//         return "/";
//     }
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setIsLoading(true);
//     setError(null);

//     const formData = new FormData(event.currentTarget);
//     const payload = {
//       email: (formData.get("email") || "").toString().trim(),
//       password: (formData.get("password") || "").toString(),
//     };

//     if (!payload.email || !payload.password) {
//       setError("Please enter both email and password");
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const result = await dispatch(login(payload)).unwrap();
//       toast.success("Login successful!");
//       const path = redirectUser(result.user?.role);
//       setTimeout(() => navigate(path, { replace: true }), 100);
//     } catch (err) {
//       const msg =
//         typeof err === "string"
//           ? err
//           : err?.payload || err?.message || "Invalid credentials. Please try again.";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="bg-brand-gradient w-screen h-screen flex items-center justify-center px-4">
//       <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-8">
//         {/* Header */}
//         <div className="w-full text-center mb-6">
//           <h2 className="text-2xl font-bold text-slate-900">
//             Welcome back
//           </h2>
//           <p className="text-sm text-slate-500 mt-1">
//             Login to your account to continue
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="flex flex-col w-full space-y-4">
//           {/* Email */}
//           <div className="relative">
//             <IoMdContact className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
//             <input
//               id="email"
//               name="email"
//               type="email"
//               placeholder="Email"
//               required
//               className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               disabled={isLoading}
//               autoComplete="email"
//             />
//           </div>

//           {/* Password */}
//           <div className="relative">
//             <button
//               type="button"
//               className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-primary hover:opacity-70 transition-opacity"
//               onClick={() => setShowPassword((v) => !v)}
//               tabIndex={-1}
//               aria-label={showPassword ? "Hide password" : "Show password"}
//             >
//               {showPassword ? <IoMdEyeOff className="w-5 h-5" /> : <IoMdEye className="w-5 h-5" />}
//             </button>
//             <input
//               type={showPassword ? "text" : "password"}
//               id="password"
//               name="password"
//               placeholder="Password"
//               required
//               className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               disabled={isLoading}
//               autoComplete="current-password"
//             />
//           </div>

//           {/* Error */}
//           {error && (
//             <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2.5 rounded-lg text-sm flex items-start gap-2">
//               <span className="font-bold">!</span>
//               <span>{error}</span>
//             </div>
//           )}

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm disabled:opacity-60 flex items-center justify-center gap-2"
//           >
//             {isLoading ? (
//               <>
//                 <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
//                 Logging in...
//               </>
//             ) : "Log In"}
//           </button>
//         </form>

//         <div className="mt-6 text-xs text-slate-400 text-center">
//           <p>© {new Date().getFullYear()} HRMS System. All rights reserved.</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HrLogin;

import React, { useState } from "react";
import { IoMdContact, IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { login } from "../../../../store/slices/authSlice";

// 👇 Replace this with your actual logo path
import logo from "../../../../assets/logo/rubic.png";

function HrLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const redirectUser = (role) => {
    const r = String(role || "").toLowerCase().trim();
    switch (r) {
      case "super_admin":
      case "superadmin":
        return "/super_admin";
      case "hr_admin":
      case "hradmin":
      case "hr":
        return "/hr";
      case "admin":
        return "/admin";
      case "employee":
        return "/employee";
      default:
        return "/";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: (formData.get("email") || "").toString().trim(),
      password: (formData.get("password") || "").toString(),
    };

    if (!payload.email || !payload.password) {
      setError("Please enter both email and password");
      setIsLoading(false);
      return;
    }

    try {
      const result = await dispatch(login(payload)).unwrap();
      toast.success("Login successful!");
      const path = redirectUser(result.user?.role);
      setTimeout(() => navigate(path, { replace: true }), 100);
    } catch (err) {
      const msg =
        typeof err === "string"
          ? err
          : err?.payload || err?.message || "Invalid credentials. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-screen h-screen flex overflow-hidden bg-[#f0f4f8] selection:bg-teal-500/20">
      {/* 
        ===== BACKGROUND ===== 
        Light, airy background with soft brand-colored orbs.
      */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top-left soft blue glow */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#0a1f44] opacity-[0.08] blur-[120px] animate-pulse-slow" />
        {/* Bottom-right teal glow */}
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#14b8a6] opacity-[0.12] blur-[140px] animate-pulse-slower" />
        {/* Center accent glow */}
        <div className="absolute top-[30%] left-[40%] w-[30vw] h-[30vw] rounded-full bg-[#0f766e] opacity-[0.08] blur-[100px] animate-pulse-slow" />
        
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(10,31,68,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(10,31,68,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* ===== LEFT SIDE: Branding ===== */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-between p-12 xl:p-20">
        
         {/* Logo & Text Area - FIXED */}
        <div className="flex items-center gap-4">
          <img
            src={logo}
            alt="RubicHR Logo"
            className="h-[100px] w-auto object-contain mix-blend-multiply"
          />
          <div className="flex flex-col justify-center border-l-2 border-slate-300 pl-4">
            <h1 className="font-bold text-xl tracking-tight text-[#0a1f44]">HRMS</h1>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-600">
              Workforce Platform
            </p>
          </div>
        </div>

        {/* Hero content */}
        <div className="max-w-lg mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-white shadow-sm text-slate-600 text-xs font-medium mb-6 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.6)]" />
            Intelligent HR Management
          </div>
          
          <h2 className="text-4xl xl:text-5xl font-bold text-slate-900 leading-[1.15] tracking-tight">
            Manage your workforce
            <span className="block mt-2 bg-gradient-to-r from-[#0a1f44] to-[#0f766e] bg-clip-text text-transparent">
              with clarity & precision.
            </span>
          </h2>
          
          <p className="text-slate-600 mt-6 text-base leading-relaxed font-light">
            Attendance, payroll, leaves, and performance — everything your HR team needs, unified in one elegant, secure workspace.
          </p>

          {/* Feature bullets */}
          <ul className="mt-10 space-y-4">
            {[
              "Real-time attendance & leave tracking",
              "Automated payroll & compliance",
              "Role-based dashboards for every team",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shadow-sm">
                  <svg className="w-3.5 h-3.5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom footer */}
        <div className="text-slate-400 text-xs font-medium">
          <p>© {new Date().getFullYear()} RubicHR System. All rights reserved.</p>
        </div>
      </div>

      {/* ===== RIGHT SIDE: Login Form ===== */}
      <div className="relative z-10 w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-8 py-8">
        <div className="relative w-full max-w-[420px]">
          
          {/* Outer soft glow behind the card */}
          <div className="absolute -inset-1 rounded-[2rem] bg-white/40 blur-lg" />

          {/* Glass Card (Light Theme) */}
          <div className="relative w-full rounded-[2rem] bg-white/70 backdrop-blur-2xl border border-white/80 shadow-[0_20px_60px_-15px_rgba(10,31,68,0.1)] p-8 sm:p-10">
            
            {/* Inner top edge highlight */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent rounded-t-[2rem]" />

            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center mb-8">
              <img
                src={logo}
                alt="RubicHR Logo"
                className="h-10 w-auto object-contain mix-blend-multiply"
              />
            </div>

            {/* Header */}
            <div className="w-full text-left mb-8">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Sign In
              </h2>
              <p className="text-sm text-slate-500 mt-1.5 font-light">
                Enter your credentials to access your portal.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col w-full space-y-5">
              {/* Email */}
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center transition-colors duration-300">
                  <IoMdContact className="w-5 h-5 text-slate-400 group-focus-within:text-teal-600" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full h-13 pl-12 pr-4 bg-white/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 shadow-sm"
                  disabled={isLoading}
                  autoComplete="email"
                />
              </div>

              {/* Password */}
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center transition-colors duration-300">
                  <svg className="w-5 h-5 text-slate-400 group-focus-within:text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Password"
                  required
                  className="w-full h-13 pl-12 pr-12 bg-white/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 shadow-sm"
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <IoMdEyeOff className="w-5 h-5" /> : <IoMdEye className="w-5 h-5" />}
                </button>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-600 px-4 py-3 rounded-xl text-sm flex items-start gap-2.5 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-rose-200 flex items-center justify-center text-rose-700 font-bold text-xs mt-0.5">!</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button - Matches Logo Colors (Navy to Teal) */}
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full h-13 mt-2 rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_4px_20px_rgba(13,148,136,0.2)] hover:shadow-[0_4px_25px_rgba(13,148,136,0.4)] active:scale-[0.98]"
              >
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f44] via-[#0f766e] to-[#14b8a6] transition-all duration-300 group-hover:from-[#0d2857] group-hover:via-[#0d8a80] group-hover:to-[#1cc9b7]" />
                
                {/* Hover shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.2),transparent_70%)]" />
                
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-4.5 h-4.5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      Log In
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-xs text-slate-400 text-center lg:hidden">
              <p>© {new Date().getFullYear()} RubicHR System.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Global CSS for custom animations and heights */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50% { opacity: 0.12; transform: scale(1.05); }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.12; transform: scale(1); }
          50% { opacity: 0.18; transform: scale(1.08); }
        }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        .animate-pulse-slower { animation: pulse-slower 12s ease-in-out infinite; }
        .h-13 { height: 3.25rem; }
        .w-4\\.5 { width: 1.125rem; }
        .h-4\\.5 { height: 1.125rem; }
      `}</style>
    </div>
  );
}

export default HrLogin;