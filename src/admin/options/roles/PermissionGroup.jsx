// src/admin/options/roles/PermissionGroup.jsx
import React, { useEffect, useMemo, useState } from "react";
import { AiOutlineQuestionCircle } from "react-icons/ai";

const PermissionGroup = ({ title, keys, labels, value = {}, onChange, disabled = false }) => {
  const [local, setLocal] = useState(value);
  useEffect(() => setLocal(value), [value]);

  const allChecked = useMemo(() => keys.every((k) => !!local[k]), [keys, local]);
  const anyChecked = useMemo(() => keys.some((k) => !!local[k]), [keys, local]);

  const emit = (next) => { setLocal(next); onChange?.(next); };
  const toggleOne = (key) => { if (disabled) return; emit({ ...local, [key]: !local[key] }); };
  const toggleAll = () => {
    if (disabled) return;
    const target = !allChecked;
    const next = { ...local };
    keys.forEach((k) => (next[k] = target));
    emit(next);
  };

  return (
    <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/70">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
        <div className="flex items-center gap-1">
          <span className="text-[13.5px] font-bold text-slate-800">{title}</span>
          <AiOutlineQuestionCircle className="text-sm text-slate-400 cursor-help" />
        </div>
        <input
          type="checkbox" checked={allChecked}
          ref={(el) => el && (el.indeterminate = !allChecked && anyChecked)}
          onChange={toggleAll} disabled={disabled}
          className="h-4 w-4 accent-[var(--primary)]"
          aria-label={`Toggle all ${title}`}
        />
      </div>
      <ul className="mt-2 max-h-52 overflow-y-auto pr-1">
        {keys.map((key) => (
          <li key={key} className="flex items-center gap-2 py-0.5 text-[13px] text-slate-700">
            <input
              type="checkbox" checked={!!local[key]}
              onChange={() => toggleOne(key)} disabled={disabled}
              className="h-3.5 w-3.5 accent-[var(--primary)]"
            />
            <span className="cursor-pointer" onClick={() => toggleOne(key)}>
              {labels[key] || key}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PermissionGroup;