import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FE_LISTS_NOTE: SubtopicNote = {
  subtopicName: "What Makes India a Federal Country",
  title: "What Makes India a Federal Country",
  oneLineDefinition:
    "India's Constitution names the country a Union of States; three lists share out the power to make laws between the Union and the States, and leftover subjects go to the Union.",
  whyItMatters:
    "4 questions, the biggest page of the chapter. Two 4-mark answers asked how power is divided: in 2023 the levels of government with the three lists (the OR of Question 22), in 2026 the division of power between the Centre and the States. Two MCQs asked which list a subject falls in: computer software (residuary, 2024) and police (State List, 2025). Learn the lists by their subjects.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxfe-subject-lists",
      name: "Which list does a subject belong to?",
      intuition:
        "Think of three cupboards. The Union keeps the keys of one, the States keep the keys of another, and the third has two keys, one for each. A subject nobody thought of when the cupboards were built is handed to the Union.",
      definition:
        "- The Constitution sets out a **three-fold distribution of legislative powers** between the Union Government and the State Governments.\n" +
        "- **Union List:** subjects of **national importance**, which need one policy across the country. Only the **Union Government** can make laws on them.\n" +
        "- **State List:** subjects that matter to a **State and its localities**; law-making on them belongs to the **State Governments** alone.\n" +
        "- **Concurrent List:** subjects that matter to **both** levels. Either can make a law on them, and where a Union law and a State law **clash**, the **Union law wins**.\n" +
        "- **Residuary subjects:** subjects in none of the three lists, or ones that came up after the Constitution was made. The **Union Government** makes laws on them.\n" +
        "- **For 4 marks** on the division of power, name each list with three examples and who makes its laws, then add the residuary subjects and the Union law winning in a conflict.",
      table: {
        columns: ["Subject", "List", "Who makes the law"],
        rows: [
          { cells: ["Defence of the country", "Union List", "The Union Government alone"] },
          { cells: ["Foreign affairs", "Union List", "The Union Government alone"] },
          { cells: ["Banking, communications and currency", "Union List", "The Union Government alone"] },
          {
            cells: ["Police", "State List", "The State Government alone"],
            noteAmber: "Board 2025 asked, as an MCQ, which list police is in: the State List.",
            pyqExampleId: "8a284843-ca35-492b-90a9-b680e6c6d5ba",
          },
          { cells: ["Trade, commerce, agriculture and irrigation", "State List", "The State Government alone"] },
          { cells: ["Education and forest", "Concurrent List", "Both; the Union law prevails in a conflict"] },
          { cells: ["Trade unions, marriage, adoption and succession", "Concurrent List", "Both; the Union law prevails in a conflict"] },
          {
            cells: ["Computer software", "None: a residuary subject", "The Union Government"],
            noteAmber: "Board 2024 asked, as an MCQ, where computer software falls: a residuary subject, not one of the three lists.",
            pyqExampleId: "1afe424d-8960-4815-85fc-f2693be0778c",
          },
        ],
      },
      practiceSet: [
        { prompt: "On which list is irrigation, and who makes laws on it?", answer: "The State List; the State Government" },
        { prompt: "A State law and a Union law on marriage conflict. Which one prevails?", answer: "The Union law, because marriage is on the Concurrent List" },
        { prompt: "Why are defence and currency on the Union List?", answer: "They are of national importance and need a uniform policy throughout the country" },
      ],
      pyqExampleId: "9a2f4155-a26f-4070-9863-3de3bada7647",
      traps: [
        {
          title: "Police put on the Union List",
          body: "Police, like trade, commerce, agriculture and irrigation, is a subject of state importance and sits on the State List.",
        },
        {
          title: "Residuary subjects given to the States",
          body: "Subjects in none of the lists, like computer software, go to the Union Government, not to the States.",
        },
        {
          title: "Education put on the State List",
          body: "Education and forest are on the Concurrent List, where both governments can make laws.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxfe-tiers",
      name: "The tiers of Indian federalism and how they are protected",
      intuition:
        "A building with three floors stands firm only if no one can knock down a floor on a whim. India's Constitution makes its levels of government hard to change and sets the courts to guard them.",
      definition:
        "- After a painful partition, India became independent and several princely states joined it. The Constitution named India a **Union of States**. The word federation is not used in it, yet the Indian Union rests on the **principles of federalism**.\n" +
        "- It first set up **two tiers**: the **Union (Central) Government** and the **State Governments**. Later a **third tier**, the **Panchayats and Municipalities**, was added. Each tier has its own jurisdiction.\n" +
        "- **Not all States have the same powers.** **Article 371** gives special powers to States such as Assam, Nagaland, Arunachal Pradesh and Mizoram because of their social and historical conditions. These protect the land rights and culture of indigenous peoples and give them preference in government jobs.\n" +
        "- **Union Territories** such as Chandigarh, Lakshadweep and the capital city of Delhi are too small to be States but could not be merged with any State. They lack the powers of a State, and the Centre has special powers to run them.\n" +
        "- **Changing the sharing of power is hard.** Parliament cannot do it alone. First, **each House of Parliament** has to approve the change by **two-thirds** or more. Then **half or more of the State legislatures** have to approve (ratify) it.\n" +
        "- If the Union and a State disagree over who has which power, the **High Courts and the Supreme Court** settle it. The Union and the States can both **levy taxes** to raise money for their work.",
      formula: {
        label: "Changing the Union and State powers",
        latex: "\\text{both Houses pass it with at least } \\tfrac{2}{3} \\text{ majority} + \\text{legislatures of at least half the States ratify it} \\rightarrow \\text{change made}",
      },
      authoredExample: {
        prompt: "Suppose there are 28 States. A change to the division of powers has passed both Houses of Parliament with a two-thirds majority. How many State legislatures must at least ratify it, and why can Parliament not change it alone?",
        steps: [
          "Ratification is needed from the legislatures of at least half of the total States.",
          "Half of 28 is 14, so at least 14 State legislatures must ratify it.",
          "Parliament cannot change it alone because the sharing of power is basic to the Constitution: both levels must agree to a change.",
        ],
        answer: "At least 14 State legislatures; the sharing of power is basic to the Constitution and needs the consent of both levels",
      },
      selfCheckExample: {
        prompt: "What are Union Territories? Name two.",
        steps: [
          "They are areas too small to become independent States that could not be merged with any existing State.",
          "Examples: Chandigarh and Lakshadweep (the capital city of Delhi is another).",
        ],
        answer: "Small areas run with special powers of the Central Government, such as Chandigarh and Lakshadweep",
      },
      practiceSet: [
        { prompt: "Under which Article do Assam, Nagaland, Arunachal Pradesh and Mizoram enjoy special powers?", answer: "Article 371" },
        { prompt: "Which courts decide a dispute about the division of powers?", answer: "The High Courts and the Supreme Court" },
        { prompt: "What was the third tier of Indian federalism, added later?", answer: "Local government: the Panchayats and Municipalities" },
      ],
      pyqExampleId: "898ff919-bf46-4680-aa67-bb4039c21001",
      traps: [
        {
          title: "Parliament can change the division alone",
          body: "It cannot. The change needs a two-thirds vote in each House, and then the approval of half or more of the State legislatures.",
        },
        {
          title: "Every State has the same powers",
          body: "Some States, such as Assam, Nagaland, Arunachal Pradesh and Mizoram, have special powers under Article 371.",
        },
      ],
    },
  ],
};
