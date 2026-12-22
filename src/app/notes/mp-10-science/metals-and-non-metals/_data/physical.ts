import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_MN_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Metals and Non-metals",
  title: "Physical Properties of Metals and Non-metals",
  oneLineDefinition:
    "The named properties of metals (lustre, malleability, ductility, conduction, sonority) and the few metals and non-metals that break each rule.",
  whyItMatters:
    "5 questions. Three ask for the name or meaning of a property: malleability and ductility (2023), an MCQ on the property metals do not show (2023) and what sonorous means (2026). The 2024 paper asked a metal that is liquid, one cut with a knife and the best conductor of heat, and put bromine in a match question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsmn-property-words",
      name: "The property words",
      intuition:
        "A goldsmith beats gold into a leaf thinner than paper. An electrician uses copper pulled into fine wire. Each of these jobs depends on one named property of metals, and the paper asks for that name with its meaning.",
      definition:
        "- **Malleability:** a metal can be beaten into thin sheets. Gold and silver are the most malleable metals.\n" +
        "- **Ductility:** a metal can be drawn into thin wires. Gold is the most ductile metal: one gram of it gives a wire about 2 km long.\n" +
        "- **Sonorous:** a metal gives a ringing sound when it is struck. School bells are made of metal for this reason.\n" +
        "- **Lustre:** a pure metal has a shining surface.\n" +
        "- Solid non-metals such as sulphur and coal are **brittle**: they break into pieces when hammered. Metals are not brittle.",
      table: {
        columns: ["Property word", "What it means", "Shown by"],
        rows: [
          { cells: ["Lustrous", "Has a shining surface", "Metals (iodine is the one shiny non-metal)"] },
          { cells: ["Malleable", "Can be beaten into thin sheets", "Metals: gold, silver, aluminium foil"] },
          { cells: ["Ductile", "Can be drawn into thin wires", "Metals: gold, copper, aluminium"] },
          { cells: ["Sonorous", "Rings when struck", "Metals: bells, gongs"] },
          { cells: ["Good conductor", "Lets heat and electricity pass", "Metals: copper and aluminium wires, cooking pans"] },
          { cells: ["Brittle", "Breaks into pieces when hammered", "Solid non-metals: sulphur, coal"] },
        ],
      },
      practiceSet: [
        { prompt: "Aluminium is rolled into thin kitchen foil. Name the property this uses.", answer: "Malleability" },
        { prompt: "Name two properties that make copper a good choice for electric wires.", answer: "It is ductile and a good conductor of electricity" },
        { prompt: "A lump of sulphur shatters when struck with a hammer. Name this property.", answer: "Brittleness, a property of non-metals" },
      ],
      pyqExampleId: "04a9420d-8f18-4a2c-8b4d-b322587a63bb",
      traps: [
        {
          title: "Sheets and wires swapped",
          body: "Malleable means SHEETS (think of a mallet beating metal flat); ductile means WIRES. A 2-mark answer that swaps them earns nothing for either part.",
        },
        {
          title: "Brittleness as a metal property",
          body: "Metals bend and flatten; they do not shatter. Brittleness belongs to solid non-metals, so it is the odd one out in an MCQ on metal properties.",
        },
        {
          title: "A meaning with no example",
          body: "\"Explain the meaning\" wants the meaning and an example metal for each word, for example \"gold is the most ductile metal\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsmn-rule-breakers",
      name: "Metals and non-metals that break the rules",
      intuition:
        "Each general rule above has a famous exception, and the paper likes to ask for it by name. Learn each exception beside the rule it breaks.",
      definition:
        "- Metals are solids at room temperature, except **mercury**, which is a liquid.\n" +
        "- Non-metals are solids or gases, except **bromine**, which is a liquid.\n" +
        "- The alkali metals **lithium, sodium and potassium** are so soft that a knife cuts them.\n" +
        "- **Silver and copper** are the best conductors of heat; **lead and mercury** are poor ones.\n" +
        "- **Gallium and caesium** melt if kept on the palm of the hand.\n" +
        "- Carbon is a non-metal with two famous forms: **diamond**, the hardest natural substance, and **graphite**, which conducts electricity.",
      table: {
        columns: ["What is asked", "Answer", "The rule it breaks"],
        rows: [
          { cells: ["A metal that is liquid at room temperature", "Mercury", "Metals are solids"] },
          { cells: ["A non-metal that is liquid at room temperature", "Bromine", "Non-metals are solids or gases"] },
          { cells: ["A metal cut easily with a knife", "Sodium (also lithium, potassium)", "Metals are hard"] },
          { cells: ["The best conductor of heat", "Silver, with copper close behind", "Lead and mercury conduct heat poorly"] },
          { cells: ["Metals that melt on the palm", "Gallium and caesium", "Metals have high melting points"] },
          { cells: ["A shiny non-metal", "Iodine", "Non-metals are dull"] },
          { cells: ["A non-metal that conducts electricity", "Graphite", "Non-metals are poor conductors"] },
          { cells: ["The hardest natural substance", "Diamond, a form of carbon", "Non-metals are soft"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the only non-metal that is a liquid at room temperature.", answer: "Bromine" },
        { prompt: "Name two metals that are poor conductors of heat.", answer: "Lead and mercury" },
        { prompt: "Which form of carbon conducts electricity?", answer: "Graphite" },
      ],
      pyqExampleId: "3a39e435-34e1-44d2-aaf0-7c312042d6cc",
      traps: [
        {
          title: "The two liquids mixed up",
          body: "Mercury is the liquid METAL; bromine is the liquid NON-METAL. A match question gives \"liquid non-metal\" and expects bromine, not mercury.",
        },
        {
          title: "Copper as the best conductor",
          body: "Silver conducts heat best and copper comes next. For \"the best conductor of heat\" write silver; copper alone is the second best.",
        },
        {
          title: "Calling graphite or iodine a metal",
          body: "Graphite conducts and iodine shines, but both are non-metals. They are exceptions, not metals.",
        },
      ],
    },
  ],
};
