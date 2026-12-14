import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_PLANT_PHYSIOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Plant Physiology and Reproduction",
  title: "Plant Physiology and Reproduction",
  oneLineDefinition:
    "Bast fibres and sclereids, the ascent of sap, opening of stomata, macronutrients, nitrogen fixation, plant hormones, the parts of a flower, grafting and apomixis.",
  whyItMatters:
    "Twelve questions in the bank, the biggest Biology page: six on tissues, water and nutrients, six on hormones and reproduction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbipp-water-nutrients",
      name: "Tissues, water and nutrients",
      intuition: "Plants move water up, open their pores with salts, and need some elements in bulk and others in traces.",
      definition:
        "- **Bast fibres** (jute, flax) are **phloem**. Sclereids: macro-, osteo- and asterosclereids; tracheids are not sclereids.\n" +
        "- **J. C. Bose**: sap rises by the **pulsatory activity** of the innermost cortical cells.\n" +
        "- Stomata open when **potassium** collects in the guard cells.\n" +
        "- **Magnesium** is a macronutrient; molybdenum, boron and zinc are micronutrients.\n" +
        "- Nitrogen fixation needs **nitrogenase, ferredoxin and ATP**, without oxygen.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Bast fibres are which part of the plant", "Phloem"], pyqExampleId: "2c00af8d-2b66-4bf3-b0fe-1d7cf374df00" },
          { cells: ["Categories of sclereids", "Macro-, osteo- and asterosclereids"], pyqExampleId: "858df6ee-261c-4f15-bed7-35f7a36c65e6" },
          { cells: ["J. C. Bose: ascent of sap by", "Pulsatory activity"], pyqExampleId: "92c59c4b-2374-4d4c-9084-e6cbc103c593" },
          { cells: ["Element whose build-up in guard cells opens stomata", "Potassium"], pyqExampleId: "777ed4c9-92c6-40be-8af9-8d2569f46e3b" },
          { cells: ["A macronutrient", "Mg"], pyqExampleId: "31f4611e-b25c-4189-9f7d-1e446c10f4bd" },
          { cells: ["Requirements for nitrogen fixation", "Nitrogenase, ferredoxin, ATP"], pyqExampleId: "47b1b774-c4c4-4a42-9ab7-e9313e860726" },
        ],
      },
      pyqExampleId: "777ed4c9-92c6-40be-8af9-8d2569f46e3b",
      selfCheckExample: {
        prompt: "Is iron a macronutrient or a micronutrient for plants?",
        steps: ["Macronutrients are needed in large amounts: N, P, K, Ca, Mg, S.", "Iron is needed only in traces."],
        answer: "A micronutrient.",
      },
      practiceSet: [{ prompt: "Which tissue gives jute fibre?", answer: "Phloem" }],
      traps: [
        {
          title: "Oxygen stops nitrogenase",
          body: "Nitrogenase is destroyed by oxygen, so **aerobic** conditions are not a requirement. The other three are.",
        },
        {
          title: "Bast is phloem",
          body: "Xylem gives wood. Bast fibres come from the **phloem** of the stem.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbipp-hormones-reproduction",
      name: "Plant hormones and reproduction",
      intuition: "A handful of hormones steer growth and ripening; flowers and gardeners both make new plants.",
      definition:
        "- **Ethylene** ripens fruit. Natural hormones: auxins, gibberellins, cytokinins, ethylene, abscisic acid. **Methylene** is not one.\n" +
        "- The **essential whorls** of a flower are the **androecium** and **gynoecium**.\n" +
        "- **Grafting** joins a desired stem to a stock with good roots.\n" +
        "- **Apomixis**: a new plant forms **without fusion of gametes**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Hormone that controls fruit ripening", "Ethylene only"], pyqExampleId: "a2b8f53f-b536-4bce-a767-ec78e53f092a" },
          { cells: ["Not a natural plant growth hormone", "Methylene"], pyqExampleId: "15a27a84-bb7d-420c-9503-7381f1c32071" },
          { cells: ["Essential whorls of a flower", "Androecium and gynoecium"], pyqExampleId: "b2a50401-666f-47ab-88e1-505905ed5364" },
          { cells: ["Joining a desired stem to good roots", "Grafting"], pyqExampleId: "be560e84-af70-40a7-94b2-6a93d8bfab77" },
          { cells: ["Apomixis gives", "A new organism without fusion of gametes"], pyqExampleId: "dcdf7e74-d783-4b8b-b1b4-6a5a3139e29f" },
        ],
      },
      pyqExampleId: "a2b8f53f-b536-4bce-a767-ec78e53f092a",
      selfCheckExample: {
        prompt: "Which plant hormone closes stomata and keeps seeds dormant in dry times?",
        steps: ["It is the stress hormone of plants.", "It is named after leaf fall (abscission)."],
        answer: "Abscisic acid.",
      },
      practiceSet: [{ prompt: "What are the male and female whorls of a flower called?", answer: "Androecium and gynoecium" }],
      traps: [
        {
          title: "Methylene is a chemical group",
          body: "Ethylene is a hormone; **methylene** (\\(\\mathrm{CH_2}\\)) is only a chemical group. The similar names are the trap.",
        },
        {
          title: "Grafting, not budding",
          body: "Budding joins a single bud; layering roots a stem still on the plant. Joining a whole stem to a root stock is **grafting**.",
        },
      ],
    },
  ],
};
