/** Dates and sizes on the portal, in India time. */
const DATE_TIME = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
const DATE = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium" });

export function formatIstDateTime(iso: string): string {
  return `${DATE_TIME.format(new Date(iso))} IST`;
}

/** A YYYY-MM-DD date as written, e.g. 30 Nov 2027. */
export function formatDay(day: string): string {
  return DATE.format(new Date(`${day}T12:00:00+05:30`));
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
