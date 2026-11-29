// src/admin/options/roles/permissionsCatalog.js
export const PERMISSION_GROUPS = {
  Payroll: [
    "payroll.create","payroll.summary","payroll.settings","payroll.ytd_report",
    "payroll.tds_report","payroll.pf_report","payroll.esi_report",
    "payroll.bank_report","payroll.pt_report","payroll.forms",
    "payroll.submit_process","payroll.advances_loans",
    "payroll.it_declarations_report","payroll.statutory_compliance",
    "payroll.payslips","payroll.settlements","payroll.cash_report",
    "payroll.cash_requirements","payroll.allowances_report",
    "payroll.deductions_report","payroll.employee_detailed_report",
  ],
  Attendance: ["attendance.report", "attendance.import"],
  eTDS:       ["etds.report", "etds.import"],
  Employees: [
    "employees.list","employees.create","employees.import",
    "employees.view_compensation","employees.compensation",
    "employees.it_declarations","employees.census_report",
    "employees.compensation_report","employees.onboarding",
    "employees.broadcast_notification","employees.company_policies",
  ],
  "HR Requests": ["hr.create_request","hr.my_requests","hr.company_requests"],
  Administration: [
    "admin.company_info","admin.roles","admin.company_settings",
    "admin.billing","admin.users","admin.login_history",
  ],
};

export const PERMISSION_LABELS = {
  "payroll.create":"Create Payroll","payroll.summary":"Payroll Summary",
  "payroll.settings":"Payroll Settings","payroll.ytd_report":"YTD Report",
  "payroll.tds_report":"TDS Report","payroll.pf_report":"PF Report",
  "payroll.esi_report":"ESI Report","payroll.bank_report":"Bank Report",
  "payroll.pt_report":"PT Report","payroll.forms":"Payroll Forms",
  "payroll.submit_process":"Submit For Process",
  "payroll.advances_loans":"Advances / Loans",
  "payroll.it_declarations_report":"IT Declarations Report",
  "payroll.statutory_compliance":"Statutory Compliance",
  "payroll.payslips":"Payslips","payroll.settlements":"Settlements",
  "payroll.cash_report":"Cash Report",
  "payroll.cash_requirements":"Cash Requirements Report",
  "payroll.allowances_report":"Allowances Report",
  "payroll.deductions_report":"Deductions Report",
  "payroll.employee_detailed_report":"Employee Payroll Detailed Report",
  "attendance.report":"Attendance Report","attendance.import":"Import Attendance",
  "etds.report":"eTDS Filing","etds.import":"Import eTDS",
  "employees.list":"Employees List","employees.create":"Create Employee",
  "employees.import":"Import Employees",
  "employees.view_compensation":"View Employee Compensation",
  "employees.compensation":"Employee Compensation",
  "employees.it_declarations":"Employee IT Declarations",
  "employees.census_report":"Census Report",
  "employees.compensation_report":"Compensation / Salary Report",
  "employees.onboarding":"Employee Onboarding",
  "employees.broadcast_notification":"Broadcasting Notification",
  "employees.company_policies":"Company Policies",
  "hr.create_request":"Create HR Request","hr.my_requests":"My Requests",
  "hr.company_requests":"Company Requests",
  "admin.company_info":"Company Information","admin.roles":"Roles",
  "admin.company_settings":"Company Settings","admin.billing":"Billing Details",
  "admin.users":"Users","admin.login_history":"Login History Report",
};

export const ALL_PERMISSIONS = Object.values(PERMISSION_GROUPS).flat();

export const emptyPermissions = () =>
  Object.fromEntries(ALL_PERMISSIONS.map((k) => [k, false]));