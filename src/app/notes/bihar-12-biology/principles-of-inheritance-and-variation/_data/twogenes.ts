import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_TWOGENES_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of Two Genes",
  title: "Two Genes: the Dihybrid Cross, Gametes and Epistasis",
  oneLineDefinition:
    "Mendel's dihybrid cross with its 9 : 3 : 3 : 1 ratio, the law of independent assortment, how many kinds of gametes a hybrid makes, and epistasis, where one gene hides another.",
  whyItMatters:
    "2 questions: a 2-mark question in 2025 asking what epistasis is, and a 2026 MCQ on how many kinds of gametes a plant heterozygous for three genes forms. Epistasis is not in the present NCERT book, but Bihar Board still asks it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbpi-ninethree",
      name: "The dihybrid cross and independent assortment",
      intuition:
        "Follow two characters at once and each still behaves on its own: three-quarters of the seeds are round whatever their colour, and three-quarters are yellow whatever their shape. Multiplying the two separate chances gives the sixteen-box Punnett square.",
      definition:
        "- Mendel crossed **round yellow (RRYY)** with **wrinkled green (rryy)** peas. The \\(\\text{F}_1\\) was all **RrYy, round yellow**.\n" +
        "- The \\(\\text{F}_1\\) made **four kinds of gametes in equal numbers**: RY, Ry, rY and ry.\n" +
        "- Selfing gave an \\(\\text{F}_2\\) of **9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green**. Seed colour alone still split 3 : 1, and seed shape alone 3 : 1.\n" +
        "- **Law of Independent Assortment**: when two pairs of traits are combined in a hybrid, the segregation of one pair of characters is independent of the other pair.\n" +
        "- Every heterozygous gene pair doubles the kinds of gametes, so a plant heterozygous for \\(n\\) genes (on different chromosomes) makes \\(2^n\\) kinds.\n" +
        "- The dihybrid **test cross** RrYy \\(\\times\\) rryy gives **1 : 1 : 1 : 1**.",
      formula: {
        label: "Kinds of gametes from n heterozygous gene pairs",
        latex: "\\text{kinds of gametes} = 2^{n}",
        symbols: [{ symbol: "\\(n\\)", meaning: "number of gene pairs that are heterozygous" }],
      },
      authoredExample: {
        prompt: "Selfing RrYy pea plants gives 480 seeds. How many seeds are expected to be wrinkled and yellow?",
        steps: [
          "Wrinkled and yellow is one of the two 3-share classes of 9 : 3 : 3 : 1.",
          "Its share is \\(\\frac{3}{16}\\) of the \\(\\text{F}_2\\).",
          "Expected seeds: \\(\\frac{3}{16} \\times 480 = 90\\).",
        ],
        answer: "90 wrinkled yellow seeds",
      },
      selfCheckExample: {
        prompt: "How many different genotypes appear in the F₂ of Mendel's dihybrid cross?",
        steps: [
          "For one gene the \\(\\text{F}_2\\) has three genotypes (RR, Rr, rr); for the other also three.",
          "The two genes assort independently, so the combinations are \\(3 \\times 3\\).",
        ],
        answer: "9 genotypes",
      },
      practiceSet: [
        { prompt: "What fraction of a dihybrid F₂ is wrinkled and green?", answer: "\\(\\frac{1}{16}\\)" },
        { prompt: "State the law of independent assortment.", answer: "When two pairs of traits are combined in a hybrid, segregation of one pair is independent of the other" },
        { prompt: "What ratio does the test cross RrYy \\(\\times\\) rryy give?", answer: "1 : 1 : 1 : 1" },
      ],
      pyqExampleId: "247ddc40-f63b-47e8-ab3b-8c929e9715cc",
      traps: [
        {
          title: "Count only the heterozygous pairs",
          body: "A homozygous pair adds nothing: AABb makes just two kinds of gamete. Count the pairs written with one capital and one small letter.",
        },
        {
          title: "9 : 3 : 3 : 1 needs unlinked genes",
          body: "The ratio holds when the two genes assort independently. Genes close together on one chromosome (linked) give far more parental types.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-masking",
      name: "Epistasis (beyond the present NCERT book)",
      intuition:
        "Dominance is a contest between two forms of the same gene. Epistasis is a contest between two different genes: one of them can switch off what the other would have shown. A mouse that cannot make any pigment is white, whatever its colour gene says.",
      definition:
        "- **Epistasis** is an interaction between two **different (non-allelic) genes** in which one gene **masks or suppresses** the expression of the other.\n" +
        "- The gene that masks is **epistatic**; the gene that is masked is **hypostatic**.\n" +
        "- Epistasis changes the dihybrid \\(\\text{F}_2\\) ratio, though the sixteen shares stay. In coat colour of mice, the double recessive for albinism hides the colour gene (recessive epistasis): **9 : 3 : 4**. In fruit colour of summer squash, a dominant allele of one gene hides the other (dominant epistasis): **12 : 3 : 1**.\n" +
        "- Bihar Board asked it in 2025 for 2 marks. The present NCERT book does not teach epistasis, so learn the definition, the two terms and one example, and give it less time than the NCERT topics.",
      table: {
        columns: ["Point", "Dominance", "Epistasis"],
        rows: [
          { cells: ["Genes involved", "Two alleles of one gene", "Two different genes"] },
          { cells: ["What is hidden", "The recessive allele", "The effect of the other gene"] },
          { cells: ["Dihybrid \\(\\text{F}_2\\) ratio", "9 : 3 : 3 : 1", "Changed, for example 9 : 3 : 4 or 12 : 3 : 1"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cross showing recessive epistasis (9 : 3 : 4) gives 160 mice in the F₂. How many white mice are expected?",
        steps: [
          "White mice are the 4 shares of 16.",
          "\\(\\frac{4}{16} \\times 160 = 40\\).",
        ],
        answer: "40 white mice",
      },
      practiceSet: [
        { prompt: "What is the masking gene called in epistasis, and what is the masked gene called?", answer: "Epistatic and hypostatic" },
        { prompt: "Give the F₂ ratio of dominant epistasis.", answer: "12 : 3 : 1" },
      ],
      pyqExampleId: "38f41016-4e4b-4fd7-bce5-1ca1a01cbdaa",
      traps: [
        {
          title: "Between genes, not within one",
          body: "If the masking is by another allele of the same gene, it is dominance. Epistasis always involves two different genes; say \"non-allelic\" in the definition.",
        },
        {
          title: "Shares still add to sixteen",
          body: "9 : 3 : 4 and 12 : 3 : 1 each add to 16, like 9 : 3 : 3 : 1. Classes merge; no offspring disappear.",
        },
      ],
    },
  ],
};
