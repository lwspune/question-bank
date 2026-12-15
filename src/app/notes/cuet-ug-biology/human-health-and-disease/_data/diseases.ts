import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Diseases and Cancer",
  title: "Common Diseases and Cancer",
  oneLineDefinition:
    "Which organism causes each common human disease, the symptom that gives it away, and how cancer cells differ from normal cells.",
  whyItMatters:
    "This page has 4 of the chapter's 21 questions. Three match diseases to their pathogens or symptoms, or ask which statement about them is false; one sorts true and false statements about cancer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbhh-pathogens",
      name: "Common diseases: pathogen and symptom",
      intuition:
        "Each common disease in the syllabus comes with three facts worth knowing: the kind of organism that causes it, its scientific name, and one symptom that marks it out. Learn them as a row of a table, because CUET asks them as a matching list.",
      definition:
        "- **Bacterial**: typhoid (*Salmonella typhi*), confirmed by the **Widal test**; pneumonia (*Streptococcus pneumoniae* and *Haemophilus influenzae*), which infects the alveoli.\n" +
        "- **Viral**: common cold (rhinoviruses), which infects the nose and respiratory passage but not the lungs.\n" +
        "- **Protozoan**: malaria (*Plasmodium vivax*, *P. malariae*, *P. falciparum*; spread by the female *Anopheles* mosquito); amoebiasis or amoebic dysentery (*Entamoeba histolytica*; spread by houseflies).\n" +
        "- **Helminths (worms)**: ascariasis (*Ascaris*, the roundworm); filariasis or elephantiasis (*Wuchereria bancrofti* and *W. malayi*; spread by the female *Culex* mosquito).\n" +
        "- **Fungal**: ringworm (*Microsporum*, *Trichophyton*, *Epidermophyton*), common in warm, moist skin folds.",
      table: {
        columns: ["Disease", "Cause", "Telling symptom"],
        rows: [
          { cells: ["Typhoid", "Salmonella typhi (bacterium)", "Sustained high fever; intestinal perforation in severe cases"] },
          { cells: ["Pneumonia", "Streptococcus pneumoniae (bacterium)", "Lips and fingernails turn grey to bluish"] },
          { cells: ["Common cold", "Rhinoviruses", "Nasal congestion, sore throat"] },
          { cells: ["Malaria", "Plasmodium (protozoan)", "Chill and high fever recurring every 3-4 days"] },
          { cells: ["Amoebiasis", "Entamoeba histolytica (protozoan)", "Stools with mucus and blood clots"] },
          { cells: ["Ascariasis", "Ascaris (roundworm)", "Internal bleeding, blocked intestine"] },
          { cells: ["Filariasis", "Wuchereria (roundworm)", "Chronic inflammation of the lower limbs"] },
          { cells: ["Ringworm", "Microsporum, Trichophyton (fungi)", "Dry, scaly, itchy lesions on skin, nails, scalp"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which mosquito spreads filariasis, and which spreads malaria?",
        steps: ["Filarial worms are carried by Culex; Plasmodium by Anopheles."],
        answer: "Female Culex for filariasis; female Anopheles for malaria",
      },
      practiceSet: [
        { prompt: "Which test confirms typhoid?", answer: "The Widal test" },
        { prompt: "Which disease is caused by Entamoeba histolytica?", answer: "Amoebiasis" },
        { prompt: "Is ringworm caused by a worm?", answer: "No, by fungi" },
      ],
      pyqExampleId: "7eadb39a-8558-44ea-8714-e6dfc5771540",
      traps: [
        {
          title: "Ringworm is a fungus",
          body: "Despite its name, ringworm is caused by fungi (Microsporum, Trichophyton, Epidermophyton). The worm diseases are ascariasis and filariasis.",
        },
        {
          title: "Two mosquitoes, two diseases",
          body: "Anopheles carries Plasmodium (malaria); Culex carries Wuchereria (filariasis). Aedes, not asked here, carries dengue.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhh-cancer",
      name: "Cancer",
      intuition:
        "Normal cells stop dividing when they touch their neighbours. Cancer cells have lost that brake, called contact inhibition, so they keep dividing into a mass of cells, a tumour. A tumour that stays in place is benign; one whose cells break away, travel in the blood and start new tumours elsewhere is malignant.",
      definition:
        "- **Contact inhibition** is lost in cancer cells: they divide without control.\n" +
        "- **Benign tumours** stay confined to their original location and cause little damage. **Malignant tumours** invade tissues and spread through the blood to distant sites: **metastasis**.\n" +
        "- **Carcinogens**: ionising radiation (X-rays, gamma rays), non-ionising radiation (UV), chemicals (tobacco smoke) and oncogenic viruses. They damage DNA.\n" +
        "- **Cellular oncogenes** (proto-oncogenes) in normal cells can, when activated, turn a cell cancerous.\n" +
        "- **Detection**: biopsy and histopathology, blood and bone-marrow tests (leukaemia), X-ray, CT and MRI, and monoclonal antibodies against cancer antigens.\n" +
        "- **Treatment**: surgery, radiotherapy, chemotherapy (drugs that kill cancer cells), and immunotherapy with biological response modifiers such as **α-interferon**, which activate the immune system.",
      table: {
        columns: ["Feature", "Benign tumour", "Malignant tumour"],
        rows: [
          { cells: ["Spread", "Stays in one place", "Spreads through blood (metastasis)"] },
          { cells: ["Growth", "Slow, confined", "Fast, invades tissue"] },
          { cells: ["Damage", "Little", "Serious; can be fatal"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which biological response modifier is used in cancer immunotherapy?",
        steps: ["It is a protein that activates the patient's immune system to destroy the tumour."],
        answer: "α-Interferon",
      },
      practiceSet: [
        { prompt: "What is the spread of cancer cells to distant sites called?", answer: "Metastasis" },
        { prompt: "Name a non-ionising radiation that can cause cancer.", answer: "Ultraviolet (UV) radiation" },
        { prompt: "Which property of normal cells is lost in cancer cells?", answer: "Contact inhibition" },
      ],
      pyqExampleId: "219ff5c1-e581-40ee-af76-3e8db017943f",
      traps: [
        {
          title: "Only malignant tumours metastasise",
          body: "A benign tumour stays where it formed. Spread through the blood to other organs is what makes a tumour malignant.",
        },
        {
          title: "Interferon fights both viruses and tumours",
          body: "Interferons protect cells from viral infection (an innate barrier) and α-interferon is also used to treat cancer.",
        },
      ],
    },
  ],
};
