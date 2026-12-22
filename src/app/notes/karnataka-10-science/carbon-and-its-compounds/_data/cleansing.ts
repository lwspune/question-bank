import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CC_CLEANSING_NOTE: SubtopicNote = {
  subtopicName: "Soaps and Detergents",
  title: "Micelles, Hard Water and Detergents",
  oneLineDefinition:
    "A soap molecule has a water-loving ionic end and an oil-loving carbon tail, so in water soap forms micelles that trap oily dirt; in hard water soap forms scum, while detergents still work.",
  whyItMatters:
    "3 questions. The cleansing action of soap was asked in 2024 (how micelles form, with hard water and detergents) and in 2026 (beside why carbon forms no ions). A 2025 MCQ asked the one true statement about soaps.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktscc-micelles",
      name: "How a micelle cleans",
      intuition:
        "Picture a crowd of soap molecules standing round a blob of grease, every head facing out into the water and every tail stuck into the grease. The water then carries the whole ball away.",
      definition:
        "- **Soaps** are sodium or potassium salts of long-chain carboxylic acids.\n" +
        "- One end is **ionic** and **hydrophilic**: it interacts with water. The other end is a long **hydrocarbon tail**, **hydrophobic**: it interacts with oil.\n" +
        "- At the **surface** of water, soap lines up with its ionic ends in the water and its tails sticking out of it.\n" +
        "- **Inside** water, the molecules form clusters with the tails **inside** and the ionic ends on the **surface**. Each cluster is a **micelle**.\n" +
        "- Oily dirt collects in the **centre** of the micelle. This forms an emulsion, and the dirt is pulled out of the cloth.\n" +
        "- Micelles stay in solution as a colloid and do not come together, because of **ion-ion repulsion**. So the dirt in them is easily rinsed away.",
      table: {
        columns: ["Part of the soap molecule", "Likes", "Where it sits in a micelle"],
        rows: [
          { cells: ["Ionic end (head)", "Water (hydrophilic)", "On the outside, facing the water"] },
          { cells: ["Hydrocarbon tail", "Oil (hydrophobic)", "On the inside, in the oily dirt"] },
        ],
      },
      practiceSet: [
        { prompt: "Which end of a soap molecule is hydrophobic?", answer: "The long hydrocarbon tail" },
        { prompt: "Why do soap micelles not come together and settle out?", answer: "Their ionic ends repel one another (ion-ion repulsion)" },
        { prompt: "How do soap molecules arrange themselves at the surface of water?", answer: "Ionic ends in the water, hydrocarbon tails sticking out of it" },
      ],
      pyqExampleId: "d518e8e7-4b70-4ec8-a1c6-1d88c996f481",
      traps: [
        {
          title: "Head and tail put the wrong way round",
          body: "The tails point into the dirt at the centre; the ionic heads face out into the water. Reversing them makes the whole answer wrong.",
        },
        {
          title: "No sketch of the micelle",
          body: "Draw a ring of soap molecules with heads outside, tails inside and a dot of dirt in the middle, and label the parts. A labelled sketch carries marks in this answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktscc-hard-water",
      name: "Soap in hard water, and detergents",
      intuition:
        "Hard water carries calcium and magnesium. Soap reacts with them and is lost as a sticky scum instead of making lather. Detergents do not react this way, so they keep cleaning.",
      definition:
        "- **Hard water** contains **calcium and magnesium salts**.\n" +
        "- Soap reacts with these salts to form an insoluble substance called **scum**. Foam forms with difficulty and more soap is needed.\n" +
        "- **Detergents** are generally sodium salts of sulphonic acids, or ammonium salts with chloride or bromide ions. Both have a long hydrocarbon chain.\n" +
        "- The charged ends of detergents do **not** form insoluble precipitates with calcium and magnesium ions, so detergents stay effective in hard water.\n" +
        "- Detergents are used in shampoos and in products for washing clothes.",
      table: {
        columns: ["Point", "Soap", "Detergent"],
        rows: [
          { cells: ["What it is", "Sodium or potassium salt of a long-chain carboxylic acid", "Sodium salt of a sulphonic acid, or an ammonium salt with chloride or bromide ions"] },
          { cells: ["With calcium and magnesium ions", "Forms an insoluble precipitate (scum)", "Forms no insoluble precipitate"] },
          { cells: ["In hard water", "Little foam, more soap needed", "Stays effective"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the metal ions that make water hard.", answer: "Calcium and magnesium" },
        { prompt: "What is scum?", answer: "The insoluble substance formed when soap reacts with calcium and magnesium salts in hard water" },
        { prompt: "Name two products made from detergents.", answer: "Shampoos and products for washing clothes" },
      ],
      pyqExampleId: "ae9e7d32-45c3-4189-a2dd-4eaf82583434",
      traps: [
        {
          title: "Soap and detergent formulas swapped",
          body: "Salts of sulphonic acids are detergents. Soaps are salts of long-chain carboxylic acids. An MCQ option often gives the detergent's description to soap.",
        },
        {
          title: "Saying soap lathers more in hard water",
          body: "It is the opposite. In hard water soap is used up making scum, so it gives little lather and cleans poorly.",
        },
      ],
    },
  ],
};
