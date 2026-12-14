import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AA_RANKING_NOTE: SubtopicNote = {
  subtopicName: "Ranking, Truth-Tellers and Data Sufficiency",
  title: "Ranking, Truth-Tellers and Data Sufficiency",
  oneLineDefinition:
    "Write comparisons as a chain of signs, test each possible answer against the stated number of liars, and judge whether the facts give exactly one answer without solving more than needed.",
  whyItMatters:
    "Thirteen questions in the bank: six put people in order by marks, height or size, three test who is lying, and four ask whether the facts given are enough.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsaara-rank",
      name: "Ordering by marks, height and size",
      intuition:
        "Each comparison is one sign: more than, less than, the same. Joined into a chain, they give the whole order (क्रम) at a glance.",
      definition:
        "1. Turn each sentence into a sign: 'A scored more than B' is A > B.\n" +
        "2. Join the signs into one chain: A > B and B > C give A > B > C.\n" +
        "3. **'Not taller than'** means shorter or the same height (≤); on its own it does not fix the order.\n" +
        "4. Two chains with no member in common cannot be compared unless another fact links them.\n" +
        "- 'Ranked higher' means nearer first place.",
      authoredExample: {
        prompt: "Asha is taller than Bina but shorter than Chitra. Dipa is shorter than Bina. Who is the shortest?",
        steps: [
          "Chitra > Asha > Bina.",
          "Bina > Dipa, so the chain ends Bina > Dipa.",
        ],
        answer: "Dipa",
      },
      selfCheckExample: {
        prompt: "X scored more than Y, Z scored less than Y, and W scored more than X. Who came second?",
        steps: ["W > X > Y > Z."],
        answer: "X",
      },
      practiceSet: [
        { prompt: "P is not shorter than Q, and Q is taller than R. Can R be taller than P?", answer: "No", method: "P ≥ Q > R." },
      ],
      pyqExampleId: "8cc93a15-f089-4684-8851-482dfb447965",
      traps: [
        {
          title: "'Not taller' read as 'shorter'",
          body: "'Not taller than' allows the same height. Write it as ≤ and check whether a strict order really follows.",
        },
        {
          title: "Joining chains that never meet",
          body: "If one chain is about P, Q, R and another about S, T, U, nothing compares them unless a clue links a member of each.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsaara-truth",
      name: "Truth-tellers and liars",
      intuition:
        "Do not try to judge who sounds honest. Suppose each possible answer in turn and count how many statements come out true; only one supposition matches the question.",
      definition:
        "1. List the possible answers (who did it, who won).\n" +
        "2. For each, mark every statement true or false.\n" +
        "3. Keep the case that gives exactly the number of truth-tellers or liars the question states.\n" +
        "4. **'Either A or B'** is true if at least one is; **'neither A nor B'** is true only if both are false.",
      authoredExample: {
        prompt: "One of three boys broke a window. Amit: 'Raj did it.' Raj: 'I did not.' Sunil: 'Amit did not do it.' Only one of them tells the truth. Who broke it?",
        steps: [
          "If Amit did it: Amit false, Raj true, Sunil false. One true.",
          "If Raj did it: Amit true, Raj false, Sunil true. Two true.",
          "If Sunil did it: Amit false, Raj true, Sunil true. Two true.",
        ],
        answer: "Amit",
      },
      selfCheckExample: {
        prompt: "A says 'B is lying'. B says 'C is lying'. C says 'A and B are both lying'. Who tells the truth?",
        steps: [
          "If A is truthful, B lies, so C tells the truth; but C then says A lies. Impossible.",
          "If B is truthful, C lies and A lies. Everything fits.",
        ],
        answer: "Only B",
      },
      practiceSet: [
        { prompt: "A key is in box A or box B. Only one is true: (1) It is in A. (2) It is not in A. (3) It is in B. Where is the key?", answer: "Box A", method: "In B, statements 2 and 3 are both true." },
      ],
      pyqExampleId: "d35118ea-3123-44c7-8a39-4de51d311964",
      traps: [
        {
          title: "Testing one case only",
          body: "A case can fit and another can fit too. Test every possible answer; if two fit, re-read the condition on liars.",
        },
        {
          title: "Misreading 'either' and 'neither'",
          body: "'Either Setu or Lalu won' is true when one of them won. 'Neither won' is its exact opposite.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsaara-suff",
      name: "Data sufficiency",
      intuition:
        "You are asked whether the facts are enough, not for the answer itself. Stop as soon as you know a single answer is fixed, or that it is not.",
      definition:
        "1. Decide what the question needs: one number, or a firm yes or no.\n" +
        "2. Test statement I alone, then II alone, then both together.\n" +
        "3. **Sufficient** means exactly one answer; a range or two possible answers is not enough.\n" +
        "4. Use only the facts given, never outside knowledge.\n" +
        "- Count unknowns against equations: each unknown needs its own independent fact.",
      authoredExample: {
        prompt: "What is x? I. 2x + y = 10. II. y = 4.",
        steps: [
          "I alone has two unknowns: not enough.",
          "II alone says nothing about x.",
          "Together: 2x + 4 = 10 gives one value.",
        ],
        answer: "Both statements together are needed",
      },
      selfCheckExample: {
        prompt: "Is N even? I. N is a multiple of 4. II. N is a multiple of 3.",
        steps: ["Every multiple of 4 is even, so I gives a firm yes.", "II allows 3 or 6."],
        answer: "I alone is enough",
      },
      practiceSet: [
        { prompt: "How old is Ravi? I. Ravi is 5 years older than Sita. II. Sita is 20.", answer: "Both together", method: "Neither alone gives a number." },
      ],
      pyqExampleId: "275d2191-bdc6-4323-9969-4edfe8343a76",
      traps: [
        {
          title: "Solving to the end",
          body: "Once you can see that one value is forced, stop. Working out the number wastes time and changes nothing.",
        },
        {
          title: "Counting a repeated fact twice",
          body: "Two statements that say the same thing in different words still give one fact. Check that together they remove every unknown.",
        },
      ],
    },
  ],
};
