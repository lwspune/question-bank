import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_FL_VISCOSITY_NOTE: SubtopicNote = {
  subtopicName: "Viscosity and Terminal Velocity",
  title: "Viscosity and Terminal Velocity",
  oneLineDefinition:
    "Friction inside a liquid, the limit of smooth flow, and a ball that stops accelerating.",
  whyItMatters:
    "7 questions: 2 from KEAM Pharmacy and 5 from KEAM Engineering (3 from 2024). The square of the radius is the key fact.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepfl-terminal",
      name: "Terminal velocity",
      intuition:
        "The drag grows with speed. When drag and upthrust together equal the weight, the ball stops accelerating and falls steadily.",
      definition:
        "- Stokes' law: \\(F=6\\pi\\eta rv\\).\n" +
        "- \\(v_t=\\dfrac{2r^2(\\rho-\\sigma)g}{9\\eta}\\), so \\(v_t\\propto r^2\\) and \\(v_t\\propto\\dfrac1\\eta\\).\n" +
        "- Drops that merge: the volumes add, so the cube of the new radius is the sum of the cubes.\n" +
        "- If \\(\\sigma>\\rho\\), the body rises, like an air bubble.",
      visualizationSlug: "jee-terminal-velocity",
      formula: {
        label: "Terminal velocity",
        latex: "v_t=\\dfrac{2r^2(\\rho-\\sigma)g}{9\\eta}",
      },
      authoredExample: {
        prompt: "Eight equal drops, each falling at 5 cm/s, join into one drop. Find its terminal velocity.",
        steps: [
          "\\(R^3=8r^3\\), so \\(R=2r\\).",
          "\\(v\\propto R^2\\).",
        ],
        answer: "20 cm/s",
      },
      selfCheckExample: {
        prompt: "Two steel balls have diameters in the ratio \\(3:1\\). Find the ratio of their terminal velocities in one oil.",
        steps: [
          "\\(v_t\\propto r^2\\).",
        ],
        answer: "\\(9:1\\)",
      },
      practiceSet: [
        { prompt: "Net force at terminal velocity?", answer: "zero" },
        { prompt: "Radius made 5 times: terminal velocity?", answer: "25 times" },
        { prompt: "More viscous oil: terminal velocity?", answer: "smaller" },
        { prompt: "Drag at twice the speed?", answer: "twice" },
      ],
      pyqExampleId: "ced8711d-03f7-4b74-8988-d3ecafe0ecf3",
      traps: [
        {
          title: "Two steps for merging drops",
          body: "First find the new radius from the volumes, then square the ratio. Stopping after the first step gives a wrong power, and that option is printed.",
        },
        {
          title: "Radius or its square",
          body: "\\(r\\), \\(\\sqrt r\\) and \\(\\dfrac{1}{r^2}\\) are all offered. The drag has \\(r\\), but the weight has \\(r^3\\), and this leaves \\(r^2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepfl-critical",
      name: "Critical velocity and viscosity of blood",
      intuition:
        "Slow flow is smooth, and fast flow breaks into eddies. The change happens near one speed for each pipe and liquid.",
      definition:
        "- Up to a limiting speed the flow is streamlined. Above it the flow is turbulent.\n" +
        "- Reynolds number \\(=\\dfrac{\\rho vd}{\\eta}\\): below about 1000 smooth, above about 2000 turbulent.\n" +
        "- Viscosity of a liquid falls when it is heated. Viscosity of a gas rises.\n" +
        "- Viscosity of blood compared with that of water stays the same from \\(0^\\circ C\\) to \\(37^\\circ C\\).\n" +
        "- Surface tension of a liquid also falls when it is heated.",
      formula: {
        label: "Reynolds number",
        latex: "R_e=\\dfrac{\\rho vd}{\\eta}",
      },
      authoredExample: {
        prompt: "Water (\\(\\eta=10^{-3}\\) Pa s) flows at 0.1 m/s in a tube of diameter 5 mm. Is the flow smooth?",
        steps: [
          "\\(R_e=\\dfrac{1000\\times0.1\\times0.005}{0.001}=500\\).",
        ],
        answer: "Yes, it is below 1000.",
      },
      selfCheckExample: {
        prompt: "What happens to the Reynolds number if the speed is doubled in a tube of half the diameter?",
        steps: [
          "\\(2\\times\\dfrac12=1\\).",
        ],
        answer: "It stays the same.",
      },
      practiceSet: [
        { prompt: "Unit of the Reynolds number?", answer: "none" },
        { prompt: "Hot oil or cold oil: which flows more easily?", answer: "hot oil" },
        { prompt: "Unit of viscosity?", answer: "Pa s" },
        { prompt: "Name for flow with eddies?", answer: "turbulent" },
      ],
      pyqExampleId: "a1ec570e-3fe2-4754-9c92-f8874f7e4b74",
      traps: [
        {
          title: "Terminal or limiting speed of flow",
          body: "Terminal velocity belongs to a body falling in a fluid. The limit of smooth flow belongs to the fluid in the tube.",
        },
        {
          title: "A fact to remember",
          body: "For blood the range ends at normal body temperature, \\(37^\\circ C\\). The option with \\(47^\\circ C\\) is close to it.",
        },
      ],
    },
  ],
};
