import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_WO_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Reflection of Plane Waves",
  title: "Reflection and Refraction by Huygens' Principle",
  oneLineDefinition:
    "Draw secondary wavelets from a plane wavefront meeting a surface: equal speeds give equal angles (reflection), unequal speeds give sin i / sin r = v₁/v₂ (refraction).",
  whyItMatters:
    "12 questions, from every year from 2023 to 2026. Proving the laws of refraction with Huygens' principle was asked in 2023, twice in 2024 (once for light going from a denser to a rarer medium), twice in 2025 and twice in 2026. Proving the laws of reflection the same way came in 2023, twice in 2025 and in 2026. A 2023 question asked for the optical path and the speed and wavelength of light reflected and refracted by a glass slab. Most of these are 4 or 5 mark proofs where the diagram carries marks of its own.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppwo-refraction-huygens",
      name: "Refraction of a plane wave",
      intuition:
        "A wavefront reaches a glass surface slantwise, so one end enters the glass first. That end slows down while the other end, still in air, keeps going fast. The wavefront swings round, and the light changes direction. The ratio of the two speeds sets how much it turns.",
      definition:
        "**Construction:** a plane wavefront AB meets the surface at A. While B travels the distance BC = v₁t in the first medium, the wavelet from A grows to radius AE = v₂t in the second. The tangent CE from C to this wavelet is the refracted wavefront.\n" +
        "- In triangle ABC, \\(\\sin i = \\dfrac{BC}{AC} = \\dfrac{v_1 t}{AC}\\); in triangle AEC, \\(\\sin r = \\dfrac{AE}{AC} = \\dfrac{v_2 t}{AC}\\).\n" +
        "- Dividing, \\(\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} = n_{21}\\), a constant: **Snell's law**. The incident ray, the normal and the refracted ray lie in one plane.\n" +
        "- **Denser to rarer** (v₂ > v₁): the wavelet in the second medium is larger, so r > i and the ray bends away from the normal.",
      formula: {
        label: "Snell's law from wavelets",
        latex: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}",
      },
      authoredExample: {
        prompt: "Light in air (v = 3 × 10⁸ m/s) strikes glass at 60°. Its speed in the glass is 2 × 10⁸ m/s. Find the angle of refraction.",
        steps: [
          "\\(n = \\dfrac{3 \\times 10^8}{2 \\times 10^8} = 1.5\\).",
          "\\(\\sin r = \\dfrac{\\sin 60^\\circ}{1.5} = \\dfrac{0.866}{1.5} = 0.577\\), so \\(r \\approx 35.3^\\circ\\).",
        ],
        answer: "About 35°",
      },
      selfCheckExample: {
        prompt: "In the Huygens construction for light going from glass into air, which is larger: the wavelet in air or the distance the wavefront travels in glass?",
        steps: ["In the same time the wavelet in air covers v_air × t, which is more than v_glass × t."],
        answer: "The wavelet in air, so the ray bends away from the normal",
      },
      practiceSet: [
        { prompt: "Using the construction, what is sin i / sin r equal to?", answer: "v₁/v₂, the ratio of the speeds" },
      ],
      pyqExampleId: "ddb7ad7d-090a-4730-9aaa-43dc37da7e7c",
      traps: [
        {
          title: "Radius of the wavelet",
          body: "The wavelet in the second medium has radius v₂t, using the speed in the SECOND medium, not v₁t.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppwo-reflection-huygens",
      name: "Reflection of a plane wave",
      intuition:
        "This time the wavelet stays in the same medium, so it grows at the same speed as the far end of the wavefront travels. Two right triangles with a common side and one equal side come out congruent, and the angles must be equal.",
      definition:
        "**Construction:** a plane wavefront AB meets a reflecting surface at A. While B travels BC = vt to the surface, the wavelet from A grows back into the same medium to radius AE = vt. The tangent CE is the reflected wavefront. Triangles ABC and CEA are right-angled, share the side AC and have BC = AE, so they are congruent and **i = r**. The steps are listed below.",
      table: {
        columns: ["Step", "What to write and draw"],
        rows: [
          { cells: ["1", "Plane wavefront AB meeting the mirror at A, angle i with the surface"], pyqExampleId: "ef7420e2-3fdf-4c0b-8c56-501c7261e943" },
          { cells: ["2", "B reaches C on the mirror in time t: BC = vt"] },
          { cells: ["3", "Wavelet of radius vt drawn from A, in the same medium"] },
          { cells: ["4", "Tangent CE from C to this wavelet: the reflected wavefront"], pyqExampleId: "5ecbb1b9-bc67-4a79-95cb-4c20e54c09a1" },
          { cells: ["5", "Triangles ABC and CEA congruent (right angle, common AC, BC = AE), so i = r"] },
          { cells: ["6", "Incident ray, normal and reflected ray in one plane"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the reflected wavelet's radius equal to BC?", answer: "Both are covered in the same time at the same speed, since reflection keeps the light in one medium" },
      ],
      pyqExampleId: "ef7420e2-3fdf-4c0b-8c56-501c7261e943",
      traps: [
        {
          title: "Wavelet drawn behind the mirror",
          body: "The reflected wavelet is drawn on the SAME side as the incident light, not through the mirror.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppwo-wave-in-medium",
      name: "Speed, wavelength and frequency in a medium",
      intuition:
        "The source fixes how many waves start each second, and nothing on the way can change that count. So on entering glass the frequency stays the same; the wave slows down and its crests bunch closer together.",
      definition:
        "- **Frequency** does not change on reflection or refraction.\n" +
        "- In a medium of refractive index n: \\(v = \\dfrac{c}{n}\\) and \\(\\lambda = \\dfrac{\\lambda_0}{n}\\).\n" +
        "- Reflected light stays in the first medium, so its speed and wavelength are unchanged.\n" +
        "- **Optical path:** a distance x in a medium of index n is equivalent to nx in vacuum, the distance light would cover in vacuum in the same time.",
      formula: {
        label: "Light in a medium",
        latex: "\\nu = \\text{constant}, \\qquad v = \\frac{c}{n}, \\qquad \\lambda = \\frac{\\lambda_0}{n}, \\qquad \\text{optical path} = n x",
      },
      authoredExample: {
        prompt: "Light of wavelength 5000 Å in air enters water (n = 4/3). Find its frequency, speed and wavelength in water.",
        steps: [
          "\\(\\nu = \\dfrac{3 \\times 10^8}{5 \\times 10^{-7}} = 6 \\times 10^{14}\\) Hz, the same in water.",
          "\\(v = \\dfrac{3 \\times 10^8}{4/3} = 2.25 \\times 10^8\\) m/s.",
          "\\(\\lambda = \\dfrac{5000}{4/3} = 3750\\) Å.",
        ],
        answer: "6 × 10¹⁴ Hz; 2.25 × 10⁸ m/s; 3750 Å",
      },
      selfCheckExample: {
        prompt: "Light passes from air into glass. Which of speed, wavelength and frequency stays the same?",
        steps: ["The source fixes the frequency."],
        answer: "Frequency",
      },
      practiceSet: [
        { prompt: "Find the optical path of 2 cm of glass of n = 1.5.", answer: "3 cm" },
      ],
      pyqExampleId: "4c33a4e0-a910-40c0-8aad-a3969e6b0883",
      traps: [
        {
          title: "Changing the frequency",
          body: "Colour is set by frequency, which never changes on refraction. It is the wavelength that shrinks by n.",
        },
      ],
    },
  ],
};
