import { describe, expect, it } from "vitest";
import { defaultDueLocal, dueDateText, mixText, toLocalInput } from "@/lib/homework/view";
import { joinHref, joinMessage } from "@/lib/batches/joinLink";

describe("homework wording", () => {
  it("writes a due date in the student's own clock (IST), wherever it runs", () => {
    expect(dueDateText("2027-01-02T15:30:00.000Z")).toBe("Sat 2 Jan, 9:00 pm");
    expect(dueDateText("2027-01-01T20:00:00.000Z")).toBe("Sat 2 Jan, 1:30 am");
  });

  it("says how many questions are marked and how many are not", () => {
    expect(mixText({ marked: 10, written: 0 })).toBe("10 questions, all marked at once");
    expect(mixText({ marked: 1, written: 0 })).toBe("1 question, marked at once");
    expect(mixText({ marked: 7, written: 3 })).toBe("10 questions: 7 marked at once, 3 written (not marked)");
    expect(mixText({ marked: 0, written: 2 })).toBe("2 written questions, not marked");
  });

  it("offers 9 pm two days on, in the browser's clock, and round-trips", () => {
    const v = defaultDueLocal(new Date(2027, 0, 1, 10, 0));
    expect(v).toBe("2027-01-03T21:00");
    expect(toLocalInput(new Date(v).toISOString())).toBe(v);
  });
});

describe("the class join link", () => {
  it("is short and typed as the code is shown", () => {
    expect(joinHref("ABCD2345")).toBe("https://www.pyqvault.com/join/ABCD-2345");
  });
  it("names the institute and the class", () => {
    const m = joinMessage({ orgName: "Sunrise Academy", batchName: "NDA Morning", code: "ABCD2345" });
    expect(m).toContain("Sunrise Academy");
    expect(m).toContain("NDA Morning");
    expect(m).toContain("https://www.pyqvault.com/join/ABCD-2345");
  });
});
