import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_ES_COULOMB_NOTE: SubtopicNote = {
  subtopicName: "Coulomb's Law",
  title: "Coulomb's Law",
  oneLineDefinition:
    "Force between two charges, sharing of charge, and the effect of a medium.",
  whyItMatters:
    "10 questions: 3 from KEAM Pharmacy and 7 from KEAM Engineering (6 of them EASY). At a fixed distance the force follows the product of the charges.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepes-force",
      name: "Force between two charges",
      intuition:
        "The force depends on both charges together, so it is their product that matters. Distance enters as an inverse square.",
      definition:
        "- \\(F=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}\\), with \\(\\dfrac{1}{4\\pi\\varepsilon_0}=9\\times10^9\\) SI.\n" +
        "- Like charges repel and unlike charges attract.\n" +
        "- Equal conductors in contact share the total charge equally.\n" +
        "- For a fixed sum, the product and the force are greatest when the parts are equal.\n" +
        "- Electron \\(-e\\), proton \\(+e\\), alpha particle \\(+2e\\).",
      formula: {
        label: "Coulomb's law",
        latex: "F=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}",
      },
      authoredExample: {
        prompt: "Equal small spheres with \\(+6\\ \\mu C\\) and \\(-2\\ \\mu C\\) attract with 12 N. They touch and return to the same distance. Find the new force.",
        steps: [
          "Each has \\(\\dfrac{6-2}{2}=2\\ \\mu C\\).",
          "\\(\\dfrac{F}{12}=\\dfrac{2\\times2}{6\\times2}\\).",
        ],
        answer: "4 N, repulsive",
      },
      selfCheckExample: {
        prompt: "A charge of \\(10\\ \\mu C\\) is divided into two parts for the greatest force at a fixed distance. Find the parts.",
        steps: [
          "The parts must be equal.",
        ],
        answer: "\\(5\\ \\mu C\\) each",
      },
      practiceSet: [
        { prompt: "Distance doubled: force?", answer: "\\(\\dfrac14\\)" },
        { prompt: "Both charges doubled: force?", answer: "4 times" },
        { prompt: "Distance and both charges doubled: force?", answer: "unchanged" },
        { prompt: "Electron and alpha particle: attract or repel?", answer: "attract" },
      ],
      pyqExampleId: "a99186b1-6e4c-4a7f-be15-6839bef04594",
      traps: [
        {
          title: "Given to or left on",
          body: "To reverse a force you must first cancel the old charge and then add the new one. The final charge itself is also an option.",
        },
        {
          title: "Keep the signs when sharing",
          body: "Unlike charges cancel partly on contact. Add them with their signs, then halve.",
        },
        {
          title: "Sum is not product",
          body: "Pairs with the same total can have very different products. Multiply before you choose.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-medium",
      name: "Force in a medium",
      intuition:
        "The molecules of an insulator turn a little and weaken the field. The force falls by a fixed factor, the dielectric constant.",
      definition:
        "- \\(F'=\\dfrac FK\\) at the same distance.\n" +
        "- \\(K=\\dfrac{\\varepsilon}{\\varepsilon_0}\\) is at least 1. For vacuum it is 1, for water about 80.\n" +
        "- To keep the old force, reduce the distance to \\(\\dfrac{r}{\\sqrt K}\\).",
      formula: {
        label: "In a dielectric",
        latex: "F'=\\dfrac{F}{K}",
      },
      authoredExample: {
        prompt: "Two charges in air repel with \\(F\\) at a distance \\(r\\). At what distance is the force \\(F\\) in a medium with \\(K=9\\)?",
        steps: [
          "\\(\\dfrac{1}{r^2}=\\dfrac{1}{9r'^2}\\).",
        ],
        answer: "\\(\\dfrac r3\\)",
      },
      selfCheckExample: {
        prompt: "A force of 24 N in air becomes 6 N in oil at the same distance. Find \\(K\\).",
        steps: [
          "\\(\\dfrac{24}{6}\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "K = 5, F = 10 N in air: force in the medium?", answer: "2 N" },
        { prompt: "Dielectric constant of vacuum?", answer: "1" },
        { prompt: "Can K be less than 1?", answer: "no" },
        { prompt: "Unit of K?", answer: "none" },
      ],
      pyqExampleId: "df07cc36-8b8c-48bb-a8c0-81d5f9423e0d",
      traps: [
        {
          title: "Divide by K",
          body: "The force falls in a medium. \\(Fk\\) would make it larger.",
        },
        {
          title: "K or its square",
          body: "The distance is unchanged, so \\(K\\) appears once. \\(\\dfrac{F}{k^2}\\) is a printed option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-quantum",
      name: "Charge comes in units of e",
      intuition:
        "Rubbing moves electrons from one body to the other. The body that loses electrons becomes positive by the same amount as the other becomes negative.",
      definition:
        "- \\(q=ne\\), with \\(n\\) a whole number and \\(e=1.6\\times10^{-19}\\) C.\n" +
        "- Electrons lost: positive charge. Electrons gained: negative charge.\n" +
        "- Glass rubbed with silk: glass positive, silk negative. Plastic rubbed with fur: plastic negative.\n" +
        "- Total charge is conserved. A body that already has the charge \\(-me\\) and gains \\(n\\) electrons has \\(-(m+n)e\\).",
      formula: {
        label: "Quantisation",
        latex: "q=\\pm ne",
      },
      authoredExample: {
        prompt: "A body has the charge \\(-8\\times10^{-19}\\) C. How many extra electrons has it?",
        steps: [
          "\\(n=\\dfrac{8\\times10^{-19}}{1.6\\times10^{-19}}=5\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "Can a body have the charge \\(2.4\\times10^{-19}\\) C?",
        steps: [
          "This is 1.5 times \\(e\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Charge after losing 100 electrons?", answer: "\\(+1.6\\times10^{-17}\\) C" },
        { prompt: "Sign of silk after rubbing glass?", answer: "negative" },
        { prompt: "Electrons in 1 C, nearly?", answer: "\\(6.25\\times10^{18}\\)" },
        { prompt: "Do protons move in rubbing?", answer: "no" },
      ],
      pyqExampleId: "37ed102e-a68d-4db1-9035-b455066d66f4",
      traps: [
        {
          title: "Sign first",
          body: "Losing electrons gives a plus sign. Decide the sign before you multiply.",
        },
        {
          title: "Charge already present",
          body: "Add the old charge to the new one. Starting from zero gives a wrong option.",
        },
      ],
    },
  ],
};
