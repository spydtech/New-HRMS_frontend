import React from "react";
import { FiUser, FiMail, FiShield } from "react-icons/fi";
import { useCompanyOwner } from "./useCompanyOwner";

export default function CompanyOwnerCard({ companyId }) {
  const { data, loading, error, reload } = useCompanyOwner(companyId);

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/70">
        <div className="h-4 w-32 animate-pulse rounded bg-slate-100" />
        <div className="mt-3 h-4 w-48 animate-pulse rounded bg-slate-100" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-rose-50 p-5 text-sm text-rose-700 ring-1 ring-rose-200">
        {error}
        <button
          onClick={reload}
          className="ml-3 rounded-lg bg-white px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200"
        >
          Retry
        </button>
      </div>
    );
  }

  const owner = data?.owner;
  const company = data?.company;

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/70">
      <h2 className="text-[15px] font-bold text-slate-900">
        {company?.name ?? "Company"} · Owner
      </h2>

      {!owner ? (
        <p className="mt-2 text-sm text-slate-500">
          No owner user has been assigned to this company yet.
        </p>
      ) : (
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2.5 text-[13px] text-slate-700">
            <FiUser className="text-[var(--primary)]" size={14} />
            <span className="font-medium">{owner.full_name ?? "—"}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[13px] text-slate-700">
            <FiMail className="text-[var(--primary)]" size={14} />
            <a
              className="truncate hover:underline"
              href={`mailto:${owner.email}`}
            >
              {owner.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-[13px] text-slate-700">
            <FiShield className="text-[var(--primary)]" size={14} />
            <span className="rounded-full bg-[var(--primary-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
              {owner.role}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                owner.is_active
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {owner.is_active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}