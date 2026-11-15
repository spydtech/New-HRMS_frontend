// src/components/NotificationBell.jsx
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  IoNotificationsOutline,
  IoCheckmarkDoneOutline,
} from "react-icons/io5";
import { FiInbox, FiExternalLink } from "react-icons/fi";
import { notificationsAPI } from "../services/api";
import { useTheme } from "../context/ThemeContext";

const POLL_MS = 30000;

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

export default function NotificationBell({
  iconColor = "var(--primary)",
  accentColor = "var(--primary)",
}) {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarFor = (actor) => {
    if (actor?.profile_image) return actor.profile_image;
    if (actor?.profileImage) return actor.profileImage;
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
      actor?.name || "?"
    )}`;
  };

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

  const unreadCount = items.filter((n) => !n.is_read).length;

  return (
    <div ref={wrapperRef} className="relative">
      {/* Bell button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`relative w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
          open
            ? "bg-primary text-primary-foreground shadow-sm shadow-primary-sm"
            : "text-slate-600 hover:text-primary hover:bg-primary-soft"
        }`}
        aria-label="Notifications"
        aria-expanded={open}
      >
        <IoNotificationsOutline className="text-xl" style={{ color: open ? undefined : iconColor }} />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[9px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 border-2 border-white shadow-sm">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[380px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <h3
                className="text-[14px] font-bold"
                style={{ color: accentColor }}
              >
                Notifications
              </h3>
              {unread > 0 && (
                <span className="bg-rose-500 text-white text-[9px] font-bold rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center">
                  {unread > 99 ? "99+" : unread}
                </span>
              )}
            </div>
            {items.some((n) => !n.is_read) && (
              <button
                onClick={handleMarkAll}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:bg-primary-soft px-2 py-1 rounded-md transition-colors"
              >
                <IoCheckmarkDoneOutline size={12} />
                Mark all read
              </button>
            )}
          </div>

          {/* List body */}
          <div className="max-h-[420px] overflow-y-auto scrollbar-thin">
            {loading && (
              <div className="p-3 space-y-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-2 animate-pulse"
                  >
                    <div className="w-9 h-9 rounded-full bg-slate-200/70 flex-shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 bg-slate-200/70 rounded w-3/4" />
                      <div className="h-2.5 bg-slate-200/50 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && items.length === 0 && (
              <div className="py-10 px-6 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-3">
                  <FiInbox size={20} className="text-slate-400" />
                </div>
                <p className="text-[13px] font-semibold text-slate-700 mb-0.5">
                  All caught up
                </p>
                <p className="text-[11px] text-slate-500">
                  No new notifications right now.
                </p>
              </div>
            )}

            {!loading &&
              items.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleItemClick(n)}
                  className={`w-full text-left px-3 py-2.5 border-b border-slate-100 last:border-0 flex gap-2.5 transition-colors group ${
                    !n.is_read
                      ? "bg-primary-soft/50 hover:bg-primary-soft"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={avatarFor(n.actor)}
                      alt={n.actor?.name || "system"}
                      className="w-9 h-9 rounded-full object-cover border border-white shadow-sm bg-slate-100"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = avatarFor({
                          name: n.actor?.name || "?",
                        });
                      }}
                    />
                    {!n.is_read && (
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-white shadow-sm" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`text-[12.5px] truncate ${
                          !n.is_read
                            ? "font-bold text-slate-900"
                            : "font-semibold text-slate-800"
                        }`}
                      >
                        {n.title}
                      </p>
                      <span className="text-[9.5px] text-slate-400 flex-shrink-0 font-medium tabular-nums">
                        {fmtWhen(n.created_at)}
                      </span>
                    </div>
                    {n.body && (
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">
                        {n.body}
                      </p>
                    )}
                    {n.link && (
                      <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        <FiExternalLink size={9} />
                        View
                      </span>
                    )}
                  </div>
                </button>
              ))}
          </div>

          {/* Footer */}
          <div className="p-2 border-t border-slate-100 bg-slate-50/50">
            <button
              className="w-full h-9 rounded-lg text-[12px] font-bold text-primary hover:bg-primary-soft transition-colors"
              onClick={() => {
                setOpen(false);
                navigate("/admin/notifications");
              }}
            >
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}