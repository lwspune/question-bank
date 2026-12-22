import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MI_AGRO_NOTE: SubtopicNote = {
  subtopicName: "Agro-based Industries",
  title: "Agro-based Industries: Textiles and Sugar",
  oneLineDefinition:
    "Agro-based industries use farm products as raw material: cotton, jute, silk and woollen textiles, sugar and edible oil.",
  whyItMatters:
    "1 question. The 2026 paper asked for the names of any four agro-based industries of India. The facts below (first mills, where the mills are, why sugar suits co-operatives) are what a longer answer needs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmi-agro",
      name: "Agro-based industries and their key facts",
      intuition:
        "Follow a cotton boll from the field: it is ginned, spun into yarn, woven into cloth, dyed and stitched. Each step is a job and adds value. That long chain from the farm is why agro-based industries matter so much.",
      definition:
        "- **Agro-based industries** use **agricultural raw materials**: cotton, jute, silk and woollen textiles, sugar and edible oil.\n" +
        "- The **textile industry** adds a lot to industrial production, jobs and foreign exchange. It is the **only industry** in India that is **self-reliant and complete in the value chain**, from raw material to the highest value added products.\n" +
        "- **Cotton textiles:** the **first successful textile mill** was set up in **Mumbai in 1854**. Spinning is centralised in Maharashtra, Gujarat and Tamil Nadu; weaving is decentralised (handloom, powerloom and mills).\n" +
        "- **Jute textiles:** India is the **largest producer of raw jute and jute goods** and **second as an exporter after Bangladesh**. The first jute mill was set up at **Rishra, near Kolkata, in 1855**. Most mills are along the **Hugli river** in West Bengal.\n" +
        "- **Sugar:** India is **second in the world** in sugar and **first in gur and khandsari**. **Sixty per cent** of the mills are in **Uttar Pradesh and Bihar**. The industry is **seasonal**, so it suits the **co-operative sector**.",
      table: {
        columns: ["Industry", "Raw material", "Fact to remember"],
        rows: [
          { cells: ["Cotton textiles", "Raw cotton", "First successful mill in Mumbai, 1854"] },
          { cells: ["Jute textiles", "Raw jute (the golden fibre)", "First mill at Rishra near Kolkata, 1855; mills along the Hugli"] },
          { cells: ["Sugar", "Sugarcane", "Second in the world; sixty per cent of mills in Uttar Pradesh and Bihar"] },
          { cells: ["Edible oil", "Oilseeds", "Uses farm raw material, so it is agro based"] },
        ],
      },
      practiceSet: [
        { prompt: "Where and when was the first successful textile mill of India set up?", answer: "In Mumbai, in 1854" },
        { prompt: "In which river basin are most jute mills of India located?", answer: "The Hugli basin in West Bengal" },
        { prompt: "India stands first in the world in which two products of the sugarcane industry?", answer: "Gur and khandsari" },
      ],
      pyqExampleId: "26e233e4-fe3d-4b9e-bfe0-090413f9526b",
      traps: [
        {
          title: "Iron and steel listed as agro based",
          body: "Iron and steel, cement and aluminium use minerals, so they are mineral based. Agro-based industries use farm products: cotton, jute, silk, wool, sugarcane, oilseeds.",
        },
        {
          title: "India first in jute export",
          body: "India is the largest producer of raw jute and jute goods, but it is second as an exporter. Bangladesh is first.",
        },
        {
          title: "Mumbai and Rishra swapped",
          body: "The first cotton mill was in Mumbai (1854). The first jute mill was at Rishra near Kolkata (1855). Keep the two cities and the two years apart.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmi-location",
      name: "Why an industry is located where it is",
      intuition:
        "A jute mill needs heavy bales of jute, a lot of water and many workers. Put it where all three are close, and the cost of making each sack falls. Every location answer is that idea broken into points.",
      definition:
        "Answer a \"why is this industry located here\" question as a list of **reasons**, one a line. Your textbook gives two worked cases:\n" +
        "- **Jute mills in the Hugli basin:** close to the **jute producing areas**, **cheap water transport**, a good network of **railways, roadways and waterways**, **plenty of water** for processing raw jute, **cheap labour** from West Bengal, Bihar, Odisha and Uttar Pradesh, and **Kolkata** for banking, insurance and port facilities for export.\n" +
        "- **Sugar mills shifting to the south and west** (especially Maharashtra): the cane there has a **higher sucrose content**, the **cooler climate** gives a **longer crushing season**, and **co-operatives are more successful** there.\n" +
        "- **Early cotton mills in Maharashtra and Gujarat:** raw cotton, market, transport with ports, labour and a **moist climate**.",
      formula: {
        label: "Location answer",
        latex: "\\text{raw material} + \\text{transport} + \\text{water or power} + \\text{labour} + \\text{market}",
      },
      authoredExample: {
        prompt: "Why is the sugar industry suited to the co-operative sector?",
        steps: [
          "Sugarcane is crushed only for a few months after harvest, so the industry is seasonal.",
          "A private owner finds it hard to keep a mill idle for the rest of the year.",
          "When the cane growers own the mill together, they share the profit or loss and keep it running each season.",
        ],
        answer: "Because the industry is seasonal, and growers who own the mill together share its profit or loss",
      },
      practiceSet: [
        { prompt: "Give two reasons why sugar mills are moving to Maharashtra.", answer: "The cane has a higher sucrose content, and the cooler climate gives a longer crushing season (co-operatives also do better there)" },
        { prompt: "Why is a large water supply needed near a jute mill?", answer: "Abundant water is needed for processing raw jute" },
        { prompt: "Why are sugar mills set up close to the cane fields?", answer: "Sugarcane is bulky and its sucrose content falls while it is carried a long way" },
      ],
      traps: [
        {
          title: "One reason for a three mark answer",
          body: "A location answer is marked point by point. Write at least as many reasons as the marks, each on its own line.",
        },
      ],
    },
  ],
};
