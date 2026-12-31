/**
 * V's cached part has a size budget (2026-12-26).
 *
 * Every round of every V answer re-reads the cached part: the system prompt and
 * the tool list (lib/chat/anthropic.ts). It grew from about 28,000 tokens on
 * 2026-12-15 to about 38,000 on 2026-12-24, a line at a time, and V's daily cost
 * rose with it. Nothing failed while it grew. This test makes growth a decision:
 * a change that takes either part past its budget fails here, and the fix is
 * either to say it shorter or to raise the budget in the same commit with the
 * reason in the budget log below, so the growth shows up in review.
 *
 * Measured in characters, not tokens (counting tokens needs the API): about
 * 2.7 characters a token for the prompt, 2.5 for the tool list (2026-12-26).
 * Built here with every switch on and the database reads empty, so this is the
 * part written in code: rules, pages, guides, notes, tool descriptions. Exam
 * lines carry no counts or years here; those grow with the bank, which is fine.
 */
import { describe, it, expect } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadVContext } from "@/lib/chat/context";

// Budget log: raise a budget only with a dated line here saying why the extra text earns its cost.
// 2026-12-26: first budgets, measured size + about 3% (system 86,131, tools 11,615 = 18 tools).
// 2026-12-29: 88,700 to 89,000. Each new notes subject adds one line (about 85 characters) so V can link it: KEAM
// Chemistry took it to 88,923, and the part was already about 140 over before that line.
// 2026-12-29: 89,000 to 89,300 for the KCET notes: Maths took it to 89,049, and Physics and Chemistry add a line each.
// 2026-12-29: 89,300 to 89,500: with all three KCET lines and KEAM Pharmacy sharing the KEAM notes it measures 89,432.
// 2026-12-29: 89,500 to 89,650 so V knows the flashcards button on a PYQs topic (one line, 112 characters).
// 2026-12-29: 89,650 to 92,450 for how V talks about a pass (rule 6e: the fee's reason, one payment, a no is a no).
// 2026-12-30: 92,450 to 93,200: main already measured 93,161 after the day's merges (homework, the tab reviews).
// 2026-12-30: 93,200 to 93,650 so V knows its own basics check and Back to basics on Home (two short sentences).
// 2026-12-30: 93,650 to 94,250 for the Marathi grammar notes (94,216 measured): nine MPSC exams link to them. Seven
// with no other notes share one line (buildNotesFacts), which saved about 430.
// 2026-12-31: 94,250 to 94,400 for the CBSE Class 10 Social Science notes (94,288 measured): one line, so V can link them.
// 2026-12-31: 94,400 to 94,950 for the BITSAT notes (94,864 measured): five subjects, one line each, so V can link them.
// 2026-12-31: 94,950 to 95,550 for CBSE Classes 6 to 9 (95,470 measured): one exam line a class, so V can link its book.
// 2026-12-31: 95,550 to 95,800 (95,747 measured) so V knows its own button about the question just answered and its
// "Is this what you are trying to look for?" check (one line). What is on the screen itself goes after the cache mark.
// 2026-12-31: 95,800 to 96,050 so V knows Study with V, its lesson page (one line, while the switch is on).
const SYSTEM_BUDGET_CHARS = 96_050;
// 2026-12-28: tools 12,000 to 12,700 for show_diagram (12,594 measured): about 30 students in 45 days asked for a
// drawing and got a keyboard sketch or a dead link; the tool shows one we have. About 230 tokens, cached.
// 2026-12-28: 12,700 to 12,850 so V can send a figure (`draw`, `own_numbers`) and does not spend a student's free
// answer on "draw it" (it called explain_question first in 9 of 10 tests). The format itself is sent only when needed.
const TOOLS_BUDGET_CHARS = 12_850;

/** A client whose every read comes back empty: loadVContext's two reads (plans, free limits) tolerate that. */
function emptyClient(): SupabaseClient {
  const result = Promise.resolve({ data: null, error: null });
  const chain: object = new Proxy(() => {}, {
    get: (_t, prop) => (prop === "then" ? result.then.bind(result) : () => chain),
    apply: () => chain,
  });
  return { from: () => chain, rpc: () => result } as unknown as SupabaseClient;
}

const anyDeps = new Proxy({}, { get: () => async () => null });

async function cachedPart() {
  const ctx = await loadVContext(emptyClient(), {
    loadChapters: async () => [],
    // No catalogue: no counts in the exam lines (loadVContext treats a missing one as null itself).
    loadExamCatalog: (async () => null) as never,
    loadPyqYearRows: async () => [],
    loadPapers: async () => [],
    loadCalendar: async () => [],
    country: "IN",
    questionTools: anyDeps as never,
    concepts: anyDeps as never,
    planEnabled: true,
    photoEnabled: true,
    noticedCard: true,
    // V comes back (0385, 2026-12-26): one sentence while its switch is not off.
    comeBack: true,
    stepByStep: true,
    basicsCheck: true,
    knowsScreen: true,
    studyLesson: true,
    checksSwitch: true,
    hourlyLimits: { free: 15, premium: 50 },
    // The student_brief switch on (2026-12-26): its mock_detail tool is in the cached tool list for everyone.
    mockDetail: { state: "signedOut" },
  });
  const tools = JSON.stringify(ctx.tools.map(({ name, description, input_schema }) => ({ name, description, input_schema })));
  return { system: ctx.system.length, tools: tools.length, toolCount: ctx.tools.length, prompt: ctx.system };
}

describe("V's cached part stays inside its budget", () => {
  // A renamed switch would quietly build a smaller prompt and pass: the build must be the whole one.
  it("measures the whole cached part: every tool and the switched-on rules", async () => {
    const { toolCount, prompt } = await cachedPart();
    expect(toolCount).toBeGreaterThanOrEqual(19);
    expect(prompt).toContain("Check after N:");
    expect(prompt).toContain("Want to try one like it?");
    expect(prompt).toContain("Back to basics on Home");
    expect(prompt).toContain("Ask about the question I just answered");
    expect(prompt).toContain("/study: Study with V");
  });

  it("the system prompt", async () => {
    const { system } = await cachedPart();
    expect(system, `V's system prompt is ${system} characters, budget ${SYSTEM_BUDGET_CHARS}: say it shorter, or raise the budget with a reason`).toBeLessThanOrEqual(SYSTEM_BUDGET_CHARS);
  });

  it("the tool list", async () => {
    const { tools } = await cachedPart();
    expect(tools, `V's tool list is ${tools} characters, budget ${TOOLS_BUDGET_CHARS}: say it shorter, or raise the budget with a reason`).toBeLessThanOrEqual(TOOLS_BUDGET_CHARS);
  });
});
