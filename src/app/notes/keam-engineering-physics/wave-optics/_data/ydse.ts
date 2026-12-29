import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WO_YDSE_NOTE: SubtopicNote = {
  subtopicName: "Young's Double Slit Experiment",
  title: "Young's Double Slit Experiment",
  oneLineDefinition:
    "Fringe width and how it changes with wavelength, distance and slit separation.",
  whyItMatters:
    "11 questions: 3 from KEAM Pharmacy and 8 from KEAM Engineering (3 from 2025). Write the fringe width formula and cancel what is fixed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwo-width",
      name: "Fringe width",
      intuition:
        "A bright band appears where the paths from the slits differ by a whole number of wavelengths. A longer wave or a more distant screen spreads the bands.",
      definition:
        "- \\(\\beta=\\dfrac{\\lambda D}{d}\\). Bright and dark fringes have the same width.\n" +
        "- Angular width \\(\\dfrac\\lambda d\\). It does not depend on \\(D\\).\n" +
        "- \\(\\beta\\propto\\lambda\\): red widest, then green, then blue.\n" +
        "- \\(n\\)th bright fringe at \\(n\\beta\\), \\(n\\)th dark fringe at \\(\\left(n-\\dfrac12\\right)\\beta\\).\n" +
        "- In water: \\(\\beta\\) becomes \\(\\dfrac\\beta n\\).",
      visualizationSlug: "cet-ydse-fringe-width",
      formula: {
        label: "Fringe width",
        latex: "\\beta=\\dfrac{\\lambda D}{d}",
      },
      authoredExample: {
        prompt: "The screen is 1.5 m away. A change from 450 nm to 600 nm widens the fringes by 0.45 mm. Find the slit separation.",
        steps: [
          "\\(d=\\dfrac{D\\,\\Delta\\lambda}{\\Delta\\beta}=\\dfrac{1.5\\times150\\times10^{-9}}{0.45\\times10^{-3}}\\).",
        ],
        answer: "0.5 mm",
      },
      selfCheckExample: {
        prompt: "The fringe width is 0.8 mm for 400 nm. Find it for 700 nm with the same set up.",
        steps: [
          "\\(0.8\\times\\dfrac74\\).",
        ],
        answer: "1.4 mm",
      },
      practiceSet: [
        { prompt: "D doubled: fringe width?", answer: "doubled" },
        { prompt: "d doubled: fringe width?", answer: "halved" },
        { prompt: "D doubled: angular width?", answer: "unchanged" },
        { prompt: "Set up placed in water: fringe width?", answer: "smaller" },
      ],
      pyqExampleId: "188d6e9a-b765-4c17-a133-8345ac4c91f0",
      traps: [
        {
          title: "Change of width or width",
          body: "If the increase of \\(\\beta\\) is given, use the change of \\(\\lambda\\) with it. Do not mix a change with a full value.",
        },
        {
          title: "Slit separation is below",
          body: "Halving \\(d\\) doubles the fringe width and the angular separation.",
        },
        {
          title: "Extra data",
          body: "If only \\(\\lambda\\) changes, the values of \\(D\\) and \\(d\\) in the stem are not needed.",
        },
      ],
    },
  ],
};
