import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_LM_FRICTION_NOTE: SubtopicNote = {
  subtopicName: "Friction",
  title: "Friction",
  oneLineDefinition:
    "Static and kinetic friction on a level floor and on a slope.",
  whyItMatters:
    "4 questions, 2 of them from 2025. First find out whether the body slides at all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcplm-floor",
      name: "Friction on a level floor",
      intuition:
        "Static friction gives just as much as is needed, up to a limit. Once the body slides, kinetic friction takes a fixed value, and only the rest of the force speeds the body up.",
      definition:
        "- Static: \\(f\\le\\mu_sN\\). Kinetic: \\(f=\\mu_kN\\), with \\(\\mu_k<\\mu_s\\).\n" +
        "- Level floor, horizontal force: \\(N=mg\\).\n" +
        "- Moving: \\(a=\\dfrac{F-\\mu_kmg}{m}\\).\n" +
        "- The slope of a velocity-time graph is the acceleration.\n" +
        "- At the point of slipping, the pull equals \\(\\mu_sN\\).",
      formula: {
        label: "Body that slides",
        latex: "F-\\mu_kmg=ma",
      },
      authoredExample: {
        prompt: "A 4 kg box slides on a floor with \\(\\mu_k=0.2\\). A horizontal force of 20 N acts on it. Find the acceleration. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "Friction \\(=0.2\\times40=8\\) N.",
          "\\(\\dfrac{20-8}{4}\\).",
        ],
        answer: "\\(3\\ m\\,s^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "A block on the floor is tied to a string that pulls it with \\(\\dfrac35\\) of its weight. What is the smallest \\(\\mu_s\\) that keeps it at rest?",
        steps: [
          "\\(\\mu_smg\\ge\\dfrac35mg\\).",
        ],
        answer: "0.6",
      },
      practiceSet: [
        { prompt: "2 kg at rest, μₛ = 0.5, push 6 N, g = 10. Friction?", answer: "6 N" },
        { prompt: "Same block, push 12 N: does it move?", answer: "Yes" },
        { prompt: "Which is greater: static limit or kinetic friction?", answer: "Static limit" },
        { prompt: "v grows from 0 to 12 m/s in 3 s: a?", answer: "\\(4\\ m\\,s^{-2}\\)" },
      ],
      pyqExampleId: "d26ba400-372d-499d-a177-ba810ff09000",
      traps: [
        {
          title: "Subtract friction first",
          body: "\\(\\dfrac{60}{10}=6\\) and \\(\\dfrac{50}{10}=5\\) were both printed. The net force is \\(60-50=10\\) N, so \\(a=1\\ m\\,s^{-2}\\).",
        },
        {
          title: "Moving means kinetic",
          body: "In the graph question the block already moves, so use 0.25, not 0.4. The static value is there only to test you.",
        },
        {
          title: "Which way the angle is measured",
          body: "In the 2025 figure the string makes \\(\\theta\\) with the horizontal. So the horizontal pull is \\(Mg\\cot\\theta\\), and \\(\\mu=\\cot\\theta\\). \\(\\tan\\theta\\) would be for an angle with the vertical.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcplm-slope",
      name: "Friction on a slope",
      intuition:
        "Tilt a board slowly with a book on it. The book stays until a certain angle, and then it slides. The tangent of that angle is the coefficient of static friction.",
      definition:
        "- Along the slope: \\(mg\\sin\\theta\\). Into the slope: \\(N=mg\\cos\\theta\\).\n" +
        "- The body stays if \\(\\tan\\theta\\le\\mu_s\\).\n" +
        "- Friction at rest \\(=mg\\sin\\theta\\), not \\(\\mu_sN\\).\n" +
        "- Sliding down: \\(a=g(\\sin\\theta-\\mu_k\\cos\\theta)\\).\n" +
        "- Angle of repose: \\(\\tan\\theta=\\mu_s\\).",
      visualizationSlug: "lmf-friction-incline",
      formula: {
        label: "Condition to stay at rest",
        latex: "\\tan\\theta\\le\\mu_s",
      },
      authoredExample: {
        prompt: "A block is on a slope of \\(45^\\circ\\) with \\(\\mu_s=0.8\\) and \\(\\mu_k=0.3\\). Find its acceleration. (\\(g\\sin45^\\circ=7\\ m\\,s^{-2}\\))",
        steps: [
          "\\(\\tan45^\\circ=1>0.8\\), so it slides.",
          "\\(\\sin\\) and \\(\\cos\\) are equal: \\(a=7(1-0.3)\\).",
        ],
        answer: "\\(4.9\\ m\\,s^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "A 5 kg block rests on a slope of \\(30^\\circ\\). Find the friction on it. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "At rest: \\(mg\\sin30^\\circ\\).",
        ],
        answer: "25 N",
      },
      practiceSet: [
        { prompt: "Angle of repose 45°: μₛ?", answer: "1" },
        { prompt: "Smooth slope of 30°, g = 10: acceleration?", answer: "\\(5\\ m\\,s^{-2}\\)" },
        { prompt: "Does the angle of repose depend on the mass?", answer: "No" },
        { prompt: "N on a 60° slope for weight 40 N?", answer: "20 N" },
      ],
      pyqExampleId: "ab38b62f-ff9f-41ab-b604-8e6787906f72",
      traps: [
        {
          title: "Test before you calculate",
          body: "\\(\\tan30^\\circ=0.577\\) is less than 0.6. So the block stays, and its acceleration is zero. The formula for sliding gives \\(0.67\\ m\\,s^{-2}\\), which was printed.",
        },
        {
          title: "Both coefficients are given",
          body: "Two values of friction in one question are a sign: use \\(\\mu_s\\) for the test, and \\(\\mu_k\\) only if the body slides.",
        },
        {
          title: "The mass cancels",
          body: "\"A block of certain mass\" is enough. Both the pull along the slope and the friction grow with the mass.",
        },
      ],
    },
  ],
};
