import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PP_NEED_NOTE: SubtopicNote = {
  subtopicName: "Why Do We Need Political Parties",
  title: "Why Do We Need Political Parties",
  oneLineDefinition:
    "A political party is a group of people who join to contest elections and hold power in government; parties are called the lifeline of democracy, and the parties that lose an election keep the government in check as the opposition.",
  whyItMatters:
    "3 questions, all from the 2024 paper. Two MCQs asked what is called the lifeline of democracy and in which country political parties first took shape; a written answer asked the use of the opposition party in a democracy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxpp-lifeline",
      name: "What a party is, and why it is called the lifeline of democracy",
      intuition:
        "Imagine a Lok Sabha of 543 members, each elected alone on a local promise. Who would decide the country's budget, its foreign policy or a new law? A party ties many members to one programme, so the voter knows whom to praise or blame.",
      definition:
        "- **Political party:** a group of people who come together to contest elections and hold power in the government. They agree on some policies and programmes for the good of society.\n" +
        "- Every party has **three parts**: the **leaders**, the **active members** and the **followers**.\n" +
        "- **Lifeline of democracy:** parties contest elections, form the government, make laws and sit in opposition. A modern democracy cannot run without them, so they are called its lifeline.\n" +
        "- **Origin:** political parties first took shape in **Britain**, where two groups, the **Whigs** and the **Tories**, grew in the seventeenth century.\n" +
        "- Without parties every candidate would be independent: no one could promise a big change in policy, and no one would answer for how the whole country is run.",
      formula: {
        label: "The three parts of a party",
        latex: "\\text{Leaders} + \\text{Active members} + \\text{Followers}",
      },
      authoredExample: {
        prompt: "Why are political parties called the lifeline of democracy? Write three points.",
        steps: [
          "Elections in a democracy are fought mainly between the candidates of parties, so parties give voters a real choice.",
          "The party that wins forms the government and makes laws, and the parties that lose watch and criticise it.",
          "Parties carry people's problems to the government and shape public opinion. Without them a democracy could not work, just as a body cannot live without its lifeline.",
        ],
        answer: "Parties give voters a choice, form and check the government, and link the people with those who rule.",
      },
      selfCheckExample: {
        prompt: "Name the two early groups from which political parties grew in Britain.",
        steps: ["They took shape in the British Parliament in the seventeenth century."],
        answer: "The Whigs and the Tories.",
      },
      practiceSet: [
        { prompt: "Name the three components of a political party.", answer: "The leaders, the active members and the followers" },
        {
          prompt: "What would happen in a democracy if every candidate were independent?",
          answer: "No one could promise any major policy change, and no one would be responsible for running the whole country.",
        },
      ],
      pyqExampleId: "1d606b87-9366-4b0e-8d3b-382f2f33ac4b",
      traps: [
        {
          title: "Fundamental Rights as the lifeline",
          body: "Fundamental Rights protect each citizen, and local self-government runs villages and towns. The phrase lifeline of democracy is used for political parties, because they run elections and governments.",
        },
        {
          title: "Parties began in the USA or France",
          body: "The first parties grew in Britain, from the Whigs and the Tories. The USA and India came later.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxpp-opposition",
      name: "The functions of parties, and the use of the opposition",
      intuition:
        "A cricket umpire does not bat or bowl, but the game is fair because someone is watching. The opposition does not run the government, yet it watches every step, asks questions in the House and tells people when something goes wrong.",
      definition:
        "**Functions of political parties:**\n" +
        "- They **contest elections** and put up candidates.\n" +
        "- They put forward **policies and programmes**, and voters choose among them.\n" +
        "- They help **make laws** in the legislature.\n" +
        "- The winning party **forms and runs the government**.\n" +
        "- The losing parties play the role of **opposition**.\n" +
        "- They **shape public opinion** and give people **access to government** schemes.\n" +
        "**Use of the opposition party:**\n" +
        "- It criticises wrong policies and mistakes of the government and keeps it under check.\n" +
        "- It makes the government accountable to the people.\n" +
        "- It raises people's demands and grievances and offers other policies.\n" +
        "- It stays ready to form the government if the ruling party loses the people's support.",
      formula: {
        label: "A point in a written answer",
        latex: "\\text{The function} + \\text{one line on how the party does it}",
      },
      authoredExample: {
        prompt: "Write any three functions of political parties.",
        steps: [
          "Contest elections: parties choose candidates and fight elections for seats in the legislature.",
          "Make laws: members of the ruling party debate and pass laws in the legislature.",
          "Shape public opinion: parties raise issues through their members and workers and start movements on people's problems.",
        ],
        answer: "Contesting elections, making laws and shaping public opinion (any three functions, each explained in a line).",
      },
      selfCheckExample: {
        prompt: "Which parties play the role of opposition in a democracy?",
        steps: ["One party, or a group of parties, wins and forms the government. The others remain outside it."],
        answer: "The parties that lose the election.",
      },
      practiceSet: [
        { prompt: "What is the party that runs the government called?", answer: "The ruling party" },
        {
          prompt: "How do political parties give ordinary people access to the government?",
          answer: "A local party leader is easier to reach than an officer, so people go to party workers to get help with government machinery and welfare schemes.",
        },
      ],
      pyqExampleId: "c2fca267-3f86-4495-8e77-53fad8118f0e",
      traps: [
        {
          title: "The opposition only opposes",
          body: "Criticism is one point. The opposition also raises people's grievances, offers other policies and is ready to form the government. Give at least three different points.",
        },
        {
          title: "Two functions joined in one line",
          body: "Forming the government and making laws are separate functions. When the paper asks for three or four, write each as its own point with a line of explanation.",
        },
      ],
    },
  ],
};
