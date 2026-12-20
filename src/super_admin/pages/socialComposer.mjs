export function suggestedImageAlt({ title = "", content = "", filename = "" } = {}) {
  const fromTitle = title.trim();
  if (fromTitle) return fromTitle.slice(0, 300);
  const fromContent = content.trim().split(/\n/)[0].trim();
  if (fromContent) return fromContent.slice(0, 300);
  const fromFilename = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  return fromFilename ? fromFilename.slice(0, 300) : "RubicHR promotional image";
}
