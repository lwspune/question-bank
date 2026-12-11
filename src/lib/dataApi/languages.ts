/**
 * The languages the data API sends besides English (Phase 6a, migration
 * 0347): the bank's translations of English questions (0118, 0171, 0328,
 * 0339, 0343). A partner receives the ones ticked for it on the superadmin
 * page; English is always included and never listed.
 */
export const DATA_LANGUAGES = [
  { code: "hi", name: "Hindi" },
  { code: "mr", name: "Marathi" },
  { code: "te", name: "Telugu" },
  { code: "bn", name: "Bengali" },
  { code: "ml", name: "Malayalam" },
] as const;

export type DataLanguage = (typeof DATA_LANGUAGES)[number]["code"];
/** A snapshot file's language: "en" is the English file. */
export type SnapshotLang = "en" | DataLanguage;

const CODES: readonly string[] = DATA_LANGUAGES.map((l) => l.code);

export function isDataLanguage(code: unknown): code is DataLanguage {
  return typeof code === "string" && CODES.includes(code);
}

export function languageName(code: DataLanguage): string {
  return DATA_LANGUAGES.find((l) => l.code === code)?.name ?? code;
}

/** Codes in the list's own order, each once, unknown ones dropped. */
export function orderLanguages(codes: readonly unknown[]): DataLanguage[] {
  return DATA_LANGUAGES.map((l) => l.code).filter((c) => codes.includes(c));
}

/** GET /v1/exams/{exam}/snapshot?lang=: none or "en" is the English file. */
export function parseSnapshotLang(raw: string | null): { ok: true; lang: SnapshotLang } | { ok: false } {
  if (raw === null || raw === "en") return { ok: true, lang: "en" };
  return isDataLanguage(raw) ? { ok: true, lang: raw } : { ok: false };
}
