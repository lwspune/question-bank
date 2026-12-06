import { describe, expect, it } from "vitest";
import { BOOKLET_MAX_FILES, BOOKLET_MAX_BYTES, validateBookletStart } from "@/lib/scoreCalc/bookletUploads";

const jpg = { type: "image/jpeg", size: 2_000_000 };

describe("booklet upload start request", () => {
  it("accepts photos of a code we do not hold yet", () => {
    const r = validateBookletStart({ calculator: "rimc", code: "B", files: [jpg, jpg, jpg] }, ["D"]);
    expect(r).toEqual({ ok: true, value: { calculator: "rimc", code: "B", files: [jpg, jpg, jpg] } });
  });

  it("refuses a code we already mark, or one the paper does not print", () => {
    expect(validateBookletStart({ calculator: "rimc", code: "D", files: [jpg] }, ["D"]).ok).toBe(false);
    expect(validateBookletStart({ calculator: "rimc", code: "E", files: [jpg] }, ["D"]).ok).toBe(false);
    expect(validateBookletStart({ calculator: "rimc", code: "b", files: [jpg] }, ["D"]).ok).toBe(false);
  });

  it("refuses an unknown calculator", () => {
    expect(validateBookletStart({ calculator: "jee-main", code: "B", files: [jpg] }, ["D"]).ok).toBe(false);
  });

  it("refuses no photos, too many, a PDF or one too large", () => {
    expect(validateBookletStart({ calculator: "rimc", code: "B", files: [] }, ["D"]).ok).toBe(false);
    expect(validateBookletStart({ calculator: "rimc", code: "B", files: Array(BOOKLET_MAX_FILES + 1).fill(jpg) }, ["D"]).ok).toBe(false);
    expect(validateBookletStart({ calculator: "rimc", code: "B", files: [{ type: "application/pdf", size: 1000 }] }, ["D"]).ok).toBe(false);
    expect(validateBookletStart({ calculator: "rimc", code: "B", files: [{ type: "image/png", size: BOOKLET_MAX_BYTES + 1 }] }, ["D"]).ok).toBe(false);
  });

  it("refuses junk", () => {
    expect(validateBookletStart(null, ["D"]).ok).toBe(false);
    expect(validateBookletStart({ calculator: "rimc" }, ["D"]).ok).toBe(false);
  });
});
