import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_HUMAN_CIRCULATORY_NOTE: SubtopicNote = {
  subtopicName: "Circulatory System in Human",
  title: "Human Circulatory System: Blood and Plasma",
  oneLineDefinition:
    "What the human circulatory system is made of, the properties of blood, and the make-up of plasma with its proteins, wastes, regulators and anticoagulant.",
  whyItMatters:
    "3 questions, all EASY: one from 2025 and two from 2026. They test the plasma table: how much of a blood sample is plasma, which item is not in plasma, and which plasma content goes with which class. Learn the classes of the table, not just the names.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-plasma",
      name: "Blood and the composition of plasma",
      intuition:
        "Spin a tube of blood and it splits in two: a straw-coloured liquid on top and packed cells below, a little over half and a little under half. The liquid is plasma, mostly water carrying everything the body ships around.",
      definition:
        "- The **human circulatory system** has two parts: the **blood vascular system** (blood, heart and vessels: transport, homeostasis, protection) and the **lymphatic system**.\n" +
        "- **Blood** (its study is **haematology**) is a red **fluid connective tissue** from the embryonic **mesoderm**: slightly alkaline (**pH 7.4**), salty, viscous and heavier than water. An adult has **4 to 6 litres**.\n" +
        "- On **centrifugation** it separates into **plasma (55%)** and the **formed elements** (blood cells, about 44%): RBCs, WBCs and platelets.\n\n" +
        "**Plasma**, a straw-coloured, slightly alkaline, viscous fluid, holds:\n" +
        "- **Water:** 90%.\n" +
        "- **Proteins:** 7 to 8% (albumin, globulin, **properdin**, prothrombin, fibrinogen).\n" +
        "- **Inorganic salts:** 1% (Na, K, Mg, Ca, Fe, Mn, Cl⁻, HCO₃⁻, PO₄³⁻).\n" +
        "- **Others:** 1 to 2%: food (glucose, amino acids, fatty acids, triglycerides), **wastes (urea, uric acid, creatinine)**, **regulators (hormones, enzymes, vitamins)**, **anticoagulant (heparin)**, cholesterol and antibodies, and dissolved O₂, CO₂ and N₂.",
      table: {
        columns: ["Class in plasma", "Examples", "Share"],
        rows: [
          { cells: ["Water", "Water", "90%"] },
          { cells: ["Proteins", "Albumin, globulin, properdin, prothrombin, fibrinogen", "7 to 8%"], pyqExampleId: "f5d46487-1a03-4c02-9001-d56dff42ca87" },
          { cells: ["Inorganic salts", "Na, K, Ca, Cl⁻, HCO₃⁻", "1%"] },
          { cells: ["Wastes", "Urea, uric acid, creatinine", "Part of 1 to 2%"] },
          { cells: ["Regulators", "Hormones, enzymes, vitamins", "Part of 1 to 2%"] },
          { cells: ["Anticoagulant", "Heparin", "Part of 1 to 2%"] },
          { cells: ["Whole plasma", "Share of blood", "55%"], pyqExampleId: "c59d1a5b-9ce9-4000-8226-819f3e1f674e" },
        ],
      },
      pyqExampleId: "44b8549c-e0c3-4e17-9c3d-f745bb6fdb1b",
      selfCheckExample: {
        prompt: "An 8 ml sample of blood with anticoagulant is spun in a centrifuge. About how much plasma will settle on top?",
        steps: [
          "Plasma is 55% of blood.",
          "55% of 8 ml = 0.55 × 8 = 4.4 ml.",
        ],
        answer: "About 4.4 ml",
      },
      practiceSet: [
        { prompt: "What is the pH of human blood?", answer: "7.4 (slightly alkaline)" },
        { prompt: "In which class of plasma contents does Balbharati place hormones and vitamins?", answer: "Regulators" },
        { prompt: "Name the three nitrogen wastes carried in plasma.", answer: "Urea, uric acid and creatinine" },
        { prompt: "From which germ layer does blood arise?", answer: "Mesoderm" },
      ],
      traps: [
        {
          title: "Heparin is the anticoagulant, prothrombin a clotting protein",
          body: "**Prothrombin** is a plasma **protein** used in clotting. The **anticoagulant** is **heparin**, and it is not a waste. Antibodies are listed with cholesterol, not with the regulators.",
        },
        {
          title: "Plasma has no cell parts",
          body: "**Stroma and nucleus** belong to cells, so any option putting them in plasma is wrong. Plasma is the fluid left once the cells are spun out.",
        },
      ],
    },
  ],
};
