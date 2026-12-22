import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SO_IDEAL_NOTE: SubtopicNote = {
  subtopicName: "Ideal and Non-ideal Solutions",
  title: "Ideal Solutions, Deviations from Raoult's Law and Azeotropes",
  oneLineDefinition:
    "An ideal solution obeys Raoult's law over the entire range of concentration with no heat change and no volume change on mixing; a non-ideal solution deviates, and a large deviation can give an azeotrope that boils at constant composition.",
  whyItMatters:
    "2 questions, both from 2026: a Section A MCQ asking which pair forms an ideal solution, and a Section B short answer to define an azeotrope and explain a minimum boiling azeotrope with an example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcso-ideal-pairs",
      name: "Ideal solutions and positive and negative deviations",
      intuition:
        "Two liquids whose molecules look alike, such as two members of the same family of hydrocarbons, hardly notice they have been mixed. Neither holds the other more or less tightly than it holds itself, so nothing changes on mixing. Liquids that pull on one another differently do notice.",
      definition:
        "- **Ideal solution:** obeys Raoult's law over the ENTIRE range of concentration, with \\(\\Delta_{\\text{mix}}H = 0\\) and \\(\\Delta_{\\text{mix}}V = 0\\). This happens when the A-B attractions are nearly equal to the A-A and B-B attractions.\n" +
        "- Examples of nearly ideal solutions: n-hexane and n-heptane, bromoethane and chloroethane, benzene and toluene.\n" +
        "- **Positive deviation:** A-B attractions weaker, so molecules escape more easily and the vapour pressure is HIGHER than Raoult's law predicts. Example: ethanol and acetone, where acetone breaks some of ethanol's hydrogen bonds; carbon disulphide and acetone.\n" +
        "- **Negative deviation:** A-B attractions stronger, so the vapour pressure is LOWER. Examples: phenol and aniline, chloroform and acetone (chloroform forms a hydrogen bond with acetone).\n" +
        "- **In an MCQ,** look for two liquids of the same kind and nearly the same polarity: that is the ideal pair.",
      table: {
        columns: ["Point", "Ideal", "Positive deviation", "Negative deviation"],
        rows: [
          { cells: ["Raoult's law", "Obeyed at every concentration", "Not obeyed: vapour pressure above the law", "Not obeyed: vapour pressure below the law"], pyqExampleId: "8c1888ee-e1f2-43cb-8913-ec4656b1b5c8", noteAmber: "Board 2026 asked which mixture is ideal." },
          { cells: ["Attraction between unlike molecules", "About the same as between like ones", "Weaker than between like ones", "Stronger than between like ones"] },
          { cells: ["Heat and volume on mixing", "No heat change and no volume change", "Not zero", "Not zero"] },
          { cells: ["Examples", "Benzene and toluene; n-hexane and n-heptane", "Ethanol and acetone; carbon disulphide and acetone", "Phenol and aniline; chloroform and acetone"] },
        ],
      },
      practiceSet: [
        { prompt: "Do bromoethane and chloroethane form an ideal or a non-ideal solution?", answer: "A nearly ideal solution: the two molecules are alike, so the attractions hardly change on mixing" },
        { prompt: "What are the enthalpy of mixing and the volume of mixing of an ideal solution?", answer: "Both are zero" },
        { prompt: "Why does a mixture of phenol and aniline show a negative deviation?", answer: "A hydrogen bond forms between phenol and aniline, so unlike molecules attract more strongly and the vapour pressure falls" },
      ],
      pyqExampleId: "8c1888ee-e1f2-43cb-8913-ec4656b1b5c8",
      traps: [
        {
          title: "Picking a hydrogen-bonded pair as ideal",
          body: "Acetone with chloroform, acetone with ethanol, and phenol with aniline all change their hydrogen bonding on mixing, so none of them is ideal. Two alike hydrocarbons are the safe ideal answer.",
        },
        {
          title: "Ideal only when dilute",
          body: "Almost any solution follows Raoult's law when it is very dilute. 'Ideal' needs the law to hold over the WHOLE range of composition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcso-azeotrope-kinds",
      name: "Azeotropes: minimum boiling and maximum boiling",
      intuition:
        "Fractional distillation works because the vapour has more of one liquid than the boiling mixture has. At an azeotrope the vapour and the liquid carry exactly the same mixture, so distilling again gives the same thing back and separation stops.",
      definition:
        "- **Azeotrope:** a binary mixture that has the same composition in the liquid and the vapour phase and boils at a constant temperature, so its components cannot be separated by fractional distillation.\n" +
        "- **Minimum boiling azeotrope:** formed by solutions with a LARGE POSITIVE deviation from Raoult's law. At one composition the vapour pressure is highest, so the boiling point is lowest.\n" +
        "- Example: ethanol and water. Fractional distillation of the mixture from fermented sugars stops at about 95% ethanol by volume.\n" +
        "- **Maximum boiling azeotrope:** formed by solutions with a LARGE NEGATIVE deviation. Example: nitric acid and water, about 68% nitric acid and 32% water by mass, boiling at 393.5 K.\n" +
        "- **For the short answer:** write the definition, say which deviation causes the minimum boiling type, and give the ethanol and water example with its composition.",
      table: {
        columns: ["Point", "Minimum boiling azeotrope", "Maximum boiling azeotrope"],
        rows: [
          { cells: ["Deviation from Raoult's law", "Large positive", "Large negative"], pyqExampleId: "fd403285-1ade-4456-950d-dd0ad0a5a934", noteAmber: "Board 2026 asked the definition and the minimum boiling kind." },
          { cells: ["Vapour pressure at the azeotropic composition", "Highest of all compositions", "Lowest of all compositions"] },
          { cells: ["Boiling point at that composition", "Lowest", "Highest"] },
          { cells: ["Example from the book", "Ethanol and water, about 95% ethanol by volume", "Nitric acid and water, about 68% nitric acid by mass"] },
        ],
      },
      practiceSet: [
        { prompt: "Which kind of deviation from Raoult's law gives a maximum boiling azeotrope?", answer: "A large negative deviation" },
        { prompt: "Why can fractional distillation not give pure nitric acid from its azeotrope with water?", answer: "At the azeotropic composition the liquid and the vapour have the same composition, so distillation does not change it" },
        { prompt: "Name the maximum boiling azeotrope taught in the book and its boiling point.", answer: "Nitric acid and water (about 68% nitric acid by mass), boiling at 393.5 K" },
      ],
      pyqExampleId: "fd403285-1ade-4456-950d-dd0ad0a5a934",
      traps: [
        {
          title: "Positive deviation with maximum boiling",
          body: "A positive deviation RAISES the vapour pressure, and a higher vapour pressure means a LOWER boiling point. So positive deviation goes with the minimum boiling azeotrope.",
        },
        {
          title: "A definition missing the separation point",
          body: "Say both parts: the same composition in liquid and vapour, and so no separation by fractional distillation. Leaving one out costs a part of the mark.",
        },
        {
          title: "No example in an 'explain with example'",
          body: "The question asks for an example, and the example carries marks. Name ethanol and water and give its composition.",
        },
      ],
    },
  ],
};
