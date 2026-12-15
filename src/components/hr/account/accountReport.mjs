export function reportCsv(columns, rows) {
  const cell = (value) => {
    let text = String(value ?? "");
    if (/^[\s]*[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  };
  const headers = columns.map(([, label]) => cell(label)).join(",");
  const lines = rows.map((row) => columns.map(([key]) => cell(row[key])).join(","));
  return "\uFEFF" + [headers, ...lines].join("\r\n");
}
