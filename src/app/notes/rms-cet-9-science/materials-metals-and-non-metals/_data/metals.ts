import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_MN_METALS_NOTE: SubtopicNote = {
  subtopicName: "Metals and Non-Metals",
  title: "Metals and Non-Metals",
  oneLineDefinition:
    "Metals are usually shiny, hard, malleable, ductile and good conductors and form basic oxides; non-metals are usually dull, brittle and poor conductors and form acidic oxides, with a few famous exceptions.",
  whyItMatters:
    "All 14 questions of the chapter are on this page: five on physical properties (ductile, malleable, the liquid non-metal, amalgams, mercury in tube lights), six on reactions (burning, oxides in water, displacement, the green coat on copper), and three on how sodium and phosphorus are stored and used.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9mnme-physical",
      name: "Physical properties and exceptions",
      intuition:
        "Hit a copper wire and an iron nail with a hammer: they flatten, they do not shatter. Hit a piece of coal and it breaks. That difference, along with shine and how well heat and electricity pass, sorts most elements. The exceptions are what the paper loves to ask.",
      definition:
        "- **Malleable**: can be beaten into thin **sheets** (aluminium foil). **Ductile**: can be drawn into thin **wires** (copper, chromium).\n" +
        "- **Sonorous**: makes a ringing sound when struck (a bell).\n" +
        "- **Alloy**: a mixture of a metal with other elements (brass, steel). An **amalgam** is an alloy with **mercury**.\n" +
        "- **Exceptions**: mercury is a **liquid metal**; **bromine** is the only **liquid non-metal**; graphite (carbon) conducts electricity; sodium and potassium are soft enough to cut with a knife; iodine is a shiny non-metal.\n" +
        "- Tube lights and CFLs hold **mercury vapour**, which is poisonous, so broken ones need safe disposal.",
      table: {
        columns: ["Property", "Metals", "Non-metals"],
        rows: [
          { cells: ["Look", "Shiny (lustrous)", "Dull (iodine is an exception)"] },
          { cells: ["Hammered", "Malleable", "Brittle, breaks"] },
          { cells: ["Drawn out", "Ductile, makes wires", "Not ductile"] },
          { cells: ["Heat and electricity", "Good conductors", "Poor (graphite conducts)"] },
          { cells: ["State at room temperature", "Solid (mercury is liquid)", "Solid or gas (bromine is liquid)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is copper used for electric wires?",
        steps: ["Read the ductile and conductor rows."],
        answer: "It is ductile and a good conductor of electricity",
      },
      practiceSet: [
        { prompt: "Which metal is liquid at room temperature?", answer: "Mercury" },
        { prompt: "Aluminium is beaten into foil. Which property is this?", answer: "Malleability" },
        { prompt: "Which form of carbon conducts electricity?", answer: "Graphite" },
        { prompt: "Brass is a mixture of copper and zinc. What is such a mixture called?", answer: "An alloy" },
      ],
      pyqExampleId: "d194850d-6b17-43f5-8e6f-e1cda35100e3",
      traps: [
        {
          title: "Swapping malleable and ductile",
          body: "Sheets come from MALLEABILITY; wires come from DUCTILITY. Remember: you draw a wire, you beat a sheet.",
        },
        {
          title: "Calling every liquid element a metal",
          body: "Mercury is a liquid metal, but bromine is a liquid NON-metal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9mnme-chemical",
      name: "Reactions: oxides, displacement and corrosion",
      intuition:
        "Burn a metal and a non-metal and dissolve each ash in water: the metal's gives a base, the non-metal's gives an acid. And a more active metal can push a less active one out of its salt, the way an iron nail dipped in blue copper sulphate comes out coated with brown copper.",
      definition:
        "- **Metal + oxygen → metal oxide**, which is **basic** (turns red litmus blue): magnesium burns with a white flame to give **magnesium oxide**.\n" +
        "- **Non-metal + oxygen → non-metal oxide**, which is **acidic**: SO₂ in water gives **sulphurous acid** (H₂SO₃); SO₃ gives sulphuric acid (H₂SO₄); CO₂ gives carbonic acid.\n" +
        "- **Displacement**: a **more reactive** metal displaces a less reactive one from its salt solution. Order (most to least): K, Na, Ca, Mg, Al, Zn, Fe, Pb, Cu, Ag, Au, Pt.\n" +
        "- **Corrosion**: iron rusts (iron oxide, brown); copper gets a **green** coat of **basic copper carbonate** (copper hydroxide + copper carbonate); silver turns black.",
      table: {
        columns: ["Reaction", "Result"],
        rows: [
          { cells: ["Zinc + copper sulphate", "Zinc sulphate + copper (zinc is more reactive)"] },
          { cells: ["Copper + iron sulphate", "No reaction (copper is less reactive)"] },
          { cells: ["Sulphur dioxide + water", "Sulphurous acid, H₂SO₃"] },
          { cells: ["Magnesium oxide + water", "Magnesium hydroxide, a base"] },
          { cells: ["Iron + oxygen + water", "Rust"] },
        ],
      },
      selfCheckExample: {
        prompt: "Can silver displace copper from copper sulphate solution?",
        steps: ["Silver is below copper in the reactivity order."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "An oxide turns blue litmus red. Is the element a metal or a non-metal?", answer: "A non-metal (its oxide is acidic)" },
        { prompt: "Name the acid formed when carbon dioxide dissolves in water.", answer: "Carbonic acid" },
        { prompt: "Which metal will displace iron from iron sulphate: copper or zinc?", answer: "Zinc" },
        { prompt: "What is the brown coating that forms on iron in moist air?", answer: "Rust (hydrated iron oxide)" },
      ],
      pyqExampleId: "95d92eeb-191a-4400-8ae6-49de881430d3",
      traps: [
        {
          title: "Sulphurous against sulphuric",
          body: "SO₂ + water gives sulphurous acid, H₂SO₃. SulphURIC acid, H₂SO₄, comes from SO₃.",
        },
        {
          title: "Reading displacement backwards",
          body: "Only a MORE reactive metal displaces another. Gold, silver and platinum sit at the bottom and displace almost nothing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9mnme-uses",
      name: "Storing reactive elements, and uses",
      intuition:
        "Some elements are so eager to react that the air itself is a danger. Each is stored under a liquid it will NOT react with: sodium and potassium burn in water, so they go under kerosene; white phosphorus catches fire in air but leaves water alone, so it goes under water.",
      definition:
        "- **Sodium and potassium** react violently with air and water: stored in **kerosene**.\n" +
        "- **White phosphorus** catches fire in air: stored in **water**.\n" +
        "- **Fertilisers**: nitrogen, phosphorus and potassium compounds (urea, superphosphate, sodium nitrate, potash).\n" +
        "- Other uses: copper and aluminium for wires, iron for machinery, sulphur in gunpowder and vulcanising rubber, chlorine in water purification.",
      table: {
        columns: ["Element", "Kept in", "Why"],
        rows: [
          { cells: ["Sodium", "Kerosene", "Reacts violently with air and water"] },
          { cells: ["Potassium", "Kerosene", "Even more reactive than sodium"] },
          { cells: ["White phosphorus", "Water", "Catches fire in air"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is potassium not kept in water?",
        steps: ["It reacts violently with water."],
        answer: "It would react violently and catch fire",
      },
      practiceSet: [
        { prompt: "Which non-metal is stored under water?", answer: "White phosphorus" },
        { prompt: "Name a metal stored in kerosene other than sodium.", answer: "Potassium" },
        { prompt: "Which element is used to purify drinking water?", answer: "Chlorine" },
        { prompt: "Name a non-metal whose compounds are used in fertilisers.", answer: "Nitrogen or phosphorus" },
      ],
      pyqExampleId: "bde36652-287c-4f19-837d-4eb39946e619",
      traps: [
        {
          title: "Swapping the two liquids",
          body: "The METALS (sodium, potassium) go in kerosene; the NON-metal phosphorus goes in water. Match each element to its liquid before you read the options' order.",
        },
        {
          title: "Calling phosphorus a metal",
          body: "Phosphorus is a non-metal, even though it is stored like a reactive metal.",
        },
      ],
    },
  ],
};
