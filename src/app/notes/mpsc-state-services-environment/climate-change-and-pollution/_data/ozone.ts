import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CC_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Layer",
  title: "Ozone Layer",
  oneLineDefinition:
    "Why the ozone layer is called the Earth's shield, when the ozone hole was found, what destroys ozone, and what its loss does to life.",
  whyItMatters:
    "Five questions in the bank, two of them on the ozone hole's year. Learn three dates: 1985, 1989 and 16 September.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsccoz-shield",
      name: "The Earth's shield",
      intuition:
        "The ozone layer (ओझोन थर) in the stratosphere absorbs the sun's ultraviolet rays, so it is called the Earth's protective shield.",
      definition:
        "- Ozone is richest in the **stratosphere** (स्ट्रॅटोस्फीयर), roughly 15 to 35 km up.\n" +
        "- The **Antarctic ozone hole** was reported in **1985**.\n" +
        "- The **Montreal Protocol** (1987) came into force in **1989** and phased out the chemicals that destroy ozone.\n" +
        "- **World Ozone Day** is **16 September**.\n" +
        "- Solar energy is an **inexhaustible** resource; coal and petrol are **non-renewable**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Ozone statements: shield of the Earth, 1985 hole, 16 September, 1989 ban", "All four true"], pyqExampleId: "5d99b510-0267-4aba-8b67-60e03d78ba52" },
          { cells: ["Match inexhaustible, stratosphere, non-renewable, CFCs", "Solar energy, ozone layer, fossil fuels, human activity"], pyqExampleId: "6c2c4c7d-8b92-483c-b954-e86fc0dfea7f" },
          { cells: ["Year the ozone hole was detected", "1985"], pyqExampleId: "89139a44-c278-4150-ae51-8fa07d0cb3ec" },
        ],
      },
      pyqExampleId: "5d99b510-0267-4aba-8b67-60e03d78ba52",
      selfCheckExample: {
        prompt: "In which layer of the atmosphere does the ozone layer lie?",
        steps: [
          "The troposphere is the lowest layer, where the weather happens.",
          "Above it, ozone gathers in the stratosphere.",
        ],
        answer: "The stratosphere.",
      },
      practiceSet: [{ prompt: "Over which continent was the ozone hole first found?", answer: "Antarctica" }],
      traps: [
        {
          title: "1985, not 1972",
          body: "1972 is the year of the Stockholm conference. The ozone hole was reported in **1985**.",
        },
        {
          title: "Ozone Day is in September",
          body: "5 June is World Environment Day. **16 September** is World Ozone Day.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsccoz-loss",
      name: "What destroys ozone",
      intuition:
        "Chlorine from CFCs breaks ozone apart, and the extra ultraviolet light that then gets through harms people, plants and animals.",
      definition:
        "- **Chlorofluorocarbons (CFCs)** release chlorine in the stratosphere, and one chlorine atom destroys many ozone molecules.\n" +
        "- More ultraviolet light weakens the **immune system**, causes **cataracts** and skin cancer, and **stunts plant growth**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Main gas responsible for ozone depletion", "Chlorofluorocarbons"], pyqExampleId: "66ab4a52-ff22-444b-a8dc-29e2918dddc1" },
          { cells: ["Ecological impacts of ozone depletion (four listed)", "All four"], pyqExampleId: "a9c1062c-7905-4e29-908a-389aeb29034c" },
        ],
      },
      pyqExampleId: "66ab4a52-ff22-444b-a8dc-29e2918dddc1",
      selfCheckExample: {
        prompt: "Does carbon dioxide destroy the ozone layer?",
        steps: [
          "Carbon dioxide traps heat, but it releases no chlorine.",
          "Ozone is broken mainly by chlorine from CFCs.",
        ],
        answer: "No. It warms the Earth, but it is not the gas that destroys ozone.",
      },
      practiceSet: [{ prompt: "Which element released from CFCs breaks down ozone?", answer: "Chlorine" }],
      traps: [
        {
          title: "A greenhouse gas is not the ozone killer",
          body: "Carbon dioxide and methane warm the Earth, but an **ozone depletion** question wants **CFCs**.",
        },
      ],
    },
  ],
};
