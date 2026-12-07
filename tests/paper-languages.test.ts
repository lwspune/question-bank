import { describe, expect, it } from "vitest";
import {
  hreflangAlternates,
  paperPageCopy,
  isLangSegment,
  langLinkLabel,
  langPairFor,
  localizedPaperName,
  paperLangPair,
  paperLangSitemapPaths,
  type PaperLangRow,
} from "@/lib/questionPapers/paperLanguages";

const BASE = "/question-papers/up-board-12/physics/2025-322-ab";

describe("paperLangPair: which language each of a paper's two URLs shows", () => {
  it("UP Board (opens in Hindi): the existing URL stays Hindi, the new one is English", () => {
    expect(paperLangPair("hi", "hi")).toEqual({ translated: "hi", originalView: "hi", original: "hi", alternate: "en" });
  });

  it("MH SSC 10 (opens in both): the existing URL stays both (tagged en), the new one is Marathi only", () => {
    expect(paperLangPair(null, "mr")).toEqual({ translated: "mr", originalView: "both", original: "en", alternate: "mr" });
  });

  it("a Hindi exam that opens in English (Bihar later): the new URL is Hindi", () => {
    expect(paperLangPair(null, "hi")).toEqual({ translated: "hi", originalView: "en", original: "en", alternate: "hi" });
  });

  it("Kerala Plus Two (opens in both): the new URL is Malayalam only", () => {
    expect(paperLangPair(null, "ml")).toEqual({ translated: "ml", originalView: "both", original: "en", alternate: "ml" });
  });

  it("the two URLs never claim the same language", () => {
    for (const def of [null, "en", "hi", "mr", "both"] as const) {
      for (const tr of ["hi", "mr", "ml"] as const) {
        const p = paperLangPair(def, tr);
        expect(p.original).not.toBe(p.alternate);
      }
    }
  });
});

describe("langPairFor: only a fully translated paper gets a second URL", () => {
  const rows: PaperLangRow[] = [{ examId: "e1", subjectId: "s1", groupSlug: "2025", lang: "mr" }];

  it("finds the row for this paper", () => {
    expect(langPairFor(rows, { examId: "e1", subjectId: "s1", groupSlug: "2025" }, null)?.alternate).toBe("mr");
  });

  it("returns null for a paper the database did not list (not fully translated)", () => {
    expect(langPairFor(rows, { examId: "e1", subjectId: "s1", groupSlug: "2024" }, null)).toBeNull();
    expect(langPairFor(rows, { examId: "e1", subjectId: "s2", groupSlug: "2025" }, null)).toBeNull();
  });
});

describe("isLangSegment", () => {
  it("accepts the four printed languages and nothing else", () => {
    expect(["en", "hi", "mr", "ml"].every(isLangSegment)).toBe(true);
    expect(["both", "EN", "fr", "", "2025"].some(isLangSegment)).toBe(false);
  });
});

describe("hreflangAlternates: both URLs name each other, plus x-default", () => {
  it("UP: hi = existing, en = /en", () => {
    expect(hreflangAlternates(BASE, paperLangPair("hi", "hi"))).toEqual({
      hi: BASE,
      en: `${BASE}/en`,
      "x-default": BASE,
    });
  });

  it("MH SSC: en = existing (both), mr = /mr", () => {
    expect(hreflangAlternates(BASE, paperLangPair(null, "mr"))).toEqual({
      en: BASE,
      mr: `${BASE}/mr`,
      "x-default": BASE,
    });
  });
});

describe("langLinkLabel: the link is written in the language it leads to", () => {
  it("to English", () => expect(langLinkLabel("en")).toBe("Read this paper in English"));
  it("to Hindi", () => expect(langLinkLabel("hi")).toBe("यह प्रश्नपत्र हिन्दी में पढ़ें"));
  it("to Marathi only", () => expect(langLinkLabel("mr")).toBe("ही प्रश्नपत्रिका फक्त मराठीत वाचा"));
  it("to Malayalam only", () => expect(langLinkLabel("ml")).toBe("ഈ ചോദ്യപേപ്പർ മലയാളത്തിൽ മാത്രം വായിക്കുക"));
  it("back to a Malayalam page that shows both", () =>
    expect(langLinkLabel("both", "ml")).toBe("Read in English and Malayalam / ഇംഗ്ലീഷിലും മലയാളത്തിലും വായിക്കുക"));
  it("back to the page that shows both", () => expect(langLinkLabel("both", "mr")).toBe("Read in English and Marathi / इंग्रजी व मराठीत वाचा"));
});

describe("localizedPaperName", () => {
  const mh = { examSlug: "mh-ssc-10", subjectName: "Algebra", year: 2024, sitting: "July", englishName: "X question paper" };

  it("names a Maharashtra paper in Marathi, as Balbharati names the subject", () => {
    expect(localizedPaperName("mr", mh)).toBe("महाराष्ट्र बोर्ड इयत्ता 10 वी गणित भाग 1 (बीजगणित) प्रश्नपत्रिका जुलै 2024");
    expect(localizedPaperName("mr", { ...mh, subjectName: "History", sitting: "March" })).toBe(
      "महाराष्ट्र बोर्ड इयत्ता 10 वी इतिहास व राज्यशास्त्र प्रश्नपत्रिका मार्च 2024"
    );
    expect(localizedPaperName("mr", { ...mh, subjectName: "Science and Technology II", sitting: "June" })).toBe(
      "महाराष्ट्र बोर्ड इयत्ता 10 वी विज्ञान आणि तंत्रज्ञान भाग 2 प्रश्नपत्रिका जून 2024"
    );
  });

  it("falls back to the English name when a subject or exam has no Marathi name", () => {
    expect(localizedPaperName("mr", { ...mh, subjectName: "Drawing" })).toBe("X question paper");
    expect(localizedPaperName("mr", { ...mh, examSlug: "cbse-10" })).toBe("X question paper");
  });

  it("English keeps the English name; Hindi without a map keeps it too", () => {
    expect(localizedPaperName("en", mh)).toBe("X question paper");
    expect(localizedPaperName("hi", mh)).toBe("X question paper");
  });
});

describe("paperLangSitemapPaths", () => {
  it("lists the second URL of every fully translated paper, by the exam's own rule", () => {
    const rows: PaperLangRow[] = [
      { examId: "up", subjectId: "phy", groupSlug: "2025-322-ab", lang: "hi" },
      { examId: "mh", subjectId: "alg", groupSlug: "2024", lang: "mr" },
      { examId: "gone", subjectId: "x", groupSlug: "1", lang: "hi" },
    ];
    const papers = [
      { examId: "up", examName: "UP Board Class 12", subjectId: "phy", subjectName: "Physics", groupSlug: "2025-322-ab" },
      { examId: "mh", examName: "Maharashtra State Board Class 10", subjectId: "alg", subjectName: "Algebra", groupSlug: "2024" },
    ];
    const slugOf = (n: string) => (n.startsWith("UP") ? "up-board-12" : "mh-ssc-10");
    const defaultOf = (slug: string) => (slug === "up-board-12" ? ("hi" as const) : null);
    expect(paperLangSitemapPaths(rows, papers, slugOf, defaultOf)).toEqual([
      "/question-papers/mh-ssc-10/algebra/2024/mr",
      "/question-papers/up-board-12/physics/2025-322-ab/en",
    ]);
  });
});

describe("paperPageCopy: the page's fixed words in its language", () => {
  it("Malayalam uses the board's own words (score, OR = അല്ലെങ്കിൽ)", () => {
    const c = paperPageCopy("ml");
    expect(c.or).toBe("അല്ലെങ്കിൽ");
    expect(c.time(2)).toBe("സമയം 2 മണിക്കൂർ");
    for (const v of [c.withAnswers, c.maxMarks, c.intro]) expect(v).toMatch(/[\u0D00-\u0D7F]/);
  });
});
