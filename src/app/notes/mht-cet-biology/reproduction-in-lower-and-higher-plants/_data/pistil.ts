import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_PISTIL_NOTE: SubtopicNote = {
  subtopicName: "Pollen-Pistil Interaction",
  title: "Pollen-Pistil Interaction",
  oneLineDefinition:
    "How a stigma accepts the right pollen and rejects the wrong, how the pollen tube grows to the ovule, and the names for its three ways in.",
  whyItMatters:
    "1 question, from the 22 April Shift I paper of 2026: the name for a pollen tube entering through the micropyle. Porogamy, chalazogamy and mesogamy come back on the double fertilization page as distractors too, so one table here serves both.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-tube-entry",
      name: "Recognition, the pollen tube and its entry into the ovule",
      intuition:
        "Many kinds of pollen land on a stigma, but the pistil checks each one, like a guard reading an ID card. Only pollen of the same species is let in; it drinks from the stigma, grows a tube down the style and usually slips into the ovule through its front door, the micropyle.",
      definition:
        "- **Pollen-pistil interaction** covers every event from pollen landing on the stigma to the entry of the pollen tube into the ovule (synergid). It begins with pollination and ends with fertilization.\n" +
        "- The pistil can **recognise** compatible pollen of its own species and **reject** the wrong kind. Compatibility is decided by **special proteins**.\n" +
        "- A compatible grain absorbs water and nutrients from the stigma, germinates and forms a **pollen tube**. Specific chemicals guide its growth through the style.\n" +
        "- Even among compatible pollen there is **intense competition**.\n" +
        "- Pollen can also germinate in a **synthetic medium**: **sucrose** induces germination and tube growth, and **boric acid** speeds it up.\n" +
        "- In **artificial hybridization**, only the desired pollen is used, through **emasculation and bagging**.",
      table: {
        columns: ["Term", "The pollen tube enters through", "How common"],
        rows: [
          { cells: ["Porogamy", "The micropyle", "The usual way"] },
          { cells: ["Chalazogamy", "The chalaza", "In some cases"] },
          { cells: ["Mesogamy", "The integuments, by piercing them", "In some plants"] },
        ],
      },
      pyqExampleId: "88ab888c-cfdb-4200-a609-cbd3b7db0d95",
      selfCheckExample: {
        prompt: "A pollen tube reaches an ovule from its base, the end opposite the micropyle. What is this entry called, and is it the usual way?",
        steps: [
          "The base of the ovule, opposite the micropyle, is the chalaza.",
          "Entry through the chalaza is chalazogamy.",
          "The usual entry is through the micropyle, so this is the less common route.",
        ],
        answer: "Chalazogamy; it is not the usual way (porogamy is).",
      },
      practiceSet: [
        { prompt: "What decides whether pollen and pistil are compatible?", answer: "Special proteins" },
        { prompt: "Which sugar induces pollen germination in a synthetic medium?", answer: "Sucrose" },
        { prompt: "What does adding boric acid do to pollen in a culture medium?", answer: "It speeds up (accelerates) germination" },
        { prompt: "What is entry of the pollen tube by piercing the integuments called?", answer: "Mesogamy" },
      ],
      traps: [
        {
          title: "Poro = pore = micropyle",
          body: "The micropyle is the pore of the ovule, so entry through it is **porogamy**. **Siphonogamy** is a different idea: male gametes carried in a tube. It is the tempting pick because it also names the tube.",
        },
        {
          title: "Meso is the side wall",
          body: "**Mesogamy** = through the **integuments**, the sides of the ovule. **Chalazogamy** = through the **chalaza**, its base.",
        },
      ],
    },
  ],
};
