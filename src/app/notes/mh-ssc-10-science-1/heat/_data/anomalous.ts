import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_HT_ANOMALOUS_NOTE: SubtopicNote = {
  subtopicName: "Anomalous Behaviour of Water",
  title: "Anomalous Behaviour of Water and Hope's Apparatus",
  oneLineDefinition:
    "Water heated from 0 °C to 4 °C contracts instead of expanding, so its volume is least and its density greatest at 4 °C; Hope's apparatus shows this, and it keeps aquatic life alive under frozen lakes.",
  whyItMatters:
    "10 questions, seven of them from board papers. The board asked below which temperature water expands on cooling (2019), to name the behaviour from the graph (2020) or between 0 °C and 4 °C (2025), whether the volume at 4 °C is maximum (2026), to draw or label Hope's apparatus (2022, 2026), and the role of this behaviour in saving aquatic life (2024). The textbook adds cracked rocks and the volume graph.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ht-anomaly",
      name: "What the anomalous behaviour is",
      intuition:
        "Almost every liquid grows when warmed and shrinks when cooled. Water breaks the rule in one small window: between 0 °C and 4 °C it does the opposite.",
      definition:
        "- In general a liquid **expands** when heated and **contracts** when cooled.\n" +
        "- Water heated from **0 °C to 4 °C contracts** instead of expanding. At **4 °C** its volume is **minimum**. Heated further, it expands.\n" +
        "- So the **density of water is maximum at 4 °C**.\n" +
        "- Put the other way: water cooled **below 4 °C expands**.\n" +
        "- This behaviour of water **between 0 °C and 4 °C** is called the **anomalous behaviour of water**. The graph of the volume of 1 kg of water against temperature has its lowest point at 4 °C.",
      table: {
        columns: ["Temperature range", "Water heated", "Water cooled"],
        rows: [
          {
            cells: ["0 °C to 4 °C", "Contracts (volume falls)", "Expands (volume rises)"],
            pyqExampleId: "fb5621c6-314a-4205-9b99-e2c6eaa1f4a5",
            noteAmber: "Board 2019 MCQ: water expands on cooling below 4 °C.",
          },
          {
            cells: ["At 4 °C", "Minimum volume", "Maximum density"],
            pyqExampleId: "2c79862d-13db-423e-b3f1-4015d0394cf8",
            noteAmber: "Board 2026: 'the volume of water at 4 °C is maximum' is false.",
          },
          { cells: ["Above 4 °C", "Expands, like other liquids", "Contracts"] },
        ],
      },
      selfCheckExample: {
        prompt: "Water at 2 °C is warmed to 6 °C. How does its volume change on the way?",
        steps: [
          "From 2 °C to 4 °C water contracts, so the volume falls.",
          "At 4 °C the volume is least.",
          "From 4 °C to 6 °C water expands, so the volume rises again.",
        ],
        answer: "It first decreases till 4 °C, then increases",
      },
      practiceSet: [
        { prompt: "At what temperature is the density of water maximum?", answer: "4 °C" },
        { prompt: "How do other liquids behave, unlike water, when heated from 0 °C?", answer: "They expand steadily as the temperature rises" },
      ],
      pyqExampleId: "fb5621c6-314a-4205-9b99-e2c6eaa1f4a5",
      traps: [
        {
          title: "Maximum volume at 4 °C",
          body: "At 4 °C the volume is minimum and the density is maximum.",
        },
        {
          title: "Expansion on heating from 0 °C",
          body: "From 0 °C to 4 °C water contracts on heating. It expands only above 4 °C.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ht-hope",
      name: "Hope's apparatus",
      intuition:
        "Cool the middle of a tall jar of water and watch two thermometers, one above and one below. Which one cools first tells you which water is heavier.",
      definition:
        "- **Construction:** a **cylindrical container** filled with water with a **flat bowl** attached round its middle. The bowl holds a **freezing mixture** (ice and salt). **Thermometer T₂** is fixed above the bowl, **thermometer T₁** below it.\n" +
        "- **Observations** (readings every 30 seconds): at first T₁ and T₂ are the same. T₁ (lower part) falls **fast** to **4 °C** and then stays almost steady there. T₂ (upper part) falls **slowly** to 4 °C, then falls **rapidly** to **0 °C**. After that, T₁ also reaches 0 °C.\n" +
        "- **Explanation:** water in the middle cools, its density increases, and it **sinks**, so T₁ falls fast till 4 °C. Below 4 °C water **expands**, its density **decreases**, and it **rises**, so T₂ falls quickly to 0 °C.\n" +
        "- The **point where the two curves cross** shows the temperature of maximum density (4 °C).",
      table: {
        columns: ["Part", "Detail"],
        rows: [
          {
            cells: ["Freezing mixture", "Ice and salt in the flat bowl round the middle"],
            pyqExampleId: "39d3fb78-9e95-49c9-a600-8d8843d49427",
            noteAmber: "Board 2022 asked for a labelled diagram; 2026 gave the figure to label.",
          },
          { cells: ["Thermometer T₁ (below the bowl)", "Falls fast to 4 °C, stays there, reaches 0 °C last"] },
          { cells: ["Thermometer T₂ (above the bowl)", "Falls slowly to 4 °C, then quickly to 0 °C first"] },
          {
            cells: ["Property studied", "Anomalous behaviour of water: maximum density at 4 °C"],
            pyqExampleId: "449ab0b6-a7da-49ad-afea-4b8d4d2893c9",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In Hope's apparatus, why does the upper thermometer reach 0 °C before the lower one?",
        steps: [
          "Water cooled below 4 °C expands and its density decreases.",
          "This lighter, colder water rises to the upper part.",
        ],
        answer: "Water below 4 °C is lighter and rises, so the upper part cools to 0 °C first",
      },
      practiceSet: [
        { prompt: "What is put in the flat bowl of Hope's apparatus?", answer: "A freezing mixture of ice and salt" },
        { prompt: "What does the point of intersection of the two curves of Hope's experiment show?", answer: "The temperature of maximum density of water, 4 °C" },
      ],
      pyqExampleId: "39d3fb78-9e95-49c9-a600-8d8843d49427",
      traps: [
        {
          title: "Unlabelled Hope's apparatus",
          body: "The labels carry the marks: cylindrical container, water, flat bowl with freezing mixture, thermometers T₁ (below) and T₂ (above).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ht-aquatic",
      name: "Effects: aquatic life, cracked rocks and burst pipes",
      intuition:
        "Because water at 4 °C is the heaviest, a lake freezes from the top down, not from the bottom up. The fish below are left in liquid water.",
      definition:
        "- **Aquatic life in cold regions:** as the air cools, surface water becomes denser and sinks till the whole lake is at **4 °C**. Water cooled further below 4 °C becomes **lighter** and **stays on top**, and it freezes there at 0 °C into an **ice layer**. The water below stays at about 4 °C, so plants and animals survive even when the air is below 0 °C.\n" +
        "- **Rocks crack and water pipes burst in winter:** water in cracks or pipes, cooled below 4 °C, **expands**. Shut in on all sides, it pushes on the walls and breaks them.\n" +
        "- Write these as reasons: the statement, the principle (anomalous behaviour, maximum density at 4 °C), the conclusion.",
      table: {
        columns: ["Statement", "Principle", "Conclusion"],
        rows: [
          {
            cells: ["Aquatic life survives in frozen lakes", "Water below 4 °C is lighter and stays on top; ice forms on the surface", "Water below stays at about 4 °C"],
            pyqExampleId: "eff14352-9739-4786-93f3-938411cc1aad",
            noteAmber: "Board 2024 asked the meaning of the anomalous behaviour and its role for aquatic life.",
          },
          { cells: ["Rocks crack in cold regions", "Water in cracks expands when cooled below 4 °C", "The rock is pushed apart"] },
          { cells: ["Water pipes burst in winter", "Water in the pipe expands when cooled below 4 °C", "The pipe breaks"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do rocks crack in cold regions in winter?", answer: "Water in their cracks expands when cooled below 4 °C and pushes the rock apart" },
        { prompt: "Why do water supply pipes break in cold regions in winter?", answer: "Water inside expands when cooled below 4 °C and pushes on the pipe" },
      ],
      pyqExampleId: "eff14352-9739-4786-93f3-938411cc1aad",
      traps: [
        {
          title: "The whole lake freezes",
          body: "Only the top freezes. The water below stays at about 4 °C because the coldest water is the lightest and stays above.",
        },
      ],
    },
  ],
};
