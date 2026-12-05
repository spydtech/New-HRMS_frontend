// src/super_admin/constants/services.js
export const PLATFORM_SERVICES = [
  { 
    code: "core_hr", 
    name: "Core HR", 
    description: "Employee directory, org chart, departments, and leaves.", 
    price: 0, // Usually included in base plan
    is_core: true 
  },
  { 
    code: "payroll", 
    name: "Payroll Management", 
    description: "Run payroll, generate payslips, and manage settlements.", 
    price: 499 
  },
  { 
    code: "hiring", 
    name: "Hiring & Recruitment", 
    description: "Job postings, candidate tracking, and interview scheduling.", 
    price: 299 
  },
  { 
    code: "projects", 
    name: "Project Management", 
    description: "Manage projects, tasks, teams, and client portals.", 
    price: 199 
  },
  { 
    code: "attendance", 
    name: "Time Clock & Shifts", 
    description: "Clock-in/out, shift rosters, and anomaly tracking.", 
    price: 199 
  },
  { 
    code: "social", 
    name: "Social & Chat", 
    description: "Company feed, direct messaging, and events.", 
    price: 99 
  },
];