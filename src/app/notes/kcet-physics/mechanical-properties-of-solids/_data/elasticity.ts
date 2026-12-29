import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_SO_ELASTICITY_NOTE: SubtopicNote = {
  subtopicName: "Young's Modulus and Elastic Energy",
  title: "Young's Modulus and Elastic Energy",
  oneLineDefinition:
    "Stress, strain and Young's modulus, the stretch of a wire, and the energy stored in it.",
  whyItMatters:
    "5 questions, one a year. Write the formula for the stretch first, then cross out what is equal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpso-young",
      name: "Young's modulus and the stretch of a wire",
      intuition:
        "A long wire has more length to stretch, so it gives more. A thick wire shares the load over a larger area, so it gives less. Young's modulus says how stiff the material itself is.",
      definition:
        "- Stress \\(=\\dfrac FA\\) in \\(N\\,m^{-2}\\). Strain \\(=\\dfrac{\\Delta l}l\\), without a unit.\n" +
        "- \\(Y=\\dfrac{\\text{stress}}{\\text{strain}}\\), a property of the material only.\n" +
        "- \\(\\Delta l=\\dfrac{Fl}{AY}\\).\n" +
        "- Same material and load: \\(\\Delta l\\propto\\dfrac{l}{d^2}\\).\n" +
        "- Same volume of wire: \\(\\Delta l\\propto l^2\\).",
      visualizationSlug: "jee-stress-strain",
      formula: {
        label: "Stretch of a wire",
        latex: "\\Delta l=\\dfrac{Fl}{AY}",
      },
      authoredExample: {
        prompt: "Wire P is 5 times as long as wire Q and has twice its diameter. Both are of the same steel and carry the same load. Find \\(\\Delta l_P:\\Delta l_Q\\).",
        steps: [
          "\\(\\dfrac{5}{2^2}\\).",
        ],
        answer: "5 : 4",
      },
      selfCheckExample: {
        prompt: "A wire of area \\(2\\times10^{-6}\\ m^2\\) carries 300 N. \\(Y=10^{11}\\ N\\,m^{-2}\\). Find the strain.",
        steps: [
          "Stress \\(=1.5\\times10^8\\ N\\,m^{-2}\\).",
        ],
        answer: "\\(1.5\\times10^{-3}\\)",
      },
      practiceSet: [
        { prompt: "Wire cut in half: its Y?", answer: "The same" },
        { prompt: "Load doubled: stretch?", answer: "Doubled" },
        { prompt: "Diameter 3 times, all else equal: stretch?", answer: "1/9" },
        { prompt: "Strain 0.5% as a number?", answer: "0.005" },
      ],
      pyqExampleId: "a93b14f7-5544-4ba2-8430-b46dad1f18b6",
      traps: [
        {
          title: "Square the diameter",
          body: "Twice the diameter means 4 times the area. If you forget the square, you get \\(2:1\\) in place of \\(4:1\\), and it was printed.",
        },
        {
          title: "Which wire is on top",
          body: "A has the smaller diameter, so it stretches more for each metre. \\(\\dfrac{1/1}{3/4}=\\dfrac43\\). The inverse, \\(3:4\\), was the first option.",
        },
        {
          title: "Per cent to a number",
          body: "0.2% is 0.002. The options differ only in the power of ten, so one lost factor of 100 gives a printed wrong answer.",
        },
        {
          title: "Thick wires carry more, not better",
          body: "A thicker wire has the same breaking stress. It carries a larger load only because its area is larger.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpso-weight",
      name: "Wire stretched by its own weight",
      intuition:
        "The top of a hanging wire carries the whole weight and the bottom carries nothing. On average the wire carries half of its weight, and that gives the factor \\(\\dfrac12\\).",
      definition:
        "- Tension at a distance \\(y\\) from the lower end: \\(\\rho gAy\\).\n" +
        "- Stretch: \\(\\Delta L=\\dfrac{\\rho gL^2}{2Y}\\).\n" +
        "- It is the same as for half of the weight at the end.\n" +
        "- It does not depend on the area.\n" +
        "- Greatest stress: \\(\\rho gL\\), at the top.",
      formula: {
        label: "Own weight",
        latex: "\\Delta L=\\dfrac{\\rho gL^2}{2Y}",
      },
      authoredExample: {
        prompt: "A rope 10 m long with \\(\\rho=1200\\ kg\\,m^{-3}\\) and \\(Y=6\\times10^6\\ N\\,m^{-2}\\) hangs from a hook. Find its stretch. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(\\dfrac{1200\\times10\\times100}{2\\times6\\times10^6}=\\dfrac{1.2\\times10^6}{1.2\\times10^7}\\).",
        ],
        answer: "0.1 m",
      },
      selfCheckExample: {
        prompt: "The length of a hanging wire is tripled. What happens to the stretch under its own weight?",
        steps: [
          "\\(\\Delta L\\propto L^2\\).",
        ],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Where is the stress greatest?", answer: "At the top" },
        { prompt: "Stress at the lower end?", answer: "Zero" },
        { prompt: "Thicker wire, same material: stretch?", answer: "The same" },
        { prompt: "Breaking length when ρg = 8 × 10⁴ and the breaking stress is 4 × 10⁸?", answer: "5000 m" },
      ],
      pyqExampleId: "82363784-62e6-4e94-846b-636b587900ae",
      traps: [
        {
          title: "Length counts twice",
          body: "A longer wire is heavier, and it also has more length to stretch. That is why \\(L\\) appears as a square and not as a first power.",
        },
        {
          title: "The missing half",
          body: "\\(\\dfrac{\\rho gL^2}Y\\) would be right if the whole weight hung at the end. It was printed as an option.",
        },
        {
          title: "Check the units",
          body: "\\(\\dfrac{\\rho gL}Y\\) is a pressure over a pressure and has no unit. A length is needed, so \\(L\\) must be squared.",
        },
        {
          title: "Thick is only a word",
          body: "The wire is called thick, but the area cancels. Do not look for it in the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpso-energy",
      name: "Poisson's ratio and elastic energy",
      intuition:
        "Pull a rubber band and it gets thinner. Poisson's ratio compares how much thinner with how much longer. The work of pulling is stored in the band like in a spring.",
      definition:
        "- Poisson's ratio \\(\\sigma=\\dfrac{\\text{lateral strain}}{\\text{longitudinal strain}}\\).\n" +
        "- Energy per volume \\(u=\\dfrac12\\times\\text{stress}\\times\\text{strain}=\\dfrac12Y\\varepsilon^2=\\dfrac{(\\text{stress})^2}{2Y}\\).\n" +
        "- Here \\(\\varepsilon\\) is the longitudinal strain.\n" +
        "- Total energy \\(=\\dfrac12F\\,\\Delta l\\).\n" +
        "- For most metals \\(\\sigma\\) is about 0.3.",
      formula: {
        label: "Energy per volume",
        latex: "u=\\dfrac12Y\\varepsilon^2",
      },
      authoredExample: {
        prompt: "A wire of \\(\\sigma=0.3\\) and \\(Y=10^{11}\\ N\\,m^{-2}\\) becomes thinner by a strain of \\(6\\times10^{-4}\\). Find the energy per volume.",
        steps: [
          "\\(\\varepsilon=\\dfrac{6\\times10^{-4}}{0.3}=2\\times10^{-3}\\).",
          "\\(\\dfrac12\\times10^{11}\\times4\\times10^{-6}\\).",
        ],
        answer: "\\(2\\times10^5\\ J\\,m^{-3}\\)",
      },
      selfCheckExample: {
        prompt: "A load of 50 N stretches a wire by 2 mm. Find the energy stored.",
        steps: [
          "\\(\\dfrac12\\times50\\times0.002\\).",
        ],
        answer: "0.05 J",
      },
      practiceSet: [
        { prompt: "Strain tripled: energy per volume?", answer: "9 times" },
        { prompt: "Unit of Poisson's ratio?", answer: "None" },
        { prompt: "σ = 0.25, longitudinal strain 0.004: lateral strain?", answer: "0.001" },
        { prompt: "Same stress, larger Y: more or less energy?", answer: "Less" },
      ],
      pyqExampleId: "c0bc79a1-4e23-4c95-bd64-1f2a3906707b",
      traps: [
        {
          title: "Joules per cubic metre",
          body: "Energy density is energy per volume. Do not multiply by a length or an area, for none is given.",
        },
        {
          title: "Lateral strain first",
          body: "With \\(10^{-3}\\) in the energy formula you get \\(1\\times10^5\\), and that was printed. Divide by 0.25 first.",
        },
        {
          title: "Divide, do not multiply",
          body: "The wire gets longer by more than it gets thinner. So the longitudinal strain must be larger than the lateral one.",
        },
        {
          title: "Square the strain",
          body: "\\((4\\times10^{-3})^2=16\\times10^{-6}\\). Squaring only the power of ten gives \\(4\\times10^5\\), which was printed.",
        },
      ],
    },
  ],
};
