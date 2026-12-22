import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CT_COMMUNALISM_NOTE: SubtopicNote = {
  subtopicName: "Communalism, Regionalism and Corruption",
  title: "Communalism, Regionalism and Corruption",
  oneLineDefinition:
    "Communalism sets one religious group against others, regionalism puts one region above the nation, and corruption is the misuse of public power for private gain; each weakens national unity.",
  whyItMatters:
    "2 questions, both of 1 mark and both from 2023: a one-line definition of communalism, and an MCQ on what the Dr. D. M. Nanjundappa Committee was set up to check (regionalism).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxct-communalism",
      name: "Communalism: meaning and remedies",
      intuition:
        "Loving your own faith is not the problem. The problem begins when that love turns into dislike and fear of people of other faiths. That turn is what the word communalism names.",
      definition:
        "- **Communalism** is the feeling of loyalty to one's **own religious community** that leads to **hatred and opposition** towards **other religious communities**.\n" +
        "- It breaks the **unity and integrity** of the nation and can lead to riots and loss of life and property.\n" +
        "- India is a **secular** country: the state has no religion of its own and treats all religions equally.\n" +
        "- **Remedies:** teaching tolerance and respect for all religions in schools, strict action against those who spread religious hatred, responsible news and social media, and people of all faiths taking part in each other's festivals and in national celebrations.",
      formula: {
        label: "What makes it communalism",
        latex: "\\text{Loyalty to one's own religion} + \\text{hatred of other religions} \\rightarrow \\text{Communalism}",
      },
      authoredExample: {
        prompt: "Suggest measures to check communalism in India. Write in points.",
        steps: [
          "Teach children tolerance and respect for every religion, so that hatred does not take root.",
          "Take strict legal action against people who spread religious hatred or start riots.",
          "Newspapers, television and social media should not spread rumours that set one community against another.",
          "Encourage people of all faiths to celebrate festivals and national days together.",
        ],
        answer: "Education in tolerance, strict laws, responsible media and shared celebrations check communalism",
      },
      selfCheckExample: {
        prompt: "A man is proud of his own religion and also respects his neighbour's different faith. Is this communalism?",
        steps: [
          "Communalism needs two parts: loyalty to one's own religion AND hatred of other religions.",
          "Here the second part is missing: he respects the other faith.",
        ],
        answer: "No. Without hatred of other religions it is not communalism",
      },
      practiceSet: [
        { prompt: "What does it mean to say India is a secular country?", answer: "The state has no religion of its own and treats all religions equally" },
        { prompt: "Name one harmful effect of communalism.", answer: "It breaks national unity and can lead to riots and loss of life and property" },
        { prompt: "Give two measures to check communalism.", answer: "Teaching tolerance in schools, and strict action against those who spread religious hatred" },
      ],
      pyqExampleId: "209d1f55-833b-4956-bea6-6700c9384a1e",
      traps: [
        {
          title: "Defining communalism as \"following a religion\"",
          body: "Following a religion is a right. Communalism is loyalty to one's own religious group that turns into hatred of other religious groups. Both parts must be in the answer.",
        },
        {
          title: "Confusing communalism with regionalism",
          body: "Communalism is about religion. Regionalism is about a region, a language area or a state.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxct-regionalism-corruption",
      name: "Regionalism and corruption",
      intuition:
        "When one part of a state grows rich and another stays poor, people of the poorer part feel left out and start thinking of their region first and the nation second. Corruption makes it worse, because money meant for development never reaches the people.",
      definition:
        "- **Regionalism** is too much love for one's own **region**, placed above the interest of the **nation**.\n" +
        "- A main cause is **unequal development**: some regions get more roads, schools, industries and jobs than others.\n" +
        "- **Remedy:** balanced development of all regions. In Karnataka, the government set up the **Dr. D. M. Nanjundappa Committee** to study **regional imbalance** in the state and suggest ways to remove it.\n" +
        "- **Corruption** is the **misuse of public office or power for personal gain**, such as taking bribes.\n" +
        "- **Remedies for corruption:** strict laws and quick punishment, the **Lokayukta** in the states and the **Lokpal** at the centre, and the **Right to Information Act, 2005**, which lets citizens ask how public money is spent.",
      table: {
        columns: ["Challenge", "What it means", "One remedy"],
        rows: [
          { cells: ["Communalism", "Loyalty to one's own religion that turns into hatred of other religions", "Teaching tolerance and secular values"] },
          { cells: ["Regionalism", "Placing one's own region above the nation", "Balanced development of all regions"], noteAmber: "Board 2023 asked what the Dr. D. M. Nanjundappa Committee was set up to check: regionalism.", pyqExampleId: "67621ac4-4925-463d-8efb-14d962534d79" },
          { cells: ["Corruption", "Misuse of public office or power for personal gain", "Lokayukta, Lokpal and the Right to Information Act"] },
        ],
      },
      selfCheckExample: {
        prompt: "A group demands that jobs in their state go only to people born there, and protests against workers from other states. Which challenge does this show?",
        steps: [
          "The group puts its own state's interest above that of fellow Indians from other states.",
          "Placing one's own region above the nation is regionalism.",
        ],
        answer: "Regionalism",
      },
      practiceSet: [
        { prompt: "What is regionalism?", answer: "Too much love for one's own region, placed above the interest of the nation" },
        { prompt: "What is the main cause of regionalism?", answer: "Unequal development of different regions" },
        { prompt: "Which Act lets citizens ask the government how public money is spent?", answer: "The Right to Information Act, 2005" },
        { prompt: "Name the body that inquires into corruption complaints in a state.", answer: "The Lokayukta" },
      ],
      pyqExampleId: "67621ac4-4925-463d-8efb-14d962534d79",
      traps: [
        {
          title: "Linking the Nanjundappa Committee to corruption",
          body: "The Dr. D. M. Nanjundappa Committee studied regional imbalance in Karnataka. It is linked to regionalism, not to corruption, communalism or illiteracy.",
        },
        {
          title: "Thinking love for one's region is always regionalism",
          body: "Being proud of one's region is natural. It becomes regionalism when the region is placed above the nation.",
        },
      ],
    },
  ],
};
