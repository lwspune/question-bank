import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PP_NEED_NOTE: SubtopicNote = {
  subtopicName: "Why Do We Need Political Parties",
  title: "Why Do We Need Political Parties",
  oneLineDefinition:
    "Political parties are groups that contest elections to hold power, and modern representative democracy cannot work without the jobs they do.",
  whyItMatters:
    "54 questions, the biggest part of the chapter. Fifty come from board papers of 2022 to 2026: the functions of parties, why democracy needs them, how they shape public opinion and make laws, and what the opposition does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxpp-meaning",
      name: "Meaning and components of a political party",
      intuition:
        "A crowd that shares a complaint is not yet a party. It becomes one when its members agree on a programme, put up candidates and try to run the government.",
      definition:
        "A **political party** is a group of people who come together to contest elections and hold power in the government. They agree on some policies and programmes for society, with a view to promote the **collective good**.\n" +
        "- People differ on what is good for all, so each party tries to persuade voters that its policies are the better ones.\n" +
        "- A party reflects the basic political divisions of a society. It stands for a part of society, so it involves **partisanship**: taking a side.\n" +
        "- We know a party by which part it stands for, which policies it supports and whose interests it upholds.",
      table: {
        columns: ["Component", "Who they are"],
        rows: [
          {
            cells: ["Leaders", "Those who head the party, stand for top posts and decide its line"],
            noteAmber: "Board 2025 asked for the main components. Pressure groups are not one of them.",
            pyqExampleId: "80b2f111-65e7-4145-90f3-996784253ab8",
          },
          { cells: ["Active members", "Those who do the regular work of the party"] },
          { cells: ["Followers", "Those who support the party without working inside it"] },
        ],
      },
      selfCheckExample: {
        prompt: "A group of traders meets to ask for lower taxes but never puts up a candidate. Is it a political party? Give a reason.",
        steps: [
          "A party comes together to contest elections and hold power in the government.",
          "This group only presses a demand and does not seek power.",
        ],
        answer: "No. It does not contest elections or try to hold power in the government.",
      },
      practiceSet: [
        { prompt: "What does it mean to say that a political party is partisan?", answer: "It stands for a part of society and takes that side on policies and interests." },
        { prompt: "With what aim do the members of a party agree on policies and programmes?", answer: "To promote the collective good of society." },
      ],
      pyqExampleId: "80b2f111-65e7-4145-90f3-996784253ab8",
      traps: [
        {
          title: "Leaving out power in the definition",
          body: "A definition that only says people with the same ideas come together is incomplete. Write that they **contest elections** and **hold power in the government**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpp-functions",
      name: "The seven functions of political parties",
      intuition:
        "Parties fill political offices and use political power. Follow a party from the campaign to the government or the opposition benches, and you meet all seven jobs in order.",
      definition:
        "- Parties select candidates in different ways. In the **USA** members and supporters choose them; in **India** the top party leaders do.\n" +
        "- No government can handle a huge variety of views. Parties group similar opinions into a few basic positions.\n" +
        "- Because parties must answer to voters, they have to be responsive to people's needs, or they can be rejected at the next election.\n" +
        "For a five-mark answer, pick five rows below and add the second column to each.",
      table: {
        columns: ["Function", "What to add as explanation"],
        rows: [
          {
            cells: ["Contest elections", "In most democracies the main contest is between candidates put up by parties"],
            noteAmber: "Board 2023 asked for any five major functions.",
            pyqExampleId: "2062ee76-7817-4f55-82a0-c2fffaab277e",
          },
          { cells: ["Put forward policies and programmes", "Voters choose among them, and the ruling party's line guides government policy"] },
          { cells: ["Make laws", "Most legislators belong to a party and follow the direction of its leadership"] },
          { cells: ["Form and run governments", "Parties recruit and train leaders and make them ministers"] },
          { cells: ["Play the role of opposition", "Losing parties voice other views and criticise failures and wrong policies"] },
          { cells: ["Shape public opinion", "They raise issues, launch movements and work with pressure groups"] },
          { cells: ["Give access to government and welfare schemes", "A local party leader is easier to approach than a government officer"] },
        ],
      },
      selfCheckExample: {
        prompt: "An old woman cannot get her pension started and goes to a local party worker for help. Which function of parties is this?",
        steps: [
          "The worker is helping her reach a government office and a welfare scheme.",
          "That is the function of giving people access to government machinery and welfare schemes.",
        ],
        answer: "Providing access to government machinery and welfare schemes.",
      },
      practiceSet: [
        { prompt: "Who chooses a party's election candidates in India?", answer: "The top leaders of the party." },
        { prompt: "Why must parties stay responsive to people's needs?", answer: "Otherwise people can reject them at the next election." },
        {
          prompt: "Why do people feel close to parties even when they do not fully trust them?",
          answer: "Because a local party leader is easy to approach and parties help people reach government services.",
        },
      ],
      pyqExampleId: "2062ee76-7817-4f55-82a0-c2fffaab277e",
      traps: [
        {
          title: "Calling foreign policy or pressure groups a function",
          body: "In statement questions, check each line against the seven functions. Forming interest groups and making foreign policy are not among the functions listed.",
        },
        {
          title: "Writing headings only",
          body: "Five bare headings do not explain anything. Give each function one full sentence saying how the party does it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpp-necessity",
      name: "Why democracy cannot work without parties",
      intuition:
        "Imagine five hundred members, each elected alone on a promise about their own town. Who would plan for the whole country, and whom would you blame if it went badly?",
      definition:
        "**Picture a country with no parties:**\n" +
        "- Every candidate is **independent**, so no one can promise any major policy change.\n" +
        "- A government may be formed, but its usefulness stays **uncertain**.\n" +
        "- Elected members answer to their constituency for local work, but **no one is responsible for how the country is run**.\n" +
        "- Non-party panchayat elections show the same need: the village still splits into factions, each with its own panel.\n" +
        "**Link with representative democracy:**\n" +
        "- Large and complex societies need representative democracy.\n" +
        "- They need an agency to gather views and present them to the government, to bring representatives together into a responsible government, and to support or restrain that government.\n" +
        "- Parties meet these needs, so they are a **necessary condition** for a democracy.",
      formula: {
        label: "Order of the answer",
        latex: "\\text{Without parties} \\rightarrow \\text{needs of a large democracy} \\rightarrow \\text{parties meet them}",
      },
      authoredExample: {
        prompt: "\"A legislature made only of independent members would govern badly.\" Do you agree? Answer in three points.",
        steps: [
          "Yes. An independent member can promise work for one area, but cannot promise the voters a major policy for the whole country.",
          "Members could still make up a government, but no group would be bound to a common programme, so how useful that government would be stays uncertain.",
          "Each member would answer only to a constituency. Parties bring members together into a responsible government that voters can hold to account.",
        ],
        answer: "I agree: without parties there is no common programme, no dependable government and no one answerable for the country as a whole.",
      },
      selfCheckExample: {
        prompt: "What need of a large society did parties grow up to meet, as far as collecting opinions is concerned?",
        steps: [
          "A large society holds many views on each issue.",
          "Some agency has to gather them and present them to the government, and parties do this.",
        ],
        answer: "The need for an agency to gather different views and put them before the government.",
      },
      practiceSet: [
        { prompt: "The rise of political parties is directly linked to the rise of which kind of democracy?", answer: "Representative democracy." },
        { prompt: "Define representative democracy in one line.", answer: "A democracy in which people elect representatives who govern on their behalf." },
      ],
      pyqExampleId: "2d936e74-e4ef-4a82-b919-e881aa0183aa",
      traps: [
        {
          title: "Assertion-reason codes change from paper to paper",
          body: "Items from this chapter have listed the four choices in different orders. In one paper (C) meant both true with R explaining A; in another (C) meant A true and R false. Decide your verdict first, then find its letter.",
        },
        {
          title: "Saying no government can be formed",
          body: "Without parties a government may still be formed. What is in doubt is how useful it will be and who is answerable.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpp-opposition",
      name: "Ruling party and opposition",
      intuition:
        "After an election the winners govern and the rest do not go home. Their job now is to watch, question and offer another way.",
      definition:
        "- The **ruling party** is the party that runs the government. It makes the big policy decisions through its ministers.\n" +
        "- The parties that lose form the **opposition** to the parties in power.\n" +
        "- The opposition voices **different views**, criticises the government for its **failures or wrong policies** and mobilises opposition to the government.\n" +
        "- A \"distinguish between\" answer should compare the two on the same points: result of the election, work done and relation to policy.",
      formula: {
        label: "Opposition answer",
        latex: "\\text{Other views} \\rightarrow \\text{Criticism} \\rightarrow \\text{Mobilising people}",
      },
      authoredExample: {
        prompt: "Compare the ruling party with the opposition on two points.",
        steps: [
          "Result of the election: the ruling party has won enough support to form the government, while the opposition parties are those that lost.",
          "Work: the ruling party frames policies and runs the government, while the opposition questions those policies and points out failures.",
        ],
        answer: "The ruling party governs after winning; the opposition, having lost, checks the government and offers other views.",
      },
      selfCheckExample: {
        prompt: "Parties K and L win a majority together and form the government. Parties M and N stay outside it. Who is in the opposition?",
        steps: ["K and L run the government, so they are the ruling side.", "M and N lost and did not join the government."],
        answer: "Parties M and N form the opposition.",
      },
      practiceSet: [
        { prompt: "Which party is called the ruling party?", answer: "The political party that runs the government." },
        { prompt: "Through whom does a ruling party take the big policy decisions?", answer: "Through the political executive drawn from the party, its ministers." },
      ],
      pyqExampleId: "a02fdaab-1c07-4081-bb28-3c41813f5a2b",
      traps: [
        {
          title: "Describing the opposition only as protest",
          body: "Protest is one part. Also write that it voices different views and keeps a check on the government.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpp-one-role",
      name: "Answering on one role: laws, public opinion, participation",
      intuition:
        "Some questions do not ask for all seven functions. They pick one and want it opened up, step by step.",
      definition:
        "**Making laws:** laws are formally debated and passed in the legislature. Since most members belong to a party, they go by the direction of the party leadership, whatever their own opinion.\n" +
        "**Shaping public opinion:** parties raise and highlight issues through lakhs of members and activists; many pressure groups are their extensions; they launch movements on people's problems; opinions often settle along party lines.\n" +
        "**Participation:** people join parties, campaign for them, vote between their programmes and take problems to local leaders.\n" +
        "**Accountability:** a party must return to the voters, who can reject it at an election.",
      formula: {
        label: "Shape of a single-role answer",
        latex: "\\text{Name the role} \\rightarrow \\text{how it is done} \\rightarrow \\text{effect on democracy}",
      },
      authoredExample: {
        prompt: "How do political parties help to keep a government accountable? Give three points.",
        steps: [
          "The ruling party has to go back to the voters, who can reject it at the next election if it ignores their needs.",
          "Opposition parties criticise failures and wrong policies, so the government has to answer for them.",
          "Parties raise issues and take up people's problems, which keeps public attention on what the government does.",
        ],
        answer: "Parties make government accountable through elections, through the opposition and by keeping issues before the public.",
      },
      selfCheckExample: {
        prompt: "A member privately dislikes a bill that her party supports. How is she likely to vote, and why?",
        steps: [
          "Members of a legislature who belong to a party go by the direction of its leadership.",
          "Her personal opinion does not decide the vote.",
        ],
        answer: "In favour of the bill, because members follow the party leadership.",
      },
      practiceSet: [
        { prompt: "Name the organisations that are often extensions of parties among sections of society.", answer: "Pressure groups." },
        { prompt: "Give one way in which parties raise the public's interest in an issue.", answer: "By launching a movement on it, or by having members and activists discuss it widely." },
      ],
      pyqExampleId: "84dbcda5-9019-4e2f-a42f-2e6eac5f32cd",
      traps: [
        {
          title: "Pasting the full list of functions",
          body: "If the question is only about public opinion or only about law making, stay on it. Points on other functions do not answer what was asked.",
        },
        {
          title: "Choosing publicity as the tool of accountability",
          body: "Press meets and social media only spread a party's view. People hold parties to account through **elections** and by giving or withdrawing support.",
        },
      ],
    },
  ],
};
