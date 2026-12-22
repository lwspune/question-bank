import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_WO_DIFFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Diffraction",
  title: "Diffraction of Light at a Single Slit",
  oneLineDefinition:
    "Diffraction is the bending of light round the edges of an obstacle or slit into the region of geometrical shadow; a single slit of width a gives a bright central maximum with minima at θ ≈ nλ/a and weaker secondary maxima, and, as in interference, the light energy is only redistributed.",
  whyItMatters:
    "3 questions, one each in 2023, 2025 and 2026. MP asked for diffraction in one sentence (2023), four differences between interference and diffraction (2025, a written OR question) and a true or false on whether energy is redistributed in diffraction (2026, true).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppwo-diffraction",
      name: "Diffraction and the single slit pattern",
      intuition:
        "You can hear a friend talking round a corner because sound bends round it. Light bends too, but its waves are so short compared with everyday objects that you only notice it at very narrow slits or very sharp edges.",
      definition:
        "- **Diffraction:** the bending of light round the edges of an obstacle or aperture, so that it spreads into the region of geometrical shadow. All waves show it: sound, light, water and matter waves.\n" +
        "- We rarely see it with light because the wavelength of light is much smaller than most obstacles. The colours seen on a CD are a diffraction effect.\n" +
        "- **Single slit** of width a, lit by parallel light: each part of the wavefront in the slit acts as a secondary source.\n" +
        "- **Pattern:** a central maximum at \\(\\theta = 0\\); minima (zero intensity) at \\(\\theta \\approx \\dfrac{n\\lambda}{a}\\), \\(n = \\pm 1, \\pm 2, \\dots\\); secondary maxima at \\(\\theta \\approx (n + \\tfrac{1}{2})\\dfrac{\\lambda}{a}\\), each weaker than the last.\n" +
        "- The central maximum runs from \\(-\\lambda/a\\) to \\(+\\lambda/a\\), an angular width of \\(2\\lambda/a\\), so a narrower slit gives a wider pattern.\n" +
        "- Red light gives wider bands than blue through the same slit, because its wavelength is longer.",
      formula: {
        label: "Minima of a single slit",
        latex: "\\theta_n \\approx \\frac{n\\lambda}{a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "width of the slit" },
          { symbol: "\\(n\\)", meaning: "order of the minimum: 1, 2, 3, and so on" },
        ],
      },
      authoredExample: {
        prompt:
          "Light of wavelength 540 nm falls normally on a slit 0.18 mm wide. A screen is 2 m away. Find the angle of the first minimum and the width of the central maximum on the screen.",
        steps: [
          "Given: \\(\\lambda = 540 \\times 10^{-9}\\) m, \\(a = 0.18 \\times 10^{-3}\\) m, \\(D = 2\\) m.",
          "First minimum: \\(\\theta_1 = \\dfrac{\\lambda}{a} = \\dfrac{540 \\times 10^{-9}}{0.18 \\times 10^{-3}} = 3 \\times 10^{-3}\\) rad.",
          "Angular width of the central maximum \\(= 2\\theta_1 = 6 \\times 10^{-3}\\) rad.",
          "Width on the screen \\(= D \\times 2\\theta_1 = 2 \\times 6 \\times 10^{-3} = 1.2 \\times 10^{-2}\\) m \\(= 12\\) mm.",
        ],
        answer: "3 × 10⁻³ rad; 12 mm",
      },
      selfCheckExample: {
        prompt: "Light of wavelength 450 nm passes through a slit 0.09 mm wide. At what angle is the second minimum?",
        steps: ["\\(\\theta_2 = \\dfrac{2\\lambda}{a} = \\dfrac{2 \\times 450 \\times 10^{-9}}{0.09 \\times 10^{-3}} = 0.01\\) rad."],
        answer: "0.01 rad",
      },
      practiceSet: [
        {
          prompt: "Through the same slit, which gives the wider central maximum, red light or blue light?",
          answer: "Red light, because its wavelength is longer",
        },
        { prompt: "A single slit is made wider. What happens to the central maximum?", answer: "It becomes narrower" },
        {
          prompt: "Why do we not notice light bending round the edge of a door?",
          answer: "The wavelength of light is much smaller than the door, so the bending is too small to see",
        },
      ],
      pyqExampleId: "f8e2b3f5-3cf5-4141-b6dc-47a851c4dafa",
      traps: [
        {
          title: "Wider slit, wider pattern",
          body: "The central maximum's angular width is 2λ/a: a WIDER slit gives a NARROWER pattern.",
        },
        {
          title: "A definition without the shadow",
          body: "\"Light bends\" alone is thin for a one-sentence answer. Say that it bends round the edges of an obstacle or slit and spreads into the geometrical shadow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppwo-compare",
      name: "Interference and diffraction compared",
      intuition:
        "Both patterns come from adding waves. Interference adds waves from two coherent sources, so its bands are regular. Diffraction adds wavelets from many points of one wavefront, so its central band is wide and the others fade fast.",
      definition:
        "- Both come from the **superposition** of waves, and in both the light energy is **redistributed**: less at the dark bands, more at the bright ones, with no gain or loss.\n" +
        "- A written answer that asks for differences wants matching points side by side, one row for each point, both sides filled in.",
      table: {
        columns: ["Point", "Interference", "Diffraction"],
        rows: [
          {
            cells: ["Waves that add", "Waves from two coherent sources", "Secondary wavelets from different parts of the same wavefront"],
          },
          {
            cells: ["Width of the bright bands", "All equally wide, equally spaced at β = λD/d", "Central maximum twice as wide as the others"],
            noteAmber: "Board 2025 asked four differences between interference and diffraction.",
          },
          {
            cells: ["Brightness of the bright bands", "All equally bright", "Central maximum brightest; the others get weaker and weaker"],
          },
          { cells: ["Number of bands seen", "Many", "Few, as they fade away from the centre"] },
          {
            cells: ["Energy", "Redistributed, total conserved", "Redistributed, total conserved"],
            noteAmber: "Board 2026 asked true or false: energy redistribution takes place in diffraction.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A screen shows many bright bands, all equally wide and equally bright. Did it come from interference or diffraction?",
        steps: ["Equal width and equal brightness are the marks of interference between two coherent sources."],
        answer: "Interference",
      },
      practiceSet: [
        {
          prompt: "In which pattern is the central bright band twice as wide as the others?",
          answer: "The single-slit diffraction pattern",
        },
        { prompt: "How many coherent sources produce the fringes in Young's experiment?", answer: "Two" },
      ],
      pyqExampleId: "011fb09a-db17-4040-860a-118ba30998fb",
      traps: [
        {
          title: "Energy lost in diffraction",
          body: "Diffraction does not destroy light. The energy missing from the dark bands goes to the bright ones, just as in interference.",
        },
        {
          title: "Dark bands as a difference",
          body: "For a single slit the minima are points of zero intensity, so \"dark bands not perfectly dark\" is a weak point to write. Use the sources, band width, brightness and number of bands.",
        },
      ],
    },
  ],
};
