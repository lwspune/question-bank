import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Absorption of Water",
  title: "Mechanism of Water Absorption: Passive and Active",
  oneLineDefinition:
    "Passive absorption driven by transpiration pull, and active absorption driven by root pressure, osmotic and non-osmotic.",
  whyItMatters:
    "One exercise question: describe the mechanism of absorption of water. Learn the passive and active modes side by side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-active-passive",
      name: "Passive and active absorption",
      intuition:
        "By day the leaves pull water up and the root is just a pipe: passive. At night the pull stops, and the living root cells push water in, spending energy: active.",
      definition:
        "**Passive absorption** (the main way):\n" +
        "- Water is absorbed **through** the roots, not **by** them; about **98%** of water is absorbed passively.\n" +
        "- Driving force: **transpiration pull**, which creates tension in the xylem that is passed down to the roots.\n" +
        "- Along the DPD gradient; **no ATP** used, so respiration is unaffected.\n" +
        "- By **day**, while transpiration goes on; it stops at night.\n\n" +
        "**Active absorption:**\n" +
        "- Water is absorbed by the **activity of root cells**; driving force: **root pressure**.\n" +
        "- Usually at **night**, when stomata are closed.\n" +
        "- Uses **ATP** from respiration.\n" +
        "- **Osmotic** (Atkins and Priestley, 1922): water follows an osmotic gradient from epiblema to pericycle, building root pressure.\n" +
        "- **Non-osmotic** (Kramer and Thimann, 1959): water is absorbed **against** the concentration gradient using respiratory energy directly; poor oxygen, low temperature and metabolic inhibitors slow it.",
      table: {
        columns: ["Feature", "Passive", "Active"],
        rows: [
          { cells: ["Driving force", "Transpiration pull", "Root pressure"] },
          { cells: ["Energy (ATP)", "Not used", "Used"] },
          { cells: ["Time", "Day", "Night"] },
          { cells: ["Share of water", "About 98%", "Small"] },
        ],
      },
      pyqExampleId: "a2a5e725-fb3a-4135-bd13-6b07d3da720f",
      selfCheckExample: {
        prompt: "A plant is given a respiratory poison. Which mode of water absorption is affected?",
        steps: ["Active absorption needs ATP from respiration.", "Passive absorption needs no ATP."],
        answer: "Active absorption.",
      },
      practiceSet: [
        { prompt: "What is the driving force of passive absorption?", answer: "Transpiration pull" },
        { prompt: "Who proposed non-osmotic active absorption?", answer: "Kramer and Thimann (1959)" },
      ],
      traps: [
        {
          title: "Through the roots, not by them",
          body: "In **passive** absorption the root only conducts; the pull comes from the leaves. In **active** absorption the root cells themselves do the work.",
        },
      ],
    },
  ],
};
