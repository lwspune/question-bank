import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CR_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination and Decomposition Reactions",
  title: "Combination and Decomposition Reactions",
  oneLineDefinition:
    "In a combination reaction two or more reactants join into one product; in a decomposition reaction one reactant breaks into simpler products, by heat, electricity or light; a reaction that gives out heat is exothermic and one that takes in heat is endothermic.",
  whyItMatters:
    "3 questions, all MCQs: the formula of quicklime (2024), which given reaction is a decomposition (2025) and the name for a reaction that gives out heat (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscr-join-heat",
      name: "Combination reactions, quicklime and heat in reactions",
      intuition:
        "Pour water on quicklime and the beaker gets too hot to hold. Two substances have joined into one, and the energy they let go comes out as heat.",
      definition:
        "- **Combination reaction:** two or more reactants form a **single product**.\n" +
        "- **Quicklime** is calcium oxide, **CaO**. With water it reacts vigorously to give **slaked lime**, calcium hydroxide, and a lot of heat: \\(\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\rightarrow \\text{Ca(OH)}_2(aq) + \\text{heat}\\)\n" +
        "- Slaked lime is used for **whitewashing**. It reacts slowly with carbon dioxide of the air and forms a thin layer of calcium carbonate, which gives the wall a shine after two or three days.\n" +
        "- Burning of coal is also a combination: \\(\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)\\)\n" +
        "- **Exothermic reaction:** heat is **given out** along with the products. Examples: burning of natural gas, respiration, decay of vegetable matter into compost.\n" +
        "- **Endothermic reaction:** heat is **taken in**. Most decomposition reactions need heat, so they are endothermic.",
      table: {
        columns: ["Name", "Formula", "Note"],
        rows: [
          { cells: ["Quicklime", "CaO", "Calcium oxide"] },
          { cells: ["Slaked lime", "Ca(OH)₂", "Calcium hydroxide, used for whitewash"] },
          { cells: ["Limestone, marble", "CaCO₃", "Calcium carbonate"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the product formed when calcium oxide reacts with water.", answer: "Slaked lime, calcium hydroxide, Ca(OH)₂" },
        { prompt: "Why do whitewashed walls look shiny after a few days?", answer: "Calcium hydroxide reacts with carbon dioxide in the air to form a thin layer of calcium carbonate" },
        { prompt: "Is respiration exothermic or endothermic?", answer: "Exothermic: it gives out energy" },
      ],
      pyqExampleId: "cb10c512-8b28-4b60-9a67-972a390cbfdc",
      traps: [
        {
          title: "Quicklime as Ca(OH)₂",
          body: "Ca(OH)₂ is SLAKED lime. Quicklime is CaO, and CaCO₃ is limestone. The MCQ lists all three.",
        },
        {
          title: "Exo and endo swapped",
          body: "EXothermic means heat EXits (given out). ENDOthermic means heat goes in (taken in).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscr-break-down",
      name: "Decomposition reactions: by heat, electricity and light",
      intuition:
        "Decomposition is a combination run backwards: one substance falls apart into two or more simpler ones. It needs energy to start, which can come from a flame, a battery or the sun.",
      definition:
        "- **Decomposition reaction:** a **single reactant** breaks down into **two or more simpler products**.\n" +
        "- **Thermal (by heat):** limestone gives quicklime and carbon dioxide: \\(\\text{CaCO}_3(s) \\xrightarrow{\\text{heat}} \\text{CaO}(s) + \\text{CO}_2(g)\\). Heated lead nitrate gives brown fumes of nitrogen dioxide. Green ferrous sulphate crystals lose their colour and smell of burning sulphur.\n" +
        "- **Electrolytic (by electricity):** water gives hydrogen and oxygen, the hydrogen twice the oxygen by volume.\n" +
        "- **Photolytic (by light):** white silver chloride turns grey in sunlight as it breaks into silver and chlorine. Silver bromide does the same; this is used in black and white photography.\n" +
        "- To spot one in an MCQ: ONE substance on the left, TWO or more on the right.",
      table: {
        columns: ["Type", "Energy from", "Example"],
        rows: [
          { cells: ["Thermal", "Heat", "Limestone gives quicklime and carbon dioxide"] },
          { cells: ["Electrolytic", "Electric current", "Water gives hydrogen and oxygen"] },
          { cells: ["Photolytic", "Light", "Silver chloride gives silver and chlorine"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour does silver chloride turn when left in sunlight?", answer: "Grey" },
        { prompt: "In the electrolysis of water, which gas is collected in double the volume?", answer: "Hydrogen" },
        { prompt: "Name the brown gas given off when lead nitrate is heated.", answer: "Nitrogen dioxide" },
      ],
      pyqExampleId: "eb805b22-30f0-47cd-a14d-11040b2ac502",
      traps: [
        {
          title: "One reactant and one product",
          body: "Ammonium cyanate changing into urea has one substance on each side. Nothing breaks into simpler parts, so it is NOT decomposition.",
        },
        {
          title: "Neutralisation as decomposition",
          body: "An acid and a base giving salt and water start from TWO reactants. Decomposition always starts from ONE.",
        },
      ],
    },
  ],
};
