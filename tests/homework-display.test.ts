import { describe, expect, it } from "vitest";
import { shortNote, sectionsOf, planWording, seeAllLabel, isBoardPlanExam, groupPanelText, homeworkDownloads } from "@/lib/homework/display";

describe("shortNote", () => {
  it("shortens each kind of note the plan builder writes", () => {
    expect(shortNote("Asked 6 times: Mar 2016, Mar 2018 (* = numbers changed that year)")).toBe("asked 6×");
    expect(shortNote("This type asked 12 times: Mar 2016. This one: Feb 2026")).toBe("type asked 12×");
    expect(shortNote("Asked once: Mar 2017 (same type asked 6 times)")).toBe("asked once");
  });

  it("falls back to the note itself", () => {
    expect(shortNote("Something else")).toBe("Something else");
  });
});

describe("sectionsOf", () => {
  const day = (n: number, part: 1 | 2 | 3) => ({ day: n, items: [{ part }] });

  it("puts repeats and types in one section, since they are ranked together, then the asked-once days", () => {
    // Parts 1 and 2 interleave since 2026-11-04 (one ranking by count).
    expect(sectionsOf([day(1, 1), day(2, 2), day(3, 1), day(4, 3), day(5, 3)])).toEqual([
      { kind: "most", from: 1, to: 3, days: [day(1, 1), day(2, 2), day(3, 1)] },
      { kind: "once", from: 4, to: 5, days: [day(4, 3), day(5, 3)] },
    ]);
  });
});

describe("planWording", () => {
  const upsc = { asker: "UPSC", questions: "past questions", papers: "Past", answers: "worked solutions" };
  const board = { asker: "the board", questions: "board questions", papers: "Board", answers: "model answers" };

  it("names UPSC and past questions for the UPSC exams, NDA and CDS", () => {
    expect(planWording("NDA")).toEqual(upsc);
    expect(planWording("CDS")).toEqual(upsc);
  });

  it("names the CET Cell and past questions for MHT-CET, which no board sets", () => {
    expect(planWording("MHT-CET")).toEqual({
      asker: "the CET Cell",
      questions: "past questions",
      papers: "Past",
      answers: "worked solutions",
    });
  });

  it("names SSC and past questions for SSC CGL Tier II", () => {
    expect(planWording("SSC CGL Tier II")).toEqual({ asker: "SSC", questions: "past questions", papers: "Past", answers: "worked solutions" });
  });

  it("names NTA and past questions for JEE Mains, which no board sets", () => {
    expect(planWording("JEE Mains")).toEqual({ asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" });
  });

  it("names SSC and past questions for SSC CHSL and SSC CPO (2026-11-16)", () => {
    for (const exam of ["SSC CHSL", "SSC CPO"]) {
      expect(planWording(exam)).toEqual({ asker: "SSC", questions: "past questions", papers: "Past", answers: "worked solutions" });
      expect(isBoardPlanExam(exam)).toBe(false);
    }
  });

  it("names who sets each entrance exam of the third 2026-12-22 wave", () => {
    const askers: Record<string, string> = {
      UCEED: "IIT Bombay", "Homi Bhabha Class 9": "MSTA", "UGC NET": "NTA", "CTET Paper I": "CBSE", "CTET Paper II": "CBSE",
      "IPMAT Indore": "IIM Indore", JIPMAT: "NTA", SPI: "the institute", "CUET UG": "NTA", "RMS CET Class 9": "RMS",
      "AISSEE Class 9": "NTA", "IISER IAT": "the IISERs", "JEE Advanced": "the IITs",
    };
    for (const [exam, asker] of Object.entries(askers)) {
      expect(planWording(exam)).toEqual({ asker, questions: "past questions", papers: "Past", answers: "worked solutions" });
      expect(isBoardPlanExam(exam)).toBe(false);
    }
    expect(isBoardPlanExam("MP Board Class 12")).toBe(true);
  });

  it("names who sets each entrance exam of the fourth 2026-12-22 wave", () => {
    const askers: Record<string, string> = {
      "KEAM Engineering": "CEE Kerala", "KEAM Pharmacy": "CEE Kerala", "CUSAT CAT": "CUSAT", BITSAT: "BITS Pilani",
      "TS EAPCET Engineering": "TGCHE", "TS EAPCET Agriculture and Pharmacy": "TGCHE",
      "AP EAPCET Engineering": "APSCHE", "AP EAPCET Agriculture and Pharmacy": "APSCHE",
      RIMC: "RIMC", AILET: "NLU Delhi", CLAT: "the Consortium", NEST: "NISER", WBJEE: "WBJEEB", KCET: "KEA",
      "RMS CET Class 6": "RMS", "AISSEE Class 6": "NTA", "ISI B.Stat and B.Math": "ISI", "CMI Entrance": "CMI",
      "RPSC RAS (Prelims)": "RPSC",
    };
    for (const [exam, asker] of Object.entries(askers)) {
      expect(planWording(exam)).toEqual({ asker, questions: "past questions", papers: "Past", answers: "worked solutions" });
      expect(isBoardPlanExam(exam)).toBe(false);
    }
    for (const exam of ["Karnataka II PUC", "Karnataka SSLC", "Tamil Nadu Board Class 12", "Kerala Plus Two"]) expect(isBoardPlanExam(exam)).toBe(true);
  });

  it("names the Air Force for AFCAT and UPSC for the Civil Services prelims (2026-12-22)", () => {
    expect(planWording("AFCAT")).toEqual({ asker: "the Air Force", questions: "past questions", papers: "Past", answers: "worked solutions" });
    expect(planWording("UPSC CSE (Prelims)")).toEqual({ asker: "UPSC", questions: "past questions", papers: "Past", answers: "worked solutions" });
    expect(isBoardPlanExam("AFCAT")).toBe(false);
    expect(isBoardPlanExam("UPSC CSE (Prelims)")).toBe(false);
  });

  it("names MPSC and past questions for every MPSC exam, not the board (2026-12-22)", () => {
    const mpsc = [
      "MPSC Agriculture Service Prelims", "MPSC ASO Mains", "MPSC Forest Service Prelims",
      "MPSC Group B & C Prelims", "MPSC Group B Combined Mains", "MPSC Group C Combined Mains",
      "MPSC PSI Mains", "MPSC State Services Mains", "MPSC State Services Prelims", "MPSC STI Mains",
    ];
    for (const exam of mpsc) {
      expect(planWording(exam)).toEqual({ asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" });
      expect(isBoardPlanExam(exam)).toBe(false);
    }
  });

  it("names RRB and past questions for RRB NTPC, both levels (2026-12-22)", () => {
    for (const exam of ["RRB NTPC", "RRB NTPC Undergraduate"]) {
      expect(planWording(exam)).toEqual({ asker: "RRB", questions: "past questions", papers: "Past", answers: "worked solutions" });
      expect(isBoardPlanExam(exam)).toBe(false);
    }
  });

  it("keeps state boards on the board wording", () => {
    for (const exam of ["UP Board Class 12", "UP Board Class 10", "Bihar Board Class 12"]) expect(isBoardPlanExam(exam)).toBe(true);
  });

  it("names UPSC and past questions for UPSC CAPF (AC) (2026-11-16)", () => {
    expect(planWording("UPSC CAPF (AC)")).toEqual({ asker: "UPSC", questions: "past questions", papers: "Past", answers: "worked solutions" });
    expect(isBoardPlanExam("UPSC CAPF (AC)")).toBe(false);
  });

  it("names NTA and past questions for NEET, which no board sets (2026-11-17; its plans said \"board\" from 2026-11-14)", () => {
    expect(planWording("NEET")).toEqual({ asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" });
    expect(isBoardPlanExam("NEET")).toBe(false);
  });

  it("names the ministry and past questions for IMAT, which no board sets (2026-11-17)", () => {
    expect(planWording("IMAT")).toEqual({ asker: "the ministry", questions: "past questions", papers: "Past", answers: "worked solutions" });
    expect(isBoardPlanExam("IMAT")).toBe(false);
  });

  it("names SSC and past questions for SSC CGL", () => {
    expect(planWording("SSC CGL")).toEqual({ asker: "SSC", questions: "past questions", papers: "Past", answers: "worked solutions" });
  });

  it("keeps the board wording for every board exam", () => {
    for (const exam of ["CBSE Class 12", "Maharashtra HSC Class 12", "Maharashtra SSC Class 10", "CBSE Class 10"]) {
      expect(planWording(exam)).toEqual(board);
    }
  });
});

describe("seeAllLabel", () => {
  it("names how many questions the link opens, from the slot's note", () => {
    expect(seeAllLabel("This type asked 8 times: NDA 1 2017, NDA 2 2024. This one: NDA 1 2021")).toBe("See all 8 of this type");
    expect(seeAllLabel("Asked 2 times: NDA 2 2022, NDA 2 2024")).toBe("See all 2 times it was asked");
    expect(seeAllLabel("Asked once: Mar 2016 (same type asked 6 times)")).toBe("See all 6 of this type");
  });

  it("offers nothing for a question asked once with no type", () => {
    expect(seeAllLabel("Asked once: Mar 2016")).toBeNull();
  });
});

// See all opens the group in a panel on the same page (2026-11-16): its heading, from the slot's note.
describe("groupPanelText", () => {
  it("heads a type with its count and lists the papers, leaving \"This one\" to the panel's own line", () => {
    expect(groupPanelText("This type asked 8 times: NDA 1 2017, NDA 2 2024. This one: NDA 2 2025")).toEqual({
      title: "This type asked 8 times",
      description: "NDA 1 2017, NDA 2 2024",
    });
  });

  it("heads a repeat with its count and keeps the changed-numbers key", () => {
    expect(groupPanelText("Asked 3 times: Mar 2016, Mar 2018*, Feb 2024 (* = numbers or wording changed that year)")).toEqual({
      title: "Asked 3 times",
      description: "Mar 2016, Mar 2018*, Feb 2024 (* = numbers or wording changed that year)",
    });
  });

  it("heads a question asked once by its type, with no paper list", () => {
    expect(groupPanelText("Asked once: Mar 2016 (same type asked 6 times)")).toEqual({
      title: "This type asked 6 times",
      description: "",
    });
  });

  it("gives nothing for a note with no group", () => {
    expect(groupPanelText("Asked once: Mar 2016")).toBeNull();
  });
});

describe("homeworkDownloads", () => {
  // IMAT homework is on screen only (owner, 2026-11-17): the IMAT pass sells
  // no downloads, so an intl plan shows no download box.
  it("offers the day as a file on every www plan", () => {
    for (const exam of ["NDA", "CBSE Class 12", "JEE Mains", "Some Board"]) expect(homeworkDownloads(exam), exam).toBe(true);
  });

  it("offers no file on an international exam's plan", () => {
    expect(homeworkDownloads("IMAT")).toBe(false);
    expect(homeworkDownloads("ENEM")).toBe(false);
  });
});
