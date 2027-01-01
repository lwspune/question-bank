/**
 * Where V may appear, per route. Pure, so the rule is tested rather than
 * rediscovered: V is a fixed bottom-right element mounted in the root layout,
 * and every other fixed bottom element on the site is a collision candidate.
 */

// The timed runner is /mock/<slug>/attempt/<id>; the result page is
// /mock/attempt/<id>/result and keeps V.
const MOCK_RUNNER = /^\/mock\/[^/]+\/attempt\/[^/]+\/?$/;
const DRILL = /^\/drill(\/|$)/;
// The sign-up step: V covered the exam chips on a phone, and a two-question
// form is no place for a second voice (2026-10-05).
const WELCOME = /^\/welcome\/?$/;
// A /play game (2026-11-18): V covered Number Rain's delete key and sat over
// the other games' controls. The /play hub keeps V.
const PLAY_GAME = /^\/play\/[^/]+\/?$/;

// Study with V (2026-12-31): a full-screen lesson with its own ask box, so V's window stays and its button goes (2027-01-01).
const STUDY = /^\/study\/?$/;

// V+ (0402): a full-screen tutor of its own, so V, the circles and the cart stay away.
const PLUS = /^\/plus(\/|$)/;

// The paper editor: staff build the paper there, and its cards hide the + too.
const PAPER_EDITOR = /^\/dashboard\/papers\/[^/]+\/?$/;

/**
 * Where the site-wide cart pill (components/cart/SiteCartPill, 2026-12-04)
 * may show: everywhere but the focus surfaces V also leaves, the paper editor,
 * and /browse, which mounts its own pill with the page's download settings.
 */
export function siteCartPillShown(pathname: string): boolean {
  if (pathname === "/browse") return false;
  return !(MOCK_RUNNER.test(pathname) || DRILL.test(pathname) || WELCOME.test(pathname) || PLAY_GAME.test(pathname) || PAPER_EDITOR.test(pathname) || STUDY.test(pathname) || PLUS.test(pathname));
}

export type CartState = { hydrated: boolean; count: number };

export type VPlacement = {
  /** Focus surfaces: a timed exam, /drill whose bottom bar V would cover, the
   *  /welcome sign-up step, and a /play game. */
  hidden: boolean;
  /** A cart pill owns the same corner; V sits above it while it shows. */
  aboveCart: boolean;
  /** /study: V opens from the lesson's own ask box, so no round button (nor the circles') sits over it. */
  noButton?: true;
};

export function vPlacement(pathname: string, cart: CartState): VPlacement {
  const hidden = MOCK_RUNNER.test(pathname) || DRILL.test(pathname) || WELCOME.test(pathname) || PLAY_GAME.test(pathname) || PLUS.test(pathname);
  // Mirrors CartPill's own render condition (`!cart.hydrated || count === 0`
  // renders nothing): /browse's own pill, or the site-wide one elsewhere.
  const pillHere = pathname === "/browse" || siteCartPillShown(pathname);
  const aboveCart = pillHere && cart.hydrated && cart.count > 0;
  return STUDY.test(pathname) ? { hidden, aboveCart, noButton: true } : { hidden, aboveCart };
}
