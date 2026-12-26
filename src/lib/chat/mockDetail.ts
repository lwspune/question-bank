/**
 * V's mock_detail tool (V_SPEC.md step 3, owner 2026-12-26): "I scored 40 in my
 * mock, how do I proceed?" The student brief carries only the latest mock's
 * score; this gives V one mock in detail.
 *
 * Nothing new is computed. The route's loaders are the result page's own:
 * get_own_performance (the student's own login, no id taken) and
 * loadReportAndPlan (lib/mocks/findingsServer.ts: buildScorePlan +
 * buildMockReport, the "How to raise your score" card and the findings card).
 * So V and the result page can never give two numbers for one fact.
 *
 * Offered whenever the student_brief switch is not off, signed in or not, so
 * the cached tool list depends on the switch alone (the one-cache rule,
 * 2026-12-26). A student in the brief's other half (`off`) gets a pointer to
 * my_progress and nothing is read, so the v-student-brief experiment measures
 * the brief, memory and this tool together.
 *
 * Pure apart from the injected loaders. Spec: tests/chat-mock-detail.test.ts.
 */
import type { PerfAttempt, StudentPerformancePayload } from "@/lib/performance/types";
import { nextMockRule, type ScorePlan } from "@/lib/mocks/scorePlan";
import { formatMarks, formatWhere, type MockReport, type ReportQuestion } from "@/lib/email/mockReport";
import { displayMockTitle } from "@/lib/mocks/hub";
import type { VTool } from "./anthropic";
import { briefOn, type StudentBriefMode } from "./studentBrief";

export type MockFindings = { plan: ScorePlan | null; report: MockReport | null };

export type MockDetailLoaders = {
  loadPayload: () => Promise<StudentPerformancePayload | null>;
  loadFindings: (payload: StudentPerformancePayload, attempt: PerfAttempt) => Promise<MockFindings>;
};

export type MockDetailDeps =
  | { state: "signedOut" }
  | (MockDetailLoaders & {
      /** "on": this student gets the detail; "off": the brief's other half, nothing is read. */
      state: "on" | "off";
      onPaths?: (paths: string[]) => void;
    });

const MAX_TOPICS = 3;
const MAX_QUESTIONS = 3;
const MAX_LISTED = 5;

const SIGNED_OUT = "The student is signed out, so their mocks cannot be read. Tell them to sign in to see their mock results.";
const OFF =
  "Mock detail is not available for this student. Call my_progress for their latest mock score, and point them to /performance for each paper's full result.";
const UNAVAILABLE = "Their mock results are unavailable right now. Point them to /performance instead.";
const NO_MOCK =
  "They have not submitted a mock yet, so there is nothing to break down. Suggest a timed past paper at /mock, then come back to read it together.";

/**
 * The tool's deps for this request: none while the switch is off; otherwise offered to everyone (one cached
 * tool list), working only where the brief does (briefOn: the same half, so one experiment measures both).
 */
export function mockDetailDeps(
  mode: StudentBriefMode,
  userId: string | null,
  loaders: MockDetailLoaders
): MockDetailDeps | null {
  if (mode === "off") return null;
  if (!userId) return { state: "signedOut" };
  return { state: briefOn(mode, userId) ? "on" : "off", ...loaders };
}

/** Submitted or timed-out attempts with a score, newest first. */
export function gradedAttempts(attempts: readonly PerfAttempt[]): PerfAttempt[] {
  return attempts
    .filter((a) => a.status !== "in_progress" && a.score !== null && a.maxScore !== null)
    .sort((x, y) => (y.submittedAt ?? y.startedAt).localeCompare(x.submittedAt ?? x.startedAt));
}

// Words that name no particular mock: "my last mock", "the test".
const FILLER = new Set([
  "my", "the", "a", "an", "of", "in", "on", "for", "last", "latest", "recent", "mock", "mocks", "test", "tests",
  "paper", "papers", "exam", "attempt", "one", "this", "that", "i", "gave", "took", "wrote", "sat", "did",
]);
const PREVIOUS = new Set(["previous", "before", "earlier", "second", "prev"]);
const ROMAN: Record<string, string> = { "1": "i", "2": "ii", "3": "iii" };

function words(s: string): string[] {
  return s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

function wordMatches(word: string, hay: readonly string[]): boolean {
  if (/^\d+$/.test(word)) return hay.includes(word) || (ROMAN[word] !== undefined && hay.includes(ROMAN[word]));
  const stems = word.length > 3 && word.endsWith("s") ? [word, word.slice(0, -1)] : [word];
  return hay.some((h) => stems.some((s) => h.startsWith(s)));
}

/** The mock the student means: the newest matching their words, the latest when they name none. */
export function pickAttempt(attempts: readonly PerfAttempt[], which: string): { attempt: PerfAttempt | null; graded: PerfAttempt[] } {
  const graded = gradedAttempts(attempts);
  const all = words(which);
  const previous = all.some((w) => PREVIOUS.has(w));
  const named = all.filter((w) => !FILLER.has(w) && !PREVIOUS.has(w));
  const pool = named.length === 0
    ? graded
    : graded.filter((a) => {
        const hay = words(`${a.mockTitle} ${a.examName} ${a.paperCode} ${a.pyqYear ?? ""}`);
        return named.every((w) => wordMatches(w, hay));
      });
  return { attempt: pool[previous ? 1 : 0] ?? null, graded };
}

function istDay(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso));
}

function resultPath(a: PerfAttempt): string {
  return `/mock/attempt/${a.attemptId}/result`;
}

function listedMock(a: PerfAttempt): string {
  return `${displayMockTitle(a.mockTitle)} (${a.submittedAt ? istDay(a.submittedAt) : "not submitted"})`;
}

function questionList(qs: readonly ReportQuestion[]): string {
  return qs
    .slice(0, MAX_QUESTIONS)
    .map((q) => {
      const facts = [formatWhere(q)];
      if (q.peerPct !== null) facts.push(`${q.peerPct}% of students got it right`);
      if (q.secs > 0) facts.push(`${q.secs} s`);
      return `Q${q.position} (${facts.join("; ")})`;
    })
    .join(", ");
}

function strategyLine(plan: ScorePlan): string | null {
  const s = plan.strategy;
  if (!s) return null;
  if (s.kind === "never_blank") return `Blanks: ${plan.examName} has no negative marking, and they left ${s.blanks} blank (${formatMarks(s.marksAtStake)} marks given away).`;
  const base = `Guessing: an answer gains marks here when right more than 1 time in ${s.breakEvenOneIn}; they were right ${s.accuracyPct}% of the time`;
  const fast = s.fastTotal >= 10 ? `, and right ${s.fastRight} of ${s.fastTotal} quick answers (net ${s.fastNet >= 0 ? "+" : ""}${formatMarks(s.fastNet)} marks)` : "";
  if (s.kind === "fewer_guesses") return `${base}${fast}. Answers below that cost ${formatMarks(s.marksAtStake)} marks.`;
  if (s.kind === "attempt_more") return `${base}${fast}. They left ${s.seenBlank} questions they looked at blank: answering ones where they can rule out an option pays.`;
  return `${base}${fast}. Keep attempting.`;
}

/** What V reads back: the result page's findings for one mock, short lists only. */
export function mockDetailText(a: PerfAttempt, f: MockFindings, _now: Date = new Date()): string {
  const score = a.score ?? 0;
  const max = a.maxScore ?? 0;
  const pct = max > 0 ? Math.round((score / max) * 100) : 0;
  const lines = [
    `Mock: ${displayMockTitle(a.mockTitle)} (${a.examName}), ${a.submittedAt ? `submitted ${istDay(a.submittedAt)}` : "not submitted"}. Score: ${formatMarks(score)} of ${formatMarks(max)} (${pct}%).`,
  ];
  const { plan, report } = f;
  if (!plan && !report) {
    lines.push("The detailed breakdown is unavailable right now; send them to the full result page for it.");
  }
  if (plan) {
    if (plan.progress) {
      const d = plan.progress.delta;
      const where = plan.progress.kind === "same_paper" ? "their last try at this paper" : `their previous ${plan.examName} paper`;
      lines.push(`Change: ${d >= 0 ? "+" : ""}${formatMarks(d)} marks on ${where} (${formatMarks(plan.progress.previous)} then).`);
    }
    if (plan.sections.length > 0) {
      lines.push(
        `Sections: ${plan.sections
          .map((s) => `${s.section}: ${s.questions} questions, ${s.right} right, ${s.wrong} wrong, ${s.blank} blank, ${Math.round(s.mins)} min`)
          .join("; ")}.`
      );
    }
    if (plan.wentWell) lines.push(`Went well: ${plan.wentWell.section}, ${plan.wentWell.right} of ${plan.wentWell.answered} right in ${Math.round(plan.wentWell.mins)} min.`);
    if (plan.headlineGain > 0) lines.push(`Within reach next time (the result page's estimate): about ${formatMarks(plan.headlineGain)} marks.`);
    if (plan.easy) {
      const where = plan.easy.bySection.map((b) => `${b.section} ${b.count}`).join(", ");
      lines.push(`Easy questions missed: ${plan.easy.count}, about ${formatMarks(plan.easy.gain)} marks${where ? ` (${where})` : ""}.`);
    }
  }
  if (report) {
    if (report.easyWrong.length > 0) lines.push(`Easy ones they got wrong: ${questionList(report.easyWrong)}.`);
    if (report.easyLeft.length > 0) lines.push(`Left blank: ${questionList(report.easyLeft)}.`);
  }
  if (plan) {
    if (plan.time) {
      const t = plan.time;
      lines.push(
        `Time: ${Math.round(t.mins)} of ${Math.round(t.totalMins)} min on ${t.section}, ${t.secsPerQ} s a question against the ${t.paperSecsPerQ} s the paper allows; ${t.slowWrong} slow answers were still wrong (${Math.round(t.slowWrongMins)} min).`
      );
    }
    if (plan.topics.length > 0) {
      lines.push(
        `Chapters that cost most marks: ${plan.topics
          .slice(0, MAX_TOPICS)
          .map((t) => `${t.chapter} (${t.right} of ${t.asked} right, ${formatMarks(t.marksLost)} marks lost)`)
          .join(", ")}.`
      );
    }
    const strategy = strategyLine(plan);
    if (strategy) lines.push(strategy);
  }
  if (report?.pacing) lines.push(`Never reached: ${report.pacing.neverReached} questions (${formatMarks(report.pacing.marksLeft)} marks).`);
  const rule = plan ? nextMockRule(plan) : null;
  if (rule) lines.push(`The result page's rule: ${rule}.`);
  lines.push(`Pages: full result ${resultPath(a)}; practise their wrong answers at /drill.`);
  lines.push(
    "How to use this: lead with what went well, then the one or two changes worth the most marks. Use only these numbers, do not list every line, and never compare them with other students."
  );
  return lines.join("\n");
}

export function mockDetailTool(deps: MockDetailDeps): VTool {
  return {
    name: "mock_detail",
    description:
      "One of this student's own mocks in detail: score, sections, chapters and easy questions that cost marks, time, blanks, the result page's advice. For why a mock went as it did or what to do next. which: words naming it, empty for the latest.",
    input_schema: {
      type: "object",
      properties: { which: { type: "string" } },
    },
    // A student's own results: not kept with the reply (like my_progress).
    logResult: false,
    run: async (input) => {
      if (deps.state === "signedOut") return SIGNED_OUT;
      if (deps.state === "off") return OFF;
      const which = typeof (input as { which?: unknown } | null)?.which === "string" ? (input as { which: string }).which : "";
      let payload: StudentPerformancePayload | null;
      try {
        payload = await deps.loadPayload();
      } catch (err) {
        console.error("V: mock_detail read failed", err);
        return UNAVAILABLE;
      }
      if (!payload) return SIGNED_OUT;
      const { attempt, graded } = pickAttempt(payload.attempts, which);
      if (graded.length === 0) return NO_MOCK;
      if (!attempt) {
        const listed = graded.slice(0, MAX_LISTED).map(listedMock).join("; ");
        return `No submitted mock of theirs matches "${which}". Their recent mocks: ${listed}. Ask which one they mean, or call again with no words for the latest.`;
      }
      let findings: MockFindings = { plan: null, report: null };
      try {
        findings = await deps.loadFindings(payload, attempt);
      } catch (err) {
        console.error("V: mock_detail findings failed", err);
      }
      deps.onPaths?.([resultPath(attempt), "/drill"]);
      // The others ride along, so a question about a different paper gets a second call, not "no such mock".
      const others = graded.filter((a) => a.attemptId !== attempt.attemptId).slice(0, MAX_LISTED - 1);
      const text = mockDetailText(attempt, findings);
      if (others.length === 0) return text;
      return `${text}\nTheir other recent mocks: ${others.map(listedMock).join("; ")}. If the student meant one of these, call again with words naming it.`;
    },
  };
}
