import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CC_HOMOLOGOUS_NOTE: SubtopicNote = {
  subtopicName: "Homologous Series and Nomenclature",
  title: "Functional Groups, Homologous Series and Naming",
  oneLineDefinition:
    "A functional group gives a carbon compound its properties; compounds with the same group that differ by a CH₂ unit form a homologous series; and a name is built from the carbon count plus the group's prefix or suffix.",
  whyItMatters:
    "6 questions, the biggest page in this chapter. Names or structural formulas came in 2023 (four alkanes with their structures), 2025 (the first four hydrocarbons, and naming three given compounds) and 2026 (structures of chloropropane, propanol and ethanol). 2023 also asked one example each of an aldehyde and a carboxylic acid, and a 2024 MCQ asked the group in butanone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtscc-groups",
      name: "Functional groups",
      intuition:
        "A long chain of carbons and hydrogens is the plain body of a molecule. The functional group is the small part fixed on it that decides how it reacts, the way a tool's tip decides whether it is a screwdriver or a drill.",
      definition:
        "- A **functional group** is an atom or a group of atoms (such as -OH or -CHO) that takes the place of a hydrogen in a hydrocarbon. It gives the compound its special properties, whatever the length of the chain.\n" +
        "- **Aldehyde** (-CHO): the C=O carbon also holds a hydrogen, so it sits at the **end** of the chain.\n" +
        "- **Ketone** (>C=O): the C=O carbon is joined to two other carbons, so it sits **inside** the chain. The smallest ketone needs three carbons.\n" +
        "- **Carboxylic acid** (-COOH): C=O and -OH on the same end carbon.",
      table: {
        columns: ["Class", "Group", "In the name", "Example"],
        rows: [
          { cells: ["Haloalkane", "-Cl or -Br", "Prefix chloro- or bromo-", "Bromoethane, CH₃CH₂Br"] },
          { cells: ["Alcohol", "-OH", "Suffix -ol", "Propanol, CH₃CH₂CH₂OH"] },
          { cells: ["Aldehyde", "-CHO", "Suffix -al", "Propanal, CH₃CH₂CHO"] },
          {
            cells: ["Ketone", ">C=O, between two carbons", "Suffix -one", "Butanone, CH₃COCH₂CH₃"],
            noteAmber: "Board 2024 MCQ: butanone carries the ketone group.",
            pyqExampleId: "56873e72-dca9-4a10-8051-9269a377ea58",
          },
          { cells: ["Carboxylic acid", "-COOH", "Suffix -oic acid", "Propanoic acid, CH₃CH₂COOH"] },
        ],
      },
      practiceSet: [
        { prompt: "To which class does CH₃CH₂CH₂OH belong?", answer: "Alcohol (group -OH): propanol" },
        { prompt: "Which functional group is present in propanal?", answer: "Aldehyde, -CHO" },
        { prompt: "Name the class of the compound CH₃CH₂Br.", answer: "Haloalkane (a bromo compound): bromoethane" },
      ],
      pyqExampleId: "4d8cbbb0-507f-4ed4-968f-cac9838ebb75",
      traps: [
        {
          title: "-al and -ol mixed up",
          body: "Ethanal (-CHO) is an aldehyde and ethanol (-OH) is an alcohol. The names differ by one letter, so read the ending slowly.",
        },
        {
          title: "A ketone with too few carbons",
          body: "The C=O of a ketone must have a carbon on each side. A ketone therefore needs at least three carbons: propanone, CH₃COCH₃, is the first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtscc-series",
      name: "Homologous series",
      intuition:
        "A homologous series is like a staircase. Every step has the same shape (the same functional group) and each step is higher than the last by the same amount, one CH₂ unit.",
      definition:
        "- A **homologous series** is a family of carbon compounds with the **same functional group**, in which each member differs from the next by a **-CH₂- unit**.\n" +
        "- All members fit **one general formula**: alkanes \\(\\text{C}_n\\text{H}_{2n+2}\\), alkenes \\(\\text{C}_n\\text{H}_{2n}\\).\n" +
        "- Next members differ in molecular mass by **14 u**, the mass of CH₂.\n" +
        "- **Chemical properties** stay similar, because the functional group decides them.\n" +
        "- **Physical properties** change step by step: melting and boiling points rise as the molecular mass rises.\n" +
        "- First four alkanes: methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.",
      formula: {
        label: "Mass of one CH₂ step",
        latex: "\\text{CH}_2 = 12 + 2 \\times 1 = 14\\ \\text{u}",
      },
      authoredExample: {
        prompt: "The first member of the alkene series is C₂H₄. Write the next two members and their molecular masses (C = 12 u, H = 1 u).",
        steps: [
          "Add one CH₂ each time: C₂H₄, then C₃H₆, then C₄H₈.",
          "C₂H₄ = 2 × 12 + 4 × 1 = 28 u. C₃H₆ = 36 + 6 = 42 u. C₄H₈ = 48 + 8 = 56 u.",
          "Each step adds 14 u, and every member keeps one C=C double bond, so all fit CₙH₂ₙ.",
        ],
        answer: "Propene C₃H₆ (42 u) and butene C₄H₈ (56 u), each 14 u more than the one before",
      },
      practiceSet: [
        { prompt: "Write the name and formula of the fifth member of the alkane series.", answer: "Pentane, C₅H₁₂" },
        { prompt: "Are CH₃OH and C₂H₅OH members of the same homologous series?", answer: "Yes: both are alcohols and they differ by one CH₂ unit" },
        { prompt: "Why do members of one homologous series have similar chemical properties?", answer: "They have the same functional group, which decides the chemical properties" },
      ],
      pyqExampleId: "cf28f382-0ec0-4d62-a61f-d761df088f0a",
      traps: [
        {
          title: "A table with the structural formula missing",
          body: "When a question asks for the name, formula and structural formula, give all three. The structural formula shows how the atoms are joined, for example CH₃-CH₂-CH₃ for propane.",
        },
        {
          title: "Physical and chemical properties swapped",
          body: "Down a series the CHEMICAL properties stay similar, while PHYSICAL properties such as boiling point change gradually.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtscc-names-structures",
      name: "Names and structural formulas",
      intuition:
        "A name is a short code. The first part tells you how many carbons, the ending tells you which group. Read the code forwards to name a compound, or backwards to draw it.",
      definition:
        "- **Word root** from the number of carbons in the chain (count the carbon inside -CHO or -COOH too): meth 1, eth 2, prop 3, but 4, pent 5.\n" +
        "- **Group:** a halogen is a prefix (chloro-, bromo-). Other groups are a suffix: -ol, -al, -one, -oic acid. A double bond gives -ene and a triple bond -yne.\n" +
        "- If the suffix starts with a vowel, drop the final 'e' of the chain name: propane + one gives propanone.\n" +
        "- **Name to structure:** (1) draw the carbon chain; (2) put the group in its place (an aldehyde or acid group at the end); (3) add hydrogens until every carbon has four bonds.",
      formula: {
        label: "Bonds each atom makes",
        latex: "\\text{C}: 4 \\quad \\text{O}: 2 \\quad \\text{H}: 1 \\quad \\text{Cl or Br}: 1",
      },
      authoredExample: {
        prompt: "Write the structural formulas of (i) butanal and (ii) bromoethane.",
        steps: [
          "Butanal: but- means four carbons and -al means an aldehyde, which sits at the end: C-C-C-CHO.",
          "Fill the hydrogens: \\(\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CHO}\\). The CHO carbon has one H, a double bond to O and one bond to its neighbour: four bonds.",
          "Bromoethane: eth- means two carbons and bromo- puts Br on one of them: \\(\\text{CH}_3-\\text{CH}_2-\\text{Br}\\).",
          "Check: each carbon has four bonds, bromine has one.",
        ],
        answer: "Butanal CH₃-CH₂-CH₂-CHO; bromoethane CH₃-CH₂-Br",
      },
      practiceSet: [
        { prompt: "Name CH₃CH₂CH₂CH₂COOH.", answer: "Pentanoic acid (five carbons, counting the COOH carbon)" },
        { prompt: "Name CH₃CH₂CH₂CH₂Cl.", answer: "Chlorobutane" },
        { prompt: "Write the structural formula of propanone.", answer: "CH₃-CO-CH₃, with the C=O on the middle carbon" },
      ],
      pyqExampleId: "2c053a10-126b-4b2d-8962-1adaac32f361",
      traps: [
        {
          title: "Too many hydrogens on the OH carbon",
          body: "In an alcohol the carbon that carries -OH has one bond used up, so at the end of a chain it holds only two hydrogens (CH₂OH). A third hydrogen would give that carbon five bonds.",
        },
        {
          title: "The final e kept",
          body: "Propane with -ol becomes propanol, not propaneol. With a prefix nothing is dropped: chloro + propane gives chloropropane.",
        },
      ],
    },
  ],
};
