import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity and the Lymphoid Organs",
  title: "Immunity and the Lymphoid Organs",
  oneLineDefinition:
    "The four barriers of innate immunity, how B and T cells give acquired immunity, what an antibody is made of, and where lymphocytes are made and meet their antigens.",
  whyItMatters:
    "This page has 9 of the chapter's 21 questions. Two are on the barriers of innate immunity, two on antibodies and the cells that make them, and five, all from 2023, are set on a figure of the lymphatic system: primary lymphoid organs, the thymus, MALT and what each organ does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbhh-innate",
      name: "Innate immunity: the four barriers",
      intuition:
        "Innate immunity is the defence you are born with, the same against every germ. It works by four kinds of barrier: things that block the way in, fluids that kill or wash germs away, cells that eat them, and a chemical warning that infected cells send to their neighbours.",
      definition:
        "- **Physical barriers**: the skin, and the **mucus coating** of the respiratory, digestive and urogenital tracts, which traps microbes.\n" +
        "- **Physiological barriers**: acid in the stomach, saliva in the mouth, **tears** from the eyes: they prevent microbial growth.\n" +
        "- **Cellular barriers**: white blood cells such as polymorpho-nuclear leukocytes (PMNL, neutrophils) and monocytes, natural killer lymphocytes, and macrophages in tissues, which engulf and destroy microbes (**phagocytosis**).\n" +
        "- **Cytokine barriers**: virus-infected cells secrete **interferons**, proteins that protect uninfected cells from further viral infection.",
      table: {
        columns: ["Barrier", "Example"],
        rows: [
          { cells: ["Physical", "Skin; mucus coating of the tracts"] },
          { cells: ["Physiological", "Stomach acid, saliva, tears"] },
          { cells: ["Cellular", "Neutrophils, monocytes, macrophages, NK cells"] },
          { cells: ["Cytokine", "Interferons"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which barrier is the hydrochloric acid of the stomach?",
        steps: ["It is a body fluid that stops microbes growing, not a wall or a cell."],
        answer: "A physiological barrier",
      },
      practiceSet: [
        { prompt: "Which barrier is the skin?", answer: "Physical" },
        { prompt: "Which cells engulf microbes in tissues?", answer: "Macrophages" },
        { prompt: "Which proteins do virus-infected cells secrete?", answer: "Interferons" },
      ],
      pyqExampleId: "27610785-f26c-48f3-aba3-6ba86a20c0a2",
      traps: [
        {
          title: "Mucus is physical, tears are physiological",
          body: "The mucus coating traps microbes mechanically, so it is a physical barrier; saliva, tears and stomach acid act chemically and are physiological.",
        },
        {
          title: "Innate is non-specific",
          body: "Innate immunity treats every microbe alike and has no memory. Specificity and memory belong to acquired immunity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhh-acquired",
      name: "Acquired immunity, antibodies and lymphoid organs",
      intuition:
        "Acquired immunity learns. The first meeting with a germ gives a slow, weak response; the body remembers it, so the second meeting gives a fast, strong one. Two kinds of lymphocyte do the work: B cells release antibodies into the blood, and T cells attack infected cells and help B cells. Lymphocytes are born and matured in the primary lymphoid organs and meet germs in the secondary ones.",
      definition:
        "- **Primary response** (first encounter) is of low intensity; the **secondary (anamnestic) response** is much stronger, thanks to memory.\n" +
        "- **B-lymphocytes** produce **antibodies** into the blood: **humoral immunity**. **T-lymphocytes** do not secrete antibodies; they help B cells and give **cell-mediated immunity** (the reason transplants are rejected).\n" +
        "- An **antibody** is made of four peptide chains: two small **light** chains and two longer **heavy** chains, written H₂L₂. Types: IgA, IgM, IgE, IgG.\n" +
        "- **Active immunity**: the body makes its own antibodies (infection or vaccine); slow to start, long-lasting. **Passive immunity**: ready-made antibodies are given (colostrum's IgA, antitoxins); quick but short.\n" +
        "- **Primary lymphoid organs**: **bone marrow** (all blood cells, including lymphocytes, are made here) and **thymus** (T cells mature here). The thymus is large at birth and shrinks with age.\n" +
        "- **Secondary lymphoid organs**: spleen, lymph nodes, tonsils, **Peyer's patches** of the small intestine, appendix, and **MALT** (mucosa associated lymphoid tissue, about half the body's lymphoid tissue, in the lining of the respiratory, digestive and urogenital tracts). The spleen also holds a large reservoir of erythrocytes.",
      table: {
        columns: ["Organ", "Type", "Role"],
        rows: [
          { cells: ["Bone marrow", "Primary", "Makes all blood cells, including lymphocytes"] },
          { cells: ["Thymus", "Primary", "T cells mature; shrinks with age"] },
          { cells: ["Spleen", "Secondary", "Filters blood; reservoir of erythrocytes"] },
          { cells: ["Lymph nodes", "Secondary", "Trap microbes in lymph"] },
          { cells: ["MALT", "Secondary", "Lining of the major tracts"] },
        ],
      },
      selfCheckExample: {
        prompt: "A newborn gets antibodies from its mother's first milk. Is this active or passive immunity, and which antibody is it?",
        steps: ["The baby did not make these antibodies itself."],
        answer: "Passive immunity; IgA in colostrum",
      },
      practiceSet: [
        { prompt: "Which lymphocytes cause graft rejection?", answer: "T-lymphocytes (cell-mediated immunity)" },
        { prompt: "Name the two primary lymphoid organs.", answer: "Bone marrow and thymus" },
        { prompt: "Where are Peyer's patches found?", answer: "In the lining of the small intestine" },
      ],
      pyqExampleId: "69ce4d93-3a36-4d14-ba75-e0cb8c6bafa1",
      traps: [
        {
          title: "Primary organs make, secondary organs meet",
          body: "Lymphocytes are produced and mature in the bone marrow and thymus. Lymph nodes, spleen, tonsils and MALT are where they meet antigens, so they are secondary.",
        },
        {
          title: "T cells do not make antibodies",
          body: "Antibodies come only from B cells. T cells help the B cells and carry out cell-mediated immunity.",
        },
        {
          title: "A vaccine gives active immunity",
          body: "A vaccine makes the body produce its own antibodies and memory cells; injected ready-made antibodies (as against snake venom) give passive immunity.",
        },
      ],
    },
  ],
};
