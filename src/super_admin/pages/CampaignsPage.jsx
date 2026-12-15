import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CalendarClock, CheckCircle2, ExternalLink, Eye, Megaphone, PauseCircle, Pencil,
  PlayCircle, Plus, RefreshCw, Search, Users, X,
} from "lucide-react";
import { platformAPI } from "../../services/api";
import { useToast } from "../ui/Toast";
import { extractError, money } from "../../lib/format";
import { campaignDate, campaignLocal, campaignStatus, campaignUtc } from "./campaignTime.mjs";

const EMPTY_FORM = {
  category: "promotion",
  title: "",
  summary: "",
  description: "",
  destination_url: "",
  price_per_employee: "",
  currency: "INR",
  starts_at: "",
  ends_at: "",
};

const CATEGORIES = {
  promotion: { label: "Promotion / plan", accent: "from-indigo-500 to-violet-500" },
  insurance: { label: "Employee insurance", accent: "from-emerald-500 to-teal-500" },
  benefit: { label: "Employee benefits", accent: "from-amber-500 to-orange-500" },
  advertisement: { label: "Advertisement", accent: "from-rose-500 to-pink-500" },
};

const STATUS_STYLES = {
  Live: "bg-emerald-100 text-emerald-700",
  Scheduled: "bg-sky-100 text-sky-700",
  Paused: "bg-slate-100 text-slate-600",
  Expired: "bg-rose-100 text-rose-700",
};

const FILTERS = ["All", "Live", "Scheduled", "Paused", "Expired"];

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

const unwrapItems = (response) => {
  const data = response?.data?.data ?? response?.data;
  return Array.isArray(data) ? data : [];
};

const formatDate = (value) => (value ? campaignDate(value).toLocaleString() : "No end date");

function StatTile({ icon: Icon, label, value, tone }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur">
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
        <p className="text-2xl font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function Preview({ form }) {
  const category = CATEGORIES[form.category] || CATEGORIES.promotion;
  return (
    <div className={`overflow-hidden rounded-2xl bg-gradient-to-br ${category.accent} p-5 text-white shadow-md`}>
      <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">
        {category.label}
      </p>
      <h3 className="mt-2 break-words text-lg font-semibold">{form.title || "Campaign title"}</h3>
      <p className="mt-1 break-words text-sm opacity-90">
        {form.summary || "Your short summary appears here for company administrators."}
      </p>
      {form.price_per_employee !== "" && (
        <p className="mt-3 text-sm font-medium">
          {money(Number(form.price_per_employee) || 0, form.currency || "INR")} / employee
        </p>
      )}
      <span className="mt-4 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
        {form.destination_url ? "Learn more" : "I'm interested"}
      </span>
    </div>
  );
}

StatTile.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  tone: PropTypes.string.isRequired,
};

Preview.propTypes = {
  form: PropTypes.shape({
    category: PropTypes.string,
    title: PropTypes.string,
    summary: PropTypes.string,
    price_per_employee: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    currency: PropTypes.string,
    destination_url: PropTypes.string,
  }).isRequired,
};

export default function CampaignsPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [responsesId, setResponsesId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [now, setNow] = useState(() => Date.now());
  const formRef = useRef(null);
  const queryClient = useQueryClient();
  const toast = useToast();

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["platform-offers"],
    queryFn: () => platformAPI.getOffers(),
  });
  const offers = useMemo(() => unwrapItems(data), [data]);
  const responses = useQuery({
    queryKey: ["platform-offer-responses", responsesId],
    queryFn: () => platformAPI.getOfferResponses(responsesId),
    enabled: responsesId !== null,
  });

  const counts = useMemo(() => {
    const result = { Live: 0, Scheduled: 0, Paused: 0, Expired: 0, interested: 0 };
    offers.forEach((offer) => {
      result[campaignStatus(offer, now)] += 1;
      result.interested += Number(offer.response_count?.interested || 0);
    });
    return result;
  }, [offers, now]);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return offers.filter((offer) => {
      if (filter !== "All" && campaignStatus(offer, now) !== filter) return false;
      if (!term) return true;
      return `${offer.title} ${offer.summary} ${offer.category}`.toLowerCase().includes(term);
    });
  }, [offers, filter, query, now]);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const onSaved = (message) => {
    toast.success(message);
    resetForm();
    queryClient.invalidateQueries({ queryKey: ["platform-offers"] });
  };

  const save = useMutation({
    mutationFn: (payload) => platformAPI.createOffer(payload),
    onSuccess: () => onSaved("Campaign published"),
    onError: (e) => toast.error(extractError(e)),
  });
  const update = useMutation({
    mutationFn: ({ id, payload }) => platformAPI.updateOffer(id, payload),
    onSuccess: (_response, variables) => {
      if ("title" in variables.payload) onSaved("Campaign updated");
      else {
        toast.success(variables.payload.is_active ? "Campaign resumed" : "Campaign paused");
        queryClient.invalidateQueries({ queryKey: ["platform-offers"] });
      }
    },
    onError: (e) => toast.error(extractError(e)),
  });
  const busy = save.isPending || update.isPending;

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (form.starts_at && form.ends_at && new Date(form.ends_at) <= new Date(form.starts_at)) {
      toast.error("End time must be after start time.");
      return;
    }
    const payload = {
      ...form,
      title: form.title.trim(),
      summary: form.summary.trim(),
      description: form.description.trim() || null,
      price_per_employee: form.price_per_employee === "" ? null : Number(form.price_per_employee),
      destination_url: form.destination_url.trim() || null,
      starts_at: campaignUtc(form.starts_at),
      ends_at: campaignUtc(form.ends_at),
    };
    if (editingId !== null) update.mutate({ id: editingId, payload });
    else save.mutate(payload);
  };

  const edit = (offer) => {
    setEditingId(offer.id);
    setForm({
      category: offer.category,
      title: offer.title,
      summary: offer.summary,
      description: offer.description || "",
      destination_url: offer.destination_url || "",
      price_per_employee: offer.price_per_employee ?? "",
      currency: offer.currency,
      starts_at: campaignLocal(offer.starts_at),
      ends_at: campaignLocal(offer.ends_at),
    });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Megaphone size={18} aria-hidden="true" />
            </span>
            <h1 className="text-2xl font-semibold">In-app campaigns &amp; offers</h1>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            Schedule promotional banners and benefits for company administrators. Responses
            collect interest only; these are in-app promotions, not Google or Meta ad campaigns.
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white disabled:opacity-60"
        >
          <RefreshCw size={15} className={isFetching ? "animate-spin" : ""} aria-hidden="true" />
          Refresh
        </button>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile icon={CheckCircle2} label="Live" value={isLoading || isError ? "—" : counts.Live} tone="bg-emerald-100 text-emerald-600" />
        <StatTile icon={CalendarClock} label="Scheduled" value={isLoading || isError ? "—" : counts.Scheduled} tone="bg-sky-100 text-sky-600" />
        <StatTile icon={PauseCircle} label="Paused" value={isLoading || isError ? "—" : counts.Paused} tone="bg-slate-100 text-slate-600" />
        <StatTile icon={Users} label="Interested" value={isLoading || isError ? "—" : counts.interested} tone="bg-violet-100 text-violet-600" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section
          ref={formRef}
          className="scroll-mt-4 rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold">
              {editingId === null ? "Create a campaign" : "Edit campaign"}
            </h2>
            {editingId !== null && (
              <button type="button" onClick={resetForm} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800">
                <X size={14} aria-hidden="true" /> Cancel editing
              </button>
            )}
          </div>
          <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
            <label className="text-xs font-medium text-slate-600">
              Category
              <select className={`${fieldClass} mt-1`} value={form.category} onChange={(e) => set("category", e.target.value)}>
                {Object.entries(CATEGORIES).map(([value, { label }]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-medium text-slate-600">
              Title
              <input className={`${fieldClass} mt-1`} value={form.title} onChange={(e) => set("title", e.target.value)} required minLength={2} maxLength={150} placeholder="e.g. 20% off annual plans" />
            </label>
            <label className="text-xs font-medium text-slate-600 md:col-span-2">
              Short summary
              <input className={`${fieldClass} mt-1`} value={form.summary} onChange={(e) => set("summary", e.target.value)} required minLength={2} maxLength={255} placeholder="One line shown on the banner" />
            </label>
            <label className="text-xs font-medium text-slate-600 md:col-span-2">
              Details and eligibility
              <textarea className={`${fieldClass} mt-1 min-h-24`} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Optional" />
            </label>
            <label className="text-xs font-medium text-slate-600 md:col-span-2">
              Destination URL (optional, HTTPS only)
              <input type="url" className={`${fieldClass} mt-1`} value={form.destination_url} onChange={(e) => set("destination_url", e.target.value)} maxLength={500} pattern="https://.*" placeholder="https://example.com/offer" />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Price per employee (optional)
              <input type="number" min="0" step="0.01" className={`${fieldClass} mt-1`} value={form.price_per_employee} onChange={(e) => set("price_per_employee", e.target.value)} />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Currency code
              <input className={`${fieldClass} mt-1`} value={form.currency} onChange={(e) => set("currency", e.target.value.toUpperCase())} maxLength={3} pattern="[A-Z]{3}" required />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Starts at (your local time)
              <input type="datetime-local" step="1" className={`${fieldClass} mt-1`} value={form.starts_at} onChange={(e) => set("starts_at", e.target.value)} />
            </label>
            <label className="text-xs font-medium text-slate-600">
              Ends at (your local time)
              <input type="datetime-local" step="1" className={`${fieldClass} mt-1`} value={form.ends_at} onChange={(e) => set("ends_at", e.target.value)} />
            </label>
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
              >
                <Plus size={16} aria-hidden="true" />
                {busy ? "Saving…" : editingId === null ? "Publish campaign" : "Save changes"}
              </button>
              <button type="button" onClick={resetForm} disabled={busy} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-white disabled:opacity-60">
                Reset
              </button>
            </div>
          </form>
        </section>

        <aside className="space-y-3 xl:sticky xl:top-4 xl:self-start">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Eye size={15} aria-hidden="true" /> Live preview
          </h2>
          <Preview form={form} />
        </aside>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold">Campaigns and offers</h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                className="w-48 rounded-xl border border-slate-200 bg-white/80 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-400"
                placeholder="Search"
                aria-label="Search campaigns"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
              {FILTERS.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setFilter(name)}
                  aria-pressed={filter === name}
                  className={`rounded-lg px-3 py-1 text-xs font-medium transition ${filter === name ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {isLoading && <div className="rounded-2xl border border-white/60 bg-white/70 p-6 text-sm text-slate-500">Loading campaigns…</div>}
        {isError && (
          <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
            Could not load campaigns: {error?.response?.data?.detail || error?.message}{" "}
            <button type="button" className="font-medium underline" onClick={() => refetch()}>Retry</button>
          </div>
        )}
        {!isLoading && !isError && visible.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/50 p-8 text-center text-sm text-slate-500">
            {offers.length === 0 ? "No campaigns yet. Create your first one above." : "No campaigns match this filter."}
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((offer) => {
            const status = campaignStatus(offer, now);
            const category = CATEGORIES[offer.category] || CATEGORIES.promotion;
            return (
              <article key={offer.id} className="overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-sm backdrop-blur">
                <div className={`h-1.5 bg-gradient-to-r ${category.accent}`} />
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}>{status}</span>
                        <span className="text-xs text-slate-500">{category.label}</span>
                      </div>
                      <h3 className="mt-2 break-words font-semibold">{offer.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" disabled={busy} onClick={() => edit(offer)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-white disabled:opacity-60">
                        <Pencil size={13} aria-hidden="true" /> Edit
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => update.mutate({ id: offer.id, payload: { is_active: !offer.is_active } })}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-white disabled:opacity-60"
                      >
                        {offer.is_active ? <PauseCircle size={13} aria-hidden="true" /> : <PlayCircle size={13} aria-hidden="true" />}
                        {offer.is_active ? "Pause" : "Publish"}
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 break-words text-sm text-slate-600">{offer.summary}</p>
                  {offer.description && <p className="mt-2 whitespace-pre-wrap break-words text-xs text-slate-500">{offer.description}</p>}
                  {offer.destination_url && (
                    <a href={offer.destination_url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-indigo-600 hover:underline">
                      <ExternalLink size={12} aria-hidden="true" /> Destination link
                    </a>
                  )}
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500">
                    {offer.price_per_employee != null && (
                      <div className="col-span-2"><dt className="inline">Price: </dt><dd className="inline">{money(offer.price_per_employee, offer.currency)} / employee</dd></div>
                    )}
                    {offer.starts_at && <div className="col-span-2"><dt className="inline">Starts: </dt><dd className="inline">{formatDate(offer.starts_at)}</dd></div>}
                    <div className="col-span-2"><dt className="inline">Ends: </dt><dd className="inline">{formatDate(offer.ends_at)}</dd></div>
                    <div><dt className="inline">Interested: </dt><dd className="inline font-medium text-emerald-600">{offer.response_count?.interested || 0}</dd></div>
                    <div><dt className="inline">Dismissed: </dt><dd className="inline font-medium text-slate-700">{offer.response_count?.dismissed || 0}</dd></div>
                  </dl>
                  <button
                    type="button"
                    className="mt-3 text-sm font-medium text-indigo-600 hover:underline"
                    onClick={() => setResponsesId((current) => (current === offer.id ? null : offer.id))}
                  >
                    {responsesId === offer.id ? "Hide responses" : "View responses"}
                  </button>
                  {responsesId === offer.id && (
                    <div className="mt-3 space-y-2 rounded-xl bg-slate-50 p-3 text-sm">
                      {responses.isLoading && <p>Loading responses…</p>}
                      {responses.isError && (
                        <p role="alert" className="text-rose-600">
                          Could not load responses.{" "}
                          <button type="button" className="underline" onClick={() => responses.refetch()}>Retry</button>
                        </p>
                      )}
                      {!responses.isLoading && !responses.isError && unwrapItems(responses.data).length === 0 && <p className="text-slate-500">No responses yet.</p>}
                      {unwrapItems(responses.data).map((response) => (
                        <p key={response.company_id} className="break-words">
                          {response.company_name} — {response.status}
                          {response.billing_email ? ` (${response.billing_email})` : ""}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
