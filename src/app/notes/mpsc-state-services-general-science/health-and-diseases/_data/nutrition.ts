import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_HD_NUTRITION_NOTE: SubtopicNote = {
  subtopicName: "Nutrition and the Body",
  title: "Nutrition and the Body",
  oneLineDefinition:
    "Vitamin deficiency diseases, where vitamin B12 comes from, good and bad cholesterol, normal blood sugar, and blood in the urine.",
  whyItMatters:
    "Six questions in the bank, three of them on what blood and urine show. Learn the four vitamin deficiencies as a set.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscshdnu-vitamins",
      name: "Vitamins and minerals",
      intuition: "Each vitamin missing from the diet causes one named disease.",
      definition:
        "- Vitamin **A**: night blindness (रातआंधळेपणा). **D**: rickets (मुडदूस). **C**: scurvy. **B12**: anaemia (रक्तक्षय).\n" +
        "- Vitamin **B12** comes from **meat, fish and liver**, and bacteria in the intestine make it.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Match A, D, C, B12 with their deficiency diseases", "Night blindness, rickets, scurvy, anaemia"], pyqExampleId: "25110564-64d4-447a-8a81-433937b0a1a0" },
          { cells: ["Sources of vitamin B12", "Meat, fish, liver and gut bacteria"], pyqExampleId: "7d8033d1-ce21-4b53-b776-11a55e357c11" },
        ],
      },
      pyqExampleId: "25110564-64d4-447a-8a81-433937b0a1a0",
      selfCheckExample: {
        prompt: "Lack of which vitamin causes beriberi?",
        steps: ["Beriberi affects the nerves and heart.", "It is caused by lack of thiamine."],
        answer: "Vitamin B1 (thiamine).",
      },
      practiceSet: [{ prompt: "Which vitamin's lack causes scurvy?", answer: "Vitamin C" }],
      traps: [
        {
          title: "Rickets is D, not A",
          body: "Vitamin **A** is the eye vitamin: night blindness. Vitamin **D** builds bone: its lack is **rickets**.",
        },
        {
          title: "B12 is not in grains",
          body: "Plants do not make vitamin B12. Mushrooms, grains, nuts and soyabean are not its sources; **animal foods** are.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscshdnu-blood",
      name: "Blood and urine",
      intuition: "Routine tests read health from the blood and urine, and each result has a normal range or a name.",
      definition:
        "- **HDL** is the **good** cholesterol; **LDL** is the **bad** one that builds up in arteries.\n" +
        "- Normal blood glucose: fasting about **70 to 100 mg%**, after a meal up to **140 mg%**.\n" +
        "- Blood in the urine is **haematuria**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["HDL is bad cholesterol; HDL blocks arteries", "Neither statement is correct"], pyqExampleId: "e3776d16-6f70-4236-8499-47f768f5522e" },
          { cells: ["Fasting glucose up to 70 mg%; post-lunch up to 140 mg%", "Only b"], pyqExampleId: "d03b30a6-8bb5-45f2-9724-9b954c7baf75" },
          { cells: ["Correct match for urine colour", "Bloody urine: hematuria"], pyqExampleId: "822e978e-aedc-485c-b7aa-50bbfff4682a" },
        ],
      },
      pyqExampleId: "e3776d16-6f70-4236-8499-47f768f5522e",
      selfCheckExample: {
        prompt: "A report shows high LDL. Is that good or bad for the heart?",
        steps: ["LDL carries cholesterol to the arteries, where it builds up.", "That narrows the arteries."],
        answer: "Bad.",
      },
      practiceSet: [{ prompt: "What is blood in the urine called?", answer: "Haematuria" }],
      traps: [
        {
          title: "HDL is the good one",
          body: "Remember **H** for **healthy**: HDL carries cholesterol away. **LDL** is the bad cholesterol that blocks arteries.",
        },
        {
          title: "Fasting sugar goes above 70",
          body: "Normal fasting glucose runs up to about **100 mg%**, so a limit of 70 is wrong; 140 after a meal is right.",
        },
      ],
    },
  ],
};
