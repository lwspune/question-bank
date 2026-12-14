import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BR_ACTS_NOTE: SubtopicNote = {
  subtopicName: "Viceroys and Constitutional Acts",
  title: "Viceroys and Constitutional Acts",
  oneLineDefinition:
    "Lord Lytton's unpopular acts and the Delhi Darbar of 1877, and the Acts of 1909, 1919, 1935 and 1947 with what each brought in.",
  whyItMatters:
    "Four questions in the bank: two on Lytton's years and two on the Acts. Learn each Act with its one new feature, and each viceroy with his acts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbrac-lytton",
      name: "Lord Lytton",
      intuition:
        "Lord Lytton (Viceroy 1876-80) is remembered for a run of acts that angered educated Indians.",
      definition:
        "- He **lowered** the age limit for the **Indian Civil Service** examination.\n" +
        "- The **Vernacular Press Act** (1878) **restricted** the Indian-language press.\n" +
        "- The **Arms Act** (1878) stopped Indians from keeping arms without a licence.\n" +
        "- He **removed** import duties on **British** goods.\n" +
        "- He held the **Delhi Darbar** of **1877**, which proclaimed Queen Victoria **Empress of India**, while famine raged.",
      table: {
        columns: ["Act", "Under Lytton"],
        rows: [
          { cells: ["Lower age for the Civil Service", "Yes"], pyqExampleId: "4f083da6-0c69-41dc-b3a9-94fca2312820" },
          { cells: ["Vernacular Press Act, Arms Act, 1878", "Yes"], pyqExampleId: "4f083da6-0c69-41dc-b3a9-94fca2312820" },
          { cells: ["Import duties on British goods removed", "Yes"], pyqExampleId: "4f083da6-0c69-41dc-b3a9-94fca2312820" },
        ],
      },
      pyqExampleId: "4f083da6-0c69-41dc-b3a9-94fca2312820",
      selfCheckExample: {
        prompt: "Which viceroy passed the Arms Act of 1878 and the Vernacular Press Act?",
        steps: [
          "Both Acts came in 1878, with the lower Civil Service age.",
          "The viceroy of 1876-80 was Lord Lytton.",
        ],
        answer: "Lord Lytton.",
      },
      practiceSet: [
        { prompt: "In which year was the Delhi Darbar that proclaimed Victoria Empress of India?", answer: "1877" },
        { prompt: "Which Act of 1878 restricted the Indian-language press?", answer: "The Vernacular Press Act" },
        { prompt: "Did Lytton raise or lower the Civil Service age limit?", answer: "He lowered it" },
      ],
      traps: [
        {
          title: "Lytton, not Macaulay",
          body: "**Macaulay** is linked with English education in **1835**. The acts of **1878** are **Lytton's**.",
        },
        {
          title: "Lowered, not raised",
          body: "Lowering the age made the Civil Service harder for Indians to reach. Options may say raised: Lytton **lowered** it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbrac-acts",
      name: "The constitutional Acts",
      intuition:
        "Each Act gave Indians a little more, and each is remembered for one new feature.",
      definition:
        "- **Indian Councils Act, 1909** (the **Morley-Minto Reforms**): **separate representation** for **Muslims** for the first time; meant to calm the moderates (मवाळ) and win Muslim support.\n" +
        "- **Government of India Act, 1919** (Montagu-Chelmsford): **dyarchy in the provinces**.\n" +
        "- **Government of India Act, 1935**: **dyarchy at the Centre**.\n" +
        "- **Indian Independence Act, 1947**: the **Crown** was **no longer** the source of authority.",
      table: {
        columns: ["Act", "New feature"],
        rows: [
          { cells: ["Indian Councils Act, 1909", "Separate representation for Muslims"], pyqExampleId: "73f8f4ec-fa34-47d0-95bf-b7ce99fdf0c7" },
          { cells: ["Government of India Act, 1919", "Dyarchy in the provinces"], pyqExampleId: "73f8f4ec-fa34-47d0-95bf-b7ce99fdf0c7" },
          { cells: ["Government of India Act, 1935", "Dyarchy at the Centre"], pyqExampleId: "73f8f4ec-fa34-47d0-95bf-b7ce99fdf0c7" },
          { cells: ["Indian Independence Act, 1947", "Crown no longer the source of authority"], pyqExampleId: "73f8f4ec-fa34-47d0-95bf-b7ce99fdf0c7" },
          { cells: ["Morley-Minto Reforms", "The Indian Councils Act, 1909"], pyqExampleId: "e5a51782-7019-4713-89a0-ea9669f26262" },
        ],
      },
      pyqExampleId: "73f8f4ec-fa34-47d0-95bf-b7ce99fdf0c7",
      selfCheckExample: {
        prompt: "Which Act brought dyarchy to the provinces, and which to the Centre?",
        steps: [
          "Montagu-Chelmsford's Act of 1919 split provincial subjects between ministers and officials.",
          "The Act of 1935 carried the same split to the Centre.",
        ],
        answer: "Provinces: 1919. Centre: 1935.",
      },
      practiceSet: [
        { prompt: "Which reforms came through the Indian Councils Act, 1909?", answer: "The Morley-Minto Reforms" },
        { prompt: "Which Act first gave Muslims separate representation?", answer: "The Indian Councils Act, 1909" },
        { prompt: "After which Act was the Crown no longer the source of authority?", answer: "The Indian Independence Act, 1947" },
      ],
      traps: [
        {
          title: "1919 provinces, 1935 Centre",
          body: "The two dyarchies are swapped in the options. **1919**: **provinces**. **1935**: **Centre**.",
        },
        {
          title: "Morley-Minto, not Montagu-Chelmsford",
          body: "Both pairs are a Secretary of State and a Viceroy. **1909** is **Morley-Minto**; **Montagu-Chelmsford** is **1919**.",
        },
      ],
    },
  ],
};
