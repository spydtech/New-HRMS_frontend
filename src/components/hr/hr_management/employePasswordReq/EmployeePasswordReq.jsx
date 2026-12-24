import { useEffect, useState } from "react";
import { employeesAPI } from "../../../../services/api";

export default function EmployeePasswordReq() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    employeesAPI.getAll().then((res) => {
      if (active) setEmployees(Array.isArray(res.data) ? res.data : res.data?.data || []);
    }).catch((err) => {
      if (active) setError(err.response?.data?.detail || "Could not load employees.");
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const visible = employees.filter((employee) => {
    const text = `${employee.name || ""} ${employee.email || employee.officialEmail || ""} ${employee.employeeId || ""}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  const submit = async (event) => {
    event.preventDefault();
    setError(""); setSuccess("");
    if (!selected) return setError("Select an employee.");
    if (password !== confirm) return setError("Passwords do not match.");
    setSaving(true);
    try {
      await employeesAPI.updatePassword(selected, { newPassword: password, confirmPassword: confirm });
      setSuccess("Employee password updated. Share it securely with the employee.");
      setPassword(""); setConfirm("");
    } catch (err) {
      setError(err.response?.data?.detail || "Could not update the password.");
    } finally { setSaving(false); }
  };

  return (
    <div className="mx-auto mt-4 min-h-screen max-w-5xl p-4">
      <h1 className="text-2xl font-bold text-slate-900">Employee password management</h1>
      <p className="mt-1 text-sm text-slate-500">Set a new password for employees in your company. Employees can change it afterward.</p>
      {error && <p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {success && <p role="status" className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{success}</p>}
      <form onSubmit={submit} className="mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
        <label className="block text-sm font-medium text-slate-700">Search employees
          <input className="mt-1 w-full rounded-lg border p-2" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or employee ID" />
        </label>
        <label className="block text-sm font-medium text-slate-700">Employee
          <select className="mt-1 w-full rounded-lg border p-2" value={selected} onChange={(e) => setSelected(e.target.value)} required>
            <option value="">{loading ? "Loading employees…" : "Select employee"}</option>
            {visible.map((employee) => <option key={employee.id} value={employee.email || employee.officialEmail}>{employee.name || `${employee.firstName || ""} ${employee.lastName || ""}`} — {employee.email || employee.officialEmail}</option>)}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">New password
            <input className="mt-1 w-full rounded-lg border p-2" type="password" autoComplete="new-password" minLength={8} maxLength={72} value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <label className="block text-sm font-medium text-slate-700">Confirm password
            <input className="mt-1 w-full rounded-lg border p-2" type="password" autoComplete="new-password" minLength={8} maxLength={72} value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          </label>
        </div>
        <button type="submit" disabled={saving || loading} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Updating…" : "Update password"}</button>
      </form>
    </div>
  );
}
