import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Activity, ArrowUpRight, BarChart3, Users } from "lucide-react";
import { peopleGrowthAPI } from "../../../services/api";

const errorText = (error) =>
  error?.response?.data?.detail || error?.message || "Unable to load people analytics.";

function Metric({ icon: Icon, label, value, detail, tone }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <span className={`rounded-xl p-3 ${tone}`}><Icon size={20} aria-hidden="true" /></span>
      </div>
    </article>
  );
}

Metric.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  detail: PropTypes.string.isRequired,
  tone: PropTypes.string.isRequired,
};

export default function PeopleAnalytics() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    peopleGrowthAPI.analytics()
      .then(({ data }) => {
        if (active) setReport(data);
      })
      .catch((requestError) => {
        if (active) setError(errorText(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const maxHeadcount = Math.max(1, ...(report?.departments || []).map((department) => department.headcount));

  return (
    <main className="mx-auto max-w-6xl space-y-6">
      <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-800 p-6 text-white shadow-lg sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">People · Insights</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Workforce analytics</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-indigo-100">
          Company-scoped headcount, hiring pace, workload signals, and published review averages. Use these as discussion prompts—not automated employment decisions.
        </p>
      </header>

      {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</div>}
      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Loading workforce analytics…</div>
      ) : report ? (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Metric icon={Users} label="Active headcount" value={report.active_headcount} detail="Active company users" tone="bg-indigo-50 text-indigo-600" />
            <Metric icon={ArrowUpRight} label="New hires · last 90 days" value={report.new_hires_last_90_days} detail="Based on recorded join dates" tone="bg-emerald-50 text-emerald-600" />
            <Metric icon={BarChart3} label="Hiring-pace scenario" value={report.three_month_hiring_run_rate_projection} detail="Current staff plus latest 90-day hires" tone="bg-sky-50 text-sky-600" />
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="font-semibold text-slate-900">Department health snapshot</h2>
              <p className="mt-1 text-sm text-slate-500">Employee counts are aggregated by assigned department.</p>
            </div>
            {report.departments.length ? (
              <div className="space-y-5">
                {report.departments.map((department) => (
                  <article key={department.name} className="grid gap-3 border-b border-slate-100 pb-4 last:border-0 sm:grid-cols-[minmax(130px,0.6fr)_minmax(120px,1fr)_minmax(0,1.4fr)] sm:items-center">
                    <div>
                      <h3 className="font-medium text-slate-800">{department.name}</h3>
                      <p className="text-xs text-slate-500">{department.headcount} active · {department.inactive_records} inactive records</p>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100" aria-label={`${department.name} headcount share`}>
                      <div className="h-full rounded-full bg-indigo-500" style={{ width: `${Math.min(100, (department.headcount / maxHeadcount) * 100)}%` }} />
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className={`rounded-full px-2.5 py-1 ${department.repeated_overtime_workers ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                        <Activity size={12} className="mr-1 inline" aria-hidden="true" />
                        {department.repeated_overtime_workers} repeated-overtime signal(s)
                      </span>
                      <span className="rounded-full bg-violet-50 px-2.5 py-1 text-violet-700">
                        {department.published_review_average == null ? "No published review data" : `Review avg ${department.published_review_average}/5 · ${department.published_review_count} reviews`}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
                No employees are assigned to a department yet. Add department assignments to see this breakdown.
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h2 className="font-semibold text-amber-950">Interpretation and data limits</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-amber-900">
              {(report.data_notes || []).map((note) => <li key={note}>{note}</li>)}
              <li>Attrition risk scores are intentionally not shown because the current employee records do not capture dated separations or a validated prediction model.</li>
            </ul>
          </section>
          <p className="text-xs text-slate-400">Snapshot as of {report.as_of ? new Date(`${report.as_of}Z`).toLocaleString() : "now"}.</p>
        </>
      ) : null}
    </main>
  );
}
