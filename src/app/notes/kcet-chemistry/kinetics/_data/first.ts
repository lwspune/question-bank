import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CK_FIRST_NOTE: SubtopicNote = {
  subtopicName: "First Order and Half-life",
  title: "First Order and Half-life",
  oneLineDefinition:
    "How the amount falls with time, and how half-life depends on the start.",
  whyItMatters:
    "6 questions: 3 EASY and 3 MODERATE. Three are from 2022.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccck-firstorder",
      name: "First order reactions",
      intuition:
        "In equal times an equal fraction reacts, not an equal amount. So the half-life is always the same.",
      definition:
        "- \\(k=\\dfrac{2.303}t\\log\\dfrac{[R]_0}{[R]}\\), \\(t_{1/2}=\\dfrac{0.693}k\\).\n" +
        "- After \\(n\\) half-lives: \\([R]=\\dfrac{[R]_0}{2^n}\\).\n" +
        "- 75% done = 2 half-lives. 87.5% = 3. 99.9% \\(\\approx\\) 10. 99% \\(\\approx\\) 6.6.\n" +
        "- **Graphs**: \\(\\ln[R]\\) against \\(t\\) falls in a straight line, slope \\(-k\\). \\(\\log\\dfrac{[R]_0}{[R]}\\) against \\(t\\) rises from the origin, slope \\(\\dfrac k{2.303}\\).\n" +
        "- All radioactive decay is first order.",
      visualizationSlug: "cet-first-order-plot",
      formula: {
        label: "Half-lives",
        latex: "[R]=\\dfrac{[R]_0}{2^n},\\qquad t_{1/2}=\\dfrac{0.693}k",
      },
      authoredExample: {
        prompt: "A first order reaction is 87.5% complete in 60 min. Find its half-life and k.",
        steps: [
          "12.5% is left: one eighth, 3 half-lives.",
          "\\(t_{1/2}=20\\) min, \\(k=\\dfrac{0.693}{20}\\).",
        ],
        answer: "20 min, 0.0347 min⁻¹",
      },
      selfCheckExample: {
        prompt: "Half-life is 5 min. How long until one thirty-second is left?",
        steps: [
          "\\(\\dfrac1{32}=\\dfrac1{2^5}\\).",
        ],
        answer: "25 min",
      },
      practiceSet: [
        { prompt: "Fraction left after 3 half-lives?", answer: "\\(\\dfrac18\\)" },
        { prompt: "k = 0.0693 s⁻¹: half-life?", answer: "10 s" },
        { prompt: "450 min in hours?", answer: "7.5 h" },
        { prompt: "Start amount doubled: half-life?", answer: "unchanged" },
      ],
      pyqExampleId: "0961b10f-5f98-47c8-b834-ac91d5a06bf0",
      traps: [
        {
          title: "Minutes and hours",
          body: "Ten half-lives of 45 min are 450 min. All the options are in hours, so divide by 60.",
        },
        {
          title: "Rate, not k",
          body: "After finding \\(k=0.0347\\) min⁻¹ the 2026 question asks for the rate at 0.01 M. Multiply, and get \\(3.47\\times10^{-4}\\).",
        },
        {
          title: "Half of k",
          body: "\\(1.73\\times10^{-4}\\) was printed. It comes from taking 40 min as the half-life. 0.1 M to 0.025 M is two half-lives.",
        },
        {
          title: "A flat line",
          body: "A graph with constant \\([R]\\) means that nothing reacts. It fits no order at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccck-half",
      name: "Half-life and order",
      intuition:
        "Changing the starting amount and watching the half-life is a quick way to find the order.",
      definition:
        "- \\(t_{1/2}\\propto a^{1-n}=\\dfrac1{a^{n-1}}\\).\n" +
        "- **Zero**: \\(t_{1/2}=\\dfrac a{2k}\\), grows with \\(a\\).\n" +
        "- **First**: does not depend on \\(a\\).\n" +
        "- **Second**: \\(t_{1/2}=\\dfrac1{ka}\\).\n" +
        "- From two readings: \\(n=1+\\dfrac{\\log(t_1/t_2)}{\\log(a_2/a_1)}\\).",
      formula: {
        label: "General rule",
        latex: "t_{1/2}\\propto a^{1-n}",
      },
      authoredExample: {
        prompt: "Starting at 0.1 M the half-life is 80 s, and at 0.4 M it is 20 s. Find the order.",
        steps: [
          "\\(a\\) is 4 times larger, half-life 4 times smaller: \\(a^{-1}\\).",
          "\\(1-n=-1\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "For a zero order reaction the starting amount is halved. What happens to the half-life?",
        steps: [
          "\\(t_{1/2}\\propto a\\).",
        ],
        answer: "It is halved",
      },
      practiceSet: [
        { prompt: "Half-life the same at every start: order?", answer: "1" },
        { prompt: "Half-life proportional to a: order?", answer: "0" },
        { prompt: "Half-life proportional to 1/a²: order?", answer: "3" },
        { prompt: "Order 1.5: power of a?", answer: "−0.5" },
      ],
      pyqExampleId: "fa59da77-bfa9-4036-aaaf-94c15d88bcdd",
      traps: [
        {
          title: "5 or 6",
          body: "Fifth power in the bottom means \\(n-1=5\\), so \\(n=6\\). The option 5 waits for those who stop too early.",
        },
        {
          title: "Two ways to write it",
          body: "\\(a^{1-n}\\) and \\(\\dfrac1{a^{n-1}}\\) are the same. In 2022 both were printed and KEA accepted both.",
        },
      ],
    },
  ],
};
