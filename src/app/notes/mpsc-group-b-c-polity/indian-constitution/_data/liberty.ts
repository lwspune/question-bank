import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_LIBERTY_NOTE: SubtopicNote = {
  subtopicName: "Life, Liberty and Writs",
  title: "Life, Liberty and Writs",
  oneLineDefinition:
    "Articles 20, 21 and 21A, the right to privacy, which rights can be suspended in an emergency, and Article 32 with its five writs.",
  whyItMatters:
    "Nine questions in the bank, four of them on Article 32 and the writs. Twice the paper asked which article Ambedkar called the heart and soul of the Constitution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicli-life",
      name: "Articles 20 to 21A",
      intuition: "Article 20 protects the accused, Article 21 protects life, Article 21A adds school for every child.",
      definition:
        "- **Article 20**: no punishment under a law made later, **no punishment twice for one offence**, and **no one forced to be a witness against himself**.\n" +
        "- **Article 21**: no one loses **life or personal liberty** except by procedure established by law. The Supreme Court read the **right to privacy** into it.\n" +
        "- **Article 21A**: **free and compulsory education** for children of **6 to 14**, added by the **86th Amendment (2002)**.\n" +
        "- **Emergency** (आणीबाणी) declared for war or external aggression suspends **Article 19** (speech, the press, movement). **Articles 20 and 21** can never be suspended.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article that now includes the right to education", "Article 21"], pyqExampleId: "c6d2c718-e4d0-4293-a642-9fa42715ee76" },
          { cells: ["Free and compulsory education for ages 6 to 14", "Article 21-A"], pyqExampleId: "96697c6e-3594-4c8b-9dd7-fc1e1d2853e5" },
          { cells: ["Right in which privacy is implied", "Right to Life and Personal Liberty"], pyqExampleId: "c4291bd5-f3a3-4c66-ac13-c2159262a4fd" },
          { cells: ["Statements that belong to Article 20", "No double punishment; no self-incrimination"], pyqExampleId: "d14e36b2-68a3-4123-8a5b-94e5cce8d390" },
          { cells: ["Rights suspendable in an external-aggression emergency", "Speech, press, movement"], pyqExampleId: "a551f340-fe31-49ab-9a98-0a83b0542c58" },
        ],
      },
      pyqExampleId: "d14e36b2-68a3-4123-8a5b-94e5cce8d390",
      selfCheckExample: {
        prompt: "A law passed in 2026 makes an act done in 2024 a crime. Can a person be punished for the 2024 act?",
        steps: ["Article 20(1) bars punishment under a law made after the act.", "The act was not a crime when it was done."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Which amendment made education a Fundamental Right?", answer: "The 86th (2002)" }],
      traps: [
        {
          title: "Life is never suspended",
          body: "Even in a national emergency, **Articles 20 and 21** stay. Protection of life is never in the suspended list.",
        },
        {
          title: "21, not 20",
          body: "'No one shall be deprived of life or personal liberty' is **Article 21**, not Article 20.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicli-writs",
      name: "Article 32 and the writs",
      intuition: "Article 32 is a right to go to the Supreme Court; a writ (आदेश) is the order the court gives.",
      definition:
        "- **Article 32**: the right to move the **Supreme Court** to enforce Fundamental Rights. **Dr. Ambedkar** called it the **heart and soul** of the Constitution. High Courts issue writs under **Article 226**.\n" +
        "- **Habeas corpus** (बंदी प्रत्यक्षीकरण): is this **arrest** lawful?\n" +
        "- **Mandamus** (परमादेश): orders an authority to **do its duty**.\n" +
        "- **Prohibition** (प्रतिषेध): stops a lower court going beyond its powers.\n" +
        "- **Certiorari** (उत्प्रेक्षण): moves a case from a **lower court to a higher one**, or quashes its order.\n" +
        "- **Quo warranto** (अधिकार पृच्छा): by what right does a person **hold this public office**?\n" +
        "- An **injunction** is not one of the five writs.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article Ambedkar called the soul of the Constitution", "Article 32"], pyqExampleId: "0aec42d8-41cb-4444-b268-67763f6380fa" },
          { cells: ["Article Ambedkar called its 'heart and soul'", "Article 32"], pyqExampleId: "adc1f63c-00b0-4e14-a662-137ca16334b3" },
          { cells: ["Not provided under Article 32", "Injunction"], pyqExampleId: "d09d11e4-f35e-4b28-ac08-fa2a0dce3229" },
          { cells: ["Habeas corpus, mandamus, quo warranto, certiorari", "Arrest, duty, right to a post, transfer of a case"], pyqExampleId: "c86cde9e-e41b-41ce-b40c-4b8007f3ace5" },
        ],
      },
      pyqExampleId: "c86cde9e-e41b-41ce-b40c-4b8007f3ace5",
      selfCheckExample: {
        prompt: "A person is held by the police without being produced before a magistrate. Which writ asks the court to look at the detention?",
        steps: ["The question is whether the detention is lawful.", "The writ's name means 'produce the body'."],
        answer: "Habeas corpus.",
      },
      practiceSet: [{ prompt: "Which writ asks by what authority a person holds a public office?", answer: "Quo warranto" }],
      traps: [
        {
          title: "Quo warranto is about a post",
          body: "**Quo warranto** tests a person's right to a **public office**. Mandamus orders someone to **act**.",
        },
        {
          title: "Not the Preamble",
          body: "Ambedkar's 'heart and soul' is **Article 32**. The Preamble is called the soul by others, not by him.",
        },
      ],
    },
  ],
};
