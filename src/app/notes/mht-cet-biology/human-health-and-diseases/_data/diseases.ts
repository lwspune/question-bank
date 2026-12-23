import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HH_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Common Human Diseases",
  title: "Common human diseases: malaria, mosquito vectors, typhoid, worms, cancer and AIDS",
  oneLineDefinition:
    "Malaria's signs and the life cycle of Plasmodium, which mosquito carries which disease, typhoid, ascariasis and the kinds of filariasis, the types and causes of cancer, and the cells HIV destroys.",
  whyItMatters:
    "21 questions, three from the 2025 papers and eighteen from 2026: the most of any page in this chapter. Seven ask how a disease travels: which mosquito carries it, or which disease has no vector at all. The rest ask the signs of malaria and ascariasis, the life cycle of Plasmodium, the Widal test, the H antigen and gall bladder removal in typhoid, Loa loa, a pair of viral diseases, the sarcomas and carcinogens with the organ each hits, metastasis, prostate cancer risk, and AIDS: the modern pandemic and the T4 cells it destroys.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhhdi-malaria",
      name: "Malaria and the life cycle of Plasmodium",
      intuition:
        "Plasmodium lives two lives. In a human it only copies itself, first in the liver and then in red blood cells, bursting them in waves that bring the fever. In the female Anopheles mosquito it mates, and the young parasites gather in the mosquito's salivary glands, ready for the next bite.",
      definition:
        "- **Cause:** the protist ***Plasmodium*** (*P. vivax*, *P. malariae*, *P. ovale*, *P. falciparum*). *P. falciparum* gives the most serious malaria.\n" +
        "- **Transmission:** by a **vector**, the bite of an infected **female *Anopheles*** mosquito. It is not faeco oral, air borne or passed by touch.\n" +
        "- **Signs:** a cycle of **high fever, sweating and sudden shivering** that lasts four to six hours and returns every two or three days; **vomiting and convulsions**; joint pain; **anaemia** from burst red cells; haemoglobinuria; **hepatomegaly** (enlarged liver); damage to the retina; and **cerebral malaria** when the brain is infected.\n\n" +
        "Life cycle:\n" +
        "- The mosquito injects **sporozoites** (the infective stage) into the blood.\n" +
        "- In **liver cells** they multiply **asexually** into **merozoites**. In *P. vivax* some rest in the liver as **hypnozoites**.\n" +
        "- Merozoites enter **red blood cells**, grow into trophozoites and schizonts, and burst out as more merozoites. Some form **gametocytes**.\n" +
        "- A mosquito sucks up the gametocytes. In its **midgut** the gametes fuse into a **zygote**, which becomes a moving ookinete and then an **oocyst** on the stomach wall.\n" +
        "- The oocyst bursts, releasing **sporozoites** that move to the **salivary glands**.\n\n" +
        "Treatment: **artemisinin based combination therapies (ACTs)**.",
      table: {
        columns: ["Stage", "Where it is found", "What it does"],
        rows: [
          { cells: ["Sporozoite", "Mosquito salivary gland, then human blood", "Infects liver cells"] },
          {
            cells: ["Merozoite", "Human liver cells and red cells", "Formed by asexual division; infects red cells"],
            pyqExampleId: "47eb41bf-4e02-45c2-8154-396f31d31e67",
            noteAmber: "26 April 2026, Shift I: the zygote forms in the mosquito, never inside a human red cell, so that statement was the false one.",
          },
          { cells: ["Gametocyte", "Human red cells", "Taken up by the mosquito"] },
          { cells: ["Zygote and oocyst", "Mosquito midgut and stomach wall", "Forms new sporozoites"] },
          {
            cells: ["Vector", "Female Anopheles mosquito", "Carries the parasite between people"],
            pyqExampleId: "ad2fc249-a6a1-4679-b317-5ca009d5e3e5",
          },
        ],
      },
      pyqExampleId: "29e0c09d-4a72-4d2b-9fdd-7ce19ac3bb24",
      selfCheckExample: {
        prompt: "A blood smear of a feverish patient shows parasites inside red blood cells, some of them as gametocytes. Where must these gametocytes go to complete the life cycle, and what forms there first?",
        steps: [
          "Gametocytes cannot fuse inside a human.",
          "They must be sucked up by a female Anopheles mosquito.",
          "In the mosquito's midgut the gametes fuse and form a zygote, which later becomes an oocyst.",
        ],
        answer: "Into the midgut of a female Anopheles mosquito, where the gametes fuse to form a zygote.",
      },
      practiceSet: [
        { prompt: "Which stage of Plasmodium is injected into a human by the mosquito?", answer: "The sporozoite" },
        { prompt: "Which species of Plasmodium causes the most serious malaria?", answer: "Plasmodium falciparum" },
        { prompt: "Which drugs are now used to treat malaria?", answer: "Artemisinin based combination therapies (ACTs)" },
        { prompt: "In which part of the mosquito do sporozoites collect before a bite?", answer: "The salivary glands" },
      ],
      traps: [
        {
          title: "Liver and red cells are asexual; the mosquito is sexual",
          body: "All multiplication **in the human** is asexual (sporozoite to merozoite, merozoite to more merozoites). Fertilisation, the **zygote** and the **oocyst** happen only **in the mosquito**. A statement putting the zygote or oocyst inside erythrocytes is false.",
        },
        {
          title: "Malaria needs a vector",
          body: "Malaria spreads only through the **mosquito**. \"Faeco oral\" belongs to amoebiasis and typhoid, and \"air borne\" to the common cold and pneumonia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhdi-vectors",
      name: "Mosquito vectors and diseases without a vector",
      intuition:
        "Three mosquitoes, three diseases, and always the female, because only the female sucks blood. Every other disease in this chapter reaches you some other way: dirty food and water, droplets, shared clothes, blood or sex.",
      definition:
        "- A **vector** is a living carrier that passes a pathogen from one person to another. Only **female** mosquitoes bite and carry disease.\n" +
        "- **Female *Anopheles*:** malaria.\n" +
        "- **Female *Aedes*:** dengue (a virus).\n" +
        "- **Female *Culex*:** lymphatic filariasis, caused by ***Wuchereria bancrofti***.\n" +
        "- **No vector:** typhoid and amoebiasis (contaminated food and water), ascariasis (food and water with *Ascaris* eggs), pneumonia and the common cold (droplets, contact), ringworm (shared clothes, combs), AIDS (blood, sex, mother to child).\n" +
        "- Control of vectors: mosquito nets and repellents, draining stagnant water, insecticides, and larva eating fish such as *Gambusia*.",
      table: {
        columns: ["Disease", "Pathogen", "Vector or route"],
        rows: [
          {
            cells: ["Malaria", "Plasmodium (protist)", "Female Anopheles"],
            pyqExampleId: "c16d2ee9-3bd0-4ebf-b3ff-6524936ae1b0",
          },
          { cells: ["Dengue", "Dengue virus", "Female Aedes"] },
          {
            cells: ["Filariasis", "Wuchereria bancrofti (roundworm)", "Female Culex"],
            pyqExampleId: "25c190be-bbaa-41b6-a1d7-3b5f68e73792",
          },
          {
            cells: ["Typhoid", "Salmonella typhi (bacterium)", "No vector: food and water"],
            pyqExampleId: "fde31c7a-6bd1-49fb-a924-d0c77517abad",
          },
          {
            cells: ["Ascariasis", "Ascaris lumbricoides (roundworm)", "No vector: eggs in food and water"],
            pyqExampleId: "76a4b88c-0ed5-49f9-9048-873c09952280",
          },
        ],
      },
      pyqExampleId: "678deb75-bd4b-443e-bcf0-66e142a388e2",
      selfCheckExample: {
        prompt: "After the rains a town reports cases of typhoid, dengue and amoebiasis. The council can afford only one step: spraying insecticide and draining stagnant water. Which of the three diseases will this step cut down?",
        steps: [
          "Draining water and spraying kills mosquitoes, so it acts only on mosquito borne diseases.",
          "Dengue is carried by the female Aedes mosquito.",
          "Typhoid and amoebiasis spread through contaminated food and water, with no mosquito involved.",
        ],
        answer: "Only dengue.",
      },
      practiceSet: [
        { prompt: "Why do only female mosquitoes spread disease?", answer: "Only the female sucks blood" },
        { prompt: "Name the small fish used to eat mosquito larvae.", answer: "Gambusia" },
        { prompt: "Is the common cold a vector borne disease?", answer: "No: it spreads by droplets and contact" },
        { prompt: "Name the roundworm that causes lymphatic filariasis.", answer: "Wuchereria bancrofti" },
      ],
      traps: [
        {
          title: "Never the male mosquito",
          body: "Options such as \"male *Culex*\", \"male *Aedes*\" or \"male *Anopheles*\" are always wrong: males feed on plant juices. Read the word **female** before the genus.",
        },
        {
          title: "Plasmodium is the pathogen, not a vector",
          body: "*Plasmodium ovale* causes malaria; it carries nothing. When an option lists it among the mosquitoes, strike it out.",
        },
        {
          title: "Culex for filariasis, Aedes for dengue",
          body: "These two are swapped in almost every match. Tie **C**ulex to **C**hronic swelling of filariasis, and Aedes to dengue.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhdi-infections",
      name: "Typhoid, ascariasis, filariasis and viral diseases",
      intuition:
        "For each infection remember a short tag the papers love: typhoid with the Widal test and the gall bladder, ascariasis with larvae passing through the lungs, filariasis with swollen lymph vessels, and the common cold and dengue as the viral pair.",
      definition:
        "- **Typhoid:** caused by ***Salmonella typhi***, a Gram negative bacterium of the intestine. Its O antigen (cell wall) causes the disease; the H antigen is on the flagella. Signs: long fever up to 104 °F, headache, belly pain, a rose coloured rash, a white coated tongue, loss of appetite. Diagnosis by the **Widal test**. Treatment: antibiotics such as chloromycetin, and **surgical removal of the gall bladder in severe cases**. Vaccines: Ty21a (by mouth) and the injected typhoid polysaccharide vaccine.\n" +
        "- **Ascariasis:** the roundworm ***Ascaris lumbricoides***. Signs: vomiting and fever, live worms in the faeces, loss of appetite and weight, **pneumonitis** (inflamed alveolar walls, as larvae pass through the lungs) and **eosinophilia** (more eosinophils). Spread by food and water carrying its eggs.\n" +
        "- **Filariasis:** thread like roundworms, of three kinds: **lymphatic** (*Wuchereria bancrofti*, *Brugia malayi*, *B. timori*; this is elephantiasis), **subcutaneous** (***Loa loa***, *Mansonella*) and **serous cavity** (*Mansonella*). In lymphatic filariasis the lymph vessels and nodes swell, the limbs look like an elephant's, and fluid gathers in the testis (hydrocele).\n" +
        "- **Amoebiasis:** *Entamoeba histolytica*; diarrhoea with mucus and blood; faeco oral spread.\n" +
        "- **Viral diseases:** the **common cold** (rhinoviruses), **dengue** and AIDS. Malaria and amoebiasis are protist diseases, filariasis and ascariasis worm diseases, typhoid and pneumonia mainly bacterial.",
      table: {
        columns: ["Disease", "Tag the papers ask"],
        rows: [
          {
            cells: ["Typhoid", "Widal test; gall bladder removed in severe cases"],
            pyqExampleId: "9d48115f-2814-406d-825b-8c7505cc3ce7",
          },
          {
            cells: ["Ascariasis", "Pneumonitis and eosinophilia"],
          },
          {
            cells: ["Subcutaneous filariasis", "Loa loa"],
            pyqExampleId: "8bc4718e-d097-436e-8798-d056b39b9c7a",
          },
          {
            cells: ["Lymphatic filariasis", "Wuchereria bancrofti; swollen lymph vessels"],
          },
          {
            cells: ["Common cold and dengue", "Both caused by viruses"],
            pyqExampleId: "4992865e-2ff0-424f-9a31-e189dd93591d",
          },
        ],
      },
      pyqExampleId: "10f77870-d0d9-4628-8aa5-2e1f07f737fc",
      selfCheckExample: {
        prompt: "A patient has had fever for two weeks, a white coated tongue and a few rose coloured spots on the chest. Which test will the doctor ask for, and which organism is suspected?",
        steps: [
          "A long fever with a white coated tongue and a rose coloured rash are the signs of typhoid.",
          "Typhoid is caused by Salmonella typhi.",
          "Its antibodies in the blood are detected by the Widal test.",
        ],
        answer: "The Widal test, for Salmonella typhi (typhoid).",
      },
      practiceSet: [
        { prompt: "Name the bacterium that causes typhoid.", answer: "Salmonella typhi" },
        { prompt: "On which part of Salmonella typhi is its H antigen found?", answer: "The flagella" },
        { prompt: "Which roundworm causes ascariasis?", answer: "Ascaris lumbricoides" },
        { prompt: "What is hydrocele in filariasis?", answer: "Swelling of the testis from lymph fluid collecting there" },
      ],
      traps: [
        {
          title: "Loa loa is filariasis, not malaria or ascariasis",
          body: "*Loa loa* (the eye worm) causes **subcutaneous** filariasis. *Plasmodium* is malaria, *Ascaris* is ascariasis and *Entamoeba* is amoebiasis. All four sit in the same options.",
        },
        {
          title: "The gall bladder goes in typhoid",
          body: "Typhoid bacteria can hide in the **gall bladder**, so severe cases have it removed. Filariasis, pneumonia and ascariasis have no such surgery.",
        },
        {
          title: "A viral pair needs both to be viral",
          body: "In \"which pair is viral\" one wrong member spoils the pair. Malaria and filariasis are parasites and typhoid is bacterial, so only **common cold with dengue** is fully viral.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhdi-cancer",
      name: "Cancer: types, carcinogens and metastasis",
      intuition:
        "Cancer is cells that forget to stop dividing. Each type is named for the tissue it starts in, and each carcinogen has a favourite organ. A malignant tumour does one more harmful thing: its cells travel in the blood and lymph and start new tumours far away.",
      definition:
        "- Uncontrolled division forms a **tumour**. A **benign** tumour grows slowly and stays in place (adenoma, fibroid). A **malignant** tumour (cancer) grows fast and crowds out normal cells.\n" +
        "- **Metastasis:** cancer cells **spread from one organ to another through blood or lymph** and form **secondary tumours**.\n\n" +
        "Five types, by the tissue they arise from:\n" +
        "- **Carcinoma:** epithelial tissue (skin, breast, lung, stomach).\n" +
        "- **Sarcoma:** connective tissue: **osteosarcoma** of bone, **myosarcoma** of muscle, **chondrosarcoma** of cartilage, **liposarcoma** of adipose tissue.\n" +
        "- **Lymphoma:** lymph nodes, spleen and immune tissue.\n" +
        "- **Leukaemia:** blood cancer with far too many immature white cells from the bone marrow.\n" +
        "- **Adenocarcinoma:** glands such as the thyroid, pituitary and adrenal.\n\n" +
        "Causes: chemicals, radiation (X rays, gamma rays, UV), oncogenic viruses (EBV, HPV), activated oncogenes, and addictions (smoking and tobacco: mouth, lips and lungs; alcohol: oesophagus, stomach, intestine, liver). **Men over 50 who eat a high fat diet every day** have a higher risk of **prostate cancer**.\n\n" +
        "Treatment: chemotherapy, radiotherapy (cobalt, iridium, iodine), surgery, immunotherapy with alpha interferon, and supportive therapy.",
      table: {
        columns: ["Carcinogen", "Organ affected"],
        rows: [
          { cells: ["Soot, coal tar (3,4 benzopyrene)", "Skin and lungs"] },
          { cells: ["Mustard gas, asbestos, nickel and chromium compounds, cigarette smoke", "Lungs"] },
          {
            cells: ["Aflatoxin (from the mould Aspergillus flavus), vinyl chloride", "Liver"],
            pyqExampleId: "8d8a73e7-b32e-44f3-b519-1d6d5eda9672",
          },
          { cells: ["Cadmium oxide", "Prostate gland"] },
          { cells: ["Diethylstilbestrol (DES)", "Vagina"] },
          { cells: ["2 naphthylamine, 4 aminobiphenyl", "Urinary bladder"] },
        ],
      },
      pyqExampleId: "1c976cd2-1242-46d0-8711-c5e28371e1da",
      selfCheckExample: {
        prompt: "A biopsy shows a cancer that began in the lining of the stomach and has now formed new growths in the liver. Name the type of cancer and the process that took it to the liver.",
        steps: [
          "The stomach lining is an epithelium, so the cancer is a carcinoma.",
          "New growths in another organ come from cells carried in blood or lymph.",
          "That spread is metastasis, and the liver growths are secondary tumours.",
        ],
        answer: "A carcinoma, spread by metastasis.",
      },
      practiceSet: [
        { prompt: "Cancer of the thyroid or adrenal gland tissue is called what?", answer: "Adenocarcinoma" },
        { prompt: "In which disease does the blood carry millions of immature white cells?", answer: "Leukaemia" },
        { prompt: "Which organ does cadmium oxide affect?", answer: "The prostate gland" },
        { prompt: "Name two viruses that can cause cancer.", answer: "Epstein Barr virus (EBV) and human papilloma virus (HPV)" },
      ],
      traps: [
        {
          title: "Metastasis is spread, not division",
          body: "**Metastasis** = cancer cells **travelling** to another organ by blood or lymph. \"Uncontrolled division forming lumps\" describes a **tumour**, and \"treatment by radiation\" is radiotherapy. Both sit beside the right option.",
        },
        {
          title: "Myo is muscle, chondro is cartilage, lipo is fat",
          body: "Read the prefix: **osteo** bone, **myo** muscle, **chondro** cartilage, **lipo** adipose tissue. The match options rotate these four, so decode each prefix rather than guess the pattern.",
        },
        {
          title: "Aflatoxin hits the liver, DES the vagina, cadmium the prostate",
          body: "Mustard gas goes to the **lungs**, aflatoxin to the **liver**, diethylstilbestrol to the **vagina** and cadmium oxide to the **prostate**. An option sending aflatoxin to the prostate is the usual swap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhdi-aids",
      name: "AIDS and HIV",
      intuition:
        "HIV goes after the helper T cells, the very cells that start the whole immune response. With them gone, germs the body would normally beat become deadly, which is why AIDS spread across the whole world.",
      definition:
        "- **AIDS** is the **acquired immuno deficiency syndrome**, caused by **HIV**, a **retrovirus** with single stranded RNA, reverse transcriptase and surface glycoproteins gp120 and gp41. It is called a **modern pandemic** because it affects the whole world.\n" +
        "- HIV multiplies in and **destroys T4 (helper T) lymphocytes**, which carry the CD4 receptor. B cells, memory cells and killer T cells are not its main target.\n" +
        "- HIV is most concentrated in **blood, semen and cerebrospinal fluid**. It spreads by unsafe sex, infected blood and shared needles, and from mother to child. It does not spread by touch or insect bites.\n" +
        "- Stages: infection, a long carrier stage with no signs, AIDS related complex (fever, night sweats, weight loss), then full AIDS with opportunistic infections such as tuberculosis and Kaposi sarcoma.\n" +
        "- Tests: **ELISA** first, the **Western blot** to confirm. No cure; **antiretroviral therapy (ART)** lowers the viral load.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Full form", "Acquired immuno deficiency syndrome"] },
          { cells: ["Virus", "HIV, a retrovirus with ssRNA"] },
          { cells: ["Cells destroyed", "T4 (helper T) lymphocytes"] },
          {
            cells: ["Called", "A modern pandemic"],
            pyqExampleId: "cd58762c-500c-48db-8fdf-cc618c8234ec",
          },
          { cells: ["Tests", "ELISA to screen, Western blot to confirm"] },
        ],
      },
      pyqExampleId: "8f204c79-9c1a-41c8-b802-839c8d22bcc1",
      selfCheckExample: {
        prompt: "A patient's ELISA test for HIV comes back positive. Which test should be done next before telling the patient, and why?",
        steps: [
          "ELISA is a screening test and can give false positives.",
          "The Western blot is highly specific and is the confirmatory test.",
        ],
        answer: "The Western blot, to confirm the result and rule out a false positive.",
      },
      practiceSet: [
        { prompt: "What kind of virus is HIV?", answer: "A retrovirus with single stranded RNA" },
        { prompt: "In which three body fluids is HIV most concentrated?", answer: "Blood, semen and cerebrospinal fluid" },
        { prompt: "Name the therapy that lowers the viral load in AIDS.", answer: "Antiretroviral therapy (ART)" },
        { prompt: "Name two opportunistic infections seen in full AIDS.", answer: "Tuberculosis and Kaposi sarcoma (also pneumonia)" },
      ],
      traps: [
        {
          title: "HIV attacks helper T cells, not B cells",
          body: "The target is the **T4 (helper T)** lymphocyte. B lymphocytes, memory B cells and killer T cells are the distractors; B cells fail only because their helpers are gone.",
        },
        {
          title: "Modern pandemic means AIDS",
          body: "Cancer and diabetes are widespread but are **not infectious**, so they are not pandemics. Typhoid is local. The disease called the modern pandemic is **AIDS**.",
        },
      ],
    },
  ],
};
