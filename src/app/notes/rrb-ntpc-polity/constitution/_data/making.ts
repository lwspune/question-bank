import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PCO_MAKING_NOTE: SubtopicNote = {
  subtopicName: "Making and Features of the Constitution",
  title: "Making and Features of the Constitution",
  oneLineDefinition:
    "What each word of the Preamble means, which Part and which Schedule hold what, and the 22 languages of the Eighth Schedule.",
  whyItMatters:
    "Nine questions in the bank, 8 of them EASY. RRB asks one word of the Preamble, one Schedule by number or one language of the Eighth Schedule, so a short table learnt well answers all of them in seconds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpcomk-preamble",
      name: "The words of the Preamble",
      intuition:
        "The Preamble is one long sentence that says who made the Constitution, what kind of country it creates and what it promises every citizen. RRB picks one word and asks what it means, or swaps one word for a look-alike.",
      definition:
        "The sentence, in order:\n" +
        "- **We, the people of India**: the authority behind the Constitution is the people.\n" +
        "- India is a **Sovereign Socialist Secular Democratic Republic**. **Socialist** and **Secular** (and **integrity** later in the text) were added by the **42nd Amendment, 1976**.\n" +
        "- It promises **Justice** (social, economic and political), **Liberty** (of thought, expression, belief, faith and worship), **Equality** (of status and of opportunity) and **Fraternity** (assuring the dignity of the individual and the unity and integrity of the Nation).\n" +
        "- It ends with the date of adoption: **26 November 1949**.\n\n" +
        "What it is for: the Preamble is **not enforceable** in a court. Judges read it to understand an Article whose words are unclear. In **Kesavananda Bharati (1973)** the Supreme Court held that it is a part of the Constitution.",
      table: {
        columns: ["Word", "What it means for India"],
        rows: [
          { cells: ["Sovereign", "No outside power controls it, at home or abroad"], pyqExampleId: "ff67a5ad-0911-4f05-a5d9-81031e0988ce" },
          { cells: ["Socialist", "The State works to reduce inequality of income and wealth"] },
          { cells: ["Secular", "The State has no religion of its own and treats every religion equally"] },
          { cells: ["Democratic", "Government is chosen by the people in regular elections"] },
          { cells: ["Republic", "The head of the State is elected, not born to the post"] },
          { cells: ["Justice", "Social, economic and political; free legal aid (Article 39A) serves it"], pyqExampleId: "254830b3-d802-47f2-9c54-57a991f5ff81" },
        ],
      },
      pyqExampleId: "9d57d484-4b05-4439-b655-999da3ca8a2f",
      selfCheckExample: {
        prompt: "A student writes: 'A citizen can go to court to enforce the Preamble, just like a Fundamental Right.' Is this right? What is the Preamble used for?",
        steps: [
          "The Preamble cannot be enforced in a court.",
          "Courts use it as a guide when the words of an Article are unclear.",
        ],
        answer: "Wrong. The Preamble is not enforceable; it guides how the Articles are read.",
      },
      practiceSet: [
        { prompt: "Which word of the Preamble means the head of the State is elected, not born to the post?", answer: "Republic" },
        { prompt: "Which three kinds of justice does the Preamble promise?", answer: "Social, economic and political" },
        { prompt: "The Preamble promises equality of which two things?", answer: "Status and opportunity" },
        { prompt: "On which date was the Constitution adopted, as the Preamble records?", answer: "26 November 1949" },
        { prompt: "In which 1973 case did the Supreme Court hold that the Preamble is a part of the Constitution?", answer: "Kesavananda Bharati" },
      ],
      traps: [
        {
          title: "Union and Federal are not Preamble words",
          body: "The Preamble ends with **Republic**. The phrase **Union of States** is in **Article 1**, and the word **federal** does not appear in the Constitution at all. An option with either word in the Preamble's list is wrong.",
        },
        {
          title: "A guide, not a law",
          body: "No court can enforce the Preamble. It is used to **interpret** the Articles, which is why 'a guiding principle for interpretation' is the right description of its role.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcomk-parts",
      name: "Parts and Schedules",
      intuition:
        "The Articles are grouped into Parts, and the lists that would clutter the Articles sit at the end as Schedules. RRB asks the number: which Schedule gives Rajya Sabha seats, which Part holds the official language.",
      definition:
        "The original Constitution had **395 Articles in 22 Parts and 8 Schedules**; today it has **12 Schedules**.\n\n" +
        "Parts worth knowing by number:\n" +
        "- **Part I** (Arts 1 to 4): the Union and its territory. **Part II** (Arts 5 to 11): citizenship.\n" +
        "- **Part III** (Arts 12 to 35): Fundamental Rights. **Part IV** (Arts 36 to 51): Directive Principles. **Part IVA** (Art 51A): Fundamental Duties.\n" +
        "- **Part VIII** (Arts 239 to 242): Union Territories. **Part XII**: finance, property and contracts (Article 300A sits here).\n" +
        "- **Part XV** (Arts 324 to 329): elections. **Part XVII** (Arts 343 to 351): official language. **Part XVIII** (Arts 352 to 360): emergency. **Part XX** (Art 368): amendment.",
      table: {
        columns: ["Schedule", "What it holds"],
        rows: [
          { cells: ["First", "The names of the States and Union Territories"] },
          { cells: ["Second", "Salaries and allowances of the President, Governors, judges and others"] },
          { cells: ["Third", "Forms of oaths and affirmations"] },
          { cells: ["Fourth", "Seats in the Rajya Sabha for each State and Union Territory"] },
          { cells: ["Fifth", "Scheduled Areas and Scheduled Tribes"] },
          { cells: ["Sixth", "Tribal areas of Assam, Meghalaya, Tripura and Mizoram"] },
          { cells: ["Seventh", "The Union, State and Concurrent Lists"] },
          { cells: ["Eighth", "The 22 languages"] },
          { cells: ["Ninth", "Laws shielded from challenge (added in 1951)"] },
          { cells: ["Tenth", "Anti-defection rules (added in 1985)"] },
          { cells: ["Eleventh", "Subjects of Panchayats (added in 1992)"] },
          { cells: ["Twelfth", "Subjects of Municipalities (added in 1992)"] },
        ],
      },
      pyqExampleId: "7b1595b0-a3df-4a83-a64d-03498126d3ef",
      selfCheckExample: {
        prompt: "Name the Schedule that holds the oaths taken by ministers and judges, and the Schedule that holds their salaries.",
        steps: [
          "Oaths and affirmations are in the Third Schedule.",
          "Salaries and allowances are in the Second Schedule.",
        ],
        answer: "Third Schedule for oaths; Second Schedule for salaries.",
      },
      practiceSet: [
        { prompt: "Which Part of the Constitution deals with emergency provisions?", answer: "Part XVIII" },
        { prompt: "Which Schedule holds the Union, State and Concurrent Lists?", answer: "The Seventh Schedule" },
        { prompt: "Which Schedule covers the tribal areas of Assam, Meghalaya, Tripura and Mizoram?", answer: "The Sixth Schedule" },
        { prompt: "How many Schedules did the original Constitution have?", answer: "Eight" },
        { prompt: "Which Part of the Constitution holds the Fundamental Duties?", answer: "Part IVA" },
      ],
      traps: [
        {
          title: "Part XVII is language, Part XVIII is emergency",
          body: "The **official language** Articles (343 to 351) are **Part XVII**. The next Part, **XVIII**, is **emergency**. The two numbers sit side by side in the options.",
        },
        {
          title: "Fourth Schedule is the Rajya Sabha",
          body: "Rajya Sabha seats for each State are in the **Fourth Schedule**. The **First** only names the States, and the **Second** is about salaries.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcomk-languages",
      name: "Languages of the Eighth Schedule",
      intuition:
        "The Eighth Schedule began with 14 languages and grew to 22 through three amendments. RRB asks the total, the amendment that added a language, or which language is missing from the list.",
      definition:
        "- The Eighth Schedule lists **22 languages**. It began with **14**.\n" +
        "- **English is not in it.** Under **Article 343**, the official language of the Union is **Hindi in the Devanagari script**.\n" +
        "- Language families: **Tamil, Telugu, Kannada and Malayalam** are Dravidian. **Santhali** is Austro-Asiatic (Munda). **Bodo** and **Manipuri** are Tibeto-Burman. Nearly all the rest (Hindi, Bengali, Maithili, Konkani, Dogri, Nepali and others) are Indo-Aryan.\n" +
        "- The **96th Amendment, 2011** changed the name **Oriya** to **Odia** in the list.",
      table: {
        columns: ["Languages", "How they entered", "Year"],
        rows: [
          { cells: ["The first 14, among them Hindi, Sanskrit, Urdu and Kashmiri", "The original Constitution", "1950"] },
          { cells: ["Sindhi", "21st Amendment", "1967"] },
          { cells: ["Konkani, Manipuri, Nepali", "71st Amendment", "1992"] },
          { cells: ["Bodo, Dogri, Maithili, Santhali", "92nd Amendment", "2003"], pyqExampleId: "1e31c8de-f66b-4a64-b934-8635de95d226" },
        ],
      },
      pyqExampleId: "ad38e3c5-5a0f-4b4a-9761-51509e81107b",
      selfCheckExample: {
        prompt: "Sindhi was not one of the first 14 languages. Which amendment added it, and in which year?",
        steps: ["Sindhi was the first language added after 1950.", "It came through the 21st Amendment, in 1967."],
        answer: "The 21st Amendment, 1967.",
      },
      practiceSet: [
        { prompt: "How many languages did the Eighth Schedule list when the Constitution began?", answer: "14" },
        { prompt: "Which amendment added Konkani, Manipuri and Nepali to the Eighth Schedule?", answer: "The 71st Amendment (1992)" },
        { prompt: "To which language family does Santhali belong?", answer: "Austro-Asiatic (Munda)" },
        { prompt: "Under Article 343, what is the official language of the Union?", answer: "Hindi in the Devanagari script" },
        { prompt: "Name the two Tibeto-Burman languages in the Eighth Schedule.", answer: "Bodo and Manipuri" },
      ],
      traps: [
        {
          title: "English is official in use, not listed",
          body: "English is used for official work alongside Hindi, but it is **not one of the 22 Eighth Schedule languages**. Sanskrit, Urdu and Nepali all are.",
        },
        {
          title: "Bodo is not the only Tibeto-Burman language",
          body: "**Manipuri**, added in 1992, is Tibeto-Burman too. **Bodo** is the Tibeto-Burman language of the 2003 group; Dogri and Maithili are Indo-Aryan and Santhali is Munda.",
        },
      ],
    },
  ],
};
