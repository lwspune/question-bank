import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WA_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Wave Equation, Superposition and Beats",
  title: "Wave Equation, Superposition and Beats",
  oneLineDefinition:
    "Reading a wave equation, using speed, frequency and wavelength, and adding two waves.",
  whyItMatters:
    "12 questions: 4 from KEAM Pharmacy and 8 from KEAM Engineering (all EASY). Compare the given equation with the standard one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwa-equation",
      name: "Speed, frequency and wavelength",
      intuition:
        "In one period the wave moves forward by one wavelength. All forms of the wave equation carry this fact.",
      definition:
        "- \\(v=f\\lambda=\\dfrac\\omega k\\), with \\(k=\\dfrac{2\\pi}{\\lambda}\\) and \\(\\omega=2\\pi f\\).\n" +
        "- \\(y=A\\sin2\\pi\\left(\\dfrac tT-\\dfrac x\\lambda\\right)\\) moves towards \\(+x\\). With a plus sign it moves towards \\(-x\\).\n" +
        "- In a new medium the frequency stays the same, and the speed and the wavelength change.\n" +
        "- Echo: the sound goes there and back, so distance \\(=\\dfrac{vt}{2}\\).",
      formula: {
        label: "Wave speed",
        latex: "v=f\\lambda=\\dfrac\\omega k",
      },
      authoredExample: {
        prompt: "For \\(y=0.02\\sin2\\pi(50t-0.5x)\\) (SI), find the wavelength and the speed.",
        steps: [
          "\\(\\dfrac1\\lambda=0.5\\), so \\(\\lambda=2\\) m.",
          "\\(f=50\\) Hz, \\(v=50\\times2\\).",
        ],
        answer: "2 m and 100 m/s",
      },
      selfCheckExample: {
        prompt: "An echo from a cliff is heard after 3 s. Sound travels at 340 m/s. How far is the cliff?",
        steps: [
          "\\(\\dfrac{340\\times3}{2}\\).",
        ],
        answer: "510 m",
      },
      practiceSet: [
        { prompt: "f = 500 Hz, λ = 0.6 m: speed?", answer: "300 m/s" },
        { prompt: "\\(y=A\\sin(6t-2x)\\): speed?", answer: "3 m/s" },
        { prompt: "Sound goes from air to water: frequency?", answer: "unchanged" },
        { prompt: "Sound goes from air to water: wavelength?", answer: "increases" },
      ],
      pyqExampleId: "5bf7f46e-bc66-4b9c-989b-2e3d1ec21b71",
      traps: [
        {
          title: "Number beside x",
          body: "If \\(2\\pi\\) is outside the bracket, the number beside \\(x\\) is \\(\\dfrac1\\lambda\\). If it is not, the number is \\(k=\\dfrac{2\\pi}{\\lambda}\\).",
        },
        {
          title: "Echo time",
          body: "Halve the time. Two hills: find each distance, then subtract, or halve the difference of the times.",
        },
        {
          title: "Order of the ratio",
          body: "Sound is slower in air, so its wavelength in air is smaller. The inverse ratio is also printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwa-superpose",
      name: "Superposition and beats",
      intuition:
        "Where waves meet, their displacements add with sign. Two nearly equal notes are sometimes in step and sometimes not, so the loudness rises and falls.",
      definition:
        "- Superposition: resultant displacement is the vector sum of the separate displacements. It holds for all kinds of waves.\n" +
        "- \\(y=a\\sin\\theta+b\\cos\\theta\\) has the amplitude \\(\\sqrt{a^2+b^2}\\).\n" +
        "- Beats per second \\(=|f_1-f_2|\\).\n" +
        "- After crossing, each wave goes on as if nothing had happened.",
      visualizationSlug: "cet-beats-envelope",
      formula: {
        label: "Beat frequency",
        latex: "f_b=|f_1-f_2|",
      },
      authoredExample: {
        prompt: "Two forks give 20 beats in 5 s. One has 256 Hz. What can the other be?",
        steps: [
          "\\(f_b=\\dfrac{20}{5}=4\\) Hz.",
        ],
        answer: "252 Hz or 260 Hz",
      },
      selfCheckExample: {
        prompt: "Find the amplitude of \\(y=6\\sin\\omega t+8\\cos\\omega t\\) cm.",
        steps: [
          "\\(\\sqrt{36+64}\\).",
        ],
        answer: "10 cm",
      },
      practiceSet: [
        { prompt: "340 Hz and 346 Hz: beats per second?", answer: "6" },
        { prompt: "Equal frequencies: beats?", answer: "none" },
        { prompt: "Two crests of 2 cm and 3 cm meet: height?", answer: "5 cm" },
        { prompt: "Crest 3 cm meets trough 3 cm: height?", answer: "0" },
      ],
      pyqExampleId: "9c9063fe-db37-4518-9d91-2ba273b0e23e",
      traps: [
        {
          title: "Beats in some seconds",
          body: "Divide the number of beats by the time before you use it.",
        },
        {
          title: "A factor outside the bracket",
          body: "In \\(c(\\sin\\theta+\\sqrt3\\cos\\theta)\\) the bracket has the amplitude 2. Multiply this by \\(c\\).",
        },
        {
          title: "Energy is not lost",
          body: "Waves that overlap do not destroy energy. It is only spread in another way.",
        },
      ],
    },
  ],
};
