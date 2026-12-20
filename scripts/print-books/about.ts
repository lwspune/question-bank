/**
 * The one-page "About the exam" sheet printed before the index of both books
 * (README.md). One entry per exam slug; an exam with no entry prints no page.
 * Facts only from a checked source, written in the entry's comment, and
 * re-checked when a new notice comes out: a printed book cannot be corrected.
 */
import type { AboutPage } from "./lib";

export const ABOUT: Record<string, AboutPage> = {
  // Who can apply, the institutes and the 2027 date: SPI's notice for 2027 entry
  // (spicsn.com/wp-content/uploads/2026/10/Advt-2027-SPI.pdf), as recorded in
  // src/lib/schoolExams/catalog.ts, checked 2026-11-27. Pattern and marking: the
  // 2026 and 2022 booklets (scripts/spi/README.md, SPI_2026_PAPER in blueprints.ts).
  spi: {
    heading: "About the SPI Entrance Examination",
    blocks: [
      {
        kind: "para",
        text:
          "The **Services Preparatory Institute (SPI)**, Chhatrapati Sambhajinagar, is run by the Government of Maharashtra. " +
          "It admits students to Class 11 after Class 10 and prepares them for the **National Defence Academy (NDA)**. " +
          "Girls apply to the girls' institute in Nashik, which sets a paper of the same pattern.",
      },
      {
        kind: "table",
        header: ["", "For entry in 2027"],
        widths: [1, 4],
        rows: [
          ["Who can apply", "Class 10 students taking the board exam in 2027, with a Maharashtra domicile (or from Bidar, Belagavi or Karwar district in Karnataka), born between 1 July 2010 and 1 July 2013."],
          ["Selection", "A written test, then an interview."],
          ["Written test", "4 April 2027"],
          ["Official website", "spicsn.com"],
        ],
      },
      { kind: "subhead", text: "The written paper (as set in 2026)" },
      {
        kind: "table",
        header: ["Part", "Questions", "Subjects"],
        widths: [2, 1.2, 5],
        rows: [
          ["Part 1: Mathematical Ability", "1 to 75", "Mathematics (with a few reasoning questions)"],
          ["Part 2: General Ability Test", "76 to 150", "English, Physics, Chemistry, Biology, History, Geography, Polity, Economics, General Knowledge and Reasoning"],
        ],
      },
      {
        kind: "bullets",
        items: [
          "150 multiple-choice questions in one booklet, each with four options. Time: 3 hours.",
          "Marking in 2026: **+4** for a right answer, **-1** for a wrong one, 0 for a question left blank. Total 600 marks. (In 2022: +1 and -0.5, total 150.)",
          "With this marking, a guess between four options gains a quarter of a mark on average, and more once you can rule out an option.",
        ],
      },
      { kind: "para", text: "Dates and rules can change from year to year. Check the latest notice on spicsn.com before you apply." },
    ],
  },
};
