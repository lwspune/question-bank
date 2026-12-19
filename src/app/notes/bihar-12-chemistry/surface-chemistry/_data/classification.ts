import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Colloids",
  title: "Classifying Colloids: Phases, Lyophilic and Lyophobic",
  oneLineDefinition:
    "Colloids are classed by the physical state of the dispersed phase and medium (aerosol, sol, gel, emulsion, foam), and by how the particles get on with the medium: lyophilic (solvent loving, like gum) or lyophobic (solvent hating, like gold sol).",
  whyItMatters:
    "3 questions, all MCQs: one from 2024 and two from 2026. They ask which substance is a lyophilic colloid (2024), what smoke is, and what butter is an example of (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-colloid-types",
      name: "Types of colloid by phase and by affinity",
      intuition:
        "Name the dispersed phase first and the medium second. Smoke is solid specks in air; fog is liquid drops in air; milk is fat drops in water. Two gases never make a colloid because they mix completely.",
      definition:
        "- **Aerosol:** solid in gas (smoke, dust) or liquid in gas (fog, mist, clouds).\n" +
        "- **Sol:** solid in liquid (paints, gold sol). **Gel:** liquid in solid (butter, cheese, jellies). **Emulsion:** liquid in liquid (milk). **Foam:** gas in liquid (froth, whipped cream).\n" +
        "- Gas in gas is never a colloid.\n" +
        "- **Lyophilic:** form easily by mixing, stable, reversible: gum, gelatin, starch.\n" +
        "- **Lyophobic:** need special methods, unstable, irreversible: metal sols, sulphide sols.",
      table: {
        columns: ["Dispersed phase", "Medium", "Name", "Examples"],
        rows: [
          { cells: ["Solid", "Gas", "Aerosol", "Smoke, dust"] },
          { cells: ["Liquid", "Gas", "Aerosol", "Fog, mist"] },
          { cells: ["Solid", "Liquid", "Sol", "Paints, gold sol"] },
          { cells: ["Liquid", "Solid", "Gel", "Butter, cheese, jelly"] },
          { cells: ["Liquid", "Liquid", "Emulsion", "Milk"] },
        ],
      },
      practiceSet: [
        { prompt: "What is fog an example of?", answer: "Liquid dispersed in gas (an aerosol)" },
        { prompt: "Is a gold sol lyophilic or lyophobic?", answer: "Lyophobic" },
        { prompt: "What are the dispersed phase and medium in whipped cream?", answer: "Gas in liquid (a foam)" },
      ],
      pyqExampleId: "8c017097-2cf7-4cd0-abbd-7f5506004a26",
      traps: [
        {
          title: "Smoke as gas in solid",
          body: "In smoke the solid carbon particles are DISPERSED in the gas: solid in gas, not gas in solid.",
        },
        {
          title: "Milk or blood as lyophilic",
          body: "The textbook lyophilic examples are gum, gelatin and starch in water. Milk is an emulsion and fog an aerosol.",
        },
      ],
    },
  ],
};
