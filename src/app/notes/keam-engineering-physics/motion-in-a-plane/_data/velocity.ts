import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MP_VELOCITY_NOTE: SubtopicNote = {
  subtopicName: "Position, Velocity and Relative Motion",
  title: "Position, Velocity and Relative Motion",
  oneLineDefinition:
    "Differentiating a position vector, adding displacements, and velocities seen from a moving body.",
  whyItMatters:
    "7 questions: 1 from KEAM Pharmacy and 6 from KEAM Engineering (all EASY). Keep the two directions separate until the last step.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmp-derivative",
      name: "Velocity and acceleration vectors",
      intuition:
        "Differentiate each component by itself. The size and the direction are found only after this.",
      definition:
        "- \\(\\vec v=\\dfrac{d\\vec r}{dt}\\) and \\(\\vec a=\\dfrac{d\\vec v}{dt}\\).\n" +
        "- A constant component vanishes in the derivative.\n" +
        "- Speed \\(=\\sqrt{v_x^2+v_y^2}\\).\n" +
        "- Direction of motion: \\(\\tan\\theta=\\dfrac{v_y}{v_x}\\).",
      formula: {
        label: "Velocity vector",
        latex: "\\vec v=\\dfrac{dx}{dt}\\hat i+\\dfrac{dy}{dt}\\hat j",
      },
      authoredExample: {
        prompt: "For \\(\\vec r=3t\\hat i+2t^2\\hat j\\) in SI units, find the speed at \\(t=1\\) s.",
        steps: [
          "\\(\\vec v=3\\hat i+4t\\hat j=3\\hat i+4\\hat j\\).",
          "\\(\\sqrt{9+16}\\).",
        ],
        answer: "5 m/s",
      },
      selfCheckExample: {
        prompt: "For \\(\\vec v=4t\\hat i+3\\hat j\\), find the acceleration.",
        steps: [
          "Differentiate each part.",
        ],
        answer: "\\(4\\hat i\\text{ m s}^{-2}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\vec r=7\\hat i+t^3\\hat j\\): speed at 2 s?", answer: "12 m/s" },
        { prompt: "\\(\\vec r=t\\hat i+t^2\\hat j\\): angle of \\(\\vec v\\) at \\(t=\\dfrac12\\) s?", answer: "\\(45^\\circ\\)" },
        { prompt: "\\(\\vec v=5\\hat i\\): acceleration?", answer: "zero" },
        { prompt: "\\(\\vec v=6\\hat i+8\\hat j\\): speed?", answer: "10 m/s" },
      ],
      pyqExampleId: "8207186a-e49d-4141-9613-62c9e4554077",
      traps: [
        {
          title: "Direction of position or of velocity",
          body: "\\(\\dfrac yx\\) gives the direction of the position. For the direction of motion use \\(\\dfrac{v_y}{v_x}\\).",
        },
        {
          title: "Differentiate before putting the time",
          body: "If you put \\(t\\) first, every component is a number and its derivative is zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmp-relative",
      name: "Displacement and relative velocity",
      intuition:
        "Displacement joins the start to the end in a straight line. A body carried by a bus or a river also keeps the velocity of its carrier.",
      definition:
        "- Two legs at right angles: displacement \\(=\\sqrt{d_1^2+d_2^2}\\).\n" +
        "- \\(\\vec v_{AB}=\\vec v_A-\\vec v_B\\).\n" +
        "- Along a river: downstream \\(v+u\\), upstream \\(v-u\\), with \\(v\\) in still water and \\(u\\) of the river.\n" +
        "- A ball thrown up in a bus with constant velocity comes back to the hand.",
      formula: {
        label: "Still water and stream",
        latex: "v=\\dfrac{v_d+v_u}{2},\\qquad u=\\dfrac{v_d-v_u}{2}",
      },
      authoredExample: {
        prompt: "A boat covers 14 km/h downstream and 4 km/h upstream. Find its speed in still water and the speed of the stream.",
        steps: [
          "\\(v=\\dfrac{14+4}{2}\\) and \\(u=\\dfrac{14-4}{2}\\).",
        ],
        answer: "9 km/h and 5 km/h",
      },
      selfCheckExample: {
        prompt: "A man walks 60 m east and then 80 m north. Find the distance and the displacement.",
        steps: [
          "Add the legs for distance. Use Pythagoras for displacement.",
        ],
        answer: "140 m and 100 m",
      },
      practiceSet: [
        { prompt: "Trains at 50 and 30 km/h in the same direction: relative speed?", answer: "20 km/h" },
        { prompt: "The same trains in opposite directions?", answer: "80 km/h" },
        { prompt: "Displacement after one full circle?", answer: "zero" },
        { prompt: "Bus speeds up while the ball is in the air: where does it fall?", answer: "behind the thrower" },
      ],
      pyqExampleId: "0e7ee1ce-66cb-4351-beb6-cf4aba7f8624",
      traps: [
        {
          title: "Time in half hours",
          body: "A leg of 30 minutes at the same speed is half as long. Check the time of each leg before you use Pythagoras.",
        },
        {
          title: "Half of the sum, or of the difference",
          body: "The sum gives the speed in still water. The difference gives the stream.",
        },
      ],
    },
  ],
};
