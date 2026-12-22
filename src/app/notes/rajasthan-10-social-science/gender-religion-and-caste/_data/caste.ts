import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GR_CASTE_NOTE: SubtopicNote = {
  subtopicName: "Caste and Politics",
  title: "Caste and Politics",
  oneLineDefinition:
    "Caste is a social division special to India; it has weakened with education and city life but not disappeared, and it shows up in politics in several forms, some good and some harmful.",
  whyItMatters:
    "3 questions. A one-line answer in 2023 asked what social divisions are mostly based on (birth), a 2024 MCQ asked the word for a person who treats caste as the main basis of community (casteist), and a 2-mark answer in 2026 asked one form caste takes in politics. Learn the words exactly, and the forms of caste in politics as a list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgr-born-into",
      name: "Social divisions and the caste system",
      intuition:
        "Nobody picks the family, the caste, the religion or the region they are born into. Divisions that come with birth are the hardest to escape, and in India caste was the strictest of them.",
      definition:
        "- Most social divisions come from **birth**: a person does not choose the caste, religion, language or region they are born into.\n" +
        "- Unlike gender and religion, **caste division is special to India**. In the caste system, **hereditary occupational division** was sanctioned by **rituals**. Members of one caste were expected to follow similar work, **marry within** the caste and not eat with other castes.\n" +
        "- The system rested on **exclusion of and discrimination against the \"outcaste\" groups**, who suffered untouchability. **Jotiba Phule, Gandhiji, B.R. Ambedkar and Periyar Ramaswami Naicker** worked for a society without caste inequality.\n" +
        "- With economic development, **urbanisation**, more literacy and education, **occupational mobility** and weaker landlords in villages, the old caste hierarchy is breaking down. The Constitution prohibits caste discrimination.\n" +
        "- Caste has **not disappeared**: most people still marry within their caste or tribe, untouchability has not ended completely, and caste is still closely linked to economic status.\n" +
        "- In 2011 the **Scheduled Castes** were 16.6 per cent and the **Scheduled Tribes** 8.6 per cent of India's population.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Social division by birth", "A division based on what a person is born into: caste, religion, language or region"],
            noteAmber: "Board 2023 asked, as a one-line answer, what social division is mostly based on: birth.",
          },
          { cells: ["Caste hierarchy", "A ladder-like order with every caste group placed from the \"highest\" to the \"lowest\""] },
          { cells: ["Urbanisation", "The shift of population from rural areas to urban areas"] },
          { cells: ["Occupational mobility", "A shift from one occupation to another, usually when a new generation takes up work other than its ancestors'"] },
          { cells: ["Scheduled Castes and Scheduled Tribes", "Dalits, once treated as outcaste; and Adivasis, communities that lived a secluded life in hills and forests"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two social reformers who worked for a society without caste inequality.", answer: "Any two of Jotiba Phule, Gandhiji, B.R. Ambedkar and Periyar Ramaswami Naicker" },
        { prompt: "What share of India's population were the Scheduled Castes in 2011?", answer: "16.6 per cent" },
        { prompt: "Name two changes that weakened the caste hierarchy in modern India.", answer: "Any two: economic development, urbanisation, growth of literacy and education, occupational mobility, weaker position of landlords in villages" },
      ],
      pyqExampleId: "abd94714-88fe-4579-a459-bdf335088451",
      traps: [
        {
          title: "Caste said to have disappeared",
          body: "Caste has weakened but not disappeared: most marriages are still within the caste, and untouchability has not ended completely.",
        },
        {
          title: "Caste called a world-wide division",
          body: "Gender and religious divisions are found in many countries. Social division based on caste is peculiar to India.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxgr-caste-forms",
      name: "Caste in politics",
      intuition:
        "Parties want to win, so they look at which castes live in a constituency and plan around them. But voters are not sheep of their caste: they also judge the government's work and the leaders.",
      definition:
        "- **Casteism** is rooted in the belief that caste is the **sole basis of social community**: people of one caste have the same interests, not shared with any other caste. Experience does not bear this out.\n" +
        "- **Forms of caste in politics:** parties choose candidates keeping in mind the **caste composition** of the electorate; governments include representatives of different castes and tribes; parties and candidates **appeal to caste sentiment**; some parties are known to favour some castes.\n" +
        "- **Universal adult franchise** and **one person, one vote** made leaders seek support from every group, and made castes once treated as inferior **aware of their rights**.\n" +
        "- **Elections are not only about caste.** No parliamentary constituency has a clear majority of one caste; no party gets all the votes of a caste; voters' attachment to parties is often stronger than to caste; rich and poor of one caste vote differently; and the government's work and leaders' popularity often decide elections.\n" +
        "- **Politics in caste:** politics also changes caste. Each caste group tries to grow by taking in neighbouring castes or sub-castes; caste groups must form coalitions and negotiate with others; and new groups such as \"backward\" and \"forward\" caste groups have come up.\n" +
        "- Caste politics helped people from Dalit and OBC castes gain better access to decision making. But an exclusive focus on caste can produce negative results and divert attention from issues like **poverty, development and corruption**.",
      formula: {
        label: "Caste in politics, both ways",
        latex: "\\text{caste} \\rightarrow \\text{candidates, ministries, appeals, vote banks} \\quad ; \\quad \\text{politics} \\rightarrow \\text{new caste coalitions and groups}",
      },
      authoredExample: {
        prompt: "Some people say elections in India are all about caste. Give three reasons why this is not true.",
        steps: [
          "No parliamentary constituency has a clear majority of one caste, so every party must win the trust of more than one caste and community.",
          "No party wins all the votes of a caste; voters' attachment to a party is often stronger than their attachment to their caste.",
          "Rich and poor, or men and women, of the same caste often vote differently, and the government's performance and the leaders' popularity are often decisive.",
        ],
        answer: "No caste has a majority in any constituency, no party gets a whole caste's votes, and voters also judge performance and leaders",
      },
      selfCheckExample: {
        prompt: "How did universal adult franchise change the castes once treated as inferior?",
        steps: [
          "With one person, one vote, leaders had to seek the support of every group.",
          "This brought a new awareness of their rights among castes that had been treated as inferior and low.",
        ],
        answer: "It gave them a new consciousness of their rights, since every vote now counted",
      },
      practiceSet: [
        { prompt: "What is casteism?", answer: "The belief that caste is the sole basis of social community" },
        { prompt: "Name two issues that an exclusive focus on caste in politics can divert attention from.", answer: "Any two of poverty, development and corruption" },
        { prompt: "What is meant by politics in caste?", answer: "Politics also changes caste: caste groups form coalitions and new groups such as backward and forward castes come up" },
      ],
      pyqExampleId: "68ba56c6-719c-4f73-b855-7cc106292639",
      traps: [
        {
          title: "A caste votes as one block",
          body: "No party wins all the votes of a caste or community. A \"vote bank\" only means that a large share of that caste votes for one party.",
        },
        {
          title: "Casteist confused with communalist",
          body: "A casteist treats caste as the main basis of community; a communalist does the same with religion. Board 2024 offered both as options.",
        },
        {
          title: "Caste in politics has only harmful effects",
          body: "It also helped Dalit and OBC groups gain a better share of decision making. The harm comes from an exclusive focus on caste.",
        },
      ],
    },
  ],
};
