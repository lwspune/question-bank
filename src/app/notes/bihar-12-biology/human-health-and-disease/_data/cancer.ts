import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HH_CANCER_NOTE: SubtopicNote = {
  subtopicName: "Cancer",
  title: "Cancer",
  oneLineDefinition:
    "Cancer is a non-infectious disease in which body cells lose contact inhibition and keep dividing by mitosis, forming tumours; malignant tumours invade nearby tissue and spread through the blood.",
  whyItMatters:
    "2 questions on this page, one from 2024 and one from 2025, both MCQs. Bihar Board asked how cancer cells divide and picked cancer out as the non-infectious disease in a list; contact inhibition, metastasis, carcinogens and the methods of detection are the written answers to have ready.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhh-tumour",
      name: "Contact inhibition, tumours and metastasis",
      intuition:
        "A normal cell stops dividing when it is crowded by its neighbours. A cancer cell ignores the crowd and keeps on dividing by mitosis, so the cells pile up into a lump.",
      definition:
        "- Cell growth and differentiation are tightly controlled in the body; in **cancer cells** these controls **break down**.\n" +
        "- Normal cells show **contact inhibition**: touching other cells stops their uncontrolled growth. Cancer cells have **lost** it.\n" +
        "- So cancer cells go on dividing (by **mitosis**, as all body cells do) and form masses of cells called **tumours**.\n" +
        "- **Benign tumours** stay in the place where they began, do not spread and cause little damage.\n" +
        "- **Malignant tumours** are masses of fast-dividing **neoplastic (tumour) cells**. They invade and damage the normal tissue around them and starve normal cells by taking their nutrients.\n" +
        "- Cells that break off a malignant tumour travel in the **blood** to distant sites and start new tumours there. This is **metastasis**, the most feared property of malignant tumours.",
      table: {
        columns: ["Feature", "Benign tumour", "Malignant tumour"],
        rows: [
          {
            cells: ["Cell division", "Mitosis; the mass stays where it began", "Mitosis, very rapid and uncontrolled"],
            pyqExampleId: "a04d9c98-4fa5-4d29-89a2-752cb74cf329",
            noteAmber: "Board 2025 asked by which method cancer cells divide.",
          },
          { cells: ["Spread", "Stays at its original place", "Invades nearby tissue and spreads by blood"] },
          { cells: ["Damage", "Little", "Serious; starves normal cells"] },
          { cells: ["Metastasis", "Absent", "Present"] },
        ],
      },
      selfCheckExample: {
        prompt: "A lump in a woman's thigh has stayed the same size for years, and no cells from it are found anywhere else. Is it benign or malignant? Give one reason.",
        steps: [
          "A malignant tumour grows fast, invades tissue and sends cells to distant sites.",
          "This lump has stayed in its place and has not spread, which is the mark of a benign tumour.",
        ],
        answer: "Benign: it has stayed confined to where it began and has not spread",
      },
      practiceSet: [
        { prompt: "What is metastasis?", answer: "The spread of cells from a malignant tumour through the blood to distant sites, where they start new tumours" },
        { prompt: "What are the cells of a malignant tumour called?", answer: "Neoplastic or tumour cells" },
        { prompt: "How does a malignant tumour harm the normal cells around it?", answer: "It invades and damages them and starves them by competing for nutrients" },
      ],
      pyqExampleId: "a04d9c98-4fa5-4d29-89a2-752cb74cf329",
      traps: [
        {
          title: "Mitosis, not meiosis",
          body: "Cancer cells are body cells, so they divide by mitosis. Meiosis only forms gametes; amitosis is the option a guess lands on.",
        },
        {
          title: "Define contact inhibition with its effect",
          body: "Write that contact with other cells stops the growth of normal cells, and that cancer cells have lost this. The word alone does not answer a 2-mark question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-carcinogens",
      name: "A non-infectious disease: carcinogens, detection and treatment",
      intuition:
        "No germ passes cancer from one person to another. It begins when something damages a cell's DNA or switches on its cancer genes; doctors then look for it in tissue and images and attack it with surgery, rays, drugs and the immune system.",
      definition:
        "- **Cancer is non-infectious**: it is not caused by a pathogen passing between people, unlike AIDS, malaria and typhoid.\n" +
        "- **Carcinogens** turn normal cells into cancer cells. They are **physical, chemical or biological** agents.\n" +
        "- **Ionising radiations** (X-rays, gamma rays) and **non-ionising radiations** (UV) damage DNA. **Chemicals in tobacco smoke** are a major cause of **lung cancer**.\n" +
        "- **Oncogenic viruses** carry **viral oncogenes**. Normal cells have **cellular oncogenes (c-onc) or proto-oncogenes**, which can cause cancer when activated under certain conditions.\n" +
        "- **Detection**: **biopsy** (thin, stained sections of the suspected tissue studied under a microscope by a pathologist), and **blood and bone marrow tests** for high cell counts in **leukaemia**. **Radiography** (X-rays), **CT** (X-rays, a three-dimensional image) and **MRI** (strong magnetic fields and non-ionising radiation) find cancers of internal organs. Antibodies against cancer-specific antigens, and molecular biology for inherited risk, also help.\n" +
        "- **Treatment**: **surgery**, **radiotherapy** (tumour cells irradiated lethally while protecting normal tissue), **chemotherapy** (drugs that kill cancer cells; side effects such as hair loss and anaemia) and **immunotherapy**. Tumour cells escape the immune system, so patients get **biological response modifiers** such as **α-interferon**, which activate it.",
      table: {
        columns: ["Disease", "Cause", "Infectious?"],
        rows: [
          {
            cells: ["Cancer", "Carcinogens, oncogenes, uncontrolled division", "No"],
            pyqExampleId: "32ee1a01-21b1-4208-ba2e-4ffe17b4f9ed",
            noteAmber: "Board 2024 asked which disease in a list is non-infectious.",
          },
          { cells: ["AIDS", "HIV, a virus", "Yes"] },
          { cells: ["Malaria", "Plasmodium, a protozoan", "Yes"] },
          { cells: ["Typhoid", "Salmonella typhi, a bacterium", "Yes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A miner works for years among radioactive ores, and a factory worker handles strong UV lamps. Which type of carcinogen does each meet, and how does it act?",
        steps: [
          "Radiation from the ore (gamma rays) is ionising radiation; UV is non-ionising radiation. Both are physical carcinogens.",
          "Both kinds of radiation damage DNA, which can turn a normal cell into a cancer cell.",
        ],
        answer: "Both meet physical carcinogens (ionising gamma rays, non-ionising UV), which damage DNA",
      },
      practiceSet: [
        { prompt: "Which technique uses X-rays to form a three-dimensional image of the inside of the body?", answer: "CT (computed tomography)" },
        { prompt: "Name two side effects of chemotherapy.", answer: "Hair loss and anaemia" },
        { prompt: "Which substance is given to activate the immune system against a tumour?", answer: "α-interferon, a biological response modifier" },
        { prompt: "How is leukaemia detected?", answer: "By blood and bone marrow tests for increased cell counts" },
      ],
      pyqExampleId: "32ee1a01-21b1-4208-ba2e-4ffe17b4f9ed",
      traps: [
        {
          title: "MRI does not use X-rays",
          body: "CT and radiography use X-rays. MRI uses strong magnetic fields and non-ionising radiation.",
        },
        {
          title: "Proto-oncogenes are in normal cells",
          body: "Cellular oncogenes sit in every normal cell and cause cancer only when activated. They are not genes brought in by a virus.",
        },
      ],
    },
  ],
};
