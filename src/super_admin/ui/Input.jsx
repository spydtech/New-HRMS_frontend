export function Input({ className = "", ...rest }) {
  return <input className={`input ${className}`} {...rest} />;
}

export function Field({ label, children }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </div>
      {children}
    </label>
  );
}