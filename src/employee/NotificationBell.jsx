// src/components/NotificationBell.jsx
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoNotificationsOutline } from "react-icons/io5";
import { notificationsAPI } from "../services/api";

const POLL_MS = 30000;
const FALLBACK_AVATAR =
  "https://ui-avatars.com/api/?background=0098F1&color=fff&name=";

const fmtWhen = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return d.toLocaleDateString();
};

const avatarFor = (actor) =>
  actor?.profile_image ||
  `${FALLBACK_AVATAR}${encodeURIComponent(actor?.name || "?")}`;

export default function NotificationBell() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef(null);

  const refreshCount = useCallback(async () => {
    try {
      const { data } = await notificationsAPI.unreadCount();
      setUnread(data?.total || 0);
    } catch {
      /* silent */
    }
  }, []);

  const loadList = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await notificationsAPI.list({ limit: 15 });
      setItems(data?.items || []);
      setUnread(data?.unread || 0);
    } catch {
      /* silent */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCount();
    const id = setInterval(refreshCount, POLL_MS);
    return () => clearInterval(id);
  }, [refreshCount]);

  useEffect(() => {
    if (open) loadList();
  }, [open, loadList]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  const handleItemClick = async (n) => {
    try {
      if (!n.is_read) {
        await notificationsAPI.markOneRead(n.id);
        setItems((prev) =>
          prev.map((x) => (x.id === n.id ? { ...x, is_read: true } : x))
        );
        setUnread((u) => Math.max(0, u - 1));
      }
    } catch {
      /* ignore */
    }
    setOpen(false);
    if (n.link) navigate(n.link);
  };

  const handleMarkAll = async () => {
    try {
      await notificationsAPI.markAllRead();
      setItems((prev) => prev.map((x) => ({ ...x, is_read: true })));
      setUnread(0);
    } catch {
      /* ignore */
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition"
        aria-label="Notifications"
      >
        <IoNotificationsOutline className="text-2xl text-[#2A546D]" />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[360px] max-w-[95vw] bg-white rounded-lg shadow-xl border border-gray-200 z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <h3 className="font-semibold text-[#2A546D]">Notifications</h3>
            {items.some((n) => !n.is_read) && (
              <button
                onClick={handleMarkAll}
                className="text-xs text-[#2A546D] hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-[400px] overflow-y-auto">
            {loading && (
              <div className="p-4 text-center text-sm text-gray-500">
                Loading…
              </div>
            )}
            {!loading && items.length === 0 && (
              <div className="p-6 text-center text-sm text-gray-500">
                No notifications yet.
              </div>
            )}
            {!loading &&
              items.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleItemClick(n)}
                  className={`w-full text-left px-4 py-3 border-b last:border-b-0 hover:bg-gray-50 flex gap-3 ${
                    !n.is_read ? "bg-blue-50/40" : ""
                  }`}
                >
                  <img
                    src={avatarFor(n.actor)}
                    alt={n.actor?.name || "system"}
                    className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_AVATAR;
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {n.title}
                      </p>
                      <span className="text-[10px] text-gray-400 flex-shrink-0">
                        {fmtWhen(n.created_at)}
                      </span>
                    </div>
                    {n.body && (
                      <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">
                        {n.body}
                      </p>
                    )}
                    {!n.is_read && (
                      <span className="inline-block w-2 h-2 rounded-full bg-[#2A546D] mt-1" />
                    )}
                  </div>
                </button>
              ))}
          </div>

          <div className="p-2 border-t text-center">
            <button
              className="text-xs text-[#2A546D] hover:underline"
              onClick={() => {
                setOpen(false);
                navigate("/notifications");
              }}
            >
              View all
            </button>
          </div>
        </div>
      )}
    </div>
  );
}