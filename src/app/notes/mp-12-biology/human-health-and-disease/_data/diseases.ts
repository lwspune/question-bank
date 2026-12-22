import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Diseases in Humans",
  title: "Common Diseases in Humans",
  oneLineDefinition:
    "Health is complete physical, mental and social well-being; a pathogen (a bacterium, virus, protozoan, worm or fungus) breaks it, and each disease is learnt as its pathogen, the organ it attacks, its symptoms and its route into a new person.",
  whyItMatters:
    "7 questions, all from MP Board papers: two in 2023, two in 2024 and three in 2025. Five are one-mark parts (the test that confirms typhoid, haemozoin, a true or false on Plasmodium, the word health, and a match the column with Entamoeba); the written ones asked the pathogens of typhoid and pneumonia (2025) and a diagram of the malaria parasite's life cycle (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhh-bacteria",
      name: "Health, typhoid, pneumonia and the common cold",
      intuition:
        "Think of each disease as a visitor with a favourite room. The typhoid germ arrives in food and settles in the small intestine, the pneumonia germ is breathed in and fills the air sacs, and the cold virus never goes deeper than the nose and throat.",
      definition:
        "- **Health** is not only the absence of disease: it is a state of **complete physical, mental and social well-being**. Healthy people work better, which raises output and prosperity.\n" +
        "- Organisms that cause disease are **pathogens**: bacteria, viruses, fungi, protozoans and helminths (worms). A gut pathogen must survive the low pH of the stomach and its digestive enzymes.\n" +
        "- **Typhoid**: the bacterium **Salmonella typhi** enters the **small intestine** through contaminated **food and water** and moves to other organs through the **blood**. Symptoms: a **sustained high fever (39 to 40 °C)**, weakness, stomach pain, **constipation**, headache and loss of appetite; a severe case can end in **intestinal perforation** and death. The **Widal test** confirms it.\n" +
        "- **Mary Mallon**, called **Typhoid Mary**, was a cook who carried the germ without falling ill and spread typhoid for years through her cooking.\n" +
        "- **Pneumonia**: the bacteria **Streptococcus pneumoniae** and **Haemophilus influenzae** infect the **alveoli**, which fill with fluid, so breathing becomes hard. Symptoms: fever, chills, cough and headache; in a severe case the **lips and finger nails turn gray to bluish**. It spreads by breathing in **droplets or aerosols** from a patient, or by sharing glasses and utensils.\n" +
        "- **Common cold**: **rhino viruses** infect the **nose and respiratory passage but not the lungs**. Nasal congestion and discharge, sore throat, hoarseness, cough, headache and tiredness last **3 to 7 days**. Droplets from a cough or sneeze are inhaled directly or picked up from pens, books, cups, door knobs or a keyboard.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["Health", "Complete physical, mental and social well-being, not just freedom from disease"],
            pyqExampleId: "fa1a90ad-7ab0-450b-976c-f9c94e12447d",
            noteAmber: "Board 2025 asked this word as a fill in the blank.",
          },
          {
            cells: ["Typhoid", "Salmonella typhi; small intestine; food and water; confirmed by the Widal test"],
            pyqExampleId: "61c12d4f-48d4-49ba-913c-f22f6199faa9",
            noteAmber: "Board 2023 asked the test that confirms typhoid.",
          },
          { cells: ["Pneumonia", "Two bacteria; alveoli fill with fluid; droplets, aerosols, shared utensils"] },
          { cells: ["Common cold", "Rhino viruses; nose and respiratory passage only; lasts 3 to 7 days"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A school canteen worker feels perfectly well, yet several pupils who ate her food fall ill with a fever near 40 °C, stomach pain and constipation. What is such a worker called, which test confirms the pupils' illness, and through what did the germ reach them?",
        steps: [
          "A steady high fever with stomach pain and constipation after eating the same food points to typhoid.",
          "A person who spreads a germ without being ill is a carrier, like Mary Mallon (Typhoid Mary).",
          "Typhoid is confirmed by the Widal test, and the germ reached the pupils through contaminated food.",
        ],
        answer: "A carrier; the Widal test; contaminated food",
      },
      practiceSet: [
        { prompt: "Define health in the words of the textbook.", answer: "A state of complete physical, mental and social well-being" },
        { prompt: "Which part of the lungs fills with fluid in pneumonia?", answer: "The alveoli (air sacs)" },
        { prompt: "For about how many days does a common cold usually last?", answer: "3 to 7 days" },
        { prompt: "In severe pneumonia, what change is seen in the lips and finger nails?", answer: "They turn gray to bluish" },
        { prompt: "Which organ does the typhoid germ enter first, and how does it reach other organs?", answer: "The small intestine; it then travels in the blood" },
      ],
      pyqExampleId: "e8af5682-cfea-490e-b1e4-f5e03401b0de",
      traps: [
        {
          title: "Widal for typhoid, ELISA for AIDS",
          body: "The Widal test confirms typhoid. ELISA detects HIV infection and a biopsy detects cancer. Swapping them loses an easy mark.",
        },
        {
          title: "Write the full name of the germ",
          body: "\"A bacterium\" is not enough. Write Salmonella typhi for typhoid, and both Streptococcus pneumoniae and Haemophilus influenzae for pneumonia, with each genus name starting with a capital letter.",
        },
        {
          title: "A cold stops above the lungs",
          body: "Rhino viruses infect the nose and respiratory passage but not the lungs. Air sacs full of fluid mean pneumonia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhh-malaria",
      name: "Malaria and the life cycle of Plasmodium",
      intuition:
        "Plasmodium needs two homes. Inside a person it only copies itself, in the liver and then in red blood cells; inside the female Anopheles mosquito its sexual forms meet, and the new infective forms sit in the mosquito's saliva waiting for the next bite.",
      definition:
        "- Malaria is caused by the protozoan **Plasmodium**: **P. vivax**, **P. malaria** and **P. falciparum**. **Malignant malaria**, the most serious and possibly **fatal** form, is caused by **P. falciparum**.\n" +
        "- The **chill and high fever recurring every three to four days** come from **haemozoin**, a toxic substance released when infected **red blood cells rupture**. The mosquito does not release it.\n" +
        "**The life cycle, one step a line (the 2024 paper asked it as a diagram):**\n" +
        "- An infected **female Anopheles** bites a person and injects **sporozoites**, the infective stage.\n" +
        "- The parasites reach the **liver**, **multiply asexually** in the liver cells and burst them.\n" +
        "- Released into the blood, they enter **red blood cells**, multiply asexually again and burst the cells, releasing haemozoin.\n" +
        "- Some parasites in the red blood cells form **gametocytes**, the sexual stages.\n" +
        "- A female Anopheles that bites this person sucks up the gametocytes; **fertilisation and development** happen in the **mosquito's intestine**.\n" +
        "- New **sporozoites** form and move to the mosquito's **salivary glands**, ready for the next bite.\n" +
        "- In the diagram, draw the cycle as a loop across **two hosts**, the human and the mosquito, and label every stage named above. The female Anopheles is also the **vector**.",
      table: {
        columns: ["Stage or fact", "Where or what"],
        rows: [
          { cells: ["Sporozoites", "Injected by the bite of an infected female Anopheles"] },
          { cells: ["First multiplication", "Asexual, in the liver cells"] },
          {
            cells: ["Second multiplication", "Asexual, in red blood cells; their rupture releases haemozoin"],
            pyqExampleId: "a645002e-7258-434e-aed0-7753d83d8607",
            noteAmber: "Board 2024 asked the substance behind the chill and fever (MCQ).",
          },
          { cells: ["Gametocytes", "Formed in red blood cells; taken up by a biting mosquito"] },
          {
            cells: ["Two hosts", "Human (asexual stages) and female Anopheles (sexual stages)"],
            pyqExampleId: "53bef72f-79b6-48f1-b4cb-2bca1ce0fb3e",
            noteAmber: "Board 2025 asked whether Plasmodium causes malaria in humans (true).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A village clears every pond of mosquito larvae and puts Gambusia fish in its tanks. Explain how this stops new cases of malaria even though the parasite still lives in some villagers' blood.",
        steps: [
          "Plasmodium can only complete its sexual stages and form new sporozoites inside a female Anopheles.",
          "Gambusia eats mosquito larvae, so fewer adult mosquitoes are left to suck up gametocytes from an infected villager.",
          "With no vector to carry sporozoites to a new person, the cycle breaks and fresh infections stop.",
        ],
        answer: "Removing the mosquito removes the vector, so gametocytes in a patient's blood never become sporozoites in a new bite",
      },
      practiceSet: [
        { prompt: "Which species of Plasmodium causes malignant malaria?", answer: "Plasmodium falciparum" },
        { prompt: "In which human cells does Plasmodium multiply before it enters red blood cells?", answer: "The liver cells" },
        { prompt: "Where does fertilisation of Plasmodium take place?", answer: "In the intestine of the female Anopheles mosquito" },
        { prompt: "In which organ of the mosquito are sporozoites stored?", answer: "The salivary glands" },
      ],
      pyqExampleId: "d87650ac-ae60-4f5f-8af6-166622dac168",
      traps: [
        {
          title: "Haemozoin comes from burst red cells",
          body: "Haemozoin is released when infected red blood cells rupture inside the patient. A line saying the mosquito injects haemozoin is wrong; the mosquito injects sporozoites.",
        },
        {
          title: "Do not skip the liver",
          body: "Sporozoites go to the liver cells first and multiply there before they attack red blood cells. A cycle that jumps straight to red cells loses a mark.",
        },
        {
          title: "The diagram is the answer",
          body: "When the question says draw, the labelled loop carries most of the marks. Name both hosts and label sporozoites, liver, red blood cells, gametocytes and salivary glands.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhh-parasites",
      name: "Amoebiasis, worms, ringworm and preventing infection",
      intuition:
        "Most of these germs travel the same dirty road: from faeces or soil into water and food, or on a fly's legs. Clean water, clean food and clean hands block the road, and killing mosquitoes blocks the diseases that ride on insects.",
      definition:
        "- **Amoebiasis (amoebic dysentery)**: the protozoan **Entamoeba histolytica** lives in the **large intestine**. Symptoms: constipation, abdominal pain and cramps, and stools with **excess mucus and blood clots**. **Houseflies** are mechanical carriers that move the parasite from faeces to food; food and water soiled by faeces are the main source.\n" +
        "- **Ascariasis**: the round worm **Ascaris** lives in the intestine. Symptoms: internal bleeding, muscular pain, fever, **anaemia** and **blockage of the intestinal passage**. Eggs passed in faeces soil the ground, water and plants; people catch it from contaminated water, vegetables and fruits.\n" +
        "- **Filariasis (elephantiasis)**: the filarial worms **Wuchereria bancrofti** and **W. malayi** cause a slow, chronic inflammation, usually of the **lymphatic vessels of the lower limbs**; the genital organs may also be deformed. A **female mosquito** bite passes them on.\n" +
        "- **Ringworm**: fungi of the genera **Microsporum**, **Trichophyton** and **Epidermophyton** cause dry, scaly, very itchy lesions on the skin, nails and scalp. Heat and moisture help them grow, in the groin or between the toes. It is caught from soil or from the towels, clothes or comb of a patient.\n" +
        "- **Prevention**: personal hygiene (a clean body, clean water and food) and public hygiene (safe disposal of waste and excreta, cleaning and disinfecting water tanks, hygiene in public catering). For airborne diseases also avoid close contact with patients and their things. For **vector-borne diseases** such as malaria and filariasis, remove stagnant water, clean coolers, use mosquito nets and wire mesh, spray insecticides and put **Gambusia** fish in ponds; **Aedes** mosquitoes spread dengue and chikungunya.",
      table: {
        columns: ["Disease", "Pathogen", "Spread by"],
        rows: [
          {
            cells: ["Amoebiasis", "Entamoeba histolytica (protozoan)", "Houseflies, food and water soiled by faeces"],
            pyqExampleId: "89b76c9c-d0be-457d-a923-ebd87eb2e8fc",
            noteAmber: "Board 2023 matched Entamoeba with amoebiasis in a match the column.",
          },
          { cells: ["Ascariasis", "Ascaris (round worm)", "Water, vegetables and fruits carrying its eggs"] },
          { cells: ["Filariasis", "Wuchereria bancrofti and W. malayi", "Bite of a female mosquito"] },
          { cells: ["Ringworm", "Microsporum, Trichophyton, Epidermophyton (fungi)", "Soil; a patient's towel, clothes or comb"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a hostel, many students get intense itching and dry, scaly patches between their toes and in the groin after sharing towels during a humid monsoon. Name the disease, one fungus that causes it, and why the humid weather made it spread.",
        steps: [
          "Dry, scaly, itchy lesions on the skin are ringworm.",
          "It is caused by fungi such as Trichophyton (also Microsporum or Epidermophyton).",
          "Heat and moisture help these fungi grow in skin folds, and shared towels carried the fungus from one student to the next.",
        ],
        answer: "Ringworm, caused by a fungus such as Trichophyton; heat and moisture help the fungus grow, and shared towels spread it",
      },
      practiceSet: [
        { prompt: "Which insect carries Entamoeba from faeces to food?", answer: "The housefly, a mechanical carrier" },
        { prompt: "Name the worm that causes elephantiasis.", answer: "Wuchereria (W. bancrofti or W. malayi), the filarial worm" },
        { prompt: "Write two symptoms of ascariasis.", answer: "Any two: internal bleeding, muscular pain, fever, anaemia, blockage of the intestinal passage" },
        { prompt: "Which fish is put in ponds to control mosquitoes, and why?", answer: "Gambusia, because it feeds on mosquito larvae" },
        { prompt: "Which mosquito spreads dengue and chikungunya?", answer: "Aedes" },
      ],
      pyqExampleId: "89b76c9c-d0be-457d-a923-ebd87eb2e8fc",
      traps: [
        {
          title: "Entamoeba lives in the large intestine",
          body: "The typhoid germ enters the small intestine; Entamoeba histolytica is a parasite of the large intestine. Mixing the two costs the mark.",
        },
        {
          title: "Ringworm is a fungus, not a worm",
          body: "Despite its name, ringworm is caused by fungi such as Trichophyton. Ascaris and Wuchereria are the worms of this chapter.",
        },
        {
          title: "In a match the column, one option is left over",
          body: "The board's column B carries an extra entry. Match each item you are sure of first, then the rest; do not force a pairing just to use every option.",
        },
      ],
    },
  ],
};
