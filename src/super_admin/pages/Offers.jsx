import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Megaphone, Plus } from "lucide-react";
import { platformAPI } from "../../services/api";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { useToast } from "../ui/Toast";
import { extractError, money } from "../../lib/format";

const EMPTY_FORM = {
  category: "promotion",
  title: "",
  summary: "",
  description: "",
  price_per_employee: "",
  currency: "INR",
  starts_at: "",
  ends_at: "",
};

const unwrapItems = (response) => {
  const data = response?.data?.data ?? response?.data;
  return Array.isArray(data) ? data : [];
};

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString() : "No end date";

export default function OffersPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const queryClient = useQueryClient();
  const toast = useToast();
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["platform-offers"],
    queryFn: () => platformAPI.getOffers(),
  });
  const offers = unwrapItems(data);
  const now = Date.now();
  const scheduledCount = offers.filter((offer) =>
    offer.is_active && offer.starts_at && new Date(offer.starts_at).getTime() > now
  ).length;
  const liveCount = offers.filter((offer) =>
    offer.is_active &&
    (!offer.starts_at || new Date(offer.starts_at).getTime() <= now) &&
    (!offer.ends_at || new Date(offer.ends_at).getTime() >= now)
  ).length;
  const responseCount = offers.reduce(
    (total, offer) =>
      total +
      Number(offer.response_count?.interested || 0) +
      Number(offer.response_count?.dismissed || 0),
    0
  );

  const save = useMutation({
    mutationFn: (payload) => platformAPI.createOffer(payload),
    onSuccess: () => {
      toast.success("Offer published");
      setForm(EMPTY_FORM);
      queryClient.invalidateQueries({ queryKey: ["platform-offers"] });
    },
    onError: (e) => toast.error(extractError(e)),
  });
  const update = useMutation({
    mutationFn: ({ id, payload }) => platformAPI.updateOffer(id, payload),
    onSuccess: () => {
      toast.success("Offer updated");
      queryClient.invalidateQueries({ queryKey: ["platform-offers"] });
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const submit = (event) => {
    event.preventDefault();
    save.mutate({
      ...form,
      price_per_employee:
        form.price_per_employee === "" ? null : Number(form.price_per_employee),
      starts_at: form.starts_at || null,
      ends_at: form.ends_at || null,
    });
  };
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="space-y-6">
      <header>
        <div className="flex items-center gap-2">
          <Megaphone className="text-primary" size={20} aria-hidden="true" />
          <h1 className="text-2xl font-semibold">In-app campaigns &amp; offers</h1>
        </div>
        <p className="mt-1 text-sm text-muted">
          Schedule promotional banners and benefits for company administrators.
          Responses collect interest only; these are in-app promotions, not Google or Meta ad campaigns.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted">Live campaigns</p>
          <p className="mt-1 text-2xl font-semibold">{isLoading ? "—" : liveCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted">Scheduled</p>
          <p className="mt-1 text-2xl font-semibold">{isLoading ? "—" : scheduledCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted">Company responses</p>
          <p className="mt-1 text-2xl font-semibold">{isLoading ? "—" : responseCount}</p>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="mb-4 text-base font-semibold">Create an in-app campaign</h2>
        <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
          <select
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm"
            value={form.category}
            onChange={(event) => set("category", event.target.value)}
            aria-label="Offer category"
          >
            <option value="promotion">Promotion / plan</option>
            <option value="insurance">Employee insurance</option>
            <option value="benefit">Employee benefits</option>
          </select>
          <Input
            placeholder="Title"
            value={form.title}
            onChange={(event) => set("title", event.target.value)}
            required
            maxLength={150}
          />
          <Input
            className="md:col-span-2"
            placeholder="Short summary"
            value={form.summary}
            onChange={(event) => set("summary", event.target.value)}
            required
            maxLength={255}
          />
          <textarea
            className="min-h-24 rounded-lg border border-slate-200 px-3 py-2 text-sm md:col-span-2"
            placeholder="Details and eligibility information"
            value={form.description}
            onChange={(event) => set("description", event.target.value)}
          />
          <Input
            type="number"
            min="0"
            step="0.01"
            placeholder="Optional price per employee"
            value={form.price_per_employee}
            onChange={(event) => set("price_per_employee", event.target.value)}
          />
          <Input
            placeholder="Currency code"
            value={form.currency}
            onChange={(event) => set("currency", event.target.value.toUpperCase())}
            maxLength={3}
            required
          />
          <label className="text-xs text-muted">
            Starts at
            <Input
              type="datetime-local"
              value={form.starts_at}
              onChange={(event) => set("starts_at", event.target.value)}
            />
          </label>
          <label className="text-xs text-muted">
            Ends at
            <Input
              type="datetime-local"
              value={form.ends_at}
              onChange={(event) => set("ends_at", event.target.value)}
            />
          </label>
          <div className="md:col-span-2">
            <Button type="submit" disabled={save.isPending}>
              <Plus size={16} />
              {save.isPending ? "Publishing…" : "Publish campaign"}
            </Button>
          </div>
        </form>
      </Card>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Campaigns and offers</h2>
        {isLoading && <Card className="p-6 text-sm text-muted">Loading offers…</Card>}
        {isError && (
          <Card className="p-6 text-sm text-red-600">
            Could not load offers: {error?.response?.data?.detail || error?.message}
          </Card>
        )}
        {!isLoading && !isError && offers.length === 0 && (
          <Card className="p-6 text-sm text-muted">No offers have been created.</Card>
        )}
        <div className="grid gap-4 lg:grid-cols-2">
          {offers.map((offer) => (
            <Card key={offer.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge color={offer.is_active ? "green" : "gray"}>
                    {offer.category}
                  </Badge>
                  <h3 className="mt-2 font-semibold">{offer.title}</h3>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  disabled={update.isPending}
                  onClick={() =>
                    update.mutate({
                      id: offer.id,
                      payload: { is_active: !offer.is_active },
                    })
                  }
                >
                  {offer.is_active ? "Pause" : "Publish"}
                </Button>
              </div>
              <p className="mt-2 text-sm text-muted">{offer.summary}</p>
              {offer.description && (
                <p className="mt-2 whitespace-pre-wrap text-xs text-slate-600">
                  {offer.description}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                {offer.price_per_employee != null && (
                  <span>{money(offer.price_per_employee, offer.currency)} / employee</span>
                )}
                <span>Ends: {formatDate(offer.ends_at)}</span>
                <span>
                  Interested: {offer.response_count?.interested || 0}
                </span>
                <span>Dismissed: {offer.response_count?.dismissed || 0}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
