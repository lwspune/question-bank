import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PP_NEED_NOTE: SubtopicNote = {
  subtopicName: "Why Do We Need Political Parties",
  title: "Why Do We Need Political Parties",
  oneLineDefinition:
    "A political party is a group of people who join to contest elections and hold power in the government, and democracy needs parties because of the jobs they do for voters and for the government.",
  whyItMatters:
    "4 questions, all written answers. The 2023 paper asked for two functions of a party, 2024 (an OR) and 2025 asked why democracy needs parties, and 2026 asked what the role of the opposition party should be.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxpp-without-parties",
      name: "What a party is, and a democracy with no parties",
      intuition:
        "Picture a Lok Sabha election where every candidate stands on his own. Each can promise a bridge for his own area. None can promise a new tax policy or a new school plan for the whole country, because none of them can make it happen alone. A party ties many candidates to one plan, so a voter knows what the whole team will do.",
      definition:
        "**Meaning:** a political party is a group of people who come together to contest elections and hold power in the government. Its members agree on some policies and programmes that they think will bring the collective good.\n" +
        "- A party speaks for one **part** of society, so it is **partisan**. We know a party by the part of society it stands for, the policies it backs and whose interests it protects.\n" +
        "- Every party has **three components**: the leaders, the active members and the followers.\n" +
        "**Why democracy needs parties (necessity):**\n" +
        "- With no parties, every candidate is independent. No one can promise the people a big change in policy.\n" +
        "- A government could still be formed, but how useful it is would always stay uncertain. Each member answers to his own area, and **no one is responsible for how the country is run**.\n" +
        "- Even panchayat elections held without parties split a village into factions, each with its own panel of candidates. That is exactly what a party is.\n" +
        "- Large societies need representative democracy. Someone must collect views, bring representatives together to form a responsible government, and support or check that government. Parties do all this, so they are a **necessary condition for democracy**.",
      formula: {
        label: "Opinion answer on why parties are needed",
        latex: "\\text{No parties} \\Rightarrow \\text{all candidates independent} \\Rightarrow \\text{no big policy promise, no one answerable for the country}",
      },
      authoredExample: {
        prompt: "Suppose a country banned all political parties. Write three problems its democracy would face.",
        steps: [
          "Every candidate would contest as an independent, so no one could promise the people a major change in policy.",
          "A government might be formed, but no one would be answerable for how the whole country is run. Each member would look only after his own area.",
          "No one would gather the many views of the people and present them to the government, or hold the elected members together to support or check the government.",
        ],
        answer:
          "No major policy promise could be made, no one would answer for running the country, and the views of the people would not be gathered and put before the government.",
      },
      selfCheckExample: {
        prompt: "What happens in many villages when panchayat elections are held without parties?",
        steps: [
          "Parties do not contest formally.",
          "Still, the village splits into factions, and each faction puts up its own panel of candidates.",
        ],
        answer: "The village splits into factions, each with a panel of candidates, which is just what a party does.",
      },
      practiceSet: [
        { prompt: "Name the three components of a political party.", answer: "The leaders, the active members and the followers." },
        {
          prompt: "Why is a political party called partisan?",
          answer: "Because it stands for one part of society and takes the side of that part, its policies and its interests.",
        },
        {
          prompt: "Fill in the blank: political parties are a necessary ______ for a democracy.",
          answer: "condition",
        },
      ],
      pyqExampleId: "e4f9fda1-9f80-4dc8-ab0d-cbabfbaad64a",
      traps: [
        {
          title: "Listing jobs and stopping there",
          body: "When the paper asks why parties are needed, a list of functions earns part of the marks. Add the picture of a democracy with no parties: independent candidates, no policy promises and no one answerable for the country.",
        },
        {
          title: "Saying the government would not be formed",
          body: "The book does not say a government cannot be formed without parties. It says the government may be formed, but its use will remain uncertain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpp-seven-jobs",
      name: "What parties do: the seven functions",
      intuition:
        "Parties fill political offices and use political power. Think of a party's work before, during and after an election. Each kind of work is one function, and each makes one point in your answer.",
      definition:
        "- Parties **choose candidates** in different ways. In the **USA** the members and supporters of a party choose them. In **India** the top party leaders choose them.\n" +
        "- People hold many different opinions. A party reduces them to **a few basic positions**, and the government is expected to follow the line of the ruling party.\n" +
        "- In the legislature most members follow the **party leadership**, whatever they think in private. That is why parties decide which laws pass.\n" +
        "- If a party ignores what people need, people can **reject it in the next election**.",
      table: {
        columns: ["Function", "How the party does it"],
        rows: [
          {
            cells: ["Contests elections", "Puts up candidates, since most elections are fought between party candidates"],
            noteAmber: "Board 2023 asked for any two functions.",
            pyqExampleId: "ab2ce6ae-9f83-4017-8fc1-4f845a6f0d6b",
          },
          { cells: ["Offers policies and programmes", "Groups similar views into a few positions so voters can choose between them"] },
          { cells: ["Makes laws", "Its members debate and pass laws in the legislature as the leadership directs"] },
          { cells: ["Forms and runs governments", "Recruits and trains leaders, then makes them ministers"] },
          { cells: ["Acts as opposition", "A losing party voices other views and criticises the government"] },
          { cells: ["Shapes public opinion", "Raises issues through lakhs of members and activists, and starts movements on people's problems"] },
          { cells: ["Gives access to government", "Helps people reach government offices and welfare schemes through a local leader"] },
        ],
      },
      selfCheckExample: {
        prompt: "In India, who selects the candidates a party fields in an election, and how is this different in the USA?",
        steps: [
          "In India, the top leaders of the party choose its candidates.",
          "In the USA, the members and supporters of the party choose them.",
        ],
        answer: "Top party leaders in India; members and supporters in the USA.",
      },
      practiceSet: [
        {
          prompt: "Why do members of a legislature usually vote the way their party wants?",
          answer: "Because most members follow the direction of the party leadership, whatever their own opinions are.",
        },
        {
          prompt: "How does a party help shape public opinion?",
          answer: "It raises and highlights issues through its lakhs of members and activists, and sometimes launches movements to solve people's problems.",
        },
        {
          prompt: "Why do people feel close to parties even when they do not fully trust them?",
          answer: "Because a local party leader is easier to reach than a government officer, and parties help people get access to government machinery and welfare schemes.",
        },
      ],
      pyqExampleId: "ab2ce6ae-9f83-4017-8fc1-4f845a6f0d6b",
      traps: [
        {
          title: "One function written twice",
          body: "Making laws and running the government are two different functions. So are contesting elections and offering policies. Give each point a different job and one line on how the party does it.",
        },
        {
          title: "Bare headings with no line of explanation",
          body: "Writing only 'contest elections' and 'make laws' looks like a list, not an answer. Add one line under each heading saying what the party actually does.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxpp-opposition-role",
      name: "The role of the opposition party",
      intuition:
        "A cricket umpire does not play, but the game is fair only because someone is watching. The parties that lose an election watch the ruling party in the same way, so the government cannot do as it likes.",
      definition:
        "- The parties that **lose** the election play the role of **opposition** to the parties in power.\n" +
        "- They **voice different views** on the issues of the day.\n" +
        "- They **criticise the government** for its failures or wrong policies.\n" +
        "- They **mobilise opposition** to the government among the people.\n" +
        "- In this way they keep the ruling party in check, which is why opposition is counted as one of the functions of parties.",
      formula: {
        label: "Three jobs of the opposition",
        latex: "\\text{Different views} + \\text{Criticism of failures} + \\text{Mobilising people}",
      },
      authoredExample: {
        prompt: "A new state government passes a policy that many farmers dislike. What can the opposition parties do about it?",
        steps: [
          "Voice a different view on the policy in the legislature and outside it.",
          "Criticise the government for the wrong policy and point out where it fails the farmers.",
          "Mobilise the farmers and other people against the policy, so the government feels the pressure.",
        ],
        answer:
          "Voice a different view, criticise the wrong policy, and mobilise people against it, which keeps the government in check.",
      },
      selfCheckExample: {
        prompt: "Which parties play the role of opposition in a democracy?",
        steps: ["After an election one party or group forms the government.", "The parties that lost the election form the opposition."],
        answer: "The parties that lose the election.",
      },
      practiceSet: [
        {
          prompt: "Give two ways in which an opposition party checks the government.",
          answer: "It criticises the government for its failures or wrong policies, and it mobilises people against the government.",
        },
        {
          prompt: "True or false: the opposition is not one of the functions of political parties.",
          answer: "False. Playing the role of opposition is one of the functions the book lists.",
        },
      ],
      pyqExampleId: "312dc5c9-8d26-45b1-bc91-3272129f0f90",
      traps: [
        {
          title: "Opposition means opposing everything",
          body: "The book's words are voicing different views and criticising failures or wrong policies. Write that the opposition checks the government, not that it blocks every decision.",
        },
      ],
    },
  ],
};
