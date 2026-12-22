import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PC_MANIA_NOTE: SubtopicNote = {
  subtopicName: "The Reading Mania",
  title: "The Reading Mania",
  oneLineDefinition:
    "As literacy rose in seventeenth and eighteenth-century Europe, people wanted books of every kind, and printed ideas of reason helped create the conditions for the French Revolution.",
  whyItMatters:
    "3 questions: how print influenced the French Revolution (2024, two marks), an MCQ on who called the printing press the most powerful engine of progress (2024), and the meaning of almanac (2026, two marks).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpc-popular-reading",
      name: "Almanacs, chapbooks and other cheap books",
      intuition:
        "Once more villagers could read, sellers walked from village to village with small, cheap books, the way a hawker brings snacks to your door. Calendars, songs, stories and news all became something to buy.",
      definition:
        "- Through the seventeenth and eighteenth centuries **literacy rose** in most of Europe. Churches set up village schools for peasants and artisans. By the end of the eighteenth century literacy in some parts of Europe was **60 to 80 per cent**.\n" +
        "- People wanted books, and printers made more and more: a **reading mania**.\n" +
        "- Booksellers sent **pedlars** round the villages with little books for sale.\n" +
        "- The **periodical press** grew from the early eighteenth century: newspapers and journals mixed current affairs with entertainment.\n" +
        "- The ideas of scientists like **Isaac Newton** and thinkers like **Thomas Paine, Voltaire and Rousseau** reached many more readers.",
      table: {
        columns: ["Printed item", "What it was"],
        rows: [
          { cells: ["Almanac", "An annual publication: the movements of the sun and moon, timing of full tides and eclipses, and much else of use in everyday life (a ritual calendar)"] },
          { cells: ["Chapbook (England)", "A pocket-size book sold for a penny by pedlars called chapmen, so even the poor could buy it"] },
          { cells: ["Bibliotheque Bleue (France)", "Low-priced small books on poor quality paper, bound in cheap blue covers"] },
          { cells: ["Romances and histories", "Romances of four to six pages; histories were stories about the past"] },
          { cells: ["Periodicals", "Newspapers and journals with news of wars and trade plus entertainment"] },
        ],
      },
      practiceSet: [
        { prompt: "Who carried penny chapbooks round England?", answer: "Petty pedlars called chapmen" },
        { prompt: "What colour were the cheap covers of the Bibliotheque Bleue books?", answer: "Blue" },
        { prompt: "By the end of the eighteenth century, how high was literacy in some parts of Europe?", answer: "60 to 80 per cent" },
      ],
      pyqExampleId: "f3f275e9-46c5-4e3b-9bbe-deea970651ed",
      traps: [
        {
          title: "An almanac as a storybook",
          body: "An almanac is a YEARLY calendar of useful facts: the sun and moon, tides and eclipses. A chapbook is the cheap storybook.",
        },
        {
          title: "Chapbooks in France",
          body: "Penny chapbooks belong to ENGLAND. The French cheap books were the Bibliotheque Bleue, in blue covers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxpc-french-revolution",
      name: "Print and the French Revolution in points",
      intuition:
        "A revolution needs people who first learn to doubt. Books and cartoons taught French readers to question the Church and the king, long before anyone marched.",
      definition:
        "Historians give **three arguments** that print created the conditions for the French Revolution:\n" +
        "- **Ideas of the Enlightenment:** print spread the writings of thinkers like **Voltaire and Rousseau**, who attacked tradition, superstition and despotism and asked that everything be judged by reason.\n" +
        "- **A culture of dialogue and debate:** readers re-examined all values, norms and institutions, and new ideas of social revolution came up.\n" +
        "- **Literature mocking the royalty:** by the 1780s books, cartoons and caricatures showed the monarchy lost in pleasure while common people suffered. This spread hostile feeling against the king.\n" +
        "**The book's caution:** people also read royal and Church propaganda and did not believe everything. Print did not directly shape their minds, but it opened the possibility of thinking differently.\n" +
        "**Mercier**, an eighteenth-century French novelist, said: \"The printing press is the most powerful engine of progress and public opinion is the force that will sweep despotism away.\"",
      authoredExample: {
        prompt: "Why did some people in eighteenth-century Europe believe that print would bring enlightenment and end despotism? Give two points.",
        steps: [
          "Point 1: By the mid-eighteenth century many believed books spread progress and could free society from despotism and tyranny, bringing a time when reason would rule.",
          "Point 2: Writers such as Louise-Sebastien Mercier showed heroes changed by reading, and he warned rulers: \"Tremble, therefore, tyrants of the world! Tremble before the virtual writer!\"",
        ],
        answer: "Books were seen as carriers of reason that could free people from tyranny, and writers like Mercier said the printed word would make tyrants tremble.",
      },
      selfCheckExample: {
        prompt: "Did print directly turn French readers against the king? Explain the historians' caution in two points.",
        steps: [
          "Point 1: Readers of Voltaire and Rousseau also read royal and Church propaganda, so they met many views.",
          "Point 2: They accepted some ideas and rejected others. Print did not directly shape their minds, but it opened the possibility of thinking differently.",
        ],
        answer: "No: people read many kinds of books and chose what to accept, so print only opened the possibility of thinking differently.",
      },
      practiceSet: [
        { prompt: "Name two Enlightenment thinkers whose writings were widely read in France.", answer: "Voltaire and Rousseau" },
        { prompt: "Who wrote \"Tremble, therefore, tyrants of the world!\"?", answer: "Louise-Sebastien Mercier" },
        { prompt: "What is despotism?", answer: "Rule by one person with absolute power, not checked by laws or a constitution" },
      ],
      pyqExampleId: "7884e35d-dc21-48e1-8209-a65c3b3efa37",
      traps: [
        {
          title: "Mercier as a printer",
          body: "Mercier was a NOVELIST in eighteenth-century France, not a printer or a reformer of the Church. Gutenberg, Luther and Erasmus are the usual wrong options.",
        },
        {
          title: "Print as the only cause",
          body: "Do not write that print alone caused the revolution. The book says print created the conditions and opened the possibility of thinking differently.",
        },
      ],
    },
  ],
};
