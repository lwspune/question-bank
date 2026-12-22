import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_HA_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties",
  title: "Physical Properties: Boiling Point, Melting Point, Density, Solubility",
  oneLineDefinition:
    "Haloalkanes boil higher than hydrocarbons of similar mass; for one alkyl group RI > RBr > RCl > RF; branching lowers the boiling point; the para dihalobenzene melts highest; bromo, iodo and polychloro compounds are denser than water; haloalkanes barely dissolve in water.",
  whyItMatters:
    "1 question: a 2025 MCQ asked the correct order of melting points of the three isomeric dichlorobenzenes. The facts on this page are short, so they suit a 1-mark MCQ or a fill in the blank.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacha-physical-props",
      name: "Boiling point, melting point, density and solubility",
      intuition:
        "How tightly molecules hold each other decides how much heat they need to boil. A bigger halogen has more electrons, so the van der Waals pull is stronger. A branched molecule is rounder and touches its neighbours over a smaller area, so it boils lower. Melting is different: it also depends on how neatly the molecules pack in the solid, and a symmetrical molecule packs best.",
      definition:
        "- **Higher than the hydrocarbon:** haloalkanes are polar and heavier, so dipole-dipole and van der Waals forces are stronger and they boil higher.\n" +
        "- **Same alkyl group:** boiling point RI > RBr > RCl > RF, following the size and mass of the halogen.\n" +
        "- **Branching:** among isomers, more branching means a lower boiling point. Of the three isomeric bromobutanes, 2-bromo-2-methylpropane boils lowest.\n" +
        "- **Dihalobenzenes:** the o, m and p isomers boil at nearly the same temperature, but the **para isomer melts highest**, because its symmetry fits the crystal lattice better.\n" +
        "- **Density:** bromo, iodo and polychloro derivatives of hydrocarbons are heavier than water. Density rises with the number of carbon atoms, the number of halogen atoms and the atomic mass of the halogen.\n" +
        "- **Solubility:** haloalkanes are only very slightly soluble in water. The energy released when they attract water molecules is less than the energy needed to break the hydrogen bonds between water molecules. They dissolve well in organic solvents.",
      table: {
        columns: ["Compound", "Density (g/mL)", "Floats on water or sinks"],
        rows: [
          { cells: ["1-Chloropropane", "0.89", "Floats"] },
          { cells: ["1-Bromopropane", "1.335", "Sinks"] },
          { cells: ["1-Iodopropane", "1.747", "Sinks"] },
          { cells: ["Dichloromethane", "1.336", "Sinks"] },
          { cells: ["Chloroform", "1.489", "Sinks"] },
          { cells: ["Carbon tetrachloride", "1.595", "Sinks"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Arrange 1-iodopropane, 1-chloropropane and 1-bromopropane in increasing order of density, and say which of them floats on water.",
        steps: [
          "The alkyl group is the same, so density follows the atomic mass of the halogen: Cl < Br < I.",
          "Densities: 0.89, 1.335 and 1.747 g/mL. Only the first is below 1 g/mL, the density of water.",
        ],
        answer: "1-Chloropropane < 1-bromopropane < 1-iodopropane; 1-chloropropane floats",
      },
      practiceSet: [
        { prompt: "Arrange in increasing boiling point: 1-bromobutane, 2-bromo-2-methylpropane, 2-bromobutane.", answer: "2-Bromo-2-methylpropane < 2-bromobutane < 1-bromobutane (more branching, lower boiling point)" },
        { prompt: "Which boils higher, iodoethane or chloroethane?", answer: "Iodoethane: the larger iodine gives stronger van der Waals forces" },
        { prompt: "Why do haloalkanes dissolve only very slightly in water?", answer: "The energy released by their attraction to water is less than that needed to break the hydrogen bonds of water" },
        { prompt: "Fill in the blank: bromo, iodo and polychloro derivatives of hydrocarbons are __________ than water.", answer: "Heavier (denser)" },
      ],
      pyqExampleId: "530112ec-eb36-4308-aac4-f245e40e09c2",
      traps: [
        {
          title: "Boiling point ordered by electronegativity",
          body: "Fluorine is the most electronegative halogen, yet the alkyl fluoride boils LOWEST. The order follows the size of the halogen: RI highest, RF lowest.",
        },
        {
          title: "Melting point read as boiling point",
          body: "The three dichlorobenzenes BOIL at nearly the same temperature; their MELTING points differ, and the para isomer is highest. In a melting point MCQ the hurried pick puts meta second; ortho melts above meta.",
        },
        {
          title: "Every haloalkane sinks",
          body: "Only bromo, iodo and polychloro compounds are heavier than water. A monochloro compound such as 1-chloropropane is lighter and floats.",
        },
      ],
    },
  ],
};
