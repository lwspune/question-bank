import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_OUTBREEDING_NOTE: SubtopicNote = {
  subtopicName: "Outbreeding Devices",
  title: "Outbreeding Devices",
  oneLineDefinition:
    "The devices by which flowering plants avoid self pollination and encourage cross pollination: unisexuality, dichogamy, prepotency, heterostyly, herkogamy and self incompatibility.",
  whyItMatters:
    "1 question, from the textbook exercise: describe three devices by which cross pollination is encouraged by avoiding self pollination. No board paper from 2024 to 2026 asked it, but it is a ready short answer: each device with how it works and one example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-outbreeding",
      name: "Devices that prevent self pollination",
      intuition:
        "Selfing again and again makes plants weaker (inbreeding depression) and gives no new variety for natural selection to work on. So many flowers make self pollination hard: separate male and female flowers, anther and stigma ripening at different times, a physical wall between them, or a chemical lock that rejects their own pollen.",
      definition:
        "- Plants evolved outbreeding devices to promote cross pollination and **increase genetic diversity**, which natural selection needs. Continued self pollination causes **inbreeding depression**.\n" +
        "- For each device the board wants three things: its **name**, **how it stops self pollination**, and **one example**.\n" +
        "- **Dichogamy** has two forms: **protandry** (androecium matures first) and **protogyny** (gynoecium matures first).\n" +
        "- **Self incompatibility** is a **genetic** mechanism; the others are structural or timing devices.",
      table: {
        columns: ["Device", "How it prevents self pollination", "Example"],
        rows: [
          { cells: ["Unisexuality (dioecism)", "Flowers bear only stamens or only carpels, so self pollination in a flower is not possible", "Monoecious: maize; dioecious: mulberry, papaya"] },
          { cells: ["Dichogamy: protandry", "In a bisexual flower the androecium matures before the gynoecium", "Disc florets of sunflower"] },
          { cells: ["Dichogamy: protogyny", "The gynoecium matures before the androecium", "*Gloriosa*"] },
          { cells: ["Prepotency", "Pollen of other flowers germinates faster on the stigma than the flower's own pollen", "Apple"] },
          { cells: ["Heterostyly (heteromorphy)", "Two or three forms of flowers with stigmas and anthers at different levels; pollen pollinates stigmas at its own level", "*Primula* (primrose)"] },
          { cells: ["Herkogamy", "A natural physical barrier between the sex organs of a bisexual flower", "*Calotropis*: pentangular stigma above the anthers (pollinia)"] },
          { cells: ["Self incompatibility (self sterility)", "A genetic mechanism stops pollen germinating on the stigma of the same flower", "Tobacco, *Thea*"] },
        ],
      },
      pyqExampleId: "b7f35e69-9ef1-4695-bcb6-72e40b24cd1d",
      selfCheckExample: {
        prompt: "In the disc florets of sunflower the anthers ripen before the stigma is ready. Name the device and its type.",
        steps: [
          "Anther and stigma maturing at different times in a bisexual flower is dichogamy.",
          "When the androecium matures first, the type is protandry.",
        ],
        answer: "Dichogamy, of the protandry type.",
      },
      practiceSet: [
        { prompt: "What does continued self pollination lead to?", answer: "Inbreeding depression" },
        { prompt: "Name the outbreeding device seen in *Primula*.", answer: "Heterostyly" },
        { prompt: "In which plant does pollen from other flowers germinate faster than the flower's own pollen, and what is this called?", answer: "Apple; prepotency" },
        { prompt: "Name a plant showing protogyny.", answer: "*Gloriosa*" },
      ],
      traps: [
        {
          title: "Protandry and protogyny are opposites",
          body: "**Protandry**: male parts (androecium) first, as in sunflower disc florets. **Protogyny**: female parts (gynoecium) first, as in *Gloriosa*. The prefix \"andro\" means male.",
        },
        {
          title: "A device without its mechanism",
          body: "Listing three names scores little. \"Describe\" needs each device's **working** and an **example**.",
        },
      ],
    },
  ],
};
