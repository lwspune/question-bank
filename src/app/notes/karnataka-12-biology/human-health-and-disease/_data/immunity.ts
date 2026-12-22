import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity",
  title: "Immunity",
  oneLineDefinition:
    "Immunity is the body's power to fight disease-causing organisms: innate immunity is a set of barriers present from birth, and acquired immunity recognises each pathogen and remembers it.",
  whyItMatters:
    "7 questions, the most in this chapter: four in 2026, two in 2024 and one in 2025. Innate immunity and its four barriers came as a 5-mark answer in 2025 and 2026. MCQs asked MALT (2024), the antigens trapped in lymph nodes and the spleen as a site where lymphocytes meet antigens (2026); a 2026 blank asked the cells behind cell-mediated immunity, and a 2024 question the two chemicals mast cells release in allergy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhh-defences",
      name: "Innate immunity: the barriers present from birth",
      intuition:
        "Innate immunity does not wait to learn who the enemy is. It is like the wall, the gate and the guards of a fort: always there from birth, and it stops every intruder in the same way.",
      definition:
        "- **Immunity** is the overall ability of the host to fight disease-causing organisms, given by the immune system. It is of two types: **innate** and **acquired**.\n" +
        "- **Innate immunity** is a **non-specific** defence **present at the time of birth**. It works by putting **four types of barriers** in the way of foreign agents.\n" +
        "- **Physical barriers**: the **skin** is the main barrier to the entry of microbes; the **mucus coating** of the epithelium lining the respiratory, gastrointestinal and urogenital tracts traps microbes.\n" +
        "- **Physiological barriers**: **acid in the stomach**, **saliva** in the mouth and **tears** from the eyes prevent microbial growth.\n" +
        "- **Cellular barriers**: leukocytes in the blood such as **polymorpho-nuclear leukocytes (PMNL, neutrophils)**, **monocytes** and **natural killer cells** (a type of lymphocyte), and **macrophages** in the tissues, **phagocytose** and destroy microbes.\n" +
        "- **Cytokine barriers**: **virus-infected cells** secrete proteins called **interferons**, which protect **non-infected cells** from further viral infection.\n" +
        "- A 5-mark answer names each barrier as a heading, gives what it is, and gives at least one example under it.",
      table: {
        columns: ["Barrier", "What it is", "Examples"],
        rows: [
          { cells: ["Physical", "Blocks or traps microbes at the surface", "Skin; mucus lining the respiratory, gut and urogenital tracts"] },
          { cells: ["Physiological", "Body fluids that stop microbes growing", "Stomach acid, saliva, tears"] },
          { cells: ["Cellular", "White cells that engulf and destroy microbes", "Neutrophils (PMNL), monocytes, natural killer cells, macrophages"] },
          {
            cells: ["Cytokine", "Proteins that guard healthy cells against viruses", "Interferons secreted by virus-infected cells"],
            pyqExampleId: "74848132-c065-485b-ba42-6fc4b6810047",
            noteAmber: "Board 2025 and 2026 (Exam 2) asked all four barriers for 5 marks.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A cold virus infects a few cells lining the nose, but the cells next to them stay healthy. Which barrier of innate immunity is at work, and what do the infected cells make?",
        steps: [
          "Virus-infected cells secrete proteins called interferons.",
          "Interferons protect the non-infected cells from further viral infection; this is the cytokine barrier.",
        ],
        answer: "The cytokine barrier; the infected cells secrete interferons, which protect the healthy cells",
      },
      practiceSet: [
        { prompt: "To which barrier of innate immunity does saliva belong?", answer: "The physiological barrier" },
        { prompt: "Name two cells of the cellular barrier found in the blood.", answer: "Any two of neutrophils (PMNL), monocytes and natural killer cells" },
        { prompt: "Where are macrophages found, and what do they do?", answer: "In the tissues; they phagocytose and destroy microbes" },
        { prompt: "What does the mucus coating the lining of the windpipe do, and which barrier is it?", answer: "It traps microbes entering the body; a physical barrier" },
      ],
      pyqExampleId: "74848132-c065-485b-ba42-6fc4b6810047",
      traps: [
        {
          title: "Skin and mucus are the physical barriers",
          body: "Skin and the mucus coating are physical barriers. Stomach acid, saliva and tears are physiological barriers. Swapping them costs a mark each.",
        },
        {
          title: "Interferons do not save the infected cell",
          body: "Interferons are made by virus-infected cells, but they protect the cells that are not yet infected.",
        },
        {
          title: "Four barriers, four examples",
          body: "A 5-mark answer that lists only skin, acid and white cells has missed the cytokine barrier. Write all four with one example each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhh-bandt",
      name: "Acquired immunity: B cells, T cells and vaccines",
      intuition:
        "Acquired immunity learns. It meets a pathogen, answers slowly the first time, and keeps memory cells, so the next attack by the same pathogen is crushed fast. Vaccines use exactly this memory.",
      definition:
        "- **Acquired immunity** is **pathogen specific** and has **memory**. The first encounter gives a **primary response** of **low intensity**; a later encounter with the same pathogen gives a **highly intensified secondary (anamnestic) response**.\n" +
        "- Both responses are carried out by two kinds of lymphocytes: **B-lymphocytes** and **T-lymphocytes**.\n" +
        "- **B-lymphocytes** produce **antibodies** into the blood. Each antibody has **four peptide chains**, two small **light chains** and two longer **heavy chains**, so it is written **H₂L₂**. Types include **IgA, IgM, IgE and IgG**. Since the antibodies are in the blood, this is the **humoral** (antibody mediated) **immune response**.\n" +
        "- **T-lymphocytes** do not secrete antibodies but **help B cells** produce them. T-lymphocytes mediate the second type, **cell-mediated immunity (CMI)**.\n" +
        "- CMI lets the body tell **self from non-self**, and it is responsible for **graft rejection**. So tissue matching and blood group matching are done before a transplant, and the patient takes **immuno-suppressants** all his or her life.\n" +
        "- **Active immunity**: the host makes its own antibodies after meeting antigens (living or dead microbes, or other proteins), in a natural infection or by immunisation. It is **slow** to give its full response.\n" +
        "- **Passive immunity**: **ready-made antibodies** are given. The yellowish **colostrum** in the first days of breast-feeding carries plenty of **IgA**; the foetus gets some antibodies through the **placenta**.\n" +
        "- **Vaccination** works on the **memory** of the immune system: antigenic proteins, or an inactivated or weakened pathogen, are introduced, and **memory B and T cells** form. Where a quick response is needed (tetanus, snakebite), **preformed antibodies or antitoxin** are injected: **passive immunisation**. Recombinant DNA technology gives vaccines such as the **hepatitis B vaccine from yeast**.",
      table: {
        columns: ["Feature", "Humoral immunity", "Cell-mediated immunity"],
        rows: [
          { cells: ["Cells in charge", "B-lymphocytes", "T-lymphocytes"] },
          { cells: ["How it acts", "Antibodies released into the blood", "The T cells themselves act; no antibodies"] },
          {
            cells: ["Known for", "Fighting pathogens in body fluids", "Graft rejection; telling self from non-self"],
            pyqExampleId: "6185bd80-1bfa-4952-a042-07932b9a7d6c",
            noteAmber: "Board 2026 (Exam 2) asked, as a fill in the blank, which cell is responsible for cell-mediated immunity.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A girl was given a vaccine at birth and a booster dose years later. Why does her body answer the booster far faster and more strongly than the first dose?",
        steps: [
          "The first dose gave a primary response of low intensity and left memory B and T cells.",
          "At the booster the memory cells recognise the antigen quickly, giving the highly intensified secondary (anamnestic) response.",
        ],
        answer: "Memory B and T cells from the first dose give a fast, strong secondary (anamnestic) response",
      },
      practiceSet: [
        { prompt: "How many peptide chains does one antibody molecule have, and how is it written?", answer: "Four (two light and two heavy chains), written H₂L₂" },
        { prompt: "Which antibody does colostrum carry, and what kind of immunity does it give the baby?", answer: "IgA; passive immunity" },
        { prompt: "A farmer bitten by a snake gets an injection of preformed antibodies. Is this active or passive immunisation?", answer: "Passive immunisation" },
        { prompt: "Why must a transplant patient take immuno-suppressants?", answer: "Cell-mediated immunity treats the graft as non-self and would reject it" },
        { prompt: "Name a vaccine made in yeast by recombinant DNA technology.", answer: "The hepatitis B vaccine" },
      ],
      pyqExampleId: "6185bd80-1bfa-4952-a042-07932b9a7d6c",
      traps: [
        {
          title: "T cells do not make antibodies",
          body: "B-lymphocytes produce antibodies. T-lymphocytes help B cells and carry out cell-mediated immunity.",
        },
        {
          title: "Antitoxin is passive, a vaccine is active",
          body: "A vaccine makes the body build its own antibodies and memory. An antitoxin or snake antivenom gives ready-made antibodies, so it is passive.",
        },
        {
          title: "The first response is the weak one",
          body: "The primary response is of low intensity. The secondary (anamnestic) response is the strong one, because of memory.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhh-allergens",
      name: "Allergy and auto-immunity",
      intuition:
        "In allergy the immune system overreacts to something harmless, such as dust or pollen. In auto-immunity it makes the worse mistake of attacking the body's own cells.",
      definition:
        "- **Allergy** is the **exaggerated response** of the immune system to certain antigens in the environment. The substances that cause it are **allergens**: mites in dust, pollen, animal dander.\n" +
        "- The antibodies made against allergens are of the **IgE** type.\n" +
        "- Allergy is due to the release of chemicals such as **histamine** and **serotonin** from the **mast cells**. Symptoms: sneezing, watery eyes, running nose and difficulty in breathing.\n" +
        "- To find the cause, the patient is exposed to or injected with very small doses of possible allergens and the reactions are studied. **Anti-histamine**, **adrenalin** and **steroids** quickly reduce the symptoms.\n" +
        "- Modern-day life style has lowered immunity and raised sensitivity to allergens: more and more children in India's metro cities suffer from allergies and asthma.\n" +
        "- **Auto-immunity**: sometimes, for genetic and other unknown reasons, the body attacks **self-cells**. This damages the body; **rheumatoid arthritis** is an auto-immune disease.",
      table: {
        columns: ["Point", "Allergy"],
        rows: [
          { cells: ["What it is", "Exaggerated immune response to an environmental antigen"] },
          { cells: ["Common allergens", "Mites in dust, pollen, animal dander"] },
          { cells: ["Antibody type", "IgE"] },
          {
            cells: ["Chemicals released", "Histamine and serotonin, from mast cells"],
            pyqExampleId: "4f7defde-8f3d-46e2-80dc-53f54795f22c",
            noteAmber: "Board 2024 asked these two chemicals for 2 marks.",
          },
          { cells: ["Drugs that relieve it", "Anti-histamine, adrenalin, steroids"] },
        ],
      },
      selfCheckExample: {
        prompt: "A boy starts sneezing with watery eyes every time he dusts old books, and the symptoms stop when he leaves the room. Name the likely allergen and the class of antibody his body makes against it.",
        steps: [
          "Sneezing and watery eyes that come and go with dust are an allergic reaction.",
          "Mites in dust are a common allergen, and the antibodies produced against allergens are of the IgE type.",
        ],
        answer: "Dust mites are the allergen, and his body makes IgE antibodies against them",
      },
      practiceSet: [
        { prompt: "Name three common allergens.", answer: "Mites in dust, pollen and animal dander" },
        { prompt: "Name two kinds of drugs that quickly reduce the symptoms of allergy.", answer: "Any two of anti-histamine, adrenalin and steroids" },
        { prompt: "What is an auto-immune disease? Give one example.", answer: "A disease in which the body attacks its own cells; rheumatoid arthritis" },
      ],
      pyqExampleId: "4f7defde-8f3d-46e2-80dc-53f54795f22c",
      traps: [
        {
          title: "Mast cells release, they are not the antibody",
          body: "Allergy antibodies are IgE. The chemicals histamine and serotonin come from mast cells. Do not write 'IgE releases histamine'.",
        },
        {
          title: "Allergy is not auto-immunity",
          body: "In allergy the body overreacts to an outside antigen. In auto-immunity it attacks its own cells, as in rheumatoid arthritis.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhh-organs",
      name: "Lymphoid organs and MALT",
      intuition:
        "Lymphocytes are born and trained in two places, the bone marrow and the thymus. They then go out to the spleen, lymph nodes and gut linings, where they wait to meet the antigens that get in.",
      definition:
        "- The immune system is made of **lymphoid organs, tissues, cells** and soluble molecules such as **antibodies**. Lymphoid organs are where lymphocytes **originate, mature and proliferate**.\n" +
        "- **Primary lymphoid organs**: the **bone marrow** and the **thymus**, where immature lymphocytes become **antigen-sensitive** lymphocytes.\n" +
        "- The **bone marrow** is the main lymphoid organ: **all blood cells, lymphocytes included, are made there**. The **thymus** is a lobed organ near the heart, beneath the breastbone; it is large at birth and becomes very small by puberty. Both give the micro-environment for the development and maturation of **T-lymphocytes**.\n" +
        "- **Secondary lymphoid organs**: the **spleen, lymph nodes, tonsils, Peyer's patches** of the small intestine and the **appendix**. Mature lymphocytes move here, and these organs give the **sites where lymphocytes interact with the antigen**, then multiply into effector cells.\n" +
        "- The **spleen** is a large bean-shaped organ with mainly lymphocytes and phagocytes. It **filters the blood** by trapping blood-borne microbes, and holds a large **reservoir of erythrocytes**.\n" +
        "- **Lymph nodes** are small solid structures along the lymphatic system. They trap microbes and other **antigens** that get into the lymph and tissue fluid; the trapped antigens **activate the lymphocytes** there and cause the immune response.\n" +
        "- **MALT (mucosa-associated lymphoid tissue)** lies within the lining of the respiratory, digestive and urogenital tracts and makes up **about 50 per cent** of the lymphoid tissue of the body.",
      table: {
        columns: ["Organ or tissue", "Primary or secondary", "Its job"],
        rows: [
          { cells: ["Bone marrow", "Primary", "Makes all blood cells, lymphocytes included"] },
          { cells: ["Thymus", "Primary", "Maturation of T-lymphocytes; shrinks by puberty"] },
          {
            cells: ["Spleen", "Secondary", "Lymphocytes meet antigens; filters blood; stores erythrocytes"],
            pyqExampleId: "c11b4f3e-fe48-4301-8d24-ce444fc7d53c",
            noteAmber: "Board 2026 (Exam 2) asked which organ gives the site where lymphocytes meet antigens.",
          },
          { cells: ["Lymph nodes", "Secondary", "Trap antigens from lymph; trapped antigens activate lymphocytes"] },
          { cells: ["Tonsils, Peyer's patches, appendix", "Secondary", "Sites where lymphocytes meet antigens"] },
          { cells: ["MALT", "Lymphoid tissue in mucous linings", "About half of the body's lymphoid tissue"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a newborn baby one lymphoid organ near the heart is quite large, but by the age of fourteen it has become very small. Name the organ, say whether it is primary or secondary, and name the cells that mature in it.",
        steps: [
          "The lobed organ beneath the breastbone that is large at birth and shrinks by puberty is the thymus.",
          "It is a primary lymphoid organ, and it gives the micro-environment for the maturation of T-lymphocytes.",
        ],
        answer: "The thymus, a primary lymphoid organ where T-lymphocytes mature",
      },
      practiceSet: [
        { prompt: "Which two organs are the primary lymphoid organs?", answer: "The bone marrow and the thymus" },
        { prompt: "Besides lymphocytes and phagocytes, what large store does the spleen hold?", answer: "A large reservoir of erythrocytes (red blood cells)" },
        { prompt: "In which part of the gut are Peyer's patches found?", answer: "The small intestine" },
        { prompt: "Which lymphoid organ makes all the blood cells?", answer: "The bone marrow" },
      ],
      pyqExampleId: "c11b4f3e-fe48-4301-8d24-ce444fc7d53c",
      traps: [
        {
          title: "Thymus and bone marrow are primary",
          body: "A hurried student picks the thymus for 'where lymphocytes meet antigens'. That happens in the secondary organs: spleen, lymph nodes, tonsils, Peyer's patches, appendix.",
        },
        {
          title: "Antigens are trapped, antibodies are made",
          body: "Lymph nodes trap antigens, and those antigens activate the lymphocytes. Antibodies come later, from activated B cells.",
        },
        {
          title: "MALT covers three tracts",
          body: "MALT is the lymphoid tissue in the linings of the respiratory, digestive and urogenital tracts together. Peyer's patches lie in the small intestine alone, so they are the wrong pick when all three tracts are named.",
        },
        {
          title: "The liver is not a lymphoid organ",
          body: "Do not list the liver among lymphoid organs. The spleen is the bean-shaped organ that filters blood.",
        },
      ],
    },
  ],
};
