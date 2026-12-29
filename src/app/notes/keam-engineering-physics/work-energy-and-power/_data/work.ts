import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WE_WORK_NOTE: SubtopicNote = {
  subtopicName: "Work and the Work-Energy Theorem",
  title: "Work and the Work-Energy Theorem",
  oneLineDefinition:
    "Work as a scalar product, forces that depend on the path, and the change of kinetic energy.",
  whyItMatters:
    "15 questions: 4 from KEAM Pharmacy and 11 from KEAM Engineering (5 from 2024). Set the work equal to the change in kinetic energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwe-force",
      name: "Work done by a force",
      intuition:
        "Only the part of a force along the displacement does work. A force at right angles to the motion does none.",
      definition:
        "- \\(W=\\vec F\\cdot\\vec d=Fd\\cos\\theta\\), with \\(\\vec d=\\) final position minus initial position.\n" +
        "- For a changing force, \\(W\\) is the area under the force-position graph.\n" +
        "- Conservative forces (gravity, spring, electrostatic): the work depends only on the end points and is zero for a closed path.\n" +
        "- Friction is non-conservative: the work depends on the path and is not zero for a closed path.\n" +
        "- A centripetal force does no work.\n" +
        "- Force that depends on position: \\(\\displaystyle W=\\int F\\,dx\\).\n" +
        "- Work does not depend on the time taken.",
      visualizationSlug: "wep-work-at-angle",
      formula: {
        label: "Work of a constant force",
        latex: "W=\\vec F\\cdot(\\vec r_2-\\vec r_1)",
      },
      authoredExample: {
        prompt: "A force \\(2\\hat i-\\hat j+3\\hat k\\) N moves a body from \\((1,0,2)\\) to \\((4,2,3)\\) in metres. Find the work.",
        steps: [
          "\\(\\vec d=3\\hat i+2\\hat j+\\hat k\\).",
          "\\(W=6-2+3\\).",
        ],
        answer: "7 J",
      },
      selfCheckExample: {
        prompt: "A force of 10 N at \\(60^\\circ\\) to the floor pulls a box through 4 m along the floor. Find the work.",
        steps: [
          "\\(10\\times4\\times\\cos60^\\circ\\).",
        ],
        answer: "20 J",
      },
      practiceSet: [
        { prompt: "Work by the tension of a pendulum string?", answer: "zero" },
        { prompt: "Work by gravity when 2 kg is lifted by 3 m, g = 10?", answer: "\\(-60\\) J" },
        { prompt: "Work by gravity round a closed path?", answer: "zero" },
        { prompt: "Is the viscous force conservative?", answer: "no" },
      ],
      pyqExampleId: "ce9b1d23-ea3e-4c23-a379-1ae5e59adb91",
      traps: [
        {
          title: "Final minus initial",
          body: "The displacement is \\(Q-P\\). Taking \\(P-Q\\) changes the sign of the work.",
        },
        {
          title: "Friction on a closed path",
          body: "Friction works against the motion on every part of the path, so the negative works add up. They do not cancel.",
        },
        {
          title: "Force towards the centre",
          body: "Do not multiply a centripetal force by the length of the arc. A KEAM question of this type printed no zero among its options, but the work is zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwe-theorem",
      name: "Stopping force and stopping distance",
      intuition:
        "The work done by all forces equals the change in kinetic energy. To stop a body, the opposing force must remove all of it.",
      definition:
        "- \\(W_{net}=\\dfrac12mv_2^2-\\dfrac12mv_1^2\\).\n" +
        "- Stopping: \\(Fd=K\\), so \\(F=\\dfrac Kd\\) and \\(d=\\dfrac KF\\).\n" +
        "- Same distance: \\(F\\propto v^2\\). Same force: \\(d\\propto v^2\\).\n" +
        "- With air resistance: work by resistance \\(=mgh-\\dfrac12mu^2\\), a negative number.",
      formula: {
        label: "Stopping a body",
        latex: "Fd=\\dfrac12mv^2",
      },
      authoredExample: {
        prompt: "A bullet of 20 g at 300 m/s stops after 15 cm in a sandbag. Find the average force.",
        steps: [
          "\\(K=\\dfrac12(0.02)(300)^2=900\\) J.",
          "\\(F=\\dfrac{900}{0.15}\\).",
        ],
        answer: "6000 N",
      },
      selfCheckExample: {
        prompt: "A 0.5 kg body has \\(v=3x+1\\) in SI units. Find the net work from \\(x=0\\) to \\(x=1\\) m.",
        steps: [
          "\\(v\\) goes from 1 to 4.",
          "\\(\\dfrac12(0.5)(16-1)\\).",
        ],
        answer: "3.75 J",
      },
      practiceSet: [
        { prompt: "Speed doubled, same distance: stopping force?", answer: "4 times" },
        { prompt: "Speed doubled, same force: stopping distance?", answer: "4 times" },
        { prompt: "K = 40 J, d = 0.2 m: force?", answer: "200 N" },
        { prompt: "2 kg from rest to 5 m/s: net work?", answer: "25 J" },
      ],
      pyqExampleId: "9cea30ae-7b9a-4aff-a6c5-e614fb397299",
      traps: [
        {
          title: "Grams and centimetres",
          body: "Both must be changed to SI units. A missed factor of 10 or 100 leads to another printed option, such as 625 N or 62.5 N.",
        },
        {
          title: "Force goes as the square",
          body: "Three times the speed needs nine times the force over the same distance. The option \\(3F\\) is waiting for you.",
        },
        {
          title: "Work from two speeds",
          body: "If \\(v\\) is given as a function of \\(x\\), only the two end speeds matter. No integration is needed.",
        },
      ],
    },
  ],
};
