import { describe, it, expect } from "vitest";
import { PRACTICE_EXAMS, PRACTICE_TEST_V_FACT } from "@/lib/practiceTests/config";
import { NAV_FACTS, INTL_NAV_FACTS, buildSystemPrompt } from "@/lib/chat/facts";

// 2026-12-08: on a UCEED chapter page V told a student, twice, to tap "Build a practice test"
// and pick the chapter. The builder covers ten exams and UCEED is not one; V knew none of them,
// so it then filed the student's "uceed is not in option" as a problem. In the 30 days to
// 2026-12-20 V sent about ten students from uncovered exams (Karnataka 12, Bihar 12, UCEED,
// MP 12, UP Board, KEAM) to the button.
describe("PRACTICE_TEST_V_FACT", () => {
  it("names every exam the builder covers, from the builder's own list", () => {
    for (const e of PRACTICE_EXAMS) expect(PRACTICE_TEST_V_FACT).toContain(e.examName);
  });

  it("tells V not to send a student from any other exam to the button", () => {
    expect(PRACTICE_TEST_V_FACT).toMatch(/these exams only/i);
    expect(PRACTICE_TEST_V_FACT).toMatch(/any other exam/i);
    expect(PRACTICE_TEST_V_FACT).toMatch(/PYQs page/);
  });

  it("is in www's page facts and www's test rule, never intl's (intl has no builder)", () => {
    expect(NAV_FACTS.join(" ")).toContain(PRACTICE_TEST_V_FACT);
    expect(INTL_NAV_FACTS.join(" ")).not.toContain(PRACTICE_TEST_V_FACT);

    const www = buildSystemPrompt({ exams: [], plans: [], bankTotal: 1, nav: [] });
    const rule4 = www.split("\n").find((l) => /^4\. /.test(l));
    expect(rule4).toContain(PRACTICE_TEST_V_FACT);

    const intl = buildSystemPrompt({ site: "intl", exams: [], plans: [], bankTotal: 1, nav: INTL_NAV_FACTS });
    expect(intl).not.toContain(PRACTICE_TEST_V_FACT);
  });
});
