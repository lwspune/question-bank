/**
 * Photo questions in V (V_SPEC.md step 4, 2026-12-21): a student sends a photo
 * of a question; Haiku reads it into text, V looks for it in the bank, and with
 * no match explains the concept and offers one of ours. V never solves the
 * photo's own question. Photos are kept 30 days, then only the text.
 */
import { describe, it, expect, vi } from "vitest";
import {
  PHOTO_KEEP_DAYS,
  PHOTO_LONG_EDGE,
  shrinkSize,
  PHOTO_MAX_BYTES,
  NOT_MINE_MESSAGE,
  NO_QUESTION_LINE,
  PHOTOS_PER_HOUR,
  READ_FAILED_LINE,
  photoLimitLine,
  checkPhotoUpload,
  isNotMine,
  parsePhotoRead,
  photoAwareSearch,
  photoReadCostUsd,
  photoMessage,
  photoNote,
  photoPurgeCutoff,
  photoSearchTexts,
  photoStoragePath,
  photoStudentNote,
  sniffImageType,
  type PhotoRead,
} from "@/lib/chat/photo";

const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10]);
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const WEBP = new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x45, 0x42, 0x50]);

describe("sniffImageType", () => {
  it("knows JPEG, PNG and WebP by their first bytes", () => {
    expect(sniffImageType(JPEG)).toBe("image/jpeg");
    expect(sniffImageType(PNG)).toBe("image/png");
    expect(sniffImageType(WEBP)).toBe("image/webp");
  });

  it("refuses anything else, whatever its name says (a PDF, a GIF, a RIFF that is not WebP)", () => {
    expect(sniffImageType(new TextEncoder().encode("%PDF-1.7"))).toBeNull();
    expect(sniffImageType(new TextEncoder().encode("GIF89a"))).toBeNull();
    expect(sniffImageType(new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x41, 0x56, 0x45]))).toBeNull();
    expect(sniffImageType(new Uint8Array([]))).toBeNull();
  });
});

describe("checkPhotoUpload", () => {
  it("takes a photo up to 2 MB", () => {
    expect(PHOTO_MAX_BYTES).toBe(2 * 1024 * 1024);
    expect(checkPhotoUpload(JPEG, 1000)).toEqual({ ok: true, type: "image/jpeg" });
  });

  it("refuses an empty file, one over 2 MB, and one that is not a photo", () => {
    expect(checkPhotoUpload(new Uint8Array([]), 0).ok).toBe(false);
    expect(checkPhotoUpload(JPEG, PHOTO_MAX_BYTES + 1).ok).toBe(false);
    expect(checkPhotoUpload(new TextEncoder().encode("%PDF-1.7"), 100).ok).toBe(false);
  });
});

describe("parsePhotoRead", () => {
  const good = {
    questions: [{ stem: "  How is carbon black obtained? ", options: ["Heating wood", " Incomplete combustion ", ""], english_stem: "How is carbon black obtained?" }],
    note: "",
  };

  it("reads the model's JSON, trims it and drops empty options", () => {
    expect(parsePhotoRead(JSON.stringify(good))).toEqual({
      questions: [{ stem: "How is carbon black obtained?", options: ["Heating wood", "Incomplete combustion"], englishStem: "How is carbon black obtained?" }],
      note: "",
    });
  });

  it("is null for text that is not JSON or not the shape", () => {
    expect(parsePhotoRead("not json")).toBeNull();
    expect(parsePhotoRead(JSON.stringify({ questions: "x", note: "" }))).toBeNull();
    expect(parsePhotoRead(JSON.stringify({ note: "" }))).toBeNull();
  });

  it("keeps at most 3 questions and 6 options, drops a question with no stem, and caps the lengths", () => {
    const many = {
      questions: [
        { stem: "", options: [], english_stem: "" },
        ...Array.from({ length: 5 }, (_, i) => ({ stem: `Q${i} ${"x".repeat(3000)}`, options: Array.from({ length: 9 }, () => "o".repeat(900)), english_stem: `Q${i}` })),
      ],
      note: "n".repeat(900),
    };
    const r = parsePhotoRead(JSON.stringify(many))!;
    expect(r.questions).toHaveLength(3);
    expect(r.questions[0].stem.startsWith("Q0")).toBe(true);
    expect(r.questions[0].stem.length).toBeLessThanOrEqual(2000);
    expect(r.questions[0].options).toHaveLength(6);
    expect(r.questions[0].options[0].length).toBeLessThanOrEqual(500);
    expect(r.note.length).toBeLessThanOrEqual(300);
  });

  it("an empty English stem falls back to the stem", () => {
    const r = parsePhotoRead(JSON.stringify({ questions: [{ stem: "किसका", options: [], english_stem: " " }], note: "" }))!;
    expect(r.questions[0].englishStem).toBe("किसका");
  });
});

const read: PhotoRead = {
  questions: [
    { stem: "कार्बन ब्लैक कैसे प्राप्त होता है?", options: ["लकड़ी", "दहन"], englishStem: "How is carbon black obtained?" },
    { stem: "Second question", options: [], englishStem: "Second question" },
  ],
  note: "",
};

describe("photoMessage", () => {
  it("is the first question with its options, as the student's message", () => {
    expect(photoMessage(read)).toBe("Question from my photo:\nकार्बन ब्लैक कैसे प्राप्त होता है?\n(a) लकड़ी\n(b) दहन");
  });

  it("fits V's 500-character message limit", () => {
    const long: PhotoRead = { questions: [{ stem: "y".repeat(2000), options: ["o".repeat(400)], englishStem: "y" }], note: "" };
    const m = photoMessage(long);
    expect(m.length).toBeLessThanOrEqual(500);
    expect(m.endsWith("...")).toBe(true);
  });

  it("never cuts inside a formula: a half one shows as raw code in the bubble (2026-12-25)", () => {
    const stem = `${"y".repeat(450)} \\(\\frac{${"a".repeat(60)}}{4}\\)`;
    const m = photoMessage({ questions: [{ stem, options: [], englishStem: stem }], note: "" });
    expect(m).toBe(`Question from my photo:\n${"y".repeat(450)}...`);
  });

  it("keeps a whole formula that ends before the cut", () => {
    const stem = `\\(\\frac{L}{4}\\) ${"y".repeat(600)}`;
    const m = photoMessage({ questions: [{ stem, options: [], englishStem: stem }], note: "" });
    expect(m).toHaveLength(500);
    expect(m).toContain("\\(\\frac{L}{4}\\)");
  });
});

describe("photoStudentNote", () => {
  it("says which question was taken when the photo held more than one", () => {
    expect(photoStudentNote(read)).toBe("Your photo has 2 questions. I took the first one. Crop the photo to one question to ask about another.");
  });

  it("is null for a photo of one question", () => {
    expect(photoStudentNote({ questions: [read.questions[0]], note: "" })).toBeNull();
  });
});

describe("photoSearchTexts", () => {
  it("searches the stem, then its English when that differs", () => {
    expect(photoSearchTexts(read)).toEqual(["कार्बन ब्लैक कैसे प्राप्त होता है?", "How is carbon black obtained?"]);
  });

  it("searches an English stem once", () => {
    expect(photoSearchTexts({ questions: [{ stem: "Same", options: [], englishStem: "Same" }], note: "" })).toEqual(["Same"]);
  });

  it("is empty for a photo with no question", () => {
    expect(photoSearchTexts({ questions: [], note: "a page of notes" })).toEqual([]);
  });
});

describe("photoAwareSearch", () => {
  const hit = (id: string) => [{ id, snippet: "s", where: "w" }];

  it("tries V's own text first", async () => {
    const search = vi.fn(async (t: string) => (t === "v text" ? hit("q1") : []));
    expect(await photoAwareSearch(search, read, [])("v text", null)).toEqual(hit("q1"));
    expect(search).toHaveBeenCalledTimes(1);
  });

  it("then the photo's stem, then its English", async () => {
    const search = vi.fn(async (t: string) => (t === "How is carbon black obtained?" ? hit("q2") : []));
    expect(await photoAwareSearch(search, read, [])("v text", "ch1")).toEqual(hit("q2"));
    expect(search.mock.calls).toEqual([
      ["v text", "ch1"],
      ["कार्बन ब्लैक कैसे प्राप्त होता है?", "ch1"],
      ["How is carbon black obtained?", "ch1"],
    ]);
  });

  it("never offers a question the student said is not theirs", async () => {
    const search = vi.fn(async () => [...hit("rejected"), ...hit("q3")]);
    expect((await photoAwareSearch(search, read, ["rejected"])("v text", null)).map((m) => m.id)).toEqual(["q3"]);
  });
});

describe("photoNote (what V alone is told)", () => {
  it("says the message came from a photo, and that V does not work out the photo's question", () => {
    const n = photoNote(read, { notMine: false });
    expect(n).toContain("photo");
    expect(n).toContain("find_question");
    expect(n).toContain("explain_concept");
    expect(n).toMatch(/do not work out/i);
    expect(n).toContain("How is carbon black obtained?");
  });

  it("after Not mine: no new search, the concept instead", () => {
    const n = photoNote(read, { notMine: true });
    expect(n).toMatch(/not the one/i);
    expect(n).toMatch(/do not call find_question/i);
    expect(n).toContain("explain_concept");
  });
});

describe("Not mine", () => {
  it("is a fixed message the card sends", () => {
    expect(isNotMine(NOT_MINE_MESSAGE)).toBe(true);
    expect(isNotMine(` ${NOT_MINE_MESSAGE} `)).toBe(true);
    expect(isNotMine("not mine")).toBe(false);
  });
});

describe("keeping photos", () => {
  it("keeps a photo 30 days", () => {
    expect(PHOTO_KEEP_DAYS).toBe(30);
    expect(photoPurgeCutoff(new Date("2026-12-31T00:00:00Z")).toISOString()).toBe("2026-12-01T00:00:00.000Z");
  });

  it("files a photo under its owner, named by its id", () => {
    expect(photoStoragePath("u1", "p1", "image/jpeg")).toBe("u1/p1.jpg");
    expect(photoStoragePath("u1", "p1", "image/png")).toBe("u1/p1.png");
    expect(photoStoragePath("u1", "p1", "image/webp")).toBe("u1/p1.webp");
  });
});

describe("what the student is told when a photo is not read", () => {
  it("names the wait when they have sent 5 photos this hour", () => {
    expect(PHOTOS_PER_HOUR).toBe(5);
    expect(photoLimitLine(30)).toBe("You've sent 5 photos this hour. You can send another in 1 minute, or type the question.");
    expect(photoLimitLine(600)).toBe("You've sent 5 photos this hour. You can send another in 10 minutes, or type the question.");
  });

  it("asks for a clearer photo when none was found, and to retry when the read failed", () => {
    expect(NO_QUESTION_LINE).toMatch(/could not find a question/i);
    expect(READ_FAILED_LINE).toMatch(/try again/i);
  });
});

describe("shrinkSize (the chat window shrinks a photo before sending)", () => {
  it("scales the longer edge down to the limit, keeping the shape", () => {
    expect(PHOTO_LONG_EDGE).toBe(1600);
    expect(shrinkSize(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 });
    expect(shrinkSize(3000, 4000, 1600)).toEqual({ width: 1200, height: 1600 });
  });

  it("never makes a small photo bigger", () => {
    expect(shrinkSize(800, 600, 1600)).toEqual({ width: 800, height: 600 });
  });
});

describe("photoReadCostUsd", () => {
  it("prices a read at Haiku 5.5's list price: $0.10 in, $0.50 out per million tokens", () => {
    expect(photoReadCostUsd(1_000_000, 0)).toBeCloseTo(0.1, 10);
    expect(photoReadCostUsd(1700, 300)).toBeCloseTo(0.00032, 10);
  });
});
