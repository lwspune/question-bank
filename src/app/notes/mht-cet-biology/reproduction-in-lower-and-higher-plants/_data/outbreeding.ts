import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_OUTBREEDING_NOTE: SubtopicNote = {
  subtopicName: "Outbreeding Devices",
  title: "Outbreeding Devices",
  oneLineDefinition:
    "The devices a plant uses to stop self pollination and win cross pollination, each with the one example plant the CET pairs it with, and the conditions that do the opposite.",
  whyItMatters:
    "9 questions, all from the 2026 shifts. Three are matches of device with plant (apple, Primula, Thea, Calotropis, Gloriosa, mulberry, sunflower), and the rest ask one device by its definition or example, or the odd one out in a list. Seven example plants carry the whole page, so learn the pairs and these are the fastest marks in the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-outbreeding-pairs",
      name: "The devices and their example plants",
      intuition:
        "Selfing again and again weakens a line, an effect called inbreeding depression. So plants put up barriers to their own pollen: separate the sexes, ripen them at different times, keep them physically apart, or reject their own pollen chemically. Each barrier has one textbook plant; learn them as pairs.",
      definition:
        "- **Unisexuality:** each flower is male or female, so a flower cannot pollinate itself. The book also calls it **dioecism**. Plants may be **monoecious** (maize) or **dioecious** (mulberry, papaya).\n" +
        "- **Dichogamy:** anthers and stigma of a bisexual flower **mature at different times**.\n" +
        "- **Protandry:** androecium matures first, as in the **disc florets of sunflower**. **Protogyny:** gynoecium matures first, as in *Gloriosa*.\n" +
        "- **Prepotency:** pollen from **other** flowers germinates faster on the stigma than the flower's own pollen, as in **apple**.\n" +
        "- **Heterostyly (heteromorphy):** two or three forms of flower with stigmas and anthers at **different levels**, as in *Primula*. **Heteroanthy** (anthers at different levels) always goes with it. Pollen pollinates a stigma at the same level.\n" +
        "- **Herkogamy:** a **physical barrier** between the sex organs of a bisexual flower; in *Calotropis* the pentangular stigma sits above the anthers (pollinia).\n" +
        "- **Self incompatibility (self sterility):** a **genetic** block on germination of a flower's own pollen, as in **tobacco** and *Thea* (tea).",
      table: {
        columns: ["Device", "How it stops selfing", "Example"],
        rows: [
          {
            cells: ["Unisexuality", "Each flower has only one sex", "Mulberry, papaya (dioecious); maize (monoecious)"],
            noteAmber: "MHT-CET 2026, 25 April Shift I: dioecy prevents autogamy.",
            pyqExampleId: "68fef6b1-9e38-4003-8928-669d52721395",
          },
          {
            cells: ["Protandry", "Anthers ripen before the stigma", "Disc florets of sunflower"],
            noteAmber: "MHT-CET 2026, 21 April Shift I: maturing at different times is dichogamy.",
            pyqExampleId: "eb850705-5bf4-48ef-b637-8ecea42ba979",
          },
          {
            cells: ["Protogyny", "Stigma ripens before the anthers", "*Gloriosa*"],
            noteAmber: "MHT-CET 2026, 23 April Shift I: unisexuality, protandry, protogyny and prepotency went to mulberry, sunflower disc florets, Gloriosa and apple.",
            pyqExampleId: "1950a4e0-44c1-4f0e-85e4-d3ef7ee50d6b",
          },
          { cells: ["Prepotency", "Foreign pollen germinates faster", "Apple"] },
          {
            cells: ["Heterostyly with heteroanthy", "Stigmas and anthers at different levels", "*Primula*"],
            noteAmber: "MHT-CET 2026, 25 April Shift I: heteroanthy is always associated with heterostyly.",
            pyqExampleId: "4acf5bbe-3a6d-4640-968c-0a70101fe131",
          },
          {
            cells: ["Herkogamy", "A physical barrier between the sex organs", "*Calotropis*"],
            noteAmber: "MHT-CET 2026, 24 April Shift I: protogyny, herkogamy, self sterility and heterostyly went to Gloriosa, Calotropis, Thea and Primula.",
            pyqExampleId: "e01d3839-bc3a-4fa6-8d8b-fd53f3805fdb",
          },
          {
            cells: ["Self incompatibility", "Own pollen fails to germinate", "Tobacco, *Thea*"],
            noteAmber: "MHT-CET 2026, 25 April Shift II: self incompatibility was Thea.",
            pyqExampleId: "5ea485fb-2186-49ac-b7ff-eb66e18ce09f",
          },
        ],
      },
      pyqExampleId: "2304cf8c-8048-437c-a3df-6ddd58630961",
      selfCheckExample: {
        prompt: "In a flower, the stigma becomes receptive two days before its own anthers shed pollen. Name the device and its sub-type, and give the book's example.",
        steps: [
          "Sex organs of one bisexual flower ripening at different times is dichogamy.",
          "Here the female part ripens first, so it is protogyny.",
          "The book's example of protogyny is Gloriosa.",
        ],
        answer: "Dichogamy, of the protogynous kind, as in Gloriosa.",
      },
      practiceSet: [
        { prompt: "What does continued self pollination lead to?", answer: "Inbreeding depression" },
        { prompt: "Name the outbreeding device of *Calotropis*.", answer: "Herkogamy" },
        { prompt: "In which plant does foreign pollen germinate faster than the flower's own (prepotency)?", answer: "Apple" },
        { prompt: "Is self incompatibility a physical or a genetic barrier?", answer: "Genetic" },
      ],
      traps: [
        {
          title: "Sunflower is protandrous, Gloriosa protogynous",
          body: "Both are kinds of dichogamy, so the options swap them. **Andro** = male first (**sunflower** disc florets). **Gyno** = female first (*Gloriosa*).",
        },
        {
          title: "Herkogamy is a wall, heterostyly is a height",
          body: "**Herkogamy** puts a **physical barrier** between anthers and stigma (*Calotropis*). **Heterostyly** puts them at **different levels** in different flower forms (*Primula*). A quick reader treats them as the same.",
        },
        {
          title: "Apple is prepotency, Thea is self sterility",
          body: "Both work at the stigma, but **prepotency** (apple) only makes foreign pollen faster, while **self sterility** (*Thea*, tobacco) stops a flower's own pollen altogether.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-selfing-conditions",
      name: "Conditions that favour self pollination",
      intuition:
        "Not every flower wants a partner. Some ripen both sexes together, and some never open at all, so only their own pollen can reach the stigma. These are the odd ones out in any list of outbreeding devices.",
      definition:
        "- The book names three conditions that **favour self pollination**: **bisexuality**, **homogamy** and **cleistogamy**.\n" +
        "- **Homogamy:** anthers and stigma of a flower mature **at the same time**.\n" +
        "- **Cleistogamy:** the flower is pollinated **before it opens**, and some flowers never open at all. *Commelina benghalensis* has underground cleistogamous flowers.\n" +
        "- **Chasmogamy:** the flower opens and exposes its sex organs. *Viola* and *Commelina* bear both chasmogamous and cleistogamous flowers on one plant.\n" +
        "- Autogamy needs no outside agent, and its offspring are like the parent.",
      table: {
        columns: ["Condition", "What it means", "Effect"],
        rows: [
          { cells: ["Bisexuality", "Both sexes in one flower", "Makes selfing possible"] },
          { cells: ["Homogamy", "Anthers and stigma mature together", "Favours selfing"] },
          {
            cells: ["Cleistogamy", "Pollination inside a closed flower", "Only self pollination is possible"],
            noteAmber: "MHT-CET 2026, 25 April Shift II: cleistogamy was the one that is NOT an outbreeding device.",
            pyqExampleId: "d26a02da-00da-4409-9e98-4046be9daa56",
          },
          { cells: ["Chasmogamy", "The flower opens", "Allows cross pollination"] },
        ],
      },
      pyqExampleId: "79ac978f-a4c7-423c-85ba-c84cd9d042c9",
      selfCheckExample: {
        prompt: "From homogamy, prepotency and herkogamy, pick the one that does NOT favour cross pollination, and say why.",
        steps: [
          "Prepotency favours foreign pollen, so it helps cross pollination.",
          "Herkogamy keeps a flower's own pollen away from its stigma, so it helps cross pollination too.",
          "Homogamy ripens anthers and stigma together, which makes selfing easy.",
        ],
        answer: "Homogamy, because both sexes ripen at the same time.",
      },
      practiceSet: [
        { prompt: "What is it called when anthers and stigma of a flower mature at the same time?", answer: "Homogamy" },
        { prompt: "Name a plant with underground cleistogamous flowers.", answer: "*Commelina benghalensis*" },
        { prompt: "What is a flower that opens to expose its sex organs called?", answer: "Chasmogamous" },
        { prompt: "Name a plant that bears both chasmogamous and cleistogamous flowers.", answer: "*Viola* or *Commelina*" },
      ],
      traps: [
        {
          title: "Cleistogamy is the odd one out",
          body: "In a list of herkogamy, self sterility, heteromorphy and cleistogamy, the first three all favour cross pollination. **Cleistogamy** is the one that **forces selfing**. Two 2026 shifts set exactly this.",
        },
        {
          title: "Homogamy is not dichogamy",
          body: "**Dichogamy** = different times (an outbreeding device). **Homogamy** = same time (favours selfing). The words look alike; the meanings are opposite.",
        },
      ],
    },
  ],
};
