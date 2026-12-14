import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Human Diseases",
  title: "Common Human Diseases: Malaria, Typhoid, Filariasis, Cancer and AIDS",
  oneLineDefinition:
    "Health and the kinds of disease, the pathogen, symptoms, spread and prevention of malaria, amoebiasis, ascariasis, filariasis, typhoid, pneumonia, common cold, ringworm and dengue, and the non-communicable cancer and the viral AIDS.",
  whyItMatters:
    "The busiest page of the chapter: 25 questions. The board asked typhoid twice (cause, symptoms and spread in 2024, cause in 2026) and the disease spread by unsterilised needles (2024). The exercise covers malaria, filariasis, ringworm, cancer, carcinogens and AIDS.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbhh-disease-types",
      name: "Health, kinds of disease and public health measures",
      intuition:
        "Diseases split first by when they begin (at birth or later), and the later ones by whether they can pass from person to person. Those that pass are stopped by breaking their route: clean water, clean hands, no mosquitoes.",
      definition:
        "- **Health** (WHO) is the state of complete physical, mental and social well-being, and not merely the absence of disease or infirmity.\n" +
        "- A **disease** is disturbed functioning of organs or systems, caused by infection, defective diet or heredity.\n" +
        "- **Congenital** diseases are present from birth (genetic or metabolic). **Acquired** diseases develop after birth and are **communicable (infectious)**, such as malaria and typhoid, or **non-communicable**, such as cancer and deficiency diseases.\n" +
        "- **Pathogens** (viruses, bacteria, protozoa, fungi, helminths) cause communicable diseases; many reach us through a **vector**. A **parasite** may be an **ectoparasite** (bedbug) or an **endoparasite** (*Plasmodium*).\n" +
        "- **Incubation period:** the time from invasion by a pathogen to the appearance of symptoms.\n\n" +
        "Public health measures against infectious diseases:\n" +
        "- **Clean drinking water:** boiled, or chlorinated and filtered.\n" +
        "- **Sanitation:** proper sewage and waste disposal; no open defecation.\n" +
        "- **Hygiene:** washing hands with soap after the toilet; hygienic food; washing and cooking vegetables.\n" +
        "- **Vector control:** mosquito nets and repellents, draining stagnant water, insecticides, *Gambusia* fish against larvae.\n" +
        "- **Vaccination** and awareness; isolating patients and avoiding shared clothes and utensils.",
      table: {
        columns: ["Disease", "How it spreads"],
        rows: [
          { cells: ["Amoebiasis", "Faeco-oral route: dirty hands, contaminated food and water"] },
          { cells: ["Malaria", "Bite of an infected female Anopheles mosquito"] },
          { cells: ["Ascariasis", "Food and water contaminated with Ascaris eggs"] },
          {
            cells: ["Pneumonia", "Direct contact, droplets, shared clothes and utensils"],
            pyqExampleId: "ea2dd3f5-1b09-4253-b3fc-bf826fb69d78",
          },
          { cells: ["Typhoid", "Contaminated food and water; houseflies"] },
        ],
      },
      pyqExampleId: "92bb6ce7-1793-4051-b428-2031a216e005",
      selfCheckExample: {
        prompt: "Name two measures to prevent water-borne diseases.",
        steps: ["Water-borne diseases spread through contaminated drinking water and poor sanitation."],
        answer: "Drink boiled or chlorinated and filtered water, and dispose of sewage properly (also wash hands and food).",
      },
      practiceSet: [
        { prompt: "Define health.", answer: "The state of complete physical, mental and social well-being, and not merely the absence of disease or infirmity (WHO)" },
        { prompt: "What are acquired diseases?", answer: "Diseases that develop after birth; they may be communicable or non-communicable" },
        { prompt: "What is the incubation period?", answer: "The time from the invasion of a pathogen to the appearance of symptoms" },
        { prompt: "Give an example of a non-communicable disease.", answer: "Cancer (or a deficiency disease)" },
      ],
      traps: [
        {
          title: "Health is more than no disease",
          body: "The WHO definition has three parts: **physical, mental and social** well-being. Writing only \"absence of disease\" is the very thing the definition rules out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-malaria",
      name: "Malaria and the life cycle of Plasmodium",
      intuition:
        "Plasmodium needs two hosts. It multiplies without sex inside a human's liver and red blood cells, bursting them in waves that bring the cycles of fever, and it reproduces sexually inside the mosquito's gut.",
      definition:
        "- **Malaria** is a vector-borne disease caused by the protist ***Plasmodium***: *P. vivax*, *P. ovale*, *P. malariae* and *P. falciparum*; only **P. falciparum** causes serious illness. The **vector** is the **female *Anopheles*** mosquito.\n" +
        "- **Symptoms** start 7 to 15 days after the bite: fever, headache, chills; then the classic **cycle of high fever, sweating and shivering**, lasting 4 to 6 hours and recurring every two or three days; vomiting, joint pain, anaemia, enlarged spleen, and in severe cases cerebral malaria.\n\n" +
        "Life cycle:\n" +
        "- The infected mosquito injects **sporozoites** (the **infective stage**) into human blood.\n" +
        "- They multiply asexually (**schizogony**) in liver cells and then RBCs. A **schizont** is this dividing stage; it releases **merozoites** that infect new RBCs.\n" +
        "- Some form **gametocytes** in RBCs (gamogony). Taken up by a mosquito, they fertilise in its gut; the zygote becomes an **oocyst**, which forms **sporozoites** (sporogony) that move to the **salivary glands**.\n\n" +
        "Diagnosis by blood smear; treatment with **artemisinin-based combination therapies (ACTs)** and quinine. Prevention: mosquito nets, repellents, draining stagnant water, insecticides, *Gambusia* fish.",
      table: {
        columns: ["Stage", "Where", "What happens"],
        rows: [
          { cells: ["Sporozoite", "Injected by mosquito", "Infective stage"] },
          {
            cells: ["Schizont", "Liver cells, RBCs", "Asexual division (schizogony) into merozoites"],
            pyqExampleId: "7b71a9f5-df4f-49d5-b5de-19abdd21b550",
          },
          { cells: ["Gametocyte", "RBCs", "Taken up by the mosquito"] },
          { cells: ["Oocyst", "Mosquito gut", "Forms sporozoites, which move to salivary glands"] },
        ],
      },
      pyqExampleId: "a41a3c65-e140-44ba-9d0d-5677284b635e",
      selfCheckExample: {
        prompt: "Why does malarial fever come and go in cycles?",
        steps: [
          "Merozoites multiply inside RBCs in step with one another.",
          "They burst the RBCs together every two or three days, releasing toxins that bring on the fever.",
        ],
        answer: "Because the parasites burst the RBCs in synchronised waves every two or three days.",
      },
      practiceSet: [
        { prompt: "Name the pathogen causing malaria.", answer: "Plasmodium (P. vivax, P. ovale, P. malariae, P. falciparum)" },
        { prompt: "What is the infective stage of Plasmodium?", answer: "Sporozoite" },
        { prompt: "What is a schizont?", answer: "The stage of Plasmodium that divides asexually in liver cells or RBCs, releasing merozoites" },
        { prompt: "Which species of Plasmodium causes the most serious malaria?", answer: "Plasmodium falciparum" },
      ],
      traps: [
        {
          title: "Female Anopheles, not Culex or Aedes",
          body: "Malaria: **female *Anopheles***. Filariasis: female *Culex*. Dengue: female *Aedes*. Mixing up the mosquitoes is the commonest slip in this chapter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-other-diseases",
      name: "Typhoid, filariasis, ringworm and other infections",
      intuition:
        "For each disease, learn four things in a fixed order: who causes it, what it does, how it reaches you, and how to stop it. Then any short note writes itself.",
      definition:
        "- **Typhoid:** caused by ***Salmonella typhi***, a gram negative bacterium in the intestine. Symptoms: prolonged fever up to **104 °F**, nausea, fatigue, headache, abdominal pain, constipation or diarrhoea, rose-coloured rash, white-coated tongue, loss of appetite. Spread by **contaminated food and water**; houseflies carry the bacteria. Diagnosed by the **Widal test**; treated with chloromycetin; vaccines Ty21a (oral) and typhoid polysaccharide (injected).\n" +
        "- **Amoebiasis (amoebic dysentery):** *Entamoeba histolytica*; diarrhoea, mucus and blood in stool, cramps; faeco-oral spread; treated with metronidazole.\n" +
        "- **Ascariasis:** the roundworm *Ascaris lumbricoides*; vomiting, worms in faeces, pneumonitis, weight loss; spread by food and water with its eggs.\n" +
        "- **Filariasis (elephantiasis):** nematodes ***Wuchereria bancrofti***, *Brugia malayi*, *B. timori*, spread by the **female *Culex*** mosquito. Larvae enter through the skin, moult twice and settle in the **lymphatic system**, swelling lymph vessels and nodes so the limbs look like an elephant's legs; also hydrocele. Incubation up to 8 to 16 months; treated with diethylcarbamazine citrate.\n" +
        "- **Pneumonia:** inflammation of the alveoli by viruses, bacteria (*Streptococcus pneumoniae*) or fungi; spread by contact and droplets.\n" +
        "- **Common cold:** rhinoviruses and coronaviruses.\n" +
        "- **Ringworm (dermatophytosis):** fungi ***Trichophyton*** and ***Microsporum***, which feed on keratin; red ring-like itchy patches; spread by shared clothes and combs.\n" +
        "- **Dengue:** dengue virus, spread by the **female *Aedes*** mosquito.",
      table: {
        columns: ["Disease", "Pathogen", "Vector or route"],
        rows: [
          {
            cells: ["Typhoid", "Salmonella typhi (bacterium)", "Contaminated food and water"],
            pyqExampleId: "8ba47671-17ea-44b6-b25a-f7f651338829",
          },
          {
            cells: ["Filariasis", "Wuchereria bancrofti (nematode)", "Female Culex mosquito"],
            pyqExampleId: "3b3a92b9-3b97-4d0e-8b5d-d906789d202c",
          },
          {
            cells: ["Ringworm", "Trichophyton, Microsporum (fungi)", "Shared clothes, combs, contact"],
            pyqExampleId: "67798e2a-571e-43ff-b60f-c067a08bf574",
          },
          { cells: ["Amoebiasis", "Entamoeba histolytica (protist)", "Faeco-oral"] },
          { cells: ["Dengue", "Dengue virus", "Female Aedes mosquito"] },
          { cells: ["Common cold", "Rhinoviruses, coronaviruses", "Droplets, contact"] },
        ],
      },
      pyqExampleId: "790544ef-aa1b-4f48-b283-002adbe96b89",
      selfCheckExample: {
        prompt: "How does a person get elephantiasis?",
        steps: [
          "A female Culex mosquito carrying Wuchereria larvae bites a person.",
          "The larvae enter through the skin, mature and lodge in the lymph vessels, which swell.",
        ],
        answer: "Through the bite of an infected female Culex mosquito; the Wuchereria larvae settle in the lymphatic system and cause swelling.",
      },
      practiceSet: [
        { prompt: "Name the causative agent of typhoid.", answer: "Salmonella typhi" },
        { prompt: "Which test is used to diagnose typhoid?", answer: "The Widal test" },
        { prompt: "Name the vector of filariasis.", answer: "The female Culex mosquito" },
        { prompt: "Name the causative agent of ringworm.", answer: "Fungi of the genera Trichophyton and Microsporum" },
        { prompt: "Give two symptoms of typhoid.", answer: "Any two of: prolonged high fever, headache, abdominal pain, rose-coloured rash, white-coated tongue, loss of appetite" },
      ],
      traps: [
        {
          title: "Elephantiasis is caused by a worm",
          body: "The cause of elephantiasis is the nematode ***W. bancrofti***. *P. vivax* causes malaria, and a bedbug is an ectoparasite, not a cause.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-cancer",
      name: "Cancer: tumours, types, causes and treatment",
      intuition:
        "Normal cells divide only when told to and stay in place. Cancer cells ignore both rules: they keep dividing and they break away to settle elsewhere.",
      definition:
        "- Uncontrolled division of cells forms a **tumour**; a **malignant** tumour that can invade other tissues is **cancer**. Specialists in cancer are **oncologists**.\n" +
        "- Signs: new **lumps or masses** (neoplasm), interference with organ function, secretions that alter body functions, crowding out of normal cells, spread to other organs; in leukaemia a very high count of immature WBCs.\n\n" +
        "Types by tissue of origin:\n" +
        "- **Carcinoma:** epithelial tissue (breast, lung, stomach, skin).\n" +
        "- **Sarcoma:** connective tissue (bone, muscle, cartilage, fat).\n" +
        "- **Lymphoma:** lymphatic tissue.\n" +
        "- **Leukaemia:** blood cancer, excess WBCs from the bone marrow.\n" +
        "- **Adenocarcinoma:** glandular tissue (thyroid, pituitary, adrenal).\n\n" +
        "Causes (**carcinogens**, cancer-causing factors): **chemicals**, **radiation** (X rays, gamma rays, UV), **oncogenic viruses** (EBV, HPV), activated **oncogenes**, and **addictions** (smoking and tobacco: mouth, lips, lungs).\n\n" +
        "Treatment: **chemotherapy** (drugs that stop cell division), **radiotherapy** (cobalt, iridium, iodine), **surgery**, **immunotherapy** (interferon as a biological response modifier) and supportive therapy. The **Tata Memorial Hospital**, Kharghar (Mumbai), is a leading cancer centre.",
      table: {
        columns: ["Carcinogen", "Organ affected"],
        rows: [
          { cells: ["Soot; coal tar (3,4-benzopyrene)", "Skin, lungs"] },
          {
            cells: ["Asbestos; mustard gas; nickel and chromium", "Lungs"],
            pyqExampleId: "71fba888-4fee-42c2-a402-70b0a3c3b862",
          },
          { cells: ["Aflatoxin (from Aspergillus flavus)", "Liver"] },
          { cells: ["Vinyl chloride", "Liver"] },
          { cells: ["Cadmium oxide", "Prostate gland"] },
          { cells: ["2-naphthylamine, 4-aminobiphenyl", "Urinary bladder"] },
          { cells: ["Diethylstilbestrol (DES)", "Vagina"] },
        ],
      },
      pyqExampleId: "481bf8f0-7b04-4425-b23d-2585262de31b",
      selfCheckExample: {
        prompt: "How does a benign tumour differ from a malignant one?",
        steps: [
          "A benign tumour grows slowly and stays at its site of origin.",
          "A malignant tumour grows fast and spreads through blood or lymph to form secondary tumours.",
        ],
        answer: "Benign: slow, localised, does not spread. Malignant: rapid, invades tissues and spreads by metastasis.",
      },
      practiceSet: [
        { prompt: "What is metastasis?", answer: "The spread of cancer cells through blood or lymph to form secondary tumours in other organs" },
        { prompt: "What is a carcinogen? Give one example with its target.", answer: "A cancer-causing factor; asbestos affects the lungs (or aflatoxin, liver)" },
        { prompt: "Name the five main types of cancer.", answer: "Carcinoma, sarcoma, lymphoma, leukaemia, adenocarcinoma" },
        { prompt: "What is chemotherapy?", answer: "Treatment with anticancer drugs that check cell division" },
      ],
      traps: [
        {
          title: "Name the target with the carcinogen",
          body: "\"One chemical carcinogen with its target tissue\" needs both: **asbestos, lungs** or **aflatoxin, liver**. The chemical alone earns half.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-aids",
      name: "AIDS",
      intuition:
        "HIV attacks the very cells that run the immune response, the helper T cells. As they fall, infections the body would normally brush aside become deadly.",
      definition:
        "- **AIDS** is **Acquired Immuno Deficiency Syndrome**, caused by **HIV** (human immunodeficiency virus), a **retrovirus** with single-stranded RNA. It destroys **T4 (helper T) lymphocytes**, leaving the body open to opportunistic infections. First noticed in the USA in 1981; India's first case was in 1986 (Tamil Nadu).\n" +
        "- HIV is most concentrated in **blood, semen and cerebrospinal fluid**.\n" +
        "- **Spread:** unsafe sexual contact; **blood transfusion** and **sharing needles**; **mother to child** through the placenta or breast milk. It does **not** spread by casual contact such as hugging, or by insect bites.\n" +
        "- **Course:** initial infection; an **asymptomatic** carrier state (6 months to 10 years); **AIDS related complex** (long fever, fatigue, diarrhoea, night sweats, weight loss over 10%); full **AIDS** with opportunistic infections (pneumonia, tuberculosis, Kaposi sarcoma).\n" +
        "- **Diagnosis:** **ELISA** first; **Western blot** as the **confirmatory** test.\n" +
        "- **Treatment:** no cure; **antiretroviral therapy (ART)** (tenofovir, efavirenz, lamivudine) lowers the viral load.\n" +
        "- **Prevention:** education, screened blood, sterile needles, safe sex. World AIDS Day is **1 December** (red ribbon); **NACO** was set up in 1992; reference centres include **AIIMS** (New Delhi) and NARI and NIV (Pune).",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Full form", "Acquired Immuno Deficiency Syndrome"] },
          { cells: ["Cause", "HIV, a retrovirus (ssRNA)"] },
          { cells: ["Cells destroyed", "T4 (helper T) lymphocytes"] },
          {
            cells: ["Spread", "Sex, infected blood and needles, mother to child"],
            pyqExampleId: "7c28fbbc-b070-4fe6-89b1-021f81f81f01",
          },
          {
            cells: ["Tests", "ELISA (screening), Western blot (confirmatory)"],
            pyqExampleId: "de572c54-0c11-4e0f-93b5-629c0950770b",
          },
        ],
      },
      pyqExampleId: "a54a6c8e-72a2-49ee-90d5-81d647c26734",
      selfCheckExample: {
        prompt: "Which of elephantiasis, AIDS, malaria and hepatitis B is not spread by unsterilised needles?",
        steps: [
          "AIDS, malaria and hepatitis B are carried in blood, so a shared needle can pass them.",
          "Elephantiasis worms reach a person only through a Culex mosquito's bite.",
        ],
        answer: "Elephantiasis.",
      },
      practiceSet: [
        { prompt: "What does AIDS stand for?", answer: "Acquired Immuno Deficiency Syndrome" },
        { prompt: "Which test confirms HIV infection?", answer: "The Western blot" },
        { prompt: "Which cells does HIV destroy?", answer: "T4 (helper T) lymphocytes" },
        { prompt: "Which disease is caused by an unsterilised needle: elephantiasis, AIDS, malaria or dengue?", answer: "AIDS" },
      ],
      traps: [
        {
          title: "ELISA screens, Western blot confirms",
          body: "**ELISA** is the first screening test; the **Western blot** is the **confirmatory** test. The Widal test is for typhoid.",
        },
      ],
    },
  ],
};
