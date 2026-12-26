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
 *
 * SWITCHES: the box's preview rides the box's own switch (the box only exists
 * when chat_settings.ask_how_card is on). The five that followed (2026-12-26)
 * set previewSwitch, so they also wait for chat_settings.feature_previews
 * (0383): the claim route answers { off: true } until it is on.
 */

export const FEATURE_IDS = ["ask_box", "hint", "step_by_step", "fix_mistakes", "photo_question", "learn"] as const;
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
  /** Where a student finds it, one line for the /features page. */
  where: string;
  /** A page that opens the feature, when it has one of its own. */
  href?: string;
  /** Also waits for chat_settings.feature_previews (0383). False: the feature's own switch is enough. */
  previewSwitch: boolean;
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
    where: "On a question card, after a wrong first pick, when you are signed in.",
    href: "/browse",
    previewSwitch: false,
    addedOn: "2026-12-26",
  },
  {
    id: "hint",
    name: "Hint",
    title: "Stuck? Take a hint first",
    text: "A hint gives you a nudge, not the answer. Try the question again before you open the solution.",
    button: "Got it",
    where: "On question cards, first in the row of buttons, for questions that have one.",
    href: "/browse",
    previewSwitch: true,
    addedOn: "2026-12-26",
  },
  {
    id: "step_by_step",
    name: "Step by step",
    title: "Work it out one step at a time",
    text: "Each step waits behind a quick check. Get it right and the next step opens.",
    button: "Got it",
    where: "In the solution of NDA, MHT-CET, CBSE Class 12 and Maharashtra HSC Class 12 science and maths questions.",
    previewSwitch: true,
    addedOn: "2026-12-26",
  },
  {
    id: "fix_mistakes",
    name: "Fix your mistakes",
    title: "Fix the questions you got wrong",
    text: "Your wrong answers come back one at a time, then new questions from the same topics.",
    button: "Got it",
    where: "On a chapter page once you have a mistake there, and from your account menu.",
    href: "/drill",
    previewSwitch: true,
    addedOn: "2026-12-26",
  },
  {
    id: "photo_question",
    name: "Photo question",
    title: "Snap a question, ask V",
    text: "Tap the camera and take a photo of a printed question. V looks it up and explains it with you.",
    button: "Got it",
    where: "In V's chat, the camera button beside the message box, when you are signed in.",
    previewSwitch: true,
    addedOn: "2026-12-26",
  },
  {
    id: "learn",
    name: "Learn",
    title: "Learn it in short lessons",
    text: "A few slides, then questions. Get them right and the topic is marked Mastered.",
    button: "Got it",
    where: "The Learn button at the top of every page.",
    href: "/learn",
    previewSwitch: true,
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

/** How long /features marks an entry New. */
export const NEW_FOR_DAYS = 30;

/** The calendar day in India (UTC+5:30, no daylight saving) as YYYY-MM-DD. */
function istDate(now: Date): string {
  return new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10);
}

/** New on /features for NEW_FOR_DAYS days, counting the day it was added as day 0. */
export function isNewFeature(addedOn: string, now: Date): boolean {
  const days = (Date.parse(istDate(now)) - Date.parse(addedOn)) / 86_400_000;
  return days >= 0 && days < NEW_FOR_DAYS;
}

/** The /features order: newest first; the catalog order within a day (a stable sort). */
export function featuresNewestFirst(): FeatureEntry[] {
  return [...FEATURES].sort((a, b) => (a.addedOn === b.addedOn ? 0 : a.addedOn < b.addedOn ? 1 : -1));
}

/** V's line for /features (lib/chat/facts NAV_FACTS), built from this list so a new entry reaches V by itself. */
export function featuresVLine(): string {
  const names = featuresNewestFirst().map((f) => f.name);
  return (
    `/features: every feature with a short moving preview of how to use it (${names.join(", ")}), free to read. ` +
    "Some signed-in students also see a feature's preview once, the first time they meet it; once closed it does not come back, and all of them stay on /features."
  );
}
