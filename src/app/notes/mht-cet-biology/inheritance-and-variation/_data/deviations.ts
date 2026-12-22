import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_DEVIATIONS_NOTE: SubtopicNote = {
  subtopicName: "Deviations from Mendel's Findings",
  title: "Incomplete dominance, co-dominance, ABO blood groups and gene interactions",
  oneLineDefinition:
    "Where Mendel's simple dominance bends: incomplete dominance in Mirabilis, co-dominance in cattle, the ABO blood groups as multiple alleles, and the allelic and non-allelic interactions with their examples.",
  whyItMatters:
    "6 questions, two from the 9 April 2025 shifts and four from April 2026. The shifts ask you to name the interaction from a cross (pink Mirabilis flowers), say where the F2 genotypic and phenotypic ratios are equal, match four interactions to their examples, pick the one interaction that is between alleles, and work out ABO genotypes from a table or from a child's blood group.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbiv-incomplete-co",
      name: "Incomplete dominance and co-dominance",
      intuition:
        "In both, the heterozygote looks different from either parent, so you can tell every genotype by looking. In incomplete dominance the hybrid shows a new in-between form (pink between red and white). In co-dominance it shows both parents' forms side by side (red and white hairs together, called roan). Because each genotype has its own look, the F2 phenotypic ratio equals the genotypic ratio, 1 : 2 : 1.",
      definition:
        "- **Incomplete dominance:** neither allele fully suppresses the other; the F1 is **intermediate**. Flower colour of *Mirabilis jalapa*: red (RR) × white (rr) gives **pink** (Rr). So the R gene is incompletely dominant.\n" +
        "- **Co-dominance:** both alleles express **fully and equally** in the F1. Coat colour in cattle: red (RR) × white (WW) gives **roan** (RW). The ABO blood group AB is another co-dominant case.\n" +
        "- In both, F2 = **1 : 2 : 1** by genotype and by phenotype. In a Mendelian monohybrid the two ratios differ (1 : 2 : 1 against 3 : 1).\n" +
        "- Neither is blending: the parental forms reappear unchanged in the F2.",
      formula: {
        label: "Incomplete dominance F2 in Mirabilis",
        latex: "\\text{Rr} \\times \\text{Rr} \\rightarrow 1\\,\\text{red} : 2\\,\\text{pink} : 1\\,\\text{white}",
        symbols: [
          { symbol: "Rr", meaning: "pink, the intermediate heterozygote" },
          { symbol: "1 : 2 : 1", meaning: "the same ratio for genotype and for phenotype" },
        ],
      },
      authoredExample: {
        prompt: "A roan bull is mated with several white cows. What coat colours appear in the calves, and in what ratio?",
        steps: [
          "Roan is the co-dominant heterozygote RW; white cows are WW.",
          "The bull gives R or W gametes, half each; the cows give only W.",
          "Calves: RW (roan) and WW (white), half each.",
        ],
        answer: "1 roan : 1 white.",
      },
      pyqExampleId: "cc3da295-f08d-4305-a614-e381c3ea481d",
      selfCheckExample: {
        prompt: "A pink Mirabilis plant is crossed with a red one and gives 90 seedlings. How many would you expect to be white?",
        steps: [
          "Pink is Rr and red is RR.",
          "Every offspring gets R from the red parent, so it is RR (red) or Rr (pink).",
          "No offspring can be rr.",
        ],
        answer: "None: about 45 red and 45 pink, no white.",
      },
      practiceSet: [
        { prompt: "What is the colour of the F1 when red Mirabilis jalapa is crossed with white?", answer: "Pink" },
        { prompt: "What is a calf with both red and white hairs called?", answer: "Roan" },
        { prompt: "How many phenotypes appear in the F2 of an incomplete dominance cross?", answer: "Three" },
        { prompt: "Out of 200 F2 plants of pink × pink Mirabilis, about how many are pink?", answer: "100", method: "\\(\\tfrac{2}{4} \\times 200\\)" },
      ],
      traps: [
        {
          title: "Pink means incompletely dominant, not co-dominant",
          body: "An **in-between** colour is incomplete dominance. **Co-dominance** shows both colours at once (roan). Pick 'incompletely dominant' for pink Mirabilis.",
        },
        {
          title: "Equal ratios: both kinds, and never Mendel's",
          body: "Identical F2 genotypic and phenotypic ratios occur in incomplete dominance **and** co-dominance. A Mendelian monohybrid, pleiotropy and multiple alleles are the distractors; choose whichever of the two the options offer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbiv-abo",
      name: "Multiple alleles: the ABO blood groups",
      intuition:
        "One gene, I, has three alleles in the human population, though each person carries only two. A and B are co-dominant with each other and both are dominant over O. So group O can only be \\(I^OI^O\\), and a child of group O must have received an \\(I^O\\) from each parent.",
      definition:
        "- **Multiple alleles:** more than two alleles of one gene at the same locus in a population. A person carries any **two**. The ABO blood groups and wing size in *Drosophila* are examples.\n" +
        "- \\(I^A\\) and \\(I^B\\) are co-dominant; both are dominant over \\(I^O\\).\n" +
        "- Six genotypes give four groups. The antigen sits on the red cells; the serum carries the antibody against the antigen that is absent.\n" +
        "- The Rh factor is inherited separately from ABO, and Rh positive is dominant over Rh negative.",
      formula: {
        label: "ABO genotypes",
        latex: "\\text{A}: I^AI^A,\\ I^AI^O \\quad \\text{B}: I^BI^B,\\ I^BI^O \\quad \\text{AB}: I^AI^B \\quad \\text{O}: I^OI^O",
      },
      authoredExample: {
        prompt: "A mother of group AB and a father of group O have children. Which blood groups can the children have?",
        steps: [
          "Mother \\(I^AI^B\\) gives \\(I^A\\) or \\(I^B\\); father \\(I^OI^O\\) gives only \\(I^O\\).",
          "Children: \\(I^AI^O\\) (group A) or \\(I^BI^O\\) (group B), half each.",
          "No child can be AB (the father has neither \\(I^A\\) nor \\(I^B\\)) or O (the mother has no \\(I^O\\)).",
        ],
        answer: "Only A or B, never AB or O.",
      },
      pyqExampleId: "04f2a170-c1b9-43a2-bfbe-ee592125f08f",
      selfCheckExample: {
        prompt: "A child has group AB and the mother has group A. Which blood groups are possible for the father?",
        steps: [
          "The child is \\(I^AI^B\\); the mother can give only \\(I^A\\), never \\(I^B\\).",
          "So \\(I^B\\) came from the father.",
          "Fathers carrying \\(I^B\\) are group B or group AB.",
        ],
        answer: "B or AB.",
      },
      practiceSet: [
        { prompt: "Which antibody is present in the serum of a person of blood group B?", answer: "Antibody a (anti-A)" },
        { prompt: "Which blood group has no antigen on its red cells?", answer: "Group O" },
        { prompt: "How many genotypes give the four ABO blood groups?", answer: "Six" },
        { prompt: "Can two group O parents have a group A child?", answer: "No: both are \\(I^OI^O\\), so every child is \\(I^OI^O\\)" },
      ],
      traps: [
        {
          title: "Group O needs an O allele from both parents",
          body: "Two \\(I^AI^B\\) parents can only give \\(I^A\\) or \\(I^B\\), so they can never have a group O child. Parents who are \\(I^AI^O\\) and \\(I^BI^O\\) can, because both carry \\(I^O\\).",
        },
        {
          title: "Antigen on the cell, antibody in the serum",
          body: "Group A carries **antigen A** and **antibody b**. Group AB carries both antigens and **no** antibody; group O carries no antigen and **both** antibodies. Swapping antigen and antibody is the usual slip in table questions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbiv-gene-interactions",
      name: "Allelic and non-allelic interactions and their examples",
      intuition:
        "Ask one question of each interaction: are the two things interacting forms of the same gene, or different genes? Incomplete dominance, co-dominance and multiple alleles happen inside one gene (allelic). Pleiotropy, polygenes and complementary genes are grouped as non-allelic (intergenic) interactions. Then learn one example for each, because the CET sets them as a match.",
      definition:
        "- **Intragenic (allelic) interactions:** between alleles of the **same** gene: incomplete dominance, co-dominance, multiple alleles.\n" +
        "- **Intergenic (non-allelic) interactions:** pleiotropy, polygenes (polygenic inheritance), epistasis, supplementary and complementary genes.\n" +
        "- **Pleiotropy:** one gene controls two or more unrelated traits. Example: the sickle cell gene.\n" +
        "- **Polygenic inheritance:** one trait controlled by several genes. Example: human skin colour.\n" +
        "- The deviations found after Mendel are together called **Neo-Mendelism**.",
      table: {
        columns: ["Interaction", "Allelic or non-allelic", "Example"],
        rows: [
          { cells: ["Incomplete dominance", "Allelic", "Flower colour of *Mirabilis jalapa*"] },
          { cells: ["Co-dominance", "Allelic", "Coat colour in cattle"] },
          { cells: ["Multiple alleles", "Allelic", "ABO blood groups"] },
          { cells: ["Pleiotropy", "Non-allelic", "Sickle cell anaemia"] },
          { cells: ["Polygenic inheritance", "Non-allelic", "Human skin colour"] },
          {
            cells: ["Complementary genes", "Non-allelic", "Two genes needed together for one trait"],
            noteAmber: "25 April 2026 Shift I: of pleiotropy, co-dominance, polygenes and complementary genes, only co-dominance is not a non-allelic interaction.",
            pyqExampleId: "53d4d530-46ec-4f2b-8c98-c66c58711b78",
          },
        ],
      },
      pyqExampleId: "11a0d98e-0414-4121-ab08-8446833b3f1c",
      selfCheckExample: {
        prompt: "Sort these into allelic and non-allelic interactions: polygenic inheritance, multiple alleles, epistasis, incomplete dominance.",
        steps: [
          "Multiple alleles and incomplete dominance happen between alleles of one gene: allelic.",
          "Polygenic inheritance and epistasis involve different genes: non-allelic.",
        ],
        answer: "Allelic: multiple alleles, incomplete dominance. Non-allelic: polygenic inheritance, epistasis.",
      },
      practiceSet: [
        { prompt: "Which interaction is shown by human skin colour?", answer: "Polygenic inheritance" },
        { prompt: "What is the name for one gene affecting several unrelated traits?", answer: "Pleiotropy" },
        { prompt: "Which interaction is shown by wing size in Drosophila?", answer: "Multiple alleles" },
        { prompt: "What are the deviations from Mendel's findings together called?", answer: "Neo-Mendelism" },
      ],
      traps: [
        {
          title: "Mirabilis and cattle are not interchangeable",
          body: "*Mirabilis* pink is **incomplete dominance**; roan cattle are **co-dominance**. Match options often swap these two; fix them first and the rest of the match falls in place.",
        },
        {
          title: "Pleiotropy is one gene, polygenes are many",
          body: "**Pleiotropy**: one gene, many traits (sickle cell). **Polygenes**: many genes, one trait (skin colour). The two names are swapped in distractors.",
        },
      ],
    },
  ],
};
