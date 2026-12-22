import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PR_COLLECTION_NOTE: SubtopicNote = {
  subtopicName: "Probability from a Collection of Objects",
  title: "Balls in a Bag and Defective Items",
  oneLineDefinition:
    "When one object is taken at random from a collection, the chance of a colour or kind is how many objects are of that kind divided by how many objects there are in all.",
  whyItMatters:
    "4 questions, all 2-mark answers. A bag of 3 red and 5 black balls was set in 2023 and again in 2025 (the 2025 paper also asks for not red), a box of red, white and green marbles came in 2023, and a lot of bulbs with some defective ones in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpr-bag-colours",
      name: "Balls and marbles of different colours",
      intuition:
        "At random means every single ball has the same chance of coming out. So first add up all the balls, then each colour's share of that total is its probability.",
      definition:
        "- **Total** = the sum of the counts of every colour.\n" +
        "- \\(P(\\text{a colour}) = \\dfrac{\\text{balls of that colour}}{\\text{total balls}}\\).\n" +
        "- **Not a colour:** count all the other balls, or use \\(1 - P(\\text{that colour})\\). Both give the same answer.\n" +
        "- The probabilities of all the colours add up to 1: use this to check your work.",
      formula: {
        label: "One object from a collection",
        latex: "P(\\text{kind}) = \\frac{\\text{number of that kind}}{\\text{total number}}",
      },
      authoredExample: {
        prompt:
          "A jar has 6 blue, 4 yellow and 2 pink beads. One bead is taken out at random. Find the probability that it is (i) yellow, (ii) not blue.",
        steps: [
          "Total beads \\(= 6 + 4 + 2 = 12\\).",
          "(i) \\(P(\\text{yellow}) = \\dfrac{4}{12} = \\dfrac{1}{3}\\).",
          "(ii) Not blue: \\(4 + 2 = 6\\) beads, so \\(P = \\dfrac{6}{12} = \\dfrac{1}{2}\\).",
          "Check: \\(1 - \\dfrac{6}{12} = \\dfrac{1}{2}\\).",
        ],
        answer: "(i) \\(\\dfrac{1}{3}\\), (ii) \\(\\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "A bag has 7 white and 2 black balls. One ball is drawn at random. Find the probability that it is black.",
        steps: ["Total \\(= 7 + 2 = 9\\); black balls \\(= 2\\)."],
        answer: "\\(\\dfrac{2}{9}\\)",
      },
      practiceSet: [
        {
          prompt:
            "A box has 3 green and 9 orange marbles. One marble is taken out at random. Find the probability that it is not orange.",
          answer: "\\(\\dfrac{3}{12} = \\dfrac{1}{4}\\)",
        },
        {
          prompt:
            "A bag has 5 red, 5 blue and 10 white balls. One ball is drawn at random. Find the probability that it is red or blue.",
          answer: "\\(\\dfrac{10}{20} = \\dfrac{1}{2}\\)",
        },
      ],
      pyqExampleId: "9508afcb-0af5-4c66-a7b3-176510c9126c",
      traps: [
        {
          title: "Dividing by the other colour instead of the total",
          body: "In a bag of 6 blue and 4 yellow balls, \\(P(\\text{blue}) = \\dfrac{6}{10}\\), not \\(\\dfrac{6}{4}\\). The bottom is always every ball in the bag.",
        },
        {
          title: "Leaving a colour out of the total",
          body: "With three colours, add all three before you divide. Missing one makes every answer too large, and the colours no longer add up to 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpr-defective",
      name: "Good and defective items in a lot",
      intuition:
        "A lot of bulbs, pens or shirts is a bag with two kinds in it: good and defective. The same rule works, and the two chances add up to 1.",
      definition:
        "- A lot of \\(N\\) items has \\(d\\) defective ones, so \\(N - d\\) are good.\n" +
        "- \\(P(\\text{defective}) = \\dfrac{d}{N}\\) and \\(P(\\text{good}) = \\dfrac{N - d}{N}\\).\n" +
        "- Good and defective are complementary: \\(P(\\text{good}) = 1 - P(\\text{defective})\\).",
      formula: {
        label: "Defective items",
        latex: "P(\\text{defective}) = \\frac{d}{N}",
        symbols: [
          { symbol: "\\(d\\)", meaning: "number of defective items" },
          { symbol: "\\(N\\)", meaning: "total number of items in the lot" },
        ],
      },
      authoredExample: {
        prompt:
          "A box of 50 pens has 6 pens that do not write. One pen is picked at random. Find the probability that (i) it does not write, (ii) it writes.",
        steps: [
          "(i) \\(P = \\dfrac{6}{50} = \\dfrac{3}{25}\\).",
          "(ii) Pens that write: \\(50 - 6 = 44\\), so \\(P = \\dfrac{44}{50} = \\dfrac{22}{25}\\).",
          "Check: \\(\\dfrac{3}{25} + \\dfrac{22}{25} = 1\\).",
        ],
        answer: "(i) \\(\\dfrac{3}{25}\\), (ii) \\(\\dfrac{22}{25}\\)",
      },
      selfCheckExample: {
        prompt: "In a tray of 120 eggs, 9 are rotten. One egg is picked at random. Find the probability that it is good.",
        steps: ["Good eggs: \\(120 - 9 = 111\\).", "\\(P = \\dfrac{111}{120}\\)."],
        answer: "\\(\\dfrac{37}{40}\\)",
      },
      practiceSet: [
        {
          prompt:
            "A carton of 80 shirts has 72 good shirts and the rest defective. One shirt is drawn at random. Find the probability that it is defective.",
          answer: "\\(\\dfrac{8}{80} = \\dfrac{1}{10}\\)",
        },
      ],
      pyqExampleId: "fd6c215f-2da7-4fda-9fd2-88859d405755",
      traps: [
        {
          title: "Dividing by the good items",
          body: "If 6 of 50 pens are faulty, \\(P(\\text{faulty}) = \\dfrac{6}{50}\\), not \\(\\dfrac{6}{44}\\). The bottom is the whole lot.",
        },
      ],
    },
  ],
};
