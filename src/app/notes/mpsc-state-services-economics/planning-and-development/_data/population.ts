import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PD_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population Policy and Urbanisation",
  title: "Population Policy and Urbanisation",
  oneLineDefinition:
    "The National Population Policy (लोकसंख्या धोरण) of 2000 with its objectives and goals, the 1976 policy on marriage age, and why India's urbanisation (शहरीकरण) has done little for poverty.",
  whyItMatters:
    "Twelve questions in the bank: eight on population policy, four on urbanisation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspdpo-policy",
      name: "Population policy",
      intuition: "NPP 2000 has three layers: an immediate objective, goals for 2010, and a stable population by 2045.",
      definition:
        "- **Immediate objective**: meet the needs of **health infrastructure** and reproductive care. **Long-term**: a **stable population by 2045**. It encourages the **two-child** norm.\n" +
        "- Goals for 2010: **IMR below 30** per 1,000 births, **MMR below 100** per lakh, **80 per cent** institutional deliveries, **100 per cent** deliveries by trained persons, school dropouts **below 20 per cent**, **100 per cent** registration of births, deaths, marriages and pregnancies, delayed marriage for girls, and control of communicable diseases.\n" +
        "- The **1976** policy set the minimum marriage age at **21 for men** and **18 for women**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Immediate objective of NPP 2000", "Meet the needs of health infrastructure"], pyqExampleId: "759d40b6-7129-484b-8c6e-1ccceef05ee2" },
          { cells: ["NPP socio-demographic goals among five", "IMR <30, delayed marriage, 80% and 100% deliveries"], pyqExampleId: "d8cd0c5c-7f6c-4583-8162-da95735a664e" },
          { cells: ["Year targeted for a stable population", "2045"], pyqExampleId: "f3b245f0-a97e-49e1-a090-e5055d5f149d" },
          { cells: ["Policy that aimed to encourage the two-child norm", "National Population Policy 2000"], pyqExampleId: "e3c52bba-a638-4b85-b50f-917e69ee58e2" },
          { cells: ["NPP 2000: MMR <100 and IMR <30; communicable diseases; MMR <130", "First two"], pyqExampleId: "a7efbe3f-ee2d-44d7-875e-8b670302438c" },
          { cells: ["Policy that set marriage ages of 21 and 18", "National Population Policy 1976"], pyqExampleId: "5228b7a8-54a0-4cbd-9865-f6e0c89623bd" },
          { cells: ["NPP 2000 goals: dropouts <30%; IMR <20; MMR <100; full registration", "Last two"], pyqExampleId: "1033acb0-2727-4427-be22-2daffd1faa32" },
        ],
      },
      pyqExampleId: "d8cd0c5c-7f6c-4583-8162-da95735a664e",
      selfCheckExample: {
        prompt: "What was the NPP 2000 target for infant mortality?",
        steps: ["It is per 1,000 live births.", "The target was a round number under 30."],
        answer: "Below 30 per 1,000 live births.",
      },
      practiceSet: [{ prompt: "By which year did NPP 2000 aim to stabilise India's population?", answer: "2045" }],
      traps: [
        {
          title: "30, 100 and 20",
          body: "IMR below **30**, MMR below **100**, dropouts below **20 per cent**; the options swap these numbers.",
        },
        {
          title: "No marriage law",
          body: "NPP 2000 **promotes** delayed marriage; it did not legislate a higher marriage age.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspdpo-urban",
      name: "Urbanisation",
      intuition: "India's towns grew, but poverty did not fall much with them.",
      definition:
        "- A correlation of **-0.39** between urban population and poverty (Census 2011) means urbanisation **did not do much** to reduce poverty.\n" +
        "- Urbanisation has not aided development because slums were neglected, the unorganised sector was exploited and **capital-intensive** technology created few jobs.\n" +
        "- **Census towns** lack urban **governance** and **infrastructure**, and arise from rapid population growth.\n" +
        "- The World Bank names **poor local governance, weak finances, poor planning** and a **deteriorating environment**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Meaning of a -0.39 correlation of urbanisation with poverty", "Little impact on poverty"], pyqExampleId: "cd685186-67a5-4c46-8355-f462e788b5f9" },
          { cells: ["Why urbanisation has not helped development", "All three factors"], pyqExampleId: "89d2a19b-e006-458c-8f29-1c05f334fe49" },
          { cells: ["Why census towns are a challenge", "No governance, no infrastructure, rapid growth"], pyqExampleId: "d5b06d52-889c-4d81-b880-26dff998c0b9" },
          { cells: ["World Bank's critical issues for India's cities", "All four"], pyqExampleId: "16fb54d2-b512-4123-9087-e7b5b930300e" },
        ],
      },
      pyqExampleId: "d5b06d52-889c-4d81-b880-26dff998c0b9",
      selfCheckExample: {
        prompt: "What is missing in a census town?",
        steps: ["It meets the census test for a town.", "But it is still governed as a village."],
        answer: "An urban governance structure and urban infrastructure.",
      },
      practiceSet: [{ prompt: "Did urbanisation make a deep impact on poverty, by Census 2011?", answer: "No; the impact was small" }],
      traps: [
        {
          title: "Weak, not deep",
          body: "A correlation of **-0.39** is weak; reading it as a deep effect is the trap.",
        },
        {
          title: "Not an increase either",
          body: "A negative correlation cannot mean urbanisation **raised** poverty.",
        },
      ],
    },
  ],
};
