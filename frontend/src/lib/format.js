export function firstRecord(payload) {
  if (Array.isArray(payload)) return payload[0] || null;
  if (Array.isArray(payload?.results)) return payload.results[0] || null;
  return payload || null;
}

export function formatDate(value) {
  if (!value) return "Tanggal belum dicantumkan";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function displayCategory(value) {
  if (!value) return "Informasi";
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}
