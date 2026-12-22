/**
 * The phone navigation: five labelled tabs, identical for every visitor.
 *
 * WHY IT EXISTS. Below `sm` (640px — every phone in portrait) the primary nav
 * hides its labels, so a phone got a row of bare icons: Bank as a compass,
 * three near-identical book glyphs for Guides/Board/Books, and the brand mark
 * using the SAME `BookOpen` icon as the Guides tab. Worse, the row grew with
 * permissions — a superadmin who is also org staff reached ten tap targets in
 * 360px. PrimaryNav's own comment had predicted that as the width to watch.
 *
 * WHY IT IS ROLE-INDEPENDENT. Papers (org staff) and Books (superadmin) are
 * deliberately absent and live in the account menu below `sm` instead. That is
 * what makes the bar a FIXED five: the crush above was caused by a nav whose
 * shape moved with permissions, and a bar that cannot change shape cannot
 * reproduce it. It also serves the actual split — those two surfaces are
 * desktop work for ten staff, against three hundred students whose dominant
 * activity is sitting mocks.
 *
 * SLOT TWO IS HOMEWORK (2026-11-04, owner): every exam's homework page, which
 * lists its plans (five past questions a day, the most repeated first) and each
 * chapter's Top 10 PYQs, or says they are coming. It replaced Learn, which had
 * the slot from 2026-10-28: 36 of 233 active Class 12 students opened Learn in
 * its first week and one answered a lesson question, while homework, with no
 * tab at all, had about as many students open a day as Learn had open a lesson.
 * Guides is in the account menu; Learn has had its own header button since
 * 2026-12-22 (in the Visuals gallery's place, which moved to the account menu).
 *
 * THE ONE SWAP (2026-10-07): the fifth slot is Board for most viewers and Fix
 * for graduate students, who never use Board (lib/nav/fifthTab). That changes
 * one tab's label and link, never the count or the order, and a test pins it.
 *
 * WHY FIVE. Both the iOS tab bar and Material's bottom navigation cap at five
 * destinations. At 360px that is 72px per tab, and the longest label ("Guides")
 * sets to roughly 45px, so nothing truncates.
 *
 * The ids are `ActiveTab`'s, not a second vocabulary, so `getActiveTab` can be
 * compared directly — and the hrefs come from the same `resolveExamNav` the
 * desktop nav uses, so the two can never disagree about where a tab goes.
 */
import type { ActiveTab } from "@/lib/exam/examContext";
import type { ExamNav } from "@/lib/exam/examNav";
import { FIX_TAB_HREF, type FifthTab } from "@/lib/nav/fifthTab";
import { MOST_ASKED } from "@/lib/homework/links";

/** The subset of primary-nav tabs that appears on a phone. */
export type MobileTabId = Extract<
  ActiveTab,
  "bank" | "homework" | "notes" | "mock" | "board" | "fix"
>;

export type MobileTab = {
  id: MobileTabId;
  label: string;
  href: string;
};

/** Render order, left to right, with the fifth slot at its default (Board). */
export const MOBILE_TAB_IDS: readonly MobileTabId[] = [
  "bank",
  "homework",
  "notes",
  "mock",
  "board",
] as const;

/** iOS and Material both stop here; past it, touch targets go under ~44px. */
export const MAX_MOBILE_TABS = 5;

/**
 * The five tabs for a visitor's chosen exam (or for no choice at all).
 *
 * `fifth` is the only thing a viewer can change, and it changes one slot —
 * see the swap note above.
 */
export function resolveMobileTabs(nav: ExamNav, fifth: FifthTab = "board"): MobileTab[] {
  return [
    { id: "bank", label: "PYQs", href: nav.bankHref },
    // Homework for every visitor (owner, 2026-11-04), in Learn's slot: see the note above.
    // Guides (2026-10-28) is in the account menu; anonymous phone readers reach it from the
    // Footer, like Blog. Learn is the header's button since 2026-12-22.
    // Named "Most Asked" since 2026-11-24 (owner): see MOST_ASKED in lib/homework/links.
    { id: "homework", label: MOST_ASKED, href: nav.homeworkHref },
    { id: "notes", label: "Notes", href: nav.notesHref },
    { id: "mock", label: "Mocks", href: nav.mockHref },
    fifth === "fix"
      ? { id: "fix", label: "Fix", href: FIX_TAB_HREF }
      : { id: "board", label: "Board", href: nav.boardHref },
  ];
}

/**
 * Whether a tab owns the current route.
 *
 * `active` comes from `getActiveTab`, which returns null for routes outside the
 * primary surfaces and `"papers"` / `"books"` for the two this bar doesn't
 * carry. All three cases correctly light nothing.
 */
export function isMobileTabActive(
  tab: MobileTabId,
  active: ActiveTab | null
): boolean {
  return active === tab;
}
