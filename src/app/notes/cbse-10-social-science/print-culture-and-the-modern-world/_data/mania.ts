import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_MANIA_NOTE: SubtopicNote = {
  subtopicName: "The Reading Mania",
  title: "The Reading Mania",
  oneLineDefinition:
    "Rising literacy in the seventeenth and eighteenth centuries produced a craze for reading, new kinds of popular books and ideas that fed into the French Revolution.",
  whyItMatters:
    "11 questions, 10 of them from board papers. The French Revolution and print was asked in 2023, 2025 and 2026. A source passage by Mercier came in 2024 and new types of writing in 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxpc-new-readers",
      name: "Literacy and new kinds of popular reading",
      intuition:
        "More schools meant more readers, and printers rushed to give each kind of reader something cheap.",
      definition:
        "- Churches set up village schools. By the end of the eighteenth century, literacy was **60 to 80 per cent** in some parts of Europe.\n" +
        "- Pedlars sold little books: **almanacs** (ritual calendars), ballads, folk tales.\n" +
        "- England had **penny chapbooks** sold by **chapmen**; France had the low priced **Bibliotheque Bleue**, on poor paper in blue covers.\n" +
        "- Also **romances** of four to six pages and **histories** (stories of the past).\n" +
        "- The **periodical press** grew from the early eighteenth century, mixing news with entertainment.\n" +
        "- Ideas of **Newton, Paine, Voltaire and Rousseau** reached ordinary readers.",
      table: {
        columns: ["Kind of print", "What it was"],
        rows: [
          {
            cells: ["Chapbooks", "Pocket size books sold by travelling pedlars for a penny"],
            noteAmber: "Board 2025 asked how print led to new types of writing.",
            pyqExampleId: "7c5ae1be-8ab1-4af4-9d29-4694ff1739e6",
          },
          { cells: ["Bibliotheque Bleue", "Cheap French books bound in blue covers"] },
          { cells: ["Almanac", "Yearly book of sun, moon, tides, eclipses and daily matters"] },
          { cells: ["Periodicals", "News of wars and trade with entertainment"] },
        ],
      },
      practiceSet: [
        { prompt: "Who set up schools that spread literacy in European villages?", answer: "Churches of different denominations" },
        { prompt: "What did James Lackington note in 1791?", answer: "That book sales had risen greatly and even poor country people listened to tales read by their children" },
      ],
      pyqExampleId: "7c5ae1be-8ab1-4af4-9d29-4694ff1739e6",
      traps: [
        {
          title: "Chapbooks placed in France",
          body: "Penny chapbooks are England; Bibliotheque Bleue is France.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-mercier",
      name: "Mercier and the hope that books would end despotism",
      intuition:
        "Some writers believed that once people read and reasoned, no tyrant could keep them quiet.",
      definition:
        "- By the mid eighteenth century many believed books spread **progress and enlightenment** and would bring a time of reason.\n" +
        "- **Louise-Sebastien Mercier**, a French novelist, called the printing press the most powerful engine of progress.\n" +
        "- He said public opinion would sweep away despotism and told tyrants to **tremble** before the virtual writer.\n" +
        "- In his novels heroes are changed by reading.\n" +
        "- **For the passage:** read lines and quote the image (thirst and water, the unnoticed clock, the dim lamp).",
      formula: {
        label: "Source passage method",
        latex: "\\text{find the line} \\rightarrow \\text{say what it shows} \\rightarrow \\text{add one link to reason or change}",
      },
      authoredExample: {
        prompt: "Why did many in eighteenth century Europe think print would end despotism? (3 marks)",
        steps: [
          "Books spread the writings of thinkers who asked people to use reason rather than custom.",
          "These writings questioned the sacred authority of the Church and the unchecked power of the state.",
          "Readers who learned to judge for themselves would no longer accept tyranny.",
        ],
        answer: "Print spread reason and criticism that weakened blind obedience",
      },
      selfCheckExample: {
        prompt: "What is despotism?",
        steps: ["A system where one person holds absolute power without legal or constitutional checks."],
        answer: "Rule by one person with absolute, unchecked power",
      },
      practiceSet: [
        { prompt: "Which phrase did Mercier use to warn tyrants?", answer: "Tremble, therefore, tyrants of the world" },
        { prompt: "What happens to the heroes of many of his novels?", answer: "Reading transforms them and makes them enlightened" },
      ],
      pyqExampleId: "4de28b9a-acaa-42a3-9bad-91cc3b16e80c",
      traps: [
        {
          title: "Mercier mixed up with a ruler",
          body: "He was a novelist in eighteenth century France, a champion of print.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-revolution",
      name: "Did print cause the French Revolution?",
      intuition:
        "Print did not fire a single shot. It gave people new ideas, a habit of arguing and pictures that made the king look foolish.",
      definition:
        "- **First:** print popularised **Enlightenment thinkers** like Voltaire and Rousseau, who attacked tradition, superstition and despotism.\n" +
        "- **Second:** it created a culture of **dialogue and debate**; all values and institutions were discussed again.\n" +
        "- **Third:** by the **1780s**, literature and cartoons mocked the **royalty** and showed the common people suffering; it circulated underground.\n" +
        "- **Balance:** people also read royal and Church propaganda. Print did not directly shape minds, but it opened the possibility of thinking differently.",
      formula: {
        label: "A 5 mark answer set out",
        latex: "\\text{Enlightenment ideas} + \\text{debate culture} + \\text{mockery of royalty} + \\text{a balancing line}",
      },
      authoredExample: {
        prompt: "Why can we not say that print directly shaped the minds of French readers? (3 marks)",
        steps: [
          "People did not read only Voltaire and Rousseau; they also met royal and Church propaganda.",
          "They did not absorb everything: they accepted some ideas, rejected others and read things in their own way.",
          "What print did was open the possibility of thinking differently.",
        ],
        answer: "Readers chose and interpreted, so print opened minds without controlling them",
      },
      selfCheckExample: {
        prompt: "Name the two kinds of propaganda readers also met besides the ideas of the thinkers.",
        steps: ["Monarchical propaganda and Church propaganda."],
        answer: "Royal and Church propaganda",
      },
      practiceSet: [
        { prompt: "How did underground literature of the 1780s treat the royal family?", answer: "It mocked them and criticised their morality" },
        { prompt: "What did print do to the authority of the Church according to Enlightenment writers' readers?", answer: "It weakened its sacred authority by making them question it" },
      ],
      pyqExampleId: "7896b757-a51a-43d6-9dac-fe9ca4ba2f74",
      traps: [
        {
          title: "Print written as the only cause",
          body: "Add that people interpreted what they read in their own way and met other views too.",
        },
      ],
    },
  ],
};
