import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_NU_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Radioactive Decay and Nuclear Reactions",
  title: "Radioactive Decay and Nuclear Reactions",
  oneLineDefinition:
    "What each decay changes, balancing reactions, fission and fusion.",
  whyItMatters:
    "13 questions: 4 from KEAM Pharmacy and 9 from KEAM Engineering (8 of them EASY). Upper and lower numbers must balance on both sides.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepnu-decay",
      name: "Alpha, beta and gamma decay",
      intuition:
        "Mass number and charge are conserved in every nuclear change. So you can find an unknown particle by subtraction.",
      definition:
        "- \\(\\alpha\\): \\(A-4\\), \\(Z-2\\).\n" +
        "- \\(\\beta^-\\): \\(A\\) same, \\(Z+1\\), with an antineutrino. A neutron becomes a proton.\n" +
        "- \\(\\beta^+\\): \\(A\\) same, \\(Z-1\\), with a neutrino.\n" +
        "- \\(\\gamma\\): a photon. \\(A\\) and \\(Z\\) do not change.\n" +
        "- Proton \\(^1_1H\\), neutron \\(^1_0n\\).\n" +
        "- After an \\(\\alpha\\)-decay the element is two places lower in the periodic table.",
      visualizationSlug: "ssc-decay-modes",
      formula: {
        label: "After x alpha and y beta-minus decays",
        latex: "A'=A-4x,\\qquad Z'=Z-2x+y",
      },
      authoredExample: {
        prompt: "\\(^{232}_{90}Th\\) emits 3 alpha and 1 beta-minus particles. Find the new nucleus numbers.",
        steps: [
          "\\(A'=232-12\\).",
          "\\(Z'=90-6+1\\).",
        ],
        answer: "\\(A=220\\), \\(Z=85\\)",
      },
      selfCheckExample: {
        prompt: "What is emitted in \\(^{23}_{12}Mg\\to{}^{23}_{11}Na+?+\\nu\\)?",
        steps: [
          "The mass number is unchanged and the charge falls by 1.",
        ],
        answer: "A positron (\\(\\beta^+\\))",
      },
      practiceSet: [
        { prompt: "Particle with \\(\\beta^-\\)?", answer: "antineutrino" },
        { prompt: "One alpha and two \\(\\beta^-\\): change of Z?", answer: "0" },
        { prompt: "Gamma decay: change of A?", answer: "0" },
        { prompt: "\\(^{14}_6C\\to{}^{14}_7N+?\\)", answer: "\\(\\beta^-\\) (and an antineutrino)" },
      ],
      pyqExampleId: "aa932c9e-aab6-4959-a926-d9e157d00be0",
      traps: [
        {
          title: "Neutrino or antineutrino",
          body: "An electron comes with an antineutrino, a positron with a neutrino. The neutrino in the equation tells you the sign of the beta particle.",
        },
        {
          title: "Beta raises Z",
          body: "In \\(\\beta^-\\) decay the atomic number goes up. Subtracting it gives the wrong daughter.",
        },
        {
          title: "Mass number falls by one",
          body: "If \\(A\\) falls by 1 and \\(Z\\) by 1, a proton has left, not a positron.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepnu-fission",
      name: "Fission and fusion",
      intuition:
        "Middle nuclei are bound best. Heavy nuclei gain by splitting and light ones by joining, and both give out energy.",
      definition:
        "- Fission: a heavy nucleus such as \\(^{235}U\\) or \\(^{239}Pu\\) splits after taking in a slow neutron. About 200 MeV each.\n" +
        "- Fusion: light nuclei join, as hydrogen does in the sun. It needs a very high temperature.\n" +
        "- In both, the products have less mass: \\(\\Delta E=\\Delta m\\,c^2\\).\n" +
        "- Nuclei in \\(m\\) grams: \\(\\dfrac mA\\times6.02\\times10^{23}\\).",
      formula: {
        label: "Energy from fission",
        latex: "E=\\dfrac mA\\times N_A\\times200\\text{ MeV}",
      },
      authoredExample: {
        prompt: "Find the energy from the fission of 1 g of \\(^{235}U\\) in MeV.",
        steps: [
          "\\(\\dfrac{6.02\\times10^{23}}{235}=2.56\\times10^{21}\\) nuclei.",
          "Multiply by 200.",
        ],
        answer: "About \\(5.1\\times10^{23}\\) MeV",
      },
      selfCheckExample: {
        prompt: "How many fissions a second give a power of 3.2 W? (200 MeV each)",
        steps: [
          "\\(200\\text{ MeV}=3.2\\times10^{-11}\\) J.",
        ],
        answer: "\\(10^{11}\\)",
      },
      practiceSet: [
        { prompt: "Process in the sun?", answer: "fusion" },
        { prompt: "Neutron used to split plutonium 239?", answer: "slow neutron" },
        { prompt: "Mass of the products in fusion?", answer: "less than the total of the parts" },
        { prompt: "Moles in 4.7 g of uranium 235?", answer: "0.02" },
      ],
      pyqExampleId: "d25238e1-a238-41ea-b56a-e76b51c347dd",
      traps: [
        {
          title: "Mass is not conserved",
          body: "The product of fusion is lighter than the sum. An equality sign would mean no energy.",
        },
        {
          title: "Number of moles",
          body: "Divide the mass by 235 first. Then multiply by Avogadro's number and by 200, in that order, and count the powers of ten.",
        },
        {
          title: "Slow, not fast",
          body: "A slow neutron stays near the nucleus longer and is captured more easily.",
        },
      ],
    },
  ],
};
