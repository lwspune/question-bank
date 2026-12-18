import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CR_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and Rancidity",
  title: "Corrosion and Rancidity",
  oneLineDefinition:
    "Two slow oxidations of everyday life: metals eaten away by moisture, air and acids, and the fats and oils in food turning rancid, with the ways to stop each.",
  whyItMatters:
    "7 questions, every one a short note or a definition. Corrosion, or rust, is asked five times (2025 and 2026), usually with two examples and how to prevent it. Rancidity and its prevention is asked twice (2025 and 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utscr-corrosion",
      name: "Corrosion and rusting",
      intuition:
        "A new iron gate shines; a few monsoons later it is covered in flaky brown powder. The metal has reacted with the moisture and oxygen around it and is being eaten away. Silver and copper suffer the same fate, each with its own coloured coat.",
      definition:
        "- **Corrosion:** when a metal is attacked by substances around it, such as moisture, air (oxygen) and acids, its surface is slowly eaten away. This is corrosion.\n" +
        "- **Rusting** is the corrosion of iron. Rust is hydrated iron(III) oxide, Fe₂O₃·xH₂O, a reddish brown flaky substance. Iron rusts only when both air and water are present.\n" +
        "- Corrosion damages car bodies, bridges, iron railings, ships and every object made of metal.\n" +
        "- **Prevention:** painting, oiling, greasing, galvanising (a coat of zinc), chrome plating, and making alloys such as stainless steel.",
      table: {
        columns: ["Metal", "Coat formed", "Colour"],
        rows: [
          { cells: ["Iron", "Rust, hydrated iron(III) oxide", "Reddish brown"] },
          { cells: ["Silver", "Silver sulphide", "Black"] },
          { cells: ["Copper", "Basic copper carbonate", "Green"] },
        ],
      },
      practiceSet: [
        { prompt: "Which two things must both be present for iron to rust?", answer: "Air (oxygen) and water (moisture)" },
        { prompt: "What is galvanising?", answer: "Coating iron or steel with a thin layer of zinc so that it does not rust" },
        { prompt: "Why does a silver spoon turn black when left in the open?", answer: "It reacts with sulphur compounds in the air and gets a black coat of silver sulphide" },
      ],
      pyqExampleId: "5d0b682f-a609-4c6a-90c1-b6d7a6de5d01",
      traps: [
        {
          title: "Saying copper or silver rusts",
          body: "Rust is the word for iron only. Silver turns black and copper turns green: both are corrosion, neither is rusting.",
        },
        {
          title: "A short note with no examples or prevention",
          body: "A two-mark short note on corrosion earns its marks from the definition, two examples with their colours, and two ways to prevent it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscr-rancidity",
      name: "Rancidity",
      intuition:
        "Open a packet of namkeen and forget it for a month: it smells and tastes stale. The oils in it have reacted with the oxygen of the air. Keep the oxygen away, or add something that blocks the reaction, and food lasts longer.",
      definition:
        "- **Rancidity:** when fats and oils are oxidised, they become rancid and their smell and taste change. The food becomes unfit to eat.\n" +
        "- It is an oxidation, so every way to prevent it keeps oxygen away or slows the oxidation.",
      table: {
        columns: ["Way to prevent it", "How it works"],
        rows: [
          { cells: ["Adding antioxidants", "They are substances that prevent oxidation"] },
          { cells: ["Airtight containers", "Less air reaches the food"] },
          { cells: ["Flushing packets of chips with nitrogen", "Nitrogen is unreactive and drives out the oxygen"] },
          { cells: ["Keeping food in a refrigerator", "The low temperature slows the oxidation"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are packets of chips filled with nitrogen gas?", answer: "Nitrogen keeps oxygen out, so the oil in the chips is not oxidised and does not turn rancid" },
        { prompt: "What is an antioxidant?", answer: "A substance added to food containing fats and oils to prevent their oxidation" },
        { prompt: "Is rancidity an oxidation or a reduction?", answer: "An oxidation of fats and oils" },
      ],
      pyqExampleId: "b306f735-7f4e-4636-a622-42acac6dec4f",
      traps: [
        {
          title: "\"Food going bad\" as the definition",
          body: "The definition needs the chemistry: the fats and oils are OXIDISED, and their smell and taste change.",
        },
        {
          title: "Saying nitrogen kills germs",
          body: "Nitrogen is used because it is unreactive and pushes out oxygen. The mark is for \"prevents oxidation\".",
        },
      ],
    },
  ],
};
