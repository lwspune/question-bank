import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_LM_NEWTON_NOTE: SubtopicNote = {
  subtopicName: "Strings, Lifts and Balanced Forces",
  title: "Strings, Lifts and Balanced Forces",
  oneLineDefinition:
    "Using the second law for bodies that are lifted, and balancing forces at a point.",
  whyItMatters:
    "4 questions, 2 from 2022 and 2 from 2026. Decide first whether the body accelerates.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcplm-lift",
      name: "Lifts and hanging masses",
      intuition:
        "When a lift starts upwards you feel heavier. The floor must hold you and also speed you up, so it pushes harder than your weight.",
      definition:
        "- Up with acceleration \\(a\\): \\(N=m(g+a)\\).\n" +
        "- Down with acceleration \\(a\\): \\(N=m(g-a)\\). Free fall: \\(N=0\\).\n" +
        "- Constant velocity: \\(N=mg\\).\n" +
        "- A string that lifts several bodies: \\(T=(\\text{total mass below it})(g+a)\\).\n" +
        "- A scale in kg shows \\(\\dfrac Ng\\).",
      visualizationSlug: "lmf-free-body-diagram",
      formula: {
        label: "Going up faster and faster",
        latex: "N=m(g+a)",
      },
      authoredExample: {
        prompt: "A 60 kg woman stands on a scale in a lift that goes down with an acceleration of \\(2\\ m\\,s^{-2}\\). What does the scale show in kg? (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(N=60(10-2)=480\\) N.",
          "\\(\\dfrac{480}{10}\\).",
        ],
        answer: "48 kg",
      },
      selfCheckExample: {
        prompt: "Blocks of 2 kg and 4 kg hang one below the other, the 4 kg block at the bottom. The system goes up with \\(1\\ m\\,s^{-2}\\). Find the tension between them. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "The lower string lifts only 4 kg: \\(4\\times11\\).",
        ],
        answer: "44 N",
      },
      practiceSet: [
        { prompt: "Lift at constant speed, 50 kg, g = 10: N?", answer: "500 N" },
        { prompt: "Lift falls freely: reading of the scale?", answer: "Zero" },
        { prompt: "Rope lifts 10 kg with 5 m/s², g = 10. Tension?", answer: "150 N" },
        { prompt: "Same rope, body at rest?", answer: "100 N" },
      ],
      pyqExampleId: "9a5b7ab2-7f5b-436b-9e62-351e51abd93f",
      traps: [
        {
          title: "Plus for up",
          body: "\\(80\\times\\dfrac{10+6}{10}=128\\) kg. With the wrong sign you get \\(80\\times\\dfrac{4}{10}=32\\) kg.",
        },
        {
          title: "Force and acceleration",
          body: "\\(ma=480\\) N is only the extra push. 48 kg was printed, and it leaves out the weight.",
        },
        {
          title: "Upper string or lower string",
          body: "In the 2022 figure \\(T_1\\) is the upper string and carries both masses, 8 kg. The lower string carries only 3 kg: \\(3\\times11.8=35.4\\) N, which was printed too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcplm-balance",
      name: "Forces at a point and a turning car",
      intuition:
        "A slanting string pulls in two directions at once: a part upwards and a part sideways. The upward part holds the weight. The sideways part is free to balance another string, or to turn a body round a circle.",
      definition:
        "- Resolve a tension at angle \\(\\theta\\) to the vertical: \\(T\\cos\\theta\\) up, \\(T\\sin\\theta\\) sideways.\n" +
        "- Equilibrium: both sums are zero.\n" +
        "- Bob in a car on a level turn: \\(T\\cos\\theta=mg\\), \\(T\\sin\\theta=\\dfrac{mv^2}r\\).\n" +
        "- So \\(\\tan\\theta=\\dfrac{v^2}{rg}\\).\n" +
        "- In a car that speeds up on a straight road: \\(\\tan\\theta=\\dfrac ag\\).",
      formula: {
        label: "Tilt of the string",
        latex: "\\tan\\theta=\\dfrac{v^2}{rg}",
      },
      authoredExample: {
        prompt: "A lamp of weight 30 N hangs from a string. A horizontal pull keeps the string at an angle whose tangent is \\(\\dfrac43\\) with the vertical. Find the pull and the tension.",
        steps: [
          "\\(P=30\\times\\dfrac43=40\\) N.",
          "\\(T=\\sqrt{30^2+40^2}\\).",
        ],
        answer: "40 N and 50 N",
      },
      selfCheckExample: {
        prompt: "A car takes a level turn of radius 30 m, and a hanging bob leans at \\(\\tan\\theta=\\dfrac13\\). Find the speed. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(v^2=30\\times10\\times\\dfrac13=100\\).",
        ],
        answer: "10 m/s",
      },
      practiceSet: [
        { prompt: "Car speeds up at g on a level road: angle of the bob?", answer: "45°" },
        { prompt: "String at 60° to the vertical, weight W. Tension?", answer: "2W" },
        { prompt: "Does a heavier bob lean more?", answer: "No" },
        { prompt: "Sum of all forces on a body at rest?", answer: "Zero" },
      ],
      pyqExampleId: "6d49befb-0b52-4a9c-a1e8-07faed45e141",
      traps: [
        {
          title: "The length of the wire is not needed",
          body: "1.0 m does not enter \\(\\tan\\theta=\\dfrac{v^2}{rg}\\). The size of the car's circle does.",
        },
        {
          title: "At 45 degrees both parts are equal",
          body: "\\(\\sin45^\\circ=\\cos45^\\circ\\), so the horizontal string pulls with \\(Mg\\). The slanting string has \\(\\sqrt2Mg\\), and that was printed first.",
        },
        {
          title: "Forward or sideways",
          body: "A steady speed on a curve still has an acceleration, towards the centre. So the bob does not hang straight down, and zero is wrong.",
        },
      ],
    },
  ],
};
