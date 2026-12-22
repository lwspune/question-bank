import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_CROSSES_NOTE: SubtopicNote = {
  subtopicName: "Back Cross and Test Cross",
  title: "Back cross and test cross",
  oneLineDefinition:
    "The back cross (F1 with either parent) and the test cross (with the homozygous recessive), the 1 : 1 and 1 : 1 : 1 : 1 ratios a test cross gives, and how it tells a pure plant from a hybrid.",
  whyItMatters:
    "1 question, from 23 April 2026 Shift I: a dihybrid test cross, RrYy crossed with rryy, and how many phenotypes it gives. The test cross is also the quickest way to answer any 'what was the parent's genotype' question, so the method pays well beyond this one page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbiv-test-cross",
      name: "The test cross and its ratios",
      intuition:
        "A recessive plant gives only recessive alleles, so it hides nothing. Cross any plant with it and each offspring shows exactly the allele that the other parent's gamete carried. The offspring are a direct read-out of the unknown plant's gametes: one kind means it is pure, two kinds in equal numbers mean it is a hybrid.",
      definition:
        "- **Back cross:** the F1 crossed with **either** of its parents (dominant or recessive).\n" +
        "- **Test cross:** the F1 (or any dominant-looking individual) crossed with the **homozygous recessive** parent. It tells whether the individual is homozygous or heterozygous. Every test cross is a back cross; a back cross with the dominant parent is not a test cross.\n" +
        "- Monohybrid test cross: TT × tt gives all tall; Tt × tt gives **1 tall : 1 dwarf**.\n" +
        "- Dihybrid test cross: RrYy × rryy gives **four** genotypes and **four** phenotypes, **1 : 1 : 1 : 1**, because the four gametes of RrYy each show up unhidden.\n" +
        "- The test cross is also used to bring useful recessive traits into hybrids of self pollinated crops.",
      formula: {
        label: "Test cross ratios",
        latex: "\\text{Tt} \\times \\text{tt} \\rightarrow 1 : 1 \\qquad \\text{RrYy} \\times \\text{rryy} \\rightarrow 1 : 1 : 1 : 1",
        symbols: [
          { symbol: "1 : 1", meaning: "a monohybrid heterozygote tested against the recessive" },
          { symbol: "1 : 1 : 1 : 1", meaning: "a dihybrid heterozygote tested against the double recessive" },
        ],
      },
      authoredExample: {
        prompt: "A violet-flowered pea plant is crossed with a white-flowered plant (vv) and gives 38 violet and 36 white offspring. Is the violet plant pure or hybrid, and what is this cross called?",
        steps: [
          "The white parent is homozygous recessive, so this is a test cross.",
          "Violet and white appear in about 1 : 1.",
          "Only a Vv parent can give white (vv) offspring with a vv partner, and it gives V and v gametes equally.",
        ],
        answer: "The violet plant is a hybrid (Vv); the cross is a test cross.",
      },
      pyqExampleId: "1f8ca218-0a8b-4a0f-953b-760003223be4",
      selfCheckExample: {
        prompt: "A plant of genotype TtRR is crossed with ttrr. How many phenotypes appear among the offspring, and in what ratio?",
        steps: [
          "TtRR makes two kinds of gamete: TR and tR.",
          "ttrr makes only tr.",
          "Offspring: TtRr (tall, red) and ttRr (dwarf, red), half each.",
        ],
        answer: "Two phenotypes, tall red and dwarf red, in 1 : 1.",
      },
      practiceSet: [
        { prompt: "With which parent is the F1 crossed in a test cross?", answer: "The homozygous recessive parent" },
        { prompt: "A tall plant crossed with tt gives only tall offspring. What is its genotype?", answer: "TT (homozygous tall)" },
        { prompt: "Out of 60 offspring of the cross Tt × tt, about how many are dwarf?", answer: "30", method: "\\(\\tfrac{1}{2} \\times 60\\)" },
        { prompt: "Is Tt × TT a test cross, a back cross or both?", answer: "A back cross only, because the parent used is dominant" },
      ],
      traps: [
        {
          title: "16 boxes is the F2, not the test cross",
          body: "A dihybrid test cross gives **4** phenotypes in 1 : 1 : 1 : 1. The numbers 16 and 9 belong to the F2 of RrYy × RrYy. Read which plant is the second parent before counting.",
        },
        {
          title: "Every test cross is a back cross, not the other way",
          body: "An F1 crossed with its **dominant** parent is a back cross but cannot reveal the genotype. Only the cross with the **recessive** parent is a test cross.",
        },
      ],
    },
  ],
};
