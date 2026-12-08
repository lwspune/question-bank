import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_CG_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Constitution and Rights",
  title: "The Constitution and Fundamental Rights",
  oneLineDefinition:
    "The Constitution is the country's highest law: its Preamble states whose it is and what it aims at, and its Fundamental Rights protect every citizen, with equality as the first of them.",
  whyItMatters:
    "Ten of the chapter's 25 questions are on this page: five on the Constitution itself (the Preamble, amendments, Schedules, the President's age, democracy in Nepal) and five on Fundamental Rights, three of them on the Right to Equality.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9cgri-preamble",
      name: "The Constitution and the Preamble",
      intuition:
        "A constitution is the rule book that every other law must obey. India's came into force on 26 January 1950, and its first page, the Preamble, says in one sentence where its power comes from and what kind of country it sets up.",
      definition:
        "- The Constitution came into force on **26 January 1950**. Dr B. R. Ambedkar chaired its Drafting Committee.\n" +
        "- The **Preamble** begins **We, the people of India**: the power of the Constitution comes from the people.\n" +
        "- It calls India **Sovereign, Socialist, Secular, Democratic Republic**. The words **Socialist**, **Secular** and **Integrity** were added by the **42nd Amendment (1976)**.\n" +
        "- The Constitution began with **8 Schedules**; today it has **12**.\n" +
        "- Minimum ages: **President 35**, Lok Sabha member **25**, Rajya Sabha member **30**, voter **18**.\n" +
        "- Neighbours: **Nepal** turned democratic after a people's movement in **2006**; its king was removed in 2008.",
      table: {
        columns: ["Post or right", "Minimum age"],
        rows: [
          { cells: ["Voter", "18"] },
          { cells: ["Member of Lok Sabha or state assembly", "25"] },
          { cells: ["Member of Rajya Sabha", "30"] },
          { cells: ["President, Vice-President", "35"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does the word Republic in the Preamble mean?",
        steps: ["Ask who the head of the state is and how the person gets the post."],
        answer: "The head of the state is elected, not a hereditary king or queen",
      },
      practiceSet: [
        { prompt: "On what date did the Constitution come into force?", answer: "26 January 1950" },
        { prompt: "Who chaired the Drafting Committee of the Constitution?", answer: "Dr B. R. Ambedkar" },
        { prompt: "What is the minimum age to vote in India?", answer: "18 years" },
        { prompt: "Name the word, added in 1976, that means the State has no religion of its own.", answer: "Secular" },
      ],
      pyqExampleId: "2391e8da-29fd-403b-9bd3-a61a7457dcd1",
      traps: [
        {
          title: "Adopted against came into force",
          body: "The Constitution was adopted on 26 November 1949 and came into force two months later. Read which of the two dates a question asks for.",
        },
        {
          title: "Then and now",
          body: "Some counts in the Constitution have grown since 1950. When a question asks for a number, give today's figure unless it says at the start.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9cgri-rights",
      name: "Fundamental Rights",
      intuition:
        "Fundamental Rights are promises the State makes to every citizen, which even Parliament cannot take away by an ordinary law. If one is broken, a citizen can go straight to the Supreme Court; that last right is what makes all the others real.",
      definition:
        "- Six Fundamental Rights: **Equality** (Articles 14 to 18), **Freedom** (19 to 22), **against Exploitation** (23, 24), **Freedom of Religion** (25 to 28), **Cultural and Educational** (29, 30), **Constitutional Remedies** (32).\n" +
        "- **Article 14**: equality before the law. **Article 15**: no discrimination on grounds of religion, race, caste, sex or place of birth. **Article 17**: untouchability abolished.\n" +
        "- **Article 21**: right to life and personal liberty. The Supreme Court read the right to education into it; **Article 21A** (2002) made free education for children aged **6 to 14** a Fundamental Right.\n" +
        "- **Article 22**: an arrested person must be told why, may consult a lawyer, and must be produced before a magistrate within **24 hours**.\n" +
        "- Dr Ambedkar called the Right to Constitutional Remedies the **heart and soul** of the Constitution.",
      table: {
        columns: ["Situation", "Right broken"],
        rows: [
          { cells: ["A child of 12 made to work in a factory", "Right against Exploitation"] },
          { cells: ["A newspaper stopped from printing an opinion", "Right to Freedom"] },
          { cells: ["A community not allowed to run its own school", "Cultural and Educational Rights"] },
          { cells: ["Entry to a well refused because of caste", "Right to Equality"] },
        ],
      },
      selfCheckExample: {
        prompt: "A person is arrested and kept for three days without being taken to a magistrate. Which article is broken?",
        steps: ["Which article lays down the safeguards on arrest?"],
        answer: "Article 22",
      },
      practiceSet: [
        { prompt: "Which article abolishes untouchability?", answer: "Article 17" },
        { prompt: "Which Fundamental Right lets a citizen go straight to the Supreme Court?", answer: "Right to Constitutional Remedies (Article 32)" },
        { prompt: "Free education is a Fundamental Right for children of what ages?", answer: "6 to 14 years" },
        { prompt: "Which Fundamental Right covers Articles 25 to 28?", answer: "Right to Freedom of Religion" },
      ],
      pyqExampleId: "246fec8f-73dd-442f-9802-fd73919c46ba",
      traps: [
        {
          title: "Article numbers inside a right",
          body: "Each right covers a run of articles. A question may name the right and ask for one article within it, or the other way round, so learn both.",
        },
        {
          title: "Rights against duties",
          body: "Fundamental Duties (Article 51A, such as protecting the environment) are not rights and cannot be taken to court. Do not mix the two lists.",
        },
      ],
    },
  ],
};
