import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Diseases in Humans",
  title: "Common Diseases in Humans",
  oneLineDefinition:
    "Bacteria, viruses, protozoans, worms and fungi are pathogens: each disease is learnt as its pathogen, the place it settles in the body, its main symptoms and the way it reaches a healthy person.",
  whyItMatters:
    "11 questions, the most in this chapter, all from Rajasthan Board papers: two in 2020, one in 2023, four in 2025 and four in 2026. The board asks the pathogen of typhoid and the Widal test, the symptoms and sources of typhoid, pneumonia and amoebiasis, the hosts of Plasmodium, malignant malaria, and in 2026 the life cycle of Plasmodium as a long answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhh-bacteria",
      name: "Typhoid, pneumonia and the common cold",
      intuition:
        "Fix each disease to the organ its pathogen reaches. Typhoid bacteria come in with food and water to the small intestine; pneumonia bacteria are breathed in and settle in the air sacs; cold viruses stay in the nose and throat.",
      definition:
        "- **Typhoid fever** is caused by the bacterium **Salmonella typhi**. It reaches the **small intestine** in contaminated **food and water** and then travels to other organs in the **blood**.\n" +
        "- Typhoid symptoms: a **sustained high fever of 39 to 40 °C**, weakness, stomach pain, constipation, headache and loss of appetite. A severe case can end in **intestinal perforation** and death. The **Widal test** confirms it.\n" +
        "- **Mary Mallon** ('Typhoid Mary') was a cook who was a **carrier**: she was not ill herself but passed typhoid on for years through the food she made.\n" +
        "- **Pneumonia** is caused by the bacteria **Streptococcus pneumoniae** and **Haemophilus influenzae**. They infect the **alveoli**, which fill with fluid, so breathing becomes very hard.\n" +
        "- Pneumonia symptoms: fever, chills, cough and headache; in a severe case the **lips and finger nails turn gray to bluish**. A healthy person catches it by **inhaling droplets or aerosols** from an infected person, or by **sharing glasses and utensils** with one.\n" +
        "- The **common cold** is caused by **rhino viruses**. They infect the **nose and respiratory passage but not the lungs**. It brings nasal congestion and discharge, sore throat, hoarseness, cough, headache and tiredness for **3 to 7 days**, and spreads through droplets from a cough or sneeze, breathed in or picked up from objects such as pens, books, cups, door knobs or a computer keyboard.",
      table: {
        columns: ["Disease", "Pathogen", "Reaches a new person through"],
        rows: [
          {
            cells: ["Typhoid", "Salmonella typhi, a bacterium", "Contaminated food and water"],
            pyqExampleId: "28435419-d39d-4d6a-a9bc-dbb1a53a5e1c",
            noteAmber: "Board 2025 asked the test that confirms typhoid (Widal).",
          },
          {
            cells: ["Pneumonia", "Streptococcus pneumoniae and Haemophilus influenzae", "Droplets or aerosols; shared glasses and utensils"],
            pyqExampleId: "893e2f6d-7a05-4a72-b700-31e2e87c1a22",
            noteAmber: "Board 2025 (the OR choice) asked two symptoms and the sources of pneumonia.",
          },
          {
            cells: ["Common cold", "Rhino viruses", "Droplets from a cough or sneeze; contaminated objects"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Ravi has had a blocked, running nose, a sore throat and a hoarse voice for five days, and his lungs are clear. Seema has fever, chills and cough, and her air sacs are filling with fluid. Name each one's disease and its pathogen.",
        steps: [
          "Symptoms limited to the nose and throat, lasting a few days, with clear lungs, mark the common cold, caused by rhino viruses.",
          "Fluid in the alveoli with fever, chills and cough marks pneumonia, caused by bacteria such as Streptococcus pneumoniae.",
        ],
        answer: "Ravi: common cold, rhino viruses. Seema: pneumonia, a bacterium such as Streptococcus pneumoniae or Haemophilus influenzae",
      },
      practiceSet: [
        { prompt: "Which part of the gut does Salmonella typhi enter first?", answer: "The small intestine" },
        { prompt: "Which part of the respiratory system does a cold virus not infect?", answer: "The lungs" },
        { prompt: "Who was 'Typhoid Mary'?", answer: "Mary Mallon, a cook who carried typhoid and spread it for years through the food she prepared" },
        { prompt: "In severe pneumonia, what colour can the lips and finger nails turn?", answer: "Gray to bluish" },
      ],
      pyqExampleId: "3ea07e11-8b2c-43a6-a860-953cb6d80421",
      traps: [
        {
          title: "Widal is for typhoid, ELISA is for AIDS",
          body: "Typhoid is confirmed by the Widal test. ELISA is the test for HIV infection, and a biopsy is used to detect cancer. The 2025 paper printed ELISA as 'ALISA' among the options.",
        },
        {
          title: "Name the organism, not only the group",
          body: "A one-mark answer wants 'Salmonella typhi', not just 'a bacterium'. For pneumonia write both bacteria if you can: Streptococcus pneumoniae and Haemophilus influenzae.",
        },
        {
          title: "A cold never reaches the alveoli",
          body: "Rhino viruses stop at the nose and respiratory passage. Fluid in the air sacs of the lungs is pneumonia, not a cold.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhh-plasmodium",
      name: "Malaria and the two hosts of Plasmodium",
      intuition:
        "Plasmodium lives two lives. In a person it copies itself without sex, first in the liver and then in red blood cells; in the female Anopheles its sexual stages join, and the new infective forms wait in the mosquito's saliva for the next bite.",
      definition:
        "- Malaria is caused by **Plasmodium**, a tiny **protozoan**. Different species cause different malaria: **P. vivax**, **P. malaria** and **P. falciparum**. **Malignant malaria**, caused by **P. falciparum**, is the most serious and can be **fatal**.\n" +
        "- **Symptoms**: **chill and high fever recurring every three to four days**. They come from **haemozoin**, a toxic substance released when infected red blood cells burst.\n" +
        "**Life cycle of Plasmodium, one stage a line (draw it as a labelled cycle):**\n" +
        "- An infected **female Anopheles** bites a person and injects **sporozoites**, the infectious form.\n" +
        "- The parasites first **multiply asexually in the liver cells**; the liver cells burst and release them into the blood.\n" +
        "- They attack the **red blood cells (RBCs)**, multiply asexually inside them and burst them, releasing **haemozoin** (chill and fever).\n" +
        "- Some parasites in the blood develop into **sexual stages (gametocytes)**.\n" +
        "- A female Anopheles biting this person takes in the gametocytes; **fertilisation and development** happen in the **mosquito's gut**.\n" +
        "- The new **sporozoites** move to the mosquito's **salivary glands** and are injected at its next bite, so the cycle starts again.\n" +
        "- So the parasite needs **two hosts, human beings and mosquitoes**; the female Anopheles is also the **vector** (the transmitting agent).",
      table: {
        columns: ["Point", "Fact to write"],
        rows: [
          {
            cells: ["Species of the deadly form", "Plasmodium falciparum causes malignant malaria"],
            pyqExampleId: "ae989eaf-206c-437c-a29f-aebc94db0281",
            noteAmber: "Board 2026 asked which species causes malignant malaria (MCQ).",
          },
          {
            cells: ["The two hosts", "Human beings (asexual stages) and the female Anopheles mosquito (sexual stages)"],
            pyqExampleId: "399df5a8-123c-420b-8d1e-1f8a7f76339f",
            noteAmber: "Board 2025 asked the human host as a fill in the blank.",
          },
          { cells: ["Form that enters a person", "Sporozoites, through the bite of an infected female Anopheles"] },
          { cells: ["Cause of chill and fever", "Haemozoin, released when infected RBCs burst"] },
          { cells: ["Where sporozoites wait", "The mosquito's salivary glands"] },
        ],
      },
      selfCheckExample: {
        prompt: "A malaria patient feels well for two days, then shivers with a high fever again. Explain why the fever keeps returning instead of staying high all the time.",
        steps: [
          "Plasmodium multiplies inside red blood cells, and a batch of infected cells bursts together.",
          "Each burst releases haemozoin, which brings the chill and high fever; the parasites then enter fresh RBCs and the round repeats every three to four days.",
        ],
        answer: "Each time a batch of infected RBCs bursts, haemozoin is released and the chill and fever return, every three to four days",
      },
      practiceSet: [
        { prompt: "In which form does Plasmodium enter the human body?", answer: "As sporozoites, injected by the bite of an infected female Anopheles" },
        { prompt: "In which human cells does Plasmodium multiply before it attacks the red blood cells?", answer: "The liver cells" },
        { prompt: "Where in the mosquito are the sporozoites stored before a bite?", answer: "In the salivary glands" },
        { prompt: "Why is the female Anopheles called the vector of malaria?", answer: "It carries Plasmodium from one person and passes it to the next by its bite" },
      ],
      pyqExampleId: "0412cbc8-3b94-44f0-a104-dacba647990f",
      traps: [
        {
          title: "Malignant malaria is P. falciparum",
          body: "P. vivax and P. malaria cause milder malaria. The most serious, possibly fatal, malignant malaria is caused by P. falciparum. The book names only these three species.",
        },
        {
          title: "Liver first, then the red blood cells",
          body: "A life cycle that sends the sporozoites straight into RBCs skips the liver stage and loses a mark. Write both stages in order.",
        },
        {
          title: "Fertilisation is in the mosquito",
          body: "In a person Plasmodium only multiplies asexually. The gametocytes fuse inside the female Anopheles, never in human blood.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhh-amoeba",
      name: "Amoebiasis and the worm and fungal diseases",
      intuition:
        "These spread through dirty hands, food, water and soil, or a mosquito bite for filariasis. Remember one mark of each: blood and mucus in the stools, a blocked gut, swollen limbs, itchy scaly skin.",
      definition:
        "- **Amoebiasis (amoebic dysentery)** is caused by **Entamoeba histolytica**, a protozoan parasite of the **large intestine**.\n" +
        "- Amoebiasis symptoms: **constipation**, **abdominal pain and cramps**, and **stools with excess mucous and blood clots**.\n" +
        "- Amoebiasis spreads through **food and drinking water contaminated with faecal matter**. **Houseflies** are **mechanical carriers**: they carry the parasite from the faeces of an infected person to food.\n" +
        "- **Ascariasis**: **Ascaris**, the common round worm, lives in the intestine. Symptoms are internal bleeding, muscular pain, fever, **anaemia** and **blockage of the intestinal passage**. Its eggs leave in the faeces and contaminate soil, water and plants; a healthy person is infected through such water, vegetables and fruits.\n" +
        "- **Filariasis (elephantiasis)**: **Wuchereria** (**W. bancrofti** and **W. malayi**) lives for years in the **lymphatic vessels**, mostly of the lower limbs, which become chronically inflamed and grossly deformed; the genital organs are often affected too. It passes to healthy people through the **bite of the female mosquito vectors**.\n" +
        "- **Ringworm**: fungi of the genera **Microsporum, Trichophyton and Epidermophyton** cause **dry, scaly lesions** on the skin, nails and scalp with **intense itching**. **Heat and moisture** help them grow, so skin folds such as the groin or between the toes are common sites. It is acquired from soil or from the towels, clothes or combs of infected people.",
      table: {
        columns: ["Disease", "Pathogen", "How it reaches a healthy person"],
        rows: [
          {
            cells: ["Amoebiasis", "Entamoeba histolytica, a protozoan", "Food and water contaminated with faeces; houseflies carry it"],
            pyqExampleId: "6d57bd68-8c73-4f97-9fcf-100e60bb1339",
            noteAmber: "Board 2023 asked the pathogen, two symptoms and two sources of infection.",
          },
          { cells: ["Ascariasis", "Ascaris, the round worm", "Water, vegetables and fruits carrying its eggs"] },
          { cells: ["Filariasis", "Wuchereria bancrofti and W. malayi", "Bite of the female mosquito vector"] },
          { cells: ["Ringworm", "Microsporum, Trichophyton, Epidermophyton", "Soil; shared towels, clothes and combs"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A village grows vegetables on land watered with untreated sewage. A child who eats them raw becomes anaemic and has internal bleeding and a blocked intestine. Name the disease, its pathogen and how it reached the vegetables.",
        steps: [
          "Internal bleeding, anaemia and a blocked intestinal passage are the marks of ascariasis, caused by the round worm Ascaris.",
          "Its eggs leave an infected person in the faeces; sewage on the fields carried them onto the vegetables.",
        ],
        answer: "Ascariasis, caused by Ascaris; its eggs reached the vegetables in the sewage that carried faeces",
      },
      practiceSet: [
        { prompt: "In which part of the gut does Entamoeba histolytica live?", answer: "The large intestine" },
        { prompt: "Name the filarial worm and the vessels it lives in.", answer: "Wuchereria (W. bancrofti or W. malayi); the lymphatic vessels of the lower limbs" },
        { prompt: "Name two genera of fungi that cause ringworm.", answer: "Any two of Microsporum, Trichophyton and Epidermophyton" },
        { prompt: "Why is the skin between the toes a common site of ringworm?", answer: "It stays warm and moist, and heat and moisture help the fungi grow" },
      ],
      pyqExampleId: "9fdff876-05ea-44e3-91a9-985252cc8d08",
      traps: [
        {
          title: "Entamoeba is in the large intestine",
          body: "Salmonella typhi enters the small intestine. Entamoeba histolytica lives in the large intestine. Do not swap them.",
        },
        {
          title: "A housefly is only a carrier",
          body: "The parasite does not grow inside the housefly; the fly just carries it on its body from faeces to food. Call it a mechanical carrier, not a host or a vector.",
        },
        {
          title: "Two symptoms means two different ones",
          body: "For 'two symptoms of amoebiasis', abdominal pain and cramps count as one point. Add a second: constipation, or stools with excess mucous and blood clots.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhh-tetanus",
      name: "Tetanus, vaccines and keeping disease away",
      intuition:
        "Most of these diseases are stopped before they start: clean food and water, fewer mosquitoes, and a vaccine that trains the body in advance. The 2020 paper added two vaccine facts from the old syllabus.",
      definition:
        "- **Personal hygiene**: keep the body clean and take clean drinking water and food (vegetables, fruits).\n" +
        "- **Public hygiene**: proper disposal of waste and excreta, regular cleaning and disinfection of water reservoirs, pools, cesspools and tanks, and standard hygiene in public catering.\n" +
        "- For air-borne diseases such as pneumonia and the common cold, avoid **close contact** with infected people and their belongings.\n" +
        "- For mosquito-borne diseases, control the **vectors** and their breeding places: no stagnant water near homes, clean coolers regularly, **Gambusia** fish in ponds (they eat mosquito larvae), insecticides in ditches and swamps, **mosquito nets**, and **wire mesh** on doors and windows. **Aedes** mosquitoes carry **dengue** and **chikungunya**.\n" +
        "- **Vaccines** have **wiped out smallpox** and largely controlled **polio, diphtheria, pneumonia and tetanus**. For tetanus, where a quick response is needed, **preformed antibodies (antitoxin)** are injected.\n" +
        "**From the 2020 paper (old RBSE syllabus; the present NCERT book does not name these, so give them less time):**\n" +
        "- **Tetanus** is caused by the bacterium **Clostridium tetani**, which enters through a wound. Its mark is painful **stiffness and spasms of the muscles**, starting at the jaw (**lockjaw**). It is prevented by **tetanus toxoid** (part of the **DPT** vaccine) and a **booster** after an injury.\n" +
        "- The **T.A.B. vaccine** protects against **typhoid** and **paratyphoid A and B**.",
      table: {
        columns: ["Measure", "What it guards against"],
        rows: [
          {
            cells: ["T.A.B. vaccine", "Typhoid and paratyphoid A and B"],
            pyqExampleId: "896d6139-2631-45ad-a1e1-49156a6e743a",
            noteAmber: "Board 2020 (old syllabus) asked which disease the T.A.B. vaccine prevents.",
          },
          { cells: ["Tetanus toxoid (in DPT) and a booster", "Tetanus"] },
          { cells: ["Clean water and food, safe disposal of excreta", "Typhoid, amoebiasis, ascariasis"] },
          { cells: ["Gambusia, nets, wire mesh, no stagnant water", "Malaria, filariasis, dengue, chikungunya"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "After the monsoon, a colony reports many cases of dengue and malaria. Give three steps the colony can take against the mosquitoes themselves.",
        steps: [
          "Mosquitoes breed in still water, so drain stagnant water near the houses and clean the coolers every week.",
          "Put Gambusia fish in ponds to eat the larvae, and spray insecticide in ditches and drains.",
          "Fit wire mesh on doors and windows and sleep under mosquito nets so the adults cannot bite.",
        ],
        answer: "Remove stagnant water and clean coolers; Gambusia fish in ponds and insecticide in ditches; wire mesh and mosquito nets",
      },
      practiceSet: [
        { prompt: "Which disease has vaccination wiped out completely?", answer: "Smallpox" },
        { prompt: "Which mosquito carries dengue and chikungunya?", answer: "The Aedes mosquito" },
        { prompt: "Name a fish released in ponds to control mosquitoes.", answer: "Gambusia" },
        { prompt: "Give one public hygiene step against water-borne diseases.", answer: "Proper disposal of waste and excreta, or regular cleaning and disinfection of water reservoirs" },
      ],
      pyqExampleId: "93b7f552-d412-4fe9-bd9f-1cedcdaa1c13",
      traps: [
        {
          title: "T.A.B. is for typhoid",
          body: "The letters stand for typhoid and paratyphoid A and B. It is not a vaccine against tetanus or tuberculosis.",
        },
        {
          title: "Toxoid prevents, antitoxin rescues",
          body: "Tetanus toxoid is a vaccine given in advance, so the body makes its own antibodies. Antitoxin carries ready-made antibodies for a person already at risk.",
        },
        {
          title: "Pathogen, symptom and prevention: three separate points",
          body: "A question like 'pathogen, one symptom and one preventive measure' has a mark for each part. Write them on three labelled lines so none is missed.",
        },
      ],
    },
  ],
};
