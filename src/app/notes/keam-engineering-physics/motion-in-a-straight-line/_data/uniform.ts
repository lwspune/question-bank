import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MS_UNIFORM_NOTE: SubtopicNote = {
  subtopicName: "Uniform Acceleration and Free Fall",
  title: "Uniform Acceleration and Free Fall",
  oneLineDefinition:
    "The equations of motion, distances in equal times, and bodies that fall or are thrown up.",
  whyItMatters:
    "15 questions: 5 from KEAM Pharmacy and 10 from KEAM Engineering (4 of them from 2025). Write what is known, then choose the equation without the missing quantity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepms-equations",
      name: "Equations of uniform acceleration",
      intuition:
        "Three equations join \\(u\\), \\(v\\), \\(a\\), \\(s\\) and \\(t\\). Each one leaves out one quantity, and this tells you which to use.",
      definition:
        "- \\(v=u+at\\) has no \\(s\\).\n" +
        "- \\(s=ut+\\dfrac12at^2\\) has no \\(v\\).\n" +
        "- \\(v^2=u^2+2as\\) has no \\(t\\).\n" +
        "- Stopping distance: \\(s=\\dfrac{u^2}{2a}\\), so \\(s\\propto u^2\\).\n" +
        "- From rest: \\(v\\propto t\\) and \\(s\\propto t^2\\).\n" +
        "- In the \\(n\\)th second: \\(s_n=u+\\dfrac a2(2n-1)\\).",
      formula: {
        label: "Equation without time",
        latex: "v^2=u^2+2as",
      },
      authoredExample: {
        prompt: "A body with initial velocity 3 m/s has acceleration 4 m/s². Find the distance covered in the third and fourth seconds together.",
        steps: [
          "\\(s(4)=12+32=44\\) and \\(s(2)=6+8=14\\).",
          "Subtract.",
        ],
        answer: "30 m",
      },
      selfCheckExample: {
        prompt: "A car stops in 8 m from 10 m/s. In what distance does it stop from 30 m/s with the same retardation?",
        steps: [
          "The speed is 3 times, so the distance is 9 times.",
        ],
        answer: "72 m",
      },
      practiceSet: [
        { prompt: "\\(u=0\\), \\(a=3\\), \\(t=4\\): \\(s\\)?", answer: "24 m" },
        { prompt: "\\(u=5\\), \\(a=2\\), \\(t=6\\): \\(v\\)?", answer: "17 m/s" },
        { prompt: "\\(u=0\\), \\(a=2\\), \\(s=9\\): \\(v\\)?", answer: "6 m/s" },
        { prompt: "Speed doubled: stopping distance?", answer: "4 times" },
      ],
      pyqExampleId: "65ff31e0-19e0-4632-bb70-92f694957104",
      traps: [
        {
          title: "Total or next interval",
          body: "\\(s(10)\\) is the distance from the start. The second interval is \\(s(10)-s(5)\\), and KEAM prints the total as an option.",
        },
        {
          title: "Square of the speed",
          body: "Half the speed gives a quarter of the stopping distance, not half.",
        },
        {
          title: "Do not forget u",
          body: "With \\(u=2\\) and \\(a=2\\), the velocities at 5 s and 10 s are not in the ratio \\(1:2\\). Add \\(u\\) first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepms-fall",
      name: "Free fall from rest",
      intuition:
        "From rest, distance grows as the square of the time. So many questions need only squares and a subtraction.",
      definition:
        "- \\(h=\\dfrac12gt^2\\) and \\(v=gt=\\sqrt{2gh}\\).\n" +
        "- Total distances after 1, 2, 3 equal times: \\(1:4:9\\).\n" +
        "- Distances in successive equal times: \\(1:3:5:7\\).\n" +
        "- Between two moments: \\(\\dfrac12g(t_2^2-t_1^2)\\).",
      formula: {
        label: "Distance between two moments",
        latex: "h=\\dfrac12g\\left(t_2^2-t_1^2\\right)",
      },
      authoredExample: {
        prompt: "A stone dropped from rest passes two windows at 2 s and 4 s. Find the distance between them (\\(g=10\\)).",
        steps: [
          "\\(\\dfrac12(10)(16-4)=60\\).",
        ],
        answer: "60 m",
      },
      selfCheckExample: {
        prompt: "A body falls 20 m in the first 2 s. How far does it fall in the next 2 s?",
        steps: [
          "In equal times the distances are \\(1:3\\).",
        ],
        answer: "60 m",
      },
      practiceSet: [
        { prompt: "Fall in 3 s (\\(g=10\\))?", answer: "45 m" },
        { prompt: "Speed after a fall of 20 m (\\(g=10\\))?", answer: "20 m/s" },
        { prompt: "Ratio of the distances in the 1st and 4th second?", answer: "\\(1:7\\)" },
        { prompt: "Time doubled: total fall?", answer: "4 times" },
      ],
      pyqExampleId: "87752ae2-081d-41be-ac2b-f7316b7714b2",
      traps: [
        {
          title: "Total or next part",
          body: "If the first interval covers \\(d\\), the total after twice the time is \\(4d\\) but the next part is \\(3d\\). For \\(d=80\\) m, KEAM printed both 320 m and 240 m.",
        },
        {
          title: "Square first, then subtract",
          body: "Use \\(t_2^2-t_1^2\\), not \\((t_2-t_1)^2\\). The body is already moving at \\(t_1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepms-up",
      name: "A body thrown straight up",
      intuition:
        "Gravity acts all the time, up, at the top and down. Without air resistance, the way down repeats the way up in reverse.",
      definition:
        "- Greatest height \\(H=\\dfrac{u^2}{2g}\\).\n" +
        "- Time to rise \\(=\\) time to fall \\(=\\dfrac ug\\).\n" +
        "- It returns with the same speed \\(u\\).\n" +
        "- At the top, \\(v=0\\) and the acceleration is still \\(g\\) downwards.",
      formula: {
        label: "Greatest height",
        latex: "H=\\dfrac{u^2}{2g}",
      },
      authoredExample: {
        prompt: "A ball is thrown up at 30 m/s (\\(g=10\\)). Find the greatest height and the total time in the air.",
        steps: [
          "\\(H=\\dfrac{900}{20}=45\\).",
          "\\(T=\\dfrac{2\\times30}{10}=6\\).",
        ],
        answer: "45 m and 6 s",
      },
      selfCheckExample: {
        prompt: "What speed takes a ball to a height of 5 m (\\(g=10\\))?",
        steps: [
          "\\(u=\\sqrt{2gH}=\\sqrt{100}\\).",
        ],
        answer: "10 m/s",
      },
      practiceSet: [
        { prompt: "\\(u=20\\), \\(g=10\\): \\(H\\)?", answer: "20 m" },
        { prompt: "\\(u=20\\), \\(g=10\\): time to the top?", answer: "2 s" },
        { prompt: "Speed on returning, if thrown at 12 m/s?", answer: "12 m/s" },
        { prompt: "Acceleration while rising?", answer: "\\(g\\) downwards" },
      ],
      pyqExampleId: "467ef604-a850-465c-ab56-381042f9bfa1",
      traps: [
        {
          title: "Zero acceleration at the top",
          body: "Only the velocity is zero. The pair \"0 and 0\" is printed as an option.",
        },
        {
          title: "Decimal slip",
          body: "For small speeds the height is only a metre or two. \\(\\dfrac{u^2}{2g}\\) with \\(u=4\\) and \\(g=10\\) is 0.8 m, not 8 m.",
        },
      ],
    },
  ],
};
