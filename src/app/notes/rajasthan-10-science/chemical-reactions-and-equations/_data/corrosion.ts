import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CR_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and Rancidity",
  title: "Corrosion and Rancidity",
  oneLineDefinition:
    "Corrosion is a metal slowly eaten away by moisture, air and acids around it; rancidity is fats and oils in food going stale when they are oxidised.",
  whyItMatters:
    "1 question: a 2023 MCQ asked the name of the process that puts a black coating on silver. Rancidity has not been asked in these papers yet, but it is the other half of the same section of the book, so learn its meaning and the ways to slow it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtscr-corrode",
      name: "Corrosion: rusting, and the coats on silver and copper",
      intuition:
        "Metals left in the open do not stay shiny. Iron gets a reddish brown powder, silver goes black and copper goes green. In each case the metal has reacted with things in the air around it, and the surface is slowly eaten away.",
      definition:
        "- **Corrosion:** when a metal is attacked by substances around it, such as moisture and acids, it is said to corrode. The process is corrosion.\n" +
        "- **Rusting** is the corrosion of iron: a reddish brown coating forms on it.\n" +
        "- The **black coating on silver** and the **green coating on copper** are other examples of corrosion.\n" +
        "- Corrosion causes damage to car bodies, bridges, iron railings, ships and all objects made of metals, specially iron. Replacing damaged iron costs a lot of money every year.",
      formula: {
        label: "Corrosion in words",
        latex: "\\text{metal} + \\text{substances around it (moisture, air, acids)} \\rightarrow \\text{a coating that eats the metal away}",
      },
      authoredExample: {
        prompt: "Name the process and give the colour of the coating in each case: (a) an old iron bucket, (b) a copper vessel kept for months in moist air.",
        steps: [
          "(a) Iron is attacked by moisture and air and gets a reddish brown coating. This is rusting, the corrosion of iron.",
          "(b) Copper slowly gets a green coating. This is also corrosion.",
        ],
        answer: "(a) Rusting, reddish brown; (b) corrosion, green",
      },
      selfCheckExample: {
        prompt: "Why do iron bridges and railings need repairs from time to time?",
        steps: [
          "Iron in the open is attacked by moisture and air.",
          "It rusts, and the rust slowly eats the metal away.",
        ],
        answer: "Iron corrodes (rusts) in moist air, which weakens the bridge or railing",
      },
      practiceSet: [
        { prompt: "What colour is the coating formed on iron when it rusts?", answer: "Reddish brown" },
        { prompt: "What colour does copper become after a long time in moist air?", answer: "Green" },
        { prompt: "Give two things made of iron that are damaged by corrosion.", answer: "Any two: car bodies, bridges, iron railings, ships" },
      ],
      pyqExampleId: "af24e105-f4f1-4964-a433-25e0482e4790",
      traps: [
        {
          title: "Calling every corrosion rusting",
          body: "Rusting is the word for iron only. The black coat on silver and the green coat on copper are corrosion, but not rusting.",
        },
        {
          title: "Picking rancidity for a metal",
          body: "Rancidity happens to fats and oils in food. A change on the surface of a metal is corrosion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtscr-rancidity",
      name: "Rancidity and keeping food fresh",
      intuition:
        "Leave a bowl of fried snacks open for some days and it smells and tastes off. The oil in the snacks has reacted with oxygen of the air. Every way of keeping such food fresh stops oxygen from reaching the oil or slows the reaction.",
      definition:
        "- **Rancidity:** when fats and oils are oxidised, they become rancid and their smell and taste change.\n" +
        "- **Antioxidants** are substances that prevent oxidation. They are added to foods that contain fats and oils.\n" +
        "- Storing food in **airtight containers** slows down oxidation.\n" +
        "- Makers of chips flush the bags with a gas such as **nitrogen**, so the chips are not oxidised.",
      authoredExample: {
        prompt: "Give two ways of slowing down rancidity and explain each in one line.",
        steps: [
          "Add antioxidants: they prevent the oxidation of the fats and oils.",
          "Keep the food in an airtight container: little oxygen reaches it, so oxidation is slow.",
        ],
        answer: "Adding antioxidants and storing in airtight containers; both slow the oxidation of fats and oils",
      },
      selfCheckExample: {
        prompt: "Why are packets of chips filled with nitrogen gas instead of air?",
        steps: [
          "Air contains oxygen, which oxidises the oil in the chips.",
          "Nitrogen keeps the oxygen out, so the chips stay fresh.",
        ],
        answer: "To keep oxygen away so that the oil in the chips is not oxidised",
      },
      practiceSet: [
        { prompt: "What is rancidity?", answer: "Fats and oils in food becoming oxidised, so that their smell and taste change" },
        { prompt: "What are antioxidants?", answer: "Substances that prevent oxidation, added to foods with fats and oils" },
        { prompt: "Is rancidity an oxidation or a reduction?", answer: "An oxidation" },
      ],
      traps: [
        {
          title: "Saying 'the food goes bad' and stopping there",
          body: "Name the reason: the fats and oils are oxidised by oxygen of the air, and the smell and taste change.",
        },
      ],
    },
  ],
};
