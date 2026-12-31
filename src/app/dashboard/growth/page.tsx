import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, TriangleAlert } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import StatCard from "@/app/dashboard/StatCard";
import { getSessionSuperadmin } from "@/lib/auth";
import { getGrowthSnapshot } from "@/lib/growth/adminStats";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadEbookStoreReadout } from "@/lib/ebooks/readout";
import { loadLearnReadout } from "@/lib/learn/readout";
import { loadVisitorsReadout } from "@/lib/visitors/readout";
import VisitorsSection from "./VisitorsSection";
import { loadTutorInterestReadout, loadTutorPriceReadout } from "@/lib/tutor/readout";
import { loadStudyCircleReadout } from "@/lib/studyCircle/readout";
import { STUDY_CIRCLE_MIN_YES, STUDY_CIRCLE_YES_RATE, studyCircleVerdict } from "@/lib/studyCircle/core";
import { formatRupees } from "@/lib/billing/plans";
import {
  INSIGHTS,
  isDue,
  latestVerdict,
  nextCheckOn,
  sortForReview,
  type Insight,
  type InsightVerdict,
} from "@/lib/growth/insights";
import {
  DECIDED_AGAINST,
  EXPERIMENTS,
  NORTH_STAR_KINDS,
  READINGS,
  SECOND_PAGE_KEEP_PCT,
  BOX_BUY_MIN_SALES,
  PREMIUM_LIMITS_MIN_SALES,
  PASS_TIERS_BASELINE_WEEKLY_REVENUE,
  PRICE_BASELINE_WEEKLY_REVENUE,
  ANSWER_LIMIT_RETURN_BASELINE_PCT,
  ANSWER_LIMIT_RETURN_MAX_DROP,
  SIGNED_OUT_SIGNUPS_PER_100_BASELINE,
  STARTER_KEEP_PCT,
  CHIPS_KEEP_PCT,
  FORMULA_PAGES_INDEXED_KEEP,
  FORMULA_PAGES_SIGNUPS_KEEP,
  PAPER_PAGES_CHATGPT_KEEP,
  NOTES_TITLES_CHATGPT_KEEP,
  NOTES_TITLES_SHARE_KEEP_PCT,
  MOCK_TOGETHER_SENDS_KEEP,
  MOCK_TOGETHER_STARTS_KEEP,
  IMAT_STUDENTS_KEEP,
  UGC_NET_SIGNUPS_KEEP,
  UGC_NET_PASSES_KEEP,
  CLAT_STUDENTS_KEEP,
  CLAT_PASSES_KEEP,
  LEARN_MASTERED_KEEP,
  LEARN_RETURNED_KEEP,
  IMAT_FOREIGN_SHARE_PCT,
  PRACTICE_FRIEND_SENDS_KEEP,
  PRACTICE_FRIEND_STARTS_KEEP,
  PRACTICE_TESTS_ANSWERED_KEEP_PCT,
  PRACTICE_TESTS_STARTED_KEEP,
  PAPER_PAGES_SIGNUPS_KEEP,
  QUESTION_PAGES_SIGNUPS_KEEP,
  QUESTION_PAGES_SIGNUPS_DROP,
  PYQ_WORDING_IMPRESSIONS_KEEP_RATIO,
  V_FINDER_NOT_FOUND_MAX_PCT,
  V_EXPLAIN_STUDENTS_KEEP,
  V_EXPLAIN_SIMILAR_RIGHT_KEEP_PCT,
  V_STRATEGY_ANSWERS_KEEP,
  V_PLAN_STUDENTS_KEEP,
  V_REVEAL_FOLLOWUP_BASELINE_PCT,
  V_PREMIUM_HOURLY_CHECKOUT_KEEP_PCT,
  V_PRACTICE_HOURLY_CHECKOUT_KEEP_PCT,
  V_FOLLOW_UP_KEEP_PCT,
  V_NEXT_QUESTION_ANSWERED_30M_BASELINE_PCT,
  V_NEXT_QUESTION_BASELINE_PCT,
  V_NEXT_QUESTION_KEEP_PCT,
  V_NEXT_QUESTION_MAX_DROP,
  PDF_LINK_AA_GAP,
  FIRST_QUESTION_DOWNLOAD_BASELINE_PCT,
  FIRST_QUESTION_KEEP_POINTS,
  PDF_LINK_KEEP_POINTS,
  V_FIX_LINE_KEEP_PCT,
  V_RETRY_YES_KEEP_PCT,
  V_STEPS_START_KEEP_PCT,
  V_STEP_CHIPS_TAP_KEEP_PCT,
  V_DAY_REPEAT_KEEP_PCT,
  V_DAY_NEXT_STEP_KEEP_PCT,
  V_GIFT_OPEN_KEEP_PCT,
  STUDY_NEXT_TAP_KEEP_PCT,
  STUDY_NEXT_TIME_KEEP_PCT,
  V_EXAM_COUNTDOWN_KEEP_PCT,
  V_CHECKIN_ANSWER_KEEP_PCT,
  V_TRY_FIRST_RIGHT_KEEP_PCT,
  V_ASK_FIRST_TYPED_KEEP_PCT,
  V_BASICS_DONE_KEEP_PCT,
  V_BASICS_YES_KEEP_PCT,
  STUDY_FINISH_KEEP_PCT,
  STUDY_RECALL_KEEP_PCT,
  V_SCREEN_TAP_KEEP_PCT,
  V_SCREEN_WRONG_MAX_PCT,
  V_SLIP_ANSWER_KEEP_PCT,
  V_PHOTO_NOT_MINE_MAX_PCT,
  V_PHOTO_READ_KEEP_PCT,
  V_PHOTO_READ_MAX_USD,
  V_NOTICED_ENGAGED_KEEP_PCT,
  ASK_HOW_TELL_KEEP_PCT,
  V_CHECK_PICK_KEEP_PCT,
  V_CHECK_MAX_USD_PER_WEEK,
  V_BRIEF_BACK_GAIN_POINTS,
  V_COMEBACK_TAP_MIN_PCT,
  V_COMEBACK_TOPIC_GAIN_POINTS,
  V_PASS_TALK_GAIN_POINTS,
  V_BRIEF_MAX_COST_RISE_PCT,
  STEPS_CARD_ANSWER_KEEP_PCT,
  STEPS_CARD_STILL_MAX_PCT,
  ASK_HOW_MAX_USD_PER_WEEK,
  ASK_BOX_USED_KEEP_PCT,
  ASK_BOX_SENT_KEEP_PCT,
  FEATURE_PREVIEW_LIFT_KEEP_PTS,
  CARD_HINT_ANSWER_KEEP_PCT,
  QUESTION_PAGE_TRY_PAST_ONE_KEEP_PCT,
  CARD_HINT_RIGHT_KEEP_PCT,
  V_NOTICED_FORGET_MAX_PCT,
  V_SLIP_FORGET_MAX_PCT,
  V_TRY_FIRST_TAKE_KEEP_PCT,
  V_CHECKIN_PRACTISE_KEEP_PCT,
  V_TEACH_CHAPTER_ON_KEEP_PCT,
  V_TEACH_CHAPTER_TAP_KEEP_PCT,
  V_BOARD_ANSWER_TAP_KEEP_PCT,
  V_BOARD_ANSWER_DOWN_MAX_PCT,
  V_LEARN_FIRST_OPEN_KEEP_PCT,
  V_STEP_CHIPS_YES_KEEP_PCT,
  V_STEPS_FINISH_KEEP_PCT,
  SCORE_PLAN_DRILL_KEEP_PCT,
  STUCK_OFFER_LEAVE_BASELINE_PCT,
  SAME_MISTAKE_FIXED_BASELINE_PCT,
  SAME_MISTAKE_LEAVE_BASELINE_PCT,
  CHECKOUT_CONTACT_PAID_BASELINE_PCT,
  CHECKOUT_NO_CONTACT_PAID_BASELINE_PCT,
  CHECKOUT_RETURN_LATER_PAID_BASELINE_PCT,
  CHECKOUT_FOLLOWUP_BASELINE_PCT,
  CHECKOUT_FOLLOWUP_KEEP_POINTS,
  EXAM_GUESS_CARD_TAP_KEEP_PCT,
  INSTALL_APP_RETURN_BASELINE_PCT,
  INSTALL_APP_STUDENTS_KEEP,
  TEACHER_RULE_PRECISION_PCT,
  TEACHER_STUDENT_ANSWERS_MIN,
  BLOG_SIGNUP_SHARE_KEEP_PCT,
  BLOG_GSC_CLICKS_KEEP,
  GULF_PRICE_BASELINE_RUPEES_PER_STUDENT,
  GULF_PRICE_MIN_SALES,
  ENEM_STUDENTS_KEEP,
  PRACTICE_TRIAL_BASELINE_PCT,
  PRACTICE_TRIAL_KEEP_PCT,
  DOWNLOAD_PASS_BASELINE_PAID_PCT,
  DOWNLOAD_PASS_BASELINE_RUPEES_PER_MET,
  DOWNLOAD_PASS_KEEP_PAID_PCT,
  PRACTICE_TRIAL_STOP_PCT,
  ENEM_ACTIVE_KEEP,
  V_INTL_ASKERS_KEEP,
  V_INTL_RETURNERS_KEEP,
  ANSWER_LIMIT_COPY_CHECKOUT_BASELINE_PCT,
  ANSWER_LIMIT_COPY_BUY_BASELINE_PCT,
  V_REVEAL_FOLLOWUP_MAX_DROP,
  V_PLAN_DAYS_DONE_KEEP_PCT,
  V_PROGRESS_NEXT_STEP_KEEP_PCT,
  V_PROGRESS_STUDENTS_KEEP,
  SELF_MARK_TAP_KEEP_PCT,
  V_PAY_OFFER_CHECKOUT_KEEP_PCT,
  SELF_MARK_FIXED_KEEP_PCT,
  VISUAL_FINISHED_KEEP_PCT,
  VISUAL_STILL_MAX_PCT,
  SPECIFIC_OFFER_CHECKOUT_PCT,
  TUTOR_STUDENT_YES_KEEP,
  TUTOR_PRICE_MIN_ANSWERS,
  CLASS_LEADS_PUNE_KEEP,
  ME_CLASS_OFFER_YES_KEEP_PCT,
  PLAY_PLAYERS_MIN,
  NOTES_VISUALS_OPENERS_KEEP,
  NOTES_VISUALS_PRACTISE_PCT,
  LEARN_HEADER_VISITORS_BEFORE,
  LEARN_HEADER_VISITORS_KEEP,
  LEARN_HEADER_QUESTIONS_PCT,
  LEARN_FOR_YOU_FIX_TAP_KEEP_PCT,
  LEARN_FOR_YOU_ANSWER_KEEP_PCT,
  FIX_CHECKS_ANSWERED_MIN,
  ANSWER_OR_SKIP_WRONG_DROP_POINTS,
  COMMON_TRAP_FIXED_BASELINE_PCT,
  COMMON_TRAP_KEEP_POINTS,
  PYQS_TAB_KEEP_PCT,
  FIX_CHECKS_COMPLETION_BASELINE_PCT,
  FIX_CHECKS_COMPLETION_DROP_POINTS,
  PARTNER_COURSE_TAPPERS_KEEP,
  CREATORS_ACTIVE_KEEP,
  CREATORS_SIGNUPS_EACH,
  CREATORS_SALES_KEEP,
  EXAM_ROOMS_JOINERS_KEEP,
  EXAM_ROOMS_RETURN_LIFT,
  EXAM_ROOMS_MESSAGES_PER_DAY,
  WHY_NOT_BUY_LEAD_PCT,
  WHY_NOT_BUY_MIN_ANSWERS,
  PARENT_PAY_KEEP,
  FIX_POINTS_FIXES_LIFT_PCT,
  FIX_POINTS_SALES_KEEP,
  REFERRALS_SALES_KEEP,
  FLASHCARDS_ANSWERS_PER_OPEN_KEEP,
  checkOn,
  type Experiment,
} from "@/lib/growth/registry";
import {
  CHAPTER_TESTS_MIN_SITTINGS,
  chapterShareVerdict,
  chapterTestsVerdict,
  emailCapVerdict,
  indexingView,
  todayIst,
  viewFunnelWeek,
  viewNorthStar,
  viewSignupCountries,
  type Verdict,
  type VerdictStatus,
} from "@/lib/growth/snapshot";
import type { GrowthSnapshotRaw } from "@/lib/growth/query";
import { MIN_LIFT_N } from "@/lib/pmf/snapshot";
import BackToDashboard from "@/app/dashboard/BackToDashboard";

/**
 * /dashboard/growth — the experiments we are running, judged on live data.
 *
 * READ-ONLY by the owner's choice (2026-10-01): status, decisions and the hand
 * readings live in lib/growth/registry.ts and change by commit. Every rate and
 * verdict comes from lib/growth/snapshot.ts, which refuses to call a result
 * before its check date or below the sample floor.
 *
 * Superadmin-only and dynamic, so `next build` never renders it: the data
 * chain is proven by `npm run growth:smoke`, the layout only in a browser.
 */
export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<VerdictStatus, string> = {
  "too-early": "Too early",
  "early-read": "Early read",
  running: "Running",
  keep: "Keep",
  kill: "Remove",
  holding: "Holding",
  failing: "Failing",
  tracking: "Tracking",
};

const NEUTRAL = "bg-muted text-muted-foreground";
const GOOD = "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
const WARN = "bg-amber-500/10 text-amber-700 dark:text-amber-400";
const BAD = "bg-red-500/10 text-red-700 dark:text-red-400";

const STATUS_STYLE: Record<VerdictStatus, string> = {
  "too-early": NEUTRAL,
  "early-read": NEUTRAL,
  running: NEUTRAL,
  tracking: NEUTRAL,
  keep: GOOD,
  holding: GOOD,
  kill: BAD,
  failing: BAD,
};

function StatusBadge({ status }: { status: VerdictStatus }) {
  return (
    <span className={`rounded px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

function fmtDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

function pctOrDash(v: number | null): string {
  return v === null ? "—" : `${v}%`;
}

function VerdictLine({ verdict }: { verdict: Verdict }) {
  return (
    <p className="flex flex-wrap items-center gap-2 text-sm">
      <StatusBadge status={verdict.status} />
      <span className="text-muted-foreground">{verdict.reason}</span>
    </p>
  );
}

const VERDICT_LABEL: Record<InsightVerdict, string> = {
  holds: "Holds",
  stronger: "Stronger",
  weaker: "Weaker",
  reversed: "Reversed",
  mixed: "Mixed",
};

const VERDICT_STYLE: Record<InsightVerdict, string> = {
  holds: GOOD,
  stronger: GOOD,
  weaker: WARN,
  mixed: WARN,
  reversed: BAD,
};

const INSIGHT_STATUS_LABEL: Record<Insight["status"], string> = {
  open: "Watching",
  confirmed: "Confirmed",
  retired: "Retired",
};

function InsightCard({ insight, today }: { insight: Insight; today: string }) {
  const verdict = latestVerdict(insight);
  const due = isDue(insight, today);
  const latest = insight.checks[insight.checks.length - 1];
  const earlier = insight.checks.slice(0, -1).reverse();
  return (
    <article className="space-y-3 rounded-lg border p-5">
      <header className="space-y-2">
        <h3 className="font-semibold">{insight.title}</h3>
        <p className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded px-2 py-0.5 font-medium ${insight.status === "retired" ? NEUTRAL : GOOD}`}>
            {INSIGHT_STATUS_LABEL[insight.status]}
          </span>
          <span className={`rounded px-2 py-0.5 font-medium ${NEUTRAL}`}>{insight.confidence} confidence</span>
          {verdict && (
            <span className={`rounded px-2 py-0.5 font-medium ${VERDICT_STYLE[verdict]}`}>
              Last check: {VERDICT_LABEL[verdict]}
            </span>
          )}
          {insight.status !== "retired" && (
            <span className={`rounded px-2 py-0.5 font-medium ${due ? WARN : NEUTRAL}`}>
              {due ? "Re-check due" : "Next check"} {fmtDate(nextCheckOn(insight))}
            </span>
          )}
        </p>
      </header>
      <p className="text-sm">{insight.finding}</p>
      <dl className="grid gap-1 text-xs text-muted-foreground sm:grid-cols-[7rem_1fr]">
        <dt className="font-medium text-foreground">First seen</dt>
        <dd>{fmtDate(insight.firstSeen)}</dd>
        <dt className="font-medium text-foreground">Source</dt>
        <dd>{insight.source}</dd>
        {latest && (
          <>
            <dt className="font-medium text-foreground">Latest check</dt>
            <dd>
              {fmtDate(latest.on)}: {latest.numbers}
            </dd>
          </>
        )}
        {insight.actedOn && (
          <>
            <dt className="font-medium text-foreground">Acted on</dt>
            <dd>{insight.actedOn}</dd>
          </>
        )}
      </dl>
      <details className="text-xs text-muted-foreground">
        <summary className="cursor-pointer rounded font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          How to re-check{earlier.length > 0 ? ` · ${earlier.length} earlier check${earlier.length === 1 ? "" : "s"}` : ""}
        </summary>
        <p className="mt-2">{insight.howToCheck}</p>
        {earlier.length > 0 && (
          <ul className="mt-2 space-y-1">
            {earlier.map((c) => (
              <li key={c.on + c.numbers}>
                {fmtDate(c.on)} · {VERDICT_LABEL[c.verdict]}: {c.numbers}
              </li>
            ))}
          </ul>
        )}
      </details>
    </article>
  );
}

function ExperimentCard({
  experiment,
  children,
}: {
  experiment: Experiment;
  children: React.ReactNode;
}) {
  return (
    <article className="space-y-3 rounded-lg border p-5">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold">{experiment.title}</h3>
        <p className="text-xs text-muted-foreground">
          Live since {fmtDate(experiment.liveSince)} · check on {fmtDate(checkOn(experiment.liveSince, experiment.windowDays))}
        </p>
      </header>
      <p className="text-sm">{experiment.change}</p>
      <dl className="grid gap-1 text-xs text-muted-foreground sm:grid-cols-[7rem_1fr]">
        <dt className="font-medium text-foreground">Why</dt>
        <dd>{experiment.why}</dd>
        <dt className="font-medium text-foreground">Measured by</dt>
        <dd>{experiment.metric}</dd>
        <dt className="font-medium text-foreground">Decision rule</dt>
        <dd>{experiment.rule}</dd>
        {experiment.decision && (
          <>
            <dt className="font-medium text-foreground">Decision</dt>
            <dd>{experiment.decision}</dd>
          </>
        )}
      </dl>
      {children}
    </article>
  );
}

function ReadingsList({ metric }: { metric: keyof typeof READINGS }) {
  const r = READINGS[metric];
  return (
    <div className="text-xs text-muted-foreground">
      <p>
        Read by hand from <span className="font-medium text-foreground">{r.source}</span>.{" "}
        {r.entries.length === 0 ? "No reading yet." : null}
      </p>
      {r.entries.length > 0 && (
        <ul className="mt-1 space-y-0.5">
          {[...r.entries].reverse().map((e) => (
            <li key={e.on} className="tabular-nums">
              {fmtDate(e.on)}: <span className="font-medium text-foreground">{e.value}</span>
              {e.note ? ` — ${e.note}` : ""}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function GrowthPage() {
  if (!(await getSessionSuperadmin())) redirect("/browse");

  const admin = createSupabaseAdminClient();
  const learnSince = EXPERIMENTS.find((e) => e.readout === "learn")?.liveSince ?? "2026-10-28";
  const [raw, ebookRows, tutor, tutorPrice, learn, studyCircle, visitors] = await Promise.all([
    getGrowthSnapshot(),
    loadEbookStoreReadout(admin),
    loadTutorInterestReadout(admin),
    loadTutorPriceReadout(admin),
    loadLearnReadout(admin, learnSince),
    loadStudyCircleReadout(admin),
    loadVisitorsReadout(admin),
  ]);
  const today = todayIst();
  const north = viewNorthStar(raw.weeks, today);
  const maxTwoPlus = Math.max(1, ...north.weeks.map((w) => w.twoPlus));
  const funnel = raw.signupWeeks.slice(-6).map(viewFunnelWeek).reverse();
  const countries = viewSignupCountries(raw.signupCountries);
  const running = EXPERIMENTS.filter((e) => e.status === "running");
  const decided = EXPERIMENTS.filter((e) => e.status === "decided");
  const insights = sortForReview(INSIGHTS, today);
  const insightsDue = insights.filter((i) => isDue(i, today)).length;
  const insightsWatched = insights.filter((i) => i.status !== "retired").length;

  function readout(e: Experiment) {
    switch (e.readout) {
      case "onboarding-arms":
        return (
          <p className="text-sm text-muted-foreground">
            The split ended on 12 Nov 2026 and its readout was removed on 21 Dec 2026: every student now gets the
            mock-first welcome step. The numbers it was decided on are in the decision.
          </p>
        );
      case "chapter-share": {
        const v = chapterShareVerdict(raw.chapterShare.signups, today, e.liveSince);
        return (
          <div className="space-y-2">
            <p className="text-sm">
              <span className="text-2xl font-semibold tabular-nums">{raw.chapterShare.signups}</span>{" "}
              signups tagged chapter-share, {raw.chapterShare.signalled} of whom did something.
            </p>
            <VerdictLine verdict={v} />
            <ReadingsList metric="share-taps" />
          </div>
        );
      }
      case "second-page":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand: keep each nudge if {SECOND_PAGE_KEEP_PCT}%+ of those who see it tap it by{" "}
              {fmtDate(checkOn(e.liveSince))}. Clarity&rsquo;s share of single-page visits on chapter pages is the
              background check.
            </p>
            <ReadingsList metric="hello-tap-rate" />
            <ReadingsList metric="card-tap-rate" />
          </div>
        );
      case "resource-chips":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep the chips if {CHIPS_KEEP_PCT}%+ of cards that show
              them get a tap. Below that, keep them only if the notes and guide pages they point at are indexed and get
              search clicks (Search Console); otherwise retire them.
            </p>
            <ReadingsList metric="chip-tap-rate" />
          </div>
        );
      case "box-buy":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand: keep it if {BOX_BUY_MIN_SALES}+ passes sell through the download box by{" "}
              {fmtDate(checkOn(e.liveSince))}. If not, read the checkout_* events to see which step loses buyers
              before touching the price.
            </p>
            <ReadingsList metric="box-sales-per-100" />
          </div>
        );
      case "performance-starter":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep the offer if {STARTER_KEEP_PCT}%+ of students who
              open an empty performance page start a test within a day. Below that, try a different offer first.
            </p>
            <ReadingsList metric="starter-start-rate" />
          </div>
        );
      case "specific-offer":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep the lead if {SPECIFIC_OFFER_CHECKOUT_PCT}%+ of
              students shown the offer on a board paper or homework open checkout. Compare with /browse&apos;s rate,
              read from the same rows.
            </p>
            <ReadingsList metric="specific-offer-checkout" />
          </div>
        );
      case "notes-titles":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep the wording if {NOTES_TITLES_SHARE_KEEP_PCT}%+ of
              signups first landed on a notes page (3.9% before), or ChatGPT names us in {NOTES_TITLES_CHATGPT_KEEP}+ of the five prompts.
            </p>
            <ReadingsList metric="notes-signups" />
            <ReadingsList metric="notes-chatgpt-named" />
          </div>
        );
      case "practice-tests":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep it if students start {PRACTICE_TESTS_STARTED_KEEP}+
              practice tests and answer {PRACTICE_TESTS_ANSWERED_KEEP_PCT}%+ of them on average. Where students stop in
              the builder is at /dashboard/chat.
            </p>
            <ReadingsList metric="practice-tests-started" />
            <ReadingsList metric="practice-tests-answered" />
          </div>
        );
      case "practice-friends":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if students send{" "}
              {PRACTICE_FRIEND_SENDS_KEEP}+ practice tests and {PRACTICE_FRIEND_STARTS_KEEP}+ friends start their copy. Sends
              but no finishes: read where friends stop. No sends: take the box off the result page.
            </p>
            <ReadingsList metric="practice-friend-sends" />
            <ReadingsList metric="practice-friend-starts" />
            <ReadingsList metric="practice-friend-signups" />
            <ReadingsList metric="practice-friend-finished-taps" />
          </div>
        );
      case "ebook-store":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              No decision rule yet: watch. Each row reads left to right as a funnel of signed-in students: opened
              the book&apos;s page, took the free sample, bought, asked for a printed copy. Signed-out visits, header
              Ebooks taps and checkout drop-offs per book are in Vercel Analytics.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs text-muted-foreground">
                  <tr>
                    <th scope="col" className="py-1 pr-3 font-medium">Book</th>
                    <th scope="col" className="py-1 pr-3 text-right font-medium">Opened</th>
                    <th scope="col" className="py-1 pr-3 text-right font-medium">Took sample</th>
                    <th scope="col" className="py-1 pr-3 text-right font-medium">Buyers</th>
                    <th scope="col" className="py-1 pr-3 text-right font-medium">Revenue</th>
                    <th scope="col" className="py-1 pr-3 text-right font-medium">Refunds</th>
                    <th scope="col" className="py-1 pr-3 text-right font-medium">Want it printed</th>
                    <th scope="col" className="py-1 text-right font-medium">Downloads</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {ebookRows.map((b) => (
                    <tr key={b.slug} className="border-t">
                      <td className="py-1.5 pr-3">
                        {b.title}
                        {!b.active && <span className="ml-1 text-xs text-muted-foreground">(not on sale)</span>}
                      </td>
                      <td className="py-1.5 pr-3 text-right">{b.openedBy}</td>
                      <td className="py-1.5 pr-3 text-right">{b.sampledBy}</td>
                      <td className="py-1.5 pr-3 text-right">{b.buyers}</td>
                      <td className="py-1.5 pr-3 text-right">{formatRupees(b.revenuePaise)}</td>
                      <td className="py-1.5 pr-3 text-right">{b.refunds}</td>
                      <td className="py-1.5 pr-3 text-right">
                        {b.printInterest}
                        <span className="text-xs text-muted-foreground"> ({b.withPincode} with pincode)</span>
                      </td>
                      <td className="py-1.5 text-right">{b.downloads}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case "mock-together":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if students send{" "}
              {MOCK_TOGETHER_SENDS_KEEP}+ papers and {MOCK_TOGETHER_STARTS_KEEP}+ friends start one. Sends but no starts:
              read where friends stop. No sends: take the box off the start page.
            </p>
            <ReadingsList metric="mock-together-sends" />
            <ReadingsList metric="mock-together-starts" />
            <ReadingsList metric="mock-together-signups" />
          </div>
        );
      case "chapter-fix":
        return (
          <p className="text-sm text-muted-foreground">
            Read by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/drill/chapter-fix-readout.sql, the
            same query that measured the 30% baseline: keep at 40%+ of chapter-days fixing an old mistake that day.
          </p>
        );
      case "board-path":
        return (
          <p className="text-sm text-muted-foreground">
            Read by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with npm run path:readout: starters, their
            active days, chapters done, today&apos;s tasks done of those shown, and chapter tests granted (the free-limit
            cost). Targets and baselines are in MENTOR_SPEC.md §9.
          </p>
        );
      case "homework-progress":
        return (
          <p className="text-sm text-muted-foreground">
            Read by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: a day is finished when every question on it
            is marked (lib/homework/progress), so count students with a finished day, and those finishing days on two
            or more dates, from user_activity joined to homework_plan_items.
          </p>
        );
      case "homework-tab":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Read by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} against the week before the tab: keep it if
              more students open a homework day or a chapter&apos;s Top 10 and come back on another day. Signed-in visits
              are in user_activity (surface &apos;homework&apos;) from the live date.
            </p>
            <ReadingsList metric="homework-day-visitors" />
          </div>
        );
      case "learn":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep building learning inside PYQ Vault if{" "}
              {LEARN_MASTERED_KEEP}+ students master a concept and {LEARN_RETURNED_KEEP}+ come back on a second day;
              otherwise keep building on Concept Ladder. Students only, since launch; visits and lessons begun are
              counted from 28 Oct 2026. Guest lesson views and lessons begun (learn_lesson_start) are in Vercel.
            </p>
            {learn ? (
              <div className="grid gap-3 sm:grid-cols-4">
                <StatCard kind="numeric" label="Opened a Learn page" value={learn.visited} />
                <StatCard kind="numeric" label="Opened a lesson" value={learn.openedLesson} />
                <StatCard kind="numeric" label="Began a lesson" value={learn.beganLesson} />
                <StatCard kind="numeric" label="Students who answered" value={learn.students} />
                <StatCard kind="numeric" label={`Mastered a concept (keep at ${LEARN_MASTERED_KEEP})`} value={learn.masteredOne} />
                <StatCard kind="numeric" label={`Came back another day (keep at ${LEARN_RETURNED_KEEP})`} value={learn.returnedSecondDay} />
                <StatCard kind="numeric" label="Concepts mastered" value={learn.conceptsMastered} />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">The Learn numbers did not load.</p>
            )}
          </div>
        );
      case "imat":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep investing in IMAT if{" "}
              {IMAT_STUDENTS_KEEP}+ students choose it; build intl.pyqvault.com once visitors from outside India are{" "}
              {IMAT_FOREIGN_SHARE_PCT}%+ of IMAT page views.
            </p>
            <ReadingsList metric="imat-students" />
            <ReadingsList metric="imat-page-views" />
            <ReadingsList metric="imat-foreign-share" />
          </div>
        );
      case "ugc-net":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}, about two weeks after the December 2026
              sitting: keep adding UGC NET cycles if {UGC_NET_SIGNUPS_KEEP}+ students choose it and{" "}
              {UGC_NET_PASSES_KEEP}+ of them buy the pass.
            </p>
            <ReadingsList metric="ugc-net-students" />
            <ReadingsList metric="ugc-net-passes" />
          </div>
        );
      case "clat":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}, two weeks after CLAT 2027 (6 December 2026):
              keep adding CLAT work if {CLAT_STUDENTS_KEEP}+ students choose it and {CLAT_PASSES_KEEP}+ of them buy a pass.
            </p>
            <ReadingsList metric="clat-students" />
            <ReadingsList metric="clat-passes" />
          </div>
        );
      case "pyq-wording":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep the wording and change the guide and notes prose
              next if impressions for &quot;previous year&quot; queries reach {PYQ_WORDING_IMPRESSIONS_KEEP_RATIO}x the
              window before.
            </p>
            <ReadingsList metric="pyq-wording-impressions" />
          </div>
        );
      case "v-explain":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_EXPLAIN_STUDENTS_KEEP}+ students
              get an explanation and the similar question is answered right {V_EXPLAIN_SIMILAR_RIGHT_KEEP_PCT}%+ of the time.
            </p>
            <ReadingsList metric="v-explain-students" />
            <ReadingsList metric="v-explain-similar-right" />
          </div>
        );
      case "fix-points":
        return (
          <p className="text-sm text-muted-foreground">
            Read on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>npm run fix-points:readout</code>: keep it if
            fixes per active student rise {FIX_POINTS_FIXES_LIFT_PCT}%+ and {FIX_POINTS_SALES_KEEP}+ passes sell with points.
          </p>
        );
      case "referrals":
        return (
          <p className="text-sm text-muted-foreground">
            Read on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>npm run referrals:readout</code>: keep it if
            referred friends buy {REFERRALS_SALES_KEEP}+ passes.
          </p>
        );
      case "flashcards":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: in Vercel, divide students&rsquo;
            flashcards_answer by flashcards_open (role student). Keep it open to students at{" "}
            {FLASHCARDS_ANSWERS_PER_OPEN_KEEP}+ cards a deck; below 1, put it back to staff only.
          </p>
        );
      case "parent-pay":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Read on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if a parent pays for {PARENT_PAY_KEEP}+
              passes and total pass sales do not fall.
            </p>
            <Link
              href="/dashboard/sales"
              prefetch={false}
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent underline-offset-2 hover:underline"
            >
              The parent-link steps and passes paid <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        );
      case "why-not-buy":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Read on {fmtDate(checkOn(e.liveSince, e.windowDays))}: with {WHY_NOT_BUY_MIN_ANSWERS}+ answers, a reason
              holding {WHY_NOT_BUY_LEAD_PCT}%+ of a group&apos;s answers decides that group&apos;s next change. Fewer: run
              2 more weeks.
            </p>
            <Link
              href="/dashboard/sales"
              prefetch={false}
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent underline-offset-2 hover:underline"
            >
              The answers, by reason, group and offer <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        );
      case "tutor-interest":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Check on {fmtDate(checkOn(e.liveSince, e.windowDays))}: take tutoring further if{" "}
              {TUTOR_STUDENT_YES_KEEP}+ students answer Yes.
            </p>
            <p className="text-sm">
              <span className="text-2xl font-semibold tabular-nums">{tutor.student.yes}</span> students and{" "}
              <span className="font-semibold tabular-nums">{tutor.teacher.yes}</span> teachers said Yes, of{" "}
              {tutor.total} answers.
            </p>
            <Link
              href="/dashboard/tutor"
              prefetch={false}
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent underline-offset-2 hover:underline"
            >
              Answers, cities and who said Yes <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        );
      case "study-circle": {
        const pct = (r: number) => `${Math.round(r * 100)}%`;
        const s = studyCircle;
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Check on {fmtDate(checkOn(e.liveSince, e.windowDays))}: build friends-only circles if {STUDY_CIRCLE_MIN_YES}+
              students say Yes and that is {pct(STUDY_CIRCLE_YES_RATE)}+ of those who saw it.
            </p>
            <p className="text-sm">
              <span className="text-2xl font-semibold tabular-nums">{s.yes}</span> Yes of{" "}
              <span className="tabular-nums">{s.seen}</span> who saw it ({pct(s.yesRate)}), {s.no} No. Class 9-10:{" "}
              <span className="tabular-nums">
                {s.school.yes} Yes of {s.school.seen}
              </span>
              . So far: {studyCircleVerdict(s) === "build" ? "clears the bar" : "below the bar"}.
            </p>
          </div>
        );
      }
      case "tutor-price": {
        const answered = (a: (typeof tutorPrice.arms)[number]) => a.yes + a.cheaper + a.no;
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Check on {fmtDate(checkOn(e.liveSince, e.windowDays))}, once each price has {TUTOR_PRICE_MIN_ANSWERS}+
              answers.
            </p>
            <p className="text-sm tabular-nums">
              {tutorPrice.arms
                .map((a) => `₹${a.price}: ${a.yes} of ${answered(a)} would book`)
                .join(" · ")}
            </p>
            <Link
              href="/dashboard/tutor"
              prefetch={false}
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent underline-offset-2 hover:underline"
            >
              Every price, what they would pay, teacher rates <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        );
      }
      case "v-reveal":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if the follow-up share holds at{" "}
              {V_REVEAL_FOLLOWUP_BASELINE_PCT}% or rises; if it falls {V_REVEAL_FOLLOWUP_MAX_DROP}+ points, read the
              conversations first.
            </p>
            <ReadingsList metric="v-follow-up" />
          </div>
        );
      case "v-plan":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_PLAN_STUDENTS_KEEP}+ students make a
              plan and {V_PLAN_DAYS_DONE_KEEP_PCT}%+ of planned days are done.
            </p>
            <ReadingsList metric="v-plan-students" />
            <ReadingsList metric="v-plan-days-done" />
          </div>
        );
      case "v-progress":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_PROGRESS_STUDENTS_KEEP}+ students
              open it and {V_PROGRESS_NEXT_STEP_KEEP_PCT}%+ of them drill or open /performance within 30 minutes.
            </p>
            <ReadingsList metric="v-progress-students" />
            <ReadingsList metric="v-progress-next-step" />
          </div>
        );
      case "v-pay-offer":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_PAY_OFFER_CHECKOUT_KEEP_PCT}%+ of the
              students shown it open checkout.
            </p>
            <ReadingsList metric="v-pay-offer-shown" />
            <ReadingsList metric="v-pay-offer-checkout" />
          </div>
        );
      case "review-traps":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if 15%+ of shown panels are opened with
            Show more, drop it under 5%.
          </p>
        );
      case "repeat-line":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if misses on questions with the line get
            fixed within 14 days 3+ points more often than before (16.9%), or 5%+ of shown lines get a See all tap.
          </p>
        );
      case "mock-before-start":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if fair full attempts leave 5+ points fewer
            questions blank on papers where a guess gains or costs nothing (was 51.6% and 52.6%), with no fall in score.
          </p>
        );
      case "stuck-offer":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if fewer than {STUCK_OFFER_LEAVE_BASELINE_PCT}%
            leave right after an offer, or Teach and Easier lead to more right answers on the subtopic than Keep going.
          </p>
        );
      case "same-mistake":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if misses with the line get fixed within 14
            days 5+ points more often than before ({SAME_MISTAKE_FIXED_BASELINE_PCT}%), without 5+ points more students
            stopping within 20 minutes (was {SAME_MISTAKE_LEAVE_BASELINE_PCT}%).
          </p>
        );
      case "checkout-contact":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: it worked if students with a saved mobile pay
            at above {CHECKOUT_CONTACT_PAID_BASELINE_PCT}% (23 of 51 before) and students without one above{" "}
            {CHECKOUT_NO_CONTACT_PAID_BASELINE_PCT}% (12 of 48 before).
          </p>
        );
      case "exam-guess-card":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with the report mode of{" "}
            <code>npm run profile:infer-exams</code>: keep it if {EXAM_GUESS_CARD_TAP_KEEP_PCT}%+ of
            students who see the card tap Correct or Change, and Change stays under 15% of taps.
          </p>
        );
      case "install-app":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: Vercel&rsquo;s app_opened and app_installed
            beside student_profiles.app_opened_at. List it on the Play Store next if {INSTALL_APP_STUDENTS_KEEP}+ students
            open the installed app and more than {INSTALL_APP_RETURN_BASELINE_PCT}% of them come back on 3+ days within 14.
          </p>
        );
      case "score-calculator":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand after JEE Main 2027 Session 1 key week: Vercel&rsquo;s score_calc_check (scored) and
            score_calc_share, score_checks rows per sitting, and signups whose first page was a /score-calculator page.
            Keep and build the SSC calculators at 1,000+ scored sheets and 50+ such signups.
          </p>
        );
      case "homi-bhabha-score":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: score_checks rows for homi-bhabha,
            Vercel&rsquo;s score_calc_check and score_calc_share (calc homi-bhabha), and signups whose first page was
            the calculator. Build the next school calculator at 200+ scored answer sets and 15+ such signups.
          </p>
        );
      case "teacher-or-student":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with{" "}
            <code>scripts/profile/teacher-student-readout.sql</code>: use the labels if {TEACHER_STUDENT_ANSWERS_MIN}+
            accounts answer, and the behaviour rule for older accounts only if {TEACHER_RULE_PRECISION_PCT}%+ of the
            accounts it names say Teacher.
          </p>
        );
      case "blog-posts":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>scripts/blog/readout.sql</code> and
            Search Console: per kind (news, data, evergreen), keep writing it if its pages bring{" "}
            {BLOG_SIGNUP_SHARE_KEEP_PCT}%+ of all signups or {BLOG_GSC_CLICKS_KEEP}+ clicks a week by the last week.
          </p>
        );
      case "offline-classes":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from{" "}
            <Link href="/dashboard/classes" className="underline underline-offset-2 hover:text-foreground">
              Class leads
            </Link>
            : keep the Classes link (in the avatar menu since 2026-11-23) if {CLASS_LEADS_PUNE_KEEP}+ Pune leads come
            in; otherwise link the form only from Pune-facing pages.
          </p>
        );
      case "me-class-offer":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with{" "}
            <code>scripts/classes/me-offer-readout.sql</code>: per card, keep it if {ME_CLASS_OFFER_YES_KEEP_PCT}%+ of
            the students who saw it say Yes with a number, or it brings 3+ Pune leads.
          </p>
        );
      case "play-games":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from{" "}
            <Link href="/dashboard/play" className="underline underline-offset-2 hover:text-foreground">
              Play
            </Link>
            : once {PLAY_PLAYERS_MIN}+ signed-in students have played, keep the header Play button if their study days
            after the first round hold up and a quarter play on 2+ days.
          </p>
        );
      case "notes-visuals":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>scripts/gallery/readout.sql</code>:
            keep the header Visuals button if {NOTES_VISUALS_OPENERS_KEEP}+ signed-in students open a visual and{" "}
            {NOTES_VISUALS_PRACTISE_PCT}%+ of them tap Practise 3 questions.
          </p>
        );
      case "learn-header":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>scripts/learn/header-readout.sql</code>:
            keep Learn in the header if {LEARN_HEADER_VISITORS_KEEP}+ visitors reach /learn pages in 28 days, against{" "}
            {LEARN_HEADER_VISITORS_BEFORE} before, and {LEARN_HEADER_QUESTIONS_PCT}%+ of lessons started from the page
            reach the questions.
          </p>
        );
      case "learn-for-you":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>scripts/learn/for-you-readout.sql</code>:
            keep For you if {LEARN_FOR_YOU_FIX_TAP_KEEP_PCT}%+ of page views led by Fix your mistakes get a fix link tapped
            and {LEARN_FOR_YOU_ANSWER_KEEP_PCT}%+ of the signed-in students who tap one answer a Learn question within 24
            hours.
          </p>
        );
      case "partner-courses":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with{" "}
            <code>scripts/partner-courses/readout.sql</code>: take the courses to Defence Mania as a deal if{" "}
            {PARTNER_COURSE_TAPPERS_KEEP}+ different students tap one; otherwise take the course shelves down.
          </p>
        );
      case "creators":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>scripts/creators/readout.sql</code>:
            keep the programme if {CREATORS_ACTIVE_KEEP}+ creators each bring {CREATORS_SIGNUPS_EACH}+ sign-ups and their
            students make {CREATORS_SALES_KEEP}+ purchases; otherwise end it.
          </p>
        );
      case "exam-rooms":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with <code>scripts/rooms/readout.sql</code>: keep
            the rooms if {EXAM_ROOMS_JOINERS_KEEP}+ students join, joiners come back on {EXAM_ROOMS_RETURN_LIFT}x+ the days
            of matched non-joiners, and the 3 busiest rooms average {EXAM_ROOMS_MESSAGES_PER_DAY}+ student message a day.
          </p>
        );
      case "question-pages":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Rolled out to every exam from 15 Dec, before the readout. Judged by hand on{" "}
              {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep the pages if the pilot exams&rsquo; pages bring{" "}
              {QUESTION_PAGES_SIGNUPS_KEEP}+ ChatGPT signups and the site&rsquo;s Google-indexed count does not fall; take
              them down under {QUESTION_PAGES_SIGNUPS_DROP}.
            </p>
            <ReadingsList metric="question-page-signups" />
            <ReadingsList metric="question-page-bing-indexed" />
            <ReadingsList metric="google-indexed" />
          </div>
        );
      case "download-pass":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/billing/download-pass-readout.sql:
            keep the Download Pass if {DOWNLOAD_PASS_KEEP_PAID_PCT}%+ of students shown a download box&rsquo;s offer pay
            ({DOWNLOAD_PASS_BASELINE_PAID_PCT}% before) and takings per student stay at Rs{" "}
            {DOWNLOAD_PASS_BASELINE_RUPEES_PER_MET}+; switch its plan off if takings per student fall below that.
          </p>
        );
      case "fix-checks":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/drill/fix-checks-readout.sql:
            keep check-backs if {FIX_CHECKS_ANSWERED_MIN}+ are answered and drill completion stays within{" "}
            {FIX_CHECKS_COMPLETION_DROP_POINTS} points of {FIX_CHECKS_COMPLETION_BASELINE_PCT}%.
          </p>
        );
      case "answer-or-skip":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/performance/answer-or-skip-readout.sql:
            keep it if students who saw it cut wrong answers per answered question {ANSWER_OR_SKIP_WRONG_DROP_POINTS}+ points
            more than students who never saw it, with their score share holding up.
          </p>
        );
      case "common-trap":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/questions/common-trap-readout.sql:
            keep the line if wrong answers that picked the trap get fixed within 14 days {COMMON_TRAP_KEEP_POINTS}+ points more
            often than before ({COMMON_TRAP_FIXED_BASELINE_PCT}%).
          </p>
        );
      case "pyqs-tab":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} (first look at 14 days) with
            scripts/pyqs/tab-split-readout.sql: keep the new tab if the new half answers {PYQS_TAB_KEEP_PCT}%+ more PYQs
            per student (capped at 50) than the old half.
          </p>
        );
      case "pyqs-tab-2":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/pyqs/tab-split-readout.sql:
            the new tab for everyone unless, among students who tapped it, the new half answers {PYQS_TAB_KEEP_PCT}%+
            fewer PYQs per student (capped at 50) than the old half. Then the old tab comes back.
          </p>
        );
      case "practice-trial":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/billing/practice-trial-readout.sql:
            keep the 7-day trial if {PRACTICE_TRIAL_KEEP_PCT}%+ of offered students buy a pass within 14 days of it
            ending ({PRACTICE_TRIAL_BASELINE_PCT}% bought before, with no trial), switch it off at{" "}
            {PRACTICE_TRIAL_STOP_PCT}% or less.
          </p>
        );
      case "v-intl":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/v-intl-readout.sql: keep
            V on intl and build more for it if {V_INTL_ASKERS_KEEP}+ international students ask it something and{" "}
            {V_INTL_RETURNERS_KEEP}+ come back on a second day; otherwise leave it on and add nothing more.
          </p>
        );
      case "enem-interest":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: add 2016-2020 and a notes pilot if{" "}
            {ENEM_STUDENTS_KEEP}+ students choose ENEM and {ENEM_ACTIVE_KEEP}+ of them start a mock or answer 20+
            questions; otherwise leave ENEM as it is.
          </p>
        );
      case "gulf-price":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep the Gulf price if Gulf students bring
            more than Rs {GULF_PRICE_BASELINE_RUPEES_PER_STUDENT} each in pass sales (Rs 199 from 34 before) with at least{" "}
            {GULF_PRICE_MIN_SALES} Gulf sales; otherwise switch the two Gulf plans off at /dashboard/pricing.
          </p>
        );
      case "checkout-return":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if more than{" "}
            {CHECKOUT_RETURN_LATER_PAID_BASELINE_PCT}% of students who leave a checkout pay on a later day (12 of 83
            before, with no reminder).
          </p>
        );
      case "checkout-followup":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/billing/checkout-followup-readout.sql:
            it worked if students with a mobile (messaged) pay within 7 days at {CHECKOUT_FOLLOWUP_KEEP_POINTS}+ points above
            students without one (bar only); both were {CHECKOUT_FOLLOWUP_BASELINE_PCT}% before.
          </p>
        );
      case "answer-limit-copy":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {ANSWER_LIMIT_COPY_CHECKOUT_BASELINE_PCT}%+ of
            students shown the answer limit open checkout and {ANSWER_LIMIT_COPY_BUY_BASELINE_PCT}%+ buy a pass (35 and 16 of 360
            before).
          </p>
        );
      case "score-plan":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {SCORE_PLAN_DRILL_KEEP_PCT}%+ of fair
            full-paper attempts start a drill within a day (was 14%), or more sit another paper within 14 days (was 19%).
          </p>
        );
      case "v-better-retry":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_RETRY_YES_KEEP_PCT}%+ of answered
            second tries get a Yes (was 2 of 7).
          </p>
        );
      case "v-day-card":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/day-card-readout.sql: keep it if{" "}
            {V_DAY_REPEAT_KEEP_PCT}%+ of the students shown it see it on 2+ days (before: 7 of 31 for How&apos;s my progress) and{" "}
            {V_DAY_NEXT_STEP_KEEP_PCT}%+ of showings lead to a tap that day.
          </p>
        );
      case "v-try-first":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/try-first-readout.sql: keep it if{" "}
            {V_TRY_FIRST_TAKE_KEEP_PCT}%+ of offers get Give me a hint or Let me try first, and {V_TRY_FIRST_RIGHT_KEEP_PCT}%+ of
            the questions taken on are answered right that day.
          </p>
        );
      case "v-ask-first":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/ask-first-readout.sql: keep it if{" "}
            {V_ASK_FIRST_TYPED_KEEP_PCT}%+ of the students asked type their working, and the replies to it are marked understood
            at least as often as wrong-pick explanations were before.
          </p>
        );
      case "v-basics-check":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/basics-check-readout.sql: keep the
            offer if {V_BASICS_YES_KEEP_PCT}%+ of the students offered say Yes, {V_BASICS_DONE_KEEP_PCT}%+ of checks started are
            finished, and explanations after a check are marked understood at least as often as those after Not now.
          </p>
        );
      case "study-with-v":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/study-readout.sql: keep it if{" "}
            {STUDY_FINISH_KEEP_PCT}%+ of the lessons started are finished within a day and {STUDY_RECALL_KEEP_PCT}%+ of the later
            day&apos;s questions are answered right.
          </p>
        );
      case "v-knows-screen":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/knows-screen-readout.sql: keep the
            guess if at most {V_SCREEN_WRONG_MAX_PCT}% of the times V names a question the student says it is not that one, and
            the button if {V_SCREEN_TAP_KEEP_PCT}%+ of the students who see it tap it.
          </p>
        );
      case "v-remember-slip":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/remember-slip-readout.sql: keep it if{" "}
            {V_SLIP_ANSWER_KEEP_PCT}%+ of reminders get Yes, same or No, something else, at most {V_SLIP_FORGET_MAX_PCT}% get
            Forget this, and the next question in the topic is answered right at least as often as after a wrong-pick
            explanation before.
          </p>
        );
      case "v-photo":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/photo-readout.sql: keep it if{" "}
            {V_PHOTO_READ_KEEP_PCT}%+ of photos are read into a question, at most {V_PHOTO_NOT_MINE_MAX_PCT}% of photo matches get
            No, it is another one, and a read costs under US${V_PHOTO_READ_MAX_USD} on average.
          </p>
        );
      case "card-hint":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/growth/card-hint-readout.sql: keep it if{" "}
            {CARD_HINT_ANSWER_KEEP_PCT}%+ of hint opens are followed by an answer (not Show solution), and{" "}
            {CARD_HINT_RIGHT_KEEP_PCT}%+ of those answers are right.
          </p>
        );
      case "question-page-try":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/growth/question-page-try-readout.sql: keep it if{" "}
            {QUESTION_PAGE_TRY_PAST_ONE_KEEP_PCT}%+ of visits that start on a question page from outside go on to a second page
            (29% before), and outside arrivals on question pages do not fall.
          </p>
        );
      case "card-step-by-step":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/steps/readout.sql: keep it if{" "}
            {STEPS_CARD_ANSWER_KEEP_PCT}%+ of the Step by step solutions opened get a check answered, and under{" "}
            {STEPS_CARD_STILL_MAX_PCT}% are switched to Still.
          </p>
        );
      case "v-student-brief":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/brief-readout.sql: switch it
            on if the brief half&apos;s back-in-7-days share gains {V_BRIEF_BACK_GAIN_POINTS}+ points on the other half
            against their gap before, no hand-read reply makes up a fact, and cost per answer rises at most{" "}
            {V_BRIEF_MAX_COST_RISE_PCT}%.
          </p>
        );
      case "v-pass-talk":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/pass-talk-readout.sql: give
            everyone the new words if their half&apos;s share opening checkout within a day gains{" "}
            {V_PASS_TALK_GAIN_POINTS}+ points on the other half against their gap before, and buyers are not lower.
          </p>
        );
      case "v-comes-back":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/comeback-readout.sql: switch
            it on if the offered half&apos;s share practising the asked topic within 7 days gains{" "}
            {V_COMEBACK_TOPIC_GAIN_POINTS}+ points on the other half against their gap before; under{" "}
            {V_COMEBACK_TAP_MIN_PCT}% taps means read the words first.
          </p>
        );
      case "v-check-as-it-goes":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/check-readout.sql: keep it if{" "}
            {V_CHECK_PICK_KEEP_PCT}%+ of the checks shown get an answer, the Yes rate under explanations holds, and V&apos;s
            extra cost stays under US${V_CHECK_MAX_USD_PER_WEEK} a week.
          </p>
        );
      case "ask-how-line":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/ask-how-readout.sql: keep it if{" "}
            {ASK_HOW_TELL_KEEP_PCT}%+ of the students shown the line tap Tell V how, and V&apos;s extra cost stays under US$
            {ASK_HOW_MAX_USD_PER_WEEK} a week.
          </p>
        );
      case "ask-box-card":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/ask-box-readout.sql: keep it if{" "}
            {ASK_BOX_USED_KEEP_PCT}%+ of the students shown the box use a reason or Send to V, {ASK_BOX_SENT_KEEP_PCT}%+ send
            working, the Yes rate on the card holds, and V&apos;s extra cost stays under US${ASK_HOW_MAX_USD_PER_WEEK} a week.
          </p>
        );
      case "feature-preview-ask-box":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/feature-preview-readout.sql: keep it
            if the half shown the popup uses the box at least {FEATURE_PREVIEW_LIFT_KEEP_PTS} points more than the half without it.
          </p>
        );
      case "feature-preview-hint":
      case "feature-preview-step-by-step":
      case "feature-preview-fix-mistakes":
      case "feature-preview-photo-question":
      case "feature-preview-learn":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/feature-previews-readout.sql (one row
            per feature): keep it if the half shown the popup uses the feature at least {FEATURE_PREVIEW_LIFT_KEEP_PTS} points more
            than the half without it.
          </p>
        );
      case "v-noticed":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/noticed-readout.sql: keep it if{" "}
            {V_NOTICED_ENGAGED_KEEP_PCT}%+ of the students shown the card tap Why? or Try one now, at most{" "}
            {V_NOTICED_FORGET_MAX_PCT}% tap Forget this, and slips kept with the card are fixed at least as often as before.
          </p>
        );
      case "v-checkin":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/checkin-readout.sql: keep it if{" "}
            {V_CHECKIN_ANSWER_KEEP_PCT}%+ of the students asked tap an answer and {V_CHECKIN_PRACTISE_KEEP_PCT}%+ of showings are
            followed by practice that day (the card it replaces: 7 of 10).
          </p>
        );
      case "v-teach-chapter":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/teach-chapter-readout.sql: keep a
            place if {V_TEACH_CHAPTER_TAP_KEEP_PCT}%+ of the students shown its button tap it, and the idea if{" "}
            {V_TEACH_CHAPTER_ON_KEEP_PCT}%+ of the chapters taught from a tap get a second message from the student.
          </p>
        );
      case "v-learn-first":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/learn-first-readout.sql: keep Learn
            first if {V_LEARN_FIRST_OPEN_KEEP_PCT}%+ of the Learn maps V shows lead to a lesson opened from the map.
          </p>
        );
      case "v-exam-countdown":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/exam-countdown-readout.sql: keep
            it if {V_EXAM_COUNTDOWN_KEEP_PCT}%+ of the days it shows lead to a start from the card that day (before: 3 of 86 showings, 3.5%).
          </p>
        );
      case "v-gift":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/gift-readout.sql: keep it if{" "}
            {V_GIFT_OPEN_KEEP_PCT}%+ of the students shown the gift box open it. Trials activated and passes bought with points
            are reported beside it.
          </p>
        );
      case "study-time-card":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/study-time/readout.sql: keep the
            suggestion if {STUDY_NEXT_TAP_KEEP_PCT}%+ of the students shown one tap it and {STUDY_NEXT_TIME_KEEP_PCT}%+ of shown
            suggestions get 10+ minutes on that chapter within 7 days.
          </p>
        );
      case "v-step-chips":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from the step chips funnel on /dashboard/chat:
            keep it if {V_STEP_CHIPS_TAP_KEEP_PCT}%+ of stepped explanations get a step tapped and {V_STEP_CHIPS_YES_KEEP_PCT}%+
            of answered Explain replies get a Yes.
          </p>
        );
      case "v-step-by-step":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from the step-by-step funnel on /dashboard/chat:
            keep it if {V_STEPS_START_KEEP_PCT}%+ of the explanations it goes under get a start and {V_STEPS_FINISH_KEEP_PCT}%+
            of starts reach the last step.
          </p>
        );
      case "v-fix-line":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from{" "}
            <span className="font-mono">scripts/drill/chapter-fix-readout.sql</span> (the v_chapter rows): keep it if{" "}
            {V_FIX_LINE_KEEP_PCT}%+ of the times it is shown lead to a drill start from it that day.
          </p>
        );
      case "v-board-answer":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} with scripts/chat/board-answer-readout.sql: keep it if{" "}
            {V_BOARD_ANSWER_TAP_KEEP_PCT}%+ of explanations of written board questions are followed by a board answer, and no more
            than {V_BOARD_ANSWER_DOWN_MAX_PCT}% of rated answers get a thumbs down.
          </p>
        );
      case "v-follow-up-loop":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from <span className="font-mono">npm run v:learning</span>:
            keep it if a follow-up is answered after {V_FOLLOW_UP_KEEP_PCT}%+ of Ask V explanations and Ask V explanations do not
            fall.
          </p>
        );
      case "v-next-question":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from <span className="font-mono">npm run v:learning</span>:
            keep it if a follow-up is answered after {V_NEXT_QUESTION_KEEP_PCT}%+ of Ask V explanations (was{" "}
            {V_NEXT_QUESTION_BASELINE_PCT}%), and the share of explanations followed by another answer within 30 minutes stays
            within {V_NEXT_QUESTION_MAX_DROP} points of {V_NEXT_QUESTION_ANSWERED_30M_BASELINE_PCT}%.
          </p>
        );
      case "first-question":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, (e.windowDays ?? 21) + 8))} from{" "}
            <span className="font-mono">scripts/growth/first-question-readout.sql</span>: keep it if download signups in the
            card half answer a question on day one {FIRST_QUESTION_KEEP_POINTS}+ points more often than the other half (was
            about {FIRST_QUESTION_DOWNLOAD_BASELINE_PCT}%) and come back within 7 days no less.
          </p>
        );
      case "pdf-online-link":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand on {fmtDate(checkOn(e.liveSince, (e.windowDays ?? 28) + 7))} from{" "}
            <span className="font-mono">scripts/growth/pdf-link-readout.sql</span>: keep it if the link half answers online
            within 7 days {PDF_LINK_KEEP_POINTS}+ points more often than the other half, beyond the {PDF_LINK_AA_GAP}-point gap
            the halves had before.
          </p>
        );
      case "v-premium-hourly":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_PREMIUM_HOURLY_CHECKOUT_KEEP_PCT}%+
              of the free students shown the card open checkout, or Premium&apos;s share of sales rises.
            </p>
            <ReadingsList metric="v-hourly-stopped" />
            <ReadingsList metric="v-hourly-checkout" />
          </div>
        );
      case "v-practice-hourly":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_PRACTICE_HOURLY_CHECKOUT_KEEP_PCT}%+
              of the free students shown the Practice card open checkout, or Practice sales rise. Look again if V&apos;s cost an
              answer rises 20%+ (npm run v:cost).
            </p>
            <ReadingsList metric="v-hourly-stopped" />
            <ReadingsList metric="v-practice-hourly-checkout" />
          </div>
        );
      case "self-mark":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {SELF_MARK_TAP_KEEP_PCT}%+ of written
              reveals get a tap and {SELF_MARK_FIXED_KEEP_PCT}%+ of saved questions are fixed.
            </p>
            <ReadingsList metric="self-mark-tap-share" />
            <ReadingsList metric="self-mark-review-fixed" />
          </div>
        );
      case "visual-solutions":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))} from <code>npm run visuals:usage</code>: keep
              Animated as the default if {VISUAL_FINISHED_KEEP_PCT}%+ of shown animations finish and under{" "}
              {VISUAL_STILL_MAX_PCT}% are switched to Still.
            </p>
            <ReadingsList metric="visual-finished" />
            <ReadingsList metric="visual-still" />
          </div>
        );
      case "v-strategy":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: keep it if {V_STRATEGY_ANSWERS_KEEP}+ asks are
              answered from it and none gets &quot;no data&quot;.
            </p>
            <ReadingsList metric="v-strategy-answers" />
            <ReadingsList metric="v-strategy-no-data" />
          </div>
        );
      case "v-finder":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince, e.windowDays))}: start Phase 1 (Ask V about this question)
              if at most {V_FINDER_NOT_FOUND_MAX_PCT}% of chapter asks get a false &quot;not found&quot;.
            </p>
            <ReadingsList metric="v-false-not-found" />
            <ReadingsList metric="v-clarify-turns" />
            <ReadingsList metric="v-practice-after" />
          </div>
        );
      case "paper-pages":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep building on them if {PAPER_PAGES_SIGNUPS_KEEP}+
              signups first landed on a past paper page or list, or ChatGPT names us in {PAPER_PAGES_CHATGPT_KEEP}+ of the
              five prompts.
            </p>
            <ReadingsList metric="paper-signups" />
            <ReadingsList metric="paper-chatgpt-named" />
          </div>
        );
      case "formula-pages":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand on {fmtDate(checkOn(e.liveSince))}: keep building on them if {FORMULA_PAGES_INDEXED_KEEP}+
              pages are indexed and {FORMULA_PAGES_SIGNUPS_KEEP}+ signups first landed on one.
            </p>
            <ReadingsList metric="formula-indexed" />
            <ReadingsList metric="formula-signups" />
          </div>
        );
      case "premium-limits":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand: keep the limits if {PREMIUM_LIMITS_MIN_SALES}+ passes sell by{" "}
              {fmtDate(checkOn(e.liveSince))} and the students who meet the answer limit keep coming back.
            </p>
            <ReadingsList metric="limit-sales" />
          </div>
        );
      case "pass-price":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand, first at 14 days, then on {fmtDate(checkOn(e.liveSince))}: keep Rs 199 if a week&apos;s
              revenue holds at Rs {PRICE_BASELINE_WEEKLY_REVENUE}+. The answer limit changed the same day, so
              checkout-to-paid is the cleaner read on price.
            </p>
            <ReadingsList metric="price-weekly-revenue" />
            <ReadingsList metric="price-checkout-paid" />
          </div>
        );
      case "pass-tiers":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand, first at 14 days, then on {fmtDate(checkOn(e.liveSince))}: keep both passes if a
              week&apos;s revenue beats Rs {PASS_TIERS_BASELINE_WEEKLY_REVENUE.toLocaleString("en-IN")} (the single
              Rs 499 pass). The Practice share of sales is on /dashboard/sales.
            </p>
            <ReadingsList metric="price-weekly-revenue" />
            <ReadingsList metric="price-checkout-paid" />
          </div>
        );
      case "answer-limit":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Judged by hand, first at 14 days, then on {fmtDate(checkOn(e.liveSince))}: keep 25 a day if students who
              meet it stay within {ANSWER_LIMIT_RETURN_MAX_DROP} points of {ANSWER_LIMIT_RETURN_BASELINE_PCT}% coming
              back within a week.
            </p>
            <ReadingsList metric="answer-limit-students" />
            <ReadingsList metric="answer-limit-return" />
          </div>
        );
      case "signed-out-answers":
        return (
          <p className="text-sm text-muted-foreground">
            Judged by hand, first at 14 days, then on {fmtDate(checkOn(e.liveSince))}: keep 5 free answers signed out if
            signups per 100 India visitors stay at or above {SIGNED_OUT_SIGNUPS_PER_100_BASELINE}.
          </p>
        );
      case "indexing": {
        const v = indexingView(READINGS["google-indexed"].entries);
        return (
          <div className="space-y-2">
            <p className="text-sm">
              <span className="text-2xl font-semibold tabular-nums">{v.latest?.value ?? "—"}</span> of{" "}
              {v.goal} pages indexed
              {v.change !== null && ` (${v.change >= 0 ? "+" : ""}${v.change} since the reading before)`}.
            </p>
            <VerdictLine verdict={v} />
            <ReadingsList metric="google-indexed" />
          </div>
        );
      }
      case "chapter-tests": {
        const v = chapterTestsVerdict(raw.chapterTests, today, e.liveSince);
        const recent = raw.chapterTests.slice(-6).reverse();
        return (
          <div className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[22rem] text-sm">
                <caption className="sr-only">MHT-CET mock sittings since chapter tests launched</caption>
                <thead>
                  <tr className="border-b text-left text-xs text-muted-foreground">
                    <th scope="col" className="py-1.5 pr-3 font-medium">Since launch</th>
                    <th scope="col" className="py-1.5 pr-3 text-right font-medium">Chapter tests</th>
                    <th scope="col" className="py-1.5 text-right font-medium">Full papers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <th scope="row" className="py-1.5 pr-3 text-left font-normal text-muted-foreground">Sittings</th>
                    <td className="py-1.5 pr-3 text-right tabular-nums">{v.since.chapterSittings}</td>
                    <td className="py-1.5 text-right tabular-nums">{v.since.fullSittings}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-1.5 pr-3 text-left font-normal text-muted-foreground">Share answered</th>
                    <td className="py-1.5 pr-3 text-right tabular-nums">{pctOrDash(v.since.chapterAnsweredPct)}</td>
                    <td className="py-1.5 text-right tabular-nums">{pctOrDash(v.since.fullAnsweredPct)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              MHT-CET students sitting any mock, last full week:{" "}
              <span className="font-semibold tabular-nums">{v.lastFullWeekStudents ?? "—"}</span>{" "}
              <span className="text-muted-foreground">(about 5 a week before launch)</span>
            </p>
            <VerdictLine verdict={v} />
            <ul className="space-y-0.5 text-xs tabular-nums text-muted-foreground">
              {recent.map((w) => (
                <li key={w.weekStart}>
                  Week of {fmtDate(w.weekStart)}: {w.chapterSittings} chapter tests · {w.fullSittings} full papers ·{" "}
                  {w.anyStudents} students
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              The share answered shows from {CHAPTER_TESTS_MIN_SITTINGS} sittings. The launch week mixes a few days of full
              papers alone, which can only understate the change.
            </p>
          </div>
        );
      }
      case "email-cap": {
        const v = emailCapVerdict(raw.emailDays, today, e.liveSince);
        const recent = raw.emailDays.slice(-7).reverse();
        return (
          <div className="space-y-2">
            <VerdictLine verdict={v} />
            <p className="text-xs text-muted-foreground">
              Busiest day since live:{" "}
              {v.busiest ? `${fmtDate(v.busiest.day)}, ${v.busiest.total} of ${v.cap}` : "none yet"}. Sign-up
              and password-reset mail share the same 100/day account, so the cap leaves room for it.
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-0.5 text-xs tabular-nums text-muted-foreground sm:grid-cols-4">
              {recent.map((d) => (
                <li key={d.day}>
                  {fmtDate(d.day)}: {d.sent} sent
                  {d.failed > 0 && <span className="text-red-700 dark:text-red-400">, {d.failed} failed</span>}
                </li>
              ))}
            </ul>
          </div>
        );
      }
    }
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">Growth</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            The North Star, signups by week, and every experiment against its own decision rule. Students
            only (staff excluded). Product-wide numbers — channels, cohorts, stickiness, the mock share
            loop — are on{" "}
            <Link href="/dashboard/pmf" prefetch={false} className="text-brand-accent underline underline-offset-2">
              Product/market fit
            </Link>
            .
          </p>
        </header>

        <section className="rounded-lg border border-amber-500/40 bg-amber-500/5 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <TriangleAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden />
            How to read this page
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>
              Experiments count from their <span className="font-medium">merge date</span>. Until the push
              deploys, students still see the old site, so the first days of a window can only make a
              result look weaker.
            </li>
            <li>
              A <span className="font-medium">study day</span> is a day with a learning act (practice,
              mock, drill, checkpoint, bookmark, quiz). Page views do not count.
            </li>
            <li>
              Rates need {MIN_LIFT_N}+ students who have had all 7 days; below that the count shows and the
              rate is a dash. Nothing is called keep or remove before its check date.
            </li>
            <li>
              Google and Vercel numbers are read by hand and added in code
              (lib/growth/registry.ts); they are only as fresh as the last reading. Since 4 Dec 2026
              visitors come from our own counter (the Visitors section below), not Vercel.
            </li>
          </ul>
        </section>

        {/* ── Visitors (site_events, migration 0318) ─────────────────────── */}
        <VisitorsSection readout={visitors} />

        {/* ── North Star ─────────────────────────────────────────────────── */}
        <section className="space-y-4 rounded-lg border p-5">
          <div>
            <h2 className="text-sm font-semibold">North Star: weekly learners on 2+ study days</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Students who studied on at least two different days in an IST week (Monday to Sunday).
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              kind="text"
              value={north.thisWeek ? String(north.thisWeek.twoPlus) : "—"}
              label="This week so far"
            />
            <StatCard
              kind="text"
              value={north.lastFullWeek ? String(north.lastFullWeek.twoPlus) : "—"}
              label="Last full week"
            />
            <StatCard
              kind="text"
              value={north.peak ? String(north.peak.twoPlus) : "—"}
              label={north.peak ? `Peak, week of ${fmtDate(north.peak.weekStart)}` : "Peak"}
            />
          </div>
          <div className="space-y-1" role="list" aria-label="Weekly learners on 2+ study days, oldest first">
            {north.weeks.map((w) => (
              <div
                key={w.weekStart}
                role="listitem"
                className="flex items-center gap-3"
                title={`Week of ${fmtDate(w.weekStart)}: ${w.twoPlus} of ${w.learners} learners studied on 2+ days`}
              >
                <div className="w-24 shrink-0 text-xs text-muted-foreground">
                  {fmtDate(w.weekStart)}
                  {w.undercounted ? "*" : ""}
                </div>
                <div className="h-4 flex-1 overflow-hidden rounded bg-muted">
                  <div
                    className={`h-full rounded-r ${w.partial ? "bg-brand/40" : "bg-brand"}`}
                    style={{ width: `${w.twoPlus === 0 ? 0 : Math.max(2, (w.twoPlus / maxTwoPlus) * 100)}%` }}
                  />
                </div>
                <div className="w-28 shrink-0 text-right text-xs tabular-nums">
                  {w.twoPlus} <span className="text-muted-foreground">of {w.learners}</span>
                  {w.partial && <span className="text-muted-foreground"> · so far</span>}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            * Starts before practice tracking began on 17 Sep, so it counts low. Learning acts counted:{" "}
            {NORTH_STAR_KINDS.length} kinds, plus every mock start.
          </p>
        </section>

        {/* ── Funnel by signup week ─────────────────────────────────────── */}
        <section className="space-y-3 rounded-lg border p-5">
          <h2 className="text-sm font-semibold">Signups by week</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  <th scope="col" className="py-1.5 pr-3 font-medium">Week of</th>
                  <th scope="col" className="py-1.5 pr-3 text-right font-medium">Signups</th>
                  <th scope="col" className="py-1.5 pr-3 text-right font-medium">Did something</th>
                  <th scope="col" className="py-1.5 pr-3 text-right font-medium">Came back ≤7 days</th>
                  <th scope="col" className="py-1.5 text-right font-medium">Paid</th>
                </tr>
              </thead>
              <tbody>
                {funnel.map((w) => (
                  <tr key={w.weekStart} className="border-b last:border-0">
                    <th scope="row" className="py-1.5 pr-3 text-left font-normal">
                      {fmtDate(w.weekStart)}
                    </th>
                    <td className="py-1.5 pr-3 text-right tabular-nums">{w.signups}</td>
                    <td className="py-1.5 pr-3 text-right tabular-nums">{pctOrDash(w.signalRate)}</td>
                    <td className="py-1.5 pr-3 text-right tabular-nums">
                      {pctOrDash(w.returnRate)}
                      <span className="text-muted-foreground"> of {w.matured}</span>
                    </td>
                    <td className="py-1.5 text-right tabular-nums">{w.paid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">
            &ldquo;Came back&rdquo; is counted only over students who have had all 7 days (the &ldquo;of&rdquo;
            number), so the newest week fills in as it ages.
          </p>
        </section>

        {/* ── Signups by country ─────────────────────────────────────────── */}
        <section className="space-y-3 rounded-lg border p-5">
          <div>
            <h2 className="text-sm font-semibold">Signups by country</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Where each account was created from, since recording began on 9 Oct at 21:30 IST:{" "}
              <span className="font-medium text-foreground tabular-nums">{countries.total}</span> signups.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[20rem] text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  <th scope="col" className="py-1.5 pr-3 font-medium">Country</th>
                  <th scope="col" className="py-1.5 pr-3 text-right font-medium">Signups</th>
                  <th scope="col" className="py-1.5 text-right font-medium">Share</th>
                </tr>
              </thead>
              <tbody>
                {countries.rows.map((r) => (
                  <tr key={r.country} className="border-b">
                    <th scope="row" className="py-1.5 pr-3 text-left font-normal">
                      {r.name === r.country ? r.country : `${r.name} (${r.country})`}
                    </th>
                    <td className="py-1.5 pr-3 text-right tabular-nums">{r.n}</td>
                    <td className="py-1.5 text-right tabular-nums">{r.sharePct}%</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-1.5 pr-3 text-left font-normal text-muted-foreground">
                    Not recorded
                  </th>
                  <td
                    className={`py-1.5 pr-3 text-right tabular-nums ${
                      countries.unrecorded > 0 ? "text-amber-700 dark:text-amber-400" : ""
                    }`}
                  >
                    {countries.unrecorded}
                  </td>
                  <td className="py-1.5 text-right tabular-nums">{pctOrDash(countries.unrecordedPct)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">
            &ldquo;Not recorded&rdquo; should stay near 0. Logins that staff create for a batch land there,
            since the country is saved only at a new account&rsquo;s own first sign-in; anything else there means
            the recording has stopped working. Accounts made before 9 Oct have no country and are not counted.
          </p>
        </section>

        {/* ── Insights ──────────────────────────────────────────────────── */}
        <section className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold">
              Insights · {insightsWatched} watched · {insightsDue} due for a re-check
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              What we have learned about students, with the evidence and a way to measure it again. Due ones come
              first. To add one or record a re-check, change lib/growth/insights.ts.
            </p>
          </div>
          {insights.map((i) => (
            <InsightCard key={i.id} insight={i} today={today} />
          ))}
        </section>

        {/* ── Experiments ───────────────────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold">
            Experiments · {running.length} running · {decided.length + DECIDED_AGAINST.length} decided
          </h2>
          {running.map((e) => (
            <ExperimentCard key={e.id} experiment={e}>
              {readout(e)}
            </ExperimentCard>
          ))}
          {decided.map((e) => (
            <ExperimentCard key={e.id} experiment={e}>
              {readout(e)}
            </ExperimentCard>
          ))}
        </section>

        {/* ── Decided against ───────────────────────────────────────────── */}
        <section className="space-y-3 rounded-lg border p-5">
          <h2 className="text-sm font-semibold">Decided against</h2>
          <ul className="space-y-2 text-sm">
            {DECIDED_AGAINST.map((d) => (
              <li key={d.title}>
                <span className="font-medium">{d.title}:</span> {d.decision}{" "}
                <span className="text-xs text-muted-foreground">
                  ({fmtDate(d.on)}) — {d.why}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <p className="text-xs text-muted-foreground">
          To start, decide or remove an experiment, change lib/growth/registry.ts.{" "}
          <Link
            href="/dashboard/pmf"
            prefetch={false}
            className="inline-flex items-center gap-0.5 text-brand-accent underline underline-offset-2"
          >
            Product/market fit
            <ArrowUpRight className="h-3 w-3" aria-hidden />
          </Link>
        </p>
      </main>
    </>
  );
}
