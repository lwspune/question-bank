import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PCO_PROCEDURE_NOTE: SubtopicNote = {
  subtopicName: "Amendment Procedure and Landmark Amendments",
  title: "Amendment Procedure and Landmark Amendments",
  oneLineDefinition:
    "Article 368 and its three kinds of majority, the court cases that set the limit called the basic structure, and the two amendments that changed the most: the 42nd of 1976 and the 44th of 1978.",
  whyItMatters:
    "Twelve questions in the bank, seven of them EASY. Five ask about the amending power and the basic structure; seven ask what the 42nd or the 44th Amendment changed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrupcopr-article368",
      name: "Three Ways to Amend the Constitution",
      intuition:
        "Not every change to the Constitution is equally hard. A strong student sorts the provision into one of three boxes, and the kind of majority follows from the box.",
      definition:
        "**Article 368 (Part XX)** gives Parliament the power to amend the Constitution. Sort a provision into one of three boxes:\n" +
        "- **Simple majority**, like an ordinary law and outside Article 368: forming new States (Articles 2 and 3), citizenship (Article 11), creating or abolishing a State Legislative Council (Article 169).\n" +
        "- **Special majority of Parliament**: a majority of each House's total membership and two-thirds of the members present and voting. This covers most provisions, such as the Fundamental Rights and the Directive Principles.\n" +
        "- **Special majority plus ratification by at least half the State legislatures**: the federal provisions. They include the election of the President (Articles 54 and 55), the Supreme Court and High Courts, the distribution of powers in the Seventh Schedule, the representation of States in Parliament, and Article 368 itself.\n\n" +
        "Other rules: an amendment Bill may start in either House, there is **no joint sitting** on it, and the President **must give assent** (made binding by the 24th Amendment, 1971).\n\n" +
        "**Speed move**: if the option changes how power is shared with the States, or how the President is chosen, it is the ratification box. If it changes one right or one office, a special majority is enough.",
      authoredExample: {
        prompt: "Which method is needed to change the way seats in the Rajya Sabha are shared among the States?",
        steps: [
          "Ask first: does the change touch the balance between the Union and the States?",
          "The representation of States in Parliament is a federal provision, so it is in the third box.",
          "It needs a special majority of Parliament and ratification by at least half the State legislatures.",
        ],
        answer: "A special majority of Parliament plus ratification by at least half the States.",
      },
      pyqExampleId: "10dc79b2-cbbf-4e7c-9784-44ec45001677",
      selfCheckExample: {
        prompt: "What kind of majority is enough for Parliament to create a Legislative Council in a State?",
        steps: [
          "Creating or abolishing a Legislative Council is done under Article 169.",
          "That change sits outside Article 368, so it passes like an ordinary law.",
        ],
        answer: "A simple majority of Parliament.",
      },
      practiceSet: [
        { prompt: "Which Article gives Parliament the power to amend the Constitution?", answer: "Article 368" },
        { prompt: "Does an amendment to the Fundamental Rights need ratification by the State legislatures?", answer: "No; a special majority of Parliament is enough" },
        { prompt: "Can a joint sitting of the two Houses be called to pass a Constitution Amendment Bill?", answer: "No" },
        { prompt: "Which Amendment made it binding on the President to give assent to a Constitution Amendment Bill?", answer: "The 24th Amendment (1971)" },
      ],
      traps: [
        {
          title: "Citizenship changes by an ordinary law",
          body: "Citizenship rules change by an **ordinary law of Parliament** under Article 11. They do not need a special majority or ratification by the States.",
        },
        {
          title: "The amending power is Article 368",
          body: "The power to amend is **Article 368** in Part XX. **352** is the National Emergency, **356** President's Rule and **370** the former special status of Jammu and Kashmir.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcopr-basic",
      name: "The Basic Structure Cases",
      intuition:
        "Four Supreme Court cases, in order of year, tell the story of how far Parliament may amend. The answer swung from yes to no and settled on yes, with a limit.",
      definition:
        "The **basic structure doctrine** is the Supreme Court's limit on Article 368: Parliament may amend **any part** of the Constitution but may **not destroy its basic features**.\n" +
        "- It was laid down in **Kesavananda Bharati v. State of Kerala (1973)** by a Bench of **13 judges**.\n" +
        "- Features the Court has named include the supremacy of the Constitution, judicial review, federalism, secularism and the separation of powers.",
      table: {
        columns: ["Case", "Year", "What it held"],
        rows: [
          { cells: ["Shankari Prasad", "1951", "Parliament can amend the Fundamental Rights"] },
          { cells: ["Golaknath", "1967", "Parliament cannot amend the Fundamental Rights"] },
          { cells: ["Kesavananda Bharati", "1973", "Parliament can amend any part but not the basic structure; the Preamble is a part of the Constitution"] },
          { cells: ["Minerva Mills", "1980", "Judicial review and the balance between Fundamental Rights and Directive Principles are part of the basic structure"] },
        ],
      },
      pyqExampleId: "68a4e49e-1aae-43f4-b660-c1f887e044d1",
      selfCheckExample: {
        prompt: "Which 1967 case held that Parliament cannot amend the Fundamental Rights?",
        steps: [
          "Put the cases in order: 1951, 1967, 1973, 1980.",
          "The 1967 case, Golaknath, is the one that said no.",
        ],
        answer: "The Golaknath case.",
      },
      practiceSet: [
        { prompt: "Which 1980 case struck down parts of the 42nd Amendment and protected judicial review?", answer: "The Minerva Mills case" },
        { prompt: "How many judges heard the Kesavananda Bharati case?", answer: "13" },
        { prompt: "Which 1951 case upheld Parliament's power to amend the Fundamental Rights?", answer: "The Shankari Prasad case" },
      ],
      traps: [
        {
          title: "Golaknath said no; Kesavananda said yes, with a limit",
          body: "**Golaknath (1967)** denied the power to amend the Fundamental Rights. **Kesavananda Bharati (1973)** allowed amendment of any part but protected the **basic structure**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcopr-fortysecond",
      name: "The 42nd Amendment (1976)",
      intuition:
        "The 42nd Amendment changed so much at once that it is called the mini-Constitution. RRB picks one of its changes and asks either the change or the Amendment's number.",
      definition:
        "The **42nd Amendment Act, 1976** was passed during the Emergency on the advice of the **Swaran Singh Committee**.\n" +
        "- It made the **President bound** by the advice of the Council of Ministers.\n" +
        "- It gave the Directive Principles a wider shield against challenge under the Fundamental Rights.\n" +
        "- Its tribunals let Parliament take service disputes of public servants out of the ordinary courts; the **Administrative Tribunals Act, 1985** followed.",
      table: {
        columns: ["Change", "Detail"],
        rows: [
          { cells: ["Preamble", "Added socialist, secular and integrity"] },
          { cells: ["Fundamental Duties", "Added Part IV-A (Article 51A)"] },
          { cells: ["Tribunals", "Added Part XIV-A: Article 323A (administrative tribunals for public servants) and Article 323B (other matters)"] },
          { cells: ["Concurrent List", "Moved five subjects from the State List, including education and forests"] },
          { cells: ["New Directive Principles", "Free legal aid (39A), workers in management (43A), environment (48A)"] },
          { cells: ["Lok Sabha term", "Raised from five years to six (undone by the 44th)"] },
        ],
      },
      pyqExampleId: "a1b02a27-63d9-4c11-9989-ce0f4956a568",
      selfCheckExample: {
        prompt: "Which Part and which Article did the 42nd Amendment add for the Fundamental Duties?",
        steps: [
          "The Fundamental Duties were not in the original Constitution.",
          "The 42nd Amendment placed them in a new Part IV-A, as Article 51A.",
        ],
        answer: "Part IV-A, Article 51A.",
      },
      practiceSet: [
        { prompt: "What name is often given to the 42nd Amendment because of its many changes?", answer: "The mini-Constitution" },
        { prompt: "Which committee's advice led to the 42nd Amendment?", answer: "The Swaran Singh Committee" },
        { prompt: "To how many years did the 42nd Amendment raise the term of the Lok Sabha?", answer: "Six years" },
        { prompt: "Which Article on protecting the environment did the 42nd Amendment add to the Directive Principles?", answer: "Article 48A" },
      ],
      traps: [
        {
          title: "Socialist came in 1976, not 1950",
          body: "The original Preamble had **no socialist, secular or integrity**. The **42nd Amendment** added all three; the 44th, 52nd and 86th did not touch the Preamble.",
        },
        {
          title: "Tribunals are Part XIV-A",
          body: "**Part XIV-A** (Articles 323A and 323B) came with the 42nd Amendment. **Part IX-B** is co-operative societies and **Part XV** is elections.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcopr-fortyfourth",
      name: "The 44th Amendment (1978)",
      intuition:
        "Two years after the 42nd, a new government passed the 44th to undo much of it and to make another Emergency harder. Its best-known change is to the Right to Property.",
      definition:
        "The **44th Amendment Act, 1978** reversed many changes of the 42nd.\n" +
        "- The **Right to Property** stopped being a Fundamental Right: Articles 19(1)(f) and 31 were deleted, and property became a **legal (constitutional) right** under **Article 300A**. The State can still take property, but only by a law.\n" +
        "- It rewrote the emergency rules: armed rebellion in place of internal disturbance, the Cabinet's written advice, and Articles 20 and 21 safe from suspension.",
      table: {
        columns: ["Change", "Detail"],
        rows: [
          { cells: ["Right to Property", "Removed from the Fundamental Rights; now a legal right under Article 300A"] },
          { cells: ["Ground for a National Emergency", "Internal disturbance replaced by armed rebellion"] },
          { cells: ["Cabinet advice", "An emergency only on the Cabinet's written advice"] },
          { cells: ["Articles 20 and 21", "Cannot be suspended in an emergency"] },
          { cells: ["Lok Sabha term", "Back to five years"] },
        ],
      },
      pyqExampleId: "8e389e5a-3a36-4ce4-b437-de5be275745e",
      selfCheckExample: {
        prompt: "The 42nd Amendment had raised the term of the Lok Sabha. To how many years did the 44th Amendment bring it back?",
        steps: [
          "The 42nd raised the term from five years to six.",
          "The 44th reversed this change.",
        ],
        answer: "Five years.",
      },
      practiceSet: [
        { prompt: "Under which Article is the Right to Property a legal right today?", answer: "Article 300A" },
        { prompt: "Which two Articles can no longer be suspended during an emergency after the 44th Amendment?", answer: "Articles 20 and 21" },
        { prompt: "In which year was the 44th Amendment Act passed?", answer: "1978" },
      ],
      traps: [
        {
          title: "Property is still protected, just not as a Fundamental Right",
          body: "After 1978, property is protected by **Article 300A** as a legal right: a person can be deprived of it only by the **authority of law**. It is not a Directive Principle and not part of Article 21.",
        },
        {
          title: "Minerva Mills, not the 44th, restored the balance",
          body: "The **42nd** gave the Directive Principles primacy over the Fundamental Rights. The **44th** did not change that; the Supreme Court restored the balance in **Minerva Mills (1980)**. A paper that offers no case among its options may still key the 44th, as the Amendment that undid the 42nd's other changes.",
        },
      ],
    },
  ],
};
