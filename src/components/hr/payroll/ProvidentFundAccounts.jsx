import { useEffect, useState } from "react";
import { employeesAPI, payrollAPI } from "../../../services/api";
import PFAccountManager from "./PFAccountManager";
import PFAllocationPreview from "./PFAllocationPreview";
import PFRuleManager from "./PFRuleManager";
import EPFOPayments from "./EPFOPayments";
import PFMembershipManager from "./PFMembershipManager";

const formatAmount = (value) => {
  const amount = Number(value);
  return Number.isFinite(amount)
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount)
    : "Unavailable";
};

export default function ProvidentFundAccounts() {
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [payslips, setPayslips] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [loadingPayslips, setLoadingPayslips] = useState(false);
  const [error, setError] = useState("");
  const [possiblyTruncated, setPossiblyTruncated] = useState(false);
  const total = (field) => {
    if (possiblyTruncated || payslips.some((slip) => slip[field] == null || slip[field] === "" || !Number.isFinite(Number(slip[field])))) return "Unavailable";
    return formatAmount(payslips.reduce((sum, slip) => sum + Math.round(Number(slip[field]) * 100), 0) / 100);
  };

  useEffect(() => {
    let active = true;
    employeesAPI.getAll()
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error("Invalid employee list response.");
        if (active) setEmployees(data);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.detail || err.message || "Unable to load employees.");
      })
      .finally(() => { if (active) setLoadingEmployees(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    setPayslips([]);
    setPossiblyTruncated(false);
    if (!employeeId) {
      setLoadingPayslips(false);
      return () => { active = false; };
    }
    setError("");
    setLoadingPayslips(true);
    payrollAPI.listPayslips({ user_id: employeeId })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error("Invalid payslip response.");
        if (data.some((slip) => String(slip.user_id) !== employeeId)) {
          throw new Error("You do not have access to the selected employee's payroll records.");
        }
        if (active) {
          setPossiblyTruncated(data.length >= 1000);
          setPayslips(data.filter((slip) => ["Finalized", "Paid"].includes(slip.status)));
        }
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.detail || err.message || "Unable to load PF contributions.");
      })
      .finally(() => { if (active) setLoadingPayslips(false); });
    return () => { active = false; };
  }, [employeeId]);

  return (
    <div className="space-y-6">
    <PFAccountManager />
    <PFRuleManager />
    <PFMembershipManager />
    <PFAllocationPreview />
    <EPFOPayments />
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">PF contributions</h2>
        <p className="mt-1 text-sm text-slate-600">
          Finalized payroll amounts only. Employer contributions include EPS where applicable.
          These are not an EPFO balance or proof of deposit.
        </p>
      </div>
      <label className="block text-sm font-medium text-slate-700" htmlFor="pf-contribution-employee">
        Employee
      </label>
      <select
        id="pf-contribution-employee"
        value={employeeId}
        onChange={(event) => setEmployeeId(event.target.value)}
        disabled={loadingEmployees}
        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm sm:max-w-md"
      >
        <option value="">{loadingEmployees ? "Loading employees..." : "Select an employee"}</option>
        {employees.map((employee) => (
          <option key={employee.id} value={employee.id}>
            {employee.name || employee.Name} {employee.employeeId ? `(${employee.employeeId})` : ""}
          </option>
        ))}
      </select>
      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {possiblyTruncated && <p role="alert" className="text-sm text-amber-700">Only the latest 1,000 payslips are returned; this list may be incomplete.</p>}
      {loadingPayslips && <p className="text-sm text-slate-500">Loading contributions...</p>}
      {!loadingPayslips && employeeId && !error && (
        payslips.length ? (
          <>
          <div className="grid gap-3 sm:grid-cols-2">
            <p className="rounded-xl bg-slate-50 p-3 text-sm">Employee PF total: <strong>{total("pf_employee")}</strong></p>
            <p className="rounded-xl bg-slate-50 p-3 text-sm">Employer contribution total (includes EPS): <strong>{total("pf_employer")}</strong></p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="text-slate-500"><tr><th className="p-2">Payslip</th><th className="p-2">Created</th><th className="p-2">Employee PF</th><th className="p-2">Employer PF</th><th className="p-2">Status</th></tr></thead>
              <tbody>
                {payslips.map((slip) => (
                  <tr key={slip.id} className="border-t border-slate-100">
                    <td className="p-2">#{slip.id}</td>
                    <td className="p-2">{slip.created_at ? new Date(slip.created_at).toLocaleDateString("en-IN") : "Unavailable"}</td>
                    <td className="p-2">{formatAmount(slip.pf_employee)}</td>
                    <td className="p-2">{formatAmount(slip.pf_employer)}</td>
                    <td className="p-2">{slip.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        ) : <p className="text-sm text-slate-500">No finalized or paid payslips found.</p>
      )}
    </section>
    </div>
  );
}