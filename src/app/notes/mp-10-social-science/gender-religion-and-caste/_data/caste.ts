import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GR_CASTE_NOTE: SubtopicNote = {
  subtopicName: "Caste and Politics",
  title: "Caste and Politics",
  oneLineDefinition:
    "Caste is the social division special to India: a system of hereditary occupations backed by rituals. It has weakened with education and city life, yet it still shapes who votes for whom, and politics in turn reshapes caste groups.",
  whyItMatters:
    "2 questions, both one-mark objective parts. The 2023 paper asked in one word what most social divisions are based on, and a 2024 blank asked which social division is peculiar to India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgr-social-divisions",
      name: "Social divisions: born into or chosen",
      intuition:
        "Nobody picks the family, community or language group they are born into. Those differences come with birth. A few differences are our own choice, such as the job we take up or the religion we decide to follow.",
      definition:
        "- Most social differences come from the **accident of birth**: we belong to a community, caste or language group simply because we were born into it.\n" +
        "- Some differences come from our **choices**, such as the occupation we take up, or a religion we choose to follow or leave.\n" +
        "- The 2023 MP paper asked this as a one-word answer. The idea comes from an older Political Science chapter that the present NCERT book drops, so learn the one phrase and move on.",
      table: {
        columns: ["Basis", "Examples"],
        rows: [
          {
            cells: ["Accident of birth (most divisions)", "Community, caste, gender, language group"],
            pyqExampleId: "01c245fb-754f-446f-9c9f-5de65216555a",
            noteAmber: "Board 2023 asked for this phrase in one word or sentence.",
          },
          { cells: ["Our own choice", "Occupation, choosing to follow or not follow a religion"] },
        ],
      },
      practiceSet: [
        { prompt: "Give one social difference that comes from a person's own choice.", answer: "Occupation (or choosing a religion)" },
        { prompt: "Is a person's language group usually chosen or got by birth?", answer: "Got by birth" },
      ],
      pyqExampleId: "01c245fb-754f-446f-9c9f-5de65216555a",
      traps: [
        {
          title: "Writing caste or religion as the basis",
          body: "Caste and religion are kinds of social division. The question asks what most divisions rest on, and that is the accident of birth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgr-caste-system",
      name: "The caste system and how it has changed",
      intuition:
        "Every society has some inequality and some division of work, and in many the son does the father's job. India's caste system went further: rituals fixed the job, the marriage circle and even who could eat with whom.",
      definition:
        "- **Unlike gender and religion, caste division is special to India.**\n" +
        "- In the caste system, **hereditary occupational division was sanctioned by rituals**. A caste group did the same or similar work, **married within the group** and did not eat with other castes.\n" +
        "- It **excluded and discriminated** against the 'outcaste' groups, who faced **untouchability**.\n" +
        "- **Reformers** who worked for a society without caste inequality: **Jotiba Phule, Gandhiji, B.R. Ambedkar and Periyar Ramaswami Naicker**.\n" +
        "- **Why it is breaking down:** economic development, large scale **urbanisation**, growth of literacy and education, **occupational mobility**, and the weaker position of village landlords. The **Constitution prohibits caste based discrimination**.\n" +
        "- **What still continues:** most people marry within their caste or tribe; untouchability has not ended completely; groups that had education earlier still do better; caste is still closely linked to **economic status**.\n" +
        "- **Census 2011:** Scheduled Castes 16.6 per cent and Scheduled Tribes 8.6 per cent of the population.",
      table: {
        columns: ["Old caste system", "Caste in modern India"],
        rows: [
          {
            cells: ["Occupation fixed by birth and rituals", "Occupational mobility: a new generation takes up new work"],
            pyqExampleId: "33a7b1ca-ab84-424b-8804-ac93414ab061",
            noteAmber: "Board 2024 asked, as a blank, which social division is peculiar to India.",
          },
          { cells: ["Outcastes faced untouchability", "Untouchability banned by the Constitution, but not fully ended"] },
          { cells: ["No eating with other castes", "In cities it hardly matters who eats at the next table"] },
          { cells: ["Marriage within the caste", "Most people still marry within their caste or tribe"] },
          { cells: ["Only some castes could get education", "Those castes still do well in modern education"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two social reformers who worked for a society free of caste inequality.", answer: "Any two: Jotiba Phule, Gandhiji, B.R. Ambedkar, Periyar Ramaswami Naicker" },
        { prompt: "What is occupational mobility?", answer: "A shift from one occupation to another, usually when a new generation takes up work other than its ancestors'" },
        { prompt: "Give two reasons why the old ideas of caste hierarchy are breaking down.", answer: "Any two: urbanisation, growth of literacy and education, occupational mobility, economic development, the weaker position of village landlords" },
      ],
      pyqExampleId: "33a7b1ca-ab84-424b-8804-ac93414ab061",
      traps: [
        {
          title: "Saying caste has disappeared",
          body: "The old hierarchy is weakening, but marriage within the caste, some untouchability and the link with economic status continue. A full answer gives both sides.",
        },
        {
          title: "Calling every division of labour casteism",
          body: "All societies have some division of labour. What made caste different is that the hereditary division was backed by rituals.",
        },
        {
          title: "Getting the reformers wrong",
          body: "The four the book names are Jotiba Phule, Gandhiji, B.R. Ambedkar and Periyar Ramaswami Naicker. Do not add names the book does not give.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxgr-caste-in-politics",
      name: "Caste in politics and politics in caste",
      intuition:
        "Caste works on elections, and elections work on caste. Parties count castes when they pick candidates, but no caste votes as one block. At the same time, politics pushes caste groups to grow, join hands and demand their share.",
      definition:
        "- **Casteism** is the belief that caste is the **sole basis of social community**, like communalism for religion. Experience does not support it.\n" +
        "- **Caste in politics:** parties choose candidates by the **caste make-up** of the voters; governments include different castes and tribes; parties appeal to caste feeling. **Universal adult franchise** and one person one vote made leaders seek every group's support and woke up castes once treated as low.\n" +
        "- **Why caste alone does not decide elections:** no Lok Sabha constituency has a clear majority of one caste; no party gets all the votes of a caste; many voters have no candidate of their own caste; ruling parties and sitting members often lose; voters' tie to a party, their economic condition and the government's performance also matter.\n" +
        "- **Politics in caste:** a caste group grows by taking in neighbouring castes or sub-castes; caste groups form **coalitions** with others; new groups like **'backward' and 'forward'** castes appear. So **caste gets politicised**.\n" +
        "- **Good and bad:** it has helped Dalits and OBCs gain better access to decision making. But caste alone can **divert attention** from poverty, development and corruption, and can lead to tension and violence.",
      formula: {
        label: "A cause and effect answer",
        latex: "\\text{Point} \\rightarrow \\text{how it works} \\rightarrow \\text{effect on democracy}",
      },
      authoredExample: {
        prompt: "State two reasons why caste alone cannot decide election results in India. (2 marks)",
        steps: [
          "Point 1: no parliamentary constituency has a clear majority of one caste, so every candidate must win the trust of several castes.",
          "Point 2: no party gets all the votes of one caste, and rich and poor of the same caste often vote differently.",
        ],
        answer: "No constituency has a single caste majority, and no caste votes as one block",
      },
      selfCheckExample: {
        prompt: "Give one positive and one negative effect of caste in politics.",
        steps: [
          "Positive: Dalits and OBCs have gained better access to decision making.",
          "Negative: attention can move away from poverty, development and corruption, and conflict can follow.",
        ],
        answer: "Better access to power for Dalits and OBCs; but it can divert attention from real issues and cause tension",
      },
      practiceSet: [
        { prompt: "Name the new kinds of caste groups that have come up in politics.", answer: "'Backward' and 'forward' caste groups" },
        { prompt: "What does it mean when a caste is called a party's vote bank?", answer: "A large share of the voters of that caste vote for that party" },
        { prompt: "What is casteism?", answer: "The belief that caste is the sole basis of social community" },
      ],
      traps: [
        {
          title: "Politics gets caste ridden",
          body: "The book's line is the other way round: it is caste that gets politicised. Keep the order.",
        },
        {
          title: "Only the bad side",
          body: "A question on caste and politics wants both sides: wider access to power for Dalits and OBCs, and the danger of ignoring poverty and corruption.",
        },
        {
          title: "Vote bank means every voter",
          body: "No party wins all the votes of a caste. A vote bank only means a large share of that caste backs one party.",
        },
      ],
    },
  ],
};
