import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_MB_MONEY_NOTE: SubtopicNote = {
  subtopicName: "Banks, Note Issue, Taxes and the Budget",
  title: "Banks, Note Issue, Taxes and the Budget",
  oneLineDefinition:
    "The order in which India's development banks were set up, Jan Dhan, the RBI's gold reserve for note issue, the co-operative year, and the budget (अर्थसंकल्प) terms guillotine and gender budget.",
  whyItMatters:
    "Seven questions in the bank: four on banks, money and co-operatives, three on the budget and income tax.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmbmo-banks",
      name: "Banks, money and co-operatives",
      intuition: "Development banks came one after another to fund industry; the RBI backs its notes with a fixed minimum of gold.",
      definition:
        "- Development finance institutions in order: **IFCI 1948**, **ICICI 1955**, **IDBI 1964**, **IIBI 1997** (set up in 1985 as the Industrial Reconstruction Bank and renamed in 1997).\n" +
        "- **Pradhan Mantri Jan Dhan Yojana**: the **2014** scheme for financial inclusion.\n" +
        "- RBI's **Issue Department** must hold a minimum reserve of **₹200 crore**, of which at least **₹115 crore** is gold coin and bullion.\n" +
        "- A **co-operative society's** (सहकारी संस्था) financial year runs **1 April to 31 March**, the same as the government's.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Order of setting up: IDBI, IIBI, ICICI, IFCI", "IFCI, ICICI, IDBI, IIBI"], pyqExampleId: "8a7749f1-24c2-4ac7-9ff1-47bbfa1776e2" },
          { cells: ["Scheme for financial inclusion, 2014", "PM Jan Dhan Yojana"], pyqExampleId: "6bef121f-1a7b-482b-93b2-418de1cca496" },
          { cells: ["Minimum gold stock of RBI's note issuing department", "₹115 crore"], pyqExampleId: "8d257fd2-29aa-4f8a-b6f2-dd858f17b471" },
          { cells: ["Financial year of a co-operative organisation", "1 April to 31 March"], pyqExampleId: "bbac0a5b-356c-4e48-b78e-02350080be50" },
        ],
      },
      pyqExampleId: "8a7749f1-24c2-4ac7-9ff1-47bbfa1776e2",
      selfCheckExample: {
        prompt: "Which is older, ICICI or IDBI?",
        steps: ["ICICI was set up in 1955.", "IDBI came in 1964."],
        answer: "ICICI.",
      },
      practiceSet: [{ prompt: "Of the RBI's ₹200 crore minimum reserve, how much must be gold?", answer: "At least ₹115 crore" }],
      traps: [
        {
          title: "₹200 crore is the whole reserve",
          body: "**₹200 crore** is the total minimum reserve; the **gold** part of it is **₹115 crore**.",
        },
        {
          title: "IFCI first in every option",
          body: "All four options start with IFCI, so the question turns on **ICICI (1955) before IDBI (1964)**, with IIBI last.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmbmo-budget",
      name: "Budget and income tax",
      intuition: "When time runs out, Parliament votes the remaining grants together; a gender budget marks what the budget spends on women.",
      definition:
        "- **Guillotine** (गिलोटिन): at the end of the time for demands for grants, all the **remaining demands are put to vote at once, without discussion**.\n" +
        "- **Gender budget**: separate provisions for **women within the general budget**, not a separate budget for women.\n" +
        "- **Income tax** follows the principle of **ability to pay**. Very high rates in the past pushed people to **evade** it and so fed **black money**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Meaning of 'guillotine' in the budget process", "Remaining demands voted without discussion"], pyqExampleId: "bac61163-438d-47e1-aa1b-d2e52fd4f07b" },
          { cells: ["Meaning of gender budget", "Separate provisions for women in the general budget"], pyqExampleId: "75c3a39e-5102-4c90-8278-c5dc41920ab1" },
          { cells: ["Income tax on ability to pay; high rates led to evasion", "Both correct"], pyqExampleId: "f30fc8df-9c08-4386-b869-ddcacbcb2a88" },
        ],
      },
      pyqExampleId: "bac61163-438d-47e1-aa1b-d2e52fd4f07b",
      selfCheckExample: {
        prompt: "Is a gender budget a separate budget for women?",
        steps: ["There is one general budget.", "The gender budget shows the provisions inside it meant for women."],
        answer: "No. It is the provisions for women within the general budget.",
      },
      practiceSet: [{ prompt: "On what principle is income tax based?", answer: "Ability to pay" }],
      traps: [
        {
          title: "Separate budget is wrong",
          body: "'Separate budget for women' sounds right but is the decoy; the answer is provisions **inside the general budget**.",
        },
        {
          title: "Guillotine is not rejection",
          body: "The guillotine **passes** the remaining grants by vote; it does not reject the budget or raise taxes.",
        },
      ],
    },
  ],
};
