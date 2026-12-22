import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PS_MAJORITY_NOTE: SubtopicNote = {
  subtopicName: "Majoritarianism in Sri Lanka",
  title: "Majoritarianism in Sri Lanka",
  oneLineDefinition:
    "Soon after freedom in 1948, Sri Lanka's elected government passed one law after another in favour of the Sinhala majority, and the Tamils were pushed away until civil war broke out.",
  whyItMatters:
    "7 questions, the busiest page of the chapter, asked in every paper from 2023 to 2026. The year of independence came twice (a blank in 2023, an MCQ in 2026); the 1956 language law and Buddhism came in 2024; the religion of the Sinhala speakers in 2025; the two ethnic groups in 2026; and a short written answer in 2025 asked for two government policies that strained relations.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxps-two-groups",
      name: "The two main groups of Sri Lanka and their religions",
      intuition:
        "Most of Sri Lanka's people belong to one of two language groups. Each group mostly follows a different religion, and the paper asks both the group names and the religions.",
      definition:
        "- Two big groups make up most of the country: **Sinhala speakers, 74 per cent**, and **Tamil speakers, 18 per cent**.\n" +
        "- Tamil speakers split into two. The **Sri Lankan Tamils (13 per cent)** belong to the island. The **Indian Tamils** descend from workers brought from India to the plantations during colonial rule.\n" +
        "- The Sri Lankan Tamils are concentrated in the **north and east**.\n" +
        "- Religion: the Sinhala speakers are mostly **Buddhist**, while the Tamils are mostly **Hindu or Muslim**.\n" +
        "- Roughly **7 per cent** are **Christians**, found among both Tamils and Sinhalese.",
      table: {
        columns: ["Group", "Share of people", "Main religion"],
        rows: [
          {
            cells: ["Sinhala speakers (Sinhalese)", "74 per cent", "Buddhism"],
            noteAmber: "Board 2025 asked the religion of most Sinhala speakers as a blank: Buddhists.",
          },
          {
            cells: ["Tamil speakers (Tamils)", "18 per cent", "Hinduism or Islam"],
            noteAmber: "Board 2026 asked the names of the two ethnic groups. Write both: Sinhala speakers and Tamil speakers.",
            pyqExampleId: "12a498bc-de6c-4059-83cb-ad6d76dbc988",
          },
          { cells: ["Sri Lankan Tamils (a part of the Tamils)", "13 per cent", "Hinduism or Islam"] },
          { cells: ["Christians (from both groups)", "About 7 per cent", "Christianity"] },
        ],
        caption: "Indian Tamils came from India as plantation workers during the colonial period.",
      },
      practiceSet: [
        { prompt: "What share of Sri Lanka's people are Tamil speakers?", answer: "18 per cent" },
        { prompt: "What are the Tamils who are natives of Sri Lanka called?", answer: "Sri Lankan Tamils" },
        { prompt: "Which religions do most Tamils of Sri Lanka follow?", answer: "Hinduism or Islam" },
        { prompt: "In which parts of Sri Lanka are most Sri Lankan Tamils found?", answer: "The north and the east" },
      ],
      selfCheckExample: {
        prompt: "How are Indian Tamils different from Sri Lankan Tamils?",
        steps: [
          "Sri Lankan Tamils are natives of Sri Lanka and make up 13 per cent of its people.",
          "Indian Tamils are those whose forefathers were brought from India as plantation workers in the colonial period.",
        ],
        answer: "Sri Lankan Tamils are natives; Indian Tamils descend from plantation workers who came from India in colonial times",
      },
      pyqExampleId: "12a498bc-de6c-4059-83cb-ad6d76dbc988",
      traps: [
        {
          title: "Calling the Sinhala speakers Hindus",
          body: "Most Sinhala speakers are Buddhists. It is the Tamils who are mostly Hindus or Muslims.",
        },
        {
          title: "Adding the 13 per cent to the 18 per cent",
          body: "The 13 per cent of Sri Lankan Tamils is a part of the 18 per cent of Tamil speakers, not extra to it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxps-majoritarian-steps",
      name: "Independence, the majoritarian steps and the civil war",
      intuition:
        "Majority rule became majority dominance. The Sinhala leaders used their numbers to make their language and religion first in the country, and the Tamils felt they had no place in it.",
      definition:
        "- Sri Lanka became an **independent country in 1948**.\n" +
        "- Being the larger community, the Sinhala leaders set out to control the government. One democratically elected government after another passed **majoritarian measures** to make the Sinhala community supreme.\n" +
        "- **Majoritarianism** (the book's term): the belief that the majority community may rule the country exactly as it likes, ignoring what the minority wants and needs.\n" +
        "- Step by step the Sri Lankan Tamils grew **alienated**. They believed the constitution and the policies denied them equal political rights and fair treatment in jobs.\n" +
        "- Their parties fought for three things: Tamil as an official language, **regional autonomy**, and equal opportunity in education and jobs. Again and again, more autonomy for Tamil provinces was refused. By the **1980s** several groups were demanding a separate state, **Tamil Eelam**, in the north and east.\n" +
        "- **Civil war:** fighting between opposing groups inside one country that grows so violent that it looks like a war. Sri Lanka's civil war killed thousands on both sides, drove many families abroad as refugees and badly set back the country. It **ended in 2009**.",
      table: {
        columns: ["When", "What happened"],
        rows: [
          {
            cells: ["1948", "Sri Lanka became an independent nation"],
            noteAmber: "Board 2026 asked the year as an MCQ (1946, 1947, 1948, 1949); the 2023 paper asked it as a blank.",
            pyqExampleId: "f6ef7aaa-4677-4d3f-932e-6074014b94f7",
          },
          {
            cells: ["1956", "An Act made Sinhala the only official language, disregarding Tamil"],
            noteAmber: "Board 2024 asked which language was declared official in 1956: Sinhala.",
            pyqExampleId: "db20a1f9-3445-4d90-8dce-ae804010ea7a",
          },
          { cells: ["After 1956", "Preferential policies favoured Sinhala applicants for university places and government jobs"] },
          {
            cells: ["A new constitution", "Said the state shall protect and foster Buddhism"],
            noteAmber: "Board 2024 put this as a blank: Buddhism was given the special place of the state's religion.",
          },
          { cells: ["By the 1980s", "Groups demanded an independent Tamil Eelam in the north and east"] },
          { cells: ["2009", "The civil war ended"] },
        ],
      },
      practiceSet: [
        { prompt: "What did the Act of 1956 do to the Tamil language?", answer: "It disregarded Tamil by making Sinhala the only official language" },
        { prompt: "What is the name of the separate state that Tamil groups demanded by the 1980s?", answer: "Tamil Eelam" },
        { prompt: "In which year did the civil war in Sri Lanka end?", answer: "2009" },
        { prompt: "Name the feeling of being shut out that grew among the Sri Lankan Tamils.", answer: "Alienation" },
      ],
      selfCheckExample: {
        prompt: "Define civil war in one sentence.",
        steps: [
          "Say where the fighting is: inside one country, between groups opposed to each other.",
          "Say how bad it is: so violent and intense that it looks like a war.",
        ],
        answer: "A civil war is a conflict between opposing groups inside one country that turns so violent that it looks like a war",
      },
      pyqExampleId: "f6ef7aaa-4677-4d3f-932e-6074014b94f7",
      traps: [
        {
          title: "Taking 1947 for Sri Lanka",
          body: "India became free in 1947. Sri Lanka became independent a year later, in 1948. An MCQ puts both years side by side to catch you.",
        },
        {
          title: "Mixing up 1948 and 1956",
          body: "1948 is the year of independence. 1956 is the year of the Act that made Sinhala the only official language.",
        },
        {
          title: "Saying Sinhala and Tamil were both made official in 1956",
          body: "The 1956 Act recognised Sinhala ONLY. Getting Tamil recognised as an official language was one of the later Tamil demands.",
        },
        {
          title: "Thinking the war is still on",
          body: "Sri Lanka's civil war ended in 2009, so describe it in the past tense.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxps-policies-answer",
      name: "Writing the policies that strained relations",
      intuition:
        "A short answer on Sri Lanka's policies wins its marks for naming each policy exactly and saying whom it hurt. Two clear points beat a long paragraph.",
      definition:
        "For each policy, write one numbered point with two parts:\n" +
        "- **What the government did:** the 1956 Act on Sinhala as the only official language; preferential policies for Sinhala applicants in universities and government jobs; the constitution's promise to protect and foster Buddhism.\n" +
        "- **Why the Tamils were hurt:** their language was disregarded; they lost fair chances in education and jobs; the state favoured a religion most Tamils did not follow.\n" +
        "- If the question says \"any two\", write two points well. A third short point is a safe extra, not a must.",
      formula: {
        label: "One point per policy",
        latex: "\\text{Policy} + \\text{whom it hurt} = \\text{one point}",
      },
      authoredExample: {
        prompt: "How did the Sri Lankan Tamils see the political parties and the constitution of their country? Write two points.",
        steps: [
          "1. Parties: they felt that none of the major parties, led by Buddhist Sinhala leaders, cared about their language and culture.",
          "2. Constitution and policies: they felt these denied them equal political rights, treated them unfairly in jobs and other chances, and ignored their interests.",
        ],
        answer: "They saw the major parties as blind to Tamil language and culture, and the constitution as denying them equal rights and fair chances",
      },
      selfCheckExample: {
        prompt: "Name the three demands the Sri Lankan Tamils made before they asked for a separate state.",
        steps: [
          "Recognition of their language.",
          "Power for the provinces where they lived.",
          "Fair chances in education and jobs.",
        ],
        answer: "Recognition of Tamil as an official language, autonomy for the regions, and equal opportunity in education and jobs",
      },
      practiceSet: [
        { prompt: "Sri Lanka's new constitution promised special care to one religion. Which one?", answer: "Buddhism" },
        { prompt: "Were the Tamil demands for more autonomy to their provinces accepted?", answer: "No, they were denied again and again" },
      ],
      pyqExampleId: "fa064586-618f-4f5c-b44a-d1e0ed36a153",
      traps: [
        {
          title: "Writing results instead of policies",
          body: "Civil war and refugees are results. When the question asks for policies, name what the government did: the language Act, the job and university preferences, the support for Buddhism.",
        },
        {
          title: "Leaving the year off the language Act",
          body: "Write \"an Act of 1956 made Sinhala the only official language\". The year makes the point exact.",
        },
      ],
    },
  ],
};
