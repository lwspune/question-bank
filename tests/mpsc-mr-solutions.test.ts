import { describe, expect, it } from "vitest";
import { batchFolder, judgeMarathi, mrSkipReason, type MrRow } from "../scripts/mpsc/mrSolutions";

const EN =
  "Statement (c) is incorrect: the account meets the cost of education and marriage.\n" +
  "Statement (d) is incorrect: the scheme covers marriage expenses from 2015.\n" +
  "So the answer is (C) (c), (d).";

const MR =
  "विधान (c) अयोग्य आहे: हे खाते मुलीच्या शिक्षणाचा आणि विवाहाचा खर्च भागवते.\n" +
  "विधान (d) अयोग्य आहे: 2015 पासून ही योजना विवाहाचा खर्चही समाविष्ट करते.\n" +
  "म्हणून उत्तर (C) (c), (d).";

function row(over: Partial<MrRow> = {}): MrRow {
  return {
    id: "q1",
    visibility: "PUBLIC",
    publish_blocked: null,
    cancelled_note: null,
    solution: EN,
    mr: { text: "'सुकन्या समृद्धी योजने' बाबत कोणते विधान अयोग्य आहे ?", solution: null },
    options: [
      { label: "A", is_correct: false },
      { label: "B", is_correct: false },
      { label: "C", is_correct: true },
      { label: "D", is_correct: false },
    ],
    ...over,
  };
}

describe("mrSkipReason", () => {
  it("takes a public, keyed row with an English solution and an empty Marathi one", () => {
    expect(mrSkipReason(row())).toBeNull();
    expect(mrSkipReason(row({ mr: { text: "प्रश्न", solution: "  " } }))).toBeNull();
  });

  it("leaves rows that are not this job's", () => {
    expect(mrSkipReason(row({ visibility: "PRIVATE" }))).toMatch(/PRIVATE/);
    expect(mrSkipReason(row({ publish_blocked: "x" }))).toMatch(/blocked/);
    expect(mrSkipReason(row({ cancelled_note: "x" }))).toMatch(/cancelled/);
    expect(mrSkipReason(row({ solution: " " }))).toMatch(/no English solution/);
    expect(mrSkipReason(row({ mr: null }))).toMatch(/no Marathi question/);
    // Never overwrite a Marathi solution someone already wrote (a notice, a print note).
    expect(mrSkipReason(row({ mr: { text: "प्रश्न", solution: "टीप" } }))).toMatch(/already has a Marathi solution/);
    expect(
      mrSkipReason(row({ options: row().options.map((o) => ({ ...o, is_correct: true })) }))
    ).toMatch(/no key/);
  });
});

describe("judgeMarathi", () => {
  it("writes a Marathi draft that ends on the key", () => {
    const v = judgeMarathi(MR, row());
    expect(v).toEqual({ kind: "write", solution: MR, warnings: [] });
  });

  it("skips before judging when the row is not this job's", () => {
    expect(judgeMarathi(MR, row({ visibility: "PRIVATE" })).kind).toBe("skip");
  });

  it("rejects a missing draft", () => {
    expect(judgeMarathi(undefined, row())).toMatchObject({ kind: "reject", problems: ["no draft"] });
    expect(judgeMarathi("  ", row())).toMatchObject({ kind: "reject" });
  });

  it("rejects a last line on another letter, and one in the English form", () => {
    const wrong = judgeMarathi(MR.replace("म्हणून उत्तर (C)", "म्हणून उत्तर (B)"), row());
    expect(wrong.kind).toBe("reject");
    expect((wrong as { problems: string[] }).problems.join()).toMatch(/\(C\)/);
    const english = judgeMarathi(MR.replace("म्हणून उत्तर (C)", "So the answer is (C)"), row());
    expect(english.kind).toBe("reject");
  });

  it("rejects a draft that is mostly English", () => {
    const v = judgeMarathi(EN.replace("So the answer is (C)", "म्हणून उत्तर (C)"), row());
    expect(v.kind).toBe("reject");
    expect((v as { problems: string[] }).problems.join()).toMatch(/Latin/);
  });

  it("rejects the shared text problems: a dash, a method note", () => {
    expect(judgeMarathi(MR.replace("आहे:", "आहे —"), row()).kind).toBe("reject");
    expect(judgeMarathi(`*हल PYQ Vault द्वारा*\n${MR}`, row()).kind).toBe("reject");
  });

  it("warns, never rejects, when the numbers differ from the English", () => {
    const v = judgeMarathi(MR.replace("2015", "2016"), row());
    expect(v.kind).toBe("write");
    expect((v as { warnings: string[] }).warnings.join()).toMatch(/2016/);
  });

  it("reads Devanagari digits as the same numbers", () => {
    const v = judgeMarathi(MR.replace("2015", "२०१५"), row());
    expect(v).toMatchObject({ kind: "write", warnings: [] });
  });
});

describe("batchFolder", () => {
  it("keeps the old folder when none is named", () => {
    expect(batchFolder(undefined)).toBe("mpsc-mr");
  });
  it("lets two sets be written side by side", () => {
    expect(batchFolder("mpsc-mr-ssp")).toBe("mpsc-mr-ssp");
  });
  it("refuses a name that could leave the solutions folder or land in another lane's", () => {
    for (const bad of ["../x", "b54-gcm", "mpsc-mr/../..", ""]) expect(() => batchFolder(bad)).toThrow();
  });
});
