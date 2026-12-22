import { describe, expect, it } from "vitest";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import {
  buildChapterLearnPath,
  buildLearnPath,
  canonicalSubjectName,
  corpusForSubject,
  getChapterByName,
  getSubtopicByName,
  getSubtopicBySlug,
} from "@/lib/notes/goLinks";

// Pull a real (chapter, subtopicSlug, concept) triple from the registry so the
// test tracks live content instead of hard-coded slugs.
const sampleChapter = NOTES_CHAPTERS[0];
const sampleSubtopicSlug = sampleChapter.slugs[0];
const sampleNote = sampleChapter.notes[sampleSubtopicSlug];
const sampleConceptSlug = sampleNote.concepts[0].slug;
const sampleChapterName = sampleChapter.chapter.chapterName;
const sampleSubtopicName = sampleNote.subtopicName;

describe("getSubtopicBySlug", () => {
  it("resolves a known notes subtopic slug to its full location", () => {
    const loc = getSubtopicBySlug(sampleSubtopicSlug);
    expect(loc).not.toBeNull();
    expect(loc).toMatchObject({
      examName: sampleChapter.examName,
      subjectName: sampleChapter.subjectName,
      subjectRoute: sampleChapter.subjectRoute,
      chapterSlug: sampleChapter.chapterSlug,
      chapterName: sampleChapter.chapter.chapterName,
      subtopicSlug: sampleSubtopicSlug,
      subtopicName: sampleNote.subtopicName,
    });
    expect(loc!.conceptSlugs).toContain(sampleConceptSlug);
  });

  it("returns null for an unknown slug", () => {
    expect(getSubtopicBySlug("not-a-real-subtopic-slug")).toBeNull();
  });

  it("returns null for empty / nullish input", () => {
    expect(getSubtopicBySlug(null)).toBeNull();
    expect(getSubtopicBySlug(undefined)).toBeNull();
    expect(getSubtopicBySlug("")).toBeNull();
  });

  it("every notes subtopic slug is globally unique (one location each)", () => {
    const seen = new Set<string>();
    for (const ch of NOTES_CHAPTERS) {
      for (const slug of ch.slugs) {
        expect(seen.has(slug), `duplicate subtopic slug: ${slug}`).toBe(false);
        seen.add(slug);
      }
    }
  });
});

describe("buildLearnPath", () => {
  it("builds the subtopic notes path with a valid concept anchor", () => {
    const path = buildLearnPath(sampleSubtopicSlug, sampleConceptSlug);
    expect(path).toBe(
      `/notes/${sampleChapter.subjectRoute}/${sampleChapter.chapterSlug}/${sampleSubtopicSlug}#${sampleConceptSlug}`
    );
  });

  it("drops the anchor when the concept is unknown for the subtopic", () => {
    const path = buildLearnPath(sampleSubtopicSlug, "bogus-concept-slug");
    expect(path).toBe(
      `/notes/${sampleChapter.subjectRoute}/${sampleChapter.chapterSlug}/${sampleSubtopicSlug}`
    );
  });

  it("omits the anchor entirely when no concept is given", () => {
    const path = buildLearnPath(sampleSubtopicSlug);
    expect(path).toBe(
      `/notes/${sampleChapter.subjectRoute}/${sampleChapter.chapterSlug}/${sampleSubtopicSlug}`
    );
    expect(path).not.toContain("#");
  });

  it("returns null when the subtopic slug doesn't resolve", () => {
    expect(buildLearnPath("not-real", "x")).toBeNull();
    expect(buildLearnPath(null)).toBeNull();
  });

  it("resolves by DB name when given a name + chapter (exam path)", () => {
    const path = buildLearnPath(sampleSubtopicName, null, sampleChapterName);
    expect(path).toBe(
      `/notes/${sampleChapter.subjectRoute}/${sampleChapter.chapterSlug}/${sampleSubtopicSlug}`
    );
  });

  it("returns null for a name with no chapter context", () => {
    expect(buildLearnPath(sampleSubtopicName)).toBeNull();
  });
});

describe("getSubtopicByName (exam path)", () => {
  it("resolves a (chapterName, subtopicName) pair", () => {
    const loc = getSubtopicByName(sampleChapterName, sampleSubtopicName);
    expect(loc?.subtopicSlug).toBe(sampleSubtopicSlug);
  });

  it("returns null for unknown names or missing args", () => {
    expect(getSubtopicByName(sampleChapterName, "Nope")).toBeNull();
    expect(getSubtopicByName(null, sampleSubtopicName)).toBeNull();
    expect(getSubtopicByName(sampleChapterName, null)).toBeNull();
  });
});

describe("getChapterByName (chapter-level path)", () => {
  it("resolves a shipped chapter name to its location", () => {
    const loc = getChapterByName(sampleChapterName);
    expect(loc).not.toBeNull();
    expect(loc?.chapterSlug).toBe(sampleChapter.chapterSlug);
    expect(loc?.subjectRoute).toBe(sampleChapter.subjectRoute);
  });

  it("returns null for unknown / missing input", () => {
    expect(getChapterByName("No Such Chapter XYZ")).toBeNull();
    expect(getChapterByName("")).toBeNull();
    expect(getChapterByName(null)).toBeNull();
    expect(getChapterByName(undefined)).toBeNull();
  });
});

describe("buildChapterLearnPath", () => {
  it("builds the chapter-level notes index path", () => {
    expect(buildChapterLearnPath(sampleChapterName)).toBe(
      `/notes/${sampleChapter.subjectRoute}/${sampleChapter.chapterSlug}`
    );
  });

  it("returns null when the chapter has no notes", () => {
    expect(buildChapterLearnPath("No Such Chapter XYZ")).toBeNull();
    expect(buildChapterLearnPath(null)).toBeNull();
  });
});

describe("subject helpers", () => {
  it("canonicalSubjectName maps the Maths alias, passes others through", () => {
    expect(canonicalSubjectName("Maths")).toBe("Mathematics");
    expect(canonicalSubjectName("Mathematics")).toBe("Mathematics");
    expect(canonicalSubjectName("English")).toBe("English");
    expect(canonicalSubjectName("  Maths ")).toBe("Mathematics");
  });

  it("corpusForSubject picks practice for Maths, pyq otherwise", () => {
    expect(corpusForSubject("Maths")).toBe("practice");
    expect(corpusForSubject("Mathematics")).toBe("practice");
    expect(corpusForSubject("English")).toBe("pyq");
    expect(corpusForSubject("Physics")).toBe("pyq");
  });
});

describe("chapter names shared with CDS", () => {
  // /go/learn carries no exam; nda-tracker's links must keep resolving to NDA
  // after CDS ships chapters of the same name (2026-09-29 regression).
  it.each(["Statistics", "Quadratic Equations"])("%s still resolves to NDA", (name) => {
    expect(getChapterByName(name)?.examName).toBe("NDA");
  });
});

describe("chapter names shared with AFCAT", () => {
  // AFCAT's 20 chapters (2026-10-22) reuse NDA and CDS names and register last;
  // they yield like CDS so /go/learn links keep their existing targets.
  it.each(["Statistics", "Probability"])("%s still resolves to NDA", (name) => {
    expect(getChapterByName(name)?.examName).toBe("NDA");
  });

  it("an AFCAT-only chapter name still resolves to AFCAT", () => {
    expect(getChapterByName("Clock")?.examName).toBe("AFCAT");
  });
});

describe("chapter names shared with RMS CET", () => {
  // RMS CET's 82 notes chapters (2026-12-08) reuse NDA names (Probability,
  // Light, Sound, Grammar); they yield so /go/learn keeps its targets.
  it.each(["Statistics", "Probability"])("%s still resolves to NDA", (name) => {
    expect(getChapterByName(name)?.examName).toBe("NDA");
  });

  it("an RMS-only chapter name still resolves to RMS CET", () => {
    expect(getChapterByName("Reaching the Age of Adolescence")?.examName).toBe("RMS CET Class 9");
  });
});

describe("chapter names shared with AISSEE (2026-12-16)", () => {
  // AISSEE's notes reuse RMS CET's chapter names almost one for one (Average,
  // Reaching the Age of Adolescence) and NDA's (Probability, Light); they yield.
  it.each([
    ["Probability", "NDA"],
    ["Reaching the Age of Adolescence", "RMS CET Class 9"],
    ["Coal and Petroleum", "RMS CET Class 9"],
  ])("%s still resolves to %s", (name, exam) => {
    expect(getChapterByName(name)?.examName).toBe(exam);
  });
});

describe("chapter names shared with the 2026-12-22 notes wave", () => {
  // Karnataka II PUC, Rajasthan 12, MP 10 and 12, SSC CHSL and both RRB NTPC
  // notes reuse NDA, CBSE and SSC CGL names; they yield so /go/learn keeps its targets.
  it.each([
    ["Statistics", "NDA"],
    ["Probability", "NDA"],
    ["Quadratic Equations", "NDA"],
    ["Integrals", "CBSE Class 12"],
    ["Syllogism", "SSC CGL"],
  ])("%s still resolves to %s", (name, exam) => {
    expect(getChapterByName(name)?.examName).toBe(exam);
  });
});

describe("chapter names shared with CBSE Class 10, CUET UG and MPSC (2026-12-15)", () => {
  // Their notes reuse names older chapters hold (Statistics, Matrices, Data
  // Interpretation); they yield so /go/learn keeps its targets.
  it.each([
    ["Statistics", "NDA"],
    ["Quadratic Equations", "NDA"],
    ["Probability", "NDA"],
    ["Matrices", "Maharashtra HSC Class 12"],
    ["Integrals", "CBSE Class 12"],
    ["Data Interpretation", "IMAT"],
    ["Indian Economy", "CDS"],
  ])("%s still resolves to %s", (name, exam) => {
    expect(getChapterByName(name)?.examName).toBe(exam);
  });
  it("MPSC's earlier General Studies chapters keep their links", () => {
    expect(getChapterByName("History of Maharashtra")?.subjectRoute).toBe("mpsc-state-services-history");
  });
  it("a chapter name only the new notes hold still resolves to them", () => {
    expect(getChapterByName("Real Numbers")?.examName).toBe("CBSE Class 10");
  });
});

describe("chapter names shared with the state boards (2026-12-18/19)", () => {
  // MH SSC 10, UP Board 10 and 12 and Bihar 12 register last and reuse NDA,
  // CBSE and HSC names (Statistics, Integrals, Matrices); they must yield.
  const boards = ["Maharashtra State Board Class 10", "UP Board Class 12", "UP Board Class 10", "Bihar Board Class 12"];
  it("no state-board chapter takes a name an earlier exam's chapter holds", () => {
    for (const exam of boards) {
      const firstIdx = NOTES_CHAPTERS.findIndex((c) => c.examName === exam);
      expect(firstIdx).toBeGreaterThanOrEqual(0);
      const earlier = NOTES_CHAPTERS.slice(0, firstIdx);
      for (const c of NOTES_CHAPTERS.filter((x) => x.examName === exam)) {
        if (earlier.some((o) => o.chapter.chapterName === c.chapter.chapterName)) {
          expect(getChapterByName(c.chapter.chapterName)?.examName).not.toBe(exam);
        }
      }
    }
  });
});

describe("chapter names shared with CBSE Class 12", () => {
  // CBSE Class 12's 37 board-notes chapters (2026-11-25) reuse NDA, JEE and MHT-CET names
  // ("Probability", "Matrices", "Current Electricity"); they yield so /go/learn keeps its targets.
  it.each(["Statistics", "Probability"])("%s still resolves to NDA", (name) => {
    expect(getChapterByName(name)?.examName).toBe("NDA");
  });

  it("a CBSE-only chapter name still resolves to CBSE Class 12", () => {
    expect(getChapterByName("Semiconductor Electronics: Materials, Devices and Simple Circuits")?.examName).toBe(
      "CBSE Class 12"
    );
  });
});

describe("chapter names shared with SSC CGL", () => {
  // SSC CGL's Maths catalog is copied from CDS, so every SSC chapter name is
  // already a CDS chapter name; SSC must never take over CDS's links.
  it("no SSC CGL chapter takes a name another exam's chapter holds", () => {
    const ssc = NOTES_CHAPTERS.filter((c) => c.examName === "SSC CGL");
    expect(ssc.length).toBeGreaterThan(0);
    // Tier II registers after Tier I and yields to it (its own describe below),
    // so a name Tier I shares only with Tier II stays Tier I's. RMS CET
    // (2026-12-08) also registers later and yields, so a name SSC shares only
    // with RMS (Analogy, Series, Grammar) stays SSC's, as it was before RMS. The 2026-12-22 wave (SSC CHSL, RRB NTPC, four boards) yields the same way.
    const later = new Set(["SSC CGL", "SSC CGL Tier II", "RMS CET Class 6", "RMS CET Class 9", "AISSEE Class 6", "AISSEE Class 9", "SSC CHSL", "RRB NTPC", "RRB NTPC Undergraduate", "Karnataka II PUC", "Rajasthan Board Class 12", "MP Board Class 10", "MP Board Class 12"]);
    for (const c of ssc) {
      const other = NOTES_CHAPTERS.some((o) => !later.has(o.examName) && o.chapter.chapterName === c.chapter.chapterName);
      if (other) expect(getChapterByName(c.chapter.chapterName)?.examName).not.toBe("SSC CGL");
    }
  });
});

describe("chapter names shared with SSC CGL Tier II", () => {
  // Tier II's catalog is Tier I's (one catalog.json), so its notes chapters carry
  // Tier I's chapter and subtopic names and register after them. /go/learn has no
  // exam, so Tier II must yield like Tier I does, or every existing link moves.
  it("no Tier II chapter or subtopic takes a name an earlier chapter holds", () => {
    const t2 = NOTES_CHAPTERS.filter((c) => c.examName === "SSC CGL Tier II");
    expect(t2.length).toBeGreaterThan(0);
    // Only chapters registered BEFORE Tier II can hold a name it must yield; a
    // later exam that shares one (AISSEE, 2026-12-16) yields to Tier II instead.
    const earlier = NOTES_CHAPTERS.slice(0, NOTES_CHAPTERS.indexOf(t2[0]));
    for (const c of t2) {
      const name = c.chapter.chapterName;
      if (earlier.some((o) => o.chapter.chapterName === name)) {
        expect(getChapterByName(name)?.examName).not.toBe("SSC CGL Tier II");
      }
      for (const note of Object.values(c.notes)) {
        const held = earlier.some(
          (o) => o.examName !== "SSC CGL Tier II" && o.chapter.chapterName === name &&
            Object.values(o.notes).some((n) => n.subtopicName === note.subtopicName)
        );
        if (held) expect(getSubtopicByName(name, note.subtopicName)?.examName).not.toBe("SSC CGL Tier II");
      }
    }
  });
});

describe("chapter names shared with JEE Mains", () => {
  // JEE chapters ship after the NDA and MHT-CET ones and reuse their names, so
  // they yield the same way CDS does rather than re-pointing existing links.
  it("Conic Sections still resolves to MHT-CET", () => {
    expect(getChapterByName("Conic Sections")?.examName).toBe("MHT-CET");
  });
});
