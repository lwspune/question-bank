import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_SP_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Game Materials and Toys",
  title: "Game Materials and Toys: Clay Toys, Dolls and Old Books",
  oneLineDefinition:
    "What toys are, the clay toys found in excavations, and the old books that mention dolls and games: Mrichchhakatika, Kathasaritsagara and the Thaki dolls of Maharashtra.",
  whyItMatters:
    "Five questions, three of them from board papers: the reason \"toys can tell us about history\" in 2022 and 2024, and a wrong pair on books and dolls in 2026. Learn each book with what it describes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshsp-toys-books",
      name: "Dolls and games in old books",
      intuition:
        "Toys are so old that writers of plays and stories mentioned them. Each book in this chapter is remembered for one thing, so learn them as pairs.",
      definition:
        "**Dolls are mentioned in ancient Indian literature.**\n" +
        "- A Sanskrit play by **Shudraka** is named **Mrichchhakatika**, which means **a clay cart**.\n" +
        "- **Kathasaritsagara** has very interesting descriptions of games and toys, including **flying dolls**: on pressing a key some dolls used to fly, some used to dance and some used to make sounds.\n" +
        "- India has **regional traditions** of making dolls. The **wooden dolls made in Maharashtra** were known as **Thaki**.\n\n" +
        "Two more pairs the board joins to these: **Maza Pravas** by Vishnubhat Godse describes the **daily schedule of Lakshmibai**, the Queen of Jhansi, and **Shatkar** was a **sports magazine**.",
      table: {
        columns: ["Book or name", "What it is about"],
        rows: [
          { cells: ["Mrichchhakatika (Shudraka)", "Sanskrit play; the name means a clay cart"] },
          { cells: ["Kathasaritsagara", "Games and toys, with flying dolls"] },
          { cells: ["Thaki", "Wooden dolls made in Maharashtra"], pyqExampleId: "b134ba4d-633d-447e-9423-5b139662794e" },
          { cells: ["Maza Pravas (Vishnubhat Godse)", "Daily schedule of Lakshmibai, the Queen of Jhansi"] },
          { cells: ["Shatkar", "A sports magazine of some years ago"] },
        ],
      },
      pyqExampleId: "33a7d1d3-6ed3-4543-bf7c-9559199c37bd",
      selfCheckExample: {
        prompt: "Which book describes dolls that flew, danced or made sounds when a key was pressed?",
        steps: [
          "The book with very interesting descriptions of games and toys is Kathasaritsagara.",
          "It describes flying dolls worked by pressing a key.",
        ],
        answer: "Kathasaritsagara.",
      },
      practiceSet: [
        { prompt: "Who wrote the Sanskrit play Mrichchhakatika?", answer: "Shudraka" },
        { prompt: "What does the name Mrichchhakatika mean?", answer: "A clay cart" },
        { prompt: "Who wrote Maza Pravas?", answer: "Vishnubhat Godse" },
      ],
      traps: [
        {
          title: "The ivory doll is from Pompeii, not from a play",
          body: "Mrichchhakatika means **a clay cart**. The **ivory doll** made by Indian craftsmen was found at **Pompeii** in Italy. Do not mix the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshsp-ancient-toys",
      name: "Toys and game materials in ancient India",
      intuition:
        "A toy is made for a child, but it outlives the child by centuries. A clay toy dug out of the ground tells us how people made things and what they played with.",
      definition:
        "**Toys** are the means and equipment for the **entertainment and education of children**.\n" +
        "- **Clay toys** have been found in **archaeological excavations**. They were fashioned either **by hand** or by using **moulds**.\n" +
        "- Ancient Indian literature and epics mention games such as **dice (dyut), wrestling, horse and chariot races and chess**, so the equipment for these games is equally old.\n" +
        "- Dolls appear in old books (Mrichchhakatika, Kathasaritsagara), and Maharashtra had its wooden **Thaki** dolls.\n\n" +
        "**Why toys tell us about history:** they throw light on **history and technological development**, and give a glimpse of **religious and cultural traditions**. The book's examples are the clay toys of excavations, the model forts of Diwali and the ivory doll of Pompeii (next page).",
      table: {
        columns: ["Evidence", "What it tells us"],
        rows: [
          { cells: ["Clay toys from excavations", "Made by hand or in moulds: the skill and technology of the time"] },
          { cells: ["Games in literature and epics", "Dice, wrestling, horse and chariot races and chess were played long ago"] },
          { cells: ["Regional dolls such as Thaki", "Local traditions of making dolls"] },
          { cells: ["Toys found far from home", "Cultural contacts between nations"], noteAmber: "Board 2022 and 2024 asked why toys can tell us about history." },
        ],
      },
      pyqExampleId: "7db625a2-78fd-4201-b1aa-da211df9d216",
      selfCheckExample: {
        prompt: "In what two ways were the clay toys found in excavations made?",
        steps: [
          "The book says clay toys were fashioned either by hand or by using moulds.",
        ],
        answer: "By hand, or by using moulds.",
      },
      practiceSet: [
        { prompt: "Define toys.", answer: "The means and equipment for the entertainment and education of children" },
        { prompt: "Where have clay toys been found?", answer: "In archaeological excavations" },
        { prompt: "What two things can toys throw light on?", answer: "History and technological development" },
      ],
      traps: [
        {
          title: "Use the book's own examples",
          body: "In \"toys can tell us about history\", build the answer on the book's evidence: **clay toys** from excavations, the **Diwali model forts** of Maharashtra and the **ivory doll of Pompeii** with its Indo-Roman trade. General lines about toys earn little without these.",
        },
      ],
    },
  ],
};
