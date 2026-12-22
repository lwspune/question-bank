import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_WO_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Reflection of Plane Waves",
  title: "Proving Snell's Law and the Law of Reflection with Wavelets",
  oneLineDefinition:
    "Huygens' construction on a plane wavefront meeting a surface gives sin i/sin r = v₁/v₂ for refraction, which is Snell's law n₁ sin i = n₂ sin r, and two congruent triangles for reflection, which give i = r.",
  whyItMatters:
    "2 questions, both 5-mark long answers at Q40. In 2025 (Exam 1) the board asked for the statement of Huygens' principle and the proof of Snell's law of refraction; in 2026 (Exam 2) it asked for the proof that the angle of incidence equals the angle of reflection, with two uses of polaroids as the second part. Each proof is marked step by step, figure included.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapwo-snell",
      name: "Refraction of a plane wave and Snell's law",
      intuition:
        "Drive a toy car at a slant from a smooth floor onto a carpet. The wheel that reaches the carpet first slows down first, so the car swings round before the other wheel arrives. A plane wavefront meeting glass at a slant turns the same way: the end that enters first moves slower, so the whole front bends towards the normal.",
      definition:
        "**The proof, one step a line (NCERT figure: wavefront AB, surface PP′):**\n" +
        "- A plane wavefront AB meets the surface PP′ at angle i. Medium 1 has speed \\(v_1\\), medium 2 has speed \\(v_2\\).\n" +
        "- Let \\(\\tau\\) be the time the point B takes to reach the surface at C, so \\(BC = v_1\\tau\\).\n" +
        "- In the same time the wavelet from A grows inside medium 2 to a sphere of radius \\(AE = v_2\\tau\\).\n" +
        "- The tangent plane CE drawn from C to this sphere is the refracted wavefront; it makes angle r with the surface.\n" +
        "- In triangle ABC, \\(\\sin i = \\dfrac{BC}{AC} = \\dfrac{v_1\\tau}{AC}\\). In triangle AEC, \\(\\sin r = \\dfrac{AE}{AC} = \\dfrac{v_2\\tau}{AC}\\).\n" +
        "- Dividing, \\(\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2}\\). With \\(n_1 = c/v_1\\) and \\(n_2 = c/v_2\\) this is \\(n_1 \\sin i = n_2 \\sin r\\), Snell's law.\n" +
        "**What else follows:**\n" +
        "- Frequency does not change, so the wavelength changes in the ratio of the speeds: \\(\\dfrac{\\lambda_1}{\\lambda_2} = \\dfrac{v_1}{v_2}\\).\n" +
        "- If \\(v_2 < v_1\\) (into a denser medium), r is smaller than i and the wave bends towards the normal.",
      formula: {
        label: "Snell's law from Huygens' construction",
        latex: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1} = \\frac{\\lambda_1}{\\lambda_2}",
        symbols: [
          { symbol: "\\(i\\)", meaning: "angle of incidence (angle between incident wavefront and surface)" },
          { symbol: "\\(r\\)", meaning: "angle of refraction (angle between refracted wavefront and surface)" },
          { symbol: "\\(v_1, v_2\\)", meaning: "speeds of light in the first and second medium" },
        ],
      },
      authoredExample: {
        prompt:
          "A plane wavefront in air falls on a medium of refractive index √3 at an angle of incidence of 60°. (a) Find the angle of refraction. (b) In Huygens' construction, point B covers 3 cm in air to reach the surface. Find the radius of the wavelet drawn from A in the medium.",
        steps: [
          "Given: \\(i = 60^\\circ\\), \\(n_1 = 1\\), \\(n_2 = \\sqrt{3}\\), \\(BC = 3\\) cm.",
          "Formula: \\(n_1 \\sin i = n_2 \\sin r\\).",
          "Substitution: \\(\\sin r = \\dfrac{\\sin 60^\\circ}{\\sqrt{3}} = \\dfrac{\\sqrt{3}/2}{\\sqrt{3}} = \\dfrac{1}{2}\\), so \\(r = 30^\\circ\\).",
          "Radius: \\(\\dfrac{AE}{BC} = \\dfrac{v_2}{v_1} = \\dfrac{1}{\\sqrt{3}}\\), so \\(AE = \\dfrac{3}{\\sqrt{3}} = \\sqrt{3} \\approx 1.73\\) cm.",
        ],
        answer: "(a) r = 30° (b) AE ≈ 1.73 cm",
      },
      selfCheckExample: {
        prompt:
          "Light of wavelength 660 nm in air enters water of refractive index 4/3. Find its wavelength and its frequency in water. (c = 3 × 10⁸ m/s)",
        steps: [
          "Wavelength: \\(\\lambda_w = \\dfrac{\\lambda_{\\text{air}}}{n} = \\dfrac{660}{4/3} = 495\\) nm.",
          "Frequency is set by the source: \\(\\nu = \\dfrac{c}{\\lambda_{\\text{air}}} = \\dfrac{3 \\times 10^{8}}{660 \\times 10^{-9}} \\approx 4.55 \\times 10^{14}\\) Hz, the same in water.",
        ],
        answer: "495 nm; about 4.55 × 10¹⁴ Hz",
      },
      practiceSet: [
        {
          prompt: "Light travels at 2.25 × 10⁸ m/s in water and 2.0 × 10⁸ m/s in a glass. Find the refractive index of the glass with respect to water.",
          answer: "1.125 (the ratio of the speeds, 2.25/2.0)",
        },
        {
          prompt: "In Huygens' proof of Snell's law, which line is the refracted wavefront?",
          answer: "CE, the tangent plane from C to the wavelet of radius v₂τ drawn about A",
        },
        {
          prompt: "A plane wave passes from glass into air. Does it bend towards or away from the normal?",
          answer: "Away from the normal, because its speed increases (v₂ > v₁ makes r larger than i)",
        },
      ],
      pyqExampleId: "51d4bde1-a66c-432c-941d-8439e9094888",
      traps: [
        {
          title: "Swapping the two distances",
          body: "BC is covered in the FIRST medium, so \\(BC = v_1\\tau\\). The wavelet from A grows in the SECOND medium, so \\(AE = v_2\\tau\\). Mixing them gives the ratio upside down.",
        },
        {
          title: "No figure, lost marks",
          body: "The proof carries marks for a labelled figure: incident wavefront AB, surface PP′, the sphere of radius v₂τ about A, the refracted wavefront CE and the angles i and r. Draw it before the working.",
        },
        {
          title: "Stopping at the speed ratio",
          body: "\\(\\sin i / \\sin r = v_1/v_2\\) is not yet Snell's law. Write \\(n = c/v\\) for each medium and finish with \\(n_1 \\sin i = n_2 \\sin r\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapwo-reflect",
      name: "Reflection of a plane wave and i = r",
      intuition:
        "In reflection the wave never leaves its medium, so both ends of the wavefront keep the same speed. The distance one end still has to travel to the mirror is exactly the distance the other end's wavelet travels back. Equal distances make two matching triangles, and matching triangles make equal angles.",
      definition:
        "**The proof, one step a line (NCERT figure: wavefront AB, mirror MN):**\n" +
        "- A plane wavefront AB meets the reflecting surface MN at angle i, with A touching the surface. The speed of the wave is v.\n" +
        "- Let \\(\\tau\\) be the time B takes to reach the surface at C, so \\(BC = v\\tau\\).\n" +
        "- With A as centre draw a sphere of radius \\(AE = v\\tau\\) (the wavelet from A, in the same medium).\n" +
        "- The tangent plane CE from C to this sphere is the reflected wavefront; it makes angle r with the surface.\n" +
        "- In triangles EAC and BAC: AC is common, \\(AE = BC = v\\tau\\), and \\(\\angle AEC = \\angle ABC = 90^\\circ\\) (a ray meets its wavefront at a right angle).\n" +
        "- So the triangles are congruent (RHS) and \\(\\angle BAC = \\angle ECA\\), that is \\(i = r\\): the law of reflection.\n" +
        "- In reflection speed, wavelength and frequency all stay the same.",
      formula: {
        label: "Law of reflection",
        latex: "i = r",
        symbols: [
          { symbol: "\\(i\\)", meaning: "angle the incident wavefront AB makes with the surface" },
          { symbol: "\\(r\\)", meaning: "angle the reflected wavefront CE makes with the surface" },
        ],
      },
      authoredExample: {
        prompt:
          "A plane wavefront in air meets a plane mirror at an angle of incidence of 35°. In Huygens' construction, B is 12 cm from the mirror along its ray. Find the time τ, the radius of the wavelet drawn from A, and the angle the reflected wavefront makes with the mirror. (c = 3 × 10⁸ m/s)",
        steps: [
          "Given: \\(BC = 12\\) cm \\(= 0.12\\) m, \\(v = 3 \\times 10^{8}\\) m/s, \\(i = 35^\\circ\\).",
          "Time: \\(\\tau = \\dfrac{BC}{v} = \\dfrac{0.12}{3 \\times 10^{8}} = 4 \\times 10^{-10}\\) s.",
          "Radius: \\(AE = v\\tau = BC = 12\\) cm, because the medium is the same.",
          "Congruent triangles give \\(r = i = 35^\\circ\\).",
        ],
        answer: "τ = 4 × 10⁻¹⁰ s; AE = 12 cm; 35°",
      },
      selfCheckExample: {
        prompt:
          "Why is AE equal to BC in the reflection proof, while in the refraction proof AE is not equal to BC?",
        steps: [
          "In reflection both distances are covered in the same medium at the same speed in the same time τ.",
          "In refraction AE is covered in the second medium at speed v₂ and BC in the first at v₁, so they differ.",
        ],
        answer: "Same medium and speed in reflection; different speeds in refraction",
      },
      practiceSet: [
        {
          prompt: "Which congruence rule proves triangles EAC and BAC equal in the reflection proof?",
          answer: "RHS: right angles at E and B, common hypotenuse AC, and AE = BC",
        },
        {
          prompt: "When light reflects from a mirror, which of its speed, wavelength and frequency change?",
          answer: "None of them, since the light stays in the same medium",
        },
        {
          prompt: "A plane wavefront meets a mirror at an angle of incidence of 50°. What angle does the reflected wavefront make with the mirror?",
          answer: "50°",
        },
      ],
      pyqExampleId: "84a01cff-b895-4165-a6ac-0a48ee23b8a8",
      traps: [
        {
          title: "Saying similar, not congruent",
          body: "The triangles EAC and BAC are CONGRUENT, and the answer must give the three reasons: AC common, AE = BC = vτ, and right angles at E and B. Similar triangles would not give equal sides.",
        },
        {
          title: "No reason for the right angles",
          body: "Write why the angles at E and B are 90°: the ray is perpendicular to its wavefront. Without the reason the step loses its mark.",
        },
      ],
    },
  ],
};
