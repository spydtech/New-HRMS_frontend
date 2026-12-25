// src/components/common/ThemeToggle.jsx
import { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import { FaMoon, FaSun, FaPalette } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle({ variant = "mode" }) {
  const { mode, toggle, theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // ── Simple light/dark mode button ──
  if (variant === "mode") {
    return (
      <button
        onClick={toggle}
        title={mode === "dark" ? "Switch to light" : "Switch to dark"}
        aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all border shrink-0"
        style={{
          background: "var(--glass-hover)",
          borderColor: "var(--glass-border)",
          color: "var(--glass-text)",
        }}
      >
        {mode === "dark" ? <FaSun size={15} /> : <FaMoon size={15} />}
      </button>
    );
  }

  // ── Full theme picker (mode toggle + preset themes) ──
  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        title="Change theme"
        aria-label="Change theme"
        aria-expanded={open}
        className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all border shrink-0"
        style={{
          background: "var(--glass-hover)",
          borderColor: "var(--glass-border)",
          color: "var(--glass-text)",
        }}
      >
        <FaPalette size={15} />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-64 rounded-xl border shadow-2xl p-3 z-[200] backdrop-blur-xl"
          style={{
            background: "var(--glass-bg)",
            borderColor: "var(--glass-border)",
            color: "var(--glass-text)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--glass-text-muted)" }}>
              Appearance
            </span>
            <button
              onClick={toggle}
              className="px-2 py-1 rounded-md text-xs font-semibold border"
              style={{ borderColor: "var(--glass-border)" }}
            >
              {mode === "dark" ? "☀ Light" : "🌙 Dark"}
            </button>
          </div>

          <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto">
            {Object.entries(themes).map(([key, t]) => {
              if (key === "custom") return null;
              const active = theme === key;
              return (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  title={t.name}
                  aria-label={`Apply ${t.name}`}
                  aria-pressed={active}
                  className="h-10 rounded-lg border-2 px-1 text-[9px] font-semibold transition-transform hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${t.stops[0]}, ${t.stops[t.stops.length - 1]})`,
                    borderColor: active ? "var(--glass-text)" : "transparent",
                  }}
                >{t.name}</button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

ThemeToggle.propTypes = { variant: PropTypes.string };