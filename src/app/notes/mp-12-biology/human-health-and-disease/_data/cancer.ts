import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HH_CANCER_NOTE: SubtopicNote = {
  subtopicName: "Cancer",
  title: "Cancer",
  oneLineDefinition:
    "Cancer begins when cells lose contact inhibition and divide without control; carcinogens and activated oncogenes start it, a biopsy and scans find it, and surgery, radiation, drugs and immune boosters treat it.",
  whyItMatters:
    "3 questions, all from MP Board papers: the treatments of cancer (2023, a written OR), a true or false on oncogenes (2024), and in 2025 a long answer describing cancer under four heads: tumour, detection, causes and treatment. Learn those four heads as a ready frame, because the board reuses it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhh-tumour",
      name: "Tumours, carcinogens and detection",
      intuition:
        "A normal cell stops dividing when it touches its neighbours, like people stopping in a full lift. A cancer cell ignores the crowd and keeps dividing, piling into a lump, and a malignant lump even sends cells off through the blood to start new lumps elsewhere.",
      definition:
        "- Normal cells show **contact inhibition**: touching other cells stops their growth. **Cancer cells lose it**, keep dividing and form masses called **tumours**.\n" +
        "- **Benign tumours** stay in their **original place**, do not spread and do little damage.\n" +
        "- **Malignant tumours** are masses of **neoplastic (tumour) cells** that grow fast, **invade and damage** nearby tissue and starve normal cells of nutrients. Cells shed from them travel in the **blood** and start new tumours far away: **metastasis**, the most feared property.\n" +
        "- **Causes**: agents called **carcinogens** turn normal cells cancerous. **Physical**: ionising X-rays and gamma rays, and non-ionising UV, which damage DNA. **Chemical**: carcinogens in **tobacco smoke**, a major cause of lung cancer. **Biological**: **oncogenic viruses** carrying **viral oncogenes**.\n" +
        "- Normal cells carry **cellular oncogenes (c-onc) or proto-oncogenes**; when **activated** under certain conditions they cause cancer.\n" +
        "- **Detection**: a **biopsy** (a thin, stained slice of the suspected tissue studied under a microscope by a pathologist: **histopathology**); **blood and bone marrow tests** for raised cell counts in **leukaemia**; **radiography (X-rays)**, **CT** (computed tomography, a three-dimensional X-ray image) and **MRI** (strong magnetic fields and non-ionising radiation) for internal organs; **antibodies against cancer-specific antigens**; and molecular tests for cancer genes.",
      table: {
        columns: ["Head", "Points to write"],
        rows: [
          { cells: ["Tumour", "Loss of contact inhibition; benign stays put, malignant invades and metastasises"] },
          {
            cells: ["Causes", "Physical (X-rays, gamma rays, UV), chemical (tobacco smoke), biological (oncogenic viruses)"],
            pyqExampleId: "461eebf6-6d61-44af-b265-a074dcb2926c",
            noteAmber: "Board 2024 asked whether cancer-causing genes are called oncogenes (true).",
          },
          { cells: ["Detection", "Biopsy and histopathology, blood and bone marrow tests, X-ray, CT, MRI"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two patients have lumps. Mr A's lump in the neck has stayed the same size in one place for years. Mrs B's lump in the lung has sent cells that started new lumps in her liver. Name each kind of tumour and the property Mrs B's tumour shows.",
        steps: [
          "A lump that stays confined to its original place and does not spread is a benign tumour.",
          "A lump whose cells travel through the blood and form new tumours far away is malignant.",
          "Spread of tumour cells to distant sites is called metastasis.",
        ],
        answer: "Mr A: benign tumour. Mrs B: malignant tumour, showing metastasis",
      },
      practiceSet: [
        { prompt: "Which property of normal cells do cancer cells lose?", answer: "Contact inhibition" },
        { prompt: "Name one physical and one chemical carcinogen.", answer: "Physical: X-rays, gamma rays or UV; chemical: carcinogens in tobacco smoke" },
        { prompt: "What is a biopsy?", answer: "A piece of suspected tissue is cut into thin sections, stained and studied under a microscope" },
        { prompt: "Which test finds leukaemia?", answer: "Blood and bone marrow tests for increased cell counts" },
        { prompt: "What does MRI use to detect changes in living tissue?", answer: "Strong magnetic fields and non-ionising radiation" },
      ],
      pyqExampleId: "34191a2a-e7ba-4416-b575-9267a00dd3ce",
      traps: [
        {
          title: "Benign does not spread",
          body: "Metastasis is a property of malignant tumours only. A benign tumour stays where it began and causes little damage.",
        },
        {
          title: "UV is non-ionising",
          body: "X-rays and gamma rays are ionising radiations; UV is non-ionising. All three damage DNA and are physical carcinogens.",
        },
        {
          title: "Proto-oncogenes are normal genes",
          body: "Cellular oncogenes (proto-oncogenes) are present in normal cells and cause cancer only when activated. Viral oncogenes come with oncogenic viruses.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhh-therapy",
      name: "Treatment of cancer",
      intuition:
        "Doctors attack a tumour from four sides: cut it out, burn it with radiation, poison it with drugs, and wake up the patient's own immune system, which the tumour has learnt to hide from.",
      definition:
        "- **Surgery** removes the tumour.\n" +
        "- **Radiotherapy**: tumour cells are irradiated lethally, with care for the normal tissue around the tumour.\n" +
        "- **Chemotherapy**: drugs kill cancer cells; some are specific for particular tumours. Most have side effects such as **hair loss and anaemia**.\n" +
        "- Most cancers are treated by a **combination of surgery, radiotherapy and chemotherapy**.\n" +
        "- **Immunotherapy**: tumour cells avoid detection and destruction by the immune system, so patients are given **biological response modifiers** such as **α-interferon**, which **activate the immune system** to destroy the tumour.\n" +
        "- Many cancers are **curable if detected early**, which is why detection matters.",
      table: {
        columns: ["Treatment", "How it works", "Point to add"],
        rows: [
          { cells: ["Surgery", "Cuts out the tumour", "Often combined with the other two"] },
          { cells: ["Radiotherapy", "Kills tumour cells with radiation", "Normal tissue around is protected"] },
          { cells: ["Chemotherapy", "Drugs kill cancer cells", "Side effects: hair loss, anaemia"] },
          { cells: ["Immunotherapy", "α-interferon activates the immune system", "Needed because tumours escape immune attack"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A patient's tumour cells are not being attacked by her own white blood cells. Which treatment is aimed at exactly this problem, and name one substance used in it.",
        steps: [
          "Tumour cells can avoid detection and destruction by the immune system.",
          "Immunotherapy gives biological response modifiers that activate the immune system against the tumour.",
          "α-interferon is one such biological response modifier.",
        ],
        answer: "Immunotherapy, with a biological response modifier such as α-interferon",
      },
      practiceSet: [
        { prompt: "Name two side effects of chemotherapy drugs.", answer: "Hair loss and anaemia" },
        { prompt: "What care is taken during radiotherapy?", answer: "The normal tissue surrounding the tumour is protected while tumour cells are irradiated" },
        { prompt: "Which three treatments are usually combined for most cancers?", answer: "Surgery, radiotherapy and chemotherapy" },
      ],
      pyqExampleId: "e4e7aa1e-44f5-472d-aff4-6511a8ece241",
      traps: [
        {
          title: "Interferon here is a treatment",
          body: "In innate immunity interferons protect cells from viruses; in cancer therapy α-interferon is given as a biological response modifier. Name its role in the answer you are writing.",
        },
        {
          title: "Explain each treatment in a line",
          body: "A list of four words earns little. Give each treatment with one line on how it works, and name α-interferon under immunotherapy.",
        },
      ],
    },
  ],
};
