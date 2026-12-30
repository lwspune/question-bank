import { describe, it, expect } from "vitest";
import {
  FUNNEL_EVENTS,
  MAX_FUNNEL_PROPS,
  MAX_FUNNEL_VALUE_LEN,
  buildFunnelEvent,
  isFunnelEvent,
  isFunnelAnalyticsEnabled,
} from "@/lib/analytics/funnelEvents";

describe("FUNNEL_EVENTS", () => {
  it("is a closed allowlist of the funnel moments", () => {
    expect([...FUNNEL_EVENTS]).toEqual([
      "reveal_wall_hit",
      "reveal_wall_signin_click",
      "reveal_daily_limit_hit",
      "reveal_daily_limit_pass_click",
      "v_hourly_limit_hit",
      "v_hourly_limit_pass_click",
      "teacher_gate_shown",
      "teacher_gate_cta_click",
      "quiz_gate_shown",
      "quiz_gate_submitted",
      "notes_test_bar_shown",
      "notes_test_bar_click",
      "notes_mock_card_click",
      "chat_launcher_click",
      "download_box_signin",
      "checkout_opened",
      "checkout_paid",
      "checkout_failed",
      "checkout_dismissed",
      "checkout_payment_failed",
      "free_download_used",
      "resource_chips_shown",
      "resource_chips_click",
      "step_by_step_shown",
      "step_by_step_switch_click",
      "performance_starter_click",
      "results_congratulate_click",
      "ebook_sample_click",
      "ebook_store_link_click",
      "classes_link_click",
      "v_progress_tap",
      "v_day_tap",
      "v_path_tap",
      "v_more_like_this_tap",
      "v_board_answer_tap",
      "learn_lesson_start",
      "home_continue_click",
      "notes_practice_wall_shown",
      "notes_practice_wall_signin_click",
      "flashcards_open",
      "flashcards_answer",
      "back_to_question_shown",
      "back_to_question_click",
      "back_to_question_restored",
      "app_install_click",
      "app_installed",
      "app_opened",
      "score_calc_check",
      "score_calc_share",
      "score_calc_alert",
      "score_calc_compare",
      "score_calc_booklet_upload",
      "score_calc_report",
      "play_link_click",
      "visuals_link_click",
      "learn_link_click",
      "learn_for_you_shown",
      "learn_for_you_click",
      "play_round_end",
      "signin_session_check",
      "past_paper_open",
      "question_lang_switch",
      "current_affairs_test",
      "v_top_shown",
      "v_top_next_click",
      "v_top_see_all_click",
      "v_top_finish_click",
      "important_card_open",
      "hint_open",
      "hint_after",
      "question_page_answer",
      "question_page_next_click",
    ]);
  });

  it("pairs every shown event with a click/submit counterpart", () => {
    // A one-sided count has no denominator. Each `_shown` must have a partner.
    const shown = FUNNEL_EVENTS.filter((n) => n.endsWith("_shown") || n.endsWith("_hit"));
    expect(shown.length).toBeGreaterThan(0);
    for (const s of shown) {
      const stem = s.replace(/_(shown|hit)$/, "");
      const partner = FUNNEL_EVENTS.some(
        (n) => n !== s && n.startsWith(stem) && /_(click|submitted)$/.test(n)
      );
      expect(partner, `${s} has no click/submit counterpart`).toBe(true);
    }
  });
});

describe("isFunnelEvent", () => {
  it("accepts every declared name", () => {
    for (const n of FUNNEL_EVENTS) expect(isFunnelEvent(n)).toBe(true);
  });

  it("rejects the events retired on 2026-11-05 (nothing read them)", () => {
    // 38,053 of 60,387 custom events in the 30 days before, with no recorded reading.
    for (const n of ["slow_tap", "next_step_card_shown", "next_step_card_click", "v_hello_shown", "v_hello_click"]) {
      expect(isFunnelEvent(n), n).toBe(false);
      expect(buildFunnelEvent(n).ok, n).toBe(false);
    }
  });

  it("rejects an undeclared name and non-strings", () => {
    expect(isFunnelEvent("signup_completed")).toBe(false);
    expect(isFunnelEvent("")).toBe(false);
    expect(isFunnelEvent(null)).toBe(false);
    expect(isFunnelEvent(42)).toBe(false);
  });
});

describe("buildFunnelEvent", () => {
  it("accepts a known name with no properties", () => {
    const r = buildFunnelEvent("reveal_wall_signin_click");
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value).toEqual({ name: "reveal_wall_signin_click" });
  });

  it("accepts the four permitted value types", () => {
    const r = buildFunnelEvent("teacher_gate_shown", { kind: "paper", signedIn: false });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.props).toEqual({ kind: "paper", signedIn: false });
    expect(buildFunnelEvent("quiz_gate_shown", { quizSlug: "x", mode: 1 }).ok).toBe(true);
    expect(buildFunnelEvent("quiz_gate_shown", { quizSlug: "x", mode: null }).ok).toBe(true);
  });

  it("rejects an undeclared event name", () => {
    const r = buildFunnelEvent("pageview");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/unknown/i);
  });

  it("rejects a third property — the Pro plan allows only two", () => {
    expect(MAX_FUNNEL_PROPS).toBe(2);
    const r = buildFunnelEvent("reveal_wall_hit", { surface: "browse", examSlug: "nda", extra: "x" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/propert/i);
  });

  it("rejects nested objects, arrays and undefined values", () => {
    expect(buildFunnelEvent("reveal_wall_hit", { surface: { a: 1 } }).ok).toBe(false);
    expect(buildFunnelEvent("reveal_wall_hit", { surface: ["a"] }).ok).toBe(false);
    expect(buildFunnelEvent("reveal_wall_hit", { surface: undefined }).ok).toBe(false);
  });

  it("rejects a key or value longer than 255 characters", () => {
    expect(MAX_FUNNEL_VALUE_LEN).toBe(255);
    const long = "a".repeat(MAX_FUNNEL_VALUE_LEN + 1);
    expect(buildFunnelEvent("reveal_wall_hit", { surface: long }).ok).toBe(false);
    expect(buildFunnelEvent("reveal_wall_hit", { [long]: "browse" }).ok).toBe(false);
  });

  // --- PII guard. quiz_gate_submitted fires on the one form in the product that
  // captures a name and a mobile number, so this is a live hazard, not a drill.
  it("rejects an email-shaped value", () => {
    const r = buildFunnelEvent("quiz_gate_submitted", { quizSlug: "student@example.com" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/personal/i);
  });

  it("rejects a mobile-shaped value in every common writing", () => {
    for (const mobile of ["9876543210", "+919876543210", "+91 98765 43210", "98765-43210"]) {
      const r = buildFunnelEvent("quiz_gate_submitted", { quizSlug: mobile });
      expect(r.ok, `${mobile} should be rejected`).toBe(false);
    }
  });

  it("does not reject short digit runs that are legitimately not PII", () => {
    expect(buildFunnelEvent("quiz_gate_shown", { quizSlug: "nda-2026", mode: "form" }).ok).toBe(true);
    expect(buildFunnelEvent("reveal_wall_hit", { surface: "board", examSlug: "mht-cet" }).ok).toBe(true);
    expect(buildFunnelEvent("quiz_gate_shown", { mode: 2026 }).ok).toBe(true);
  });
});

describe("isFunnelAnalyticsEnabled", () => {
  it("defaults ON when the variable is absent or blank", () => {
    // Deliberate: a missing env var on a fresh environment must not silently
    // kill the feature. An invisible dead feature is the harder bug to find
    // than a small bill.
    expect(isFunnelAnalyticsEnabled(undefined)).toBe(true);
    expect(isFunnelAnalyticsEnabled("")).toBe(true);
    expect(isFunnelAnalyticsEnabled("   ")).toBe(true);
  });

  it("turns OFF only on an explicit opt-out value", () => {
    for (const v of ["off", "0", "false", "no", "OFF", "False", "  off  "]) {
      expect(isFunnelAnalyticsEnabled(v), `${v} should disable`).toBe(false);
    }
  });

  it("stays ON for affirmative or unrecognised values", () => {
    for (const v of ["on", "1", "true", "yes", "enabled", "maybe"]) {
      expect(isFunnelAnalyticsEnabled(v), `${v} should enable`).toBe(true);
    }
  });
});
