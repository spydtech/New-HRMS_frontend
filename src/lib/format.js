export function money(value, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function dateShort(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric", month: "short", day: "numeric",
  });
}

export function extractError(error, fallback = "Request failed") {
  if (typeof error === "string") return error;
  const detail = error?.response?.data?.detail;
  if (Array.isArray(detail)) return detail.map((e) => e.msg).join(" | ");
  if (typeof detail === "string") return detail;
  return error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;
}