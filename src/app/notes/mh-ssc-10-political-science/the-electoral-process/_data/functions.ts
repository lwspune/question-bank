import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_EP_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "Functions of Election Commission",
  title: "Functions of Election Commission: Five Duties and the Roles in an Election",
  oneLineDefinition:
    "The Election Commission prepares the voters list, decides the election programme, scrutinises candidates' applications, recognises parties and resolves election disputes.",
  whyItMatters:
    "Four questions, all from the textbook exercise: explain the functions, two true or false items (who fixes the election stages, re-election in a constituency) and a picture of the roles of the Commission, voters and parties. The board asks the same functions as a chart, on the Election Commission page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspep-five-functions",
      name: "The five functions",
      intuition:
        "Think of an election from start to end: someone must list the voters, set the dates, check the candidates, recognise the parties and settle any quarrel. The Election Commission does all five.",
      definition:
        "**(1) Preparing the voters list:** every Indian citizen who has completed **18 years** has a right to vote, but the name must be in the **voters list**. The Commission prepares the list of eligible voters, **updates** it and **includes new voters**. It also has the authority to **issue identity cards** to voters.\n\n" +
        "**(2) Deciding the timetable and programme of elections:** the conduct of elections is entirely the Commission's responsibility. It decides **when** to hold elections and **in how many stages** in every state.\n\n" +
        "**(3) Scrutiny of the applications of candidates:** parties select candidates and some contest **independently**. All of them fill applications with information about themselves. The Commission **scrutinises** them and allows the **eligible** candidates to contest.\n\n" +
        "**(4) Giving recognition to political parties:** India has a **multiparty system** and new parties keep forming, often after **splits**. All parties must be **recognised** by the Commission, which can also **derecognise** a party. It **allots election symbols**.\n\n" +
        "**(5) Resolving disputes relating to elections:** the Commission settles disputes that arise. So **declaring a candidate disqualified** or **conducting re-election in a particular constituency** is its responsibility.",
      table: {
        columns: ["Function", "What the Commission does"],
        rows: [
          { cells: ["Voters list", "Prepares and updates it, adds new voters, issues identity cards"] },
          { cells: ["Timetable and programme", "Decides when and in how many stages elections are held"], pyqExampleId: "44ee5bfd-95db-444d-86cf-5906eea13916" },
          { cells: ["Scrutiny of applications", "Checks candidates' applications, allows the eligible to contest"] },
          { cells: ["Recognition of parties", "Recognises or derecognises parties, allots symbols"] },
          { cells: ["Resolving disputes", "Declares a candidate disqualified or holds re-election in a constituency"], pyqExampleId: "ec9d0cad-dc07-4e27-84f6-2331e141ee72" },
        ],
      },
      pyqExampleId: "af55dc0b-29e6-42b1-b4e6-a72f97c99486",
      selfCheckExample: {
        prompt: "A polling dispute arises in one constituency. Under which function can the Election Commission hold the election there again?",
        steps: [
          "Resolving disputes relating to elections is the Commission's fifth function.",
          "Under it the Commission can declare a candidate disqualified or conduct re-election in a particular constituency.",
        ],
        answer: "Under resolving disputes relating to elections; it can conduct re-election in that constituency.",
      },
      practiceSet: [
        { prompt: "At what age does an Indian citizen get the right to vote?", answer: "On completing 18 years" },
        { prompt: "Which document can the Election Commission issue to voters?", answer: "An identity card" },
        { prompt: "Can the Election Commission take away the recognition of a political party?", answer: "Yes, it can derecognise a party" },
        { prompt: "What does the Election Commission allot to political parties?", answer: "Election symbols" },
      ],
      traps: [
        {
          title: "Recognition includes derecognition and symbols",
          body: "Under the fourth function, write that the Commission **recognises** parties, can **derecognise** them and **allots symbols**. Recognition alone is an incomplete point.",
        },
        {
          title: "Re-election is a dispute power",
          body: "Re-election in a particular constituency comes under **resolving disputes relating to elections**, not under the timetable function.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspep-roles",
      name: "Roles of the Commission, voters and parties",
      intuition:
        "An election works only when all three players do their part: the Commission runs it, voters take part, and parties play by the rules.",
      definition:
        "**Role of the Election Commission:** prepare and update the voters list, decide the programme, scrutinise applications, recognise parties and allot symbols, resolve disputes, and lay down the **code of conduct**.\n\n" +
        "**Role of the voters:**\n" +
        "- Get their name in the **voters list** (a special campaign and the **National Voter's Day** create awareness about registration).\n" +
        "- **Vote**: voting is our **duty as well as a responsibility**.\n" +
        "- Follow the **code of conduct**, which also applies to voters.\n\n" +
        "**Role of political parties and their candidates:**\n" +
        "- Select candidates, who fill applications giving information about themselves.\n" +
        "- Get **recognised** and receive an **election symbol**.\n" +
        "- Keep their **official representatives present** at voting and counting.\n" +
        "- Follow the code of conduct and **help the Commission control violence**.",
      table: {
        columns: ["Who", "Role in the process of elections"],
        rows: [
          { cells: ["Election Commission", "Runs the whole process and lays down the code of conduct"] },
          { cells: ["Voters", "Register in the voters list, vote as a duty, follow the code of conduct"] },
          { cells: ["Political parties and candidates", "Select candidates, file applications, follow the code, help control violence"] },
        ],
      },
      pyqExampleId: "ed3c5910-637f-4d24-b8d2-c9d82b5800fd",
      selfCheckExample: {
        prompt: "Name two things a voter must do in the process of elections.",
        steps: [
          "To exercise the right to vote, the voter's name must be in the voters list.",
          "The book calls voting our duty as well as a responsibility.",
        ],
        answer: "Get the name entered in the voters list, and cast the vote as a duty and a responsibility.",
      },
      practiceSet: [
        { prompt: "Which day is celebrated to create awareness about voter registration?", answer: "The National Voter's Day" },
        { prompt: "The book calls voting two things. What are they?", answer: "Our duty as well as a responsibility" },
        { prompt: "Whom should all political parties help to control violence during elections?", answer: "The Election Commission" },
      ],
      traps: [
        {
          title: "Fill every branch of the picture",
          body: "The picture has three branches. Write at least two points under **each**: the Commission, the voters, and the parties with their candidates. A branch left empty loses its marks.",
        },
      ],
    },
  ],
};
