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




/* eslint-disable no-unused-vars */
import React, { useMemo } from "react";
import { Routes, Route, BrowserRouter, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import EmployeeSideBar from "./employee/EmployeeSideBar";
import HrLogin from "./components/hr/authentication/hrLogin/HrLogin";
import ForgotPassword from "./components/hr/authentication/forgotPassword/ForgotPassword";
import NotFoundPage from "./components/hr/authentication/notFoundPage/NotFoundPage";
import Register from "./components/hr/authentication/register/Register";
import Options from "./optionsPages/Options";
import AdminSideBar from "./admin/AdminSideBar";
import AdminNavbar from "./admin/AdminNavBar";
import { ThemeProvider } from "./context/ThemeContext";

// Public hiring pages
import {
  CareersList,
  JobApply,
  ApplicationStatus,
} from "./components/hr/hiring management/Careers";

// ─── Scope detection from current route ───────────────────────────
const detectScope = (pathname) => {
  if (pathname.startsWith("/employee")) return "employee";
  if (pathname.startsWith("/admin")) return "admin";
  return "hr"; // default — /hr/*, /, /register, /careers, etc.
};

// ─── Scoped theme wrapper ─────────────────────────────────────────
function ThemedRoutes() {
  const location = useLocation();
  const scope = useMemo(() => detectScope(location.pathname), [location.pathname]);

  // key={scope} forces a fresh ThemeProvider instance when switching
  // between HR / Employee / Admin — guarantees clean, per-scope state
  return (
    <ThemeProvider key={scope} scope={scope}>
      <Routes>
        {/* ---------- Auth ---------- */}
        <Route path="/" element={<HrLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forget-password" element={<ForgotPassword />} />
        <Route path="/option" element={<Options />} />

        {/* ---------- HR ---------- */}
        <Route path="/hr" element={<Sidebar />} />
        <Route path="/hr/project-detail/:id" element={<Sidebar />} />
        <Route path="/hr/*" element={<Sidebar />} />

        {/* ---------- Admin ---------- */}
        <Route path="/admin" element={<AdminSideBar />} />
        <Route path="/adminnavbar" element={<AdminNavbar />} />

        {/* ---------- Employee ---------- */}
        <Route path="/employee" element={<EmployeeSideBar />} />

        {/* ---------- Public careers (hiring) ---------- */}
        <Route path="/careers" element={<CareersList />} />
        <Route path="/careers/status/:token" element={<ApplicationStatus />} />
        <Route path="/careers/:slug" element={<JobApply />} />

        {/* ---------- Catch-all 404 (must be last) ---------- */}
        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemedRoutes />
    </BrowserRouter>
  );
}

export default App;