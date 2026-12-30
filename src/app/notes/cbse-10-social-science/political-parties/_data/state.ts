import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PP_STATE_NOTE: SubtopicNote = {
  subtopicName: "State Parties",
  title: "State Parties",
  oneLineDefinition:
    "State parties, also called regional parties, are the parties the Election Commission recognises at the level of a State.",
  whyItMatters:
    "5 questions, all from board papers. The 2023 paper asked about the role of regional parties and which State a regional party ruled; 2025 asked to match parties with States and symbols.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpp-state-role",
      name: "The role of regional parties",
      intuition:
        "A regional party can carry a State's concern all the way to Delhi, and at times the government there needs its seats.",
      definition:
        "- Most major parties other than the national ones are classed as **State parties**.\n" +
        "- They **need not be regional in ideology or outlook**. The Samajwadi Party and Rashtriya Janata Dal have national level organisation with units in several states.\n" +
        "- Biju Janata Dal, Sikkim Democratic Front, Mizo National Front and Telangana Rashtra Samithi are conscious of their **State identity**.\n" +
        "- Their number and strength grew over three decades, making Parliament more diverse.\n" +
        "- Until 2014 no national party could win a Lok Sabha majority on its own, so national parties formed alliances with them.\n" +
        "- Since 1996 nearly every State party has had a chance to be part of a national coalition government, which has strengthened **federalism and democracy**.",
      formula: {
        label: "Answer on their role",
        latex: "\\text{State voice} \\rightarrow \\text{diverse Parliament} \\rightarrow \\text{coalitions} \\rightarrow \\text{stronger federalism}",
      },
      authoredExample: {
        prompt: "How have State parties changed the way national parties behave? Answer in three points.",
        steps: [
          "Their rise made Parliament politically more diverse.",
          "When no national party could win a majority on its own, national parties had to form alliances with State parties.",
          "State parties then shared power in national coalition governments, which strengthened federalism.",
        ],
        answer: "National parties have had to share power with State parties, which has made Indian democracy more federal.",
      },
      selfCheckExample: {
        prompt: "Is every State party limited to a regional outlook? Give an example.",
        steps: ["State party is a matter of where the party has succeeded.", "Some have all-India organisation, such as the Samajwadi Party."],
        answer: "No. The Samajwadi Party, for example, has units in several states.",
      },
      practiceSet: [
        { prompt: "By what other name are State parties commonly known?", answer: "Regional parties." },
        { prompt: "Name one party from the north-east that is conscious of its State identity.", answer: "The Mizo National Front (or the Sikkim Democratic Front)." },
      ],
      pyqExampleId: "5200324b-2c8e-4153-a740-b257ed3ac448",
      traps: [
        {
          title: "Saying regional parties only weaken the country",
          body: "The NCERT chapter says their place in coalition governments has strengthened federalism and democracy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpp-state-match",
      name: "Parties, their States and symbols",
      intuition:
        "Matching questions give three wrong pairs and one right one. A short table of party, State and symbol settles them.",
      definition:
        "These are taken from the NCERT map of regional parties (position as on 13 April 2018). Learn the State for each, and the symbol where a question may ask it.",
      table: {
        columns: ["Party", "State", "Symbol"],
        rows: [
          {
            cells: ["Telugu Desam Party", "Andhra Pradesh, also Telangana", "Bicycle"],
            noteAmber: "Board 2025 asked for the correct party, symbol and State.",
            pyqExampleId: "c66aeceb-2e6c-48fd-9bbf-4758fa7ee7f4",
          },
          { cells: ["Biju Janata Dal", "Odisha", "Conch"] },
          { cells: ["Maharashtrawadi Gomantak Party", "Goa", "Lion"] },
          { cells: ["Dravida Munnetra Kazhagam", "Tamil Nadu, also Puducherry", "Rising sun"] },
          { cells: ["Rashtriya Janata Dal", "Bihar, also Jharkhand", "Hurricane lamp"] },
          { cells: ["Shiromani Akali Dal", "Punjab", "Weighing scales"] },
          { cells: ["Telangana Rashtra Samithi", "Telangana", "Car"] },
          { cells: ["Samajwadi Party", "Uttar Pradesh", "Bicycle"] },
          { cells: ["All India Forward Bloc", "West Bengal", "Lion"] },
        ],
      },
      selfCheckExample: {
        prompt: "Match: Shiromani Akali Dal, Samajwadi Party, Rashtriya Janata Dal with Uttar Pradesh, Bihar, Punjab.",
        steps: ["The Akali Dal belongs to Punjab and the Samajwadi Party to Uttar Pradesh.", "The Rashtriya Janata Dal belongs to Bihar."],
        answer: "Akali Dal: Punjab; Samajwadi Party: Uttar Pradesh; Rashtriya Janata Dal: Bihar.",
      },
      practiceSet: [
        { prompt: "Which State party's symbol is the weighing scales?", answer: "Shiromani Akali Dal." },
        { prompt: "Which State does the Biju Janata Dal belong to?", answer: "Odisha." },
        { prompt: "What is the symbol of the Telangana Rashtra Samithi on the NCERT map?", answer: "A car." },
      ],
      pyqExampleId: "c66aeceb-2e6c-48fd-9bbf-4758fa7ee7f4",
      traps: [
        {
          title: "Judging a pair by one correct half",
          body: "In a party, symbol and State question, all three must match. A right State with a wrong symbol makes the option wrong.",
        },
        {
          title: "Janata Dal (Secular) and Bihar",
          body: "Janata Dal (Secular) belongs to Karnataka. Bihar goes with the Rashtriya Janata Dal.",
        },
      ],
    },
  ],
};
