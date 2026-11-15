// src/context/ThemeContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

// ─── Color helpers ────────────────────────────────────────────────
export const darken = (hex, percent) => {
  if (!/^#[0-9a-f]{6}$/i.test(hex || "")) hex = "#0098F1";
  const num = parseInt(hex.slice(1), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.max(0, (num >> 16) - amt);
  const G = Math.max(0, ((num >> 8) & 0x00ff) - amt);
  const B = Math.max(0, (num & 0x0000ff) - amt);
  return `#${((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1)}`;
};

const hexToRgb = (hex) => {
  if (!/^#?[0-9a-f]{6}$/i.test(hex || "")) return "0, 152, 241";
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}`
    : "0, 152, 241";
};

const getContrastForeground = (hex) => {
  if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return "#FFFFFF";
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const L = 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  return L > 0.45 ? "#1E293B" : "#FFFFFF";
};

export const buildGradient = (stops, direction = "135deg") => {
  const list = (stops && stops.length ? stops : ["#0098F1"]).slice(0, 3);
  if (list.length === 1) {
    return `linear-gradient(${direction}, ${list[0]} 0%, ${darken(list[0], 20)} 100%)`;
  }
  const step = 100 / (list.length - 1);
  const parts = list.map((c, i) => `${c} ${Math.round(i * step)}%`).join(", ");
  return `linear-gradient(${direction}, ${parts})`;
};

// ─── 12 preset themes ────────────────────────────────────────────
export const defaultThemes = {
  blue:    { name: "Ocean Blue",       primary: "#0098F1", hover: "#0077cc", stops: ["#0098F1", "#0077cc"] },
  emerald: { name: "Emerald Green",    primary: "#10B981", hover: "#059669", stops: ["#10B981", "#047857"] },
  violet:  { name: "Royal Violet",     primary: "#8B5CF6", hover: "#7C3AED", stops: ["#8B5CF6", "#6D28D9"] },
  rose:    { name: "Rose Red",         primary: "#F43F5E", hover: "#E11D48", stops: ["#F43F5E", "#BE123C"] },
  amber:   { name: "Amber Orange",     primary: "#F59E0B", hover: "#D97706", stops: ["#F59E0B", "#B45309"] },
  orange:  { name: "Sunset Orange",    primary: "#F97316", hover: "#EA580C", stops: ["#F97316", "#C2410C"] },
  pink:    { name: "Hot Pink",         primary: "#EC4899", hover: "#DB2777", stops: ["#EC4899", "#BE185D"] },
  fuchsia: { name: "Electric Fuchsia", primary: "#D946EF", hover: "#C026D3", stops: ["#D946EF", "#A21CAF"] },
  slate:   { name: "Modern Slate",     primary: "#475569", hover: "#334155", stops: ["#475569", "#1E293B"] },
  indigo:  { name: "Indigo Dream",     primary: "#6366F1", hover: "#4F46E5", stops: ["#6366F1", "#4338CA"] },
  teal:    { name: "Deep Teal",        primary: "#14B8A6", hover: "#0D9488", stops: ["#14B8A6", "#0F766E"] },
  cyan:    { name: "Bright Cyan",      primary: "#06B6D4", hover: "#0891B2", stops: ["#06B6D4", "#0E7490"] },
};

const buildCustomTheme = (colors) => {
  const list = (colors && colors.length ? colors : ["#0098F1"]).slice(0, 3);
  const primary = list[0];
  const hover = list[1] || darken(primary, 15);
  const stops = list.length === 1 ? [list[0], darken(list[0], 25)] : list;
  return {
    name: "Custom Theme",
    primary,
    hover,
    sidebarFrom: stops[0],
    sidebarTo: stops[stops.length - 1],
    stops,
  };
};

// ─── Scoped localStorage helpers ─────────────────────────────────
const THEME_KEY = (scope) => `hrms_theme_${scope}`;
const COLORS_KEY = (scope) => `hrms_custom_colors_${scope}`;

const loadTheme = (scope) => {
  const scoped = localStorage.getItem(THEME_KEY(scope));
  if (scoped) return scoped;

  if (scope === "hr") {
    const old = localStorage.getItem("hrms_theme");
    if (old) {
      localStorage.setItem(THEME_KEY("hr"), old);
      return old;
    }
  }
  return "blue";
};

const loadCustomColors = (scope) => {
  try {
    const arr = JSON.parse(localStorage.getItem(COLORS_KEY(scope)) || "null");
    if (Array.isArray(arr) && arr.length >= 1 && arr.length <= 3) return arr;
  } catch { /* ignore */ }

  if (scope === "hr") {
    try {
      const arr = JSON.parse(localStorage.getItem("hrms_custom_colors") || "null");
      if (Array.isArray(arr) && arr.length >= 1 && arr.length <= 3) {
        localStorage.setItem(COLORS_KEY("hr"), JSON.stringify(arr));
        return arr;
      }
    } catch { /* ignore */ }

    const old = localStorage.getItem("hrms_custom_color");
    if (old && /^#[0-9a-f]{6}$/i.test(old)) {
      const migrated = [old, darken(old, 15)];
      localStorage.setItem(COLORS_KEY("hr"), JSON.stringify(migrated));
      return migrated;
    }
  }
  return ["#0098F1", "#0077cc"];
};

// ─── Provider ─────────────────────────────────────────────────────
export const ThemeProvider = ({ children, scope = "hr" }) => {
  const [theme, setThemeState] = useState(() => loadTheme(scope));
  const [customColors, setCustomColorsRaw] = useState(() => loadCustomColors(scope));

  const [themes, setThemes] = useState(() => ({
    ...defaultThemes,
    custom: buildCustomTheme(customColors),
  }));

  useEffect(() => {
    setThemeState(loadTheme(scope));
    setCustomColorsRaw(loadCustomColors(scope));
  }, [scope]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY(scope), theme);
  }, [theme, scope]);

  useEffect(() => {
    localStorage.setItem(COLORS_KEY(scope), JSON.stringify(customColors));
  }, [customColors, scope]);

  useEffect(() => {
    setThemes({ ...defaultThemes, custom: buildCustomTheme(customColors) });
  }, [customColors]);

  // ✨ FIX: when theme === "custom", derive directly from customColors
  //    so there's no 1-frame flash while dragging color pickers.
  useEffect(() => {
    const t =
      theme === "custom"
        ? buildCustomTheme(customColors)
        : themes[theme] || themes.blue;

    const stops = t.stops || [t.sidebarFrom, t.sidebarTo];
    const root = document.documentElement;

    root.style.setProperty("--primary", t.primary);
    root.style.setProperty("--primary-hover", t.hover);
    root.style.setProperty("--primary-foreground", getContrastForeground(t.primary));
    root.style.setProperty("--sidebar-from", stops[0]);
    root.style.setProperty("--sidebar-to", stops[stops.length - 1]);
    root.style.setProperty("--primary-rgb", hexToRgb(t.primary));
    root.style.setProperty("--primary-hover-rgb", hexToRgb(t.hover));

    root.style.setProperty("--gradient", buildGradient(stops, "135deg"));
    root.style.setProperty("--gradient-vertical", buildGradient(stops, "to bottom"));
    root.style.setProperty("--gradient-hover", buildGradient([...stops].reverse(), "135deg"));

    const softParts = stops.map((c, i) => {
      const pct = stops.length > 1 ? Math.round((i / (stops.length - 1)) * 100) : 0;
      const alpha = 0.12 - i * 0.03;
      return `rgba(${hexToRgb(c)}, ${alpha}) ${pct}%`;
    });
    root.style.setProperty("--gradient-soft", `linear-gradient(135deg, ${softParts.join(", ")})`);

    root.style.setProperty(
      "--gradient-radial",
      `radial-gradient(circle at top left, ${stops[0]} 0%, ${stops[stops.length - 1]} 100%)`
    );
  }, [theme, themes, customColors]);

  const setTheme = (next) => setThemeState(next);

  const setCustomColors = (next) => {
    const arr = (Array.isArray(next) ? next : [next])
      .filter((c) => /^#[0-9a-f]{6}$/i.test(c || ""))
      .slice(0, 3);
    setCustomColorsRaw(arr);
  };

  const setCustomColor = (hex) => setCustomColors([hex]);
  const customColor = customColors[0] || "#0098F1";

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        themes,
        customColors,
        setCustomColors,
        customColor,
        setCustomColor,
        buildGradient,
        darken,
        scope,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    console.warn("[useTheme] Outside <ThemeProvider>. Using fallback.");
    return {
      theme: "blue",
      setTheme: () => {},
      themes: defaultThemes,
      customColor: "#0098F1",
      setCustomColor: () => {},
      customColors: ["#0098F1", "#0077cc"],
      setCustomColors: () => {},
      buildGradient,
      darken,
      scope: "hr",
    };
  }
  return ctx;
};