import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_SE_ECONOMIC_NOTE: SubtopicNote = {
  subtopicName: "Economic and Other Factors Affecting Location of Industries",
  title: "Economic, Political and Other Location Factors",
  oneLineDefinition:
    "Market, capital, government policy and SEZs, split location and economies of scale, and the footloose industries that can be set up almost anywhere.",
  whyItMatters:
    "Seven questions, three from board papers: a true or false on bakeries and markets and a note on footloose industries (both 2024), and the odd one out among footloose industries (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgse-economic-factors",
      name: "Economic, political and other factors",
      intuition:
        "Once nature allows a factory, money decides it: where the buyers are, where banks lend, what the government offers, and where other factories already stand.",
      definition:
        "**Economic factors**\n" +
        "- **Proximity to market**: goods must reach buyers quickly and cheaply. It matters most for **perishable** and **heavy** products; a cake is heavier than its raw materials, so bakeries are near cities.\n" +
        "- **Capital**: industries locate where **banking and finance** are available, as in **Mumbai, Kolkata, Chennai and Delhi**. Better rural banking now lets industry go to villages.\n\n" +
        "**Political factors**\n" +
        "- **Government policies**: finance, land, water and transport at subsidised rates and **tax concessions**, especially in backward regions, as in the **'D and beyond'** categories of Maharashtra's industrial policy. Government may also keep industry out of coastal or eco-sensitive areas.\n" +
        "- **Special Economic Zones (SEZs)**: zones earmarked for export-quality production, developed by the public or private sector or in **PPP**, such as **SEEPZ** near Santa Cruz.\n\n" +
        "**Other factors**\n" +
        "- **Split location**: parts are made in different places and assembled at one, as in **mobile** and **automobile** industries, to cut costs.\n" +
        "- **Economies of scale** or **agglomeration**: a region with facilities attracts more industries, which complement each other. Around iron and steel plants came utensils, automobile parts, locomotives and car making. In such a region the physical and economic factors lose their influence.",
      table: {
        columns: ["Factor", "Example"],
        rows: [
          { cells: ["Proximity to market", "Bakeries in cities"], pyqExampleId: "1d586c32-6f56-496f-9247-4cda57156511" },
          { cells: ["Capital", "Mumbai, Kolkata, Chennai, Delhi"] },
          { cells: ["SEZ", "SEEPZ near Santa Cruz"] },
          { cells: ["Split location", "Mobile and automobile industries"] },
          { cells: ["Agglomeration", "Industries around iron and steel plants"], pyqExampleId: "aa724b03-e632-498b-a7a3-97939c4eae41" },
        ],
      },
      pyqExampleId: "b81dd977-814b-4ffb-8da4-dafc33bcaf26",
      selfCheckExample: {
        prompt: "Why do mobile phone makers produce parts in different places and assemble them at one?",
        steps: ["Splitting production is a location choice."],
        answer: "Split location reduces transport and production costs.",
      },
      practiceSet: [
        { prompt: "What is an SEZ developed for?", answer: "To boost export-quality production" },
        { prompt: "Why do industries locate in big cities like Mumbai?", answer: "Banking and financial facilities are easily available there" },
        { prompt: "Name two industries that grew around iron and steel plants.", answer: "Any two of utensils, automobile parts, locomotives and car making" },
      ],
      traps: [
        {
          title: "Agglomeration overrides the other factors",
          body: "In an agglomerated region the physical and economic factors have **no influence** on location: industries come because other industries are already there.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgse-footloose",
      name: "Footloose industries",
      intuition:
        "If what goes in and what comes out are both light and valuable, the factory can stand anywhere and move whenever it likes.",
      definition:
        "A **footloose industry** has **no strong locational preference**: its resources, skills and consumers are found in many places, so it may relocate any time.\n\n" +
        "- Its inputs and output are **lightweight** and easily transported.\n" +
        "- It produces **low volume, high value** output.\n" +
        "- The **internet** and communication technology have freed its location from both resources and markets.\n" +
        "- Examples: **watch making, diamond cutting, hairpins**, and **honey processing**, whose location does not depend on the weight of raw material or product.",
      table: {
        columns: ["Industry", "Footloose?", "Reason"],
        rows: [
          { cells: ["Diamond cutting", "Yes", "Light, high-value material and product"] },
          { cells: ["Hairpins", "Yes", "Light inputs and output"] },
          { cells: ["Cement", "No", "Heavy, bulky raw material"], pyqExampleId: "6ed1b352-d0b5-4984-bfc2-79d6b8019e29" },
          { cells: ["Sugar", "No", "Raw material loses weight after harvest"], pyqExampleId: "08d628a4-3c26-4c4e-8a0c-96912364cc85" },
        ],
      },
      pyqExampleId: "e9dd993d-bdbd-487f-a28d-20cfdcd77797",
      selfCheckExample: {
        prompt: "Why is honey processing called footloose?",
        steps: ["Ask whether the raw material or the product is heavy."],
        answer: "Its location does not depend on the weight of the raw material or the finished product.",
      },
      practiceSet: [
        { prompt: "What kind of output do footloose industries produce?", answer: "Low volume, high value output" },
        { prompt: "Name two footloose industries.", answer: "Any two of watch making, diamond cutting, hairpins and honey processing" },
        { prompt: "What has freed footloose industries from resources and markets?", answer: "The internet and advanced communication technology" },
      ],
      traps: [
        {
          title: "Cement is never footloose",
          body: "Cement uses heavy, bulky limestone, so it is tied to its raw material. In an odd-one-out on footloose industries, **cement** is the answer.",
        },
      ],
    },
  ],
};
