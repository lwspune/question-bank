import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_WO_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Reflection of Plane Waves",
  title: "Snell's Law from Huygens' Wave Theory",
  oneLineDefinition:
    "A plane wavefront meeting a surface at angle i keeps one end moving in the first medium while wavelets from the other end grow in the second; comparing the two distances covered in the same time gives sin i/sin r = v₁/v₂ = n₂/n₁, which is Snell's law.",
  whyItMatters:
    "3 questions, one in each of 2020, 2025 and 2026, and all three ask the same thing: prove the laws of refraction from Huygens' principle. The 2025 and 2026 versions are short answers (Q10, Q8); the 2020 one is a long answer (Q30, an OR choice) that also asks you to define a wavefront and draw the diagram. Learn the construction once and it can carry marks in almost every paper.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpwo-snell",
      name: "Deriving Snell's law with secondary wavelets",
      intuition:
        "Picture a line of soldiers marching at a slant from a smooth road onto a muddy field. The soldier who reaches the mud first slows down while his partner at the far end is still on the road. By the time the far end steps into the mud, the line has swung round. A wavefront turns at a surface for the same reason.",
      definition:
        "**The construction, one step a line** (surface PP′, medium 1 above with speed \\(v_1\\), medium 2 below with speed \\(v_2\\)):\n" +
        "- A plane wavefront AB strikes the surface at A, making angle i with it; this angle equals the angle of incidence.\n" +
        "- Let τ be the time the disturbance at B takes to reach the surface at C, so \\(BC = v_1\\tau\\).\n" +
        "- In the same time the wavelet from A spreads into medium 2 as a sphere of radius \\(AE = v_2\\tau\\).\n" +
        "- Draw the tangent plane from C to this sphere, touching it at E. CE is the refracted wavefront, making angle r with the surface.\n" +
        "- Triangle ABC: \\(\\sin i = \\dfrac{BC}{AC} = \\dfrac{v_1\\tau}{AC}\\). Triangle AEC: \\(\\sin r = \\dfrac{AE}{AC} = \\dfrac{v_2\\tau}{AC}\\).\n" +
        "- Divide: \\(\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2}\\). With \\(v_1 = c/n_1\\) and \\(v_2 = c/n_2\\), this gives \\(n_1 \\sin i = n_2 \\sin r\\), **Snell's law**.\n" +
        "- The incident wavefront, the refracted wavefront and the normal all lie in the plane of the paper: the **first law** of refraction.\n" +
        "- If \\(v_2 < v_1\\), then r < i and the light bends towards the normal.",
      formula: {
        label: "Snell's law from Huygens' construction",
        latex: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1} = n_{21}",
        symbols: [
          { symbol: "\\(i, r\\)", meaning: "angles of incidence and refraction" },
          { symbol: "\\(v_1, v_2\\)", meaning: "speeds of light in the first and second medium" },
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of medium 2 with respect to medium 1" },
        ],
      },
      authoredExample: {
        prompt:
          "A plane wavefront in air strikes a glass surface at an angle of incidence of 45°. Light travels at 3 × 10⁸ m/s in air and 2.12 × 10⁸ m/s in this glass. Using the result of Huygens' construction, find the angle of refraction and the refractive index of the glass.",
        steps: [
          "Given: \\(i = 45^\\circ\\), \\(v_1 = 3 \\times 10^{8}\\) m/s, \\(v_2 = 2.12 \\times 10^{8}\\) m/s.",
          "Formula: \\(\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2}\\), so \\(\\sin r = \\sin i \\times \\dfrac{v_2}{v_1}\\).",
          "Substitution: \\(\\sin r = 0.707 \\times \\dfrac{2.12}{3} = 0.4997 \\approx 0.5\\), so \\(r \\approx 30^\\circ\\).",
          "Refractive index: \\(n = \\dfrac{v_1}{v_2} = \\dfrac{3}{2.12} \\approx 1.41\\).",
        ],
        answer: "r ≈ 30°; n ≈ 1.41",
      },
      selfCheckExample: {
        prompt:
          "In Huygens' construction for refraction, the end B of the wavefront takes 2 ns to reach the surface. Light moves at 3 × 10⁸ m/s in the first medium and 2.25 × 10⁸ m/s in the second. Find BC, the wavelet radius AE, and the ratio sin i/sin r.",
        steps: [
          "\\(BC = v_1\\tau = 3 \\times 10^{8} \\times 2 \\times 10^{-9} = 0.6\\) m.",
          "\\(AE = v_2\\tau = 2.25 \\times 10^{8} \\times 2 \\times 10^{-9} = 0.45\\) m.",
          "\\(\\dfrac{\\sin i}{\\sin r} = \\dfrac{BC}{AE} = \\dfrac{0.6}{0.45} = \\dfrac{4}{3}\\).",
        ],
        answer: "BC = 0.6 m, AE = 0.45 m, ratio 4/3",
      },
      practiceSet: [
        {
          prompt: "Light passes from a medium of refractive index 1.2 into one of refractive index 1.8, with sin i = 0.6. Find sin r.",
          answer: "\\(\\sin r = \\dfrac{1.2 \\times 0.6}{1.8} = 0.4\\)",
        },
        {
          prompt: "In the refraction construction, what name is given to the tangent drawn from C to the wavelet in the second medium?",
          answer: "The refracted wavefront",
        },
        {
          prompt: "Light goes from water into air. Is the angle of refraction larger or smaller than the angle of incidence?",
          answer: "Larger: light is faster in air, so it bends away from the normal",
        },
      ],
      pyqExampleId: "4b406e48-647f-4b5d-bd83-8e2029a32cc5",
      traps: [
        {
          title: "Wavelet radius in the second medium",
          body: "The sphere drawn from A lies in medium 2, so its radius is \\(v_2\\tau\\). Using \\(v_1\\tau\\) for it makes i equal to r and the proof collapses into the reflection proof.",
        },
        {
          title: "Wrong side for sin i and sin r",
          body: "Both sines share the hypotenuse AC: \\(\\sin i = BC/AC\\) in triangle ABC and \\(\\sin r = AE/AC\\) in triangle AEC. Writing them over different sides gives the wrong ratio.",
        },
        {
          title: "The diagram is part of the answer",
          body: "A long answer that says \"draw the diagram\" loses marks without it. Show the surface PP′, the incident wavefront AB, the wavelet of radius AE in medium 2, the refracted wavefront CE and the angles i and r, all labelled.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpwo-wavechange",
      name: "What changes in refraction and reflection",
      intuition:
        "The source decides how many waves leave it each second, and the boundary cannot change that count. So when light slows down in glass, the only way to keep the same number of waves passing per second is for each wave to get shorter.",
      definition:
        "- **Refraction:** speed and wavelength both change, in the same ratio: \\(\\dfrac{v_1}{v_2} = \\dfrac{\\lambda_1}{\\lambda_2}\\). Into a denser medium both fall.\n" +
        "- **Frequency stays the same**, because it is fixed by the source: \\(\\nu = \\dfrac{v}{\\lambda}\\) has one value in both media.\n" +
        "- **Reflection** (the same construction, with the wavelet drawn in the SAME medium): the wavelet radius equals BC, the two right triangles are congruent and **angle of incidence = angle of reflection**. Speed, wavelength and frequency are all unchanged.\n" +
        "- In a rarer medium (\\(v_2 > v_1\\)) the light bends away from the normal; at the critical angle \\(\\sin i_c = n_{21}\\) the refracted wave grazes the surface.",
      formula: {
        label: "Wavelength in a medium",
        latex: "\\lambda_{\\text{medium}} = \\frac{\\lambda_{\\text{air}}}{n},\\quad v = \\frac{c}{n},\\quad \\nu \\text{ unchanged}",
      },
      authoredExample: {
        prompt:
          "Yellow light of wavelength 590 nm in air enters glass of refractive index 1.5. Find its speed, wavelength and frequency in the glass. (c = 3 × 10⁸ m/s)",
        steps: [
          "Given: \\(\\lambda_{\\text{air}} = 590 \\times 10^{-9}\\) m, \\(n = 1.5\\), \\(c = 3 \\times 10^{8}\\) m/s.",
          "Speed: \\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^{8}}{1.5} = 2 \\times 10^{8}\\) m/s.",
          "Wavelength: \\(\\lambda = \\dfrac{590}{1.5} \\approx 393\\) nm.",
          "Frequency, the same as in air: \\(\\nu = \\dfrac{3 \\times 10^{8}}{590 \\times 10^{-9}} \\approx 5.08 \\times 10^{14}\\) Hz.",
        ],
        answer: "2 × 10⁸ m/s; about 393 nm; about 5.08 × 10¹⁴ Hz",
      },
      selfCheckExample: {
        prompt:
          "Light of frequency 6 × 10¹⁴ Hz travels through a liquid of refractive index 1.6. Find its speed and wavelength in the liquid. (c = 3 × 10⁸ m/s)",
        steps: [
          "\\(v = \\dfrac{3 \\times 10^{8}}{1.6} = 1.875 \\times 10^{8}\\) m/s.",
          "\\(\\lambda = \\dfrac{v}{\\nu} = \\dfrac{1.875 \\times 10^{8}}{6 \\times 10^{14}} = 3.125 \\times 10^{-7}\\) m \\(= 312.5\\) nm.",
        ],
        answer: "1.875 × 10⁸ m/s; 312.5 nm",
      },
      practiceSet: [
        {
          prompt: "Light is reflected from a mirror. Which of its speed, wavelength and frequency change?",
          answer: "None of them: the light stays in the same medium",
        },
        {
          prompt: "Light goes from air into a medium of refractive index 1.5. Find the ratio of its wavelength in air to its wavelength in the medium.",
          answer: "1.5, since \\(\\lambda_1/\\lambda_2 = v_1/v_2 = n\\)",
        },
        {
          prompt: "Which property of light is the same in air, water and glass?",
          answer: "Its frequency",
        },
      ],
      traps: [
        {
          title: "Frequency changes with speed",
          body: "In refraction the wavelength changes with the speed; the frequency does not. A blank asking what stays unchanged wants \"frequency\".",
        },
      ],
    },
  ],
};
