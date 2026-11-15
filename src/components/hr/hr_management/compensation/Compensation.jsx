import React, { useCallback, useEffect, useState, useMemo } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import {
  FiEdit2, FiSave, FiX, FiPlus, FiCreditCard,
  FiDollarSign, FiTrendingUp, FiTrendingDown, FiCheckCircle
} from "react-icons/fi";
import { compensationAPI, usersAPI } from "../../../../services/api";
import { useTheme } from "../../../../context/ThemeContext";

const FALLBACK_ALLOWANCES = [
  { label: "Basic", amount: 13500.0 },
  { label: "Conveyance Allowance", amount: 1600.0 },
  { label: "Medical Allowance", amount: 1250.0 },
  { label: "Special Allowance", amount: 4073.0 },
];
const FALLBACK_DEDUCTIONS = [
  { label: "Provident Fund", amount: 1800.0 },
  { label: "Professional Tax", amount: 200.0 },
];

const EMPTY_BANK = {
  ifsc: "",
  bankName: "",
  branchName: "",
  nameOnAccount: "",
  accountNumber: "",
};

const errMsg = (err) =>
  err?.response?.data?.detail ||
  err?.response?.data?.message ||
  err?.message ||
  "Something went wrong";

const toOptions = (users) =>
  (users || []).map((u) => ({
    value: u.id ?? u._id,
    label: `${u.name || u.employee_name || ""} (${u.employee_id || u.employeeId || ""})`,
    raw: u,
  }));

// Helper to add opacity to hex color (e.g. #0098F1 -> #0098F133)
const withAlpha = (hex, alphaHex) => `${hex}${alphaHex}`;

const Compensation = () => {
  const { theme, themes } = useTheme();
  const primary = themes[theme]?.primary || "#0098F1";

  const [employeeOptions, setEmployeeOptions] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [editMode, setEditMode] = useState(false);
  const [allowances, setAllowances] = useState([]);
  const [earnings, setEarnings] = useState([]);
  const [deductions, setDeductions] = useState([]);
  const [yearlyAllowances, setYearlyAllowances] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [savedBankDetails, setSavedBankDetails] = useState(null);
  const [modifiedDetails, setModifiedDetails] = useState(null);

  const [newAllowance, setNewAllowance] = useState({ label: "", amount: "" });
  const [newDeduction, setNewDeduction] = useState({ label: "", amount: "" });
  const [newYearlyAllowance, setNewYearlyAllowance] = useState({ label: "", amount: "" });

  const [showBankDetailsModal, setShowBankDetailsModal] = useState(false);
  const [bankDetails, setBankDetails] = useState(EMPTY_BANK);

  // Dynamic react-select styles using the active theme color
  const selectStyles = useMemo(
    () => ({
      control: (base, state) => ({
        ...base,
        backgroundColor: "#f8fafc",
        borderColor: state.isFocused ? primary : "#e2e8f0",
        boxShadow: state.isFocused ? `0 0 0 2px ${withAlpha(primary, "33")}` : "none",
        borderRadius: "0.5rem",
        minHeight: "42px",
        "&:hover": { borderColor: state.isFocused ? primary : "#cbd5e1" },
      }),
      menu: (base) => ({
        ...base,
        borderRadius: "0.5rem",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e2e8f0",
        overflow: "hidden",
      }),
      option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected ? primary : state.isFocused ? "#f1f5f9" : "white",
        color: state.isSelected ? "white" : "#334155",
        "&:active": { backgroundColor: "#e2e8f0" },
      }),
    }),
    [primary]
  );

  useEffect(() => {
    (async () => {
      try {
        const { data } = await usersAPI.list();
        setEmployeeOptions(toOptions(data));
      } catch (e) {
        toast.error(errMsg(e));
      }
    })();
  }, []);

  const fetchCompensation = useCallback(async () => {
    if (!selectedEmployee) return;
    setLoading(true);
    try {
      const { data } = await compensationAPI.get(selectedEmployee.value);
      setAllowances(data.allowances?.length ? data.allowances : FALLBACK_ALLOWANCES);
      setDeductions(data.deductions?.length ? data.deductions : FALLBACK_DEDUCTIONS);
      setEarnings(data.earnings || []);
      setYearlyAllowances(data.yearly_allowances || []);
      setPaymentMethod(data.payment_method || "Cash");
      setSavedBankDetails(data.bank_details || null);
      setModifiedDetails(
        data.modified_on
          ? { date: new Date(data.modified_on).toLocaleString(), user: data.modified_by || "—" }
          : null
      );
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setLoading(false);
    }
  }, [selectedEmployee]);

  useEffect(() => {
    fetchCompensation();
  }, [fetchCompensation]);

  const totalAllowances = allowances.reduce((t, a) => t + Number(a.amount || 0), 0);
  const totalDeductions = deductions.reduce((t, d) => t + Number(d.amount || 0), 0);
  const totalYearlyAllowances = yearlyAllowances.reduce((t, y) => t + Number(y.amount || 0), 0);

  const handleEditToggle = async () => {
    if (!editMode) {
      setEditMode(true);
      return;
    }
    setSaving(true);
    try {
      const payload = {
        payment_method: paymentMethod,
        earnings,
        allowances: allowances.map((a) => ({ label: a.label, amount: Number(a.amount || 0) })),
        deductions: deductions.map((d) => ({ label: d.label, amount: Number(d.amount || 0) })),
        yearly_allowances: yearlyAllowances.map((y) => ({ label: y.label, amount: Number(y.amount || 0) })),
        ...(savedBankDetails ? { bank_details: savedBankDetails } : {}),
      };
      const { data } = await compensationAPI.update(selectedEmployee.value, payload);

      setAllowances(data.allowances || []);
      setDeductions(data.deductions || []);
      setYearlyAllowances(data.yearly_allowances || []);
      setEarnings(data.earnings || []);
      setPaymentMethod(data.payment_method || "Cash");
      setSavedBankDetails(data.bank_details || null);
      setModifiedDetails(
        data.modified_on
          ? { date: new Date(data.modified_on).toLocaleString(), user: data.modified_by || "—" }
          : null
      );
      setEditMode(false);
      toast.success("Compensation details saved successfully!");
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = async () => {
    setEditMode(false);
    await fetchCompensation();
  };

  const parseAmount = (raw) => {
    const n = parseFloat(raw);
    return Number.isNaN(n) ? raw : n;
  };

  const updateAllowance = (index, raw) =>
    setAllowances((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], amount: parseAmount(raw) };
      return next;
    });

  const updateEarning = (index, raw) =>
    setEarnings((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], amount: parseAmount(raw) };
      return next;
    });

  const updateDeduction = (index, raw) =>
    setDeductions((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], amount: parseAmount(raw) };
      return next;
    });

  const updateYearlyAllowance = (index, raw) =>
    setYearlyAllowances((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], amount: parseAmount(raw) };
      return next;
    });

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setEarnings((prev) =>
      prev.map((row) => (row.label === "Payment Method" ? { ...row, amount: method } : row))
    );
  };

  const handleNewChange = (setter) => (e) => {
    const { name, value } = e.target;
    setter((prev) => ({ ...prev, [name]: value }));
  };

  const addNewItem = (item, setItems, newItem, setNewItem) => {
    if (!newItem.label || !newItem.amount)
      return toast.warning("Please enter both name and amount.");
    setItems((prev) => [...prev, { label: newItem.label, amount: parseFloat(newItem.amount) }]);
    setNewItem({ label: "", amount: "" });
  };

  const handleBankDetailsChange = (e) =>
    setBankDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const saveBankDetails = () => {
    setSavedBankDetails(bankDetails);
    setShowBankDetailsModal(false);
    setBankDetails(EMPTY_BANK);
    toast.success("Bank details attached.");
  };

  // ─── Reusable Card Component ───
  const SectionCard = ({ title, icon: Icon, total, unit, children }) => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <Icon className="text-brand" size={18} /> {title}
        </h3>
        <div className="text-right">
          <span className="text-sm font-bold text-slate-900">₹ {total.toLocaleString()}</span>
          <span className="text-xs text-slate-500 ml-1">{unit}</span>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="space-y-3 flex-1">{children}</div>
      </div>
    </div>
  );

  return (
    <>
      <div className="p-4 mt-4 min-h-screen max-w-[1400px] mx-auto pb-20 app-bg-tint rounded-2xl">
        {/* ─── Page Header ─── */}
        <div className="mb-6">
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Management
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Compensation</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage employee salaries, allowances, deductions, and bank details.
          </p>
        </div>

        {/* ─── Toolbar ─── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <label className="text-sm font-semibold text-slate-700 whitespace-nowrap">
              Select Employee:
            </label>
            <div className="w-full md:w-80">
              <Select
                options={employeeOptions}
                styles={selectStyles}
                placeholder="Search employee..."
                onChange={setSelectedEmployee}
                isDisabled={editMode || saving}
                value={selectedEmployee}
              />
            </div>
          </div>

          {selectedEmployee && (
            <div className="flex gap-2 w-full md:w-auto justify-end">
              <button
                onClick={handleEditToggle}
                disabled={loading || saving}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md disabled:opacity-60 ${
                  editMode
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20"
                    : "bg-brand-gradient text-white shadow-[var(--primary-rgb)]/30 hover:shadow-lg"
                }`}
              >
                {saving ? (
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : editMode ? (
                  <FiSave size={16} />
                ) : (
                  <FiEdit2 size={16} />
                )}
                {saving ? "Saving..." : editMode ? "Save Changes" : "Edit Details"}
              </button>

              {editMode && (
                <button
                  onClick={handleCancelEdit}
                  disabled={saving}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          )}
        </div>

        {loading && (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary)] mb-4"></div>
            <p className="text-sm font-medium">Loading compensation details...</p>
          </div>
        )}

        {selectedEmployee && !loading && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Earnings & Payment Method */}
            <div className="space-y-6">
              <SectionCard title="Earnings" icon={FiDollarSign} total={0} unit="Total">
                {earnings.map((earning, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0"
                  >
                    <span className="text-sm font-medium text-slate-600">{earning.label}</span>
                    {editMode ? (
                      <input
                        type="text"
                        value={earning.amount}
                        onChange={(e) => updateEarning(index, e.target.value)}
                        className="w-32 h-8 px-2 bg-slate-50 border border-slate-200 rounded text-sm focus:border-[var(--primary)] outline-none text-right"
                      />
                    ) : (
                      <span className="text-sm font-semibold text-slate-800">
                        {typeof earning.amount === "number"
                          ? `₹ ${earning.amount.toLocaleString()}`
                          : earning.amount}
                      </span>
                    )}
                  </div>
                ))}
                {earnings.length === 0 && (
                  <p className="text-sm text-slate-400 text-center py-4">No earnings configured.</p>
                )}
              </SectionCard>

              <SectionCard title="Payment Method" icon={FiCreditCard} total={0} unit="">
                <div className="flex flex-col gap-4">
                  <div className="flex gap-4">
                    {["Cash", "Bank Deposit"].map((method) => (
                      <button
                        key={method}
                        onClick={() => editMode && handlePaymentMethodChange(method)}
                        disabled={!editMode}
                        className={`flex-1 py-2 rounded-lg text-sm font-semibold border-2 transition-all ${
                          paymentMethod === method
                            ? "border-[var(--primary)] bg-brand-gradient-soft text-brand"
                            : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                        } ${!editMode && "cursor-default opacity-80"}`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === "Bank Deposit" && (
                    <div className="mt-2">
                      {savedBankDetails ? (
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                          <div className="flex justify-between items-center mb-3">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                              Bank Details
                            </h4>
                            {editMode && (
                              <button
                                onClick={() => setShowBankDetailsModal(true)}
                                className="text-xs font-semibold text-brand hover:underline"
                              >
                                Edit
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <p className="text-slate-500">Bank:</p>
                            <p className="font-medium text-slate-800 text-right">
                              {savedBankDetails.bankName}
                            </p>
                            <p className="text-slate-500">Account No:</p>
                            <p className="font-medium text-slate-800 text-right">
                              {savedBankDetails.accountNumber}
                            </p>
                            <p className="text-slate-500">IFSC:</p>
                            <p className="font-medium text-slate-800 text-right">
                              {savedBankDetails.ifsc}
                            </p>
                          </div>
                        </div>
                      ) : (
                        editMode && (
                          <button
                            onClick={() => setShowBankDetailsModal(true)}
                            className="w-full py-3 border-2 border-dashed border-[rgba(var(--primary-rgb),0.5)] rounded-xl text-brand text-sm font-semibold hover:bg-[rgba(var(--primary-rgb),0.05)] transition-colors flex items-center justify-center gap-2"
                          >
                            <FiPlus /> Add Bank Details
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              </SectionCard>
            </div>

            {/* Allowances */}
            <SectionCard
              title="Allowances"
              icon={FiTrendingUp}
              total={totalAllowances}
              unit="/ Month"
            >
              {allowances.map((allowance, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0"
                >
                  <span className="text-sm font-medium text-slate-600 uppercase">
                    {allowance.label}
                  </span>
                  {editMode ? (
                    <input
                      type="text"
                      value={allowance.amount}
                      onChange={(e) => updateAllowance(index, e.target.value)}
                      className="w-32 h-8 px-2 bg-slate-50 border border-slate-200 rounded text-sm focus:border-[var(--primary)] outline-none text-right"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-slate-800">
                      ₹ {Number(allowance.amount).toFixed(2)}
                    </span>
                  )}
                </div>
              ))}
              {editMode && (
                <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                  <input
                    type="text"
                    name="label"
                    placeholder="Name"
                    value={newAllowance.label}
                    onChange={handleNewChange(setNewAllowance)}
                    className="flex-1 h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-[var(--primary)] outline-none"
                  />
                  <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={newAllowance.amount}
                    onChange={handleNewChange(setNewAllowance)}
                    className="w-24 h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-[var(--primary)] outline-none"
                  />
                  <button
                    onClick={() =>
                      addNewItem("allowance", setAllowances, newAllowance, setNewAllowance)
                    }
                    className="h-9 px-4 bg-brand-gradient text-white rounded-lg text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30"
                  >
                    Add
                  </button>
                </div>
              )}
            </SectionCard>

            {/* Deductions */}
            <SectionCard
              title="Deductions"
              icon={FiTrendingDown}
              total={totalDeductions}
              unit="/ Month"
            >
              {deductions.map((deduction, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0"
                >
                  <span className="text-sm font-medium text-slate-600 uppercase">
                    {deduction.label}
                  </span>
                  {editMode ? (
                    <input
                      type="text"
                      value={deduction.amount}
                      onChange={(e) => updateDeduction(index, e.target.value)}
                      className="w-32 h-8 px-2 bg-slate-50 border border-slate-200 rounded text-sm focus:border-[var(--primary)] outline-none text-right"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-rose-600">
                      - ₹ {Number(deduction.amount).toFixed(2)}
                    </span>
                  )}
                </div>
              ))}
              {editMode && (
                <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                  <input
                    type="text"
                    name="label"
                    placeholder="Name"
                    value={newDeduction.label}
                    onChange={handleNewChange(setNewDeduction)}
                    className="flex-1 h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-[var(--primary)] outline-none"
                  />
                  <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={newDeduction.amount}
                    onChange={handleNewChange(setNewDeduction)}
                    className="w-24 h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-[var(--primary)] outline-none"
                  />
                  <button
                    onClick={() =>
                      addNewItem("deduction", setDeductions, newDeduction, setNewDeduction)
                    }
                    className="h-9 px-4 bg-brand-gradient text-white rounded-lg text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30"
                  >
                    Add
                  </button>
                </div>
              )}
            </SectionCard>

            {/* Yearly Allowances */}
            <SectionCard
              title="Yearly Allowances"
              icon={FiCheckCircle}
              total={totalYearlyAllowances}
              unit="/ Year"
            >
              {yearlyAllowances.map((yearlyAllowance, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0"
                >
                  <span className="text-sm font-medium text-slate-600 uppercase">
                    {yearlyAllowance.label}
                  </span>
                  {editMode ? (
                    <input
                      type="text"
                      value={yearlyAllowance.amount}
                      onChange={(e) => updateYearlyAllowance(index, e.target.value)}
                      className="w-32 h-8 px-2 bg-slate-50 border border-slate-200 rounded text-sm focus:border-[var(--primary)] outline-none text-right"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-slate-800">
                      ₹ {Number(yearlyAllowance.amount).toFixed(2)}
                    </span>
                  )}
                </div>
              ))}
              {editMode && (
                <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                  <input
                    type="text"
                    name="label"
                    placeholder="Name"
                    value={newYearlyAllowance.label}
                    onChange={handleNewChange(setNewYearlyAllowance)}
                    className="flex-1 h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-[var(--primary)] outline-none"
                  />
                  <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={newYearlyAllowance.amount}
                    onChange={handleNewChange(setNewYearlyAllowance)}
                    className="w-24 h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:border-[var(--primary)] outline-none"
                  />
                  <button
                    onClick={() =>
                      addNewItem("yearly", setYearlyAllowances, newYearlyAllowance, setNewYearlyAllowance)
                    }
                    className="h-9 px-4 bg-brand-gradient text-white rounded-lg text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30"
                  >
                    Add
                  </button>
                </div>
              )}
            </SectionCard>
          </div>
        )}

        {modifiedDetails && (
          <div className="mt-6 text-center text-xs text-slate-400 font-medium">
            Last modified on {modifiedDetails.date} by {modifiedDetails.user}
          </div>
        )}

        {/* ─── Bank Details Modal ─── */}
        {showBankDetailsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FiCreditCard className="text-brand" /> Bank Details
                </h2>
                <button
                  onClick={() => setShowBankDetailsModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {[
                  ["ifsc", "IFSC Code"],
                  ["bankName", "Bank Name"],
                  ["branchName", "Branch Name"],
                  ["nameOnAccount", "Name on Account"],
                  ["accountNumber", "Account Number"],
                ].map(([name, label]) => (
                  <div key={name}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {label}
                    </label>
                    <input
                      type="text"
                      name={name}
                      value={bankDetails[name]}
                      onChange={handleBankDetailsChange}
                      className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] outline-none transition-all text-sm"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
                <button
                  onClick={() => setShowBankDetailsModal(false)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={saveBankDetails}
                  className="px-6 py-2 rounded-lg text-sm font-semibold text-white bg-brand-gradient shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg"
                >
                  Save Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Compensation;