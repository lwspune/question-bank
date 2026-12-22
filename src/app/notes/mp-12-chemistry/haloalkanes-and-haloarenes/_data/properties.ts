import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_HA_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties",
  title: "Physical Properties: Boiling Point, Density and Solubility",
  oneLineDefinition:
    "For the same alkyl group the boiling point falls from RI to RBr to RCl to RF, and it falls with branching; bromo, iodo and polychloro compounds are denser than water; haloalkanes barely dissolve in water but mix with organic solvents.",
  whyItMatters:
    "2 questions, both one-mark objective parts: arrange RI, RF, RBr and RCl by boiling point (2025), and true or false, bromo, iodo and polychloro derivatives of hydrocarbons are heavier than water (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcha-boiling",
      name: "Boiling and melting points",
      intuition:
        "Molecules that hold each other more tightly need more heat to boil. A bigger halogen has more electrons, so the van der Waals pull between molecules is stronger. Branching makes a molecule rounder, so neighbours touch over a smaller area and it boils lower.",
      definition:
        "- Haloalkanes boil **higher than the hydrocarbon** of comparable mass: they are polar (dipole-dipole forces) and heavier.\n" +
        "- **Same alkyl group:** RI > RBr > RCl > RF. A larger, heavier halogen means stronger van der Waals forces.\n" +
        "- **More carbon atoms:** the boiling point rises, for example CH₃Cl < C₂H₅Cl < C₃H₇Cl.\n" +
        "- **Isomers:** more branching, lower boiling point. Of the isomeric bromobutanes, 2-bromo-2-methylpropane boils lowest.\n" +
        "- **Dihalobenzenes:** the ortho, meta and para isomers boil at nearly the same temperature, but the **para isomer melts highest**, because its symmetry fits the crystal lattice better.",
      table: {
        columns: ["Pair compared", "Higher boiling point", "Reason"],
        rows: [
          { cells: ["Bromoethane and ethane", "Bromoethane", "Polar and heavier"] },
          { cells: ["1-Chloropropane and 1-chlorobutane", "1-Chlorobutane", "More carbon atoms, larger molecule"] },
          { cells: ["1-Bromobutane and 2-bromo-2-methylpropane", "1-Bromobutane", "Unbranched, larger surface"] },
          { cells: ["o- and p-dichlorobenzene (melting point)", "p-Dichlorobenzene", "Symmetry packs better in the crystal"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange in increasing order of boiling point: bromoform, chloromethane, dibromomethane, bromomethane.",
        steps: [
          "Chloromethane carries the lightest halogen, so it boils lowest.",
          "Among the bromo compounds, more bromine atoms means a heavier molecule and stronger van der Waals forces.",
        ],
        answer: "Chloromethane < bromomethane < dibromomethane < bromoform",
      },
      practiceSet: [
        { prompt: "Which boils higher, isopropyl chloride or 1-chloropropane?", answer: "1-Chloropropane: it is unbranched" },
        { prompt: "Why do haloalkanes boil higher than alkanes of comparable molecular mass?", answer: "They are polar and heavier, so dipole-dipole and van der Waals attractions are stronger" },
        { prompt: "Why does p-dichlorobenzene melt higher than o-dichlorobenzene?", answer: "The symmetric para isomer fits the crystal lattice better" },
      ],
      pyqExampleId: "ce22cb0f-6159-4c3d-b2be-7bae58520d32",
      traps: [
        {
          title: "Ordering by electronegativity",
          body: "Fluorine is the most electronegative halogen, yet the alkyl fluoride boils LOWEST. Boiling point follows the size and mass of the halogen, so the iodide boils highest.",
        },
        {
          title: "Branching raises the boiling point",
          body: "Branching LOWERS it: a rounder molecule has a smaller surface for van der Waals attraction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcha-density",
      name: "Density and solubility",
      intuition:
        "Bromine and iodine atoms are heavy, so a molecule carrying them packs a lot of mass into a small space and sinks in water. Haloalkanes stay out of water because pulling water molecules apart costs more energy than the weak new attractions give back.",
      definition:
        "- **Density:** bromo, iodo and polychloro derivatives of hydrocarbons are **heavier than water**. Density rises with more carbon atoms, more halogen atoms and a heavier halogen.\n" +
        "- A monochloro alkane can be lighter than water: n-C₃H₇Cl has a density of 0.89 g/mL.\n" +
        "- **In water:** very slightly soluble. Energy is needed to break the hydrogen bonds between water molecules, and the new haloalkane-water attractions are weaker, so less energy is given back.\n" +
        "- **In organic solvents:** they dissolve, because the new attractions are about as strong as the ones broken.\n" +
        "- **Colour and smell:** colourless when pure; bromides and iodides become coloured in light; many volatile ones smell sweet.",
      table: {
        columns: ["Compound", "Density (g/mL)", "In water it"],
        rows: [
          { cells: ["n-C₃H₇Cl", "0.89", "Floats"] },
          { cells: ["n-C₃H₇I", "1.747", "Sinks"] },
          { cells: ["CH₂Cl₂", "1.336", "Sinks"] },
          { cells: ["CHCl₃", "1.489", "Sinks"] },
          { cells: ["CCl₄", "1.595", "Sinks"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: 1-chloropropane is heavier than water. Give the reason.", answer: "False: its density, 0.89 g/mL, is less than that of water (1 g/mL)" },
        { prompt: "Arrange CH₂Cl₂, CHCl₃ and CCl₄ in increasing order of density.", answer: "CH₂Cl₂ < CHCl₃ < CCl₄: more chlorine atoms, higher density" },
        { prompt: "Why are alkyl halides, though polar, immiscible with water?", answer: "The attractions they form with water are weaker than the hydrogen bonds between water molecules that must be broken" },
      ],
      pyqExampleId: "add6c209-85ca-48c6-88e3-e272b0bdc945",
      traps: [
        {
          title: "Every halogen compound sinks",
          body: "The rule is for BROMO, IODO and POLYCHLORO compounds. A small monochloro alkane such as 1-chloropropane is lighter than water.",
        },
        {
          title: "Polar, so soluble in water",
          body: "Haloalkanes are polar but cannot replace water's hydrogen bonds, so they are only very slightly soluble. They dissolve well in organic solvents.",
        },
      ],
    },
  ],
};
