import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_PC_SYMBOLS_NOTE: SubtopicNote = {
  subtopicName: "Working with nPr and nCr",
  title: "Working with nPr and nCr",
  oneLineDefinition:
    "Cancelling factorials, relating permutations to combinations, and the main identities.",
  whyItMatters:
    "15 questions, 12 of them EASY. Write each symbol as a product and cancel before you multiply.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kempc-npr",
      name: "Permutation formula",
      intuition:
        "\\(^nP_r\\) is a product of \\(r\\) factors going down from \\(n\\). Two such symbols share most of their factors, so a ratio is short.",
      definition:
        "- \\(^nP_r=n(n-1)\\dots(n-r+1)=\\dfrac{n!}{(n-r)!}\\), with \\(r\\) factors.\n" +
        "- \\(^nP_r=n\\cdot{}^{n-1}P_{r-1}\\).\n" +
        "- \\(\\dfrac{^nP_{r}}{^nP_{r-1}}=n-r+1\\).\n" +
        "- \\(n!=n(n-1)!\\): bring sums of fractions to the largest factorial.",
      formula: {
        label: "Permutations",
        latex: "^nP_r=\\dfrac{n!}{(n-r)!}",
      },
      authoredExample: {
        prompt: "\\(^nP_4=30\\cdot{}^nP_2\\). Find \\(n\\).",
        steps: [
          "\\(^nP_4={}^nP_2\\,(n-2)(n-3)\\).",
          "\\((n-2)(n-3)=30=6\\cdot5\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "\\(\\dfrac{1}{5!}+\\dfrac{1}{6!}=\\dfrac{x}{7!}\\). Find \\(x\\).",
        steps: [
          "\\(\\dfrac{7!}{5!}+\\dfrac{7!}{6!}=42+7\\).",
        ],
        answer: "49",
      },
      practiceSet: [
        { prompt: "\\(^9P_3\\)?", answer: "504" },
        { prompt: "\\(12\\cdot{}^{11}P_5={}^{12}P_r\\). \\(r\\)?", answer: "6" },
        { prompt: "\\(^nP_2=90\\). \\(n\\)?", answer: "10" },
        { prompt: "\\(^7P_r=210\\). \\(r\\)?", answer: "3" },
      ],
      pyqExampleId: "055e9234-b5ff-4384-94bd-7425c6753646",
      traps: [
        {
          title: "Both numbers go up",
          body: "\\(11\\cdot{}^{10}P_7={}^{11}P_8\\): the product gets one more factor. KEAM printed \\(^{11}P_7\\) too.",
        },
        {
          title: "Read what is asked",
          body: "\\((n-3)(n-4)=42\\) gives \\(n-3=7\\), so \\(n=10\\). The number 7 is also an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempc-ncr",
      name: "Combinations and their identities",
      intuition:
        "Each selection of \\(r\\) things can be arranged in \\(r!\\) ways. So dividing the permutations by \\(r!\\) gives the combinations.",
      definition:
        "- \\(^nC_r=\\dfrac{^nP_r}{r!}\\) and \\(^nC_r={}^nC_{n-r}\\).\n" +
        "- \\(^nC_r+{}^nC_{r-1}={}^{n+1}C_r\\).\n" +
        "- \\(r\\cdot{}^nC_r=n\\cdot{}^{n-1}C_{r-1}\\) and \\(\\dfrac{^nC_r}{^nC_{r-1}}=\\dfrac{n-r+1}{r}\\).\n" +
        "- \\(^nC_r\\) is greatest at the middle value of \\(r\\).\n" +
        "- \\(^rC_r+{}^{r+1}C_r+\\dots+{}^nC_r={}^{n+1}C_{r+1}\\).",
      formula: {
        label: "Permutations to combinations",
        latex: "^nC_r=\\dfrac{^nP_r}{r!}",
      },
      authoredExample: {
        prompt: "\\(^nP_r=336\\) and \\(^nC_r=56\\). Find \\(r\\) and \\(n\\).",
        steps: [
          "\\(r!=\\dfrac{336}{56}=6\\), so \\(r=3\\).",
          "\\(n(n-1)(n-2)=336=8\\cdot7\\cdot6\\).",
        ],
        answer: "\\(r=3\\), \\(n=8\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(^6C_4+{}^7C_4+{}^8C_4\\) in the form of a difference.",
        steps: [
          "\\(^nC_4={}^{n+1}C_5-{}^nC_5\\), and the sum telescopes.",
          "\\(^9C_5-{}^6C_5=126-6\\).",
        ],
        answer: "\\(^9C_5-{}^6C_5=120\\)",
      },
      practiceSet: [
        { prompt: "\\(^8C_3+{}^8C_4\\)?", answer: "126" },
        { prompt: "\\(^nC_7={}^nC_5\\). \\(n\\)?", answer: "12" },
        { prompt: "\\(^nP_3=720\\). \\(^nC_3\\)?", answer: "120" },
        { prompt: "Greatest value of \\(^8C_r\\)?", answer: "70" },
      ],
      pyqExampleId: "e6ee38b0-c2e7-4470-b8cc-695f969153e7",
      traps: [
        {
          title: "The sum starts late",
          body: "\\(^{10}C_6+\\dots+{}^{15}C_6\\) does not start at \\(^6C_6\\). So subtract the missing part: \\(^{16}C_7-{}^{10}C_7\\).",
        },
        {
          title: "Use the other name",
          body: "If your answer is not printed, change \\(r\\) to \\(n-r\\). \\(^{49}C_{22}\\) appears in the options as \\(^{49}C_{27}\\).",
        },
      ],
    },
  ],
};
