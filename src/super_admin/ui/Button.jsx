const styles = {
  primary:
    "bg-brand text-white hover:bg-brand-hover disabled:opacity-60 shadow-sm",
  ghost:
    "border border-gray-200 text-ink hover:bg-gray-50 disabled:opacity-60",
  danger:
    "bg-red-600 text-white hover:bg-red-700 disabled:opacity-60 shadow-sm",
  subtle:
    "bg-gray-100 text-ink hover:bg-gray-200 disabled:opacity-60",
};

export function Button({ variant = "primary", className = "", children, loading = false, disabled, ...rest }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${styles[variant]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {children}
    </button>
  );
}