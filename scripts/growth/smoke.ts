/**
 * Drive /dashboard/growth's OWN loader + the pure core against live data.
 *
 *   npm run growth:smoke
 *
 * The page is superadmin-gated and dynamic, so `next build` never renders it.
 * This runs the loader the page calls, every view and verdict, and THROWS on
 * an internal contradiction: a subset count larger than its superset is a
 * query bug that a type-check cannot see, because the numbers are all integers.
 *
 * It does NOT prove the page lays out. That is owed to a browser.
 */
import { join } from "node:path";

// eslint-disable-next-line @typescript-eslint/no-var-requires
require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(`INVARIANT VIOLATED — ${msg}`);
}

async function main() {
  const { createClient } = await import("@supabase/supabase-js");
  const { fetchGrowthSnapshot, GROWTH_WEEKS } = await import("@/lib/growth/query");
  const { EXPERIMENTS, READINGS, checkOn } = await import("@/lib/growth/registry");
  const s = await import("@/lib/growth/snapshot");

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const raw = await fetchGrowthSnapshot(db);
  const today = s.todayIst();

  assert(raw.weeks.length === GROWTH_WEEKS, `weeks: ${raw.weeks.length} rows, asked for ${GROWTH_WEEKS}`);
  assert(raw.signupWeeks.length === GROWTH_WEEKS, `signupWeeks: ${raw.signupWeeks.length} rows`);
  assert(raw.emailDays.length === 14, `emailDays: ${raw.emailDays.length} rows, expected 14`);
  for (const w of raw.weeks) assert(w.learnersTwoPlus <= w.learners, `week ${w.weekStart}: 2+ days > learners`);
  for (const w of raw.signupWeeks) {
    assert(w.signalled <= w.signups, `week ${w.weekStart}: signalled > signups`);
    assert(w.matured <= w.signups, `week ${w.weekStart}: matured > signups`);
    assert(w.returned7 <= w.matured, `week ${w.weekStart}: returned > matured`);
  }
  assert(raw.chapterShare.signalled <= raw.chapterShare.signups, "chapter share: signalled > signups");
  assert(raw.chapterTests.length === GROWTH_WEEKS, `chapterTests: ${raw.chapterTests.length} rows`);
  for (const w of raw.chapterTests) {
    assert(w.chapterStudents <= w.chapterSittings && w.fullStudents <= w.fullSittings, `week ${w.weekStart}: students > sittings`);
    assert(w.chapterAnswered <= w.chapterQuestions && w.fullAnswered <= w.fullQuestions, `week ${w.weekStart}: answered > offered`);
    assert(w.anyStudents <= w.chapterStudents + w.fullStudents, `week ${w.weekStart}: any > chapter + full`);
    assert(w.anyStudents >= Math.max(w.chapterStudents, w.fullStudents), `week ${w.weekStart}: any < either`);
  }

  const north = s.viewNorthStar(raw.weeks, today);
  console.log(`today (IST) ${today}`);
  console.log("north star — weekly learners on 2+ study days:");
  for (const w of north.weeks) {
    console.log(`  ${w.weekStart}  ${String(w.twoPlus).padStart(3)} of ${String(w.learners).padStart(3)}${w.partial ? "  (so far)" : ""}${w.undercounted ? "  *undercounted" : ""}`);
  }
  console.log("signups by week (last 6):");
  for (const w of raw.signupWeeks.slice(-6).map(s.viewFunnelWeek)) {
    console.log(`  ${w.weekStart}  signups ${w.signups}  did something ${w.signalRate ?? "—"}%  back ≤7d ${w.returnRate ?? "—"}% (of ${w.matured})  paid ${w.paid}`);
  }
  for (const c of raw.signupCountries.countries) {
    assert(/^[A-Z]{2}$/.test(c.country), `signup country ${JSON.stringify(c.country)} is not a two-letter code`);
    assert(c.n > 0, `signup country ${c.country}: count ${c.n}`);
  }
  assert(raw.signupCountries.unrecorded >= 0, "signup countries: negative unrecorded");
  const countries = s.viewSignupCountries(raw.signupCountries);
  console.log(`signups by country since recording began (${countries.total}):`);
  for (const r of countries.rows) console.log(`  ${r.country}  ${r.name}  ${r.n} (${r.sharePct}%)`);
  console.log(`  not recorded  ${countries.unrecorded} (${countries.unrecordedPct ?? "—"}%)`);
  // The hand-read experiments have no query: print the readings the page lists.
  const handRead = (liveSince: string, metrics: (keyof typeof READINGS)[]) =>
    `judged by hand on ${checkOn(liveSince)} | ` +
    metrics
      .map((m) => {
        const last = READINGS[m].entries.at(-1);
        return `${READINGS[m].label}: ${last ? `${last.value} on ${last.on}` : "no reading yet"}`;
      })
      .join(" | ");

  for (const e of EXPERIMENTS) {
    let line: string;
    switch (e.readout) {
      case "onboarding-arms":
        // Ended 2026-11-12; the halves left get_growth_snapshot in 0361.
        line = "ended: numbers are in the decision";
        break;
      case "chapter-share": {
        const v = s.chapterShareVerdict(raw.chapterShare.signups, today, e.liveSince);
        line = `${v.status} — ${v.reason} (${raw.chapterShare.signalled} did something)`;
        break;
      }
      case "chapter-tests": {
        const v = s.chapterTestsVerdict(raw.chapterTests, today, e.liveSince);
        line = `${v.status} — ${v.reason} | since launch ${JSON.stringify(v.since)} | last full week students ${v.lastFullWeekStudents}`;
        break;
      }
      case "indexing": {
        const v = s.indexingView(READINGS["google-indexed"].entries);
        line = `${v.status} — ${v.reason}`;
        break;
      }
      case "email-cap": {
        const v = s.emailCapVerdict(raw.emailDays, today, e.liveSince);
        line = `${v.status} — ${v.reason} busiest ${v.busiest?.day} ${v.busiest?.total}/${v.cap}`;
        break;
      }
      case "second-page":
        line = handRead(e.liveSince, ["hello-tap-rate", "card-tap-rate"]);
        break;
      case "resource-chips":
        line = handRead(e.liveSince, ["chip-tap-rate"]);
        break;
      case "box-buy":
        line = handRead(e.liveSince, ["box-sales-per-100"]);
        break;
      case "premium-limits":
        line = handRead(e.liveSince, ["limit-sales"]);
        break;
      case "performance-starter":
        line = handRead(e.liveSince, ["starter-start-rate"]);
        break;
      case "formula-pages":
        line = handRead(e.liveSince, ["formula-indexed", "formula-signups"]);
        break;
      case "specific-offer":
        line = handRead(e.liveSince, ["specific-offer-checkout"]);
        break;
      case "paper-pages":
        line = handRead(e.liveSince, ["paper-signups", "paper-chatgpt-named"]);
        break;
      case "notes-titles":
        line = handRead(e.liveSince, ["notes-signups", "notes-chatgpt-named"]);
        break;
      case "practice-tests":
        line = handRead(e.liveSince, ["practice-tests-started", "practice-tests-answered"]);
        break;
      case "mock-together":
        line = handRead(e.liveSince, ["mock-together-sends", "mock-together-starts", "mock-together-signups"]);
        break;
      case "practice-friends":
        line = handRead(e.liveSince, ["practice-friend-sends", "practice-friend-starts", "practice-friend-signups", "practice-friend-finished-taps"]);
        break;
      case "pyq-wording":
        line = handRead(e.liveSince, ["pyq-wording-impressions"]);
        break;
      case "imat":
        line = handRead(e.liveSince, ["imat-students", "imat-page-views", "imat-foreign-share"]);
        break;
      case "ugc-net":
        line = handRead(e.liveSince, ["ugc-net-students", "ugc-net-passes"]);
        break;
      case "clat":
        line = handRead(e.liveSince, ["clat-students", "clat-passes"]);
        break;
      case "v-explain":
        line = handRead(e.liveSince, ["v-explain-students", "v-explain-similar-right"]);
        break;
      case "v-plan":
        line = handRead(e.liveSince, ["v-plan-students", "v-plan-days-done"]);
        break;
      case "v-progress":
        line = handRead(e.liveSince, ["v-progress-students", "v-progress-next-step"]);
        break;
      case "self-mark":
        line = handRead(e.liveSince, ["self-mark-tap-share", "self-mark-review-fixed"]);
        break;
      case "visual-solutions":
        line = handRead(e.liveSince, ["visual-finished", "visual-still"]);
        break;
      case "homework-tab":
        line = handRead(e.liveSince, ["homework-day-visitors"]);
        break;
      case "homework-progress":
        line = handRead(e.liveSince, []);
        break;
      case "v-premium-hourly":
        line = handRead(e.liveSince, ["v-hourly-stopped", "v-hourly-checkout"]);
        break;
      case "v-practice-hourly":
        // Read by hand (2026-12-22): the card's steps, passes paid from it, Practice sales, the cost guard.
        line = "by hand: scripts/chat/v-practice-hourly-readout.sql";
        break;
      case "v-pay-offer":
        line = handRead(e.liveSince, ["v-pay-offer-shown", "v-pay-offer-checkout"]);
        break;
      case "v-strategy":
        line = handRead(e.liveSince, ["v-strategy-answers", "v-strategy-no-data"]);
        break;
      case "v-finder":
        line = handRead(e.liveSince, ["v-false-not-found", "v-clarify-turns", "v-practice-after"]);
        break;
      case "ebook-store":
        // Live counts from the ebook tables, rendered on the page (lib/ebooks/readout).
        line = "live table on the page (ebook_purchases, ebook_print_interest, ebook_downloads)";
        break;
      case "learn":
        // Live counts from the Learn tables, rendered on the page (lib/learn/readout, migration 0193).
        line = "live counts on the page (learn_experiment_readout)";
        break;
      case "pass-price":
      case "pass-tiers":
        line = handRead(e.liveSince, ["price-weekly-revenue", "price-checkout-paid"]);
        break;
      case "answer-limit":
        line = handRead(e.liveSince, ["answer-limit-students", "answer-limit-return"]);
        break;
      case "v-reveal":
        line = handRead(e.liveSince, ["v-follow-up"]);
        break;
      case "tutor-interest":
        // Live counts from tutor_interest, rendered on the page (lib/tutor/readout).
        line = "live table on the page (tutor_interest)";
        break;
      case "tutor-price": {
        // Drive the page's own loader (lib/tutor/readout, migration 0223) so a broken column list fails here.
        const { loadTutorPriceReadout } = await import("../../src/lib/tutor/readout");
        const p = await loadTutorPriceReadout(db);
        const shown = p.arms.reduce((n, a) => n + a.shown, 0);
        line = `${shown} students shown a price, ${p.studentYesNotAsked} Yes not asked yet (tutor_interest)`;
        break;
      }
      case "chapter-fix":
        // Read by hand with the committed query (lib/drill/chapterFix).
        line = "by hand: scripts/drill/chapter-fix-readout.sql";
        break;
      case "board-path":
        // Read by hand with the path's own readout (lib/path).
        line = "by hand: npm run path:readout";
        break;
      case "fix-points":
        // Read by hand: fix_points_readout (migration 0245), before vs after.
        line = "by hand: npm run fix-points:readout";
        break;
      case "referrals":
        // Read by hand: referral_codes, share_events kind referral, referrals (migration 0249).
        line = "by hand: npm run referrals:readout";
        break;
      case "flashcards":
        // Read by hand in Vercel: flashcards_answer / flashcards_open, role student.
        line = "by hand: Vercel events flashcards_answer / flashcards_open (role student)";
        break;
      case "study-circle": {
        // study_circle_interest (migration 0247): seen, Yes, No, staff left out.
        const { loadStudyCircleReadout } = await import("../../src/lib/studyCircle/readout");
        const r = await loadStudyCircleReadout(db);
        line = `seen ${r.seen}, yes ${r.yes}, no ${r.no}; class 9-10 seen ${r.school.seen}, yes ${r.school.yes}`;
        break;
      }
      case "parent-pay":
        // Live steps and passes on /dashboard/sales (lib/sales/query loadParentLinks).
        line = "live card on /dashboard/sales (paywall_event parent_* steps, entitlements note parent_link:%)";
        break;
      case "why-not-buy":
        // Live answers on /dashboard/sales (lib/sales/query loadDeclines).
        line = "live table on /dashboard/sales (user_activity paywall_event step declined)";
        break;
      case "stuck-offer":
        // Read by hand: surface_viewed stuck_offer by action, then the student's next answers.
        line = "by hand: surface_viewed stuck_offer (shown, teach, easier, keep) and the next answers on the subtopic";
        break;
      case "checkout-contact":
        // Read by hand: paywall_event checkout_opened by metadata.hasContact, then razorpay entitlements.
        line = "by hand: checkout_opened by metadata.hasContact, and which of those students paid (baselines 23 of 51, 12 of 48)";
        break;
      case "checkout-return":
        // Read by hand: leavers who paid on a later day, and paywall_event gate return (shown, checkout_opened, dismissed).
        line = "by hand: leavers paying on a later day (baseline 12 of 83), and the gate=return chain shown > checkout > paid";
        break;
      case "checkout-followup":
        // Read by hand: listed leavers with a mobile (messaged) vs without (bar only), paid within 7 days.
        line = "by hand: scripts/billing/checkout-followup-readout.sql (baselines 2 of 26, 3 of 39)";
        break;
      case "welcome-exam-confirm":
        // Read by hand: student_profiles of new sign-ups, target_exams set and onboarded_at null, split by examFromPath(acq_landing).
        line = "by hand: new sign-ups with an exam (baseline 47%) and first screen left unanswered (baseline 35%), split by a guessable landing";
        break;
      case "exam-guess-card":
        // Read by its own script: npm run profile:infer-exams -- --report (student_exam_guesses, migration 0254).
        line = "by hand: profile:infer-exams --report, taps (Correct + Change) / card seen, and Change share of taps";
        break;
      case "review-traps":
        // Read by hand: surface_viewed review_traps by action (shown, expand, playbook).
        line = "by hand: surface_viewed review_traps by action";
        break;
      case "notes-drill-panel":
        // Read by hand: notes_drill steps, and opens followed by a bank answer within 30 minutes.
        line = "by hand: scripts/notes/notes-drill-readout.sql";
        break;
      case "repeat-line":
        // Read by hand: surface_viewed repeat_line by action and from, plus the 14-day fix rate of line-question misses.
        line = "by hand: surface_viewed repeat_line by action, and the 14-day fix rate (baseline 16.9%)";
        break;
      case "mock-before-start":
        // Read by hand: fair full attempts' skipped share, split by the card's line kind.
        line = "by hand: mock_attempts skipped share on fair full attempts, by blind-gain / rule-out / no-penalty paper";
        break;
      case "answer-limit-copy":
        // Read by hand: students shown the reveals wall, then checkout_opened from it and any pass bought after.
        line = "by hand: paywall_event gate reveals (shown, checkout_opened) and passes bought after";
        break;
      case "score-plan":
        // Read by hand: fair full-paper attempts, drill_started from score_plan/result within a day, next paper in 14 days.
        line = "by hand: drill_started from score_plan, and next full paper within 14 days";
        break;
      case "v-better-retry":
        // Read by hand: chat_interactions replies to a No (plain or naming a step), understood Yes against No.
        line = "by hand: chat_interactions understood on replies to a No";
        break;
      case "v-day-card":
        // Read by hand: surface_viewed v_day by student and day, taps, drill starts from v_day.
        line = "by hand: scripts/chat/day-card-readout.sql (v_day showings on 2+ days, drill starts from v_day)";
        break;
      case "v-teach-chapter":
        // Read by hand: teach_chapter shown/tap per place, and second messages in the chats a tap opened.
        line = "by hand: scripts/chat/teach-chapter-readout.sql (tap rate per place, second message after a tap)";
        break;
      case "v-learn-first":
        // Read by hand: Learn maps shown in V, and how many led to a lesson opened (2026-11-22).
        line = "by hand: scripts/chat/learn-first-readout.sql (lessons opened per Learn map shown)";
        break;
      case "v-checkin":
        // Read by hand: v_checkin steps, and practice the same day after the question.
        line = "by hand: scripts/chat/checkin-readout.sql (answer rate, practice that day)";
        break;
      case "v-exam-countdown":
        // Read by hand: v_day rows with metadata.exam, and starts from the card the same day.
        line = "by hand: scripts/chat/exam-countdown-readout.sql (starts from the card on countdown days)";
        break;
      case "v-gift":
        // Read by hand: surface_viewed v_gift steps (badge, shown, open, activate, pricing) by gift.
        line = "by hand: scripts/chat/gift-readout.sql (share of students shown the box who open it)";
        break;
      case "study-time-card":
        // Read by hand: surface_viewed study_time steps, and study_time on each suggested chapter in the 7 days after.
        line = "by hand: scripts/study-time/readout.sql (suggestion taps, and suggested chapters given 10+ min in 7 days)";
        break;
      case "v-step-chips":
        // Read by hand: step_by_step rows coded tap/explain/reply against stepped explanations, and Yes on Explain replies.
        line = "by hand: chat_interactions step_by_step (tap, explain, reply) and understood on Explain replies";
        break;
      case "v-step-by-step":
        // Read by hand: the step_by_step rows (migration 0252) against Ask V explanations of qualifying questions.
        line = "by hand: chat_interactions step_by_step (open, next, lost, done) and npm run v:learning";
        break;
      case "v-fix-line":
        // Read by hand: the v_chapter rows of the chapter-fix readout (views and drill starts).
        line = "by hand: scripts/drill/chapter-fix-readout.sql (v_chapter rows)";
        break;
      case "same-mistake":
        // Read by hand: the same query as the baseline, over the weeks since launch.
        line = "by hand: scripts/moments/same-mistake-readout.sql";
        break;
      case "install-app":
        // Read by hand: Vercel's app_opened / app_installed, and student_profiles.app_opened_at (migration 0255).
        line = "by hand: Vercel app_opened + student_profiles.app_opened_at";
        break;
      case "score-calculator":
        // Read by hand: Vercel's score_calc_* events, score_checks rows per sitting, signups landing on /score-calculator.
        line = "by hand: Vercel score_calc_check + score_checks per sitting + acq_landing /score-calculator";
        break;
      case "teacher-or-student":
        // Read by hand: answers, the answer rate per box and the behaviour rule's precision (migration 0258).
        line = "by hand: scripts/profile/teacher-student-readout.sql";
        break;
      case "blog-posts":
        // Read by hand: signups by the kind of article they landed on (migration 0263), and Search Console clicks.
        line = "by hand: scripts/blog/readout.sql + Search Console clicks on /blog and /exams/*/syllabus";
        break;
      case "v-intl":
        // Read by hand: international students' typed questions to V and second days (V on intl, 2026-11-19).
        line = "by hand: scripts/chat/v-intl-readout.sql";
        break;
      case "enem-interest":
        // Read by hand: target_exams containing 'enem', and their ENEM mock attempts / answers.
        line = "by hand: students with enem in target_exams, and their ENEM mocks and answers";
        break;
      case "gulf-price":
        // Read by hand: Gulf students' pass revenue (entitlements by signup_country) per Gulf signup.
        line = "by hand: entitlements amount_paise for Gulf signup_country students per Gulf signup";
        break;
      case "offline-classes":
        // Read by hand: class_interest leads (migration 0265), Pune vs other, on /dashboard/classes.
        line = "by hand: /dashboard/classes (class_interest, Pune leads in 4 weeks)";
        break;
      case "me-class-offer":
        // Read by hand: class_offer_answers (migration 0281) seen / Know more / Yes / No per card.
        line = "by hand: scripts/classes/me-offer-readout.sql";
        break;
      case "play-games":
        // Read by hand: play_round rows (migration 0267), players' study days before vs after the first round.
        line = "by hand: scripts/play/readout.sql + Vercel play_link_click / play_round_end";
        break;
      case "notes-visuals":
        // Read by hand: surface_viewed rows with surface visuals (page, open, practise, notes).
        line = "by hand: scripts/gallery/readout.sql + Vercel visuals_link_click";
        break;
      case "learn-header":
        // Read by hand: /learn visitors (site_events), page-started lessons (learn_visit), gallery openers after the move.
        line = "by hand: scripts/learn/header-readout.sql";
        break;
      case "learn-for-you":
        // Read by hand: learn_for_you_shown / _click (site_events) and Learn answers after a fix tap.
        line = "by hand: scripts/learn/for-you-readout.sql";
        break;
      case "partner-courses":
        // Read by hand: partner_course_clicks (migration 0269), different students per course, staff left out.
        line = "by hand: scripts/partner-courses/readout.sql";
        break;
      case "creators":
        // Read by hand: referrals.via_creator + purchases per creator (migration 0316); money via npm run creators -- report.
        line = "by hand: scripts/creators/readout.sql";
        break;
      case "question-pages":
        // Read by hand: ChatGPT signups landing on a question page (student_profiles.acq_landing), Bing Webmaster, GSC.
        line = "by hand: acq_landing under /questions with five segments + Bing Webmaster + GSC indexed";
        break;
      case "download-pass":
        // Read by hand: download-box offers shown, passes paid by scope and takings per student (migration 0303).
        line = "by hand: scripts/billing/download-pass-readout.sql";
        break;
      case "fix-checks":
        // Read by hand: drill answers with metadata.check (held/slipped) and drill completion within 2 hours.
        line = "by hand: scripts/drill/fix-checks-readout.sql";
        break;
      case "answer-or-skip":
        // Read by hand: who saw the card, Fix taps, and papers before vs after the first view.
        line = "by hand: scripts/performance/answer-or-skip-readout.sql";
        break;
      case "common-trap":
        // Read by hand: trap lines shown and whether those questions were fixed within 14 days.
        line = "by hand: scripts/questions/common-trap-readout.sql";
        break;
      case "pyqs-tab":
      case "pyqs-tab-2":
        // Read by hand: the split's two halves, PYQ answers capped at 50, taps by destination,
        // answers by page and page views by half (pyqs-tab-2).
        line = "by hand: scripts/pyqs/tab-split-readout.sql";
        break;
      case "practice-trial":
        // Read by hand: offers, activations and purchases after the 7-day trial (migration 0273).
        line = "by hand: scripts/billing/practice-trial-readout.sql";
        break;
      case "v-follow-up-loop":
        // Read by hand: v_followups against Ask V explanations (migration 0250, V_LEARNING_LOOP.md step 2).
        line = "by hand: npm run v:learning";
        break;
      case "v-next-question":
        // Read by hand: v_followups against Ask V explanations, plus the 30-minute answered guard (2026-12-08).
        line = "by hand: npm run v:learning";
        break;
      case "first-question":
        // Read by hand: day-one answered share and 7-day return per half, downloaders apart (2026-12-09).
        line = "by hand: scripts/growth/first-question-readout.sql";
        break;
      case "pdf-online-link":
        // Read by hand: 7-day answered share of free downloaders per half, PDF visits (2026-12-09).
        line = "by hand: scripts/growth/pdf-link-readout.sql";
        break;
      case "v-board-answer":
        // Read by hand: board answers after explanations of eligible questions, thumbs down, cost (migration 0286).
        line = "by hand: scripts/chat/board-answer-readout.sql";
        break;
      case "exam-rooms":
        // Read by hand: joiners, their return days vs matched non-joiners, messages a day (migration 0289).
        line = "by hand: scripts/rooms/readout.sql";
        break;
      case "homi-bhabha-score":
        // Read by hand: score_checks rows (calculator homi-bhabha, migration 0301) + Vercel score_calc_* (calc homi-bhabha).
        line = "by hand: score_checks where calculator = 'homi-bhabha' + Vercel score_calc_check/share";
        break;
      case "v-try-first":
        // Read by hand: the v_try_first steps and same-day right answers on the questions taken on (2026-12-15).
        line = "by hand: scripts/chat/try-first-readout.sql";
        break;
      case "v-ask-first":
        // Read by hand: the v_ask_first steps and "understood" on the reply to the working (2026-12-15).
        line = "by hand: scripts/chat/ask-first-readout.sql";
        break;
      case "v-remember-slip":
        // Read by hand: the v_slip steps and the next graded answer in the slip's topic (2026-12-15).
        line = "by hand: scripts/chat/remember-slip-readout.sql";
        break;
      case "v-photo":
        // Read by hand: public.v_photos over the window (photo questions, 0364, 2026-12-21).
        line = "by hand: scripts/chat/photo-readout.sql";
        break;
      case "v-noticed":
        // Read by hand: the v_noticed taps and slips fixed, with the card against before (0367, 2026-12-22).
        line = "by hand: scripts/chat/noticed-readout.sql";
        break;
      case "card-hint":
        // Read by hand: hint_open / hint_after and the card_hint steps (questions.hint, 0370, 2026-12-23).
        line = "by hand: scripts/growth/card-hint-readout.sql";
        break;
      case "card-step-by-step":
        // Read by hand: step_by_step_shown / _switch and step_check_answers (0374, 2026-12-23).
        line = "by hand: scripts/steps/readout.sql";
        break;
      case "v-student-brief":
        // Read by hand: per half (user id), back in 7 days, practice within 24 h, cost per answer (0381, 2026-12-26).
        line = "by hand: scripts/chat/brief-readout.sql";
        break;
      case "v-pass-talk":
        // Read by hand: per half (user id), checkout and purchase within a day of the limit (2026-12-29).
        line = "by hand: scripts/chat/pass-talk-readout.sql";
        break;
      case "v-comes-back":
        // Read by hand: per half (user id), the asked topic practised in 7 days, plus v_comebacks taps (0385, 2026-12-26).
        line = "by hand: scripts/chat/comeback-readout.sql";
        break;
      case "v-check-as-it-goes":
        // Read by hand: checks shown, picked and missed on chat_interactions (0373, 2026-12-23).
        line = "by hand: scripts/chat/check-readout.sql";
        break;
      case "question-page-try":
        // Read by hand: outside visits that start on a question page and go on, plus the answer / Next events (2026-12-24).
        line = "by hand: scripts/growth/question-page-try-readout.sql";
        break;
      case "ask-how-line":
        // Read by hand: the card line's shown / tell / later and V's window steps from it (0371, 2026-12-23).
        line = "by hand: scripts/chat/ask-how-readout.sql";
        break;
      case "ask-box-card":
        // Read by hand: the card box's shown / reasons / sent and the card's AI replies (2026-12-26).
        line = "by hand: scripts/chat/ask-box-readout.sql";
        break;
      case "study-with-v":
        line = "by hand: scripts/chat/study-readout.sql";
        break;
      case "v-knows-screen":
        line = "by hand: scripts/chat/knows-screen-readout.sql";
        break;
      case "v-basics-check":
        // Read by hand: the offer's answers, checks finished, and understood after a check against after Not now (2026-12-30).
        line = "by hand: scripts/chat/basics-check-readout.sql";
        break;
      case "feature-preview-ask-box":
        // Read by hand: each half's first-time box students and their box use; the popup's steps (2026-12-26).
        line = "by hand: scripts/chat/feature-preview-readout.sql";
        break;
      case "feature-preview-hint":
      case "feature-preview-step-by-step":
      case "feature-preview-fix-mistakes":
      case "feature-preview-photo-question":
      case "feature-preview-learn":
        // Read by hand: per feature, each half's first meetings and their use within 7 days (2026-12-26).
        line = "by hand: scripts/chat/feature-previews-readout.sql";
        break;
      case "signed-out-answers":
        // Read by hand: signups a day (auth.users) over India visitors (Vercel, country IN), weekly.
        line = "by hand: signups per 100 India visitors (auth.users + Vercel Analytics)";
        break;
      default: {
        // A new readout must be added here; this fails the typecheck until it is.
        const unhandled: never = e.readout;
        throw new Error(`unhandled readout ${String(unhandled)}`);
      }
    }
    console.log(`experiment ${e.id}: ${line}`);
  }
  console.log("OK — every invariant held.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
