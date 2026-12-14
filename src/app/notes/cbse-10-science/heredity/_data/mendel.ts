import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_HE_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Inherited Traits and Mendel's Experiments",
  title: "Mendel's Experiments: Rules of Inheritance",
  oneLineDefinition:
    "Crossing pea plants with contrasting characters, Mendel found that one trait of a pair is dominant and hides the other in F1, that the hidden recessive trait returns in a quarter of F2, and that two pairs of traits are inherited independently, giving a 9 : 3 : 3 : 1 ratio.",
  whyItMatters:
    "61 questions, fifty-seven of them from the board papers, the most of any page in this chapter. The one-pair cross and the two-pair cross were each asked every year from 2022 to 2026: write the cross up to F2, give the ratio or percentage, find the parents' gene combination from the offspring, and say what the result shows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctshe-monohybrid",
      name: "The cross with one pair of characters",
      intuition:
        "Cross a pure tall and a pure short plant and every child is tall, yet the shortness was not lost, only hidden. Let those children self-pollinate and one plant in four is short again.",
      definition:
        "- Each trait is controlled by a **pair of factors (genes)**, one from each parent. A **pure** plant has two identical copies (TT or tt).\n" +
        "- **Parents**: pure tall (TT) \\(\\times\\) pure short (tt). Gametes: T and t.\n" +
        "- **F1**: all **Tt**, all **tall**; no short and no medium-height plants. Tallness is **dominant**, shortness **recessive**.\n" +
        "- **F2** (by **self-pollinating** F1): genotypes **TT : Tt : tt = 1 : 2 : 1**; appearance **tall : short = 3 : 1** (75% tall, 25% short).\n" +
        "- So both traits were inherited by the F1 plants, but only the dominant one was expressed.\n" +
        "- Working back: offspring 50% tall and 50% short means the parents were **Tt \\(\\times\\) tt**; two tall parents with a few short children means **Tt \\(\\times\\) Tt**.",
      formula: {
        label: "One pair of characters",
        latex: "TT \\times tt \\rightarrow F_1:\\ Tt \\rightarrow F_2:\\ 1\\,TT : 2\\,Tt : 1\\,tt \\;(3\\ \\text{tall} : 1\\ \\text{short})",
      },
      authoredExample: {
        prompt: "A pure violet-flowered plant (VV) is crossed with a pure white-flowered plant (vv). Give the F1 and F2 results.",
        steps: [
          "Gametes: V from one parent, v from the other, so every F1 plant is Vv.",
          "Violet is dominant, so all F1 plants have violet flowers.",
          "Self-pollinating F1 gives VV : Vv : vv = 1 : 2 : 1.",
          "VV and Vv are violet and vv is white, so violet : white = 3 : 1.",
        ],
        answer: "F1 all violet (Vv); F2 violet : white = 3 : 1, genotypes 1 : 2 : 1",
      },
      selfCheckExample: {
        prompt: "What percentage of F2 plants are tall in a cross between pure tall and pure dwarf plants?",
        steps: [
          "F2 genotypes are TT, Tt, Tt, tt.",
          "Three of the four carry T.",
        ],
        answer: "75%",
      },
      practiceSet: [
        { prompt: "How did Mendel obtain the F2 generation?", answer: "By self-pollinating the F1 plants" },
        { prompt: "In F2 of TT × tt, what is the ratio of pure tall to pure short plants?", answer: "1 : 1 (one TT to one tt)" },
        { prompt: "A cross gives 50% tall and 50% short plants. What were the parents?", answer: "Tt and tt" },
        { prompt: "Out of 400 F2 plants of a tall × short cross, how many are expected to be short?", answer: "100" },
      ],
      pyqExampleId: "9692c2ee-e339-4b1c-b61a-303792e4465b",
      traps: [
        {
          title: "Pure tall to pure short as 3 : 1",
          body: "3 : 1 is tall to short. Pure tall (TT) to pure short (tt) is 1 : 1 (board 2023).",
        },
        {
          title: "Writing VV : vv as 3 : 1",
          body: "VV and vv are each one in four, so their ratio is 1 : 1 (board 2023).",
        },
        {
          title: "Getting F2 by cross-pollination",
          body: "Mendel self-pollinated the F1 plants (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctshe-dihybrid",
      name: "The cross with two pairs: independent inheritance",
      intuition:
        "Follow seed shape and seed colour together and you find they do not travel as a package. In F2 you get the two parental mixes and two brand-new ones, which shows each pair of traits is passed on on its own.",
      definition:
        "- **Parents**: round yellow (RRYY) \\(\\times\\) wrinkled green (rryy). Round and yellow are dominant.\n" +
        "- **F1**: all **RrYy**, **round and yellow**.\n" +
        "- **F2** (self-pollinating F1): **round yellow : round green : wrinkled yellow : wrinkled green = 9 : 3 : 3 : 1**.\n" +
        "- Round green and wrinkled yellow are **new combinations**, not seen in either parent. So the two traits are **inherited independently**.\n" +
        "- If the parents are RRyy (round green) \\(\\times\\) rrYY (wrinkled yellow), F1 is still all round yellow, and the new combinations in F2 are **round yellow and wrinkled green**.\n" +
        "- With a total, share it in 16 parts: of 1600 F2 plants, 900, 300, 300 and 100.",
      formula: {
        label: "Two pairs of characters",
        latex: "RRYY \\times rryy \\rightarrow F_1:\\ RrYy \\rightarrow F_2:\\ 9 : 3 : 3 : 1",
      },
      authoredExample: {
        prompt: "Tall plants with round seeds (TTRR) are crossed with short plants with wrinkled seeds (ttrr). Of 1600 F2 plants, how many are tall with round seeds and how many short with wrinkled seeds?",
        steps: [
          "F1 is all TtRr: tall with round seeds.",
          "F2 is tall round : tall wrinkled : short round : short wrinkled = 9 : 3 : 3 : 1, sixteen parts in all.",
          "One part is 1600 ÷ 16 = 100.",
          "Tall round = 9 × 100 = 900; short wrinkled = 1 × 100 = 100.",
        ],
        answer: "900 tall with round seeds; 100 short with wrinkled seeds",
      },
      selfCheckExample: {
        prompt: "How do Mendel's experiments show that traits are inherited independently?",
        steps: [
          "In a round yellow × wrinkled green cross, F2 also had round green and wrinkled yellow seeds.",
          "Such new combinations can appear only if shape and colour are passed on separately.",
        ],
        answer: "New combinations appear in F2 in a 9 : 3 : 3 : 1 ratio",
      },
      practiceSet: [
        { prompt: "What do the F1 seeds of RRyy × rrYY look like?", answer: "All round and yellow" },
        { prompt: "Give the F2 ratio of a cross with two pairs of characters.", answer: "9 : 3 : 3 : 1" },
        { prompt: "Name the new combinations in F2 of round yellow × wrinkled green.", answer: "Round green and wrinkled yellow" },
      ],
      pyqExampleId: "2b48e081-bdc0-452a-9139-261f1fca684e",
      traps: [
        {
          title: "New combinations against the wrong parents",
          body: "New means not in either parent. For RRyy × rrYY the new ones are round yellow and wrinkled green (board 2026).",
        },
        {
          title: "Using 1 : 2 : 1 for two traits",
          body: "1 : 2 : 1 is a genotype ratio for one pair; two pairs give 9 : 3 : 3 : 1 (board 2024).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctshe-traits",
      name: "Contrasting characters, dominant and recessive traits",
      intuition:
        "Mendel picked traits that come in two clear forms, so nothing half-way could confuse his counts. Of each pair, one form shows whenever it is present; the other shows only when the plant has nothing else.",
      definition:
        "- Mendel used **garden pea** plants with **visible contrasting characters**, and counted the plants showing each trait in every generation.\n" +
        "- A **dominant** trait is expressed even when only **one copy** of its gene is present; a **recessive** trait is expressed only when **both copies** are recessive.\n" +
        "- In F1 only the dominant trait shows; the recessive one is inherited but hidden, and reappears in F2. So a trait can be **inherited but not expressed**.\n" +
        "- Skills learnt in life (swimming, dancing) are not passed on by genes; blood group and eye colour are.",
      table: {
        columns: ["Character", "Dominant", "Recessive"],
        rows: [
          { cells: ["Plant height", "Tall", "Short (dwarf)"] },
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          { cells: ["Seed colour", "Yellow", "Green"] },
          { cells: ["Flower colour", "Violet", "White"] },
          { cells: ["Flower position", "Axial", "Terminal"] },
          { cells: ["Pod shape", "Full (inflated)", "Constricted"] },
          { cells: ["Pod colour", "Green", "Yellow"] },
          {
            cells: ["Eye colour (B black, b brown)", "BB, Bb: black", "bb: brown"],
            noteAmber: "Board 2023: bb gives brown eyes, so 'black only' for Bb, bb and BB is false.",
            pyqExampleId: "738e1983-6f34-4900-b153-0134e4baf380",
          },
          {
            cells: ["Not inherited", "Swimming, dancing skills", "Learnt, not in the genes"],
            pyqExampleId: "8b25f16c-2c71-44d9-b3dd-7737016afe68",
          },
        ],
      },
      practiceSet: [
        { prompt: "Give one difference between a dominant and a recessive trait.", answer: "A dominant trait shows with one copy of its gene; a recessive trait shows only with two copies" },
        { prompt: "Name two pairs of contrasting characters used by Mendel other than height.", answer: "Round or wrinkled seeds; yellow or green seeds (also violet or white flowers)" },
        { prompt: "Outline a project to find the dominant coat colour in dogs.", answer: "Cross dogs of two pure coat colours; the colour shown by all the pups is dominant" },
      ],
      pyqExampleId: "e1b1e310-dd5d-4c73-92db-bfe38f063709",
      traps: [
        {
          title: "Calling the F1 trait recessive",
          body: "The trait seen in F1 is the dominant one (board 2023).",
        },
      ],
    },
  ],
};
