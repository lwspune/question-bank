import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GR_CASTE_NOTE: SubtopicNote = {
  subtopicName: "Caste and Politics",
  title: "Caste and Politics: Change, Continuing Inequality and Elections",
  oneLineDefinition:
    "Caste is a hereditary system of occupational groups, sanctioned by rituals, that has changed greatly but still shapes marriage, economic status and politics.",
  whyItMatters:
    "4 questions. One came from a board paper, in 2023, and asked how the caste system has changed in modern India. The NCERT exercises ask about continuing inequalities and why caste alone does not decide elections.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgr-caste-change",
      name: "How caste has changed",
      intuition:
        "Cities, schools and new jobs mixed people up, and the law forbade discrimination. Old ranks lost much of their grip.",
      definition:
        "- Caste is **special to India**. Its hereditary division of occupation was **sanctioned by rituals**; members were to marry within the group and not eat with others.\n" +
        "- It excluded and discriminated against the outcaste groups through **untouchability**.\n" +
        "- Reformers such as **Jotiba Phule, Gandhiji, B.R. Ambedkar and Periyar Ramaswami Naicker** worked for a society without caste inequality.\n" +
        "- **Reasons for change:** economic development, large scale urbanisation, growth of literacy and education, occupational mobility, the weakening of landlords in villages, and the Constitution's ban on caste discrimination with policies to reverse injustice.",
      formula: {
        label: "Causes of change",
        latex: "\\text{Development} + \\text{Urbanisation} + \\text{Education} + \\text{Mobility} + \\text{Law} \\rightarrow \\text{Weaker hierarchy}",
      },
      authoredExample: {
        prompt: "A weaver's daughter studies engineering and works in a city. Which changes in society does this show? (2 marks)",
        steps: [
          "Occupational mobility: she takes up work different from her family's.",
          "Education and urbanisation: she studied and now lives in a city, where old caste lines matter less.",
        ],
        answer: "Occupational mobility, education and urbanisation",
      },
      pyqExampleId: "b6f22e00-a901-44b3-a3ce-7d0debd52971",
      selfCheckExample: {
        prompt: "What does urbanisation mean, and how can it weaken caste ideas?",
        steps: [
          "It is the shift of people from rural to urban areas.",
          "In towns people travel and eat together without knowing each other's caste.",
        ],
        answer: "Movement from village to city, where daily mixing weakens old notions",
      },
      practiceSet: [
        { prompt: "Which kind of social division is peculiar to India?", answer: "Caste" },
        { prompt: "What is the shift from one occupation to another, often by a new generation, called?", answer: "Occupational mobility" },
        { prompt: "Name one reformer who worked against caste inequality.", answer: "Any one of Jotiba Phule, Gandhiji, B.R. Ambedkar or Periyar Ramaswami Naicker" },
      ],
      traps: [
        {
          title: "Saying caste has disappeared",
          body: "It has changed greatly, but it has not gone. Give both sides if the question asks about today.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgr-caste-inequality",
      name: "Caste inequality today",
      intuition:
        "The law has changed faster than the effects of centuries. Marriage, schooling and income still show the old order.",
      definition:
        "- Most people still marry within their caste or tribe.\n" +
        "- **Untouchability** has not ended completely despite the ban.\n" +
        "- Groups with earlier access to education did well in modern education; others lagged, so upper castes are very large in number among the urban middle class.\n" +
        "- **Economic status** still follows the old order: upper castes best off, Dalits and Adivasis worst off, backward classes in between. Poverty is higher among the lowest castes.\n" +
        "- There are now rich and poor people in every caste, which was not so twenty or thirty years ago.\n" +
        "- **Census:** Scheduled Castes were 16.6 per cent and Scheduled Tribes 8.6 per cent in 2011. OBC were about 41 per cent by a 2004-05 survey estimate.",
      formula: {
        label: "Where inequality shows",
        latex: "\\text{Marriage} + \\text{Untouchability} + \\text{Education} + \\text{Income}",
      },
      authoredExample: {
        prompt: "\"Rich people are found in every caste now, so caste no longer matters for money.\" Comment. (3 marks)",
        steps: [
          "The first part is right: there are very rich and very poor people in every caste.",
          "But on average the upper castes are still best off and Dalits and Adivasis worst off.",
          "Upper castes are over represented among the rich, so caste is still linked to economic status.",
        ],
        answer: "The statement is only partly true: caste is still strongly linked to economic status",
      },
      pyqExampleId: "e5e3a60e-f5d8-402f-a1be-83097aa50da9",
      selfCheckExample: {
        prompt: "Why are there so many upper caste people in the urban middle class?",
        steps: [
          "Upper castes had access to education under the old system.",
          "They did well in modern education too, which led to middle class jobs.",
        ],
        answer: "Because earlier access to education carried into modern education",
      },
      practiceSet: [
        { prompt: "Which group is commonly known as Dalits?", answer: "The Scheduled Castes" },
        { prompt: "Which group is often referred to as Adivasis?", answer: "The Scheduled Tribes" },
      ],
      traps: [
        {
          title: "Adding OBC to the Census count",
          body: "The Census does not yet count Other Backward Classes; their share comes from survey estimates.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgr-caste-politics",
      name: "Caste in politics",
      intuition:
        "Caste counts at election time, but it cannot win a seat alone. Seats have many castes and voters change their minds.",
      definition:
        "- Parties choose candidates keeping **caste composition** in mind; governments include different castes and tribes.\n" +
        "- Parties and candidates appeal to caste feeling; some are seen as representing certain castes.\n" +
        "- **One person one vote** made parties seek support of all, and raised awareness among those once treated as low.\n" +
        "- **Why caste alone cannot decide:** no constituency has a clear majority of one caste; no party gets all votes of a caste; many parties may field candidates of one caste; many voters have no candidate of their caste; sitting members and ruling parties often lose.",
      formula: {
        label: "Why elections are not only about caste",
        latex: "\\text{No single majority} + \\text{No full vote bank} + \\text{Changing choice} \\rightarrow \\text{Many factors decide}",
      },
      authoredExample: {
        prompt: "A party believes it will win because its candidate belongs to the largest caste in the area. Why may it be wrong? (2 marks)",
        steps: [
          "The largest caste need not be a majority, so the candidate needs other communities too.",
          "Voters of one caste may split between parties, and some may vote on the record of the candidate.",
        ],
        answer: "No single caste is a majority and no caste votes as one block",
      },
      pyqExampleId: "c5213b53-2993-415e-8fb2-f21f2ddc0295",
      selfCheckExample: {
        prompt: "What does the term \"vote bank\" of a party usually mean?",
        steps: [
          "It does not mean every member of the caste votes for it.",
          "It means a large proportion of them do.",
        ],
        answer: "A large proportion of the voters of that caste vote for the party",
      },
      practiceSet: [
        { prompt: "What do governments usually take care of when giving places to members?", answer: "Representation of different castes and tribes" },
        { prompt: "What fact about sitting MPs shows that voters are not fixed to a caste?", answer: "They often lose elections" },
      ],
      traps: [
        {
          title: "Writing that elections depend only on caste",
          body: "Caste matters but is not the only factor. Give at least two reasons.",
        },
      ],
    },
  ],
};
