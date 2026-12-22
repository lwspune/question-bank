import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity",
  title: "Immunity",
  oneLineDefinition:
    "Immunity is the body's power to fight pathogens: innate immunity is a set of barriers present from birth, and acquired immunity uses lymphocytes and antibodies that recognise one pathogen and remember it.",
  whyItMatters:
    "3 questions, all short objective parts of Rajasthan Board papers: an MCQ in 2023 and two fill in the blanks in 2025. The board asked an example of a lymphoid organ (2023), how many peptide chains an antibody has (2025) and the name of immunity given by ready-made antibodies (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhh-antibody",
      name: "Innate and acquired immunity, the antibody",
      intuition:
        "Innate immunity is a wall that stops every intruder in the same way. Acquired immunity is a trained army: slow to answer a new enemy the first time, fast and strong when the same enemy comes back.",
      definition:
        "- **Innate immunity** is **non-specific** and **present at birth**. It works through four kinds of barriers:\n" +
        "- **Physical**: the **skin**, and the **mucus** lining the respiratory, gastro-intestinal and urogenital tracts, which traps microbes.\n" +
        "- **Physiological**: **acid in the stomach**, **saliva** in the mouth and **tears** from the eyes, which stop microbial growth.\n" +
        "- **Cellular**: **neutrophils (PMNL)**, **monocytes** and **natural killer** cells in the blood, and **macrophages** in the tissues, which **phagocytose** and destroy microbes.\n" +
        "- **Cytokine**: **interferons**, secreted by **virus-infected cells**, which protect the **non-infected cells** from further viral infection.\n" +
        "- **Acquired immunity** is **pathogen specific** and has **memory**. A first meeting gives a weak **primary response**; a later meeting with the same pathogen gives a much stronger **secondary (anamnestic) response**.\n" +
        "- **B-lymphocytes** make **antibodies** that go into the blood (the **humoral immune response**). **T-lymphocytes** make no antibodies but **help B cells** make them, and carry out the **cell-mediated immune response (CMI)**, which is behind **graft rejection**.\n" +
        "- Each **antibody** has **four peptide chains**: **two small light chains** and **two longer heavy chains**, written **H₂L₂**. Types include **IgA, IgM, IgE and IgG**.\n" +
        "- **Allergy** is an exaggerated response to **allergens** (mites in dust, pollens, animal dander). The antibodies are **IgE**; **mast cells** release **histamine and serotonin**. Anti-histamine, adrenalin and steroids relieve the symptoms.\n" +
        "- In **autoimmunity** the body attacks its own cells, as in **rheumatoid arthritis**.",
      table: {
        columns: ["Item", "Fact to write"],
        rows: [
          { cells: ["Antibody molecule", "Four peptide chains: two light and two heavy (H₂L₂)"] },
          { cells: ["Cells that make antibodies", "B-lymphocytes"] },
          { cells: ["Cells behind graft rejection", "T-lymphocytes, through the cell-mediated response"] },
          { cells: ["Antibody of allergy", "IgE; mast cells release histamine and serotonin"] },
          { cells: ["Interferons", "Secreted by virus-infected cells; protect the uninfected cells"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "When Anjali first catches chickenpox, her antibody level rises slowly and she is ill for days. Years later the same virus enters her body and she does not fall ill. Name the two responses and the property of immunity behind the difference.",
        steps: [
          "The first meeting with the virus gives the primary response, which is of low intensity.",
          "The second meeting gives the secondary, or anamnestic, response, which is highly intensified.",
          "The difference comes from memory: the body remembers the first encounter.",
        ],
        answer: "Primary response, then secondary (anamnestic) response; memory of acquired immunity",
      },
      practiceSet: [
        { prompt: "Which cells secrete interferons, and what do interferons do?", answer: "Virus-infected cells; they protect the non-infected cells from further viral infection" },
        { prompt: "Is stomach acid a physical or a physiological barrier?", answer: "A physiological barrier" },
        { prompt: "Which type of antibody is produced in an allergy?", answer: "IgE" },
        { prompt: "Name one auto-immune disease.", answer: "Rheumatoid arthritis" },
      ],
      pyqExampleId: "b87fd7c1-7a89-421d-9028-1a73473c3672",
      traps: [
        {
          title: "Four chains, not two",
          body: "H₂L₂ means two heavy plus two light chains, four peptide chains in all. Writing 'two' counts only one kind.",
        },
        {
          title: "B cells make antibodies, T cells help",
          body: "Antibodies come from B-lymphocytes. T-lymphocytes do not secrete antibodies; they help B cells and carry out cell-mediated immunity.",
        },
        {
          title: "Skin and mucus are physical barriers",
          body: "Skin and mucus block microbes physically. Acid, saliva and tears are physiological barriers; macrophages are cellular.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhh-passive",
      name: "Active and passive immunity, vaccination",
      intuition:
        "Active immunity means the body builds its own antibodies, which takes time but leaves a memory. Passive immunity means the antibodies arrive ready-made, so protection is quick but does not last.",
      definition:
        "- **Active immunity**: the body meets antigens (living or dead microbes or other proteins) and **makes its own antibodies**. It is **slow** to give its full response. A natural infection or a deliberate immunisation brings it about.\n" +
        "- **Passive immunity**: **ready-made antibodies** are given directly to protect the body.\n" +
        "- Natural passive immunity: **colostrum**, the yellowish milk of the first days of lactation, has plenty of **IgA** for the newborn; the **foetus** receives antibodies from the mother **through the placenta**.\n" +
        "- **Vaccination** rests on **memory**. A vaccine (antigenic proteins, or an **inactivated or weakened** pathogen) makes the body produce antibodies and **memory B and T cells**, which recognise the pathogen quickly at a later exposure.\n" +
        "- **Passive immunisation**: when a quick response is needed, as in **tetanus**, **preformed antibodies (antitoxin)** are injected; the injection for a **snakebite** also carries preformed antibodies against the venom.\n" +
        "- **Recombinant DNA technology** makes antigenic polypeptides in bacteria or yeast on a large scale, for example the **hepatitis B vaccine produced from yeast**.",
      table: {
        columns: ["Example", "Kind of immunity"],
        rows: [
          { cells: ["Getting over measles", "Active (natural infection)"] },
          { cells: ["A polio vaccine", "Active (immunisation)"] },
          { cells: ["IgA in colostrum", "Passive (natural)"] },
          { cells: ["Antibodies across the placenta", "Passive (natural)"] },
          { cells: ["Anti-venom after a snakebite", "Passive (injected)"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A villager bitten by a cobra is given an injection within the hour, and a week later his daughter gets her hepatitis B vaccine. Which one gives passive immunity, and why does the other give longer protection?",
        steps: [
          "The anti-venom carries preformed antibodies against the venom, so it gives passive immunity: quick, but with no memory.",
          "The vaccine makes the daughter's body produce its own antibodies and memory B and T cells, so it gives active immunity that lasts.",
        ],
        answer: "The anti-venom is passive; the vaccine gives longer protection because it leaves memory B and T cells",
      },
      practiceSet: [
        { prompt: "Why does active immunity take time to work fully?", answer: "The body has to make its own antibodies, which is slow" },
        { prompt: "Which antibody is plentiful in colostrum?", answer: "IgA" },
        { prompt: "What do the memory B and T cells made after a vaccine do?", answer: "They recognise the pathogen quickly at a later exposure and bring a massive antibody response" },
        { prompt: "Name a vaccine produced in yeast by recombinant DNA technology.", answer: "The hepatitis B vaccine" },
      ],
      pyqExampleId: "d3ae83b2-f59b-4b63-95ef-4e130252262c",
      traps: [
        {
          title: "Natural does not mean active",
          body: "Antibodies from colostrum or across the placenta reach the baby naturally, but the baby did not make them, so the immunity is passive.",
        },
        {
          title: "Antitoxin is not a vaccine",
          body: "An antitoxin injects ready-made antibodies (passive). A vaccine makes the body form its own antibodies and memory cells (active).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhh-lymphoid",
      name: "Primary and secondary lymphoid organs",
      intuition:
        "Lymphocytes are made and trained in two primary organs. They then move to the secondary organs, where they meet antigens and multiply into fighting cells.",
      definition:
        "- **Lymphoid organs** are where lymphocytes arise, mature and multiply. The immune system is made of lymphoid organs, tissues, cells and soluble molecules such as antibodies.\n" +
        "- The two **primary lymphoid organs** are the **bone marrow** and the **thymus**. In them, young lymphocytes turn into lymphocytes that can sense antigens.\n" +
        "- The **bone marrow** is the main lymphoid organ: **all blood cells**, lymphocytes included, are produced there.\n" +
        "- The **thymus** is a **lobed organ** near the **heart**, beneath the **breastbone**. It is large at birth and keeps shrinking, so it is very small by **puberty**. Bone marrow and thymus give the setting in which **T-lymphocytes** develop and mature.\n" +
        "- The **secondary lymphoid organs** are the **spleen**, the **lymph nodes**, the **tonsils**, the **appendix** and the **Peyer's patches** in the lining of the small intestine. In these, lymphocytes **meet the antigen** and multiply into effector cells.\n" +
        "- The **spleen** is a large **bean-shaped** organ with lymphocytes and phagocytes; it **filters the blood**, trapping microbes, and stores a large reserve of **erythrocytes**.\n" +
        "- **Lymph nodes** lie along the lymphatic system and trap microbes and antigens in the lymph and tissue fluid.\n" +
        "- **MALT** (mucosa associated lymphoid tissue) lines the respiratory, digestive and urogenital tracts and is about **50 per cent** of the body's lymphoid tissue.",
      table: {
        columns: ["Organ", "Primary or secondary", "What marks it"],
        rows: [
          { cells: ["Bone marrow", "Primary", "Makes all blood cells, lymphocytes included"] },
          { cells: ["Thymus", "Primary", "Lobed, near the heart, beneath the breastbone; T cells mature here"] },
          { cells: ["Spleen", "Secondary", "Bean-shaped; filters blood; stores erythrocytes"] },
          { cells: ["Tonsils and Peyer's patches", "Secondary", "Lymphoid tissue of the throat and the small intestine"] },
          { cells: ["MALT", "Secondary (tissue)", "Lines the body's tracts; about half of all lymphoid tissue"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sort these into primary and secondary lymphoid organs: appendix, bone marrow, lymph nodes, thymus, tonsils.",
        steps: [
          "Primary organs are where lymphocytes form and mature: bone marrow and thymus.",
          "The rest are where lymphocytes meet antigens: appendix, lymph nodes and tonsils.",
        ],
        answer: "Primary: bone marrow, thymus. Secondary: appendix, lymph nodes, tonsils",
      },
      practiceSet: [
        { prompt: "Where in the body is the thymus found?", answer: "Near the heart, beneath the breastbone" },
        { prompt: "What happens to the size of the thymus with age?", answer: "It keeps shrinking and is very small by puberty" },
        { prompt: "Name two jobs of the spleen.", answer: "It filters the blood by trapping microbes, and stores a large reserve of erythrocytes" },
        { prompt: "About what share of the body's lymphoid tissue is MALT?", answer: "About 50 per cent" },
      ],
      pyqExampleId: "925ddaf0-cca3-428d-932f-1d7936fa3107",
      traps: [
        {
          title: "Liver and pancreas are not lymphoid",
          body: "In an MCQ the liver, pancreas and stomach are digestive organs. The lymphoid ones are bone marrow, thymus, spleen, lymph nodes, tonsils, Peyer's patches and the appendix.",
        },
        {
          title: "The spleen is secondary",
          body: "Only bone marrow and thymus are primary lymphoid organs. The spleen, though large, is secondary.",
        },
      ],
    },
  ],
};
