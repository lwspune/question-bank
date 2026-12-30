import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PS_MAJORITY_NOTE: SubtopicNote = {
  subtopicName: "Majoritarianism in Sri Lanka",
  title: "Majoritarianism in Sri Lanka and the Civil War",
  oneLineDefinition:
    "Majoritarianism is the belief that the majority community may rule as it likes, ignoring what the minority wants and needs.",
  whyItMatters:
    "7 questions, all from board papers: two in 2023, three in 2025 and two in 2026. The board asked what the Act of 1956 did, why the Sri Lankan Tamils felt alienated, and how distrust turned into civil war.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxps-measures",
      name: "The majoritarian measures",
      intuition:
        "Sri Lanka became independent in 1948. The leaders of the Sinhala community then used their numbers to take control, one measure after another. Each measure told the Tamils that the country did not treat them as equals.",
      definition:
        "- **Language:** an Act of **1956** made Sinhala the only official language and disregarded Tamil.\n" +
        "- **Jobs and study:** the governments followed preferential policies that favoured Sinhala applicants for university positions and government jobs.\n" +
        "- **Religion:** a new constitution said the state shall protect and foster Buddhism.\n" +
        "- **Effect:** the Sri Lankan Tamils felt that the major parties, led by Buddhist Sinhala leaders, did not care about their language and culture, denied them equal political rights and discriminated against them in jobs and other chances. Their alienation grew step by step.",
      formula: {
        label: "Three measures",
        latex: "\\text{Language (1956)} + \\text{Preference in jobs and study} + \\text{State protection for Buddhism} \\rightarrow \\text{Alienation}",
      },
      authoredExample: {
        prompt: "What is majoritarianism? Give any two examples of it from Sri Lanka. (3 marks)",
        steps: [
          "Meaning: the belief that the majority community should be able to rule a country in whichever way it wants, disregarding the wishes and needs of the minority.",
          "Example one: the government favoured Sinhala applicants for university positions and jobs in government.",
          "Example two: the new constitution bound the state to protect and foster Buddhism, the religion of most Sinhala speakers.",
        ],
        answer: "Majority rule that ignores the minority, shown by job preference for the Sinhalese and state backing for Buddhism",
      },
      pyqExampleId: "896f3b83-2827-4a3b-a671-c8ad9fb15b2a",
      selfCheckExample: {
        prompt: "A Tamil student of that time has the marks for a university seat but loses it to a Sinhala applicant. Which measure is at work, and what feeling would it add to?",
        steps: [
          "The government followed preferential policies for Sinhala applicants in universities and government jobs.",
          "Being passed over because of one's community adds to a feeling of being shut out.",
        ],
        answer: "The policy of preference for Sinhala applicants, which added to the alienation of the Sri Lankan Tamils",
      },
      practiceSet: [
        { prompt: "In which year did Sri Lanka become an independent country?", answer: "1948" },
        { prompt: "Which religion did the new constitution ask the state to protect and foster?", answer: "Buddhism" },
        { prompt: "Which language lost official standing under the Act of 1956?", answer: "Tamil" },
      ],
      traps: [
        {
          title: "Saying Tamil was made official in 1956",
          body: "Only Sinhala was recognised. An assertion that Tamil was adopted as the official language is false.",
        },
        {
          title: "Mixing up 1948 and 1956",
          body: "1948 is independence. 1956 is the Act on the official language.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxps-civil-war",
      name: "From distrust to civil war",
      intuition:
        "This is a chain. Unfair measures led to protest, protest was refused, demands grew bigger, and at last the two communities were at war. A good answer keeps the links in order.",
      definition:
        "- **Demands:** the Sri Lankan Tamils formed parties and struggled for Tamil as an official language, regional autonomy and equal opportunity in education and jobs.\n" +
        "- **Refusal:** more autonomy for the Tamil provinces was denied again and again.\n" +
        "- **By the 1980s:** several organisations demanded an independent **Tamil Eelam** (state) in the north and east.\n" +
        "- **War:** distrust became widespread conflict and then a **civil war**, a violent conflict between groups within a country that is so intense that it appears like a war.\n" +
        "- **Cost:** thousands were killed on both sides, many families left as refugees, many more lost their livelihoods, and the country's social, cultural and economic life suffered badly. The war ended in **2009**.",
      formula: {
        label: "Cause and effect chain",
        latex: "\\text{Majoritarian measures} \\rightarrow \\text{Demands refused} \\rightarrow \\text{Call for Tamil Eelam} \\rightarrow \\text{Civil war}",
      },
      authoredExample: {
        prompt: "Describe the effects of the civil war on Sri Lanka. (3 marks)",
        steps: [
          "Loss of life: thousands of people of both communities were killed.",
          "Displacement and work: many families had to leave the country as refugees, and many others lost their livelihoods.",
          "National life: the war badly set back the social, cultural and economic life of the country.",
        ],
        answer: "Deaths on both sides, refugees and lost livelihoods, and a severe setback to national life",
      },
      pyqExampleId: "4cc18f65-d63c-43b4-ba18-8b483f5a0bb3",
      selfCheckExample: {
        prompt: "What did the Sri Lankan Tamils struggle for before some of them asked for a separate state?",
        steps: [
          "First came language: recognition of Tamil as an official language.",
          "Then self-rule in their own provinces and a fair chance in education and jobs.",
        ],
        answer: "Tamil as an official language, regional autonomy and equal opportunity in education and jobs",
      },
      practiceSet: [
        { prompt: "In which year did the civil war in Sri Lanka end?", answer: "2009" },
        { prompt: "What name did the demanded Tamil state have?", answer: "Tamil Eelam" },
        { prompt: "In which parts of the island was that state to be?", answer: "The northern and eastern parts" },
      ],
      traps: [
        {
          title: "Saying the Tamils began by asking for a separate state",
          body: "Their first demands were for language rights, regional autonomy and equal chances. The demand for an independent state came from organisations formed by the 1980s.",
        },
        {
          title: "Counting the cost on one side only",
          body: "People of both communities died in the war. Write that the whole country suffered.",
        },
      ],
    },
  ],
};
