import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_SL_ACCELERATION_NOTE: SubtopicNote = {
  subtopicName: "Changing Velocity and Free Fall",
  title: "Changing Velocity and Free Fall",
  oneLineDefinition:
    "Velocity and acceleration from a formula in t or in x, and the gap between two falling stones.",
  whyItMatters:
    "3 questions, one of them HARD. Check what the formula depends on: time or position.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpsl-calculus",
      name: "Velocity and acceleration from a formula",
      intuition:
        "Acceleration asks how fast the velocity changes in time. If velocity is given for each place, first ask how fast it changes per metre, then multiply by the metres covered per second.",
      definition:
        "- \\(v=\\dfrac{dx}{dt}\\) and \\(a=\\dfrac{dv}{dt}\\).\n" +
        "- If \\(v\\) is given in \\(x\\): \\(a=v\\dfrac{dv}{dx}\\).\n" +
        "- So where \\(v=0\\), this \\(a\\) is 0 too, as long as \\(\\dfrac{dv}{dx}\\) is finite.\n" +
        "- If \\(t\\) is given in terms of \\(x\\), turn the formula round and find \\(x\\) first.",
      visualizationSlug: "kin-position-time-graph",
      formula: {
        label: "Velocity given in x",
        latex: "a=v\\,\\dfrac{dv}{dx}",
      },
      authoredExample: {
        prompt: "\\(v=3x^2+2\\) in SI units. Find the acceleration at \\(x=1\\) m.",
        steps: [
          "\\(v=5\\) m/s and \\(\\dfrac{dv}{dx}=6x=6\\).",
          "\\(a=5\\times6\\).",
        ],
        answer: "\\(30\\ m\\,s^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "\\(t=\\sqrt x-2\\) in SI units. Find the velocity at \\(t=3\\) s.",
        steps: [
          "\\(x=(t+2)^2\\).",
          "\\(v=2(t+2)\\).",
        ],
        answer: "10 m/s",
      },
      practiceSet: [
        { prompt: "\\(x=4t^2-8t\\). When is \\(v=0\\)?", answer: "1 s" },
        { prompt: "\\(v=6t\\). Acceleration?", answer: "\\(6\\ m\\,s^{-2}\\)" },
        { prompt: "\\(v^2=9+4x\\). Acceleration?", answer: "\\(2\\ m\\,s^{-2}\\)" },
        { prompt: "\\(v=5x\\). Acceleration at \\(x=2\\) m?", answer: "\\(50\\ m\\,s^{-2}\\)" },
      ],
      pyqExampleId: "8a2cf19a-6669-4d50-a0b6-f60d8d1e68ea",
      traps: [
        {
          title: "The slope is not the acceleration",
          body: "At \\(x=1\\) or \\(x=4\\) the slope \\(2x-5\\) is \\(-3\\) or \\(3\\), and 3 was printed. Multiply it by \\(V=0\\), and the acceleration is zero.",
        },
        {
          title: "Position asked, not time",
          body: "\\(v=0\\) at \\(t=3\\) s in the 2022 question. The displacement there is \\((3-3)^2=0\\). Do not stop at the time.",
        },
        {
          title: "Turn the formula round",
          body: "\\(t=\\sqrt x+3\\) gives \\(x=(t-3)^2\\), not \\(t^2-9\\). Move the 3 before you square.",
        },
        {
          title: "The mass is not needed",
          body: "Mass and force are mentioned, but the question is only about position and time. Extra information is not always useful.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpsl-fall",
      name: "Two stones in free fall",
      intuition:
        "Both stones gain speed equally, so the first one stays faster by the same amount all the time. The gap between them therefore grows steadily.",
      definition:
        "- From rest: \\(s=\\dfrac12gt^2\\), \\(v=gt\\).\n" +
        "- The second stone has fallen for \\(t-\\Delta t\\).\n" +
        "- Gap: \\(\\dfrac12gt^2-\\dfrac12g(t-\\Delta t)^2=g\\,t\\,\\Delta t-\\dfrac12g\\,\\Delta t^2\\).\n" +
        "- Relative speed: \\(g\\,\\Delta t\\), constant. Relative acceleration: 0.\n" +
        "- Distances in successive seconds are as \\(1:3:5\\).",
      visualizationSlug: "kin-velocity-time-graph",
      formula: {
        label: "Gap between the stones",
        latex: "H=g\\,t_0\\,\\Delta t-\\dfrac12g\\,\\Delta t^2",
      },
      authoredExample: {
        prompt: "A second stone is dropped 2 s after the first. Find the gap 5 s after the first was dropped. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "First: \\(\\dfrac12\\times10\\times25=125\\) m.",
          "Second, after 3 s: 45 m.",
        ],
        answer: "80 m",
      },
      selfCheckExample: {
        prompt: "Drops fall 1 s apart. How fast does the gap between two neighbours grow? (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(g\\,\\Delta t\\).",
        ],
        answer: "10 m/s",
      },
      practiceSet: [
        { prompt: "Fall from rest for 4 s, g = 10. Distance?", answer: "80 m" },
        { prompt: "Speed after 3 s?", answer: "30 m/s" },
        { prompt: "Ratio of distances in the 1st and 2nd second?", answer: "1 : 3" },
        { prompt: "Relative acceleration of two falling stones?", answer: "Zero" },
      ],
      pyqExampleId: "d023d2c7-7fd1-41cb-85a7-c4eb7e5481c2",
      traps: [
        {
          title: "Plus or minus half the delay",
          body: "\\(H=gt_0\\Delta t-\\dfrac12g\\Delta t^2\\). When \\(\\dfrac12g\\Delta t^2\\) goes to the other side, it becomes plus: \\(t_0=\\dfrac1{g\\Delta t}+\\dfrac{\\Delta t}2\\). The minus sign was printed too.",
        },
        {
          title: "Check the units",
          body: "\\(\\dfrac1{\\Delta t}\\) is a speed, not a time. So the first option is out without any work.",
        },
        {
          title: "The time belongs to the first stone",
          body: "\\(t_0\\) is counted from the first stone. The second stone has fallen for less time.",
        },
        {
          title: "Test with numbers",
          body: "With \\(H=80\\), \\(\\Delta t=2\\) and \\(g=10\\), the right option gives \\(4+1=5\\) s.",
        },
      ],
    },
  ],
};
