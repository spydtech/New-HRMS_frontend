import React from "react";

const PaymentsList = [
  {
    id: 1,
    code: "LA 021B",
    clientName: "Lucid",
    projectName: "Alpino-Bootstrap 4",
    date: "07, Mar, 2021",
    type: "src/assets/hr/accounts/Frame_Paypal.png",
    amount: "$4,205",
  },
  {
    id: 2,
    code: "LA 021B",
    clientName: "Lucid",
    projectName: "Nexa Wordpress",
    date: "25, Jun, 2021",
    type: "src/assets/hr/accounts/Frame_masterCard.png",
    amount: "$4,205",
  },
  {
    id: 3,
    code: "LA 021B",
    clientName: "Lucid",
    projectName: "Lucid HR Management",
    date: "12, Jul, 2021",
    type: "src/assets/hr/accounts/Frame_Paypal.png",
    amount: "$4,205",
  },
  {
    id: 4,
    code: "LA 021B",
    clientName: "Lucid",
    projectName: "Alpino-Bootstrap 4",
    date: "13, Jul, 2021",
    type: "src/assets/hr/accounts/Frame_Paypal.png",
    amount: "$4,205",
  },
  {
    id: 5,
    code: "LA 021B",
    clientName: "Lucid",
    projectName: "Alpino-Bootstrap 4",
    date: "07, Mar, 2021",
    type: "src/assets/hr/accounts/Frame_Visa.png",
    amount: "$4,205",
  },
];

const AccountPayments = () => {
  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
      <div role="status" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Example data only. Client payments are not connected to accounting records.</div>
      {/* Page Header */}
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          Accounts · Payments
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Account Payments</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Review all client payments and their payment methods.
        </p>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {["ID", "Client Name", "Project Name", "Date", "Type", "Amount"].map((h) => (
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
              {PaymentsList.map((data) => (
                <tr key={data.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-5 font-mono font-bold text-slate-800">{data.code}</td>
                  <td className="py-3 px-5 font-semibold text-slate-700">{data.clientName}</td>
                  <td className="py-3 px-5 text-slate-600">{data.projectName}</td>
                  <td className="py-3 px-5 text-slate-500 font-medium">{data.date}</td>
                  <td className="py-3 px-5">
                    <img src={data.type} alt="payment method" className="h-6 w-auto object-contain" />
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

export default AccountPayments;