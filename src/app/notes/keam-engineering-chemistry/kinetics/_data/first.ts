import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CK_FIRST_NOTE: SubtopicNote = {
  subtopicName: "First Order Reactions",
  title: "First Order Reactions",
  oneLineDefinition:
    "Half-life, time for a given part to react, and pressure in a closed vessel.",
  whyItMatters:
    "19 questions: 5 from KEAM Pharmacy and 14 from KEAM Engineering (the largest page, 6 from 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecck-half",
      name: "Half-life",
      intuition:
        "In a first order reaction the same fraction disappears in each equal time. So the half-life does not depend on the amount.",
      definition:
        "- \\(t_{1/2}=\\dfrac{0.693}{k}\\).\n" +
        "- After \\(n\\) half-lives the part left is \\(\\left(\\dfrac12\\right)^n\\).\n" +
        "- 50%, 75%, 87.5% and 93.75% done: 1, 2, 3 and 4 half-lives.\n" +
        "- Rate at any moment \\(=k[A]\\).",
      visualizationSlug: "imat-half-life-decay",
      formula: {
        label: "Half-life",
        latex: "t_{1/2}=\\dfrac{0.693}{k}",
      },
      authoredExample: {
        prompt: "A first order reaction is 87.5% complete in 90 minutes. Find its half-life.",
        steps: [
          "\\(\\dfrac18\\) is left, which is 3 half-lives.",
        ],
        answer: "30 minutes",
      },
      selfCheckExample: {
        prompt: "The half-life is 20 s. Find the rate when \\([A]=0.5\\) M.",
        steps: [
          "\\(k=0.03465\\) per second; multiply by 0.5.",
        ],
        answer: "\\(1.73\\times10^{-2}\\) mol/(L s)",
      },
      practiceSet: [
        { prompt: "Start doubled: half-life?", answer: "unchanged" },
        { prompt: "Part left after 3 half-lives?", answer: "one eighth" },
        { prompt: "\\(k=0.0693\\) per minute: half-life?", answer: "10 minutes" },
        { prompt: "Part left after 5 half-lives?", answer: "1/32" },
      ],
      pyqExampleId: "3b12b627-c177-47aa-9866-41e2dd4fbd43",
      traps: [
        {
          title: "Done or left",
          body: "75% complete means that one quarter is left. Use what is left.",
        },
        {
          title: "Seconds and minutes",
          body: "KEAM gives the time in seconds and the options in minutes. Divide by 60 at the end.",
        },
        {
          title: "A misprinted constant",
          body: "One stem prints \\(k=2.31\\times10^{-1}\\) per second, which gives 3 s. The key fits \\(10^{-12}\\). If no option matches, look for the same digits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecck-time",
      name: "Time and rate constant",
      intuition:
        "The logarithm of the concentration falls in a straight line. Only the ratio of start to end matters, not the unit.",
      definition:
        "- \\(k=\\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}\\).\n" +
        "- \\(\\ln[R]\\) against \\(t\\): slope \\(-k\\). \\(\\log[R]\\) against \\(t\\): slope \\(-\\dfrac{k}{2.303}\\).\n" +
        "- One tenth left: \\(t=\\dfrac{2.303}{k}\\). One hundredth left: twice as long.\n" +
        "- \\(t_{99\\%}=2t_{90\\%}\\) and \\(t_{99.9\\%}=3t_{90\\%}\\approx10t_{1/2}\\).\n" +
        "- Radioactive decay is first order.\n" +
        "- Gas reaction in a closed vessel: count all moles. For \\(\\mathrm{N_2O_5}\\rightarrow \\mathrm{2NO_2}+\\mathrm{\\dfrac12O_2}\\) with a fraction \\(x\\) reacted, \\(p=p_0\\left(1+\\dfrac{3x}{2}\\right)\\).",
      visualizationSlug: "cet-first-order-plot",
      formula: {
        label: "Integrated law",
        latex: "k=\\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}",
      },
      authoredExample: {
        prompt: "\\(k=0.02303\\) per minute. How long until 1% of the reactant is left?",
        steps: [
          "\\(\\dfrac{2.303}{0.02303}\\log100=100\\times2\\).",
        ],
        answer: "200 minutes",
      },
      selfCheckExample: {
        prompt: "A reaction needs 40 minutes for 90%. How long for 99.9%?",
        steps: [
          "Three times.",
        ],
        answer: "120 minutes",
      },
      practiceSet: [
        { prompt: "Ratio of start to end for 90% done?", answer: "10" },
        { prompt: "Unit of \\(k\\)?", answer: "\\(\\text{s}^{-1}\\)" },
        { prompt: "Concentration halves in 10 minutes: rate constant?", answer: "0.0693 per minute" },
        { prompt: "Slope of \\(\\ln[R]\\) against \\(t\\)?", answer: "\\(-k\\)" },
      ],
      pyqExampleId: "256be8eb-cea8-4df9-a355-f1ebc8b2eb90",
      traps: [
        {
          title: "Unit of time",
          body: "Options are given both per second and per minute. Change the time to the unit you want before dividing.",
        },
        {
          title: "Percent done in the log",
          body: "Put what is left below the line. For 99% done the ratio is 100, not \\(\\dfrac{100}{99}\\).",
        },
        {
          title: "Equal ratio, equal time",
          body: "From 0.1 M to 0.01 M takes as long as from 20 g to 2 g with the same \\(k\\).",
        },
        {
          title: "No exact option for the pressure",
          body: "When 75% of \\(\\mathrm{N_2O_5}\\) has reacted the pressure is \\(2.125p_0\\). KEAM's answer is 2 times, the nearest value printed; 2.5 times is the end of the reaction.",
        },
      ],
    },
  ],
};
