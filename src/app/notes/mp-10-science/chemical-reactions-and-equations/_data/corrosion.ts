import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CR_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and Rancidity",
  title: "Corrosion and Rancidity",
  oneLineDefinition:
    "Two slow oxidations seen at home: a metal eaten away by moisture, air and acids, and fats and oils in food that turn rancid, with the ways to stop each one.",
  whyItMatters:
    "1 question, from the 2023 paper: why bags of potato chips are filled with nitrogen gas, asked as the OR of Question 17. The answer rests on rancidity, so learn what rancidity is and every way of slowing it. None of this chapter's MP questions from 2023 to 2026 asks about corrosion, but it sits in the same section of the book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtscr-rancid",
      name: "Rancidity and how to prevent it",
      intuition:
        "A packet of namkeen left open for weeks smells and tastes stale. The oil in it has reacted with oxygen from the air. Every way of keeping food fresh either keeps the oxygen out or slows its reaction with the oil.",
      definition:
        "- **Rancidity:** when fats and oils are oxidised, they become rancid, and their smell and taste change.\n" +
        "- **Antioxidants** are substances that prevent oxidation. They are added to foods that contain fats and oils.\n" +
        "- Keeping food in airtight containers slows down oxidation.\n" +
        "- Makers of chips flush the bags with an unreactive gas such as nitrogen, so that the chips are not oxidised.",
      table: {
        columns: ["Way to slow rancidity", "Why it works"],
        rows: [
          { cells: ["Adding antioxidants to the food", "They prevent the oxidation of fats and oils"] },
          { cells: ["Storing food in airtight containers", "Little fresh air, and so little oxygen, reaches the food"] },
          { cells: ["Flushing the bag with nitrogen gas", "Nitrogen is unreactive and takes the place of oxygen"] },
        ],
      },
      practiceSet: [
        { prompt: "What is rancidity?", answer: "The oxidation of fats and oils in food, which changes their smell and taste" },
        { prompt: "What are antioxidants, and why are they added to foods with fats and oils?", answer: "Substances that prevent oxidation; they stop the fats and oils from turning rancid" },
        { prompt: "Why does fried food kept in an airtight box stay fresh longer than food left open?", answer: "Less oxygen reaches it, so the oils are oxidised more slowly" },
      ],
      pyqExampleId: "b8cf5ab2-ee60-4f25-b22b-3d8ee905b3c2",
      traps: [
        {
          title: "Giving \"food goes bad\" as the answer",
          body: "An examiner looks for the reason: oxygen of the air reacts with the oil in the food. Write the word oxidised, and say that the smell and taste go off.",
        },
        {
          title: "Saying nitrogen kills germs",
          body: "Nitrogen is used because it is unreactive and keeps oxygen away from the oil. Germs are not the reason.",
        },
        {
          title: "Calling rancidity a reduction",
          body: "Rancidity is an oxidation: the oils gain oxygen. That is why every way of preventing it keeps oxygen out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtscr-rust",
      name: "Corrosion and rusting of iron",
      intuition:
        "A new iron gate is shiny. After a few rainy seasons it is covered with a reddish brown powder. The iron has reacted with the moisture and the air around it, and its surface is slowly eaten away. Other metals tarnish too: silver turns black and copper turns green.",
      definition:
        "- **Corrosion:** when a metal is attacked by substances around it, such as moisture and acids, it is said to corrode. The process is corrosion.\n" +
        "- **Rusting** is the corrosion of iron: a reddish brown coat forms. It needs both air and moisture.\n" +
        "- Silver gets a black coat and copper a green coat when left in the open.\n" +
        "- Corrosion damages car bodies, bridges, iron railings, ships and all objects made of metals, specially iron.\n" +
        "- Painting, oiling or greasing iron keeps air and moisture away and so prevents rusting.",
      formula: {
        label: "Rusting in words",
        latex: "\\text{iron} + \\text{oxygen (air)} + \\text{water (moisture)} \\rightarrow \\text{rust}",
      },
      authoredExample: {
        prompt: "Write a short note on corrosion, with two examples.",
        steps: [
          "Definition: a metal attacked by substances around it, such as moisture and acids, is slowly eaten away. This is corrosion.",
          "Example 1: iron gets a reddish brown coat of rust in moist air.",
          "Example 2: silver articles turn black and copper articles turn green when left in the open.",
          "Harm and prevention: it damages bridges, railings and ships; painting or oiling iron keeps air and water away.",
        ],
        answer: "Corrosion is the slow eating away of a metal by moisture, air and acids, for example rusting of iron and the black coat on silver; painting or oiling prevents it",
      },
      selfCheckExample: {
        prompt: "Why are iron grills painted before they are fixed on windows?",
        steps: [
          "Iron rusts only when air and moisture both reach it.",
          "A coat of paint keeps both away from the iron surface.",
        ],
        answer: "The paint keeps air and moisture off the iron, so it does not rust",
      },
      practiceSet: [
        { prompt: "Name the process in which iron gets a reddish brown coat.", answer: "Rusting, the corrosion of iron" },
        { prompt: "What colour is the coat formed on copper left in moist air for a long time?", answer: "Green" },
        { prompt: "Which two things must both reach iron for it to rust?", answer: "Air (oxygen) and moisture (water)" },
      ],
      traps: [
        {
          title: "Saying silver or copper rusts",
          body: "Rust is the word for iron alone. Silver turning black and copper turning green are corrosion, not rusting.",
        },
        {
          title: "Thinking only air is needed",
          body: "Iron kept in dry air does not rust, and neither does iron under water with no air. Rusting needs both together.",
        },
      ],
    },
  ],
};
