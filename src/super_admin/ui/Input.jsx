export function Input({ className = "", label, id, ...rest }) {
  const inputId = id || (label ? `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : undefined);
  const input = <input id={inputId} aria-label={rest["aria-label"] || label} className={`input ${className}`} {...rest} />;
  return label ? <Field label={label} htmlFor={inputId}>{input}</Field> : input;
}

export function Field({ label, children, htmlFor }) {
  return (
    <label className="block min-w-0" htmlFor={htmlFor}>
      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </div>
      {children}
    </label>
  );
}