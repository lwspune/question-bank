/**
 * Input rules for the superadmin data-partners page (Phase 5). They mirror
 * migration 0344's CHECKs on data_partners and data_partner_grants, so a bad
 * value gets a plain message here rather than a database error. Pure, and
 * safe for the browser: the forms use the same rules.
 */
import { MIN_PASSWORD_LENGTH, isValidPassword } from "@/lib/auth/credentials";
import { isDataLanguage, orderLanguages, type DataLanguage } from "./languages";

/** data_partners.status. "suspended" is shown as Paused: the API refuses calls, the data stays. */
export const PARTNER_STATUSES = ["active", "suspended", "ended"] as const;
export type PartnerStatus = (typeof PARTNER_STATUSES)[number];

const STATUS_LABELS: Record<PartnerStatus, string> = { active: "Active", suspended: "Paused", ended: "Ended" };

export function partnerStatusLabel(status: string): string {
  return STATUS_LABELS[status as PartnerStatus] ?? status;
}

export const LOGIN_ROLES = ["owner", "member"] as const;
export type LoginRole = (typeof LOGIN_ROLES)[number];

/** The database's own pattern for contact_email. */
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const NAME_MAX = 120;
const NOTES_MAX = 2000;

type Fail = { ok: false; message: string };

/** A real calendar day written YYYY-MM-DD. */
export function isIsoDay(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

const text = (v: unknown): string | null => (typeof v === "string" ? v.trim() : null);

export type PartnerInput = { name: unknown; contactEmail: unknown; licenceEndsOn: unknown; notes: unknown };
export type PartnerValues = { name: string; contact_email: string; licence_ends_on: string | null; notes: string | null };

export function validatePartnerInput(raw: PartnerInput): { ok: true; value: PartnerValues } | Fail {
  const name = text(raw.name);
  const email = text(raw.contactEmail);
  const licence = text(raw.licenceEndsOn ?? "");
  const notes = text(raw.notes ?? "");
  if (name === null || email === null || licence === null || notes === null) return { ok: false, message: "Fill in the form again." };
  if (name.length < 1 || name.length > NAME_MAX) return { ok: false, message: `Give the company a name of 1 to ${NAME_MAX} characters.` };
  if (!EMAIL_RE.test(email)) return { ok: false, message: "Give a contact email like name@company.com." };
  if (licence && !isIsoDay(licence)) return { ok: false, message: "Give the licence end as a date, or leave it empty." };
  if (notes.length > NOTES_MAX) return { ok: false, message: `Keep the notes under ${NOTES_MAX} characters.` };
  return {
    ok: true,
    value: { name, contact_email: email.toLowerCase(), licence_ends_on: licence || null, notes: notes || null },
  };
}

export function validatePartnerStatus(raw: unknown): { ok: true; status: PartnerStatus } | Fail {
  return PARTNER_STATUSES.includes(raw as PartnerStatus)
    ? { ok: true, status: raw as PartnerStatus }
    : { ok: false, message: "Pick Active, Paused or Ended." };
}

export type LoginValues = { email: string; password: string; role: LoginRole };

export function validateLoginInput(raw: { email: unknown; password: unknown; role: unknown }): { ok: true; value: LoginValues } | Fail {
  const email = text(raw.email);
  if (email === null || !EMAIL_RE.test(email)) return { ok: false, message: "Give an email like name@company.com." };
  if (typeof raw.password !== "string" || !isValidPassword(raw.password)) {
    return { ok: false, message: `Choose a password of at least ${MIN_PASSWORD_LENGTH} characters.` };
  }
  if (!LOGIN_ROLES.includes(raw.role as LoginRole)) return { ok: false, message: "Pick Owner or Member." };
  return { ok: true, value: { email: email.toLowerCase(), password: raw.password, role: raw.role as LoginRole } };
}

export function validateGrantDates(startsOn: unknown, endsOn: unknown): { ok: true; startsOn: string; endsOn: string } | Fail {
  const s = text(startsOn);
  const e = text(endsOn);
  if (!s || !isIsoDay(s)) return { ok: false, message: "Give a start date." };
  if (!e || !isIsoDay(e)) return { ok: false, message: "Give an end date." };
  if (e < s) return { ok: false, message: "The end date must be on or after the start date." };
  return { ok: true, startsOn: s, endsOn: e };
}

/** The languages ticked for a partner: known codes only (English is always sent), each once, in the list's order. */
export function validateLanguages(raw: unknown): { ok: true; languages: DataLanguage[] } | Fail {
  if (!Array.isArray(raw) || !raw.every((c) => isDataLanguage(c))) {
    return { ok: false, message: "Pick languages from the list." };
  }
  return { ok: true, languages: orderLanguages(raw) };
}
