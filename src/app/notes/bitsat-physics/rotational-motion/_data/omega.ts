import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_RO_OMEGA_NOTE: SubtopicNote = {
  subtopicName: "Centre of Mass and Angular Velocity",
  title: "Centre of Mass and Angular Velocity",
  oneLineDefinition:
    "Linking angle, angular velocity and time, including moving geometry.",
  whyItMatters:
    "2 questions, 1 of them EASY. Both come down to one line of calculus.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpro-angle",
      name: "Angular velocity by calculus",
      intuition:
        "Angular velocity is the rate of change of angle. So integrate it to get the angle turned, and differentiate a geometric relation to get it.",
      definition:
        "- \\(\\omega=\\dfrac{d\\theta}{dt}\\) and \\(\\alpha=\\dfrac{d\\omega}{dt}\\).\n" +
        "- Angle turned: \\(\\displaystyle \\theta=\\int\\omega\\,dt\\).\n" +
        "- The body is momentarily at rest when \\(\\omega=0\\). Use this to find the upper limit.\n" +
        "- For moving geometry, write a length in terms of \\(\\theta\\), then differentiate with respect to time.\n" +
        "- A chord of a circle at angle \\(\\phi\\) to a diameter of length \\(2r\\) has length \\(2r\\cos\\phi\\).",
      formula: {
        label: "Angle turned in a time T",
        latex: "\\theta=\\int_0^{T}\\omega(t)\\,dt",
      },
      authoredExample: {
        prompt: "A wheel has \\(\\omega=6t-3t^2\\) rad/s. Through what angle does it turn from \\(t=0\\) until it next stops?",
        steps: [
          "\\(\\omega=0\\) at \\(t=2\\) s.",
          "\\(\\displaystyle \\theta=\\int_0^2(6t-3t^2)\\,dt=\\left[3t^2-t^3\\right]_0^2\\).",
        ],
        answer: "\\(4\\) rad",
      },
      selfCheckExample: {
        prompt: "A rod of length \\(2\\) m leans on a wall with its foot at \\(x=2\\cos\\theta\\), where \\(\\theta\\) is its angle with the floor. The foot slides out at \\(1\\) m/s. Find the angular speed at \\(\\theta=30^\\circ\\).",
        steps: [
          "\\(\\dfrac{dx}{dt}=-2\\sin\\theta\\,\\dfrac{d\\theta}{dt}\\).",
          "\\(1=2\\times\\dfrac12\\times|\\omega|\\).",
        ],
        answer: "\\(1\\) rad/s",
      },
      practiceSet: [
        { prompt: "\\(\\theta=2t^2\\). \\(\\omega\\) at \\(t=3\\) s?", answer: "\\(12\\) rad/s" },
        { prompt: "\\(\\omega=10-2t\\). When is the body at rest?", answer: "\\(t=5\\) s" },
        { prompt: "\\(\\omega=4t\\). Angle in the first \\(3\\) s?", answer: "\\(18\\) rad" },
        { prompt: "\\(x=r\\sin\\theta\\). Find \\(\\dfrac{dx}{dt}\\).", answer: "\\(r\\cos\\theta\\,\\omega\\)" },
      ],
      pyqExampleId: "aabc56bc-6d62-4dfd-b5aa-e8ba7760db9e",
      traps: [
        {
          title: "Do not multiply omega by time",
          body: "When \\(\\omega\\) changes with time, \\(\\theta\\) is not \\(\\omega t\\). Integrate.",
        },
        {
          title: "Angle measured from which line",
          body: "In a geometry question, check whether the given angle is with the vertical or the horizontal. Sine and cosine swap.",
        },
        {
          title: "Stop time first",
          body: "Set \\(\\omega=0\\) to get the upper limit before you integrate. An arbitrary limit gives an expression that is not the angle asked for.",
        },
      ],
    },
  ],
};
