// src/pages/payroll/PayrollManagement.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  FaTachometerAlt, FaPlay, FaFileInvoiceDollar, FaLayerGroup,
  FaPuzzlePiece, FaUserTie, FaSlidersH, FaAdjust, FaChartPie,
} from "react-icons/fa";
import PayrollDashboard from "./PayrollDashboard";
import RunPayroll from "./RunPayroll";
import Payslips from "./Payslips";
import Batches from "./Batches";
import SalaryComponents from "./SalaryComponents";
import EmployeeSalary from "./EmployeeSalary";
import PayrollSettings from "./PayrollSettings";
import Adjustments from "./Adjustments";
import PayrollReports from "./PayrollReports";
import ProvidentFundAccounts from "./ProvidentFundAccounts";

const TABS = [
  { key: "dashboard",  label: "Dashboard",       icon: <FaTachometerAlt />,      component: PayrollDashboard },
  { key: "run",        label: "Run Payroll",     icon: <FaPlay />,               component: RunPayroll },
  { key: "payslips",   label: "Payslips",        icon: <FaFileInvoiceDollar />,  component: Payslips },
  { key: "batches",    label: "Pay Groups",      icon: <FaLayerGroup />,         component: Batches },
  { key: "components", label: "Components",      icon: <FaPuzzlePiece />,        component: SalaryComponents },
  { key: "employees",  label: "Employee Salary", icon: <FaUserTie />,            component: EmployeeSalary },
  { key: "pf",         label: "PF Contributions", icon: <FaFileInvoiceDollar />, component: ProvidentFundAccounts },
  { key: "adjust",     label: "Adjustments",     icon: <FaAdjust />,             component: Adjustments },
  { key: "settings",   label: "Settings",        icon: <FaSlidersH />,           component: PayrollSettings },
  { key: "reports",    label: "Reports",         icon: <FaChartPie />,           component: PayrollReports },
];

export default function PayrollManagement({ initialTab = "dashboard" }) {
  const [active, setActive] = useState(initialTab);
  const current = useMemo(() => TABS.find((t) => t.key === active) || TABS[0], [active]);
  const Body = current.component;

  useEffect(() => {
    setActive(TABS.some((tab) => tab.key === initialTab) ? initialTab : "dashboard");
  }, [initialTab]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Payroll</h1>
            <p className="text-sm text-slate-500 mt-1">
              Run payroll, manage statutory compliance and payslips.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-1.5 mb-6 flex flex-wrap gap-1">
          {TABS.map((t) => {
            const isActive = active === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setActive(t.key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition
                  ${isActive
                    ? "bg-[var(--primary,#2563eb)] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"}`}
              >
                <span className="text-[15px]">{t.icon}</span>
                {t.label}
              </button>
            );
          })}
        </div>

        <Body />
      </div>
    </div>
  );
}