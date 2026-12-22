import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CC_SOAPS_NOTE: SubtopicNote = {
  subtopicName: "Soaps and Detergents",
  title: "How Soap Cleans: Micelles",
  oneLineDefinition:
    "A soap molecule has an ionic end that likes water and a long carbon chain that likes oil; in water the molecules form micelles that hold oily dirt in their centre, so rinsing carries the dirt away.",
  whyItMatters:
    "1 question: the cleansing action of soap, a three-mark question in 2026. Hard water and detergents were not asked in 2023 to 2026, but the book teaches them beside soap.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtscc-cleansing",
      name: "Cleansing action of soap",
      intuition:
        "Most dirt is oily, and oil will not mix with water. A soap molecule is a middleman with one hand for water and one hand for oil. Thousands of them surround a drop of grease and carry it off into the rinse water.",
      definition:
        "- **Soap:** the sodium or potassium salt of a long-chain carboxylic acid.\n" +
        "- Each molecule has two ends: an **ionic end** that is **hydrophilic** (it interacts with water) and a long **carbon chain** that is **hydrophobic** (it interacts with oil, not with water).\n" +
        "- **Micelle:** inside water, soap molecules form clusters with the carbon chains pointing **inwards** and the ionic ends on the **outside**, facing the water.\n" +
        "- **How it cleans:** the carbon chains dissolve in the oily dirt, so the dirt collects in the **centre** of the micelle. This forms an emulsion in water. The micelles stay in solution as a colloid and do not clump, because their ionic ends repel each other. Rinsing then washes the micelles away with the dirt.\n" +
        "- Micelles are large enough to scatter light, so a soap solution looks cloudy.\n" +
        "- **Hard water** has calcium and magnesium salts. Soap reacts with them to form an insoluble **scum**, so much soap is wasted. **Detergents** (generally ammonium or sulphonate salts of long-chain carboxylic acids) form no scum, so they work in hard water too.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Soap added to water", "Molecules gather in clusters (micelles), ionic ends outside, carbon chains inside"] },
          { cells: ["Oily dirt meets the micelle", "The carbon chains dissolve in the oil, trapping it at the centre"] },
          { cells: ["Micelles in the water", "They stay spread out as a colloid, kept apart by ion-ion repulsion"] },
          { cells: ["Rinsing", "The micelles, with the dirt inside them, are washed away"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does a soap solution look cloudy?", answer: "Its micelles are large enough to scatter light" },
        { prompt: "What is the scum that forms when soap is used in hard water?", answer: "An insoluble substance formed when soap reacts with calcium and magnesium salts" },
        { prompt: "Why do detergents clean well in hard water?", answer: "Their charged ends do not form insoluble substances with calcium and magnesium ions" },
      ],
      pyqExampleId: "19a1258c-3bb8-421b-9c53-54b8727579f2",
      traps: [
        {
          title: "The two ends swapped",
          body: "The IONIC end loves water and faces outwards. The CARBON CHAIN loves oil and points inwards, into the dirt.",
        },
        {
          title: "Saying water dissolves the dirt",
          body: "Water does not dissolve oily dirt. The dirt is held inside the micelles, and the micelles are what the water carries away.",
        },
        {
          title: "No diagram of the micelle",
          body: "A three-mark answer on cleansing action is much stronger with a labelled sketch: a circle of soap molecules, ionic ends outside in the water, chains pointing in, and the dirt at the centre.",
        },
      ],
    },
  ],
};
