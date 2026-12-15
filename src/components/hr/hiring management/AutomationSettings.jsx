// // src/hr/options/hiring/AutomationSettings.jsx
// import React, { useCallback, useEffect, useState } from "react";
// import { FaRobot, FaCheckCircle, FaPauseCircle, FaSyncAlt } from "react-icons/fa";
// import { automationAPI } from "../../../services/api";

// export default function AutomationSettings() {
//   const [settings, setSettings] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [info, setInfo] = useState("");

//   const load = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const { data } = await automationAPI.getSettings();
//       setSettings(data);
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Failed to load settings");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => { load(); }, [load]);

//   const toggle = async () => {
//     if (!settings) return;
//     const next = !settings.auto_mode_enabled;
//     setSaving(true);
//     setError("");
//     setInfo("");
//     try {
//       const { data } = await automationAPI.updateSettings({ auto_mode_enabled: next });
//       setSettings(data);
//       setInfo(
//         next
//           ? "Auto mode resumed. Future emails and posts will run automatically."
//           : "Auto mode paused. Manual buttons still work."
//       );
//       setTimeout(() => setInfo(""), 4000);
//     } catch (err) {
//       setError(err?.response?.data?.detail || "Failed to update");
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return <div className="min-h-screen p-4 mt-4">
//       <div className="text-center py-12 text-gray-500">Loading…</div>
//     </div>;
//   }

//   const isOn = settings?.auto_mode_enabled;

//   return (
//     <div className="min-h-screen p-4 mt-4">
//       <div className="mb-6">
//         <h1 className="text-[#0098F1] text-lg font-bold">Automation</h1>
//         <p className="text-xs text-gray-500">
//           Control whether background email and social posting run automatically
//         </p>
//       </div>

//       {error && (
//         <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {error}
//         </div>
//       )}
//       {info && (
//         <div className="mb-4 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-3 py-2">
//           {info}
//         </div>
//       )}

//       <div className="max-w-2xl bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//         <div className="flex items-start gap-4">
//           <div className={`rounded-full p-3 ${
//             isOn ? "bg-emerald-100 text-emerald-600" : "bg-gray-100 text-gray-500"
//           }`}>
//             <FaRobot size={28} />
//           </div>
//           <div className="flex-1">
//             <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
//               Auto Mode
//               {isOn ? (
//                 <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
//                   ON
//                 </span>
//               ) : (
//                 <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
//                   PAUSED
//                 </span>
//               )}
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">
//               {isOn
//                 ? "New applications, interviews, and offers trigger AI-written emails. New job openings auto-post to social media."
//                 : "Background automations are paused. No emails or social posts will fire automatically."}
//             </p>
//             <p className="text-xs text-gray-500 mt-2">
//               Manual “Send email” and “Repost AI” buttons still work in either state.
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
//           <div>
//             {settings?.paused_at && !isOn && (
//               <p className="text-xs text-gray-500">
//                 Paused at {new Date(settings.paused_at).toLocaleString()}
//                 {settings.paused_by_id ? ` by user #${settings.paused_by_id}` : ""}
//               </p>
//             )}
//           </div>
//           <div className="flex gap-2">
//             <button
//               onClick={load}
//               disabled={saving}
//               className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
//             >
//               <FaSyncAlt size={12} /> Refresh
//             </button>
//             <button
//               onClick={toggle}
//               disabled={saving}
//               className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm text-white disabled:opacity-60 ${
//                 isOn ? "bg-gray-700 hover:bg-gray-800" : "bg-emerald-600 hover:bg-emerald-700"
//               }`}
//             >
//               {isOn ? (
//                 <><FaPauseCircle /> {saving ? "Pausing…" : "Pause auto"}</>
//               ) : (
//                 <><FaCheckCircle /> {saving ? "Resuming…" : "Resume auto"}</>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useCallback, useEffect, useState } from "react";
import {
  FiRefreshCw, FiPlayCircle, FiPauseCircle, FiMail,
  FiGlobe, FiAlertCircle, FiCpu
} from "react-icons/fi";
import { toast } from "react-toastify";
import { automationAPI } from "../../../services/api";
import { useSelector } from "react-redux";

export default function AutomationSettings() {
  const role = String(useSelector((state) => state.auth.user?.role) || "").toLowerCase();
  const canManageN8n = ["super_admin", "company_admin", "admin", "hr_admin"].includes(role);
  const [settings, setSettings] = useState(null);
  const [n8n, setN8n] = useState(null);
  const [n8nError, setN8nError] = useState("");
  const [n8nSaving, setN8nSaving] = useState(false);
  const [n8nRefresh, setN8nRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await automationAPI.getSettings();
      setSettings(data);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load settings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!canManageN8n) return;
    let active = true;
    setN8n(null);
    setN8nError("");
    automationAPI.getN8nOnboarding()
      .then(({ data }) => { if (active) setN8n(data); })
      .catch((err) => { if (active) setN8nError(err?.response?.data?.detail || "Could not load n8n settings"); });
    return () => { active = false; };
  }, [canManageN8n, n8nRefresh]);

  const toggleN8n = async () => {
    setN8nSaving(true);
    setN8nError("");
    try {
      const { data } = await automationAPI.updateN8nOnboarding(!n8n.enabled);
      setN8n(data);
    } catch (err) {
      setN8nError(err?.response?.data?.detail || "Could not update n8n settings");
    } finally {
      setN8nSaving(false);
    }
  };

  const toggle = async () => {
    if (!settings || saving) return;
    const next = !settings.auto_mode_enabled;
    setSaving(true);
    setError("");

    try {
      const { data } = await automationAPI.updateSettings({ auto_mode_enabled: next });
      setSettings(data);
      toast.success(
        next
          ? "Auto mode resumed. Background tasks will run."
          : "Auto mode paused. Manual actions only."
      );
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to update settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 mt-4 min-h-screen max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 flex flex-col items-center justify-center">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
          <p className="text-sm font-medium text-slate-500">Loading automation settings...</p>
        </div>
      </div>
    );
  }

  const isOn = settings?.auto_mode_enabled;

  return (
    <div className="p-4 mt-4 min-h-screen max-w-3xl mx-auto">
      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Hiring · Settings
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Automation</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Control whether background email and social posting run automatically.
          </p>
        </div>
        <button
          onClick={() => { load(); setN8nRefresh((value) => value + 1); }}
          disabled={saving || n8nSaving}
          className="flex items-center gap-2 h-10 px-4 bg-white border border-slate-200 text-slate-700 hover:text-primary hover:border-primary rounded-lg text-sm font-semibold transition-colors shadow-sm disabled:opacity-50"
        >
          <FiRefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {error && (
        <div className="mb-6 flex items-start gap-3 p-4 text-sm font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl">
          <FiAlertCircle size={18} className="flex-shrink-0 mt-0.5" />
          {error}
        </div>
      )}

      {canManageN8n && (
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-slate-900">n8n employee onboarding</h2>
          <p className="mt-1 text-sm text-slate-600">
            Send new employee ID, name and email to the platform&apos;s configured n8n workflow.
            Pausing holds undelivered events until resumed; it does not cancel them.
          </p>
          {n8nError && <p role="alert" className="mt-2 text-sm text-rose-700">{n8nError}</p>}
          {n8n && (
            <>
              {!n8n.configured && <p className="mt-2 text-sm text-amber-700">The platform administrator must configure the n8n webhook and token first. Select Refresh after setup.</p>}
              <button type="button" onClick={toggleN8n} disabled={n8nSaving || (!n8n.configured && !n8n.enabled)}
                className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
                {n8n.enabled ? "Pause n8n onboarding" : "Enable n8n onboarding"}
              </button>
            </>
          )}
        </section>
      )}
      {/* ─── Main Settings Card ─── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header Area */}
        <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
              isOn ? "bg-primary-soft text-primary" : "bg-slate-100 text-slate-400"
            }`}>
              <FiCpu size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                Auto Mode
                {isOn ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">
                    Paused
                  </span>
                )}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Toggle background tasks on or off. Manual actions remain unaffected.
              </p>
            </div>
          </div>

          {/* Custom Toggle Switch */}
          <button
            onClick={toggle}
            disabled={saving}
            aria-pressed={isOn}
            aria-label="Toggle Auto Mode"
            className={`relative inline-flex h-9 w-16 items-center rounded-full transition-colors focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed flex-shrink-0 ${
              isOn ? "bg-emerald-500 focus:ring-emerald-500/20" : "bg-slate-300 focus:ring-slate-300/30"
            }`}
          >
            <span className="sr-only">Toggle Auto Mode</span>
            <span
              className={`inline-block h-7 w-7 transform rounded-full bg-white shadow-md transition-transform duration-300 flex items-center justify-center ${
                isOn ? "translate-x-8" : "translate-x-1"
              }`}
            >
              {saving ? (
                <div className="w-3.5 h-3.5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
              ) : isOn ? (
                <FiPlayCircle size={14} className="text-emerald-500" />
              ) : (
                <FiPauseCircle size={14} className="text-slate-400" />
              )}
            </span>
          </button>
        </div>

        {/* Content Details */}
        <div className="p-6 sm:p-8 bg-slate-50/50">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            What happens when Auto Mode is ON?
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Email Feature */}
            <div className={`p-4 rounded-xl border transition-colors ${
              isOn ? "bg-white border-slate-200 shadow-sm" : "bg-slate-50 border-slate-100 opacity-60"
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary-soft text-primary flex items-center justify-center">
                  <FiMail size={16} />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Automated Emails</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                AI-written emails are triggered on <strong>New Applications</strong>, <strong>Scheduled Interviews</strong>, and <strong>Offer Letters</strong>.
              </p>
            </div>

            {/* Social Feature */}
            <div className={`p-4 rounded-xl border transition-colors ${
              isOn ? "bg-white border-slate-200 shadow-sm" : "bg-slate-50 border-slate-100 opacity-60"
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <FiGlobe size={16} />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Social Auto-Posting</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                New job openings are automatically generated and posted to connected social media accounts (LinkedIn, Twitter).
              </p>
            </div>
          </div>

          {!isOn && settings?.paused_at && (
            <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 bg-slate-100/50 p-3 rounded-lg border border-slate-200/60">
              <FiAlertCircle size={14} className="text-slate-400" />
              <span>
                Auto mode was paused on <strong>{new Date(settings.paused_at).toLocaleString()}</strong>
                {settings.paused_by_id ? ` by User #${settings.paused_by_id}` : ""}.
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-white flex justify-between items-center">
          <p className="text-[11px] text-slate-400 font-medium">
            Last updated: {settings?.updated_at ? new Date(settings.updated_at).toLocaleString() : "Just now"}
          </p>
          <button
            onClick={toggle}
            disabled={saving}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm disabled:opacity-60 ${
              isOn
                ? "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                : "bg-primary hover:bg-primary-hover text-primary-foreground shadow-primary-sm"
            }`}
          >
            {saving ? "Saving..." : isOn ? "Pause Automation" : "Resume Automation"}
          </button>
        </div>
      </div>
    </div>
  );
}