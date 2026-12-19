import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_WO_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Reflection of Plane Waves",
  title: "Reflection and Refraction by Huygens' Principle",
  oneLineDefinition:
    "Using secondary wavelets, a plane wavefront striking a surface gives a reflected wavefront at the same angle (i = r) and a refracted wavefront obeying sin i/sin r = v₁/v₂ = μ, so Huygens' theory proves both laws.",
  whyItMatters:
    "1 question, a 2025 long answer: define a wavefront and secondary wavelets, and verify the law of reflection by Huygens' theory. The refraction proof follows the same steps and is worth learning beside it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpwo-huygens-laws",
      name: "Laws of reflection and refraction from wavelets",
      intuition:
        "A slanting wavefront meets a surface one end first. That end starts sending out wavelets while the far end is still travelling. By the time the far end arrives, the first wavelet has grown by the same distance, and the line joining them is the new wavefront.",
      definition:
        "**Reflection** (board long answer): plane wavefront AB meets mirror MN at angle i; A touches first.\n" +
        "- While B travels BC = vt to the surface, the wavelet from A grows to radius AE = vt in the same medium.\n" +
        "- The tangent CE from C is the reflected wavefront, at angle r to the surface.\n" +
        "- Triangles ABC and AEC: right-angled at B and E, common hypotenuse AC, BC = AE. They are congruent, so \\(\\angle i = \\angle r\\).\n" +
        "**Refraction:** the wavelet from A grows to \\(v_2 t\\) in the second medium while B travels \\(v_1 t\\): \\(\\sin i = \\dfrac{v_1 t}{AC}\\), \\(\\sin r = \\dfrac{v_2 t}{AC}\\), so \\(\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} = \\mu\\) (Snell's law).\n" +
        "- The frequency does not change on refraction; the wavelength changes in proportion to the speed.",
      formula: { label: "Snell's law from Huygens' construction", latex: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = {}_{1}\\mu_{2}" },
      authoredExample: {
        prompt: "Light of wavelength 600 nm in air enters glass of μ = 1.5. Find its wavelength and frequency in glass.",
        steps: [
          "\\(\\lambda_g = \\dfrac{\\lambda}{\\mu} = \\dfrac{600}{1.5} = 400\\) nm.",
          "Frequency is unchanged: \\(f = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^8}{600 \\times 10^{-9}} = 5 \\times 10^{14}\\) Hz.",
        ],
        answer: "400 nm; 5 × 10¹⁴ Hz",
      },
      selfCheckExample: {
        prompt: "In the reflection proof, why are the two triangles congruent?",
        steps: ["Both are right-angled, share the hypotenuse AC, and have BC = AE = vt."],
        answer: "RHS: right angle, common hypotenuse, equal side vt",
      },
      practiceSet: [
        { prompt: "What are secondary wavelets?", answer: "Spherical waves sent out by every point of a wavefront, moving at the wave speed" },
        { prompt: "Which quantity does not change when light is refracted?", answer: "Its frequency" },
      ],
      pyqExampleId: "b0c5c249-4847-43a1-98f5-5ba738c13047",
      traps: [
        {
          title: "Different radii in reflection",
          body: "In reflection the wavelet stays in the SAME medium, so AE = BC = vt. Different radii belong to the refraction proof.",
        },
        {
          title: "Frequency changes in glass",
          body: "Speed and wavelength change on refraction; the FREQUENCY is fixed by the source and does not.",
        },
      ],
    },
  ],
};
