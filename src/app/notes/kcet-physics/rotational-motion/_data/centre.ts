import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_RO_CENTRE_NOTE: SubtopicNote = {
  subtopicName: "Centre of Mass and Angular Velocity",
  title: "Centre of Mass and Angular Velocity",
  oneLineDefinition:
    "Where the mass of a system can be placed, and the size and direction of angular quantities.",
  whyItMatters:
    "4 questions, 2 of them from 2022. Choose the origin wisely, and change rpm to rad/s.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpro-com",
      name: "Centre of mass",
      intuition:
        "Balance a stick with a heavy end on your finger. The finger must go nearer to the heavy end. The centre of mass is this average position, where a larger mass counts for more.",
      definition:
        "- \\(x=\\dfrac{\\sum m_ix_i}{\\sum m_i}\\), and the same for \\(y\\).\n" +
        "- Put the origin at one of the masses: that mass gives zero.\n" +
        "- Triangle of side \\(a\\) with a corner at the origin: \\((0,0)\\), \\((a,0)\\), \\(\\left(\\dfrac a2,\\dfrac{\\sqrt3a}2\\right)\\).\n" +
        "- Two masses: distances from the centre are as \\(\\dfrac1{m}\\).\n" +
        "- Centre of gravity \\(=\\) centre of mass when \\(g\\) is the same over the whole body.",
      formula: {
        label: "Centre of mass",
        latex: "x_{cm}=\\dfrac{m_1x_1+m_2x_2+m_3x_3}{m_1+m_2+m_3}",
      },
      authoredExample: {
        prompt: "Masses of 2 kg, 3 kg and 5 kg are at \\((0,0)\\), \\((4,0)\\) and \\((0,2)\\) in metres. Find the centre of mass.",
        steps: [
          "\\(x=\\dfrac{3\\times4}{10}\\).",
          "\\(y=\\dfrac{5\\times2}{10}\\).",
        ],
        answer: "(1.2 m, 1 m)",
      },
      selfCheckExample: {
        prompt: "Two bodies of 1 kg and 4 kg are 10 cm apart. How far is the centre of mass from the 4 kg body?",
        steps: [
          "\\(\\dfrac{1\\times10}{5}\\).",
        ],
        answer: "2 cm",
      },
      practiceSet: [
        { prompt: "Equal masses 6 m apart: distance of the centre from each?", answer: "3 m" },
        { prompt: "Can the centre of mass lie outside the body?", answer: "Yes" },
        { prompt: "Centre of mass of a ring?", answer: "Its centre" },
        { prompt: "No outside force, system at rest: does the centre move?", answer: "No" },
      ],
      pyqExampleId: "1b00062f-0fb3-4a47-8efc-6e5ddccd8fab",
      traps: [
        {
          title: "Two sums, one total",
          body: "Both \\(x\\) and \\(y\\) are divided by the total mass, 6 kg. \\(\\dfrac{3\\sqrt3}{12}\\) is the same as \\(\\dfrac{\\sqrt3}4\\), so do not look for another form.",
        },
        {
          title: "Which corner is the origin",
          body: "A has 1 kg and sits at the origin, so it adds nothing on top. But it still counts in the total mass.",
        },
        {
          title: "Always or never",
          body: "The centre of mass and the centre of gravity agree when the body is small compared with the Earth. The words \"always\" and \"never\" made the other options wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpro-omega",
      name: "Angular velocity and angular acceleration",
      intuition:
        "All points of a wheel turn through the same angle in the same time. So one angular speed describes the whole wheel, although the rim moves faster than the middle.",
      definition:
        "- \\(\\omega=2\\pi\\times\\) (turns per second). 60 rpm \\(=2\\pi\\) rad/s.\n" +
        "- \\(\\alpha=\\dfrac{\\omega-\\omega_0}{t}\\).\n" +
        "- \\(\\omega=\\omega_0+\\alpha t\\), \\(\\theta=\\omega_0t+\\dfrac12\\alpha t^2\\), \\(\\omega^2=\\omega_0^2+2\\alpha\\theta\\).\n" +
        "- Direction: along the axis. Curl the fingers of the right hand with the turning, and the thumb shows \\(\\vec\\omega\\).\n" +
        "- \\(v=\\omega r\\).",
      visualizationSlug: "ssc-rigid-rotation",
      formula: {
        label: "Angular acceleration",
        latex: "\\alpha=\\dfrac{2\\pi(n_2-n_1)}{t}",
      },
      authoredExample: {
        prompt: "A wheel speeds up from 300 rpm to 900 rpm in 5 s. Find \\(\\alpha\\) and the number of turns.",
        steps: [
          "600 rpm \\(=10\\) turns per second, so \\(\\alpha=\\dfrac{20\\pi}5\\).",
          "Average 600 rpm for 5 s: 50 turns.",
        ],
        answer: "\\(4\\pi\\ rad\\,s^{-2}\\) and 50 turns",
      },
      selfCheckExample: {
        prompt: "Seen from above, a merry-go-round turns anticlockwise. Where does \\(\\vec\\omega\\) point?",
        steps: [
          "Fingers anticlockwise, thumb towards you.",
        ],
        answer: "Vertically up",
      },
      practiceSet: [
        { prompt: "120 rpm in rad/s?", answer: "\\(4\\pi\\)" },
        { prompt: "Do rim and middle have the same ω?", answer: "Yes" },
        { prompt: "ω = 10 rad/s, r = 0.3 m: speed?", answer: "3 m/s" },
        { prompt: "From rest, α = 2 rad/s², 3 s: angle?", answer: "9 rad" },
      ],
      pyqExampleId: "d5154f60-3a37-4210-a04e-dde1ad5cd679",
      traps: [
        {
          title: "Minutes to seconds",
          body: "1920 rpm is 32 turns per second. Then multiply by \\(2\\pi\\). Two steps, and both are needed.",
        },
        {
          title: "Take the difference",
          body: "Use \\(3120-1200\\), not 3120 alone. With 3120 rpm you would get \\(6.5\\pi\\).",
        },
        {
          title: "Along the axle",
          body: "\\(\\vec\\omega\\) never lies in the plane of the blades. So \\(\\pm\\hat j\\) is out, and only the thumb rule decides between \\(+\\hat k\\) and \\(-\\hat k\\).",
        },
      ],
    },
  ],
};
