import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_PI_PLEIOTROPY_NOTE: SubtopicNote = {
  subtopicName: "Polygenic Inheritance and Pleiotropy",
  title: "Polygenic Inheritance and Pleiotropy",
  oneLineDefinition:
    "Many genes adding up to one trait, as in human height and skin colour, and one gene showing many effects, as in phenylketonuria.",
  whyItMatters:
    "1 question, from the 2026 Exam 2 Karnataka II PUC paper: a 5-mark question on a gene with multiple phenotypic expressions, its name and an example. Pleiotropy with phenylketonuria was also the 2-mark half of a 2025 question filed under sex determination.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabpi-additive",
      name: "Polygenic traits: alleles that add up",
      intuition:
        "Height does not come in just tall and short; people fill a whole range. That happens when three or more genes each push the trait a little. Count the dominant alleles a person carries and you know where on the range they sit, with the environment adding its own share.",
      definition:
        "- Some traits are not in two distinct forms but **spread across a gradient**, for example **human height** and **human skin colour**.\n" +
        "- They are generally controlled by **three or more genes**: **polygenic traits**. Polygenic inheritance also takes into account the **influence of environment**.\n" +
        "- The phenotype reflects the **contribution of each allele**: the effect of each allele is **additive**.\n" +
        "- NCERT's model: genes A, B and C control skin colour; the dominant forms give dark skin, the recessive forms light skin. **AABBCC** is the darkest, **aabbcc** the lightest, and three dominant with three recessive alleles gives an **intermediate** colour.",
      formula: {
        label: "Polygenic phenotype",
        latex: "\\text{Shade} \\propto \\text{number of dominant alleles } (0 \\text{ to } 6 \\text{ for three genes})",
      },
      authoredExample: {
        prompt: "Using NCERT's three-gene model of skin colour, arrange AaBBCc, aabbCc, AABBCC and AaBbcc from darkest to lightest.",
        steps: [
          "Count dominant alleles: AaBBCc has \\(1 + 2 + 1 = 4\\).",
          "aabbCc has 1; AABBCC has 6; AaBbcc has \\(1 + 1 + 0 = 2\\).",
          "More dominant alleles means darker skin.",
        ],
        answer: "AABBCC, then AaBBCc, then AaBbcc, then aabbCc",
      },
      selfCheckExample: {
        prompt: "In the same three-gene model, do AAbbcc and aaBbCc have the same skin colour? Explain.",
        steps: [
          "AAbbcc has two dominant alleles.",
          "aaBbCc has \\(1 + 1 = 2\\) dominant alleles.",
          "The effect is additive, so equal counts give equal shades.",
        ],
        answer: "Yes: both carry two dominant alleles, so both have the same shade",
      },
      practiceSet: [
        { prompt: "How many genes generally control a polygenic trait?", answer: "Three or more" },
        { prompt: "Name the classic human example of a polygenic trait besides height.", answer: "Skin colour" },
        { prompt: "Besides genes, what does polygenic inheritance take into account?", answer: "The influence of environment" },
      ],
      traps: [
        {
          title: "Count dominant alleles, whichever gene they sit on",
          body: "In a polygenic trait it is the total number of dominant alleles that matters, not which gene they belong to.",
        },
        {
          title: "Polygenic is not multiple alleles",
          body: "Polygenic means several genes for one trait. Multiple alleles means more than two alleles of one gene, as in the ABO blood groups.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabpi-one-gene-many",
      name: "Pleiotropy: one gene, several effects",
      intuition:
        "A gene often makes an enzyme that sits in a metabolic pathway. Break that one enzyme and every product downstream of it goes wrong at once, so a single faulty gene can show itself in several different ways.",
      definition:
        "- A single gene that exhibits **multiple phenotypic expressions** is a **pleiotropic gene**; the phenomenon is **pleiotropy**.\n" +
        "- The mechanism in most cases is the **effect of the gene on metabolic pathways** that contribute to different phenotypes.\n" +
        "- NCERT's example is **phenylketonuria (PKU)**: a mutation in the gene for the enzyme **phenylalanine hydroxylase** (a single gene mutation).\n" +
        "- Without the enzyme, phenylalanine is not converted into tyrosine; it accumulates and becomes **phenylpyruvic acid** and other derivatives.\n" +
        "- The one mutation shows as **mental retardation** and a **reduction in hair and skin pigmentation**.\n" +
        "- Pleiotropy is the reverse of polygenic inheritance: **one gene, many traits** against **many genes, one trait**.",
      table: {
        columns: ["Point", "Polygenic inheritance", "Pleiotropy"],
        rows: [
          { cells: ["Genes and traits", "Many genes control one trait", "One gene affects many traits"] },
          { cells: ["How it works", "The effects of the alleles add up", "The gene acts on a metabolic pathway"] },
          { cells: ["NCERT example", "Human skin colour, human height", "Phenylketonuria"] },
          { cells: ["What you see", "A range of phenotypes in a population", "Several symptoms in one person"] },
        ],
      },
      selfCheckExample: {
        prompt: "In pea, one gene controls starch synthesis, and the same gene decides both the size of the starch grains and whether the seed is round or wrinkled. What is a gene with more than one effect called?",
        steps: [
          "One gene, two different phenotypes: grain size and seed shape.",
          "A gene with multiple phenotypic expressions is pleiotropic.",
        ],
        answer: "A pleiotropic gene (the effect is pleiotropy)",
      },
      practiceSet: [
        { prompt: "Which enzyme is affected in phenylketonuria?", answer: "Phenylalanine hydroxylase" },
        { prompt: "Name two effects of phenylketonuria.", answer: "Mental retardation and reduced hair and skin pigmentation" },
        { prompt: "Into what does phenylalanine fail to be converted in phenylketonuria?", answer: "Tyrosine" },
      ],
      pyqExampleId: "0044fa11-1969-461b-9125-2904b9910eb0",
      traps: [
        {
          title: "Pleiotropy is not polygenic",
          body: "Phenylketonuria is one gene with several effects (pleiotropy). Skin colour is several genes with one effect (polygenic). A hurried answer swaps them.",
        },
        {
          title: "Name the enzyme and both effects",
          body: "A full answer names phenylalanine hydroxylase, says phenylalanine is not turned into tyrosine, and gives both effects: mental retardation and reduced hair and skin pigmentation.",
        },
        {
          title: "Phenylketonuria is autosomal recessive",
          body: "Phenylketonuria is an autosomal recessive inborn error of metabolism, not a sex-linked disorder.",
        },
      ],
    },
  ],
};
