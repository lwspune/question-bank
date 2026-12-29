import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WO_POLAR_NOTE: SubtopicNote = {
  subtopicName: "Polarisation",
  title: "Polarisation",
  oneLineDefinition:
    "Proof that light is transverse, Brewster's angle, polaroids and Malus's law.",
  whyItMatters:
    "8 questions: 1 from KEAM Pharmacy and 7 from KEAM Engineering (5 from 2025). At Brewster's angle the reflected and refracted rays are at right angles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwo-brewster",
      name: "Polarisation and Brewster's law",
      intuition:
        "Only a transverse wave has a direction of vibration that can be chosen. So polarisation proves that light is transverse.",
      definition:
        "- Interference and diffraction happen for all waves. Polarisation only for transverse ones.\n" +
        "- Brewster's law: \\(\\tan i_B=\\mu\\). The reflected light is fully plane polarised.\n" +
        "- At this angle \\(i_B+r=90^\\circ\\).\n" +
        "- For light going into a denser medium \\(\\mu>1\\), so \\(i_B\\) is above \\(45^\\circ\\).\n" +
        "- Light can also be polarised by scattering and by polaroids.",
      visualizationSlug: "neet-brewster-angle",
      formula: {
        label: "Brewster's law",
        latex: "\\tan i_B=\\mu,\\qquad r=90^\\circ-i_B",
      },
      authoredExample: {
        prompt: "Light falls from air on a liquid at \\(53^\\circ\\), and the reflected light is fully polarised (\\(\\tan53^\\circ=\\dfrac43\\)). Find \\(\\mu\\) and the angle of refraction.",
        steps: [
          "\\(\\mu=\\tan53^\\circ\\).",
          "\\(90^\\circ-53^\\circ\\).",
        ],
        answer: "\\(\\dfrac43\\) and \\(37^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Find Brewster's angle for a medium with \\(\\mu=\\sqrt3\\).",
        steps: [
          "\\(\\tan i_B=\\sqrt3\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Angle between the reflected and refracted rays at Brewster's angle?", answer: "\\(90^\\circ\\)" },
        { prompt: "Can sound in air be polarised?", answer: "no" },
        { prompt: "Larger \\(\\mu\\): Brewster's angle?", answer: "larger" },
        { prompt: "Phenomenon that proves light is transverse?", answer: "polarisation" },
      ],
      pyqExampleId: "cbbb9fee-421b-45b9-ab89-85072697e071",
      traps: [
        {
          title: "Incidence or refraction",
          body: "\\(\\tan i_B=\\mu\\) gives the angle of incidence. If the angle of refraction is asked, subtract from \\(90^\\circ\\).",
        },
        {
          title: "Not proved by interference",
          body: "Interference and diffraction prove the wave nature, but not that the wave is transverse.",
        },
        {
          title: "Range of the angle",
          body: "\\(\\mu\\) above 1 means a tangent above 1. KEAM's key takes the range from \\(45^\\circ\\) to \\(90^\\circ\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwo-malus",
      name: "Polaroids and Malus's law",
      intuition:
        "A polaroid lets through only the part of the vibration along its axis. The amplitude falls with the cosine, so the intensity falls with its square.",
      definition:
        "- Unpolarised light through one polaroid: half of the intensity.\n" +
        "- Second polaroid at an angle \\(\\theta\\): \\(I=I_0\\cos^2\\theta\\).\n" +
        "- Crossed (\\(90^\\circ\\)): no light.\n" +
        "- Sunglasses with polaroids reduce the intensity and the glare from surfaces.",
      visualizationSlug: "jee-malus-polaroids",
      formula: {
        label: "Malus's law",
        latex: "I=I_0\\cos^2\\theta",
      },
      authoredExample: {
        prompt: "Polarised light of intensity \\(I_0\\) meets a polaroid at \\(60^\\circ\\) to its plane. Find the transmitted intensity and the fall.",
        steps: [
          "\\(\\cos^260^\\circ=\\dfrac14\\).",
        ],
        answer: "\\(\\dfrac{I_0}{4}\\), a fall of \\(\\dfrac{3I_0}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Unpolarised light of \\(80\\ W\\,m^{-2}\\) passes two polaroids at \\(30^\\circ\\) to each other. Find the final intensity.",
        steps: [
          "After the first: 40.",
          "\\(40\\times\\dfrac34\\).",
        ],
        answer: "\\(30\\ W\\,m^{-2}\\)",
      },
      practiceSet: [
        { prompt: "Two polaroids at 90°: light?", answer: "none" },
        { prompt: "Two parallel polaroids, light I₀ after the first?", answer: "\\(I_0\\)" },
        { prompt: "\\(\\cos^2 30^\\circ\\)?", answer: "\\(\\dfrac34\\)" },
        { prompt: "Unpolarised light, one polaroid turned: intensity?", answer: "unchanged" },
      ],
      pyqExampleId: "87325a8c-ea22-4f4f-a90b-d45fdf2ca7ca",
      traps: [
        {
          title: "Change or value",
          body: "Read whether the transmitted intensity or its change is asked. At \\(45^\\circ\\) they happen to be equal.",
        },
        {
          title: "The first half",
          body: "Halve the intensity only at the first polaroid and only for unpolarised light. If \\(I_0\\) is given after the first, do not halve again.",
        },
      ],
    },
  ],
};
