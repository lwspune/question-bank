import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PC_REVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "The Print Revolution and Its Impact",
  title: "The Print Revolution and Its Impact",
  oneLineDefinition:
    "The print revolution made books cheap and plentiful, turned a hearing public into a reading public, and spread new ideas and debates that worried the Church and kings.",
  whyItMatters:
    "3 questions, all two-mark answers: two consequences of print culture (2023), two points on the importance of print (2025) and the meaning of gatha geet (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpc-reading-public",
      name: "From a hearing public to a reading public",
      intuition:
        "Before print, a village learnt a story by listening to one person sing or tell it. After print, a family could own the story and read it at home. Listening did not stop: printed songs were still sung aloud.",
      definition:
        "- Printing **cut the cost of books** and the time and labour of making each one, so books flooded the market.\n" +
        "- Earlier, reading was for the **elites**. Common people lived in an **oral culture**: they heard sacred texts read out, ballads recited and folk tales told.\n" +
        "- Now a **reading public** came into being where there had been a **hearing public**.\n" +
        "- Literacy in most European countries stayed low till the twentieth century, so printers published **ballads** and **folk tales** full of pictures. These were sung and recited at village gatherings and in town **taverns**.\n" +
        "- So oral culture entered print, and printed matter was passed on by mouth. The line between the two cultures became blurred.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Ballad (gatha geet)", "A historical account or folk tale in verse, usually sung or recited"] },
          { cells: ["Oral culture", "Knowledge passed on by speaking and listening, not by reading"] },
          { cells: ["Hearing public", "People who heard a story or text together, read out or performed"] },
          { cells: ["Reading public", "People who read books for themselves"] },
          { cells: ["Tavern", "A place where people met to drink, eat, meet friends and exchange news"] },
        ],
      },
      practiceSet: [
        { prompt: "Before print, how did common people come to know sacred texts?", answer: "They heard them read out (oral culture)" },
        { prompt: "Why did printers fill ballads and folk tales with pictures?", answer: "Most people could not read, but they could enjoy pictures and hear the books read out" },
        { prompt: "Where in towns were printed ballads sung and recited?", answer: "In taverns" },
      ],
      pyqExampleId: "ecd2b28d-22d1-4148-8b92-57555035602b",
      traps: [
        {
          title: "The reading public replacing the hearing public",
          body: "The two publics MIXED. Low literacy meant printed ballads and tales were still read aloud to listeners, so the line between oral and reading cultures blurred.",
        },
        {
          title: "Gatha geet as a prose story",
          body: "A gatha geet (ballad) is in VERSE and is sung or recited. Say both parts: a story or history, told in verse.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxpc-print-effects",
      name: "Writing the effects of print in two points",
      intuition:
        "A two-mark answer is two clear points. Each point says what print did and gives one example from the book: a person, a date or a book's name.",
      definition:
        "Two strong points on what print did:\n" +
        "- **Cheaper books, wider readership:** books reached a new reading public, and ideas spread fast to many people.\n" +
        "- **Debate and dissent:** even people who disagreed with those in power could print their ideas and persuade others. Print challenged the authority of the Church and rulers.\n" +
        "Examples to quote:\n" +
        "- **Martin Luther** wrote the **Ninety Five Theses** in **1517**, criticising the Roman Catholic Church. Printed copies spread widely, which led to the **Protestant Reformation**. Luther called printing \"the ultimate gift of God and the greatest one\".\n" +
        "- **Menocchio**, a miller in Italy, read local books and gave his own meaning to the Bible. The Church's inquisition executed him, and from **1558** the Church kept an **Index of Prohibited Books**.\n" +
        "- **Erasmus**, a Latin scholar, feared that printers filled the world with stupid, scandalous and irreligious books, so that even valuable books lost their value.",
      authoredExample: {
        prompt: "Give two reasons why the Roman Catholic Church grew worried about printed books in the sixteenth century.",
        steps: [
          "Point 1: Print spread criticism of the Church. Martin Luther's Ninety Five Theses (1517) were printed and read widely, which split the Church and began the Protestant Reformation.",
          "Point 2: Print let ordinary people form their own views of faith. The miller Menocchio read books and gave a new meaning to the Bible that angered the Church.",
          "Add the result: the Church put strict controls on publishers and booksellers and kept an Index of Prohibited Books from 1558.",
        ],
        answer: "Print spread Luther's attack on the Church and led to the Reformation, and it let people like Menocchio question Church teaching; so the Church began an Index of Prohibited Books in 1558.",
      },
      selfCheckExample: {
        prompt: "Why did the scholar Erasmus fear the printed book? Give two points.",
        steps: [
          "Point 1: So many new books appeared that they made a glut, and Erasmus felt this harmed scholarship.",
          "Point 2: Printers spread stupid, scandalous, irreligious and seditious books, so even valuable books lost their value.",
        ],
        answer: "Too many books harmed scholarship, and bad books made valuable ones lose their value.",
      },
      practiceSet: [
        { prompt: "In which year did Martin Luther write the Ninety Five Theses?", answer: "1517" },
        { prompt: "Who called printing \"the ultimate gift of God and the greatest one\"?", answer: "Martin Luther" },
        { prompt: "From which year did the Roman Church keep an Index of Prohibited Books?", answer: "1558" },
      ],
      pyqExampleId: "aa0822f3-3721-4e0c-b222-1de328dabc95",
      traps: [
        {
          title: "Two points that say the same thing",
          body: "\"Books became cheap\" and \"books cost less\" are one point. Give two different effects: a wider reading public, and new debate that challenged authority.",
        },
        {
          title: "Luther against print",
          body: "Luther PRAISED print, which spread his ideas. It was Erasmus who feared the flood of printed books.",
        },
        {
          title: "Calling Menocchio a priest",
          body: "Menocchio was a MILLER in Italy, a working man who read books and reinterpreted the Bible. That is why his case alarmed the Church.",
        },
      ],
    },
  ],
};
