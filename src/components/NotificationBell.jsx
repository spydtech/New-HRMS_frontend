// src/components/NotificationBell.jsx
import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  IoNotificationsOutline,
  IoCheckmarkDoneOutline,
} from "react-icons/io5";
import { FiInbox, FiExternalLink } from "react-icons/fi";
import { notificationsAPI } from "../services/api";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../super_admin/ui/Toast";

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
  onOpenNotification,
  onViewNotifications,
}) {
  const { themes, theme } = useTheme();
  const toast = useToast();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarFor = (actor) => {
    if (actor?.profile_image) return actor.profile_image;
    if (actor?.profileImage) return actor.profileImage;
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
      actor?.name || "?"
    )}`;
  };

  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");
  const wrapperRef = useRef(null);

  const refreshCount = useCallback(async () => {
    try {
      const { data } = await notificationsAPI.unreadCount();
      setUnread(data?.total || 0);
    } catch (error) {
      console.error("Could not load notification count:", error);
    }
  }, []);

  const loadList = useCallback(async () => {
    setLoading(true);
    setListError("");
    try {
      const { data } = await notificationsAPI.list({ limit: 15 });
      setItems(data?.items || []);
      setUnread(data?.unread || 0);
    } catch (error) {
      console.error("Could not load notifications:", error);
      setListError("Could not load notifications. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCount();
    const id = setInterval(refreshCount, POLL_MS);
    window.addEventListener("hrms:notifications-changed", refreshCount);
    return () => {
      clearInterval(id);
      window.removeEventListener("hrms:notifications-changed", refreshCount);
    };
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
    setOpen(false);
    if (!onOpenNotification) {
      toast.info("Notifications are unavailable in this view.");
      return;
    }
    await onOpenNotification(n);
  };

  const handleMarkAll = async () => {
    try {
      await notificationsAPI.markAllRead();
      setItems((prev) => prev.map((x) => ({ ...x, is_read: true })));
      setUnread(0);
      window.dispatchEvent(new Event("hrms:notifications-changed"));
    } catch (error) {
      console.error("Could not mark notifications as read:", error);
      toast.error("Could not mark notifications as read.");
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
          open
            ? "bg-[var(--primary)] text-white shadow-md shadow-[rgba(var(--primary-rgb),0.3)]"
            : "text-slate-600 hover:text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.08)]"
        }`}
        aria-label="Notifications"
        aria-expanded={open}
      >
        <IoNotificationsOutline className="text-xl" style={{ color: open ? undefined : iconColor }} />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 border-2 border-white shadow-sm">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed left-3 right-3 top-16 mt-2 bg-white/90 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/60 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:w-[380px] sm:max-w-[calc(100vw-2rem)]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/40 bg-white/40">
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-bold" style={{ color: accentColor }}>
                Notifications
              </h3>
              {unread > 0 && (
                <span className="bg-rose-500 text-white text-[9px] font-bold rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center shadow-sm">
                  {unread > 99 ? "99+" : unread}
                </span>
              )}
            </div>
            {items.some((n) => !n.is_read) && (
              <button
                onClick={handleMarkAll}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)] px-2 py-1 rounded-md transition-colors"
              >
                <IoCheckmarkDoneOutline size={12} />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-[420px] overflow-y-auto scrollbar-thin">
            {loading && (
              <div className="p-3 space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-start gap-3 p-2 animate-pulse">
                    <div className="w-9 h-9 rounded-full bg-slate-200/70 flex-shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 bg-slate-200/70 rounded w-3/4" />
                      <div className="h-2.5 bg-slate-200/50 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && listError && (
              <div role="alert" className="p-4 text-sm text-red-700">
                {listError} <button type="button" className="font-semibold underline" onClick={loadList}>Retry</button>
              </div>
            )}

            {!loading && !listError && items.length === 0 && (
              <div className="py-10 px-6 text-center">
                <div className="w-12 h-12 rounded-full bg-white/50 border border-white/60 flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <FiInbox size={20} className="text-slate-400" />
                </div>
                <p className="text-[13px] font-semibold text-slate-700 mb-0.5">All caught up</p>
                <p className="text-[11px] text-slate-500">No new notifications right now.</p>
              </div>
            )}

            {!loading && !listError &&
              items.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleItemClick(n)}
                  className={`w-full text-left px-3 py-2.5 border-b border-white/30 last:border-0 flex gap-2.5 transition-colors group ${
                    !n.is_read
                      ? "bg-[rgba(var(--primary-rgb),0.06)] hover:bg-[rgba(var(--primary-rgb),0.1)]"
                      : "hover:bg-white/50"
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={avatarFor(n.actor)}
                      alt={n.actor?.name || "system"}
                      className="w-9 h-9 rounded-full object-cover border border-white/80 shadow-sm bg-slate-100"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = avatarFor({ name: n.actor?.name || "?" });
                      }}
                    />
                    {!n.is_read && (
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--primary)] border-2 border-white shadow-sm" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-[12.5px] truncate ${!n.is_read ? "font-bold text-slate-900" : "font-semibold text-slate-800"}`}>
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
                      <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity">
                        <FiExternalLink size={9} />
                        View
                      </span>
                    )}
                  </div>
                </button>
              ))}
          </div>

          <div className="p-2 border-t border-white/40 bg-white/30">
            <button
              className="w-full h-9 rounded-xl text-[12px] font-bold text-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)] transition-colors"
              onClick={() => {
                setOpen(false);
                if (onViewNotifications) onViewNotifications();
                else toast.info("Notifications are unavailable in this view.");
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

NotificationBell.propTypes = {
  iconColor: PropTypes.string,
  accentColor: PropTypes.string,
  onOpenNotification: PropTypes.func,
  onViewNotifications: PropTypes.func,
};