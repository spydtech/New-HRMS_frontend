// src/pages/payroll/RunPayroll.jsx
import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { payrollAPI } from "../../../services/api";
//import { usersAPI } from "../../../services/api";
import { FaChevronRight, FaCheckCircle, FaFileAlt } from "react-icons/fa";

const fmt = (n) =>
  Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function RunPayroll() {
  const [step, setStep] = useState(1);
  const [batches, setBatches] = useState([]);
  const [form, setForm] = useState({
    batch_id: "",
    pay_period_start: "",
    pay_period_end: "",
    payroll_type: "Monthly",
    notes: "",
  });
  const [preview, setPreview] = useState(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const commitInFlight = useRef(false);

  const updateForm = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setPreview(null);
  };

  useEffect(() => {
    (async () => {
      try {
        const r = await payrollAPI.listBatches();
        setBatches(r.data || []);
        const today = new Date();
        const start = new Date(today.getFullYear(), today.getMonth(), 1);
        const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        const localDate = (date) =>
          `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
        setForm((f) => ({
          ...f,
          pay_period_start: localDate(start),
          pay_period_end: localDate(end),
        }));
      } catch {
        toast.error("Failed to load pay groups");
      }
    })();
  }, []);

  const onPreview = async () => {
    if (!form.batch_id) return toast.error("Select a pay group");
    if (!form.pay_period_start || !form.pay_period_end) {
      return toast.error("Select both payroll period dates");
    }
    if (form.pay_period_end < form.pay_period_start) {
      return toast.error("Period end must be after period start");
    }
    setBusy(true);
    try {
      const r = await payrollAPI.previewRun({
        batch_id: Number(form.batch_id),
        pay_period_start: form.pay_period_start,
        pay_period_end: form.pay_period_end,
        payroll_type: form.payroll_type,
      });
      setPreview({
        ...r.data,
        payslips: Array.isArray(r.data?.payslips) ? r.data.payslips : [],
      });
      setStep(2);
    } catch (e) {
      toast.error(e.response?.data?.detail || "Preview failed");
    } finally {
      setBusy(false);
    }
  };

  const onCommit = async () => {
    if (!preview) return toast.error("Preview payroll before creating the run");
    if (commitInFlight.current) return;
    commitInFlight.current = true;
    setBusy(true);
    try {
      const runsResponse = await payrollAPI.listRuns();
      const activeStatuses = ["Processing", "Review", "Completed", "Paid"];
      const existingRun = (runsResponse.data || []).find(
        (run) =>
          run.batch_id === Number(form.batch_id) &&
          run.pay_period_start === form.pay_period_start &&
          run.pay_period_end === form.pay_period_end &&
          activeStatuses.includes(run.status)
      );
      if (existingRun) {
        setResult({ ...existingRun, isExisting: true });
        setStep(
          ["Completed", "Paid"].includes(existingRun.status) ? 4 : 3
        );
        toast.info(`Opening existing payroll run #${existingRun.id} (${existingRun.status}).`);
        return;
      }

      const r = await payrollAPI.createRun({
        batch_id: Number(form.batch_id),
        pay_period_start: form.pay_period_start,
        pay_period_end: form.pay_period_end,
        payroll_type: form.payroll_type,
        notes: form.notes,
      });
      setResult(r.data);
      setStep(3);
      toast.success("Payroll run created");
    } catch (e) {
      toast.error(
        e.response?.status === 409
          ? e.response?.data?.detail || "A payroll run already exists for this period"
          : e.response?.data?.detail || "Failed to create run"
      );
    } finally {
      commitInFlight.current = false;
      setBusy(false);
    }
  };

  const onFinalize = async () => {
    setBusy(true);
    try {
      await payrollAPI.finalizeRun(result.id);
      toast.success("Payroll finalized!");
      setStep(4);
    } catch (e) {
      toast.error(e.response?.data?.detail || "Finalize failed");
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setStep(1);
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <Stepper step={step} />

      {step === 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Configure payroll run</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Pay Group">
              <select
                value={form.batch_id}
                onChange={(e) => updateForm("batch_id", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                <option value="">Select pay group…</option>
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.member_count} members)
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Payroll Type">
              <select
                value={form.payroll_type}
                onChange={(e) => updateForm("payroll_type", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                <option>Monthly</option>
                <option>Bonus</option>
                <option>Arrears</option>
                <option>Off-cycle</option>
              </select>
            </Field>
            <Field label="Period Start">
              <input
                type="date"
                value={form.pay_period_start}
                onChange={(e) => updateForm("pay_period_start", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </Field>
            <Field label="Period End">
              <input
                type="date"
                value={form.pay_period_end}
                onChange={(e) => updateForm("pay_period_end", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </Field>
            <Field label="Notes (optional)">
              <textarea
                value={form.notes}
                onChange={(e) => updateForm("notes", e.target.value)}
                rows={2}
                maxLength={1000}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm resize-y"
                placeholder="Add an internal note for this payroll run"
              />
            </Field>
          </div>
          <div className="mt-6 flex justify-end">
            <button
              onClick={onPreview}
              disabled={busy}
              className="flex items-center gap-2 bg-[var(--primary,#2563eb)] text-white px-5 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-60"
            >
              Preview <FaChevronRight />
            </button>
          </div>
        </div>
      )}

      {step === 2 && preview && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-6">
          <h2 className="text-lg font-bold text-slate-800 mb-1">Preview payslips</h2>
          <p className="text-sm text-slate-500 mb-4">
            {preview.total_employees} employees · Gross ₹{fmt(preview.total_gross)} ·
            Deductions ₹{fmt(preview.total_deductions)} · Net ₹{fmt(preview.total_net)}
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-100">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="text-left px-4 py-3">Employee</th>
                  <th className="text-right px-4 py-3">Gross</th>
                  <th className="text-right px-4 py-3">Deductions</th>
                  <th className="text-right px-4 py-3">Net Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {preview.payslips.map((p) => (
                  <tr key={p.user_id}>
                    <td className="px-4 py-2.5">{p.name || `User #${p.user_id}`}</td>
                    <td className="px-4 py-2.5 text-right">₹{fmt(p.gross)}</td>
                    <td className="px-4 py-2.5 text-right text-rose-600">₹{fmt(p.deductions)}</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-emerald-600">
                      ₹{fmt(p.net)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between mt-6">
            <button
              onClick={() => setStep(1)}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              ← Back
            </button>
            <button
              onClick={onCommit}
              disabled={busy || !preview}
              className="bg-[var(--primary,#2563eb)] text-white px-5 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-60"
            >
              Create payroll run
            </button>
          </div>
        </div>
      )}

      {step === 3 && result && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-6 text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
            <FaCheckCircle size={26} />
          </div>
          <h2 className="text-lg font-bold text-slate-800">
            {result.isExisting
              ? `Existing payroll run #${result.id}`
              : `Payroll run #${result.id} created`}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {result.total_employees} payslips in {result.status} state.
          </p>
          <div className="flex justify-center gap-3 mt-6">
            <button
              onClick={() => setStep(2)}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              View
            </button>
            <button
              onClick={onFinalize}
              disabled={busy}
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-60"
            >
              Finalize & lock
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-6 text-center">
          <FaFileAlt className="mx-auto text-emerald-500 mb-2" size={28} />
          <h2 className="text-lg font-bold text-slate-800">All done 🎉</h2>
          <p className="text-sm text-slate-500 mt-1">Payroll is finalized and payslips are locked.</p>
          <button
            onClick={reset}
            className="mt-6 bg-[var(--primary,#2563eb)] text-white px-5 py-2.5 rounded-xl font-semibold text-sm"
          >
            Run another payroll
          </button>
        </div>
      )}
    </div>
  );
}

const Field = ({ label, children }) => (
  <div>
    <label className="block text-xs font-semibold text-slate-500 mb-1.5">{label}</label>
    {children}
  </div>
);
Field.propTypes = {
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

const Stepper = ({ step }) => {
  const items = [
    { n: 1, label: "Configure" },
    { n: 2, label: "Preview" },
    { n: 3, label: "Create" },
    { n: 4, label: "Finalize" },
  ];
  return (
    <div className="flex items-center gap-2">
      {items.map((it, i) => {
        const done = step > it.n;
        const active = step === it.n;
        return (
          <React.Fragment key={it.n}>
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold
                ${active ? "bg-[var(--primary,#2563eb)] text-white" :
                  done ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}
            >
              <span className="w-5 h-5 rounded-full flex items-center justify-center bg-white/20">
                {done ? "✓" : it.n}
              </span>
              {it.label}
            </div>
            {i < items.length - 1 && <div className="h-px w-6 bg-slate-200" />}
          </React.Fragment>
        );
      })}
    </div>
  );
};
Stepper.propTypes = {
  step: PropTypes.number.isRequired,
};