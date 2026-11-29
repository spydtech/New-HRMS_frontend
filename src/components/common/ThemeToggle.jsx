// src/components/common/ThemeToggle.jsx
import React from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { mode, toggle } = useTheme();
  
  return (
    <button
      onClick={toggle}
      title={mode === "dark" ? "Switch to light" : "Switch to dark"}
      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all border bg-white/90 dark:bg-slate-800/90 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-sm"
      style={{
        borderColor: "var(--glass-border)",
        color: "var(--glass-text)",
      }}
    >
      {mode === "dark" ? <FaSun size={15} /> : <FaMoon size={15} />}
    </button>
  );
}