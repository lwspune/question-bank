import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_HE_EXPRESSION_NOTE: SubtopicNote = {
  subtopicName: "Expression of Traits",
  title: "How Traits Are Expressed: Genes, Proteins and Chromosomes",
  oneLineDefinition:
    "A gene is the section of DNA that carries the information for one protein; proteins such as enzymes control traits like a plant's height, and because each parent gives one copy of every chromosome, both contribute equally to the child.",
  whyItMatters:
    "14 questions, eleven of them from the board papers. The board asks how proteins control a trait, almost always through the tall and short pea plant, which statements about genes, DNA and chromosomes are true, and how the equal contribution of the two parents is ensured.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctshe-genes",
      name: "From gene to trait: the tall plant",
      intuition:
        "A gene is a recipe, the protein is the dish. If the recipe for a growth enzyme is good, the plant makes plenty of growth hormone and grows tall; if the recipe has a change, the enzyme works poorly and the plant stays short.",
      definition:
        "- **DNA** in the cell is the information source for making **proteins**. A **section of DNA** that provides the information for **one protein** is a **gene**.\n" +
        "- Plant **height** depends on the amount of a plant **hormone**, which is made with the help of an **enzyme** (a protein).\n" +
        "- If the gene for the enzyme works well, the enzyme is **efficient**, a lot of hormone is made, and the plant is **tall**.\n" +
        "- If the gene has an **alteration**, the enzyme is **less efficient**, less hormone is made, and the plant is **short**.\n" +
        "- So **genes control traits** by controlling which proteins are made; a change in the information gives a **different protein**, and a changed protein changes the feature.",
      formula: {
        label: "Gene to trait",
        latex: "\\text{Gene (DNA)} \\rightarrow \\text{Enzyme (protein)} \\rightarrow \\text{Hormone} \\rightarrow \\text{Trait (height)}",
      },
      authoredExample: {
        prompt: "Explain how proteins control the trait of tallness in a pea plant.",
        steps: [
          "Height depends on the amount of a growth hormone.",
          "The hormone is made by an enzyme, a protein whose information comes from a gene.",
          "An efficient enzyme makes much hormone, so the plant is tall.",
          "A gene alteration gives a less efficient enzyme, less hormone, and a short plant.",
        ],
        answer: "The gene makes an enzyme; the enzyme's efficiency sets the hormone level, and so the height",
      },
      selfCheckExample: {
        prompt: "Name the section of DNA that carries the information for one protein.",
        steps: ["Such a section is the unit of heredity."],
        answer: "Gene",
      },
      practiceSet: [
        { prompt: "Is this true: features stay the same even if the protein changes?", answer: "No; a changed protein changes the feature" },
        { prompt: "What is the information source for making proteins in a cell?", answer: "DNA" },
        { prompt: "A man with blood group A and a woman with group O have a daughter with group O. Can you say which blood group is dominant?", answer: "No; one family is not enough data to decide dominance" },
      ],
      pyqExampleId: "c2e3788e-af31-4c5d-8f7f-29c92e35fa73",
      traps: [
        {
          title: "Features unchanged when the protein changes",
          body: "That is the false statement in the board's list (boards 2023 and 2024).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctshe-chromosomes",
      name: "Chromosomes and the equal share of both parents",
      intuition:
        "Every body cell carries two copies of each chromosome, one from each parent. A germ cell carries only one copy, so when two germ cells join, the child again has a pair, half from the mother and half from the father.",
      definition:
        "- Genes lie on **chromosomes**, thread-like structures in the **nucleus** that carry hereditary information from parents to the next generation and take part in **cell division**.\n" +
        "- Each body cell has **two copies** of each chromosome, one from each parent.\n" +
        "- A **germ cell** takes **one copy** of each pair, so it has a single set.\n" +
        "- When the male and female germ cells fuse, the zygote again has **pairs**, one copy from each parent. So each parent contributes **equally**, and the chromosome number and the **stability of DNA** are kept.",
      table: {
        columns: ["Statement about chromosomes", "True or false"],
        rows: [
          { cells: ["Carry hereditary information from parents to the next generation", "True"] },
          { cells: ["Are thread-like structures in the nucleus of an animal cell", "True"] },
          { cells: ["Always exist in pairs in human gametes", "False: a gamete has one of each pair"] },
          { cells: ["Are involved in cell division", "True"] },
        ],
      },
      practiceSet: [
        { prompt: "How is the equal genetic contribution of both parents ensured?", answer: "Each germ cell has one copy of each chromosome; at fertilisation the zygote gets one copy from each parent" },
        { prompt: "How many copies of each chromosome does a germ cell have?", answer: "One" },
      ],
      pyqExampleId: "819c3fd6-471a-43ba-a4f0-a4c84d940087",
      traps: [
        {
          title: "Pairs in gametes",
          body: "Gametes carry one chromosome of each pair, not pairs (boards 2024 and 2026).",
        },
      ],
    },
  ],
};
