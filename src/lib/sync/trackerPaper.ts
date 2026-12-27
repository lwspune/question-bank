/**
 * Question papers attached to MCQ exams in an institute's nda-tracker, read into
 * the bank here and sent back as tags (owner, 2026-12-27). PURE: the CLIs
 * `scripts/tracker-qp/pull.ts` and `send.ts` do the I/O.
 *
 * Contract: nda-tracker CROSS_APP_SYNC.md section 3. Runbook:
 * scripts/tracker-qp/README.md. Storage: migration 0388.
 */
import { z } from "zod";

export const TRACKER_PAPERS_BUCKET = "tracker-papers";

export const TRACKER_PAPER_TYPES = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
} as const;

const EXT_BY_TYPE: Record<string, string> = Object.fromEntries(
  Object.entries(TRACKER_PAPER_TYPES).map(([ext, type]) => [type, ext]),
);

const SAFE_ID = /^[A-Za-z0-9_-]+$/;

/**
 * The tracker endpoint, from `tracker_sync_targets.tracker_url` (an ORIGIN).
 * Same join as `paperImportUrl` in trackerTarget.ts, repeated here because that
 * module is `server-only` and these CLIs run under tsx, outside Next.
 */
export function trackerImportUrl(trackerOrigin: string): string {
  return `${trackerOrigin.replace(/\/$/, "")}/api/quiz-import`;
}

const fileSchema = z.object({
  path: z.string(),
  name: z.string(),
  type: z.string(),
  size: z.number(),
  url: z.string().nullable(),
});

const paperSchema = z.object({
  examId: z.string().regex(SAFE_ID),
  name: z.string(),
  date: z.string().nullable(),
  subject: z.string().nullable(),
  marking: z.unknown().nullable().optional(),
  bankExam: z.string(),
  questionCount: z.number().int().positive(),
  answerKey: z.record(z.string(), z.string()),
  files: z.array(fileSchema).min(1),
  uploadedBy: z.string().nullable().optional(),
  uploadedAt: z.string().nullable().optional(),
});

export type QueuedPaper = z.infer<typeof paperSchema>;
export type Skipped = { examId: string; reason: string };

const queueSchema = z.object({
  ok: z.literal(true),
  papers: z.array(paperSchema),
  skipped: z.array(z.object({ examId: z.string(), reason: z.string() })).default([]),
});

/**
 * The tracker's `qp-queue` reply. THROWS on a refusal or an unknown shape rather
 * than returning an empty queue: "nothing waiting" and "could not read the queue"
 * must never look the same.
 */
export function parseQueueResponse(json: unknown): { papers: QueuedPaper[]; skipped: Skipped[] } {
  if (json && typeof json === "object" && (json as { ok?: unknown }).ok === false) {
    throw new Error(`tracker refused the queue read: ${String((json as { error?: unknown }).error ?? "no reason given")}`);
  }
  if (json && typeof json === "object" && !("papers" in json)) {
    throw new Error("the tracker has no question-paper queue (qp-queue is not deployed there yet: run its SQL, then deploy it)");
  }
  const parsed = queueSchema.safeParse(json);
  if (!parsed.success) throw new Error(`tracker queue reply has an unexpected shape: ${parsed.error.message}`);
  return { papers: parsed.data.papers, skipped: parsed.data.skipped };
}

/** `<orgId>/<examId>/01.pdf` in the tracker-papers bucket. */
export function vaultPaperPath(orgId: string, examId: string, index: number, type: string): string {
  if (!SAFE_ID.test(orgId) || !SAFE_ID.test(examId)) throw new Error(`unsafe id for a storage path: ${orgId}/${examId}`);
  const ext = EXT_BY_TYPE[type];
  if (!ext) throw new Error(`not a question-paper file type: ${type}`);
  return `${orgId}/${examId}/${String(index + 1).padStart(2, "0")}.${ext}`;
}

/**
 * What to do with each queued paper:
 *   pull — new: copy the files, record the row, acknowledge
 *   ack  — already stored here (an earlier acknowledgement was lost): acknowledge only
 *   skip — cannot be filed (an exam the vault does not know, a file with no link)
 */
export function planPull(
  papers: QueuedPaper[],
  { stored, bankExamSlugs }: { stored: Set<string>; bankExamSlugs: Set<string> },
): { pull: QueuedPaper[]; ack: QueuedPaper[]; skip: Skipped[] } {
  const pull: QueuedPaper[] = [];
  const ack: QueuedPaper[] = [];
  const skip: Skipped[] = [];
  for (const p of papers) {
    if (stored.has(p.examId)) { ack.push(p); continue; }
    if (!bankExamSlugs.has(p.bankExam)) { skip.push({ examId: p.examId, reason: `unknown bank exam "${p.bankExam}"` }); continue; }
    if (p.files.some((f) => !f.url)) { skip.push({ examId: p.examId, reason: "a file has no download link" }); continue; }
    if (p.files.some((f) => !EXT_BY_TYPE[f.type])) { skip.push({ examId: p.examId, reason: "a file is not a PDF, .docx or photo" }); continue; }
    pull.push(p);
  }
  return { pull, ack, skip };
}

/**
 * The reading brief for one paper's inbox folder. It NEVER carries the answer key:
 * the key is Evalbee's, and whoever derives the answers must not see it (the
 * ingestion rule). send.ts compares against it afterwards.
 */
export function briefMarkdown({
  paper,
  bankExamName,
  localFiles,
}: {
  paper: QueuedPaper;
  bankExamName: string;
  localFiles: string[];
}): string {
  const marking = paper.marking && typeof paper.marking === "object"
    ? (paper.marking as { correct?: number; wrong?: number })
    : null;
  return [
    `# ${paper.name}`,
    "",
    `- Tracker exam: \`${paper.examId}\` (uploaded by ${paper.uploadedBy ?? "unknown"}${paper.uploadedAt ? ` on ${paper.uploadedAt.slice(0, 10)}` : ""})`,
    `- Bank exam: **${bankExamName}** (\`${paper.bankExam}\`)`,
    `- Tracker subject: ${paper.subject ?? "not set"} · sat on ${paper.date ?? "unknown date"}`,
    `- **${paper.questionCount} questions** (the results sheet has exactly this many; the paper must too)`,
    marking ? `- Marking: +${marking.correct ?? "?"} / ${marking.wrong ?? "?"}` : "- Marking: not set",
    "",
    "## Pages, in order",
    "",
    ...localFiles.map((f, i) => `${i + 1}. ${f}`),
    "",
    "## How to read it",
    "",
    "Follow `/lws-test-ingest` (scripts/practice-paper/) with these changes, from scripts/tracker-qp/README.md:",
    "",
    `- Set \`trackerExamId: "${paper.examId}"\` on the PaperSpec, \`bankAdd: true\`, and the bank exam above.`,
    "- Number the records 1..N exactly as printed. The tags go back by that number.",
    "- A question already in the bank: set `existingId` on its record, so the paper uses the bank row.",
    "- Every row stays PRIVATE to LWS Pune. Never run flip-public (it refuses this paper anyway).",
    "- Derive answers blind. The results key is NOT in this folder; `tracker-qp:send` compares afterwards.",
    "- A Word file: `pandoc <file> -t markdown --extract-media=media` (Word maths reads better that way).",
    `- Photos or a scanned PDF as page images: \`python -E -P scripts/grading/pages.py prepare tracker-qp-inbox/${paper.examId}\` (scans/ -> pages/NN.jpg).`,
    "",
  ].join("\n");
}

/** The tags must be numbered 1..N exactly, N being the tracker exam's question count. */
export function checkTags(questionCount: number, tags: { q: number }[]): { ok: true } | { ok: false; error: string } {
  const nums = tags.map((t) => t.q);
  const set = new Set(nums);
  const ok = nums.length === questionCount
    && set.size === nums.length
    && nums.every((n) => Number.isInteger(n) && n >= 1 && n <= questionCount);
  return ok
    ? { ok: true }
    : { ok: false, error: `the tracker exam has ${questionCount} questions but the paper gives ${nums.length} (numbers ${nums.join(",")}); fix the paper before sending` };
}

/** Questions where our answer differs from the tracker's (Evalbee) key. */
export function compareWithKey(
  answerKey: Record<string, string>,
  tags: { q: number; answer: string | null }[],
): { q: number; key: string; ours: string | null }[] {
  const out: { q: number; key: string; ours: string | null }[] = [];
  for (const t of tags) {
    const key = answerKey[String(t.q)];
    if (!key) continue;
    if ((t.answer ?? null) !== key) out.push({ q: t.q, key, ours: t.answer ?? null });
  }
  return out;
}
