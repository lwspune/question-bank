import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_LYMPH_NOTE: SubtopicNote = {
  subtopicName: "Lymphatic System",
  title: "The Lymphatic System",
  oneLineDefinition:
    "Lymph and how it differs from blood, the lymphatic vessels and ducts that return it to the veins, the lymph nodes of the body and the tonsils.",
  whyItMatters:
    "2 questions, both EASY, both from the 2026 shifts: an analogy on what lymph lacks compared with blood, and where the popliteal lymph nodes sit. Two quick marks if you know the figure of lymph nodes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-lymph",
      name: "Lymph, lymph nodes and ducts",
      intuition:
        "Some fluid always leaks out of the capillaries into the spaces between cells. The lymphatic vessels collect this leak, filter it through nodes and pour it back into the big veins near the heart.",
      definition:
        "- The **lymphatic system** has **lymph, lymphatic vessels and some organs and tissues**.\n" +
        "- **Lymph** (\"clear water\") is a **fluid connective tissue** like blood but **without RBCs, platelets and some proteins**. It carries WBCs, mostly lymphocytes.\n" +
        "- Fluid from the spaces between tissue cells enters the lymphatic capillaries and vessels, and is emptied into the **veins** through the **thoracic duct** and the **right lymphatic duct**.\n" +
        "- **Lymph nodes** in the figure: **cervical** (neck), **axillary** (armpit), **inguinal** (groin) and **popliteal** (behind the **knee**). Other lymphoid organs shown: thymus, spleen, red bone marrow, appendix, tonsils.\n" +
        "- **Tonsils** are small lymphatic nodules of the pharynx, normally **five**, placed to fight inhaled and swallowed germs. Their inflammation is **tonsillitis**; their removal is **tonsillectomy**.",
      table: {
        columns: ["Lymph node group", "Where"],
        rows: [
          { cells: ["Cervical", "Neck"] },
          { cells: ["Axillary", "Armpit"] },
          { cells: ["Inguinal", "Groin"] },
          { cells: ["Popliteal", "Behind the knee (also a pulse point)"], pyqExampleId: "3dde0e23-b9ad-40ea-9781-f65c1350be95" },
        ],
      },
      pyqExampleId: "f4cb2bee-213b-40c1-a86b-5ecfed3b47e6",
      selfCheckExample: {
        prompt: "Through which two ducts does lymph re-enter the blood, and into which kind of vessel?",
        steps: [
          "Lymph collected from the tissues drains into large lymph ducts.",
          "Balbharati names the thoracic duct and the right lymphatic duct, which empty into veins.",
        ],
        answer: "The thoracic duct and the right lymphatic duct; into the veins.",
      },
      practiceSet: [
        { prompt: "What does the word lymph mean?", answer: "Clear water" },
        { prompt: "Which group of lymph nodes lies in the armpit?", answer: "Axillary lymph nodes" },
        { prompt: "How many tonsils are normally present?", answer: "Five" },
        { prompt: "What is the removal of the tonsils called?", answer: "Tonsillectomy" },
      ],
      traps: [
        {
          title: "Lymph keeps its WBCs",
          body: "Lymph lacks **RBCs, platelets and some proteins**. An option that removes the **WBCs** is wrong: lymph is rich in lymphocytes.",
        },
      ],
    },
  ],
};
