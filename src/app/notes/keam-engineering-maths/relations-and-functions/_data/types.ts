import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_RF_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Reflexive, Symmetric and Transitive Relations",
  title: "Reflexive, Symmetric and Transitive Relations",
  oneLineDefinition:
    "Three tests for a relation on one set: does every element relate to itself, does every pair reverse, and does every chain close.",
  whyItMatters:
    "8 questions, half of them from 2024. Each gives a relation, as a rule or as a list of pairs, and asks which of the three properties it has. The options usually mix the properties, so do all three tests.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemrf-rule",
      name: "Testing a relation given by a rule",
      intuition:
        "Turn each property into a question about the rule. Reflexive: put both entries equal. Symmetric: swap them. Transitive: join two pairs that share a middle entry. To say yes you need a reason that works for every element. To say no, one example is enough.",
      definition:
        "- **Reflexive:** \\((a,a)\\in R\\) for every \\(a\\) in the set.\n" +
        "- **Symmetric:** \\((a,b)\\in R\\) gives \\((b,a)\\in R\\).\n" +
        "- **Transitive:** \\((a,b)\\in R\\) and \\((b,c)\\in R\\) give \\((a,c)\\in R\\).\n" +
        "- **Equivalence relation:** all three hold.\n" +
        "- If the rule is an equation that factorises, factorise it first. It then reads as two simple rules joined by \"or\".",
      formula: {
        label: "The transitive test",
        latex: "(a,b)\\in R\\ \\text{and}\\ (b,c)\\in R\\ \\Rightarrow\\ (a,c)\\in R",
      },
      authoredExample: {
        prompt:
          "On \\(\\mathbb{Z}\\), \\(aRb\\) means \\(|a-b|\\le2\\). Which of the three properties does \\(R\\) have?",
        steps: [
          "Reflexive: \\(|a-a|=0\\le2\\) for every \\(a\\). Yes.",
          "Symmetric: \\(|a-b|=|b-a|\\). Yes.",
          "Transitive: \\(1R3\\) and \\(3R5\\), but \\(|1-5|=4>2\\). No.",
        ],
        answer: "Reflexive and symmetric, but not transitive",
      },
      selfCheckExample: {
        prompt:
          "On \\(\\mathbb{N}\\), \\((x,y)\\in R\\) when \\(x^2-3xy+2y^2=0\\). Is \\(R\\) symmetric?",
        steps: [
          "Factorise: \\((x-y)(x-2y)=0\\), so \\(x=y\\) or \\(x=2y\\).",
          "\\((2,1)\\in R\\) since \\(2=2\\times1\\). For \\((1,2)\\) we would need \\(1=2\\) or \\(1=4\\).",
        ],
        answer: "No, it is not symmetric.",
      },
      practiceSet: [
        { prompt: "On \\(\\mathbb{R}\\), \\(aRb\\) means \\(a\\le b\\). Is \\(R\\) symmetric?", answer: "No: \\(1\\le2\\) but \\(2\\not\\le1\\)" },
        { prompt: "On \\(\\mathbb{Z}\\), \\(aRb\\) means \\(a-b\\) is even. Is \\(R\\) an equivalence relation?", answer: "Yes" },
        { prompt: "On \\(\\mathbb{N}\\), \\(aRb\\) means \\(a+b=8\\). Is \\(R\\) reflexive?", answer: "No: \\(1+1\\ne8\\)" },
        { prompt: "On \\(\\mathbb{Z}\\), \\(aRb\\) means \\(b=a+1\\). Is \\(R\\) transitive?", answer: "No: \\(1R2\\) and \\(2R3\\), but 1 is not related to 3" },
      ],
      pyqExampleId: "67c9bc4f-ad6a-4ca7-bc71-0e523bfce259",
      traps: [
        {
          title: "Sharing something with the middle is not enough",
          body: "For rules like \"have elements in common\" or \"are close to each other\", \\(A\\) can match \\(B\\) in one way and \\(B\\) can match \\(C\\) in another. Such relations are usually reflexive and symmetric but not transitive.",
        },
        {
          title: "One lucky element does not make it reflexive",
          body: "For \\(a+b=8\\) the pair \\((4,4)\\) works, but reflexive needs every element of the set to pass. Try 1 first: it usually shows the failure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemrf-pairs",
      name: "Testing a relation given as a list of pairs",
      visualizationSlug: "sets-relation-digraph",
      intuition:
        "Go through the list with three separate passes. Tick the pairs with equal entries, then look for the reverse of every other pair, then follow each arrow one step further.",
      definition:
        "- **Reflexive:** every element of the set must have its own pair \\((a,a)\\) in the list. Elements that appear in no pair still count.\n" +
        "- **Symmetric:** find one pair whose reverse is missing and the relation fails.\n" +
        "- **Transitive:** find a chain \\((a,b),(b,c)\\) with \\((a,c)\\) missing and it fails. If no chain can be formed, it passes.\n" +
        "- The **identity relation** \\(\\{(a,a):a\\in A\\}\\) has all three properties.",
      authoredExample: {
        prompt:
          "\\(R=\\{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3)\\}\\) on \\(\\{1,2,3\\}\\). Which of the three properties does \\(R\\) have?",
        steps: [
          "Reflexive: \\((1,1),(2,2),(3,3)\\) are all present. Yes.",
          "Symmetric: \\((2,3)\\) is present but \\((3,2)\\) is not. No.",
          "Transitive: \\((1,2)\\) and \\((2,3)\\) are present but \\((1,3)\\) is not. No.",
        ],
        answer: "Reflexive only",
      },
      selfCheckExample: {
        prompt:
          "\\(R=\\{(a,b),(b,a),(a,a),(b,b)\\}\\) on the set \\(\\{a,b,c\\}\\). Which properties does it have?",
        steps: [
          "\\((c,c)\\) is missing, so it is not reflexive.",
          "Each pair has its reverse, so it is symmetric.",
          "Every chain closes: for example \\((a,b),(b,a)\\) needs \\((a,a)\\), which is there.",
        ],
        answer: "Symmetric and transitive, but not reflexive",
      },
      practiceSet: [
        { prompt: "How many pairs must be added to \\(\\{(1,1),(2,3)\\}\\) to make it reflexive on \\(\\{1,2,3\\}\\)?", answer: "2: \\((2,2)\\) and \\((3,3)\\)" },
        { prompt: "\\(R=\\{(1,2)\\}\\) on \\(\\{1,2\\}\\). Is \\(R\\) transitive?", answer: "Yes: no chain can be formed" },
        { prompt: "\\(R=\\{(1,2),(2,1)\\}\\) on \\(\\{1,2\\}\\). Is \\(R\\) transitive?", answer: "No: \\((1,1)\\) is missing" },
        { prompt: "Which pair must be added to \\(\\{(5,6),(6,5),(6,7)\\}\\) to make it symmetric?", answer: "\\((7,6)\\)" },
      ],
      pyqExampleId: "8cd6cf96-4b21-40cc-8342-f4413042ad6e",
      traps: [
        {
          title: "Check the set, not only the list",
          body: "A list can hold several pairs \\((a,a)\\) and still miss one element of the set. Count them against the set before you call the relation reflexive.",
        },
      ],
    },
  ],
};
