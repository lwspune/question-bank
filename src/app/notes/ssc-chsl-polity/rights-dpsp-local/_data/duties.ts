import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PFR_DUTIES_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Duties",
  title: "Fundamental Duties",
  oneLineDefinition:
    "The eleven duties of every citizen in Article 51A (Part IVA): how and when they were added, what each clause asks, and how to tell a duty from a Directive Principle or a Right.",
  whyItMatters:
    "Seven questions in the bank, five from the 2024 shifts and two from the 2025 shifts. Five ask where the duties came from (the committee, the Amendment, its year or how many there were), and two ask whether a given line is a duty at all. Learn the two Amendments as a pair: the 42nd of 1976 added ten, the 86th of 2002 added the eleventh.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslpfrdu-origin",
      name: "How the duties entered the Constitution",
      intuition:
        "The duties came in one go during the Emergency and got one addition later. Remember two Amendments and two years, 42nd in 1976 and 86th in 2002, and most decoy Amendments and years fall away on sight.",
      definition:
        "- The **Swaran Singh Committee** (1976) recommended adding duties. It suggested **eight**.\n" +
        "- The **42nd Amendment Act, 1976** added **ten** duties in a new **Part IVA**, with a single Article, **Article 51A**. This was during the internal Emergency of 1975 to 1977.\n" +
        "- The **86th Amendment Act, 2002** added the **eleventh**, clause **51A(k)**: a parent or guardian must provide opportunities for education to a child aged **6 to 14**.\n" +
        "- The idea came from the Constitution of the former **USSR**.\n" +
        "- The duties apply to **citizens** only. They are **non-justiciable**: no court can order a citizen to perform one directly, though courts read them when they judge a law.\n" +
        "- They go hand in hand with the Fundamental Rights: a right for one citizen is a duty to respect it for the others.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          { cells: ["Recommended by", "Swaran Singh Committee, 1976"], pyqExampleId: "f01e1d7f-cf52-4752-9bd2-e36057e41ad7" },
          { cells: ["Added by", "42nd Amendment Act, 1976"], pyqExampleId: "17cea0ff-22f5-4756-8813-603447f6f738" },
          { cells: ["Number added in 1976", "Ten"], pyqExampleId: "78e322a1-ebd3-438f-8f1f-692cf88c8927" },
          { cells: ["Place in the Constitution", "Part IVA, Article 51A"], pyqExampleId: "a75d9b25-a184-4c5c-bd34-e7902a70eb86" },
          { cells: ["Eleventh duty added by", "86th Amendment Act, 2002, clause 51A(k)"], pyqExampleId: "fc4a97d8-fd2d-420d-99a3-9d4f6220e77c" },
          { cells: ["Number today", "Eleven"] },
          { cells: ["Idea borrowed from", "The former USSR"] },
          { cells: ["Who they bind", "Citizens only"] },
          { cells: ["Enforceable in court", "No, they are non-justiciable"] },
        ],
      },
      pyqExampleId: "f01e1d7f-cf52-4752-9bd2-e36057e41ad7",
      selfCheckExample: {
        prompt: "How many Fundamental Duties does the Constitution list today, and which two Amendment Acts put them there?",
        steps: [
          "The 42nd Amendment Act, 1976 added ten duties in Article 51A.",
          "The 86th Amendment Act, 2002 added one more, clause (k), on education.",
          "Ten plus one makes eleven.",
        ],
        answer: "Eleven: ten from the 42nd Amendment (1976) and one from the 86th Amendment (2002).",
      },
      practiceSet: [
        { prompt: "In which Part of the Constitution are the Fundamental Duties?", answer: "Part IVA" },
        { prompt: "Which single Article lists all the Fundamental Duties?", answer: "Article 51A" },
        { prompt: "From which country's constitution did India take the idea of Fundamental Duties?", answer: "The former USSR" },
        { prompt: "Can a court directly order a citizen to perform a Fundamental Duty, the way it enforces a Fundamental Right?", answer: "No. The duties are non-justiciable." },
        { prompt: "How many Fundamental Duties did the Swaran Singh Committee suggest?", answer: "Eight" },
      ],
      traps: [
        {
          title: "The 42nd added them, not the 44th",
          body: "The duties came with the **42nd Amendment (1976)**. The **44th Amendment (1978)** is the one that removed the right to property; it added no duty.",
        },
        {
          title: "The eleventh came with the 86th",
          body: "The **86th Amendment (2002)** added the eleventh duty, clause 51A(k), the same Act that made education a right under Article 21A. The 78th and 44th Amendments did not touch the duties.",
        },
        {
          title: "The committee said eight, the Amendment wrote ten",
          body: "The **Swaran Singh Committee** suggested **eight** duties, but Parliament added **ten** in 1976. A question on how many the 42nd Amendment added wants ten.",
        },
        {
          title: "Part IVA, not Part IV",
          body: "**Part IV** (Articles 36 to 51) holds the Directive Principles. The duties have a Part of their own, **Part IVA**, with the one Article 51A.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpfrdu-list",
      name: "The eleven duties in Article 51A",
      intuition:
        "The list moves outward: first the Constitution and the nation's symbols, then the freedom struggle and the country's unity and defence, then society, culture and nature, then the mind, public property and excellence, and last the family. Walk that path and you can recall each clause.",
      definition:
        "It shall be the duty of every citizen of India to:\n" +
        "- (a) abide by the Constitution and respect its ideals and institutions, the **National Flag** and the **National Anthem**;\n" +
        "- (b) cherish the noble ideals of the freedom struggle;\n" +
        "- (c) uphold the sovereignty, unity and integrity of India;\n" +
        "- (d) defend the country and do national service when called upon;\n" +
        "- (e) promote harmony and brotherhood across religion, language and region, and give up practices that insult the dignity of women;\n" +
        "- (f) value and preserve the heritage of our composite culture;\n" +
        "- (g) protect and improve the **natural environment**, including forests, lakes, rivers and wild life, and have compassion for living creatures;\n" +
        "- (h) develop the **scientific temper**, humanism and the spirit of inquiry and reform;\n" +
        "- (i) safeguard **public property** and give up violence;\n" +
        "- (j) strive for excellence in every sphere of work;\n" +
        "- (k) as a parent or guardian, provide opportunities for education to a child aged **6 to 14**.\n\n" +
        "Paying taxes and voting are **not** on the list.",
      table: {
        columns: ["Clause", "Duty in short"],
        rows: [
          { cells: ["51A(a)", "Respect the Constitution, the National Flag and the National Anthem"] },
          { cells: ["51A(b)", "Cherish the ideals of the freedom struggle"] },
          { cells: ["51A(c)", "Uphold the sovereignty, unity and integrity of India"] },
          { cells: ["51A(d)", "Defend the country and do national service"] },
          { cells: ["51A(e)", "Promote brotherhood and respect the dignity of women"] },
          { cells: ["51A(f)", "Preserve the heritage of our composite culture"] },
          { cells: ["51A(g)", "Protect the natural environment and be kind to living creatures"], pyqExampleId: "ef7ed60c-f76c-4bed-9283-3753f66a0e80" },
          { cells: ["51A(h)", "Develop the scientific temper and the spirit of inquiry"] },
          { cells: ["51A(i)", "Safeguard public property and give up violence"] },
          { cells: ["51A(j)", "Strive for excellence"] },
          { cells: ["51A(k)", "Parent or guardian to give a child of 6 to 14 a chance to study"] },
        ],
      },
      pyqExampleId: "ef7ed60c-f76c-4bed-9283-3753f66a0e80",
      selfCheckExample: {
        prompt: "Which clause of Article 51A asks every citizen to safeguard public property and to give up violence?",
        steps: [
          "Clauses (a) to (f) deal with the Constitution, the nation and its culture.",
          "Clause (g) is the environment and (h) the scientific temper.",
          "The next one, clause (i), is public property and non-violence.",
        ],
        answer: "Article 51A(i)",
      },
      practiceSet: [
        { prompt: "Which clause of Article 51A asks a parent or guardian to provide education to a child aged 6 to 14?", answer: "Article 51A(k)" },
        { prompt: "Is voting in elections one of the Fundamental Duties in Article 51A?", answer: "No" },
        { prompt: "Which clause of Article 51A asks citizens to develop the scientific temper, humanism and the spirit of inquiry?", answer: "Article 51A(h)" },
        { prompt: "Which clause of Article 51A asks citizens to defend the country and do national service when called upon?", answer: "Article 51A(d)" },
        { prompt: "Which clause of Article 51A asks citizens to respect the National Flag and the National Anthem?", answer: "Article 51A(a)" },
      ],
      traps: [
        {
          title: "Taxes and voting are not listed duties",
          body: "Article 51A does **not** ask a citizen to pay taxes or to vote. Options like these sound dutiful, which is why SSC uses them as decoys.",
        },
        {
          title: "The education duty stops at 14",
          body: "Clause **51A(k)** is about a child aged **6 to 14**. An option that says up to 18, or from 5, is wrong.",
        },
        {
          title: "The flag and the anthem sit in the first clause",
          body: "Respect for the **National Flag** and the **National Anthem** is part of clause **(a)**, together with respect for the Constitution. It is a duty, not a Directive Principle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpfrdu-apart",
      name: "A duty, a Directive or a Right?",
      intuition:
        "Ask who the line tells to act. If it is every citizen, it is a Fundamental Duty. If it is the State, working towards a goal, it is a Directive Principle. If it stops the State or gives a person something a court can enforce, it is a Fundamental Right.",
      definition:
        "- **Fundamental Rights**: **Part III** (Articles 12 to 35). They limit the State and a court can enforce them under Article 32.\n" +
        "- **Directive Principles of State Policy**: **Part IV** (Articles **36 to 51**). They guide the **State** in making laws. **Article 37** says no court can enforce them. The idea came from the Constitution of **Ireland**.\n" +
        "- **Fundamental Duties**: **Part IVA** (Article 51A). They are asked of **citizens**, and no court enforces them directly.\n\n" +
        "Education shows all three: **Article 21A** (right of a child aged 6 to 14), **Article 45** (the State's care for children below 6, a Directive) and **Article 51A(k)** (a parent's duty).",
      table: {
        columns: ["Line in an option", "Where it is", "Article"],
        rows: [
          { cells: ["Respect the Constitution, the Flag and the Anthem", "Fundamental Duty", "51A(a)"] },
          { cells: ["Separate the judiciary from the executive", "Directive Principle", "50"], pyqExampleId: "7cf646bc-30f4-41f1-bd2e-279d8c12a0cb" },
          { cells: ["Equal pay for equal work for men and women", "Directive Principle", "39(d)"] },
          { cells: ["Free legal aid", "Directive Principle", "39A"] },
          { cells: ["Organise village panchayats", "Directive Principle", "40"] },
          { cells: ["A uniform civil code for citizens", "Directive Principle", "44"] },
          { cells: ["Care and education for children below 6", "Directive Principle", "45"] },
          { cells: ["The State to protect the environment, forests and wild life", "Directive Principle", "48A"] },
          { cells: ["Protect monuments of national importance", "Directive Principle", "49"] },
          { cells: ["Promote international peace and security", "Directive Principle", "51"] },
          { cells: ["Free and compulsory education for a child aged 6 to 14", "Fundamental Right", "21A"] },
          { cells: ["A parent to give a child of 6 to 14 a chance to study", "Fundamental Duty", "51A(k)"] },
        ],
      },
      pyqExampleId: "7cf646bc-30f4-41f1-bd2e-279d8c12a0cb",
      selfCheckExample: {
        prompt: "Is equal pay for equal work for men and women a Fundamental Right, a Fundamental Duty or a Directive Principle?",
        steps: [
          "The line tells the State what to aim for in its policy, not what a citizen must do.",
          "A goal set for the State belongs in Part IV.",
          "It is Article 39(d).",
        ],
        answer: "A Directive Principle, Article 39(d).",
      },
      practiceSet: [
        { prompt: "Under which Article does the Constitution ask the State to secure a uniform civil code for citizens?", answer: "Article 44" },
        { prompt: "Which Part of the Constitution holds the Directive Principles of State Policy?", answer: "Part IV (Articles 36 to 51)" },
        { prompt: "Which Article asks the State to organise village panchayats?", answer: "Article 40" },
        { prompt: "From which country's constitution did India take the idea of the Directive Principles?", answer: "Ireland" },
        { prompt: "Which Article says that no court can enforce the Directive Principles?", answer: "Article 37" },
      ],
      traps: [
        {
          title: "Article 50 is a Directive, not a duty",
          body: "Separating the **judiciary from the executive** is a goal set for the **State** in **Article 50**, a Directive Principle. It is not one of the citizen's duties in Article 51A.",
        },
        {
          title: "Two environment Articles, two kinds",
          body: "**Article 48A** asks the **State** to protect the environment (a Directive Principle). **Article 51A(g)** asks every **citizen** to do it (a Fundamental Duty).",
        },
        {
          title: "Education sits in three places",
          body: "**Article 21A** is a child's right (6 to 14), **Article 45** is a Directive on children below 6, and **Article 51A(k)** is a parent's duty. Match the option to who is being asked.",
        },
      ],
    },
  ],
};
