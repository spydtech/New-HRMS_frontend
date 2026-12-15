import React from "react";

const userdata = [
  {
    id: 1,
    Items: "Items",
    OrderBy: "Ava Alexander",
    From: "Flipkart India",
    Date: "16, Mar, 2002",
    PaidBy: "src/assets/hr/reports/Frame_masterCard.png",
    Status: "Approved",
    Amount: "$205",
  },
  {
    id: 3,
    Items: "Items",
    OrderBy: "Ava Alexander",
    From: "Flipkart India",
    Date: "16, Mar, 2002",
    PaidBy: "src/assets/hr/reports/Frame_Visa.png",
    Status: "Approved",
    Amount: "$205",
  },
  {
    id: 5,
    Items: "Items",
    OrderBy: "Ava Alexander",
    From: "Flipkart India",
    Date: "16, Mar, 2002",
    PaidBy: "src/assets/hr/reports/Frame_Visa.png",
    Status: "Approved",
    Amount: "$205",
  },
  {
    id: 6,
    Items: "Items",
    OrderBy: "Ava Alexander",
    From: "Flipkart India",
    Date: "16, Mar, 2002",
    PaidBy: "src/assets/hr/reports/Frame_Paypal.png",
    Status: "Pending",
    Amount: "$205",
  },
];

const getStatusBadge = (status) => {
  switch (status) {
    case "Approved":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Pending":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "Rejected":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-slate-100 text-slate-600 border-slate-200";
  }
};

const ReportExpenses = () => {
  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
      <div role="status" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Example data only. Expense reporting is not connected to accounting records.</div>
      {/* ─── Page Header ─── */}
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          Reports · Expenses
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Expense Report</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Track all expense payments and their approval status.
        </p>
      </div>

      {/* ─── Data Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {["Items", "Order By", "From", "Date", "Paid By", "Status", "Amount"].map(
                  (h) => (
                    <th
                      key={h}
                      className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {userdata.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-5 font-semibold text-slate-800">{user.Items}</td>
                  <td className="py-3 px-5 text-slate-600">{user.OrderBy}</td>
                  <td className="py-3 px-5 text-slate-600">{user.From}</td>
                  <td className="py-3 px-5 text-slate-500 font-medium">{user.Date}</td>
                  <td className="py-3 px-5">
                    <img
                      src={user.PaidBy}
                      alt="payment method"
                      className="h-6 w-auto object-contain"
                    />
                  </td>
                  <td className="py-3 px-5">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${getStatusBadge(
                        user.Status
                      )}`}
                    >
                      {user.Status}
                    </span>
                  </td>
                  <td className="py-3 px-5 font-bold text-slate-800">{user.Amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportExpenses;