import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_WO_INTERFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Interference and Diffraction",
  title: "Interference and Diffraction",
  oneLineDefinition:
    "Fringes of two slits, brightness at a point, and the pattern of one slit.",
  whyItMatters:
    "5 questions, 3 from 2022. Turn a distance on the screen into a phase first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpwo-ydse",
      name: "Young's double slit",
      intuition:
        "Light from two slits meets on the screen. Where crest meets crest it is bright, and where crest meets trough it is dark. A longer wave needs more room, so its fringes are wider.",
      definition:
        "- \\(\\beta=\\dfrac{\\lambda D}d\\).\n" +
        "- Bright: path difference \\(n\\lambda\\). Dark: \\(\\left(n-\\dfrac12\\right)\\lambda\\).\n" +
        "- Phase \\(\\phi=\\dfrac{2\\pi}\\lambda\\times\\) path difference \\(=2\\pi\\dfrac x\\beta\\).\n" +
        "- Equal slits: \\(I=4I_0\\cos^2\\dfrac\\phi2\\), greatest \\(4I_0\\).\n" +
        "- Number of maxima: all whole \\(n\\) with \\(|n|<\\dfrac d\\lambda\\), on both sides, and the centre.\n" +
        "- In water: \\(\\beta\\) is divided by \\(n\\).",
      visualizationSlug: "cet-ydse-fringe-width",
      formula: {
        label: "Intensity at a point",
        latex: "I=4I_0\\cos^2\\left(\\dfrac{\\pi x}{\\beta}\\right)",
      },
      authoredExample: {
        prompt: "Each slit alone gives \\(I_0\\). Find the intensity at a distance of \\(\\dfrac\\beta4\\) from the central maximum.",
        steps: [
          "\\(\\phi=2\\pi\\times\\dfrac14=90^\\circ\\).",
          "\\(4I_0\\cos^245^\\circ\\).",
        ],
        answer: "\\(2I_0\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\lambda=500\\) nm, \\(D=2\\) m and \\(d=0.5\\) mm. Find the fringe width.",
        steps: [
          "\\(\\dfrac{5\\times10^{-7}\\times2}{5\\times10^{-4}}\\).",
        ],
        answer: "2 mm",
      },
      practiceSet: [
        { prompt: "Slits twice as far apart: fringe width?", answer: "Half" },
        { prompt: "Path difference 3λ/2: bright or dark?", answer: "Dark" },
        { prompt: "Largest number of maxima for d = 4.5λ?", answer: "9" },
        { prompt: "Phase for path λ/6?", answer: "60°" },
      ],
      pyqExampleId: "f798d57a-11a4-4c84-ba2b-8d95853d42d9",
      traps: [
        {
          title: "Four times, then the cosine",
          body: "The centre has \\(8\\times10^{-2}\\), and it was printed. At \\(\\dfrac\\beta3\\) the factor \\(\\cos^260^\\circ=\\dfrac14\\) brings it back to \\(2\\times10^{-2}\\).",
        },
        {
          title: "Count both sides",
          body: "\\(\\dfrac d\\lambda=2.5\\) gives \\(n=1,2\\) on each side and one in the centre: \\(2+2+1=5\\). If you forget the centre you get 4.",
        },
        {
          title: "Red against violet",
          body: "About 800 nm against 400 nm: twice as wide. No slit distance is needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpwo-diffraction",
      name: "Diffraction",
      intuition:
        "Light bends a little round corners. Behind a very narrow slit it spreads out. The light from different parts of the slit then works against itself in some directions, and these are dark.",
      definition:
        "- One slit of width \\(a\\): dark at \\(a\\sin\\theta=n\\lambda\\).\n" +
        "- Bright band in the middle: width \\(\\dfrac{2\\lambda D}a\\), twice as wide as the others.\n" +
        "- Side bands get weaker and weaker.\n" +
        "- Narrow slit: wide pattern.\n" +
        "- Colours of a CD: diffraction by its close tracks.",
      formula: {
        label: "Central band",
        latex: "w=\\dfrac{2\\lambda D}{a}",
      },
      authoredExample: {
        prompt: "Light of 600 nm passes a slit of 0.3 mm. The screen is 1.5 m away. Find the width of the central band.",
        steps: [
          "\\(\\dfrac{2\\times6\\times10^{-7}\\times1.5}{3\\times10^{-4}}\\).",
        ],
        answer: "6 mm",
      },
      selfCheckExample: {
        prompt: "The slit is made half as wide. What happens to the central band?",
        steps: [
          "\\(w\\propto\\dfrac1a\\).",
        ],
        answer: "Twice as wide",
      },
      practiceSet: [
        { prompt: "Blue in place of red: central band?", answer: "Narrower" },
        { prompt: "Angle of the first dark band for a = 2λ?", answer: "30°" },
        { prompt: "Do double-slit fringes have equal width?", answer: "Yes" },
        { prompt: "Why does sound bend round doors more than light?", answer: "Its wavelength is larger" },
      ],
      pyqExampleId: "09ad69dc-4ec5-4786-a934-9c22d9436acd",
      traps: [
        {
          title: "Bands on the side are not equally bright",
          body: "In diffraction they become weaker. Equal bright fringes belong to the double slit.",
        },
        {
          title: "Diffraction or interference",
          body: "Soap films and oil show colours by interference. A CD has fine tracks, so the answer is diffraction.",
        },
      ],
    },
  ],
};
