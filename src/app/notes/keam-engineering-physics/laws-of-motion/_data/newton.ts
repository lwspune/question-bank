import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_LM_NEWTON_NOTE: SubtopicNote = {
  subtopicName: "Newton's Laws and Balanced Forces",
  title: "Newton's Laws and Balanced Forces",
  oneLineDefinition:
    "What each law says, force as mass times acceleration, and bodies that stay in equilibrium.",
  whyItMatters:
    "20 questions: 6 from KEAM Pharmacy and 14 from KEAM Engineering (4 from 2026). Find the net force first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keplm-laws",
      name: "Statements of the three laws",
      intuition:
        "KEAM asks which statement about the laws is incorrect. The wrong statement is usually about a direction or about a pair of forces.",
      definition:
        "- First law: with no net force, the velocity does not change.\n" +
        "- Second law: \\(\\vec F=\\dfrac{d\\vec p}{dt}\\). If \\(\\vec F=0\\), the momentum is constant, and this is the first law.\n" +
        "- Third law: forces occur in pairs, are equal and opposite, act at the same time and on two different bodies.\n" +
        "- Force has the direction of the change of velocity, and this need not be the direction of motion.\n" +
        "- Action and reaction appear together. Neither is the cause of the other.",
      visualizationSlug: "lmf-action-reaction-pair",
      formula: {
        label: "Second law",
        latex: "\\vec F=\\dfrac{d\\vec p}{dt}=m\\vec a",
      },
      authoredExample: {
        prompt: "A ball moves in a circle at constant speed. What is the angle between the force and the velocity?",
        steps: [
          "The speed is constant, so no part of the force is along the motion.",
          "The force points to the centre and the velocity is along the tangent.",
        ],
        answer: "\\(90^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A book lies on a table. Is the normal force on the book the reaction to its weight?",
        steps: [
          "Both forces act on the same book, so they cannot be a third-law pair.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Do action and reaction cancel each other?", answer: "no", method: "They act on different bodies." },
        { prompt: "Reaction to the weight of a book?", answer: "the pull of the book on the earth" },
        { prompt: "Momentum of a body with no net force?", answer: "constant" },
        { prompt: "Direction of the acceleration of a braking car?", answer: "backwards" },
      ],
      pyqExampleId: "54b34f1c-a218-4575-80c5-019e18ab47be",
      traps: [
        {
          title: "Force and motion",
          body: "A force is not always along the motion. In circular motion it is at right angles, and in braking it is opposite.",
        },
        {
          title: "Change of momentum",
          body: "\\(\\Delta\\vec p\\) is along the force, not along \\(\\vec p\\). A ball bouncing from a wall shows this.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keplm-second",
      name: "Using the second law",
      intuition:
        "The net force fixes the acceleration, or the rate at which the momentum changes. A force that depends on time must be integrated.",
      definition:
        "- \\(a=\\dfrac{F_{net}}{m}\\), and for a vector force use its size: \\(|\\vec F|=\\sqrt{F_x^2+F_y^2+F_z^2}\\).\n" +
        "- \\(F=\\dfrac{m\\,\\Delta v}{\\Delta t}\\) for a constant force.\n" +
        "- \\(F(t)\\) given: \\(\\displaystyle mv=\\int F\\,dt\\). \\(p(t)\\) given: \\(F=\\dfrac{dp}{dt}\\).\n" +
        "- Balloon with upthrust \\(U\\): rising, \\(U-mg=ma\\). Falling, \\(m'g-U=m'a\\).",
      visualizationSlug: "lmf-free-body-diagram",
      formula: {
        label: "Force from momentum",
        latex: "F=\\dfrac{dp}{dt}",
      },
      authoredExample: {
        prompt: "A 4 kg body starts from rest under \\(F=6t\\) newton. Find its speed at \\(t=2\\) s.",
        steps: [
          "\\(\\displaystyle mv=\\int_0^2 6t\\,dt=12\\).",
          "\\(v=\\dfrac{12}{4}\\).",
        ],
        answer: "3 m/s",
      },
      selfCheckExample: {
        prompt: "A 50 g balloon rises with an acceleration of \\(2\\text{ m s}^{-2}\\) (\\(g=10\\)). Find its upthrust.",
        steps: [
          "\\(U=m(g+a)=0.05\\times12\\).",
        ],
        answer: "0.6 N",
      },
      practiceSet: [
        { prompt: "\\(\\vec F=6\\hat i+8\\hat j\\) N on 5 kg: acceleration?", answer: "\\(2\\text{ m s}^{-2}\\)" },
        { prompt: "\\(p=4t^2\\): force at 1 s?", answer: "8 N" },
        { prompt: "300 g gains 10 m/s in 3 s: force?", answer: "1 N" },
        { prompt: "20 N on 4 kg for 3 s from rest: speed?", answer: "15 m/s" },
      ],
      pyqExampleId: "b5916f1b-bfb5-4a7c-a1da-4898558ecf1f",
      traps: [
        {
          title: "Adding the components",
          body: "For \\(\\hat i+2\\hat j-2\\hat k\\) the size is 3, not 1. Square, add and take the root.",
        },
        {
          title: "Initial velocity",
          body: "\\(v=u+at\\). The value \\(at\\) alone leaves out the speed that the body already had.",
        },
        {
          title: "Change in mass",
          body: "For the balloon, the question asks for the mass to be added. Subtract the old mass from the new one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keplm-balance",
      name: "Bodies in equilibrium",
      intuition:
        "At rest or at constant velocity, the forces add to zero. So the forces up equal the forces down, and left equals right.",
      definition:
        "- If one force of a balanced set is removed, the net force of the others is equal and opposite to it: \\(a=\\dfrac{F_1}{M}\\) in size.\n" +
        "- Two equal strings, each at \\(\\theta\\) with the vertical: \\(2T\\cos\\theta=W\\).\n" +
        "- The top of a chain carries the chain and the load.\n" +
        "- A pull at angle \\(\\theta\\) above the ground reduces the push on the ground: \\(N=mg-F\\sin\\theta\\).",
      formula: {
        label: "Two equal strings",
        latex: "T=\\dfrac{W}{2\\cos\\theta}",
      },
      authoredExample: {
        prompt: "A 60 N sign hangs from two cables, each at \\(60^\\circ\\) with the vertical. Find the tension in each.",
        steps: [
          "\\(2T\\cos60^\\circ=60\\).",
        ],
        answer: "60 N",
      },
      selfCheckExample: {
        prompt: "A 50 kg box is pulled by 200 N at \\(30^\\circ\\) above the floor (\\(g=10\\)). Find the normal force.",
        steps: [
          "\\(N=500-200\\sin30^\\circ\\).",
        ],
        answer: "400 N",
      },
      practiceSet: [
        { prompt: "Six equal books in a pile, each of weight w: force on the lowest book from those above?", answer: "5w" },
        { prompt: "8 N is removed from a balanced 2 kg body: acceleration?", answer: "\\(4\\text{ m s}^{-2}\\)" },
        { prompt: "Vertical strings, two of them, load W: tension in each?", answer: "\\(\\dfrac W2\\)" },
        { prompt: "Pushing a roller instead of pulling: normal force?", answer: "larger than its weight" },
      ],
      pyqExampleId: "65634041-8573-4adb-b191-693bfff36288",
      traps: [
        {
          title: "Angle with the vertical or the ceiling",
          body: "With the vertical use \\(\\cos\\theta\\). If the angle is given with the horizontal, use \\(\\sin\\theta\\).",
        },
        {
          title: "Counting the coins",
          body: "Count only the coins above the one asked about. The coin itself does not press on itself.",
        },
        {
          title: "Direction after removing a force",
          body: "The body moves opposite to the force that was removed. KEAM's options give only the size.",
        },
      ],
    },
  ],
};
