import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity",
  title: "Immunity",
  oneLineDefinition:
    "Immunity is the body's power to fight pathogens: innate immunity is a set of non-specific barriers present from birth, and acquired immunity is a pathogen-specific response with memory, run by B and T lymphocytes from the lymphoid organs.",
  whyItMatters:
    "10 questions, the most in this chapter, all from MP Board papers: one in 2023, two in 2024, three in 2025 and four in 2026. Six are one-mark parts (interferons, a true or false on interferons, colostrum, an autoimmune disease, primary lymphoid organs). The written ones asked a labelled antibody diagram and notes on vaccination and allergy (2025), and the work of B and T lymphocytes and a diagram of the lymphoid system (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhh-innate",
      name: "Innate immunity and its four barriers",
      intuition:
        "Innate immunity is the fort wall that stands before any enemy is known. It does not care which germ is knocking: skin blocks it, acid and tears wash it, white cells swallow it, and an infected cell warns its neighbours.",
      definition:
        "- **Immunity** is the overall ability of the host to fight disease-causing organisms, given by the **immune system**. It is of two types: **innate** and **acquired**.\n" +
        "- **Innate immunity** is a **non-specific** defence **present at birth**. It works through **four barriers**:\n" +
        "- **Physical barriers**: the **skin**, the main barrier, and the **mucus** coating the lining of the respiratory, gastrointestinal and urogenital tracts, which traps microbes.\n" +
        "- **Physiological barriers**: **acid in the stomach**, **saliva** in the mouth and **tears** from the eyes, which stop microbial growth.\n" +
        "- **Cellular barriers**: white blood cells such as **neutrophils (PMNL)**, **monocytes** and **natural killer cells** in the blood, and **macrophages** in the tissues, which **phagocytose** and destroy microbes.\n" +
        "- **Cytokine barriers**: **virus-infected cells** secrete proteins called **interferons**, which protect **non-infected cells** from further viral infection.",
      table: {
        columns: ["Barrier", "Examples", "How it protects"],
        rows: [
          { cells: ["Physical", "Skin; mucus of the breathing, food and urogenital tracts", "Stops entry or traps microbes"] },
          { cells: ["Physiological", "Stomach acid, saliva, tears", "Prevents microbial growth"] },
          { cells: ["Cellular", "Neutrophils, monocytes, natural killer cells, macrophages", "Swallow and destroy microbes"] },
          {
            cells: ["Cytokine", "Interferons from virus-infected cells", "Protect uninfected cells from the virus"],
            pyqExampleId: "ded7ea3e-1363-4157-a074-e6b65e29d959",
            noteAmber: "Board 2026 asked the word interferons as a fill in the blank.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Sort these into the four kinds of innate barrier: (a) tears washing dust from the eye, (b) a macrophage swallowing bacteria in a wound, (c) the unbroken skin of the arm, (d) hydrochloric acid in the stomach.",
        steps: [
          "Tears and stomach acid act by stopping microbes from growing, so (a) and (d) are physiological barriers.",
          "A macrophage engulfing bacteria is a white cell at work, so (b) is a cellular barrier.",
          "Skin blocks entry, so (c) is a physical barrier.",
        ],
        answer: "(a) physiological, (b) cellular, (c) physical, (d) physiological",
      },
      practiceSet: [
        { prompt: "Is innate immunity specific or non-specific?", answer: "Non-specific; it is present at birth" },
        { prompt: "Name the main physical barrier of the human body.", answer: "The skin" },
        { prompt: "Name two white blood cells that act as a cellular barrier in the blood.", answer: "Any two: neutrophils (PMNL), monocytes, natural killer cells" },
        { prompt: "How does mucus in the respiratory tract protect us?", answer: "It traps microbes entering the body" },
      ],
      pyqExampleId: "22fa58d3-d4d7-4637-9fee-daddfa7a6476",
      traps: [
        {
          title: "Interferons come from the infected cell",
          body: "Interferons are made by cells already infected with a virus, and they protect the cells that are not yet infected. They are proteins, and they act against viruses, not bacteria.",
        },
        {
          title: "Saliva and tears are physiological",
          body: "Skin and mucus are physical barriers; acid, saliva and tears are physiological. A one-mark answer that calls tears a physical barrier is marked wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhh-acquired",
      name: "Acquired immunity, B and T cells and the antibody",
      intuition:
        "Acquired immunity learns. The first meeting with a germ gives a weak reply, but the body remembers, so a second meeting brings a fast, strong attack. B cells fire antibodies into the blood; T cells guide them and kill on their own.",
      definition:
        "- **Acquired immunity** is **pathogen-specific** and has **memory**. The first encounter gives a low-intensity **primary response**; a later encounter with the same pathogen gives a much stronger **secondary (anamnestic) response**.\n" +
        "- Two kinds of lymphocytes in the blood carry it out. **B-lymphocytes** release an army of proteins called **antibodies** into the blood; this is the **humoral (antibody-mediated) immune response**.\n" +
        "- **T-lymphocytes** do **not secrete antibodies** but **help B cells** to make them, and they carry out **cell-mediated immunity (CMI)**. CMI tells self from non-self and is why a **graft is rejected**; so tissues and blood groups are matched and the patient takes **immunosuppressants** for life.\n" +
        "- **The antibody (draw it as a labelled Y)**: four polypeptide chains, **two heavy** and **two light**, so it is written **H₂L₂**. The heavy chains form the stem and the inner side of both arms; a light chain lies along the outer side of each arm; **disulphide bonds** hold the chains together; the **antigen-binding site** is at the tip of each arm. Types include **IgA, IgM, IgE and IgG**.\n" +
        "- **Active immunity**: the body makes its own antibodies after meeting antigens (an infection or a vaccine); it is slow. **Passive immunity**: ready-made antibodies are given. **Colostrum**, the yellowish milk of the first days of lactation, is rich in **IgA**; the foetus also gets antibodies through the **placenta**.",
      table: {
        columns: ["Point", "B-lymphocytes", "T-lymphocytes"],
        rows: [
          { cells: ["Secrete antibodies?", "Yes, into the blood", "No"] },
          { cells: ["Response they run", "Humoral (antibody-mediated)", "Cell-mediated immunity"] },
          { cells: ["Other role", "Form memory B cells", "Help B cells make antibodies; reject grafts"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A patient receives a kidney from an unrelated donor without tissue matching, and the body destroys it within weeks. Which type of acquired immune response caused this, which cells carry it out, and what must such a patient take for life even after a matched transplant?",
        steps: [
          "The body recognised the donor kidney as non-self.",
          "Graft rejection is the work of cell-mediated immunity, carried out by T-lymphocytes.",
          "To keep a transplanted organ, the patient takes immunosuppressants all his or her life.",
        ],
        answer: "Cell-mediated immunity by T-lymphocytes; immunosuppressants",
      },
      practiceSet: [
        { prompt: "How is an antibody molecule represented?", answer: "H₂L₂: two heavy and two light chains" },
        { prompt: "Through which organ does a foetus receive some antibodies from its mother?", answer: "The placenta" },
        { prompt: "What is the secondary immune response also called?", answer: "The anamnestic response" },
        { prompt: "Is the immunity a newborn gets from its mother's milk active or passive?", answer: "Passive, because ready-made antibodies are received" },
      ],
      pyqExampleId: "fb44dfc4-c601-496a-a9e3-12505eef0310",
      traps: [
        {
          title: "T cells make no antibodies",
          body: "Only B cells secrete antibodies. T cells help B cells and run cell-mediated immunity. Writing that T cells produce antibodies is the commonest slip here.",
        },
        {
          title: "Count the chains right",
          body: "An antibody has four chains: two heavy and two light, H₂L₂. The heavy chains are the longer ones. Label both kinds and the antigen-binding sites, because the diagram carries the marks.",
        },
        {
          title: "Colostrum gives passive immunity",
          body: "The baby receives ready-made IgA; it does not make the antibodies itself. Calling colostrum active immunity is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhh-vaccine",
      name: "Vaccination, allergy and autoimmunity",
      intuition:
        "A vaccine is a fire drill: the immune system practises on a harmless copy of the germ and keeps memory cells ready. Allergy is the alarm ringing at harmless dust, and autoimmunity is the guard attacking the house it should protect.",
      definition:
        "- **Vaccination** rests on the **memory** of the immune system. A **vaccine** (antigenic proteins of the pathogen, or the inactivated or weakened pathogen) is introduced; the body makes antibodies and **memory B and T cells**, which recognise the pathogen quickly on later exposure and swamp it with antibodies.\n" +
        "- **Passive immunisation**: when a quick response is needed, as in **tetanus**, **preformed antibodies** or **antitoxin** are injected; a snakebite injection likewise carries antibodies against the venom.\n" +
        "- **Recombinant DNA technology** makes antigenic polypeptides in bacteria or yeast, for large-scale vaccines such as the **hepatitis B vaccine from yeast**.\n" +
        "- **Allergy** is the **exaggerated response** of the immune system to certain environmental antigens called **allergens** (dust mites, pollen, animal dander). The antibodies made are **IgE**; **mast cells** release **histamine and serotonin**, giving sneezing, watery eyes, a running nose and difficulty in breathing. **Anti-histamines, adrenalin and steroids** relieve it.\n" +
        "- **Autoimmunity**: due to genetic and other unknown reasons the body **attacks its own cells**; this is an **autoimmune disease**, such as **rheumatoid arthritis**.",
      table: {
        columns: ["Condition", "What goes on", "Example"],
        rows: [
          { cells: ["Vaccination (active)", "Body makes antibodies and memory cells against a vaccine", "Hepatitis B vaccine from yeast"] },
          { cells: ["Passive immunisation", "Ready-made antibodies injected for a quick effect", "Antitoxin for tetanus, antivenom for snakebite"] },
          { cells: ["Allergy", "IgE made against an allergen; mast cells release histamine", "Pollen or dust mites"] },
          {
            cells: ["Autoimmune disease", "Body attacks its own cells", "Rheumatoid arthritis"],
            pyqExampleId: "da67194b-5ccc-4d75-bc72-f63d2b3e7014",
            noteAmber: "Board 2023 asked the name of one autoimmune disease.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer gets a deep cut from a rusty iron rod, and the doctor injects antitoxin at once instead of starting a course of vaccine. Why antitoxin, and is the immunity it gives active or passive?",
        steps: [
          "Tetanus needs a quick immune response; a vaccine would take time for the body to make its own antibodies.",
          "Antitoxin is a preparation of ready-made antibodies against the toxin, so it acts at once.",
          "Because the antibodies are given, not made by the farmer's body, the immunity is passive.",
        ],
        answer: "Antitoxin brings ready-made antibodies for a quick response; the immunity is passive",
      },
      practiceSet: [
        { prompt: "Which type of antibody is produced in an allergy?", answer: "IgE" },
        { prompt: "Which cells release histamine and serotonin in an allergic reaction?", answer: "Mast cells" },
        { prompt: "On which property of the immune system is vaccination based?", answer: "Memory" },
        { prompt: "Name one vaccine produced by recombinant DNA technology.", answer: "The hepatitis B vaccine, produced from yeast" },
      ],
      pyqExampleId: "a23cceb4-61c8-4dc6-8b2c-0ccffd30ecee",
      traps: [
        {
          title: "Allergy antibodies are IgE",
          body: "Colostrum is rich in IgA; the antibody of an allergy is IgE. The two letters are easy to swap under time pressure.",
        },
        {
          title: "A short note needs more than a definition",
          body: "A note on vaccination should give what a vaccine contains, the memory B and T cells it forms, and an example. A one-line definition earns only part of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhh-lymphoid",
      name: "The lymphoid organs",
      intuition:
        "Lymphocytes are born and trained in two schools, the bone marrow and the thymus. Once trained they are posted to the guard stations, the spleen, lymph nodes, tonsils and gut patches, where germs are met and fought.",
      definition:
        "- **Lymphoid organs** are where lymphocytes **arise, mature and multiply**.\n" +
        "- **Primary lymphoid organs**: the **bone marrow** and the **thymus**, where immature lymphocytes become **antigen-sensitive**. The bone marrow makes **all blood cells**, lymphocytes included. The **thymus**, a lobed organ **near the heart beneath the breastbone**, is large at birth and **shrinks with age** to a very small size by puberty. Both provide the setting in which **T-lymphocytes** develop and mature.\n" +
        "- **Secondary lymphoid organs**: the **spleen**, **lymph nodes**, **tonsils**, **Peyer's patches** of the small intestine and the **appendix**. Here lymphocytes meet antigens and multiply into effector cells.\n" +
        "- The **spleen** is a large bean-shaped organ of lymphocytes and phagocytes; it **filters the blood**, trapping blood-borne microbes, and stores red blood cells.\n" +
        "- **Lymph nodes** are small solid bodies along the lymphatic system that trap microbes in lymph and tissue fluid and set off the immune response.\n" +
        "- **MALT** (mucosa-associated lymphoid tissue) lines the respiratory, digestive and urogenital tracts and makes up about **50 per cent** of the body's lymphoid tissue.\n" +
        "- **The diagram**: an outline of the body with the tonsils, thymus, lymph nodes, spleen, Peyer's patches, appendix and bone marrow labelled and joined by lymphatic vessels.",
      table: {
        columns: ["Organ", "Kind", "Work"],
        rows: [
          {
            cells: ["Bone marrow", "Primary", "Makes all blood cells, lymphocytes included"],
            pyqExampleId: "1d2e6666-dc1e-4e7f-8a18-e1ed4a5f582f",
            noteAmber: "Board 2026 said bone marrow and thymus are secondary organs (false).",
          },
          { cells: ["Thymus", "Primary", "Matures T-lymphocytes; shrinks with age"] },
          { cells: ["Spleen", "Secondary", "Filters blood; stores red blood cells"] },
          { cells: ["Lymph nodes", "Secondary", "Trap microbes in lymph and start a response"] },
          { cells: ["Tonsils, Peyer's patches, appendix", "Secondary", "Sites where lymphocytes meet antigens"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "During a throat infection a child's tonsils swell. Are the tonsils a primary or a secondary lymphoid organ, and what is happening inside them?",
        steps: [
          "Primary lymphoid organs are only the bone marrow and the thymus, so the tonsils are secondary.",
          "In a secondary organ, mature lymphocytes meet the antigen and multiply into effector cells, which is why the tonsils swell.",
        ],
        answer: "Secondary; lymphocytes there are meeting the germs' antigens and multiplying",
      },
      practiceSet: [
        { prompt: "Where is the thymus located?", answer: "Near the heart, beneath the breastbone" },
        { prompt: "Which lymphoid organ filters the blood and stores red blood cells?", answer: "The spleen" },
        { prompt: "Expand MALT.", answer: "Mucosa-associated lymphoid tissue" },
        { prompt: "What happens to the size of the thymus as a person grows?", answer: "It keeps shrinking and is very small by puberty" },
      ],
      pyqExampleId: "577f499b-5a1a-4a3d-9e3f-bca12a6d0d7f",
      traps: [
        {
          title: "Only two primary organs",
          body: "Bone marrow and thymus are the primary lymphoid organs. Spleen, lymph nodes, tonsils, Peyer's patches and the appendix are secondary. A true or false item swaps them.",
        },
        {
          title: "Label, do not just draw",
          body: "A lymphoid system diagram without names scores little. Write the name of each organ beside it and join them with lymphatic vessels.",
        },
      ],
    },
  ],
};
