import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LS_AMENDMENT_NOTE: SubtopicNote = {
  subtopicName: "73rd Amendment and Part IX",
  title: "73rd Amendment and Part IX",
  oneLineDefinition:
    "What the 73rd Amendment put into the Constitution and what it left out, and the Part IX articles from 243 to 243K that MPSC matches with their subjects.",
  whyItMatters:
    "Thirteen questions in the bank, the most on any page of this chapter, and eight of them ask which article of Part IX covers what.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscglsam-act",
      name: "The 73rd Amendment",
      intuition: "The 73rd Amendment made panchayats constitutional; the 74th did the same for towns.",
      definition:
        "- **73rd Amendment (1992, in force 1993)**: added **Part IX** (The Panchayats, Articles 243 to 243O) and the **Eleventh Schedule** (29 subjects). It gave the **Gram Sabha** (ग्रामसभा) constitutional status.\n" +
        "- **74th Amendment**: added **Part IXA** (The Municipalities) and the Twelfth Schedule.\n" +
        "- It provides: one-third of seats for **women** at every level, a **State Finance Commission**, elections within **six months** of a dissolution, and a minimum age of **21** to contest.\n" +
        "- It does **not** bar people with more than two children; that rule comes from **state** laws.\n" +
        "- New Gram Panchayat work under it includes land reforms, small and cottage industries, and technical and vocational education, not arranging entertainment.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not proposed by the 73rd Amendment", "Disqualification for more than two children"], pyqExampleId: "eb6613a4-2f00-4e85-b764-e51c0ac66590" },
          { cells: ["Minimum age to contest Panchayati Raj elections", "21 years"], pyqExampleId: "433f1b62-0ed3-4136-8611-1d923b47c795" },
          { cells: ["Amendment that gave the Gram Sabha constitutional status", "73rd"], pyqExampleId: "2f660f5a-ced5-4ad2-b44d-1575388fff29" },
          { cells: ["73rd added Part IX; 74th added Part IXA", "Both correct"], pyqExampleId: "eada29ac-e70d-47cf-b640-2864e87ef623" },
          { cells: ["Incorrect new responsibility of Gram Panchayats under the 73rd", "Arranging entertainment"], pyqExampleId: "bc336842-7874-43c9-a424-22f7efd42af4" },
        ],
      },
      pyqExampleId: "2f660f5a-ced5-4ad2-b44d-1575388fff29",
      selfCheckExample: {
        prompt: "How many subjects does the Eleventh Schedule list for panchayats?",
        steps: ["The Twelfth Schedule for municipalities has 18.", "The Eleventh has more."],
        answer: "29.",
      },
      practiceSet: [{ prompt: "Which Part of the Constitution covers the Panchayats?", answer: "Part IX" }],
      traps: [
        {
          title: "Two-child rule is not in the Constitution",
          body: "Maharashtra and some other states bar members with more than two children by **their own law**. The 73rd Amendment says nothing about it.",
        },
        {
          title: "21, not 18",
          body: "A voter must be 18, but a candidate must be **21**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscglsam-articles",
      name: "Part IX articles",
      intuition: "Part IX runs in letters after 243; learn them as a list of one word each.",
      definition:
        "- **243**: definitions (Gram Sabha, intermediate level, Zilla Panchayat).\n" +
        "- **243A**: Gram Sabha. **243B**: constitution of panchayats. **243C**: composition.\n" +
        "- **243D**: **reservation of seats**, for SCs, STs and women.\n" +
        "- **243E**: duration, **five years from the date fixed for the first meeting**.\n" +
        "- **243F**: disqualification. **243G**: powers, authority and responsibilities. **243H**: taxes and funds. **243I**: State Finance Commission. **243K**: **elections**, by the State Election Commission.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Gram Sabha, village panchayat, five-year term, reservation", "243A, 243B, 243E, 243D"], pyqExampleId: "24231214-429f-4f67-960c-22ed5528c7bc" },
          { cells: ["243A, 243D, 243B, 243K", "Gram Sabha, reservation, constitution, elections"], pyqExampleId: "d6467d5f-1c10-4911-a974-2efbe63d164c" },
          { cells: ["A Gram Panchayat runs for five years from", "The date of its first meeting after the election"], pyqExampleId: "87a29205-b171-4ad3-afcf-fffd0d320855" },
          { cells: ["Same question, 2025", "The date fixed for its first meeting"], pyqExampleId: "8fe203d2-bd32-45f3-9710-1301b733c79c" },
          { cells: ["Article defining Gram Sabha, Zilla Panchayat and intermediate level", "Article 243"], pyqExampleId: "b860e5bb-334a-4d1c-81fd-aaf789de9890" },
          { cells: ["Article reserving seats for women in panchayats", "243D"], pyqExampleId: "f016a9cf-1f6a-480f-96f1-719b8249cc8c" },
          { cells: ["Article 243G is about", "Powers, authority and responsibilities"], pyqExampleId: "00e7e8e3-50f5-49af-8012-a1fded9555b2" },
          { cells: ["Gram Sabha, reservation, elections, disqualification", "243A, 243D, 243K, 243F"], pyqExampleId: "c4e8307e-10c2-4f9c-bb0e-0798cdade40b" },
        ],
      },
      pyqExampleId: "c4e8307e-10c2-4f9c-bb0e-0798cdade40b",
      selfCheckExample: {
        prompt: "Which article sets up the State Finance Commission for panchayats?",
        steps: ["Taxes and funds are 243H.", "The commission that reviews them comes next."],
        answer: "Article 243I.",
      },
      practiceSet: [{ prompt: "Which article covers elections to the panchayats?", answer: "Article 243K" }],
      traps: [
        {
          title: "First meeting, not results",
          body: "The five years run from the **date fixed for the first meeting**, not from the election or its results.",
        },
        {
          title: "243B and 243D",
          body: "B is **constitution** of panchayats, D is **reservation**. Matching questions swap them.",
        },
      ],
    },
  ],
};
