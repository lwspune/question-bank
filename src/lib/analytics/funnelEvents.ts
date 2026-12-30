/**
 * Pure core for the ANON funnel telemetry sent to Vercel Web Analytics.
 *
 * THE AXIS, and why there are two instruments rather than one:
 *
 *   `user_activity` (migration 0052) records LEARNING, by a known student.
 *   This module records FUNNEL, by nobody in particular.
 *
 * They never overlap, so nothing is double-counted. `recordPractice` no-ops for
 * anonymous viewers on purpose — an anonymous visitor leaves no row anywhere,
 * which is the privacy posture as well as the cheap one. The cost of that choice
 * is that the three moments where a stranger is ASKED for something (sign in,
 * request a teacher account, hand over a mobile) only ever recorded the people
 * who said yes. Every conversion number the product has is a numerator with no
 * denominator. The first six events are that denominator (the /notes "test
 * yourself" pair, added 2026-09-28, measures the notes → mock hop), and all are aggregate
 * counts that identify nobody.
 *
 * WHAT IS DELIBERATELY NOT HERE: anything a pageview already answers (a
 * /questions -> /browse hop, a /blog read — Vercel counts routes and referrers
 * for free), and anything signed-in and learning-shaped (user_activity owns it;
 * a second copy is free to drift). Every event below is an IN-PAGE interaction
 * with no URL change, which is exactly why pageviews cannot see it.
 *
 * READ EVERY COUNT AS A FLOOR. These are client-side pings: ad blockers, JS-off
 * and bots all suppress them. `quiz_gate_shown` minus `quiz_leads` rows is NOT
 * the abandonment rate — it is a floor on it. See the partial-instrumentation
 * finding that invalidated three earlier PMF conclusions.
 *
 * This module is pure (no env reads, no network, no React) so it is unit
 * testable; the client wrapper lives in trackFunnel.ts.
 */

/**
 * The closed set of funnel events. Adding one means adding an emitter too —
 * `tests/analytics-funnel-emitters.test.ts` asserts BOTH directions, because a
 * declared-but-unemitted name is a label that can never render (the defect
 * `get_pmf_snapshot` shipped with), and an emitted-but-undeclared name is a
 * silent spend that no reader knows to look for.
 *
 * Each `_shown`/`_hit` has a `_click`/`_submitted` partner on purpose: a count
 * of people who converted, without the count of people who were asked, is a
 * number with no scale.
 */
export const FUNNEL_EVENTS = [
  /** An anon viewer spent their free reveals and met the sign-in prompt. */
  "reveal_wall_hit",
  /** …and clicked Sign in from it. */
  "reveal_wall_signin_click",
  /** A signed-in free student used today's free answers (migration 0134). */
  "reveal_daily_limit_hit",
  /** …and tapped the pass link from it. */
  "reveal_daily_limit_pass_click",
  /** A signed-in free student met V's hourly limit and was offered a pass (0226, 2026-11-07): Premium until 2026-12-22, then Practice. */
  "v_hourly_limit_hit",
  /** …and tapped the pass button from it. */
  "v_hourly_limit_pass_click",
  /** A non-staff visitor opened the download dialog and saw the teacher gate. */
  "teacher_gate_shown",
  /** …and clicked the pass button (→ /pricing). Before 2026-09-27: → /request-access. Name kept for continuity. */
  "teacher_gate_cta_click",
  /** An anon quiz taker reached the name+mobile gate. */
  "quiz_gate_shown",
  /** …and submitted it. */
  "quiz_gate_submitted",
  /** A /notes reader scrolled far enough for the slide-up "test yourself" bar (2026-09-28). */
  "notes_test_bar_shown",
  /**
   * …and clicked through. Since 2026-10-01 the bar opens the chapter's own test
   * where one exists (MHT-CET), else the exam's past papers — so a click before
   * and after that date is not the same act.
   */
  "notes_test_bar_click",
  /** A /notes reader clicked the end-of-page "test yourself" card (same 2026-10-01 change). */
  "notes_mock_card_click",
  /** V's launcher was opened (fires once per page session). */
  "chat_launcher_click",
  /**
   * A visitor signed in with the Google button inside the download box
   * (2026-10-04), so they can buy without leaving /browse. Its scale is
   * `teacher_gate_shown` with signedIn=false.
   */
  "download_box_signin",
  /**
   * The checkout steps, all with prop surface ("download_box" | "pricing").
   * Razorpay opened; then exactly one of paid, failed (verify refused or the
   * request broke) or dismissed (closed without paying). Before 2026-10-04
   * nothing between "Get pass" and the entitlements row was visible for an
   * anonymous funnel, so a lost sale could not be placed.
   */
  "checkout_opened",
  "checkout_paid",
  "checkout_failed",
  "checkout_dismissed",
  /**
   * A payment failed inside Razorpay's checkout (2026-11-26); prop kind
   * ("declined" | "timed_out" | "no_balance" | "other", lib/billing/paymentFailure).
   * Fires before the step that ends the checkout (paid on a retry, or dismissed),
   * so it is not one of the "exactly one" outcomes above.
   */
  "checkout_payment_failed",
  /**
   * An account took its one free Word download (2026-10-04, migration 0131);
   * prop: kind ("paper" | "key"). The table is the lasting record; this is the
   * funnel count beside teacher_gate_shown.
   */
  "free_download_used",
  /**
   * The strategy/concept chips on a bank question card were shown (2026-10-04;
   * growth registry "resource-chips"): they appear only once the solution is
   * open. Once per card per page; prop: page ("browse" | "questions" | "other").
   * The scale for the click below, which is what decides whether they stay.
   */
  "resource_chips_shown",
  /** …and one was tapped; props: chip ("guide" | "notes"), page. */
  "resource_chips_click",
  /**
   * A question's solution opened on Step by step (2026-12-23, migration 0374,
   * growth registry "step-by-step"); once per question per page; prop surface.
   * The scale for step_check_answers (who answered a check) and for the switch below.
   */
  "step_by_step_shown",
  /** …and the student switched that solution to another view; props: to ("animated" | "still"), surface. */
  "step_by_step_switch_click",
  /**
   * The offer on an empty /performance page was tapped (2026-10-06; growth
   * registry "performance-starter"); props: target ("chapter" | "paper" |
   * "board" | "bank" | "pick-exam"), why ("last-read" | "exam" | "none"). No
   * shown partner: the page's own surface_viewed row is the scale.
   */
  "performance_starter_click",
  /**
   * The Congratulate button on a results strip was tapped (2026-10-11): it
   * bursts confetti and V says well done, nothing is stored. Once per result
   * per browser; props: exam (slug), stage. No shown partner: the pages' views
   * are its scale. Decides whether a public count (option B) is worth building.
   */
  "results_congratulate_click",
  /**
   * "Read a free chapter" on a /store book page was tapped (2026-10-20); prop:
   * slug. The sample is the store's free taste, so this against purchases
   * (ebook_purchases) is the store experiment's first ratio.
   */
  "ebook_sample_click",
  /**
   * The header's Ebooks button was tapped (2026-10-20); prop: from (the
   * section the visitor was in). The store's way in, so this against /store
   * visits says how much of its traffic the button brings.
   */
  "ebook_store_link_click",
  /**
   * The header's Classes button was tapped (2026-11-16; it was the Tutor
   * button, `tutor_link_click`, from 2026-10-27); prop: from (the section the
   * visitor was in). Against class_interest rows (migration 0265) it says how
   * many who looked left a number.
   */
  "classes_link_click",
  /**
   * V's "How's my progress" card (2026-10-27, migration 0191); prop: action
   * (open · drill · performance · exam). Opens are also logged server-side
   * (surface_viewed 'v_progress'); this adds which button on the card was used.
   */
  "v_progress_tap",
  /**
   * V's "Your day" card (2026-11-15, migration 0262), shown in place of V's
   * greeting the first open of a day; prop: action (drill · performance ·
   * plan). Showings are logged server-side (surface_viewed 'v_day').
   */
  "v_day_tap",
  /**
   * V's "My plan for today" card (2026-11-08, MENTOR_SPEC.md Phase 2), for a
   * student on the board path; prop: action (open). Against starters it says
   * how many use V for the path rather than /me.
   */
  "v_path_tap",
  /**
   * "One more like this" under an Ask V explanation (2026-11-08): another question from the
   * same subtopic as a card, no AI call. Against explanations shown it says whether students
   * want to keep practising from V.
   */
  "v_more_like_this_tap",
  /**
   * "Write it for the board" under V's explanation of a written board question (2026-11-24,
   * migration 0286). Each answer it shows is also a chat_interactions row (reply_source
   * 'board'), which is the count to read; this one adds taps that failed.
   */
  "v_board_answer_tap",
  /**
   * A Learn lesson was begun (2026-10-28): the visitor's first move through its slides (Start,
   * Next, a swipe). Props: signedIn, chapter. Once per lesson per page. Lesson page views are its
   * scale; a signed-in student's is also a row (surface_viewed 'learn_start').
   */
  "learn_lesson_start",
  /**
   * The homepage's "Pick up where you left off" card was tapped (2026-11-02,
   * signed-out returners only; components/visits). Prop: kind (notes · chapter).
   * Homepage views are its scale.
   */
  "home_continue_click",
  /**
   * An anon /notes reader scrolled the practice sign-in wall into view
   * (2026-11-03); prop: variant ("full" = the mastery checkpoint, "compact" =
   * a concept's opened practice row). Once per page per variant.
   */
  "notes_practice_wall_shown",
  /** …and tapped a sign-in link on it; props: variant, button ("signup" | "login"). */
  "notes_practice_wall_signin_click",
  /**
   * The flashcard deck was opened (2026-11-09, growth registry "flashcards"):
   * the board icon on a question card. Props: surface (bank · board · guide ·
   * daily · mock), role (student · teacher), from ("topic" for the button at the top of a PYQs
   * topic, since 2026-12-29; absent for a card's icon). Once per open.
   */
  "flashcards_open",
  /**
   * A card in the deck was answered by a student: an option tapped, ticks
   * checked or Show answer. Props: surface, kind (pick · ticks · show).
   * Divided by student opens, it says whether a deck is worked through.
   */
  "flashcards_answer",
  /**
   * "Back to your question" (2026-11-11, lib/browse/backToQuestion): a bank card's
   * notes link (prop from: "offer" for the stuck offer's Teach me the idea, "chip"
   * for the notes chip) was followed, and the notes page showed the pill back.
   * Once per notes page view.
   */
  "back_to_question_shown",
  /** …and the pill was tapped; prop from. */
  "back_to_question_click",
  /**
   * The card that was left showed its answer again on return; props: from, how
   * ("pill" | "back", the browser's own Back). Against the notes taps it says how
   * many come back at all.
   */
  "back_to_question_restored",
  /**
   * The Install button on /app was tapped and Chrome's install box answered
   * (2026-11-14, growth registry "install-app"); props: outcome ("accepted" |
   * "dismissed"), platform ("android" | "desktop"). /app page views are its scale.
   */
  "app_install_click",
  /**
   * The browser says PYQ Vault was installed; prop: via ("button" = our Install
   * button, "browser" = the browser's own menu or banner). Chrome and Edge only:
   * an iPhone Add to Home Screen fires nothing, so read it beside app_opened.
   */
  "app_installed",
  /**
   * PYQ Vault was opened from its home-screen icon (it runs in its own window).
   * Once per launch; no props. The one count that covers iPhone installs too.
   */
  "app_opened",
  /**
   * A score calculator check finished (2026-11-16, growth registry
   * "score-calculator"); props: calc ("jee-main" | "ssc-cgl" ...), outcome
   * ("scored" | "error"). Page views of /score-calculator/<calc> are its scale.
   */
  "score_calc_check",
  /** The score was shared from the result; props: calc, via ("share" | "whatsapp"). */
  "score_calc_share",
  /** "Tell me when the key is out" was tapped; props: calc, outcome ("saved" | "signin"). */
  "score_calc_alert",
  /** "Sign in to compare with how others scored" was tapped under a score (migration 0302); props: calc, outcome ("signin"). */
  "score_calc_compare",
  /** Photos of a booklet code we cannot mark yet were sent (migration 0324); props: calc, code. */
  "score_calc_booklet_upload",
  /** The full score report was made and downloaded (migration 0325); props: calc, outcome ("downloaded"). */
  "score_calc_report",
  /**
   * The header's Play button was tapped (2026-11-16); prop: from (the section
   * the visitor was in). The way in to /play, the games hub (2026-11-17; the
   * calculation game alone before that).
   */
  "play_link_click",
  /**
   * The Visuals gallery's way in: the header button (2026-11-23 to 2026-12-22,
   * experiment notes-visuals; from = the page's first path segment), then the
   * avatar menu (from: "menu"). Signed out included, so the gallery's reach
   * is read here, its use in user_activity.
   */
  "visuals_link_click",
  /**
   * The header's Learn button (2026-12-22, in the slot Visuals had; experiment
   * learn-header); prop: from (the page's first path segment). Signed out
   * included; lessons themselves are learn_lesson_start and learn_visit.
   */
  "learn_link_click",
  /**
   * /learn's "For you" block was shown (2026-12-24, experiment learn-for-you),
   * once per page view; prop: lead (what its main row offers: "fix" ·
   * "continue" · "start" · "review" · "courses", or "guest" for the signed-out
   * card).
   */
  "learn_for_you_shown",
  /** …and a link in it was tapped; props: kind (fix · fix_more · continue · review · start · course · signin), lead. */
  "learn_for_you_click",
  /**
   * A /play game finished, signed in or not (components/play/report); props:
   * game (number_rain | word_groups | launch | element_hunt | pin_it; also
   * daily_word and timeline from 2026-11-18 until they left on 2026-12-03),
   * signedIn, and a score or result.
   * Before 2026-11-18: level + cleared for the speed game, and Word Builder and
   * Daily Word sent word_game_end. Signed-in ones are also user_activity
   * play_round (migration 0267).
   */
  "play_round_end",
  /**
   * A Google sign-in on /login or /signup where the server could not see the
   * new session at first (2026-11-16, lib/auth/oneTap nextStepAfterSessionCheck);
   * props: outcome ("recovered" = seen on the second try, "failed" = still not,
   * "no_answer" = the check got no reply), page ("login" | "signup"). A normal
   * sign-in sends nothing, so new accounts in the database are its scale.
   */
  "signin_session_check",
  /**
   * A paper was opened from an exam's past-papers list (2026-12-02,
   * lib/mocks/paperOpen); props: exam (slug), via ("read" | "mock" |
   * "download", the last = the download box tapped). Once per paper per way
   * per page view. The page's Vercel views are its scale: the baseline for the
   * "at a glance" change around that list.
   */
  "past_paper_open",
  /**
   * A reader changed the language questions are shown in (2026-12-06);
   * props: lang ("en" | "hi" | "mr" | "both"), via ("switch" = the in-page
   * English / Hindi / Both buttons, "link" = the link to a paper's other-
   * language URL, "notes" = English / मराठी on a notes page). The page's path says where. Measures whether anyone reads
   * the second language at all, the question behind the bilingual pages.
   */
  "question_lang_switch",
  /**
   * A current affairs test finished (2026-12-30, /current-affairs/<month>/test). Props: test
   * ("2026-10" a month, "2027-01:w2" a week, "mix:mpsc" an exam), score, total.
   */
  "current_affairs_test",
  /**
   * V's Top 10 card (2026-12-07, lib/chat/topQuestions.ts): shown under a reply
   * (once per card per page view), then the student's moves through it. Props:
   * exam (exams.name), n (the question number tapped from, 1-based). Answers
   * opened in the card are `question_practiced` rows like the Top 10 page's;
   * these say how far students go: shown -> next -> finish, and see all.
   */
  "v_top_shown",
  "v_top_next_click",
  "v_top_see_all_click",
  "v_top_finish_click",
  /**
   * A reader opened the folded Top 10 important questions card on a PYQs
   * chapter page (2026-12-07, IMPORTANT_QUESTIONS_SPEC.md; trial MH HSC 12);
   * props: exam, subject (the page's path names the chapter: two props is the
   * cap). Once per page view. How many students use the card at all.
   */
  "important_card_open",
  /**
   * The card's Hint button was tapped open (2026-12-23, migration 0370, growth
   * registry "card-hint"); props: from ("card" | "notes"), exam. Once per card
   * per page. Signed in or out: the signed-in rows also land in user_activity
   * (surface_viewed card_hint) with the question id.
   */
  "hint_open",
  /** …and what came next on that question; props: result ("right" | "wrong" | "solution"), from. */
  "hint_after",
  /**
   * A question's own page was answered (2026-12-24, growth registry
   * "question-page-try"): the visitor tapped an option or Show answer, or met
   * the free-answer limit instead. Once per question per page; props: result
   * ("right" | "wrong" | "shown" | "locked"), format ("mcq" | "numeric" |
   * "subjective"). The page view is the scale.
   */
  "question_page_answer",
  /** Next question under it was tapped; props: to ("topic" | "chapter"), answered ("yes" | "no"). */
  "question_page_next_click",
] as const;

export type FunnelEvent = (typeof FUNNEL_EVENTS)[number];

/**
 * The Vercel Pro plan allows TWO custom properties per event (eight only with
 * the $10/month Web Analytics Plus add-on). This is a platform cap, not a
 * preference — a third property is dropped by Vercel, so we reject it here
 * where the loss is visible rather than letting it vanish in transit.
 */
export const MAX_FUNNEL_PROPS = 2;

/** Vercel rejects an event name, key or value longer than this. */
export const MAX_FUNNEL_VALUE_LEN = 255;

/** Vercel accepts these four value types; nested objects are not supported. */
export type FunnelPropValue = string | number | boolean | null;
export type FunnelProps = Record<string, FunnelPropValue>;

export type FunnelPayload = { name: FunnelEvent; props?: FunnelProps };

export type BuildFunnelResult =
  | { ok: true; value: FunnelPayload }
  | { ok: false; error: string };

const EVENT_SET: ReadonlySet<string> = new Set(FUNNEL_EVENTS);

export function isFunnelEvent(v: unknown): v is FunnelEvent {
  return typeof v === "string" && EVENT_SET.has(v);
}

const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/;

/**
 * Separators a phone number is commonly written with. Stripped before the digit
 * -run test so "+91 98765 43210" and "98765-43210" are both caught.
 */
const PHONE_SEPARATORS = /[\s()+.-]/g;

/** Ten or more consecutive digits — an Indian mobile is exactly ten. */
const LONG_DIGIT_RUN = /\d{10,}/;

/**
 * Reject anything shaped like a person. `quiz_gate_submitted` fires on the one
 * form in the product that captures a name and a mobile number, so this guard
 * is load-bearing rather than decorative: it is what keeps an aggregate counter
 * from quietly becoming a DPDP problem.
 *
 * KNOWN, DELIBERATE FALSE POSITIVE: a value that is genuinely ten-plus
 * consecutive digits (a millisecond timestamp, a raw uuid whose hex happens to
 * run long) is rejected too. That direction is the safe one — a dropped event
 * costs a count, a leaked one costs a person — and nothing here passes either.
 */
function looksPersonal(value: FunnelPropValue): boolean {
  if (typeof value !== "string") return false;
  if (EMAIL_RE.test(value)) return true;
  return LONG_DIGIT_RUN.test(value.replace(PHONE_SEPARATORS, ""));
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isPropValue(v: unknown): v is FunnelPropValue {
  return v === null || typeof v === "string" || typeof v === "number" || typeof v === "boolean";
}

/**
 * Validate an event before it is sent. Returns a result rather than throwing —
 * telemetry must never take down the interaction it is observing.
 */
export function buildFunnelEvent(name: unknown, props?: unknown): BuildFunnelResult {
  if (!isFunnelEvent(name)) return { ok: false, error: `Unknown funnel event: ${String(name)}` };

  if (props === undefined) return { ok: true, value: { name } };
  if (!isPlainObject(props)) return { ok: false, error: "Properties must be a plain object." };

  const keys = Object.keys(props);
  if (keys.length === 0) return { ok: true, value: { name } };
  if (keys.length > MAX_FUNNEL_PROPS)
    return {
      ok: false,
      error: `Too many properties (${keys.length}); the Pro plan allows ${MAX_FUNNEL_PROPS}.`,
    };

  const out: FunnelProps = {};
  for (const key of keys) {
    if (key.length === 0 || key.length > MAX_FUNNEL_VALUE_LEN)
      return { ok: false, error: `Property key out of range: ${key.slice(0, 32)}` };

    const value = props[key];
    if (!isPropValue(value))
      return { ok: false, error: `Property "${key}" must be a string, number, boolean or null.` };
    if (typeof value === "string" && value.length > MAX_FUNNEL_VALUE_LEN)
      return { ok: false, error: `Property "${key}" exceeds ${MAX_FUNNEL_VALUE_LEN} characters.` };
    if (looksPersonal(value))
      return { ok: false, error: `Property "${key}" looks like personal data; refusing to send it.` };

    out[key] = value;
  }
  return { ok: true, value: { name, props: out } };
}

/**
 * The granular kill switch, read from `NEXT_PUBLIC_FUNNEL_ANALYTICS`.
 *
 * DEFAULT IS ON, and that direction is deliberate. A missing or mistyped
 * variable on a fresh environment would, under a default-off rule, silently
 * kill the feature and leave nothing to find — the "skipped step leaves no
 * error" failure. Under default-on the worst case is a few rupees of events.
 * So only an EXPLICIT opt-out disables.
 *
 * Note this is a BUILD-TIME switch: Next inlines NEXT_PUBLIC_* into the client
 * bundle, so changing it needs a redeploy. The instant switch is the Vercel
 * dashboard's own Web Analytics toggle, which kills pageviews too.
 */
const OPT_OUT = new Set(["off", "0", "false", "no"]);

export function isFunnelAnalyticsEnabled(raw: string | undefined): boolean {
  if (typeof raw !== "string") return true;
  const v = raw.trim().toLowerCase();
  if (v.length === 0) return true;
  return !OPT_OUT.has(v);
}
