import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PP_NEED_NOTE: SubtopicNote = {
  subtopicName: "Why Do We Need Political Parties",
  title: "Why Do We Need Political Parties",
  oneLineDefinition:
    "A political party is a group of people who come together to contest elections and hold power, and a democracy needs parties because they do seven jobs no group of independent candidates can do.",
  whyItMatters:
    "1 question. A 2026 written question asked for any four functions that political parties perform in a democracy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxpp-meaning",
      name: "What a political party is and why a democracy cannot do without one",
      intuition:
        "Think of an election where every candidate stands alone. Each one can promise a road or a school for the local area, but nobody can promise how the whole country will be run. A party joins many candidates behind one set of policies, so voters know what they are choosing.",
      definition:
        "**Meaning:** a political party is a group of people who come together to contest elections and hold power in the government. They agree on some policies and programmes for society, with a view to promote the collective good.\n" +
        "- A party stands for one **part** of society, so it involves **partisanship**. It is known by which part it stands for, which policies it supports and whose interests it upholds.\n" +
        "- **Partisan:** a person strongly committed to a party, group or faction, who tends to take a side and cannot take a balanced view.\n" +
        "- **Three components:** the leaders, the active members and the followers.\n" +
        "- **Ruling party:** the party that runs the government.\n" +
        "**Why we need parties (necessity):**\n" +
        "- Without parties every candidate is independent, so no one can promise major policy changes, and no one is responsible for how the country is run.\n" +
        "- Even in panchayat elections held without parties, a village splits into factions, each putting up a panel of candidates. That is just what a party does.\n" +
        "- Large societies need representative democracy, and parties gather views, bring representatives together and support or restrain the government. So parties are a **necessary condition for a democracy**.",
      formula: {
        label: "The three parts of every party",
        latex: "\\text{Leaders} + \\text{Active members} + \\text{Followers}",
      },
      authoredExample: {
        prompt: "Why can a modern democracy not exist without political parties? Write three points.",
        steps: [
          "Without parties every candidate would be independent, so nobody could promise the people any major change in policy.",
          "A government might be formed, but its use would stay uncertain, since each member answers only to his own constituency and no one answers for the whole country.",
          "Large societies need someone to collect different views, bring representatives together and support or check the government. Parties do this, so they are a necessary condition for democracy.",
        ],
        answer:
          "No major policy promises would be possible, no one would be responsible for running the country, and nobody would gather views and hold representatives together.",
      },
      selfCheckExample: {
        prompt: "Name the three components of a political party.",
        steps: ["A party has people at the top who lead it.", "Below them are the active members, and around them the followers."],
        answer: "The leaders, the active members and the followers.",
      },
      practiceSet: [
        {
          prompt: "What is a partisan?",
          answer: "A person strongly committed to a party, group or faction, who takes a side and cannot take a balanced view of an issue.",
        },
        { prompt: "What is the party that runs the government called?", answer: "The ruling party" },
        {
          prompt: "In panchayat elections held without parties, how does a village still divide?",
          answer: "Into factions, each of which puts up a panel of its own candidates.",
        },
      ],
      traps: [
        {
          title: "A party is any group of people",
          body: "A club or a union is a group too. A political party is a group that comes together to contest elections and hold power in the government. Write both parts of the meaning.",
        },
        {
          title: "Visible means popular",
          body: "Parties are the most visible face of democracy, but the book says this does not make them popular. People blame them for much that goes wrong, and still cannot run a democracy without them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxpp-functions",
      name: "The seven functions of political parties",
      intuition:
        "Follow one party through a year. It picks candidates, tells voters its plan, wins seats, makes laws, runs ministries or sits in opposition, raises people's issues, and helps a villager reach a scheme. Each of these is one function, and each makes a separate point in an answer.",
      definition:
        "Basically, parties fill political offices and exercise political power. They do it through a series of functions.\n" +
        "- In the **USA**, members and supporters of a party choose its candidates. In **India**, top party leaders choose them.\n" +
        "- A party reduces a vast number of opinions into **a few basic positions**, and a government is expected to base its policies on the line of the ruling party.\n" +
        "- In the legislature, most members go by the direction of the party leadership, whatever their personal opinions.\n" +
        "- Parties must respond to people's needs, or people can reject them in the next election.",
      table: {
        columns: ["Function", "What the party does"],
        rows: [
          { cells: ["Contest elections", "Puts up candidates, since elections are fought mainly among party candidates"] },
          { cells: ["Put forward policies and programmes", "Groups many similar opinions into a few positions, and voters choose between them"] },
          { cells: ["Make laws", "Its members in the legislature debate and pass laws as the party leadership directs"] },
          {
            cells: ["Form and run governments", "Recruits leaders, trains them and makes them ministers to run the government"],
            noteAmber: "Board 2026 asked for any four functions of this table.",
          },
          { cells: ["Play the role of opposition", "Parties that lose voice different views, criticise the government's failures and mobilise opposition"] },
          { cells: ["Shape public opinion", "Raises and highlights issues through lakhs of members and activists, and launches movements for people's problems"] },
          { cells: ["Give access to government", "Helps people reach government machinery and welfare schemes, as a local party leader is easier to approach than an officer"] },
        ],
      },
      practiceSet: [
        { prompt: "In India, who chooses the candidates a party puts up in an election?", answer: "The top party leaders" },
        {
          prompt: "What do the parties that lose an election do?",
          answer: "They play the role of opposition: they voice different views, criticise the government for its failures or wrong policies and mobilise opposition to it.",
        },
        {
          prompt: "Why does an ordinary citizen often go to a local party leader rather than a government officer?",
          answer: "Because a local party leader is easier to approach, and parties give people access to government machinery and welfare schemes.",
        },
      ],
      pyqExampleId: "b3624707-d44b-4286-9dd8-bf4b5826b604",
      traps: [
        {
          title: "Two functions written as one",
          body: "Contesting elections and forming the government are separate functions, and so are making laws and running the government. When the paper asks for four, write four different jobs, each with its own line of explanation.",
        },
        {
          title: "Forgetting the losing parties",
          body: "Opposition is a function too. The parties that lose criticise the government and keep it in check. It is one of the easiest points to add.",
        },
        {
          title: "Members vote as they like",
          body: "In the legislature most members follow the party leadership, whatever their personal opinions. That is why parties play a decisive role in making laws.",
        },
      ],
    },
  ],
};
