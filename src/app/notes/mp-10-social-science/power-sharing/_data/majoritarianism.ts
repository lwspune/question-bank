import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PS_MAJORITARIANISM_NOTE: SubtopicNote = {
  subtopicName: "Majoritarianism in Sri Lanka",
  title: "Majoritarianism in Sri Lanka",
  oneLineDefinition:
    "After independence the Sinhala majority used its numbers to make Sinhala supreme; the Tamils felt left out, and the conflict turned into a civil war.",
  whyItMatters:
    "2 questions, both one-mark parts of the 2025 paper: a fill in the blank on the year Sri Lanka became independent, and a one-sentence answer asking the name for a conflict inside a country so violent that it looks like a war. Learn the year, 1948, and the book's two definitions, majoritarianism and civil war, word for word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxps-sinhala-measures",
      name: "The majoritarian measures and where they led",
      intuition:
        "A majority that wins every vote can still lose the country. Sri Lanka's government made one rule after another in favour of the Sinhala community, and each rule pushed the Tamils further away.",
      definition:
        "- **Majoritarianism:** the belief that the majority community should be able to rule a country in whichever way it wants, by disregarding the wishes and needs of the minority.\n" +
        "- **Sri Lanka emerged as an independent country in 1948.** The Sinhala leaders then sought **dominance over the government** because they were the majority. The elected government took a series of majoritarian steps to establish **Sinhala supremacy**.\n" +
        "- These steps, one after another, slowly increased the feeling of **alienation** among the Sri Lankan Tamils.\n" +
        "- **Civil war:** a violent conflict between opposing groups within a country that becomes so intense that it appears like a war.\n" +
        "- Sri Lanka's civil war killed thousands of people of both communities, made many families leave the country as **refugees**, and was a terrible setback to social, cultural and economic life. It **ended in 2009**.",
      table: {
        columns: ["Step taken", "What it did", "How Tamils saw it"],
        rows: [
          { cells: ["An Act of 1956", "Made Sinhala the only official language", "Their language, Tamil, was disregarded"] },
          { cells: ["Preferential policies", "Favoured Sinhala applicants for university places and government jobs", "Unfair treatment in jobs and other chances"] },
          { cells: ["A new constitution", "Said the state shall protect and foster Buddhism", "Added to their feeling of alienation"] },
          { cells: ["Tamil demands refused", "Demand for more autonomy to Tamil provinces was repeatedly denied", "By the 1980s groups demanded an independent Tamil Eelam in the north and east"] },
          {
            cells: ["Distrust turned to fighting", "Widespread conflict between the two communities", "It became a civil war"],
            pyqExampleId: "20168461-2c98-40fb-a889-a8ce23a400bd",
            noteAmber: "Board 2025 asked the name for such a conflict in one sentence.",
          },
        ],
      },
      practiceSet: [
        { prompt: "In which year was Sinhala made the only official language of Sri Lanka?", answer: "1956" },
        { prompt: "Which religion did the new constitution of Sri Lanka say the state would protect and foster?", answer: "Buddhism" },
        { prompt: "What did the Tamil groups formed by the 1980s demand?", answer: "An independent Tamil Eelam (state) in the north and east of Sri Lanka" },
        { prompt: "When did the civil war in Sri Lanka end?", answer: "In 2009" },
      ],
      selfCheckExample: {
        prompt: "What is majoritarianism?",
        steps: [
          "It is a belief about who should rule.",
          "It says the majority community may rule the country in any way it wants.",
          "It disregards the wishes and needs of the minority.",
        ],
        answer: "The belief that the majority community should rule a country as it wants, disregarding the wishes and needs of the minority",
      },
      pyqExampleId: "20168461-2c98-40fb-a889-a8ce23a400bd",
      traps: [
        {
          title: "Civil war or revolution",
          body: "The book's word for a violent conflict between groups inside one country that looks like a war is civil war. Write that exact term.",
        },
        {
          title: "Getting the 1956 Act wrong",
          body: "The 1956 Act made Sinhala the ONLY official language. It disregarded Tamil completely. Later the Tamils struggled for Tamil to be recognised as an official language as well.",
        },
        {
          title: "Saying the war is still going on",
          body: "Sri Lanka's civil war ended in 2009. Write it in the past tense.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxps-cause-effect",
      name: "A cause and effect answer in points",
      intuition:
        "Questions on Sri Lanka usually ask how a policy led to a result. Marks come when each step leads to the next, so write a chain, not a heap of facts.",
      definition:
        "Lay out the answer as a chain of four links:\n" +
        "- **Measure:** name the government step (the 1956 Act, preferential policies, the constitution on Buddhism).\n" +
        "- **Feeling:** say how the Tamils felt (alienation, denied equal political rights, ignored).\n" +
        "- **Demand:** say what they asked for (Tamil as an official language, regional autonomy, equal chances in education and jobs, later Tamil Eelam).\n" +
        "- **Result:** say what followed (strained relations, distrust, civil war, refugees, setback to the country).",
      formula: {
        label: "The answer chain",
        latex: "\\text{Measure} \\rightarrow \\text{Feeling} \\rightarrow \\text{Demand} \\rightarrow \\text{Result}",
      },
      authoredExample: {
        prompt: "How did the majoritarian measures of the Sri Lankan government harm the country? Answer in points.",
        steps: [
          "Measure: Sinhala was made the only official language, and Sinhala applicants were favoured for university places and government jobs.",
          "Feeling: the Sri Lankan Tamils felt alienated and believed the government ignored their language, culture and interests.",
          "Demand: they asked for Tamil as an official language and for autonomy for Tamil areas; when this was refused, some groups demanded Tamil Eelam.",
          "Result: distrust turned into a civil war that killed thousands and set back the social, cultural and economic life of the country.",
        ],
        answer: "Majority rule alienated the Tamils, their demands were refused, and the country fell into a long civil war",
      },
      selfCheckExample: {
        prompt: "Name three demands the Sri Lankan Tamils made before the 1980s.",
        steps: [
          "They wanted their language recognised.",
          "They wanted power for the areas where they lived.",
          "They wanted fair chances in schools, colleges and jobs.",
        ],
        answer: "Tamil as an official language, regional autonomy, and equality of opportunity in education and jobs",
      },
      practiceSet: [
        { prompt: "What feeling grew among the Sri Lankan Tamils because of the majoritarian measures?", answer: "A feeling of alienation" },
        { prompt: "Were the Tamil demands for more autonomy accepted?", answer: "No, they were repeatedly denied" },
      ],
      traps: [
        {
          title: "Listing measures without effects",
          body: "A three-mark answer that only lists the government steps loses marks. Join each step to the Tamil reaction and to the result.",
        },
        {
          title: "Putting Tamil Eelam first",
          body: "The first Tamil demands were for language, autonomy and equal chances. The demand for an independent Tamil Eelam came only by the 1980s, after these were refused.",
        },
      ],
    },
  ],
};
