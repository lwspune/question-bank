import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WA_STANDING_NOTE: SubtopicNote = {
  subtopicName: "Standing Waves in Strings and Pipes",
  title: "Standing Waves in Strings and Pipes",
  oneLineDefinition:
    "Nodes, loops and harmonics of a fixed string, an open pipe and a closed pipe.",
  whyItMatters:
    "13 questions: 4 from KEAM Pharmacy and 9 from KEAM Engineering (3 of them MODERATE). Draw the loops first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwa-string",
      name: "Standing waves on a string",
      intuition:
        "A fixed end cannot move, so it is a node. Only those waves fit whose half wavelength goes a whole number of times into the length.",
      definition:
        "- \\(n\\)th harmonic: \\(n\\) loops, \\(n\\) antinodes, \\(n+1\\) nodes, \\(L=\\dfrac{n\\lambda}{2}\\).\n" +
        "- \\(f_n=\\dfrac{1}{2L}\\,n\\sqrt{\\dfrac T\\mu}\\), so \\(f\\propto\\dfrac1L\\) for the same tension.\n" +
        "- Distance between neighbouring nodes \\(=\\dfrac\\lambda2\\).\n" +
        "- \\(y=2A\\sin kx\\cos\\omega t\\) is a standing wave.\n" +
        "- String cut into segments: \\(\\dfrac1n=\\dfrac{1}{n_1}+\\dfrac{1}{n_2}+\\dots\\)",
      visualizationSlug: "cet-standing-wave-modes",
      formula: {
        label: "Fixed string",
        latex: "f_n=\\dfrac{1}{2L}\\,n\\sqrt{\\dfrac T\\mu}",
      },
      authoredExample: {
        prompt: "A standing wave is \\(y=4\\sin\\dfrac{\\pi x}{5}\\cos40\\pi t\\) with \\(x\\) in cm. Find the distance between neighbouring nodes.",
        steps: [
          "\\(\\dfrac{2\\pi}{\\lambda}=\\dfrac\\pi5\\), so \\(\\lambda=10\\) cm.",
        ],
        answer: "5 cm",
      },
      selfCheckExample: {
        prompt: "A string of 60 cm gives 200 Hz. What length gives 300 Hz under the same tension?",
        steps: [
          "\\(L\\propto\\dfrac1f\\).",
        ],
        answer: "40 cm",
      },
      practiceSet: [
        { prompt: "Loops in the 5th harmonic?", answer: "5" },
        { prompt: "Nodes in the 2nd harmonic?", answer: "3" },
        { prompt: "Fundamental wavelength for L = 0.4 m?", answer: "0.8 m" },
        { prompt: "Length halved: fundamental frequency?", answer: "doubled" },
      ],
      pyqExampleId: "baef7726-0061-427e-949b-6c18ef5bb6cf",
      traps: [
        {
          title: "Count the ends",
          body: "Both ends are nodes, so nodes are one more than antinodes.",
        },
        {
          title: "Half a wavelength between nodes",
          body: "\\(\\lambda=\\dfrac{2\\pi}{k}\\) is twice the distance between nodes. Give what is asked.",
        },
        {
          title: "Frequencies of the parts",
          body: "The lengths add, and each length goes with \\(\\dfrac1f\\). So the inverse frequencies add, not the frequencies.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwa-pipes",
      name: "Organ pipes",
      intuition:
        "Air moves freely at an open end and cannot move at a closed end. So an open pipe holds half waves, and a closed pipe holds an odd number of quarter waves.",
      definition:
        "- Open: \\(f_n=\\dfrac{nv}{2L}\\), all harmonics. \\(\\lambda_n=\\dfrac{2L}n\\).\n" +
        "- Closed: \\(f_n=\\dfrac{nv}{4L}\\) with \\(n=1,3,5,\\dots\\) only.\n" +
        "- Same length: fundamental of the open pipe is twice that of the closed pipe.\n" +
        "- Third harmonic of the closed pipe \\(=\\dfrac{3v}{4L}\\). It is the first overtone.\n" +
        "- Rod clamped at its middle: both ends are antinodes, so \\(L=\\dfrac\\lambda2\\) and \\(v=2Lf\\).",
      visualizationSlug: "cet-pipe-modes",
      formula: {
        label: "Fundamentals",
        latex: "f_{open}=\\dfrac{v}{2L},\\qquad f_{closed}=\\dfrac{v}{4L}",
      },
      authoredExample: {
        prompt: "An open pipe has a fundamental of 240 Hz. One end is closed. Find the new fundamental and the third harmonic.",
        steps: [
          "Fundamental: half of 240.",
          "Third harmonic: \\(3\\times120\\).",
        ],
        answer: "120 Hz and 360 Hz",
      },
      selfCheckExample: {
        prompt: "Find the length of a closed pipe with a fundamental of 85 Hz (\\(v=340\\) m/s).",
        steps: [
          "\\(\\dfrac{340}{4\\times85}\\).",
        ],
        answer: "1 m",
      },
      practiceSet: [
        { prompt: "Open pipe, L = 0.5 m, v = 340 m/s: fundamental?", answer: "340 Hz" },
        { prompt: "Second harmonic of a closed pipe?", answer: "absent" },
        { prompt: "First overtone of an open pipe?", answer: "second harmonic" },
        { prompt: "Equal fundamentals: ratio of lengths, open to closed?", answer: "\\(2:1\\)" },
      ],
      pyqExampleId: "8db69fb7-23b1-4019-a05a-cf72d33783e5",
      traps: [
        {
          title: "Harmonic and overtone",
          body: "In a closed pipe the first overtone is the third harmonic. In an open pipe it is the second.",
        },
        {
          title: "Two or four",
          body: "\\(\\dfrac{v}{2L}\\) is open and \\(\\dfrac{v}{4L}\\) is closed. Both are among the options for the lowest note.",
        },
        {
          title: "Wavelength ratio",
          body: "Higher modes have shorter wavelengths, so for modes 1 and 2 the larger number comes first.",
        },
      ],
    },
  ],
};
