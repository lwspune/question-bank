import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_WO_WAVEFRONTS_NOTE: SubtopicNote = {
  subtopicName: "Wavefronts and Polarisation",
  title: "Wavefronts and Polarisation",
  oneLineDefinition:
    "The shape of wavefronts, their path through a lens, and light through polaroids.",
  whyItMatters:
    "7 questions, 5 of them EASY. Every wavefront is at right angles to its rays.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpwo-wavefronts",
      name: "Wavefronts and Huygens' principle",
      intuition:
        "Drop a stone into a pond, and rings go out. Each ring is a wavefront. Huygens said that every point of a ring starts a small new ring, and their common edge is the next wavefront.",
      definition:
        "- Point source: spherical. Line source: cylindrical. Far source: plane.\n" +
        "- Small wavelets move with the same speed as the wavefront.\n" +
        "- Point source: \\(I\\propto\\dfrac1{r^2}\\). Line source: \\(I\\propto\\dfrac1r\\).\n" +
        "- Convex lens: the middle is delayed most, and the wavefront becomes a sphere that closes on the focus.\n" +
        "- Into a denser medium: \\(v\\) and \\(\\lambda\\) fall, frequency stays.\n" +
        "- Moving source: \\(\\dfrac{\\Delta\\lambda}\\lambda\\approx\\dfrac vc\\).",
      formula: {
        label: "Point source",
        latex: "I=\\dfrac{P}{4\\pi r^2}",
      },
      authoredExample: {
        prompt: "The intensity is \\(36\\ W\\,m^{-2}\\) at 2 m from a small lamp. Find it at 6 m.",
        steps: [
          "3 times as far: \\(\\dfrac{36}{9}\\).",
        ],
        answer: "\\(4\\ W\\,m^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "What is the shape of the wavefront of sunlight on the Earth?",
        steps: [
          "The source is very far away.",
        ],
        answer: "Plane",
      },
      practiceSet: [
        { prompt: "Angle between ray and wavefront?", answer: "90°" },
        { prompt: "Star moves towards us: wavelength seen?", answer: "Shorter" },
        { prompt: "Plane wave after a concave lens?", answer: "Spherical, spreading" },
        { prompt: "Amplitude of a spherical wave at double distance?", answer: "Half" },
      ],
      pyqExampleId: "4a8f0270-2ac8-4f38-af35-cd7abe7b2a4d",
      traps: [
        {
          title: "Decreases with the square",
          body: "\\(I\\) falls as \\(\\dfrac1{r^2}\\). \"The intensity at the wave front does not depend on the distance\" is true only for a plane wave.",
        },
        {
          title: "Slower does not mean less energy",
          body: "In glass light is slower. But if nothing is reflected or absorbed, all the energy goes on: it remains the same.",
        },
        {
          title: "Bent towards the focus",
          body: "After a convex lens the wavefront is like a bowl that opens towards the focus. The other bend would spread the light.",
        },
        {
          title: "Low priority",
          body: "KEA left the 2024 question on the moving galaxy out of the marks, as outside the syllabus. \\(3\\times10^5\\times\\dfrac1{600}=500\\) km/s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpwo-polaroids",
      name: "Polarisation and Malus' law",
      intuition:
        "A polaroid is like a fence with upright gaps. Only swings along the gaps get through. Ordinary light swings in all directions, so half of it passes the first fence.",
      definition:
        "- Unpolarised light through one polaroid: \\(\\dfrac{I_0}2\\), at every angle.\n" +
        "- Polarised light: \\(I=I_1\\cos^2\\theta\\) (Malus).\n" +
        "- \\(\\theta\\) is the angle to the polaroid just before.\n" +
        "- Crossed polaroids (\\(90^\\circ\\)): zero.\n" +
        "- Brewster: \\(\\tan i_p=n\\), reflected light fully polarised.\n" +
        "- Only transverse waves can be polarised.",
      visualizationSlug: "jee-malus-polaroids",
      formula: {
        label: "Malus' law",
        latex: "I=I_1\\cos^2\\theta",
      },
      authoredExample: {
        prompt: "Unpolarised light of intensity \\(I_0\\) passes three polaroids. Each is turned by \\(45^\\circ\\) from the one before. Find what comes out.",
        steps: [
          "\\(\\dfrac{I_0}2\\times\\dfrac12\\times\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac{I_0}8\\)",
      },
      selfCheckExample: {
        prompt: "Two polaroids let through \\(\\dfrac38\\) of unpolarised light. Find the angle between them.",
        steps: [
          "\\(\\dfrac12\\cos^2\\theta=\\dfrac38\\), \\(\\cos^2\\theta=\\dfrac34\\).",
        ],
        answer: "30°",
      },
      practiceSet: [
        { prompt: "Parallel polaroids: part of unpolarised light that passes?", answer: "1/2" },
        { prompt: "Polarised light at 60°: part that passes?", answer: "1/4" },
        { prompt: "n = √3: polarising angle?", answer: "60°" },
        { prompt: "Can sound in air be polarised?", answer: "No" },
      ],
      pyqExampleId: "0bf13423-4ffe-48b2-9c87-e27c80de7b5b",
      traps: [
        {
          title: "Angle from the one before",
          body: "Sheet 3 is at \\(90^\\circ\\) to sheet 1 but at \\(60^\\circ\\) to sheet 2. Use \\(60^\\circ\\). If you use \\(90^\\circ\\) you get zero, which was printed.",
        },
        {
          title: "The first half",
          body: "Without the \\(\\dfrac12\\) of the first sheet you get \\(\\dfrac{3I_0}{16}\\). It was an option too.",
        },
        {
          title: "One fourth in all",
          body: "\\(\\dfrac14\\) of the first light means \\(\\cos^2\\theta=\\dfrac12\\) after the first polaroid, so \\(45^\\circ\\). Those who forget the first half choose \\(60^\\circ\\).",
        },
      ],
    },
  ],
};
