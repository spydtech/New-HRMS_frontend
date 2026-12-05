// src/components/common/GlassUI.jsx
/* eslint-disable react/prop-types */
import React from "react";

// Reduced blur slightly and made shadows softer for a more solid look
const base =
  "backdrop-blur-md rounded-2xl border shadow-sm transition-colors";

export const GlassCard = ({ children, className = "" }) => (
  <div
    className={`${base} bg-white/95 dark:bg-slate-900/95 ${className}`}
    style={{
      // We remove the CSS var here so the Tailwind class takes precedence
      borderColor: "var(--glass-border)",
      color: "var(--glass-text)",
    }}
  >
    {children}
  </div>
);

export const GlassInput = ({ label, error, className = "", ...props }) => (
  <label className="block">
    {label && (
      <span
        className="block mb-1 text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: "var(--glass-text-muted)" }}
      >
        {label}
      </span>
    )}
    <input
      {...props}
      className={`w-full rounded-xl px-3 py-2 text-sm outline-none border transition-all bg-white dark:bg-slate-800 ${className}`}
      style={{
        // Replaced var(--input-bg) with solid background
        borderColor: error ? "#f43f5e" : "var(--glass-border)",
        color: "var(--glass-text)",
      }}
    />
    {error && <span className="text-[11px] text-rose-500 mt-1 block">{error}</span>}
  </label>
);

export const GlassSelect = ({ label, error, className = "", children, ...props }) => (
  <label className="block">
    {label && (
      <span
        className="block mb-1 text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: "var(--glass-text-muted)" }}
      >
        {label}
      </span>
    )}
    <select
      {...props}
      className={`w-full rounded-xl px-3 py-2 text-sm outline-none border transition-all bg-white dark:bg-slate-800 ${className}`}
      style={{
        borderColor: error ? "#f43f5e" : "var(--glass-border)",
        color: "var(--glass-text)",
      }}
    >
      {children}
    </select>
    {error && <span className="text-[11px] text-rose-500 mt-1 block">{error}</span>}
  </label>
);

export const GlassButton = ({ variant = "primary", className = "", children, ...props }) => {
  const styles =
    variant === "primary"
      ? { background: "var(--primary)", color: "#fff", borderColor: "transparent" }
      : variant === "danger"
      ? { background: "rgba(244,63,94,0.1)", color: "#f43f5e", borderColor: "rgba(244,63,94,0.3)" }
      : { background: "transparent", color: "var(--glass-text)", borderColor: "var(--glass-border)" };

  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all active:scale-[0.98] disabled:opacity-50 ${
        variant === "ghost" ? "hover:bg-slate-100 dark:hover:bg-slate-800" : ""
      } ${className}`}
      style={styles}
    >
      {children}
    </button>
  );
};

export const GlassBadge = ({ children, tone = "neutral" }) => {
  const tones = {
    neutral: { bg: "bg-slate-100 dark:bg-slate-800", fg: "var(--glass-text-muted)" },
    primary: { bg: "rgba(var(--primary-rgb),0.12)", fg: "var(--primary)" },
    success: { bg: "rgba(16,185,129,0.12)", fg: "#10b981" },
    danger: { bg: "rgba(244,63,94,0.12)", fg: "#f43f5e" },
  };
  const t = tones[tone] || tones.neutral;
  
  // If tone is neutral, we use the Tailwind class, else inline style
  const isNeutral = tone === "neutral";
  
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${isNeutral ? t.bg : ""}`}
      style={isNeutral ? { color: t.fg } : { background: t.bg, color: t.fg }}
    >
      {children}
    </span>
  );
};

export const GlassModal = ({ open, title, onClose, children, width = 520 }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Darkened backdrop slightly for better focus */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative rounded-2xl border shadow-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900"
        style={{
          maxWidth: width,
          borderColor: "var(--glass-border)",
          color: "var(--glass-text)",
        }}
      >
        <div
          className="flex items-center justify-between px-5 py-4 border-b sticky top-0 z-10 bg-white dark:bg-slate-900"
          style={{ borderColor: "var(--glass-border)" }}
        >
          <h3 className="text-sm font-bold">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-rose-500/10 text-rose-500"
          >
            ✕
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export const Spinner = ({ size = 18 }) => (
  <div
    className="inline-block rounded-full border-2 border-t-transparent animate-spin"
    style={{
      width: size,
      height: size,
      borderColor: "var(--primary)",
      borderTopColor: "transparent",
    }}
  />
);