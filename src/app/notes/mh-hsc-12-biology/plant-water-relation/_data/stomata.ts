import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_STOMATA_NOTE: SubtopicNote = {
  subtopicName: "Structure of Stomatal Apparatus",
  title: "Stomatal Apparatus: Guard Cells and How Stomata Open and Close",
  oneLineDefinition:
    "The guard cells, stoma and accessory cells of the stomatal apparatus, and the starch-sugar interconversion and proton (K+) transport theories of stomatal movement.",
  whyItMatters:
    "Six questions, one from the 2024 board paper: the mechanism of opening and closing of stomata by starch-sugar interconversion and proton transport. The exercise asks the same mechanism, diurnal changes and the guard cells of Cyperus.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-guard-cells",
      name: "Structure of the stomatal apparatus",
      intuition:
        "A stoma is a mouth with two lips. Each lip, a guard cell, has a thick stiff inner wall and a thin stretchy outer wall, so when it swells it bends away and the mouth opens.",
      definition:
        "A typical **stomatal apparatus** has two **guard cells**, the **stoma** (pore) and **accessory (subsidiary) cells**.\n\n" +
        "- **Guard cells** are living, nucleated, modified epidermal cells with a few chloroplasts. They are **kidney-shaped** in dicots and **dumbbell-shaped** in grasses (monocots). In *Cyperus* both kinds are present.\n" +
        "- The **inner wall** (facing the pore) is **thick and inelastic**; the **outer (lateral) wall** is **thin and elastic**.\n" +
        "- **Stoma:** the elliptical pore between the guard cells, through which water vapour escapes.\n" +
        "- **Accessory (subsidiary) cells:** epidermal cells around the guard cells; reservoirs of **K⁺** ions.",
      table: {
        columns: ["Plant", "Guard cell shape"],
        rows: [
          { cells: ["Dicots", "Kidney-shaped"] },
          { cells: ["Grasses (monocots)", "Dumbbell-shaped"] },
          { cells: ["*Cyperus*", "Both kidney and dumbbell"] },
        ],
      },
      pyqExampleId: "cff61577-76ac-4986-9ffd-4053fbbdb313",
      selfCheckExample: {
        prompt: "Why does a turgid guard cell open the pore instead of just swelling evenly?",
        steps: ["Its thin outer wall stretches more than its thick inner wall.", "The cell bends outward and pulls the inner walls apart."],
        answer: "Unequal wall thickness makes the swollen guard cells bow apart.",
      },
      practiceSet: [
        { prompt: "Mention the shape of guard cells in *Cyperus*.", answer: "Both kidney-shaped and dumbbell-shaped" },
        { prompt: "Which cells are the reservoirs of K⁺ ions?", answer: "Accessory (subsidiary) cells" },
      ],
      traps: [
        {
          title: "Inner wall thick, outer wall thin",
          body: "The wall **facing the pore** is the **thick** one. If it were thin, swelling would close the pore.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpw-stomatal-movement",
      name: "Opening and closing of stomata",
      intuition:
        "By day the guard cells load up with sugar or potassium malate, water rushes in, they swell and the stoma opens. At night they lose it, go limp and the stoma closes.",
      definition:
        "Stomatal movement is controlled by the **turgor of guard cells**. By **day**, guard cells become turgid by **endosmosis**; the thin outer walls stretch and the thick inner walls are pulled apart, so the stoma **opens**. At **night**, exosmosis makes them flaccid and the stoma **closes almost completely**. Endosmosis and exosmosis follow **diurnal changes in the osmotic concentration** of the guard cells.\n\n" +
        "**Starch-sugar interconversion theory (Steward, 1964):** by day the enzyme **phosphorylase** converts **starch to sugar**, raising the osmotic concentration of the guard cells; water enters and the stoma opens. At night sugar is converted back to **starch**, and the stoma closes.\n\n" +
        "**Proton transport (K⁺ ion) theory (Levitt, 1974):** by day starch is converted to **malic acid**, which gives **malate** and **protons (H⁺)**. Protons go out to the subsidiary cells and **K⁺** ions come in (with **Cl⁻**). **Potassium malate** raises osmolarity, endosmosis follows and the stoma opens. At night **abscisic acid** stops K⁺ and Cl⁻ uptake; the guard cells become hypotonic and flaccid, and the stoma closes.",
      table: {
        columns: ["Theory", "Day (stoma opens)", "Night (stoma closes)"],
        rows: [
          { cells: ["Starch-sugar (Steward)", "Starch to sugar by phosphorylase", "Sugar to starch"], pyqExampleId: "c1bd0939-c464-487d-93de-5a108fa6f5d4" },
          { cells: ["Proton transport (Levitt)", "H⁺ out, K⁺ and Cl⁻ in, potassium malate", "Abscisic acid stops K⁺ uptake"], pyqExampleId: "6dc6f4b5-674d-4901-8fb3-d657a73563ab" },
          { cells: ["Diurnal change", "Osmotic concentration rises", "Osmotic concentration falls"], pyqExampleId: "bc16942c-1bc2-41b7-a2ca-dc53581034db" },
          { cells: ["Transpiration and stomatal mechanism", "Endosmosis, turgid guard cells", "Exosmosis, flaccid guard cells"], pyqExampleId: "7bb945c7-de9e-4220-941b-e8cf8dd6b836" },
        ],
      },
      pyqExampleId: "aa398a5c-2d99-4430-b4e7-996d2489b87b",
      selfCheckExample: {
        prompt: "A leaf is sprayed with abscisic acid in daylight. What happens to its stomata, and why?",
        steps: ["Abscisic acid stops the uptake of K⁺ and Cl⁻ by guard cells.", "Their osmotic concentration falls and they lose turgor."],
        answer: "The stomata close.",
      },
      practiceSet: [
        { prompt: "In guard cells, when sugar is converted into starch, the stomatal pore ...", answer: "Closes almost completely" },
        { prompt: "Which enzyme converts starch to sugar in guard cells?", answer: "Phosphorylase" },
        { prompt: "Which hormone closes stomata at night by stopping K⁺ uptake?", answer: "Abscisic acid" },
      ],
      traps: [
        {
          title: "Sugar opens, starch closes",
          body: "More **sugar** (or K⁺ malate) in guard cells means water enters and the stoma **opens**. Conversion back to **starch** closes it.",
        },
      ],
    },
  ],
};
