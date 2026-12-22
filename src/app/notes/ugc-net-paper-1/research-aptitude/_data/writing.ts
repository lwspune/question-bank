import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_RA_WRITING_NOTE: SubtopicNote = {
  subtopicName: "Thesis and article writing",
  title: "Thesis and article writing",
  oneLineDefinition:
    "The conventions of academic writing: the Latin abbreviations used in notes and references, the order of an APA reference, and what each section of a research article holds.",
  whyItMatters:
    "5 questions, from five of the 20 shifts. Two match Latin abbreviations with their meanings, two put the parts of an APA journal reference in order, and one asks which section of an article gives the theoretical reasons for a study.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnrawr-abbreviations",
      name: "Latin abbreviations in references",
      intuition:
        "Footnotes save space with a handful of Latin words. Learn them as a set; the papers match four of them at a time.",
      definition:
        "- These abbreviations appear in footnotes, references and academic prose. Most come from Latin words, and knowing the word makes the meaning easy to recall.\n" +
        "- **Ibid.** points to the same source as the note just before; **op. cit.** to a work already cited; **loc. cit.** to the same place in a work already cited.\n" +
        "- **Passim** means the point is made here and there throughout the work, not on one page.",
      table: {
        columns: ["Abbreviation", "Latin word", "Meaning"],
        rows: [
          {
            cells: ["ante", "ante", "before"],
            pyqExampleId: "1a5f3674-31cc-4259-973d-89d382080562",
            noteAmber: "4 September 2024, Shift 1: with cf., et al. and passim.",
          },
          { cells: ["post", "post", "after"] },
          { cells: ["cf.", "confer", "compare"] },
          { cells: ["et al.", "et alii", "and others"] },
          { cells: ["passim", "passim", "here and there"] },
          { cells: ["id.", "idem", "the same"] },
          { cells: ["ibid.", "ibidem", "in the same place"] },
          { cells: ["op. cit.", "opere citato", "in the work cited"] },
          { cells: ["loc. cit.", "loco citato", "in the place cited"] },
          { cells: ["viz.", "videlicet", "namely"] },
          { cells: ["vide (vid.)", "vide", "see, refer to"] },
          { cells: ["e.g.", "exempli gratia", "for example"] },
          { cells: ["i.e.", "id est", "that is"] },
          { cells: ["sic", "sic", "thus, as in the original"] },
        ],
      },
      selfCheckExample: {
        prompt: "A footnote reads 'Ibid., p. 42' and a later one reads 'Sharma, op. cit., p. 9'. What does each tell the reader?",
        steps: [
          "Ibid. means in the same place: page 42 of the source cited in the note just before.",
          "Op. cit. means in the work cited: page 9 of Sharma's work, already cited earlier.",
        ],
        answer: "Ibid.: the same source as the previous note. Op. cit.: Sharma's work cited earlier",
      },
      practiceSet: [
        { prompt: "What does 'i.e.' stand for?", answer: "Id est: that is" },
        { prompt: "Which abbreviation means 'thus, as in the original', used after a quoted error?", answer: "sic" },
        { prompt: "What does 'loc. cit.' mean?", answer: "In the place cited" },
        { prompt: "Which abbreviation means 'for example'?", answer: "e.g. (exempli gratia)" },
      ],
      pyqExampleId: "5a3e2c77-2cb3-4a87-8210-fe9654f4063c",
      traps: [
        {
          title: "Viz. and vide are different",
          body: "Viz. (videlicet) means namely. Vide means see or refer to. They look alike and are paired in the same match items.",
        },
        {
          title: "Id. is not i.e.",
          body: "Id. (idem) means the same, pointing back to the same author or work. I.e. (id est) means that is.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnrawr-apa",
      name: "APA references and the parts of an article",
      intuition:
        "An APA reference answers who, when, what, where: author, year, title, then the journal and where in it.",
      definition:
        "- **APA journal reference:** Author's last name, Initials. (Year). Title of the article. Name of Journal, volume(issue), page numbers. DOI.\n" +
        "- So the order is **author, year, article title, journal name, volume (issue), pages, DOI**. The year comes straight after the author, and the DOI comes last.\n" +
        "- The journal name and volume are in italics; the article title is not.\n" +
        "- **A research article** usually runs: abstract, introduction, method, results, discussion, references.",
      table: {
        columns: ["Section", "What it holds"],
        rows: [
          { cells: ["Abstract", "A short summary of the whole study"] },
          {
            cells: ["Introduction", "Earlier work, the theory, the gap, and why the study was done"],
            pyqExampleId: "792e0958-98f4-48c7-904e-3c292d4701bb",
            noteAmber: "21 August 2024, Shift 1: the theoretical reasons for a study are in the introduction.",
          },
          { cells: ["Method", "Participants, design, materials and procedure"] },
          { cells: ["Results", "The findings, with statistics, tables and figures"] },
          { cells: ["Discussion", "What the findings mean, their limits, and further work"] },
          {
            cells: ["References", "Every source cited, in one style such as APA"],
            pyqExampleId: "eac3f26c-f00a-4d28-87f5-7a344dd4abcf",
            noteAmber: "27 August 2024, Shift 1: last name, title, journal, pages.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put these parts of an APA journal reference in order: (P) name of the journal, (Q) year, (R) author's last name, (S) issue number.",
        steps: [
          "The author comes first: R.",
          "The year follows the author in brackets: Q.",
          "The article title would come next; then the journal name: P.",
          "The volume and its issue number follow the journal: S.",
        ],
        answer: "R, Q, P, S",
      },
      practiceSet: [
        { prompt: "In which section of an article are its limitations usually discussed?", answer: "The discussion" },
        { prompt: "In an APA reference, does the year come before or after the article title?", answer: "Before, straight after the author." },
        { prompt: "Which section describes the participants and the procedure?", answer: "The method section" },
        { prompt: "What comes last in an APA journal reference?", answer: "The DOI, when the article has one." },
      ],
      pyqExampleId: "263d85f9-a0a8-4713-a539-5d4eb38ac464",
      traps: [
        {
          title: "The year is second, not last",
          body: "In APA the year sits in brackets right after the author. Options that put the year after the journal or at the end follow other styles.",
        },
        {
          title: "Introduction, not discussion",
          body: "The reasons for doing a study come before it, in the introduction. The discussion interprets the results after the study.",
        },
      ],
    },
  ],
};
