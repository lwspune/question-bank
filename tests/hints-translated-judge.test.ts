import { describe, expect, it } from "vitest";
import { judgeTranslatedHint, translatedHintSql } from "../scripts/hints/lib";
import type { HintQuestion } from "@/lib/questions/hintCheck";

const q: HintQuestion = {
  format: "mcq",
  text: "The refractive index of glass is 1.5. What is the speed of light in glass?",
  context: null,
  options: [
    { label: "A", text: "\\(1 \\times 10^8\\) m/s", isCorrect: false },
    { label: "B", text: "\\(2 \\times 10^8\\) m/s", isCorrect: true },
  ],
  numericAnswer: null,
};
const tr = {
  text: "काँच का अपवर्तनांक 1.5 है। काँच में प्रकाश की चाल क्या है?",
  context: null,
  options: { A: "\\(1 \\times 10^8\\) मी/से", B: "\\(2 \\times 10^8\\) मी/से" } as Record<string, string>,
};
const good = "अपवर्तनांक हवा में प्रकाश की चाल (c) को काँच में उसकी चाल (v) से जोड़ता है। सोचिए कि किसे किससे भाग देना है: c को v से, या v को c से?";

describe("judgeTranslatedHint", () => {
  it("writes a clean Hindi hint, trimmed", () => {
    expect(judgeTranslatedHint({ hint: ` ${good} ` }, q, tr)).toEqual({ kind: "write", hint: good });
  });

  it("passes a skip through", () => {
    expect(judgeTranslatedHint({ skip: "cannot translate" }, q, tr)).toEqual({ kind: "skip", reason: "cannot translate" });
  });

  it("refuses a hint left in English", () => {
    const v = judgeTranslatedHint({ hint: "The refractive index links the two speeds. Which way round do you divide them?" }, q, tr);
    expect(v.kind === "reject" && v.problems.join()).toContain("not in the translation's language");
  });

  it("counts LaTeX as neither script, so a maths-heavy Hindi hint passes", () => {
    const h = "\\(\\frac{d}{dx}\\left(x^{2}\\sin x\\right)\\) के लिए गुणनफल नियम लगाइए और दोनों पद अलग से लिखिए।";
    expect(judgeTranslatedHint({ hint: h }, q, tr).kind).toBe("write");
  });

  it("refuses the translated correct option", () => {
    const v = judgeTranslatedHint({ hint: "चाल \\(2 \\times 10^8\\) मी/से निकलेगी, इसे जाँचिए।" }, q, tr);
    expect(v.kind === "reject" && v.problems.join()).toContain("gives the correct option");
  });

  it("refuses an option named in Hindi or Marathi", () => {
    for (const h of ["विकल्प B को ध्यान से देखिए और अपवर्तनांक का सूत्र लगाइए।", "पर्याय (B) नीट पाहा आणि अपवर्तनांकाचे सूत्र वापरा."]) {
      const v = judgeTranslatedHint({ hint: h }, q, tr);
      expect(v.kind === "reject" && v.problems.join()).toContain("names an option letter");
    }
  });

  it("refuses a hint that announces the answer in Hindi or Marathi", () => {
    for (const h of ["सही उत्तर पाने के लिए अपवर्तनांक से चाल को भाग दीजिए।", "बरोबर पर्याय मिळवण्यासाठी अपवर्तनांकाने चालीला भागा."]) {
      const v = judgeTranslatedHint({ hint: h }, q, tr);
      expect(v.kind === "reject" && v.problems.join()).toContain("announces the answer");
    }
  });

  it("reads Devanagari digits as numbers, so a numeric answer cannot hide in them", () => {
    const num: HintQuestion = { format: "numeric", text: "Find the moles in 36 g of water.", context: null, options: [], numericAnswer: 2 };
    const ntr = { text: "३६ ग्रॅम पाण्यातील मोल काढा.", context: null, options: {} };
    const v = judgeTranslatedHint({ hint: "पाण्याचे मोलर वस्तुमान काढा; उत्तर २ च्या जवळ येते का ते पाहा." }, num, ntr);
    expect(v.kind === "reject" && v.problems.join()).toContain("gives the numeric answer");
  });

  it("refuses a dash and a line break, like the English check", () => {
    expect(judgeTranslatedHint({ hint: `${good} — आगे बढ़िए।` }, q, tr).kind).toBe("reject");
    expect(judgeTranslatedHint({ hint: `${good}\nआगे बढ़िए।` }, q, tr).kind).toBe("reject");
  });
});

describe("translatedHintSql", () => {
  const id = "0f8b6d3e-1c2a-4b5d-8e9f-0a1b2c3d4e5f";
  it("writes only an empty hint of that language, dollar-quoted", () => {
    const sql = translatedHintSql([{ id, lang: "hi", hint: "it's \\(x\\)" }], "t1");
    expect(sql).toBe(
      `UPDATE public.question_translations SET hint = $t1$it's \\(x\\)$t1$, updated_at = now() WHERE question_id = '${id}' AND lang = 'hi' AND hint IS NULL;`
    );
  });
  it("refuses a bad id, a bad language and a hint holding the tag", () => {
    expect(() => translatedHintSql([{ id: "x", lang: "hi", hint: "h" }], "t1")).toThrow();
    expect(() => translatedHintSql([{ id, lang: "xx" as "hi", hint: "h" }], "t1")).toThrow();
    expect(() => translatedHintSql([{ id, lang: "mr", hint: "a $t1$ b" }], "t1")).toThrow();
  });
});
