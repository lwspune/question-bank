import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_WO_HUYGENS_NOTE: SubtopicNote = {
  subtopicName: "Huygens Principle",
  title: "Wavefronts and Huygens' Principle",
  oneLineDefinition:
    "A wavefront joins points that vibrate in the same phase, so two points on it never differ in phase; Huygens' principle treats every point of it as a source of secondary wavelets whose forward common tangent gives the wavefront at a later time.",
  whyItMatters:
    "1 question, a 2026 MCQ (Q1(xiv)) asking the phase difference between two points on one wavefront. The answer, zero, comes straight from the definition, and the same definition opens every Huygens derivation on the plane waves page, which Rajasthan asked in 2020, 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpwo-wavefront",
      name: "Wavefront, rays and secondary wavelets",
      intuition:
        "Drop a pebble in a pond. The crest of one ring is lifted at every point at the same moment, so the whole ring is in step with itself: that ring is a wavefront. Huygens imagined each point of the ring as a fresh little pebble; the next ring is simply the line that just touches all the small ripples they make.",
      definition:
        "- **Wavefront:** the surface joining all points of the medium that oscillate **in the same phase** at a given instant. Since every point on it has the same phase, the phase difference between any two of them is **zero**.\n" +
        "- **Ray:** the direction in which the energy travels. It is always **normal** (at 90°) to the wavefront.\n" +
        "- **Shapes:** a point source gives **spherical** wavefronts; at a large distance a small part of the sphere is almost flat, a **plane** wavefront (sunlight reaching the Earth).\n" +
        "- **Huygens' principle:** every point of a wavefront acts as a new source of **secondary wavelets**, which travel out with the speed of the wave in that medium.\n" +
        "- **Construction:** to find the wavefront after time t, draw spheres of radius vt from points on the present wavefront; their **forward envelope** (common tangent) is the new wavefront.\n" +
        "- Huygens took the wavelets to have no strength in the backward direction, so no backward wavefront is drawn.",
      formula: {
        label: "Distance moved by the wavefront in time t",
        latex: "s = vt,\\quad v = \\frac{c}{n}",
        symbols: [
          { symbol: "\\(s\\)", meaning: "radius of each secondary wavelet, which is how far the wavefront moves" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
          { symbol: "\\(n\\)", meaning: "refractive index of the medium" },
        ],
      },
      authoredExample: {
        prompt:
          "A plane wavefront moves through glass of refractive index 1.5. How far ahead is the new wavefront after 7.5 ns? (c = 3 × 10⁸ m/s)",
        steps: [
          "Given: \\(n = 1.5\\), \\(t = 7.5 \\times 10^{-9}\\) s, \\(c = 3 \\times 10^{8}\\) m/s.",
          "Speed in glass: \\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^{8}}{1.5} = 2 \\times 10^{8}\\) m/s.",
          "Each wavelet has radius \\(s = vt = 2 \\times 10^{8} \\times 7.5 \\times 10^{-9} = 1.5\\) m.",
          "All wavelets have the same radius, so their forward tangent is again a plane, 1.5 m ahead.",
        ],
        answer: "1.5 m ahead, still a plane wavefront",
      },
      selfCheckExample: {
        prompt:
          "A spherical wavefront in air has radius 0.9 m. What is its radius 5 ns later, and where is its centre? (c = 3 × 10⁸ m/s)",
        steps: [
          "Each wavelet grows by \\(ct = 3 \\times 10^{8} \\times 5 \\times 10^{-9} = 1.5\\) m.",
          "New radius \\(= 0.9 + 1.5 = 2.4\\) m, centred on the same point source.",
        ],
        answer: "2.4 m, on the same centre",
      },
      practiceSet: [
        {
          prompt: "What shape of wavefront reaches the Earth from a very distant star?",
          answer: "Plane",
        },
        {
          prompt: "What angle does a ray of light make with the wavefront it belongs to?",
          answer: "90°: the ray is normal to the wavefront",
        },
        {
          prompt: "In Huygens' construction, what is drawn to get the new wavefront from the secondary wavelets?",
          answer: "Their forward envelope, the common tangent touching all of them on the forward side",
        },
      ],
      pyqExampleId: "9f2f3dc6-e581-492f-9999-8283f05660f9",
      traps: [
        {
          title: "Phase difference on a wavefront",
          body: "Points on one wavefront are in the same phase by definition, so their phase difference is 0°. Options like 90° or 180° describe points on different wavefronts.",
        },
        {
          title: "Ray drawn along the wavefront",
          body: "The ray is at right angles to the wavefront. In a sketch, draw ray arrows that cross each wavefront squarely.",
        },
        {
          title: "Wavelet radius with the speed in air",
          body: "Inside a medium the wavelets grow at \\(v = c/n\\), not at c. Use the speed of the medium the wavelet is in.",
        },
      ],
    },
  ],
};
