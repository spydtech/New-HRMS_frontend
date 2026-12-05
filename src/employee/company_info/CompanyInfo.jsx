// // src/employee/options/company_info/CompanyInfo.jsx
// import React, { useEffect, useState } from "react";
// import {
//   FiAlertCircle, FiGlobe, FiExternalLink, FiHash, FiBriefcase,
//   FiFileText, FiShield, FiPhone, FiMapPin, FiCalendar, FiClock,
// } from "react-icons/fi";
// import { companyInfoAPI } from "../../services/api";

// const EMPTY = {
//   hrmsid: "",
//   companyName: "",
//   Tan: "",
//   PAN: "",
//   Address: "",
//   MainPhone: "",
//   Industry: "",
//   website: "",
//   Createdon: "",
//   Modified: "",
//   logo_url: "",
// };

// const formatDateTime = (value) => {
//   if (!value) return "—";
//   try {
//     return new Date(value).toLocaleString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   } catch {
//     return value;
//   }
// };

// const InfoTile = ({
//   icon: Icon,
//   label,
//   value,
//   mono = false,
//   isLink = false,
//   multiline = false,
// }) => (
//   <div className="bg-white border border-slate-200 rounded-xl p-3.5 hover:shadow-sm transition-all">
//     <div className="flex items-center gap-2 mb-2.5">
//       <div className="w-6 h-6 rounded-md bg-primary-soft flex items-center justify-center flex-shrink-0">
//         <Icon size={11} className="text-primary" />
//       </div>
//       <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//         {label}
//       </span>
//     </div>
//     {isLink && value ? (
//       <a
//         href={value}
//         target="_blank"
//         rel="noreferrer"
//         className="text-primary text-sm font-semibold hover:underline flex items-center gap-1 break-all"
//       >
//         {value}
//         <FiExternalLink size={10} className="shrink-0" />
//       </a>
//     ) : (
//       <p
//         className={`text-sm font-semibold text-slate-900 ${mono ? "font-mono" : ""} ${
//           multiline ? "whitespace-pre-wrap break-words" : "truncate"
//         }`}
//       >
//         {value || "—"}
//       </p>
//     )}
//   </div>
// );

// const CompanyInfo = () => {
//   const [company, setCompany] = useState(EMPTY);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     let mounted = true;

//     (async () => {
//       try {
//         const { data } = await companyInfoAPI.get();
//         if (mounted) setCompany({ ...EMPTY, ...data });
//       } catch (err) {
//         if (mounted) {
//           setError(
//             err?.response?.data?.detail ||
//               err?.message ||
//               "Unable to load company information"
//           );
//         }
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     })();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-sm text-slate-500">
//         Loading company information...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="max-w-xl mx-auto mt-10 bg-white border border-rose-200 rounded-xl p-6 flex items-start gap-3">
//         <FiAlertCircle className="text-rose-500 mt-0.5" />
//         <div>
//           <p className="text-sm font-semibold text-rose-700">
//             Could not load company info
//           </p>
//           <p className="text-xs text-rose-500 mt-1">{error}</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-4 mt-4 min-h-screen pb-10">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <div className="mb-5">
//           <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
//             My Workspace · Company Information
//           </p>
//           <h1 className="text-2xl font-bold text-slate-900 mt-1">
//             {company.companyName || "Company"}
//           </h1>
//           <p className="text-xs text-slate-500 mt-1">
//             View-only. Contact your HR admin to request changes.
//           </p>
//         </div>

//         {/* Logo + details grid */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           {/* Logo card */}
//           <div className="md:col-span-1 bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center shadow-sm">
//             {company.logo_url ? (
//               <img
//                 src={company.logo_url}
//                 alt="Company logo"
//                 className="w-32 h-32 object-contain mb-3"
//               />
//             ) : (
//               <div className="w-32 h-32 rounded-full bg-slate-100 flex items-center justify-center mb-3">
//                 <FiBriefcase className="text-slate-300 text-4xl" />
//               </div>
//             )}
//             <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//               Company Logo
//             </span>
//           </div>

//           {/* Details */}
//           <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-3">
//             <InfoTile icon={FiHash} label="HRMS ID" value={company.hrmsid} mono />
//             <div className="md:col-span-2">
//               <InfoTile
//                 icon={FiBriefcase}
//                 label="Company Name"
//                 value={company.companyName}
//               />
//             </div>

//             <InfoTile icon={FiFileText} label="TAN" value={company.Tan} mono />
//             <InfoTile icon={FiShield} label="PAN" value={company.PAN} mono />
//             <InfoTile icon={FiPhone} label="Main Phone" value={company.MainPhone} />

//             <InfoTile icon={FiGlobe} label="Website" value={company.website} isLink />
//             {company.Industry && (
//               <InfoTile
//                 icon={FiBriefcase}
//                 label="Industry"
//                 value={company.Industry}
//               />
//             )}
//             <div className={company.Industry ? "md:col-span-1" : "md:col-span-2"}>
//               <InfoTile
//                 icon={FiMapPin}
//                 label="Address"
//                 value={company.Address}
//                 multiline
//               />
//             </div>
//           </div>
//         </div>

//         {/* Footer meta */}
//         <div className="mt-4 flex items-center justify-between px-4 py-2.5 bg-white rounded-xl border shadow-sm text-xs text-slate-500">
//           <div className="flex items-center gap-1.5">
//             <FiCalendar size={12} /> Created: {formatDateTime(company.Createdon)}
//           </div>
//           <div className="flex items-center gap-1.5">
//             <FiClock size={12} /> Modified: {formatDateTime(company.Modified)}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompanyInfo;







// src/employee/options/company_info/CompanyInfo.jsx
import React, { useEffect, useState } from "react";
import {
  FiAlertCircle, FiGlobe, FiExternalLink, FiHash, FiBriefcase,
  FiFileText, FiShield, FiPhone, FiMapPin, FiCalendar, FiClock,
  FiCopy, FiCheck, FiImage,
} from "react-icons/fi";
import { companyInfoAPI } from "../../services/api";

const EMPTY = {
  hrmsid: "",
  companyName: "",
  Tan: "",
  PAN: "",
  Address: "",
  MainPhone: "",
  Industry: "",
  website: "",
  Createdon: "",
  Modified: "",
  logo_url: "",
};

const formatDateTime = (value) => {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return value;
  }
};

/* ── Reusable glass tile ─────────────────────────────────── */
const GlassTile = ({
  icon: Icon,
  label,
  value,
  mono = false,
  isLink = false,
  multiline = false,
  copyable = false,
  accent = false,
  className = "",
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${className}`}
      style={{
        background: "var(--glass-bg)",
        borderColor: "var(--glass-border)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      {/* accent glow */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
        style={{ background: "var(--primary)" }}
      />

      <div className="relative flex items-center gap-2 mb-3">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
          style={{
            background: "var(--primary-soft)",
            color: "var(--primary)",
          }}
        >
          <Icon size={14} />
        </div>
        <span
          className="text-[10px] font-bold uppercase tracking-[0.12em]"
          style={{ color: "var(--glass-text-muted)" }}
        >
          {label}
        </span>

        {copyable && value && (
          <button
            type="button"
            onClick={handleCopy}
            className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity rounded-md p-1 hover:bg-white/10"
            title="Copy"
          >
            {copied ? (
              <FiCheck size={12} style={{ color: "var(--primary)" }} />
            ) : (
              <FiCopy size={12} style={{ color: "var(--glass-text-muted)" }} />
            )}
          </button>
        )}
      </div>

      {isLink && value ? (
        <a
          href={value.startsWith("http") ? value : `https://${value}`}
          target="_blank"
          rel="noreferrer"
          className="relative text-sm font-semibold flex items-center gap-1 break-all hover:underline"
          style={{ color: "var(--primary)" }}
        >
          {value}
          <FiExternalLink size={11} className="shrink-0" />
        </a>
      ) : (
        <p
          className={`relative text-sm font-semibold ${mono ? "font-mono tracking-tight" : ""} ${
            multiline ? "whitespace-pre-wrap break-words" : "truncate"
          }`}
          style={{ color: accent ? "var(--primary)" : "var(--glass-text)" }}
        >
          {value || "—"}
        </p>
      )}
    </div>
  );
};

/* ── Loading skeleton (glass) ────────────────────────────── */
const Skeleton = () => (
  <div className="p-4 mt-4 min-h-screen pb-10">
    <div className="max-w-6xl mx-auto space-y-4 animate-pulse">
      <div
        className="h-24 rounded-2xl border"
        style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div
          className="md:col-span-1 h-56 rounded-2xl border"
          style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
        />
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-2xl border"
              style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* ── Main component ──────────────────────────────────────── */
const CompanyInfo = () => {
  const [company, setCompany] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await companyInfoAPI.get();
        if (mounted) setCompany({ ...EMPTY, ...data });
      } catch (err) {
        if (mounted) {
          setError(
            err?.response?.data?.detail ||
              err?.message ||
              "Unable to load company information"
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading) return <Skeleton />;

  if (error) {
    return (
      <div className="p-4 mt-4">
        <div
          className="max-w-xl mx-auto rounded-2xl border p-6 flex items-start gap-3"
          style={{
            background: "var(--glass-bg)",
            borderColor: "rgba(239,68,68,0.35)",
            backdropFilter: "blur(14px)",
          }}
        >
          <FiAlertCircle className="text-rose-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-rose-500">
              Could not load company info
            </p>
            <p className="text-xs text-rose-400 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative p-4 mt-4 min-h-screen pb-12">
      {/* Ambient gradient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(1200px 400px at 10% -10%, var(--primary-soft), transparent 60%), " +
            "radial-gradient(900px 400px at 110% 10%, rgba(255,194,82,0.15), transparent 60%)",
        }}
      />

      <div className="max-w-6xl mx-auto space-y-4">
        {/* ── Hero / header card ───────────────────────────── */}
        <div
          className="relative overflow-hidden rounded-3xl border p-5 sm:p-6 shadow-xl"
          style={{
            background: "var(--glass-bg)",
            borderColor: "var(--glass-border)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
          }}
        >
          {/* gradient accent */}
          <div
            className="absolute inset-x-0 top-0 h-1"
            style={{
              background:
                "linear-gradient(90deg, var(--primary), var(--primary-hover), var(--primary))",
            }}
          />
          <div
            className="absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--primary)" }}
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Logo */}
            <div
              className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 flex items-center justify-center overflow-hidden shadow-lg"
              style={{
                background: "var(--glass-hover, rgba(255,255,255,0.06))",
                borderColor: "var(--glass-border)",
              }}
            >
              {company.logo_url ? (
                <img
                  src={company.logo_url}
                  alt="Company logo"
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <FiImage size={34} style={{ color: "var(--glass-text-muted)" }} />
              )}
            </div>

            {/* Title */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    background: "var(--primary-soft)",
                    color: "var(--primary)",
                  }}
                >
                  <FiBriefcase size={10} />
                  {company.Industry || "Organization"}
                </span>
                {company.hrmsid && (
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold"
                    style={{
                      background: "var(--glass-hover, rgba(255,255,255,0.06))",
                      color: "var(--glass-text-muted)",
                      border: "1px solid var(--glass-border)",
                    }}
                  >
                    <FiHash size={10} />
                    {company.hrmsid}
                  </span>
                )}
              </div>

              <h1
                className="text-2xl sm:text-3xl font-extrabold tracking-tight truncate"
                style={{ color: "var(--glass-text)" }}
              >
                {company.companyName || "Company"}
              </h1>
              <p
                className="text-xs mt-1"
                style={{ color: "var(--glass-text-muted)" }}
              >
                View-only · Contact your HR admin to request updates
              </p>
            </div>

            {/* Quick stats */}
            <div className="shrink-0 grid grid-cols-2 gap-2 sm:gap-3">
              <div
                className="rounded-xl px-3 py-2 border text-center min-w-[92px]"
                style={{
                  background: "var(--glass-hover, rgba(255,255,255,0.06))",
                  borderColor: "var(--glass-border)",
                }}
              >
                <p
                  className="text-[9px] font-bold uppercase tracking-wider"
                  style={{ color: "var(--glass-text-muted)" }}
                >
                  Status
                </p>
                <p
                  className="text-xs font-bold mt-0.5"
                  style={{ color: "var(--primary)" }}
                >
                  Active
                </p>
              </div>
              <div
                className="rounded-xl px-3 py-2 border text-center min-w-[92px]"
                style={{
                  background: "var(--glass-hover, rgba(255,255,255,0.06))",
                  borderColor: "var(--glass-border)",
                }}
              >
                <p
                  className="text-[9px] font-bold uppercase tracking-wider"
                  style={{ color: "var(--glass-text-muted)" }}
                >
                  Since
                </p>
                <p
                  className="text-xs font-bold mt-0.5 truncate"
                  style={{ color: "var(--glass-text)" }}
                >
                  {company.Createdon
                    ? new Date(company.Createdon).getFullYear()
                    : "—"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Details grid ─────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <GlassTile
            icon={FiFileText}
            label="TAN"
            value={company.Tan}
            mono
            copyable
          />
          <GlassTile
            icon={FiShield}
            label="PAN"
            value={company.PAN}
            mono
            copyable
          />
          <GlassTile
            icon={FiPhone}
            label="Main Phone"
            value={company.MainPhone}
            copyable
          />

          <div className="sm:col-span-2 lg:col-span-1">
            <GlassTile
              icon={FiGlobe}
              label="Website"
              value={company.website}
              isLink
            />
          </div>
          <div className="sm:col-span-2">
            <GlassTile
              icon={FiMapPin}
              label="Registered Address"
              value={company.Address}
              multiline
            />
          </div>
        </div>

        {/* ── Timeline / meta ──────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            className="rounded-2xl border p-4 flex items-center gap-3"
            style={{
              background: "var(--glass-bg)",
              borderColor: "var(--glass-border)",
              backdropFilter: "blur(14px)",
            }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: "var(--primary-soft)",
                color: "var(--primary)",
              }}
            >
              <FiCalendar size={14} />
            </div>
            <div className="min-w-0">
              <p
                className="text-[10px] font-bold uppercase tracking-wider"
                style={{ color: "var(--glass-text-muted)" }}
              >
                Created On
              </p>
              <p
                className="text-sm font-semibold truncate"
                style={{ color: "var(--glass-text)" }}
              >
                {formatDateTime(company.Createdon)}
              </p>
            </div>
          </div>

          <div
            className="rounded-2xl border p-4 flex items-center gap-3"
            style={{
              background: "var(--glass-bg)",
              borderColor: "var(--glass-border)",
              backdropFilter: "blur(14px)",
            }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: "var(--primary-soft)",
                color: "var(--primary)",
              }}
            >
              <FiClock size={14} />
            </div>
            <div className="min-w-0">
              <p
                className="text-[10px] font-bold uppercase tracking-wider"
                style={{ color: "var(--glass-text-muted)" }}
              >
                Last Updated
              </p>
              <p
                className="text-sm font-semibold truncate"
                style={{ color: "var(--glass-text)" }}
              >
                {formatDateTime(company.Modified)}
              </p>
            </div>
          </div>
        </div>

        {/* ── Footer note ──────────────────────────────────── */}
        <p
          className="text-center text-[11px] pt-2"
          style={{ color: "var(--glass-text-muted)" }}
        >
          These details are maintained by your HR administrator.
        </p>
      </div>
    </div>
  );
};

export default CompanyInfo;