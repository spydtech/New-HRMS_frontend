import { useEffect, useState } from "react";
import { payrollAPI } from "../../../services/api";

const amount = (value) => {
  if (value == null || value === "" || !Number.isFinite(Number(value))) return "Unavailable";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(value));
};

export default function MyPFAccount() {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    payrollAPI.getMyPfAccount()
      .then(({ data }) => {
        if (active) setAccount(data);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.detail || "Unable to load PF details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return (
    <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">My PF details</h2>
      <p className="mt-1 text-sm text-slate-600">
        Estimated from the HR-entered opening balance and finalized payroll contributions.
        Employer contributions include EPS where applicable; this is not an EPFO balance or confirmation of payment.
      </p>
      {loading && <p className="mt-3 text-sm text-slate-500">Loading PF details...</p>}
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      {!loading && !error && !account && (
        <p className="mt-3 text-sm text-slate-600">PF details are unavailable. Contact HR.</p>
      )}
      {!loading && !error && account && (
        <>
          <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            <div><dt className="text-slate-500">UAN</dt><dd className="font-semibold">{account.uan || "Not provided"}</dd></div>
            <div><dt className="text-slate-500">PF account number</dt><dd className="font-semibold">{account.pf_account_number || "Not provided"}</dd></div>
            <div><dt className="text-slate-500">Opening balance as of</dt><dd className="font-semibold">{account.opening_balance_as_of || "Not provided"}</dd></div>
            <div><dt className="text-slate-500">Employee PF after opening</dt><dd className="font-semibold">{amount(account.employee_contribution)}</dd></div>
            <div><dt className="text-slate-500">Employer contribution after opening (includes EPS)</dt><dd className="font-semibold">{amount(account.employer_contribution)}</dd></div>
            <div><dt className="text-slate-500">Estimated combined total</dt><dd className="font-semibold">{amount(account.total_balance)}</dd></div>
          </dl>
          {account.balance_warning && <p role="alert" className="mt-3 text-sm text-amber-700">{account.balance_warning}</p>}
        </>
      )}
    </section>
  );
}
