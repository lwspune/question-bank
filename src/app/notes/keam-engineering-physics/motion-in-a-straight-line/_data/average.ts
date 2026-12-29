import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MS_AVERAGE_NOTE: SubtopicNote = {
  subtopicName: "Average Speed and Velocity from Position",
  title: "Average Speed and Velocity from Position",
  oneLineDefinition:
    "Averages over a journey, and differentiating or integrating when the motion is given by an equation.",
  whyItMatters:
    "9 questions: 3 from KEAM Pharmacy and 6 from KEAM Engineering (4 from 2026). Use total distance over total time, or differentiate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepms-mean",
      name: "Average speed over equal distances",
      intuition:
        "The slower part takes more time. So over equal distances the average is closer to the smaller speed, not in the middle.",
      definition:
        "- Average speed \\(=\\dfrac{\\text{total distance}}{\\text{total time}}\\).\n" +
        "- Equal distances: \\(\\dfrac{2v_1v_2}{v_1+v_2}\\).\n" +
        "- Equal times: \\(\\dfrac{v_1+v_2}{2}\\).\n" +
        "- On a return trip the average velocity is zero, but the average speed is not.",
      formula: {
        label: "Equal distances",
        latex: "v_{av}=\\dfrac{2v_1v_2}{v_1+v_2}",
      },
      authoredExample: {
        prompt: "A cyclist rides to a village at 12 km/h and returns at 6 km/h. Find the average speed.",
        steps: [
          "\\(\\dfrac{2\\times12\\times6}{18}=8\\).",
        ],
        answer: "8 km/h",
      },
      selfCheckExample: {
        prompt: "A car moves for 1 hour at 40 km/h and for 1 hour at 60 km/h. Find the average speed.",
        steps: [
          "The times are equal, so take the ordinary mean.",
        ],
        answer: "50 km/h",
      },
      practiceSet: [
        { prompt: "Equal distances at 10 and 15 m/s?", answer: "12 m/s" },
        { prompt: "Equal distances at 40 and 60 km/h?", answer: "48 km/h" },
        { prompt: "Average velocity of a round trip?", answer: "zero" },
        { prompt: "100 m in 8 s, then 100 m in 12 s: average speed?", answer: "10 m/s" },
      ],
      pyqExampleId: "ceb13f69-be8f-4db3-822c-d9c3c0ffea3a",
      traps: [
        {
          title: "Ordinary mean",
          body: "\\(\\dfrac{u+v}{2}\\) is right only for equal times. It is printed as an option when the distances are equal.",
        },
        {
          title: "The missing 2",
          body: "\\(\\dfrac{uv}{u+v}\\) is half of the average. The full distance is \\(2d\\), so keep the 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepms-calculus",
      name: "Differentiate or integrate",
      intuition:
        "Velocity is the rate of change of position, and acceleration is the rate of change of velocity. Going back the other way needs integration.",
      definition:
        "- \\(v=\\dfrac{dx}{dt}\\) and \\(a=\\dfrac{dv}{dt}\\).\n" +
        "- \\(\\displaystyle v=u+\\int a\\,dt\\) and \\(\\displaystyle x=x_0+\\int v\\,dt\\).\n" +
        "- Average velocity \\(=\\dfrac{x_2-x_1}{t_2-t_1}\\).\n" +
        "- To find when the body stops, put \\(v=0\\).",
      formula: {
        label: "Rates",
        latex: "v=\\dfrac{dx}{dt},\\qquad a=\\dfrac{dv}{dt}=\\dfrac{d^2x}{dt^2}",
      },
      authoredExample: {
        prompt: "A body starts from rest with \\(a=12t\\) in SI units. Find its velocity and displacement at \\(t=2\\) s.",
        steps: [
          "\\(v=6t^2=24\\).",
          "\\(x=2t^3=16\\).",
        ],
        answer: "24 m/s and 16 m",
      },
      selfCheckExample: {
        prompt: "For \\(x=2t^3-24t\\), when is the velocity zero?",
        steps: [
          "\\(v=6t^2-24=0\\).",
        ],
        answer: "\\(t=2\\) s",
      },
      practiceSet: [
        { prompt: "\\(x=5t^2\\): velocity at 3 s?", answer: "30 m/s" },
        { prompt: "\\(x=4t+1\\): acceleration?", answer: "zero" },
        { prompt: "\\(v=3t^2\\): average acceleration from 0 to 2 s?", answer: "\\(6\\text{ m s}^{-2}\\)" },
        { prompt: "\\(a=4t\\), from rest: \\(v\\) at 3 s?", answer: "18 m/s" },
      ],
      pyqExampleId: "a71e43c2-21e3-40c4-bca1-906393fc811b",
      traps: [
        {
          title: "Uniform equations with a changing acceleration",
          body: "If \\(a\\) depends on \\(t\\), \\(v=u+at\\) gives a wrong value. For \\(a=6t\\) from rest it would double the velocity.",
        },
        {
          title: "The start may also be a zero",
          body: "\\(v=3t(t-2)\\) is zero at \\(t=0\\) and at \\(t=2\\) s. The question about stopping wants the later time.",
        },
        {
          title: "Position and displacement",
          body: "Displacement is measured from the starting point. For \\(x=1+t^2\\) the displacement is \\(t^2\\), although one KEAM key used \\(x\\) itself.",
        },
      ],
    },
  ],
};
