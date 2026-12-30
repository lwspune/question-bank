import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FE_INDIA_NOTE: SubtopicNote = {
  subtopicName: "What Makes India a Federal Country",
  title: "What Makes India Federal: The Three Lists, the Constitution and the Courts",
  oneLineDefinition:
    "The Indian Constitution calls India a Union of States and divides law making power through the Union, State and Concurrent Lists.",
  whyItMatters:
    "29 questions. Twenty six came from board papers: five in 2023, ten in 2024, seven in 2025 and four in 2026. The board asked about the three lists most of all, often as match the column or pick the correct pair, and set short and three-point answers on the features of the system, the Supreme Court and the constitutional safeguards.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxfe-three-lists",
      name: "Union, State and Concurrent Lists",
      intuition:
        "Ask how wide the matter is. If the whole country needs one policy, it is a Union subject. If it is local, it is a State subject. If both care, it is concurrent. If it did not exist when the Constitution was written, it is residuary.",
      definition:
        "The Constitution gives a **three fold distribution** of legislative powers. The Union alone makes laws on the Union List. The States make laws on the State List. Both may make laws on the Concurrent List, and if the two laws **clash, the Union law prevails**. **Residuary** subjects belong to the Union.",
      table: {
        columns: ["List", "Subjects to remember", "Who makes law"],
        rows: [
          { cells: ["Union List", "Defence, foreign affairs, banking, communications, currency", "Union Government alone"] },
          { cells: ["State List", "Police, trade, commerce, agriculture, irrigation", "State Governments alone"] },
          { cells: ["Concurrent List", "Education, forest, trade unions, marriage, adoption, succession", "Both, Union law wins a clash"] },
          { cells: ["Residuary subjects", "Subjects in no list, such as computer software", "Union Government"] },
        ],
      },
      pyqExampleId: "b3275060-6a8b-4ca7-8055-052c3ddcb147",
      selfCheckExample: {
        prompt: "A State and the Union make different laws on trade unions. Which law is followed, and why is it possible for both to make one?",
        steps: [
          "Trade unions are a Concurrent List subject, so both levels may legislate.",
          "When the two laws conflict, the Union law prevails.",
        ],
        answer: "The Union law, since trade unions are on the Concurrent List",
      },
      practiceSet: [
        { prompt: "In which list is irrigation?", answer: "State List" },
        { prompt: "In which list is succession?", answer: "Concurrent List" },
        { prompt: "Why is currency kept in the Union List?", answer: "The whole country needs a uniform policy on it" },
        { prompt: "Who may make laws on a subject that is in none of the three lists?", answer: "The Union Government" },
      ],
      traps: [
        {
          title: "Putting education in the State List",
          body: "The book places education in the Concurrent List, with forest, trade unions, marriage, adoption and succession.",
        },
        {
          title: "Mixing trade and trade unions",
          body: "Trade and commerce are State List subjects. Trade unions are in the Concurrent List.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfe-match-lists",
      name: "Cracking match the column and pair questions",
      intuition:
        "Do not check every option. Fix the one item you are surest of, throw out the options that get it wrong, then fix a second one.",
      definition:
        "- **Step 1:** find the residuary item. It is something new, such as computer software or the internet.\n" +
        "- **Step 2:** find the Union item: defence, banking, communication or currency.\n" +
        "- **Step 3:** find the State item: police, agriculture, trade, irrigation.\n" +
        "- **Step 4:** the item left is concurrent: education, forest, marriage, adoption, trade union.\n" +
        "- **Correct pair questions:** test each pair on its own and tick only the one where the subject sits in that list.",
      formula: {
        label: "Elimination order",
        latex: "\\text{Residuary} \\rightarrow \\text{Union} \\rightarrow \\text{State} \\rightarrow \\text{Concurrent}",
      },
      authoredExample: {
        prompt: "Match I. Foreign affairs, II. Irrigation, III. Adoption with 1. State List, 2. Concurrent List, 3. Union List.",
        steps: [
          "Foreign affairs needs one policy for the whole country, so I goes with 3.",
          "Irrigation is a State subject, so II goes with 1.",
          "Adoption is left for the Concurrent List, so III goes with 2.",
        ],
        answer: "I-3, II-1, III-2",
      },
      pyqExampleId: "b9bb08fb-dde2-46f9-9137-c9ff23a9a791",
      selfCheckExample: {
        prompt: "Which pair is wrong: forest with Concurrent List, currency with Union List, or agriculture with Union List?",
        steps: [
          "Forest is concurrent and currency is a Union subject.",
          "Agriculture is a State subject, so that pair fails.",
        ],
        answer: "Agriculture with Union List, since agriculture is in the State List",
      },
      practiceSet: [
        { prompt: "Match the internet with its heading: Union, State, Concurrent or Residuary.", answer: "Residuary" },
        { prompt: "Which of police, banking and marriage is a State subject?", answer: "Police" },
        { prompt: "Which list holds communications?", answer: "Union List" },
      ],
      traps: [
        {
          title: "Calling computer subjects Union List",
          body: "The Union legislates on them, but the heading they belong under is residuary subjects.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfe-constitution-courts",
      name: "Safeguarding the sharing of power",
      intuition:
        "A promise is only safe if it is hard to break and someone can check it. In India the amendment rule does the first and the courts do the second.",
      definition:
        "- The division of power between Union and States is **basic to the structure** of the Constitution.\n" +
        "- **Changing it:** Parliament cannot do it alone. The change must pass **both Houses with at least a two thirds majority**, then be ratified by the legislatures of **at least half the States**.\n" +
        "- **Judiciary:** it oversees the carrying out of constitutional provisions and procedures. In a dispute about powers, the **High Courts and the Supreme Court** decide.\n" +
        "- **Money:** both Union and State governments may raise resources by levying taxes.",
      formula: {
        label: "Amending the division of power",
        latex: "\\text{Both Houses (two thirds)} \\rightarrow \\text{Half the State legislatures} \\rightarrow \\text{Change}",
      },
      authoredExample: {
        prompt: "The Union Government wishes to move a subject from the State List to its own list. Can a simple majority in Parliament do it? Explain. (3 marks)",
        steps: [
          "No, a simple majority is not enough, because the sharing of power is basic to the Constitution.",
          "The change must be passed by both Houses with at least a two thirds majority.",
          "It must then be ratified by the legislatures of at least half of the States.",
          "A dispute about it can go to the courts.",
        ],
        answer: "No. It needs a two thirds majority in both Houses and ratification by half the State legislatures",
      },
      pyqExampleId: "cbf7d252-d4d5-4195-96d9-179af58ca038",
      selfCheckExample: {
        prompt: "A State says the Union has made a law on a State matter. Who decides, and what role is this?",
        steps: [
          "The higher judiciary looks into disputes about the division of powers.",
          "In doing so it interprets the Constitution and acts as an umpire.",
        ],
        answer: "The High Court or the Supreme Court, acting as umpire and interpreter of the Constitution",
      },
      practiceSet: [
        { prompt: "What majority is needed in both Houses to change the sharing of power?", answer: "At least two thirds" },
        { prompt: "How many of the States' legislatures must ratify the change?", answer: "At least half" },
        { prompt: "Name the two courts that decide disputes about the division of powers.", answer: "The High Courts and the Supreme Court" },
      ],
      traps: [
        {
          title: "Stopping at Parliament",
          body: "Ratification by at least half of the States is needed as well. Leaving it out drops a mark.",
        },
        {
          title: "Giving the dispute to the President or a commission",
          body: "Disputes about powers are decided by the courts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfe-india-features",
      name: "The features of India's federal system",
      intuition:
        "India never uses the word federation, yet every feature of a federation can be found in it. It also leans towards the Centre.",
      definition:
        "- The Constitution declares India a **Union of States**, based on the principles of federalism.\n" +
        "- It began with **two tiers**, the Union and the States. A **third tier**, Panchayats and Municipalities, came later.\n" +
        "- **Unequal units:** states such as Assam, Nagaland, Arunachal Pradesh and Mizoram have special powers under Article 371, mainly to protect land rights, culture and jobs. **Union Territories** such as Chandigarh, Lakshadweep and Delhi do not have the powers of a state, and the Centre has special powers in running them.\n" +
        "- **Centre's tilt:** more powers, the last word on a clash in the Concurrent List, and the residuary subjects. This is why India is often called **quasi federal**.",
      formula: {
        label: "Answer plan for features",
        latex: "\\text{Tiers} + \\text{Three lists} + \\text{Constitution and amendment} + \\text{Courts} + \\text{Revenue}",
      },
      authoredExample: {
        prompt: "Support with two points that the Indian Union gives more weight to the Centre than a coming together federation does. (2 marks)",
        steps: [
          "Where the Union and a State law on a concurrent subject clash, the Union law prevails.",
          "Subjects in none of the three lists go to the Union.",
        ],
        answer: "The Union law prevails in a clash, and the Union holds the residuary subjects",
      },
      pyqExampleId: "7217d56a-df35-4c01-8c52-ab636131d4eb",
      selfCheckExample: {
        prompt: "Lakshadweep is one of the units of the Union. Does it have the powers of a state?",
        steps: [
          "It is a Union Territory: too small to be a state and not merged with one.",
          "The Central Government has special powers in running it.",
        ],
        answer: "No. It is a Union Territory, run with special powers of the Centre",
      },
      practiceSet: [
        { prompt: "What does the Constitution call India instead of a federation?", answer: "A Union of States" },
        { prompt: "Which article of the Constitution gives special powers to some states?", answer: "Article 371" },
        { prompt: "Which bodies make up India's third tier?", answer: "Panchayats and Municipalities" },
      ],
      traps: [
        {
          title: "Saying all states are equal in India",
          body: "Some states have special powers, and Union Territories have fewer powers than states.",
        },
        {
          title: "Calling India unitary because the Centre is strong",
          body: "India is federal. The strong Centre makes it quasi federal, not unitary.",
        },
      ],
    },
  ],
};
