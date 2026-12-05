import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { notificationsAPI } from "../services/api";

const PAGE_SIZE = 30;

export default function NotificationsPage({ onOpenNotification }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestRef = useRef(0);

  const load = useCallback(async (offset = 0) => {
    const requestId = ++requestRef.current;
    setLoading(true);
    setError("");
    try {
      const { data } = await notificationsAPI.list({ limit: PAGE_SIZE, offset });
      if (requestId !== requestRef.current) return;
      setItems((previous) => offset ? [...previous, ...data.items] : data.items);
      setTotal(data.total);
    } catch (err) {
      console.error("Could not load notifications:", err);
      if (requestId === requestRef.current) setError("Could not load notifications. Please try again.");
    } finally {
      if (requestId === requestRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    return () => { requestRef.current += 1; };
  }, [load]);

  const open = async (item) => {
    const marked = await onOpenNotification(item);
    if (marked) setItems((previous) => previous.map((entry) => entry.id === item.id ? { ...entry, is_read: true } : entry));
  };

  return (
    <section className="mx-auto max-w-4xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Notifications</h1>
        <p className="text-sm text-slate-500">Your recent updates</p>
      </div>
      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}{" "}
          <button type="button" className="font-semibold underline" onClick={() => load(items.length)}>Retry</button>
        </div>
      )}
      {!loading && !error && items.length === 0 && <p className="rounded-xl bg-white/70 p-6 text-sm">No notifications yet.</p>}
      <div className="space-y-2">
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => open(item)} className={`w-full rounded-xl border p-4 text-left ${item.is_read ? "bg-white/60" : "border-primary/30 bg-primary-soft"}`}>
            <span className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold">{item.title}</span>
              <span className="text-xs text-slate-500">{item.created_at ? new Date(item.created_at).toLocaleString() : ""}</span>
            </span>
            {item.body && <span className="mt-1 block whitespace-pre-wrap text-sm text-slate-600">{item.body}</span>}
            {!item.is_read && <span className="mt-2 block text-xs font-semibold text-primary">Unread</span>}
          </button>
        ))}
      </div>
      {loading && <p role="status" className="text-sm text-slate-500">Loading notifications...</p>}
      {!loading && items.length < total && (
        <button type="button" onClick={() => load(items.length)} className="rounded-xl border px-4 py-2 text-sm font-semibold">Load more</button>
      )}
    </section>
  );
}

NotificationsPage.propTypes = {
  onOpenNotification: PropTypes.func.isRequired,
};
