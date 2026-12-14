import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_AUTOSOMAL_NOTE: SubtopicNote = {
  subtopicName: "Autosomal Inheritance",
  title: "Autosomal Inheritance: Widow's Peak and Phenylketonuria",
  oneLineDefinition:
    "Traits carried on the 22 pairs of autosomes: autosomal dominant traits such as widow's peak, and autosomal recessive traits such as phenylketonuria (PKU), cystic fibrosis and sickle-cell anaemia.",
  whyItMatters:
    "Two questions, both from the textbook exercises: a note on phenylketonuria and one example of an autosomal recessive disorder. Widow's peak is not asked on this page, but the 2024 board paper used it as the autosomal example in its deviations table.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscbiv-widows-peak",
      name: "Autosomal dominant inheritance: widow's peak",
      intuition:
        "Autosomes carry every trait except sex, so autosomal traits turn up equally in boys and girls. A dominant one, like the V-shaped hairline called widow's peak, shows whenever a person has even one copy of the allele; only ww people have a straight hairline. Its crosses work exactly like Mendel's tall and dwarf peas.",
      definition:
        "- **Autosomal inheritance:** the transmission of body characters other than sex-linked traits from parents to offspring through the autosomes. A human somatic cell has 23 pairs of chromosomes: **22 pairs of autosomes** and one pair of sex chromosomes.\n" +
        "- **Autosomal dominant traits:** widow's peak, Huntington's disease. **Autosomal recessive traits:** phenylketonuria (PKU), cystic fibrosis, sickle-cell anaemia.\n" +
        "- **Widow's peak:** a prominent V-shaped hairline on the forehead, determined by an autosomal dominant gene. WW and Ww individuals have it; ww individuals have a straight hairline. Males and females have an equal chance of inheriting it.",
      formula: {
        label: "Widow's peak, two heterozygous parents",
        latex: "\\text{Ww} \\times \\text{Ww} \\rightarrow 1\\,\\text{WW} : 2\\,\\text{Ww} : 1\\,\\text{ww} \\quad (3 \\text{ widow's peak} : 1 \\text{ straight hairline})",
        symbols: [
          { symbol: "\\(\\text{W}\\)", meaning: "dominant allele for widow's peak" },
          { symbol: "\\(\\text{w}\\)", meaning: "recessive allele for a straight hairline" },
        ],
      },
      authoredExample: {
        prompt: "A man heterozygous for widow's peak marries a woman with a straight hairline. What are the chances that a child has widow's peak?",
        steps: [
          "Man: Ww. Woman: straight hairline, so ww.",
          "Gametes: W and w from the man; w from the woman.",
          "Children: Ww (widow's peak) and ww (straight hairline), half each.",
        ],
        answer: "1 in 2 (50%), for sons and daughters alike.",
      },
      selfCheckExample: {
        prompt: "A woman homozygous for widow's peak marries a man with a straight hairline. Can any of their children have a straight hairline?",
        steps: ["Woman WW gives only W; man ww gives only w.", "Every child is Ww and shows widow's peak."],
        answer: "No. All children are Ww and have widow's peak.",
      },
      practiceSet: [
        { prompt: "Two parents are both Ww for widow's peak. What fraction of their children are expected to have a straight hairline?", answer: "One quarter (1/4)" },
        { prompt: "Is Huntington's disease an autosomal dominant or an autosomal recessive trait?", answer: "Autosomal dominant" },
        { prompt: "How many pairs of autosomes are there in a human somatic cell?", answer: "22 pairs" },
      ],
      traps: [
        {
          title: "Autosomal traits do not prefer one sex",
          body: "Widow's peak and PKU lie on autosomes, so boys and girls inherit them with **equal** chance. A trait that shows mostly in males points to the X chromosome instead.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-pku",
      name: "Phenylketonuria: an autosomal recessive disorder",
      intuition:
        "PKU is a missing-enzyme disease. A child with two recessive genes cannot make the enzyme that turns the amino acid phenylalanine into tyrosine, so phenylalanine piles up in the blood and brain fluid and harms the developing brain. The extra spills into the urine, which gives the disease its name.",
      definition:
        "- **Phenylketonuria (PKU)** is an inborn metabolic disorder caused by **recessive autosomal genes**.\n" +
        "- In the homozygous recessive condition the enzyme **phenylalanine hydroxylase** is not produced.\n" +
        "- Autosomal recessive traits appear in both sexes with **equal frequency** and tend to **skip generations**.",
      table: {
        columns: ["Step", "What happens in PKU"],
        rows: [
          { cells: ["Cause", "Recessive autosomal genes in the homozygous condition"] },
          { cells: ["Missing enzyme", "Phenylalanine hydroxylase is not produced"] },
          { cells: ["Blocked step", "Phenylalanine is not converted into tyrosine"] },
          { cells: ["Accumulation", "Phenylalanine and its derivatives collect in the blood and cerebrospinal fluid (CSF)"] },
          { cells: ["Effect", "Brain development is affected; mental retardation"] },
          { cells: ["Name", "Excess phenylalanine is excreted in the urine, hence phenylketonuria"] },
        ],
      },
      pyqExampleId: "7ae751e3-63fd-49d6-ab2d-b8c44f1d2af8",
      selfCheckExample: {
        prompt: "Two parents with normal health are both heterozygous carriers of the PKU gene. What is the chance that their child has PKU?",
        steps: [
          "Each carrier passes on the recessive gene in half of the gametes.",
          "The child has PKU only if it receives the recessive gene from both: \\(\\tfrac{1}{2} \\times \\tfrac{1}{2} = \\tfrac{1}{4}\\).",
        ],
        answer: "1 in 4 (25%).",
      },
      practiceSet: [
        { prompt: "Name two autosomal recessive traits other than phenylketonuria.", answer: "Any two of cystic fibrosis, sickle-cell anaemia and thalassemia" },
        { prompt: "Into which amino acid is phenylalanine normally converted?", answer: "Tyrosine" },
        { prompt: "Why do autosomal recessive traits seem to skip generations?", answer: "Heterozygous carriers do not show the trait but pass the gene on, so it reappears only when two carriers have a child" },
      ],
      traps: [
        {
          title: "Name the enzyme and both amino acids",
          body: "A note on PKU loses marks without the enzyme (**phenylalanine hydroxylase**) and the blocked conversion (**phenylalanine to tyrosine**). 'A defect in amino acid metabolism' is too vague.",
        },
      ],
    },
  ],
};
