import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CC_SOAPS_NOTE: SubtopicNote = {
  subtopicName: "Soaps and Detergents",
  title: "Soaps, Micelles and Detergents",
  oneLineDefinition:
    "A soap molecule has an ionic head that likes water and a long hydrocarbon tail that likes oil, so in water the molecules form micelles that hold oily dirt inside and are rinsed away; detergents clean the same way and also work in hard water.",
  whyItMatters:
    "3 questions, all written: draw the micelle structure of soap (2023), give the reason a dirty cloth becomes clean with soap and water (2024), and analyse the cleaning action of soap and detergent with the structure of micelles (2025). Every one of them rests on the two ends of the soap molecule.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtscc-micelle",
      name: "The soap molecule and the micelle",
      intuition:
        "Think of a soap molecule as a matchstick: the head loves water, the long stick loves oil. Many matchsticks push their sticks into a drop of grease and leave their heads in the water, wrapping the drop like a ball.",
      definition:
        "- **Soaps** are **sodium or potassium salts of long-chain carboxylic acids**.\n" +
        "- Each molecule has two ends: an **ionic end** that is **hydrophilic** (it interacts with water) and a long **hydrocarbon tail** that is **hydrophobic** (it interacts with oil and grease).\n" +
        "- In water the tails cannot stay in the water, so many molecules gather into a **cluster**: tails in the **interior**, ionic ends on the **surface** facing the water. This cluster is a **micelle**.\n" +
        "- **Diagram answer:** draw a circle of soap molecules with the tails pointing in and the heads out, oily dirt at the centre and water all round. Label the ionic end, the hydrocarbon tail, the oily dirt and water.\n" +
        "- A soap solution looks **cloudy** because micelles are big enough to scatter light.",
      table: {
        columns: ["Part of the soap molecule", "Nature", "Faces in a micelle"],
        rows: [
          { cells: ["Ionic end (head)", "Hydrophilic, water loving", "Outwards, into the water"] },
          { cells: ["Hydrocarbon chain (tail)", "Hydrophobic, oil loving", "Inwards, into the oily dirt"] },
        ],
      },
      practiceSet: [
        { prompt: "What are soaps, chemically?", answer: "Sodium or potassium salts of long-chain carboxylic acids" },
        { prompt: "Which end of a soap molecule is hydrophobic?", answer: "The long hydrocarbon tail" },
        { prompt: "Why does a soap solution look cloudy?", answer: "The micelles are large enough to scatter light" },
      ],
      pyqExampleId: "2d3de569-5d4f-48d4-973a-896bc906df8c",
      traps: [
        {
          title: "Heads pointing inwards",
          body: "In water the IONIC heads face OUT into the water and the hydrocarbon tails point IN to the dirt. A micelle drawn the other way round loses the marks.",
        },
        {
          title: "A micelle with no labels",
          body: "Name the parts on the drawing: ionic end, hydrocarbon tail, oily dirt and water. An unlabelled circle of lines is not a full answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtscc-cleaning",
      name: "Cleaning action, hard water and detergents",
      intuition:
        "Oil does not mix with water, so plain water slides over a greasy stain. Soap acts as a go-between: it grips the grease with one end and the water with the other, and the stain floats off.",
      definition:
        "- Most **dirt is oily** and does not dissolve in water.\n" +
        "- The soap tails dissolve in the oily dirt and the ionic heads stay in the water, so the dirt is trapped at the centre of **micelles**.\n" +
        "- The micelles stay **suspended** in water and do not come together, because their charged surfaces repel each other. Rinsing washes them, and the dirt, away. Rubbing or agitating the cloth helps the dirt come off.\n" +
        "- **Hard water** has calcium and magnesium salts. Soap reacts with them to form an insoluble **scum**, so it lathers poorly and more soap is needed.\n" +
        "- **Detergents** (sodium salts of sulphonic acids, or ammonium salts with chloride or bromide ions) also have a long hydrocarbon chain and clean the same way. Their charged ends do **not** form a precipitate with calcium and magnesium ions, so they **work in hard water**. They are used in shampoos and washing products.",
      table: {
        columns: ["Point", "Soap", "Detergent"],
        rows: [
          { cells: ["Made of", "Sodium or potassium salt of a long-chain carboxylic acid", "Sodium salt of a sulphonic acid, or an ammonium salt"] },
          { cells: ["Cleans by micelles", "Yes", "Yes"] },
          { cells: ["In hard water", "Forms scum, lathers poorly", "Works well, no scum"] },
        ],
      },
      practiceSet: [
        { prompt: "Which salts make water hard?", answer: "Salts of calcium and magnesium" },
        { prompt: "What is scum?", answer: "The insoluble substance formed when soap reacts with the calcium and magnesium salts in hard water" },
        { prompt: "Why do micelles not come together and settle?", answer: "Their charged outer surfaces repel each other, so they stay suspended" },
      ],
      pyqExampleId: "f8eccc3d-0c8c-4664-88e1-959c06d0bd4b",
      traps: [
        {
          title: "Soap dissolving the dirt",
          body: "Soap does not dissolve oily dirt in water. It TRAPS the dirt inside micelles, and rinsing carries the micelles away.",
        },
        {
          title: "Detergent in place of soap for scum",
          body: "SOAP forms scum in hard water. A detergent's charged end does not precipitate with calcium or magnesium ions, which is why a detergent still lathers there.",
        },
      ],
    },
  ],
};
