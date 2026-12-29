import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WO_INTERFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Huygens Principle and Interference",
  title: "Huygens Principle and Interference",
  oneLineDefinition:
    "Wavefronts, optical path, coherent sources, and intensity where waves meet.",
  whyItMatters:
    "10 questions: 1 from KEAM Pharmacy and 9 from KEAM Engineering (all EASY). Take roots first: amplitudes add, not intensities.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwo-huygens",
      name: "Wavefronts, reflection and optical path",
      intuition:
        "Each point of a wave acts as a small new source. The next position of the wave is the surface that touches all the small waves.",
      definition:
        "- Wavefront: a surface of constant phase. Rays are perpendicular to it.\n" +
        "- Secondary wavelets spread in all directions.\n" +
        "- Shapes: point source spherical, line source cylindrical, distant source plane.\n" +
        "- Optical path \\(=n\\times\\) length. Equal optical paths take equal times.\n" +
        "- Reflection from a denser medium: phase change \\(\\pi\\). From a rarer medium: none. Frequency never changes.",
      formula: {
        label: "Optical path",
        latex: "n_1l_1=n_2l_2",
      },
      authoredExample: {
        prompt: "How long is a path in glass (\\(n=1.6\\)) that equals 80 cm in air?",
        steps: [
          "\\(\\dfrac{80}{1.6}\\).",
        ],
        answer: "50 cm",
      },
      selfCheckExample: {
        prompt: "Light goes through 3 cm of a medium with \\(n=\\dfrac43\\). Find the optical path.",
        steps: [
          "\\(\\dfrac43\\times3\\).",
        ],
        answer: "4 cm",
      },
      practiceSet: [
        { prompt: "Angle between a ray and its wavefront?", answer: "\\(90^\\circ\\)" },
        { prompt: "Wavefront of light from a star at the earth?", answer: "plane" },
        { prompt: "Phase change at a glass surface for light from air?", answer: "\\(\\pi\\)" },
        { prompt: "Phase change on refraction?", answer: "none" },
      ],
      pyqExampleId: "20436083-7bf2-4725-84e7-e96ee8c9a744",
      traps: [
        {
          title: "Shorter in the medium",
          body: "An equal optical path is shorter in glass than in air. A value above the length in air is wrong.",
        },
        {
          title: "Rarer or denser",
          body: "The change of \\(\\pi\\) comes only from a denser medium. The option with \\(\\pi\\) is there for the other case.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwo-intensity",
      name: "Coherence and intensity",
      intuition:
        "Two waves in step help each other, and two in opposite step cancel. For a steady pattern the difference of phase must not change with time.",
      definition:
        "- Sustained interference needs two coherent sources: constant phase difference, same frequency.\n" +
        "- \\(I=I_1+I_2+2\\sqrt{I_1I_2}\\cos\\phi\\).\n" +
        "- Equal sources: from \\(4I_0\\) to 0.\n" +
        "- \\(\\dfrac{I_{max}}{I_{min}}=\\dfrac{(a_1+a_2)^2}{(a_1-a_2)^2}\\), with \\(\\dfrac{a_1}{a_2}=\\sqrt{\\dfrac{I_1}{I_2}}\\).\n" +
        "- In interference and diffraction energy is only moved from dark to bright places.",
      formula: {
        label: "Greatest to least intensity",
        latex: "\\dfrac{I_{max}}{I_{min}}=\\left(\\dfrac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2",
      },
      authoredExample: {
        prompt: "Two waves have intensities in the ratio \\(4:1\\). Find \\(I_{max}:I_{min}\\).",
        steps: [
          "Amplitudes \\(2:1\\).",
          "\\(\\dfrac{3^2}{1^2}\\).",
        ],
        answer: "\\(9:1\\)",
      },
      selfCheckExample: {
        prompt: "Two equal coherent sources of intensity \\(I_0\\) meet with a phase difference of \\(60^\\circ\\). Find the intensity.",
        steps: [
          "\\(2I_0+2I_0\\times\\dfrac12\\).",
        ],
        answer: "\\(3I_0\\)",
      },
      practiceSet: [
        { prompt: "Equal amplitudes, opposite phase: resultant?", answer: "zero" },
        { prompt: "Two separate lamps: steady fringes?", answer: "no" },
        { prompt: "Amplitudes 3:1: ratio of the intensities?", answer: "\\(9:1\\)" },
        { prompt: "Amplitudes 3:1: greatest to least intensity?", answer: "\\(4:1\\)" },
      ],
      pyqExampleId: "ed19d266-bf69-44fc-bc5e-d73ea4e1e4e2",
      traps: [
        {
          title: "Intensity or amplitude given",
          body: "Take the square root only if intensities are given.",
        },
        {
          title: "Twice or four times",
          body: "Two equal waves in step have double the amplitude, so 4 times the intensity. \\(2I_0\\) is the average.",
        },
        {
          title: "Coherent and single",
          body: "One coherent source is not enough. The option with a single source leaves out the second wave.",
        },
      ],
    },
  ],
};
