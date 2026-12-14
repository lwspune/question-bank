import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_HD_INFECTIONS_NOTE: SubtopicNote = {
  subtopicName: "Infectious Diseases",
  title: "Infectious Diseases",
  oneLineDefinition:
    "Which germ causes which disease: viruses such as HIV, hepatitis, Zika and West Nile, bacteria in food and in whooping cough, and the protozoa behind malaria and sleeping sickness.",
  whyItMatters:
    "Fifteen questions in the bank, three of them on malaria alone. Learn the causes in the tables below and how each disease spreads.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscghdin-viruses",
      name: "Viral diseases",
      intuition:
        "A virus is named by the disease or the place it was found, and how it spreads decides how it is controlled.",
      definition:
        "- **Hepatitis A** spreads through **contaminated food and water**; **hepatitis B** through **blood, needles and unprotected sex**, and damages the liver.\n" +
        "- **AIDS**: HIV; **chickenpox**: varicella-zoster; **haemorrhagic fever**: dengue. **Ritonavir** treats HIV.\n" +
        "- HIV is controlled by **screening blood, safe sex, not sharing needles and antivirals for mothers**: all four.\n" +
        "- **Zika** is spread by **Aedes aegypti**, is named after the **Zika Forest of Uganda** and passes from a pregnant mother to her baby.\n" +
        "- **West Nile encephalitis** is an inflammation of the **brain**, first found in **Uganda in 1937**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Cause of infectious hepatitis from food and water", "Hepatitis A virus"], pyqExampleId: "c2132ac3-367d-4947-a940-fd8bb54edb58" },
          { cells: ["Virus spread by needles and unprotected sex", "Hepatitis B"], pyqExampleId: "7ae6a6bc-65a0-46c9-8939-e7a7466af468" },
          { cells: ["AIDS, chickenpox, liver cirrhosis, haemorrhagic fever", "HIV, varicella-zoster, hepatitis B, dengue"], pyqExampleId: "d3a1c67a-9275-4b45-9af9-f4777388be0c" },
          { cells: ["Drug for HIV", "Ritonavir"], pyqExampleId: "45de778d-879f-4d97-b434-9aba0df583a5" },
          { cells: ["Ways to control HIV/AIDS", "All four: blood screening, safe sex, no needle sharing, antivirals for mothers"], pyqExampleId: "deaa5142-4ab1-4b40-9a17-9e3c434db0f1" },
          { cells: ["Zika: Aedes, Zika Forest of Uganda, mother to baby", "All three correct"], pyqExampleId: "b7b5935e-11fe-4296-ba1f-7b7d43d953fa" },
          { cells: ["West Nile encephalitis", "Brain; Uganda, 1937"], pyqExampleId: "77a77c9d-99c0-4b40-907a-48cdd56ee792" },
        ],
      },
      pyqExampleId: "d3a1c67a-9275-4b45-9af9-f4777388be0c",
      selfCheckExample: {
        prompt: "A disease spreads through shared syringes. Is it more likely hepatitis A or hepatitis B?",
        steps: ["Hepatitis A spreads through food and water.", "Hepatitis B spreads through blood."],
        answer: "Hepatitis B.",
      },
      practiceSet: [
        { prompt: "Which virus causes chickenpox?", answer: "Varicella-zoster" },
        { prompt: "Which mosquito spreads Zika?", answer: "Aedes aegypti" },
      ],
      traps: [
        {
          title: "A by mouth, B by blood",
          body: "Food, water and shellfish point to **hepatitis A**; needles and sex point to **hepatitis B**. The options put both letters side by side.",
        },
        {
          title: "Uganda 1937, not South Africa 1999",
          body: "West Nile virus was **found in Uganda in 1937** and attacks the **brain**. 1999 is when it reached New York, a different fact.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghdin-bacteria",
      name: "Bacteria and flukes",
      intuition:
        "Some bacteria live without air and some poison food before it is eaten; the exam asks which is which.",
      definition:
        "- **Clostridium** grows **without air**, so it can grow in **sealed food tins**.\n" +
        "- **Staphylococcal food poisoning** comes from eating a **toxin already made** in the food (preformed enterotoxin).\n" +
        "- **Whooping cough**: **Bordetella pertussis**.\n" +
        "- **Antimony compounds** were the drugs for **schistosomiasis**, the blood fluke disease.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Bacteria that grow in airtight food containers", "Clostridium"], pyqExampleId: "756079d8-5442-4c78-85cd-4b4c9735df5d" },
          { cells: ["Cause of staphylococcal food poisoning", "Eating preformed enterotoxin"], pyqExampleId: "99946b3e-b3aa-4485-a54e-fc90cac78e9a" },
          { cells: ["Cause of whooping cough", "Bordetella pertussis"], pyqExampleId: "dd509dcd-d4ea-4eb4-b761-00220f0e051f" },
          { cells: ["Antimony compounds treat", "Schistosomiasis"], pyqExampleId: "4560dce9-8236-4865-acc6-1f4517332780" },
        ],
      },
      pyqExampleId: "dd509dcd-d4ea-4eb4-b761-00220f0e051f",
      selfCheckExample: {
        prompt: "Why can food poisoning start within hours of a meal?",
        steps: ["In staphylococcal food poisoning the toxin is already in the food.", "Nothing has to grow in the gut first."],
        answer: "Because the toxin was made in the food before it was eaten.",
      },
      practiceSet: [{ prompt: "Which bacterium causes whooping cough?", answer: "Bordetella pertussis" }],
      traps: [
        {
          title: "Clostridium, the one that needs no air",
          body: "Staphylococcus, Bacillus and Streptococcus are the decoys. A sealed tin has no oxygen, and **Clostridium** grows there.",
        },
        {
          title: "Not all of the above",
          body: "The other options describe infections of a wound or a mucous surface. Food poisoning is only the **preformed toxin**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghdin-protozoa",
      name: "Malaria and sleeping sickness",
      intuition:
        "Two single-celled parasites, each carried by an insect: Plasmodium by the mosquito, Trypanosoma by the tsetse fly.",
      definition:
        "- **Plasmodium** belongs to the phylum **Protozoa** (प्रोटोझुआ).\n" +
        "- **Malignant (subtertian) malaria**: **Plasmodium falciparum**.\n" +
        "- The cycles of **chills and fever** come from **hemozoin**, a toxic pigment released when the parasites burst the red blood cells.\n" +
        "- **African sleeping sickness**: **Trypanosoma**, spread by the tsetse fly.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Phylum of Plasmodium", "Protozoa"], pyqExampleId: "8c22b379-e9b9-452e-b607-4438c0fccfc2" },
          { cells: ["Malignant subtertian malaria", "Plasmodium falciparum"], pyqExampleId: "3b568819-5b43-4e1e-aeaf-09db2691241f" },
          { cells: ["Toxin behind recurring malaria fever", "Hemozoin"], pyqExampleId: "f55d3020-ee3d-4408-b876-00c536bde5a6" },
          { cells: ["African sleeping sickness", "Trypanosoma"], pyqExampleId: "2947f465-5df8-44f4-a942-f4e57c80a92b" },
        ],
      },
      pyqExampleId: "3b568819-5b43-4e1e-aeaf-09db2691241f",
      selfCheckExample: {
        prompt: "Is the mosquito the parasite in malaria?",
        steps: ["The parasite is Plasmodium, a protozoan.", "The mosquito only carries it from person to person."],
        answer: "No, the mosquito is the carrier.",
      },
      practiceSet: [{ prompt: "Which parasite causes African sleeping sickness?", answer: "Trypanosoma" }],
      traps: [
        {
          title: "Falciparum is the dangerous one",
          body: "Vivax, ovale and malariae cause milder malaria. **Malignant** malaria is **falciparum**.",
        },
        {
          title: "Hemozoin, not interferon",
          body: "Interferon is the body's antiviral protein and hirudin comes from leeches. The fever toxin is **hemozoin**.",
        },
      ],
    },
  ],
};
