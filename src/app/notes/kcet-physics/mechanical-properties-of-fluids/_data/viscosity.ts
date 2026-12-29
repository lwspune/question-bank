import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_FL_VISCOSITY_NOTE: SubtopicNote = {
  subtopicName: "Viscosity and Surface Tension",
  title: "Viscosity and Surface Tension",
  oneLineDefinition:
    "The steady speed of a falling ball or drop, and the rise of water in a thin tube.",
  whyItMatters:
    "3 questions, one from 2026 and one HARD from 2022. Set the forces equal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpfl-terminal",
      name: "Terminal velocity",
      intuition:
        "The faster a ball falls through oil, the harder the oil holds it back. Soon the drag is as large as the weight less the upthrust, and then the ball falls steadily.",
      definition:
        "- Drag (Stokes): \\(F=6\\pi\\eta rv\\).\n" +
        "- \\(v=\\dfrac{2r^2(\\rho-\\sigma)g}{9\\eta}\\), so \\(v\\propto r^2\\).\n" +
        "- From this: \\(\\eta=\\dfrac{2r^2(\\rho-\\sigma)g}{9v}\\).\n" +
        "- Charged drop held at rest by a field: \\(qE=\\dfrac43\\pi r^3\\rho g\\) (upthrust of air left out).\n" +
        "- Such a drop falling freely: \\(mg=6\\pi\\eta rv\\), so \\(qE=6\\pi\\eta rv\\).",
      visualizationSlug: "jee-terminal-velocity",
      formula: {
        label: "Terminal velocity",
        latex: "v=\\dfrac{2r^2(\\rho-\\sigma)g}{9\\eta}",
      },
      authoredExample: {
        prompt: "A ball of radius 3 mm falls steadily at 0.2 m/s in a liquid. The densities differ by \\(1000\\ kg\\,m^{-3}\\). Find \\(\\eta\\). (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(\\dfrac{2\\times9\\times10^{-6}\\times1000\\times10}{9\\times0.2}=\\dfrac{0.18}{1.8}\\).",
        ],
        answer: "0.1 Pa s",
      },
      selfCheckExample: {
        prompt: "8 equal drops, each falling at \\(v\\), join to one large drop. Find its terminal velocity.",
        steps: [
          "The radius doubles, and \\(v\\propto r^2\\).",
        ],
        answer: "4v",
      },
      practiceSet: [
        { prompt: "Radius tripled: terminal velocity?", answer: "9 times" },
        { prompt: "Acceleration at terminal velocity?", answer: "Zero" },
        { prompt: "Unit of η?", answer: "Pa s" },
        { prompt: "Viscosity of a liquid when it is heated?", answer: "Falls" },
      ],
      pyqExampleId: "7a65698f-05fb-403b-8985-a618b827cc50",
      traps: [
        {
          title: "Mean time first",
          body: "The mean of the three times is 2.70 s, and \\(\\dfrac{0.9}{2.7}=\\dfrac13\\) m/s. The numbers were chosen to divide well.",
        },
        {
          title: "Square the root",
          body: "\\(r^2=3\\times10^{-6}\\ m^2\\). If \\(10^{-3}\\) is squared wrongly, you land on the option \\(0.14\\times10^{-3}\\).",
        },
        {
          title: "Two steps for the oil drop",
          body: "First get \\(r\\) from the terminal velocity, about \\(4.3\\times10^{-6}\\) m, then \\(qE=6\\pi\\eta rv\\). The answer must be a whole number of electrons: \\(8\\times10^{-19}\\) C is 5 electrons.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpfl-capillary",
      name: "Capillary rise",
      intuition:
        "The surface of water pulls itself up along clean glass. It rises until the weight of the column balances this pull. Take the weight away, and nothing stops the water.",
      definition:
        "- Rise: \\(h=\\dfrac{2T\\cos\\theta}{r\\rho g}\\).\n" +
        "- \\(h\\propto\\dfrac1r\\): thinner tubes, higher rise.\n" +
        "- Lift going up with \\(a\\): put \\(g+a\\). Going down: \\(g-a\\). Free fall: effective \\(g=0\\).\n" +
        "- Tube too short: the water fills it and does not spill over.\n" +
        "- Mercury in glass goes down, because \\(\\theta>90^\\circ\\).",
      visualizationSlug: "surface-tension-meniscus",
      formula: {
        label: "Capillary rise",
        latex: "h=\\dfrac{2T\\cos\\theta}{r\\rho g}",
      },
      authoredExample: {
        prompt: "Water rises 6 cm in a tube. How high does it rise in a tube of one third of the radius, in a lift that goes up with \\(a=\\dfrac g2\\)?",
        steps: [
          "Factor 3 for the radius.",
          "Factor \\(\\dfrac{1}{1.5}\\) for the lift: \\(6\\times3\\times\\dfrac23\\).",
        ],
        answer: "12 cm",
      },
      selfCheckExample: {
        prompt: "Water rises 4 cm on the Earth. How high does it rise where \\(g\\) is one fifth?",
        steps: [
          "\\(h\\propto\\dfrac1g\\).",
        ],
        answer: "20 cm",
      },
      practiceSet: [
        { prompt: "Radius doubled: rise?", answer: "Half" },
        { prompt: "Angle of contact 90°: rise?", answer: "Zero" },
        { prompt: "Soap added to water: rise?", answer: "Less" },
        { prompt: "Tube 5 cm long, rise should be 8 cm. Column?", answer: "5 cm" },
      ],
      pyqExampleId: "cd1be3ba-49c2-4f4b-9bb3-01e33e20c496",
      traps: [
        {
          title: "Not zero, but full",
          body: "Free fall makes the weight zero, not the surface tension. So the water goes up the whole tube, and the answer is its length, 30 cm.",
        },
        {
          title: "Not the added length",
          body: "20 cm is only the part that was empty before. The question asks for the length of the column.",
        },
      ],
    },
  ],
};
