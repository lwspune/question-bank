/**
 * Email bodies. Pure — no I/O — unit-tested in tests/email-templates.test.ts.
 *
 * Conventions carried over from the sibling English AI Tutor's v9 rewrite:
 *  - ALWAYS send text alongside HTML. Their note calls the plain-text
 *    alternative "the biggest deliverability win per Resend guidance".
 *  - Personalise the subject with a name + a real data hook (the score), not a
 *    generic "your practice is waiting" — which reads as a guilt-trip.
 *  - Inline styles only; no external CSS, no images, no tracking pixel.
 *
 * What we do that they don't: escape every interpolated value. `name` comes from
 * OAuth metadata (user-controlled) and lands inside HTML — unescaped it's an
 * injection vector into whatever renders the mail.
 *
 * Voice: PYQ Vault is the public brand (never "LWS" — that's the tenant org name
 * and is staff-surface only). Short, honest, specific. The ask names the real
 * time cost up front rather than hiding it.
 */
import { CONTACT_EMAIL, SITE_URL } from "@/lib/brand";
import { formatMarks, formatWhere, type MockReport } from "./mockReport";
import type { Recipient } from "./recommend";
import type { DueSummary } from "./dueNudge";
import type { Loop } from "@/lib/education/howItWorks";
import { INVITE_LINES } from "@/lib/education/classroomScript";
import { drillHref } from "@/lib/drill/from";
import type { ExamEntry } from "@/lib/exam/examContext";
import { INTL_ORIGIN } from "@/lib/sites/intl";


/**
 * A CTA href: through /api/e/<token> when the send has a click token, else
 * direct. `origin` is the site the student uses: www by default, intl for an
 * intl.pyqvault.com student (the click route is shared by both hosts).
 */
function ctaHref(path: string, clickToken: string | undefined, origin: string = SITE_URL): string {
  return clickToken ? `${origin}/api/e/${clickToken}?to=${encodeURIComponent(path)}` : `${origin}${path}`;
}

/** Replies go to a real, monitored mailbox. `EMAIL_FROM` is a send-only address
 *  on the verified domain and has no inbox — without this, a student hitting
 *  Reply just bounces. The sibling English AI Tutor invites replies for exactly
 *  this reason: a student who can't sign in has no other channel to reach you.
 *
 *  BRAND: this address is student-facing (it's what their mail client shows on
 *  Reply), so it must carry the PYQ Vault brand — NOT the tenant-org address,
 *  which belongs to staff-gated surfaces only. Shares the ONE public-contact
 *  const with the Footer / /privacy / the report dialogs: four copy-pasted
 *  literals are exactly how that address drifted off-brand in the first place. */
export const REPLY_TO = CONTACT_EMAIL;

export const BRAND = "PYQ Vault";
export const ACCENT = "#1d4ed8"; // the logo's royal blue — the brand fill (globals.css --brand)
export const INK = "#334155";
export const MUTED = "#64748b";

export type BuiltEmail = {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
  headers: Record<string, string>;
};

/** Neutralise HTML-significant characters in interpolated values. */
export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** "2 hours 30 min" — the honest time cost of the ask. */
export function formatDuration(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.round((secs % 3600) / 60);
  if (h && m) return `${h} hour${h === 1 ? "" : "s"} ${m} min`;
  if (h) return `${h} hour${h === 1 ? "" : "s"}`;
  return `${m} min`;
}

/** First name only — "Hi Asha" reads human; "Hi asha@gmail.com" doesn't.
 *  ~26% of students have no name, in which case we greet them without one. */
export function greetingName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "";
  // displayName() falls back to the email / "(no name)" — neither is a name.
  if (!first || first.includes("@") || first.startsWith("(")) return "";
  return first;
}

export function buildEmail(r: Recipient, unsubscribeToken: string, clickToken?: string): BuiltEmail {
  const mockUrl = ctaHref(`/mock/${r.mock.slug}`, clickToken);
  const unsubUrl = `${SITE_URL}/unsubscribe/${unsubscribeToken}`;
  const oneClickUrl = `${SITE_URL}/api/unsubscribe/${unsubscribeToken}`;
  const who = greetingName(r.name);
  const shape = `${r.mock.totalQuestions} questions, ${formatDuration(r.mock.durationSecs)}`;

  const { subject, lead } = r.kind === "next_mock" ? nextMockCopy(r, who) : firstMockCopy(who);

  const cta = r.kind === "next_mock" ? "Start this paper" : "Start your first mock";

  const text = [
    who ? `Hi ${who},` : "Hi,",
    "",
    lead,
    "",
    `${r.mock.title}: ${shape}, timed and auto-graded.`,
    // Carry the CTA the HTML renders as a button: the text body is a real
    // alternative, not a degraded one, and a bare URL with no label is worse.
    `${cta}: ${mockUrl}`,
    "",
    "It's a real past paper, served exactly as it was set. You get a score, a section split, and every question reviewable with the solution.",
    "",
    "Stuck, or can't sign in? Just reply to this email. A person reads every reply.",
    "",
    `— ${BRAND}`,
    "",
    "---",
    `Don't want these emails? Unsubscribe: ${unsubUrl}`,
  ].join("\n");

  const html = `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;color:${INK};line-height:1.55">
  <p style="margin:0 0 16px">${who ? `Hi ${escapeHtml(who)},` : "Hi,"}</p>
  <p style="margin:0 0 16px">${escapeHtml(lead)}</p>
  <div style="border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin:0 0 20px">
    <p style="margin:0 0 4px;font-weight:600;color:#0f172a">${escapeHtml(r.mock.title)}</p>
    <p style="margin:0;color:${MUTED};font-size:14px">${escapeHtml(shape)}, timed and auto-graded</p>
  </div>
  <p style="margin:0 0 24px">
    <a href="${mockUrl}" style="background:${ACCENT};color:#fff;text-decoration:none;padding:11px 20px;border-radius:6px;display:inline-block;font-weight:600">${cta}</a>
  </p>
  <p style="margin:0 0 16px;color:${MUTED};font-size:14px">It's a real past paper, served exactly as it was set. You get a score, a section split, and every question reviewable with the solution.</p>
  <p style="margin:0 0 24px;color:${MUTED};font-size:14px">Stuck, or can&#39;t sign in? Just reply to this email. A person reads every reply.</p>
  <p style="margin:0 0 24px">— ${BRAND}</p>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:0 0 12px">
  <p style="margin:0;color:#94a3b8;font-size:12px">
    Don't want these emails? <a href="${unsubUrl}" style="color:#94a3b8">Unsubscribe</a>.
  </p>
</div>`;

  return {
    subject,
    text,
    html,
    replyTo: REPLY_TO,
    headers: {
      // RFC 8058 one-click. Gmail/Outlook render a native unsubscribe control
      // and reward it with better placement; it also gives people an exit that
      // doesn't depend on them finding the footer link.
      "List-Unsubscribe": `<${oneClickUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

function nextMockCopy(r: Recipient, who: string): { subject: string; lead: string } {
  if (r.lastScore) {
    const { score, maxScore, mockTitle } = r.lastScore;
    const pretty = `${round(score)}/${round(maxScore)}`;
    return {
      subject: who ? `${pretty} last time, ${who}. Ready for the next paper?` : `${pretty} last time. Ready for the next paper?`,
      lead: `You scored ${pretty} on ${mockTitle}. Here's the next paper you haven't sat yet.`,
    };
  }
  return {
    subject: who ? `Your next NDA paper is ready, ${who}` : "Your next NDA paper is ready",
    lead: "Here's the next past paper you haven't sat yet.",
  };
}

function firstMockCopy(who: string): { subject: string; lead: string } {
  return {
    subject: who ? `${who}, your first NDA mock is waiting` : "Your first NDA mock is waiting",
    lead: "You've got an account but haven't sat a mock yet. The fastest way to find out where you actually stand is one real past paper, under the clock.",
  };
}

/** Scores are numeric(…) — drop a trailing .00 but keep a real fraction. */
function round(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, "");
}

// ── batch invites (migration 0084) ───────────────────────────────────────────

export type InviteEmailInput = {
  /** The inviting institute, from organizations.name. See the BRAND note below. */
  orgName: string;
  batchName: string;
  /** Absolute URL of the page where the invite is accepted or declined. */
  actionUrl: string;
};

/**
 * "X invited you to their batch" — transactional, sent on a teacher's action.
 *
 * BRAND EXCEPTION, DELIBERATE. Everywhere else the tenant org name is a
 * staff-gated string and a student never sees it (see CLAUDE.md). Here it MUST
 * appear: the student is being asked to let a specific institute see their exam
 * results, and consent that cannot name the party is not consent. PYQ Vault
 * remains the sender brand; the org is named as the inviter, not as the product.
 *
 * DELIBERATELY THIN. A mistyped address reaches a stranger, so this discloses
 * the institute, the batch name and nothing else — no student name, no scores,
 * no hint about whether the address has an account here. It ends with an
 * explicit ignore path so a wrong recipient has an action that is not "accept".
 *
 * NOT unsubscribable, and that is correct: this is a one-off transactional
 * message a human requested, not a campaign. `email_opt_out` gates the mock
 * recommendation run and does not apply.
 */
export function buildBatchInviteEmail(input: InviteEmailInput): BuiltEmail {
  const { orgName, batchName, actionUrl } = input;
  const subject = `${orgName} invited you to ${batchName} on ${BRAND}`;

  const text = [
    "Hi,",
    "",
    `${orgName} has invited you to join their batch "${batchName}" on ${BRAND}.`,
    "",
    "If you accept, their teachers will be able to see your mock test results.",
    "You can leave the batch at any time, which stops that.",
    "",
    // The loop, in three lines (STUDENT_EDUCATION_SPEC.md slice 2). Generic by
    // design — see the THIN note above; these disclose nothing about the reader.
    "Once you are in:",
    ...INVITE_LINES.map((l, i) => `${i + 1}. ${l}`),
    "",
    `Accept or decline: ${actionUrl}`,
    "",
    `Don't recognise ${orgName}? Ignore this email. Nothing happens unless you accept.`,
    "",
    `— ${BRAND}`,
  ].join("\n");

  const html = `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;color:${INK};line-height:1.55">
  <p style="margin:0 0 16px">Hi,</p>
  <p style="margin:0 0 16px"><strong>${escapeHtml(orgName)}</strong> has invited you to join their batch &ldquo;${escapeHtml(batchName)}&rdquo; on ${BRAND}.</p>
  <p style="margin:0 0 12px">If you accept, their teachers will be able to see your mock test results. You can leave the batch at any time, which stops that.</p>
  <p style="margin:0 0 4px;color:${MUTED};font-size:14px">Once you are in:</p>
  <ol style="margin:0 0 20px;padding-left:20px;color:${MUTED};font-size:14px">
${INVITE_LINES.map((l) => `    <li>${escapeHtml(l)}</li>`).join("\n")}
  </ol>
  <p style="margin:0 0 24px">
    <a href="${actionUrl}" style="background:${ACCENT};color:#fff;text-decoration:none;padding:11px 20px;border-radius:6px;display:inline-block;font-weight:600">Accept or decline</a>
  </p>
  <p style="margin:0 0 24px;color:${MUTED};font-size:14px">Don&#39;t recognise ${escapeHtml(orgName)}? Ignore this email. Nothing happens unless you accept.</p>
  <p style="margin:0">— ${BRAND}</p>
</div>`;

  return { subject, text, html, replyTo: REPLY_TO, headers: {} };
}

// ── per-attempt mock report (migration 0110) ─────────────────────────────────

export type MockReportEmailInput = {
  report: MockReport;
  /** OAuth display name, or "" — greetingName handles both. */
  name: string;
  unsubscribeToken: string;
  /** email_sends.click_token (migration 0122); absent on a sample. */
  clickToken?: string;
};

/** "1 min 20s" — a dwell reading, where the seconds matter. */
export function formatDwell(secs: number): string {
  if (secs <= 0) return "";
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return m ? `${m} min ${s}s` : `${s}s`;
}

/** Re-exported shape of the core's formatter — see mockReport.formatWhere. */
const where = formatWhere;

/** The peer line, only when there IS peer evidence. Absent evidence says
 *  nothing — it must never render as "0% of students got this right". */
function peerLine(peerPct: number | null): string {
  return peerPct === null ? "" : ` (${peerPct}% of students got this right)`;
}

/** Re-exported shape of the core's formatter — see mockReport.formatMarks. */
const marks = formatMarks;

/**
 * The report a student gets after each graded mock.
 *
 * WHY THIS IS GROWTH-FRAMED AND NOT A SCORECARD: the engagement gate in
 * CLAUDE.md forbids a bare score, and the result screen already showed them one
 * the moment they submitted. What this email adds is DELIBERATE PRACTICE — the
 * specific things to fix, named — which is the only reason it is worth an
 * inbox. The score appears once, as context for the findings, never as the
 * point.
 *
 * WHY EASY-WRONG LEADS: it is the section with the least ambiguity and the most
 * recoverable marks. A HARD question they lost is a study project; an EASY one
 * they lost is a habit, and habits move next week's score.
 *
 * SECTIONS DISAPPEAR RATHER THAN RENDER EMPTY. A paper where they left nothing
 * blank should not be told "you left 0 questions blank" — a section with no
 * content is a section with no business being in the email.
 */
export function buildMockReportEmail(input: MockReportEmailInput): BuiltEmail {
  const { report: r, name, unsubscribeToken, clickToken } = input;
  const who = greetingName(name);
  const resultUrl = ctaHref(`/mock/attempt/${r.attemptId}/result`, clickToken);
  const perfUrl = ctaHref("/performance", clickToken);
  const unsubUrl = `${SITE_URL}/unsubscribe/${unsubscribeToken}`;
  const oneClickUrl = `${SITE_URL}/api/unsubscribe/${unsubscribeToken}`;

  const scoreLine = `${round(r.score)}/${round(r.maxScore)} (${r.pct}%): ${r.correct} right, ${r.wrong} wrong, ${r.seenBlank} left blank`;

  // A COUNT CLAIM HAS TO SURVIVE ITS OWN EDGE CASES, and this one is the first
  // thing a student reads. One finding is "1 thing"; and a report carried by
  // pacing alone has findings worth sending but none of a countable kind, so it
  // falls back to the count-free subject rather than promising "0 things to fix".
  const fixes = r.easyWrong.length || r.subtopics.length;
  const tail = fixes > 0 ? `${fixes} thing${fixes === 1 ? "" : "s"} to fix` : "what to fix";
  const subject = who
    ? `${who}, ${round(r.score)}/${round(r.maxScore)} on ${r.mockTitle}: ${tail}`
    : `${round(r.score)}/${round(r.maxScore)} on ${r.mockTitle}: what to fix`;

  // ── plain text ────────────────────────────────────────────────────────────
  const t: string[] = [who ? `Hi ${who},` : "Hi,", "", `You finished ${r.mockTitle}.`, scoreLine, ""];

  if (r.easyWrong.length) {
    t.push(`EASY MARKS YOU DROPPED (${r.easyWrong.length})`);
    for (const q of r.easyWrong) t.push(`  Q${q.position} · ${where(q)}${peerLine(q.peerPct)}`);
    t.push("");
  }
  if (r.easyLeft.length) {
    t.push(`EASY ONES YOU LOOKED AT AND LEFT (${r.easyLeft.length})`);
    for (const q of r.easyLeft) {
      const dwell = formatDwell(q.secs);
      t.push(`  Q${q.position} · ${where(q)}${dwell ? ` (you spent ${dwell} on it)` : ""}`);
    }
    t.push("");
  }
  if (r.pacing) {
    t.push("PACING");
    t.push(
      `  You never reached ${r.pacing.neverReached} questions, worth ${marks(r.pacing.marksLeft)} marks you didn't get a shot at. That's the clock, not the syllabus.`
    );
    t.push("");
  }
  if (r.subtopics.length) {
    t.push("WHERE YOUR NEXT MARKS ARE");
    t.push("  Across every paper you've sat, not just this one:");
    for (const s of r.subtopics) {
      const acc = s.accuracy === null ? "" : ` (you're at ${s.accuracy}% over ${s.judged} questions)`;
      t.push(`  ${s.chapter} · ${s.subtopic}: about ${marks(s.gap)} marks${acc}`);
    }
    t.push("");
  }

  t.push(
    `Every question, with the solution: ${resultUrl}`,
    `Your full performance across all papers: ${perfUrl}`,
    "",
    "Reply to this email if something looks wrong. A person reads every reply.",
    "",
    `— ${BRAND}`,
    "",
    "---",
    `Don't want these? Unsubscribe: ${unsubUrl}`
  );

  // ── html ──────────────────────────────────────────────────────────────────
  const card = (title: string, body: string) => `
  <div style="border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin:0 0 14px">
    <p style="margin:0 0 10px;font-weight:600;color:#0f172a;font-size:14px">${escapeHtml(title)}</p>
    ${body}
  </div>`;

  const qRow = (q: MockReport["easyWrong"][number], showDwell: boolean) => {
    const dwell = showDwell ? formatDwell(q.secs) : "";
    const tail = showDwell
      ? dwell
        ? `<span style="color:${MUTED}"> (you spent ${escapeHtml(dwell)} on it)</span>`
        : ""
      : q.peerPct === null
        ? ""
        : `<span style="color:${MUTED}"> (${q.peerPct}% of students got this right)</span>`;
    return `<p style="margin:0 0 8px;font-size:14px"><strong style="color:#0f172a">Q${q.position}</strong> &middot; ${escapeHtml(where(q))}${tail}</p>`;
  };

  const sections: string[] = [];

  if (r.easyWrong.length) {
    sections.push(
      card(`Easy marks you dropped (${r.easyWrong.length})`, r.easyWrong.map((q) => qRow(q, false)).join(""))
    );
  }
  if (r.easyLeft.length) {
    sections.push(
      card(`Easy ones you looked at and left (${r.easyLeft.length})`, r.easyLeft.map((q) => qRow(q, true)).join(""))
    );
  }
  if (r.pacing) {
    sections.push(
      card(
        "Pacing",
        `<p style="margin:0;font-size:14px">You never reached <strong>${r.pacing.neverReached} questions</strong>, worth ${escapeHtml(marks(r.pacing.marksLeft))} marks you didn&#39;t get a shot at. That&#39;s the clock, not the syllabus.</p>`
      )
    );
  }
  if (r.subtopics.length) {
    sections.push(
      card(
        "Where your next marks are",
        `<p style="margin:0 0 10px;color:${MUTED};font-size:13px">Across every paper you&#39;ve sat, not just this one.</p>` +
          r.subtopics
            .map((s) => {
              const acc =
                s.accuracy === null
                  ? ""
                  : `<span style="color:${MUTED}"> (you&#39;re at ${s.accuracy}% over ${s.judged} questions)</span>`;
              return `<p style="margin:0 0 8px;font-size:14px"><strong style="color:#0f172a">${escapeHtml(marks(s.gap))} marks</strong> &middot; ${escapeHtml(s.chapter)} &middot; ${escapeHtml(s.subtopic)}${acc}</p>`;
            })
            .join("")
      )
    );
  }

  const html = `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;color:${INK};line-height:1.55">
  <p style="margin:0 0 16px">${who ? `Hi ${escapeHtml(who)},` : "Hi,"}</p>
  <p style="margin:0 0 4px">You finished <strong>${escapeHtml(r.mockTitle)}</strong>.</p>
  <p style="margin:0 0 20px;color:${MUTED};font-size:14px">${escapeHtml(scoreLine)}</p>
  ${sections.join("\n")}
  <p style="margin:0 0 12px">
    <a href="${resultUrl}" style="background:${ACCENT};color:#fff;text-decoration:none;padding:11px 20px;border-radius:6px;display:inline-block;font-weight:600">Every question, with the solution</a>
  </p>
  <p style="margin:0 0 24px;font-size:14px">
    <a href="${perfUrl}" style="color:${ACCENT}">Your full performance across all papers &rarr;</a>
  </p>
  <p style="margin:0 0 24px;color:${MUTED};font-size:14px">Reply to this email if something looks wrong. A person reads every reply.</p>
  <p style="margin:0 0 24px">— ${BRAND}</p>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:0 0 12px">
  <p style="margin:0;color:#94a3b8;font-size:12px">
    Don&#39;t want these? <a href="${unsubUrl}" style="color:#94a3b8">Unsubscribe</a>.
  </p>
</div>`;

  return {
    subject,
    text: t.join("\n"),
    html,
    replyTo: REPLY_TO,
    headers: {
      "List-Unsubscribe": `<${oneClickUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

// ── the due-queue nudge (ENGAGEMENT_SPEC.md C2) ──────────────────────────────

export type DueNudgeEmailInput = {
  /** OAuth display name, or "" — greetingName handles both. */
  name: string;
  summary: DueSummary;
  unsubscribeToken: string;
  /** email_sends.click_token (migration 0122); absent on a sample. */
  clickToken?: string;
};

/** "Trigonometry (2), Vectors (1)" — at most three named, the rest counted. */
function chapterList(summary: DueSummary): string {
  const named = summary.chapters.slice(0, 3).map((c) => `${c.chapter} (${c.count})`);
  const rest = summary.chapters.length - 3;
  return rest > 0 ? `${named.join(", ")} and ${rest} more chapter${rest === 1 ? "" : "s"}` : named.join(", ");
}

/**
 * The nudge a student gets when mistakes are waiting in the drill.
 *
 * CONTENT-LED, NEVER ABSENCE-LED. The subject is the top chapter and its
 * count; the body lists the chapters and says what a drill costs (five
 * questions, about a minute each). Nothing in it refers to the days they have
 * been away, because the sibling English AI Tutor measured that framing as a
 * guilt trip, and because a student who has been away has not done anything
 * wrong. The selector guarantees there is always something to name.
 */
export function buildDueNudgeEmail(input: DueNudgeEmailInput): BuiltEmail {
  const { name, summary, unsubscribeToken, clickToken } = input;
  const who = greetingName(name);
  const top = summary.chapters[0] ?? { chapter: "your mock", count: summary.total };
  const drillUrl = ctaHref(drillHref("email"), clickToken);
  const unsubUrl = `${SITE_URL}/unsubscribe/${unsubscribeToken}`;
  const oneClickUrl = `${SITE_URL}/api/unsubscribe/${unsubscribeToken}`;

  const topLine = `${top.count} ${top.chapter} question${top.count === 1 ? "" : "s"} ${top.count === 1 ? "is" : "are"} waiting`;
  const subject = summary.total > top.count ? `${topLine} (${summary.total} in all)` : topLine;

  const total = summary.total;
  const lead = `${total} question${total === 1 ? "" : "s"} you got wrong in a timed test ${total === 1 ? "is" : "are"} waiting to be fixed:`;
  const list = chapterList(summary);
  const how = "Five at a time, about a minute each. A question you get right goes quiet; one you get wrong comes back round.";

  const text = [
    who ? `Hi ${who},` : "Hi,",
    "",
    lead,
    `  ${list}`,
    "",
    how,
    `Fix them: ${drillUrl}`,
    "",
    "Reply to this email if something looks wrong. A person reads every reply.",
    "",
    `— ${BRAND}`,
    "",
    "---",
    `Don't want these? Unsubscribe: ${unsubUrl}`,
  ].join("\n");

  const html = `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;color:${INK};line-height:1.55">
  <p style="margin:0 0 16px">${who ? `Hi ${escapeHtml(who)},` : "Hi,"}</p>
  <p style="margin:0 0 8px">${escapeHtml(lead)}</p>
  <div style="border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin:0 0 20px">
    <p style="margin:0;font-weight:600;color:#0f172a">${escapeHtml(list)}</p>
  </div>
  <p style="margin:0 0 20px;color:${MUTED};font-size:14px">${escapeHtml(how)}</p>
  <p style="margin:0 0 24px">
    <a href="${drillUrl}" style="background:${ACCENT};color:#fff;text-decoration:none;padding:11px 20px;border-radius:6px;display:inline-block;font-weight:600">Fix them</a>
  </p>
  <p style="margin:0 0 24px;color:${MUTED};font-size:14px">Reply to this email if something looks wrong. A person reads every reply.</p>
  <p style="margin:0 0 24px">— ${BRAND}</p>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:0 0 12px">
  <p style="margin:0;color:#94a3b8;font-size:12px">
    Don&#39;t want these? <a href="${unsubUrl}" style="color:#94a3b8">Unsubscribe</a>.
  </p>
</div>`;

  return {
    subject,
    text,
    html,
    replyTo: REPLY_TO,
    headers: {
      "List-Unsubscribe": `<${oneClickUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

export type WelcomeEmailInput = {
  name: string;
  /** The loop for the student's primary exam (lib/education/howItWorks.ts). */
  loop: Loop;
  unsubscribeToken: string;
  /** email_sends.click_token (migration 0122); absent on a sample. */
  clickToken?: string;
};

/**
 * The welcome — how PYQ Vault works, once per account ever.
 * STUDENT_EDUCATION_SPEC.md §4 item 6.
 *
 * The three steps are the SAME objects /start and the welcome screen render,
 * so this mail cannot describe a loop the site does not show. CONTENT-LED,
 * NEVER ABSENCE-LED: it says what exists and where to tap. It never says what
 * the student has not done, because most recipients are the existing backlog
 * and "you haven't tried the drill" is the guilt trip the sibling app
 * measured. The subject names the product, not a feature, because the point
 * is the loop and not any one step of it.
 */
export function buildWelcomeEmail(input: WelcomeEmailInput): BuiltEmail {
  const { name, loop, unsubscribeToken, clickToken } = input;
  const who = greetingName(name);
  const unsubUrl = `${SITE_URL}/unsubscribe/${unsubscribeToken}`;
  const oneClickUrl = `${SITE_URL}/api/unsubscribe/${unsubscribeToken}`;
  const startUrl = ctaHref("/start", clickToken);

  const subject = who ? `How ${BRAND} works, ${who}` : `How ${BRAND} works`;
  const lead =
    loop.kind === "mock"
      ? `Most students sit one paper and stop there. The score is the least useful thing on that page. Here is the loop that moves it${loop.examLabel ? ` for ${loop.examLabel}` : ""}:`
      : `Here is the way to work the ${loop.examLabel ?? "textbook"} bank so that it sticks:`;

  const text = [
    who ? `Hi ${who},` : "Hi,",
    "",
    lead,
    "",
    ...loop.steps.flatMap((s, i) => [
      `${i + 1}. ${s.title}`,
      `   ${s.body}`,
      `   ${s.cta}: ${ctaHref(s.href, clickToken)}`,
      "",
    ]),
    `Everything on the site, one line each: ${startUrl}`,
    "",
    "Reply to this email if something looks wrong. A person reads every reply.",
    "",
    `— ${BRAND}`,
    "",
    "---",
    `Don't want these? Unsubscribe: ${unsubUrl}`,
  ].join("\n");

  const stepsHtml = loop.steps
    .map(
      (s, i) => `  <div style="border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin:0 0 12px">
    <p style="margin:0 0 4px;font-weight:600;color:#0f172a">${i + 1}. ${escapeHtml(s.title)}</p>
    <p style="margin:0 0 10px;color:${MUTED};font-size:14px">${escapeHtml(s.body)}</p>
    <a href="${ctaHref(s.href, clickToken)}" style="background:${ACCENT};color:#fff;text-decoration:none;padding:9px 16px;border-radius:6px;display:inline-block;font-weight:600;font-size:14px">${escapeHtml(s.cta)}</a>
  </div>`
    )
    .join("\n");

  const html = `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;color:${INK};line-height:1.55">
  <p style="margin:0 0 16px">${who ? `Hi ${escapeHtml(who)},` : "Hi,"}</p>
  <p style="margin:0 0 16px">${escapeHtml(lead)}</p>
${stepsHtml}
  <p style="margin:12px 0 24px;color:${MUTED};font-size:14px">Everything on the site, one line each: <a href="${startUrl}" style="color:${ACCENT}">${startUrl}</a></p>
  <p style="margin:0 0 24px;color:${MUTED};font-size:14px">Reply to this email if something looks wrong. A person reads every reply.</p>
  <p style="margin:0 0 24px">— ${BRAND}</p>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:0 0 12px">
  <p style="margin:0;color:#94a3b8;font-size:12px">
    Don&#39;t want these? <a href="${unsubUrl}" style="color:#94a3b8">Unsubscribe</a>.
  </p>
</div>`;

  return {
    subject,
    text,
    html,
    replyTo: REPLY_TO,
    headers: {
      "List-Unsubscribe": `<${oneClickUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

// ─── The answer-key email (2026-11-28) ──────────────────────────────────────

export type AnswerKeyEmailInput = {
  name: string;
  unsubscribeToken: string;
  clickToken?: string;
  /** The mock of the same paper, linked so a student can see where they went wrong. */
  mockSlug: string;
};

/**
 * The Homi Bhabha 2026-27 Std IX answer key, sent with the PDF attached
 * (scripts/email/send-answer-key.ts). It says plainly that it is not MSTA's key,
 * which was not out when it went: a student must not take it for the official one.
 */
export function buildAnswerKeyEmail(input: AnswerKeyEmailInput): BuiltEmail {
  const { name, unsubscribeToken, clickToken, mockSlug } = input;
  const who = greetingName(name);
  const unsubUrl = `${SITE_URL}/unsubscribe/${unsubscribeToken}`;
  const oneClickUrl = `${SITE_URL}/api/unsubscribe/${unsubscribeToken}`;
  const mockUrl = ctaHref(`/mock/${mockSlug}`, clickToken);

  const subject = "Homi Bhabha 2026-27 Std IX: answer key";
  const lines = {
    lead: "The answer key for the Homi Bhabha Std IX paper held on 28 November 2026 is attached as a PDF.",
    official:
      "This is not the official key. MSTA has not published its key yet, so PYQ Vault worked these answers out independently. Check them against MSTA's key when it comes out.",
    flagged: "Questions 36, 62, 71 and 89 have a problem as printed. The notes at the end of the PDF explain each one.",
    mock: "Want to see where each mark went? Take the same paper again as a timed mock, with a worked solution for every question:",
    reply: "Reply to this email if an answer looks wrong. A person reads every reply.",
  };

  const text = [
    who ? `Hi ${who},` : "Hi,",
    "",
    lines.lead,
    "",
    lines.official,
    "",
    lines.flagged,
    "",
    `${lines.mock} ${mockUrl}`,
    "",
    lines.reply,
    "",
    BRAND,
    "",
    "---",
    `Don't want these? Unsubscribe: ${unsubUrl}`,
  ].join("\n");

  const html = `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;color:${INK};line-height:1.55">
  <p style="margin:0 0 16px">${who ? `Hi ${escapeHtml(who)},` : "Hi,"}</p>
  <p style="margin:0 0 16px">${escapeHtml(lines.lead)}</p>
  <p style="margin:0 0 16px;background:#fff7e0;border:1px solid #e6b800;border-radius:6px;padding:10px 12px">${escapeHtml(lines.official)}</p>
  <p style="margin:0 0 16px">${escapeHtml(lines.flagged)}</p>
  <p style="margin:0 0 10px">${escapeHtml(lines.mock)}</p>
  <p style="margin:0 0 24px"><a href="${mockUrl}" style="background:${ACCENT};color:#fff;text-decoration:none;padding:9px 16px;border-radius:6px;display:inline-block;font-weight:600;font-size:14px">Take the 2026 paper as a mock</a></p>
  <p style="margin:0 0 24px;color:${MUTED};font-size:14px">${escapeHtml(lines.reply)}</p>
  <p style="margin:0 0 24px">${BRAND}</p>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:0 0 12px">
  <p style="margin:0;color:#94a3b8;font-size:12px">
    Don&#39;t want these? <a href="${unsubUrl}" style="color:#94a3b8">Unsubscribe</a>.
  </p>
</div>`;

  return {
    subject,
    text,
    html,
    replyTo: REPLY_TO,
    headers: {
      "List-Unsubscribe": `<${oneClickUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

// ─── The intl welcome (2026-11-11) ──────────────────────────────────────────

/** The intl site's public name (app/intl/page.tsx, IntlFooter). */
export const INTL_BRAND = "PYQ Vault Global";

/**
 * The paper an intl exam's welcome opens first: a real ministry paper, so the
 * first thing a student meets is the exam itself. An intl exam not listed here
 * opens its mock list instead.
 */
const INTL_FIRST_PAPER: Partial<Record<string, string>> = {
  imat: "imat-2025",
};

/**
 * The three steps for an intl student. A paper comes FIRST because on
 * 2026-11-11 one of 15 IMAT signups had found the mocks, while 12 had taken a
 * notes PDF: they arrive on notes and never see a paper. Review and the notes
 * pages are site-aware on intl (lib/sites/siteScope), so they hold the intl
 * exams alone.
 */
export function intlWelcomeLoop(exam: ExamEntry): Loop {
  const name = exam.displayName;
  const paper = INTL_FIRST_PAPER[exam.slug];
  return {
    kind: "mock",
    examLabel: name,
    steps: [
      {
        title: `Sit a real ${name} paper, timed`,
        body: paper
          ? `Start with the official 2025 paper, under the real time limit. At the end you see your score, the right answer to every question and a worked solution.`
          : `Pick a past paper and sit it under the real time limit. At the end you see your score, the right answer to every question and a worked solution.`,
        href: paper ? `/mock/${paper}` : `/mock/exam/${exam.slug}`,
        cta: paper ? "Start the 2025 paper" : "See the papers",
      },
      {
        title: "Fix what you got wrong",
        body: "Every question you miss waits for you in Review. Try it again until you get it right, and it leaves the list.",
        href: "/review",
        cta: "Open Review",
      },
      {
        title: "Read the notes for your weak chapters",
        body: `Notes for every ${name} chapter, with worked examples and a PDF you can print. Start with the chapters that cost you marks.`,
        href: exam.notesPath ?? `/exams/${exam.slug}`,
        cta: "Open the notes",
      },
    ],
  };
}

export type IntlWelcomeEmailInput = {
  name: string;
  exam: ExamEntry;
  unsubscribeToken: string;
  clickToken?: string;
};

/**
 * The welcome for a student whose exams are all international. Same once-ever
 * rule as the PYQ Vault welcome (same kind and dedupe key, lib/email/welcome),
 * but every link is on intl.pyqvault.com and it names no Indian exam. It sells
 * nothing (owner rule: no pass in general copy).
 */
export function buildIntlWelcomeEmail(input: IntlWelcomeEmailInput): BuiltEmail {
  const { name, exam, unsubscribeToken, clickToken } = input;
  const who = greetingName(name);
  const loop = intlWelcomeLoop(exam);
  const unsubUrl = `${INTL_ORIGIN}/unsubscribe/${unsubscribeToken}`;
  const oneClickUrl = `${INTL_ORIGIN}/api/unsubscribe/${unsubscribeToken}`;
  const href = (path: string) => ctaHref(path, clickToken, INTL_ORIGIN);

  const subject = who
    ? `How to use ${INTL_BRAND} for ${exam.displayName}, ${who}`
    : `How to use ${INTL_BRAND} for ${exam.displayName}`;
  const lead = `Thanks for joining ${INTL_BRAND}. Here are three steps to raise your ${exam.displayName} score:`;
  const close = "Reply to this email if you get stuck or something looks wrong. A person reads every reply.";

  const text = [
    who ? `Hi ${who},` : "Hi,",
    "",
    lead,
    "",
    ...loop.steps.flatMap((s, i) => [`${i + 1}. ${s.title}`, `   ${s.body}`, `   ${s.cta}: ${href(s.href)}`, ""]),
    close,
    "",
    `The ${INTL_BRAND} team`,
    "",
    "---",
    `Don't want these? Unsubscribe: ${unsubUrl}`,
  ].join("\n");

  const stepsHtml = loop.steps
    .map(
      (s, i) => `  <div style="border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin:0 0 12px">
    <p style="margin:0 0 4px;font-weight:600;color:#0f172a">${i + 1}. ${escapeHtml(s.title)}</p>
    <p style="margin:0 0 10px;color:${MUTED};font-size:14px">${escapeHtml(s.body)}</p>
    <a href="${href(s.href)}" style="background:${ACCENT};color:#fff;text-decoration:none;padding:9px 16px;border-radius:6px;display:inline-block;font-weight:600;font-size:14px">${escapeHtml(s.cta)}</a>
  </div>`
    )
    .join("\n");

  const html = `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;color:${INK};line-height:1.55">
  <p style="margin:0 0 16px">${who ? `Hi ${escapeHtml(who)},` : "Hi,"}</p>
  <p style="margin:0 0 16px">${escapeHtml(lead)}</p>
${stepsHtml}
  <p style="margin:12px 0 24px;color:${MUTED};font-size:14px">${escapeHtml(close)}</p>
  <p style="margin:0 0 24px">The ${INTL_BRAND} team</p>
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:0 0 12px">
  <p style="margin:0;color:#94a3b8;font-size:12px">
    Don&#39;t want these? <a href="${unsubUrl}" style="color:#94a3b8">Unsubscribe</a>.
  </p>
</div>`;

  return {
    subject,
    text,
    html,
    replyTo: REPLY_TO,
    headers: {
      "List-Unsubscribe": `<${oneClickUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}
