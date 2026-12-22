import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PS_STRUGGLES_NOTE: SubtopicNote = {
  subtopicName: "Popular Struggles in Nepal and Bolivia",
  title: "Popular Struggles in Nepal and Bolivia",
  oneLineDefinition:
    "In April 2006 a mass movement in Nepal forced King Gyanendra to give back power to an elected parliament, and in 2000 the people of Cochabamba in Bolivia forced their elected government to cancel the sale of the city's water supply to a multinational company.",
  whyItMatters:
    "1 question, a 2026 MCQ that asked when democracy was restored in Nepal. Learn the year 2006 and the main steps of the Nepal movement, and keep the Bolivia water war beside it, since the two stories are taught together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxps-nepal",
      name: "Nepal's movement for democracy and Bolivia's water war",
      intuition:
        "Think of two struggles in a school. In one, the students fight to get back an elected student council that the principal shut down. In the other, the council exists, but the students protest because it sold the school canteen to an outside company. Nepal was the first kind of fight. Bolivia was the second.",
      definition:
        "**Nepal**\n" +
        "- Nepal won democracy in **1990**, but the king stayed as head of state.\n" +
        "- In **2001** King Birendra was killed in a massacre of the royal family. The new king, **Gyanendra**, did not accept democratic rule.\n" +
        "- In **February 2005** he dismissed the Prime Minister and dissolved the elected Parliament.\n" +
        "- In **April 2006** the **Seven Party Alliance** (SPA) called a four-day strike in Kathmandu. It became an indefinite strike, and the Maoists joined it.\n" +
        "- On **24 April 2006** the king gave in. Girija Prasad Koirala became the interim Prime Minister, and the restored parliament passed laws taking away most of the king's powers. The monarchy itself was later abolished, in **2008**.\n" +
        "**Bolivia**\n" +
        "- Under pressure from the World Bank, the government sold the rights to the water supply of the city of **Cochabamba** to a multinational company, which raised the price of water **four times**.\n" +
        "- In **January 2000** labour, human rights and community leaders called a four-day general strike. The organisation that led the protest was **FEDECOR**.\n" +
        "- After more strikes and police repression, the contract was cancelled in **April 2000** and water supply went back to the city at the old rates. This is called **Bolivia's water war**.",
      table: {
        columns: ["Point", "Nepal", "Bolivia"],
        rows: [
          {
            cells: ["Year of success", "April 2006", "April 2000"],
            pyqExampleId: "e1c53275-d5bc-4143-a0bc-1a0f6300d452",
            noteAmber: "Board 2026 asked when democracy was restored in Nepal.",
          },
          { cells: ["Aim", "Bring back democracy and take power from the king", "Stop the sale of the city's water to a multinational company"] },
          { cells: ["Kind of government faced", "A king who had seized power", "An elected, democratic government"] },
          { cells: ["Who led it", "Seven Party Alliance, joined by the Maoists", "FEDECOR, an alliance of local groups"] },
        ],
      },
      pyqExampleId: "e1c53275-d5bc-4143-a0bc-1a0f6300d452",
      practiceSet: [
        { prompt: "Which king of Nepal dissolved the elected Parliament in February 2005?", answer: "King Gyanendra" },
        { prompt: "Which organisation led the protest against water privatisation in Bolivia?", answer: "FEDECOR" },
        { prompt: "Who became the interim Prime Minister of Nepal after the April 2006 movement?", answer: "Girija Prasad Koirala" },
      ],
      traps: [
        {
          title: "1990 or 2008 for the restoration of democracy",
          body: "Nepal first won democracy in 1990 and abolished the monarchy in 2008. The movement that restored democracy after the king took power was in April 2006, and that is the year the board's MCQ wants.",
        },
        {
          title: "Bolivia fought a king",
          body: "Bolivia already had an elected government. Its people struggled against a decision of that government, not to set up democracy. Nepal's struggle was the one for democracy itself.",
        },
        {
          title: "Swapping the two leaders",
          body: "The Seven Party Alliance belongs to Nepal. FEDECOR belongs to Bolivia. Keep each organisation with its own country.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxps-lessons",
      name: "What the two stories teach about democracy",
      intuition:
        "A river keeps its shape only because water keeps flowing through it. Democracy is the same: it stays alive and grows because ordinary people keep taking part, sometimes on the streets.",
      definition:
        "- **Democracy grows through popular struggles.** Big decisions often come from struggle between those who hold power and those who want a share in it.\n" +
        "- **Conflicts are settled by mass mobilisation.** When the usual institutions such as parliament or courts are not used or do not work, people come out in large numbers.\n" +
        "- **Organisations lead the struggle.** Political parties (the Seven Party Alliance in Nepal) and other groups (FEDECOR in Bolivia) organise people and speak for them.\n" +
        "- Nepal's struggle was to **set up democracy**. Bolivia's was about the **claims of people on an elected government**.",
      authoredExample: {
        prompt: "Write two ways in which the struggles of Nepal and Bolivia were alike.",
        steps: [
          "Both were mass movements: large numbers of ordinary people came out on the streets and went on strike.",
          "Both succeeded: Nepal's king gave power back to parliament, and Bolivia's government cancelled the water contract.",
          "In both, organisations led the people: the Seven Party Alliance in Nepal and FEDECOR in Bolivia.",
        ],
        answer: "Both were successful mass struggles, and in both organisations led the people",
      },
      selfCheckExample: {
        prompt: "How was the struggle in Bolivia different from the one in Nepal?",
        steps: [
          "Nepal's people struggled to bring back democracy from a king.",
          "Bolivia's people struggled against a decision of a government they had already elected.",
        ],
        answer: "Nepal fought for democracy itself; Bolivia fought a decision of an elected government",
      },
      practiceSet: [
        { prompt: "What is mass mobilisation?", answer: "Bringing large numbers of people out to protest together, as in strikes and rallies" },
        { prompt: "Name the city in Bolivia where the water war took place.", answer: "Cochabamba" },
        { prompt: "Which international body pressed Bolivia to give up control of the city's water supply?", answer: "The World Bank" },
      ],
      traps: [
        {
          title: "Only parties lead struggles",
          body: "Parties led in Nepal, but in Bolivia FEDECOR, a group of engineers, farmers, workers, students and others, led the protest. Groups other than parties can lead a struggle too.",
        },
        {
          title: "Struggle means the end of democracy",
          body: "A popular struggle is not a failure of democracy. The two stories show that struggles help democracy grow and make governments listen.",
        },
      ],
    },
  ],
};
