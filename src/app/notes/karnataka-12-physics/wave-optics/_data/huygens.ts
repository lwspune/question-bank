import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_WO_HUYGENS_NOTE: SubtopicNote = {
  subtopicName: "Huygens Principle",
  title: "Huygens' Principle and Secondary Wavelets",
  oneLineDefinition:
    "A wavefront joins points vibrating in the same phase; by Huygens' principle each of its points sends out secondary wavelets that move at the wave's own speed in that medium, and the forward tangent to all of them is the next wavefront.",
  whyItMatters:
    "2 questions, both 1-mark MCQs: the 2024 paper and the 2026 Exam 1 paper asked the same thing, how fast the secondary wavelets travel. The same principle is the first mark of the 5-mark proofs on the next page, so learn its statement word for word.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapwo-wavelets",
      name: "Wavefronts, wavelets and the forward envelope",
      intuition:
        "Picture a long line of runners side by side, all starting together. After ten seconds each has covered the same distance, so the line is still straight, just further on. Huygens treated every point of a wavefront like one of those runners: each sends out a small ripple, all ripples grow at the same speed, and the line touching their fronts is where the wave is now.",
      definition:
        "- **Wavefront:** a surface on which every point vibrates in the **same phase** (a surface of constant phase).\n" +
        "- **Ray:** the direction in which energy travels; it is always **perpendicular** to the wavefront.\n" +
        "- **Shapes:** near a point source the wavefronts are **spheres**; a small part of a sphere far away is almost flat, so light from a distant star reaches us as a **plane** wavefront.\n" +
        "- **Huygens' principle:** every point of a wavefront is a source of **secondary wavelets**, which spread out in all directions with the **speed of the wave** in that medium.\n" +
        "- **New wavefront:** draw a sphere of radius vt about each point; the common forward tangent (the forward envelope) is the wavefront after time t.\n" +
        "- **No backwave:** Huygens assumed the wavelets are strongest in the forward direction and have zero amplitude backwards, so the backward envelope is not real.",
      formula: {
        label: "How far each wavelet grows in time t",
        latex: "s = vt, \\qquad v = \\frac{c}{n}",
        symbols: [
          { symbol: "\\(s\\)", meaning: "radius of each secondary wavelet, the distance the wavefront moves" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
          { symbol: "\\(n\\)", meaning: "refractive index of the medium" },
        ],
      },
      authoredExample: {
        prompt:
          "A plane wavefront moves through glass of refractive index 1.5. How far forward is the new wavefront after 5 ns? (c = 3 × 10⁸ m/s)",
        steps: [
          "Given: \\(n = 1.5\\), \\(t = 5 \\times 10^{-9}\\) s, \\(c = 3 \\times 10^{8}\\) m/s.",
          "Speed in glass: \\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^{8}}{1.5} = 2 \\times 10^{8}\\) m/s. The wavelets move at this speed.",
          "Radius of each wavelet: \\(s = vt = 2 \\times 10^{8} \\times 5 \\times 10^{-9} = 1.0\\) m.",
          "Every wavelet grows by the same 1.0 m, so the forward envelope is again a plane, 1.0 m ahead.",
        ],
        answer: "1.0 m forward, still a plane wavefront",
      },
      selfCheckExample: {
        prompt:
          "A spherical wavefront in air has radius 0.6 m. How long does it take to grow to a radius of 1.5 m? (c = 3 × 10⁸ m/s)",
        steps: [
          "The wavelets must grow by \\(1.5 - 0.6 = 0.9\\) m.",
          "\\(t = \\dfrac{0.9}{3 \\times 10^{8}} = 3 \\times 10^{-9}\\) s.",
        ],
        answer: "3 ns",
      },
      practiceSet: [
        { prompt: "What is the shape of the wavefronts of starlight when they reach the Earth?", answer: "Plane" },
        {
          prompt: "Huygens' construction gives a forward envelope and a backward envelope. Which one is kept, and why?",
          answer: "The forward one; Huygens assumed the wavelets have zero amplitude in the backward direction",
        },
        { prompt: "What angle does a ray make with the wavefront it crosses?", answer: "90°" },
      ],
      pyqExampleId: "552d61f3-02c8-48ab-84c1-c6f5004929c2",
      traps: [
        {
          title: "Picking twice or infinite",
          body: "The wavelets are not faster than the wave. They travel at the wave's own speed in that medium, which in glass or water is c/n, less than in air.",
        },
        {
          title: "Constant amplitude instead of constant phase",
          body: "A wavefront is a surface of constant PHASE. Write the word phase in the definition; amplitude is not what defines it.",
        },
        {
          title: "Leaving out the envelope",
          body: "A 1-mark statement of Huygens' principle needs both halves: each point sends out secondary wavelets at the wave speed, AND the forward tangent to them gives the new wavefront.",
        },
      ],
    },
  ],
};
