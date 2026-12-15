import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_EC_ECOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Ecology and the Environment",
  title: "Ecology and the Environment",
  oneLineDefinition:
    "Who coined ecology and biome, Odum's definition of ecology, the definition of environment, the ecotone, and the four spheres of the Earth.",
  whyItMatters:
    "Seven questions in the bank, five of them asking who coined or defined a term. Learn each term with its scientist and year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsecev-terms",
      name: "Terms and who gave them",
      intuition:
        "Ecology (पारिस्थितिकी) questions ask who named or defined a term, so learn each name with its year.",
      definition:
        "- **Ecology**: the word was coined by **Ernst Haeckel** (1866).\n" +
        "- **Odum** (1969) defined ecology as the study of the **structure and function of ecosystems**.\n" +
        "- **Biome** (जीवसंहती): the concept was given by **F. Clements** (1916).\n" +
        "- **Ecosystem**: the term was given by **A. G. Tansley** (1935).\n" +
        "- **Ecotone**: the transition zone between two communities, such as the edge where a forest meets a grassland.\n" +
        "- The definition of environment as 'the sum total of all conditions, agencies and influences' that affect an organism is from the **Universal Encyclopaedia**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Who coined the term ecology", "Ernst Heinrich Haeckel"], pyqExampleId: "ea2aa78b-1987-4f12-92a0-fc8bfd22e4c2" },
          { cells: ["Who defined ecology in 1969 as the structure and function of ecosystems", "Odum"], pyqExampleId: "94df11a1-dfe4-4671-bc90-dbde3f53c482" },
          { cells: ["Who laid down the concept of biome", "F. Clements (1916)"], pyqExampleId: "e4262e10-f488-4f5d-b117-a2b0103e1d9b" },
          { cells: ["Source of the 'sum total of all conditions' definition", "Universal Encyclopaedia"], pyqExampleId: "95b680ba-3373-42eb-8c6d-8d9e04f9bcd2" },
          { cells: ["Transition area between two communities", "Ecotone"], pyqExampleId: "0c8f51c8-3506-48c8-96c8-9a3ddea6da4d" },
        ],
      },
      pyqExampleId: "ea2aa78b-1987-4f12-92a0-fc8bfd22e4c2",
      selfCheckExample: {
        prompt: "Who gave the word ecosystem?",
        steps: [
          "The word was proposed in 1935.",
          "It joined living things and their physical setting into one unit.",
        ],
        answer: "A. G. Tansley.",
      },
      practiceSet: [{ prompt: "A mangrove between the sea and the land is an example of what?", answer: "An ecotone" }],
      traps: [
        {
          title: "Haeckel coined, Odum defined",
          body: "Haeckel **coined** the word (1866). Odum gave the 1969 **definition**.",
        },
        {
          title: "Tansley is ecosystem, not biome",
          body: "Tansley gave **ecosystem**; Clements gave **biome**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsecev-spheres",
      name: "The four spheres",
      intuition: "The environment has four parts: rock, water, air and life.",
      definition:
        "- **Lithosphere** (लीथोस्फीअर): the solid Earth.\n" +
        "- **Hydrosphere**: oceans, seas, rivers and lakes.\n" +
        "- **Atmosphere**: the thick gaseous cover around the Earth.\n" +
        "- **Biosphere** (बायोस्फीअर): plants, animals and microbes, where the other three meet.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Match biosphere, lithosphere, hydrosphere, atmosphere", "Living things, solid Earth, water bodies, gaseous cover"], pyqExampleId: "48408e7d-df61-4d3f-8e0a-06a4f40bca27" },
        ],
      },
      pyqExampleId: "48408e7d-df61-4d3f-8e0a-06a4f40bca27",
      selfCheckExample: {
        prompt: "To which sphere does a glacier belong?",
        steps: ["A glacier is frozen water.", "All the Earth's water, liquid or frozen, is counted in one sphere."],
        answer: "The hydrosphere.",
      },
      practiceSet: [{ prompt: "Which sphere is the Earth's solid crust?", answer: "The lithosphere" }],
      traps: [
        {
          title: "The biosphere is life, not air",
          body: "The **atmosphere** is the gaseous cover; the **biosphere** is the living part.",
        },
      ],
    },
  ],
};
