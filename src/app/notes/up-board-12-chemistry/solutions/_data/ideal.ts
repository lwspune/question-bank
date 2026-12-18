import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SO_IDEAL_NOTE: SubtopicNote = {
  subtopicName: "Ideal and Non-ideal Solutions",
  title: "Ideal and Non-ideal Solutions",
  oneLineDefinition:
    "An ideal solution obeys Raoult's law over the whole range of concentration, with zero enthalpy and volume of mixing; a non-ideal one shows a positive or negative deviation, and a large deviation gives an azeotrope.",
  whyItMatters:
    "1 question, from the 2026 paper: what an ideal solution is and its characteristics. UP Board did not set positive or negative deviation or azeotropes from 2023 to 2026, but they complete the answer: every characteristic of an ideal solution is easiest to remember beside what a non-ideal one does instead.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcso-ideal",
      name: "Ideal solutions and the two kinds of deviation",
      intuition:
        "Mix two liquids whose molecules pull on each other just as they pull on their own kind. Nothing changes for any molecule: no heat comes out or goes in, the volumes simply add, and each vapour pressure follows Raoult's law. If the new A-B pulls are weaker, each molecule finds it easier to leave, and the mixture's vapour pressure ends up above the Raoult line; if they are stronger, it ends up below.",
      definition:
        "- **Ideal solution:** obeys Raoult's law over the entire range of concentration, \\(p_i = x_i\\,p_i^{\\circ}\\) for each component.\n" +
        "- Two more marks of an ideal solution: \\(\\Delta_{\\text{mix}}H = 0\\), so mixing neither takes in nor gives out heat, and \\(\\Delta_{\\text{mix}}V = 0\\), so the volumes of the two liquids simply add.\n" +
        "- Why: in the mixture, each A-B attraction is about as strong as the A-A and B-B attractions it replaces. Few solutions are perfectly ideal; some come close.\n" +
        "- **Non-ideal solution:** one that fails Raoult's law somewhere in the range of compositions. If its vapour pressure comes out above the Raoult value the deviation is positive; below it, negative.\n" +
        "- **Azeotropes:** binary mixtures with the same composition in the liquid and vapour, boiling at a constant temperature, so they cannot be separated by fractional distillation. A large positive deviation gives a minimum boiling azeotrope (ethanol and water, about 95% ethanol by volume); a large negative deviation gives a maximum boiling azeotrope (about 68% nitric acid and 32% water by mass, boiling at 393.5 K).",
      table: {
        columns: ["Point", "Ideal solution", "Positive deviation", "Negative deviation"],
        rows: [
          {
            cells: ["Raoult's law", "Obeyed over the entire range of concentration", "Not obeyed", "Not obeyed"],
            noteAmber: "Board 2026 asked what an ideal solution is and its characteristics.",
            pyqExampleId: "e247ede4-caf5-4f36-99c3-345a2e8e1d15",
          },
          { cells: ["A-B attractions compared with A-A and B-B", "Nearly equal", "Weaker", "Stronger"] },
          { cells: ["Vapour pressure", "As Raoult's law predicts", "Higher than predicted", "Lower than predicted"] },
          { cells: ["Examples", "Benzene and toluene; n-hexane and n-heptane; bromoethane and chloroethane", "Ethanol and acetone; carbon disulphide and acetone", "Phenol and aniline; chloroform and acetone"] },
          { cells: ["Reason in the example", "The attractions barely change on mixing", "Acetone breaks some hydrogen bonds between ethanol molecules", "Chloroform forms a hydrogen bond with acetone; phenol's H bonds to the N of aniline"] },
        ],
      },
      selfCheckExample: {
        prompt: "When liquids X and Y are mixed, the vapour pressure of the mixture is found to be lower than Raoult's law predicts at every composition. What does this tell you about the X-Y attractions?",
        steps: [
          "Lower vapour pressure means molecules escape less easily from the mixture.",
          "So X-Y attractions are stronger than X-X and Y-Y attractions: a negative deviation.",
        ],
        answer: "The X-Y attractions are stronger; the solution shows negative deviation",
      },
      practiceSet: [
        { prompt: "Write the two thermodynamic conditions an ideal solution satisfies.", answer: "\\(\\Delta_{\\text{mix}}H = 0\\) and \\(\\Delta_{\\text{mix}}V = 0\\)" },
        { prompt: "Name a pair of liquids that forms a nearly ideal solution.", answer: "Benzene and toluene (or n-hexane and n-heptane, or bromoethane and chloroethane)" },
        { prompt: "What kind of azeotrope do solutions with a large positive deviation form?", answer: "A minimum boiling azeotrope" },
      ],
      pyqExampleId: "e247ede4-caf5-4f36-99c3-345a2e8e1d15",
      traps: [
        {
          title: "Leaving out 'over the entire range'",
          body: "Obeying Raoult's law at one composition is not enough. An ideal solution obeys it at EVERY composition; say so in the definition.",
        },
        {
          title: "Characteristics without the mixing conditions",
          body: "For 'characteristics of an ideal solution', write zero enthalpy of mixing, zero volume of mixing and equal A-B attractions, each with its meaning, plus one example pair.",
        },
      ],
    },
  ],
};
