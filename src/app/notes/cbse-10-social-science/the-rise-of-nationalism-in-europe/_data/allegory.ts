import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RE_ALLEGORY_NOTE: SubtopicNote = {
  subtopicName: "Visualising the Nation",
  title: "Visualising the Nation",
  oneLineDefinition:
    "Artists gave each nation a face by painting it as a woman, an allegory: Marianne for France and Germania for Germany, each with symbols that carry a meaning.",
  whyItMatters:
    "A small page of 6 questions, 5 from board papers of 2023, 2025 and 2026, all one-mark items: a match of Germania's attributes, a statement about Marianne that is not true, the meaning of the olive branch and two picture questions. A textbook question asks about both figures.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxre-marianne",
      name: "Allegory and the French Marianne",
      intuition:
        "A king has a face, but a nation does not. So artists drew a woman to stand for the whole country. She was never a real person, which is why any claim that she did something in history is false.",
      definition:
        "- **Allegory:** an abstract idea (such as freedom or envy) shown through a person or thing.\n" +
        "- Nations were portrayed as **female figures** that did not stand for any real woman; they gave the abstract idea of the nation a concrete form.\n" +
        "- In the French Revolution, artists had used such figures for **Liberty** (red cap, broken chain), **Justice** (blindfold and weighing scales) and the Republic.\n" +
        "- **Germania** became the allegory of the German nation.",
      table: {
        columns: ["About Marianne", "Fact"],
        rows: [
          {
            cells: ["Name", "A popular Christian name, to show a people's nation"],
            pyqExampleId: "e58f3ce7-67b2-478e-bebc-a14f7fb83c9b",
            noteAmber: "Board 2023 asked which statement about Marianne is not true: she did not take part in the Revolution.",
          },
          { cells: ["Features", "Taken from Liberty and the Republic: red cap, tricolour, cockade"] },
          { cells: ["Statues", "Set up in public squares to remind people of unity"] },
          { cells: ["Coins and stamps", "Her image was marked on them"] },
        ],
      },
      practiceSet: [
        { prompt: "Which symbols did Marianne share with Liberty and the Republic?", answer: "The red cap, the tricolour and the cockade" },
        { prompt: "How is Justice usually shown?", answer: "As a blindfolded woman holding a pair of weighing scales" },
        { prompt: "Why were statues of Marianne put up in public squares?", answer: "To remind the public of the national symbol of unity and persuade them to identify with it" },
      ],
      pyqExampleId: "e58f3ce7-67b2-478e-bebc-a14f7fb83c9b",
      traps: [
        {
          title: "Marianne treated as a real woman",
          body: "Marianne was an imagined figure. She could not take part in any event.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-germania",
      name: "Germania and the meaning of her symbols",
      intuition:
        "Read the painting like a code. Every object on or around Germania stands for one idea, so learn the pairs and both match questions and picture questions become easy.",
      definition:
        "- **Philip Veit** painted Germania in **1848** on a cotton banner to hang in the Church of St Paul.\n" +
        "- Germania wears a crown of **oak leaves**, since the German oak stands for heroism.\n" +
        "- Lorenz Clasen's painting of **1860** shows Germania guarding the **Rhine**.\n" +
        "- In a picture question, look for the eagle on the breastplate, the oak crown and the sword.",
      table: {
        columns: ["Attribute", "Meaning"],
        rows: [
          {
            cells: ["Broken chains", "Being freed"],
            pyqExampleId: "76e9f837-1708-4778-8bcc-1b5847553db3",
            noteAmber: "Board 2023 asked a match of the attributes and their meanings.",
          },
          { cells: ["Breast-plate with eagle", "Symbol of the German empire: strength"] },
          { cells: ["Crown of oak leaves", "Heroism"] },
          { cells: ["Sword", "Readiness to fight"] },
          {
            cells: ["Olive branch around the sword", "Willingness to make peace"],
            noteAmber: "Board 2025 asked this meaning as an MCQ.",
          },
          { cells: ["Black, red and gold tricolour", "Flag of the liberal-nationalists in 1848, banned by the dukes of the German states"] },
          { cells: ["Rays of the rising sun", "Beginning of a new era"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the crown of oak leaves stand for?", answer: "Heroism" },
        { prompt: "What did the rays of the rising sun show?", answer: "The beginning of a new era" },
        { prompt: "Who painted Germania guarding the Rhine?", answer: "Lorenz Clasen" },
      ],
      pyqExampleId: "76e9f837-1708-4778-8bcc-1b5847553db3",
      traps: [
        {
          title: "Sword and olive branch read together",
          body: "The sword alone stands for readiness to fight. The olive branch around it adds the wish for peace.",
        },
        {
          title: "Germania called Marianne",
          body: "Marianne stands for France. A figure with an eagle breastplate and oak crown is Germania.",
        },
      ],
    },
  ],
};
