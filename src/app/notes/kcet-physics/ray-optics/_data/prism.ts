import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_RY_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Prisms and Instruments",
  title: "Prisms and Instruments",
  oneLineDefinition:
    "How a prism turns light, and what a microscope and a telescope show.",
  whyItMatters:
    "6 questions, 2 from 2025 and 2 from 2024. Two equations solve every prism question here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpry-prism",
      name: "Refraction through a prism",
      intuition:
        "A ray is bent twice in a prism, both times towards the thick base. When it goes through evenly, with equal angles on both sides, it is turned the least.",
      definition:
        "- \\(r_1+r_2=A\\) and \\(\\delta=i+e-A\\).\n" +
        "- Least deviation: \\(i=e\\), \\(r_1=r_2=\\dfrac A2\\).\n" +
        "- \\(n=\\dfrac{\\sin\\dfrac{A+\\delta_m}2}{\\sin\\dfrac A2}\\).\n" +
        "- Thin prism: \\(\\delta=(n-1)A\\).\n" +
        "- On the graph of \\(\\delta\\) against \\(i\\) read the lowest point.",
      visualizationSlug: "jee-prism-min-deviation",
      formula: {
        label: "Least deviation",
        latex: "n=\\dfrac{\\sin\\dfrac{A+\\delta_m}{2}}{\\sin\\dfrac A2}",
      },
      authoredExample: {
        prompt: "A prism with \\(A=60^\\circ\\) has \\(\\delta_m=30^\\circ\\). Find \\(n\\) and the angle of incidence.",
        steps: [
          "\\(n=\\dfrac{\\sin45^\\circ}{\\sin30^\\circ}=\\sqrt2\\).",
          "\\(i=\\dfrac{A+\\delta_m}2\\).",
        ],
        answer: "\\(\\sqrt2\\) and \\(45^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A thin prism of \\(4^\\circ\\) has \\(n=1.5\\). Find the deviation.",
        steps: [
          "\\(0.5\\times4\\).",
        ],
        answer: "2°",
      },
      practiceSet: [
        { prompt: "A = 60°, least deviation: r?", answer: "30°" },
        { prompt: "i = 50°, e = 40°, A = 60°: δ?", answer: "30°" },
        { prompt: "Colour with the greatest deviation?", answer: "Violet" },
        { prompt: "r₁ = 20°, A = 45°: r₂?", answer: "25°" },
      ],
      pyqExampleId: "7d7ea559-bf77-4046-8d1a-b46cd15ea84a",
      traps: [
        {
          title: "Do not forget to subtract A",
          body: "\\(45^\\circ+45^\\circ=90^\\circ\\), and then \\(-60^\\circ\\). The option \\(45^\\circ\\) is only the angle of incidence.",
        },
        {
          title: "One goes up, the other goes down",
          body: "\\(r+r^1\\) is always \\(A\\). So if \\(r\\) grows by \\(t^2\\), \\(r^1\\) must fall by \\(t^2\\).",
        },
        {
          title: "Speed below c",
          body: "\\(2\\sqrt3\\times10^8\\) m/s is more than the speed of light and cannot be right. \\(\\dfrac{3\\times10^8}{\\sqrt3}=\\sqrt3\\times10^8\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpry-instruments",
      name: "Microscope and telescope",
      intuition:
        "Both instruments use two lenses. The first makes a real image inside the tube. The second is a simple magnifying glass with which you look at this image.",
      definition:
        "- Microscope: the objective gives a real, inverted, larger image. The eyepiece makes it larger still, and virtual.\n" +
        "- \\(m\\approx\\dfrac L{f_o}\\cdot\\dfrac{25\\text{ cm}}{f_e}\\). Both focal lengths are small.\n" +
        "- Telescope: \\(m=\\dfrac{f_o}{f_e}\\), length \\(f_o+f_e\\) (normal use).\n" +
        "- Its final image is virtual, inverted and magnified.\n" +
        "- A large objective collects more light.",
      formula: {
        label: "Telescope",
        latex: "m=\\dfrac{f_o}{f_e}",
      },
      authoredExample: {
        prompt: "A telescope has lenses of 120 cm and 4 cm. Find its magnification and its length in normal use.",
        steps: [
          "\\(\\dfrac{120}4\\) and \\(120+4\\).",
        ],
        answer: "30 and 124 cm",
      },
      selfCheckExample: {
        prompt: "Which of two lenses, 80 cm or 5 cm, should be the objective of a telescope?",
        steps: [
          "\\(f_o\\) must be large.",
        ],
        answer: "80 cm",
      },
      practiceSet: [
        { prompt: "Image by the objective of a microscope?", answer: "Real, inverted, larger" },
        { prompt: "Eyepiece with half the focal length: m of a telescope?", answer: "Doubled" },
        { prompt: "Near point of a normal eye?", answer: "25 cm" },
        { prompt: "Mirror telescope: which defect is absent?", answer: "Chromatic aberration" },
      ],
      pyqExampleId: "91e0e618-9d20-45dc-a53e-c94e06f90618",
      traps: [
        {
          title: "Objective or final image",
          body: "The 2025 question asks only for the objective: real and enlarged. The final image is virtual.",
        },
        {
          title: "Real or virtual",
          body: "You look into the eyepiece, so the last image is virtual. \"Real, inverted and magnified\" was printed for the telescope.",
        },
      ],
    },
  ],
};
