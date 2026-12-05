// import React, { useState } from "react";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { register } from "../../../../store/slices/authSlice";
// import { toast } from "react-toastify";

// function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("employee");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [validationErrors, setValidationErrors] = useState({});
  
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isLoading, error, user: currentUser } = useSelector((state) => state.auth);

//   // Get current user role
//   const currentUserRole = currentUser?.role;

//   // Role hierarchy - who can register what
//   const roleHierarchy = {
//     'super_admin': ['super_admin', 'hr_admin', 'admin', 'employee'],
//     'hr_admin': ['hr_admin', 'admin', 'employee'],
//     'admin': ['admin', 'employee'],
//     'employee': [] // Employees cannot register others
//   };

//   // Map frontend role names to backend role values
//   const roleMap = {
//     'superAdmin': 'super_admin',
//     'hrAdmin': 'hr_admin', 
//     'admin': 'admin',
//     'employee': 'employee'
//   };

//   // Reverse mapping for display
//   const reverseRoleMap = {
//     'super_admin': 'superAdmin',
//     'hr_admin': 'hrAdmin',
//     'admin': 'admin',
//     'employee': 'employee'
//   };

//   // Role display names
//   const roleDisplayNames = {
//     'superAdmin': 'Super Admin',
//     'hrAdmin': 'HR Admin', 
//     'admin': 'Admin',
//     'employee': 'Employee'
//   };

//   // Get available roles based on current user's permissions
//   const getAvailableRoles = () => {
//     if (!currentUser) {
//       // Public registration - only employee
//       return [
//         { value: 'employee', label: 'Employee', backendValue: 'employee' }
//       ];
//     }

//     const currentUserRole = currentUser.role;
//     const allowedBackendRoles = roleHierarchy[currentUserRole] || [];
    
//     // Convert backend roles to frontend options
//     return allowedBackendRoles.map(backendRole => {
//       const frontendValue = reverseRoleMap[backendRole] || backendRole;
//       return {
//         value: frontendValue,
//         label: roleDisplayNames[frontendValue] || backendRole,
//         backendValue: backendRole
//       };
//     });
//   };

//   const availableRoles = getAvailableRoles();
//   const isPublicRegistration = !currentUser;

//   const validateForm = () => {
//     const errors = {};
    
//     if (!name.trim()) {
//       errors.name = 'Name is required';
//     } else if (name.trim().length < 2) {
//       errors.name = 'Name must be at least 2 characters';
//     }
    
//     if (!email.trim()) {
//       errors.email = 'Email is required';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       errors.email = 'Invalid email format';
//     }
    
//     if (!password) {
//       errors.password = 'Password is required';
//     } else if (password.length < 6) {
//       errors.password = 'Password must be at least 6 characters';
//     } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
//       errors.password = 'Password must contain uppercase, lowercase and number';
//     }
    
//     if (!confirmPassword) {
//       errors.confirmPassword = 'Please confirm password';
//     } else if (password !== confirmPassword) {
//       errors.confirmPassword = 'Passwords do not match';
//     }
    
//     if (!role) {
//       errors.role = 'Please select a role';
//     }
    
//     return errors;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
    
//     // Clear previous errors
//     setValidationErrors({});
    
//     // Validate form
//     const errors = validateForm();
//     if (Object.keys(errors).length > 0) {
//       setValidationErrors(errors);
//       toast.error("Please fix the form errors");
//       return;
//     }
    
//     // Convert role to backend format
//     const backendRole = roleMap[role] || role;
    
//     const userData = {
//       name: name.trim(),
//       email: email.trim().toLowerCase(),
//       password,
//       role: backendRole,
//       confirmPassword
//     };

//     console.log("Registration request:", {
//       name: userData.name,
//       email: userData.email,
//       role: userData.role,
//       isPublicRegistration,
//       currentUser: currentUser ? {
//         id: currentUser.id,
//         role: currentUser.role
//       } : 'No user logged in'
//     });

//     try {
//       const result = await dispatch(register(userData)).unwrap();
      
//       if (result.success) {
//         toast.success(result.message || "Registration successful!");
        
//         // Show additional info if employee ID was generated
//         if (result.data?.employee_id) {
//           toast.info(`Employee ID: ${result.data.employee_id}`);
//         }
        
//         // Show success message for 2 seconds then redirect
//         setTimeout(() => {
//           if (currentUser) {
//             // If admin is registering, go back to admin dashboard
//             navigate("/admin/dashboard");
//           } else {
//             // If public registration, go to login
//             navigate("/login");
//           }
//         }, 2000);
//       }
//     } catch (error) {
//       console.error("Registration error:", error);
      
//       // Handle different error formats
//       if (error?.message) {
//         // Check for specific role errors
//         if (error.message.includes('Data truncated for column') || 
//             error.message.includes('Invalid role')) {
//           toast.error("Invalid role value. Valid roles: Super Admin, HR Admin, Admin, Employee");
//         } else if (error.message.includes('Email already')) {
//           toast.error("Email already registered. Please use a different email.");
//         } else {
//           toast.error(error.message);
//         }
//       } else if (typeof error === 'string') {
//         toast.error(error);
//       } else if (error?.errors) {
//         // Handle validation errors from backend
//         const backendErrors = {};
//         error.errors.forEach(err => {
//           backendErrors[err.field] = err.message;
//         });
//         setValidationErrors(backendErrors);
//         toast.error("Please fix the validation errors");
//       } else {
//         toast.error("Registration failed. Please try again.");
//       }
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setPasswordVisible(!passwordVisible);
//   };

//   const toggleConfirmPasswordVisibility = () => {
//     setConfirmPasswordVisible(!confirmPasswordVisible);
//   };

//   // Show loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#0098F1]">
//         <div className="text-center p-8 items-center border-white border-4 justify-center shadow-md rounded-xl">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
//           <h2 className="text-white text-lg font-semibold">
//             Registering user...
//           </h2>
//           <p className="text-white mt-2">Please wait while we create your account</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#0098F1] p-4">
//       <div
//         className="bg-gradient-to-b w-full max-w-xl rounded-3xl"
//         style={{
//           background:
//             "linear-gradient(180deg, rgba(0, 88, 139, 0.1936) 0%, rgba(0, 88, 139, 0.1936) 100%)",
//         }}
//       >
//         <div className="text-center py-8">
//           <h2 className="text-2xl font-medium text-white">
//             {isPublicRegistration ? "Create an Account" : "Register New User"}
//           </h2>
//           <p className="text-white mt-2">
//             {isPublicRegistration 
//               ? "Fill in your details to register as an employee" 
//               : `Registering new user (Logged in as: ${currentUser ? roleDisplayNames[reverseRoleMap[currentUser.role]] || currentUser.role : 'Admin'})`}
//           </p>
//         </div>
        
//         {error && typeof error === 'string' && (
//           <div className="mx-8 mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
//             {error}
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit} className="space-y-4 p-4 md:p-8">
//           <div>
//             <label htmlFor="role" className="block text-white text-sm font-medium mb-1">
//               Role *
//             </label>
//             <select
//               id="role"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all duration-200"
//               value={role}
//               onChange={(e) => {
//                 setRole(e.target.value);
//                 setValidationErrors(prev => ({...prev, role: null}));
//               }}
//               required
//               disabled={isLoading}
//             >
//               <option value="">Select Role</option>
//               {availableRoles.map((roleOption) => (
//                 <option key={roleOption.value} value={roleOption.value}>
//                   {roleOption.label}
//                 </option>
//               ))}
//             </select>
//             {validationErrors.role && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.role}</p>
//             )}
//             <p className="text-gray-200 text-xs mt-1">
//               {isPublicRegistration 
//                 ? "Public registration available for employees only"
//                 : `You can register: ${availableRoles.map(r => r.label).join(', ')}`}
//             </p>
//           </div>
          
//           <div>
//             <label htmlFor="name" className="block text-white text-sm font-medium mb-1">
//               Full Name *
//             </label>
//             <input
//               type="text"
//               id="name"
//               placeholder="Enter your full name"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all duration-200"
//               value={name}
//               onChange={(e) => {
//                 setName(e.target.value);
//                 setValidationErrors(prev => ({...prev, name: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             {validationErrors.name && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.name}</p>
//             )}
//           </div>
          
//           <div>
//             <label htmlFor="email" className="block text-white text-sm font-medium mb-1">
//               Email Address *
//             </label>
//             <input
//               type="email"
//               id="email"
//               placeholder="Enter your email address"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all duration-200"
//               value={email}
//               onChange={(e) => {
//                 setEmail(e.target.value);
//                 setValidationErrors(prev => ({...prev, email: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             {validationErrors.email && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.email}</p>
//             )}
//           </div>
          
//           <div className="relative">
//             <label htmlFor="password" className="block text-white text-sm font-medium mb-1">
//               Password *
//             </label>
//             <input
//               type={passwordVisible ? "text" : "password"}
//               id="password"
//               placeholder="Create a strong password"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white pr-12 transition-all duration-200"
//               value={password}
//               onChange={(e) => {
//                 setPassword(e.target.value);
//                 setValidationErrors(prev => ({...prev, password: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             <button
//               type="button"
//               className="absolute inset-y-0 right-3 flex items-center cursor-pointer focus:outline-none"
//               onClick={togglePasswordVisibility}
//               style={{ top: '25px' }}
//               disabled={isLoading}
//             >
//               {passwordVisible ? (
//                 <FaEyeSlash className="text-gray-500 hover:text-gray-700" />
//               ) : (
//                 <FaEye className="text-gray-500 hover:text-gray-700" />
//               )}
//             </button>
//             {validationErrors.password && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.password}</p>
//             )}
//             <div className="text-gray-200 text-xs mt-1 space-y-1">
//               <p>Password must contain:</p>
//               <ul className="list-disc list-inside pl-2">
//                 <li>At least 6 characters</li>
//                 <li>Uppercase letter (A-Z)</li>
//                 <li>Lowercase letter (a-z)</li>
//                 <li>Number (0-9)</li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="relative">
//             <label htmlFor="confirmPassword" className="block text-white text-sm font-medium mb-1">
//               Confirm Password *
//             </label>
//             <input
//               type={confirmPasswordVisible ? "text" : "password"}
//               id="confirmPassword"
//               placeholder="Re-enter your password"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white pr-12 transition-all duration-200"
//               value={confirmPassword}
//               onChange={(e) => {
//                 setConfirmPassword(e.target.value);
//                 setValidationErrors(prev => ({...prev, confirmPassword: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             <button
//               type="button"
//               className="absolute inset-y-0 right-3 flex items-center cursor-pointer focus:outline-none"
//               onClick={toggleConfirmPasswordVisibility}
//               style={{ top: '25px' }}
//               disabled={isLoading}
//             >
//               {confirmPasswordVisible ? (
//                 <FaEyeSlash className="text-gray-500 hover:text-gray-700" />
//               ) : (
//                 <FaEye className="text-gray-500 hover:text-gray-700" />
//               )}
//             </button>
//             {validationErrors.confirmPassword && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.confirmPassword}</p>
//             )}
//           </div>
          
//           <div className="pt-6">
//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full h-14 rounded-md text-white bg-blue-600 hover:bg-blue-700 font-semibold text-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center">
//                   <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                   Registering...
//                 </span>
//               ) : (
//                 "Register"
//               )}
//             </button>
//           </div>
          
//           <div className="text-center pt-2">
//             <p className="text-gray-200 text-sm">
//               By registering, you agree to our{" "}
//               <Link to="/terms" className="text-white underline hover:no-underline">
//                 Terms of Service
//               </Link>{" "}
//               and{" "}
//               <Link to="/privacy" className="text-white underline hover:no-underline">
//                 Privacy Policy
//               </Link>
//             </p>
//           </div>
//         </form>
        
//         <div className="text-center pb-8 space-y-2">
//           <p className="text-white">
//             Already have an account?{" "}
//             <Link to="/login" className="text-white font-semibold underline hover:no-underline">
//               Login here
//             </Link>
//           </p>
          
//           {!isPublicRegistration && currentUser && (
//             <p className="text-white">
//               <Link 
//                 to="/admin/dashboard" 
//                 className="text-white font-semibold underline hover:no-underline"
//               >
//                 ← Back to Dashboard
//               </Link>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register;







// import React, { useState } from "react";
// import { FaEye, FaEyeSlash, FaCheckCircle, FaIdCard, FaCopy } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { register } from "../../../../store/slices/authSlice";
// import { toast } from "react-toastify";

// function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("employee");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [validationErrors, setValidationErrors] = useState({});
//   const [registrationSuccess, setRegistrationSuccess] = useState(false);
//   const [registeredUserData, setRegisteredUserData] = useState(null);
  
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isLoading, error, user: currentUser } = useSelector((state) => state.auth);

//   // Get current user role
//   const currentUserRole = currentUser?.role;

//   // Role hierarchy - who can register what (UPDATED)
//   const roleHierarchy = {
//     'super_admin': ['super_admin', 'hr_admin', 'admin', 'employee'],
//     'hr_admin': ['employee'], // HR Admin can only register employees
//     'admin': ['employee'], // Admin can only register employees
//     'employee': [] // Employees cannot register others
//   };

//   // Map frontend role names to backend role values
//   const roleMap = {
//     'superAdmin': 'super_admin',
//     'hrAdmin': 'hr_admin', 
//     'admin': 'admin',
//     'employee': 'employee'
//   };

//   // Reverse mapping for display
//   const reverseRoleMap = {
//     'super_admin': 'superAdmin',
//     'hr_admin': 'hrAdmin',
//     'admin': 'admin',
//     'employee': 'employee'
//   };

//   // Role display names
//   const roleDisplayNames = {
//     'superAdmin': 'Super Admin',
//     'hrAdmin': 'HR Admin', 
//     'admin': 'Admin',
//     'employee': 'Employee'
//   };

//   // Get available roles based on current user's permissions
//   const getAvailableRoles = () => {
//     if (!currentUser) {
//       // Public registration - only employee
//       return [
//         { value: 'employee', label: 'Employee', backendValue: 'employee' }
//       ];
//     }

//     const currentUserRole = currentUser.role;
//     const allowedBackendRoles = roleHierarchy[currentUserRole] || [];
    
//     // Convert backend roles to frontend options
//     return allowedBackendRoles.map(backendRole => {
//       const frontendValue = reverseRoleMap[backendRole] || backendRole;
//       return {
//         value: frontendValue,
//         label: roleDisplayNames[frontendValue] || backendRole,
//         backendValue: backendRole
//       };
//     });
//   };

//   const availableRoles = getAvailableRoles();
//   const isPublicRegistration = !currentUser;

//   const validateForm = () => {
//     const errors = {};
    
//     if (!name.trim()) {
//       errors.name = 'Name is required';
//     } else if (name.trim().length < 2) {
//       errors.name = 'Name must be at least 2 characters';
//     }
    
//     if (!email.trim()) {
//       errors.email = 'Email is required';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       errors.email = 'Invalid email format';
//     }
    
//     if (!password) {
//       errors.password = 'Password is required';
//     } else if (password.length < 6) {
//       errors.password = 'Password must be at least 6 characters';
//     } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
//       errors.password = 'Password must contain uppercase, lowercase and number';
//     }
    
//     if (!confirmPassword) {
//       errors.confirmPassword = 'Please confirm password';
//     } else if (password !== confirmPassword) {
//       errors.confirmPassword = 'Passwords do not match';
//     }
    
//     if (!role) {
//       errors.role = 'Please select a role';
//     }
    
//     return errors;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
    
//     // Clear previous errors and success state
//     setValidationErrors({});
//     setRegistrationSuccess(false);
//     setRegisteredUserData(null);
    
//     // Validate form
//     const errors = validateForm();
//     if (Object.keys(errors).length > 0) {
//       setValidationErrors(errors);
//       toast.error("Please fix the form errors");
//       return;
//     }
    
//     // Convert role to backend format
//     const backendRole = roleMap[role] || role;
    
//     const userData = {
//       name: name.trim(),
//       email: email.trim().toLowerCase(),
//       password,
//       role: backendRole,
//       confirmPassword
//     };

//     console.log("Registration request:", {
//       name: userData.name,
//       email: userData.email,
//       role: userData.role,
//       isPublicRegistration,
//       currentUser: currentUser ? {
//         id: currentUser.id,
//         role: currentUser.role
//       } : 'No user logged in'
//     });

//     try {
//       const result = await dispatch(register(userData)).unwrap();
      
//       if (result.success) {
//         // Set success state with registered user data
//         setRegistrationSuccess(true);
//         setRegisteredUserData(result.data);
        
//         // Store registration details for display
//         const registrationDetails = {
//           name: name,
//           email: email,
//           role: roleDisplayNames[role] || role,
//           employeeId: result.data?.employee_id || 'Not Assigned',
//           registrationDate: new Date().toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric',
//             hour: '2-digit',
//             minute: '2-digit'
//           })
//         };
        
//         // Show success toast
//         toast.success(
//           <div>
//             <div className="font-bold">Registration Successful!</div>
//             {result.data?.employee_id && (
//               <div className="text-sm mt-1">
//                 Employee ID: <span className="font-mono font-bold">{result.data.employee_id}</span>
//               </div>
//             )}
//           </div>, 
//           { autoClose: 5000 }
//         );
        
//         // Reset form fields
//         setName("");
//         setEmail("");
//         setPassword("");
//         setConfirmPassword("");
//         setRole("employee");
        
//         // Auto redirect after 8 seconds if in success view
//         setTimeout(() => {
//           if (currentUser) {
//             navigate("/admin/dashboard");
//           } else {
//             navigate("/login");
//           }
//         }, 8000);
//       }
//     } catch (error) {
//       console.error("Registration error:", error);
      
//       // Handle different error formats
//       if (error?.message) {
//         // Check for specific role errors
//         if (error.message.includes('Data truncated for column') || 
//             error.message.includes('Invalid role')) {
//           toast.error("Invalid role value. Valid roles: Super Admin, HR Admin, Admin, Employee");
//         } else if (error.message.includes('Email already')) {
//           toast.error("Email already registered. Please use a different email.");
//         } else if (error.message.includes("don't have permission")) {
//           toast.error("You don't have permission to register this role.");
//         } else {
//           toast.error(error.message);
//         }
//       } else if (typeof error === 'string') {
//         toast.error(error);
//       } else if (error?.errors) {
//         // Handle validation errors from backend
//         const backendErrors = {};
//         error.errors.forEach(err => {
//           backendErrors[err.field] = err.message;
//         });
//         setValidationErrors(backendErrors);
//         toast.error("Please fix the validation errors");
//       } else {
//         toast.error("Registration failed. Please try again.");
//       }
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setPasswordVisible(!passwordVisible);
//   };

//   const toggleConfirmPasswordVisibility = () => {
//     setConfirmPasswordVisible(!confirmPasswordVisible);
//   };

//   const copyToClipboard = (text) => {
//     navigator.clipboard.writeText(text)
//       .then(() => {
//         toast.success("Copied to clipboard!");
//       })
//       .catch(err => {
//         console.error('Failed to copy: ', err);
//         toast.error("Failed to copy to clipboard");
//       });
//   };

//   // Show loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#0098F1]">
//         <div className="text-center p-8 items-center border-white border-4 justify-center shadow-md rounded-xl">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
//           <h2 className="text-white text-lg font-semibold">
//             Registering user...
//           </h2>
//           <p className="text-white mt-2">Please wait while we create your account</p>
//         </div>
//       </div>
//     );
//   }

//   // Show success view
//   if (registrationSuccess && registeredUserData) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#0098F1] p-4">
//         <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
//           {/* Success Header */}
//           <div className="bg-gradient-to-r from-green-500 to-emerald-600 py-8 px-6 text-center">
//             <div className="flex justify-center mb-4">
//               <div className="bg-white p-4 rounded-full">
//                 <FaCheckCircle className="text-5xl text-green-500" />
//               </div>
//             </div>
//             <h2 className="text-3xl font-bold text-white mb-2">
//               Registration Successful! 🎉
//             </h2>
//             <p className="text-white text-lg">
//               User account has been created successfully
//             </p>
//           </div>
          
//           {/* User Details Card */}
//           <div className="p-6 md:p-8">
//             <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-200">
//               <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
//                 <FaIdCard className="mr-2 text-blue-500" />
//                 User Registration Details
//               </h3>
              
//               <div className="space-y-4">
//                 {/* Employee ID Section - Highlighted */}
//                 {registeredUserData.employee_id && (
//                   <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
//                     <div className="flex justify-between items-center">
//                       <div>
//                         <p className="text-sm text-gray-600 font-medium">Employee ID</p>
//                         <p className="text-2xl font-bold text-gray-900 font-mono">
//                           {registeredUserData.employee_id}
//                         </p>
//                         <p className="text-xs text-gray-500 mt-1">
//                           Share this ID with the employee
//                         </p>
//                       </div>
//                       <button
//                         onClick={() => copyToClipboard(registeredUserData.employee_id)}
//                         className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg transition-colors"
//                       >
//                         <FaCopy />
//                         Copy
//                       </button>
//                     </div>
//                   </div>
//                 )}
                
//                 {/* User Details Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="bg-white p-4 rounded-lg border border-gray-200">
//                     <p className="text-sm text-gray-500">Full Name</p>
//                     <p className="text-lg font-semibold text-gray-800">{name}</p>
//                   </div>
                  
//                   <div className="bg-white p-4 rounded-lg border border-gray-200">
//                     <p className="text-sm text-gray-500">Email Address</p>
//                     <p className="text-lg font-semibold text-gray-800">{email}</p>
//                   </div>
                  
//                   <div className="bg-white p-4 rounded-lg border border-gray-200">
//                     <p className="text-sm text-gray-500">Role</p>
//                     <p className="text-lg font-semibold text-gray-800">
//                       <span className={`px-3 py-1 rounded-full text-sm font-medium ${
//                         role === 'employee' ? 'bg-blue-100 text-blue-800' :
//                         role === 'admin' ? 'bg-purple-100 text-purple-800' :
//                         role === 'hrAdmin' ? 'bg-green-100 text-green-800' :
//                         'bg-red-100 text-red-800'
//                       }`}>
//                         {roleDisplayNames[role] || role}
//                       </span>
//                     </p>
//                   </div>
                  
//                   <div className="bg-white p-4 rounded-lg border border-gray-200">
//                     <p className="text-sm text-gray-500">Registration Date</p>
//                     <p className="text-lg font-semibold text-gray-800">
//                       {new Date().toLocaleDateString('en-US', {
//                         weekday: 'long',
//                         year: 'numeric',
//                         month: 'long',
//                         day: 'numeric'
//                       })}
//                     </p>
//                   </div>
//                 </div>
                
//                 {/* Account Status */}
//                 <div className="bg-green-50 border border-green-200 rounded-lg p-4">
//                   <div className="flex items-center">
//                     <div className="flex-shrink-0">
//                       <FaCheckCircle className="h-6 w-6 text-green-500" />
//                     </div>
//                     <div className="ml-3">
//                       <h3 className="text-sm font-medium text-green-800">
//                         Account Status: Active
//                       </h3>
//                       <div className="mt-2 text-sm text-green-700">
//                         <p>
//                           The user account has been created successfully and is ready to use.
//                           {registeredUserData.employee_id && ' Employee ID has been assigned.'}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             {/* Next Steps & Actions */}
//             <div className="space-y-4">
//               <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//                 <h4 className="font-semibold text-blue-800 mb-2">Next Steps:</h4>
//                 <ul className="text-blue-700 space-y-1 list-disc list-inside">
//                   <li>Share the login credentials with the user</li>
//                   {registeredUserData.employee_id && (
//                     <li>Employee ID can be used for attendance and payroll</li>
//                   )}
//                   <li>User can now login with their email and password</li>
//                 </ul>
//               </div>
              
//               <div className="flex flex-col md:flex-row gap-3 pt-4">
//                 {currentUser ? (
//                   <>
//                     <button
//                       onClick={() => navigate("/admin/dashboard")}
//                       className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-[1.02]"
//                     >
//                       Go to Dashboard
//                     </button>
//                     <button
//                       onClick={() => {
//                         setRegistrationSuccess(false);
//                         setRegisteredUserData(null);
//                       }}
//                       className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-all duration-200"
//                     >
//                       Register Another User
//                     </button>
//                   </>
//                 ) : (
//                   <>
//                     <button
//                       onClick={() => navigate("/login")}
//                       className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-[1.02]"
//                     >
//                       Proceed to Login
//                     </button>
//                     <button
//                       onClick={() => {
//                         setRegistrationSuccess(false);
//                         setRegisteredUserData(null);
//                       }}
//                       className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-all duration-200"
//                     >
//                       Register Another Account
//                     </button>
//                   </>
//                 )}
//               </div>
              
//               <div className="text-center pt-4">
//                 <p className="text-gray-600 text-sm">
//                   Auto redirecting in <span className="font-bold text-blue-600">8 seconds</span>...
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Original registration form
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#0098F1] p-4">
//       <div
//         className="bg-gradient-to-b w-full max-w-xl rounded-3xl"
//         style={{
//           background:
//             "linear-gradient(180deg, rgba(0, 88, 139, 0.1936) 0%, rgba(0, 88, 139, 0.1936) 100%)",
//         }}
//       >
//         <div className="text-center py-8">
//           <h2 className="text-2xl font-medium text-white">
//             {isPublicRegistration ? "Create an Account" : "Register New User"}
//           </h2>
//           <p className="text-white mt-2">
//             {isPublicRegistration 
//               ? "Fill in your details to register as an employee" 
//               : `Registering new user (Logged in as: ${currentUser ? roleDisplayNames[reverseRoleMap[currentUser.role]] || currentUser.role : 'Admin'})`}
//           </p>
//         </div>
        
//         {error && typeof error === 'string' && (
//           <div className="mx-8 mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
//             {error}
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit} className="space-y-4 p-4 md:p-8">
//           <div>
//             <label htmlFor="role" className="block text-white text-sm font-medium mb-1">
//               Role *
//             </label>
//             <select
//               id="role"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all duration-200"
//               value={role}
//               onChange={(e) => {
//                 setRole(e.target.value);
//                 setValidationErrors(prev => ({...prev, role: null}));
//               }}
//               required
//               disabled={isLoading}
//             >
//               <option value="">Select Role</option>
//               {availableRoles.map((roleOption) => (
//                 <option key={roleOption.value} value={roleOption.value}>
//                   {roleOption.label}
//                 </option>
//               ))}
//             </select>
//             {validationErrors.role && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.role}</p>
//             )}
//             <p className="text-gray-200 text-xs mt-1">
//               {isPublicRegistration 
//                 ? "Public registration available for employees only"
//                 : `You can register: ${availableRoles.map(r => r.label).join(', ')}`}
//             </p>
//           </div>
          
//           <div>
//             <label htmlFor="name" className="block text-white text-sm font-medium mb-1">
//               Full Name *
//             </label>
//             <input
//               type="text"
//               id="name"
//               placeholder="Enter your full name"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all duration-200"
//               value={name}
//               onChange={(e) => {
//                 setName(e.target.value);
//                 setValidationErrors(prev => ({...prev, name: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             {validationErrors.name && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.name}</p>
//             )}
//           </div>
          
//           <div>
//             <label htmlFor="email" className="block text-white text-sm font-medium mb-1">
//               Email Address *
//             </label>
//             <input
//               type="email"
//               id="email"
//               placeholder="Enter your email address"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all duration-200"
//               value={email}
//               onChange={(e) => {
//                 setEmail(e.target.value);
//                 setValidationErrors(prev => ({...prev, email: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             {validationErrors.email && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.email}</p>
//             )}
//           </div>
          
//           <div className="relative">
//             <label htmlFor="password" className="block text-white text-sm font-medium mb-1">
//               Password *
//             </label>
//             <input
//               type={passwordVisible ? "text" : "password"}
//               id="password"
//               placeholder="Create a strong password"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white pr-12 transition-all duration-200"
//               value={password}
//               onChange={(e) => {
//                 setPassword(e.target.value);
//                 setValidationErrors(prev => ({...prev, password: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             <button
//               type="button"
//               className="absolute inset-y-0 right-3 flex items-center cursor-pointer focus:outline-none"
//               onClick={togglePasswordVisibility}
//               style={{ top: '25px' }}
//               disabled={isLoading}
//             >
//               {passwordVisible ? (
//                 <FaEyeSlash className="text-gray-500 hover:text-gray-700" />
//               ) : (
//                 <FaEye className="text-gray-500 hover:text-gray-700" />
//               )}
//             </button>
//             {validationErrors.password && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.password}</p>
//             )}
//             <div className="text-gray-200 text-xs mt-1 space-y-1">
//               <p>Password must contain:</p>
//               <ul className="list-disc list-inside pl-2">
//                 <li>At least 6 characters</li>
//                 <li>Uppercase letter (A-Z)</li>
//                 <li>Lowercase letter (a-z)</li>
//                 <li>Number (0-9)</li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="relative">
//             <label htmlFor="confirmPassword" className="block text-white text-sm font-medium mb-1">
//               Confirm Password *
//             </label>
//             <input
//               type={confirmPasswordVisible ? "text" : "password"}
//               id="confirmPassword"
//               placeholder="Re-enter your password"
//               className="w-full p-3 h-12 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white pr-12 transition-all duration-200"
//               value={confirmPassword}
//               onChange={(e) => {
//                 setConfirmPassword(e.target.value);
//                 setValidationErrors(prev => ({...prev, confirmPassword: null}));
//               }}
//               required
//               disabled={isLoading}
//             />
//             <button
//               type="button"
//               className="absolute inset-y-0 right-3 flex items-center cursor-pointer focus:outline-none"
//               onClick={toggleConfirmPasswordVisibility}
//               style={{ top: '25px' }}
//               disabled={isLoading}
//             >
//               {confirmPasswordVisible ? (
//                 <FaEyeSlash className="text-gray-500 hover:text-gray-700" />
//               ) : (
//                 <FaEye className="text-gray-500 hover:text-gray-700" />
//               )}
//             </button>
//             {validationErrors.confirmPassword && (
//               <p className="text-red-500 text-sm mt-1 animate-pulse">{validationErrors.confirmPassword}</p>
//             )}
//           </div>
          
//           <div className="pt-6">
//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full h-14 rounded-md text-white bg-blue-600 hover:bg-blue-700 font-semibold text-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center">
//                   <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                   Registering...
//                 </span>
//               ) : (
//                 "Register"
//               )}
//             </button>
//           </div>
          
//           <div className="text-center pt-2">
//             <p className="text-gray-200 text-sm">
//               By registering, you agree to our{" "}
//               <Link to="/terms" className="text-white underline hover:no-underline">
//                 Terms of Service
//               </Link>{" "}
//               and{" "}
//               <Link to="/privacy" className="text-white underline hover:no-underline">
//                 Privacy Policy
//               </Link>
//             </p>
//           </div>
//         </form>
        
//         <div className="text-center pb-8 space-y-2">
//           <p className="text-white">
//             Already have an account?{" "}
//             <Link to="/login" className="text-white font-semibold underline hover:no-underline">
//               Login here
//             </Link>
//           </p>
          
//           {!isPublicRegistration && currentUser && (
//             <p className="text-white">
//               <Link 
//                 to="/admin/dashboard" 
//                 className="text-white font-semibold underline hover:no-underline"
//               >
//                 ← Back to Dashboard
//               </Link>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register;


// import React, { useState } from "react";
// import { FaEye, FaEyeSlash, FaCheckCircle, FaIdCard, FaCopy } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { register } from "../../../../store/slices/authSlice";
// import { toast } from "react-toastify";

// function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("employee");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [validationErrors, setValidationErrors] = useState({});
//   const [registrationSuccess, setRegistrationSuccess] = useState(false);
//   const [registeredUserData, setRegisteredUserData] = useState(null);

//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isLoading, error, user: currentUser } = useSelector((state) => state.auth);

//   const roleHierarchy = {
//     super_admin: ["super_admin", "hr_admin", "admin", "employee"],
//     hr_admin: ["employee"],
//     admin: ["employee"],
//     employee: [],
//   };

//   const roleMap = {
//     superAdmin: "super_admin",
//     hrAdmin: "hr_admin",
//     admin: "admin",
//     employee: "employee",
//   };

//   const reverseRoleMap = {
//     super_admin: "superAdmin",
//     hr_admin: "hrAdmin",
//     admin: "admin",
//     employee: "employee",
//   };

//   const roleDisplayNames = {
//     superAdmin: "Super Admin",
//     hrAdmin: "HR Admin",
//     admin: "Admin",
//     employee: "Employee",
//   };

//   const getAvailableRoles = () => {
//     if (!currentUser) {
//       return [{ value: "employee", label: "Employee", backendValue: "employee" }];
//     }
//     const allowedBackendRoles = roleHierarchy[currentUser.role] || [];
//     return allowedBackendRoles.map((backendRole) => {
//       const frontendValue = reverseRoleMap[backendRole] || backendRole;
//       return {
//         value: frontendValue,
//         label: roleDisplayNames[frontendValue] || backendRole,
//         backendValue: backendRole,
//       };
//     });
//   };

//   const availableRoles = getAvailableRoles();
//   const isPublicRegistration = !currentUser;

//   const validateForm = () => {
//     const errors = {};
//     if (!name.trim()) errors.name = "Name is required";
//     else if (name.trim().length < 2) errors.name = "Name must be at least 2 characters";

//     if (!email.trim()) errors.email = "Email is required";
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email format";

//     if (!password) errors.password = "Password is required";
//     else if (password.length < 6) errors.password = "Password must be at least 6 characters";
//     else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password))
//       errors.password = "Password must contain uppercase, lowercase and number";

//     if (!confirmPassword) errors.confirmPassword = "Please confirm password";
//     else if (password !== confirmPassword) errors.confirmPassword = "Passwords do not match";

//     if (!role) errors.role = "Please select a role";

//     return errors;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setValidationErrors({});
//     setRegistrationSuccess(false);
//     setRegisteredUserData(null);

//     const errors = validateForm();
//     if (Object.keys(errors).length > 0) {
//       setValidationErrors(errors);
//       toast.error("Please fix the form errors");
//       return;
//     }

//     const backendRole = roleMap[role] || role;
//     const userData = {
//       name: name.trim(),
//       email: email.trim().toLowerCase(),
//       password,
//       role: backendRole,
//     };

//     try {
//       const result = await dispatch(register(userData)).unwrap();

//       setRegistrationSuccess(true);
//       setRegisteredUserData(result.data);

//       toast.success(
//         <div>
//           <div className="font-bold">Registration Successful!</div>
//           {result.data?.employee_id && (
//             <div className="text-sm mt-1">
//               Employee ID:{" "}
//               <span className="font-mono font-bold">{result.data.employee_id}</span>
//             </div>
//           )}
//         </div>,
//         { autoClose: 5000 }
//       );

//       setName("");
//       setEmail("");
//       setPassword("");
//       setConfirmPassword("");
//       setRole("employee");
//     } catch (err) {
//       let message = "Registration failed. Please try again.";
//       if (typeof err === "string") message = err;
//       else if (err?.message) message = err.message;

//       if (message.includes("already registered") || message.includes("Email already")) {
//         message = "Email already registered. Please use a different email.";
//       } else if (message.includes("permission")) {
//         message = "You don't have permission to register this role.";
//       } else if (message.includes("Public registration")) {
//         message = "Public registration is only available for employees.";
//       }

//       toast.error(message);
//     }
//   };

//   const copyToClipboard = (text) => {
//     navigator.clipboard
//       .writeText(text)
//       .then(() => toast.success("Copied to clipboard!"))
//       .catch(() => toast.error("Failed to copy"));
//   };

//   // ─── Loading ───
//   if (isLoading) {
//     return (
//       <div className="bg-brand-gradient min-h-screen flex items-center justify-center">
//         <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm">
//           <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
//           <h2 className="text-slate-800 text-lg font-bold">Registering user...</h2>
//           <p className="text-sm text-slate-500 mt-1">Please wait a moment</p>
//         </div>
//       </div>
//     );
//   }

//   // ─── Success ───
//   if (registrationSuccess && registeredUserData) {
//     return (
//       <div className="bg-brand-gradient min-h-screen flex items-center justify-center p-4">
//         <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
//           {/* Success header — semantic emerald */}
//           <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 py-8 px-6 text-center">
//             <div className="flex justify-center mb-4">
//               <div className="bg-white p-4 rounded-full">
//                 <FaCheckCircle className="text-5xl text-emerald-500" />
//               </div>
//             </div>
//             <h2 className="text-2xl font-bold text-white mb-1">Registration Successful!</h2>
//             <p className="text-emerald-50">User account has been created</p>
//           </div>

//           <div className="p-6 md:p-8">
//             <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
//                 <FaIdCard className="text-primary" />
//                 User Registration Details
//               </h3>

//               {registeredUserData.employee_id && (
//                 <div className="bg-primary-soft border-l-4 border-primary p-4 rounded-r-lg mb-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-xs text-slate-600 font-medium">Employee ID</p>
//                       <p className="text-2xl font-bold text-slate-900 font-mono mt-0.5">
//                         {registeredUserData.employee_id}
//                       </p>
//                     </div>
//                     <button
//                       onClick={() => copyToClipboard(registeredUserData.employee_id)}
//                       className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary-hover px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm shadow-primary-sm"
//                     >
//                       <FaCopy size={12} /> Copy
//                     </button>
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Full Name</p>
//                   <p className="text-base font-bold text-slate-900 mt-0.5">{registeredUserData.name}</p>
//                 </div>
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Email</p>
//                   <p className="text-base font-bold text-slate-900 mt-0.5 truncate">{registeredUserData.email}</p>
//                 </div>
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Role</p>
//                   <p className="text-base font-bold text-slate-900 mt-0.5 capitalize">{registeredUserData.role}</p>
//                 </div>
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Status</p>
//                   <p className="text-base font-bold text-emerald-600 mt-0.5">Active</p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row gap-3">
//               <button
//                 onClick={() => {
//                   if (currentUser?.role === "super_admin" || currentUser?.role === "hr_admin") {
//                     navigate("/hr");
//                   } else if (currentUser?.role === "admin") {
//                     navigate("/admin/dashboard");
//                   } else {
//                     navigate("/login");
//                   }
//                 }}
//                 className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground py-3 rounded-lg font-bold transition-colors shadow-sm shadow-primary-sm"
//               >
//                 {currentUser ? "Go to Dashboard" : "Proceed to Login"}
//               </button>
//               <button
//                 onClick={() => {
//                   setRegistrationSuccess(false);
//                   setRegisteredUserData(null);
//                 }}
//                 className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-lg font-bold transition-colors"
//               >
//                 Register Another
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ─── Form ───
//   return (
//     <div className="bg-brand-gradient min-h-screen flex items-center justify-center p-4">
//       <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden">
//         <div className="text-center py-6 px-6 border-b border-slate-100">
//           <h2 className="text-2xl font-bold text-slate-900">
//             {isPublicRegistration ? "Create an Account" : "Register New User"}
//           </h2>
//           <p className="text-sm text-slate-500 mt-1">
//             {isPublicRegistration
//               ? "Fill in your details to register as an employee"
//               : `Registering as ${currentUser?.role}`}
//           </p>
//         </div>

//         {error && typeof error === "string" && (
//           <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4 p-6">
//           {/* Role */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Role *</label>
//             <select
//               className="w-full h-12 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               value={role}
//               onChange={(e) => setRole(e.target.value)}
//               disabled={isLoading}
//             >
//               <option value="">Select Role</option>
//               {availableRoles.map((r) => (
//                 <option key={r.value} value={r.value}>
//                   {r.label}
//                 </option>
//               ))}
//             </select>
//             <p className="text-slate-500 text-xs mt-1">
//               {isPublicRegistration
//                 ? "Public registration available for employees only"
//                 : `You can register: ${availableRoles.map((r) => r.label).join(", ")}`}
//             </p>
//           </div>

//           {/* Name */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
//             <input
//               type="text"
//               className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               disabled={isLoading}
//               placeholder="Enter full name"
//             />
//             {validationErrors.name && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.name}</p>
//             )}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
//             <input
//               type="email"
//               className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               disabled={isLoading}
//               placeholder="Enter email"
//             />
//             {validationErrors.email && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.email}</p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
//             <div className="relative">
//               <input
//                 type={passwordVisible ? "text" : "password"}
//                 className="w-full h-12 px-4 pr-11 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 disabled={isLoading}
//                 placeholder="Create a strong password"
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
//                 onClick={() => setPasswordVisible((v) => !v)}
//               >
//                 {passwordVisible ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             {validationErrors.password && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.password}</p>
//             )}
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password *</label>
//             <div className="relative">
//               <input
//                 type={confirmPasswordVisible ? "text" : "password"}
//                 className="w-full h-12 px-4 pr-11 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 disabled={isLoading}
//                 placeholder="Re-enter password"
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
//                 onClick={() => setConfirmPasswordVisible((v) => !v)}
//               >
//                 {confirmPasswordVisible ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             {validationErrors.confirmPassword && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.confirmPassword}</p>
//             )}
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm disabled:opacity-60"
//           >
//             {isLoading ? "Registering..." : "Register"}
//           </button>
//         </form>

//         <div className="text-center pb-6 px-6">
//           <p className="text-sm text-slate-500">
//             Already have an account?{" "}
//             <Link to="/" className="text-primary font-bold hover:underline">
//               Login here
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register;












// import React, { useState } from "react";
// import { FaEye, FaEyeSlash, FaCheckCircle, FaIdCard, FaCopy } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { register } from "../../../../store/slices/authSlice";
// import { toast } from "react-toastify";

// function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("employee");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [validationErrors, setValidationErrors] = useState({});
//   const [registrationSuccess, setRegistrationSuccess] = useState(false);
//   const [registeredUserData, setRegisteredUserData] = useState(null);

//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isLoading, error, user: currentUser } = useSelector((state) => state.auth);

//   // Defines who can register whom
//   const roleHierarchy = {
//     super_admin: ["super_admin", "hr_admin", "admin", "employee"],
//     hr_admin: ["employee", "hr_manager", "hr"],
//     admin: ["employee","hr_manager", "hr"],
//     employee: [],
//   };

//   const roleMap = {
//     superAdmin: "super_admin",
//     hrAdmin: "hr_admin",
//     admin: "admin",
//     employee: "employee",
//   };

//   const reverseRoleMap = {
//     super_admin: "superAdmin",
//     hr_admin: "hrAdmin",
//     admin: "admin",
//     employee: "employee",
//   };

//   const roleDisplayNames = {
//     superAdmin: "Super Admin",
//     hrAdmin: "HR Admin",
//     admin: "Admin",
//     employee: "Employee",
//   };

//   const getAvailableRoles = () => {
//     // If not logged in (public register), only employee is allowed
//     if (!currentUser) {
//       return [{ value: "employee", label: "Employee", backendValue: "employee" }];
//     }
    
//     // If logged in, get allowed roles based on hierarchy
//     const allowedBackendRoles = roleHierarchy[currentUser.role] || [];
    
//     // A Super Admin registering someone via this page is likely a mistake (they should use Super Admin Dashboard),
//     // so we filter it to only allow employees and admins to prevent accidentally creating orphaned HR Admins.
//     if (currentUser.role === "super_admin") {
//        return [
//          { value: "employee", label: "Employee", backendValue: "employee" }
//        ];
//     }

//     return allowedBackendRoles.map((backendRole) => {
//       const frontendValue = reverseRoleMap[backendRole] || backendRole;
//       return {
//         value: frontendValue,
//         label: roleDisplayNames[frontendValue] || backendRole,
//         backendValue: backendRole,
//       };
//     });
//   };

//   const availableRoles = getAvailableRoles();
//   const isPublicRegistration = !currentUser;

//   const validateForm = () => {
//     const errors = {};
//     if (!name.trim()) errors.name = "Name is required";
//     else if (name.trim().length < 2) errors.name = "Name must be at least 2 characters";

//     if (!email.trim()) errors.email = "Email is required";
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email format";

//     if (!password) errors.password = "Password is required";
//     else if (password.length < 6) errors.password = "Password must be at least 6 characters";
//     else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password))
//       errors.password = "Password must contain uppercase, lowercase and number";

//     if (!confirmPassword) errors.confirmPassword = "Please confirm password";
//     else if (password !== confirmPassword) errors.confirmPassword = "Passwords do not match";

//     if (!role) errors.role = "Please select a role";

//     return errors;
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setValidationErrors({});
//     setRegistrationSuccess(false);
//     setRegisteredUserData(null);

//     const errors = validateForm();
//     if (Object.keys(errors).length > 0) {
//       setValidationErrors(errors);
//       toast.error("Please fix the form errors");
//       return;
//     }

//     const backendRole = roleMap[role] || role;
//     const userData = {
//       name: name.trim(),
//       email: email.trim().toLowerCase(),
//       password,
//       role: backendRole,
//     };

//     try {
//       const result = await dispatch(register(userData)).unwrap();

//       setRegistrationSuccess(true);
//       setRegisteredUserData(result.data);

//       toast.success(
//         <div>
//           <div className="font-bold">Registration Successful!</div>
//           {result.data?.employee_id && (
//             <div className="text-sm mt-1">
//               Employee ID:{" "}
//               <span className="font-mono font-bold">{result.data.employee_id}</span>
//             </div>
//           )}
//         </div>,
//         { autoClose: 5000 }
//       );

//       setName("");
//       setEmail("");
//       setPassword("");
//       setConfirmPassword("");
//       setRole("employee");
//     } catch (err) {
//       let message = "Registration failed. Please try again.";
//       if (typeof err === "string") message = err;
//       else if (err?.message) message = err.message;

//       if (message.includes("already registered") || message.includes("Email already")) {
//         message = "Email already registered. Please use a different email.";
//       } else if (message.includes("permission")) {
//         message = "You don't have permission to register this role.";
//       } else if (message.includes("Public registration")) {
//         message = "Public registration is only available for employees.";
//       }

//       toast.error(message);
//     }
//   };

//   const copyToClipboard = (text) => {
//     navigator.clipboard
//       .writeText(text)
//       .then(() => toast.success("Copied to clipboard!"))
//       .catch(() => toast.error("Failed to copy"));
//   };

//   // ─── Loading ───
//   if (isLoading) {
//     return (
//       <div className="bg-brand-gradient min-h-screen flex items-center justify-center">
//         <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm">
//           <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
//           <h2 className="text-slate-800 text-lg font-bold">Registering user...</h2>
//           <p className="text-sm text-slate-500 mt-1">Please wait a moment</p>
//         </div>
//       </div>
//     );
//   }

//   // ─── Success ───
//   if (registrationSuccess && registeredUserData) {
//     return (
//       <div className="bg-brand-gradient min-h-screen flex items-center justify-center p-4">
//         <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
//           {/* Success header — semantic emerald */}
//           <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 py-8 px-6 text-center">
//             <div className="flex justify-center mb-4">
//               <div className="bg-white p-4 rounded-full">
//                 <FaCheckCircle className="text-5xl text-emerald-500" />
//               </div>
//             </div>
//             <h2 className="text-2xl font-bold text-white mb-1">Registration Successful!</h2>
//             <p className="text-emerald-50">User account has been created</p>
//           </div>

//           <div className="p-6 md:p-8">
//             <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
//                 <FaIdCard className="text-primary" />
//                 User Registration Details
//               </h3>

//               {registeredUserData.employee_id && (
//                 <div className="bg-primary-soft border-l-4 border-primary p-4 rounded-r-lg mb-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-xs text-slate-600 font-medium">Employee ID</p>
//                       <p className="text-2xl font-bold text-slate-900 font-mono mt-0.5">
//                         {registeredUserData.employee_id}
//                       </p>
//                     </div>
//                     <button
//                       onClick={() => copyToClipboard(registeredUserData.employee_id)}
//                       className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary-hover px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm shadow-primary-sm"
//                     >
//                       <FaCopy size={12} /> Copy
//                     </button>
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Full Name</p>
//                   <p className="text-base font-bold text-slate-900 mt-0.5">{registeredUserData.name}</p>
//                 </div>
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Email</p>
//                   <p className="text-base font-bold text-slate-900 mt-0.5 truncate">{registeredUserData.email}</p>
//                 </div>
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Role</p>
//                   <p className="text-base font-bold text-slate-900 mt-0.5 capitalize">{registeredUserData.role}</p>
//                 </div>
//                 <div className="bg-white p-4 rounded-lg border border-slate-200">
//                   <p className="text-xs text-slate-500 font-medium">Status</p>
//                   <p className="text-base font-bold text-emerald-600 mt-0.5">Active</p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row gap-3">
//               <button
//                 onClick={() => {
//                   if (currentUser?.role === "super_admin") {
//                     navigate("/super_admin");
//                   } else if (currentUser?.role === "hr_admin") {
//                     navigate("/hr");
//                   } else if (currentUser?.role === "admin") {
//                     navigate("/admin/dashboard");
//                   } else {
//                     navigate("/login");
//                   }
//                 }}
//                 className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground py-3 rounded-lg font-bold transition-colors shadow-sm shadow-primary-sm"
//               >
//                 {currentUser ? "Go to Dashboard" : "Proceed to Login"}
//               </button>
//               <button
//                 onClick={() => {
//                   setRegistrationSuccess(false);
//                   setRegisteredUserData(null);
//                 }}
//                 className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-lg font-bold transition-colors"
//               >
//                 Register Another
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ─── Form ───
//   return (
//     <div className="bg-brand-gradient min-h-screen flex items-center justify-center p-4">
//       <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden">
//         <div className="text-center py-6 px-6 border-b border-slate-100">
//           <h2 className="text-2xl font-bold text-slate-900">
//             {isPublicRegistration ? "Create an Account" : "Register New User"}
//           </h2>
//           <p className="text-sm text-slate-500 mt-1">
//             {isPublicRegistration
//               ? "Fill in your details to register as an employee"
//               : `Registering as ${currentUser?.role}`}
//           </p>
//         </div>

//         {error && typeof error === "string" && (
//           <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4 p-6">
//           {/* Role */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Role *</label>
//             <select
//               className="w-full h-12 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               value={role}
//               onChange={(e) => setRole(e.target.value)}
//               disabled={isLoading}
//             >
//               <option value="">Select Role</option>
//               {availableRoles.map((r) => (
//                 <option key={r.value} value={r.value}>
//                   {r.label}
//                 </option>
//               ))}
//             </select>
//             <p className="text-slate-500 text-xs mt-1">
//               {isPublicRegistration
//                 ? "Public registration available for employees only"
//                 : `You can register: ${availableRoles.map((r) => r.label).join(", ")}`}
//             </p>
//           </div>

//           {/* Name */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
//             <input
//               type="text"
//               className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               disabled={isLoading}
//               placeholder="Enter full name"
//             />
//             {validationErrors.name && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.name}</p>
//             )}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
//             <input
//               type="email"
//               className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               disabled={isLoading}
//               placeholder="Enter email"
//             />
//             {validationErrors.email && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.email}</p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
//             <div className="relative">
//               <input
//                 type={passwordVisible ? "text" : "password"}
//                 className="w-full h-12 px-4 pr-11 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 disabled={isLoading}
//                 placeholder="Create a strong password"
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
//                 onClick={() => setPasswordVisible((v) => !v)}
//               >
//                 {passwordVisible ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             {validationErrors.password && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.password}</p>
//             )}
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password *</label>
//             <div className="relative">
//               <input
//                 type={confirmPasswordVisible ? "text" : "password"}
//                 className="w-full h-12 px-4 pr-11 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 disabled={isLoading}
//                 placeholder="Re-enter password"
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
//                 onClick={() => setConfirmPasswordVisible((v) => !v)}
//               >
//                 {confirmPasswordVisible ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             {validationErrors.confirmPassword && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.confirmPassword}</p>
//             )}
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-lg transition-colors shadow-md shadow-primary-sm disabled:opacity-60"
//           >
//             {isLoading ? "Registering..." : "Register"}
//           </button>
//         </form>

//         <div className="text-center pb-6 px-6">
//           <p className="text-sm text-slate-500">
//             Already have an account?{" "}
//             <Link to="/" className="text-primary font-bold hover:underline">
//               Login here
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register;'




// // src/.../auth/Register.jsx
// import React, { useState } from "react";
// import {
//   FaEye,
//   FaEyeSlash,
//   FaCheckCircle,
//   FaIdCard,
//   FaCopy,
//   FaUserPlus,
//   FaArrowLeft,
// } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { register, clearError } from "../../../../store/slices/authSlice";
// import { toast } from "react-toastify";

// function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("employee");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
//   const [validationErrors, setValidationErrors] = useState({});
//   const [registrationSuccess, setRegistrationSuccess] = useState(false);
//   const [registeredUserData, setRegisteredUserData] = useState(null);

//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isLoading, error, user: currentUser } = useSelector((state) => state.auth);

//   // ─────────────────────────────────────────────────────────────
//   // Role configuration — matches backend UserRole enum member names:
//   //   super_admin, company_admin, admin, hr, hr_admin, manager, employee
//   // roleHierarchy defines WHO can assign WHOM (backend member names).
//   // ─────────────────────────────────────────────────────────────
//   const roleHierarchy = {
//     super_admin: ["company_admin", "admin", "hr_admin", "hr", "manager", "employee"],
//     company_admin: ["admin", "hr_admin", "hr", "manager", "employee"],
//     admin: ["hr_admin", "hr", "manager", "employee"],
//     hr_admin: ["employee"],
//     hr: [],
//     manager: [],
//     employee: [],
//   };

//   const roleDisplayNames = {
//     super_admin: "Super Admin",
//     company_admin: "Company Admin",
//     admin: "Admin",
//     hr_admin: "HR Admin",
//     hr: "HR",
//     manager: "Manager",
//     employee: "Employee",
//   };

//   const getAvailableRoles = () => {
//     // Public / unauthenticated → employee only
//     if (!currentUser) {
//       return [{ value: "employee", label: "Employee" }];
//     }
//     const allowed = roleHierarchy[currentUser.role] || [];
//     return allowed.map((backendRole) => ({
//       value: backendRole,
//       label: roleDisplayNames[backendRole] || backendRole,
//     }));
//   };

//   const availableRoles = getAvailableRoles();
//   const isPublicRegistration = !currentUser;
//   const displayRole = (r) => roleDisplayNames[r] || r || "—";

//   // ── validation ───────────────────────────────────────────────
//   const validateForm = () => {
//     const errors = {};
//     if (!name.trim()) errors.name = "Name is required";
//     else if (name.trim().length < 2) errors.name = "Name must be at least 2 characters";

//     if (!email.trim()) errors.email = "Email is required";
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email format";

//     if (!password) errors.password = "Password is required";
//     else if (password.length < 6) errors.password = "Password must be at least 6 characters";
//     else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password))
//       errors.password = "Password must contain uppercase, lowercase and number";

//     if (!confirmPassword) errors.confirmPassword = "Please confirm password";
//     else if (password !== confirmPassword) errors.confirmPassword = "Passwords do not match";

//     if (!role) errors.role = "Please select a role";

//     return errors;
//   };

//   // ── submit ───────────────────────────────────────────────────
//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setValidationErrors({});
//     setRegistrationSuccess(false);
//     setRegisteredUserData(null);
//     if (error) dispatch(clearError());

//     const errors = validateForm();
//     if (Object.keys(errors).length > 0) {
//       setValidationErrors(errors);
//       toast.error("Please fix the form errors");
//       return;
//     }

//     // role is already the backend member name; authService uppercases to enum value.
//     const userData = {
//       name: name.trim(),
//       email: email.trim().toLowerCase(),
//       password,
//       role,
//     };

//     try {
//       const result = await dispatch(register(userData)).unwrap();

//       setRegistrationSuccess(true);
//       setRegisteredUserData(result.data);

//       toast.success(
//         <div>
//           <div className="font-bold">Registration Successful!</div>
//           {result.data?.employee_id && (
//             <div className="text-sm mt-1">
//               Employee ID:{" "}
//               <span className="font-mono font-bold">{result.data.employee_id}</span>
//             </div>
//           )}
//         </div>,
//         { autoClose: 5000 }
//       );

//       setName("");
//       setEmail("");
//       setPassword("");
//       setConfirmPassword("");
//       setRole("employee");
//     } catch (err) {
//       // authService.extractError already turned this into the real backend detail.
//       const message =
//         typeof err === "string"
//           ? err
//           : err?.message || "Registration failed. Please try again.";
//       toast.error(message);
//     }
//   };

//   const copyToClipboard = (text) => {
//     if (!text) return;
//     navigator.clipboard
//       .writeText(text)
//       .then(() => toast.success("Copied to clipboard!"))
//       .catch(() => toast.error("Failed to copy"));
//   };

//   // ─── Loading Screen ───
//   if (isLoading) {
//     return (
//       <div className="min-h-[80vh] flex items-center justify-center p-4">
//         <div className="bg-white/60 backdrop-blur-2xl border border-white/50 p-8 rounded-3xl shadow-xl text-center max-w-sm flex flex-col items-center">
//           <div className="w-12 h-12 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4" />
//           <h2 className="text-slate-800 text-lg font-bold">Registering user...</h2>
//           <p className="text-sm text-slate-500 mt-1">Please wait a moment</p>
//         </div>
//       </div>
//     );
//   }

//   // ─── Success Screen ───
//   if (registrationSuccess && registeredUserData) {
//     return (
//       <div className="min-h-[80vh] flex items-center justify-center p-4">
//         <div className="bg-white/70 backdrop-blur-2xl border border-white/60 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-emerald-500/90 to-emerald-600/90 py-8 px-6 text-center relative overflow-hidden">
//             <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
//             <div className="flex justify-center mb-4 relative z-10">
//               <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30">
//                 <FaCheckCircle className="text-5xl text-white drop-shadow-md" />
//               </div>
//             </div>
//             <h2 className="text-2xl font-bold text-white mb-1 relative z-10">
//               Registration Successful!
//             </h2>
//             <p className="text-emerald-50 relative z-10">User account has been created</p>
//           </div>

//           <div className="p-6 md:p-8">
//             <div className="bg-white/50 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/60 shadow-inner">
//               <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
//                 <FaIdCard className="text-[var(--primary)]" />
//                 User Registration Details
//               </h3>

//               {registeredUserData.employee_id && (
//                 <div className="bg-[rgba(var(--primary-rgb),0.08)] border-l-4 border-[var(--primary)] p-4 rounded-r-xl mb-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-xs text-slate-600 font-bold uppercase tracking-wider">
//                         Employee ID
//                       </p>
//                       <p className="text-2xl font-bold text-slate-900 font-mono mt-0.5">
//                         {registeredUserData.employee_id}
//                       </p>
//                     </div>
//                     <button
//                       onClick={() => copyToClipboard(registeredUserData.employee_id)}
//                       className="flex items-center gap-2 bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg"
//                     >
//                       <FaCopy size={12} /> Copy
//                     </button>
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="bg-white/70 p-4 rounded-xl border border-white/60">
//                   <p className="text-xs text-slate-500 font-bold uppercase">Full Name</p>
//                   <p className="text-base font-bold text-slate-900 mt-1 truncate">
//                     {registeredUserData.name}
//                   </p>
//                 </div>
//                 <div className="bg-white/70 p-4 rounded-xl border border-white/60">
//                   <p className="text-xs text-slate-500 font-bold uppercase">Email</p>
//                   <p className="text-base font-bold text-slate-900 mt-1 truncate">
//                     {registeredUserData.email}
//                   </p>
//                 </div>
//                 <div className="bg-white/70 p-4 rounded-xl border border-white/60">
//                   <p className="text-xs text-slate-500 font-bold uppercase">Role</p>
//                   <p className="text-base font-bold text-slate-900 mt-1">
//                     {displayRole(registeredUserData.role)}
//                   </p>
//                 </div>
//                 <div className="bg-white/70 p-4 rounded-xl border border-white/60">
//                   <p className="text-xs text-slate-500 font-bold uppercase">Status</p>
//                   <p className="text-base font-bold text-emerald-600 mt-1">Active</p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row gap-3">
//               <button
//                 onClick={() => {
//                   if (currentUser) {
//                     setRegistrationSuccess(false);
//                     setRegisteredUserData(null);
//                   } else {
//                     navigate("/login");
//                   }
//                 }}
//                 className="flex-1 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg"
//               >
//                 {currentUser ? "Register Another" : "Proceed to Login"}
//               </button>

//               {currentUser && (
//                 <button
//                   onClick={() => navigate(-1)}
//                   className="flex-1 bg-white/50 hover:bg-white/80 border border-white/60 text-slate-700 py-3 rounded-xl font-bold transition-all shadow-sm"
//                 >
//                   Back to Dashboard
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ─── Form UI ───
//   return (
//     <div className="min-h-[80vh] flex items-center justify-center p-4">
//       <div className="w-full max-w-xl bg-white/60 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] overflow-hidden">
//         <div className="text-center py-6 px-6 border-b border-white/40 relative">
//           {!isPublicRegistration && (
//             <button
//               onClick={() => navigate(-1)}
//               className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/50 hover:bg-white/80 text-slate-600 transition-colors"
//               title="Go back"
//             >
//               <FaArrowLeft size={14} />
//             </button>
//           )}
//           <h2 className="text-2xl font-bold text-slate-900 flex items-center justify-center gap-2">
//             <FaUserPlus className="text-[var(--primary)]" />
//             {isPublicRegistration ? "Create an Account" : "Register New User"}
//           </h2>
//           <p className="text-sm text-slate-500 mt-1">
//             {isPublicRegistration
//               ? "Fill in your details to register as an employee"
//               : `You are logged in as ${displayRole(currentUser?.role)}`}
//           </p>
//         </div>

//         {error && typeof error === "string" && error.trim() && (
//           <div className="mx-6 mt-4 p-3 bg-rose-50/80 border border-rose-200 text-rose-700 rounded-xl text-sm font-medium backdrop-blur-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
//           {/* Role */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
//               Role *
//             </label>
//             <select
//               className="w-full h-12 px-3 bg-white/50 border border-white/60 rounded-xl text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] transition-all backdrop-blur-sm shadow-sm"
//               value={role}
//               onChange={(e) => setRole(e.target.value)}
//               disabled={isLoading}
//             >
//               <option value="">Select Role</option>
//               {availableRoles.map((r) => (
//                 <option key={r.value} value={r.value}>
//                   {r.label}
//                 </option>
//               ))}
//             </select>
//             <p className="text-slate-500 text-[11px] mt-1.5 font-medium">
//               {isPublicRegistration
//                 ? "Public registration available for employees only"
//                 : `Allowed roles: ${availableRoles.map((r) => r.label).join(", ")}`}
//             </p>
//             {validationErrors.role && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.role}</p>
//             )}
//           </div>

//           {/* Name */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
//               Full Name *
//             </label>
//             <input
//               type="text"
//               className="w-full h-12 px-4 bg-white/50 border border-white/60 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] transition-all backdrop-blur-sm shadow-sm"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               disabled={isLoading}
//               placeholder="Enter full name"
//             />
//             {validationErrors.name && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.name}</p>
//             )}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
//               Email *
//             </label>
//             <input
//               type="email"
//               className="w-full h-12 px-4 bg-white/50 border border-white/60 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] transition-all backdrop-blur-sm shadow-sm"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               disabled={isLoading}
//               placeholder="Enter email address"
//             />
//             {validationErrors.email && (
//               <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.email}</p>
//             )}
//           </div>

//           {/* Password Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
//                 Password *
//               </label>
//               <div className="relative">
//                 <input
//                   type={passwordVisible ? "text" : "password"}
//                   className="w-full h-12 px-4 pr-11 bg-white/50 border border-white/60 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] transition-all backdrop-blur-sm shadow-sm"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   disabled={isLoading}
//                   placeholder="Create password"
//                 />
//                 <button
//                   type="button"
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[var(--primary)] transition-colors p-1"
//                   onClick={() => setPasswordVisible((v) => !v)}
//                 >
//                   {passwordVisible ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
//                 </button>
//               </div>
//               {validationErrors.password && (
//                 <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.password}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
//                 Confirm *
//               </label>
//               <div className="relative">
//                 <input
//                   type={confirmPasswordVisible ? "text" : "password"}
//                   className="w-full h-12 px-4 pr-11 bg-white/50 border border-white/60 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.2)] transition-all backdrop-blur-sm shadow-sm"
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                   disabled={isLoading}
//                   placeholder="Confirm password"
//                 />
//                 <button
//                   type="button"
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[var(--primary)] transition-colors p-1"
//                   onClick={() => setConfirmPasswordVisible((v) => !v)}
//                 >
//                   {confirmPasswordVisible ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
//                 </button>
//               </div>
//               {validationErrors.confirmPassword && (
//                 <p className="text-rose-500 text-xs mt-1 font-medium">
//                   {validationErrors.confirmPassword}
//                 </p>
//               )}
//             </div>
//           </div>

//           <div className="pt-2">
//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full h-12 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold rounded-xl transition-all shadow-lg shadow-[rgba(var(--primary-rgb),0.3)] disabled:opacity-60 disabled:shadow-none flex items-center justify-center gap-2"
//             >
//               {isLoading ? (
//                 <>
//                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   Registering...
//                 </>
//               ) : (
//                 <>
//                   <FaUserPlus size={14} />
//                   Register User
//                 </>
//               )}
//             </button>
//           </div>
//         </form>

//         {isPublicRegistration && (
//           <div className="text-center pb-6 px-6">
//             <p className="text-sm text-slate-600">
//               Already have an account?{" "}
//               <Link to="/login" className="text-[var(--primary)] font-bold hover:underline">
//                 Login here
//               </Link>
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Register;






// src/.../auth/Register.jsx
import React, { useState, useEffect } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaIdCard,
  FaCopy,
  FaUserPlus,
  FaArrowLeft,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register, clearError } from "../../../../store/slices/authSlice";
import { toast } from "react-toastify";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registeredUserData, setRegisteredUserData] = useState(null);
  const [activeUser, setActiveUser] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error, user: reduxUser } = useSelector((state) => state.auth);

  // ─────────────────────────────────────────────────────────────
  // FIX: Fallback to localStorage if Redux user is empty
  // ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (reduxUser) {
      setActiveUser(reduxUser);
    } else {
      const storedUser = localStorage.getItem("user") || localStorage.getItem("currentUser");
      if (storedUser) {
        try {
          setActiveUser(JSON.parse(storedUser));
        } catch (e) {
          console.error("Failed to parse stored user", e);
        }
      }
    }
  }, [reduxUser]);

  // ─────────────────────────────────────────────────────────────
  // Role configuration — matches backend UserRole enum member names:
  //   super_admin, company_admin, admin, hr, hr_admin, manager, employee
  // roleHierarchy defines WHO can assign WHOM (backend member names).
  // ─────────────────────────────────────────────────────────────
  const roleHierarchy = {
    super_admin: ["company_admin", "admin", "hr_admin", "hr", "manager", "employee"],
    company_admin: ["admin", "hr_admin", "hr", "manager", "employee"],
    admin: ["hr_admin", "hr", "manager", "employee"],
    hr_admin: ["employee"],
    hr: [],
    manager: [],
    employee: [],
  };

  const roleDisplayNames = {
    super_admin: "Super Admin",
    company_admin: "Company Admin",
    admin: "Admin",
    hr_admin: "HR Admin",
    hr: "HR",
    manager: "Manager",
    employee: "Employee",
  };

  const getAvailableRoles = () => {
    if (!activeUser) {
      return [{ value: "employee", label: "Employee" }];
    }
    // Normalize role (handle backend uppercase or spaces)
    const currentRole = String(activeUser.role || "").toLowerCase().replace(/\s+/g, "_");
    const allowed = roleHierarchy[currentRole] || [];
    
    // If the user's role isn't in hierarchy (edge case), default to employee
    if (allowed.length === 0 && currentRole !== "super_admin") {
       return [{ value: "employee", label: "Employee" }];
    }

    return allowed.map((backendRole) => ({
      value: backendRole,
      label: roleDisplayNames[backendRole] || backendRole,
    }));
  };

  const availableRoles = getAvailableRoles();
  const isPublicRegistration = !activeUser;
  const displayRole = (r) => roleDisplayNames[r] || r || "—";

  // ── validation ───────────────────────────────────────────────
  const validateForm = () => {
    const errors = {};
    if (!name.trim()) errors.name = "Name is required";
    else if (name.trim().length < 2) errors.name = "Name must be at least 2 characters";

    if (!email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email format";

    if (!password) errors.password = "Password is required";
    else if (password.length < 6) errors.password = "Password must be at least 6 characters";
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password))
      errors.password = "Password must contain uppercase, lowercase and number";

    if (!confirmPassword) errors.confirmPassword = "Please confirm password";
    else if (password !== confirmPassword) errors.confirmPassword = "Passwords do not match";

    if (!role) errors.role = "Please select a role";

    return errors;
  };

  // ── submit ───────────────────────────────────────────────────
  const handleSubmit = async (event) => {
    event.preventDefault();
    setValidationErrors({});
    setRegistrationSuccess(false);
    setRegisteredUserData(null);
    if (error) dispatch(clearError());

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      toast.error("Please fix the form errors");
      return;
    }

    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
    };

    try {
      const result = await dispatch(register(userData)).unwrap();

      setRegistrationSuccess(true);
      setRegisteredUserData(result.data);

      toast.success(
        <div>
          <div className="font-bold">Registration Successful!</div>
          {result.data?.employee_id && (
            <div className="text-sm mt-1">
              Employee ID:{" "}
              <span className="font-mono font-bold">{result.data.employee_id}</span>
            </div>
          )}
        </div>,
        { autoClose: 5000 }
      );

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setRole("employee");
    } catch (err) {
      const message =
        typeof err === "string"
          ? err
          : err?.message || "Registration failed. Please try again.";
      toast.error(message);
    }
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard
      .writeText(text)
      .then(() => toast.success("Copied to clipboard!"))
      .catch(() => toast.error("Failed to copy"));
  };

  const inputCls =
    "w-full h-12 px-4 rounded-xl outline-none transition-all text-sm border focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)]";
  const inputStyle = {
    background: "var(--glass-hover)",
    borderColor: "var(--glass-border)",
    color: "var(--glass-text)",
  };

  // ─── Loading Screen ───
  if (isLoading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div
          className="p-8 rounded-3xl shadow-xl text-center max-w-sm flex flex-col items-center border backdrop-blur-xl"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
        >
          <div className="w-12 h-12 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4" />
          <h2 className="text-lg font-bold" style={{ color: "var(--glass-text)" }}>
            Registering user...
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--glass-text-muted)" }}>
            Please wait a moment
          </p>
        </div>
      </div>
    );
  }

  // ─── Success Screen ───
  if (registrationSuccess && registeredUserData) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div
          className="w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border backdrop-blur-xl"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
        >
          <div className="py-8 px-6 text-center relative overflow-hidden" style={{ background: "var(--gradient)" }}>
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="flex justify-center mb-4 relative z-10">
              <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30">
                <FaCheckCircle className="text-5xl text-white drop-shadow-md" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1 relative z-10">
              Registration Successful!
            </h2>
            <p className="text-white/80 relative z-10">User account has been created</p>
          </div>

          <div className="p-6 md:p-8">
            <div
              className="rounded-2xl p-6 mb-6 border shadow-inner"
              style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--glass-text)" }}>
                <FaIdCard className="text-[var(--primary)]" />
                User Registration Details
              </h3>

              {registeredUserData.employee_id && (
                <div className="border-l-4 border-[var(--primary)] p-4 rounded-r-xl mb-4" style={{ background: "var(--glass-active)" }}>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--glass-text-muted)" }}>
                        Employee ID
                      </p>
                      <p className="text-2xl font-bold font-mono mt-0.5" style={{ color: "var(--glass-text)" }}>
                        {registeredUserData.employee_id}
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(registeredUserData.employee_id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all shadow-md hover:shadow-lg"
                      style={{ background: "var(--gradient)" }}
                    >
                      <FaCopy size={12} /> Copy
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", value: registeredUserData.name },
                  { label: "Email", value: registeredUserData.email },
                  { label: "Role", value: displayRole(registeredUserData.role) },
                  { label: "Status", value: "Active", isSuccess: true },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-xl border" style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}>
                    <p className="text-xs font-bold uppercase" style={{ color: "var(--glass-text-muted)" }}>{item.label}</p>
                    <p className={`text-base font-bold mt-1 truncate ${item.isSuccess ? "text-emerald-500" : ""}`} style={!item.isSuccess ? { color: "var(--glass-text)" } : {}}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-3">
              <button
                onClick={() => {
                  if (activeUser) {
                    setRegistrationSuccess(false);
                    setRegisteredUserData(null);
                  } else {
                    navigate("/login");
                  }
                }}
                className="flex-1 py-3 rounded-xl font-bold text-white transition-all shadow-md hover:shadow-lg"
                style={{ background: "var(--gradient)" }}
              >
                {activeUser ? "Register Another" : "Proceed to Login"}
              </button>

              {activeUser && (
                <button
                  onClick={() => navigate(-1)}
                  className="flex-1 py-3 rounded-xl font-bold transition-all shadow-sm border hover:bg-[var(--glass-active)]"
                  style={{ background: "var(--glass-hover)", color: "var(--glass-text)", borderColor: "var(--glass-border)" }}
                >
                  Back to Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── Form UI ───
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div
        className="w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border backdrop-blur-2xl"
        style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
      >
        <div className="text-center py-6 px-6 border-b relative" style={{ borderColor: "var(--glass-border)" }}>
          {!isPublicRegistration && (
            <button
              onClick={() => navigate(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-[var(--glass-hover)]"
              style={{ color: "var(--glass-text-muted)" }}
            >
              <FaArrowLeft size={14} />
            </button>
          )}
          <h2 className="text-2xl font-bold flex items-center justify-center gap-2" style={{ color: "var(--glass-text)" }}>
            <FaUserPlus className="text-[var(--primary)]" />
            {isPublicRegistration ? "Create an Account" : "Register New User"}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--glass-text-muted)" }}>
            {isPublicRegistration
              ? "Fill in your details to register as an employee"
              : `You are logged in as ${displayRole(activeUser?.role)}`}
          </p>
        </div>

        {error && typeof error === "string" && error.trim() && (
          <div className="mx-6 mt-4 p-3 bg-rose-500/10 border border-rose-500/30 text-rose-500 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
          {/* Role */}
          <div>
            <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: "var(--glass-text)" }}>
              Role *
            </label>
            <select
              className="w-full h-12 px-3 rounded-xl outline-none transition-all text-sm border focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)]"
              style={inputStyle}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={isLoading}
            >
              <option value="">Select Role</option>
              {availableRoles.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
            <p className="text-[11px] mt-1.5 font-medium" style={{ color: "var(--glass-text-muted)" }}>
              {isPublicRegistration
                ? "Public registration available for employees only"
                : `Allowed roles: ${availableRoles.map((r) => r.label).join(", ")}`}
            </p>
            {validationErrors.role && (
              <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.role}</p>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: "var(--glass-text)" }}>
              Full Name *
            </label>
            <input
              type="text"
              className={inputCls}
              style={inputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
              placeholder="Enter full name"
            />
            {validationErrors.name && (
              <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: "var(--glass-text)" }}>
              Email *
            </label>
            <input
              type="email"
              className={inputCls}
              style={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              placeholder="Enter email address"
            />
            {validationErrors.email && (
              <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.email}</p>
            )}
          </div>

          {/* Password Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: "var(--glass-text)" }}>
                Password *
              </label>
              <div className="relative">
                <input
                  type={passwordVisible ? "text" : "password"}
                  className={inputCls}
                  style={{ ...inputStyle, paddingRight: "2.5rem" }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  placeholder="Create password"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 transition-colors"
                  style={{ color: "var(--glass-text-muted)" }}
                  onClick={() => setPasswordVisible((v) => !v)}
                >
                  {passwordVisible ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              </div>
              {validationErrors.password && (
                <p className="text-rose-500 text-xs mt-1 font-medium">{validationErrors.password}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: "var(--glass-text)" }}>
                Confirm *
              </label>
              <div className="relative">
                <input
                  type={confirmPasswordVisible ? "text" : "password"}
                  className={inputCls}
                  style={{ ...inputStyle, paddingRight: "2.5rem" }}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                  placeholder="Confirm password"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 transition-colors"
                  style={{ color: "var(--glass-text-muted)" }}
                  onClick={() => setConfirmPasswordVisible((v) => !v)}
                >
                  {confirmPasswordVisible ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              </div>
              {validationErrors.confirmPassword && (
                <p className="text-rose-500 text-xs mt-1 font-medium">
                  {validationErrors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 font-bold rounded-xl transition-all shadow-lg disabled:opacity-60 disabled:shadow-none flex items-center justify-center gap-2 text-white"
              style={{ background: "var(--gradient)" }}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Registering...
                </>
              ) : (
                <>
                  <FaUserPlus size={14} />
                  Register User
                </>
              )}
            </button>
          </div>
        </form>

        {isPublicRegistration && (
          <div className="text-center pb-6 px-6">
            <p className="text-sm" style={{ color: "var(--glass-text-muted)" }}>
              Already have an account?{" "}
              <Link to="/login" className="text-[var(--primary)] font-bold hover:underline">
                Login here
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Register;