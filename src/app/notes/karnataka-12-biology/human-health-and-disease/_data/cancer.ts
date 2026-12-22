import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HH_CANCER_NOTE: SubtopicNote = {
  subtopicName: "Cancer",
  title: "Cancer",
  oneLineDefinition:
    "Cancer cells have lost contact inhibition and keep dividing into tumours; carcinogens trigger the change, and cancer is found by biopsy and imaging and treated by surgery, radiation, drugs and immunotherapy.",
  whyItMatters:
    "2 questions: in 2025 a 3-mark question on what a carcinogen is, with one physical and one biological example, and in 2026 a 5-mark question that asked for contact inhibition and metastasis (2 marks) and the treatment of cancer (3 marks).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhh-neoplasm",
      name: "Loss of contact inhibition, tumour types and carcinogens",
      intuition:
        "A normal cell stops dividing when it is crowded by its neighbours. A cancer cell ignores the crowd and goes on dividing. Anything that pushes a normal cell into this state is a carcinogen.",
      definition:
        "- In the body, cell growth and differentiation are **highly controlled and regulated**. In cancer cells these controls **break down**.\n" +
        "- **Contact inhibition**: normal cells stop their uncontrolled growth when they come in contact with other cells. Cancer cells have **lost** this property, so they keep dividing into masses of cells called **tumours**.\n" +
        "- **Benign tumours** stay **confined to their original location**, do not spread and cause little damage.\n" +
        "- **Malignant tumours** are masses of proliferating **neoplastic (tumour) cells**. They grow very fast, **invade and damage nearby normal tissue**, and starve normal cells by taking their nutrients.\n" +
        "- **Metastasis**: cells sloughed from a malignant tumour reach distant sites **through the blood** and start new tumours wherever they lodge. It is the **most feared** property of malignant tumours.\n" +
        "- **Carcinogens** are the physical, chemical or biological agents that transform normal cells into cancerous neoplastic cells.\n" +
        "- **Physical**: **ionising radiations** (X-rays, gamma rays) and **non-ionising radiations** (UV) damage DNA. **Chemical**: the carcinogens in **tobacco smoke**, a major cause of **lung cancer**. **Biological**: **oncogenic viruses**, which carry **viral oncogenes**.\n" +
        "- Normal cells carry **cellular oncogenes (c-onc)** or **proto-oncogenes**, which can cause oncogenic transformation when **activated under certain conditions**.",
      table: {
        columns: ["Kind of carcinogen", "Example", "How it acts"],
        rows: [
          {
            cells: ["Physical", "X-rays, gamma rays (ionising); UV (non-ionising)", "Damage DNA"],
            pyqExampleId: "928d6e27-8c73-46d9-9847-5e936d045635",
            noteAmber: "Board 2025 asked for a physical and a biological carcinogen.",
          },
          { cells: ["Chemical", "Carcinogens in tobacco smoke", "A major cause of lung cancer"] },
          { cells: ["Biological", "Oncogenic viruses", "Carry viral oncogenes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Tumour P has stayed the same size in one place for years. Tumour Q has invaded the tissue round it, and similar cells are now growing in the liver. Classify each, and name the property Q shows.",
        steps: [
          "A benign tumour stays confined to where it began and causes little damage, so P is benign.",
          "Q invades nearby tissue and its cells have reached a distant organ through the blood and started a new tumour, so Q is malignant.",
          "Spread to distant sites is metastasis.",
        ],
        answer: "P is benign; Q is malignant and shows metastasis",
      },
      practiceSet: [
        { prompt: "Name the property of normal cells that cancer cells have lost.", answer: "Contact inhibition" },
        { prompt: "Which chemical source is a major cause of lung cancer?", answer: "The carcinogens in tobacco smoke" },
        { prompt: "What are proto-oncogenes?", answer: "Cellular oncogenes (c-onc) present in normal cells, which can cause cancer when activated under certain conditions" },
        { prompt: "Name one non-ionising radiation that can cause cancer.", answer: "UV radiation" },
      ],
      pyqExampleId: "928d6e27-8c73-46d9-9847-5e936d045635",
      traps: [
        {
          title: "UV is non-ionising",
          body: "X-rays and gamma rays are ionising radiations; UV is non-ionising. All three are physical carcinogens because they damage DNA.",
        },
        {
          title: "A biological carcinogen is a virus",
          body: "For a biological example write oncogenic viruses. Tobacco smoke is a chemical carcinogen, not a biological one.",
        },
        {
          title: "Benign tumours do not spread",
          body: "Only malignant tumours invade and metastasise. Calling a spreading tumour benign loses the definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhh-oncotherapy",
      name: "Diagnosis and treatment of cancer",
      intuition:
        "First see the cancer: look at the tissue under a microscope, or take a picture of the inside of the body. Then remove it, burn it with radiation, poison it with drugs, or wake the immune system up against it.",
      definition:
        "- **Early detection** is essential: in many cases it lets the disease be treated successfully.\n" +
        "- **Biopsy and histopathology**: a piece of suspected tissue is cut into thin sections, stained and examined under a microscope by a pathologist. **Blood and bone marrow tests** look for increased cell counts in **leukaemias**.\n" +
        "- **Radiography** (X-rays), **CT (computed tomography)** and **MRI (magnetic resonance imaging)** detect cancers of the **internal organs**. CT uses **X-rays** to give a **three-dimensional image**; MRI uses **strong magnetic fields and non-ionising radiations** to detect changes in living tissue.\n" +
        "- **Antibodies against cancer-specific antigens** detect certain cancers. **Molecular biology** finds genes for inherited susceptibility, so such people can avoid the carcinogen they are sensitive to (tobacco smoke for lung cancer).\n" +
        "- **Treatment**, with a heading for each:\n" +
        "- **Surgery**: the tumour is removed.\n" +
        "- **Radiation therapy**: tumour cells are **irradiated lethally**, taking care of the normal tissue around the tumour.\n" +
        "- **Chemotherapy**: drugs kill cancer cells; some are specific for particular tumours, and most have **side effects such as hair loss and anaemia**.\n" +
        "- **Immunotherapy**: tumour cells **avoid detection and destruction by the immune system**, so patients get **biological response modifiers** such as **α-interferon**, which **activate the immune system** to destroy the tumour.\n" +
        "- Most cancers are treated by a **combination** of surgery, radiotherapy and chemotherapy.",
      table: {
        columns: ["Method", "What it uses or does"],
        rows: [
          { cells: ["Biopsy", "Thin stained sections of tissue examined under a microscope"] },
          { cells: ["Blood and bone marrow tests", "Raised cell counts in leukaemia"] },
          { cells: ["CT", "X-rays, giving a three-dimensional image"] },
          { cells: ["MRI", "Strong magnetic fields and non-ionising radiations"] },
          {
            cells: ["Surgery, radiotherapy, chemotherapy, immunotherapy", "Remove, irradiate, drug, or boost immunity with α-interferon"],
            pyqExampleId: "ca227153-c321-489d-b2c4-e9180c0dcb4f",
            noteAmber: "Board 2026 asked the treatment of cancer for 3 marks, with contact inhibition and metastasis.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A child's blood report shows a very high count of white blood cells and the doctor suspects leukaemia. Which tests confirm it, and why would an MRI scan of the brain not use X-rays?",
        steps: [
          "Leukaemia is detected by blood and bone marrow tests for increased cell counts.",
          "MRI works with strong magnetic fields and non-ionising radiations; it is CT and radiography that use X-rays.",
        ],
        answer: "Blood and bone marrow tests; MRI uses strong magnetic fields and non-ionising radiation, not X-rays",
      },
      practiceSet: [
        { prompt: "Name two side effects of most chemotherapy drugs.", answer: "Hair loss and anaemia" },
        { prompt: "Which imaging technique uses X-rays to give a three-dimensional image?", answer: "CT (computed tomography)" },
        { prompt: "Who examines the stained sections in a biopsy?", answer: "A pathologist" },
        { prompt: "Name a biological response modifier used against cancer.", answer: "α-interferon" },
      ],
      pyqExampleId: "ca227153-c321-489d-b2c4-e9180c0dcb4f",
      traps: [
        {
          title: "Alpha-interferon works through immunity",
          body: "α-interferon does not poison the tumour. It activates the patient's immune system, which then destroys the tumour.",
        },
        {
          title: "Three marks, four treatments",
          body: "A 3-mark 'treatment' answer that names only surgery and drugs is thin. Write surgery, radiation therapy, chemotherapy and immunotherapy, one line each.",
        },
        {
          title: "CT and MRI are not the same",
          body: "CT uses X-rays. MRI uses magnetic fields and non-ionising radiation, so it gives no X-ray dose.",
        },
      ],
    },
  ],
};
