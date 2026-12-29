import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SU_ADSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Adsorption",
  title: "Adsorption",
  oneLineDefinition:
    "Substances held on a surface, and how the amount depends on pressure.",
  whyItMatters:
    "3 questions, all of them EASY.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccsu-terms",
      name: "Adsorbent, adsorbate and kinds of adsorption",
      intuition:
        "Particles at a surface have free forces on one side. They use them to hold other molecules.",
      definition:
        "- **Adsorption**: at the surface only. **Absorption**: all through the solid. **Sorption**: both together.\n" +
        "- **Adsorbent**: the solid that holds. **Adsorbate**: the substance held.\n" +
        "- Finer particles have more surface, so they adsorb more. **Colloidal palladium** takes up the most hydrogen.\n" +
        "- It is **exothermic**, and the entropy falls.\n" +
        "- **Physisorption**: weak, many layers, reversible, falls with \\(T\\). **Chemisorption**: chemical bond, one layer, specific, high heat.\n" +
        "- Gases that liquefy easily (\\(\\mathrm{NH_3}\\), \\(\\mathrm{SO_2}\\)) are adsorbed more than \\(\\mathrm{H_2}\\).",
      formula: {
        label: "Sign of the changes",
        latex: "\\Delta H<0,\\quad\\Delta S<0,\\quad\\Delta G<0",
      },
      authoredExample: {
        prompt: "Silica gel dries the air in a box. Name the adsorbent, the adsorbate and the process.",
        steps: [
          "The gel holds water vapour on its surface.",
        ],
        answer: "Silica gel, water vapour, adsorption",
      },
      selfCheckExample: {
        prompt: "Calcium chloride takes up water all through its body. Name the process.",
        steps: [
          "It is not only at the surface.",
        ],
        answer: "Absorption",
      },
      practiceSet: [
        { prompt: "More strongly adsorbed on charcoal: ammonia or hydrogen?", answer: "ammonia" },
        { prompt: "Layers in chemisorption?", answer: "1" },
        { prompt: "Sign of the enthalpy of adsorption?", answer: "negative" },
        { prompt: "Chalk dipped in ink: ink on the surface is held by?", answer: "adsorption" },
      ],
      pyqExampleId: "17b0425c-134b-4e97-9d1f-8d82b535437d",
      traps: [
        {
          title: "What the charcoal holds",
          body: "Sugar stays in the solution. The charcoal holds the **colouring matter**, so that is the adsorbate.",
        },
        {
          title: "Adsorption and absorption",
          body: "One letter differs. In 2023 two options with the wrong word or the wrong roles were printed side by side.",
        },
        {
          title: "Finely divided metals",
          body: "Fine nickel and platinum adsorb hydrogen well, but a colloidal metal has still more surface.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsu-freundlich",
      name: "Freundlich isotherm",
      intuition:
        "At low pressure the surface is empty and takes gas in step with the pressure. Later it is nearly full and hardly takes more.",
      definition:
        "- \\(\\dfrac xm=k\\,p^{1/n}\\), with \\(n>1\\). \\(x\\) = mass of gas, \\(m\\) = mass of solid.\n" +
        "- \\(\\log\\dfrac xm=\\log k+\\dfrac1n\\log p\\): a straight line, **slope \\(\\dfrac1n\\), intercept \\(\\log k\\)**.\n" +
        "- Low pressure: \\(\\dfrac xm\\propto p\\). High pressure: \\(\\dfrac xm\\) is constant.\n" +
        "- \\(\\dfrac1n\\) lies between 0 and 1.\n" +
        "- From a solution: use \\(C\\) in place of \\(p\\).",
      visualizationSlug: "cet-freundlich-plots",
      formula: {
        label: "Logarithmic form",
        latex: "\\log\\dfrac xm=\\log k+\\dfrac1n\\log p",
      },
      authoredExample: {
        prompt: "The line has slope 0.5 and intercept 0.3 (log 2 = 0.3). Find x/m at p = 9 atm.",
        steps: [
          "\\(k=2\\), \\(\\dfrac1n=0.5\\).",
          "\\(2\\times9^{0.5}\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "The slope of the line is 0.25. Find n.",
        steps: [
          "\\(\\dfrac1{0.25}\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac xm\\) at very high pressure depends on \\(p\\) to the power?", answer: "0" },
        { prompt: "Slope at 45°, with equal scales: value of n?", answer: "1" },
        { prompt: "k = 10: intercept?", answer: "1" },
        { prompt: "Is 1/n ever above 1?", answer: "no" },
      ],
      pyqExampleId: "e0ec2065-234e-4403-bcf9-66b27ea6e0b6",
      traps: [
        {
          title: "k or log k",
          body: "\\(\\dfrac1n,\\ k\\) was an option. On the log graph the intercept is \\(\\log k\\).",
        },
        {
          title: "log of the slope",
          body: "\\(\\log\\dfrac1n\\) looks fitting on a log graph, but \\(\\dfrac1n\\) is a multiplier in the straight line, so it is the slope itself.",
        },
        {
          title: "Axes",
          body: "This holds for \\(\\log\\dfrac xm\\) against \\(\\log p\\). The plot of \\(\\dfrac xm\\) against \\(p\\) is a curve.",
        },
      ],
    },
  ],
};
