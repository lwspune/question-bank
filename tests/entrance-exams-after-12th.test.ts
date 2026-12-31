/**
 * /entrance-exams-after-12th: every entrance exam a Class 12 student can sit,
 * soonest registration deadline first (owner, 2026-12-11). The catalogue is
 * hand-checked data; these tests pin what a student relies on: an exam is
 * "open" only on a real date the body has given, a deadline group never
 * hides a closed exam, every exam links to its body's own site, and an exam
 * the bank does not carry can still have its pattern and syllabus page.
 */
import { describe, expect, it } from "vitest";
import { EXAM_REGISTRY, getExamBySlug } from "@/lib/exam/examContext";
import { ENTRANCE_EXAMS, type EntranceExam, type Registration } from "@/lib/entranceExams/catalog";
import {
  ENTRANCE_EXAMS_PATH,
  closesInDays,
  groupByDeadline,
  monthEnd,
  registrationLine,
  registrationState,
} from "@/lib/entranceExams/select";
import { catalogOnlyExam, getSyllabusExam, isArticleExamSlug } from "@/lib/entranceExams/syllabusExam";
import { checkHref, validateArticle, type ArticleInput } from "@/lib/blog/articleBody";

const reg = (r: Partial<Registration>): Registration => ({
  opens: null,
  closes: null,
  status: "official",
  text: "x",
  ...r,
});

const exam = (id: string, r: Partial<Registration>): EntranceExam => ({
  id,
  examKey: id,
  name: id.toUpperCase(),
  shortName: id.toUpperCase(),
  field: "engineering",
  body: "A body",
  forWhat: "Admission to something.",
  registration: reg(r),
  examDate: { text: "May 2027", status: "expected" },
  officialUrl: "https://example.ac.in/",
  sourceUrl: "https://example.ac.in/",
  checkedOn: "2026-12-11",
});

describe("monthEnd", () => {
  it("ends a month on its last day, leap years included", () => {
    expect(monthEnd("2027-02")).toBe("2027-02-28");
    expect(monthEnd("2028-02")).toBe("2028-02-29");
    expect(monthEnd("2027-12")).toBe("2027-12-31");
  });

  it("leaves a full date alone", () => {
    expect(monthEnd("2027-03-16")).toBe("2027-03-16");
  });
});

describe("registrationState", () => {
  const today = "2026-12-11";

  it("is open between a real opening date and the closing date", () => {
    expect(registrationState(reg({ opens: "2026-12-02", closes: "2026-12-22" }), today)).toBe("open");
    expect(registrationState(reg({ opens: "2026-12-11", closes: "2026-12-11" }), today)).toBe("open");
  });

  it("is never open on an expected month: that is a guess, not an open form", () => {
    expect(registrationState(reg({ opens: "2026-12", closes: "2027-01", status: "expected" }), today)).toBe("upcoming");
  });

  it("is never open when the window is only expected, even with full dates", () => {
    expect(
      registrationState(reg({ opens: "2026-12-01", closes: "2027-01-10", status: "expected" }), today)
    ).toBe("upcoming");
  });

  it("is closed once the closing day has passed", () => {
    expect(registrationState(reg({ opens: "2026-10-24", closes: "2026-11-22" }), today)).toBe("closed");
  });

  it("counts a month-only close as the whole month", () => {
    expect(registrationState(reg({ closes: "2026-12", status: "expected" }), today)).toBe("upcoming");
    expect(registrationState(reg({ closes: "2026-11", status: "expected" }), today)).toBe("closed");
  });

  it("is unknown when there are no dates at all", () => {
    expect(registrationState(reg({}), today)).toBe("unknown");
  });

  it("is upcoming when only the opening date is known and it is ahead", () => {
    expect(registrationState(reg({ opens: "2027-03" , status: "expected" }), today)).toBe("upcoming");
  });
});

describe("closesInDays", () => {
  it("counts days to a real closing date", () => {
    expect(closesInDays(reg({ opens: "2026-12-02", closes: "2026-12-22" }), "2026-12-11")).toBe(11);
  });

  it("gives nothing for a month-only or expected close", () => {
    expect(closesInDays(reg({ closes: "2027-02", status: "expected" }), "2026-12-11")).toBeNull();
    expect(closesInDays(reg({ closes: "2027-02-03", status: "expected" }), "2026-12-11")).toBeNull();
  });
});

describe("registrationLine", () => {
  const today = "2026-12-11";
  it("says how long is left on an open form", () => {
    expect(registrationLine(reg({ opens: "2026-12-02", closes: "2026-12-22" }), today)).toBe(
      "Open now: apply by 22 December 2026"
    );
  });
  it("names the closed day", () => {
    expect(registrationLine(reg({ opens: "2026-10-24", closes: "2026-11-22" }), today)).toBe(
      "Closed on 22 November 2026"
    );
  });
  it("marks an expected window as expected", () => {
    expect(registrationLine(reg({ opens: "2027-01", closes: "2027-02", status: "expected" }), today)).toBe(
      "Expected: January to February 2027"
    );
  });
});

describe("groupByDeadline", () => {
  const today = "2026-12-11";
  const exams = [
    exam("late", { opens: "2027-02", closes: "2027-03", status: "expected" }),
    exam("soon", { opens: "2026-12-02", closes: "2026-12-22" }),
    exam("jan-b", { closes: "2027-01-31" }),
    exam("jan-a", { closes: "2027-01-05" }),
    exam("gone", { opens: "2026-10-01", closes: "2026-10-31" }),
    exam("gone-later", { opens: "2026-11-01", closes: "2026-12-04" }),
    exam("nodates", {}),
  ];
  const groups = groupByDeadline(exams, today);

  it("puts open forms first, then months soonest first, then exams with no dates, then closed ones", () => {
    expect(groups.map((g) => g.key)).toEqual(["open", "2027-01", "2027-03", "no-dates", "closed"]);
  });

  it("orders open forms by their closing date, whatever month that is", () => {
    const g = groupByDeadline(
      [exam("far", { opens: "2026-10-20", closes: "2027-03-31" }), exam("near", { opens: "2026-12-02", closes: "2026-12-22" })],
      today
    );
    expect(g[0]).toMatchObject({ key: "open", title: "Open now" });
    expect(g[0].exams.map((e) => e.id)).toEqual(["near", "far"]);
  });

  it("titles a month group by its closing month", () => {
    expect(groups[1].title).toBe("Registration closes in January 2027");
  });

  it("orders exams in a month by their closing day", () => {
    expect(groups[1].exams.map((e) => e.id)).toEqual(["jan-a", "jan-b"]);
  });

  it("shows the most recently closed first", () => {
    expect(groups.at(-1)!.exams.map((e) => e.id)).toEqual(["gone-later", "gone"]);
  });

  it("loses no exam", () => {
    expect(groups.flatMap((g) => g.exams).length).toBe(exams.length);
  });
});

describe("the catalogue", () => {
  const registry = new Set(EXAM_REGISTRY.map((e) => e.slug as string));
  const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const DATE = /^\d{4}-\d{2}(-\d{2})?$/;

  it("has unique ids", () => {
    const ids = ENTRANCE_EXAMS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keys an exam we carry by its registry slug, and any other exam by a slug the registry does not use", () => {
    for (const e of ENTRANCE_EXAMS) {
      expect(e.examKey, e.id).toMatch(SLUG);
      if (e.registrySlug) {
        expect(getExamBySlug(e.registrySlug), e.id).toBeTruthy();
        expect(e.examKey, e.id).toBe(e.registrySlug);
      } else {
        expect(registry.has(e.examKey), `${e.id} collides with a registry slug`).toBe(false);
      }
    }
  });

  it("gives one short name to rows sharing a key (JEE Main's two sessions are one exam page)", () => {
    const byKey = new Map<string, Set<string>>();
    for (const e of ENTRANCE_EXAMS) {
      byKey.set(e.examKey, (byKey.get(e.examKey) ?? new Set()).add(e.shortName));
    }
    for (const [key, names] of byKey) expect(names.size, key).toBe(1);
  });

  it("writes every date as YYYY-MM or YYYY-MM-DD, closing on or after opening", () => {
    for (const e of ENTRANCE_EXAMS) {
      const { opens, closes } = e.registration;
      if (opens) expect(opens, e.id).toMatch(DATE);
      if (closes) expect(closes, e.id).toMatch(DATE);
      if (opens && closes) expect(monthEnd(closes) >= opens.slice(0, 7), e.id).toBe(true);
      expect(e.checkedOn, e.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("never calls an expected window open-now-able with a full opening date it has not seen", () => {
    for (const e of ENTRANCE_EXAMS.filter((x) => x.registration.status === "expected")) {
      expect(e.registration.text.toLowerCase(), e.id).toMatch(/expected|usually|last year|likely/);
    }
  });

  it("links every exam to its body's own https site", () => {
    for (const e of ENTRANCE_EXAMS) {
      expect(e.officialUrl.startsWith("https://"), e.id).toBe(true);
      expect(e.sourceUrl.startsWith("https://"), e.id).toBe(true);
      expect(checkHref(e.officialUrl), e.id).toMatchObject({ ok: true, official: true });
    }
  });

  // Facts read from the bodies' own notices on 2026-12-11 while writing the exam pages.
  // When a row is refreshed from a newer notice, update these with it.
  describe("rows checked against the official notices", () => {
    const row = (id: string) => {
      const e = ENTRANCE_EXAMS.find((x) => x.id === id);
      if (!e) throw new Error(`no row ${id}`);
      return e;
    };

    it("sends Agniveervayu to the IAF's live recruitment site (agnipathvayu.cdac.in is gone)", () => {
      const e = row("agniveervayu");
      expect(new URL(e.officialUrl).hostname).toBe("iafrecruitment.edcil.co.in");
      expect(new URL(e.sourceUrl).hostname).toBe("iafrecruitment.edcil.co.in");
    });

    it("expects WBJEE's form from March, as in 2026 (opened 10 March)", () => {
      expect(row("wbjee").registration.opens).toBe("2027-03");
    });

    it("keeps the MAH BBA/BCA form open into March, as in 2026 (closed 25 March)", () => {
      expect(row("mah-bba-bca-cet").registration.closes).toBe("2027-03");
    });

    it("gives the CET Cell's probable 2027 dates, second attempts included", () => {
      expect(row("mah-llb-5-cet").examDate.text).toMatch(/28 and 29 March 2027.*24 May/);
      expect(row("mah-bba-bca-cet").examDate.text).toMatch(/28 to 30 April 2027.*27 and 28 May/);
      expect(row("mah-bsc-nursing-cet").examDate.text).toMatch(/18 and 19 May 2027/);
    });

    it("expects BITSAT's form from December, as the BITS FD page says, and last year's close on 19 March", () => {
      const e = row("bitsat");
      expect(e.registration.opens).toBe("2026-12");
      expect(e.registration.text).toMatch(/19 March/);
      expect(e.registration.text).not.toMatch(/16 March/);
    });

    it("gives CUSAT's posted 2027 dates (8, 9 and 10 May) as official, and the prospectus's 5 March close", () => {
      const e = row("cusat-cat");
      expect(e.examDate.status).toBe("official");
      expect(e.examDate.text).toMatch(/8, 9 and 10 May 2027/);
      expect(e.registration.text).toMatch(/5 March/);
      expect(e.registration.text).not.toMatch(/25 March/);
    });

    it("never sells OJEE as first-year engineering (B.Tech goes through JEE Main)", () => {
      const e = row("ojee");
      expect(e.field).not.toBe("engineering");
      expect(e.forWhat).toMatch(/B\.Pharm/);
      expect(e.forWhat).toMatch(/JEE Main/);
      expect(e.registration.text).toMatch(/22 March/);
      expect(e.registration.text).not.toMatch(/29 March/);
    });

    it("expects TS EAPCET's form to close in April, as in 2026 (4 April without a late fee)", () => {
      const e = row("ts-eapcet");
      expect(e.registration.closes).toBe("2027-04");
      expect(e.registration.text).toMatch(/4 April/);
    });

    it("states no NATA opening day the Council never published", () => {
      expect(row("nata").registration.text).not.toMatch(/9 March/);
    });
  });

  it("uses no em dash in anything a student reads", () => {
    const dash = /(—|\s–\s|\s--\s)/;
    for (const e of ENTRANCE_EXAMS) {
      for (const t of [e.name, e.body, e.forWhat, e.registration.text, e.examDate.text]) {
        expect(dash.test(t), `${e.id}: ${t}`).toBe(false);
      }
    }
  });
});

describe("pattern and syllabus pages", () => {
  it("lives at a stable path", () => {
    expect(ENTRANCE_EXAMS_PATH).toBe("/entrance-exams-after-12th");
  });

  it("resolves an exam we carry from the registry", () => {
    const s = getSyllabusExam("jee-mains");
    expect(s?.registry?.slug).toBe("jee-mains");
  });

  it("resolves an exam we do not carry from the catalogue, with no registry entry", () => {
    const s = getSyllabusExam("viteee");
    expect(s).toMatchObject({ slug: "viteee", registry: null });
    expect(s?.displayName).toBe("VITEEE");
    expect(catalogOnlyExam("viteee")?.examKey).toBe("viteee");
    // BITSAT joined the bank on 2026-12-31, so its page now also shows live paper facts
    expect(getSyllabusExam("bitsat")?.registry?.slug).toBe("bitsat");
  });

  it("refuses an unknown exam", () => {
    expect(getSyllabusExam("no-such-exam")).toBeNull();
    expect(isArticleExamSlug("no-such-exam")).toBe(false);
  });

  it("lets an evergreen article be written for a catalogue exam, citing its own site", () => {
    const article: ArticleInput = {
      slug: "viteee-exam-pattern-syllabus",
      kind: "evergreen",
      examSlug: "viteee",
      title: "VITEEE exam pattern, syllabus and marking scheme",
      description:
        "VITEEE in plain words: the sections, how many questions, the marking, the syllabus and the dates for 2027.",
      tags: ["VITEEE"],
      sources: [{ label: "VIT admissions", url: "https://viteee.vit.ac.in/" }],
      faq: [],
      body: ["VITEEE is the VIT entrance test.", "", "## VITEEE syllabus", "", "Physics, Chemistry, Maths and English, with Logical Reasoning, all from the Class 11 and 12 books."].join("\n"),
    };
    expect(validateArticle(article)).toEqual([]);
  });
});
