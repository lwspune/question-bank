import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_SL_AVERAGE_NOTE: SubtopicNote = {
  subtopicName: "Average Speed and Velocity",
  title: "Average Speed and Velocity",
  oneLineDefinition:
    "Averages over equal distances, over equal times and for constant acceleration.",
  whyItMatters:
    "2 questions, both EASY. Total distance over total time is always right.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpsl-average",
      name: "Average speed and average velocity",
      intuition:
        "On the slow half of a road you spend more time than on the fast half. So the slow speed counts more, and the average falls below the middle value.",
      definition:
        "- Average speed \\(=\\dfrac{\\text{total distance}}{\\text{total time}}\\).\n" +
        "- Two equal distances: \\(\\dfrac{2v_1v_2}{v_1+v_2}\\).\n" +
        "- Two equal times: \\(\\dfrac{v_1+v_2}{2}\\).\n" +
        "- Constant acceleration: average velocity \\(=\\dfrac{v_0+v}{2}\\).\n" +
        "- Average velocity uses displacement, not distance.",
      formula: {
        label: "Equal distances",
        latex: "\\bar v=\\dfrac{2v_1v_2}{v_1+v_2}",
      },
      authoredExample: {
        prompt: "A cyclist goes to a village at 12 km/h and comes back on the same road at 20 km/h. Find the average speed.",
        steps: [
          "\\(\\dfrac{2\\times12\\times20}{32}=\\dfrac{480}{32}\\).",
        ],
        answer: "15 km/h",
      },
      selfCheckExample: {
        prompt: "A body with constant acceleration speeds up from 4 m/s to 10 m/s in 5 s. Find the distance.",
        steps: [
          "Average velocity \\(=\\dfrac{4+10}2=7\\) m/s.",
          "\\(7\\times5\\).",
        ],
        answer: "35 m",
      },
      practiceSet: [
        { prompt: "Equal times at 30 and 60 km/h. Average speed?", answer: "45 km/h" },
        { prompt: "Equal distances at 30 and 60 km/h?", answer: "40 km/h" },
        { prompt: "There and back again: average velocity?", answer: "Zero" },
        { prompt: "\\(v^2-v_0^2=2as\\). Then \\(\\dfrac{v^2-v_0^2}{2a}\\) is?", answer: "The displacement" },
      ],
      pyqExampleId: "cb505fb7-7edb-4304-b9ea-8abcafd77e05",
      traps: [
        {
          title: "The simple mean was printed",
          body: "For 40 and 50 km/h the mean is 45.00, and it was the first option. It would be right for equal times, not for equal distances.",
        },
        {
          title: "Below the middle",
          body: "The answer for equal distances is always a little less than the mean. 44.44 fits, and it can be found exactly from \\(\\dfrac0{90}\\).",
        },
        {
          title: "An unusual form",
          body: "\\(\\dfrac{v^2-v_0^2}{2at}\\) is displacement over time, because \\(v^2-v_0^2=2as\\). Leaving out the 2 gives another printed option.",
        },
        {
          title: "Minus, not plus",
          body: "\\(v^2+v_0^2\\) does not appear in any equation of motion. Two options used it.",
        },
      ],
    },
  ],
};
