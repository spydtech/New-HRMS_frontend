import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);

  const push = useCallback((kind, message) => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev, { id, kind, message }]);
    setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== id)), 4500);
  }, []);

  const value = useMemo(
    () => ({
      push,
      success: (m) => push("success", m),
      error: (m) => push("error", m),
      info: (m) => push("info", m),
    }),
    [push]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex w-80 flex-col gap-2">
        {items.map((t) => (
          <div
            key={t.id}
            className={`flex items-start gap-2 rounded-xl border bg-white p-3 shadow-lg ${
              t.kind === "success" ? "border-green-200" : t.kind === "error" ? "border-red-200" : "border-blue-200"
            }`}
          >
            {t.kind === "success" && <CheckCircle2 size={18} className="text-green-600" />}
            {t.kind === "error" && <XCircle size={18} className="text-red-600" />}
            {t.kind === "info" && <Info size={18} className="text-blue-600" />}
            <div className="flex-1 text-sm">{t.message}</div>
            <button onClick={() => setItems((prev) => prev.filter((x) => x.id !== t.id))} className="text-gray-400 hover:text-gray-600">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}