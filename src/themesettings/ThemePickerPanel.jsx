// src/components/ThemePickerPanel.jsx
import PropTypes from "prop-types";
import { FaCheck } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import CloudMoodIcon from "../components/common/CloudMoodIcon";

export default function ThemePickerPanel({ onClose }) {
  const {
    theme, setTheme, themes,
    customColors, setCustomColors,
    buildGradient, darken,
    isDark, toggle,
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
      <div className="px-2 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
        Choose a cloud mood
      </div>

      <button
        onClick={toggle}
        className="mx-1 mb-2 w-[calc(100%-0.5rem)] rounded-lg border border-slate-200 px-2 py-1.5 text-left text-xs font-semibold text-slate-600 hover:bg-slate-50"
      >
        {isDark ? "Switch to light mode" : "Switch to dark mode"}
      </button>

      {/* Weather-inspired theme presets */}
      <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto p-1 sm:grid-cols-4">
        {Object.entries(themes)
          .filter(([k]) => k !== "custom")
          .map(([key, t]) => (
            <button
              key={key}
              onClick={() => handlePresetClick(key)}
              className={`group relative h-14 overflow-hidden rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-1 ${
                theme === key
                  ? "border-slate-700 shadow-md shadow-primary/20"
                  : "border-white/60 hover:border-white"
              }`}
              style={{ background: buildGradient(t.stops || [t.primary, t.hover]) }}
              title={t.name}
              aria-label={`Apply ${t.name} cloud mood`}
              aria-pressed={theme === key}
            >
              <CloudMoodIcon mood={t.icon} size={18} style={{ color: t.isDark ? "#fff" : "#334155" }} />
              <span className={`max-w-full truncate px-1 text-[9px] font-semibold leading-none ${t.isDark ? "text-white" : "text-slate-800"}`}>
                {t.name}
              </span>
              {theme === key && (
                <FaCheck size={9} className="absolute right-1 top-1 text-white drop-shadow-md" />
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

ThemePickerPanel.propTypes = { onClose: PropTypes.func };