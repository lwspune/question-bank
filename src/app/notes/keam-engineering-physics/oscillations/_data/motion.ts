import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_OS_MOTION_NOTE: SubtopicNote = {
  subtopicName: "Displacement and Phase in SHM",
  title: "Displacement and Phase in SHM",
  oneLineDefinition:
    "How to recognise simple harmonic motion, the time to reach a point, and phase difference.",
  whyItMatters:
    "11 questions: 2 from KEAM Pharmacy and 9 from KEAM Engineering (5 from 2025). Change the time into an angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepos-condition",
      name: "Recognising simple harmonic motion",
      intuition:
        "A force that always pulls back to the centre, in proportion to the displacement, gives this motion. Repeating motion alone is not enough.",
      definition:
        "- \\(a=-\\omega^2x\\): proportional to \\(x\\) and opposite to it.\n" +
        "- Every SHM is periodic, but not every periodic motion is SHM. The turning of the earth is only periodic.\n" +
        "- \\(T=\\dfrac1f=\\dfrac{2\\pi}{\\omega}\\).\n" +
        "- Examples: mass on a spring, small swings of a pendulum, liquid in a U-tube, shadow of uniform circular motion on a diameter.",
      formula: {
        label: "Condition for SHM",
        latex: "a=-\\omega^2x",
      },
      authoredExample: {
        prompt: "A body has \\(a=-25x\\) in SI units. Find its angular frequency and period.",
        steps: [
          "\\(\\omega^2=25\\).",
          "\\(T=\\dfrac{2\\pi}{5}\\).",
        ],
        answer: "5 rad/s and \\(\\dfrac{2\\pi}{5}\\) s",
      },
      selfCheckExample: {
        prompt: "A heart beats 75 times in a minute. Find the period.",
        steps: [
          "\\(\\dfrac{60}{75}\\).",
        ],
        answer: "0.8 s",
      },
      practiceSet: [
        { prompt: "Is \\(a=-4x^3\\) SHM?", answer: "no" },
        { prompt: "Is \\(F=-8x\\) SHM?", answer: "yes" },
        { prompt: "Frequency for a period of 0.25 s?", answer: "4 Hz" },
        { prompt: "Direction of the acceleration in SHM?", answer: "towards the mean position" },
      ],
      pyqExampleId: "85b216b7-ff25-491e-9c12-bf8835aef368",
      traps: [
        {
          title: "The minus sign",
          body: "An acceleration along the displacement pushes the body away for ever. Without the minus sign it is not SHM.",
        },
        {
          title: "First power only",
          body: "\\(x^2\\) and \\(x^3\\) are not allowed, even with a minus sign.",
        },
        {
          title: "Beats per minute",
          body: "Divide 60 by the number to get the period. Dividing the other way gives the frequency, and it is printed too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepos-position",
      name: "Position and time",
      intuition:
        "The particle is the shadow of a point on a circle. So the time to reach a position is the same part of \\(T\\) as the angle is of a full turn.",
      definition:
        "- From the mean position: \\(x=A\\sin\\omega t\\). From the end: \\(x=A\\cos\\omega t\\).\n" +
        "- Centre to end: \\(\\dfrac T4\\).\n" +
        "- Centre to \\(\\dfrac A2\\): \\(\\dfrac{T}{12}\\). From \\(\\dfrac A2\\) to the end: \\(\\dfrac T6\\).\n" +
        "- Read \\(\\omega\\) as the number multiplied by \\(t\\).\n" +
        "- \\(x=a\\sin\\omega t+b\\cos\\omega t\\) has the amplitude \\(\\sqrt{a^2+b^2}\\).",
      visualizationSlug: "cet-shm-reference-circle",
      formula: {
        label: "Displacement",
        latex: "x=A\\sin\\dfrac{2\\pi t}{T}",
      },
      authoredExample: {
        prompt: "A particle starts at the mean position and first reaches \\(\\dfrac A2\\) after 1 s. Find its period.",
        steps: [
          "\\(\\sin\\omega t=\\dfrac12\\), so \\(\\omega t=\\dfrac\\pi6\\).",
          "\\(\\dfrac{2\\pi}{T}\\times1=\\dfrac\\pi6\\).",
        ],
        answer: "12 s",
      },
      selfCheckExample: {
        prompt: "For \\(x=3\\cos2\\pi t\\) (SI), find the displacement at \\(t=0.5\\) s.",
        steps: [
          "\\(3\\cos\\pi\\).",
        ],
        answer: "−3 m",
      },
      practiceSet: [
        { prompt: "Time from one end to the other?", answer: "\\(\\dfrac T2\\)" },
        { prompt: "Distance covered in one period?", answer: "\\(4A\\)" },
        { prompt: "\\(x=2\\sin5\\pi t\\): period?", answer: "0.4 s" },
        { prompt: "\\(x=A\\cos\\omega t\\) at \\(t=\\dfrac T4\\)?", answer: "0" },
      ],
      pyqExampleId: "042d53c7-cf6e-48c0-957f-94e6a60fedf4",
      traps: [
        {
          title: "Not in proportion to distance",
          body: "The particle is fast in the middle. It reaches half of the amplitude in much less than half of the quarter period.",
        },
        {
          title: "Starting point",
          body: "Use the sine for a start at the middle and the cosine for a start at an end. The wrong choice changes the time.",
        },
        {
          title: "Quarter, not half",
          body: "Centre to end is one quarter of the motion. \\(\\dfrac T2\\) takes the particle from end to end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepos-phase",
      name: "Phase difference",
      intuition:
        "The phase is the angle that tells where a particle is in its cycle. Two particles with different periods drift apart in phase.",
      definition:
        "- Phase after time \\(t\\): \\(\\dfrac{2\\pi t}{T}\\), plus the starting phase.\n" +
        "- Difference for two periods: \\(2\\pi t\\left(\\dfrac{1}{T_1}-\\dfrac{1}{T_2}\\right)\\).\n" +
        "- Remove whole turns of \\(2\\pi\\).\n" +
        "- \\(\\cos\\omega t=\\sin\\left(\\omega t+\\dfrac\\pi2\\right)\\), so sine and cosine differ by \\(\\dfrac\\pi2\\).",
      formula: {
        label: "Phase",
        latex: "\\phi=\\dfrac{2\\pi t}{T}",
      },
      authoredExample: {
        prompt: "Two pendulums with periods \\(T\\) and \\(\\dfrac{5T}{4}\\) start together. Find their phase difference when the slower one has completed one swing.",
        steps: [
          "In \\(\\dfrac{5T}{4}\\) the faster one makes \\(1\\dfrac14\\) swings.",
          "The extra \\(\\dfrac14\\) of \\(2\\pi\\) is the difference.",
        ],
        answer: "\\(\\dfrac\\pi2\\)",
      },
      selfCheckExample: {
        prompt: "Find the phase difference of \\(x_1=a\\sin\\left(\\omega t+\\dfrac\\pi6\\right)\\) and \\(x_2=a\\cos\\omega t\\).",
        steps: [
          "\\(x_2\\) has the phase \\(\\omega t+\\dfrac\\pi2\\) as a sine.",
        ],
        answer: "\\(\\dfrac\\pi3\\)",
      },
      practiceSet: [
        { prompt: "Phase gained in \\(\\dfrac T8\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "Phase difference of opposite motion?", answer: "\\(\\pi\\)" },
        { prompt: "Phase difference of velocity and displacement?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "Phase difference of acceleration and displacement?", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "f6a6e617-edc2-4955-b603-824e30cd1d41",
      traps: [
        {
          title: "Whole turns do not count",
          body: "\\(5\\pi\\) and \\(\\pi\\) are the same phase. Subtract \\(2\\pi\\) until the value is less than \\(2\\pi\\).",
        },
        {
          title: "Make both functions sines",
          body: "You cannot read the difference until both are of one kind.",
        },
      ],
    },
  ],
};
