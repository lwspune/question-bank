/**
 * The feature list (owner, 2026-12-26): every feature that has a preview, in one
 * place. The popup a student sees the first time they meet a feature reads its
 * entry here, and so will the /features page (once it has about six entries),
 * so the two can never describe a feature differently.
 *
 * ADDING A FEATURE is part of shipping it (.claude/NOTES.md): an entry here, a
 * clip in components/featurePreview/clips, and the place that shows it calling
 * useFeaturePreview. No migration: the database checks the id's SHAPE
 * (FEATURE_ID_RE, mirrored by migration 0382's CHECK), and this list is what
 * the claim route accepts. Pure. Spec: tests/feature-preview-rules.test.ts.
 */

export const FEATURE_IDS = ["ask_box"] as const;
export type FeatureId = (typeof FEATURE_IDS)[number];

export type FeatureEntry = {
  id: FeatureId;
  /** What the feature is called, for the /features page. */
  name: string;
  /** The popup's heading. */
  title: string;
  /** One or two short sentences: what to do and what happens. */
  text: string;
  /** The popup's one button. */
  button: string;
  /** YYYY-MM-DD: the /features page marks entries under 30 days old as New. */
  addedOn: string;
};

export const FEATURES: readonly FeatureEntry[] = [
  {
    id: "ask_box",
    name: "How did you get it?",
    title: "Tell V how you got it",
    text: "Tap a reason, or type your working. V shows you where it slipped.",
    button: "Got it",
    addedOn: "2026-12-26",
  },
];

/** The id shape the database accepts (migration 0382's CHECK): lowercase letters and underscores, 2 to 40. */
export const FEATURE_ID_RE = /^[a-z][a-z_]{1,39}$/;

const IDS: ReadonlySet<string> = new Set(FEATURE_IDS);

export function isFeatureId(v: unknown): v is FeatureId {
  return typeof v === "string" && IDS.has(v);
}

export function featureEntry(id: FeatureId): FeatureEntry {
  return FEATURES.find((f) => f.id === id)!;
}
