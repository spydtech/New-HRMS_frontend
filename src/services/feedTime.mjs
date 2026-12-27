export function feedDate(value) {
  if (!value) return null;
  const text = String(value);
  // Older API responses omitted the offset for the database's India time zone.
  const legacy = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?$/.test(text);
  const date = new Date(legacy ? `${text}+05:30` : text);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function feedTimeAgo(value, now = Date.now()) {
  const date = feedDate(value);
  if (!date) return "";
  const seconds = Math.max(0, Math.floor((now - date.getTime()) / 1000));
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}

export function feedTimeTitle(value) {
  const date = feedDate(value);
  return date ? date.toLocaleString() : "";
}
