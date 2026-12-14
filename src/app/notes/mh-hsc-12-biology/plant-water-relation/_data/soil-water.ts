import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_SOIL_WATER_NOTE: SubtopicNote = {
  subtopicName: "Water Available to Roots for Absorption",
  title: "Water Available to Roots: The Four Kinds of Soil Water",
  oneLineDefinition:
    "Gravitational, hygroscopic, combined and capillary water in soil, and why only capillary water can be absorbed.",
  whyItMatters:
    "Two questions: the 2026 board paper asked to define combined water, and the exercise MCQ asks which water roots can absorb (capillary).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-soil-water",
      name: "Kinds of soil water",
      intuition:
        "Some soil water drains away, some clings too tightly to soil grains, some is locked in minerals. Only the water held loosely in the small pores is left for the root.",
      definition:
        "Plants absorb water from the **rhizosphere**, the microenvironment around the root. Soil water is of four kinds:\n" +
        "- **Gravitational (free) water:** percolates deep under gravity; **not available**.\n" +
        "- **Hygroscopic water:** held tightly (adsorbed) by fine soil particles; **not available**.\n" +
        "- **Combined water:** present as **hydrated oxides** of silicon, aluminium and others; **not available**.\n" +
        "- **Capillary water:** held in the pores between soil particles by capillarity; the **only water available** for absorption.",
      table: {
        columns: ["Kind", "Available to roots?"],
        rows: [
          { cells: ["Gravitational", "No"] },
          { cells: ["Hygroscopic", "No"] },
          { cells: ["Combined", "No"] },
          { cells: ["Capillary", "Yes"], pyqExampleId: "3695e5ba-7c19-4fa0-b667-8cf1208c084a" },
        ],
      },
      pyqExampleId: "1dcc0d13-6448-43c1-b5e9-6370ca285a13",
      selfCheckExample: {
        prompt: "After heavy rain, water quickly sinks deep into sandy soil. Can roots use it?",
        steps: ["Water draining under gravity is gravitational water.", "It passes beyond the roots."],
        answer: "No. It is gravitational water, which is not available.",
      },
      practiceSet: [
        { prompt: "Which soil water is available to roots?", answer: "Capillary water" },
        { prompt: "What is hygroscopic water?", answer: "Water held tightly by fine soil particles; roots cannot absorb it" },
      ],
      traps: [
        {
          title: "Hygroscopic is held, combined is bound",
          body: "**Hygroscopic** water is adsorbed on soil particles. **Combined** water is chemically part of **hydrated oxides**. Neither is available.",
        },
      ],
    },
  ],
};
