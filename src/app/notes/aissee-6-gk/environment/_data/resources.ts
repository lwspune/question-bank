import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_EN_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Resources and Pollution",
  title: "Resources and Pollution",
  oneLineDefinition:
    "Some resources can be used again and again while others run out, water can be saved by using it twice, and pollution harms the part of the Earth where all life exists.",
  whyItMatters:
    "All five questions of the chapter are on this page: three EASY, one MODERATE and one HARD. Three are about using resources well (a non-renewable resource, reusing water, and the forest law of 2006) and two about pollution and life on Earth (an example of water pollution, and the biosphere).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6enre-resources",
      name: "Saving resources",
      intuition:
        "Sunlight and wind come back every day, but the petrol in a tank is gone once it is burnt. Use the first kind freely and the second kind with care, and never waste water.",
      definition:
        "- **Renewable resources** can be used again and again: sunlight (solar energy), wind, flowing water, bio-gas.\n" +
        "- **Non-renewable resources** took millions of years to form and will run out: coal, petroleum (petrol, diesel), natural gas.\n" +
        "- **Used water** can be used again for mopping the floor, watering plants or flushing the toilet. Washing hands and face, cooking and drinking need clean water.\n" +
        "- The **Forest Rights Act, 2006** gives people who have lived in a forest for a long time a right over the forest land and what grows on it.",
      table: {
        columns: ["Resource", "Renewable or not", "Why"],
        rows: [
          { cells: ["Sunlight", "renewable", "the Sun shines every day"] },
          { cells: ["Wind", "renewable", "it keeps blowing"] },
          { cells: ["Bio-gas", "renewable", "made again from cow dung and waste"] },
          { cells: ["Coal", "non-renewable", "took millions of years to form"] },
          { cells: ["Petrol", "non-renewable", "made from petroleum, which will run out"] },
          { cells: ["Natural gas", "non-renewable", "took millions of years to form"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is coal a renewable or a non-renewable resource?",
        steps: ["Coal took millions of years to form and cannot be made again quickly."],
        answer: "Non-renewable",
      },
      practiceSet: [
        { prompt: "Is wind energy renewable or non-renewable?", answer: "Renewable" },
        { prompt: "Name one use for water that has already been used once.", answer: "Watering plants (or mopping the floor, or flushing the toilet)" },
        { prompt: "Bio-gas is made from what?", answer: "Cow dung and other waste" },
        { prompt: "Which law of 2006 gives forest dwellers a right over forest land?", answer: "The Forest Rights Act, 2006" },
      ],
      pyqExampleId: "6e2a5716-c70b-4001-9160-a042dd56feb3",
      traps: [
        {
          title: "Bio-gas is renewable",
          body: "Bio-gas is a gas fuel, but it is made again and again from cow dung and waste, so it is renewable. Petrol is not.",
        },
        {
          title: "Reused water is not for washing your face",
          body: "Used water is fine for mopping, plants and the toilet. Hands and face are washed with clean water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6enre-pollution",
      name: "Pollution and the biosphere",
      intuition:
        "All life lives in a thin layer where land, water and air meet. Anything that makes that land, water or air dirty harms the plants and animals living there.",
      definition:
        "- The **biosphere** is the part of the Earth where life exists: land, water and air together. It supports all living things, so it supports the Earth's **biodiversity** (the variety of living things).\n" +
        "- A **sanctuary** or a **national park** is only one small protected area, not the whole biosphere.\n" +
        "- **Water pollution:** oil leaking from ships, sewage and factory waste in rivers.\n" +
        "- **Air pollution:** smoke from vehicles, factories and burning waste.\n" +
        "- **Soil pollution:** plastic and chemical waste dumped on land.",
      table: {
        columns: ["Kind of pollution", "Example", "Harm"],
        rows: [
          { cells: ["Water", "sewage poured into a river", "fish die; water unsafe to drink"] },
          { cells: ["Air", "smoke from vehicles and factories", "breathing problems"] },
          { cells: ["Soil", "plastic bags thrown on land", "soil loses its goodness; animals choke"] },
          { cells: ["Noise", "loud horns and loudspeakers", "headaches and hearing loss"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the part of the Earth where land, water and air meet and life exists called?",
        steps: ["The life zone of the Earth is the biosphere."],
        answer: "The biosphere",
      },
      practiceSet: [
        { prompt: "Smoke from vehicles causes which kind of pollution?", answer: "Air pollution" },
        { prompt: "Sewage poured into a river causes which kind of pollution?", answer: "Water pollution" },
        { prompt: "What is the variety of living things on the Earth called?", answer: "Biodiversity" },
        { prompt: "Plastic bags thrown on land cause which kind of pollution?", answer: "Soil pollution" },
      ],
      pyqExampleId: "5dd0a2db-9383-4382-9b4c-ec79c71af4b1",
      traps: [
        {
          title: "The biosphere is bigger than a sanctuary",
          body: "A sanctuary or a reserve is one small protected area. The biosphere is all of the land, water and air where life exists.",
        },
        {
          title: "Not every activity pollutes",
          body: "Pollution makes air, water or soil dirty and harmful. Walking on a beach or drinking from a bottle does not pollute by itself.",
        },
      ],
    },
  ],
};
