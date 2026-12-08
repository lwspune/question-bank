import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_NU_BODY_NOTE: SubtopicNote = {
  subtopicName: "Plants and the Human Body",
  title: "Plants and the Human Body",
  oneLineDefinition:
    "Green plants make food from carbon dioxide and water in sunlight and give out oxygen through stomata, and the human body removes its liquid waste through the kidneys as urine.",
  whyItMatters:
    "All five questions of the chapter are on this page: four on plants (what photosynthesis takes in and gives out, and what guard cells do), and one on how much urine an adult passes in a day.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9nubo-photosynthesis",
      name: "Photosynthesis and stomata",
      intuition:
        "A leaf is a small kitchen. Carbon dioxide comes in from the air through tiny pores, water comes up from the roots, sunlight is the fire and the green chlorophyll is the cook. The food made is sugar (stored as starch), and oxygen is left over and goes out through the same pores.",
      definition:
        "- **Photosynthesis**: green plants make food (glucose) from **carbon dioxide and water**, using **sunlight**, in the presence of **chlorophyll**. **Oxygen** is given out.\n" +
        "- Raw materials: carbon dioxide and water. Needed besides: sunlight and chlorophyll. Products: glucose and oxygen.\n" +
        "- **Stomata** are tiny pores on the leaf. Each is surrounded by two **guard cells**, which **open and close the stoma**, controlling gas exchange and water loss.\n" +
        "- **Transpiration**: loss of water vapour through the stomata; it pulls water up the **xylem**. Food made in leaves moves through the **phloem**.\n" +
        "- **Respiration** is the reverse in effect: food is broken down with oxygen to release energy, and carbon dioxide is given out. It goes on in every living cell, day and night.",
      formula: {
        label: "Photosynthesis",
        latex: "\\text{carbon dioxide} + \\text{water} \\xrightarrow[\\text{chlorophyll}]{\\text{sunlight}} \\text{glucose} + \\text{oxygen}",
        symbols: [],
      },
      authoredExample: {
        prompt: "A potted plant is kept in a dark cupboard for two days. Will its leaves show starch?",
        steps: [
          "Starch comes from glucose made in photosynthesis.",
          "In the dark there is no sunlight, so no photosynthesis; the stored starch is used up.",
        ],
        answer: "No, the leaves will have no starch",
      },
      selfCheckExample: {
        prompt: "Which chemical test shows starch in a leaf?",
        steps: ["Iodine turns starch blue-black."],
        answer: "The iodine test (blue-black colour)",
      },
      practiceSet: [
        { prompt: "Which pigment traps sunlight in a leaf?", answer: "Chlorophyll" },
        { prompt: "Through which tissue does water move up a plant?", answer: "Xylem" },
        { prompt: "Which gas do plants give out at night?", answer: "Carbon dioxide (from respiration)" },
        { prompt: "What is the loss of water vapour from leaves called?", answer: "Transpiration" },
      ],
      pyqExampleId: "876fc2b7-729b-4736-bf1b-e37bba353613",
      traps: [
        {
          title: "Raw material against product",
          body: "Sort every gas into what the plant takes in and what it gives out before you answer. A question may ask for the one item that does NOT belong to a list.",
        },
        {
          title: "Xylem and phloem swapped",
          body: "Xylem carries water and minerals up from the roots; phloem carries food from the leaves. Neither is the job of the cells round a stoma.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9nubo-excretion",
      name: "Excretion in humans",
      intuition:
        "The blood picks up waste from every cell, and the two kidneys clean it, the way a filter cleans water. The waste leaves as urine, which is mostly water with urea dissolved in it. How much urine a person makes changes with how much they drink and sweat, but it stays within a normal range.",
      definition:
        "- **Excretion**: removing the waste made in the body. The main liquid waste is **urea**.\n" +
        "- The **excretory system**: two **kidneys**, then two **ureters**, then the **urinary bladder**, then the **urethra**.\n" +
        "- Each kidney has about a million tiny filters called **nephrons**.\n" +
        "- Urine is about **95% water**, with about **2.5% urea** and the rest other wastes. An adult normally passes about **1 to 1.8 litres** a day.\n" +
        "- If the kidneys fail, the blood is cleaned by a machine: **dialysis**.",
      table: {
        columns: ["Organ", "Waste it removes"],
        rows: [
          { cells: ["Kidneys", "Urea, extra water and salts (as urine)"] },
          { cells: ["Lungs", "Carbon dioxide"] },
          { cells: ["Skin", "Water and salts (as sweat)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do we pass less urine on a hot summer day?",
        steps: ["More water leaves the body as sweat."],
        answer: "Much of the water is lost through sweating",
      },
      practiceSet: [
        { prompt: "Where is urine stored before it leaves the body?", answer: "The urinary bladder" },
        { prompt: "What are the filtering units of the kidney called?", answer: "Nephrons" },
        { prompt: "What is the main waste dissolved in urine?", answer: "Urea" },
        { prompt: "What is done for a person whose kidneys have failed?", answer: "Dialysis" },
      ],
      pyqExampleId: "a753aa86-417a-4a25-b422-b348b304cb21",
      traps: [
        {
          title: "Ureter or urethra",
          body: "The ureters run from each kidney to the bladder; the single urethra carries urine out of the body. The names differ by two letters, so read them slowly.",
        },
        {
          title: "Drinking water against passing urine",
          body: "An adult drinks more water in a day than the urine passed, because water also leaves as sweat and breath. Do not take the drinking figure for the urine figure.",
        },
      ],
    },
  ],
};
