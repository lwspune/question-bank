import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_DEVIATIONS_NOTE: SubtopicNote = {
  subtopicName: "Deviations from Mendel's Findings",
  title: "Deviations from Mendel: Incomplete Dominance, Co-dominance, Multiple Alleles and Pleiotropy",
  oneLineDefinition:
    "The post-Mendelian findings (Neo-Mendelism) that bend Mendel's ratios: incomplete dominance in Mirabilis, co-dominance in cattle, multiple alleles, polygenic inheritance and pleiotropy in sickle-cell anaemia.",
  whyItMatters:
    "Five questions, two of them from board papers: a 2024 fill-in table matching incomplete dominance, pleiotropy, codominance and multiple allelism to their examples, and a 2025 MCQ on the interaction that turns 3 : 1 into 1 : 2. The textbook asks the Mirabilis F2 ratio, the case where phenotypic and genotypic ratios match, and a note on pleiotropy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscbiv-incomplete-dominance",
      name: "Incomplete dominance in Mirabilis jalapa",
      intuition:
        "In the four o'clock plant neither colour allele fully hides the other. A red parent and a white parent give pink hybrids, an in-between colour. Because the heterozygote looks different from both homozygotes, you can read every genotype from the flower, so the F2 phenotypic ratio is the same as the genotypic ratio, 1 : 2 : 1.",
      definition:
        "- **Incomplete dominance:** both alleles of a pair express themselves partially; one cannot suppress the other completely, so the F1 hybrid shows an **intermediate** expression.\n" +
        "- Example: flower colour of *Mirabilis jalapa*. Red (RR) × white (rr) gives pink (Rr) F1.\n" +
        "- F2 by selfing the F1: genotypic ratio **1 RR : 2 Rr : 1 rr**; phenotypic ratio **1 red : 2 pink : 1 white**.\n" +
        "- The phenotypic and genotypic ratios are the same. (They are also the same in co-dominance.)",
      formula: {
        label: "Incomplete dominance F2",
        latex: "\\text{Rr} \\times \\text{Rr} \\rightarrow 1\\,\\text{RR (red)} : 2\\,\\text{Rr (pink)} : 1\\,\\text{rr (white)}",
      },
      authoredExample: {
        prompt: "A pink-flowered Mirabilis plant is crossed with a white-flowered plant. Give the genotypes and phenotypes of the offspring and their ratio.",
        steps: [
          "Parents: pink (Rr) × white (rr).",
          "Gametes: R and r from the pink parent; r from the white parent.",
          "Offspring: Rr (pink) and rr (white) in equal numbers.",
        ],
        answer: "1 pink (Rr) : 1 white (rr).",
      },
      selfCheckExample: {
        prompt: "A red-flowered Mirabilis plant is crossed with a pink-flowered one. What colours appear in the offspring, and in what ratio?",
        steps: ["Red (RR) gives only R; pink (Rr) gives R and r.", "Offspring: RR (red) and Rr (pink), half each."],
        answer: "1 red : 1 pink.",
      },
      practiceSet: [
        { prompt: "What is the colour of the F1 when a red Mirabilis jalapa plant is crossed with a white one?", answer: "Pink (Rr)" },
        { prompt: "In incomplete dominance, how many phenotypes appear in the F2 of a monohybrid cross?", answer: "Three (red, pink and white in Mirabilis)" },
        { prompt: "Out of 400 F2 Mirabilis plants from pink × pink, about how many are white?", answer: "About 100", method: "\\(\\tfrac{1}{4} \\times 400\\)" },
      ],
      pyqExampleId: "64b38f4f-8cd9-42d4-a124-163d2d068e0e",
      traps: [
        {
          title: "Incomplete dominance is not blending",
          body: "Pink is an intermediate expression, but the alleles do not mix: red and white flowers reappear unchanged in the F2. Saying 'the factors blend' contradicts the F2.",
        },
        {
          title: "Same ratios also in co-dominance",
          body: "Identical phenotypic and genotypic ratios (1 : 2 : 1) occur in **both** incomplete dominance and co-dominance. In an MCQ, pick the one the options offer; in a written answer, name both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-deviation-types",
      name: "Co-dominance, multiple alleles and the other deviations",
      intuition:
        "Mendel assumed one gene, two alleles and complete dominance for each trait. Later work found every part of that can bend: two alleles can both show (co-dominance), a gene can have many alleles (multiple alleles), one trait can need many genes (polygenic), and one gene can touch many traits (pleiotropy). Learn one example for each.",
      definition:
        "- Mendel's generalizations: one trait, one gene, two alleles; one allele completely dominant; genes for different traits assort independently. Deviations found later are called **Neo-Mendelism**.\n" +
        "- **Intragenic** interactions occur between alleles of the same gene (incomplete dominance, co-dominance, multiple alleles). **Intergenic** (non-allelic) interactions occur between alleles of different genes (pleiotropy, polygenes, epistasis, supplementary and complementary genes).\n" +
        "- **Co-dominance:** both alleles express themselves **equally** in the F1 hybrid. Red cattle (RR) × white cattle (WW) give **roan** (RW) F1, with a mixture of red and white hairs. F2: 1 red : 2 roan : 1 white, so phenotypic and genotypic ratios are identical.\n" +
        "- **Multiple alleles:** more than two alternative forms of a gene in a population, occupying the same locus. They arise by mutation of the wild type, which is dominant over the mutant alleles. Examples: wing size in *Drosophila* (normal wing vg+ to vestigial wing vg) and the ABO blood groups of human beings.\n" +
        "- **Polygenic inheritance:** one trait controlled by more than one gene, for example human skin colour.",
      table: {
        columns: ["Deviation", "Genes and alleles", "Example"],
        rows: [
          { cells: ["Incomplete dominance", "One gene, two alleles; F1 intermediate", "Flower colour of *Mirabilis jalapa* (pink F1)"] },
          { cells: ["Co-dominance", "One gene, two alleles; both expressed equally in F1", "Coat colour of cattle (roan F1)"] },
          { cells: ["Multiple alleles", "One gene, more than two alleles in a population", "Human ABO blood groups; wing size in *Drosophila*"] },
          { cells: ["Polygenic inheritance", "One trait, more than one gene", "Human skin colour"] },
          {
            cells: ["Pleiotropy", "One gene, two or more unrelated traits", "Sickle-cell anaemia"],
            noteAmber: "Board 2024 asked these examples as a fill-in table, along with a sex chromosomal disorder and an autosomal trait.",
          },
        ],
      },
      pyqExampleId: "e84f68d1-c0ed-4335-aa32-77727cd1634d",
      selfCheckExample: {
        prompt: "Red cattle are crossed with white cattle and the calves are roan. Why is this co-dominance and not incomplete dominance?",
        steps: [
          "A roan animal has a mixture of red hairs and white hairs.",
          "Both colours are expressed fully side by side; there is no new in-between colour.",
        ],
        answer: "Both alleles are expressed equally in the hybrid, which is co-dominance; incomplete dominance would give a single intermediate colour.",
      },
      practiceSet: [
        { prompt: "What is the F2 ratio of red, roan and white cattle?", answer: "1 red : 2 roan : 1 white" },
        { prompt: "Name two intergenic (non-allelic) gene interactions.", answer: "Any two of pleiotropy, polygenes, epistasis, supplementary genes and complementary genes" },
        { prompt: "How do multiple alleles arise?", answer: "By repeated mutation of the wild type gene" },
      ],
      traps: [
        {
          title: "Multiple alleles live in a population",
          body: "A series of multiple alleles exists in the **population** at one locus. Calling multiple alleles 'many genes for one trait' confuses them with polygenic inheritance.",
        },
        {
          title: "Roan is two colours, not a blend",
          body: "Roan cattle carry red and white hairs mixed together. Writing 'brown' or 'an intermediate colour' describes incomplete dominance and loses the co-dominance mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbiv-pleiotropy",
      name: "Pleiotropy: sickle-cell anaemia and the 1 : 2 ratio",
      intuition:
        "The sickle-cell gene does two different things. In a carrier it causes the mild sickle-cell trait; in a person with two copies it causes total anaemia, and that person dies. So when two carriers marry, the children are born 1 normal : 2 carrier : 1 anaemic, but only the normal and carrier children survive, in the ratio 1 : 2.",
      definition:
        "- **Pleiotropy (pleiotropism):** a single gene controls two or more different, unrelated traits. Such a gene is a **pleiotropic gene**.\n" +
        "- Sickle-cell anaemia is caused by the gene \\(\\text{Hb}^{S}\\); the normal gene \\(\\text{Hb}^{A}\\) is dominant.\n" +
        "- Carriers (\\(\\text{Hb}^{A}\\text{Hb}^{S}\\)) show mild anaemia: their RBCs become sickle (half-moon) shaped only under abnormally low \\(\\text{O}_2\\) concentration.\n" +
        "- Homozygotes (\\(\\text{Hb}^{S}\\text{Hb}^{S}\\)) die of total anaemia, so the gene is **lethal** in the homozygous condition.\n" +
        "- Two carriers have normal, carrier and anaemic children in **1 : 2 : 1**; the anaemics die, leaving normals and carriers in **1 : 2** (carriers to normals 2 : 1) instead of 3 : 1.\n" +
        "- Carriers can be identified by microscopic examination of blood.",
      formula: {
        label: "Carrier × carrier for sickle-cell anaemia",
        latex: "\\text{Hb}^{A}\\text{Hb}^{S} \\times \\text{Hb}^{A}\\text{Hb}^{S} \\rightarrow 1\\,\\text{Hb}^{A}\\text{Hb}^{A} : 2\\,\\text{Hb}^{A}\\text{Hb}^{S} : 1\\,\\text{Hb}^{S}\\text{Hb}^{S}\\ (\\text{dies})",
      },
      authoredExample: {
        prompt: "A sickle-cell carrier marries a person with normal haemoglobin genes. Work out the genotypes and phenotypes of their children.",
        steps: [
          "Parents: carrier \\(\\text{Hb}^{A}\\text{Hb}^{S}\\) × normal \\(\\text{Hb}^{A}\\text{Hb}^{A}\\).",
          "Gametes: \\(\\text{Hb}^{A}\\) and \\(\\text{Hb}^{S}\\); \\(\\text{Hb}^{A}\\) only.",
          "Children: \\(\\text{Hb}^{A}\\text{Hb}^{A}\\) normal and \\(\\text{Hb}^{A}\\text{Hb}^{S}\\) carrier, half each.",
          "No child receives two \\(\\text{Hb}^{S}\\) genes, so none has sickle-cell anaemia.",
        ],
        answer: "1 normal : 1 carrier; no anaemic child.",
      },
      selfCheckExample: {
        prompt: "Two sickle-cell carriers have 40 children in a large family study. How many are expected to survive, and how many of the survivors are carriers?",
        steps: [
          "Born: \\(\\tfrac{1}{4} \\times 40 = 10\\) normal, \\(\\tfrac{2}{4} \\times 40 = 20\\) carriers, 10 anaemic.",
          "The 10 anaemic children die of total anaemia, so \\(10 + 20 = 30\\) survive.",
        ],
        answer: "30 survive, of whom 20 are carriers.",
      },
      practiceSet: [
        { prompt: "Under what condition do the RBCs of a sickle-cell carrier become sickle shaped?", answer: "Only under abnormally low oxygen concentration" },
        { prompt: "Why is the sickle-cell gene called lethal?", answer: "Homozygotes for it die of total anaemia" },
        { prompt: "How can sickle-cell carriers be identified?", answer: "By microscopic examination of their blood" },
      ],
      pyqExampleId: "3035166b-4abd-4e29-b5da-4f86e86fa983",
      traps: [
        {
          title: "Which side of 1 : 2 is which",
          body: "Among the survivors, normals to carriers are 1 : 2, so carriers to normals are 2 : 1. Write the names with the numbers so the examiner can see which is which.",
        },
        {
          title: "Pleiotropy is one gene, many traits",
          body: "Pleiotropy is a **single gene** affecting several unrelated traits. 'Many genes for one trait' is polygenic inheritance, the opposite case.",
        },
      ],
    },
  ],
};
