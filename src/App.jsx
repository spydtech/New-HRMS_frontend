// /* eslint-disable no-unused-vars */
// import React from "react";
// import { Routes, Route, BrowserRouter } from "react-router-dom";

// import Sidebar from "./components/Sidebar";

// // import AdminSideBar from "./admin/AdminSideBar";
// import EmployeeSideBar from "./employee/EmployeeSideBar";
// import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
// // import EmployeeLogin from "./employee/EmployeeLogin";
// import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
// import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
// import Register from "./components/hr/authentication/register/Register";
// import Options from "./optionsPages/Options";
// import AdminSideBar from "./admin/AdminSideBar";
// import AdminNavbar from "./admin/AdminNavBar";

// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/hr" element={<Sidebar />} />
//            <Route path="/hr/project-detail/:id" element={<Sidebar />} />
//           <Route path="/hr/*" element={<Sidebar />} />
//           <Route path="/admin" element={<AdminSideBar />} />
//           <Route path="/" element={<HrLogin />} />
//           {/* <Route path="/" element={<EmployeeLogin />} /> */}
//           <Route path="/register" element={<Register />} />
//           <Route path="/forget-password" element={<ForgotPassword />} />
//           <Route path="/*" element={<NotFoundPage />} />
//           <Route path="/employee" element={<EmployeeSideBar />} />
//           <Route path="/option" element={<Options />} />
//           <Route path="/admin" element={<AdminSideBar />} />
//           <Route path="/adminnavbar" element={<AdminNavbar />} />
//           {/* <Route path="/allemployees" element={<AllEmployees />} />
//           <Route path="/leaverequest" element={<LeaveRequest />} /> */}
//           {/* <Route path="/departmentlist" element={<DepartmentList />} /> */}
//           {/* <Route path="/new-employee" element={<NewEmployee />} />
//           <Route path="/add-department" element={<AddDepartment />} />
//           <Route path="/add-leavePage" element={<AddLeavePage />} />
//           <Route path="/edit-departmentList/:id" element={<EditDepartmentList />} />
//           <Route  path="/edit-employee/:id"  element={<EditEmployee />} />
//           <Route path="/edit-department" element={<EditDepartment />} /> */}
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;




// /* eslint-disable no-unused-vars */
// import React, { useMemo } from "react";
// import { Routes, Route, BrowserRouter, useLocation } from "react-router-dom";

// import Sidebar from "./components/Sidebar";
// import EmployeeSideBar from "./employee/EmployeeSideBar";
// import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
// import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
// import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
// import Register from "./components/hr/authentication/register/Register";
// import Options from "./optionsPages/Options";
// import AdminSideBar from "./admin/AdminSideBar";
// import AdminNavbar from "./admin/AdminNavBar";
// import { ThemeProvider } from "./context/ThemeContext";

// // Public hiring pages
// import {
//   CareersList,
//   JobApply,
//   ApplicationStatus,
// } from "./components/hr/hiring management/Careers";


// // Super Admin Pages
// import { PlatformShell } from "./super_admin/layout/PlatformShell";
// import SuperAdminLogin from "./super_admin/pages/Login";
// import SuperAdminDashboard from "./super_admin/pages/Dashboard";
// import SuperAdminCompanies from "./super_admin/pages/Companies";
// import SuperAdminCompanyDetail from "./super_admin/pages/CompanyDetail";
// import SuperAdminPlans from "./super_admin/pages/Plans";
// import SuperAdminSubscriptions from "./super_admin/pages/Subscriptions";
// import SuperAdminInvoices from "./super_admin/pages/Invoices";
// import SuperAdminPayments from "./super_admin/pages/Payments";
// import { ToastProvider } from "./super_admin/ui/Toast";

// // ─── Scope detection from current route ───────────────────────────
// const detectScope = (pathname) => {
//   if (pathname.startsWith("/employee")) return "employee";
//   if (pathname.startsWith("/admin")) return "admin";
//   if (pathname.startsWith("/super_admin")) return "super_admin";
//   return "hr"; // default — /hr/*, /, /register, /careers, etc.
// };

// // ─── Scoped theme wrapper ─────────────────────────────────────────
// function ThemedRoutes() {
//   const location = useLocation();
//   const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

//   // key={scope} forces a fresh ThemeProvider instance when switching
//   // between HR / Employee / Admin — guarantees clean, per-scope state
//   return (
//     <ThemeProvider key={scope} scope={scope}>
//       <Routes>
//         {/* ---------- Auth ---------- */}
//         <Route path="/" element={<HrLogin />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forget-password" element={<ForgotPassword />} />
//         <Route path="/option" element={<Options />} />

//         {/* ---------- HR ---------- */}
//         <Route path="/hr" element={<Sidebar />} />
//         <Route path="/hr/project-detail/:id" element={<Sidebar />} />
//         <Route path="/hr/*" element={<Sidebar />} />

//         {/* ---------- Admin ---------- */}
//         <Route path="/admin" element={<AdminSideBar />} />
//         <Route path="/adminnavbar" element={<AdminNavbar />} />

//         {/* ---------- Employee ---------- */}
//         <Route path="/employee" element={<EmployeeSideBar />} />

//         {/* ---------- Public careers (hiring) ---------- */}
//         <Route path="/careers" element={<CareersList />} />
//         <Route path="/careers/status/:token" element={<ApplicationStatus />} />
//         <Route path="/careers/:slug" element={<JobApply />} />

//         {/* ---------- Catch-all 404 (must be last) ---------- */}
//         <Route path="/*" element={<NotFoundPage />} />


//          {/* ---------- Super Admin ---------- */}
//         <Route path="/super_admin/login" element={<SuperAdminLogin />} />
//         <Route path="/super_admin" element={<RequireAuth><PlatformShell /></RequireAuth>}>
//           <Route index element={<SuperAdminDashboard />} />
//           <Route path="companies" element={<SuperAdminCompanies />} />
//           <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
//           <Route path="plans" element={<SuperAdminPlans />} />
//           <Route path="subscriptions" element={<SuperAdminSubscriptions />} />
//           <Route path="invoices" element={<SuperAdminInvoices />} />
//           <Route path="payments" element={<SuperAdminPayments />} />
//       </Routes>
//     </ThemeProvider>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <ThemedRoutes />
//     </BrowserRouter>
//   );
// }

// export default App;

/* eslint-disable no-unused-vars */




// import React, { useMemo } from "react";
// import { Routes, Route, BrowserRouter, useLocation, Navigate } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useSelector } from "react-redux";

// import Sidebar from "./components/Sidebar";
// import EmployeeSideBar from "./employee/EmployeeSideBar";
// import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
// import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
// import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
// import Register from "./components/hr/authentication/register/Register";
// import Options from "./optionsPages/Options";
// import AdminSideBar from "./admin/AdminSideBar";
// import AdminNavbar from "./admin/AdminNavBar";
// import { ThemeProvider } from "./context/ThemeContext";

// import { CareersList, JobApply, ApplicationStatus } from "./components/hr/hiring management/Careers";

// // Super Admin Pages
// import { PlatformShell } from "./super_admin/layout/PlatformShell";
// import SuperAdminLogin from "./super_admin/pages/Login";
// import SuperAdminDashboard from "./super_admin/pages/Dashboard";
// import SuperAdminCompanies from "./super_admin/pages/Companies";
// import SuperAdminCompanyDetail from "./super_admin/pages/CompanyDetail";
// import SuperAdminPlans from "./super_admin/pages/Plans";
// import SuperAdminSubscriptions from "./super_admin/pages/Subscriptions";
// import SuperAdminInvoices from "./super_admin/pages/Invoices";
// import SuperAdminPayments from "./super_admin/pages/Payments";
// import { ToastProvider } from "./super_admin/ui/Toast";

// const qc = new QueryClient({
//   defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
// });

// const detectScope = (pathname) => {
//   if (pathname.startsWith("/employee")) return "employee";
//   if (pathname.startsWith("/admin")) return "admin";
//   if (pathname.startsWith("/super_admin")) return "super_admin";
//   return "hr"; 
// };

// function RequireAuth({ children }) {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
//   const location = useLocation();
//   const hasToken = localStorage.getItem("token") || localStorage.getItem("employeeJwt");

//   if (!isAuthenticated && !hasToken) {
//     return <Navigate to="/super_admin/login" state={{ from: location }} replace />;
//   }
//   return children;
// }

// function ThemedRoutes() {
//   const location = useLocation();
//   const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

//   return (
//     <ThemeProvider key={scope} scope={scope}>
//       <Routes>
//         <Route path="/" element={<HrLogin />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forget-password" element={<ForgotPassword />} />
//         <Route path="/option" element={<Options />} />

//         <Route path="/hr/*" element={<Sidebar />} />
//         <Route path="/admin" element={<AdminSideBar />} />
//         <Route path="/adminnavbar" element={<AdminNavbar />} />
//         <Route path="/employee" element={<EmployeeSideBar />} />

//         <Route path="/careers" element={<CareersList />} />
//         <Route path="/careers/status/:token" element={<ApplicationStatus />} />
//         <Route path="/careers/:slug" element={<JobApply />} />

//         {/* Super Admin Routing */}
//         <Route path="/super_admin/login" element={<SuperAdminLogin />} />
//         <Route path="/super_admin" element={<RequireAuth><PlatformShell /></RequireAuth>}>
//           <Route index element={<SuperAdminDashboard />} />
//           <Route path="companies" element={<SuperAdminCompanies />} />
//           <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
//           <Route path="plans" element={<SuperAdminPlans />} />
//           <Route path="subscriptions" element={<SuperAdminSubscriptions />} />
//           <Route path="invoices" element={<SuperAdminInvoices />} />
//           <Route path="payments" element={<SuperAdminPayments />} />
//         </Route>

//         <Route path="/*" element={<NotFoundPage />} />
//       </Routes>
//     </ThemeProvider>
//   );
// }

// function App() {
//   return (
//     <QueryClientProvider client={qc}>
//       <ToastProvider>
//         <BrowserRouter>
//           <ThemedRoutes />
//         </BrowserRouter>
//       </ToastProvider>
//     </QueryClientProvider>
//   );
// }

// export default App;





// // src/App.jsx
// import React, { useMemo } from "react";
// import { Routes, Route, BrowserRouter, useLocation, Navigate } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useSelector } from "react-redux";

// import Sidebar from "./components/Sidebar";
// import EmployeeSideBar from "./employee/EmployeeSideBar";
// import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
// import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
// import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
// import Register from "./components/hr/authentication/register/Register";
// import Options from "./optionsPages/Options";
// import AdminSideBar from "./admin/AdminSideBar";
// import AdminNavbar from "./admin/AdminNavBar";
// import { ThemeProvider } from "./context/ThemeContext";
// import { PermissionsProvider } from "./context/PermissionsContext";

// import { CareersList, JobApply, ApplicationStatus } from "./components/hr/hiring management/Careers";

// import { PlatformShell } from "./super_admin/layout/PlatformShell";
// import SuperAdminLogin from "./super_admin/pages/Login";
// import SuperAdminDashboard from "./super_admin/pages/Dashboard";
// import SuperAdminCompanies from "./super_admin/pages/Companies";
// import SuperAdminCompanyDetail from "./super_admin/pages/CompanyDetail";
// import SuperAdminPlans from "./super_admin/pages/Plans";
// import SuperAdminSubscriptions from "./super_admin/pages/Subscriptions";
// import SuperAdminInvoices from "./super_admin/pages/Invoices";
// import SuperAdminPayments from "./super_admin/pages/Payments";
// import { ToastProvider } from "./super_admin/ui/Toast";

// const qc = new QueryClient({
//   defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
// });

// const detectScope = (pathname) => {
//   if (pathname.startsWith("/employee")) return "employee";
//   if (pathname.startsWith("/admin")) return "admin";
//   if (pathname.startsWith("/super_admin")) return "super_admin";
//   return "hr";
// };

// function RequireAuth({ children }) {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
//   const location = useLocation();
//   const hasToken = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
//   if (!isAuthenticated && !hasToken) {
//     return <Navigate to="/super_admin/login" state={{ from: location }} replace />;
//   }
//   return children;
// }

// function HomeRedirect() {
//   let user = {};
//   try { user = JSON.parse(localStorage.getItem("user") || "{}") || {}; }
//   catch { user = {}; }
//   switch (user?.role) {
//     case "admin":
//     case "super_admin": return <Navigate to="/admin" replace />;
//     case "hr_admin":    return <Navigate to="/hr" replace />;
//     default:            return <Navigate to="/employee" replace />;
//   }
// }

// function ThemedRoutes() {
//   const location = useLocation();
//   const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

//   return (
//     <ThemeProvider key={scope} scope={scope}>
//       <Routes>
//         <Route path="/" element={<HomeRedirect />} />
//         <Route path="/login" element={<HrLogin />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forget-password" element={<ForgotPassword />} />
//         <Route path="/option" element={<Options />} />

//         <Route path="/hr/*" element={<Sidebar />} />
//         <Route path="/admin" element={<AdminSideBar />} />
//         <Route path="/adminnavbar" element={<AdminNavbar />} />
//         <Route path="/employee" element={<EmployeeSideBar />} />

//         <Route path="/careers" element={<CareersList />} />
//         <Route path="/careers/status/:token" element={<ApplicationStatus />} />
//         <Route path="/careers/:slug" element={<JobApply />} />

//         <Route path="/super_admin/login" element={<SuperAdminLogin />} />
//         <Route path="/super_admin" element={<RequireAuth><PlatformShell /></RequireAuth>}>
//           <Route index element={<SuperAdminDashboard />} />
//           <Route path="companies" element={<SuperAdminCompanies />} />
//           <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
//           <Route path="plans" element={<SuperAdminPlans />} />
//           <Route path="subscriptions" element={<SuperAdminSubscriptions />} />
//           <Route path="invoices" element={<SuperAdminInvoices />} />
//           <Route path="payments" element={<SuperAdminPayments />} />
//         </Route>

//         <Route path="/*" element={<NotFoundPage />} />
//       </Routes>
//     </ThemeProvider>
//   );
// }

// function App() {
//   return (
//     <QueryClientProvider client={qc}>
//       <ToastProvider>
//         <BrowserRouter>
//           <PermissionsProvider>
//             <ThemedRoutes />
//           </PermissionsProvider>
//         </BrowserRouter>
//       </ToastProvider>
//     </QueryClientProvider>
//   );
// }

// export default App;





// // src/App.jsx
// import React, { useMemo } from "react";
// import { Routes, Route, BrowserRouter, useLocation, Navigate } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useSelector } from "react-redux";

// import Sidebar from "./components/Sidebar";
// import EmployeeSideBar from "./employee/EmployeeSideBar";
// import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
// import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
// import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
// import Register from "./components/hr/authentication/register/Register";
// import Options from "./optionsPages/Options";
// import AdminSideBar from "./admin/AdminSideBar";
// import AdminNavbar from "./admin/AdminNavBar";
// import { ThemeProvider } from "./context/ThemeContext";
// import { PermissionsProvider, usePermissionsContext } from "./context/PermissionsContext";

// import { CareersList, JobApply, ApplicationStatus } from "./components/hr/hiring management/Careers";

// import { PlatformShell } from "./super_admin/layout/PlatformShell";
// import SuperAdminLogin from "./super_admin/pages/Login";
// import SuperAdminDashboard from "./super_admin/pages/Dashboard";
// import SuperAdminCompanies from "./super_admin/pages/Companies";
// import SuperAdminCompanyDetail from "./super_admin/pages/CompanyDetail";
// import SuperAdminPlans from "./super_admin/pages/Plans";
// import SuperAdminSubscriptions from "./super_admin/pages/Subscriptions";
// import SuperAdminInvoices from "./super_admin/pages/Invoices";
// import SuperAdminPayments from "./super_admin/pages/Payments";
// import { ToastProvider } from "./super_admin/ui/Toast";

// const qc = new QueryClient({
//   defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
// });

// const detectScope = (pathname) => {
//   if (pathname.startsWith("/employee")) return "employee";
//   if (pathname.startsWith("/admin")) return "admin";
//   if (pathname.startsWith("/super_admin")) return "super_admin";
//   return "hr";
// };

// function RequireAuth({ children }) {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
//   const location = useLocation();
//   const hasToken = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
//   if (!isAuthenticated && !hasToken) {
//     return <Navigate to="/super_admin/login" state={{ from: location }} replace />;
//   }
//   return children;
// }

// function HomeRedirect() {
//   let user = {};
//   try { user = JSON.parse(localStorage.getItem("user") || "{}") || {}; }
//   catch { user = {}; }

//   const isAdmin = ["admin", "hr_admin", "super_admin"].includes(user?.role);
//   const viewMode = localStorage.getItem("view_mode");

//   if (isAdmin && viewMode !== "employee") return <Navigate to="/hr" replace />;
//   return <Navigate to="/employee" replace />;
// }

// /**
//  * Picks exactly one shell: HR Sidebar or Employee Sidebar.
//  * Prevents duplicate sidebars and hook-order errors.
//  */
// function AppShellRouter() {
//   const { activeView, role, loading } = usePermissionsContext();

//   if (loading) return null;

//   const isAdmin = ["admin", "hr_admin", "super_admin"].includes(role);
//   const wantsEmployee = activeView === "employee";

//   if (wantsEmployee) {
//     return <EmployeeSideBar isImpersonating={isAdmin} />;
//   }
//   return <Sidebar />;
// }

// function ThemedRoutes() {
//   const location = useLocation();
//   const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

//   return (
//     <ThemeProvider key={scope} scope={scope}>
//       <Routes>
//         <Route path="/" element={<HomeRedirect />} />
//         <Route path="/login" element={<HrLogin />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forget-password" element={<ForgotPassword />} />
//         <Route path="/option" element={<Options />} />

//         {/* Both /hr and /employee render AppShellRouter so the correct shell is chosen */}
//         <Route path="/hr/*" element={<AppShellRouter />} />
//         <Route path="/employee/*" element={<AppShellRouter />} />

//         <Route path="/admin" element={<AdminSideBar />} />
//         <Route path="/adminnavbar" element={<AdminNavbar />} />

//         <Route path="/careers" element={<CareersList />} />
//         <Route path="/careers/status/:token" element={<ApplicationStatus />} />
//         <Route path="/careers/:slug" element={<JobApply />} />

//         <Route path="/super_admin/login" element={<SuperAdminLogin />} />
//         <Route path="/super_admin" element={<RequireAuth><PlatformShell /></RequireAuth>}>
//           <Route index element={<SuperAdminDashboard />} />
//           <Route path="companies" element={<SuperAdminCompanies />} />
//           <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
//           <Route path="plans" element={<SuperAdminPlans />} />
//           <Route path="subscriptions" element={<SuperAdminSubscriptions />} />
//           <Route path="invoices" element={<SuperAdminInvoices />} />
//           <Route path="payments" element={<SuperAdminPayments />} />
//         </Route>

//         <Route path="/*" element={<NotFoundPage />} />
//       </Routes>
//     </ThemeProvider>
//   );
// }

// function App() {
//   return (
//     <QueryClientProvider client={qc}>
//       <ToastProvider>
//         <BrowserRouter>
//           <PermissionsProvider>
//             <ThemedRoutes />
//           </PermissionsProvider>
//         </BrowserRouter>
//       </ToastProvider>
//     </QueryClientProvider>
//   );
// }

// export default App;





// // src/App.jsx
// import React, { useMemo } from "react";
// import { Routes, Route, BrowserRouter, useLocation, Navigate } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useSelector } from "react-redux";

// import SideBar from "./components/Sidebar";
// import EmployeeSideBar from "./employee/EmployeeSideBar";
// import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
// import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
// import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
// import Register from "./components/hr/authentication/register/Register";
// import Options from "./optionsPages/Options";
// import AdminSideBar from "./admin/AdminSideBar";
// import AdminNavbar from "./admin/AdminNavBar";
// import { ThemeProvider } from "./context/ThemeContext";
// import { PermissionsProvider, usePermissionsContext } from "./context/PermissionsContext";

// import { CareersList, JobApply, ApplicationStatus } from "./components/hr/hiring management/Careers";

// import { PlatformShell } from "./super_admin/layout/PlatformShell";
// import SuperAdminLogin from "./super_admin/pages/Login";
// import SuperAdminDashboard from "./super_admin/pages/Dashboard";
// import SuperAdminCompanies from "./super_admin/pages/Companies";
// import SuperAdminCompanyDetail from "./super_admin/pages/CompanyDetail";
// import SuperAdminPlans from "./super_admin/pages/Plans";
// import SuperAdminSubscriptions from "./super_admin/pages/Subscriptions";
// import SuperAdminInvoices from "./super_admin/pages/Invoices";
// import SuperAdminPayments from "./super_admin/pages/Payments";
// import { ToastProvider } from "./super_admin/ui/Toast";

// const qc = new QueryClient({
//   defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
// });

// const detectScope = (pathname) => {
//   if (pathname.startsWith("/employee")) return "employee";
//   if (pathname.startsWith("/admin")) return "admin";
//   if (pathname.startsWith("/super_admin")) return "super_admin";
//   return "hr";
// };

// function RequireAuth({ children }) {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
//   const location = useLocation();
//   const hasToken = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
//   if (!isAuthenticated && !hasToken) {
//     return <Navigate to="/super_admin/login" state={{ from: location }} replace />;
//   }
//   return children;
// }

// function HomeRedirect() {
//   let user = {};
//   try { user = JSON.parse(localStorage.getItem("user") || "{}") || {}; }
//   catch { user = {}; }

//   const isAdmin = ["admin", "hr_admin", "super_admin"].includes(user?.role);
//   const viewMode = localStorage.getItem("view_mode");

//   if (isAdmin && viewMode !== "employee") return <Navigate to="/hr" replace />;
//   return <Navigate to="/employee" replace />;
// }

// /**
//  * Picks exactly one shell (HR or Employee). No hooks conflicts.
//  */
// function AppShellRouter() {
//   const { activeView, role, loading } = usePermissionsContext();

//   if (loading) return null;

//   const isAdmin = ["admin", "hr_admin", "super_admin"].includes(role);
//   const wantsEmployee = activeView === "employee";

//   if (wantsEmployee) {
//     return <EmployeeSideBar isImpersonating={isAdmin} />;
//   }
//   return <SideBar />;
// }

// function ThemedRoutes() {
//   const location = useLocation();
//   const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

//   return (
//     <ThemeProvider key={scope} scope={scope}>
//       <Routes>
//         <Route path="/" element={<HomeRedirect />} />
//         <Route path="/login" element={<HrLogin />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forget-password" element={<ForgotPassword />} />
//         <Route path="/option" element={<Options />} />

//         {/* Both /hr and /employee render AppShellRouter so the correct shell is chosen */}
//         <Route path="/hr/*" element={<AppShellRouter />} />
//         <Route path="/employee/*" element={<AppShellRouter />} />

//         <Route path="/admin" element={<AdminSideBar />} />
//         <Route path="/adminnavbar" element={<AdminNavbar />} />

//         <Route path="/careers" element={<CareersList />} />
//         <Route path="/careers/status/:token" element={<ApplicationStatus />} />
//         <Route path="/careers/:slug" element={<JobApply />} />

//         <Route path="/super_admin/login" element={<SuperAdminLogin />} />
//         <Route path="/super_admin" element={<RequireAuth><PlatformShell /></RequireAuth>}>
//           <Route index element={<SuperAdminDashboard />} />
//           <Route path="companies" element={<SuperAdminCompanies />} />
//           <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
//           <Route path="plans" element={<SuperAdminPlans />} />
//           <Route path="subscriptions" element={<SuperAdminSubscriptions />} />
//           <Route path="invoices" element={<SuperAdminInvoices />} />
//           <Route path="payments" element={<SuperAdminPayments />} />
//         </Route>

//         <Route path="/*" element={<NotFoundPage />} />
//       </Routes>
//     </ThemeProvider>
//   );
// }

// function App() {
//   return (
//     <QueryClientProvider client={qc}>
//       <ToastProvider>
//         <BrowserRouter>
//           <PermissionsProvider>
//             <ThemedRoutes />
//           </PermissionsProvider>
//         </BrowserRouter>
//       </ToastProvider>
//     </QueryClientProvider>
//   );
// }

// export default App;




// // src/App.jsx
// import React, { useMemo } from "react";
// import { Routes, Route, BrowserRouter, useLocation, Navigate } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { useSelector } from "react-redux";

// import SideBar from "./components/Sidebar";     // ← unified (was ./components/Sidebar for HR)
// import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
// import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
// import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
// import Register from "./components/hr/authentication/register/Register";
// import Options from "./optionsPages/Options";
// import { ThemeProvider } from "./context/ThemeContext";
// import { PermissionsProvider, usePermissionsContext } from "./context/PermissionsContext";

// import { CareersList, JobApply, ApplicationStatus } from "./components/hr/hiring management/Careers";

// import { PlatformShell } from "./super_admin/layout/PlatformShell";
// import SuperAdminLogin from "./super_admin/pages/Login";
// import SuperAdminDashboard from "./super_admin/pages/Dashboard";
// import SuperAdminCompanies from "./super_admin/pages/Companies";
// import SuperAdminCompanyDetail from "./super_admin/pages/CompanyDetail";
// import SuperAdminPlans from "./super_admin/pages/Plans";
// import SuperAdminSubscriptions from "./super_admin/pages/Subscriptions";
// import SuperAdminInvoices from "./super_admin/pages/Invoices";
// import SuperAdminPayments from "./super_admin/pages/Payments";
// import { ToastProvider } from "./super_admin/ui/Toast";

// const qc = new QueryClient({
//   defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
// });

// const detectScope = (pathname) => {
//   if (pathname.startsWith("/employee")) return "employee";
//   if (pathname.startsWith("/admin")) return "admin";
//   if (pathname.startsWith("/super_admin")) return "super_admin";
//   return "hr";
// };

// function RequireAuth({ children }) {
//   const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);
//   const location = useLocation();
//   const hasToken = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
//   if (!isAuthenticated && !hasToken) {
//     return <Navigate to="/super_admin/login" state={{ from: location }} replace />;
//   }
//   return children;
// }

// function HomeRedirect() {
//   let user = {};
//   try { user = JSON.parse(localStorage.getItem("user") || "{}") || {}; }
//   catch { user = {}; }

//   const role = String(user?.role || "").toLowerCase();
//   const isSuperAdmin = role === "super_admin";

//   if (isSuperAdmin) return <Navigate to="/super_admin" replace />;
//   if (role === "employee") return <Navigate to="/employee" replace />;
//   return <Navigate to="/hr" replace />;
// }

// function ThemedRoutes() {
//   const location = useLocation();
//   const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

//   return (
//     <ThemeProvider key={scope} scope={scope}>
//       <Routes>
//         <Route path="/login" element={<HomeRedirect />} />
//         <Route path="/home" element={<LandingPage />} />
//         <Route path="/login" element={<HrLogin />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forget-password" element={<ForgotPassword />} />
//         <Route path="/option" element={<Options />} />

//         {/* ✅ Unified shell for all role-scoped views */}
//         <Route path="/hr/*" element={<SideBar />} />
//         <Route path="/employee/*" element={<SideBar />} />
//         <Route path="/admin/*" element={<SideBar />} />

//         {/* Public careers */}
//         <Route path="/careers" element={<CareersList />} />
//         <Route path="/careers/status/:token" element={<ApplicationStatus />} />
//         <Route path="/careers/:slug" element={<JobApply />} />

//         {/* Super admin — separate shell, unchanged */}
//         <Route path="/super_admin/login" element={<SuperAdminLogin />} />
//         <Route path="/super_admin" element={<RequireAuth><PlatformShell /></RequireAuth>}>
//           <Route index element={<SuperAdminDashboard />} />
//           <Route path="companies" element={<SuperAdminCompanies />} />
//           <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
//           <Route path="plans" element={<SuperAdminPlans />} />
//           <Route path="subscriptions" element={<SuperAdminSubscriptions />} />
//           <Route path="invoices" element={<SuperAdminInvoices />} />
//           <Route path="payments" element={<SuperAdminPayments />} />
//         </Route>

//         <Route path="/*" element={<NotFoundPage />} />
//       </Routes>
//     </ThemeProvider>
//   );
// }

// function App() {
//   return (
//     <QueryClientProvider client={qc}>
//       <ToastProvider>
//         <BrowserRouter>
//           <PermissionsProvider>
//             <ThemedRoutes />
//           </PermissionsProvider>
//         </BrowserRouter>
//       </ToastProvider>
//     </QueryClientProvider>
//   );
// }

// export default App;



// src/App.jsx
import React, { useEffect, useMemo } from "react";
import { Capacitor } from "@capacitor/core";
import { App as NativeApp } from "@capacitor/app";
import { Routes, Route, BrowserRouter, useLocation, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useSelector } from "react-redux";

import SideBar from "./components/Sidebar";
import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
import Register from "./components/hr/authentication/register/Register";
import Options from "./optionsPages/Options";
import { ThemeProvider } from "./context/ThemeContext";
import { PermissionsProvider, usePermissionsContext } from "./context/PermissionsContext";
import LandingPage from "./pages/LandingPage";                       // ✅ NEW
import Preboarding from "./pages/Preboarding";

import { CareersList, JobApply, ApplicationStatus } from "./components/hr/hiring management/Careers";

import { PlatformShell } from "./super_admin/layout/PlatformShell";
import SuperAdminDashboard from "./super_admin/pages/Dashboard";
import SuperAdminCompanies from "./super_admin/pages/Companies";
import SuperAdminCompanyDetail from "./super_admin/pages/CompanyDetail";
import SuperAdminPlans from "./super_admin/pages/Plans";
import SuperAdminSubscriptions from "./super_admin/pages/Subscriptions";
import SuperAdminInvoices from "./super_admin/pages/Invoices";
import SuperAdminPayments from "./super_admin/pages/Payments";
import SuperAdminOffers from "./super_admin/pages/CampaignsPage";
import SuperAdminSocialHub from "./super_admin/pages/SocialHub";
import SuperAdminSupport from "./super_admin/pages/Support";
import SuperAdminEnquiries from "./super_admin/pages/Enquiries";
import { ToastProvider } from "./super_admin/ui/Toast";

const qc = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
});

const detectScope = (pathname) => {
  if (pathname.startsWith("/employee")) return "employee";
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/super_admin")) return "super_admin";
  return "hr";
};

function RequireAuth({ children }) {
  const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);
  const location = useLocation();
  const hasToken = localStorage.getItem("token") || localStorage.getItem("employeeJwt");
  if (!isAuthenticated && !hasToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

/** Redirects a signed-in user to their role-specific dashboard. */
function RoleRedirect() {
  let user = {};
  try { user = JSON.parse(localStorage.getItem("user") || "{}") || {}; }
  catch { user = {}; }

  const role = String(user?.role || "").toLowerCase();
  if (role === "super_admin") return <Navigate to="/super_admin" replace />;
  if (role === "employee") return <Navigate to="/employee" replace />;
  return <Navigate to="/hr" replace />;
}

/**
 * `/` is smart:
 *   - signed in → redirect to the role's dashboard
 *   - signed out on Android → sign in
 *   - signed out on the web → show the public landing page
 */
function HomeRoute() {
  const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);
  const hasToken = localStorage.getItem("token") || localStorage.getItem("employeeJwt");

  if (isAuthenticated || hasToken) return <RoleRedirect />;
  if (Capacitor.getPlatform() === "android") return <Navigate to="/login" replace />;
  return <LandingPage />;
}

function RegisterRoute() {
  const { isAuthenticated, user } = useSelector((s) => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const role = String(user?.role || "").toLowerCase().replace(/\s+/g, "_");
  if (!["super_admin", "company_admin", "admin", "hr_admin", "hr", "manager"].includes(role)) {
    return <RoleRedirect />;
  }
  return <Register />;
}

function ThemedRoutes() {
  const location = useLocation();
  const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

  return (
    <ThemeProvider key={scope} scope={scope}>
      <Routes>
        <Route path="/" element={<HomeRoute />} />

        <Route path="/login" element={<HrLogin />} />
        <Route path="/register" element={<RegisterRoute />} />
        <Route path="/forget-password" element={<ForgotPassword />} />
        <Route path="/option" element={<Options />} />

        {/* Unified shell for HR / Employee / Admin */}
        <Route path="/hr/*" element={<SideBar />} />
        <Route path="/employee/*" element={<SideBar />} />
        <Route path="/admin/*" element={<SideBar />} />

        {/* Public careers */}
        <Route path="/careers" element={<CareersList />} />
        <Route path="/careers/status/:token" element={<ApplicationStatus />} />
        <Route path="/careers/:slug" element={<JobApply />} />
        <Route path="/preboarding" element={<Preboarding />} />

        {/* Super admin */}
        <Route path="/super_admin/login" element={<Navigate to="/login" replace />} />
        <Route path="/super_admin" element={<RequireAuth><PlatformShell /></RequireAuth>}>
          <Route index element={<SuperAdminDashboard />} />
          <Route path="companies" element={<SuperAdminCompanies />} />
          <Route path="companies/:id" element={<SuperAdminCompanyDetail />} />
          <Route path="plans" element={<SuperAdminPlans />} />
          <Route path="offers" element={<SuperAdminOffers />} />
          <Route path="social" element={<SuperAdminSocialHub />} />
          <Route path="subscriptions" element={<SuperAdminSubscriptions />} />
          <Route path="invoices" element={<SuperAdminInvoices />} />
          <Route path="payments" element={<SuperAdminPayments />} />
          <Route path="support" element={<SuperAdminSupport />} />
          <Route path="enquiries" element={<SuperAdminEnquiries />} />
        </Route>

        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </ThemeProvider>
  );
}

function App() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;
    let active = true;
    let listener;
    NativeApp.addListener("backButton", ({ canGoBack }) => {
      if (!window.dispatchEvent(new Event("hrms:back", { cancelable: true }))) return;
      if (canGoBack) window.history.back();
      else NativeApp.minimizeApp().catch((error) => console.error("Could not minimize app:", error));
    }).then((handle) => {
      if (active) listener = handle;
      else handle.remove();
    }).catch((error) => console.error("Could not register Android back button:", error));
    return () => {
      active = false;
      listener?.remove();
    };
  }, []);

  return (
    <QueryClientProvider client={qc}>
      <ToastProvider>
        <BrowserRouter>
          <PermissionsProvider>
            <ThemedRoutes />
          </PermissionsProvider>
        </BrowserRouter>
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;