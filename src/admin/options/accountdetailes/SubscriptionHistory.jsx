// import React from "react";

// const SubscriptionHistory = () => {
//   return (
//     <div className="  overflow-x-scroll scrollbar-thin   scrollbar-track-white scrollbar-thumb-[#e65f2b] pt-4 mx-4">
//       <table className="min-w-full w-screen overflow-x-scroll  text-nowrap">
//         <thead>
//           <tr>
//             <th className="bg-[#E65F2B] w-[330px] rounded-sm text-white font-semibold text-nowrap py-3 px-9 border border-r-white">
//               Date
//             </th>
//             <th className="bg-[#E65F2B] w-[330px] rounded-sm text-white font-semibold py-3 px-9 text-nowrap border border-r-white">
//               Modified By
//             </th>
//             <th className="bg-[#E65F2B] w-[330px] rounded-sm text-white font-semibold py-3 px-9 text-nowrap border border-r-white">
//               Details
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td></td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default SubscriptionHistory;






// // src/admin/options/accountdetailes/SubscriptionHistory.jsx
// import React from "react";
// import { FiActivity } from "react-icons/fi";

// const COLUMNS = ["Date", "Modified By", "Details"];
// const rows = []; // Populate from API later

// const T = {
//   primary: "var(--primary, #E65F2B)",
//   primarySoft: "var(--primary-soft, #fff3ec)",
// };

// const SubscriptionHistory = () => {
//   return (
//     <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
//       <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
//         <div>
//           <h2 className="text-base font-bold text-slate-900">
//             Subscription History
//           </h2>
//           <p className="text-xs text-slate-500">
//             Track changes to your subscription plan.
//           </p>
//         </div>
//         {rows.length > 0 && (
//           <span
//             className="rounded-full px-2.5 py-1 text-[11px] font-bold"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             {rows.length} record{rows.length !== 1 ? "s" : ""}
//           </span>
//         )}
//       </div>

//       {rows.length === 0 ? (
//         <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
//           <div
//             className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
//             style={{ backgroundColor: T.primarySoft, color: T.primary }}
//           >
//             <FiActivity className="text-xl" aria-hidden="true" />
//           </div>
//           <p className="text-sm font-medium text-slate-700">
//             No subscription changes yet
//           </p>
//           <p className="text-xs text-slate-400">
//             Plan updates and modifications will appear here.
//           </p>
//         </div>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-sm">
//             <thead>
//               <tr className="border-b border-slate-100 bg-slate-50/70 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
//                 {COLUMNS.map((c) => (
//                   <th key={c} className="whitespace-nowrap px-4 py-3">
//                     {c}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((r, i) => (
//                 <tr
//                   key={i}
//                   className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"
//                 >
//                   {COLUMNS.map((c) => (
//                     <td key={c} className="whitespace-nowrap px-4 py-3 text-slate-700">
//                       {r[c] ?? "—"}
//                     </td>
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SubscriptionHistory;



// src/admin/options/accountdetailes/SubscriptionHistory.jsx
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { FiArrowUpRight, FiRefreshCw, FiUsers } from "react-icons/fi";
import { toast } from "react-toastify";
import { platformAPI, paymentsAPI } from "../../../services/api";
import { openRazorpayCheckout } from "../../../lib/razorpay";

const T = {
  primary: "var(--primary, #E65F2B)",
  primarySoft: "var(--primary-soft, #fff3ec)",
  gradient:
    "linear-gradient(135deg, var(--primary, #E65F2B), var(--primary-hover, #FFC252))",
  ring: "var(--primary-ring, rgba(230,95,43,0.5))",
};

const inr = (v, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(v || 0));

const fmtDate = (d) => {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
};

const unwrap = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

export default function SubscriptionHistory() {
  const [sub, setSub] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [changeOpen, setChangeOpen] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [subRes, plansRes] = await Promise.all([
        platformAPI.getMySubscription(),
        platformAPI.getPlans(),
      ]);
      setSub(subRes.data?.data ?? null);
      setPlans(unwrap(plansRes.data));
    } catch (e) {
      const msg =
        e?.response?.data?.detail || e?.message || "Failed to load subscription";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500">
        Loading subscription…
      </div>
    );
  }

  const currentPlan =
    plans.find((p) => p.id === sub?.plan_id) || sub?.plan || null;

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Current subscription card */}
      <div className="rounded-2xl bg-white ring-1 ring-slate-200/70">
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-[15px] font-bold text-slate-900">
              Current subscription
            </h2>
            <p className="text-xs text-slate-500">
              Plan, seats and renewal date.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={load}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold text-slate-600 hover:bg-slate-100"
            >
              <FiRefreshCw size={13} /> Refresh
            </button>
            <button
              onClick={() => setChangeOpen(true)}
              className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[12.5px] font-semibold text-white hover:brightness-110"
              style={{ background: T.gradient }}
            >
              <FiArrowUpRight size={13} /> Change plan
            </button>
          </div>
        </div>

        {sub ? (
          <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
            <Field label="Plan" value={currentPlan?.name ?? "—"} />
            <Field
              label="Status"
              value={
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ring-1 ${
                    sub.status === "active"
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                      : sub.status === "past_due"
                      ? "bg-rose-50 text-rose-700 ring-rose-200"
                      : "bg-slate-100 text-slate-600 ring-slate-200"
                  }`}
                >
                  {sub.status}
                </span>
              }
            />
            <Field
              label="Active employees"
              value={
                <span className="flex items-center gap-1.5">
                  <FiUsers size={13} className="text-slate-400" />
                  {sub.active_employee_count ?? sub.billed_seats}
                </span>
              }
            />
            <Field label="Seats on last invoice" value={sub.billed_seats} />
            <Field
              label={currentPlan?.per_user_pricing ? "Price / employee" : "Base price"}
              value={
                currentPlan
                  ? currentPlan.per_user_pricing
                    ? inr(currentPlan.per_employee_price, currentPlan.currency)
                    : inr(currentPlan.price, currentPlan.currency)
                  : "—"
              }
            />
            <Field label="Billing interval" value={currentPlan?.interval || "—"} />
            <Field label="Period start" value={fmtDate(sub.current_period_start)} />
            <Field label="Renews on" value={fmtDate(sub.current_period_end)} />
            <Field
              label="Services"
              value={
                sub.selected_services?.length
                  ? sub.selected_services.join(", ")
                  : "None"
              }
            />
            <Field
              label="Cancel at period end"
              value={sub.cancel_at_period_end ? "Yes" : "No"}
            />
          </div>
        ) : (
          <div className="p-5">
            <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              No active subscription. Contact your super admin or pick a plan below.
            </div>
            <div className="mt-3">
              <button
                onClick={() => setChangeOpen(true)}
                className="rounded-lg px-4 py-2 text-[12.5px] font-semibold text-white"
                style={{ background: T.gradient }}
              >
                Choose a plan
              </button>
            </div>
          </div>
        )}
      </div>

      {changeOpen && (
        <ChangePlanModal
          plans={plans}
          currentPlanId={sub?.plan_id}
          currentServices={sub?.selected_services || ["core_hr"]}
          activeEmployeeCount={sub?.active_employee_count ?? sub?.billed_seats ?? 0}
          onClose={() => setChangeOpen(false)}
          onDone={() => {
            setChangeOpen(false);
            load();
          }}
        />
      )}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-[13px] font-semibold text-slate-900">{value}</p>
    </div>
  );
}

Field.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node.isRequired,
};

// ─────────────────────────────────────────────────────────────
// Change Plan Modal — per-user pricing preview → Razorpay
// ─────────────────────────────────────────────────────────────
function ChangePlanModal({
  plans,
  currentPlanId,
  currentServices,
  activeEmployeeCount,
  onClose,
  onDone,
}) {
  const employeeCount = Number(activeEmployeeCount) || 0;
  const planSupportsEmployeeCount = (plan) =>
    !plan.max_employees || employeeCount <= Number(plan.max_employees);
  const [planId, setPlanId] = useState(() => {
    const currentPlan = plans.find((plan) => plan.id === Number(currentPlanId));
    return currentPlan && planSupportsEmployeeCount(currentPlan)
      ? currentPlanId
      : "";
  });
  const [services] = useState(() => [...new Set(["core_hr", ...currentServices])]);
  const [quote, setQuote] = useState(null);
  const [quoteError, setQuoteError] = useState("");
  const [busy, setBusy] = useState(false);
  const [quoteLoading, setQuoteLoading] = useState(false);

  const selectedPlan = plans.find((p) => p.id === Number(planId));
  const unavailableServices = useMemo(
    () => services.filter(
      (service) =>
        service !== "core_hr" &&
        !Object.prototype.hasOwnProperty.call(selectedPlan?.service_prices || {}, service)
    ),
    [services, selectedPlan]
  );
  const requestedServices = new Set(["core_hr", ...services]);
  const quoteMatchesSelection =
    quote &&
    Number(quote.plan_id) === Number(planId) &&
    quote.selected_services?.length === requestedServices.size &&
    quote.selected_services.every((service) => requestedServices.has(service));

  // Debounced quote
  useEffect(() => {
    if (!planId) {
      setQuote(null);
      setQuoteError("");
      setQuoteLoading(false);
      return;
    }
    if (unavailableServices.length) {
      setQuote(null);
      setQuoteLoading(false);
      setQuoteError(
        `This plan does not include prices for your active services: ${unavailableServices.join(", ")}. Choose another plan or contact your Super Admin.`
      );
      return;
    }
    let cancelled = false;
    setQuote(null);
    setQuoteLoading(true);
    setQuoteError("");
    const t = setTimeout(async () => {
      try {
        const { data } = await paymentsAPI.preview({
          plan_id: Number(planId),
          selected_services: services,
        });
        if (!cancelled) setQuote(data?.quote ?? null);
        if (!cancelled) setQuoteError("");
      } catch (e) {
        if (!cancelled) {
          setQuote(null);
          setQuoteError(
            e?.response?.data?.detail || e?.message || "Could not calculate pricing."
          );
        }
      } finally {
        if (!cancelled) setQuoteLoading(false);
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [planId, services, unavailableServices]);

  const handlePay = async () => {
    if (!planId || !quoteMatchesSelection || Number(quote.total) <= 0) return;
    setBusy(true);
    try {
      const { data } = await paymentsAPI.createOrder({
        plan_id: Number(planId),
        selected_services: services,
      });
      if (
        Number(data.amount) !== Math.round(Number(quote.total) * 100) ||
        data.currency !== quote.currency
      ) {
        setQuote(data.quote ?? null);
        toast.error("The price changed. Review the updated preview before paying.");
        setBusy(false);
        return;
      }
      await openRazorpayCheckout({
        keyId: data.key_id,
        orderId: data.order_id,
        amount: data.amount,
        currency: data.currency,
        name: "HRMS Subscription",
        description: `Plan: ${selectedPlan?.name ?? planId}`,
        prefill: {
          email: localStorage.getItem("email") || undefined,
        },
        onSuccess: async (rzp) => {
          try {
            const { data } = await paymentsAPI.verify(rzp);
            toast.success("Subscription activated");
            if (data.invoice_email && !data.invoice_email.sent) {
              toast.warn(`${data.invoice_email.reason}. You can resend it from Billing History.`);
            }
            onDone();
          } catch (e) {
            toast.error(
              e?.response?.data?.detail || "Verification failed"
            );
            setBusy(false);
          }
        },
        onFailure: (err) => {
          if (err?.message !== "Checkout closed") {
            toast.error(err?.message || "Payment cancelled");
          }
          setBusy(false);
        },
      });
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Could not start payment");
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">Change plan</h2>
          <p className="text-xs text-slate-500">
            Pricing uses active employee accounts and the selected billing interval.
            The full previewed amount is charged now; no prorated credit is applied.
          </p>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-4">
          {/* Plan picker */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">
              Plan
            </label>
            <select
              className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-ring)]"
              value={planId}
              onChange={(e) => setPlanId(e.target.value)}
            >
              <option value="">Choose a plan…</option>
              {plans.map((p) => (
                <option
                  key={p.id}
                  value={p.id}
                  disabled={!planSupportsEmployeeCount(p)}
                >
                  {p.name} — {p.per_user_pricing
                    ? `${inr(p.price, p.currency)} base + ${inr(p.per_employee_price, p.currency)}/additional employee (${p.included_employees || 0} included)`
                    : `${inr(p.price, p.currency)} flat`}
                  {" / "}{p.interval}
                  {!planSupportsEmployeeCount(p)
                    ? ` (limit ${p.max_employees} employees)`
                    : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Active services */}
          {selectedPlan && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Active services
                </label>
                <p className="mb-2 text-xs text-slate-500">
                  Plan changes keep your current services. Request changes under Addons; a Super Admin must approve them.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {services.map((k) => (
                    <div
                      key={k}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-sm"
                    >
                      <span className="capitalize">{k.replaceAll("_", " ")}</span>
                      <span className="text-xs font-medium text-slate-600">
                        {k === "core_hr"
                          ? "Included"
                          : unavailableServices.includes(k)
                          ? "Not available"
                          : Number(selectedPlan.service_prices[k]) > 0
                          ? inr(selectedPlan.service_prices[k], selectedPlan.currency)
                          : "Included"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Quote */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
              Price preview
            </p>
            {quoteLoading ? (
              <p className="text-sm text-slate-500">Calculating…</p>
            ) : quote ? (
              <div className="space-y-1.5 text-sm">
                <p className="mb-2 text-xs text-slate-500">
                  {quote.employee_count} active employees · {quote.seats_billable} billable seats · {quote.interval}
                </p>
                {quote.line_items?.map((item, index) => (
                  <Row2
                    key={`${item.label}-${index}`}
                    label={item.label}
                    value={inr(item.amount, quote.currency)}
                  />
                ))}
                <Row2 label="Subtotal" value={inr(quote.subtotal, quote.currency)} />
                <Row2 label="Tax" value={inr(quote.tax, quote.currency)} />
                <div className="flex justify-between border-t border-slate-200 pt-1.5 mt-1.5">
                  <span className="font-semibold text-slate-900">Total</span>
                  <span className="font-bold text-[var(--primary)]">
                    {inr(quote.total, quote.currency)}
                  </span>
                </div>
                {Number(quote.total) <= 0 && (
                  <p className="pt-1 text-xs text-amber-700">
                    This plan has no payment due and cannot be activated through checkout.
                    Contact your super admin for help.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                {quoteError || "Select a plan to see the price."}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
          <button
            onClick={onClose}
            className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            onClick={handlePay}
            disabled={
              !planId ||
              busy ||
              quoteLoading ||
              !quoteMatchesSelection ||
              Number(quote?.total) <= 0
            }
            className="rounded-lg px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
            style={{ background: T.gradient }}
          >
            {busy
              ? "Opening…"
              : quoteMatchesSelection && Number(quote.total) <= 0
              ? "No payment due"
              : "Pay & activate"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Row2({ label, value }) {
  return (
    <div className="flex justify-between text-slate-700">
      <span>{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

ChangePlanModal.propTypes = {
  plans: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
      name: PropTypes.string.isRequired,
      interval: PropTypes.string,
      price: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      currency: PropTypes.string,
      per_user_pricing: PropTypes.bool,
      per_employee_price: PropTypes.oneOfType([
        PropTypes.number,
        PropTypes.string,
      ]),
      max_employees: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      included_employees: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      service_prices: PropTypes.object,
    })
  ).isRequired,
  currentPlanId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  currentServices: PropTypes.arrayOf(PropTypes.string),
  activeEmployeeCount: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
  ]),
  onClose: PropTypes.func.isRequired,
  onDone: PropTypes.func.isRequired,
};

Row2.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node.isRequired,
};