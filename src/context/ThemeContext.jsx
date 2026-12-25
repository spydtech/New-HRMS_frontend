// // src/context/ThemeContext.jsx
// import React, { createContext, useContext, useEffect, useState } from "react";

// const ThemeContext = createContext(null);

// // ─── Color helpers ────────────────────────────────────────────────
// export const darken = (hex, percent) => {
//   if (!/^#[0-9a-f]{6}$/i.test(hex || "")) hex = "#0098F1";
//   const num = parseInt(hex.slice(1), 16);
//   const amt = Math.round(2.55 * percent);
//   const R = Math.max(0, (num >> 16) - amt);
//   const G = Math.max(0, ((num >> 8) & 0x00ff) - amt);
//   const B = Math.max(0, (num & 0x0000ff) - amt);
//   return `#${((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1)}`;
// };

// const hexToRgb = (hex) => {
//   if (!/^#?[0-9a-f]{6}$/i.test(hex || "")) return "0, 152, 241";
//   const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
//   return m
//     ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}`
//     : "0, 152, 241";
// };

// const getContrastForeground = (hex) => {
//   if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return "#FFFFFF";
//   const r = parseInt(hex.slice(1, 3), 16);
//   const g = parseInt(hex.slice(3, 5), 16);
//   const b = parseInt(hex.slice(5, 7), 16);
//   const [rs, gs, bs] = [r, g, b].map((c) => {
//     const s = c / 255;
//     return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
//   });
//   const L = 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
//   return L > 0.45 ? "#1E293B" : "#FFFFFF";
// };

// export const buildGradient = (stops, direction = "135deg") => {
//   const list = (stops && stops.length ? stops : ["#0098F1"]).slice(0, 3);
//   if (list.length === 1) {
//     return `linear-gradient(${direction}, ${list[0]} 0%, ${darken(list[0], 20)} 100%)`;
//   }
//   const step = 100 / (list.length - 1);
//   const parts = list.map((c, i) => `${c} ${Math.round(i * step)}%`).join(", ");
//   return `linear-gradient(${direction}, ${parts})`;
// };

// // ─── 12 preset themes ────────────────────────────────────────────
// export const defaultThemes = {
//   blue:    { name: "Ocean Blue",       primary: "#0098F1", hover: "#0077cc", stops: ["#0098F1", "#0077cc"] },
//   emerald: { name: "Emerald Green",    primary: "#10B981", hover: "#059669", stops: ["#10B981", "#047857"] },
//   violet:  { name: "Royal Violet",     primary: "#8B5CF6", hover: "#7C3AED", stops: ["#8B5CF6", "#6D28D9"] },
//   rose:    { name: "Rose Red",         primary: "#F43F5E", hover: "#E11D48", stops: ["#F43F5E", "#BE123C"] },
//   amber:   { name: "Amber Orange",     primary: "#F59E0B", hover: "#D97706", stops: ["#F59E0B", "#B45309"] },
//   orange:  { name: "Sunset Orange",    primary: "#F97316", hover: "#EA580C", stops: ["#F97316", "#C2410C"] },
//   pink:    { name: "Hot Pink",         primary: "#EC4899", hover: "#DB2777", stops: ["#EC4899", "#BE185D"] },
//   fuchsia: { name: "Electric Fuchsia", primary: "#D946EF", hover: "#C026D3", stops: ["#D946EF", "#A21CAF"] },
//   slate:   { name: "Modern Slate",     primary: "#475569", hover: "#334155", stops: ["#475569", "#1E293B"] },
//   indigo:  { name: "Indigo Dream",     primary: "#6366F1", hover: "#4F46E5", stops: ["#6366F1", "#4338CA"] },
//   teal:    { name: "Deep Teal",        primary: "#14B8A6", hover: "#0D9488", stops: ["#14B8A6", "#0F766E"] },
//   cyan:    { name: "Bright Cyan",      primary: "#06B6D4", hover: "#0891B2", stops: ["#06B6D4", "#0E7490"] },
// };

// const buildCustomTheme = (colors) => {
//   const list = (colors && colors.length ? colors : ["#0098F1"]).slice(0, 3);
//   const primary = list[0];
//   const hover = list[1] || darken(primary, 15);
//   const stops = list.length === 1 ? [list[0], darken(list[0], 25)] : list;
//   return {
//     name: "Custom Theme",
//     primary,
//     hover,
//     sidebarFrom: stops[0],
//     sidebarTo: stops[stops.length - 1],
//     stops,
//   };
// };

// // ─── Scoped localStorage helpers ─────────────────────────────────
// const THEME_KEY = (scope) => `hrms_theme_${scope}`;
// const COLORS_KEY = (scope) => `hrms_custom_colors_${scope}`;

// const loadTheme = (scope) => {
//   const scoped = localStorage.getItem(THEME_KEY(scope));
//   if (scoped) return scoped;

//   if (scope === "hr") {
//     const old = localStorage.getItem("hrms_theme");
//     if (old) {
//       localStorage.setItem(THEME_KEY("hr"), old);
//       return old;
//     }
//   }
//   return "blue";
// };

// const loadCustomColors = (scope) => {
//   try {
//     const arr = JSON.parse(localStorage.getItem(COLORS_KEY(scope)) || "null");
//     if (Array.isArray(arr) && arr.length >= 1 && arr.length <= 3) return arr;
//   } catch { /* ignore */ }

//   if (scope === "hr") {
//     try {
//       const arr = JSON.parse(localStorage.getItem("hrms_custom_colors") || "null");
//       if (Array.isArray(arr) && arr.length >= 1 && arr.length <= 3) {
//         localStorage.setItem(COLORS_KEY("hr"), JSON.stringify(arr));
//         return arr;
//       }
//     } catch { /* ignore */ }

//     const old = localStorage.getItem("hrms_custom_color");
//     if (old && /^#[0-9a-f]{6}$/i.test(old)) {
//       const migrated = [old, darken(old, 15)];
//       localStorage.setItem(COLORS_KEY("hr"), JSON.stringify(migrated));
//       return migrated;
//     }
//   }
//   return ["#0098F1", "#0077cc"];
// };

// // ─── Provider ─────────────────────────────────────────────────────
// export const ThemeProvider = ({ children, scope = "hr" }) => {
//   const [theme, setThemeState] = useState(() => loadTheme(scope));
//   const [customColors, setCustomColorsRaw] = useState(() => loadCustomColors(scope));

//   const [themes, setThemes] = useState(() => ({
//     ...defaultThemes,
//     custom: buildCustomTheme(customColors),
//   }));

//   useEffect(() => {
//     setThemeState(loadTheme(scope));
//     setCustomColorsRaw(loadCustomColors(scope));
//   }, [scope]);

//   useEffect(() => {
//     localStorage.setItem(THEME_KEY(scope), theme);
//   }, [theme, scope]);

//   useEffect(() => {
//     localStorage.setItem(COLORS_KEY(scope), JSON.stringify(customColors));
//   }, [customColors, scope]);

//   useEffect(() => {
//     setThemes({ ...defaultThemes, custom: buildCustomTheme(customColors) });
//   }, [customColors]);

//   // ✨ FIX: when theme === "custom", derive directly from customColors
//   //    so there's no 1-frame flash while dragging color pickers.
//   useEffect(() => {
//     const t =
//       theme === "custom"
//         ? buildCustomTheme(customColors)
//         : themes[theme] || themes.blue;

//     const stops = t.stops || [t.sidebarFrom, t.sidebarTo];
//     const root = document.documentElement;

//     root.style.setProperty("--primary", t.primary);
//     root.style.setProperty("--primary-hover", t.hover);
//     root.style.setProperty("--primary-foreground", getContrastForeground(t.primary));
//     root.style.setProperty("--sidebar-from", stops[0]);
//     root.style.setProperty("--sidebar-to", stops[stops.length - 1]);
//     root.style.setProperty("--primary-rgb", hexToRgb(t.primary));
//     root.style.setProperty("--primary-hover-rgb", hexToRgb(t.hover));

//     root.style.setProperty("--gradient", buildGradient(stops, "135deg"));
//     root.style.setProperty("--gradient-vertical", buildGradient(stops, "to bottom"));
//     root.style.setProperty("--gradient-hover", buildGradient([...stops].reverse(), "135deg"));

//     const softParts = stops.map((c, i) => {
//       const pct = stops.length > 1 ? Math.round((i / (stops.length - 1)) * 100) : 0;
//       const alpha = 0.12 - i * 0.03;
//       return `rgba(${hexToRgb(c)}, ${alpha}) ${pct}%`;
//     });
//     root.style.setProperty("--gradient-soft", `linear-gradient(135deg, ${softParts.join(", ")})`);

//     root.style.setProperty(
//       "--gradient-radial",
//       `radial-gradient(circle at top left, ${stops[0]} 0%, ${stops[stops.length - 1]} 100%)`
//     );
//   }, [theme, themes, customColors]);

//   const setTheme = (next) => setThemeState(next);

//   const setCustomColors = (next) => {
//     const arr = (Array.isArray(next) ? next : [next])
//       .filter((c) => /^#[0-9a-f]{6}$/i.test(c || ""))
//       .slice(0, 3);
//     setCustomColorsRaw(arr);
//   };

//   const setCustomColor = (hex) => setCustomColors([hex]);
//   const customColor = customColors[0] || "#0098F1";

//   return (
//     <ThemeContext.Provider
//       value={{
//         theme,
//         setTheme,
//         themes,
//         customColors,
//         setCustomColors,
//         customColor,
//         setCustomColor,
//         buildGradient,
//         darken,
//         scope,
//       }}
//     >
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const useTheme = () => {
//   const ctx = useContext(ThemeContext);
//   if (!ctx) {
//     console.warn("[useTheme] Outside <ThemeProvider>. Using fallback.");
//     return {
//       theme: "blue",
//       setTheme: () => {},
//       themes: defaultThemes,
//       customColor: "#0098F1",
//       setCustomColor: () => {},
//       customColors: ["#0098F1", "#0077cc"],
//       setCustomColors: () => {},
//       buildGradient,
//       darken,
//       scope: "hr",
//     };
//   }
//   return ctx;
// };

// src/context/ThemeContext.jsx
import { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import PropTypes from "prop-types";
import { themePreferencesAPI } from "../services/api";

const ThemeContext = createContext(null);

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

// ─── Weather & Classic Preset Themes ─────────────────────────────
export const defaultThemes = {
  morning:   { name: "Mint Atelier", primary: "#6B59C7", hover: "#5745B3", stops: ["#9DDFC9", "#B6A8ED", "#F0C4D2"], sidebarStops: ["#443B70", "#2F665F"], bg: "radial-gradient(ellipse at 10% 12%, rgba(157, 223, 201, 0.58), transparent 42%), radial-gradient(ellipse at 88% 18%, rgba(182, 168, 237, 0.48), transparent 40%), radial-gradient(ellipse at 70% 90%, rgba(240, 196, 210, 0.36), transparent 44%), linear-gradient(135deg, #F4FBF8 0%, #F7F5FC 55%, #F5FAF8 100%)", icon: "aurora", isDark: false },
  mint:      { name: "Lagoon Glass", primary: "#397C72", hover: "#2C675E", stops: ["#B6E5D7", "#A9D6E8", "#D1C4F1"], sidebarStops: ["#315F5A", "#405D78"], bg: "radial-gradient(ellipse at 12% 14%, rgba(182, 229, 215, 0.7), transparent 42%), radial-gradient(ellipse at 88% 82%, rgba(169, 214, 232, 0.58), transparent 42%), #F5FBFA", icon: "cloud", isDark: false },
  orchid:    { name: "Orchid Haze", primary: "#7255B5", hover: "#5D439E", stops: ["#D8C8F0", "#EBC9DF", "#C2DFD1"], bg: "radial-gradient(ellipse at 15% 12%, rgba(216, 200, 240, 0.72), transparent 42%), radial-gradient(ellipse at 88% 82%, rgba(235, 201, 223, 0.56), transparent 42%), #FBF8FC", icon: "cloud-moon", isDark: false },
  citrus:    { name: "Citrus Bloom", primary: "#8A6A20", hover: "#70541A", stops: ["#F5E2A7", "#C9E6CE", "#EEC8D8"], bg: "radial-gradient(ellipse at 12% 12%, rgba(245, 226, 167, 0.62), transparent 40%), radial-gradient(ellipse at 88% 82%, rgba(201, 230, 206, 0.58), transparent 42%), #FCFBF5", icon: "cloud-sun", isDark: false },
  terracotta:{ name: "Terracotta Mist", primary: "#A65F50", hover: "#884B40", stops: ["#F0C6AE", "#E7B8C2", "#D4D4B5"], bg: "radial-gradient(ellipse at 12% 12%, rgba(240, 198, 174, 0.68), transparent 42%), radial-gradient(ellipse at 88% 82%, rgba(231, 184, 194, 0.52), transparent 42%), #FCF8F5", icon: "cloud-sun", isDark: false },
  afternoon: { name: "Sunny Afternoon", primary: "#0EA5E9", hover: "#0284C7", stops: ["#BAE6FD", "#7DD3FC", "#93C5FD"], bg: "radial-gradient(ellipse at 14% 12%, rgba(186, 230, 253, 0.78), transparent 40%), radial-gradient(ellipse at 88% 22%, rgba(254, 240, 190, 0.56), transparent 34%), #F6FBFF", icon: "cloud-sun", isDark: false },
  evening:   { name: "Golden Evening",  primary: "#C47770", hover: "#A65B57", stops: ["#F7C9B6", "#E9A9A1", "#D7B5D9"], bg: "radial-gradient(ellipse at 85% 12%, rgba(255, 220, 181, 0.72), transparent 38%), radial-gradient(ellipse at 18% 84%, rgba(250, 202, 215, 0.65), transparent 42%), #FFF8F5", icon: "cloud-moon", isDark: false },
  night:     { name: "Starry Night",    primary: "#6F74B5", hover: "#595E9B", stops: ["#D8D8F3", "#B6C2E8", "#D8C6E2"], bg: "radial-gradient(ellipse at 14% 10%, rgba(211, 216, 245, 0.82), transparent 42%), radial-gradient(ellipse at 88% 82%, rgba(230, 211, 237, 0.62), transparent 42%), #F9F8FD", icon: "cloud-moon", isDark: false },
  rain:      { name: "Rainy Day",       primary: "#688A9F", hover: "#506F84", stops: ["#D8E5EC", "#A8C2D0", "#88AEBE"], bg: "radial-gradient(ellipse at 12% 12%, rgba(213, 230, 238, 0.78), transparent 42%), radial-gradient(ellipse at 88% 78%, rgba(214, 218, 234, 0.65), transparent 42%), #F5F8FA", icon: "cloud-rain", isDark: false },
  blue:      { name: "Ocean Blue",      primary: "#3986A8", hover: "#286B8A", stops: ["#B8E1EA", "#77BDD1", "#73AFCB"], bg: "radial-gradient(ellipse at 12% 10%, rgba(184, 225, 234, 0.76), transparent 40%), radial-gradient(ellipse at 90% 86%, rgba(192, 216, 240, 0.62), transparent 42%), #F6FBFC", icon: "cloud-sun", isDark: false },
  emerald:   { name: "Emerald Green",   primary: "#3E8065", hover: "#306B54", stops: ["#D0E8D8", "#A8D4B5", "#C6B9E0"], bg: "radial-gradient(ellipse at 10% 12%, rgba(157, 211, 174, 0.72), transparent 42%), radial-gradient(ellipse at 90% 82%, rgba(196, 180, 224, 0.62), transparent 42%), linear-gradient(135deg, #EDF6EF 0%, #F2F0F8 100%)", icon: "cloud", isDark: false },
  violet:    { name: "Lavender Blush",  primary: "#6B4EFF", hover: "#5038E0", stops: ["#CEC5E9", "#BFCFC2", "#B9A9CC"], bg: "radial-gradient(circle at 10% 20%, rgba(167, 139, 250, 0.36) 0%, transparent 38%), radial-gradient(circle at 85% 75%, rgba(249, 168, 212, 0.30) 0%, transparent 38%), linear-gradient(135deg, #E8EAF8 0%, #F0E7F5 52%, #F8EAF0 100%)", icon: "cloud-moon", isDark: false },
  rose:      { name: "Rose Red",        primary: "#C85F78", hover: "#A94461", stops: ["#F5C4D0", "#E797AA", "#DA8197"], bg: "radial-gradient(ellipse at 10% 12%, rgba(250, 213, 223, 0.82), transparent 42%), radial-gradient(ellipse at 88% 84%, rgba(252, 223, 202, 0.56), transparent 40%), #FFF8F8", icon: "cloud-sun", isDark: false },
  slate:     { name: "Modern Slate",    primary: "#667887", hover: "#4D5F6C", stops: ["#D6E0E7", "#AEBFCB", "#94AAB7"], bg: "radial-gradient(ellipse at 12% 10%, rgba(222, 231, 237, 0.8), transparent 42%), radial-gradient(ellipse at 88% 84%, rgba(225, 218, 226, 0.6), transparent 42%), #F8FAFB", icon: "cloud", isDark: false },
  cloudy:    { name: "Cotton Cloud",    primary: "#71879C", hover: "#586F86", stops: ["#D8E6EF", "#AFC5D6", "#E7CFD2"], bg: "radial-gradient(ellipse at 14% 12%, rgba(214, 231, 241, 0.8), transparent 42%), radial-gradient(ellipse at 86% 82%, rgba(246, 220, 225, 0.56), transparent 40%), #F8FBFD", icon: "cloud", isDark: false },
  drizzle:   { name: "Soft Drizzle",    primary: "#578A91", hover: "#3F7178", stops: ["#C7E2E2", "#99C9C8", "#E8D5CC"], bg: "radial-gradient(ellipse at 12% 12%, rgba(199, 226, 226, 0.78), transparent 42%), radial-gradient(ellipse at 88% 82%, rgba(244, 221, 207, 0.58), transparent 42%), #F6FBFA", icon: "drizzle", isDark: false },
  peach:     { name: "Peach Haze",      primary: "#C97170", hover: "#A9575D", stops: ["#F8D0B9", "#EBAE9C", "#D99BAE"], bg: "radial-gradient(ellipse at 12% 12%, rgba(255, 224, 202, 0.82), transparent 42%), radial-gradient(ellipse at 88% 84%, rgba(248, 207, 216, 0.6), transparent 42%), #FFFAF6", icon: "cloud-sun", isDark: false },
  aurora:    { name: "Aurora Mist",     primary: "#587989", hover: "#426271", stops: ["#A9D6C1", "#A7CDE0", "#C1B1DC"], bg: "radial-gradient(ellipse at 10% 10%, rgba(157, 213, 184, 0.70), transparent 42%), radial-gradient(ellipse at 90% 82%, rgba(188, 171, 222, 0.66), transparent 42%), linear-gradient(135deg, #EEF7F1 0%, #F2EEF8 100%)", icon: "aurora", isDark: false },
  lavender:  { name: "Lavender Sky",    primary: "#786A9D", hover: "#625584", stops: ["#E1D5F0", "#C5B6E2", "#B9D9C8"], bg: "radial-gradient(ellipse at 12% 12%, rgba(230, 218, 244, 0.78), transparent 42%), radial-gradient(ellipse at 88% 84%, rgba(197, 224, 207, 0.6), transparent 42%), #FBFAFD", icon: "cloud-moon", isDark: false },
  honey:     { name: "Honey Glow",      primary: "#A77739", hover: "#895F2D", stops: ["#F5D98E", "#E8BB6F", "#E9A5B5"], bg: "radial-gradient(ellipse at 12% 10%, rgba(255, 235, 178, 0.72), transparent 42%), radial-gradient(ellipse at 88% 84%, rgba(250, 211, 218, 0.56), transparent 42%), #FFFCF5", icon: "cloud-sun", isDark: false },
  snow:      { name: "Snowfall",        primary: "#6F91AE", hover: "#547590", stops: ["#E5F0F7", "#C5DAEA", "#C9D0EA"], bg: "radial-gradient(ellipse at 14% 10%, rgba(226, 241, 250, 0.82), transparent 42%), radial-gradient(ellipse at 88% 82%, rgba(213, 220, 245, 0.58), transparent 42%), #FAFCFE", icon: "snow", isDark: false },
  overcast:  { name: "Overcast Calm",   primary: "#667985", hover: "#4E616E", stops: ["#D9E1E3", "#B9C9CD", "#C9BEC8"], bg: "radial-gradient(ellipse at 12% 12%, rgba(222, 232, 232, 0.8), transparent 42%), radial-gradient(ellipse at 88% 84%, rgba(230, 219, 228, 0.56), transparent 42%), #F8FAFA", icon: "cloud", isDark: false },
  midnight:  { name: "Midnight Indigo", primary: "#A5B4FC", hover: "#818CF8", stops: ["#6366F1", "#4338CA", "#0F172A"], sidebarStops: ["#312E81", "#0F172A"], bg: "radial-gradient(ellipse at 12% 12%, rgba(99,102,241,.32), transparent 45%), #0F172A", icon: "cloud-moon", isDark: true },
  forest:    { name: "Forest Night", primary: "#6EE7B7", hover: "#34D399", stops: ["#059669", "#065F46", "#052E16"], sidebarStops: ["#064E3B", "#052E16"], bg: "radial-gradient(ellipse at 12% 12%, rgba(16,185,129,.28), transparent 45%), #052E16", icon: "cloud", isDark: true },
  ocean:     { name: "Ocean Deep", primary: "#67E8F9", hover: "#22D3EE", stops: ["#0891B2", "#155E75", "#082F49"], sidebarStops: ["#155E75", "#082F49"], bg: "radial-gradient(ellipse at 12% 12%, rgba(6,182,212,.28), transparent 45%), #082F49", icon: "cloud-rain", isDark: true },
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
    bg: "radial-gradient(ellipse 1200px 800px at 0% 0%, #F8FAFC, transparent 50%), radial-gradient(ellipse 1000px 800px at 100% 100%, #F1F5F9, transparent 50%), #F8FAFC",
    icon: "palette",
    isDark: false,
  };
};

const THEME_KEY = (scope) => `hrms_theme_${scope}`;
const COLORS_KEY = (scope) => `hrms_custom_colors_${scope}`;
const MODE_KEY = (scope) => `hrms_mode_${scope}`;
const hasAuthToken = () =>
  Boolean(localStorage.getItem("token") || localStorage.getItem("employeeJwt"));

const loadTheme = (scope) => localStorage.getItem(THEME_KEY(scope)) || "morning";

const loadCustomColors = (scope) => {
  try {
    const arr = JSON.parse(localStorage.getItem(COLORS_KEY(scope)) || "null");
    if (Array.isArray(arr) && arr.length >= 1 && arr.length <= 3) return arr;
  } catch { /* ignore */ }
  return ["#0098F1", "#0077cc"];
};

// ─── applyTokens: writes all CSS vars for a given theme + mode ────
const applyTokens = (themeObj, mode) => {
  const stops = themeObj.stops || [themeObj.sidebarFrom, themeObj.sidebarTo];
  const sidebarStops = themeObj.sidebarStops || stops;
  const root = document.documentElement;

  root.style.setProperty("--primary", themeObj.primary);
  root.style.setProperty("--primary-hover", themeObj.hover);
  root.style.setProperty("--primary-foreground", getContrastForeground(themeObj.primary));
  root.style.setProperty("--sidebar-from", sidebarStops[0]);
  root.style.setProperty("--sidebar-to", sidebarStops[sidebarStops.length - 1]);
  root.style.setProperty("--primary-rgb", hexToRgb(themeObj.primary));
  root.style.setProperty("--primary-hover-rgb", hexToRgb(themeObj.hover));
  root.style.setProperty("--ambient-1-rgb", hexToRgb(stops[0]));
  root.style.setProperty("--ambient-2-rgb", hexToRgb(stops[stops.length - 1]));
  root.style.setProperty("--weather-bg", themeObj.bg || defaultThemes.morning.bg);

  const isDark = mode === "dark";

  if (isDark) {
    root.classList.add("dark-theme");
    root.setAttribute("data-mode", "dark");
    root.style.setProperty("--glass-bg", "rgba(15, 23, 42, 0.38)");
    root.style.setProperty("--glass-border", "rgba(255, 255, 255, 0.18)");
    root.style.setProperty("--glass-text", "#F8FAFC");
    root.style.setProperty("--glass-text-muted", "#E2E8F0");
    root.style.setProperty("--glass-text-soft", "#CBD5E1");
    root.style.setProperty("--glass-hover", "rgba(255, 255, 255, 0.12)");
    root.style.setProperty("--glass-active", "rgba(var(--primary-rgb), 0.25)");
    root.style.setProperty("--glass-shadow", "0 18px 50px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.12)");
    root.style.setProperty("--surface-muted", "rgba(15, 23, 42, 0.26)");
    root.style.setProperty("--control-bg", "rgba(15, 23, 42, 0.38)");
    root.style.setProperty(
      "--app-bg",
      `radial-gradient(ellipse at 12% 8%, rgba(${hexToRgb(stops[0])}, 0.24), transparent 42%), radial-gradient(ellipse at 88% 86%, rgba(${hexToRgb(stops[stops.length - 1])}, 0.22), transparent 42%), linear-gradient(135deg, #0b1220 0%, #111c2e 50%, #0f172a 100%)`
    );
  } else {
    root.classList.remove("dark-theme");
    root.setAttribute("data-mode", "light");
    root.style.setProperty("--glass-bg", "rgba(255, 255, 255, 0.68)");
    root.style.setProperty("--glass-border", "rgba(255, 255, 255, 0.38)");
    root.style.setProperty("--glass-text", "#1A1A2E");
    root.style.setProperty("--glass-text-muted", "#334155");
    root.style.setProperty("--glass-text-soft", "#475569");
    root.style.setProperty("--glass-hover", "rgba(255, 255, 255, 0.34)");
    root.style.setProperty("--glass-active", "rgba(var(--primary-rgb), 0.12)");
    root.style.setProperty("--glass-shadow", `0 18px 45px rgba(${hexToRgb(themeObj.primary)}, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.68), inset 0 -1px 0 rgba(255, 255, 255, 0.14)`);
    root.style.setProperty("--surface-muted", "rgba(255, 255, 255, 0.32)");
    root.style.setProperty("--control-bg", "rgba(255, 255, 255, 0.48)");
    root.style.setProperty("--app-bg", themeObj.bg || defaultThemes.morning.bg);
  }

  root.style.setProperty("--gradient", buildGradient(stops, "135deg"));
  root.style.setProperty("--gradient-vertical", buildGradient(sidebarStops, "to bottom"));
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
};

export const ThemeProvider = ({ children, scope = "hr" }) => {
  const [theme, setThemeState] = useState(() => loadTheme(scope));
  const [customColors, setCustomColorsRaw] = useState(() => loadCustomColors(scope));
  const [mode, setModeState] = useState(() => {
    const stored = localStorage.getItem(MODE_KEY(scope));
    if (stored === "light" || stored === "dark") return stored;
    // fall back to the theme's own default darkness
    const t = (defaultThemes[loadTheme(scope)] || defaultThemes.morning);
    return t.isDark ? "dark" : "light";
  });
  const [loadedScope, setLoadedScope] = useState(null);

  const [themes, setThemes] = useState(() => ({
    ...defaultThemes,
    custom: buildCustomTheme(customColors),
  }));

  useEffect(() => {
    setThemeState(loadTheme(scope));
    setCustomColorsRaw(loadCustomColors(scope));
    const storedMode = localStorage.getItem(MODE_KEY(scope));
    if (storedMode === "light" || storedMode === "dark") setModeState(storedMode);
  }, [scope]);

  useEffect(() => {
    let active = true;
    setLoadedScope(null);
    if (!hasAuthToken()) {
      setLoadedScope(scope);
      return () => { active = false; };
    }

    themePreferencesAPI.get()
      .then(({ data }) => {
        if (!active) return;
        const preference = data?.preferences?.[scope];
        if (!preference) return;

        const knownTheme = preference.theme === "custom" ||
          Object.prototype.hasOwnProperty.call(defaultThemes, preference.theme);
        if (knownTheme) setThemeState(preference.theme);
        if (preference.mode === "light" || preference.mode === "dark") {
          setModeState(preference.mode);
        }
        if (
          Array.isArray(preference.custom_colors) &&
          preference.custom_colors.length >= 1 &&
          preference.custom_colors.length <= 3 &&
          preference.custom_colors.every((color) => /^#[0-9a-f]{6}$/i.test(color))
        ) {
          setCustomColorsRaw(preference.custom_colors);
        }
      })
      .catch((error) => {
        const status = error.response?.status;
        console.error(
          `Unable to load theme preferences${status ? ` (HTTP ${status})` : ""}.`
        );
      })
      .finally(() => {
        if (active) setLoadedScope(scope);
      });

    return () => { active = false; };
  }, [scope]);

  useEffect(() => { localStorage.setItem(THEME_KEY(scope), theme); }, [theme, scope]);
  useEffect(() => { localStorage.setItem(COLORS_KEY(scope), JSON.stringify(customColors)); }, [customColors, scope]);
  useEffect(() => { localStorage.setItem(MODE_KEY(scope), mode); }, [mode, scope]);

  useEffect(() => {
    if (loadedScope !== scope || !hasAuthToken()) return undefined;
    const timer = setTimeout(() => {
      themePreferencesAPI.update(scope, {
        theme,
        mode,
        custom_colors: customColors,
      }).catch((error) => {
        const status = error.response?.status;
        console.error(
          `Unable to save theme preferences${status ? ` (HTTP ${status})` : ""}.`
        );
      });
    }, 350);
    return () => clearTimeout(timer);
  }, [theme, mode, customColors, scope, loadedScope]);

  useEffect(() => {
    setThemes({ ...defaultThemes, custom: buildCustomTheme(customColors) });
  }, [customColors]);

  // When the user picks a theme with a fixed isDark, snap mode to it
  useEffect(() => {
    const t = theme === "custom" ? buildCustomTheme(customColors) : themes[theme] || themes.morning;
    // only snap if the theme declares darkness explicitly and mode is unset by user
    const storedMode = localStorage.getItem(MODE_KEY(scope));
    if (!storedMode && t.isDark) setModeState("dark");
  }, [theme, themes, customColors, scope]);

  useEffect(() => {
    const t = theme === "custom" ? buildCustomTheme(customColors) : themes[theme] || themes.morning;
    applyTokens(t, mode);
  }, [theme, themes, customColors, mode]);

  const setTheme = useCallback((next) => {
    if (next !== "custom" && !Object.prototype.hasOwnProperty.call(defaultThemes, next)) return;
    setThemeState(next);
    if (next !== "custom") setModeState(defaultThemes[next].isDark ? "dark" : "light");
  }, []);

  const setCustomColors = useCallback((next) => {
    const arr = (Array.isArray(next) ? next : [next])
      .filter((c) => /^#[0-9a-f]{6}$/i.test(c || ""))
      .slice(0, 3);
    setCustomColorsRaw(arr);
  }, []);

  const setCustomColor = useCallback((hex) => setCustomColors([hex]), [setCustomColors]);

  const setMode = useCallback((next) => setModeState(next === "dark" ? "dark" : "light"), []);
  const toggle = useCallback(() => setModeState((m) => (m === "dark" ? "light" : "dark")), []);

  const customColor = customColors[0] || "#0098F1";
  const isDark = mode === "dark";

  const value = useMemo(
    () => ({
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
      // ── NEW: mode controls ──
      mode,
      setMode,
      toggle,
      isDark,
    }),
    [theme, setTheme, themes, customColors, setCustomColors, customColor, setCustomColor, scope, mode, setMode, toggle, isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

ThemeProvider.propTypes = { children: PropTypes.node, scope: PropTypes.string };

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    console.warn("[useTheme] Outside <ThemeProvider>. Using fallback.");
    return {
      theme: "morning", setTheme: () => {},
      themes: defaultThemes,
      customColor: "#0098F1", setCustomColor: () => {},
      customColors: ["#0098F1", "#0077cc"], setCustomColors: () => {},
      buildGradient, darken, scope: "hr",
      mode: "light", setMode: () => {}, toggle: () => {}, isDark: false,
    };
  }
  return ctx;
};