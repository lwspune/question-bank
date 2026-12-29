import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_SS_GP_NOTE: SubtopicNote = {
  subtopicName: "Geometric Progressions",
  title: "Geometric Progressions",
  oneLineDefinition:
    "Using powers of the common ratio to compare terms and sums, and placing means between two numbers.",
  whyItMatters:
    "4 questions, all of them EASY, with one in every year except 2023. Divide two terms and the first term disappears.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmss-terms",
      name: "Terms of a GP and geometric means",
      intuition:
        "Every step in a GP multiplies by the same \\(r\\). So only the number of steps between two terms matters. From the 5th term to the 9th there are 4 steps, which is \\(r^4\\).",
      definition:
        "- \\(a_n=ar^{n-1}\\) and \\(\\dfrac{a_m}{a_k}=r^{m-k}\\).\n" +
        "- Terms at equal distances are again in GP: \\(a_p\\,a_q=a_m^2\\) when \\(p+q=2m\\).\n" +
        "- \\(x,y,z\\) in GP: \\(y^2=xz\\).\n" +
        "- \\(k\\) means between \\(a\\) and \\(b\\): \\(b=ar^{k+1}\\).",
      formula: {
        label: "Ratio of two terms",
        latex: "\\dfrac{a_m}{a_k}=r^{\\,m-k}",
      },
      authoredExample: {
        prompt: "Insert three numbers between 3 and 48, all positive, so that the five numbers are in GP.",
        steps: [
          "\\(48=3r^4\\), so \\(r^4=16\\) and \\(r=2\\).",
          "Multiply by 2 each time.",
        ],
        answer: "6, 12, 24",
      },
      selfCheckExample: {
        prompt: "In a GP, \\(\\dfrac{a_6}{a_3}=8\\). Find \\(\\dfrac{a_{10}}{a_5}\\).",
        steps: [
          "\\(r^3=8\\), so \\(r=2\\).",
          "\\(r^5\\).",
        ],
        answer: "32",
      },
      practiceSet: [
        { prompt: "GP with \\(a=5\\), \\(r=3\\). 4th term?", answer: "135" },
        { prompt: "\\(2,x,18\\) in GP, \\(x>0\\). \\(x\\)?", answer: "6" },
        { prompt: "\\(\\dfrac{a_8}{a_4}\\) when \\(r^2=7\\)?", answer: "49" },
        { prompt: "Common ratio of \\(9,-3,1,\\dots\\)?", answer: "\\(-\\dfrac13\\)" },
      ],
      pyqExampleId: "0b9085ed-be8e-4ef0-8604-b87530b67c46",
      traps: [
        {
          title: "Count the steps",
          body: "Two numbers between the ends make three steps, so \\(b=ar^3\\). Using \\(r^2\\) gives a wrong ratio.",
        },
        {
          title: "Order of the means",
          body: "The numbers go in order from the first end to the second. \\(\\sqrt8,2\\) was printed too, but the sequence must rise all the way.",
        },
        {
          title: "Do not solve for r",
          body: "From \\(r^2=25\\) you get \\(r^4=25^2\\) directly. The sign of \\(r\\) never matters here.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmss-sum",
      name: "Sum of a GP",
      intuition:
        "Write the sum and multiply it by \\(r\\). All terms but two are common, so they cancel on subtraction. The next \\(n\\) terms are the first \\(n\\) terms multiplied by \\(r^n\\), and this gives every ratio of sums.",
      definition:
        "- \\(S_n=\\dfrac{a(r^n-1)}{r-1}\\) for \\(r\\ne1\\).\n" +
        "- \\(S_{2n}=S_n(1+r^n)\\).\n" +
        "- \\(S_{3n}=S_n(1+r^n+r^{2n})\\).\n" +
        "- \\(S_\\infty=\\dfrac{a}{1-r}\\) only when \\(|r|<1\\).",
      formula: {
        label: "Sum of 2n terms",
        latex: "S_{2n}=S_n\\left(1+r^n\\right)",
      },
      authoredExample: {
        prompt: "In a GP the sum of the first 3 terms is 7 and the sum of the first 6 terms is 63. Find \\(r\\).",
        steps: [
          "\\(\\dfrac{S_6}{S_3}=1+r^3=9\\).",
          "\\(r^3=8\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{S_8}{S_4}\\) for a GP with \\(r=3\\).",
        steps: [
          "\\(1+3^4\\).",
        ],
        answer: "82",
      },
      practiceSet: [
        { prompt: "\\(1+2+4+\\dots\\) to 7 terms?", answer: "127" },
        { prompt: "\\(6+3+\\dfrac32+\\dots\\) without end?", answer: "12" },
        { prompt: "\\(a=4\\), \\(r=1\\). \\(S_{10}\\)?", answer: "40" },
        { prompt: "\\(x^2-1\\) divided by \\(x-1\\)?", answer: "\\(x+1\\)" },
      ],
      pyqExampleId: "7318b408-9d66-4440-a813-d52ade59381a",
      traps: [
        {
          title: "Which way round",
          body: "\\(S_n:S_{2n}\\) is the smaller sum over the larger one for positive terms, so it is less than 1. The value \\(r^n+1\\) is the reversed ratio, and it was printed.",
        },
        {
          title: "A difference of squares",
          body: "\\(r^{2n}-1=(r^n-1)(r^n+1)\\). After this step the first term and \\(r-1\\) cancel, so the answer has only \\(r^n\\).",
        },
        {
          title: "Test with small numbers",
          body: "Take \\(a=1\\), \\(r=2\\), \\(n=1\\): \\(S_1=1\\) and \\(S_2=3\\), so the ratio is \\(\\dfrac13\\). Only \\(\\dfrac{1}{r^n+1}\\) gives this.",
        },
      ],
    },
  ],
};
