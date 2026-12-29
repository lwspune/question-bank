/** Homework's words and date fields, shared by the teacher's and the student's pages. Pure. */

const IST = "Asia/Kolkata";

/** "Sat 2 Jan, 9:00 pm", in IST wherever the server runs. */
export function dueDateText(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: IST,
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date(iso));
  const p = (t: Intl.DateTimeFormatPartTypes) => parts.find((x) => x.type === t)?.value ?? "";
  return `${p("weekday")} ${p("day")} ${p("month")}, ${p("hour")}:${p("minute")} ${p("dayPeriod").toLowerCase()}`;
}

/** What a set of questions means for the student: which come back with marks. */
export function mixText({ marked, written }: { marked: number; written: number }): string {
  const n = marked + written;
  const q = (k: number) => (k === 1 ? "question" : "questions");
  if (written === 0) return n === 1 ? "1 question, marked at once" : `${n} questions, all marked at once`;
  if (marked === 0) return `${n} written ${q(n)}, not marked`;
  return `${n} questions: ${marked} marked at once, ${written} written (not marked)`;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** An instant as a datetime-local value, in the browser's own clock. */
export function toLocalInput(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** 9 pm two days from now. */
export function defaultDueLocal(now: Date = new Date()): string {
  const d = new Date(now);
  d.setDate(d.getDate() + 2);
  d.setHours(21, 0, 0, 0);
  return toLocalInput(d.toISOString());
}
