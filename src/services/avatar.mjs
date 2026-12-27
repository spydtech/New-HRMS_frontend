export function avatarUrl(name = "?", color = "#0098F1") {
  const text = String(name || "?").trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0] || "").join("").toUpperCase() || "?";
  const safeText = text.replace(/[<>&"']/g, "");
  const safeColor = /^#[0-9a-f]{3,8}$/i.test(color) ? color : "#0098F1";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="32" fill="#f1f5f9"/><text x="32" y="33" text-anchor="middle" dominant-baseline="middle" fill="${safeColor}" font-family="Arial,sans-serif" font-size="23" font-weight="700">${safeText}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
