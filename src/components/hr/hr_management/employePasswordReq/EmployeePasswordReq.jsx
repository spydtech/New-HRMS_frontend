import React, { useState } from "react";
import { useTheme } from "../../../../context/ThemeContext";

// Sample data
const Tabledata = [
  {
    id: 1,
    "S.no": 1,
    "Employee Name": "John Doe",
    "Employee ID": "235434",
    "Employee E-mail": "johndoe@example.com",
    Action: "Pending",
  },
  {
    id: 2,
    "S.no": 2,
    "Employee Name": "Jane Smith",
    "Employee ID": "235435",
    "Employee E-mail": "janesmith@example.com",
    Action: "Approved",
  },
  {
    id: 3,
    "S.no": 3,
    "Employee Name": "Alice Johnson",
    "Employee ID": "235436",
    "Employee E-mail": "alicejohnson@example.com",
    Action: "Pending",
  },
  {
    id: 4,
    "S.no": 4,
    "Employee Name": "Bob Brown",
    "Employee ID": "235437",
    "Employee E-mail": "bobbrown@example.com",
    Action: "Approved",
  },
  {
    id: 5,
    "S.no": 5,
    "Employee Name": "Charlie Davis",
    "Employee ID": "235438",
    "Employee E-mail": "charliedavis@example.com",
    Action: "Rejected",
  },
];

// Semantic badge colors — NOT theme-dependent
const getStatusBadge = (action) => {
  switch (action) {
    case "Approved": return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Rejected": return "bg-rose-50 text-rose-700 border-rose-200";
    case "Pending":  return "bg-amber-50 text-amber-700 border-amber-200";
    default:         return "bg-slate-100 text-slate-600 border-slate-200";
  }
};

const EmployeePasswordReq = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const [selectedOptions, setSelectedOptions] = useState(
    Tabledata.map((row) => row.Action)
  );

  const handleSelectChange = (index, value) => {
    const newSelections = [...selectedOptions];
    newSelections[index] = value;
    setSelectedOptions(newSelections);
  };

  const avatarUrl = (name) => {
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "User")}`;
  };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1500px] mx-auto">

      {/* ─── Page Header ─── */}
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          HR · Management
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Employee Password Requests</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Review and manage password reset requests from employees.
        </p>
      </div>

      {/* ─── Data Table ─── */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">S.no</th>
                <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Employee Name</th>
                <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Employee ID</th>
                <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Employee E-mail</th>
                <th className="py-4 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {Tabledata.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-5 text-slate-500 font-medium">{row["S.no"]}</td>

                  <td className="py-3 px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={avatarUrl(row["Employee Name"])}
                        alt=""
                        className="w-9 h-9 rounded-full border border-slate-200"
                      />
                      <span className="font-semibold text-slate-800">{row["Employee Name"]}</span>
                    </div>
                  </td>

                  <td className="py-3 px-5 text-slate-600 font-mono">{row["Employee ID"]}</td>
                  <td className="py-3 px-5 text-slate-600">{row["Employee E-mail"]}</td>

                  <td className="py-3 px-5 text-right">
                    <select
                      value={selectedOptions[index]}
                      onChange={(e) => handleSelectChange(index, e.target.value)}
                      className={`inline-flex items-center px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-wider border outline-none cursor-pointer focus:ring-2 focus:ring-primary-ring transition-all ${getStatusBadge(selectedOptions[index])}`}
                    >
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default EmployeePasswordReq;