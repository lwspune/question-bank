import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_HH_CANCER_NOTE: SubtopicNote = {
  subtopicName: "Cancer",
  title: "Cancer",
  oneLineDefinition:
    "Cancer cells have lost contact inhibition and divide without control; malignant tumours invade nearby tissue and spread to new sites, and carcinogens, oncogenes and viruses can start the change.",
  whyItMatters:
    "10 UP Board questions, in every year from 2023 to 2026. What cancer is, its causes, its prevention, diagnosis and treatment are asked again and again, along with contact inhibition, metastasis and the full form of MRI.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbhh-tumours",
      name: "Contact inhibition, tumours and carcinogens",
      intuition:
        "A normal cell stops dividing when it touches its neighbours. A cancer cell has forgotten this rule, so it piles up into a tumour; a malignant one also breaks away and travels.",
      definition:
        "- In the body, cell growth and differentiation are highly controlled. In **cancer cells** these regulatory mechanisms break down.\n" +
        "- Normal cells show **contact inhibition**: contact with other cells stops their uncontrolled growth. Cancer cells have **lost** this property, so they keep dividing and form masses of cells called **tumours**.\n" +
        "- **Benign tumours** normally stay **confined to their original location**, do not spread and cause little damage.\n" +
        "- **Malignant tumours** are masses of proliferating **neoplastic (tumour) cells**. They grow very rapidly, **invade and damage the surrounding normal tissues**, and starve normal cells by competing for nutrients.\n" +
        "- Cells sloughed from a malignant tumour reach distant sites **through the blood** and start new tumours wherever they lodge. This property, **metastasis**, is the **most feared** property of malignant tumours.\n" +
        "- Agents that turn normal cells into cancerous cells are **carcinogens**: physical, chemical or biological.\n" +
        "- **Ionising radiations** (X-rays, gamma rays) and **non-ionising radiations** (UV) damage DNA. **Chemical carcinogens in tobacco smoke** are a major cause of **lung cancer**.\n" +
        "- **Oncogenic viruses** have genes called **viral oncogenes**. Normal cells carry **cellular oncogenes (c-onc)** or **proto-oncogenes**, which, when activated under certain conditions, can lead to oncogenic transformation.",
      table: {
        columns: ["Carcinogen", "Example", "How it acts"],
        rows: [
          { cells: ["Ionising radiation", "X-rays, gamma rays", "Damages DNA"] },
          { cells: ["Non-ionising radiation", "UV rays", "Damages DNA"] },
          { cells: ["Chemical", "Carcinogens in tobacco smoke", "A major cause of lung cancer"] },
          {
            cells: ["Biological", "Oncogenic viruses", "Carry viral oncogenes"],
          },
          {
            cells: ["Within the cell", "Proto-oncogenes (c-onc)", "Lead to transformation when activated"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Cells from a lump in the breast are found in a lymph node and the lung. Is the lump benign or malignant? Give the reason.",
        steps: [
          "A benign tumour stays where it began and does not spread.",
          "Cells that have reached distant sites through the blood and started new growths show the tumour is malignant.",
        ],
        answer: "Malignant: its cells have spread to distant sites, which benign tumours do not do",
      },
      practiceSet: [
        { prompt: "Name the property of normal cells that cancer cells lose.", answer: "Contact inhibition" },
        { prompt: "How do malignant tumours harm normal cells around them?", answer: "They invade and damage the tissue and starve normal cells by competing for nutrients" },
        { prompt: "Name a non-ionising radiation that can cause cancer.", answer: "UV rays" },
      ],
      pyqExampleId: "0c852c0a-eb9b-4ca0-9523-8f99b1e50d6b",
      traps: [
        {
          title: "Benign tumours stay put",
          body: "A benign tumour stays confined and causes little damage. Only malignant tumours invade and spread.",
        },
        {
          title: "Proto-oncogenes are normal genes",
          body: "Proto-oncogenes are present in normal cells. They lead to cancer only when activated under certain conditions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-cancertreat",
      name: "Detecting and treating cancer",
      intuition:
        "Detection looks at tissue under a microscope or images the inside of the body. Treatment removes, burns or poisons the tumour, or wakes up the immune system against it.",
      definition:
        "- **Early detection** is essential, as the disease can often be treated successfully.\n" +
        "- Detection rests on **biopsy and histopathological** study of the tissue, and **blood and bone marrow tests** for increased cell counts in **leukaemias**. In a biopsy, a piece of suspected tissue is cut into thin sections, stained and examined under a microscope by a pathologist.\n" +
        "- **Radiography** (X-rays), **CT (computed tomography)** and **MRI (magnetic resonance imaging)** detect cancers of the **internal organs**. **CT** uses **X-rays** to make a **three-dimensional image**. **MRI** uses **strong magnetic fields and non-ionising radiations** to detect changes in living tissue.\n" +
        "- **Antibodies against cancer-specific antigens** detect certain cancers. **Molecular biology** detects genes for inherited susceptibility to some cancers; such people may be advised to avoid particular carcinogens, e.g., tobacco smoke for lung cancer.\n" +
        "- Treatment: **surgery**, **radiation therapy** (tumour cells irradiated lethally, sparing nearby normal tissue) and **chemotherapy** (drugs that kill cancer cells; side effects such as **hair loss and anaemia**). Most cancers are treated by a combination of the three.\n" +
        "- Tumour cells **avoid detection and destruction by the immune system**. So patients are given **biological response modifiers** such as **α-interferon**, which **activates the immune system** and helps destroy the tumour. This is **immunotherapy**.",
      table: {
        columns: ["Method", "What it uses or does"],
        rows: [
          { cells: ["Biopsy", "Thin stained sections of tissue seen under a microscope"] },
          { cells: ["Radiography", "X-rays"] },
          {
            cells: ["CT", "X-rays, giving a three-dimensional image"],
          },
          { cells: ["MRI", "Strong magnetic fields and non-ionising radiations"] },
          { cells: ["Chemotherapy", "Drugs that kill cancer cells; hair loss, anaemia"] },
        ],
      },
      selfCheckExample: {
        prompt: "A doctor wants to look for a tumour in the brain without using X-rays. Which technique fits, and what does it use?",
        steps: [
          "Radiography and CT both use X-rays, so they are ruled out.",
          "MRI uses strong magnetic fields and non-ionising radiations.",
        ],
        answer: "MRI, which uses strong magnetic fields and non-ionising radiations",
      },
      practiceSet: [
        { prompt: "How is leukaemia detected?", answer: "By blood and bone marrow tests for increased cell counts" },
        { prompt: "Name two side effects of chemotherapy.", answer: "Hair loss and anaemia" },
        { prompt: "Why are biological response modifiers needed?", answer: "Tumour cells avoid detection and destruction by the immune system; these substances activate it" },
      ],
      pyqExampleId: "8c7926fe-dc58-4e01-9e60-39f1b968b2cc",
      traps: [
        {
          title: "CT uses X-rays, MRI does not",
          body: "CT builds a three-dimensional image from X-rays. MRI uses magnetic fields and non-ionising radiation.",
        },
        {
          title: "Alpha-interferon helps the immune system",
          body: "α-interferon does not kill tumour cells directly; it activates the patient's immune system, which destroys the tumour.",
        },
      ],
    },
  ],
};
