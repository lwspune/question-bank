// Copied from Concept Ladder (src/lessons/navigation.ts, afca8bf).
import { type LessonTarget, parseLessonHref } from "@/lib/learn/links";

/**
 * Moving through a deck whose slides may reveal points one at a time. A position is the slide
 * and how many of its points are shown (0 on slides without points). Next shows the next point
 * and only then moves on; Back hides the last point, then returns to the previous slide whole.
 */
export type Position = { index: number; shown: number };

type Navigable = { kind: string; points?: readonly unknown[] };

export const pointsOf = (slide: Navigable): number => (slide.kind === "points" ? (slide.points?.length ?? 0) : 0);

/** A slide entered afresh: a points slide starts with its first point. */
export const startAt = (slides: readonly Navigable[], index: number): Position => ({ index, shown: Math.min(1, pointsOf(slides[index])) });

export function forward(slides: readonly Navigable[], { index, shown }: Position): Position {
  if (shown < pointsOf(slides[index])) return { index, shown: shown + 1 };
  return index + 1 < slides.length ? startAt(slides, index + 1) : { index, shown };
}

export function backward(slides: readonly Navigable[], { index, shown }: Position): Position {
  if (shown > 1) return { index, shown: shown - 1 };
  return index > 0 ? { index: index - 1, shown: pointsOf(slides[index - 1]) } : { index, shown };
}

/**
 * The first slide's main button reads Start until the learner begins: it makes the lesson fill the
 * screen and stays on the slide. Offered on every device: where the browser has no full screen
 * (iPhone), the lesson covers the page instead (fillWith).
 */
export const offersStart = ({ index }: Position, { isFilled, begun }: { isFilled: boolean; begun: boolean }): boolean =>
  index === 0 && !isFilled && !begun;

/**
 * How the lesson fills the screen: the browser's full screen where it works, otherwise by covering
 * the page (iPhone Safari allows full screen only for video; V's chat covers the page the same way).
 */
export const fillWith = (fullscreenEnabled: boolean): "fullscreen" | "cover" => (fullscreenEnabled ? "fullscreen" : "cover");

/** A neighbouring concept, as the frame links to it. */
export type ConceptLink = { href: string; label: string };
export type FooterSlot = { kind: "previous" } | { kind: "next" } | { kind: "none" } | { kind: "concept"; link: ConceptLink };

/**
 * What the footer's two slots hold (2026-12-24, owner: "don't lose the height"). Filled (full
 * screen on the Learn tab, or the lesson in V), the concept links take the slots the buttons leave
 * idle, so they need no row of their own: the previous concept where Previous would be greyed out
 * (the first slide), the next concept where Next would be missing (the last slide). On the page
 * the buttons stay as they were; the concept links sit under the stage there.
 */
export function footerSlots({
  canGoBack,
  canGoOn,
  filled,
  edges,
}: {
  canGoBack: boolean;
  canGoOn: boolean;
  filled: boolean;
  edges: { before?: ConceptLink | null; after?: ConceptLink | null };
}): { left: FooterSlot; right: FooterSlot } {
  const left: FooterSlot = !canGoBack && filled && edges.before ? { kind: "concept", link: edges.before } : { kind: "previous" };
  const right: FooterSlot = canGoOn ? { kind: "next" } : filled && edges.after ? { kind: "concept", link: edges.after } : { kind: "none" };
  return { left, right };
}

/** The frame header's second line: the concept's place in its course chapter, then the slide. */
export const placeLine = (place: { index: number; total: number } | null, slideIndex: number, slides: number): string =>
  `${place ? `Concept ${place.index} of ${place.total} · ` : ""}${slideIndex + 1}/${slides}`;

/**
 * Whether a tapped link loads its lesson in place (2026-12-24): only while the lesson fills the
 * screen on its page, where a page change would drop the browser's full screen, only for a
 * lesson on this site, and never when Ctrl, Cmd or Shift asks for a new tab or window. The whole
 * address is kept, so a refresher's `?from=` still reaches the lesson.
 */
export function inPlaceLesson(
  href: string | null,
  { filled, modified }: { filled: boolean; modified: boolean },
): (LessonTarget & { href: string }) | null {
  if (!href || !filled || modified || !href.startsWith("/") || href.startsWith("//")) return null;
  const target = parseLessonHref(href);
  return target ? { ...target, href } : null;
}
