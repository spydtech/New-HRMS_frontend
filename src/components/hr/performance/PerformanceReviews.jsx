import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { employeesAPI, performanceAPI } from "../../../services/api";

const HR_ROLES = new Set(["super_admin", "company_admin", "hr", "hr_admin", "admin"]);

const listFromResponse = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

const initialForm = {
  employee_user_id: "",
  period_start: "",
  period_end: "",
  rating: "3",
  strengths: "",
  improvements: "",
  goals: "",
};

export default function PerformanceReviews() {
  const user = useSelector((state) => state.auth?.user || {});
  const role = String(user.role || "").toLowerCase().replace(/\s+/g, "_");
  const canManage = HR_ROLES.has(role);
  const [reviews, setReviews] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const reviewResponse = await performanceAPI.listReviews();
      setReviews(listFromResponse(reviewResponse.data));

      if (canManage) {
        const employeeResponse = await employeesAPI.getAll();
        setEmployees(
          listFromResponse(employeeResponse.data).filter(
            (employee) =>
              employee.isActive !== false &&
              String(employee.role || "").toLowerCase() === "employee"
          )
        );
      }
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          requestError.message ||
          "Unable to load performance reviews."
      );
    } finally {
      setLoading(false);
    }
  }, [canManage]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const createReview = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await performanceAPI.createReview({
        ...form,
        employee_user_id: Number(form.employee_user_id),
        rating: Number(form.rating),
      });
      setForm(initialForm);
      await loadData();
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          requestError.message ||
          "Unable to save the performance review."
      );
    } finally {
      setSaving(false);
    }
  };

  const publishReview = async (review) => {
    setError("");
    try {
      await performanceAPI.updateReview(review.id, { status: "published" });
      await loadData();
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          requestError.message ||
          "Unable to publish the review."
      );
    }
  };

  return (
    <main className="space-y-5">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
          People · Growth
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          {canManage ? "Performance reviews" : "My performance"}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {canManage
            ? "Record review-period feedback, ratings, strengths and goals. Employees see a review after it is published."
            : "Published performance feedback and goals shared with you by HR."}
        </p>
      </header>

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {canManage && (
        <form onSubmit={createReview} className="glass-frame grid gap-4 rounded-2xl p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 text-base font-bold">Create a review</h2>
          <label className="grid gap-1 text-sm font-medium">
            Employee
            <select
              name="employee_user_id"
              value={form.employee_user_id}
              onChange={updateForm}
              required
              className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2"
            >
              <option value="">Select an employee</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name || `${employee.firstName || ""} ${employee.lastName || ""}`.trim()}
                  {employee.employeeId ? ` · ${employee.employeeId}` : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Rating (1–5)
            <input
              name="rating"
              type="number"
              min="1"
              max="5"
              step="0.1"
              value={form.rating}
              onChange={updateForm}
              required
              className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2"
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Period start
            <input
              name="period_start"
              type="date"
              value={form.period_start}
              onChange={updateForm}
              required
              className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2"
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Period end
            <input
              name="period_end"
              type="date"
              value={form.period_end}
              onChange={updateForm}
              required
              className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2"
            />
          </label>
          {[
            ["strengths", "Strengths"],
            ["improvements", "Areas to improve"],
            ["goals", "Goals for next period"],
          ].map(([name, label]) => (
            <label key={name} className="grid gap-1 text-sm font-medium md:col-span-2">
              {label}
              <textarea
                name={name}
                value={form[name]}
                onChange={updateForm}
                rows={3}
                maxLength={5000}
                required
                className="resize-y rounded-xl border border-slate-200 bg-white/70 px-3 py-2"
              />
            </label>
          ))}
          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">New reviews are saved as drafts and are private to HR until published.</p>
            <button
              type="submit"
              disabled={saving || employees.length === 0}
              className="rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save draft"}
            </button>
          </div>
        </form>
      )}

      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          {canManage ? "Review records" : "Published reviews"}
        </h2>
        {loading ? (
          <div className="glass-frame rounded-2xl p-8 text-center text-sm text-slate-500">Loading reviews…</div>
        ) : reviews.length === 0 ? (
          <div className="glass-frame rounded-2xl p-8 text-center text-sm text-slate-500">
            No performance reviews are available.
          </div>
        ) : (
          reviews.map((review) => (
            <article key={review.id} className="glass-frame rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{review.employee_name || "Employee"}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {review.employee_id ? `ID ${review.employee_id} · ` : ""}
                    {review.period_start} – {review.period_end}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm font-bold text-blue-700">
                    {review.rating.toFixed(1)} / 5
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${review.status === "published" ? "bg-emerald-500/10 text-emerald-700" : "bg-amber-500/10 text-amber-700"}`}>
                    {review.status}
                  </span>
                </div>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {[
                  ["Strengths", review.strengths],
                  ["Areas to improve", review.improvements],
                  ["Goals", review.goals],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
                <p className="text-xs text-slate-500">
                  Reviewer: {review.reviewer_name || "HR"}
                </p>
                {canManage && review.status === "draft" && (
                  <button
                    type="button"
                    onClick={() => publishReview(review)}
                    className="rounded-lg border border-emerald-200 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20"
                  >
                    Publish to employee
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
