import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CC_SOAPS_NOTE: SubtopicNote = {
  subtopicName: "Soaps and Detergents",
  title: "Soaps, Micelles and Hard Water",
  oneLineDefinition:
    "A soap molecule has an ionic end that dissolves in water and a long hydrocarbon tail that dissolves in oil; the tails bury themselves in oily dirt to form micelles that rinse away, but in hard water soap forms scum, which detergents do not.",
  whyItMatters:
    "17 questions, eleven of them from the board papers. Micelles and the cleansing action of soap, with a labelled diagram, were asked in every year from 2023 to 2026. The board also sets test-tube questions comparing soap and detergent in hard water, and asks where the tails sit in a micelle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctscc-micelles",
      name: "Soap and how it cleans",
      intuition:
        "Oil and water do not mix, so water alone cannot lift grease off cloth. Soap molecules are double agents: the long tail grabs the oil and the charged head stays in the water. Hundreds of them surround each oil drop, and the drop floats away when you rinse.",
      definition:
        "- **Soaps** are **sodium or potassium salts of long-chain carboxylic acids**, made by **saponification** of fats or oils with sodium hydroxide.\n" +
        "- A soap molecule has an **ionic (hydrophilic) end** that dissolves in water and a **long hydrocarbon (hydrophobic) tail** that dissolves in oil.\n" +
        "- In water, the molecules cluster with their **tails inside**, away from water, around the oily dirt, and their **ionic ends outside** facing the water. This cluster is a **micelle**.\n" +
        "- Micelles do not join up, because their outer ionic ends repel each other. The dirt in their centre is washed away by water, which forms an **emulsion**.\n" +
        "- In **ethanol**, a micelle does not form, because the hydrocarbon tail also dissolves in ethanol.\n" +
        "- Agitation (beating, scrubbing) helps lift the dirt-filled micelles off the cloth. Soap solution is basic: it turns red litmus blue.",
      formula: {
        label: "Saponification",
        latex: "\\text{Fat or oil (ester)} + \\text{NaOH} \\rightarrow \\text{Soap (sodium salt)} + \\text{Glycerol}",
      },
      authoredExample: {
        prompt: "Explain the cleansing action of soap.",
        steps: [
          "Soap molecules have an ionic end that dissolves in water and a hydrocarbon tail that dissolves in oil.",
          "On the dirty cloth, the tails attach to the oily dirt and the ionic ends face the water.",
          "The molecules form a micelle with the oily dirt trapped at its centre.",
          "Rinsing washes the micelles away, and the dirt with them.",
        ],
        answer: "Micelles trap oily dirt in their centre and rinse away",
      },
      practiceSet: [
        { prompt: "What are micelles?", answer: "Clusters of soap molecules with the hydrocarbon tails inside (around oily dirt) and the ionic ends outside" },
        { prompt: "Will micelles form in ethanol? Why?", answer: "No: the hydrocarbon tail is also soluble in ethanol" },
        { prompt: "What change does soap solution show with red and blue litmus?", answer: "Red litmus turns blue; blue litmus is unchanged (it is basic)" },
      ],
      pyqExampleId: "1c9afa3e-1657-4348-a563-552e6d17e03b",
      traps: [
        {
          title: "Tails outside the micelle",
          body: "The hydrophobic tails point inwards, into the oil; the ionic ends point out into the water (board 2026).",
        },
        {
          title: "Drawing only one molecule",
          body: "A labelled micelle shows many soap molecules around a drop of oil, with the heads and tails marked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctscc-hard-water",
      name: "Hard water, scum and detergents",
      intuition:
        "Rub soap with water from a tubewell and it hardly lathers; instead a white curdy mess sticks to the bucket. The calcium and magnesium salts in hard water react with soap and waste it. Detergents do not do this, so they lather even in hard water.",
      definition:
        "- **Hard water** contains **calcium and magnesium salts**. Soap reacts with them to form an **insoluble substance called scum**, so lather forms with difficulty and soap is wasted.\n" +
        "- **Detergents** are generally **sodium salts of sulphonic acids** or **ammonium salts with chlorides or bromides**. Their charged ends **do not form insoluble precipitates** with calcium and magnesium ions, so they work in hard water too.\n" +
        "- Detergents are used in shampoos and for washing clothes.\n" +
        "- A detergent cannot be used to test hardness, because it lathers in both hard and soft water.",
      table: {
        columns: ["Point", "Soap", "Detergent"],
        rows: [
          { cells: ["Chemical nature", "Sodium or potassium salt of a long-chain carboxylic acid", "Sodium salt of a sulphonic acid, or ammonium salt"] },
          {
            cells: ["In hard water", "Forms scum; little foam", "No scum; foams well"],
            noteAmber: "Board 2023: in hard water the detergent tube gives more foam, and the soap tube shows the curdy solid.",
          },
          {
            cells: ["Rain water (soft)", "Foams well", "Foams well"],
            pyqExampleId: "4bad1ef6-4bcd-4695-b336-ddd418711bb3",
          },
        ],
      },
      practiceSet: [
        { prompt: "Explain the formation of scum when hard water is treated with soap.", answer: "Calcium and magnesium salts in hard water react with soap to form an insoluble precipitate (scum)" },
        { prompt: "Would you be able to check if water is hard by using a detergent?", answer: "No: a detergent lathers in both hard and soft water" },
        { prompt: "Why are detergents better than soaps for hard water?", answer: "They do not form insoluble precipitates with calcium and magnesium ions" },
      ],
      pyqExampleId: "751436bf-5495-421d-9ac2-e8689f00babc",
      traps: [
        {
          title: "Saying soap does not dissolve in hard water",
          body: "It reacts with the calcium and magnesium salts to form scum; that is why little lather forms.",
        },
        {
          title: "Testing hardness with a detergent",
          body: "Use soap. A detergent lathers in any water, so it shows nothing.",
        },
      ],
    },
  ],
};
