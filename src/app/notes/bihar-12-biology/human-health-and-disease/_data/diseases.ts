import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Diseases in Humans",
  title: "Common Diseases in Humans",
  oneLineDefinition:
    "Bacteria, viruses, protozoans, worms and fungi that cause disease are called pathogens; learn each disease of the chapter with its pathogen, the organ it reaches, how it spreads and the test or measure that goes with it.",
  whyItMatters:
    "8 questions on this page, two from 2024, two from 2025 and four from 2026. Bihar Board has asked the use of the Widal test in two years, the type of organism behind malaria and its species, the bacteria of pneumonia, which diseases insects carry, and what a pathogen is with a plant and an animal example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhh-agents",
      name: "Pathogens: the organisms that cause disease",
      intuition:
        "A pathogen is a living thing that harms the body it lives in or on. Sort every disease of the chapter by the group its pathogen belongs to, and half the MCQs answer themselves.",
      definition:
        "- **Disease**: one or more organs or systems of the body stop working properly, and signs and symptoms appear.\n" +
        "- **Pathogens** are disease-causing organisms. NCERT lists five groups: **bacteria, viruses, fungi, protozoans and helminths** (worms).\n" +
        "- Most **parasites** are pathogens, because they harm the **host** by living in or on it.\n" +
        "- A pathogen enters the body, multiplies and disturbs normal vital activities, causing damage to structure and function.\n" +
        "- A pathogen must adapt to life inside its host. One that enters the gut has to survive the **low pH of the stomach** and resist the **digestive enzymes**.\n" +
        "- Plants have pathogens too: a virus causes **mosaic disease of tobacco (TMV)**, and the fungus **Puccinia** causes **rust of wheat**.",
      table: {
        columns: ["Group", "Pathogen", "Disease it causes"],
        rows: [
          { cells: ["Bacterium", "Salmonella typhi", "Typhoid"] },
          { cells: ["Virus", "Rhino viruses", "Common cold"] },
          { cells: ["Protozoan", "Plasmodium, Entamoeba histolytica", "Malaria, amoebiasis"] },
          { cells: ["Helminth (worm)", "Ascaris, Wuchereria", "Ascariasis, filariasis"] },
          { cells: ["Fungus", "Microsporum, Trichophyton, Epidermophyton", "Ringworm"] },
          {
            cells: ["Plant pathogen", "Tobacco mosaic virus, Puccinia", "Mosaic of tobacco, rust of wheat"],
            pyqExampleId: "d167e66b-0e28-481b-9311-c18c7f33dc63",
            noteAmber: "Board 2025 asked for one plant and one animal pathogen with the meaning of the word.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A list reads: Ascaris, rhino virus, Entamoeba, Trichophyton. Put each into its group of pathogens.",
        steps: [
          "Ascaris is the common round worm, so it is a helminth.",
          "Rhino viruses are viruses; Entamoeba histolytica is a protozoan; Trichophyton is a fungus of ringworm.",
        ],
        answer: "Ascaris: helminth; rhino virus: virus; Entamoeba: protozoan; Trichophyton: fungus",
      },
      practiceSet: [
        { prompt: "Name the five groups of organisms that include human pathogens.", answer: "Bacteria, viruses, fungi, protozoans and helminths" },
        { prompt: "What must a pathogen that enters through the gut survive in the stomach?", answer: "The low pH (acid) and the digestive enzymes" },
        { prompt: "Which fungus causes rust of wheat?", answer: "Puccinia" },
      ],
      pyqExampleId: "d167e66b-0e28-481b-9311-c18c7f33dc63",
      traps: [
        {
          title: "Give the organism, not the disease",
          body: "When a question asks for a pathogen, write the organism (Salmonella typhi), not the disease (typhoid). Naming the disease alone earns nothing for that part.",
        },
        {
          title: "A 2-mark answer has two parts",
          body: "'What are pathogens? Give one plant and one animal pathogen' needs the meaning and both examples. A student who writes only the meaning keeps half the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-typhoid",
      name: "Typhoid and the Widal test, pneumonia and the common cold",
      intuition:
        "Two bacterial diseases and one viral one, told apart by where the pathogen settles: the small intestine in typhoid, the air sacs of the lungs in pneumonia, the nose and throat in a cold.",
      definition:
        "- **Typhoid**: the bacterium **Salmonella typhi** comes in with contaminated **food and water**, reaches the **small intestine** and travels to other organs in the **blood**.\n" +
        "- The patient has a high fever that does not let up (**39 to 40 °C**), with weakness, headache, stomach pain, constipation and no appetite. A severe case can end in a perforated intestine and death.\n" +
        "- **Typhoid fever is confirmed by the Widal test.**\n" +
        "- **Typhoid Mary**: Mary Mallon, a cook, was a **carrier** who spread typhoid for several years through the food she made.\n" +
        "- **Pneumonia**: the bacteria **Streptococcus pneumoniae** and **Haemophilus influenzae** infect the **alveoli**, which fill with fluid, so breathing becomes very hard. The patient has fever, chills, cough and headache, and when it is severe, gray to bluish lips and finger nails. A healthy person catches it by breathing in the **droplets or aerosols** a patient releases, or by sharing the patient's glasses and utensils.\n" +
        "- **Common cold**: **rhino viruses** infect the **nose and respiratory passage but not the lungs**. Nasal congestion and discharge, sore throat, hoarseness, cough, headache and tiredness last **3 to 7 days**. It spreads by droplets from coughs and sneezes, breathed in or picked up from pens, books, cups, doorknobs or a keyboard.\n" +
        "- Dysentery, plague and diphtheria are other bacterial diseases of man.",
      table: {
        columns: ["Disease", "Pathogen", "Organ reached", "Mark to remember"],
        rows: [
          {
            cells: ["Typhoid", "Salmonella typhi, a bacterium", "Small intestine, then other organs by blood", "Confirmed by the Widal test"],
            pyqExampleId: "0a029c72-2b1c-4c15-8aee-eb8b2afad51b",
            noteAmber: "Board 2024 and 2026 both asked about the Widal test.",
          },
          {
            cells: ["Pneumonia", "Streptococcus pneumoniae and Haemophilus influenzae", "Alveoli of the lungs", "Lips and nails gray to bluish when severe"],
          },
          { cells: ["Common cold", "Rhino viruses", "Nose and respiratory passage, never the lungs", "Lasts 3 to 7 days"] },
        ],
      },
      selfCheckExample: {
        prompt: "A boy has had a cough, fever and chills for four days; his doctor finds fluid in the air sacs of his lungs. Name the disease and two bacteria that can cause it.",
        steps: [
          "Fluid in the alveoli with fever, chills and cough is pneumonia; a cold never reaches the lungs.",
          "Pneumonia is caused by Streptococcus pneumoniae and Haemophilus influenzae.",
        ],
        answer: "Pneumonia; Streptococcus pneumoniae and Haemophilus influenzae",
      },
      practiceSet: [
        { prompt: "Through what does Salmonella typhi usually enter the body?", answer: "Through contaminated food and water" },
        { prompt: "How long do the symptoms of a common cold usually last?", answer: "3 to 7 days" },
        { prompt: "Who was Typhoid Mary?", answer: "Mary Mallon, a cook who carried typhoid and spread it for years through the food she prepared" },
        { prompt: "Name two bacterial diseases of man other than typhoid and pneumonia.", answer: "Any two of dysentery, plague and diphtheria" },
      ],
      pyqExampleId: "0a029c72-2b1c-4c15-8aee-eb8b2afad51b",
      traps: [
        {
          title: "Widal is for typhoid only",
          body: "The Widal test confirms typhoid. In the MCQ, malaria and pneumonia are put beside it to catch a student who only remembers 'a fever test'.",
        },
        {
          title: "Pneumonia is 'both', not one",
          body: "Two bacteria cause pneumonia, so when both appear as options the answer is the 'both' option. Salmonella in that list is the pathogen of typhoid.",
        },
        {
          title: "A cold spares the lungs",
          body: "Rhino viruses stop at the nose and respiratory passage. An infection that fills the alveoli is pneumonia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-plasmodium",
      name: "Malaria: Plasmodium and its life cycle",
      intuition:
        "The malaria parasite is a single-celled protozoan that lives in two hosts. In a person it multiplies, first in the liver and then in the red blood cells; in the mosquito it develops further and waits in the salivary glands.",
      definition:
        "- Malaria is caused by **Plasmodium**, a tiny **protozoan** (not a virus or a bacterium).\n" +
        "- NCERT names three species: **P. vivax**, **P. malaria** and **P. falciparum**, each causing a different kind of malaria. **P. falciparum** causes **malignant malaria**, the most serious kind, which can kill.\n" +
        "- **Life cycle, in order:**\n" +
        "- 1. An infected **female Anopheles** mosquito bites and injects **sporozoites**, the infectious form.\n" +
        "- 2. The parasites first multiply inside **liver cells**.\n" +
        "- 3. They then attack the **red blood cells** and make them burst. The burst cells release a toxin, **haemozoin**, which brings the **chill and high fever that come back every three to four days**.\n" +
        "- 4. A female Anopheles that bites this patient takes up the parasites; they develop further and multiply inside the mosquito to form sporozoites, which are stored in its **salivary glands**.\n" +
        "- 5. Its next bite puts the sporozoites into a new person, and the cycle starts again.\n" +
        "- The parasite needs **two hosts**, a human and a mosquito, to finish its life cycle.",
      table: {
        columns: ["Step", "Place", "What happens"],
        rows: [
          { cells: ["Bite", "Skin of a human", "Female Anopheles injects sporozoites"] },
          { cells: ["Liver stage", "Liver cells", "Parasites multiply"] },
          { cells: ["Blood stage", "Red blood cells", "Cells burst, haemozoin released, fever and chill"] },
          { cells: ["In the mosquito", "Body of the female Anopheles", "Parasites develop and form sporozoites"] },
          {
            cells: ["Ready to infect", "Salivary glands of the mosquito", "Sporozoites wait for the next bite"],
            pyqExampleId: "72acd8f1-f4e3-45f7-b663-d1cca58e8094",
            noteAmber: "Board 2024 asked the species of Plasmodium and which one causes malignant malaria.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A patient's fever and shivering return every three or four days. Which event inside the body brings each attack, and which substance is to blame?",
        steps: [
          "Plasmodium multiplies inside the red blood cells and makes them burst.",
          "The burst cells release haemozoin, a toxin, and each release brings the chill and the high fever.",
        ],
        answer: "The bursting of red blood cells, which releases the toxin haemozoin",
      },
      practiceSet: [
        { prompt: "In which form does Plasmodium enter the human body?", answer: "As sporozoites, the infectious form" },
        { prompt: "Which human cells does Plasmodium multiply in before it reaches the red blood cells?", answer: "Liver cells" },
        { prompt: "Where in the mosquito are the sporozoites stored?", answer: "In its salivary glands" },
      ],
      pyqExampleId: "72acd8f1-f4e3-45f7-b663-d1cca58e8094",
      traps: [
        {
          title: "Plasmodium is a protozoan",
          body: "Asked what type of organism causes malaria, pick protozoa. Virus and bacteria are the options a hurried student falls for.",
        },
        {
          title: "Falciparum is the dangerous one",
          body: "Malignant (the most serious) malaria is caused by Plasmodium falciparum, not P. vivax. Write the full name in italics, or underline it in an answer book.",
        },
        {
          title: "The cycle diagram carries marks",
          body: "A long answer on the life cycle of Plasmodium expects a labelled diagram: mosquito bite with sporozoites, liver, red blood cells with haemozoin, then the mosquito's gut and salivary glands. An answer in words alone loses the diagram's share.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-vectors",
      name: "Insect vectors, worms, amoebiasis and ringworm",
      intuition:
        "Some pathogens hitch a ride on an insect; others wait in dirty water, soil or a shared towel. Ask how each disease reaches a new person, and the way to stop it follows.",
      definition:
        "- **Vector-borne**: **malaria** and **filariasis** are carried by **insect vectors** (mosquitoes). The **Aedes** mosquito carries **dengue** and **chikungunya**.\n" +
        "- **Filariasis (elephantiasis)**: the filarial worms **Wuchereria bancrofti** and **W. malayi** live for years in the **lymphatic vessels**, usually of the lower limbs. The slow, long-lasting inflammation causes gross deformity, and the genital organs are often affected. A **female mosquito** passes the worm to a healthy person through its bite.\n" +
        "- **Amoebiasis (amoebic dysentery)**: the protozoan **Entamoeba histolytica** lives in the **large intestine**. Constipation, abdominal pain and cramps, and stools with excess mucus and blood clots. **Houseflies** are **mechanical carriers**, moving the parasite from faeces to food and water.\n" +
        "- **Ascariasis**: the round worm **Ascaris** lives in the intestine. Internal bleeding, muscular pain, fever, anaemia and a blocked intestinal passage. Its eggs leave in the faeces, contaminate soil, water and plants, and reach a healthy person through water, vegetables and fruits.\n" +
        "- **Ringworm**: fungi of **Microsporum, Trichophyton and Epidermophyton**. Dry, scaly lesions on skin, nails and scalp with intense itching; heat and moisture help them, so skin folds such as the groin and between the toes are common sites. They spread from soil or by sharing towels, clothes and combs.\n" +
        "- **Stopping vectors**: no stagnant water near homes, clean coolers often, mosquito nets, **Gambusia** fish in ponds (they eat the larvae), insecticide in ditches and swamps, and wire mesh on doors and windows.",
      table: {
        columns: ["Disease", "Pathogen", "How it reaches a person"],
        rows: [
          {
            cells: ["Malaria", "Plasmodium (protozoan)", "Bite of an infected female Anopheles mosquito"],
            pyqExampleId: "c9f1f1d3-1220-4f09-b8e0-7ae652d870bd",
            noteAmber: "Board 2026 asked which diseases are carried by insect vectors.",
          },
          { cells: ["Filariasis", "Wuchereria bancrofti, W. malayi (worms)", "Bite of a female mosquito"] },
          { cells: ["Dengue, chikungunya", "Viruses", "Bite of the Aedes mosquito"] },
          { cells: ["Amoebiasis", "Entamoeba histolytica (protozoan)", "Food and water soiled by faeces; houseflies carry it"] },
          { cells: ["Ascariasis", "Ascaris (round worm)", "Water, vegetables and fruits with its eggs"] },
          { cells: ["Ringworm", "Microsporum, Trichophyton, Epidermophyton (fungi)", "Soil, shared towels, clothes and combs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A village panchayat wants fewer cases of malaria and filariasis. Suggest three steps aimed at the vector, not at the patients.",
        steps: [
          "Both diseases are carried by mosquitoes, so the target is the mosquito and its breeding places.",
          "Drain stagnant water and clean coolers; put Gambusia fish in ponds; spray insecticide in ditches and swamps (nets and wire mesh also help).",
        ],
        answer: "Remove stagnant water and clean coolers, release Gambusia fish into ponds, and spray insecticides in ditches and swamps",
      },
      practiceSet: [
        { prompt: "Which mosquito carries dengue and chikungunya?", answer: "The Aedes mosquito" },
        { prompt: "In which part of the body do the filarial worms live?", answer: "In the lymphatic vessels, usually of the lower limbs" },
        { prompt: "Why is a housefly called a mechanical carrier of amoebiasis?", answer: "It only carries Entamoeba from faeces to food and water; the parasite does not grow in it" },
        { prompt: "Name the three genera of fungi that cause ringworm.", answer: "Microsporum, Trichophyton and Epidermophyton" },
      ],
      pyqExampleId: "c9f1f1d3-1220-4f09-b8e0-7ae652d870bd",
      traps: [
        {
          title: "Typhoid has no insect vector",
          body: "Typhoid spreads through contaminated food and water. In a 'transmitted by insects' MCQ the answer is malaria and filariasis together.",
        },
        {
          title: "Large intestine for Entamoeba",
          body: "Salmonella typhi enters the small intestine; Entamoeba histolytica lives in the large intestine. Swapping the two is a common slip.",
        },
        {
          title: "Filariasis is caused by a worm",
          body: "The mosquito only carries it; the pathogen is the worm Wuchereria. Writing 'caused by a mosquito' names the vector, not the pathogen.",
        },
      ],
    },
  ],
};
