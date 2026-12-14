import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CR_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and Rancidity",
  title: "Corrosion and Rancidity: Oxidation in Everyday Life",
  oneLineDefinition:
    "Two everyday effects of oxidation: metals being eaten away by air, moisture and acids, and fats and oils in food turning rancid, with the ways each is slowed down.",
  whyItMatters:
    "7 questions, three of them from the 2026 board papers: define corrosion and rancidity (asked twice) and why silver jewellery turns grey-black. The board also asks on other pages why packets of chips are flushed with nitrogen (2026) and what the coat on copper left in air is (2025). The textbook adds why iron articles are painted.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctscr-corrosion",
      name: "Corrosion",
      intuition:
        "Metals left in the open slowly react with the air, moisture and acids around them. The shiny metal gets covered by a new substance, a rust or a tarnish, and is slowly eaten away. Each metal gets its own coloured coat.",
      definition:
        "- **Corrosion:** when a metal is attacked by substances around it such as moisture, acids, etc., it is said to corrode, and this process is called corrosion.\n" +
        "- **Rusting of iron:** iron articles are shiny when new but get coated with a reddish brown powder when left for some time.\n" +
        "- The black coating on silver and the green coating on copper are other examples of corrosion. Rust is the word for iron only.\n" +
        "- Corrosion damages car bodies, bridges, iron railings, ships and anything made of metal, especially iron.\n" +
        "- Painting iron articles keeps air and moisture away from the surface, so they do not rust.",
      table: {
        columns: ["Metal", "What forms", "Colour"],
        rows: [
          { cells: ["Iron", "Rust", "Reddish brown"] },
          {
            cells: ["Silver", "A coat of silver sulphide", "Black"],
            noteAmber: "Board 2026: silver jewellery turned grey-black because it corrodes in contact with air, moisture and acids, not because it rusts.",
          },
          { cells: ["Copper", "A coat of basic copper carbonate", "Green"], noteAmber: "Board 2025 asked the chemical name and colour of this coat." },
        ],
      },
      practiceSet: [
        { prompt: "Why do we apply paint on iron articles?", answer: "The paint keeps moisture and air away from the iron, so it does not rust" },
        { prompt: "Give two examples of corrosion other than the rusting of iron.", answer: "The black coating on silver; the green coating on copper" },
        { prompt: "Is the rusting of an iron nail a chemical change? Give a reason.", answer: "Yes. A new substance, rust, is formed" },
      ],
      pyqExampleId: "6518fedd-e4d1-4133-97c4-b7bcdba74da5",
      traps: [
        {
          title: "Saying silver or copper rusts",
          body: "Rusting is the corrosion of iron only. Silver tarnishes black and copper turns green; both are corrosion, neither is rust.",
        },
        {
          title: "A definition without what attacks the metal",
          body: "Define corrosion by naming the substances around the metal that attack it: moisture, air and acids. \"The metal gets spoilt\" earns nothing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctscr-rancidity",
      name: "Rancidity",
      intuition:
        "Fried snacks left open for weeks smell and taste stale. The fats and oils in them have reacted with oxygen from the air. Keep oxygen away, or add something that stops the oxidation, and the food stays fresh for longer.",
      definition:
        "- **Rancidity:** when fats and oils are oxidised, they become rancid and their smell and taste change.\n" +
        "- It is an oxidation, so it is slowed by keeping oxygen away from the food or by stopping the oxidation.",
      table: {
        columns: ["Way to slow it", "How it works"],
        rows: [
          { cells: ["Adding antioxidants", "Antioxidants are substances that prevent oxidation"] },
          { cells: ["Keeping food in airtight containers", "Less air reaches the food, so oxidation is slowed"] },
          {
            cells: ["Flushing bags of chips with nitrogen", "Nitrogen is unreactive; it drives out the air, so oxygen cannot oxidise the oil"],
            noteAmber: "Board 2026 asked twice why chips packets are filled with nitrogen gas.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why do chips manufacturers flush bags of chips with nitrogen?", answer: "Nitrogen drives out the oxygen, so the oils in the chips are not oxidised and do not turn rancid" },
        { prompt: "What is an antioxidant?", answer: "A substance added to food containing fats and oils to prevent oxidation" },
        { prompt: "Is rancidity an oxidation or a reduction?", answer: "An oxidation of the fats and oils" },
      ],
      pyqExampleId: "32153651-7648-4968-9afd-9750deaed999",
      traps: [
        {
          title: "Saying nitrogen kills germs",
          body: "Nitrogen is used because it is unreactive and keeps oxygen out. The mark is for \"prevents oxidation of the fats and oils\".",
        },
        {
          title: "Defining rancidity as food going bad",
          body: "The definition needs both parts: fats and oils are OXIDISED, and their smell and taste change.",
        },
      ],
    },
  ],
};
