import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_PC_SELECT_NOTE: SubtopicNote = {
  subtopicName: "Selections, Pairs and Groups",
  title: "Selections, Pairs and Groups",
  oneLineDefinition:
    "Choosing committees with conditions, counting pairs, and dividing into equal groups.",
  whyItMatters:
    "12 questions, 7 from 2026. Order does not matter here, so use combinations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kempc-choose",
      name: "Selections with a condition",
      intuition:
        "People who are always in need no choice. \"At least\" is a sum of cases, or the total minus the cases you do not want.",
      definition:
        "- Always included: take them out and choose the rest. Never included: remove them from the list.\n" +
        "- At least one: total \\(-\\) none.\n" +
        "- At least three of one kind: add the cases 3, 4, 5, and so on.\n" +
        "- \"And\" multiplies, \"or\" adds.",
      formula: {
        label: "At least one",
        latex: "\\text{at least one}=\\text{total}-\\text{none}",
      },
      authoredExample: {
        prompt: "Choose 5 from 6 boys and 5 girls with at least 3 girls. How many ways?",
        steps: [
          "3 girls: \\(10\\cdot15=150\\). 4 girls: \\(5\\cdot6=30\\). 5 girls: 1.",
        ],
        answer: "181",
      },
      selfCheckExample: {
        prompt: "A team of 7 is chosen from 12 players. Two are always in and one is never in. How many ways?",
        steps: [
          "Choose 5 from 9.",
        ],
        answer: "126",
      },
      practiceSet: [
        { prompt: "2 men from 5 and 1 woman from 4?", answer: "40" },
        { prompt: "3 from 8 with one person always in?", answer: "21" },
        { prompt: "5 coins: ways to get exactly 2 heads?", answer: "10" },
        { prompt: "3 from 4 red and 3 blue, at least one red?", answer: "34" },
      ],
      pyqExampleId: "8d231515-15ac-42c6-baa7-0653b578f113",
      traps: [
        {
          title: "Do not choose one first",
          body: "\"At least one white\" is not \\(3\\cdot{}^{11}C_2\\). That counts a set with two white balls twice. Use \\(220-84=136\\).",
        },
        {
          title: "All allowed cases",
          body: "Twice as many women as men with at least two men allows 2 and 4, and also 3 and 6. The second case adds 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempc-pairs",
      name: "Handshakes, games and diagonals",
      intuition:
        "A handshake is a choice of two people. The diagonals of a polygon are the choices of two corners, without the sides.",
      definition:
        "- \\(n\\) people: \\(^nC_2=\\dfrac{n(n-1)}{2}\\) handshakes or games.\n" +
        "- Two groups of \\(m\\) and \\(k\\): \\(mk\\) games between them.\n" +
        "- Diagonals: \\(\\dfrac{n(n-3)}{2}\\).\n" +
        "- The equation is a quadratic. Keep the positive whole number.",
      formula: {
        label: "Diagonals",
        latex: "\\dfrac{n(n-3)}{2}",
      },
      authoredExample: {
        prompt: "A polygon has 54 diagonals. How many sides has it?",
        steps: [
          "\\(n(n-3)=108=12\\cdot9\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "In a league every team plays every other team twice. There are 56 matches. How many teams are there?",
        steps: [
          "\\(2\\cdot\\dfrac{n(n-1)}{2}=56=8\\cdot7\\).",
        ],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Handshakes among 9 people?", answer: "36" },
        { prompt: "Diagonals of a hexagon?", answer: "9" },
        { prompt: "\\(^nC_2=45\\). \\(n\\)?", answer: "10" },
        { prompt: "6 men and 3 women: games between a man and a woman?", answer: "18" },
      ],
      pyqExampleId: "3e65d9a3-fd81-4690-99a5-588b72c5b90a",
      traps: [
        {
          title: "Test the factors",
          body: "For \\(n(n-3)=340\\) look for two numbers that differ by 3: 20 and 17. This is quicker than the quadratic formula.",
        },
        {
          title: "Who is present?",
          body: "The late person meets \\(n-5\\) people, not \\(n\\). Write this count before you form the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempc-groups",
      name: "Equal groups and equal objects",
      intuition:
        "If groups of the same size have no names, exchanging two whole groups changes nothing. So one more factorial goes into the denominator.",
      definition:
        "- \\(mk\\) different objects into \\(m\\) groups of \\(k\\) without names: \\(\\dfrac{(mk)!}{(k!)^m\\,m!}\\).\n" +
        "- With names (or given to \\(m\\) people): \\(\\dfrac{(mk)!}{(k!)^m}\\).\n" +
        "- \\(x_1+\\dots+x_m=s\\) with each \\(x_i\\ge0\\): \\(^{s+m-1}C_{m-1}\\) solutions.\n" +
        "- Dice show at least 1, so subtract 1 from each first.",
      formula: {
        label: "Groups without names",
        latex: "\\dfrac{(mk)!}{(k!)^m\\,m!}",
      },
      authoredExample: {
        prompt: "In how many ways can 12 students be divided into 3 groups of 4?",
        steps: [
          "\\(\\dfrac{12!}{(4!)^3\\,3!}=\\dfrac{34650}{6}\\).",
        ],
        answer: "5775",
      },
      selfCheckExample: {
        prompt: "Three dice are rolled. In how many ways is the sum 5?",
        steps: [
          "Subtract 1 from each: \\(a+b+c=2\\).",
          "\\(^4C_2\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "4 students into 2 pairs?", answer: "3" },
        { prompt: "4 students into rooms A and B, two each?", answer: "6" },
        { prompt: "\\(x+y+z=4\\), each \\(\\ge0\\): solutions?", answer: "15" },
        { prompt: "Two dice, sum 4: ways?", answer: "3" },
      ],
      pyqExampleId: "070380fa-71c1-4bd2-aaf1-a9e9efbb5841",
      traps: [
        {
          title: "Named or not",
          body: "5 groups of 5 without names need the extra \\(5!\\), so the power becomes \\((5!)^6\\). The answer with \\((5!)^5\\) is for named groups, and KEAM printed it.",
        },
        {
          title: "Dice are different",
          body: "Order counts for four dice. 3, 1, 1, 1 gives 4 results and 2, 2, 1, 1 gives 6.",
        },
      ],
    },
  ],
};
