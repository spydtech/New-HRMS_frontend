// src/super_admin/ui/Card.jsx
export function Card({ className = "", children }) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}