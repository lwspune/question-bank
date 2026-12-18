import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_EP_CONDUCT_NOTE: SubtopicNote = {
  subtopicName: "Conduct of Elections",
  title: "Conduct of Elections: The Process, Free and Fair Polls, and the Challenges",
  oneLineDefinition:
    "An election runs through fixed steps from constituencies to results; the Election Commission keeps it free and fair through the code of conduct and re-election, against money, crime, violence and family monopoly.",
  whyItMatters:
    "Ten questions, all from board papers of 2020 to 2026, the most asked page of the chapter: the flow chart of the process of elections (2022, 2024), the roles of the Commission and voters (2025), re-election in a constituency (2024, 2025), the code of conduct (2020, 2024, 2026), midterm elections (2024) and the challenges in free and fair elections (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspep-process",
      name: "The process of elections",
      intuition:
        "An election is a chain of steps, each one needed before the next: you cannot vote before there is a voters list, and you cannot count before the voting.",
      definition:
        "**The process of elections, in the book's order:**\n" +
        "- Establishment of constituencies\n" +
        "- Finalising the voters' list\n" +
        "- Nomination of candidates and scrutiny of their nomination forms\n" +
        "- Election campaign\n" +
        "- Actual voting\n" +
        "- Counting of votes\n" +
        "- Results of elections\n" +
        "- Resolution of disputes regarding elections\n\n" +
        "The **Election Commission** directs and controls the whole chain, from declaring the date of elections to the declaration of results.\n\n" +
        "**The first elections:** the first election in independent India was held in **1951-52**. Preparing the voters' list was a challenging task. As many people were illiterate, **20 lakh steel boxes** were made, with **election symbols** stuck on them; voters dropped a blank ballot paper in the box of the party they chose, so even illiterate people could vote. **Sham Sharan Negi** of Himachal Pradesh was the **first voter of India**, on **25th October 1951**.",
      table: {
        columns: ["Step", "Stage of the process"],
        rows: [
          { cells: ["1", "Establishment of constituencies"] },
          { cells: ["2", "Finalising the voters' list"] },
          { cells: ["3", "Nomination of candidates and scrutiny of their nomination forms"] },
          { cells: ["4", "Election campaign"] },
          { cells: ["5", "Actual voting"] },
          { cells: ["6", "Counting of votes"] },
          { cells: ["7", "Results of elections"] },
          { cells: ["8", "Resolution of disputes regarding elections"], noteAmber: "Board 2024 left this last box blank: the book's last step is resolution of disputes." },
        ],
      },
      pyqExampleId: "c0f2ab8b-d380-4c08-b6a9-b2cc2c6b7c23",
      selfCheckExample: {
        prompt: "Which stage comes just after the election campaign, and which comes just before the results?",
        steps: [
          "In the book's chain the campaign is followed by actual voting.",
          "Counting of votes comes just before the results of elections.",
        ],
        answer: "Actual voting comes after the campaign; counting of votes comes before the results.",
      },
      practiceSet: [
        { prompt: "What is the last stage of the process of elections in the book?", answer: "Resolution of disputes regarding elections" },
        { prompt: "In which years was the first election of independent India held?", answer: "1951-52" },
        { prompt: "Who was the first voter of India?", answer: "Sham Sharan Negi of Himachal Pradesh" },
        { prompt: "How could illiterate voters vote in the first elections?", answer: "Election symbols were stuck on steel boxes, and they dropped a blank ballot paper in the box of the party they chose" },
      ],
      traps: [
        {
          title: "Keep the book's order exactly",
          body: "In a flow chart, each box has one right answer. Voters' list comes **before** nomination; counting comes **before** results; the chain ends with **resolution of disputes**, not with forming a government.",
        },
        {
          title: "Nomination includes scrutiny",
          body: "Write the third stage in full: **nomination of candidates and scrutiny of their nomination forms**. Scrutiny by the Commission is what lets only eligible candidates contest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspep-free-fair",
      name: "Keeping elections free and fair",
      intuition:
        "Rules mean little without someone who can enforce them. The Election Commission has the power to bind even the government by its code, and to order a fresh poll where something went wrong.",
      definition:
        "**Code of conduct:** one of the measures the Election Commission has adopted to ensure **free and fair elections**. It lays down the rules for the **Government, political parties and voters** before and during elections. **Even the Government cannot violate** them, and strict observance has made **common voters confident**.\n\n" +
        "**Re-election in a constituency:** resolving disputes relating to elections is the Commission's responsibility. So, under special circumstances, it can **declare a candidate disqualified** or **conduct re-election in a particular constituency**.\n\n" +
        "**Who is superior during elections?** The book's own answer: the Government has to observe the code of conduct declared by the Election Commission.",
      table: {
        columns: ["Power of the Election Commission", "What it means"],
        rows: [
          { cells: ["Lays down the code of conduct", "Rules for government, parties and voters before and during elections"], pyqExampleId: "842c20be-30f2-49a6-b495-47dc06dd696b", noteAmber: "Board 2024 and 2026 asked this as a true or false item (True)." },
          { cells: ["Binds the government", "Even the government cannot violate the code"], pyqExampleId: "dced9355-3223-4102-a58e-b52dbc27f236", noteAmber: "Board 2020 asked what a code of conduct is." },
          { cells: ["Orders re-election", "Holds the election again in a particular constituency"] },
          { cells: ["Disqualifies a candidate", "Part of resolving election disputes"] },
        ],
      },
      pyqExampleId: "97a8d45e-fd7a-43bf-b1a9-1108ec54ffc1",
      selfCheckExample: {
        prompt: "Under which function does the Election Commission disqualify a candidate, and what else can it do under the same function?",
        steps: [
          "Disqualifying a candidate comes under resolving disputes relating to elections.",
          "Under the same function it can conduct re-election in a particular constituency.",
        ],
        answer: "Resolving disputes relating to elections; it can also conduct re-election in a particular constituency.",
      },
      practiceSet: [
        { prompt: "Name one measure adopted by the Election Commission to ensure free and fair elections.", answer: "The code of conduct" },
        { prompt: "What has strict observance of the code of conduct given the common voters?", answer: "Confidence" },
        { prompt: "Who has to observe the code of conduct declared by the Election Commission, even though it runs the country?", answer: "The Government" },
      ],
      traps: [
        {
          title: "Re-election: name the power",
          body: "For the true or false item on holding an election a second time, write **True** and name the power: the Commission **resolves disputes relating to elections**, and holding re-election in a constituency is its responsibility.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspep-challenges",
      name: "Challenges in free and fair elections",
      intuition:
        "India has a huge number of voters spread across a huge country. On top of that size, money, crime and violence try to bend the result, and the Commission must fight each of them within the law.",
      definition:
        "Given the **size of our country and the number of voters**, conducting elections is a truly challenging task. The Election Commission has to work **in accordance with the law** while dealing with these challenges:\n" +
        "- **Misuse of money:** takes place to a great extent; the Commission has to take several measures to stop it.\n" +
        "- **Criminal background candidates:** many parties give tickets to them. This causes **criminalisation of politics** and makes a free environment harder to ensure.\n" +
        "- **Violence during elections:** its extent has increased significantly. All political parties should help the Commission control it.\n" +
        "- **Family monopoly:** to keep a continuing influence on politics, leaders give tickets to their **own relatives**, which creates a family monopoly in politics.",
      table: {
        columns: ["Challenge", "Why it harms free and fair elections"],
        rows: [
          { cells: ["Size of the country and number of voters", "Makes conducting elections a truly challenging task"] },
          { cells: ["Misuse of money", "Takes place to a great extent; the Commission must act to stop it"] },
          { cells: ["Candidates with criminal background", "Criminalisation of politics; harder to keep a free environment"] },
          { cells: ["Violence", "Has increased significantly; parties must help control it"] },
          { cells: ["Family monopoly", "Leaders give tickets to relatives to keep their influence"] },
        ],
      },
      pyqExampleId: "f0612cc0-c2dc-4eed-8baa-c7f623768b7e",
      selfCheckExample: {
        prompt: "What happens to politics when parties give tickets to candidates with a criminal background?",
        steps: [
          "The book says this results in criminalisation of politics.",
          "The Election Commission also faces problems in ensuring a free environment for elections.",
        ],
        answer: "Politics becomes criminalised, and the Election Commission finds it harder to conduct elections in a free environment.",
      },
      practiceSet: [
        { prompt: "Why do some leaders give election tickets to their own relatives?", answer: "To retain a continuing influence on politics" },
        { prompt: "What practice does giving tickets to relatives create in politics?", answer: "A family monopoly" },
        { prompt: "Who should help the Election Commission control violence during elections?", answer: "All political parties" },
      ],
      traps: [
        {
          title: "The Commission works within the law",
          body: "Do not write that the Commission can do anything to stop malpractice. The book says it has to work **in accordance with the law** while dealing with these challenges.",
        },
      ],
    },
  ],
};
