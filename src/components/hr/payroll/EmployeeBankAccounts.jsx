import { useCallback, useEffect, useMemo, useState } from "react";
import { FiCreditCard, FiEye, FiEyeOff, FiRefreshCw, FiSearch } from "react-icons/fi";
import { toast } from "react-toastify";
import { bankAccountAPI } from "../../../services/api";

const rowKey = (account) => account.userId ?? account.id ?? account.employeeId ?? account.employeeName;

const maskAccount = (accountNumber) => {
  if (!accountNumber) return "—";
  const digits = String(accountNumber).replace(/\s/g, "");
  return `•••• ${digits.slice(-4)}`;
};

const EmployeeBankAccounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [revealedAccounts, setRevealedAccounts] = useState({});
  const [loading, setLoading] = useState(true);

  const loadAccounts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await bankAccountAPI.listAll();
      setAccounts(Array.isArray(data) ? data : []);
    } catch (error) {
      const detail = error?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Could not load employee bank accounts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAccounts();
  }, [loadAccounts]);

  const filteredAccounts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return accounts;
    return accounts.filter((account) =>
      [
        account.employeeName,
        account.employeeId,
        account.accountHolderName,
        account.bankName,
        account.branchName,
        account.ifscCode,
      ].some((value) => String(value || "").toLowerCase().includes(query))
    );
  }, [accounts, search]);

  const configuredCount = accounts.filter((account) => account.isConfigured).length;

  const toggleReveal = (account) => {
    const key = rowKey(account);
    setRevealedAccounts((current) => ({ ...current, [key]: !current[key] }));
  };

  const renderAccountNumber = (account) => {
    if (!account.accountNumber) return "Not provided";
    return revealedAccounts[rowKey(account)]
      ? account.accountNumber
      : maskAccount(account.accountNumber);
  };

  return (
    <div className="p-4 sm:p-6 space-y-5">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Payroll · Employee records
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Employee Bank Accounts
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            View salary account details for employees in your company.
          </p>
        </div>
        <button
          type="button"
          onClick={loadAccounts}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm hover:border-primary hover:text-primary disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Employees</p>
          <p className="mt-1 text-2xl font-black text-slate-900">{accounts.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Accounts provided</p>
          <p className="mt-1 text-2xl font-black text-primary">{configuredCount}</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 shadow-sm">
        <div className="border-b border-slate-100 p-4">
          <label className="relative block max-w-md">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search employee, bank, or IFSC"
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
          </label>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm font-medium text-slate-500">
            Loading bank accounts...
          </div>
        ) : filteredAccounts.length === 0 ? (
          <div className="p-12 text-center text-sm font-medium text-slate-500">
            {accounts.length ? "No accounts match your search." : "No employee records found."}
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-black">Employee</th>
                    <th className="px-4 py-3 font-black">Account Holder</th>
                    <th className="px-4 py-3 font-black">Bank / Branch</th>
                    <th className="px-4 py-3 font-black">Account Number</th>
                    <th className="px-4 py-3 font-black">IFSC</th>
                    <th className="px-4 py-3 font-black">Status</th>
                    <th className="px-4 py-3 font-black">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAccounts.map((account) => (
                    <tr key={rowKey(account)} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <p className="font-bold text-slate-800">{account.employeeName || "Unnamed employee"}</p>
                        <p className="text-xs text-slate-500">{account.employeeId || "No employee ID"}</p>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{account.accountHolderName || "—"}</td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-700">{account.bankName || "—"}</p>
                        <p className="text-xs text-slate-500">
                          {[account.branchName, account.city].filter(Boolean).join(", ") || "—"}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-700">{renderAccountNumber(account)}</span>
                          {account.accountNumber && (
                            <button
                              type="button"
                              onClick={() => toggleReveal(account)}
                              title={revealedAccounts[rowKey(account)] ? "Hide account number" : "Reveal account number"}
                              aria-label={revealedAccounts[rowKey(account)] ? "Hide account number" : "Reveal account number"}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-primary"
                            >
                              {revealedAccounts[rowKey(account)] ? <FiEyeOff /> : <FiEye />}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-700">{account.ifscCode || "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wide ${account.isConfigured ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                          {account.isConfigured ? "Configured" : "Missing"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500">
                        {account.updatedAt ? new Date(account.updatedAt).toLocaleDateString() : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-slate-100 md:hidden">
              {filteredAccounts.map((account) => (
                <article key={rowKey(account)} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-slate-800">{account.employeeName || "Unnamed employee"}</p>
                      <p className="text-xs text-slate-500">{account.employeeId || "No employee ID"}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${account.isConfigured ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      {account.isConfigured ? "Configured" : "Missing"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="col-span-2">
                      <p className="font-bold uppercase tracking-wider text-slate-400">Account Holder</p>
                      <p className="mt-1 text-slate-700">{account.accountHolderName || "—"}</p>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-slate-400">Bank / Branch</p>
                      <p className="mt-1 text-slate-700">{[account.bankName, account.branchName].filter(Boolean).join(" · ") || "—"}</p>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-slate-400">IFSC</p>
                      <p className="mt-1 font-mono text-slate-700">{account.ifscCode || "—"}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="font-bold uppercase tracking-wider text-slate-400">Account Number</p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="font-mono text-slate-700">{renderAccountNumber(account)}</span>
                        {account.accountNumber && (
                          <button
                            type="button"
                            onClick={() => toggleReveal(account)}
                            aria-label={revealedAccounts[rowKey(account)] ? "Hide account number" : "Reveal account number"}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-primary"
                          >
                            {revealedAccounts[rowKey(account)] ? <FiEyeOff /> : <FiEye />}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        <p className="flex items-center gap-2 border-t border-slate-100 px-4 py-3 text-[11px] text-slate-500">
          <FiCreditCard className="shrink-0" />
          Account numbers are masked by default. Reveal only when needed.
        </p>
      </section>
    </div>
  );
};

export default EmployeeBankAccounts;
