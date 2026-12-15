import React from "react";

const ExpensesList = [
  {
    id: 1,
    item: "Items",
    orderBy: "Ava Alexander",
    from: "Flipkart India",
    date: "07, Mar, 2021",
    paidBy: "src/assets/hr/accounts/Frame_masterCard.png",
    status: "Approved",
    amount: "$205",
  },
  {
    id: 2,
    item: "Items",
    orderBy: "Ava Alexander",
    from: "Flipkart India",
    date: "07, Mar, 2021",
    paidBy: "src/assets/hr/accounts/Frame_Paypal.png",
    status: "Pending",
    amount: "$205",
  },
  {
    id: 3,
    item: "Items",
    orderBy: "Ava Alexander",
    from: "Flipkart India",
    date: "07, Mar, 2021",
    paidBy: "src/assets/hr/accounts/Frame_Paypal.png",
    status: "Approved",
    amount: "$4,205",
  },
  {
    id: 4,
    item: "Items",
    orderBy: "Ava Alexander",
    from: "Flipkart India",
    date: "07, Mar, 2021",
    paidBy: "src/assets/hr/accounts/Frame_Visa.png",
    status: "Pending",
    amount: "$800",
  },
  {
    id: 5,
    item: "Items",
    orderBy: "Ava Alexander",
    from: "Flipkart India",
    date: "07, Mar, 2021",
    paidBy: "src/assets/hr/accounts/Frame_Paypal.png",
    status: "Approved",
    amount: "$355",
  },
];

const getStatusBadge = (status) => {
  switch (status) {
    case "Approved": return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Pending":  return "bg-amber-50 text-amber-700 border-amber-200";
    case "Rejected": return "bg-rose-50 text-rose-700 border-rose-200";
    default:         return "bg-slate-100 text-slate-600 border-slate-200";
  }
};

const AccountExpenses = () => {
  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
      <div role="status" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Example data only. Expenses are not connected to accounting records.</div>
      {/* Page Header */}
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          Accounts · Expenses
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Account Expenses</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Track all expense payments and their approval status.
        </p>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {["Items", "Order By", "From", "Date", "Paid By", "Status", "Amount"].map((h) => (
                  <th
                    key={h}
                    className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ExpensesList.map((data) => (
                <tr key={data.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-5 font-semibold text-slate-800">{data.item}</td>
                  <td className="py-3 px-5 text-slate-600">{data.orderBy}</td>
                  <td className="py-3 px-5 text-slate-600">{data.from}</td>
                  <td className="py-3 px-5 text-slate-500 font-medium">{data.date}</td>
                  <td className="py-3 px-5">
                    <img src={data.paidBy} alt="payment method" className="h-6 w-auto object-contain" />
                  </td>
                  <td className="py-3 px-5">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${getStatusBadge(data.status)}`}
                    >
                      {data.status}
                    </span>
                  </td>
                  <td className="py-3 px-5 font-bold text-slate-800">{data.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AccountExpenses;