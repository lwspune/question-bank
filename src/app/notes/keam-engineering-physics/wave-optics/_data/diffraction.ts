import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WO_DIFFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Diffraction",
  title: "Diffraction",
  oneLineDefinition:
    "Single slit pattern, when diffraction is seen, and the limit of ray optics.",
  whyItMatters:
    "6 questions: 1 from KEAM Pharmacy and 5 from KEAM Engineering (4 of them EASY). A narrow slit gives a wide pattern.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwo-slit",
      name: "Single slit and Fresnel distance",
      intuition:
        "Light spreads after a narrow opening. The spread is large when the opening is about as wide as the wavelength.",
      definition:
        "- Minima: \\(a\\sin\\theta=n\\lambda\\).\n" +
        "- Central maximum: angular width \\(\\dfrac{2\\lambda}{a}\\), width on the screen \\(\\dfrac{2\\lambda D}{a}\\). Each side is half of it.\n" +
        "- The central band is twice as wide as the others.\n" +
        "- Fresnel distance \\(z_F=\\dfrac{a^2}{\\lambda}\\): up to here ray optics is a good approximation.",
      formula: {
        label: "First minimum",
        latex: "a\\sin\\theta=\\lambda",
      },
      authoredExample: {
        prompt: "The first minimum for light of 600 nm is at \\(30^\\circ\\). Find the slit width.",
        steps: [
          "\\(a=\\dfrac{600\\times10^{-9}}{0.5}\\).",
        ],
        answer: "1.2 \\(\\mu m\\)",
      },
      selfCheckExample: {
        prompt: "Up to what distance is ray optics good for an opening of 3 mm and light of 500 nm?",
        steps: [
          "\\(\\dfrac{9\\times10^{-6}}{5\\times10^{-7}}\\).",
        ],
        answer: "18 m",
      },
      practiceSet: [
        { prompt: "Slit width doubled: angular width of the centre?", answer: "halved" },
        { prompt: "Red in place of blue: central band?", answer: "wider" },
        { prompt: "Opening doubled: Fresnel distance?", answer: "4 times" },
        { prompt: "Slit much wider than the wavelength: spreading?", answer: "very small" },
      ],
      pyqExampleId: "c7d4e1e8-7097-4af2-89bb-0019e8af8d37",
      traps: [
        {
          title: "Half or full width",
          body: "\\(\\dfrac{\\lambda D}{a}\\) is the distance from the centre to the first minimum. The full band is twice this. One KEAM key gave the half width, because the full one was not printed.",
        },
        {
          title: "Minimum, not maximum",
          body: "\\(a\\sin\\theta=n\\lambda\\) gives dark places for one slit. For two slits the same form gives bright ones.",
        },
        {
          title: "Comparable",
          body: "\"Much smaller\" is not the usual condition. The slit should be of the order of the wavelength.",
        },
      ],
    },
  ],
};
