import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Diseases in Humans",
  title: "Common Diseases in Humans",
  oneLineDefinition:
    "Pathogens such as bacteria, viruses, protozoans, worms and fungi cause infectious diseases; each has its own mode of spread, its own symptoms and its own way of prevention.",
  whyItMatters:
    "40 UP Board questions, the most in this chapter, in every year from 2023 to 2026. The board asks the pathogens of typhoid, pneumonia, amoebiasis, ascariasis and filariasis, the Widal test for typhoid, the vectors of malaria and dengue, notes on infectious diseases, and the life cycle of Plasmodium with a diagram, asked five times.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbhh-health",
      name: "Health and the prevention of disease",
      intuition:
        "Health is more than not being ill. Most infectious diseases are kept away by clean food and water, clean surroundings and control of the vectors that carry them.",
      definition:
        "- **Health** is a state of complete **physical, mental and social well-being**. The old idea of good 'humors' (Hippocrates, the Indian Ayurveda system) was set aside after William Harvey showed the circulation of blood.\n" +
        "- Health is affected by **genetic disorders**, **infections** and **life style** (food and water, rest and exercise, habits).\n" +
        "- Diseases that pass from one person to another are **infectious**; others, such as cancer, are **non-infectious**.\n" +
        "- **Personal hygiene**: keep the body clean, drink clean water, eat clean food. **Public hygiene**: proper disposal of waste and excreta, cleaning of water reservoirs, standard practices of hygiene in public catering.\n" +
        "- Air-borne diseases such as pneumonia and the common cold: avoid close contact with infected persons and their belongings.\n" +
        "- **Vector control** for mosquito-borne diseases: no stagnant water near homes, regular cleaning of coolers, **Gambusia** fish in ponds (they feed on larvae), insecticide spraying, **mosquito nets** and **wire mesh** on doors and windows.\n" +
        "- The **female Aedes** mosquito carries **dengue** and **chikungunya**.\n" +
        "- Vaccination programmes have **eradicated smallpox** and controlled polio, diphtheria, pneumonia and tetanus. Antibiotics and other drugs treat many infectious diseases.",
      table: {
        columns: ["Measure", "What it does"],
        rows: [
          { cells: ["Clean water and food", "Stops water-borne and food-borne pathogens such as Salmonella and Entamoeba"] },
          {
            cells: ["Gambusia fish in ponds", "Eats mosquito larvae"],
          },
          { cells: ["Nets and wire mesh", "Keep mosquitoes from biting at night"] },
          { cells: ["Vaccination", "Smallpox eradicated; polio, diphtheria and tetanus controlled"] },
        ],
      },
      selfCheckExample: {
        prompt: "A town has many cases of malaria after the rains. Suggest two steps that cut down the mosquitoes themselves.",
        steps: [
          "Mosquitoes breed in stagnant water, so remove it and clean coolers regularly.",
          "Introduce Gambusia fish into ponds, which eat the larvae, or spray insecticides in ditches.",
        ],
        answer: "Remove stagnant water and clean coolers; release Gambusia fish into ponds (or spray insecticides)",
      },
      practiceSet: [
        { prompt: "Which mosquito transmits malaria?", answer: "The female Anopheles mosquito" },
        { prompt: "Which disease has been completely eradicated by vaccination?", answer: "Smallpox" },
        { prompt: "Name one public hygiene measure against water-borne diseases.", answer: "Proper disposal of waste and excreta, or periodic cleaning of water reservoirs" },
      ],
      pyqExampleId: "b2e8870e-8fe2-4594-8a5d-ea6d925adade",
      traps: [
        {
          title: "Aedes is not Anopheles",
          body: "The female Anopheles carries malaria. Dengue and chikungunya are carried by the female Aedes mosquito.",
        },
        {
          title: "Health is three kinds of well-being",
          body: "Write physical, mental and social well-being. Leaving out the social part loses the definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-bacterial",
      name: "Typhoid, pneumonia and the common cold",
      intuition:
        "Two bacterial diseases and one viral one. Ask where each pathogen settles: the small intestine for typhoid, the alveoli for pneumonia, only the nose and upper passages for a cold.",
      definition:
        "- **Typhoid**: bacterium **Salmonella typhi**; enters the **small intestine** through contaminated food and water and moves to other organs through the blood. Symptoms: **sustained high fever (39 to 40 °C)**, weakness, stomach pain, constipation, headache and loss of appetite; intestinal perforation and death in severe cases. Confirmed by the **Widal test**.\n" +
        "- **Mary Mallon**, nicknamed **Typhoid Mary**, was a cook and a **carrier**: she spread typhoid through the food she prepared for several years.\n" +
        "- **Pneumonia**: bacteria **Streptococcus pneumoniae** and **Haemophilus influenzae** infect the **alveoli**, which fill with fluid and make breathing hard. Symptoms: fever, chills, cough, headache; in severe cases the **lips and finger nails turn gray to bluish**. Spread by inhaling **droplets or aerosols** from an infected person, or by sharing glasses and utensils.\n" +
        "- **Common cold**: a group of viruses, the **rhino viruses**, infect the **nose and respiratory passage but not the lungs**. Symptoms: nasal congestion and discharge, sore throat, hoarseness, cough, headache, tiredness; lasts **3 to 7 days**. Spread by droplets from cough or sneeze, inhaled directly or through contaminated objects.",
      table: {
        columns: ["Disease", "Pathogen", "Where it settles"],
        rows: [
          {
            cells: ["Typhoid", "Salmonella typhi (bacterium)", "Small intestine, then other organs"],
          },
          {
            cells: ["Pneumonia", "Streptococcus pneumoniae, Haemophilus influenzae", "Alveoli of the lungs"],
          },
          {
            cells: ["Common cold", "Rhino viruses", "Nose and respiratory passage, not the lungs"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A patient has a fever that stays at about 39.5 °C, with stomach pain and constipation. Which test confirms the disease, and through what does the pathogen enter?",
        steps: [
          "A sustained high fever with stomach pain and constipation points to typhoid.",
          "Typhoid is confirmed by the Widal test; Salmonella typhi enters through contaminated food and water.",
        ],
        answer: "Widal test; through contaminated food and water",
      },
      practiceSet: [
        { prompt: "Which part of the respiratory system does the common cold not reach?", answer: "The lungs" },
        { prompt: "How does pneumonia spread from one person to another?", answer: "By inhaling droplets or aerosols released by an infected person, or by sharing glasses and utensils" },
        { prompt: "What colour do the lips and nails turn in severe pneumonia?", answer: "Gray to bluish" },
      ],
      pyqExampleId: "6e9895ed-3c5a-432d-a35e-a14517e25347",
      traps: [
        {
          title: "Haemophilus causes pneumonia, not influenza here",
          body: "In NCERT, Haemophilus influenzae is named with Streptococcus pneumoniae as a cause of pneumonia. Do not match it to the common cold or to intestinal symptoms.",
        },
        {
          title: "The cold spares the lungs",
          body: "Rhino viruses infect the nose and respiratory passage only. A lung infection with fluid in the alveoli is pneumonia.",
        },
        {
          title: "A carrier is not ill",
          body: "Mary Mallon carried Salmonella typhi and spread it through the food she cooked. A carrier spreads a pathogen without the disease showing in her.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-malaria",
      name: "Malaria and the life cycle of Plasmodium",
      intuition:
        "Plasmodium needs two hosts. It reproduces asexually in the human, in the liver and then in the red blood cells; its sexual stages meet in the mosquito's gut and its sporozoites wait in the mosquito's salivary glands.",
      definition:
        "- **Plasmodium** is a protozoan; **P. vivax**, **P. malaria** and **P. falciparum** cause different malaria. **P. falciparum** causes **malignant malaria**, the most serious and can be fatal.\n" +
        "- Plasmodium enters the human body as **sporozoites** (the infectious form) through the bite of an infected **female Anopheles** mosquito.\n" +
        "- The parasites first multiply in the **liver cells**, then attack the **red blood cells**, where they multiply asexually and burst the RBCs.\n" +
        "- The rupture of RBCs releases a toxic substance, **haemozoin**, which causes the **chill and high fever recurring every three to four days**.\n" +
        "- When a female Anopheles bites an infected person, the parasites (gametocytes) enter the mosquito, **fertilisation and development take place in the mosquito's stomach**, and the sporozoites so formed are stored in its **salivary glands**. Its next bite injects them into a new human.\n" +
        "- The parasite needs **two hosts**: the human (asexual multiplication) and the mosquito (sexual stages). The female Anopheles is also the **vector** that carries it.",
      table: {
        columns: ["Stage", "Where", "What happens"],
        rows: [
          {
            cells: ["Sporozoites", "Injected by the bite of a female Anopheles", "The infectious form enters the human"],
          },
          { cells: ["Liver stage", "Liver cells", "Asexual multiplication; no symptoms yet"] },
          { cells: ["Blood stage", "Red blood cells", "Asexual multiplication; the cells burst"] },
          {
            cells: ["Sexual stage", "Mosquito's stomach", "Gametocytes fuse; sporozoites form"],
          },
          { cells: ["Waiting stage", "Mosquito's salivary glands", "Sporozoites stored for the next bite"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the symptoms of malaria not appear on the day the mosquito bites?",
        steps: [
          "The sporozoites first go to the liver and multiply there.",
          "Only later do they attack the red blood cells; the fever begins when the RBCs burst and release toxin.",
        ],
        answer: "The parasites multiply in the liver first; symptoms start only when they burst the red blood cells",
      },
      practiceSet: [
        { prompt: "Which species of Plasmodium causes malignant malaria?", answer: "Plasmodium falciparum" },
        { prompt: "Where in the mosquito are the sporozoites stored?", answer: "In the salivary glands" },
        { prompt: "Name the toxin released when the red blood cells burst.", answer: "Haemozoin" },
        { prompt: "Where do fertilisation and development of Plasmodium take place?", answer: "In the stomach (gut) of the female Anopheles mosquito" },
      ],
      pyqExampleId: "2e234527-ca2f-46fb-96be-9a373fd32cbc",
      traps: [
        {
          title: "Liver first, then blood",
          body: "Sporozoites go to the liver before the red blood cells. A flow chart that sends them straight into RBCs misses a stage.",
        },
        {
          title: "Sexual stages are in the mosquito",
          body: "In the human Plasmodium multiplies asexually. Fertilisation happens in the mosquito's stomach, not in human blood.",
        },
        {
          title: "Only the female Anopheles",
          body: "Write 'female Anopheles mosquito', both words, when naming the vector of malaria.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-worms",
      name: "Amoebiasis, ascariasis, filariasis and ringworm",
      intuition:
        "One protozoan of the large intestine, two worms and a group of fungi. Each is pinned down by one striking symptom: blood and mucus in stools, a blocked intestine, swollen legs, dry scaly patches.",
      definition:
        "- **Amoebiasis (amoebic dysentery)**: protozoan **Entamoeba histolytica** in the **large intestine**. Symptoms: constipation, abdominal pain and cramps, **stools with excess mucous and blood clots**. **Houseflies** are **mechanical carriers** that carry the parasite from faeces to food and water.\n" +
        "- **Ascariasis**: the common round worm **Ascaris**, an intestinal parasite. Symptoms: **internal bleeding, muscular pain, fever, anaemia and blockage of the intestinal passage**. Eggs pass out with the faeces and contaminate soil, water and plants; a healthy person is infected through contaminated water, vegetables and fruits.\n" +
        "- **Filariasis (elephantiasis)**: filarial worms **Wuchereria** (**W. bancrofti** and **W. malayi**) live in the **lymphatic vessels** of the lower limbs. A slow, chronic inflammation causes **gross deformities**; the genital organs are often affected too. Transmitted by the **bite of the female mosquito vector**.\n" +
        "- **Ringworm**: fungi of the genera **Microsporum, Trichophyton and Epidermophyton**. **Dry, scaly lesions** on the skin, nails and scalp, with intense itching. **Heat and moisture** help the fungi grow, so the groin and the skin between the toes are common sites. Spread from soil or by using towels, clothes and even combs of infected persons.",
      table: {
        columns: ["Disease", "Pathogen", "Mark of the disease"],
        rows: [
          {
            cells: ["Amoebiasis", "Entamoeba histolytica", "Stools with mucous and blood clots; houseflies carry it"],
          },
          {
            cells: ["Ascariasis", "Ascaris", "Internal bleeding, anaemia, blocked intestine"],
          },
          { cells: ["Filariasis", "Wuchereria bancrofti, W. malayi", "Lymphatic vessels of the lower limbs inflamed"] },
          { cells: ["Ringworm", "Microsporum, Trichophyton, Epidermophyton", "Dry scaly lesions with itching"] },
        ],
      },
      selfCheckExample: {
        prompt: "A person who walks barefoot in wet fields has itchy, dry, scaly patches between the toes. Name the disease and one genus that causes it.",
        steps: [
          "Dry, scaly, itchy lesions in warm, moist places are the mark of ringworm.",
          "Ringworm is caused by fungi such as Microsporum, Trichophyton or Epidermophyton.",
        ],
        answer: "Ringworm; caused by a fungus such as Trichophyton",
      },
      practiceSet: [
        { prompt: "In which part of the body do filarial worms live?", answer: "In the lymphatic vessels, especially of the lower limbs" },
        { prompt: "How does a healthy person get ascariasis?", answer: "Through water, vegetables or fruits contaminated with eggs passed in the faeces of an infected person" },
        { prompt: "Name the two species of Wuchereria.", answer: "W. bancrofti and W. malayi" },
      ],
      pyqExampleId: "371d979a-59a2-4371-8df9-c10a5e99dbd6",
      traps: [
        {
          title: "Large intestine for Entamoeba",
          body: "Salmonella typhi enters the small intestine; Entamoeba histolytica lives in the large intestine.",
        },
        {
          title: "Houseflies only carry",
          body: "A housefly is a mechanical carrier of amoebiasis: the parasite does not develop in it. Do not call it a host.",
        },
        {
          title: "Filariasis is spread by a mosquito",
          body: "Ascariasis spreads through contaminated food and water, but filariasis is passed on by the bite of the female mosquito vector.",
        },
      ],
    },
  ],
};
