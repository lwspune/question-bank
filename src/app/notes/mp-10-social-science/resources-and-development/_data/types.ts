import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RD_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Resources",
  title: "What a Resource Is and Its Types",
  oneLineDefinition:
    "A resource is anything in our surroundings that can meet a need, as long as we have the technology to reach it, it pays to use it and people accept its use; resources are grouped by origin, exhaustibility, ownership and status of development.",
  whyItMatters:
    "4 questions. Two are written answers: the meaning of a resource (2026) and the names of biotic resources (2023). Two are one-mark parts: a blank on ground water as a renewable resource (2024) and a true or false on non-renewable resources (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxrd-resource",
      name: "The meaning of a resource",
      intuition:
        "Coal deep under a forest is useless to a village with no tools to dig it out. It becomes a resource only when people can reach it, can afford to use it and are willing to use it. So nature gives the material, and human beings turn it into a resource.",
      definition:
        "- **Resource:** everything available in our environment which can be used to satisfy our needs, provided it is **technologically accessible**, **economically feasible** and **culturally acceptable**.\n" +
        "- Resources are **not free gifts of nature**. They are a function of human activities: people change the materials around them into resources and then use them.\n" +
        "- Human beings are themselves an essential part of resources.\n" +
        "- Turning things into resources needs a working link between **nature, technology and institutions**.",
      table: {
        columns: ["Condition", "What it means", "Example"],
        rows: [
          { cells: ["Technologically accessible", "We have the tools and skills to get it and use it", "Oil that can be drilled with today's machines"] },
          { cells: ["Economically feasible", "Using it costs less than the benefit it gives", "A mine worth running because the ore sells well"] },
          { cells: ["Culturally acceptable", "Society is willing to use it", "A crop the people of a region are happy to grow and eat"] },
        ],
        caption: "A material must meet all three conditions to count as a resource.",
      },
      selfCheckExample: {
        prompt: "Why are resources not called free gifts of nature?",
        steps: [
          "Nature only supplies the material, such as rock, water or soil.",
          "Human beings use technology and institutions to change that material into something useful.",
          "So a resource depends on human activity, not on nature alone.",
        ],
        answer: "Because resources are a function of human activities: people turn natural materials into resources",
      },
      practiceSet: [
        { prompt: "Name the three conditions a thing must meet to be a resource.", answer: "Technologically accessible, economically feasible and culturally acceptable" },
        { prompt: "Which three things interact when people turn materials into resources?", answer: "Nature, technology and institutions" },
        { prompt: "Are human beings a part of resources?", answer: "Yes, they are an essential component of resources" },
      ],
      pyqExampleId: "7f4a6916-39cd-4815-8b68-c80a5ceef8ac",
      traps: [
        {
          title: "Only half the definition",
          body: "Saying \"anything that meets our needs\" is not enough for full marks. Add the three conditions: technologically accessible, economically feasible and culturally acceptable.",
        },
        {
          title: "Free gifts of nature",
          body: "The book says resources are not free gifts of nature. Writing that they are loses the mark on a true or false part.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxrd-classes",
      name: "Classification of resources",
      intuition:
        "One forest can be sorted four ways. It is living (biotic), it can grow back (renewable), it may belong to the nation (national), and it may already be in use (developed). Each way of sorting asks a different question about the same thing.",
      definition:
        "- **On the basis of origin:** **biotic** resources come from the biosphere and have life (human beings, flora and fauna, fisheries, livestock); **abiotic** resources are made of non-living things (rocks, metals).\n" +
        "- **On the basis of exhaustibility:** **renewable** (replenishable) resources can be renewed by physical, chemical or mechanical processes (solar and wind energy, water, forests, wildlife); **non-renewable** resources such as minerals and fossil fuels take millions of years to form, so they get used up.\n" +
        "- **On the basis of ownership:** individual, community, national and international.\n" +
        "- **On the basis of status of development:** potential, developed, stock and reserves.\n" +
        "- The present NCERT book only names these classes, but MP Board asked their meanings in 2023, 2024 and 2025, so learn the short meaning of each.",
      table: {
        columns: ["Basis", "Classes", "Examples"],
        rows: [
          {
            cells: ["Origin", "Biotic and abiotic", "Biotic: fisheries, livestock. Abiotic: rocks, metals"],
            pyqExampleId: "dc34ead3-9422-4ce8-bb13-51bd0d9936ba",
            noteAmber: "Board 2023 asked the names of biotic resources: list living things only.",
          },
          {
            cells: ["Exhaustibility", "Renewable and non-renewable", "Renewable: water, wind energy. Non-renewable: coal, petroleum"],
            pyqExampleId: "b90ac161-c9af-4940-ad1a-8cef4dad1756",
            noteAmber: "Board 2024 asked ground water in a blank: water is a renewable resource.",
          },
          { cells: ["Ownership", "Individual, community, national, international", "Community: a village pond or grazing ground"] },
          { cells: ["Status of development", "Potential, developed, stock, reserves", "Potential: wind and solar energy of Rajasthan and Gujarat not yet fully used"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sort into biotic and abiotic: livestock, iron ore, fish, rocks.",
        steps: [
          "Biotic resources have life: livestock and fish.",
          "Abiotic resources are non-living: iron ore and rocks.",
        ],
        answer: "Biotic: livestock, fish. Abiotic: iron ore, rocks",
      },
      practiceSet: [
        { prompt: "Fill in the blank: Solar energy is a ________ resource.", answer: "renewable" },
        { prompt: "Name two non-renewable resources.", answer: "Minerals and fossil fuels (coal, petroleum)" },
        { prompt: "On what basis are resources divided into individual, community, national and international?", answer: "On the basis of ownership" },
      ],
      pyqExampleId: "dc34ead3-9422-4ce8-bb13-51bd0d9936ba",
      traps: [
        {
          title: "Rocks as biotic",
          body: "Biotic means having life. Rocks and metals are abiotic. Write only plants, animals, human beings, fisheries and livestock as biotic.",
        },
        {
          title: "Water as non-renewable",
          body: "Water, including ground water, is renewed by natural processes, so it is a renewable resource. Coal and petroleum are the non-renewable ones.",
        },
        {
          title: "Mixing up the bases",
          body: "Biotic and abiotic is the split by origin; renewable and non-renewable is the split by exhaustibility. Name the right basis when a question asks for it.",
        },
      ],
    },
  ],
};
