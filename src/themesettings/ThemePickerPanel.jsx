// src/components/ThemePickerPanel.jsx
import React from "react";
import { FaCheck } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

export default function ThemePickerPanel({ onClose }) {
  const {
    theme, setTheme, themes,
    customColors, setCustomColors,
    buildGradient, darken,
  } = useTheme();

  const handlePresetClick = (key) => {
    setTheme(key);
    onClose?.();
  };

  const handleModeChange = (n) => {
    const next = customColors.slice(0, n);
    while (next.length < n) {
      const last = next[next.length - 1] || "#0098F1";
      next.push(darken(last, 15));
    }
    setCustomColors(next);
    if (theme !== "custom") setTheme("custom");
  };

  const handleColorChange = (i, value) => {
    const next = [...customColors];
    next[i] = value;
    setCustomColors(next);
    if (theme !== "custom") setTheme("custom");
  };

  const handleApply = () => {
    setTheme("custom");
    onClose?.();
  };

  return (
    <>
      <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        Select Theme
      </div>

      {/* 12 preset grid */}
      <div className="grid grid-cols-4 gap-2 p-1">
        {Object.entries(themes)
          .filter(([k]) => k !== "custom")
          .map(([key, t]) => (
            <button
              key={key}
              onClick={() => handlePresetClick(key)}
              className={`h-9 rounded-lg border-2 transition-all flex items-center justify-center ${
                theme === key
                  ? "border-slate-800"
                  : "border-transparent hover:border-slate-300"
              }`}
              style={{ backgroundColor: t.primary }}
              title={t.name}
            >
              {theme === key && (
                <FaCheck size={14} className="text-white drop-shadow-md" />
              )}
            </button>
          ))}
      </div>

      {/* Custom gradient */}
      <div className="border-t border-slate-100 mt-2 pt-2 px-2">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
          Custom Gradient
        </div>

        <div className="flex gap-0.5 mb-2 bg-slate-100 p-0.5 rounded-md">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => handleModeChange(n)}
              className={`flex-1 text-[10px] font-bold py-1 rounded transition-colors ${
                customColors.length === n
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {n} Color{n > 1 ? "s" : ""}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 mb-2">
          {customColors.map((c, i) => (
            <input
              key={i}
              type="color"
              value={c}
              onChange={(e) => handleColorChange(i, e.target.value)}
              className="w-7 h-7 rounded cursor-pointer border border-slate-200 p-0.5 bg-white"
              title={`Color ${i + 1}`}
            />
          ))}
          <div
            className="flex-1 h-7 rounded-md border border-slate-200"
            style={{ background: buildGradient(customColors) }}
            title="Gradient preview"
          />
        </div>

        <button
          onClick={handleApply}
          className={`w-full text-xs font-semibold py-1.5 rounded-md transition-colors ${
            theme === "custom"
              ? "bg-slate-800 text-white"
              : "bg-slate-100 hover:bg-slate-200"
          }`}
        >
          {theme === "custom" ? "Custom Active" : "Apply Custom"}
        </button>
      </div>
    </>
  );
}