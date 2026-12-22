import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity",
  title: "Immunity",
  oneLineDefinition:
    "Immunity is the body's power to fight pathogens: innate immunity is the same against every invader and present from birth, while acquired immunity is built by B and T lymphocytes against one pathogen and remembers it.",
  whyItMatters:
    "9 questions on this page, the most in the chapter: four from 2024 and five from 2026. Bihar Board asks the four barriers of innate immunity (interferons, PMNL, the cellular barriers), humoral and cell-mediated immunity, graft rejection, colostrum and IgA, the primary lymphoid organs, and a 5-mark short note on allergy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhh-barriers",
      name: "Innate immunity and its four barriers",
      intuition:
        "Innate immunity is a guard posted at every gate from the day you are born. It does not ask who the invader is; it simply blocks, washes away, eats or warns.",
      definition:
        "- **Innate immunity** is **non-specific**: it acts against any foreign agent and is **present at birth**. It works through **four types of barriers**.\n" +
        "- **Physical barriers**: the **skin**, the main barrier, and the **mucus** coating the lining of the respiratory, gastrointestinal and urogenital tracts, which traps microbes.\n" +
        "- **Physiological barriers**: **acid in the stomach**, **saliva** in the mouth and **tears** from the eyes, which stop microbes from growing.\n" +
        "- **Cellular barriers**: white blood cells that **phagocytose** (swallow) and destroy microbes: **polymorpho-nuclear leukocytes (PMNL, the neutrophils)**, **monocytes** and **natural killer** cells (a type of lymphocyte) in the blood, and **macrophages** in the tissues.\n" +
        "- **Cytokine barriers**: cells infected by a virus secrete proteins called **interferons**, which protect the cells not yet infected from the virus.",
      table: {
        columns: ["Barrier", "Examples", "How it protects"],
        rows: [
          { cells: ["Physical", "Skin; mucus of the respiratory, digestive and urogenital linings", "Blocks entry and traps microbes"] },
          { cells: ["Physiological", "Stomach acid, saliva, tears", "Prevents microbes from growing"] },
          {
            cells: ["Cellular", "Neutrophils (PMNL), monocytes, natural killer cells, macrophages", "Phagocytose and destroy microbes"],
            pyqExampleId: "dcb5bc0e-0b4a-48c6-8f0f-fb6120b70d8c",
            noteAmber: "Board 2026 asked what the cellular barriers are; Board 2024 asked which cell is called PMNL.",
          },
          { cells: ["Cytokine", "Interferons from virus-infected cells", "Shield cells that are not yet infected"] },
        ],
      },
      selfCheckExample: {
        prompt: "Dust carrying bacteria is breathed in, and a few bacteria pass the nose and reach the tissues. Name the barrier that acts first and the cells that act next.",
        steps: [
          "The mucus lining the respiratory tract traps most microbes: a physical barrier.",
          "Those that reach the tissues meet macrophages and neutrophils, which swallow and destroy them: the cellular barrier.",
        ],
        answer: "First the physical barrier (mucus of the respiratory tract), then the cellular barrier (macrophages and neutrophils)",
      },
      practiceSet: [
        { prompt: "To which type of barrier do tears and saliva belong?", answer: "Physiological barriers" },
        { prompt: "Which is the main physical barrier of the body?", answer: "The skin" },
        { prompt: "Is innate immunity specific to one pathogen?", answer: "No; it is non-specific and present at birth" },
      ],
      pyqExampleId: "dcb5bc0e-0b4a-48c6-8f0f-fb6120b70d8c",
      traps: [
        {
          title: "Interferon is a cytokine barrier",
          body: "Interferons are proteins, not cells, so they are not the cellular barrier. Stomach acid is physiological and skin is physical; the 2026 MCQ offered all three to catch a guess.",
        },
        {
          title: "PMNL means neutrophils",
          body: "The many-lobed nucleus gives neutrophils the name polymorpho-nuclear leukocytes. Lymphocytes and monocytes are not PMNL.",
        },
        {
          title: "Name all four for full marks",
          body: "A question on the barriers of innate immunity expects four headings, each with an example. Three barriers, however well written, leave a part unanswered.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-lymphocytes",
      name: "Acquired immunity: B cells, T cells and graft rejection",
      intuition:
        "Acquired immunity learns. The first meeting with a pathogen gives a weak reply; the second gives a strong, fast one, because the body remembers. B cells fight with antibodies in the blood, T cells fight with cells.",
      definition:
        "- **Acquired immunity** is **pathogen specific** and has **memory**. Meeting a pathogen for the first time brings a low-intensity **primary response**; when the same pathogen returns, the body answers with a far stronger **secondary (anamnestic) response**.\n" +
        "- Both responses are carried out by two kinds of lymphocytes in the blood: **B-lymphocytes** and **T-lymphocytes**.\n" +
        "- **B-lymphocytes** release proteins called **antibodies** into the blood. As the antibodies are in the blood, this is the **humoral immune response** (antibody mediated).\n" +
        "- **T-cells do not secrete antibodies**; they help B cells to make them.\n" +
        "- An **antibody** has **four peptide chains**: two short **light chains** and two long **heavy chains**, so it is written **H₂L₂**. IgA, IgM, IgE and IgG are some kinds.\n" +
        "- **Cell-mediated immunity (CMI)** is carried out by **T-lymphocytes**. The body can tell **self from non-self**, and CMI is what **rejects a graft**.\n" +
        "- A graft from just any source (an animal, another primate or any person) is rejected sooner or later. So **tissue matching and blood group matching** come first, and the patient still takes **immunosuppressants all his or her life**.",
      table: {
        columns: ["Feature", "Humoral immunity", "Cell-mediated immunity"],
        rows: [
          {
            cells: ["Cells", "B-lymphocytes", "T-lymphocytes"],
            pyqExampleId: "495cf402-33bc-4af4-9fb2-3176e678dbf3",
            noteAmber: "Board 2024 asked what cell-mediated immunity is; Board 2026 asked which cells give the humoral response.",
          },
          { cells: ["Works through", "Antibodies in the blood", "The cells themselves"] },
          {
            cells: ["Known role", "Neutralises pathogens in body fluids", "Rejects grafts and transplants"],
            pyqExampleId: "d6296af1-f0a3-41b5-a33a-e14287bc5096",
            noteAmber: "Board 2026 asked what a patient takes to stop graft rejection.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A girl recovered from a viral infection and met the same virus again years later without falling ill. Which property of acquired immunity explains this, and what is the second response called?",
        steps: [
          "Acquired immunity has memory of the first meeting with a pathogen.",
          "The second meeting brings a fast, highly intensified response, the secondary or anamnestic response, which clears the virus before illness.",
        ],
        answer: "Memory; the secondary (anamnestic) response",
      },
      practiceSet: [
        { prompt: "How many peptide chains does an antibody molecule have, and how is it written?", answer: "Four (two light, two heavy); written H₂L₂" },
        { prompt: "Do T-cells secrete antibodies?", answer: "No; they help B cells to produce antibodies" },
        { prompt: "What two matchings are done before an organ transplant?", answer: "Tissue matching and blood group matching" },
        { prompt: "What is the weak response at the first meeting with a pathogen called?", answer: "The primary response" },
      ],
      pyqExampleId: "d6296af1-f0a3-41b5-a33a-e14287bc5096",
      traps: [
        {
          title: "Humoral means B cells",
          body: "The humoral response is the antibody response of B-lymphocytes. Killer lymphocytes and macrophages are offered to catch a student who links 'immune response' with any white cell.",
        },
        {
          title: "Suppress, not boost, after a transplant",
          body: "Graft rejection is the body's own cell-mediated response, so the patient needs immunosuppressants. A vaccine or ready-made antibodies would make immunity stronger, the wrong way.",
        },
        {
          title: "The antibody diagram",
          body: "A long answer on the antibody asks for a labelled diagram: a Y shape with two heavy chains, two light chains, and the antigen binding sites at the tips of the arms. Drawing it unlabelled throws away most of its marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-colostrum",
      name: "Active and passive immunity, vaccines, allergy and auto-immunity",
      intuition:
        "Active immunity is antibody you make yourself, slowly; passive immunity is antibody handed to you ready-made, fast but short. Allergy and auto-immunity are the immune system over-reacting or turning on its own cells.",
      definition:
        "- **Active immunity**: the body makes its own antibodies after meeting antigens (living or dead microbes or other proteins), by natural infection or by immunisation. It is **slow** to build its full response.\n" +
        "- **Passive immunity**: **ready-made antibodies** are given to the body. **Colostrum**, the yellowish milk a mother secretes in the first days of lactation, is rich in **IgA** and protects the infant. The foetus also gets some antibodies through the **placenta**.\n" +
        "- **Vaccination** rests on **memory**. A vaccine (antigenic proteins, or a weakened or killed pathogen) makes the body produce antibodies and **memory B and T cells**, which overwhelm the real pathogen later. **Hepatitis B vaccine** is made in **yeast** by recombinant DNA technology.\n" +
        "- **Passive immunisation** is used when help is needed at once: **antitoxin** for **tetanus**, and preformed antibodies against **snake venom** after a snakebite.\n" +
        "- **Allergy**: an exaggerated response of the immune system to certain antigens in the surroundings, called **allergens** (mites in dust, pollen, animal dander). The antibodies made are **IgE**. **Mast cells** release **histamine and serotonin**, giving sneezing, watery eyes, running nose and difficulty in breathing. **Anti-histamines, adrenalin and steroids** relieve the symptoms; the cause is found by exposing the patient to very small doses of possible allergens.\n" +
        "- **Auto-immunity**: for genetic and other unknown reasons the body attacks its own cells. **Rheumatoid arthritis** is an auto-immune disease.",
      table: {
        columns: ["Kind", "Antibodies come from", "Example"],
        rows: [
          { cells: ["Active, natural", "The person's own body, after an infection", "Microbes entering during a natural infection"] },
          { cells: ["Active, by vaccine", "The person's own body, after a vaccine", "Hepatitis B vaccine made in yeast"] },
          {
            cells: ["Passive, natural", "The mother", "IgA in colostrum; antibodies across the placenta"],
            pyqExampleId: "e5557604-1350-4053-89bb-aa37a8bc7727",
            noteAmber: "Board 2024 asked which antibody is abundant in colostrum.",
          },
          { cells: ["Passive, by injection", "A prepared serum", "Tetanus antitoxin, anti-venom for snakebite"] },
          {
            cells: ["Allergy", "IgE against an allergen", "Pollen or dust mites; mast cells release histamine"],
            pyqExampleId: "b27b550e-c741-45b3-918a-9790881153b1",
            noteAmber: "Board 2024 asked a 5-mark short note on allergy.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer cut by a rusty tool is given an injection that protects him the same day. Is this active or passive immunity, and why is this kind chosen here?",
        steps: [
          "The injection is tetanus antitoxin: antibodies made outside his body, so the immunity is passive.",
          "Tetanus needs a quick response, and active immunity is too slow to build in time.",
        ],
        answer: "Passive immunity, because ready-made antibodies act at once while active immunity takes time",
      },
      practiceSet: [
        { prompt: "Which type of antibody is produced in an allergy?", answer: "IgE" },
        { prompt: "Name two chemicals released by mast cells in an allergic reaction.", answer: "Histamine and serotonin" },
        { prompt: "Give one auto-immune disease.", answer: "Rheumatoid arthritis" },
        { prompt: "Which vaccine is produced from yeast by recombinant DNA technology?", answer: "Hepatitis B vaccine" },
      ],
      pyqExampleId: "e5557604-1350-4053-89bb-aa37a8bc7727",
      traps: [
        {
          title: "Colostrum carries IgA",
          body: "The antibody NCERT names for colostrum is IgA. In the MCQ, IgG is the option a student picks by guessing the best-known antibody.",
        },
        {
          title: "A vaccine gives active immunity",
          body: "A vaccine makes the body build its own antibodies and memory cells, so it is active. Only ready-made antibodies, as in antitoxin, give passive immunity.",
        },
        {
          title: "A short note on allergy needs four things",
          body: "Write the meaning, two allergens, IgE with mast cells and histamine, and the drugs that relieve it. A note that only lists symptoms is too thin for 5 marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-lymphorgans",
      name: "Lymphoid organs and MALT",
      intuition:
        "Lymphocytes are born and trained in two primary organs, then posted to the secondary organs, where they meet antigens and fight.",
      definition:
        "- **Lymphoid organs** are where lymphocytes arise, mature and multiply.\n" +
        "- **Primary lymphoid organs**: **bone marrow** and **thymus**. Here immature lymphocytes become **antigen-sensitive** lymphocytes.\n" +
        "- **Bone marrow** is the main lymphoid organ: all blood cells, lymphocytes too, are made here.\n" +
        "- The **thymus** is a lobed organ near the heart, beneath the breastbone. It is large at birth and shrinks with age to a very small size by puberty. Bone marrow and thymus give the setting in which **T-lymphocytes** develop and mature.\n" +
        "- **Secondary lymphoid organs**: the **spleen**, the **lymph nodes**, the **tonsils**, the **appendix** and the **Peyer's patches** in the small intestine. Here lymphocytes meet antigens and multiply into effector cells.\n" +
        "- The **spleen**, a large bean-shaped organ of lymphocytes and phagocytes, filters the blood by trapping blood-borne microbes and holds a large store of red blood cells.\n" +
        "- **Lymph nodes**, small solid bodies along the lymphatic system, trap microbes and antigens in the lymph and tissue fluid.\n" +
        "- **MALT** (mucosa-associated lymphoid tissue) lines the respiratory, digestive and urogenital tracts and makes up about **50 per cent** of the body's lymphoid tissue.",
      table: {
        columns: ["Organ", "Primary or secondary", "Main job"],
        rows: [
          {
            cells: ["Bone marrow", "Primary", "Makes all blood cells, lymphocytes too"],
            pyqExampleId: "c611a76f-b4f4-466e-87e3-e7a5b0b67aac",
            noteAmber: "Board 2026 asked which pair are the primary lymphoid organs.",
          },
          { cells: ["Thymus", "Primary", "T-lymphocytes mature here; shrinks by puberty"] },
          { cells: ["Spleen", "Secondary", "Filters blood; stores red blood cells"] },
          { cells: ["Lymph nodes", "Secondary", "Trap antigens in lymph and tissue fluid"] },
          { cells: ["Tonsils, Peyer's patches, appendix", "Secondary", "Places where lymphocytes meet antigens"] },
        ],
      },
      selfCheckExample: {
        prompt: "A list reads: spleen, thymus, tonsils, bone marrow, appendix. Sort them into primary and secondary lymphoid organs.",
        steps: [
          "Primary organs are where lymphocytes form and mature: bone marrow and thymus.",
          "The rest, where lymphocytes meet antigens, are secondary: spleen, tonsils and appendix.",
        ],
        answer: "Primary: thymus, bone marrow. Secondary: spleen, tonsils, appendix",
      },
      practiceSet: [
        { prompt: "Which lymphoid organ is large at birth and very small by puberty?", answer: "The thymus" },
        { prompt: "What share of the body's lymphoid tissue is MALT?", answer: "About 50 per cent" },
        { prompt: "Which organ acts as a filter of the blood and stores red blood cells?", answer: "The spleen" },
      ],
      pyqExampleId: "c611a76f-b4f4-466e-87e3-e7a5b0b67aac",
      traps: [
        {
          title: "Lymph nodes are secondary",
          body: "Only bone marrow and thymus are primary. An option that pairs either with lymph nodes or tonsils is wrong, however familiar it looks.",
        },
        {
          title: "The thymus shrinks with age",
          body: "The thymus is largest at birth and reduces to a small size by puberty. Writing that it grows with age is a common slip.",
        },
      ],
    },
  ],
};
