/**
 * Admin reads for /dashboard/feedback (service-role — user_feedback and
 * mock_feedback are own-row RLS, so an admin must bypass it to see everyone's).
 * Names resolved through the paged auth-user read. Paged for the 1000-row cap
 * as feedback grows.
 *
 * Every channel lives here. Since 2026-12-04 (migration 0314) that includes
 * "How was this?" at the end of a drill, notes checkpoint, Learn lesson or
 * download (study_feedback), and problems + requests V passed on (source 'v').
 *
 * Until 2026-09-27 this page read only user_feedback
 * (NPS + suggestions, 7 rows) while the post-mock ratings (67 rows) were shown
 * only one mock at a time, so the Feedback page read as empty.
 */
import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { namesForUsers } from "@/lib/supabase/authUsers";
import { summarizeMockRatings, type MockRatingRow, type MockRatingsSummary } from "@/lib/mocks/feedback";
import { computeNps, type NpsRollup } from "./nps";
import { isReplyStatus, type ReplyStatus } from "./replies";
import { summarizeStudyFeedback, type StudyFeedbackSummary } from "./studyMoments";

const PAGE = 1000;

type FeedbackRow = {
  id: string;
  user_id: string;
  kind: string;
  source: string;
  score: number | null;
  message: string | null;
  created_at: string;
};

type StudyFeedbackDbRow = {
  user_id: string;
  moment: string;
  ref: string;
  rating: string;
  comment: string | null;
  created_at: string;
};

type MockFeedbackDbRow = {
  user_id: string;
  rating: string;
  comment: string | null;
  created_at: string;
  mock_attempts: { mock_tests: { slug: string; title: string } | null } | null;
};

export type FeedbackItem = {
  who: string;
  score: number | null;
  message: string | null;
  createdAt: string;
};

/** A feature request or problem with our reply to it (migration 0243), if any. */
export type FeatureRequestItem = FeedbackItem & {
  id: string;
  kind: "feature" | "problem";
  /** Typed in the /feedback form, or passed on by V (0314). */
  source: "form" | "v";
  reply: { status: ReplyStatus; note: string | null; repliedAt: string; seen: boolean } | null;
};

type ReplyRow = { feedback_id: string; status: string; note: string | null; replied_at: string; seen_at: string | null };

export type MockRatingItem = MockRatingRow & { who: string };

export type FeedbackOverview = {
  nps: NpsRollup;
  npsComments: FeedbackItem[];
  featureRequests: FeatureRequestItem[];
  mockRatings: MockRatingsSummary<MockRatingItem>;
  studyMoments: StudyFeedbackSummary;
};

async function readAll<T>(
  label: string,
  page: (from: number, to: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>
): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await page(from, from + PAGE - 1);
    if (error) throw new Error(`getFeedbackOverview ${label}: ${error.message}`);
    const batch = (data ?? []) as T[];
    rows.push(...batch);
    if (batch.length < PAGE) break;
  }
  return rows;
}

/** NPS rollup + comments, suggestions, and the cross-mock rating rollup. */
export async function getFeedbackOverview(): Promise<FeedbackOverview> {
  const db = createSupabaseAdminClient();

  const [rows, ratingRows, replyRows, studyRows] = await Promise.all([
    readAll<FeedbackRow>("user_feedback", (from, to) =>
      db
        .from("user_feedback")
        .select("id, user_id, kind, source, score, message, created_at")
        .order("created_at", { ascending: false })
        .range(from, to)
    ),
    readAll<MockFeedbackDbRow>("mock_feedback", (from, to) =>
      db
        .from("mock_feedback")
        .select("user_id, rating, comment, created_at, mock_attempts(mock_tests(slug, title))")
        .order("created_at", { ascending: false })
        .range(from, to)
    ),
    readAll<ReplyRow>("feedback_replies", (from, to) =>
      db
        .from("feedback_replies")
        .select("feedback_id, status, note, replied_at, seen_at")
        .order("feedback_id")
        .range(from, to)
    ),
    readAll<StudyFeedbackDbRow>("study_feedback", (from, to) =>
      db
        .from("study_feedback")
        .select("user_id, moment, ref, rating, comment, created_at")
        .order("created_at", { ascending: false })
        .range(from, to)
    ),
  ]);
  const replies = new Map(replyRows.map((r) => [r.feedback_id, r]));

  const names = await namesForUsers(db, new Set([...rows, ...ratingRows, ...studyRows].map((r) => r.user_id)));
  const who = (id: string) => names.get(id) ?? "(unknown)";

  const npsRows = rows.filter((r) => r.kind === "nps" && r.score != null);
  const nps = computeNps(npsRows.map((r) => ({ score: r.score as number })));
  const npsComments = npsRows
    .filter((r) => r.message)
    .slice(0, 30)
    .map((r) => ({ who: who(r.user_id), score: r.score, message: r.message, createdAt: r.created_at }));
  const featureRequests = rows
    .filter((r) => (r.kind === "feature" || r.kind === "problem") && r.message)
    .slice(0, 50)
    .map((r) => {
      const rep = replies.get(r.id);
      return {
        id: r.id,
        kind: r.kind as "feature" | "problem",
        source: (r.source === "v" ? "v" : "form") as "form" | "v",
        who: who(r.user_id),
        score: null,
        message: r.message,
        createdAt: r.created_at,
        reply:
          rep && isReplyStatus(rep.status)
            ? { status: rep.status, note: rep.note, repliedAt: rep.replied_at, seen: rep.seen_at !== null }
            : null,
      };
    });

  const mockRatings = summarizeMockRatings<MockRatingItem>(
    ratingRows.map((r) => {
      const mock = r.mock_attempts?.mock_tests ?? null;
      return {
        rating: r.rating,
        comment: r.comment,
        createdAt: r.created_at,
        mockSlug: mock?.slug ?? "",
        mockTitle: mock?.title ?? "(deleted mock)",
        who: who(r.user_id),
      };
    })
  );

  const studyMoments = summarizeStudyFeedback(
    studyRows.map((r) => ({
      moment: r.moment,
      ref: r.ref,
      rating: r.rating,
      comment: r.comment,
      createdAt: r.created_at,
      who: who(r.user_id),
    }))
  );

  return { nps, npsComments, featureRequests, mockRatings, studyMoments };
}
