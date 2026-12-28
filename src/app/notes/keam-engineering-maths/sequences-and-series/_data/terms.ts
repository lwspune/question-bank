import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SS_TERMS_NOTE: SubtopicNote = {
  subtopicName: "Terms and Common Ratio of a GP",
  title: "Terms and Common Ratio of a GP",
  oneLineDefinition:
    "Writing any term from the first term and the ratio, and finding the ratio by dividing two conditions.",
  whyItMatters:
    "18 questions, 16 of them EASY. Division removes the first term, so do it before anything else.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemss-nth",
      name: "The nth term",
      intuition:
        "Each step multiplies by \\(r\\). From one term to another you take as many steps as the difference of their positions, so only that difference matters.",
      definition:
        "- \\(T_n=ar^{n-1}\\).\n" +
        "- \\(\\dfrac{T_m}{T_k}=r^{m-k}\\).\n" +
        "- Terms with equally spaced positions form a new GP. Every second term gives the ratio \\(r^2\\).\n" +
        "- To count terms, set \\(ar^{n-1}\\) equal to the last term.",
      formula: {
        label: "nth term",
        latex: "T_n=ar^{n-1}",
      },
      authoredExample: {
        prompt: "The 2nd and 5th terms of a GP are 24 and 81. Find the first term.",
        steps: [
          "\\(r^3=\\dfrac{81}{24}=\\dfrac{27}{8}\\), so \\(r=\\dfrac32\\).",
          "\\(a=\\dfrac{24}{r}\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "How many terms are there in \\(5,10,20,\\dots,1280\\)?",
        steps: [
          "\\(2^{n-1}=256=2^8\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "\\(a=3\\), \\(r=2\\). \\(T_6\\)?", answer: "96" },
        { prompt: "\\(r=5\\). \\(\\dfrac{T_9}{T_7}\\)?", answer: "25" },
        { prompt: "\\(27,9,3,\\dots\\): \\(T_{10}\\)?", answer: "\\(\\dfrac{1}{3^6}\\)" },
        { prompt: "\\(T_1=5\\), \\(T_3=15\\). \\(T_9\\)?", answer: "405", method: "\\(r^2=3\\) and \\(5\\cdot3^4\\)" },
      ],
      pyqExampleId: "9ad30bc4-04ac-420a-a2f0-9ab8b44d6d8a",
      traps: [
        {
          title: "The power is one less",
          body: "The 25th term has \\(r^{24}\\), not \\(r^{25}\\). KEAM prints the neighbouring powers as options.",
        },
        {
          title: "A negative ratio is allowed",
          body: "If the 3rd and 6th terms have opposite signs, \\(r^3\\) is negative and so is \\(r\\). The first term can still be positive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemss-ratio",
      name: "Finding the ratio from two conditions",
      intuition:
        "Write each condition with the first term taken out as a factor. When you divide, that factor cancels, and an equation in \\(r\\) alone is left.",
      definition:
        "- The next block of terms is the first block times a power of \\(r\\): \\((T_4+T_5+T_6)=r^3(T_1+T_2+T_3)\\).\n" +
        "- With an even number of terms, sum of all \\(=(1+r)\\times\\) sum of the odd-placed terms.\n" +
        "- If \\(S_n\\) is given as a formula: \\(T_1=S_1\\) and \\(T_2=S_2-S_1\\).\n" +
        "- A quadratic in \\(r\\) gives two values. Use the condition on the sign.",
      formula: {
        label: "Shifted block",
        latex: "T_{k+1}+\\dots+T_{2k}=r^k\\,(T_1+\\dots+T_k)",
      },
      authoredExample: {
        prompt: "In a GP of positive terms \\(T_1+T_2=20\\) and \\(T_3+T_4=45\\). Find \\(r\\) and \\(T_1\\).",
        steps: [
          "\\(r^2=\\dfrac{45}{20}=\\dfrac94\\), so \\(r=\\dfrac32\\).",
          "\\(a\\left(1+\\dfrac32\\right)=20\\).",
        ],
        answer: "\\(r=\\dfrac32\\), \\(T_1=8\\)",
      },
      selfCheckExample: {
        prompt: "In a GP of positive terms each term is 6 times the sum of the next two. Find \\(r\\).",
        steps: [
          "\\(1=6(r+r^2)\\), so \\(6r^2+6r-1=0\\).",
          "\\(r=\\dfrac{-6+\\sqrt{60}}{12}\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt{15}-3}{6}\\)",
      },
      practiceSet: [
        { prompt: "\\(S_n=3^n-1\\). \\(T_1\\) and \\(T_2\\)?", answer: "2 and 6" },
        { prompt: "\\(T_1+T_2+T_3=7\\), \\(T_4+T_5+T_6=189\\). \\(r\\)?", answer: "3" },
        { prompt: "\\(T_4=27T_1\\). \\(r\\)?", answer: "3" },
        { prompt: "Even number of terms, sum of all is 3 times the sum of the odd-placed ones. \\(r\\)?", answer: "2" },
      ],
      pyqExampleId: "44b59135-fb33-49ea-87ed-f4bfda80d19e",
      traps: [
        {
          title: "Even powers hide a sign",
          body: "\\(r^8=\\dfrac{1}{256}\\) gives \\(r=\\pm\\dfrac12\\). Look at the options or at the word \"positive\" to choose.",
        },
        {
          title: "Odd-placed means position",
          body: "\"Odd terms\" are the 1st, 3rd, 5th and so on. It does not mean that the values are odd numbers.",
        },
      ],
    },
  ],
};
