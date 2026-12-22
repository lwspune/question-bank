import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RD_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Resources",
  title: "Types of Resources",
  oneLineDefinition:
    "A resource is anything around us that we can use to meet our needs, and resources are grouped by origin, exhaustibility, ownership and status of development.",
  whyItMatters:
    "2 questions. The 2023 paper asked, for 2 marks, to define renewable and non-renewable resources. The 2026 paper asked, as a one-mark MCQ, which of petrol, coal, minerals and water is not non-renewable.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxrd-renewable",
      name: "What a resource is: renewable and non-renewable",
      intuition:
        "A river can fill up again after every monsoon, but a coal mine, once dug out, stays empty for millions of years. That is the whole difference: one kind of resource refills in our lifetime, the other does not.",
      definition:
        "- **Resource:** anything in our environment that can meet our needs, provided it is **technologically accessible, economically feasible and culturally acceptable**.\n" +
        "- Resources are not free gifts of nature. People turn the things around them into resources, so human beings are themselves part of resources.\n" +
        "- **Renewable (replenishable) resources** can be renewed or reproduced by physical, chemical or mechanical processes: solar and wind energy, water, forests and wildlife.\n" +
        "- **Non-renewable resources** form over a very long geological time, millions of years. Minerals and fossil fuels are examples.\n" +
        "- Some non-renewable resources, like metals, can be recycled. Others, like fossil fuels, cannot be recycled and are used up.",
      formula: {
        label: "Three tests a thing must pass to be a resource",
        latex: "\\text{technologically accessible} + \\text{economically feasible} + \\text{culturally acceptable}",
      },
      authoredExample: {
        prompt: "When can a thing in our environment be called a resource?",
        steps: [
          "It must be able to satisfy our needs.",
          "We must have the technology to reach and use it.",
          "Using it must be affordable (economically feasible).",
          "Society must accept its use (culturally acceptable).",
        ],
        answer: "When it can meet our needs and is technologically accessible, economically feasible and culturally acceptable.",
      },
      selfCheckExample: {
        prompt: "Give one non-renewable resource that can be recycled and one that cannot.",
        steps: ["Metals can be melted and used again, so they are recyclable.", "Fossil fuels such as coal are burnt and used up, so they cannot be recycled."],
        answer: "Recyclable: a metal such as iron; not recyclable: a fossil fuel such as coal.",
      },
      practiceSet: [
        { prompt: "Name two renewable resources.", answer: "Solar energy and forests (also wind energy, water, wildlife)" },
        { prompt: "Are resources free gifts of nature?", answer: "No. Human activity turns natural things into resources." },
        { prompt: "How long do minerals take to form?", answer: "Millions of years (a very long geological time)" },
      ],
      pyqExampleId: "b521a589-ba87-4fe3-b7d1-bd0b36c27cde",
      traps: [
        {
          title: "Defining with examples only",
          body: "A 2-mark definition needs the meaning first (renewed by natural processes, or formed over millions of years and used up), then an example. Examples alone lose a mark.",
        },
        {
          title: "Every non-renewable resource is lost for ever",
          body: "Metals are non-renewable but recyclable. Fossil fuels are the ones that cannot be recycled.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxrd-four-bases",
      name: "Four ways to classify resources",
      intuition:
        "The same resource can sit in four groups at once, like a student who is in a class, a house, a sports team and a club. A forest is biotic, renewable, often national, and developed or potential depending on how it is used.",
      definition:
        "- **Origin:** biotic (from living things) or abiotic (from non-living things).\n" +
        "- **Exhaustibility:** renewable or non-renewable.\n" +
        "- **Ownership:** individual, community, national and international.\n" +
        "- **Status of development:** potential, developed stock and reserves.\n" +
        "- In an MCQ on renewable and non-renewable resources, ask one question of each option: can nature refill it within a human lifetime?",
      table: {
        columns: ["Basis", "Groups", "Examples"],
        rows: [
          { cells: ["Origin", "Biotic and abiotic", "Biotic: forests, animals, fisheries; abiotic: rocks, metals"] },
          {
            cells: ["Exhaustibility", "Renewable and non-renewable", "Renewable: water, wind, solar energy; non-renewable: coal, petroleum, minerals"],
            noteAmber: "Board 2026 asked which option is not non-renewable: water, because the water cycle refills it.",
          },
          { cells: ["Ownership", "Individual, community, national, international", "A farmer's own land; a village grazing ground"] },
          { cells: ["Status of development", "Potential, developed stock, reserves", "Known resources not yet used fully are potential"] },
        ],
      },
      selfCheckExample: {
        prompt: "On what four bases are resources classified?",
        steps: ["The book names origin, exhaustibility, ownership and status of development."],
        answer: "Origin, exhaustibility, ownership and status of development.",
      },
      practiceSet: [
        { prompt: "Is a herd of cattle a biotic or an abiotic resource?", answer: "Biotic" },
        { prompt: "Into which groups are resources divided by ownership?", answer: "Individual, community, national and international" },
        { prompt: "Is wind energy renewable or non-renewable?", answer: "Renewable" },
      ],
      pyqExampleId: "c0b15b3c-989c-4ebc-a726-5aa372a3a0d7",
      traps: [
        {
          title: "Reading past the double negative",
          body: "\"Not a non-renewable resource\" means a renewable one. Underline the word not before you choose.",
        },
        {
          title: "Petrol as renewable because it comes from a pump",
          body: "Petrol is made from petroleum, a fossil fuel formed over millions of years. It is non-renewable.",
        },
      ],
    },
  ],
};
