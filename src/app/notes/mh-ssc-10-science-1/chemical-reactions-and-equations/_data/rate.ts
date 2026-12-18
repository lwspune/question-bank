import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CR_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of Chemical Reaction",
  title: "Rate of a Reaction and the Factors That Change It",
  oneLineDefinition:
    "Some reactions are over in moments and others take years; the rate of a reaction depends on the nature of the reactants, the size of their particles, their concentration, the temperature and the presence of a catalyst.",
  whyItMatters:
    "4 questions, two of them from board papers: in 2024 and again in 2026 the board asked for the factors affecting the rate of a reaction and an explanation of one of them. The textbook items explain why Shahabad tile powder disappears in HCl faster than its pieces, and how the decomposition of hydrogen peroxide can be made faster.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1cr-ratefactors",
      name: "Fast and slow reactions, and five factors",
      intuition:
        "The same reaction can be hurried or slowed. More reactive metals, finer powders, stronger acids and warmer conditions all make it go faster.",
      definition:
        "- Some reactions are **fast**: cooking gas burning on ignition, effervescence when baking soda meets dilute acid, a white precipitate when dilute sulphuric acid is added to barium chloride solution.\n" +
        "- Some are **slow**: rusting of iron, erosion of rocks into soil, alcohol forming from glucose with yeast.\n" +
        "- **Nature of the reactants**: aluminium reacts with dilute hydrochloric acid faster than zinc, because aluminium is more reactive.\n" +
        "- **Size of the particles**: the smaller the particles, the higher the rate. Shahabad tile powder gives CO₂ effervescence with dilute HCl faster than pieces of the same weight.\n" +
        "- **Concentration**: concentrated HCl reacts with CaCO₃ powder faster than dilute HCl; the rate is proportional to the concentration of the reactants.\n" +
        "- **Temperature**: the rate increases as the temperature rises. Lime water does not turn milky before the limestone is heated, because the rate is then zero.\n" +
        "- **Catalyst**: a substance that speeds a reaction up without itself changing (next concept).",
      table: {
        columns: ["Factor", "Example from the chapter", "Faster when"],
        rows: [
          { cells: ["Nature of reactants", "Al and Zn with dilute HCl", "The metal is more reactive (Al)"] },
          {
            cells: ["Size of particles", "Shahabad tile pieces and powder", "The particles are smaller (powder)"],
            pyqExampleId: "4f621664-7b3d-4734-92cb-086107935dcb",
            noteAmber: "The textbook asks why the powder disappears in HCl faster than the pieces.",
          },
          { cells: ["Concentration", "Dilute and concentrated HCl with CaCO₃", "The acid is concentrated"] },
          {
            cells: ["Temperature", "Milk setting into curd", "It is warmer (summer)"],
            pyqExampleId: "f6c40a75-18a8-43b4-997f-a37aa84703ec",
            noteAmber: "Board 2024 asked for the factors and an explanation of any one.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Equal amounts of calcium carbonate powder are added to dilute HCl and to concentrated HCl. In which does the powder disappear faster, and which factor does this show?",
        steps: [
          "Concentrated acid reacts faster than dilute acid.",
          "The two tubes differ only in how much acid is in the same volume, that is, its concentration.",
        ],
        answer: "In concentrated HCl; it shows the effect of concentration",
      },
      practiceSet: [
        { prompt: "Why does milk set into curd faster in summer than in winter?", answer: "The rate of a reaction increases with temperature" },
        { prompt: "Which reacts faster with dilute hydrochloric acid, aluminium or zinc, and why?", answer: "Aluminium, because it is more reactive than zinc" },
        { prompt: "Classify as fast or slow: rusting of an iron article, cooking gas burning on ignition.", answer: "Rusting is slow; burning of cooking gas is fast" },
      ],
      pyqExampleId: "a902fee0-4fa6-4ddf-9278-8578d24ff227",
      traps: [
        {
          title: "Thinking big pieces react faster",
          body: "Pieces and powder of the same weight do not react alike: the powder is faster. Smaller particles mean a higher rate.",
        },
        {
          title: "Listing only four factors",
          body: "The chapter gives five: nature of reactants, size of particles, concentration, temperature and catalyst. Do not leave out the catalyst.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-catalyst",
      name: "Catalyst",
      intuition:
        "A catalyst is a helper that speeds a reaction up and comes out unchanged at the end, so a little of it goes a long way.",
      definition:
        "- **The substance in whose presence the rate of a chemical reaction increases, without causing any chemical change to it, is called a catalyst.**\n" +
        "- Potassium chlorate decomposes slowly on heating, and neither smaller particles nor a higher temperature makes it faster: \\(2\\text{KClO}_3 \\xrightarrow{\\Delta} 2\\text{KCl} + 3\\text{O}_2\\).\n" +
        "- With **manganese dioxide** (MnO₂) it decomposes rapidly, and **no chemical change takes place in MnO₂**.\n" +
        "- Hydrogen peroxide decomposes slowly at room temperature but faster when MnO₂ powder is added.\n" +
        "- In our body, **enzymes** increase the rate of physiological reactions.\n" +
        "- The rate matters in daily life too: food keeps longer in a refrigerator because low temperature slows its decomposition, and a factory profits when its reactions are fast.",
      table: {
        columns: ["Reaction", "Without MnO₂", "With MnO₂"],
        rows: [
          { cells: ["Heating KClO₃ to give O₂", "Slow", "Rapid"] },
          { cells: ["H₂O₂ giving water and O₂", "Slow at room temperature", "Faster"] },
        ],
      },
      selfCheckExample: {
        prompt: "Potassium chlorate gives oxygen only slowly on heating. Of grinding it finer, heating it more strongly and adding MnO₂, which speeds the reaction up?",
        steps: [
          "The chapter notes that neither smaller particles nor a higher temperature increases this rate.",
          "MnO₂ makes potassium chlorate decompose rapidly and is itself unchanged.",
        ],
        answer: "Only adding MnO₂, which acts as a catalyst",
      },
      practiceSet: [
        { prompt: "Does a catalyst undergo a chemical change in the reaction it speeds up?", answer: "No" },
        { prompt: "Name the substances that increase the rate of physiological reactions in our body.", answer: "Enzymes" },
        { prompt: "Why does food stay fresh longer in a refrigerator?", answer: "The low temperature lowers the rate of its decomposition" },
      ],
      pyqExampleId: "9802b196-cb55-42f1-9d8c-970ea34382e1",
      traps: [
        {
          title: "Thinking the catalyst gets used up",
          body: "MnO₂ is left without any chemical change. It is not a reactant, so it is not written among the products either.",
        },
        {
          title: "Assuming heat speeds up every reaction",
          body: "For potassium chlorate a higher temperature alone does not make the decomposition fast; a catalyst does.",
        },
      ],
    },
  ],
};
