import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_WE_WORK_NOTE: SubtopicNote = {
  subtopicName: "Work and the Work-Energy Theorem",
  title: "Work and the Work-Energy Theorem",
  oneLineDefinition:
    "Work done by forces and springs, energy conservation, power and force from potential energy.",
  whyItMatters:
    "8 questions, 4 of them EASY. Name every force and ask which of them does work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpwe-forces",
      name: "Work by friction and other forces, and power",
      intuition:
        "Work is force times displacement along the force. Friction can oppose the motion (negative work) or carry a body along (positive work).",
      definition:
        "- \\(W=Fd\\cos\\theta\\).\n" +
        "- On an incline: \\(N=mg\\cos\\theta\\), friction \\(=\\mu N\\).\n" +
        "- Friction on the upper block of a pair can push it forward.\n" +
        "- Check if blocks slip: needed force at most \\(\\mu N\\).\n" +
        "- Average power \\(=\\dfrac{\\text{energy delivered}}{\\text{time}}\\).",
      visualizationSlug: "wep-work-at-angle",
      formula: {
        label: "Work done",
        latex: "W=\\vec F\\cdot\\vec d=Fd\\cos\\theta",
      },
      authoredExample: {
        prompt: "A 4 kg block slides 3 m on a level floor with \\(\\mu=0.25\\), \\(g=10\\). Work by friction?",
        steps: [
          "\\(f=0.25\\times40=10\\) N, opposite to motion.",
        ],
        answer: "\\(-30\\) J",
      },
      selfCheckExample: {
        prompt: "A gun fires 120 bullets a minute, each 20 g at 400 m/s. Power?",
        steps: [
          "2 bullets per second, each \\(1600\\) J.",
        ],
        answer: "\\(3.2\\) kW",
      },
      practiceSet: [
        { prompt: "Work by a normal force on a block sliding on a floor?", answer: "\\(0\\)" },
        { prompt: "\\(F=10\\) N, \\(d=2\\) m, \\(\\theta=180^\\circ\\). Work?", answer: "\\(-20\\) J" },
        { prompt: "1000 J in 4 s. Power?", answer: "\\(250\\) W" },
        { prompt: "Friction on a 2 kg block with \\(\\mu=0.5\\) on level ground (\\(g=10\\))?", answer: "\\(10\\) N" },
      ],
      pyqExampleId: "d1a1f91c-42b9-423a-b30a-d4e2b295e7fd",
      traps: [
        {
          title: "Sine for cosine on an incline",
          body: "The normal force on an incline is \\(mg\\cos\\theta\\). Check which angle is given.",
        },
        {
          title: "Sign of friction work",
          body: "Opposite to the displacement means negative. An option with the right size and wrong sign is a trap.",
        },
        {
          title: "Friction taken at its largest",
          body: "If blocks move together, friction is only what is needed, not \\(\\mu N\\).",
        },
        {
          title: "Per minute left as per second",
          body: "Divide the number of bullets by 60 first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwe-stored",
      name: "Springs and hanging chains",
      intuition:
        "Work done slowly against a spring or gravity is stored as potential energy. So find the energy before and after and subtract.",
      definition:
        "- Spring energy: \\(\\dfrac12kx^2\\), \\(x\\) from natural length.\n" +
        "- Work from \\(x_1\\) to \\(x_2\\): \\(\\dfrac12k(x_2^2-x_1^2)\\).\n" +
        "- For a chain, use the mass of the hanging part at its centre of mass.\n" +
        "- Hanging fraction \\(\\dfrac1n\\): its centre is \\(\\dfrac{L}{2n}\\) below the table.",
      visualizationSlug: "cet-cut-spring",
      formula: {
        label: "Work to pull up the hanging part",
        latex: "W=\\dfrac{M}{n\\,}\\,g\\,\\dfrac{L}{2n}",
      },
      authoredExample: {
        prompt: "A spring with \\(k=200\\) N/m is stretched from \\(0.1\\) m to \\(0.3\\) m. Work done?",
        steps: [
          "\\(\\dfrac12\\cdot200\\cdot(0.09-0.01)\\).",
        ],
        answer: "\\(8\\) J",
      },
      selfCheckExample: {
        prompt: "A quarter of a chain (mass \\(M\\), length \\(L\\)) hangs off a smooth table. Work to pull it up?",
        steps: [
          "Mass \\(\\dfrac M4\\), lifted \\(\\dfrac L8\\).",
        ],
        answer: "\\(\\dfrac{MgL}{32}\\)",
      },
      practiceSet: [
        { prompt: "Energy of \\(k=100\\) N/m stretched 0.2 m?", answer: "\\(2\\) J" },
        { prompt: "Stretch doubled. Energy?", answer: "Four times" },
        { prompt: "Centre of the hanging half of a chain: how far below?", answer: "\\(\\dfrac L4\\)" },
        { prompt: "Work by spring force when stretched?", answer: "Negative" },
      ],
      pyqExampleId: "5025eb63-d08b-4bb7-bba3-60f258873889",
      traps: [
        {
          title: "Squaring the difference",
          body: "The work is the difference of the squares, not the square of the difference.",
        },
        {
          title: "Whole length lifted",
          body: "Only the hanging part moves up, and only its centre of mass matters.",
        },
        {
          title: "Lever arm of the part",
          body: "The centre of the hanging part is half its own length down, not its full length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwe-conserve",
      name: "Energy conservation on tracks and pendulums",
      intuition:
        "If only gravity and springs do work, kinetic plus potential energy stays fixed. The speed follows from the drop in height.",
      definition:
        "- Tension or a normal force acting at right angles to velocity does no work.\n" +
        "- Pendulum: \\(v^2=2gl(\\cos\\theta-\\cos\\theta_0)\\).\n" +
        "- Instantaneous power \\(=\\vec F\\cdot\\vec v\\).\n" +
        "- For a spring at the bottom of an incline: \\(mg\\sin\\theta\\cdot d=\\dfrac12kx^2\\), \\(d\\) the total slide.",
      visualizationSlug: "wep-energy-conservation-track",
      formula: {
        label: "Pendulum speed",
        latex: "v=\\sqrt{2gl(\\cos\\theta-\\cos\\theta_0)}",
      },
      authoredExample: {
        prompt: "A 2 kg bob on a 5 m string is released from horizontal. Find the power at the angle from the vertical with \\(\\cos\\theta=0.8\\) (\\(g=10\\)).",
        steps: [
          "\\(v^2=2\\cdot10\\cdot5\\cdot0.8=80\\).",
          "Tangential force \\(mg\\sin\\theta=12\\) N.",
          "\\(P=12\\times\\sqrt{80}\\).",
        ],
        answer: "About \\(107\\) W",
      },
      selfCheckExample: {
        prompt: "A 2 kg block slides down a smooth \\(30^\\circ\\) incline and compresses a spring (\\(k=400\\) N/m) by 0.5 m. Total slide? (\\(g=10\\))",
        steps: [
          "\\(\\dfrac12\\cdot400\\cdot0.25=50\\) J.",
          "\\(10d=50\\).",
        ],
        answer: "\\(5\\) m",
      },
      practiceSet: [
        { prompt: "Speed after falling 5 m from rest (\\(g=10\\))?", answer: "\\(10\\) m/s" },
        { prompt: "Does tension do work on a swinging bob?", answer: "No" },
        { prompt: "Power of 4 N along velocity 3 m/s?", answer: "\\(12\\) W" },
        { prompt: "\\(\\sin30^\\circ\\)?", answer: "\\(\\dfrac12\\)" },
      ],
      pyqExampleId: "5bcd1ea6-65c5-44fe-b4d2-d95fd8cb6ddc",
      traps: [
        {
          title: "Including tension in the power",
          body: "A force at right angles to the velocity delivers no power.",
        },
        {
          title: "Using the wrong component",
          body: "Only the part of gravity along the velocity, \\(mg\\sin\\theta\\), does work at that instant.",
        },
        {
          title: "Forgetting the extra compression",
          body: "The block keeps losing height while the spring compresses. Include it in the total drop.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwe-gradient",
      name: "Force from potential energy",
      intuition:
        "A conservative force points downhill on the potential energy. Each component is minus the rate of change along that axis.",
      definition:
        "- \\(F_x=-\\dfrac{\\partial U}{\\partial x}\\), \\(F_y=-\\dfrac{\\partial U}{\\partial y}\\).\n" +
        "- Differentiate one variable at a time, the other held fixed.\n" +
        "- Substitute the point only after differentiating.",
      formula: {
        label: "Force from potential",
        latex: "\\vec F=-\\dfrac{\\partial U}{\\partial x}\\hat i-\\dfrac{\\partial U}{\\partial y}\\hat j",
      },
      authoredExample: {
        prompt: "\\(U=x^2y\\). Find the force at \\((1,2)\\).",
        steps: [
          "\\(F_x=-2xy=-4\\), \\(F_y=-x^2=-1\\).",
        ],
        answer: "\\(-4\\hat i-\\hat j\\)",
      },
      selfCheckExample: {
        prompt: "\\(U=\\sin2x\\). Force at \\(x=0\\)?",
        steps: [
          "\\(F=-2\\cos2x\\).",
        ],
        answer: "\\(-2\\hat i\\)",
      },
      practiceSet: [
        { prompt: "\\(U=5x\\). Force?", answer: "\\(-5\\hat i\\)" },
        { prompt: "\\(U=y^2\\) at \\(y=3\\). \\(F_y\\)?", answer: "\\(-6\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\cos x\\)?", answer: "\\(-\\sin x\\)" },
        { prompt: "Force at a minimum of \\(U\\)?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "8a025bc7-def3-4495-a68b-396d5c5bbaeb",
      traps: [
        {
          title: "Missing the minus sign",
          body: "Force is minus the derivative. The derivative of cosine also carries a minus sign, so there are two.",
        },
        {
          title: "Substituting before differentiating",
          body: "Differentiate first. A point put in too early gives a constant with zero derivative.",
        },
      ],
    },
  ],
};
