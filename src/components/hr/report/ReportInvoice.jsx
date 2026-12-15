import React from "react";

const ReportInvoiceList = [
  {
    Invoice_Number: "#LA-0389",
    Client: "Lucid Pvt.",
    Date: "27 July, 2021",
    Type: "src/assets/hr/reports/Frame_Paypal.png",
    Status: "Approved",
    Amount: "$205",
  },
  {
    Invoice_Number: "#LA-0312",
    Client: "AUR Tech LLC.",
    Date: "13 July, 2021",
    Type: "src/assets/hr/reports/Frame_Paypal.png",
    Status: "Pending",
    Amount: "$205",
  },
  {
    Invoice_Number: "#LA-0222",
    Client: "Core Infoweb Pvt.",
    Date: "12 July, 2021",
    Type: "src/assets/hr/reports/Frame_masterCard.png",
    Status: "Approved",
    Amount: "$4,205",
  },
  {
    Invoice_Number: "#LA-0220",
    Client: "BT Technology",
    Date: "25 Jun, 2021",
    Type: "src/assets/hr/reports/Frame_masterCard.png",
    Status: "Pending",
    Amount: "$800",
  },
  {
    Invoice_Number: "#LA-0220",
    Client: "BT Technology",
    Date: "25 Jun, 2021",
    Type: "src/assets/hr/reports/Frame_Paypal.png",
    Status: "Approved",
    Amount: "$335",
  },
  {
    Invoice_Number: "#LA-0218",
    Client: "vPro Infoweb LLC.",
    Date: "07 Mar, 2021",
    Type: "src/assets/hr/reports/Frame_Paypal.png",
    Status: "Approved",
    Amount: "$355",
  },
  {
    Invoice_Number: "#LA-0218",
    Client: "vPro Infoweb LLC.",
    Date: "07 Mar, 2021",
    Type: "src/assets/hr/reports/Frame_Visa.png",
    Status: "Approved",
    Amount: "$335",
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

const ReportInvoice = () => {
  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">
      <div role="status" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Example data only. Client invoice reporting is not connected to accounting records.</div>
      {/* ─── Page Header ─── */}
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          Reports · Invoices
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Invoice Report</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Review all generated invoices and their status.
        </p>
      </div>

      {/* ─── Data Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {[
                  "Invoice Number",
                  "Client",
                  "Date",
                  "Type",
                  "Status",
                  "Amount",
                ].map((h) => (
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
              {ReportInvoiceList.map((item, index) => (
                <tr
                  key={`${item.Invoice_Number}-${index}`}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-3 px-5 font-mono font-bold text-slate-800">
                    {item.Invoice_Number}
                  </td>
                  <td className="py-3 px-5 font-semibold text-slate-700">{item.Client}</td>
                  <td className="py-3 px-5 text-slate-500 font-medium">{item.Date}</td>
                  <td className="py-3 px-5">
                    <img
                      src={item.Type}
                      alt="payment method"
                      className="h-6 w-auto object-contain"
                    />
                  </td>
                  <td className="py-3 px-5">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${getStatusBadge(
                        item.Status
                      )}`}
                    >
                      {item.Status}
                    </span>
                  </td>
                  <td className="py-3 px-5 font-bold text-slate-800">{item.Amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportInvoice;