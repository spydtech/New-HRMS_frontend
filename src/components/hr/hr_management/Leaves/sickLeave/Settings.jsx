import React from "react";
import { FiSettings, FiTool } from "react-icons/fi";

function Settings() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-12 flex flex-col items-center justify-center text-center min-h-[400px] animate-in fade-in duration-300">
      <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6 border border-slate-100">
        <FiSettings size={32} className="text-slate-400" />
      </div>
      <h2 className="text-xl font-bold text-slate-800 mb-2">Leave Settings</h2>
      <p className="text-sm text-slate-500 max-w-md">
        Additional configuration options for leave management are coming soon. You can manage specific policy rules in the "Policy Rules" tab.
      </p>
    </div>
  );
}

export default Settings;