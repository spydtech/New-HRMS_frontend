export function campaignDate(value) {
  return new Date(/(?:Z|[+-]\d{2}:\d{2})$/i.test(value) ? value : `${value}Z`);
}

export function campaignUtc(value) {
  return value ? new Date(value).toISOString() : null;
}

export function campaignLocal(value) {
  if (!value) return "";
  const date = campaignDate(value);
  const part = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${part(date.getMonth() + 1)}-${part(date.getDate())}T${part(date.getHours())}:${part(date.getMinutes())}:${part(date.getSeconds())}`;
}

export function campaignStatus(offer, now = Date.now()) {
  if (!offer.is_active) return "Paused";
  if (offer.ends_at && campaignDate(offer.ends_at).getTime() <= now) return "Expired";
  if (offer.starts_at && campaignDate(offer.starts_at).getTime() > now) return "Scheduled";
  return "Live";
}
