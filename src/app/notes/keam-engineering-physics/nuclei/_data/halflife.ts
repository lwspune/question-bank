import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_NU_HALFLIFE_NOTE: SubtopicNote = {
  subtopicName: "Half-Life and Decay Law",
  title: "Half-Life and Decay Law",
  oneLineDefinition:
    "Fraction left after some half-lives, mean life, and the exponential law.",
  whyItMatters:
    "12 questions: 1 from KEAM Pharmacy and 11 from KEAM Engineering (5 from 2025). Write the fraction left as a power of one half.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepnu-halves",
      name: "Counting half-lives",
      intuition:
        "In each half-life half of what is left decays. The amount never falls by equal steps, only by equal fractions.",
      definition:
        "- \\(\\dfrac{N}{N_0}=\\left(\\dfrac12\\right)^n\\), with \\(n=\\dfrac{t}{T_{1/2}}\\).\n" +
        "- Left: 50 %, 25 %, 12.5 %, 6.25 %, 3.125 % after 1, 2, 3, 4, 5 half-lives.\n" +
        "- Decayed \\(=N_0-N\\).\n" +
        "- Activity falls in the same way: \\(R=\\dfrac{R_0}{2^n}\\).",
      visualizationSlug: "imat-half-life-decay",
      formula: {
        label: "After n half-lives",
        latex: "N=\\dfrac{N_0}{2^n}",
      },
      authoredExample: {
        prompt: "A sample of \\(8\\times10^6\\) atoms has \\(0.5\\times10^6\\) atoms left after 60 days. Find the half-life.",
        steps: [
          "\\(\\dfrac{0.5}{8}=\\dfrac{1}{16}=\\left(\\dfrac12\\right)^4\\).",
          "\\(\\dfrac{60}{4}\\).",
        ],
        answer: "15 days",
      },
      selfCheckExample: {
        prompt: "What fraction of a sample decays in 3 half-lives?",
        steps: [
          "\\(1-\\dfrac18\\).",
        ],
        answer: "\\(\\dfrac78\\)",
      },
      practiceSet: [
        { prompt: "87.5 % decayed: half-lives passed?", answer: "3" },
        { prompt: "Half-life 5 h: time to fall to one quarter?", answer: "10 h" },
        { prompt: "Activity 800 per second: after 2 half-lives?", answer: "200 per second" },
        { prompt: "Decayed after 4 half-lives?", answer: "\\(\\dfrac{15}{16}\\)" },
      ],
      pyqExampleId: "9e9fdd26-8bfd-4255-ad18-afeb4d22e780",
      traps: [
        {
          title: "Left or decayed",
          body: "\"75% decays\" means 25% is left, so two half-lives. Using 75% as the part left leads nowhere.",
        },
        {
          title: "Number decayed is given",
          body: "Subtract from the start before you form the fraction. 1550 of 1600 decayed means 50 are left.",
        },
        {
          title: "Not proportional to time",
          body: "Half in one half-life does not mean all in two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepnu-law",
      name: "Decay law and mean life",
      intuition:
        "Each nucleus has the same chance to decay in the next second. This gives an exponential fall with a constant \\(\\lambda\\).",
      definition:
        "- \\(N=N_0e^{-\\lambda t}\\) and activity \\(R=\\lambda N\\).\n" +
        "- \\(T_{1/2}=\\dfrac{\\ln2}{\\lambda}=\\dfrac{0.693}{\\lambda}\\) and mean life \\(\\tau=\\dfrac1\\lambda\\).\n" +
        "- \\(T_{1/2}=\\tau\\ln2=0.693\\tau\\), so the mean life is longer.\n" +
        "- After one mean life \\(\\dfrac1e\\approx37\\%\\) is left.",
      formula: {
        label: "Half-life and mean life",
        latex: "T_{1/2}=\\tau\\ln2",
      },
      authoredExample: {
        prompt: "A substance has a half-life of 6.93 h. Find its mean life and the fraction left after that time.",
        steps: [
          "\\(\\tau=\\dfrac{6.93}{0.693}\\).",
        ],
        answer: "10 h, and \\(\\dfrac1e\\)",
      },
      selfCheckExample: {
        prompt: "What fraction is left after two mean lives?",
        steps: [
          "\\(e^{-2}\\).",
        ],
        answer: "\\(\\dfrac{1}{e^2}\\), about \\(13.5\\%\\)",
      },
      practiceSet: [
        { prompt: "Unit of the decay constant?", answer: "\\(s^{-1}\\)" },
        { prompt: "Half-lives 3:7: ratio of the mean lives?", answer: "\\(3:7\\)" },
        { prompt: "Half-lives 3:7: ratio of the decay constants?", answer: "\\(7:3\\)" },
        { prompt: "Fraction decayed in one mean life?", answer: "\\(1-\\dfrac1e\\)" },
      ],
      pyqExampleId: "b57bde6e-8192-4821-875f-0685966a31b9",
      traps: [
        {
          title: "Multiply by ln 2",
          body: "The half-life is shorter than the mean life. Dividing by \\(\\ln2\\) would make it longer.",
        },
        {
          title: "Undecayed",
          body: "\\(\\dfrac1e\\) is left after one mean life. \\(1-\\dfrac1e\\) has decayed, and both are printed.",
        },
        {
          title: "Sign of the exponent",
          body: "\\(e^{+\\lambda t}\\) would be growth. The number of atoms can only fall.",
        },
      ],
    },
  ],
};
