import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MN_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Metals and Non-metals",
  title: "Physical Properties of Metals and Non-metals, with Their Exceptions",
  oneLineDefinition:
    "Metals are usually shiny, hard, malleable, ductile, sonorous and good conductors, while non-metals are usually dull, brittle and poor conductors, and the paper loves the exceptions to both rules.",
  whyItMatters:
    "9 questions, the biggest page in the chapter, seven of them MCQs. In 2024 the paper asked for a good conductor among plastic, iodine, sulphur and graphite, a conductor among insulators, and the most ductile metal. In 2025 it asked the metal cut with a knife, the substance kept under water, what silicon is, and a written answer to differentiate metals and non-metals. In 2026 it asked for a non-metal among four symbols and the meaning of ductility.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsmn-metal-traits",
      name: "What makes a metal a metal",
      intuition:
        "Tap a steel tumbler and it rings. Rub a copper coin and it shines. Beat an aluminium can flat and it does not break. Each of these everyday facts is one physical property of metals, and each one has a name the paper asks for.",
      definition:
        "- **Lustre:** a freshly cut or rubbed metal surface is **shiny**.\n" +
        "- **Hardness:** most metals are hard, but **sodium, potassium and lithium** are so **soft** they can be **cut with a knife**.\n" +
        "- **Malleability:** metals can be **beaten into thin sheets**. Gold and silver are the most malleable.\n" +
        "- **Ductility:** metals can be **drawn into thin wires**. **Gold is the most ductile metal**: about 2 km of wire can be drawn from one gram of it.\n" +
        "- **Conduction:** metals are **good conductors of heat and electricity**. Silver and copper are the best; copper and aluminium are used for electric wires. Lead and mercury conduct heat poorly.\n" +
        "- **Sonority:** metals make a **ringing sound** when struck, so they are **sonorous**; that is why school bells are made of metal.\n" +
        "- Metals are **solids** with **high melting points**, except **mercury** (a liquid at room temperature) and **gallium and caesium**, which melt on the palm.",
      authoredExample: {
        prompt: "Why are copper and aluminium used to make electric wires? Name two properties.",
        steps: [
          "A wire must be thin and long, so the metal must be drawn into wires: it must be ductile.",
          "It must carry current easily, so it must be a good conductor of electricity.",
          "Copper and aluminium have both properties.",
        ],
        answer: "They are ductile and good conductors of electricity",
      },
      selfCheckExample: {
        prompt: "A blacksmith beats a hot iron rod into a flat sheet without breaking it. Which property of metals is this?",
        steps: [
          "Being beaten into thin sheets is not ductility (that is wires).",
          "It is malleability.",
        ],
        answer: "Malleability",
      },
      practiceSet: [
        { prompt: "Name a metal that is a liquid at room temperature.", answer: "Mercury" },
        { prompt: "Name two metals that melt if kept on the palm.", answer: "Gallium and caesium" },
        { prompt: "What does it mean to say that metals are sonorous?", answer: "They make a ringing sound when struck" },
      ],
      pyqExampleId: "f93a2536-e51e-410a-9b54-4d364ccfaefc",
      traps: [
        {
          title: "Swapping malleable and ductile",
          body: "Malleable means beaten into sheets; ductile means drawn into wires. A one-mark definition with the wrong word earns nothing.",
        },
        {
          title: "Thinking every metal is hard",
          body: "Sodium, potassium and lithium are soft enough to cut with a knife. Copper, nickel and aluminium are not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsmn-odd-elements",
      name: "Non-metals, metalloids and the odd ones out",
      intuition:
        "Most MCQs on this page are built on one exception. The paper lists three ordinary substances and one surprise, such as a non-metal that conducts electricity, and asks you to pick the surprise.",
      definition:
        "- **Non-metals** are few: carbon, sulphur, iodine, phosphorus, oxygen, hydrogen, nitrogen and others. They are **solids or gases**, except **bromine, a liquid**.\n" +
        "- Non-metals are usually **dull, brittle** (they break on beating) and **poor conductors**.\n" +
        "- **Metalloids** such as **silicon** have properties between those of metals and non-metals.\n" +
        "- Plastic, glass, mica, porcelain, sulphur and iodine are **insulators**: they do not conduct electricity.\n" +
        "- Learn the symbols: Fe iron, Al aluminium, Au gold, Na sodium, Cu copper, Ni nickel are metals; C carbon, S sulphur, P phosphorus are non-metals.",
      table: {
        columns: ["Element", "Kind", "The fact the paper asks"],
        rows: [
          {
            cells: ["Graphite (carbon)", "Non-metal", "Conducts electricity, though it is a non-metal"],
            noteAmber: "Board 2024 asked the good conductor among plastic, iodine, sulphur and graphite.",
          },
          { cells: ["Diamond (carbon)", "Non-metal", "The hardest natural substance, with a very high melting point"] },
          { cells: ["Iodine", "Non-metal", "Lustrous (shiny), though it is a non-metal"] },
          {
            cells: ["White phosphorus", "Non-metal", "Catches fire in air, so it is stored under water"],
            noteAmber: "Board 2025 asked which substance is kept immersed in water.",
          },
          { cells: ["Sodium and potassium", "Metal", "Catch fire in air, so they are kept under kerosene"] },
          {
            cells: ["Silicon", "Metalloid", "Shows properties of both metals and non-metals"],
            noteAmber: "Board 2025 asked what silicon is.",
          },
          { cells: ["Bromine", "Non-metal", "The only non-metal that is a liquid at room temperature"] },
          { cells: ["Mercury", "Metal", "A metal that is a liquid at room temperature"] },
        ],
      },
      practiceSet: [
        { prompt: "Name a non-metal that is lustrous.", answer: "Iodine" },
        { prompt: "Why is sodium kept under kerosene?", answer: "It reacts so strongly with air that it catches fire if kept in the open" },
        { prompt: "Which allotrope of carbon conducts electricity?", answer: "Graphite" },
      ],
      pyqExampleId: "237e48a5-e538-47a3-8127-32c450fa0f58",
      traps: [
        {
          title: "White phosphorus under kerosene",
          body: "It is the other way round. White phosphorus is stored under water; sodium and potassium are stored under kerosene, because they react with water.",
        },
        {
          title: "Calling silicon a metal or an alloy",
          body: "Silicon is an element, not a mixture, so it is not an alloy. It sits between metals and non-metals: a metalloid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsmn-side-by-side",
      name: "Differences between metals and non-metals",
      intuition:
        "A \"differentiate\" question is a two-column table, one point per row. Each row must compare the same property on both sides, and a few rows should come from chemical properties if the question names them.",
      definition:
        "- Write the answer as a **table**: one property per row, metals on the left, non-metals on the right.\n" +
        "- If the question says **\"physical and chemical\"**, give rows of both kinds. Physical: lustre, malleability, conduction, sonority, state. Chemical: the kind of oxide, the ions formed, the reaction with dilute acids.\n" +
        "- Add an exception in brackets where one exists (graphite conducts, iodine shines, mercury is liquid): it shows you know the rule has limits.",
      table: {
        columns: ["Property", "Metals", "Non-metals"],
        rows: [
          { cells: ["Lustre", "Shiny", "Usually dull (iodine is shiny)"] },
          { cells: ["Beating and drawing", "Malleable and ductile", "Brittle"] },
          { cells: ["Heat and electricity", "Good conductors", "Poor conductors (graphite conducts)"] },
          { cells: ["Sound when struck", "Sonorous", "Not sonorous"] },
          { cells: ["State at room temperature", "Solids (mercury is a liquid)", "Solids or gases (bromine is a liquid)"] },
          { cells: ["Oxides", "Basic (some amphoteric)", "Acidic or neutral"] },
          { cells: ["Ions formed", "Lose electrons: positive ions", "Gain electrons: negative ions"] },
          { cells: ["Dilute acids", "Many give hydrogen gas", "Do not give hydrogen gas"] },
        ],
      },
      practiceSet: [
        { prompt: "Give one chemical difference between metals and non-metals.", answer: "Metal oxides are basic, non-metal oxides are acidic or neutral (or: metals form positive ions, non-metals negative ions)" },
        { prompt: "Name one non-metal that conducts electricity and one metal that is a liquid.", answer: "Graphite (carbon); mercury" },
        { prompt: "What happens when a piece of sulphur is beaten with a hammer?", answer: "It breaks into pieces: non-metals are brittle" },
      ],
      pyqExampleId: "8825ba5a-2282-4c51-a3ce-4354244182f9",
      traps: [
        {
          title: "Points that do not match across a row",
          body: "\"Metals are shiny\" against \"non-metals are brittle\" compares two different properties and earns no mark. Keep the same property on both sides of each row.",
        },
        {
          title: "Only physical points when chemical are asked",
          body: "When the question names chemical properties too, a list of lustre, conduction and sonority alone is half an answer. Add the oxide, the ions and the acid row.",
        },
      ],
    },
  ],
};
