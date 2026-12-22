import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_SR_POLLINATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination",
  title: "Pollination: Kinds, Cleistogamy and Artificial Hybridisation",
  oneLineDefinition:
    "Autogamy, geitonogamy and xenogamy, why cleistogamous flowers can only self-pollinate, the devices that favour cross-pollination, and emasculation and bagging in plant breeding.",
  whyItMatters:
    "2 questions, both written: a definition of emasculation (2023), and what autogamy is with why cleistogamous flowers cannot be cross-pollinated (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbsr-self-cross",
      name: "Autogamy, geitonogamy, xenogamy and cleistogamy",
      intuition:
        "Sort pollination by how far the pollen travels. It may stay inside one flower, move to another flower on the same plant, or go to a different plant. A cleistogamous flower is a closed box: since it never opens, its pollen has nowhere to go but its own stigma.",
      definition:
        "- **Pollination** is the transfer of pollen grains from the anther to the stigma of a pistil.\n" +
        "- **Autogamy:** pollen goes to the stigma of the **same flower**.\n" +
        "- In an open flower with exposed anthers and stigma, autogamy needs the pollen release and stigma receptivity to be in step and the two to lie close together.\n" +
        "- **Viola (common pansy), Oxalis and Commelina** have two kinds of flowers: **chasmogamous** (open, anthers and stigma exposed) and **cleistogamous** (they **never open**).\n" +
        "- In a cleistogamous flower the anthers and stigma lie close together; when the anthers dehisce, pollen lands on the stigma. With the flower closed, no outside pollen can reach the stigma, so these flowers are **always autogamous**. They give **assured seed-set** even with no pollinators.\n" +
        "- **Geitonogamy:** pollen goes to another flower of the **same plant**. It needs a pollinating agent like cross-pollination, but is genetically like autogamy.\n" +
        "- **Xenogamy:** pollen goes to the stigma of a **different plant**. Only this brings genetically different pollen.\n" +
        "- **Outbreeding devices** against selfing: pollen release and stigma receptivity out of step, anther and stigma at different positions, **self-incompatibility**, and unisexual flowers.",
      table: {
        columns: ["Kind", "Pollen goes to", "Genetically"],
        rows: [
          {
            cells: ["Autogamy", "Stigma of the same flower", "Self"],
            noteAmber: "Board 2026 asked for autogamy and why cleistogamous flowers cannot cross-pollinate.",
          },
          { cells: ["Geitonogamy", "Another flower, same plant", "Self (though an agent is needed)"] },
          { cells: ["Xenogamy", "A flower of a different plant", "Cross"] },
          { cells: ["Cleistogamy", "Own stigma, inside a closed flower", "Always self"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bee carries pollen from one flower of a mango tree to another flower of the same tree. Name the kind of pollination and say whether it brings new genes.",
        steps: [
          "Pollen moves between two flowers of the same plant, so it is geitonogamy.",
          "All flowers of one plant have the same genes, so genetically it is like self-pollination.",
        ],
        answer: "Geitonogamy; it brings no new genes",
      },
      practiceSet: [
        { prompt: "Name a plant that bears both chasmogamous and cleistogamous flowers.", answer: "Viola (common pansy), Oxalis or Commelina" },
        { prompt: "Which kind of pollination brings genetically different pollen to the stigma?", answer: "Xenogamy" },
        { prompt: "What is self-incompatibility?", answer: "A genetic mechanism that stops self-pollen from fertilising the ovules by blocking its germination or tube growth" },
      ],
      pyqExampleId: "d78878c6-6097-4a7c-93f8-842d205dcb73",
      traps: [
        {
          title: "Geitonogamy counted as cross-pollination",
          body: "Geitonogamy uses an agent, but the pollen comes from the same plant. Genetically it is self-pollination; only xenogamy is genetic cross-pollination.",
        },
        {
          title: "\"Cleistogamous flowers are small\" as the reason",
          body: "The reason is that they never open. A closed flower lets no outside pollen in, so it can only self-pollinate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbsr-emasculation",
      name: "Emasculation and bagging in artificial hybridisation",
      intuition:
        "A breeder wants seeds from one chosen mother and one chosen father, nothing else. So the breeder first removes the flower's own pollen source, then puts a paper hood over it so no stray pollen can blow in, and later dusts on pollen from the chosen father.",
      definition:
        "- **Artificial hybridisation** crosses chosen parents so that only the desired pollen reaches the stigma.\n" +
        "- **Emasculation:** if the female parent has **bisexual** flowers, its anthers are removed from the **flower bud** with forceps **before the anthers dehisce**.\n" +
        "- **Bagging:** the emasculated flower is covered with a bag, usually of **butter paper**, to keep unwanted pollen off the stigma.\n" +
        "- Once the stigma is ready to receive pollen, the breeder dusts it with mature pollen collected from the selected male plant and covers the flower again (**rebagging**) until its fruit develops.\n" +
        "- If the female parent has **unisexual** flowers, emasculation is not needed: the female buds are simply bagged before they open.",
      table: {
        columns: ["Step", "When", "Why"],
        rows: [
          {
            cells: ["Emasculation", "In the bud, before the anthers dehisce", "Stops self-pollination"],
            noteAmber: "Board 2023 asked: what is emasculation?",
          },
          { cells: ["Bagging", "Right after emasculation", "Keeps out unwanted pollen"] },
          { cells: ["Dusting pollen", "When the stigma is receptive", "Brings the chosen male parent's pollen"] },
          { cells: ["Rebagging", "After dusting", "Protects until fruit forms"] },
        ],
      },
      selfCheckExample: {
        prompt: "A breeder wants to cross two maize plants, whose female flowers are unisexual. Does the breeder need to emasculate them? What must still be done?",
        steps: [
          "Emasculation is needed only for bisexual flowers, which carry their own anthers.",
          "Unisexual female buds have no anthers, but they must still be bagged before they open.",
        ],
        answer: "No emasculation; the female flower buds are bagged before opening",
      },
      practiceSet: [
        { prompt: "What is a bag used in artificial hybridisation usually made of?", answer: "Butter paper" },
        { prompt: "Why must emasculation be done before the anthers dehisce?", answer: "Otherwise the flower's own pollen may already have reached the stigma" },
        { prompt: "What is done after pollen from the male parent is dusted on the stigma?", answer: "The flower is rebagged until the fruit develops" },
      ],
      pyqExampleId: "4aab2f2c-594c-4127-9656-45d413fc6979",
      traps: [
        {
          title: "Removing the stigma",
          body: "Emasculation removes the ANTHERS. The stigma must stay, because it has to receive the chosen pollen.",
        },
        {
          title: "Emasculating an open flower",
          body: "It is done on the flower bud, before the anthers split. Once they have dehisced, self-pollen may already be on the stigma.",
        },
      ],
    },
  ],
};
