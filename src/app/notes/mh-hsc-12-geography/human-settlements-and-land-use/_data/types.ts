import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_HS_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Settlements",
  title: "Types of Settlements: Spacing, Rural and Urban",
  oneLineDefinition:
    "The four types of settlement by the spacing of houses, compact against dispersed, and the difference between rural and urban settlements.",
  whyItMatters:
    "Eight questions, three from board papers: distinguish nucleated from dispersed (2024) and rural from urban settlements (2026), and the odd type out by spacing (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscghs-spacing-types",
      name: "Types by spacing of houses",
      intuition:
        "In some villages every house touches the next; in others the farms stand far apart. The gap between houses is what sorts settlements into types.",
      definition:
        "Settlements range from a **hamlet** to a **metropolitan city**. On the basis of **spacing between houses**, there are four types:\n\n" +
        "1. **Compact, clustered or nucleated:** houses close together in one compact group.\n" +
        "2. **Semi-clustered or fragmented.**\n" +
        "3. **Dispersed:** houses spread widely apart, singly or in small groups.\n" +
        "4. **Isolated:** a single house or farmstead standing alone.\n\n" +
        "**Type** is a category with common features; **pattern** is the regular form in which settlements are arranged. A compact settlement is a type, while a linear settlement is a pattern, and a linear settlement may be compact or dispersed.",
      table: {
        columns: ["Basis", "Nucleated (compact)", "Dispersed"],
        rows: [
          { cells: ["Spacing of houses", "Close together", "Widely apart"], pyqExampleId: "5d20c309-965d-40cb-b6d8-fd389b80d501" },
          { cells: ["Favoured by", "Security, scarce water, fertile plains", "Scattered farmland, hilly or forested land"] },
          { cells: ["Social contact", "Strong, shared services", "Weak, few shared services"] },
        ],
      },
      pyqExampleId: "5d20c309-965d-40cb-b6d8-fd389b80d501",
      selfCheckExample: {
        prompt: "Compact, dispersed, isolated, regional: which is not a type of settlement by spacing?",
        steps: ["Compact, semi-clustered, dispersed and isolated are the four types by spacing."],
        answer: "Regional.",
      },
      practiceSet: [
        { prompt: "Give another name for a compact settlement.", answer: "Clustered or nucleated settlement" },
        { prompt: "Is a linear settlement a type or a pattern?", answer: "A pattern" },
      ],
      traps: [
        {
          title: "Draw the spacing, not the pattern",
          body: "A diagram of a **compact** settlement shows houses touching in one group; a **dispersed** one shows houses scattered far apart over fields. Label houses, fields and roads.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscghs-rural-urban-settlement",
      name: "Rural and urban settlements",
      intuition:
        "A village mostly farms and is small; a town mostly makes, trades and serves, and is larger and packed tighter.",
      definition:
        "By their **functions**, settlements are **rural** or **urban**. Unlike rural settlements, urban settlements are generally **compact and larger**.\n\n" +
        "- **Rural:** small in size and population; mainly **primary activities**; land use revolves around **agriculture**.\n" +
        "- **Urban:** larger and denser; mainly **secondary and tertiary** activities; land use revolves around **residence and economic activities**.",
      table: {
        columns: ["Basis", "Rural settlement", "Urban settlement"],
        rows: [
          { cells: ["Size and population", "Small", "Large"], pyqExampleId: "6b242bb3-5a5b-453e-8570-ae24f9706c91" },
          { cells: ["Main occupation", "Primary activities", "Secondary and tertiary activities"] },
          { cells: ["Land use", "Agriculture", "Residential, commercial, industrial"] },
          { cells: ["Density", "Low", "High, compact"] },
        ],
      },
      pyqExampleId: "6b242bb3-5a5b-453e-8570-ae24f9706c91",
      selfCheckExample: {
        prompt: "On what basis are settlements divided into rural and urban?",
        steps: ["The division looks at what people in the settlement do."],
        answer: "On the basis of their functions.",
      },
      practiceSet: [
        { prompt: "Which are generally larger and more compact, rural or urban settlements?", answer: "Urban settlements" },
        { prompt: "Name the main activity in a rural settlement.", answer: "Agriculture and other primary activities" },
      ],
      traps: [
        {
          title: "Same basis on both sides",
          body: "Distinguish rural and urban settlements point by point: **size, occupation, land use, density**. Listing rural points and then unrelated urban points loses marks.",
        },
      ],
    },
  ],
};
