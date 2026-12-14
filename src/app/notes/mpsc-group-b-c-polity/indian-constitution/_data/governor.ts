import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_GOVERNOR_NOTE: SubtopicNote = {
  subtopicName: "The Governor",
  title: "The Governor",
  oneLineDefinition:
    "How a Governor is appointed and for how long, how he can be removed, the executive power of the state, and his discretion and his ministers' advice.",
  whyItMatters:
    "Ten questions in the bank, half on appointment and tenure, half on his powers. Articles 154, 155, 156 and 163 answer nearly all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicgo-office",
      name: "Appointment and tenure",
      intuition: "The Governor (राज्यपाल) is the President's appointee and stays only as long as the President wishes.",
      definition:
        "- **Article 155**: appointed by the **President** by warrant under his hand and seal.\n" +
        "- **Article 156**: holds office **during the pleasure of the President**; the term is **generally five years**; he may **resign** to the President; he stays until his **successor takes charge**.\n" +
        "- **Article 157**: a citizen of at least **35 years**. **Article 158**: conditions of his office.\n" +
        "- He has **no security of tenure** and the Constitution gives **no grounds** for removing him.\n" +
        "- The **7th Amendment (1956)** let **one person be Governor of two or more states**.\n" +
        "- The Governor is **part of the State Legislature** (Article 168).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Executive power vested; 35 years; pleasure of the President; grounds of removal laid down", "First three"], pyqExampleId: "768087b6-471d-4ee6-a368-168ead53b7de" },
          { cells: ["Not part of legislature; no security; removable any time; no grounds laid down", "Last three correct"], pyqExampleId: "fed4fa30-e489-49a5-a072-45d8adb9c85f" },
          { cells: ["Pleasure of the President; may resign; five years; until successor", "All correct"], pyqExampleId: "74fdc514-8897-415f-bf9b-c0df576a16ff" },
          { cells: ["False: 158 pleasure; 155 warrant; 154 executive power; 163 ministers", "Only the Article 158 one"], pyqExampleId: "a87d2064-b680-4ba8-9fc5-99bcc87696f3" },
          { cells: ["Amendment allowing one Governor for two or more states", "7th (1956)"], pyqExampleId: "1e2b8419-8e4d-4037-9d34-9a41526fc531" },
        ],
      },
      pyqExampleId: "74fdc514-8897-415f-bf9b-c0df576a16ff",
      selfCheckExample: {
        prompt: "To whom does a Governor send his resignation?",
        steps: ["He is appointed by the President.", "He holds office at the President's pleasure."],
        answer: "The President.",
      },
      practiceSet: [{ prompt: "What is the minimum age to be a Governor?", answer: "35 years" }],
      traps: [
        {
          title: "156, not 158",
          body: "'During the pleasure of the President' is **Article 156**. Article 158 lists the conditions of the office.",
        },
        {
          title: "He is part of the legislature",
          body: "Article 168 makes the **Governor** part of the State Legislature, so 'not an integral part' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicgo-powers",
      name: "Executive power and discretion",
      intuition: "All executive power is in the Governor's name, but he uses it on his ministers' advice, except where he has discretion.",
      definition:
        "- **Article 154**: the **executive power of the state is vested in the Governor**, used directly or through officers under him.\n" +
        "- **Article 163**: a Council of Ministers headed by the Chief Minister aids and advises him, **except where he acts in his discretion**.\n" +
        "- **Article 163(3)**: **no court** may ask what advice ministers gave the Governor.\n" +
        "- The **42nd Amendment** made ministers' advice **binding on the President**; it made no such rule for the Governor.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article giving the Governor discretionary powers", "Article 163"], pyqExampleId: "caeb2699-f559-4f5f-a753-54da24c46ba5" },
          { cells: ["Advice binding on the President, not the Governor; advice not inquired into by courts", "Both correct"], pyqExampleId: "4eab3582-bd2a-45de-adfc-ab2da49b5ee5" },
          { cells: ["Article 154 vests executive power in", "The Governor"], pyqExampleId: "f79a4526-79aa-4be4-9710-4a46d23099b9" },
          { cells: ["Article 154 entrusts the executive powers of the state to", "The Governor"], pyqExampleId: "fab0f1b2-e0b8-4f0b-889d-2b824efc8129" },
          { cells: ["Article vesting the state's executive power in the Governor", "Article 154"], pyqExampleId: "f91bef10-7b2f-45b7-9a76-9a751c073227" },
        ],
      },
      pyqExampleId: "f91bef10-7b2f-45b7-9a76-9a751c073227",
      selfCheckExample: {
        prompt: "Which article says there shall be a Governor for each state?",
        steps: ["Article 154 vests power in him.", "The article just before it creates the office."],
        answer: "Article 153.",
      },
      practiceSet: [{ prompt: "Which article creates the Council of Ministers to aid and advise the Governor?", answer: "Article 163" }],
      traps: [
        {
          title: "Vested in the Governor, not the Chief Minister",
          body: "The Chief Minister leads the government, but Article 154 vests the power in the **Governor**.",
        },
        {
          title: "Binding on the President only",
          body: "The 42nd Amendment bound the **President** to his ministers' advice. It said nothing about the Governor.",
        },
      ],
    },
  ],
};
