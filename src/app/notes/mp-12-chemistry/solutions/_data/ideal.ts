import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_SO_IDEAL_NOTE: SubtopicNote = {
  subtopicName: "Ideal and Non-ideal Solutions",
  title: "Ideal and Non-ideal Solutions and Azeotropes",
  oneLineDefinition:
    "An ideal solution obeys Raoult's law over the entire range of concentration; a non-ideal one does not, and its vapour pressure is either higher (positive deviation) or lower (negative deviation) than the law predicts.",
  whyItMatters:
    "1 question, a 2025 true or false: solutions that obey Raoult's law over the entire range of concentrations are ideal solutions. The phrase 'entire range' is what makes it true, and the same distinction is the base of a written answer on deviations.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcso-raoult-obeyed",
      name: "Ideal solutions and the two kinds of deviation",
      intuition:
        "Think of how strongly the molecules hold one another. If an A molecule holds a B just as it holds another A, mixing changes nothing and Raoult's law holds. If the A-B hold is weaker, molecules escape more easily and the vapour pressure rises; if it is stronger, they are held back and it falls.",
      definition:
        "- **Ideal solution:** obeys Raoult's law over the ENTIRE range of concentration. Also \\(\\Delta_{\\text{mix}}H = 0\\) (no heat absorbed or evolved) and \\(\\Delta_{\\text{mix}}V = 0\\) (volumes simply add). A perfectly ideal solution is rare.\n" +
        "- **Non-ideal solution:** does not obey Raoult's law over the entire range.\n" +
        "- **Positive deviation:** A-B attractions weaker than A-A and B-B. Ethanol and acetone: acetone breaks some of ethanol's hydrogen bonds. Carbon disulphide and acetone also deviate positively.\n" +
        "- **Negative deviation:** A-B attractions stronger. Phenol and aniline (a hydrogen bond between phenol's proton and aniline's nitrogen); chloroform and acetone (chloroform hydrogen bonds to acetone).\n" +
        "- **Azeotrope:** a binary mixture with the same composition in liquid and vapour that boils at a constant temperature, so fractional distillation cannot separate it.",
      table: {
        columns: ["Point", "Ideal solution", "Positive deviation", "Negative deviation"],
        rows: [
          { cells: ["Raoult's law", "Obeyed at every concentration", "Vapour pressure higher than predicted", "Vapour pressure lower than predicted"], pyqExampleId: "32fab010-43d9-484c-97d8-294249bb7cc5", noteAmber: "Board 2025 asked this as a true or false." },
          { cells: ["A-B attractions", "Nearly equal to A-A and B-B", "Weaker than A-A and B-B", "Stronger than A-A and B-B"] },
          { cells: ["Escaping tendency", "Same as in the pure liquids", "Increased", "Decreased"] },
          { cells: ["Examples", "n-Hexane and n-heptane; bromoethane and chloroethane; benzene and toluene", "Ethanol and acetone; carbon disulphide and acetone", "Phenol and aniline; chloroform and acetone"] },
          { cells: ["Azeotrope when the deviation is large", "Not formed", "Minimum boiling: ethanol and water, about 95% ethanol by volume", "Maximum boiling: nitric acid and water, 68% nitric acid by mass, boiling at 393.5 K"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: chloroform and acetone form an ideal solution.", answer: "False. Chloroform forms a hydrogen bond with acetone, so the solution shows negative deviation" },
        { prompt: "What are the enthalpy of mixing and the volume of mixing for an ideal solution?", answer: "Both are zero" },
        { prompt: "Why can the ethanol and water azeotrope not be made purer by fractional distillation?", answer: "At the azeotropic composition the liquid and the vapour have the same composition, so no further separation occurs" },
      ],
      pyqExampleId: "32fab010-43d9-484c-97d8-294249bb7cc5",
      traps: [
        {
          title: "Ideal at one concentration",
          body: "Many solutions obey Raoult's law when very dilute. Only one that obeys it over the ENTIRE range of concentration is called ideal.",
        },
        {
          title: "Swapping the azeotrope types",
          body: "Positive deviation raises the vapour pressure, so the mixture boils LOWER: a minimum boiling azeotrope. Negative deviation gives a maximum boiling azeotrope.",
        },
        {
          title: "Every hydrogen-bonded pair as negative",
          body: "Ask whether mixing MAKES or BREAKS hydrogen bonds. Acetone breaks ethanol's (positive deviation); chloroform forms a new one with acetone (negative deviation).",
        },
      ],
    },
  ],
};
