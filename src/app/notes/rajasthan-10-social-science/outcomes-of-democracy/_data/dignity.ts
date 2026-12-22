import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_OD_DIGNITY_NOTE: SubtopicNote = {
  subtopicName: "Dignity and Freedom of the Citizens",
  title: "Dignity and Freedom of the Citizens",
  oneLineDefinition:
    "Democracy stands far above any other form of government in promoting the dignity and freedom of the individual, and it gives legal and moral force to the claims of women and disadvantaged castes.",
  whyItMatters:
    "1 question, the OR choice of a 2026 written answer: analyse the statement that dignity and freedom of citizens grow in a democracy. Use the book's two cases, women and caste.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxod-dignity-cases",
      name: "Dignity and freedom: the cases of women and caste",
      intuition:
        "A law that says everyone is equal does not make everyone equal overnight. But it gives the person treated badly something to stand on: the right to say, \"This is wrong, and the law agrees with me.\"",
      definition:
        "- **The principle:** every individual wants respect from fellow beings, and many conflicts arise when people feel they are not treated with due respect. The **passion for respect and freedom** is the basis of democracy.\n" +
        "- Democracies everywhere have recognised this, **at least in principle**, to different degrees. Societies long built on subordination and domination find it hard to accept that all individuals are equal.\n" +
        "- **Women:** most societies were historically **male dominated**. Long struggles by women have created some sensitivity that respect and equal treatment of women are necessary in a democratic society. Women are not always treated with respect, but once the principle is recognised, it is easier for them to fight what is now **legally and morally unacceptable**.\n" +
        "- **Caste:** democracy in India has strengthened the claims of **disadvantaged and discriminated castes** for equal status and equal opportunity. Caste inequalities and atrocities still occur, but they **lack moral and legal foundations**.\n" +
        "- In a **non-democratic** set-up, such claims would have no legal basis, because individual freedom and dignity would not have legal and moral force there.",
      authoredExample: {
        prompt: "\"Caste discrimination still exists in India, so democracy has done nothing for dignity.\" Do you agree? Give two points.",
        steps: [
          "Point 1: democracy in India has strengthened the claims of disadvantaged and discriminated castes for equal status and equal opportunity.",
          "Point 2: caste-based inequalities still occur, but they now lack moral and legal foundations, so victims can fight them under the law.",
          "So the statement is wrong: democracy has not ended discrimination, but it has given the struggle against it a legal basis.",
        ],
        answer: "No. Democracy has strengthened the claims of these castes and made discrimination legally and morally unacceptable",
      },
      selfCheckExample: {
        prompt: "How does recognising the principle of equal respect help women, even when they are not always treated with respect?",
        steps: [
          "Once the principle is recognised, unequal treatment becomes legally and morally unacceptable.",
          "That makes it easier for women to wage a struggle against it.",
        ],
        answer: "It makes unequal treatment legally and morally unacceptable, so women can fight it more easily",
      },
      practiceSet: [
        { prompt: "What does the book call the basis of democracy?", answer: "The passion for respect and freedom" },
        { prompt: "Name the two groups the book uses to show how democracy promotes dignity.", answer: "Women and the disadvantaged and discriminated castes" },
        { prompt: "Why would claims of equal dignity have no legal basis in a non-democratic set-up?", answer: "Because individual freedom and dignity would have no legal and moral force there" },
      ],
      pyqExampleId: "7a9085e7-2595-43fb-9cf4-6118865b5079",
      traps: [
        {
          title: "Claiming inequality has ended",
          body: "The book does not say women or lower castes are always treated with respect. It says inequality now lacks legal and moral backing, which makes the struggle easier.",
        },
        {
          title: "An analysis with no examples",
          body: "For \"analyse\", state the principle and then show it with the two cases from the book: women and caste.",
        },
      ],
    },
  ],
};
