import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_WBC_NOTE: SubtopicNote = {
  subtopicName: "White Blood Corpuscles",
  title: "White Blood Corpuscles: Five Types and Their Work",
  oneLineDefinition:
    "Leucocytes, their count and diapedesis, and the granulocytes and agranulocytes with their functions.",
  whyItMatters:
    "Every year on the board: identifying neutrophil, eosinophil and basophil from diagrams (2024), the term leucopenia (2025) and the largest WBC (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-wbc",
      name: "Types of leucocytes",
      intuition:
        "WBCs are the body's soldiers: nucleated, amoeboid, and able to squeeze out of capillaries to reach an infection.",
      definition:
        "WBCs (**leucocytes**) are colourless, nucleated, amoeboid cells larger than RBCs. They squeeze out through capillary walls by **diapedesis**. A normal adult has **5000 to 11000 per mm³**.\n" +
        "- **Leucopenia:** fewer than 4000 WBCs per mm³ (in HIV, AIDS, TB, after radiation).\n" +
        "- **Leucocytosis:** a **temporary** increase, due to infection, pregnancy, newborns.\n" +
        "- **Leukemia:** an **uncontrolled** increase, a blood cancer.\n\n" +
        "**Granulocytes** (about 72%, lobed nuclei, from myeloid stem cells, do not divide): **neutrophils**, **eosinophils**, **basophils**.\n" +
        "**Agranulocytes** (about 28%, no granules, from lymphoid stem cells): **lymphocytes** and **monocytes**.",
      table: {
        columns: ["Cell", "Share", "Nucleus", "Function"],
        rows: [
          { cells: ["Neutrophil", "About 70%", "Several lobes", "Phagocytosis of pathogens; dead neutrophils form pus"] },
          { cells: ["Eosinophil", "1 to 3%", "Bilobed", "Destroys antigen-antibody complexes; rises in allergy; antihistaminic"] },
          { cells: ["Basophil", "0.5 to 1%", "Twisted", "Non-phagocytic; secretes heparin, histamine, serotonin"] },
          { cells: ["Lymphocyte", "25 to 30%", "Large, spherical", "Smallest WBC; B cells make antibodies, T cells give cell-mediated immunity"], pyqExampleId: "e43afed2-230f-4505-ae78-a7a03db3e444" },
          { cells: ["Monocyte", "3 to 5%", "Kidney shaped", "Largest WBC; becomes a macrophage"], pyqExampleId: "71fb4b4a-23f1-4f9b-ae45-3cad3248493d" },
          { cells: ["All WBCs", "5000 to 11000 per mm³", "Present", "Diapedesis through capillary walls"], pyqExampleId: "5eaf8487-ae13-4b13-920f-43a2bcf71aec" },
        ],
      },
      pyqExampleId: "ac8e6df2-49cc-436a-9b35-c3c718a76d5e",
      selfCheckExample: {
        prompt: "A blood smear shows a cell with a bilobed nucleus and red-stained granules. Name it and give its function.",
        steps: ["Red-staining (acidic dye eosin) granules and a bilobed nucleus mark an eosinophil."],
        answer: "Eosinophil: destroys antigen-antibody complexes and rises in allergy.",
      },
      practiceSet: [
        { prompt: "Which WBC is the smallest?", answer: "Lymphocyte" },
        { prompt: "Where do B and T lymphocytes mature?", answer: "B in bone marrow, T in the thymus" },
        { prompt: "Which WBC secretes heparin?", answer: "Basophil" },
        { prompt: "Diapedesis is seen in which blood cells?", answer: "WBCs (leucocytes)", },
      ],
      traps: [
        {
          title: "Largest and smallest",
          body: "**Monocyte** is the largest WBC; **lymphocyte** is the smallest. Both are agranulocytes.",
        },
        {
          title: "Leucocytosis is temporary",
          body: "**Leucocytosis** is a temporary rise (infection). An **uncontrolled** rise is **leukemia**.",
        },
      ],
    },
  ],
};
