import { describe, expect, it } from "vitest";
import { cdsSittingLabel, mpscSittingLabel, sittingFor, cetSittingLabel, compareSittings, jeeSittingLabel, mhSittingLabel, ndaSittingLabel, neetSittingLabel, sscSittingLabel, sscTier2SittingLabel, rrbSittingLabel, afcatSittingLabel, ctetSittingLabel, ugcNetSittingLabel, homiBhabhaSittingLabel, keamSittingLabel, cusatSittingLabel, nestSittingLabel, eapcetSittingLabel, rimcSittingLabel, lawEntranceSittingLabel } from "@/lib/homework/sittings";

describe("compareSittings", () => {
  it("orders MH papers by date, not alphabetically", () => {
    const got = ["Jul 2024", "Mar 2016", "Feb 2024", "Jun 2026", "Feb 2020", "Feb 2026"].sort(compareSittings);
    expect(got).toEqual(["Mar 2016", "Feb 2020", "Feb 2024", "Jul 2024", "Feb 2026", "Jun 2026"]);
  });

  it("orders CBSE years as before", () => {
    expect(["2025", "2022", "2024"].sort(compareSittings)).toEqual(["2022", "2024", "2025"]);
  });

  it("orders NDA papers by year, then NDA 1 before NDA 2", () => {
    const got = ["NDA 2 2024", "NDA 1 2026", "NDA 1 2017", "NDA 1 2024", "NDA 2 2017"].sort(compareSittings);
    expect(got).toEqual(["NDA 1 2017", "NDA 2 2017", "NDA 1 2024", "NDA 2 2024", "NDA 1 2026"]);
  });

  it("refuses an NDA paper number other than 1 or 2", () => {
    expect(() => ["NDA 3 2024", "NDA 1 2024"].sort(compareSittings)).toThrow(/NDA 3 2024/);
  });

  it("orders CDS papers by year, then CDS 1 before CDS 2", () => {
    const got = ["CDS 2 2024", "CDS 1 2026", "CDS 2 2016", "CDS 1 2024", "CDS 1 2017"].sort(compareSittings);
    expect(got).toEqual(["CDS 2 2016", "CDS 1 2017", "CDS 1 2024", "CDS 2 2024", "CDS 1 2026"]);
  });

  it("refuses a CDS paper number other than 1 or 2", () => {
    expect(() => ["CDS 3 2024", "CDS 1 2024"].sort(compareSittings)).toThrow(/CDS 3 2024/);
  });

  it("refuses a label it cannot date", () => {
    expect(() => ["Spring 2024", "2022"].sort(compareSittings)).toThrow(/Spring 2024/);
  });
});

describe("mhSittingLabel", () => {
  it("names a paper by its month and year", () => {
    expect(mhSittingLabel(2024, "July")).toBe("Jul 2024");
    expect(mhSittingLabel(2020, "February")).toBe("Feb 2020");
  });

  it("files a 2019 row with no month under the one 2019 paper, March", () => {
    expect(mhSittingLabel(2019, null)).toBe("Mar 2019");
  });

  it("refuses any other row with no month", () => {
    expect(() => mhSittingLabel(2024, null)).toThrow(/2024/);
  });
});

describe("ndaSittingLabel", () => {
  it("names the April paper NDA 1 and the September paper NDA 2", () => {
    expect(ndaSittingLabel(2024, "Apr")).toBe("NDA 1 2024");
    expect(ndaSittingLabel(2026, "Sep")).toBe("NDA 2 2026");
    expect(ndaSittingLabel(2019, "September")).toBe("NDA 2 2019");
  });

  it("refuses a row with no month or another month", () => {
    expect(() => ndaSittingLabel(2024, null)).toThrow(/2024/);
    expect(() => ndaSittingLabel(2024, "Jan")).toThrow(/Jan/);
  });
});

describe("cdsSittingLabel", () => {
  it("names the April paper CDS 1 and the September paper CDS 2", () => {
    expect(cdsSittingLabel(2024, "April")).toBe("CDS 1 2024");
    expect(cdsSittingLabel(2016, "September")).toBe("CDS 2 2016");
  });

  it("refuses a row with no month or another month", () => {
    expect(() => cdsSittingLabel(2024, null)).toThrow(/2024/);
    expect(() => cdsSittingLabel(2024, "Feb")).toThrow(/Feb/);
  });

  // English and GK rows carry no month; the paper is in the note (2026-11-15).
  it("reads CDS (I)/(II) from the note when the month is empty", () => {
    expect(cdsSittingLabel(2017, null, "CDS (I) 2017 — English")).toBe("CDS 1 2017");
    expect(cdsSittingLabel(2016, null, "CDS (II) 2016 — General Knowledge [No official answer key is published]")).toBe("CDS 2 2016");
  });

  it("refuses a note naming another year, or no paper", () => {
    expect(() => cdsSittingLabel(2018, null, "CDS (I) 2017 — English")).toThrow(/2017/);
    expect(() => cdsSittingLabel(2018, null, "General Knowledge")).toThrow(/2018/);
  });
});

// MHT-CET (2026-11-04): a paper is one SHIFT, named by its date and shift as
// students know it. The bank's notes vary by year ("10th May Shift 1",
// "19 April Shift II", and only "May Shift 1" / "Shift 1" for 2021-2022, which
// held one paper each).
describe("cetSittingLabel", () => {
  it("names a shift by its day, month, year and shift number", () => {
    expect(cetSittingLabel(2023, "May", "10th May Shift 1")).toBe("10 May 2023 S1");
    expect(cetSittingLabel(2025, "April", "19 April Shift II")).toBe("19 Apr 2025 S2");
    expect(cetSittingLabel(2026, "May", "12 May Shift I")).toBe("12 May 2026 S1");
  });

  it("names a year's only paper by its month when the note carries no day", () => {
    expect(cetSittingLabel(2021, "May", "May Shift 1")).toBe("May 2021 S1");
    expect(cetSittingLabel(2022, "May", "Shift 1")).toBe("May 2022 S1");
  });

  it("takes the month from the note when the note names one (six 2025 rows carry month May for an April sitting)", () => {
    expect(cetSittingLabel(2025, "May", "19 April Shift II")).toBe("19 Apr 2025 S2");
  });

  it("refuses a note it cannot read, never guessing", () => {
    expect(() => cetSittingLabel(2024, "May", "Morning paper")).toThrow(/shift/);
    expect(() => cetSittingLabel(2024, null, "Shift 1")).toThrow(/month/);
  });
});

describe("compareSittings with MHT-CET shifts", () => {
  it("orders shifts by date, then shift, across months and years", () => {
    const labels = ["12 May 2026 S1", "10 May 2023 S2", "May 2021 S1", "20 Apr 2026 S2", "10 May 2023 S1", "19 Apr 2025 S2", "9 May 2023 S1"];
    expect([...labels].sort(compareSittings)).toEqual([
      "May 2021 S1", "9 May 2023 S1", "10 May 2023 S1", "10 May 2023 S2", "19 Apr 2025 S2", "20 Apr 2026 S2", "12 May 2026 S1",
    ]);
  });

  it("keeps the other exams' order as it was", () => {
    expect(["2024", "2023"].sort(compareSittings)).toEqual(["2023", "2024"]);
    expect(["NDA 2 2024", "NDA 1 2024"].sort(compareSittings)).toEqual(["NDA 1 2024", "NDA 2 2024"]);
  });
});

// SSC CGL (2026-11-06): a paper is one shift, up to four a day, named like an
// MHT-CET shift ("14 Jul 2023 S3") from the note the ingestion wrote.
describe("sscSittingLabel", () => {
  it("names a shift by its date and shift from the note", () => {
    expect(sscSittingLabel("Tier I, 14 Jul 2023, Shift 1")).toBe("14 Jul 2023 S1");
    expect(sscSittingLabel("Tier I, 9 Sep 2024, Shift 4")).toBe("9 Sep 2024 S4");
  });

  it("refuses a note it cannot read, never guessing", () => {
    expect(() => sscSittingLabel("Tier I, 14 Jul 2023")).toThrow(/14 Jul 2023/);
    expect(() => sscSittingLabel(null)).toThrow(/note/);
    expect(() => sscSittingLabel("Tier I, 14 Jul 2023, Shift 5")).toThrow(/Shift 5/);
    expect(() => sscSittingLabel("Paper II, 9 Dec 2025, Shift 1")).toThrow(/Paper II/);
  });

  // SSC CPO (2026-11-16): its rows say "Paper I", not "Tier I".
  it("reads a CPO Paper I note the same way", () => {
    expect(sscSittingLabel("Paper I, 9 Dec 2025, Shift 2")).toBe("9 Dec 2025 S2");
  });
});

describe("rrbSittingLabel (2026-12-22)", () => {
  it("names a CBT 1 shift by its date and shift from the note", () => {
    expect(rrbSittingLabel("Graduate CBT 1, 16 Mar 2026, Shift 1")).toBe("16 Mar 2026 S1");
    expect(rrbSittingLabel("Undergraduate CBT 1, 13 Jun 2026, Shift 3")).toBe("13 Jun 2026 S3");
  });

  it("refuses a note it cannot read, never guessing", () => {
    expect(() => rrbSittingLabel(null)).toThrow(/note/);
    expect(() => rrbSittingLabel("Graduate CBT 1, 16 Mar 2026")).toThrow(/16 Mar 2026/);
    expect(() => rrbSittingLabel("Graduate CBT 2, 16 Mar 2026, Shift 1")).toThrow(/CBT 2/);
  });

  it("sorts shifts by date across months", () => {
    expect(["13 Jun 2026 S2", "7 May 2026 S3", "7 May 2026 S1"].sort(compareSittings)).toEqual(["7 May 2026 S1", "7 May 2026 S3", "13 Jun 2026 S2"]);
  });
});

describe("afcatSittingLabel (2026-12-22)", () => {
  it("names an AFCAT paper by its number and year from the note", () => {
    expect(afcatSittingLabel(2015, "AFCAT (I) 2015 — Numerical Ability [from Conquer the Sky]")).toBe("AFCAT 1 2015");
    expect(afcatSittingLabel(2019, "AFCAT (II) 2019 — Numerical Ability")).toBe("AFCAT 2 2019");
  });

  it("refuses a note it cannot read, or one naming another year, never guessing", () => {
    expect(() => afcatSittingLabel(2015, null)).toThrow(/note/);
    expect(() => afcatSittingLabel(2015, "Numerical Ability 2015")).toThrow(/Numerical Ability 2015/);
    expect(() => afcatSittingLabel(2016, "AFCAT (I) 2015 — Numerical Ability")).toThrow(/2015/);
  });

  it("sorts AFCAT 1 (February) before AFCAT 2 (August), year by year", () => {
    expect(["AFCAT 1 2016", "AFCAT 2 2015", "AFCAT 1 2015"].sort(compareSittings)).toEqual(["AFCAT 1 2015", "AFCAT 2 2015", "AFCAT 1 2016"]);
  });

  it("is the label sittingFor gives an AFCAT row", () => {
    expect(sittingFor("AFCAT", { pyq_year: 2018, pyq_month: null, pyq_note: "AFCAT (II) 2018 — Numerical Ability" })).toBe("AFCAT 2 2018");
  });
});

describe("ctetSittingLabel (2026-12-22)", () => {
  it("names a CTET paper by the day it was held, read from the note", () => {
    expect(ctetSittingLabel("CTET February 2026, held 8 Feb 2026")).toBe("8 Feb 2026");
    expect(ctetSittingLabel("CTET February 2026, held 1 Mar 2026")).toBe("1 Mar 2026");
    expect(ctetSittingLabel("CTET December 2024, held 15 Dec 2024")).toBe("15 Dec 2024");
  });

  it("refuses a note with no day held, never guessing", () => {
    expect(() => ctetSittingLabel(null)).toThrow(/note/);
    expect(() => ctetSittingLabel("CTET February 2026")).toThrow(/CTET February 2026/);
  });

  it("is the label sittingFor gives both CTET papers", () => {
    for (const exam of ["CTET Paper I", "CTET Paper II"]) {
      expect(sittingFor(exam, { pyq_year: 2024, pyq_month: "Jul", pyq_note: "CTET July 2024, held 7 Jul 2024" })).toBe("7 Jul 2024");
    }
  });
});

describe("ugcNetSittingLabel (2026-12-22)", () => {
  it("names a UGC NET shift by its day and shift, the year from the row", () => {
    expect(ugcNetSittingLabel(2024, "21 Aug Shift 1")).toBe("21 Aug 2024 S1");
    expect(ugcNetSittingLabel(2024, "4 Sep Shift 2")).toBe("4 Sep 2024 S2");
  });

  it("refuses a note it cannot read, never guessing", () => {
    expect(() => ugcNetSittingLabel(2024, null)).toThrow(/note/);
    expect(() => ugcNetSittingLabel(2024, "June 2024")).toThrow(/June 2024/);
  });

  it("sorts shifts by date, then shift", () => {
    const labels = ["2 Sep 2024 S1", "21 Aug 2024 S2", "21 Aug 2024 S1", "30 Aug 2024 S1"];
    expect([...labels].sort(compareSittings)).toEqual(["21 Aug 2024 S1", "21 Aug 2024 S2", "30 Aug 2024 S1", "2 Sep 2024 S1"]);
  });

  it("is the label sittingFor gives a UGC NET row", () => {
    expect(sittingFor("UGC NET", { pyq_year: 2024, pyq_month: "Aug", pyq_note: "22 Aug Shift 2" })).toBe("22 Aug 2024 S2");
  });
});

describe("homiBhabhaSittingLabel (2026-12-22)", () => {
  it("names a Homi Bhabha paper by the day it was sat", () => {
    expect(homiBhabhaSittingLabel(2010, "Homi Bhabha Std IX (4 September 2010)")).toBe("4 Sep 2010");
    expect(homiBhabhaSittingLabel(2021, "Homi Bhabha Std IX (19 December 2021, online)")).toBe("19 Dec 2021");
  });

  it("falls back to the year for a paper whose note names no day", () => {
    expect(homiBhabhaSittingLabel(2023, "Homi Bhabha Std IX (2023-24 competition)")).toBe("2023");
  });

  it("refuses a missing note or a date in another year", () => {
    expect(() => homiBhabhaSittingLabel(2021, null)).toThrow(/note/);
    expect(() => homiBhabhaSittingLabel(2022, "Homi Bhabha Std IX (19 December 2021, online)")).toThrow(/2021/);
  });

  it("keeps the three 2021 papers apart and in date order", () => {
    const labels = ["19 Dec 2021", "24 Jan 2021", "2023", "21 Nov 2021"];
    expect([...labels].sort(compareSittings)).toEqual(["24 Jan 2021", "21 Nov 2021", "19 Dec 2021", "2023"]);
    expect(sittingFor("Homi Bhabha Class 9", { pyq_year: 2021, pyq_month: null, pyq_note: "Homi Bhabha Std IX (21 November 2021, online)" })).toBe("21 Nov 2021");
  });
});

describe("compareSittings with four shifts a day", () => {
  it("keeps every shift of a day before the next day's first shift", () => {
    const labels = ["15 Jul 2023 S1", "14 Jul 2023 S4", "14 Jul 2023 S3", "14 Jul 2023 S1", "14 Jul 2023 S2"];
    expect([...labels].sort(compareSittings)).toEqual([
      "14 Jul 2023 S1", "14 Jul 2023 S2", "14 Jul 2023 S3", "14 Jul 2023 S4", "15 Jul 2023 S1",
    ]);
  });

  it("keeps the last day of a month before the next month", () => {
    expect(["1 Aug 2023 S1", "31 Jul 2023 S4"].sort(compareSittings)).toEqual(["31 Jul 2023 S4", "1 Aug 2023 S1"]);
  });
});

// SSC CGL Tier II (2026-11-06): one paper a day, named by its date, "18 Jan 2025 Tier II".
describe("sscTier2SittingLabel", () => {
  it("names a Tier II paper by its date from the note", () => {
    expect(sscTier2SittingLabel("Tier II (CGL 2024), 18 Jan 2025")).toBe("18 Jan 2025 Tier II");
    expect(sscTier2SittingLabel("Tier II (CGL 2019), 15 Nov 2020")).toBe("15 Nov 2020 Tier II");
  });

  it("refuses a note it cannot read, never guessing", () => {
    expect(() => sscTier2SittingLabel("Tier I, 14 Jul 2023, Shift 1")).toThrow(/Tier I, 14 Jul 2023/);
    expect(() => sscTier2SittingLabel(null)).toThrow(/note/);
  });

  it("sorts Tier II papers by date, the CGL 2022 papers of March 2023 in order", () => {
    const got = ["18 Jan 2026 Tier II", "7 Mar 2023 Tier II", "15 Nov 2020 Tier II", "2 Mar 2023 Tier II", "26 Oct 2023 Tier II"].sort(compareSittings);
    expect(got).toEqual(["15 Nov 2020 Tier II", "2 Mar 2023 Tier II", "7 Mar 2023 Tier II", "26 Oct 2023 Tier II", "18 Jan 2026 Tier II"]);
  });
});

// JEE Mains (2026-11-06): the bank stores 2022-2025 one file per DAY (both
// shifts together), 2026 per shift, and 2021 as numbered papers with no date.
describe("jeeSittingLabel", () => {
  it("names a 2026 shift by its date and shift", () => {
    expect(jeeSittingLabel(2026, "2 Apr 2026 Shift 1")).toBe("2 Apr 2026 S1");
    expect(jeeSittingLabel(2026, "28 Jan 2026 Shift 2")).toBe("28 Jan 2026 S2");
  });

  it("names a 2022-2025 day by its date, whatever the note's spelling", () => {
    expect(jeeSittingLabel(2022, "14 June 2022")).toBe("14 Jun 2022");
    expect(jeeSittingLabel(2023, "29 January 2023")).toBe("29 Jan 2023");
    expect(jeeSittingLabel(2023, "8 Apr 2023")).toBe("8 Apr 2023");
    expect(jeeSittingLabel(2022, "JEE Mains 2022 — 25 June")).toBe("25 Jun 2022");
  });

  it("names a 2021 paper by its number, compilations included", () => {
    expect(jeeSittingLabel(2021, "Paper 7")).toBe("2021 Paper 7");
    expect(jeeSittingLabel(2021, "2021 Paper 24")).toBe("2021 Paper 24");
    expect(jeeSittingLabel(2021, "2021 Compilation Paper 13")).toBe("2021 Paper 13");
  });

  it("refuses a note it cannot read, never guessing", () => {
    expect(() => jeeSittingLabel(2019, "JEE Main 2019 past-year question, as reprinted in Allen's module")).toThrow(/JEE Main 2019/);
    expect(() => jeeSittingLabel(2024, null)).toThrow(/note/);
    expect(() => jeeSittingLabel(2024, "8 Apr 2023")).toThrow(/2024/);
  });

  it("sorts 2021 papers, days and shifts by date", () => {
    const got = ["2 Apr 2026 S2", "14 Jun 2022", "2021 Paper 12", "2 Apr 2026 S1", "29 Jan 2023", "2021 Paper 3", "21 Jan 2026 S1"].sort(compareSittings);
    expect(got).toEqual(["2021 Paper 3", "2021 Paper 12", "14 Jun 2022", "29 Jan 2023", "21 Jan 2026 S1", "2 Apr 2026 S1", "2 Apr 2026 S2"]);
  });
});

// NEET (2026-11-14): one paper a year, plus a Re-NEET retest in 2024 and 2026.
// Both papers of a year are separate sittings, so a question in both counts twice.
describe("neetSittingLabel", () => {
  it("names the main paper and the retest apart", () => {
    expect(neetSittingLabel(2024, "NEET (UG) 2024 — 05 May 2024")).toBe("NEET 2024");
    expect(neetSittingLabel(2024, "Re-NEET (UG) 2024 — 23 Jun 2024")).toBe("Re-NEET 2024");
    expect(neetSittingLabel(2021, "NEET (UG) 2021 — 12 Sep 2021")).toBe("NEET 2021");
  });

  it("refuses a note it cannot read, never guessing", () => {
    expect(() => neetSittingLabel(2024, null)).toThrow(/note/);
    expect(() => neetSittingLabel(2024, "NEET (UG) 2023 — 07 May 2023")).toThrow(/2024/);
    expect(() => neetSittingLabel(2024, "NEET 2024 reprint")).toThrow(/NEET 2024 reprint/);
  });

  it("sorts by year, the retest after its year's paper", () => {
    const got = ["Re-NEET 2026", "NEET 2024", "NEET 2026", "Re-NEET 2024", "NEET 2021"].sort(compareSittings);
    expect(got).toEqual(["NEET 2021", "NEET 2024", "Re-NEET 2024", "NEET 2026", "Re-NEET 2026"]);
  });
});

describe("mpscSittingLabel", () => {
  it("names an MPSC paper by its stored note, which already says the post and the date", () => {
    expect(mpscSittingLabel("Group B (STI) · 29 Jan 2017")).toBe("Group B (STI) · 29 Jan 2017");
    expect(mpscSittingLabel(" GS Paper I · 1 Dec 2024 ")).toBe("GS Paper I · 1 Dec 2024");
    expect(mpscSittingLabel("ASO Mains 2009 · 14 Aug 2010")).toBe("ASO Mains 2009 · 14 Aug 2010");
  });

  it("refuses a note with no date, never guessing", () => {
    expect(() => mpscSittingLabel(null)).toThrow(/no note/);
    expect(() => mpscSittingLabel("Group B 2018")).toThrow(/Group B 2018/);
    expect(() => mpscSittingLabel("Group B · 31 Foo 2018")).toThrow(/31 Foo 2018/);
  });

  it("is what sittingFor gives every MPSC exam, so two papers of one year stay two sittings", () => {
    const r = (note: string) => ({ pyq_year: 2017, pyq_month: null, pyq_note: note });
    expect(sittingFor("MPSC Group B & C Prelims", r("Group C (Excise SI) · 28 May 2017"))).toBe("Group C (Excise SI) · 28 May 2017");
    expect(sittingFor("MPSC ASO Mains", r("ASO Mains 2017 · 10 Dec 2017"))).toBe("ASO Mains 2017 · 10 Dec 2017");
  });

  it("sorts by the date it was sat, not by the post or the exam year", () => {
    const got = [
      "Group C (Tax Assistant) · 20 Aug 2017",
      "Group B (STI) · 29 Jan 2017",
      "Group C (Clerk-Typist) · 11 Jun 2017",
      "Group B (PSI) · 12 Mar 2017",
      "Group C (Excise SI) · 28 May 2017",
      "Group B · 16 Jul 2017",
    ].sort(compareSittings);
    expect(got).toEqual([
      "Group B (STI) · 29 Jan 2017",
      "Group B (PSI) · 12 Mar 2017",
      "Group C (Excise SI) · 28 May 2017",
      "Group C (Clerk-Typist) · 11 Jun 2017",
      "Group B · 16 Jul 2017",
      "Group C (Tax Assistant) · 20 Aug 2017",
    ]);
  });
});

describe("fourth 2026-12-22 wave sitting labels", () => {
  it("names a KEAM shift by its year and number, since two Pharmacy shifts of 2025 share a day", () => {
    expect(keamSittingLabel(2024, "Shift 1, 5 Jun 2024")).toBe("2024 Shift 1");
    expect(keamSittingLabel(2025, "Shift 6, 29 Apr 2025")).toBe("2025 Shift 6");
    expect(() => keamSittingLabel(2025, "Shift 1, 5 Jun 2024")).toThrow(/2024/);
    expect(() => keamSittingLabel(2025, null)).toThrow(/note/);
  });

  it("names a CUSAT shift by the row's year, since its note carries no date", () => {
    expect(cusatSittingLabel(2024, "Shift 5")).toBe("2024 Shift 5");
    expect(() => cusatSittingLabel(2024, "Morning")).toThrow(/Morning/);
  });

  it("names a NEST session, and a year of one paper by its year", () => {
    expect(nestSittingLabel(2019, "Session 2")).toBe("2019 Session 2");
    expect(nestSittingLabel(2018, null)).toBe("2018");
    expect(() => nestSittingLabel(2019, "Paper 1")).toThrow(/Paper 1/);
  });

  it("names an EAPCET shift by its day, with the month short", () => {
    expect(eapcetSittingLabel(2026, "19 May Shift 1")).toBe("19 May 2026 S1");
    expect(eapcetSittingLabel(2025, "29 April Shift 2")).toBe("29 Apr 2025 S2");
    expect(() => eapcetSittingLabel(2025, "Shift 1")).toThrow(/Shift 1/);
  });

  it("names a RIMC paper by its month, since RIMC sits in June and December", () => {
    expect(rimcSittingLabel(2018, "RIMC June 2018 (English)")).toBe("Jun 2018");
    expect(rimcSittingLabel(2026, "RIMC December 2026 (Mathematics)")).toBe("Dec 2026");
    expect(() => rimcSittingLabel(2019, "RIMC June 2018 (English)")).toThrow(/2018/);
  });

  it("names a CLAT or AILET paper as students know it, since two were held in 2022", () => {
    expect(lawEntranceSittingLabel("CLAT", "CLAT 2023")).toBe("CLAT 2023");
    expect(lawEntranceSittingLabel("AILET", "AILET 2027")).toBe("AILET 2027");
    expect(() => lawEntranceSittingLabel("CLAT", "AILET 2023")).toThrow(/AILET 2023/);
  });

  it("dispatches each exam to its label, and Karnataka II PUC to its month", () => {
    const r = (pyq_year: number, pyq_month: string | null, pyq_note: string | null) => ({ pyq_year, pyq_month, pyq_note });
    expect(sittingFor("KEAM Pharmacy", r(2025, "April", "Shift 2, 24 Apr 2025"))).toBe("2025 Shift 2");
    expect(sittingFor("CUSAT CAT", r(2025, null, "Shift 4"))).toBe("2025 Shift 4");
    expect(sittingFor("NEST", r(2020, null, "Session 1"))).toBe("2020 Session 1");
    expect(sittingFor("TS EAPCET Agriculture and Pharmacy", r(2025, "April", "30 April Shift 1"))).toBe("30 Apr 2025 S1");
    expect(sittingFor("AP EAPCET Engineering", r(2026, "May", "12 May Shift 2"))).toBe("12 May 2026 S2");
    expect(sittingFor("RIMC", r(2020, null, "RIMC December 2020 (English)"))).toBe("Dec 2020");
    expect(sittingFor("CLAT", r(2022, "December", "CLAT 2023"))).toBe("CLAT 2023");
    expect(sittingFor("AILET", r(2022, "May", "AILET 2022"))).toBe("AILET 2022");
    expect(sittingFor("Karnataka II PUC", r(2026, "April", "Exam 2"))).toBe("Apr 2026");
    expect(sittingFor("KCET", r(2023, null, "Version B2"))).toBe("2023");
    expect(sittingFor("BITSAT", r(2026, null, null))).toBe("2026");
  });

  it("sorts the new labels in the order they were sat", () => {
    expect(["2025 Shift 2", "2024 Shift 5", "2025 Shift 10", "2024 Shift 1"].sort(compareSittings)).toEqual(["2024 Shift 1", "2024 Shift 5", "2025 Shift 2", "2025 Shift 10"]);
    expect(["2019 Session 2", "2018", "2019 Session 1"].sort(compareSittings)).toEqual(["2018", "2019 Session 1", "2019 Session 2"]);
    expect(["CLAT 2023", "CLAT 2022", "CLAT 2027"].sort(compareSittings)).toEqual(["CLAT 2022", "CLAT 2023", "CLAT 2027"]);
  });
});
