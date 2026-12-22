import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSE_CLUSTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Clusters",
  title: "Letter Clusters",
  oneLineDefinition:
    "Turn the letters into their places in the alphabet, read the clusters column by column, and carry each column's step on by one more cluster.",
  whyItMatters:
    "Fifty-two questions in the bank, from 27 of the 32 shifts, and all but four are EASY. Each prints four or five clusters of three or four letters and asks for the next one; one asks for a cluster in the middle. In forty-three of them every letter takes the same step, so the first column alone often leaves one option standing. The time goes on counting letters, which is why knowing the positions by heart is the real skill.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrursecl-same",
      name: "One step for every letter",
      intuition:
        "A letter cluster series is three or four letter series printed side by side. When all of them move by the same amount, finding that amount once from any column gives the whole next cluster.",
      definition:
        "- **Positions:** A1 B2 C3 D4 E5 F6 G7 H8 I9 J10 K11 L12 M13 N14 O15 P16 Q17 R18 S19 T20 U21 V22 W23 X24 Y25 Z26.\n" +
        "- **Landmarks EJOTY:** E5, J10, O15, T20, Y25. Count a step or two from the nearest landmark rather than from A.\n" +
        "- **Opposite pairs add to 27:** A and Z, B and Y, M and N. So a letter's place from the end is 27 minus its place from the start.\n" +
        "- **Column reading:** list all first letters, then all second letters, then all third letters.\n" +
        "- **Going round:** past Z take away 26 (W + 6 = 29, which is C); before A add 26 (C \\(-\\) 7 = \\(-4\\), which is V).\n" +
        "- **A step back of k is a step forward of 26 \\(-\\) k:** back 14 and forward 12 land on the same letter.\n" +
        "- **Speed move:** find the next first letter and strike out every option that starts with a different letter; check the survivors on the second column only.",
      formula: {
        label: "Going round the alphabet",
        latex:
          "n > 26 \\Rightarrow n - 26 \\qquad n < 1 \\Rightarrow n + 26 \\qquad \\text{from the end} = 27 - n",
        symbols: [{ symbol: "\\(n\\)", meaning: "the letter's place counted from A" }],
      },
      authoredExample: {
        prompt: "What comes next: DKW HOA LSE PWI ?",
        steps: [
          "First letters D4, H8, L12, P16 rise by 4, so the next is 20, T.",
          "Second letters K11, O15, S19, W23 rise by 4: \\(23 + 4 = 27\\), and \\(27 - 26 = 1\\) is A.",
          "Third letters W, A, E, I rise by 4 too, so the next is M.",
        ],
        answer: "TAM",
      },
      selfCheckExample: {
        prompt: "What comes next: VGR OZK HSD ALW ?",
        steps: [
          "Every column falls by 7: V22 to O15 to H8 to A1, so the next is \\(1 - 7 + 26 = 20\\), T.",
          "Second column G, Z, S, L gives E; third column R, K, D, W gives P.",
        ],
        answer: "TEP",
      },
      practiceSet: [
        { prompt: "What is the position of Q in the English alphabet?", answer: "17" },
        {
          prompt: "Which letter pairs with H so that their positions add to 27?",
          answer: "S",
          method: "\\(27 - 8 = 19\\), and 19 is S.",
        },
        { prompt: "What comes next: BFJ CGK DHL EIM ?", answer: "FJN", method: "Every letter moves one place forward." },
        {
          prompt: "What comes next: XMC TIY PEU LAQ ?",
          answer: "HWM",
          method: "Every letter moves 4 back; A \\(-\\) 4 goes round to W.",
        },
      ],
      pyqExampleId: "3a5c5f25-86c6-4f5e-af23-5b9c5f5a713c",
      traps: [
        {
          title: "Tapping letters on your fingers",
          body:
            "Counting 'one, two, three' from D often starts the count on D itself and lands one letter short. Add the numbers instead: D is 4, and 4 + 3 = 7 is G.",
        },
        {
          title: "Seeing two rules where there is one",
          body:
            "Steps of back 14 and forward 12 taking turns are the same step, because 26 \\(-\\) 14 = 12. Every column then simply moves forward 12 each time.",
        },
        {
          title: "Marking the first option whose first letter fits",
          body:
            "Two or three options usually share the right first letter. Check every column before you mark, since the wrong options differ in the middle or last letter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursecl-own",
      name: "Each column with its own step",
      intuition:
        "Sometimes the columns are separate series that only share a page: the first letters go up by 1 while the third letters fall by 3. The method does not change, it just has to be done once per column.",
      definition:
        "- Write the step of every column separately before writing any answer.\n" +
        "- Shapes seen in this bank: +1, +4 and \\(-\\)3 across three columns; +3, +4 and +5; and four columns of \\(-\\)5, +4, \\(-\\)3 and +2.\n" +
        "- **Blank in the middle:** take the steps from the clusters on both sides. The missing cluster must sit one step after the cluster before it and one step before the cluster after it.\n" +
        "- **Speed move:** when one column's step is known, test only that column's letter in each option. Two columns usually settle the answer.",
      authoredExample: {
        prompt: "What comes next: CXM FVN ITO LRP ?",
        steps: [
          "First letters C3, F6, I9, L12 rise by 3: next O.",
          "Second letters X24, V22, T20, R18 fall by 2: next P.",
          "Third letters M, N, O, P rise by 1: next Q.",
        ],
        answer: "OPQ",
      },
      selfCheckExample: {
        prompt: "Which cluster fills the blank: BWH, DTL, ?, HNT, JKX",
        steps: [
          "First letters B, D, ?, H, J rise by 2: F. Second letters W, T, ?, N, K fall by 3: Q.",
          "Third letters H, L, ?, T, X rise by 4: P. Check: F + 2 = H, Q \\(-\\) 3 = N, P + 4 = T.",
        ],
        answer: "FQP",
      },
      practiceSet: [
        {
          prompt: "What comes next: AZM CYP EXS GWV ?",
          answer: "IVY",
          method: "+2, \\(-\\)1 and +3 by column.",
        },
        {
          prompt: "What comes next: KPB JRF ITJ HVN ?",
          answer: "GXR",
          method: "\\(-\\)1, +2 and +4 by column.",
        },
        {
          prompt: "In the series GKP, HMS, IOV, by how many places do the second letters move each time?",
          answer: "2 forward",
          method: "K11, M13, O15.",
        },
        { prompt: "What comes next: MAZ NDX OGV PJT ?", answer: "QMR", method: "+1, +3 and \\(-\\)2 by column." },
      ],
      pyqExampleId: "36b4457b-5b53-4890-8674-3c36639ce99f",
      traps: [
        {
          title: "Using the first column's step for all columns",
          body:
            "If the first letters rise by 1 and you apply +1 everywhere, you will find an option that matches your guess, because the setters print it. Work every column from its own letters.",
        },
        {
          title: "Filling a middle blank from one side only",
          body:
            "When the blank sits between clusters, test your answer forward against the cluster after it as well. A cluster that fits only the left side is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursecl-inner",
      name: "Patterns inside a cluster",
      intuition:
        "Some clusters are built from a rule inside them: three letters in a row, letters with one gap, or gaps of +1 then +2. Then you only need to know where the next cluster starts, and the rest of it builds itself.",
      definition:
        "- **Common inner shapes:** consecutive letters (MNO), alternate letters (ACE), gaps of +1 then +2 (LMO), gaps of \\(-\\)1 then \\(-\\)2 (MLJ), and the first letter repeated at the end (LJL).\n" +
        "- **Method:** find the inner gaps from one printed cluster and check that every other cluster has the same gaps.\n" +
        "- Then find the step of the first letters alone, take the next first letter, and build the cluster with the inner gaps.\n" +
        "- If the inner gaps differ from cluster to cluster, the series has no inner rule: go back to reading columns.",
      authoredExample: {
        prompt: "What comes next: BDG KMP TVY CEH ?",
        steps: [
          "Inside each cluster the gaps are +2 then +3: B D G, K M P, T V Y, C E H.",
          "First letters B2, K11, T20, C3 rise by 9 (20 + 9 = 29, and 29 \\(-\\) 26 = 3). The next is 3 + 9 = 12, L.",
          "Build from L with +2 and +3: L, N, Q.",
        ],
        answer: "LNQ",
      },
      selfCheckExample: {
        prompt: "What comes next: QPN KJH EDB ?",
        steps: [
          "Inner gaps \\(-\\)1 then \\(-\\)2. First letters Q17, K11, E5 fall by 6: \\(5 - 6 + 26 = 25\\), Y.",
          "Y, then X, then V.",
        ],
        answer: "YXV",
      },
      practiceSet: [
        { prompt: "What comes next: FGH IJK LMN ?", answer: "OPQ" },
        {
          prompt: "What comes next: BDF HJL NPR ?",
          answer: "TVX",
          method: "First letters rise by 6; inside, every second letter.",
        },
        {
          prompt: "In the cluster RTR, how are the first and third letters related?",
          answer: "They are the same letter.",
        },
        {
          prompt: "What comes next: WVT RQO MLJ ?",
          answer: "HGE",
          method: "First letters fall by 5; inside, \\(-\\)1 then \\(-\\)2.",
        },
      ],
      pyqExampleId: "6da2f391-b2c3-43a2-b1de-06f77c5ae55f",
      traps: [
        {
          title: "Getting the shape right and the start wrong",
          body:
            "The inner rule tells you the shape of the cluster, not where it begins. Two options often share the shape and differ in the first letter, so always work out the step of the first letters.",
        },
        {
          title: "Forgetting to go round inside a cluster",
          body: "The inner gaps go round the alphabet too: Y with +1 then +2 gives Y Z B, not Y Z A.",
        },
      ],
    },
  ],
};
