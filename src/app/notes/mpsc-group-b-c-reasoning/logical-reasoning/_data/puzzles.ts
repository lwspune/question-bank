import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_PUZZLES_NOTE: SubtopicNote = {
  subtopicName: "Arrangement Puzzles and Truth-Tellers",
  title: "Arrangement Puzzles and Truth-Tellers",
  oneLineDefinition:
    "Solve puzzles that match people to days, jobs or subjects with a table of ticks and crosses, and settle truth-teller and liar puzzles by testing each case.",
  whyItMatters:
    "Twenty-one questions in the bank: 16 match people to days, jobs, subjects or groups, and five are truth-teller and liar puzzles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrpu-grid",
      name: "Matching puzzles: a table of ticks and crosses",
      intuition:
        "Put the people down the side and the choices along the top. Every 'not' is a cross; when a row has one empty box left, it is a tick.",
      definition:
        "1. Draw a table: people in rows, the choices (day, job, subject) in columns.\n" +
        "2. Mark every direct clue: a tick for 'is', a cross for 'is not'.\n" +
        "3. A tick in a box puts crosses in the rest of its row and its column.\n" +
        "4. Use clues that link two people ('the day after', 'the same subject as') once some boxes are filled.\n" +
        "5. When two cases remain, follow both until one breaks a clue.",
      authoredExample: {
        prompt: "Asha, Bina and Chetan each like one fruit: apple, banana or mango. Asha likes neither apple nor mango. Chetan does not like apple. Who likes apple?",
        steps: ["Asha's row has crosses for apple and mango, so Asha likes banana.", "Chetan cannot have apple or banana, so Chetan likes mango.", "Apple is left for Bina."],
        answer: "Bina",
      },
      selfCheckExample: {
        prompt: "Four meetings P, Q, R and S are held from Monday to Thursday, one a day. Q is the day after P. S is on Thursday. R is not on Monday. On which day is R?",
        steps: [
          "With S on Thursday, P, Q and R take Monday to Wednesday.",
          "If P were on Tuesday, Q would be Wednesday and R Monday, which a clue forbids.",
          "So P is Monday, Q Tuesday and R Wednesday.",
        ],
        answer: "Wednesday",
      },
      practiceSet: [
        { prompt: "X, Y and Z play cricket, hockey and tennis, one sport each. X plays neither tennis nor hockey. Y does not play tennis. What does Z play?", answer: "Tennis", method: "X plays cricket, Y plays hockey, and tennis is left." },
      ],
      pyqExampleId: "0700b2c2-0487-4e4a-8036-186b7e76e621",
      traps: [
        {
          title: "Holding the clues in your head",
          body: "Puzzles of five or six people break memory. Draw the table first; the crosses do the thinking.",
        },
        {
          title: "Stopping at the first case",
          body: "When a clue allows two cases, the first one you try may look fine for a while. Check it against every clue before answering.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrpu-truth",
      name: "Truth-tellers and liars: test each case",
      intuition: "Assume one person is the liar, see whether every statement fits, and move on if it does not. Only one case survives.",
      definition:
        "1. List the possible cases (each person as the liar, or each day of the week).\n" +
        "2. For each case, mark each statement true or false and check it against the speaker's type.\n" +
        "3. A case with even one mismatch is out. The one case left is the answer.\n" +
        "- Two people who accuse each other cannot both be truthful.\n" +
        "- A liar's statement is false as a whole: 'we both tell the truth' from a liar means at least one of them lies.",
      authoredExample: {
        prompt: "Of A and B, one always tells the truth and the other always lies. A says, 'B is the liar.' B says, 'We both tell the truth.' Who is the liar?",
        steps: [
          "B's statement cannot be true, because one of the two always lies.",
          "So B is lying and is the liar.",
          "Then A's statement, 'B is the liar', is true, which fits A being truthful.",
        ],
        answer: "B",
      },
      selfCheckExample: {
        prompt: "A boy lies on Monday, Tuesday and Wednesday and tells the truth on other days. Today he says, 'I lied yesterday.' Which day can today be?",
        steps: [
          "On a truthful day the statement must be true: yesterday was a lying day, so today is Thursday.",
          "On a lying day it must be false: yesterday was a truthful day, so today is Monday.",
          "Tuesday and Wednesday fail, since yesterday was a lying day and the statement would be true.",
        ],
        answer: "Monday or Thursday",
      },
      practiceSet: [
        { prompt: "Exactly one of Ram, Shyam and Mohan broke a vase, and only the one who broke it lies. Ram says, 'Shyam did it.' Shyam says, 'I did not do it.' Mohan says, 'Ram did not do it.' Who broke the vase?", answer: "Shyam", method: "If Shyam broke it, Shyam lies and Ram and Mohan both tell the truth. Every other case breaks a statement." },
      ],
      pyqExampleId: "becceb3a-aa42-4992-a7d6-373701cd0bdb",
      traps: [
        {
          title: "Testing only the case you suspect",
          body: "A case can look right and still fail one statement. Check every case; the answer is the only one with no mismatch.",
        },
        {
          title: "Taking a liar's words as the opposite fact",
          body: "If a liar says 'A and B are both guilty', it only means they are not both guilty. One of them may still be.",
        },
      ],
    },
  ],
};
