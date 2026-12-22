import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_STOMATA_NOTE: SubtopicNote = {
  subtopicName: "Structure of Stomatal Apparatus",
  title: "Stomatal Apparatus: Guard Cell Shapes, Leaf Types and the Opening of Stomata",
  oneLineDefinition:
    "The guard cells, stoma and subsidiary cells, kidney and dumbbell guard cells, epistomatic, hypostomatic and amphistomatic leaves, and the starch-sugar and proton transport theories of stomatal movement.",
  whyItMatters:
    "6 questions, all from the 2026 shifts and five of them MODERATE, the hardest page of the chapter. The shifts ask guard cell shapes in monocots and Cyperus, labels on a diagram of the stomatal apparatus, the three leaf types by where stomata lie, set twice, the conditions that open stomata, and the step that releases protons in guard cells.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-stomatal-structure",
      name: "Guard cells, subsidiary cells and where stomata lie",
      intuition:
        "A stoma is a pore guarded by two cells that can swell and bend apart. Around them sit helper cells that store the potassium the guard cells need. Plants place these pores on the upper, lower or both leaf surfaces depending on where they live.",
      definition:
        "- A **stomatal apparatus** has **two guard cells**, the **stoma** (an elliptical pore) and the **accessory (subsidiary) cells**.\n" +
        "- **Guard cells** are living, nucleated, modified epidermal parenchyma cells with **a few chloroplasts** (poor photosynthesis). Their wall is unevenly thick: the **inner wall facing the pore is thick and inelastic**, the **outer (lateral) wall thin and elastic**.\n" +
        "- Guard cells are **kidney-shaped in dicots** and **dumbbell-shaped in grasses (monocots)**. In ***Cyperus*** **both** kidney- and dumbbell-shaped guard cells are present.\n" +
        "- **Subsidiary cells** are specialised epidermal cells around the guard cells, variable in number, and are the **reservoirs of K⁺ ions**.\n" +
        "- By where stomata lie: **epistomatic** leaves have them on the **upper** epidermis (hydrophytes, for example lotus); **hypostomatic** on the **lower** epidermis (xerophytes, for example *Nerium*); **amphistomatic** on **both** surfaces (mesophytes, for example grass).",
      table: {
        columns: ["Leaf type", "Stomata on", "Plant group and example"],
        rows: [
          { cells: ["Epistomatic", "Upper epidermis", "Hydrophytes, lotus"] },
          { cells: ["Hypostomatic", "Lower epidermis", "Xerophytes, *Nerium*"] },
          { cells: ["Amphistomatic", "Both surfaces", "Mesophytes, grass"], pyqExampleId: "e74c348b-aa49-4de5-9448-854bd1f0764b" },
        ],
        caption: "Guard cells: kidney-shaped in dicots, dumbbell-shaped in grasses, both kinds in Cyperus.",
      },
      pyqExampleId: "4c81b95a-01a7-446e-9657-d1fff2e84dac",
      selfCheckExample: {
        prompt: "In a labelled drawing, the cell with a thick inner wall, a nucleus and chloroplasts lies beside the pore, and other epidermal cells lie around it. Name both, and say which one stores K⁺.",
        steps: [
          "The cell with the thick inner wall and chloroplasts bordering the pore is a guard cell.",
          "The specialised epidermal cells around the guard cells are the subsidiary (accessory) cells, the K⁺ reservoirs.",
        ],
        answer: "Guard cell and subsidiary cell; the subsidiary cell stores K⁺.",
      },
      practiceSet: [
        { prompt: "Which wall of a guard cell is thick and inelastic?", answer: "The inner wall, facing the stoma" },
        { prompt: "What shape are guard cells in dicots?", answer: "Kidney-shaped" },
        { prompt: "A leaf with stomata on both surfaces is called ...", answer: "Amphistomatic" },
        { prompt: "Guard cells are modified forms of which tissue?", answer: "Epidermal parenchyma" },
      ],
      traps: [
        {
          title: "Epi is upper, hypo is lower",
          body: "Pairs like 'epistomatic: on lower epidermis' and 'hypostomatic: on upper epidermis' are reversed. **Epi** means upon (upper surface); **hypo** means below (lower surface).",
        },
        {
          title: "Cyperus has both shapes",
          body: "Monocot grasses have dumbbell guard cells, so a student marks 'kidney-shaped in Cyperus' as false. *Cyperus* has **both** kidney and dumbbell guard cells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-stomatal-movement",
      name: "How stomata open and close",
      intuition:
        "Guard cells open the pore by soaking up water. They make themselves thirsty first, either by turning starch into sugar or by trading protons for potassium. At night they reverse the trade, lose water and the pore shuts.",
      definition:
        "- Opening and closing depend on the **turgor of guard cells**. By day, **endosmosis** makes them turgid; the thin lateral walls stretch and, because of the kidney or dumbbell shape, the thick inner walls are pulled apart, so the stoma **opens**. At night, **exosmosis** makes them flaccid and the stoma **closes almost completely**.\n" +
        "- **Starch-sugar interconversion theory (Steward, 1964):** by day the enzyme **phosphorylase** turns **starch into sugar**, raising the osmotic potential of guard cells, so water enters and the stoma opens. The reverse at night closes it.\n" +
        "- **Proton transport theory (Levitt, 1974):** by day **starch → malic acid**, which **dissociates into malate and protons (H⁺)**. Protons go out to the subsidiary cells and **K⁺** comes in, always with **Cl⁻**. **Potassium malate** raises osmolarity and **endosmosis** follows.\n" +
        "- At night **abscisic acid** stops the uptake of K⁺ and Cl⁻; the guard cells become hypotonic and flaccid.",
      table: {
        columns: ["When", "What happens in guard cells", "Theory"],
        rows: [
          { cells: ["Day", "Phosphorylase turns starch to sugar", "Starch-sugar (Steward)"] },
          { cells: ["Day", "Starch to malic acid, which gives malate and H⁺", "Proton transport (Levitt)"], pyqExampleId: "0fb7a33b-69a5-48ab-ad57-04bf8419e8d4" },
          { cells: ["Day", "H⁺ out, K⁺ and Cl⁻ in, potassium malate, endosmosis", "Proton transport (Levitt)"] },
          { cells: ["Night", "Sugar back to starch", "Starch-sugar (Steward)"] },
          { cells: ["Night", "Abscisic acid stops K⁺ and Cl⁻ uptake, exosmosis", "Proton transport (Levitt)"] },
        ],
      },
      pyqExampleId: "1ff4f5a0-6c96-4f71-bae1-ffc4b546ff88",
      selfCheckExample: {
        prompt: "At dusk the sugar in a pair of guard cells is turned back into starch. Trace what follows for their water and the pore between them.",
        steps: [
          "Starch is insoluble, so the osmotic concentration of the guard cells falls.",
          "Water leaves them by exosmosis and they become flaccid.",
          "The thick inner walls come together again.",
        ],
        answer: "The guard cells lose water and the stoma closes almost completely.",
      },
      practiceSet: [
        { prompt: "Which enzyme converts starch to sugar in guard cells by day?", answer: "Phosphorylase" },
        { prompt: "Who proposed the proton transport theory of stomatal movement?", answer: "Levitt (1974)" },
        { prompt: "Which ion always accompanies K⁺ into guard cells?", answer: "Cl⁻" },
        { prompt: "To which cells are protons sent out from guard cells?", answer: "The subsidiary cells" },
      ],
      traps: [
        {
          title: "Opening means starch to sugar and endosmosis",
          body: "Option sets mix 'sugar to starch' or 'exosmosis' with K⁺ uptake. Every opening condition points the same way: **starch to sugar**, **potassium malate**, **K⁺ and Cl⁻ in**, **endosmosis**.",
        },
        {
          title: "Protons come from malic acid by day",
          body: "Protons are not made when starch turns to sugar at night or when potassium malate forms. They come from **malic acid dissociating into malate** in daylight.",
        },
      ],
    },
  ],
};
