/**
 * AILET (NLU Delhi, BA LLB) taxonomy. One SUBJECT per printed section, merged
 * across the two patterns: 2018-2021 printed English, General Knowledge, Legal
 * Aptitude, Reasoning and Mathematics; 2022 on, English, Current Affairs and
 * General Knowledge, and Logical Reasoning. "General Knowledge" and "Current
 * Affairs and General Knowledge" are one subject here, and so are "Reasoning" and
 * "Logical Reasoning": the same kind of question under two printed names.
 *
 * NLU Delhi publishes no topic syllabus beyond the sections, so chapters are cut
 * the way a candidate prepares, matching CLAT's where the work is the same. A
 * question's chapter and subtopic are picked VERBATIM from here; assembleYear()
 * refuses anything else.
 */
export type AiletChapter = { name: string; subtopics: readonly string[] };
export type AiletSubject = { name: string; chapters: readonly AiletChapter[] };

export const AILET_TAXONOMY: readonly AiletSubject[] = [
  {
    name: "English",
    chapters: [
      { name: "Reading Comprehension", subtopics: ["Main idea and purpose", "Inference and detail", "Tone, style and devices", "Word meaning in context"] },
      { name: "Vocabulary", subtopics: ["Synonyms and antonyms", "Word meaning and usage", "Idioms and phrases", "Commonly confused words"] },
      { name: "Grammar and Usage", subtopics: ["Error spotting and sentence correction", "Fill in the blanks", "Punctuation and spelling", "Parts of speech"] },
      { name: "Sentence Arrangement", subtopics: ["Sentence and paragraph order"] },
      { name: "Figures of Speech", subtopics: ["Figures of speech and literary terms"] },
    ],
  },
  {
    name: "Current Affairs and General Knowledge",
    chapters: [
      { name: "Polity and Governance", subtopics: ["Constitution and Parliament", "Government schemes and policy", "Courts and law in the news"] },
      { name: "International Affairs", subtopics: ["International organisations and summits", "India and the world", "Conflicts and global events"] },
      { name: "Economy and Business", subtopics: ["Economy and finance", "Trade, business and industry"] },
      { name: "Science, Technology and Environment", subtopics: ["Science and technology", "Space and defence technology", "Environment and climate"] },
      { name: "Awards, Sports and Personalities", subtopics: ["Awards and honours", "Sports", "Persons in the news"] },
      { name: "History, Geography and Culture", subtopics: ["History", "Geography", "Art, culture and heritage"] },
    ],
  },
  {
    name: "Legal Aptitude",
    chapters: [
      { name: "Constitutional Law", subtopics: ["Fundamental rights", "Constitutional bodies and governance", "Elections and federalism"] },
      { name: "Law of Torts", subtopics: ["Negligence", "Nuisance, trespass and defamation", "Strict and vicarious liability"] },
      { name: "Law of Contract", subtopics: ["Offer, acceptance and consideration", "Validity and consent", "Breach and remedies"] },
      {
        name: "Criminal Law",
        subtopics: ["General principles and defences", "Offences against the body", "Offences against property", "Criminal procedure and evidence"],
      },
      { name: "Family and Personal Law", subtopics: ["Marriage and divorce", "Succession, adoption and maintenance"] },
      { name: "Legal Knowledge", subtopics: ["Legal maxims and terms", "Landmark judgments", "Indian legal system"] },
      {
        name: "Other Statutes and Legal Principles",
        subtopics: ["Consumer protection", "Intellectual property", "Environmental law", "Property and transfer", "Other statutes"],
      },
    ],
  },
  {
    name: "Logical Reasoning",
    chapters: [
      {
        name: "Critical Reasoning",
        subtopics: [
          "Assumption",
          "Inference and conclusion",
          "Strengthening and weakening",
          "Argument structure and flaws",
          "Principle and application",
          "Statements and courses of action",
        ],
      },
      {
        name: "Analytical Reasoning",
        subtopics: [
          "Arrangements and ordering",
          "Blood relations and directions",
          "Syllogisms and logical deduction",
          "Series, analogy and coding",
          "Calendars, clocks and number puzzles",
        ],
      },
    ],
  },
  {
    name: "Mathematics",
    chapters: [
      { name: "Arithmetic", subtopics: ["Percentages", "Ratio and proportion", "Averages and mixtures", "Profit, loss and interest", "Time, speed and work"] },
      { name: "Data Interpretation", subtopics: ["Tables and data sets"] },
      { name: "Algebra, Geometry and Counting", subtopics: ["Equations and numbers", "Mensuration and geometry", "Counting and probability"] },
    ],
  },
];

export const SUBJECTS = AILET_TAXONOMY.map((s) => s.name);
