import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CC_SOAPS_NOTE: SubtopicNote = {
  subtopicName: "Soaps and Detergents",
  title: "Soaps, Detergents and Hard Water",
  oneLineDefinition:
    "Soap cleans by trapping oily dirt inside micelles, but in hard water it forms a scum with calcium and magnesium salts; detergents form no scum, so they work in hard and soft water alike.",
  whyItMatters:
    "1 question: why detergents have replaced soap, a written answer in 2025. The answer turns on hard water and scum, so learn what hardness is and what scum is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscc-hard-water",
      name: "Soap or detergent in hard water",
      intuition:
        "A soap molecule is half water-loving and half oil-loving, so it can pull grease into water. Hard water spoils this: its calcium and magnesium grab the soap and drop it out as a sticky solid, so the soap is used up before it cleans.",
      definition:
        "- **Soap** is the sodium or potassium salt of a long-chain carboxylic acid. Its **ionic end** is attracted to water (hydrophilic) and its long **carbon chain** to oil (hydrophobic).\n" +
        "- In water, soap molecules form clusters called **micelles**: chains inside, ionic ends outside. Oily dirt collects in the centre of the micelle and is rinsed away.\n" +
        "- **Hard water** contains **calcium and magnesium salts**. Soap reacts with them to form an insoluble, curdy solid called **scum**. Little foam forms and more soap is needed.\n" +
        "- **Detergents** are generally sodium salts of sulphonic acids or ammonium salts with chloride or bromide ions. They also have a long carbon chain.\n" +
        "- The charged ends of detergents **do not form insoluble substances** with calcium and magnesium ions, so detergents stay effective in hard water. They are used in shampoos and in powders for washing clothes.\n" +
        "- A full answer to \"why have detergents replaced soap\" gives both halves: soap forms scum in hard water and is wasted; a detergent does not, and cleans in hard and soft water.",
      table: {
        columns: ["Point", "Soap", "Detergent"],
        rows: [
          { cells: ["What it is", "Sodium or potassium salt of a long-chain carboxylic acid", "Sodium salt of a sulphonic acid, or an ammonium salt"] },
          { cells: ["In hard water", "Forms insoluble scum", "Forms no scum"] },
          { cells: ["Foam in hard water", "Little foam; more soap needed", "Foams well"] },
          { cells: ["Works in", "Soft water", "Both hard and soft water"] },
        ],
      },
      practiceSet: [
        { prompt: "Which salts make water hard?", answer: "Salts of calcium and magnesium" },
        { prompt: "In a micelle, which end of the soap molecule faces the water?", answer: "The ionic (hydrophilic) end" },
        { prompt: "What is the insoluble substance left when soap is used in hard water called?", answer: "Scum" },
      ],
      pyqExampleId: "42b200c0-fece-438f-bd97-ae950f529455",
      traps: [
        {
          title: "Saying detergents clean better in every way",
          body: "The reason the board wants is hard water. Write that soap forms scum with calcium and magnesium salts and a detergent does not.",
        },
        {
          title: "The two ends of a soap molecule swapped",
          body: "The ionic end loves water and faces outwards in a micelle. The carbon chain loves oil and points inwards, into the dirt.",
        },
      ],
    },
  ],
};
