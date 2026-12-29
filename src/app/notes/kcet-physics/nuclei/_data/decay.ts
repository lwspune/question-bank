import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_NU_DECAY_NOTE: SubtopicNote = {
  subtopicName: "Radioactive Decay",
  title: "Radioactive Decay",
  oneLineDefinition:
    "What leaves the nucleus in each decay, and how activity falls with time.",
  whyItMatters:
    "5 questions, 3 of them from 2023. Balance the numbers, then use half-lives.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpnu-types",
      name: "Alpha, beta and gamma decay",
      intuition:
        "A nucleus that is too heavy or badly balanced throws something out. In beta-minus decay a neutron turns into a proton. The nucleus gets one more proton and one neutron fewer.",
      definition:
        "- Alpha: \\(A-4\\), \\(Z-2\\). Beta minus: \\(A\\) same, \\(Z+1\\), \\(N-1\\), with an antineutrino.\n" +
        "- Beta plus: \\(Z-1\\), with a neutrino. Gamma: no change in \\(A\\) or \\(Z\\).\n" +
        "- Alpha and beta are bent by electric and magnetic fields. Gamma rays, X-rays and neutrons are not.\n" +
        "- Nucleus at rest gives an alpha: \\(K_\\alpha=\\dfrac{A-4}AQ\\).",
      visualizationSlug: "ssc-decay-modes",
      formula: {
        label: "Energy of the alpha particle",
        latex: "K_\\alpha=\\dfrac{A-4}{A}\\,Q",
      },
      authoredExample: {
        prompt: "\\(^{232}_{90}Th\\) gives out 1 alpha and 2 beta-minus particles. Find \\(A\\), \\(Z\\) and \\(N\\) of the last nucleus.",
        steps: [
          "\\(A=228\\), \\(Z=90-2+2=90\\).",
        ],
        answer: "228, 90 and 138",
      },
      selfCheckExample: {
        prompt: "A nucleus with \\(A=200\\) decays by alpha with \\(Q=5\\) MeV. Find \\(K_\\alpha\\).",
        steps: [
          "\\(\\dfrac{196}{200}\\times5\\).",
        ],
        answer: "4.9 MeV",
      },
      practiceSet: [
        { prompt: "Neutrons lost in one alpha decay?", answer: "2" },
        { prompt: "Most penetrating: α, β or γ?", answer: "γ" },
        { prompt: "Charge of a beta-minus particle?", answer: "−e" },
        { prompt: "Isotope of the first nucleus after 1 α and how many β⁻?", answer: "2" },
      ],
      pyqExampleId: "752df478-0a7a-47cc-811e-a9eabd75bcfc",
      traps: [
        {
          title: "Neutrons of X, not of bismuth",
          body: "Bismuth has \\(210-83=127\\) neutrons, and 127 was printed. X has \\(Z=84\\), so 126.",
        },
        {
          title: "Lighter takes more",
          body: "Both parts have equal momentum, so the light alpha gets almost all the energy: 5.4 of 5.5 MeV. More than \\(Q\\) is impossible.",
        },
        {
          title: "Only charge is deflected",
          body: "Neutrons, gamma rays and X-rays carry no charge. So only the alpha particle is left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpnu-law",
      name: "Half-life and activity",
      intuition:
        "Nobody can say when one nucleus will decay. But of a large number, half are gone after a fixed time, then half of the rest, and so on.",
      definition:
        "- \\(N=N_0e^{-\\lambda t}=N_0\\left(\\dfrac12\\right)^{t/T}\\).\n" +
        "- \\(T=\\dfrac{0.693}\\lambda\\), mean life \\(\\tau=\\dfrac1\\lambda=1.44T\\).\n" +
        "- Activity \\(R=\\lambda N\\), falls in the same way.\n" +
        "- \\(\\ln R=\\ln R_0-\\lambda t\\): straight line with slope \\(-\\lambda\\).\n" +
        "- \\(1\\text{ Bq}=1\\) decay per second.",
      visualizationSlug: "imat-half-life-decay",
      formula: {
        label: "Half-lives",
        latex: "\\dfrac{R}{R_0}=\\left(\\dfrac12\\right)^{t/T}",
      },
      authoredExample: {
        prompt: "A sample has \\(T=6\\) h and an activity of 800 Bq. Find the activity after one day.",
        steps: [
          "\\(\\dfrac{24}6=4\\) half-lives.",
          "\\(\\dfrac{800}{16}\\).",
        ],
        answer: "50 Bq",
      },
      selfCheckExample: {
        prompt: "\\(\\dfrac78\\) of a sample has decayed in 15 days. Find the half-life.",
        steps: [
          "\\(\\dfrac18\\) is left: 3 half-lives.",
        ],
        answer: "5 days",
      },
      practiceSet: [
        { prompt: "Part left after 5 half-lives?", answer: "1/32" },
        { prompt: "λ = 0.0693 per year: half-life?", answer: "10 years" },
        { prompt: "Part left after one mean life?", answer: "About 37%" },
        { prompt: "Does heating change the half-life?", answer: "No" },
      ],
      pyqExampleId: "cab9c66d-661b-4d94-a167-55da7c9333da",
      traps: [
        {
          title: "Put it between two halves",
          body: "\\(\\dfrac15\\) lies between \\(\\dfrac14\\) (6 years) and \\(\\dfrac18\\) (9 years), and nearer to the first. Only 7 years fits, without any logarithm.",
        },
        {
          title: "Not in proportion",
          body: "\\(5\\times3=15\\) years was printed. Decay slows down with time, so you cannot multiply.",
        },
        {
          title: "Activity is not the number",
          body: "In the 2024 question \\(R_0=7.5\\) per second, and \\(N_0=\\dfrac{R_0}\\lambda=75000\\). KEA left it out of the marks, as outside the syllabus.",
        },
      ],
    },
  ],
};
