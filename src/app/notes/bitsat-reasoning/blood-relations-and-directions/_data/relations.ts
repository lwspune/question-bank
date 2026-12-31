import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_BR_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Blood Relations",
  title: "Blood Relations",
  oneLineDefinition:
    "Building a family tree from sentences or symbols.",
  whyItMatters:
    "5 questions, 2 of them EASY. A quick tree on rough paper settles even long coded statements.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrbr-plain",
      name: "Relations from plain statements",
      intuition:
        "Put each generation on its own line. Brothers and sisters share both parents, so what is true of one parent applies to all of them.",
      definition:
        "- **Lines**: grandparents above parents above children.\n" +
        "- **Siblings**: on the same line with the same parents.\n" +
        "- **Sex**: mark male or female only when the words tell you.\n" +
        "- **Direction of the question**: \"how is X related to Y\" asks for X's role.\n" +
        "- **Uncle and aunt**: brother and sister of a parent. **Cousins**: their children.",
      visualizationSlug: "ssc-family-tree",
      formula: {
        label: "Generation gap",
        latex: "\\text{gap}=\\text{level of X}-\\text{level of Y}",
      },
      authoredExample: {
        prompt: "M is the sister of N. P is the mother of M. Q is the son of N. How is P related to Q?",
        steps: [
          "N is also a child of P.",
          "Q is one generation below N.",
        ],
        answer: "Grandmother",
      },
      selfCheckExample: {
        prompt: "K is the father of L. L is the sister of J. How is J related to K, if J is male?",
        steps: [
          "J and L share the father K.",
        ],
        answer: "Son",
      },
      practiceSet: [
        { prompt: "My father's sister is my?", answer: "aunt" },
        { prompt: "My mother's brother is my?", answer: "maternal uncle" },
        { prompt: "My uncle's daughter is my?", answer: "cousin" },
        { prompt: "My son's son is my?", answer: "grandson" },
      ],
      pyqExampleId: "3201ba26-5404-429e-901b-690200b8268c",
      traps: [
        {
          title: "Question read backwards",
          body: "Answering how D is related to C when asked how C is related to D gives the reverse role.",
        },
        {
          title: "Sex assumed from a name",
          body: "A letter or name does not show male or female. Use the words of the statements.",
        },
        {
          title: "One generation off",
          body: "Brother, father and grandfather differ only in level. Count the lines in your tree.",
        },
        {
          title: "Only one parent linked",
          body: "Brothers and sisters share the father and the mother you are told about. Carry a parent across to every sibling.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrbr-coded",
      name: "Coded relations",
      intuition:
        "Translate each symbol into words, one pair at a time, and add it to the tree. The sex of the first name usually comes from the symbol.",
      definition:
        "- **One link at a time**: read the expression left to right in pairs.\n" +
        "- **Who is who**: in \"A is the daughter of B\", the first letter is the child.\n" +
        "- **Sex from the symbol**: daughter and sister are female, husband and father are male.\n" +
        "- **Spouses**: share the children.\n" +
        "- **Not correct**: test every option and find the single false one.",
      visualizationSlug: "ssc-t2-coded-relations",
      formula: {
        label: "Read one pair",
        latex: "X\\ \\square\\ Y:\\ X\\text{ is the }\\square\\text{ of }Y",
      },
      authoredExample: {
        prompt: "\\(A\\,\\#\\,B\\) means A is the son of B. \\(A\\,\\%\\,B\\) means A is the wife of B. In \\(R\\,\\#\\,S\\,\\%\\,T\\), how is T related to R?",
        steps: [
          "R is the son of S.",
          "S is the wife of T, so T is S's husband.",
        ],
        answer: "Father",
      },
      selfCheckExample: {
        prompt: "\\(A+B\\): A is the brother of B. \\(A-B\\): A is the mother of B. In \\(M+N-K\\), how is M related to K?",
        steps: [
          "M is N's brother.",
          "N is K's mother.",
        ],
        answer: "Maternal uncle",
      },
      practiceSet: [
        { prompt: "\"A # B\" means A is the wife of B. In F # G, who is female?", answer: "F" },
        { prompt: "P is the daughter of Q. Who is older generation?", answer: "Q" },
        { prompt: "Husband of my mother's sister is my?", answer: "uncle" },
        { prompt: "Husband of my daughter is my?", answer: "son-in-law" },
      ],
      pyqExampleId: "1a5fcfa3-e470-4866-87db-05f3c2ddc34f",
      traps: [
        {
          title: "Reversing a symbol",
          body: "Writing \"A is the father of B\" the other way round turns the tree upside down. Keep the first letter as the subject.",
        },
        {
          title: "In-law and blood mixed",
          body: "A man married to my daughter is a son-in-law. Check the sex before you pick in-law terms.",
        },
        {
          title: "Maternal or paternal",
          body: "Look at whether the linking parent is the mother or the father before you use those words.",
        },
        {
          title: "Missing the false option",
          body: "When the question asks what is not correct, three options are true. Check all four before you choose.",
        },
      ],
    },
  ],
};
