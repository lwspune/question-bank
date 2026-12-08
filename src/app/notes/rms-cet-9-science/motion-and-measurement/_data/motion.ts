import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_MM_MOTION_NOTE: SubtopicNote = {
  subtopicName: "Motion and Measurement",
  title: "Motion and Measurement",
  oneLineDefinition:
    "Units change by fixed factors (km/h to m/s is times 5/18, a dyne is a hundred-thousandth of a newton), and motion is read through speed, acceleration, the time period of a pendulum and graphs.",
  whyItMatters:
    "All six questions of the chapter are on this page: two on units (a speed in km/h to m/s, the dyne), two on the time period of a pendulum, and one each on the sign of acceleration and on what a graph is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9mmmo-units",
      name: "Changing units",
      intuition:
        "One kilometre is 1000 metres and one hour is 3600 seconds, so a speed in km/h turns into m/s by multiplying by 1000 and dividing by 3600, which is the same as multiplying by 5/18. The CGS units (centimetre, gram, second) are smaller than the SI units (metre, kilogram, second), so a CGS unit is always a small power of ten of the SI one.",
      definition:
        "- **km/h to m/s**: multiply by \\(\\frac{5}{18}\\). **m/s to km/h**: multiply by \\(\\frac{18}{5}\\).\n" +
        "- **SI** units: metre, kilogram, second; force in **newton** (N) \\(= 1\\ \\text{kg m/s}^2\\).\n" +
        "- **CGS** units: centimetre, gram, second; force in **dyne** \\(= 1\\ \\text{g cm/s}^2\\).\n" +
        "- \\(1\\ \\text{g} = 10^{-3}\\) kg and \\(1\\ \\text{cm} = 10^{-2}\\) m, so \\(1\\ \\text{N} = 10^{5}\\) dyne.",
      formula: {
        label: "Speed in m/s",
        latex: "v\\ (\\text{m/s}) = v\\ (\\text{km/h}) \\times \\frac{5}{18}",
        symbols: [],
      },
      authoredExample: {
        prompt: "A car runs at 36 km/h. Write its speed in m/s.",
        steps: [
          "\\(36 \\times \\frac{5}{18} = 2 \\times 5\\).",
          "\\(= 10\\) m/s.",
        ],
        answer: "10 m/s",
      },
      selfCheckExample: {
        prompt: "How many dynes make 3 newtons?",
        steps: ["One newton is \\(10^{5}\\) dyne."],
        answer: "\\(3 \\times 10^{5}\\) dyne",
      },
      practiceSet: [
        { prompt: "Write 108 km/h in m/s.", answer: "30 m/s" },
        { prompt: "Write 20 m/s in km/h.", answer: "72 km/h" },
        { prompt: "What is the SI unit of force?", answer: "Newton" },
        { prompt: "Write 500 g in kilograms.", answer: "0.5 kg" },
      ],
      pyqExampleId: "e8a25128-2f60-4a91-b8c1-cead0e4bc23b",
      traps: [
        {
          title: "Using 18/5 the wrong way",
          body: "Going from km/h to m/s the number must get SMALLER, because a metre is so much shorter than a kilometre. If your answer grew, you used the wrong fraction.",
        },
        {
          title: "Power of ten sign",
          body: "A dyne is the smaller unit, so writing it in newtons needs a NEGATIVE power of ten. Check the sign before picking an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9mmmo-motion",
      name: "Pendulum, acceleration and graphs",
      intuition:
        "A pendulum is a clock because each swing takes the same time; count the swings in a known time and divide. Acceleration tells how fast the velocity changes, and since it has a direction it can speed you up, slow you down, or be nothing at all.",
      definition:
        "- **Time period** of a pendulum: the time for **one** complete oscillation, in seconds. It depends on the length of the string, not on the mass of the bob.\n" +
        "- **Uniform motion**: equal distances in equal times along a straight line. **Non-uniform**: unequal distances in equal times.\n" +
        "- **Acceleration** is a **vector**: it can be **positive** (speeding up), **negative** (slowing down, called retardation) or **zero** (constant velocity).\n" +
        "- A **graph** is a picture of how two related quantities change together. A distance-time graph of uniform motion is a **straight line**.",
      formula: {
        label: "Time period",
        latex: "T = \\frac{\\text{total time}}{\\text{number of oscillations}}",
        symbols: [],
      },
      authoredExample: {
        prompt: "A pendulum makes 16 oscillations in 32 seconds. Find its time period.",
        steps: [
          "\\(T = \\frac{32}{16}\\).",
          "\\(= 2\\) s.",
        ],
        answer: "2 s",
      },
      selfCheckExample: {
        prompt: "A bus brakes from 20 m/s to rest. Is its acceleration positive, negative or zero?",
        steps: ["The velocity is falling."],
        answer: "Negative (retardation)",
      },
      practiceSet: [
        { prompt: "A pendulum has a time period of 1.5 s. How long do 40 oscillations take?", answer: "60 s" },
        { prompt: "What is the acceleration of a car moving at a steady 60 km/h on a straight road?", answer: "Zero" },
        { prompt: "What shape is the distance-time graph of uniform motion?", answer: "A straight line" },
        { prompt: "Does a heavier bob change the time period of a pendulum of the same length?", answer: "No" },
      ],
      pyqExampleId: "3c0442f8-652c-454f-8d6b-63de5fbb6411",
      traps: [
        {
          title: "Dividing the wrong way round",
          body: "Number of oscillations divided by time gives oscillations per second (the frequency), not the time period. Time goes on top.",
        },
        {
          title: "Acceleration is not always speeding up",
          body: "Slowing down is acceleration too, only with a minus sign. Do not assume one sign for every case.",
        },
      ],
    },
  ],
};
