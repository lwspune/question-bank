import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MA_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Why Manage Our Resources",
  title: "Why We Must Manage Our Natural Resources",
  oneLineDefinition:
    "Natural resources such as forests, water, coal and petroleum are limited, so they must be used carefully, shared fairly among all people and saved for the generations still to come.",
  whyItMatters:
    "1 question: a 2025 Section A MCQ asking which one of coal, forest and petroleum is a renewable resource. Learn which resources can grow back and which cannot.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsma-renewable",
      name: "Renewable and non-renewable resources",
      intuition:
        "Think of a mango tree in your village. Pick its fruit with care and it gives fruit again next year. Cut it down and it is gone for a long time. Coal is worse: once it is burnt, nature needs millions of years to make more.",
      definition:
        "- **Natural resources** are things from nature that we use: forests, wildlife, water, soil, coal and petroleum.\n" +
        "- **Renewable resources** can be made again by nature in a short time if we use them wisely: **forests, wildlife and water**.\n" +
        "- **Non-renewable resources** cannot be made again in our lifetime: **coal and petroleum**. They formed from the remains of plants and animals buried millions of years ago, so they will run out one day.\n" +
        "- **Why we must manage resources:**\n" +
        "- They are **limited**, while the number of people using them keeps growing.\n" +
        "- They should be shared **fairly**, so that everyone benefits and not just a few rich and powerful people.\n" +
        "- They must **last for future generations**, so we must not use them up for a quick profit today.\n" +
        "- Taking out and using resources also causes **waste and pollution**, which must be kept low.\n" +
        "- **The three Rs** help everyone save resources: **Reduce** (use less, such as switching off a fan nobody needs), **Reuse** (use a thing again, such as a glass jar for storing pulses) and **Recycle** (send paper, plastic and metal to be made into new things). Reuse is even better than recycling, because recycling itself uses some energy.\n" +
        "- **Ganga Action Plan:** a project begun in **1985** to clean the river Ganga. Its water held many **coliform bacteria**, which live in the human gut; their presence shows the water is mixed with sewage and can carry disease.",
      table: {
        columns: ["Resource", "Kind", "Reason"],
        rows: [
          { cells: ["Forest", "Renewable", "Trees grow again if we cut wisely and plant more"] },
          { cells: ["Water", "Renewable", "Rain fills rivers, ponds and the ground again every year"] },
          { cells: ["Wildlife", "Renewable", "Animals breed again if their homes are kept safe"] },
          { cells: ["Coal", "Non-renewable", "Formed over millions of years, so it cannot be replaced"] },
          { cells: ["Petroleum", "Non-renewable", "Formed over millions of years, so it cannot be replaced"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is petroleum called a non-renewable resource?", answer: "It formed from buried remains over millions of years, so nature cannot replace it in our lifetime" },
        { prompt: "Write the three Rs that help save resources.", answer: "Reduce, Reuse and Recycle" },
        { prompt: "Which bacteria in the water of the Ganga showed that it was polluted by sewage?", answer: "Coliform bacteria" },
      ],
      pyqExampleId: "9d104a1b-0848-4b24-9c3b-205174ac5a7d",
      traps: [
        {
          title: "Coal taken as renewable",
          body: "Coal does come from old plants, but it took millions of years to form. It is non-renewable. Forests, water and wildlife are the renewable ones.",
        },
        {
          title: "Reuse and recycle mixed up",
          body: "Reuse means using the same thing again as it is. Recycle means breaking it down to make something new. Using an old bottle for water is reuse, not recycling.",
        },
        {
          title: "\"None of these\" picked too fast",
          body: "In an MCQ on renewable resources, look for forest, water or wildlife among the options before you choose \"None of these\".",
        },
      ],
    },
  ],
};
