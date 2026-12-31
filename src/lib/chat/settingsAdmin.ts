/**
 * Service-role reads and writes for public.chat_settings (migration 0158) and
 * the daily AI-answer count. The table has RLS on with no policies.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_CHAT_SETTINGS, istDayStart, type ChatSettings } from "./settings";
import { parseStudentBriefMode } from "./studentBrief";
import { parseComeBackMode } from "./comeBack";

type Row = {
  ai_enabled: boolean;
  explain_enabled: boolean;
  plan_enabled: boolean;
  progress_enabled: boolean;
  followup_free: boolean;
  try_first: boolean;
  ask_first: boolean;
  remember_slip: boolean;
  photo_enabled: boolean;
  noticed_card: boolean;
  ask_how_card: boolean;
  check_as_it_goes: boolean;
  step_by_step: boolean;
  feature_previews: boolean;
  student_brief: string;
  come_back: string;
  basics_check: boolean;
  knows_screen: boolean;
  study_lesson: boolean;
  per_person_per_hour: number;
  premium_per_person_per_hour: number;
  ai_answers_per_day: number;
};
const COLUMNS = "ai_enabled, explain_enabled, plan_enabled, progress_enabled, followup_free, try_first, ask_first, remember_slip, photo_enabled, noticed_card, ask_how_card, check_as_it_goes, step_by_step, feature_previews, student_brief, come_back, basics_check, knows_screen, study_lesson, per_person_per_hour, premium_per_person_per_hour, ai_answers_per_day";

function fromRow(r: Row): ChatSettings {
  return {
    aiEnabled: r.ai_enabled,
    explainEnabled: r.explain_enabled,
    planEnabled: r.plan_enabled,
    progressEnabled: r.progress_enabled,
    followUpFree: r.followup_free,
    tryFirst: r.try_first,
    askFirst: r.ask_first,
    rememberSlip: r.remember_slip,
    photoEnabled: r.photo_enabled,
    noticedCard: r.noticed_card,
    askHowCard: r.ask_how_card,
    checkAsItGoes: r.check_as_it_goes,
    stepByStep: r.step_by_step,
    featurePreviews: r.feature_previews,
    studentBrief: parseStudentBriefMode(r.student_brief),
    comeBack: parseComeBackMode(r.come_back),
    basicsCheck: r.basics_check,
    knowsScreen: r.knows_screen,
    studyLesson: r.study_lesson,
    perPersonPerHour: r.per_person_per_hour,
    premiumPerPersonPerHour: r.premium_per_person_per_hour,
    aiAnswersPerDay: r.ai_answers_per_day,
  };
}

/** The live settings. On a failed read: the defaults, which keep the AI OFF. */
export async function readChatSettings(db: SupabaseClient): Promise<ChatSettings> {
  const { data, error } = await db
    .from("chat_settings")
    .select(COLUMNS)
    .eq("id", true)
    .maybeSingle();
  if (error || !data) {
    if (error) console.error("readChatSettings:", error.message);
    return DEFAULT_CHAT_SETTINGS;
  }
  return fromRow(data as Row);
}

export async function saveChatSettings(
  db: SupabaseClient,
  s: ChatSettings
): Promise<{ kind: "ok"; settings: ChatSettings } | { kind: "error"; message: string }> {
  const { data, error } = await db
    .from("chat_settings")
    .update({
      ai_enabled: s.aiEnabled,
      explain_enabled: s.explainEnabled,
      plan_enabled: s.planEnabled,
      progress_enabled: s.progressEnabled,
      followup_free: s.followUpFree,
      try_first: s.tryFirst,
      ask_first: s.askFirst,
      remember_slip: s.rememberSlip,
      photo_enabled: s.photoEnabled,
      noticed_card: s.noticedCard,
      ask_how_card: s.askHowCard,
      check_as_it_goes: s.checkAsItGoes,
      step_by_step: s.stepByStep,
      feature_previews: s.featurePreviews,
      student_brief: s.studentBrief,
      come_back: s.comeBack,
      basics_check: s.basicsCheck,
      knows_screen: s.knowsScreen,
      study_lesson: s.studyLesson,
      per_person_per_hour: s.perPersonPerHour,
      premium_per_person_per_hour: s.premiumPerPersonPerHour,
      ai_answers_per_day: s.aiAnswersPerDay,
      updated_at: new Date().toISOString(),
    })
    .eq("id", true)
    .select(COLUMNS)
    .single();
  if (error || !data) return { kind: "error", message: error?.message ?? "no settings row" };
  return { kind: "ok", settings: fromRow(data as Row) };
}

/** AI calls since midnight IST, counting answers that failed part-way (they cost too). null when unreadable. */
export async function countAiAnswersToday(db: SupabaseClient, now = new Date()): Promise<number | null> {
  const { count, error } = await db
    .from("chat_interactions")
    .select("id", { count: "exact", head: true })
    .in("reply_source", ["ai", "ai_failed"])
    .gte("created_at", istDayStart(now).toISOString());
  if (error) {
    console.error("countAiAnswersToday:", error.message);
    return null;
  }
  return count ?? 0;
}
