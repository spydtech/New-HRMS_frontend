// src/super_admin/ui/Card.jsx
export function Card({ className = "", children }) {
  return (
    <div
      className={`bento-cell ${className}`}
    >
      {children}
    </div>
  );
}