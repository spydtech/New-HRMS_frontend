import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { FiArrowRight, FiGift, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { platformAPI } from "../../../services/api";

const ADMIN_ROLES = new Set(["company_admin", "admin", "hr_admin"]);

const getOffers = (response) => {
  const data = response?.data?.data ?? response?.data;
  return Array.isArray(data) ? data : [];
};

const formatPrice = (offer) => {
  if (offer.price_per_employee == null) return "Ask us for pricing";
  return `${new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: offer.currency || "INR",
    maximumFractionDigits: 2,
  }).format(offer.price_per_employee)} per employee`;
};

export default function PlatformOffersPrompt({ role }) {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ADMIN_ROLES.has(role)) return undefined;
    let active = true;
    setLoading(true);
    platformAPI.getMyOffers()
      .then((response) => {
        if (active) setOffers(getOffers(response));
      })
      .catch((err) => {
        if (active) {
          const message =
            err?.response?.data?.detail || err?.message || "Offers could not be loaded.";
          setError(message);
          toast.error(message);
        }

        PlatformOffersPrompt.propTypes = {
          role: PropTypes.string.isRequired,
        };
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [role]);

  if (!ADMIN_ROLES.has(role) || loading || offers.length === 0) return null;

  const offer = offers[0];
  const respond = async (status) => {
    setBusy(true);
    setError("");
    try {
      await platformAPI.respondToOffer(offer.id, status);
      setOffers((current) => current.filter((item) => item.id !== offer.id));
      if (status === "interested") {
        toast.success("Your interest was shared with the platform team.");
      }
    } catch (err) {
      const message =
        err?.response?.data?.detail || err?.message || "Could not save your response.";
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="platform-offer-title"
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={() => respond("dismissed")}
          disabled={busy}
          aria-label="Dismiss offer"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
        >
          <FiX size={18} />
        </button>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <FiGift size={22} />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
          {offer.category}
        </p>
        <h2 id="platform-offer-title" className="mt-2 text-2xl font-semibold text-slate-900">
          {offer.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{offer.summary}</p>
        {offer.description && (
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-500">
            {offer.description}
          </p>
        )}
        <p className="mt-4 text-sm font-semibold text-slate-800">{formatPrice(offer)}</p>
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
            {error}
          </p>
        )}
        <p className="mt-4 text-xs leading-5 text-slate-400">
          Sharing interest is not an enrollment or policy purchase. The platform team will contact you with details.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => respond("dismissed")}
            disabled={busy}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            Ignore
          </button>
          <button
            type="button"
            onClick={() => respond("interested")}
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
          >
            {busy ? "Saving…" : "I'm interested"}
            <FiArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}
