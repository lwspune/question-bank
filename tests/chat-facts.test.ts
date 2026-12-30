import { PHOTO_V_FACT, NO_PHOTO_V_FACT } from "@/lib/chat/photo";
import { NOTICED_V_FACT } from "@/lib/me/noticed";
import { COMEBACK_V_FACT } from "@/lib/chat/comeBack";
import { STEPS_V_FACT } from "@/lib/steps/core";
import { CHECK_RULE, CHECK_V_FACT } from "@/lib/chat/checkLine";
import { describe, it, expect } from "vitest";
import { pathsInReply } from "@/lib/chat/replyLinks";
import {
  buildExamFacts,
  buildPlanFacts,
  buildFreeFacts,
  NAV_FACTS,
  buildSystemPrompt,
  buildSystemTail,
  buildGuideFacts,
  GUIDE_FACTS,
  examFactFromEntry,
  buildNotesFacts,
  formatYearSpans,
  pyqYearsBySlug,
  type ChatExamFact,
  type ChatPlanFact,
} from "@/lib/chat/facts";
import { GUIDE_CATALOG } from "@/lib/guide/guideCatalog";
import { ABUSE_REPLY } from "@/lib/chat/abuse";
import { NOT_UNDERSTOOD } from "@/lib/chat/understood";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";
import { getNotesExamGroups } from "@/lib/notes/notesNav";
import { appPageExists } from "./helpers/appRoutes";

const EM_DASH = String.fromCharCode(0x2014);

describe("buildExamFacts", () => {
  const exams: ChatExamFact[] = [
    { slug: "nda", displayName: "NDA", tier: "senior", hasMocks: true, boardExam: false, practiceOnly: false, noPublicContent: false },
    { slug: "mh-ssc-10", displayName: "MH State Board Class 10", tier: "school", hasMocks: false, boardExam: true, practiceOnly: false, noPublicContent: false },
    { displayName: "Foundation Course", tier: "school", hasMocks: false, boardExam: false, practiceOnly: true, noPublicContent: false },
    { displayName: "Not Yet Live", tier: "graduate", hasMocks: false, boardExam: false, practiceOnly: false, noPublicContent: true },
  ];

  it("lists a live exam by its display name", () => {
    const facts = buildExamFacts(exams);
    expect(facts.some((f) => f.includes("NDA"))).toBe(true);
  });

  it("mentions mocks only for an exam that has them", () => {
    const facts = buildExamFacts(exams);
    const ndaLine = facts.find((f) => f.startsWith("NDA"));
    expect(ndaLine).toMatch(/mock/i);
    const boardLine = facts.find((f) => f.startsWith("MH State Board Class 10"));
    expect(boardLine).not.toMatch(/mock/i);
  });

  // 2026-10-18: a student asked for "all chapters" five times and V listed names every time, no link.
  it("gives each exam its page that lists every chapter, so V can link it for \"all\"", () => {
    const facts = buildExamFacts(exams);
    // Since 2026-12-04 each exam's PYQs page (/questions/<exam>) lists every chapter, by marks a paper.
    expect(facts.find((f) => f.startsWith("NDA"))).toContain("every chapter listed at /questions/nda");
    expect(facts.find((f) => f.startsWith("MH State Board Class 10"))).toContain("every chapter listed at /questions/mh-ssc-10");
  });

  it("flags a board exam as pointing to /board", () => {
    const facts = buildExamFacts(exams);
    const boardLine = facts.find((f) => f.startsWith("MH State Board Class 10"));
    expect(boardLine).toContain("/board");
  });

  it("flags a practice-only exam as having no past-year papers", () => {
    const facts = buildExamFacts(exams);
    const line = facts.find((f) => f.startsWith("Foundation Course"));
    expect(line).toMatch(/practice/i);
  });

  it("says no past-year papers only when the exam really has none", () => {
    const facts = buildExamFacts([
      { displayName: "Foundation Course", tier: "school", hasMocks: false, boardExam: false, practiceOnly: true, hasPastYearQuestions: false, noPublicContent: false },
      { displayName: "CBSE Class 10", tier: "school", hasMocks: true, boardExam: true, practiceOnly: true, hasPastYearQuestions: true, noPublicContent: false },
      { displayName: "Unknown", tier: "school", hasMocks: false, boardExam: false, practiceOnly: true, noPublicContent: false },
    ]);
    expect(facts[0]).toContain("no past-year papers");
    expect(facts[1]).toContain("past-year board papers and textbook practice questions");
    expect(facts[1]).not.toContain("no past-year");
    // A failed count read must not produce the claim either way.
    expect(facts[2]).not.toContain("past-year");
  });

  it("EXCLUDES an exam with no public content — it must never be recommended", () => {
    const facts = buildExamFacts(exams);
    expect(facts.some((f) => f.includes("Not Yet Live"))).toBe(false);
  });

  // 2026-10-20: four students in five days asked for Hindi or Marathi questions and V said it was not sure.
  it("names the second language an exam's questions are printed in", () => {
    const facts = buildExamFacts([
      { displayName: "MPSC Group B & C", tier: "graduate", hasMocks: true, boardExam: false, practiceOnly: false, noPublicContent: false, secondLang: "mr" },
      { displayName: "SSC CGL", tier: "graduate", hasMocks: true, boardExam: false, practiceOnly: false, noPublicContent: false, secondLang: "hi" },
      { displayName: "NEET", tier: "senior", hasMocks: true, boardExam: false, practiceOnly: false, noPublicContent: false },
    ]);
    expect(facts[0]).toContain("questions in English and Marathi");
    expect(facts[1]).toContain("questions in English and Hindi");
    expect(facts[2]).not.toMatch(/Marathi|Hindi/);
  });
});

/**
 * V's exam facts come from EXAM_REGISTRY, so they follow every exam added or
 * changed, on every push (owner, 2026-10-20: "keep updating V's fact list as
 * exams get added"). This pins the derivation to the registry itself.
 */
describe("V's facts follow the exam registry", () => {
  const facts = buildExamFacts(EXAM_REGISTRY.map((e) => examFactFromEntry(e, null)));

  it("has one line for every exam with public content, and none for the rest", () => {
    for (const e of EXAM_REGISTRY) {
      const line = facts.find((f) => f.startsWith(`${e.displayName}:`));
      if (e.noPublicContent) expect(line, e.slug).toBeUndefined();
      else expect(line, e.slug).toBeDefined();
    }
  });

  it("names Marathi, Hindi or Malayalam exactly where the site prints a second language", () => {
    const NAME = { mr: "Marathi", hi: "Hindi", ml: "Malayalam", te: "Telugu", bn: "Bengali" } as const;
    for (const e of EXAM_REGISTRY) {
      if (e.noPublicContent) continue;
      const line = facts.find((f) => f.startsWith(`${e.displayName}:`))!;
      const lang = examFactFromEntry(e, null).secondLang;
      expect(Boolean(lang), e.slug).toBe(e.bilingual === true);
      expect(examFactFromEntry({ ...e, bilingual: true, secondLang: "ml" } as typeof e, null).secondLang).toBe("ml");
      if (lang) expect(line, e.slug).toContain(`English and ${NAME[lang]}`);
      else expect(line, e.slug).not.toMatch(/questions in English and/);
    }
  });

  it("tells V that other exams are English only, so it can say so plainly", () => {
    const p = buildSystemPrompt({ exams: facts, plans: [], bankTotal: 1, nav: NAV_FACTS });
    expect(p).toMatch(/English only/);
  });
});

/**
 * 2026-12-21: V told a UP Board student "SSC CGL only has 2025 papers" (the bank has 2023-2026), and
 * listed Kannada as a question language. V knew which exams had past papers, not which years.
 */
describe("each exam's years, and the languages that exist", () => {
  it("writes years as spans, with the gaps a bank really has", () => {
    expect(formatYearSpans([2025, 2023, 2024, 2026])).toBe("2023-2026");
    expect(formatYearSpans([2019, 2020, 2022, 2023, 2024, 2025])).toBe("2019-2020, 2022-2025");
    expect(formatYearSpans([2026])).toBe("2026");
    expect(formatYearSpans([2022, 2022, 2026])).toBe("2022, 2026");
    expect(formatYearSpans([])).toBeNull();
  });

  it("groups the cached year rows by exam slug, and drops an exam the catalogue does not know", () => {
    const rows = [
      { exam_id: "a", pyq_year: 2024, questions: 10 },
      { exam_id: "a", pyq_year: 2023, questions: 4 },
      { exam_id: "b", pyq_year: 2026, questions: 1 },
      { exam_id: "zzz", pyq_year: 2020, questions: 3 },
    ];
    const by = pyqYearsBySlug(rows, new Map([["a", "ssc-cgl"], ["b", "nda"]]));
    expect(by.get("ssc-cgl")).toEqual([2023, 2024]);
    expect(by.get("nda")).toEqual([2026]);
    expect(by.size).toBe(2);
  });

  it("puts an exam's years on its line", () => {
    const e = EXAM_REGISTRY.find((x) => x.slug === "ssc-cgl")!;
    const fact = examFactFromEntry(e, new Map([["ssc-cgl", 14000]]), new Map([["ssc-cgl", [2023, 2024, 2025, 2026]]]));
    expect(fact.pyqYears).toBe("2023-2026");
    expect(buildExamFacts([fact])[0]).toContain("past questions from 2023-2026");
    expect(buildExamFacts([fact], "intl")[0]).toContain("past questions from 2023-2026");
  });

  it("claims no years where none were read", () => {
    const e = EXAM_REGISTRY.find((x) => x.slug === "nda")!;
    expect(examFactFromEntry(e, null).pyqYears).toBeUndefined();
    expect(buildExamFacts([examFactFromEntry(e, null)])[0]).not.toContain("past questions from");
  });

  it("tells V to give only the years an exam's line names", () => {
    const p = buildSystemPrompt({ exams: [], plans: [], bankTotal: 1, nav: NAV_FACTS });
    expect(p).toMatch(/never give other years/i);
  });

  it("tells V that no other question language exists, naming the ones that do", () => {
    const p = buildSystemPrompt({ exams: [], plans: [], bankTotal: 1, nav: NAV_FACTS });
    expect(p).toContain("Marathi, Hindi, Malayalam, Telugu, Bengali");
    expect(p).toMatch(/Tamil, Kannada/);
  });

  it("rule 8: answers a student's progress from the student brief when it holds it, my_progress for the rest", () => {
    const p = buildSystemPrompt({ exams: [], plans: [], bankTotal: 1, nav: NAV_FACTS });
    expect(p).toMatch(/WHAT YOU KNOW ABOUT THIS STUDENT block[^.]*already holds what they asked, answer from it and skip the call/);
  });
});

describe("buildPlanFacts", () => {
  const plans: ChatPlanFact[] = [
    { label: "Student Mock Pass", amountPaise: 9900, durationDays: 182, scope: "mocks" },
    { label: "Teacher Pass", amountPaise: 49900, durationDays: 365, scope: "teacher" },
    { label: "Lifetime Pass", amountPaise: 199900, durationDays: null, scope: "teacher" },
  ];

  it("formats price in rupees", () => {
    const facts = buildPlanFacts(plans);
    expect(facts.some((f) => f.includes("₹99"))).toBe(true);
  });

  it("formats a 182-day plan as 6 months", () => {
    const facts = buildPlanFacts(plans);
    expect(facts.some((f) => f.includes("6 months"))).toBe(true);
  });

  it("formats a null duration as lifetime", () => {
    const facts = buildPlanFacts(plans);
    expect(facts.some((f) => f.includes("lifetime"))).toBe(true);
  });

  it("names what scope each plan unlocks", () => {
    const facts = buildPlanFacts(plans);
    expect(facts.some((f) => f.includes("Teacher Pass") && /teacher/i.test(f))).toBe(true);
  });

  it("returns an empty list when nothing is on sale", () => {
    expect(buildPlanFacts([])).toEqual([]);
  });

  it("carries the pass's own perks, so V quotes what /pricing says", () => {
    const facts = buildPlanFacts([
      { label: "Premium Pass", amountPaise: 9900, durationDays: 182, scope: "mocks", perks: ["Unlimited mocks", "PDF downloads"] },
    ]);
    expect(facts[0]).toContain("Unlimited mocks");
    expect(facts[0]).toContain("PDF downloads");
  });

});

// 2026-11-19: "Does a practice pass available for all exam practice or just one" got "My information doesn't
// say whether it covers every exam or only one". A pass is never tied to an exam (userHasAccess checks only the
// scope), and V speaks only on www. It is rule 6c's, not a line among the passes: as a line there, V added it to
// "is this a free website" and dropped /pricing (2 of 6 runs passed, main 3 of 4).
describe("which exams a pass covers", () => {
  const p = buildSystemPrompt({ exams: [], plans: [], bankTotal: 1, nav: NAV_FACTS });

  it("rule 6c says one pass covers every exam, not one exam, and links /pricing", () => {
    const rule = p.split("\n").find((l) => l.startsWith("6c."))!;
    expect(rule).toMatch(/every exam on PYQ Vault, not just one/);
    expect(rule).toMatch(/one exam or all of them[^.]*\/pricing/);
  });

  it("adds no line to the passes on sale", () => {
    expect(buildPlanFacts([{ label: "Practice Pass", amountPaise: 19900, durationDays: 182, scope: "practice" }])).toHaveLength(1);
  });
});

describe("buildFreeFacts", () => {
  it("states each free limit that is on", () => {
    const facts = buildFreeFacts({ reveals: 30, intlReveals: 10, drill: 15, saves: 100, mocks: 3, chapterTests: 5, projectionDays: 7, papersPerDay: 1, vFreePerHour: 5, vPassPerHour: 50 });
    expect(facts.some((f) => f.includes("30") && /answer/i.test(f))).toBe(true);
    expect(facts.some((f) => f.includes("3") && /mock/i.test(f))).toBe(true);
  });

  it("calls a limit that is off unlimited, never a number", () => {
    const facts = buildFreeFacts({ reveals: null, intlReveals: null, drill: null, saves: null, mocks: null, chapterTests: null, projectionDays: null, papersPerDay: null, vFreePerHour: null, vPassPerHour: null });
    expect(facts.join(" ")).not.toMatch(/\bnull\b/);
    expect(facts.some((f) => /mock/i.test(f) && /unlimited|no limit/i.test(f))).toBe(true);
  });

  it("claims nothing when the limits could not be read", () => {
    expect(buildFreeFacts(null)).toEqual([]);
  });

  // 2026-11-09: V told free students "5 whole past-paper downloads a day". That 5
  // is the daily cap on PASS HOLDERS (0137); a free account gets one free paper
  // (question paper + answer key, 0139) and one free formula sheet.
  it("never sells the pass holders' daily paper cap as a free allowance", () => {
    const facts = buildFreeFacts({ reveals: 15, intlReveals: 10, drill: 10, saves: 20, mocks: 3, chapterTests: 5, projectionDays: null, papersPerDay: 5, vFreePerHour: 5, vPassPerHour: 50 });
    const text = facts.join("\n");
    expect(text).not.toMatch(/downloads?: 5 a day free/i);
    const capLine = facts.find((f) => f.includes("5") && /past paper/i.test(f));
    expect(capLine).toMatch(/Premium Pass/);
    expect(text).toMatch(/one free paper/i);
    expect(text).toMatch(/answer key/i);
    expect(text).toMatch(/one free (chapter )?formula sheet/i);
  });
});

describe("NAV_FACTS", () => {
  it("is a non-empty list of static route pointers", () => {
    expect(NAV_FACTS.length).toBeGreaterThan(0);
    expect(NAV_FACTS.some((f) => f.includes("/browse"))).toBe(true);
    expect(NAV_FACTS.some((f) => f.includes("/mock"))).toBe(true);
  });

  it("tells V what a PYQs chapter page shows on the important-questions exams and elsewhere (2026-12-07, widened 12-20)", () => {
    const chapter = NAV_FACTS.find((f) => f.includes("A chapter page shows"));
    expect(chapter).toBeDefined();
    expect(chapter).toMatch(/Top 10 most asked and Download/);
    expect(chapter).toMatch(/Maharashtra HSC Class 12, CBSE Class 12, CBSE Class 10 or Maharashtra SSC Class 10 chapter.*Top 10 important questions card/);
    expect(chapter).toMatch(/All N PYQs with Download/);
  });

  it("answers 'is there an app?' with Add to Home screen (2026-11-07)", () => {
    // 10 app asks since October; V said it had no information about an app.
    const app = NAV_FACTS.find((f) => /\bapp\b/i.test(f));
    expect(app).toBeDefined();
    expect(app).toMatch(/Add to Home screen/);
    expect(app).toMatch(/Play Store|App Store/);
  });

  // 2026-11-29: a student asked what the starred questions in the Homi Bhabha answer key mean, V sent
  // them to /about twice, and they left angry; later the same day another asked about Q36 and Q71's
  // bonus mark, both starred. Every /blog answer-key post marks a question with a problem as printed " *".
  it("tells V what a * in a /blog answer-key post means and who decides a bonus mark", () => {
    const star = NAV_FACTS.find((f) => f.startsWith("Answer-key posts on /blog"));
    expect(star).toBeDefined();
    expect(star).toMatch(/\* after an answer[^\n]*problem as printed/);
    expect(star).toMatch(/questions with a problem as printed/);
    expect(star).toMatch(/official key/);
    expect(star).toMatch(/count it both ways/);
    expect(star).toMatch(/cannot see the post/);
  });

  it("points 'is there an app?' at /app, the page with the install button (2026-11-14)", () => {
    const app = NAV_FACTS.find((f) => /\bapp\b/i.test(f));
    expect(app).toMatch(/^\/app:/);
  });

  it("calls /homework Most Asked, as the header does since the rename (2026-11-24)", () => {
    // The owner renamed the Homework section "Most Asked": a plan opens on each
    // chapter's Top 10 PYQs, with Daily homework as its second tab. A student
    // asked whether these are the same as the PYQ section, so V must say they
    // ARE past-year questions, the most repeated ones.
    const line = NAV_FACTS.find((f) => f.startsWith("/homework:"));
    expect(line).toBeDefined();
    expect(line).toMatch(/Most Asked/);
    expect(line).toMatch(/Top 10 PYQs/);
    expect(line).toMatch(/Daily homework/);
    expect(line).toMatch(/past-year questions/);
    expect(line).not.toMatch(/Homework tab/);
    // V knows no plan's address, so it must never be handed a placeholder path to repeat.
    expect(line).not.toMatch(/<[a-z]+>/);
  });

  it("names the pages students asked V for", () => {
    const all = NAV_FACTS.join(" ");
    for (const path of ["/pricing", "/question-papers", "/board", "/guide", "/notes", "/signup"]) {
      expect(all).toContain(path);
    }
    expect(all).toContain("Build a practice test");
  });

  // 2026-10-21: a student whose ₹99 payment failed asked V how to contact us, and V said it had
  // no contact to share, then sent her to /pricing, which has none. /about has the contact form.
  it("names /about as the way to reach the team about payment or account problems", () => {
    const line = NAV_FACTS.find((f) => f.startsWith("/about:"));
    expect(line).toBeDefined();
    expect(line).toMatch(/contact/i);
    expect(line).toMatch(/payment/i);
  });

  // 2026-11-19: "sign out button" got "I don't have details on where the sign-out button is".
  it("says where Sign out is", () => {
    const line = NAV_FACTS.find((f) => /sign out/i.test(f));
    expect(line).toBeDefined();
    expect(line).toMatch(/top right/i);
  });

  // 2026-11-19: "Ask parent to pay option" got "I don't have any information about a way to ask a parent to pay".
  it("says where Ask a parent to pay is and that the parent needs no account", () => {
    const line = NAV_FACTS.find((f) => /ask a parent to pay/i.test(f));
    expect(line).toBeDefined();
    expect(line).toMatch(/\/pricing/);
    expect(line).toMatch(/WhatsApp/);
    expect(line).toMatch(/no account/i);
  });

  it("names the student's own progress pages, so V can link them (2026-10-16)", () => {
    const all = NAV_FACTS.join(" ");
    expect(all).toContain("/performance");
    expect(all).toContain("/me/map");
  });

  it("names only pages that exist, since V links them (an /exams index never did)", () => {
    const paths = pathsInReply(NAV_FACTS.join(" "));
    expect(paths.length).toBeGreaterThan(5);
    for (const path of paths) {
      expect(appPageExists(path), path).toBe(true);
    }
  });

  it("uses no em dashes, since V copies the style it is shown", () => {
    expect(NAV_FACTS.join(" ")).not.toContain(EM_DASH);
  });
});

// 2026-10-19: asked for NDA GAT weightage, V said "I don't have weightage data"; the guides have it.
/**
 * "where are NDA maths notes?" (owner, 2026-10-15; raised again 2026-10-20): V knew only /notes and
 * told the owner it could not find NDA Maths. One line per exam's notes hub, naming each subject's
 * page, built from the notes nav so a new notes subject reaches V without a code change.
 */
describe("buildNotesFacts", () => {
  const groups = getNotesExamGroups();
  const facts = buildNotesFacts(groups);

  it("gives each exam's notes hub and every subject's notes page", () => {
    const nda = facts.find((f) => f.startsWith("/notes/nda:"));
    expect(nda).toContain("NDA Maths at /notes/nda-maths");
    for (const g of groups) {
      const line = facts.find((f) => f.split(": ")[0].split(", ").includes(`/notes/${g.slug}`));
      expect(line, g.slug).toBeDefined();
      for (const s of g.subjects) expect(line, s.subjectRoute).toContain(`/notes/${s.subjectRoute}`);
    }
  });

  it("puts exams that share exactly the same notes on one line", () => {
    const marathi = [{ subjectRoute: "mpsc-marathi", subjectDisplay: "MPSC Marathi", chapterCount: 14 }];
    const lines = buildNotesFacts([
      { slug: "a", displayName: "Exam A", subjects: marathi },
      { slug: "b", displayName: "Exam B", subjects: [{ subjectRoute: "b-maths", subjectDisplay: "B Maths", chapterCount: 1 }] },
      { slug: "c", displayName: "Exam C", subjects: [...marathi] },
      { slug: "d", displayName: "Exam D", subjects: [] },
    ]);
    expect(lines).toEqual([
      "/notes/a, /notes/c: Exam A, Exam C notes, free to read: MPSC Marathi at /notes/mpsc-marathi (14 chapters).",
      "/notes/b: Exam B notes, free to read: B Maths at /notes/b-maths (1 chapter).",
    ]);
  });

  it("names only notes pages that exist", () => {
    // Exam hubs and subject pages share /notes/[slug]; appPageExists checks the slug is registered.
    for (const path of pathsInReply(facts.join(" "))) {
      expect(appPageExists(path), path).toBe(true);
    }
  });

  it("reaches the prompt with a rule to link them", () => {
    const p = buildSystemPrompt({ exams: [], plans: [], bankTotal: 1, nav: NAV_FACTS, notes: facts });
    expect(p).toContain("/notes/nda-maths");
    expect(p).toMatch(/notes.*NOTES below/i);
  });
});

describe("buildGuideFacts", () => {
  const catalog = {
    nda: [{ href: "/guide/nda-physics", exam: "NDA PART B Physics" }],
    "mht-cet": [{ href: "/guide/mht-cet-physics", exam: "MHT-CET Physics" }],
  };

  it("gives each subject guide one line, its page first", () => {
    expect(buildGuideFacts(catalog)).toEqual([
      "/guide/nda-physics: NDA PART B Physics, which chapters carry the most marks and what to do first.",
      "/guide/mht-cet-physics: MHT-CET Physics, which chapters carry the most marks and what to do first.",
    ]);
  });

  it("covers every guide in the catalogue, so a new guide reaches V without a code change", () => {
    const hrefs = Object.values(GUIDE_CATALOG).flatMap((cards) => (cards ?? []).map((c) => c.href));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) expect(GUIDE_FACTS.some((line) => line.startsWith(`${href}: `))).toBe(true);
  });

  it("uses no em dashes, since V copies the style it is shown", () => {
    expect(GUIDE_FACTS.join(" ")).not.toContain(EM_DASH);
  });
});

describe("buildSystemPrompt", () => {
  const base = {
    exams: ["NDA: senior stage, has mocks."],
    plans: ["Teacher Pass: ₹499 for 1 year (unlocks teacher)."],
    bankTotal: 78774,
    nav: NAV_FACTS,
  };

  it("carries every fact category into the prompt", () => {
    const p = buildSystemPrompt(base);
    expect(p).toContain("NDA: senior stage, has mocks.");
    expect(p).toContain("Teacher Pass: ₹499 for 1 year (unlocks teacher).");
    expect(p).toContain("78774");
    expect(p).toContain("/browse");
  });

  it("names the assistant V", () => {
    expect(buildSystemPrompt(base)).toContain("V");
  });

  it("instructs the model to answer only from the given facts", () => {
    const p = buildSystemPrompt(base).toLowerCase();
    expect(p).toMatch(/only|solely|strictly/);
  });

  it("instructs the model to refuse explaining a specific PYQ", () => {
    const p = buildSystemPrompt(base).toLowerCase();
    expect(p).toContain("explain");
  });

  it("tells V to use the chapter search and to link only pages it was given", () => {
    const p = buildSystemPrompt(base);
    expect(p).toContain("find_chapters");
    expect(p.toLowerCase()).toMatch(/never (make up|invent)/);
  });

  // 2026-10-20 (owner): "20+" is right however exams are counted; the old button's "28" counted
  // every registry row, and the AI then told a student that number "was off".
  it("says 20+ exams, never an exact count", () => {
    expect(buildSystemPrompt(base)).toMatch(/20\+ exams/);
  });

  // 2026-10-20: "REMIND OF DOING Q 44 RETRY". V can name the question just opened and save it.
  it("sends 'this question', 'Q 44' and 'remind me' to the student's own recent questions and /saved", () => {
    const p = buildSystemPrompt(base);
    expect(p).toContain("recent_questions");
    expect(p).toContain("save_question");
    expect(NAV_FACTS.join(" ")).toContain("/saved");
  });

  // 2026-10-27 (owner): "How's my progress" replaced the Plan my week button, so V must not point at a button that is gone.
  it("names the How's my progress button beside the test builder, and no Plan my week button", () => {
    const nav = NAV_FACTS.join("\n");
    expect(nav).toContain("How's my progress");
    expect(nav).not.toMatch(/Plan my week: a button/);
  });

  it("gives abuse the same calm line the route uses, never an answer back (owner, 2026-10-20)", () => {
    const p = buildSystemPrompt(base);
    expect(p).toContain(ABUSE_REPLY);
    expect(p).toMatch(/abus/i);
  });

  // 2026-11-09: "Price" and "How to buy" each got a paragraph of free limits and
  // no steps, because the rule said to lead with what is free.
  it("answers price and how-to-buy with the price and the steps, not the free list", () => {
    const p = buildSystemPrompt(base);
    const rule = p.split("\n").find((l) => /^6\. /.test(l));
    expect(rule).toBeDefined();
    expect(rule).toMatch(/how to buy/i);
    expect(rule).toContain("/pricing");
    expect(rule).toMatch(/sign in/i);
    expect(rule).toMatch(/Buy/);
    expect(rule).toMatch(/UPI/);
    expect(rule).not.toMatch(/say what is free/i);
    expect(rule).toMatch(/do not list what is free/i);
    const freeRule = p.split("\n").find((l) => /^6b\. /.test(l));
    expect(freeRule).toMatch(/FREE ACCOUNT/);
  });

  it("covers what students actually typed: tests, future papers, buying, language", () => {
    const p = buildSystemPrompt(base);
    expect(p).toContain("Build a practice test");
    expect(p).toMatch(/2027|future paper|upcoming paper/i);
    expect(p).toContain("/pricing");
    expect(p).toMatch(/Hindi|Hinglish/);
  });

  // 2026-10-21: "My 99 rupees for premium pass already gone". V took three replies to say anything
  // useful and never gave a way to reach us. Its first reply now gives the contact page and what to send.
  describe("payment problems", () => {
    const p = buildSystemPrompt(base);
    const rule = p.split("\n").find((l) => /paid|payment/i.test(l) && l.includes("/about")) ?? "";

    it("has a rule sending payment trouble to /about", () => {
      expect(rule).not.toBe("");
    });

    it("asks for the payment ID or UPI reference and the email they paid with", () => {
      expect(rule).toMatch(/payment ID/i);
      expect(rule).toMatch(/UPI/);
      expect(rule).toMatch(/email/i);
    });

    it("says a failed payment comes back from the bank on its own", () => {
      expect(rule).toMatch(/bank/i);
      expect(rule).toMatch(/working days/i);
    });

    it("does not ask which exam they study first", () => {
      expect(rule).toMatch(/not ask (which|what) exam/i);
    });

    it("treats a greeting on /pricing as about the pass, not as 'which exam?'", () => {
      const greeting = p.split("\n").find((l) => /greetings/i.test(l)) ?? "";
      expect(greeting).toContain("/pricing");
      expect(greeting).toMatch(/pass/i);
    });
  });

  it("states the free limits when given", () => {
    const p = buildSystemPrompt({ ...base, free: ["Answers: 30 a day free when signed in."] });
    expect(p).toContain("Answers: 30 a day free when signed in.");
  });

  it("keeps the page and the signed-out note out of the fixed instructions, which are cached", () => {
    const p = buildSystemPrompt(base);
    expect(p).not.toContain("The student is on the page");
    expect(p).not.toMatch(/only this one reply/i);
  });

  it("tells V it can see the earlier messages of this chat", () => {
    expect(buildSystemPrompt(base).toLowerCase()).toContain("earlier messages");
  });

  // 2026-12-21: 19 students in 14 days asked for "chapter 4"; find_chapters now knows the checked books' numbers.
  it("has V look a chapter number up with find_chapters, never guess it", () => {
    const p = buildSystemPrompt(base);
    expect(p).not.toMatch(/We do not keep chapter numbers/);
    expect(p).toMatch(/3a\. A chapter number \("chapter 4", "2nd chapter"\): call find_chapters with the subject in words, the exam and chapter_number/);
    expect(p).toMatch(/never guess which chapter a number is/);
    // V's own knowledge of a textbook is no longer an exception to rule 1.
    expect(p).not.toMatch(/exceptions: a textbook's chapter names/);
  });

  it("keeps the intl line: no numbered books there", () => {
    expect(buildSystemPrompt({ ...base, site: "intl" })).toMatch(/We do not keep chapter numbers/);
  });

  // 2026-12-21: "when are cbse class 12 boards" got "I don't have the dates".
  it("has V take exam dates and days left from exam_dates", () => {
    const p = buildSystemPrompt(base);
    expect(p).toMatch(/5b\. When an exam is, its date or how many days are left: call exam_dates/);
    expect(p).toMatch(/never count days yourself/);
    expect(p).toMatch(/what the find_chapters, find_paper, my_progress, exam_strategy, exam_dates/);
  });

  // 2026-12-12: "How to change my profile exam" got "I don't have a way to see or change your profile settings".
  it("says where a student changes their exams", () => {
    const account = NAV_FACTS.find((f) => f.startsWith("/account"));
    expect(account).toMatch(/Account & access in the account menu/);
    expect(account).toMatch(/tap an exam to add or remove it/);
    expect(account).toMatch(/Save profile/);
  });

  // 2026-12-17: "How can I download chapters notes as pdfs?" got "I'm not sure".
  it("says how a notes chapter is downloaded", () => {
    const notes = NAV_FACTS.find((f) => f.startsWith("/notes:"));
    expect(notes).toMatch(/Download as PDF/);
    expect(notes).toMatch(/Formula sheet \(PDF\)/);
    expect(notes).toMatch(/open the page in Chrome first/);
  });

  it("lists the subject guides and has V link the subject's own guide for strategy questions", () => {
    const p = buildSystemPrompt({ ...base, guides: ["/guide/nda-physics: NDA PART B Physics, which chapters carry the most marks and what to do first."] });
    expect(p).toMatch(/STRATEGY GUIDES\n\/guide\/nda-physics: NDA PART B Physics/);
    expect(p).toMatch(/subject's guide from STRATEGY GUIDES/);
    expect(p).toMatch(/never say you have no weightage/i);
  });

  // 2026-10-19 study-partner Phase 2: weightage comes from the bank's past papers, quoted not invented.
  it("has V read weightage from exam_strategy and quote only its numbers", () => {
    const p = buildSystemPrompt(base);
    expect(p).toMatch(/1\. Answer ONLY from the facts below and from what the find_chapters, find_paper, my_progress, exam_strategy, exam_dates and recent_questions tools return/);
    expect(p).toMatch(/2\. [^\n]*returned by find_chapters, find_paper or exam_strategy/);
    expect(p).toMatch(/5a\. [^\n]*call exam_strategy/);
    expect(p).toMatch(/5a\. [^\n]*only the percentages it returns/);
    expect(p).toMatch(/5a\. [^\n]*past papers in our bank/);
  });

  // 2026-10-19 replay: V wrote "[Ray Optics](/questions/...)" once the tool gave it several pages.
  it("tells V to write a page as the bare path, never as a markdown link", () => {
    expect(buildSystemPrompt(base)).toMatch(/2\. [^\n]*never \[text\]\(path\)\. Use ONLY/);
  });

  // 2026-10-19 study-partner Phase 3: "plan my week" / "give a timetable" get a saved plan inside V.
  it("has V plan the week with plan_week and read it back with my_plan, while plans are switched on", () => {
    const p = buildSystemPrompt({ ...base, planEnabled: true });
    expect(p).toMatch(/8a\. [^\n]*(timetable|plan)[^\n]*call plan_week/);
    expect(p).toMatch(/8a\. [^\n]*exam date[^\n]*once/);
    expect(p).toMatch(/8a\. [^\n]*call my_plan/);
    expect(p).toMatch(/1\. Answer ONLY from the facts below and from what the find_chapters, find_paper, my_progress, exam_strategy, exam_dates, recent_questions, plan_week and my_plan tools return/);
    expect(p).toMatch(/2\. [^\n]*returned by find_chapters, find_paper, exam_strategy, plan_week or my_plan/);
  });

  // 2026-10-19 (migration 0170): the owner's switch. Off, V is told nothing about plans.
  it("says nothing of plans while they are switched off", () => {
    const p = buildSystemPrompt(base);
    expect(p).not.toContain("plan_week");
    expect(p).not.toContain("my_plan");
    expect(p).not.toMatch(/^8a\./m);
  });

  it("answers 'what comes in 2027' with the chapters asked every year", () => {
    expect(buildSystemPrompt(base)).toMatch(/5\. Nobody knows[^\n]*call exam_strategy[^\n]*asked in every one/);
  });

  // 2026-10-19 check: V told a student to pick two subtopics in the builder, which picks whole chapters.
  it("tells V the practice-test builder picks whole chapters, not subtopics", () => {
    expect(buildSystemPrompt(base)).toMatch(/whole chapters \(up to 5\), not subtopics/);
  });

  // 2026-10-19 study-partner Phase 1: with explanations on, V explains from the stored solution only.
  it("keeps the no-solving rule while explanations are off", () => {
    const p = buildSystemPrompt(base);
    expect(p).toMatch(/you do not solve or explain questions/);
    expect(p).not.toContain("explain_question");
  });

  // 2026-12-23 (0373, check as it goes): the check lines are in rule 7 only with explanations and checks on.
  it("tells V how to write a check only when checks and explanations are on", () => {
    const on = buildSystemPrompt({ ...base, explainEnabled: true, checks: true });
    expect(on).toContain(CHECK_RULE);
    expect(on).toContain(CHECK_V_FACT);
    expect(buildSystemPrompt({ ...base, explainEnabled: true })).not.toContain("Check after N");
    expect(buildSystemPrompt({ ...base, explainEnabled: false, checks: true })).not.toContain("Check after N");
  });

  // Owner, 2026-10-20: a tap on Ask V already says what they want, so V explains without asking
  // "Want a hint or the full solution?", gives a hint only when asked, and shows the similar question
  // as a card rather than asking whether they want one.
  it("with explanations on, has V explain straight away from the stored solution, and never doubt the key", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).not.toMatch(/you do not solve or explain questions/);
    expect(p).not.toMatch(/Want a hint or the full solution/);
    expect(p).toMatch(/hint only when they ask/i);
    expect(p).toMatch(/do not ask whether they want/i);
    expect(p).toMatch(/get_question/);
    expect(p).toMatch(/explain_question/);
    expect(p).toMatch(/Explain only from the solution it returns/);
    // 2026-10-23 (owner: "why not just soln?"): V repeated our word "stored" in 39 of 218 replies.
    expect(p).toMatch(/Call it "the solution" or "the answer", never "stored"/);
    expect(p).not.toMatch(/stored (solution|answer)/i);
    expect(p).toMatch(/Never work out your own answer/);
    expect(p).toMatch(/tap Report on the question/);
    expect(p).toMatch(/similar_question/);
    expect(p).toMatch(/find_question/);
    // 2026-10-21 (owner): "A similar question is below to try" was said after every explanation.
    expect(p).not.toMatch(/similar one is below to try/);
    expect(p).not.toMatch(/shown under your reply/);
    expect(p).toMatch(/Answer only what they asked/);
    expect(p).toMatch(/never offer one yourself/);
    // 2026-10-23: "Did you understand?" No sends NOT_UNDERSTOOD; the next explanation must be simpler, not the same.
    expect(p).toContain(`"${NOT_UNDERSTOOD}"`);
    // 2026-11-10 (V_LEARNING_LOOP.md step 4): second tries were the same steps reworded, once word for word,
    // and still skipped the hard step ("do this for every entry", "using the quadratic formula").
    expect(p).toMatch(/never send the same explanation again/);
    expect(p).toMatch(/show that step in full with the actual numbers/);
    expect(p).toMatch(/explain the idea that step needs/);
    expect(p).toMatch(/tiny example with simpler numbers/);
    expect(p).toMatch(/When they named a step, explain only that step/);
    // A second No got "Here is the same working, one step at a time" (case 218c68dc).
    expect(p).toMatch(/If they say they did not understand again, use a way you have not used yet/);
    // The step buttons ask which step; V asked it in its text too ("Which step is still unclear?").
    expect(p).toMatch(/Do not ask which step is unclear: buttons under your reply ask it/);
    // 2026-10-23: a slip in our solution is reported, not just told to one student.
    expect(p).toMatch(/call report_solution_issue once/);
    expect(p).toMatch(/at most one short line/);
    // 2026-12-21: a question and its solution that disagree are reported too, unless the solution's
    // opening note already explains it, and V never concludes no option fits on its own.
    expect(p).toMatch(/question as shown and its solution disagree/);
    expect(p).toMatch(/kind "mismatch"/);
    expect(p).toMatch(/their printed paper reads differently/);
    expect(p).toMatch(/not when the solution already explains the difference/i);
    expect(p).toMatch(/never say no option fits unless the solution says so/i);
    // The first eval run: V wrote "I've passed that to the team" without calling the tool.
    expect(p).toMatch(/Never say you passed something to the team unless you called the tool in this reply/);
    expect(p).toMatch(/up to 8 short lines/);
    // The chat window draws \( ... \) as maths; a template string eats a single backslash.
    expect(p).toContain("Write maths inside \\( \\).");
  });

  // V_SPEC.md step 2 (owner, 2026-10-22): concepts are explained from our bank's model answers, then
  // our notes, and only then from V's own knowledge. No fixed opening line since 2026-10-23 (owner: it adds no value).
  it("with explanations on, has V explain a concept from explain_concept, its own knowledge only when that finds nothing", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/7a\. Concepts/);
    expect(p).toMatch(/call explain_concept/);
    expect(p).toMatch(/If it says nothing matched, you may give a short general explanation/);
    expect(p).not.toMatch(/not from our question bank/i);
    expect(p).not.toMatch(/Start it exactly with/);
    // 2026-11-16 (owner): a numeric problem is no longer refused; it goes by rule 7b.
    expect(p).not.toMatch(/never solve a new numeric problem/i);
    expect(p).toMatch(/a numeric problem goes by rule 7b/i);
    expect(p).toMatch(/search failed/i);
    // Links and the facts-only rule name the tool, so its pages are usable.
    expect(p).toMatch(/returned by [^.]*explain_concept/);
    expect(p).toMatch(/rules 7 and 7a/);
    // Baseline run, 2026-10-22: a pasted written question went to find_question and found nothing;
    // "Coruscate" alone was answered as a greeting.
    expect(p).toMatch(/a written question without options/i);
    expect(p).toMatch(/If find_question finds nothing, call explain_concept/);
    // ... but "atoms" alone is a chapter to find, not a concept: the step 2 run listed three unrelated atom facts.
    expect(p).toMatch(/A single English word to define \("coruscate"\) is a concept \(rule 7a\)/);
    expect(p).toMatch(/a chapter or topic name alone \("atoms", "vectors"\) is a request for that chapter \(rule 3\)/);
  });

  // 2026-11-21: "bro can you teach a certain chapter i am really bad at vectors" got a link to 334
  // questions, then "our notes did not match" with the MHT-CET Vectors notes live.
  it("with explanations on, sends a request to be taught a whole chapter to chapter_overview, and teaches from it", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/7c\. /);
    expect(p).toMatch(/call chapter_overview/);
    expect(p).toMatch(/weak at/i);
    // 2026-11-27 (owner): V teaches in its own words only where neither Learn nor notes teach the chapter.
    expect(p).toMatch(/where neither does, teach one topic at a time/i);
    // 2026-11-21: it may name the student's waiting mistakes and a topic to start at; the rule must not say "first" over it.
    expect(p).toMatch(/the topic it says to start at/i);
    // 2026-11-27: the old rule said "with their mistake as the example" while the tool said "an example of
    // your own" and kept the mistake for Your turn. The two now agree.
    expect(p).not.toMatch(/their mistake as the example/i);
    expect(p).toMatch(/one small example of your own/i);
    // 2026-11-21 (owner's phone): the Go on button asks for a part by number; a card and buttons
    // carry the map, the notes and "go on", so V never writes them as text.
    expect(p).toMatch(/with part N/i);
    expect(p).toMatch(/never list the parts/i);
    expect(p).toMatch(/never write a question of your own/i);
    // 2026-11-22: Learn first wherever it teaches the chapter; its Go on asks for a lesson by number.
    expect(p).toMatch(/Teach me lesson 3 of/);
    // Second change the same day (owner): on a Learn chapter the map is the reply and a tap plays the lesson.
    // 2026-11-27 (owner): a notes chapter too; a tap opens the part's notes in a panel.
    expect(p).toMatch(/Where our Learn lessons or notes teach the chapter, the card above your reply is the map/);
    expect(p).toMatch(/a tap plays the lesson or opens the part's notes/);
    expect(p).toMatch(/teach nothing yourself/);
    // Its answers and pages are usable like the other tools'.
    expect(p).toMatch(/returned by [^.]*chapter_overview/);
    expect(p).toMatch(/what the [^.]*chapter_overview[^.]*tools return/);
    // A chapter name alone is still a request for the chapter page (rule 3).
    expect(p).toMatch(/a chapter or topic name alone \("atoms", "vectors"\) is a request for that chapter \(rule 3\)/);
  });

  it("with explanations off, never names chapter_overview", () => {
    expect(buildSystemPrompt({ ...base, explainEnabled: false })).not.toMatch(/chapter_overview/);
  });

  // Owner, 2026-11-08: a student sent "2 x 1 + 1 x 2 + 3 x 1 = 7%" and V would not say it was right
  // ("final sum khud check kar lijiye"). V may confirm a student's own working, and a bank question is
  // still checked against its solution and key.
  it("has V check a student's own working step by step, and say plainly whether it is right", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/their own working or answer/i);
    expect(p).toMatch(/say plainly whether their answer is right, or name the first step that goes wrong/i);
    expect(p).toMatch(/If you are not sure, name the step to check again/i);
    expect(p).toMatch(/A question from our bank is still checked against its solution and key/i);
  });

  // Photo questions (0364, 2026-12-21): V knows the camera button only while the switch is on, and never solves the photo.
  it("tells V about photo questions while they are on, and that students cannot send photos while off", () => {
    const on = buildSystemPrompt({ ...base, explainEnabled: true, photoEnabled: true });
    expect(on).toContain(PHOTO_V_FACT);
    expect(on).toMatch(/camera button/);
    expect(on).toMatch(/30 days/);
    const off = buildSystemPrompt({ ...base, explainEnabled: true, photoEnabled: false });
    expect(off).not.toContain(PHOTO_V_FACT);
    expect(off).toContain(NO_PHOTO_V_FACT);
  });

  // What V noticed (0367, 2026-12-22): V knows the Home card only while its switch is on.
  it("tells V about the What V noticed card on Home only while it is on", () => {
    const on = buildSystemPrompt({ ...base, noticedCard: true });
    expect(on).toContain(NOTICED_V_FACT);
    expect(on).toMatch(/Forget this/);
    expect(buildSystemPrompt({ ...base, noticedCard: false })).not.toContain(NOTICED_V_FACT);
    expect(buildSystemPrompt(base)).not.toContain(NOTICED_V_FACT);
  });

  // V comes back (0385, 2026-12-26): V knows the offer it may have made only while its switch is not off.
  it("tells V about its comeback offer only while that switch is on", () => {
    expect(buildSystemPrompt({ ...base, comeBack: true })).toContain(COMEBACK_V_FACT);
    expect(buildSystemPrompt({ ...base, comeBack: false })).not.toContain(COMEBACK_V_FACT);
    expect(buildSystemPrompt(base)).not.toContain(COMEBACK_V_FACT);
  });

  // Step by step on the card (0374, 2026-12-23): V knows it only while its switch is on, and never on intl.
  it("tells V about Step by step on the card only while it is on, on www", () => {
    const on = buildSystemPrompt({ ...base, stepByStep: true });
    expect(on).toContain(STEPS_V_FACT);
    expect(on).toMatch(/Step by step/);
    expect(buildSystemPrompt({ ...base, stepByStep: false })).not.toContain(STEPS_V_FACT);
    expect(buildSystemPrompt(base)).not.toContain(STEPS_V_FACT);
    expect(buildSystemPrompt({ ...base, stepByStep: true, site: "intl" })).not.toContain(STEPS_V_FACT);
  });

  // Owner, 2026-11-16: "how many marks?" and "any other year?" are answered from the question's own lines.
  it("has V answer marks and other papers from the question's Marks and Repeats lines, never guessing", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/Marks and Repeats lines/);
    expect(p).toMatch(/call get_question/);
    expect(p).toMatch(/never say it was not asked in other papers/i);
  });

  it("sends 'how many questions of this paper were repeated?' to paper_repeats", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/how many questions of a past paper were repeated[^.]*call paper_repeats/i);
  });

  // Owner, 2026-11-16 ("yes" to not holding back): "5P3 = 60, how?" got "try it yourself" and a No;
  // a signed-out visitor (one question) who typed a full question was asked for working they could
  // never send. When a student asks how, V shows how, with the final answer.
  it("has V work a typed numeric question out in full and give the answer, never asking for their working first", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).not.toMatch(/ask them to try it and send their working/i);
    expect(p).not.toMatch(/Do not give the final number yourself/i);
    expect(p).toMatch(/7b\. A numeric question they typed[^\n]*work it out in full/i);
    expect(p).toMatch(/give the final answer/i);
    expect(p).toMatch(/never ask them to try it first or to send their working/i);
    expect(p).toMatch(/Check each calculation/i);
  });

  // 2026-11-07: "one more like question 4", then "17": V cannot see the page's numbering, and guessed.
  // 2026-12-08: the button is "Next question" now, so V must name it so.
  it("sends a question named by its number on the page to Ask V and Next question", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/by its number on the page/);
    expect(p).toMatch(/tap Ask V on that question/);
    expect(p).toMatch(/"Next question" under your explanation/);
    expect(p).not.toMatch(/One more like this/);
    // The full eval run: "REMIND OF DOING Q 44 RETRY" stopped saving the question. A save still uses recent_questions.
    expect(p).toMatch(/To save or retry it, use recent_questions as above/);
  });

  // 2026-11-19 (case 62295886): on a new notes page, "This question explanation" with nothing attached got
  // the noun question from the previous page explained again. Notes questions are never in recent_questions.
  it("on a notes page asks which question, and never re-explains one from another page as 'this question'", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/On a notes page .*tap Ask V on it or paste it/);
    expect(p).toMatch(/explained earlier on another page is not "this question"/);
  });

  it("tells V it cannot write new questions", () => {
    const p = buildSystemPrompt({ ...base, explainEnabled: true });
    expect(p).toMatch(/You cannot write new questions/);
  });

  it("with explanations off, has no concept rule and no own-knowledge permission", () => {
    const p = buildSystemPrompt(base);
    expect(p).not.toMatch(/explain_concept/);
    expect(p).not.toMatch(/general explanation/i);
  });

  // 2026-10-21 (owner): V said "I need to correct my earlier replies" about answers on ANOTHER question.
  it("tells V a remembered message may be about another question, and never to apologise for it", () => {
    const p = buildSystemPrompt(base);
    expect(p).toMatch(/\[About question <id>\]/);
    expect(p).toMatch(/answer about the one named at the end unless they point back/i);
    expect(p).toMatch(/Never correct, take back or apologise for an earlier reply about another question/);
    // 2026-11-08 eval: unprompted, V told a student "the CDS link I gave was not checked, don't rely on it".
    expect(p).toMatch(/Never take back or doubt any earlier reply unless the student says it was wrong/);
  });

  // 2026-12-10: after find_paper for one year listed only 2026, V doubted the 2024/2022/2020 AISSEE
  // links it had just given; then "I typed the wrong phone number" was read as "your links were wrong",
  // and V said it had never checked links its own search had returned. All four links were right.
  it("keeps V from taking back links a tool gave, on a smaller search or a 'wrong' about the student's own thing", () => {
    const p = buildSystemPrompt(base);
    expect(p).toMatch(/"Wrong" about something of their own \(their phone number[^\n]*is not saying your reply was wrong/);
    expect(p).toMatch(/A path a tool gave earlier in this chat stays right: a later, smaller search that does not list it is no reason to doubt it/);
    expect(p).toMatch(/Never say you did not check a path a tool returned/);
  });

  it("tells V a reply to an earlier message is about that message", () => {
    expect(buildSystemPrompt(base)).toMatch(/replying to an earlier exchange[^\n]*is about that exchange/i);
  });

  it("lets V take the exam from the student's profile, which is not a guess", () => {
    expect(buildSystemPrompt(base)).toMatch(/named it, the page shows it, or their profile lists it/);
  });

  // 2026-10-18: V guessed CBSE for "class 12th physics rotational dynamics" (a Maharashtra chapter) and said "not found".
  it("has V never guess the exam, and treat a class alone as no exam", () => {
    const p = buildSystemPrompt(base);
    expect(p).toMatch(/never guess the exam/i);
    expect(p).toMatch(/a class alone \("class 12", "12th"\) is not an exam/i);
  });

  it("has V ask which exam, naming the ones found, when a chapter is in several", () => {
    const p = buildSystemPrompt(base);
    expect(p).toMatch(/ask which one they mean, naming those exams/i);
    expect(p).toMatch(/link nothing yet/i);
  });

  it("has V link the exam's every-chapter page when a student asks for all chapters", () => {
    const p = buildSystemPrompt(base);
    expect(p).toContain("सगळे");
    expect(p).toMatch(/link that exam's every-chapter page/i);
  });

  it("has V list a subject's chapters by name when it knows the subject but not the chapter", () => {
    expect(buildSystemPrompt(base)).toMatch(/list the chapter names/i);
  });

  it("has V read a student's own results with my_progress, growth-first, never against other students", () => {
    const p = buildSystemPrompt(base);
    expect(p).toContain("my_progress");
    expect(p).toMatch(/what went well first/i);
    expect(p).toMatch(/never compare/i);
    expect(p).not.toMatch(/cannot see a student's own account, scores/i);
  });

  it("has V call my_progress for how many questions a student has answered, not only for scores", () => {
    expect(buildSystemPrompt(base)).toMatch(/how many questions they have answered/i);
  });

  it("has no em dashes of its own", () => {
    expect(buildSystemPrompt(base)).not.toContain(EM_DASH);
  });

  it("degrades gracefully with an empty plans list", () => {
    const p = buildSystemPrompt({ ...base, plans: [] });
    expect(p).not.toContain("undefined");
  });
});

describe("buildSystemTail", () => {
  // 2026-12-10: V took back AISSEE links its own search had returned, saying it had not checked them.
  it("names the links V gave earlier in this chat as real pages it must not doubt", () => {
    const t = buildSystemTail({ page: null, signedIn: true, earlierLinks: ["/mock/aissee-6-2026", "/mock/aissee-6-2024"] });
    expect(t).toMatch(/Links you gave earlier in this chat[^\n]*\/mock\/aissee-6-2026, \/mock\/aissee-6-2024/);
    expect(t).toMatch(/real pages[^\n]*never doubt them, take them back or say you did not check them/);
    expect(t).toMatch(/link them again/);
    expect(buildSystemTail({ page: null, signedIn: true })).not.toMatch(/Links you gave earlier/);
    expect(buildSystemTail({ page: null, signedIn: true, earlierLinks: [] })).not.toMatch(/Links you gave earlier/);
  });

  // 2026-11-08: after a notes tap, V told the student "My earlier reply did not match it, please disregard it".
  it("on a tapped question, tells V its earlier replies were about other questions and stay as they are", () => {
    for (const t of [
      buildSystemTail({ page: null, signedIn: true, notesBrief: "Notes question: 2 + 2?" }),
      buildSystemTail({ page: null, signedIn: true, question: { id: "q1", chose: null } }),
    ]) {
      expect(t).toMatch(/earlier replies were about other questions/i);
      expect(t).toMatch(/do not mention, correct or take them back/i);
    }
    expect(buildSystemTail({ page: null, signedIn: true })).not.toMatch(/earlier replies/i);
  });

  // V_LEARNING_LOOP.md step 2 (2026-11-10): "Show me where I went wrong" on a follow-up card.
  it("on a follow-up, tells V it just explained a similar question and to start where this one differs", () => {
    const t = buildSystemTail({
      page: null,
      signedIn: true,
      question: { id: "q2", chose: "B" },
      followsUp: { stem: "A ball is thrown up at 20 m/s. Find the maximum height." },
    });
    expect(t).toMatch(/A ball is thrown up at 20 m\/s/);
    expect(t).toMatch(/where this one differs/i);
    // Here the earlier explanation IS the point, so V may refer to it.
    expect(t).not.toMatch(/do not mention, correct or take them back/i);
  });

  it("tells V the page the student is on, when known", () => {
    expect(buildSystemTail({ page: "/questions/cbse-12/physics/atoms", signedIn: true })).toContain(
      "The student is on the page /questions/cbse-12/physics/atoms"
    );
    expect(buildSystemTail({ page: null, signedIn: true })).not.toContain("The student is on the page");
  });

  // 2026-10-18: a visitor's one question went on "Hii", and the rule made V guess instead of asking.
  it("tells a signed-out visitor's V it has one answer, and may ask back when unclear without using it up", () => {
    const t = buildSystemTail({ page: null, signedIn: false });
    expect(t).toMatch(/one answer/i);
    expect(t).toMatch(/ask one short question back and link nothing/i);
    expect(t).toMatch(/does not use up/i);
    expect(t).not.toMatch(/do not ask them anything back/i);
    expect(t).not.toMatch(/pick the most likely/i);
  });

  // 2026-10-18 replay: "PYQs ke answers 10th ke science part 2" got two chapters picked at random.
  it("has a signed-out visitor who names only a subject get the every-chapter page, not picked chapters", () => {
    expect(buildSystemTail({ page: null, signedIn: false })).toMatch(/subject but no chapter, link that exam's every-chapter page/i);
  });

  it("is empty for a signed-in student on no known page", () => {
    expect(buildSystemTail({ page: null, signedIn: true })).toBe("");
  });

  // 2026-12-19: "how many days do i have" got "I can't see today's date".
  it("tells V today's date when given it", () => {
    const t = buildSystemTail({ page: null, signedIn: true, today: "Today is Monday 21 December 2026 (India time)." });
    expect(t).toBe("Today is Monday 21 December 2026 (India time).");
  });

  // 2026-10-19: "pe pyqs 2022 to 2026" on the Solid State page was searched as Physical Education.
  it("tells V the page's chapter and to assume it when the message names none", () => {
    const t = buildSystemTail({
      page: "/board/mh-hsc-12/chemistry/solid-state",
      signedIn: true,
      pageInfo: { examName: "MH HSC 12", subjectName: "Chemistry", chapterName: "Solid State" },
    });
    expect(t).toContain("Solid State (MH HSC 12, Chemistry)");
    expect(t).toMatch(/names no chapter or is unclear, they mean this chapter/i);
  });

  it("tells V the page's exam when the page is about one exam only", () => {
    const t = buildSystemTail({ page: "/exams/mh-ssc-10", signedIn: true, pageInfo: { examName: "MH SSC 10" } });
    expect(t).toMatch(/page is about MH SSC 10/);
    expect(t).not.toMatch(/they mean this chapter/i);
  });

  // 21 of the 27 signed-in students who typed to V had exams on their profile, and V asked anyway.
  it("tells V which question the student tapped Ask V on, and whether they answered it", () => {
    const id = "11111111-1111-4111-8111-111111111111";
    const fresh = buildSystemTail({ page: null, signedIn: true, question: { id, chose: null } });
    expect(fresh).toContain(`The student tapped Ask V on question ${id}.`);
    expect(fresh).toContain("They have not answered it yet.");
    expect(buildSystemTail({ page: null, signedIn: true, question: { id, chose: "C" } })).toContain("They picked (C).");
  });

  // 2026-10-24: V asked a student who had skipped the question in a test "which option did you pick?".
  it("tells V what the student entered, or that they skipped it in a test", () => {
    const id = "11111111-1111-4111-8111-111111111111";
    expect(buildSystemTail({ page: null, signedIn: true, question: { id, chose: null, entered: 12.5, skipped: false } })).toContain(
      "They entered 12.5 as their answer."
    );
    expect(buildSystemTail({ page: null, signedIn: true, question: { id, chose: null, entered: 0, skipped: false } })).toContain(
      "They entered 0 as their answer."
    );
    const skipped = buildSystemTail({ page: null, signedIn: true, question: { id, chose: null, entered: null, skipped: true } });
    expect(skipped).toContain("They skipped it in a test");
    expect(skipped).toMatch(/do not ask which option they picked/i);
    expect(skipped).not.toContain("They have not answered it yet.");
  });

  it("tells V the student's exams from their profile, page first, asking when more than one fits", () => {
    const t = buildSystemTail({ page: null, signedIn: true, profileExams: ["MHT-CET", "MH HSC 12"] });
    expect(t).toContain("Their exams, from their profile: MHT-CET, MH HSC 12.");
    expect(t).toMatch(/if more than one fits, ask which/i);
    expect(buildSystemTail({ page: null, signedIn: true, profileExams: [] })).toBe("");
  });

  it("has no em dashes of its own", () => {
    expect(buildSystemTail({ page: "/notes", signedIn: false })).not.toContain(EM_DASH);
  });
});
