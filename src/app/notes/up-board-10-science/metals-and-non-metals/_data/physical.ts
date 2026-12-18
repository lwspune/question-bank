import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_MN_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Metals and Non-metals",
  title: "Physical Properties of Metals and Non-metals",
  oneLineDefinition:
    "How metals and non-metals differ in lustre, hardness, malleability, ductility, conduction and sonority, and the well-known exceptions to each rule.",
  whyItMatters:
    "7 questions. Six ask for properties of metals and non-metals, two of them at two marks (\"write two properties\") and the rest as short notes or full comparisons (2025 and 2026). A 2025 MCQ asked which metal is a liquid at room temperature.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsmn-compare",
      name: "Metals and non-metals compared",
      intuition:
        "Hammer a copper coin and it flattens; hammer a lump of sulphur and it shatters. Most differences between metals and non-metals can be seen and felt like this, before any chemistry is done.",
      definition:
        "- **Malleable:** can be beaten into thin sheets. Gold and silver are the most malleable metals.\n" +
        "- **Ductile:** can be drawn into thin wires. Gold is the most ductile metal.\n" +
        "- **Sonorous:** gives a ringing sound when struck, which is why school bells are made of metal.\n" +
        "- Silver and copper are the best conductors of heat; lead and mercury are poor conductors of heat.\n" +
        "- Non-metals are solids or gases at room temperature, except bromine, which is a liquid.",
      table: {
        columns: ["Property", "Metals", "Non-metals"],
        rows: [
          { cells: ["Lustre", "Shiny (metallic lustre)", "Dull"] },
          { cells: ["Hardness", "Generally hard", "Generally soft"] },
          { cells: ["Malleability, ductility", "Malleable and ductile", "Brittle: neither"] },
          { cells: ["Heat and electricity", "Good conductors", "Poor conductors"] },
          { cells: ["Sound when struck", "Sonorous", "Not sonorous"] },
          { cells: ["State at room temperature", "Solids", "Solids or gases"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are school bells made of metal?", answer: "Metals are sonorous: they give a ringing sound when struck" },
        { prompt: "Name the two metals that are the best conductors of heat.", answer: "Silver and copper" },
        { prompt: "What happens when a piece of sulphur is hammered? What property does this show?", answer: "It breaks into pieces: non-metals are brittle" },
      ],
      pyqExampleId: "c6d1e825-5c25-456c-854b-3e0e535e465f",
      traps: [
        {
          title: "Properties without the property's name",
          body: "\"Metals can be made into wires\" earns less than \"Metals are ductile: they can be drawn into thin wires\". Name each property, then explain it.",
        },
        {
          title: "Giving only the metal side",
          body: "\"Write properties of metals AND non-metals\" wants both columns, row by row. A list of metal properties alone earns half.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsmn-exceptions",
      name: "The exceptions",
      intuition:
        "Almost every rule in the table above has one famous exception, and examiners love them. Learn the exception with its rule.",
      definition:
        "- Each row below breaks the general rule for its class.\n" +
        "- Gallium and caesium have such low melting points that they melt if kept on the palm.",
      table: {
        columns: ["Rule", "Exception"],
        rows: [
          { cells: ["Metals are solids at room temperature", "Mercury is a liquid"] },
          { cells: ["Metals are hard", "Sodium, potassium and lithium are soft enough to cut with a knife"] },
          { cells: ["Metals have high melting points", "Gallium and caesium melt on the palm"] },
          { cells: ["Non-metals are dull", "Iodine is lustrous"] },
          { cells: ["Non-metals are poor conductors", "Graphite, a form of carbon, conducts electricity"] },
          { cells: ["Non-metals are soft", "Diamond, a form of carbon, is the hardest natural substance"] },
          { cells: ["Non-metals are solids or gases", "Bromine is a liquid"] },
        ],
      },
      practiceSet: [
        { prompt: "Name a non-metal that is lustrous.", answer: "Iodine" },
        { prompt: "Name a non-metal that conducts electricity.", answer: "Graphite" },
        { prompt: "Name a metal that can be cut with a knife.", answer: "Sodium (also potassium or lithium)" },
      ],
      pyqExampleId: "abd093c8-4bbd-403b-9fa6-5bd10d49bce7",
      traps: [
        {
          title: "Mixing up the two liquids",
          body: "Mercury is the liquid METAL; bromine is the liquid NON-METAL. An MCQ on the liquid metal often lists bromine as a trap.",
        },
        {
          title: "Calling graphite a metal",
          body: "Graphite conducts electricity, but it is a form of carbon, a non-metal. It is an exception, not a metal.",
        },
      ],
    },
  ],
};
