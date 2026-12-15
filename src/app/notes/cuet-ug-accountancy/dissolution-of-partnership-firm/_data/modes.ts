import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_DS_MODES_NOTE: SubtopicNote = {
  subtopicName: "How a Firm Is Dissolved",
  title: "How a Firm Is Dissolved",
  oneLineDefinition:
    "Dissolution of the partnership versus dissolution of the firm, and the five ways a firm comes to an end under the Indian Partnership Act, 1932.",
  whyItMatters:
    "This page has 5 questions, from 2024 to 2026, 4 of them EASY. Each names a mode of dissolution: from a case, a section number or a match list, and one asks the grounds on which the Court can dissolve a firm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetads-modes",
      name: "Modes of dissolution",
      intuition:
        "A partnership changes whenever a partner joins or leaves, but the firm can carry on. The firm itself ends only when the partnership between all the partners ends, and the Act lists how that can happen: by their choice, by law, by an event, by notice, or by the Court.",
      definition:
        "- **Dissolution of partnership:** the relation among the partners changes (a partner retires, dies or is admitted) but the firm continues.\n" +
        "- **Dissolution of the firm** (Section 39): the partnership between **all** the partners of the firm ends, and the business is closed.\n" +
        "- **By agreement** (Section 40): with the consent of all the partners, or as their contract says.\n" +
        "- **Compulsory dissolution** (Section 41): when all the partners, or all but one, become insolvent; or when the business becomes **illegal**.\n" +
        "- **On certain contingencies** (Section 42): expiry of the fixed term, death of a partner, or insolvency of a partner.\n" +
        "- **By notice** (Section 43): in a **partnership at will**, any partner can dissolve the firm by notice in writing to the others.\n" +
        "- **By the Court** (Section 44): on a suit by a partner, on the grounds in the next card.",
      table: {
        columns: ["Mode", "Section", "Example"],
        rows: [
          { cells: ["By agreement", "40", "All partners decide to close"] },
          { cells: ["Compulsory", "41", "The business becomes illegal"] },
          { cells: ["Certain contingencies", "42", "Death of a partner"] },
          { cells: ["By notice", "43", "Partnership at will"] },
          { cells: ["By the Court", "44", "A partner becomes of unsound mind"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm's only business is banned by a new law. How is the firm dissolved?",
        steps: ["The business has become illegal."],
        answer: "Compulsory dissolution",
      },
      practiceSet: [
        { prompt: "A partner retires and the others carry on. Is the firm dissolved?", answer: "No: only the partnership is reconstituted" },
        { prompt: "Which section defines dissolution of a firm?", answer: "Section 39" },
        { prompt: "In which kind of partnership can one partner dissolve the firm by written notice?", answer: "A partnership at will" },
      ],
      pyqExampleId: "649fc930-7ffb-407d-961d-109502cd41e7",
      traps: [
        {
          title: "Partnership versus firm",
          body: "A retirement or admission dissolves the partnership, not the firm. Only when all the partners part ways is the firm dissolved.",
        },
        {
          title: "Agreement means all partners",
          body: "Dissolution by agreement needs the consent of every partner, or the terms of their contract. A majority alone cannot dissolve the firm by agreement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetads-court",
      name: "Dissolution by the Court",
      intuition:
        "Sometimes a firm should end but the partners will not agree. A partner can then ask the Court, which may dissolve the firm if a partner cannot or will not play his part, or if carrying on makes no sense.",
      definition:
        "Under Section 44 the Court may dissolve a firm when:\n" +
        "- a partner becomes of **unsound mind**;\n" +
        "- a partner becomes **permanently incapable** of performing his duties;\n" +
        "- a partner is guilty of **misconduct** likely to harm the business;\n" +
        "- a partner **persistently breaches** the partnership agreement;\n" +
        "- a partner **transfers the whole of his interest** in the firm to a third party;\n" +
        "- the business **cannot be carried on except at a loss**;\n" +
        "- the Court finds it **just and equitable** for any other reason.",
      table: {
        columns: ["Ground", "Whose fault"],
        rows: [
          { cells: ["Unsound mind or permanent incapacity", "No one's"] },
          { cells: ["Misconduct or persistent breach", "The partner's"] },
          { cells: ["Transfer of whole interest", "The partner's"] },
          { cells: ["Business only at a loss", "No one's"] },
          { cells: ["Just and equitable", "Any other reason"] },
        ],
      },
      selfCheckExample: {
        prompt: "A partner keeps drawing more than the deed allows, year after year, against the others' objection. Can the Court dissolve the firm?",
        steps: ["This is a persistent breach of the agreement."],
        answer: "Yes, under Section 44",
      },
      practiceSet: [
        { prompt: "A partner becomes of unsound mind. Which mode of dissolution applies?", answer: "Dissolution by the Court" },
        { prompt: "Can the Court dissolve a firm whose business keeps making losses?", answer: "Yes" },
        { prompt: "Who must ask the Court to dissolve the firm?", answer: "A partner, by a suit" },
      ],
      pyqExampleId: "8dc1d386-19c8-499f-b408-92caf90b67b2",
      traps: [
        {
          title: "Insolvency of one partner",
          body: "Insolvency of one partner dissolves the firm on a contingency. Insolvency of all, or all but one, is compulsory dissolution. Neither is a Court ground.",
        },
        {
          title: "Unsound mind goes to the Court",
          body: "A partner of unsound mind does not end the firm by itself. The other partners must sue, and the Court decides.",
        },
      ],
    },
  ],
};
