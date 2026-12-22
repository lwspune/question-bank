import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Diseases in Humans",
  title: "Common Diseases in Humans",
  oneLineDefinition:
    "Bacteria, viruses, protozoans, worms and fungi that cause disease are pathogens; each disease is learnt as its pathogen, the part of the body it attacks, how it spreads and its main symptoms.",
  whyItMatters:
    "4 questions, one each in 2024 and 2025 and two in 2026. The board asked the scientific names of the pathogens of typhoid, pneumonia, the common cold, malaria and amoebiasis (5 marks, 2024), the Widal test as an MCQ (2025), and in 2026 the pathogens of filariasis, ringworm and malaria and the diseases caused by Ascaris, Haemophilus influenzae and Trichophyton (3 marks each).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhh-germs",
      name: "Bacterial and viral diseases: typhoid, pneumonia, common cold",
      intuition:
        "Two of these are bacterial and one is viral. Fix each one to the place it attacks: typhoid starts in the small intestine, pneumonia fills the air sacs of the lungs, and a cold stays in the nose and throat.",
      definition:
        "- Organisms that cause disease (bacteria, viruses, fungi, protozoans, helminths) are called **pathogens**. They enter the body, multiply and disturb its normal working.\n" +
        "- **Typhoid**: the bacterium **Salmonella typhi** enters the **small intestine** with contaminated food and water, then travels to other organs through the blood. Signs: **sustained high fever (39 to 40 °C)**, weakness, stomach pain, constipation, headache and loss of appetite. In severe cases the intestine may perforate and the patient may die. It is confirmed by the **Widal test**.\n" +
        "- **Mary Mallon** ('Typhoid Mary') was a cook who was a typhoid **carrier**: she spread the disease for several years through the food she cooked.\n" +
        "- **Pneumonia**: the bacteria **Streptococcus pneumoniae** and **Haemophilus influenzae** infect the **alveoli** of the lungs, which fill with fluid, so breathing becomes hard. Signs: fever, chills, cough and headache; in severe cases the lips and finger nails turn **gray to bluish**. It spreads through droplets or aerosols from an infected person, or by sharing glasses and utensils.\n" +
        "- **Common cold**: the **rhino viruses** infect the **nose and respiratory passage but not the lungs**. Signs: nasal congestion and discharge, sore throat, hoarseness, cough, headache and tiredness, lasting **3 to 7 days**. Droplets from a cough or sneeze are breathed in, or picked up from pens, books, cups, doorknobs or a computer mouse.\n" +
        "- Dysentery, plague and diphtheria are some other bacterial diseases of humans.",
      table: {
        columns: ["Disease", "Pathogen", "Part attacked", "How it spreads"],
        rows: [
          {
            cells: ["Typhoid", "Salmonella typhi (bacterium)", "Small intestine, then other organs by blood", "Contaminated food and water"],
            pyqExampleId: "76db7271-5efa-4f08-9559-8897871fe96d",
            noteAmber: "Board 2025 gave the symptoms of typhoid and asked which test to suggest.",
          },
          {
            cells: ["Pneumonia", "Streptococcus pneumoniae, Haemophilus influenzae", "Alveoli of the lungs", "Droplets or aerosols; shared glasses and utensils"],
          },
          {
            cells: ["Common cold", "Rhino viruses", "Nose and respiratory passage, not the lungs", "Droplets inhaled, or touched on objects"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "An old man has fever, chills and a cough, and his finger nails have turned bluish. His air sacs are full of fluid. Name the disease and the two bacteria that can cause it.",
        steps: [
          "Fluid in the alveoli with fever, chills and cough is pneumonia; bluish nails show a severe case.",
          "NCERT names Streptococcus pneumoniae and Haemophilus influenzae as its bacteria.",
        ],
        answer: "Pneumonia, caused by Streptococcus pneumoniae or Haemophilus influenzae",
      },
      practiceSet: [
        { prompt: "Which part of the respiratory tract do rhino viruses leave alone?", answer: "The lungs" },
        { prompt: "Through which organ does Salmonella typhi first enter the body?", answer: "The small intestine, with contaminated food and water" },
        { prompt: "Why was Mary Mallon called Typhoid Mary?", answer: "She was a cook and a typhoid carrier who spread the disease through the food she prepared" },
        { prompt: "How long does a common cold usually last?", answer: "3 to 7 days" },
      ],
      pyqExampleId: "76db7271-5efa-4f08-9559-8897871fe96d",
      traps: [
        {
          title: "Widal is for typhoid, ELISA is for AIDS",
          body: "A hurried student sees a list of tests and picks ELISA. ELISA detects HIV infection; the Widal test confirms typhoid.",
        },
        {
          title: "Haemophilus influenzae causes pneumonia",
          body: "Its name sounds like influenza, but NCERT lists Haemophilus influenzae beside Streptococcus pneumoniae as a cause of pneumonia.",
        },
        {
          title: "Name the organism, not its group",
          body: "For typhoid write Salmonella typhi, not just 'a bacterium'. A question that asks for the scientific name wants the organism's own name.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhh-parasitic",
      name: "Malaria, amoebiasis, ascariasis, filariasis and ringworm",
      intuition:
        "One protozoan of the blood, one of the gut, two worms and a group of fungi. Tie each to one picture: fever every few days, stools with blood and mucus, a blocked intestine, a swollen leg, and an itchy scaly patch.",
      definition:
        "- **Malaria**: the protozoan **Plasmodium** (**P. vivax, P. malaria, P. falciparum**). **P. falciparum** causes **malignant malaria**, the most serious and sometimes fatal.\n" +
        "- Plasmodium enters as **sporozoites** (the infectious form) through the bite of an infected **female Anopheles** mosquito. It multiplies first in the **liver cells**, then attacks the **red blood cells** and bursts them. The bursting releases **haemozoin**, a toxin behind the **chill and high fever that recur every three to four days**.\n" +
        "- In the mosquito the parasites develop further and form sporozoites, stored in its **salivary glands**. The parasite needs **two hosts**, human and mosquito, and the female Anopheles is also its **vector**.\n" +
        "- **Amoebiasis (amoebic dysentery)**: the protozoan **Entamoeba histolytica** in the **large intestine**. Signs: constipation, abdominal pain and cramps, and stools with **excess mucous and blood clots**. **Houseflies** are **mechanical carriers** that take the parasite from faeces to food.\n" +
        "- **Ascariasis**: the common round worm **Ascaris**, an intestinal parasite. Signs: internal bleeding, muscular pain, fever, anaemia and **blockage of the intestinal passage**. Its eggs leave with the faeces and reach soil, water and plants, and a healthy person swallows them with water, vegetables or fruit.\n" +
        "- **Filariasis (elephantiasis)**: the filarial worms **Wuchereria** (**W. bancrofti, W. malayi**) live for years in the **lymphatic vessels of the lower limbs**, causing slow chronic inflammation; the genital organs may also be deformed. Spread by the **bite of the female mosquito vector**.\n" +
        "- **Ringworm**: fungi of the genera **Microsporum, Trichophyton and Epidermophyton**. Dry, scaly lesions on the skin, nails and scalp with intense itching. Heat and moisture help them, so the **groin and the skin between the toes** are common sites. Spread from soil or by sharing towels, clothes or combs.\n" +
        "- **Prevention**: personal hygiene (clean body, water and food), public hygiene (safe disposal of waste and excreta, cleaning of water reservoirs), and for mosquito-borne diseases no stagnant water, **Gambusia** fish in ponds to eat larvae, insecticides, mosquito nets and wire mesh. The female **Aedes** mosquito carries dengue and chikungunya.",
      table: {
        columns: ["Disease", "Pathogen", "Group", "Mark of the disease"],
        rows: [
          {
            cells: ["Malaria", "Plasmodium vivax, P. malaria, P. falciparum", "Protozoan", "Chill and high fever every three to four days"],
          },
          {
            cells: ["Amoebiasis", "Entamoeba histolytica", "Protozoan", "Stools with mucous and blood clots"],
          },
          {
            cells: ["Ascariasis", "Ascaris", "Helminth (round worm)", "Internal bleeding, anaemia, blocked intestine"],
          },
          {
            cells: ["Filariasis", "Wuchereria bancrofti, W. malayi", "Helminth (filarial worm)", "Swollen lower limbs, inflamed lymphatic vessels"],
            pyqExampleId: "31a0d540-e87c-43e6-b479-bcbfc3cff03b",
            noteAmber: "Board 2026 (Exam 2) asked the pathogens of filariasis, ringworm and malaria.",
          },
          {
            cells: ["Ringworm", "Microsporum, Trichophyton, Epidermophyton", "Fungus", "Dry, scaly, itchy lesions"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A family's kitchen has many houseflies, and the youngest child passes stools with mucus and blood clots and has abdominal cramps. Name the pathogen, where it lives, and the role of the houseflies.",
        steps: [
          "Stools with excess mucous and blood clots and abdominal cramps point to amoebiasis.",
          "Its pathogen, Entamoeba histolytica, lives in the large intestine.",
          "Houseflies are mechanical carriers: they carry the parasite from faeces to food and water; it does not develop inside them.",
        ],
        answer: "Entamoeba histolytica, in the large intestine; houseflies carry it from faeces to food as mechanical carriers",
      },
      practiceSet: [
        { prompt: "Name the toxin released when red blood cells burst in malaria.", answer: "Haemozoin" },
        { prompt: "Where in the female Anopheles are the sporozoites of Plasmodium stored?", answer: "In the salivary glands" },
        { prompt: "Which round worm can block the intestinal passage?", answer: "Ascaris" },
        { prompt: "Why are the groin and the skin between the toes common sites of ringworm?", answer: "Heat and moisture there help the fungi grow" },
        { prompt: "Which fish is put in ponds to control mosquitoes, and how does it help?", answer: "Gambusia; it feeds on mosquito larvae" },
      ],
      pyqExampleId: "31a0d540-e87c-43e6-b479-bcbfc3cff03b",
      traps: [
        {
          title: "Liver before red blood cells",
          body: "Sporozoites multiply in the liver cells first and attack the red blood cells only after that. Skipping the liver stage loses a step of the life cycle.",
        },
        {
          title: "Ringworm is a fungus, not a worm",
          body: "Despite the name, ringworm is caused by fungi (Microsporum, Trichophyton, Epidermophyton). Ascaris and Wuchereria are the worms.",
        },
        {
          title: "Two Wuchereria species, one vector",
          body: "Filariasis is caused by Wuchereria bancrofti and W. malayi and spread by a female mosquito bite, not by contaminated food like ascariasis.",
        },
        {
          title: "Amoebiasis is in the large intestine",
          body: "Salmonella typhi enters the small intestine. Entamoeba histolytica lives in the large intestine.",
        },
      ],
    },
  ],
};
