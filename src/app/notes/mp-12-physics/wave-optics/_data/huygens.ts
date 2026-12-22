import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_WO_HUYGENS_NOTE: SubtopicNote = {
  subtopicName: "Huygens Principle",
  title: "Wavefronts and Huygens' Principle",
  oneLineDefinition:
    "A wavefront is a surface of constant phase, and light energy travels at right angles to it; by Huygens' principle every point of a wavefront sends out secondary wavelets at the wave speed, and their forward envelope is the wavefront a moment later.",
  whyItMatters:
    "1 question, a 2024 written answer (Q15, given as an OR choice) in three parts: define a wavefront, show the spherical wavefronts and rays from a point source, and explain how secondary wavelets build the new wavefront. Learn it as one answer with a labelled sketch.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppwo-wavelets",
      name: "Wavefronts and secondary wavelets",
      intuition:
        "Tap still water with a stick and rings spread out. Every point on one ring rises and falls together, so the ring is a wavefront. Huygens said each of those points then acts like a tiny new tap, and the next ring is the line that touches all their little ripples.",
      definition:
        "- **Wavefront:** the locus of points that oscillate in the same phase, a surface of constant phase. The energy of the wave travels **perpendicular** to the wavefront, so a ray is always at 90° to it.\n" +
        "- **Point source:** the wavefronts are **spheres** centred on the source and the rays go radially outward.\n" +
        "- **Far from the source:** a small part of the sphere is nearly flat, a **plane** wavefront (light from a distant star; light from a point source placed at the focus of a convex lens, after the lens).\n" +
        "- **Huygens' principle:** each point of a wavefront is a source of **secondary wavelets**, which spread out in all directions with the speed of the wave.\n" +
        "- **New wavefront:** draw spheres of radius vt from points on the old wavefront; the **common forward tangent** (envelope) is the wavefront at time t.\n" +
        "- **No backwave:** Huygens assumed the wavelets are strongest in the forward direction and zero backwards, so the backward envelope is dropped.",
      formula: {
        label: "Distance a wavelet grows in time t",
        latex: "r_{\\text{new}} = r_{\\text{old}} + vt",
        symbols: [
          { symbol: "\\(r_{\\text{old}}\\)", meaning: "radius of the spherical wavefront at the start" },
          { symbol: "\\(v\\)", meaning: "speed of the wave in the medium" },
          { symbol: "\\(t\\)", meaning: "time allowed" },
        ],
      },
      authoredExample: {
        prompt:
          "A spherical wavefront from a point source in air has radius 1.5 m. Find its radius 4 ns later. (Speed of light in air = 3 × 10⁸ m/s.)",
        steps: [
          "Given: \\(r_{\\text{old}} = 1.5\\) m, \\(t = 4 \\times 10^{-9}\\) s, \\(v = 3 \\times 10^{8}\\) m/s.",
          "Each secondary wavelet grows by \\(vt = 3 \\times 10^{8} \\times 4 \\times 10^{-9} = 1.2\\) m.",
          "The forward envelope is a sphere on the same centre: \\(r_{\\text{new}} = 1.5 + 1.2 = 2.7\\) m.",
        ],
        answer: "2.7 m, still a sphere centred on the source",
      },
      selfCheckExample: {
        prompt:
          "A plane wavefront travels through water, where light moves at 2.25 × 10⁸ m/s. How far forward is it after 8 ns, and what shape is it then?",
        steps: [
          "Distance \\(= vt = 2.25 \\times 10^{8} \\times 8 \\times 10^{-9} = 1.8\\) m.",
          "All wavelets grow by the same amount, so their envelope is again a plane.",
        ],
        answer: "1.8 m forward; still plane",
      },
      practiceSet: [
        {
          prompt: "A point source sits at the focus of a convex lens. What shape is the wavefront after the lens?",
          answer: "Plane",
        },
        { prompt: "At what angle to the wavefront does the energy of a light wave travel?", answer: "90°, along the ray" },
        {
          prompt: "Why is there no backward-moving wavefront in Huygens' construction?",
          answer: "Huygens assumed the secondary wavelets have zero amplitude in the backward direction",
        },
      ],
      pyqExampleId: "8ee93a70-ffdb-406a-9748-95207e7aa8b7",
      traps: [
        {
          title: "Wavelets go only forwards",
          body: "The wavelets spread out in ALL directions. Only their forward envelope is taken as the new wavefront; the backwave is removed by Huygens' assumption.",
        },
        {
          title: "Calling the wavefront a circle",
          body: "Light from a point source spreads in three dimensions, so the wavefront is a SPHERE. On paper you draw arcs, but name them spherical wavefronts and draw the rays as arrows going radially outward. The labelled sketch carries marks.",
        },
        {
          title: "Rays drawn along the wavefront",
          body: "A ray is perpendicular to the wavefront, never along it. Draw the rays crossing every arc at a right angle.",
        },
      ],
    },
  ],
};
