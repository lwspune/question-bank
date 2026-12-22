import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EW_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Waves and their Properties",
  title: "Electromagnetic Waves and their Properties",
  oneLineDefinition:
    "An electromagnetic wave is made of electric and magnetic fields oscillating in phase, at right angles to each other and to the direction of travel; accelerated charges send it out, and in vacuum it moves at c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s.",
  whyItMatters:
    "2 questions, both answered in words. In 2025 question 8 of Section B asked for any two characteristics of electromagnetic waves. In 2026 a very short answer in question 3 asked for the propagation diagram of a linearly polarised electromagnetic wave, so the sketch itself was the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpew-characteristics",
      name: "Characteristics of electromagnetic waves",
      intuition:
        "Shake a charge up and down. Its changing electric field makes a changing magnetic field, which in turn makes a changing electric field a little further on. Each field keeps rebuilding the other, so the disturbance runs outward on its own, with nothing to carry it.",
      definition:
        "- **Source:** an accelerated charge. A charge at rest or moving at steady velocity sends out no wave. A charge oscillating at frequency \\(\\nu\\) radiates waves of that same frequency.\n" +
        "- **Transverse:** \\(\\vec{E}\\) and \\(\\vec{B}\\) are at right angles to each other and to the direction of travel, which is the direction of \\(\\vec{E} \\times \\vec{B}\\).\n" +
        "- **No medium needed:** they cross vacuum, and they also travel through matter such as air, water and glass.\n" +
        "- **Speed in vacuum:** \\(c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^8\\) m/s for every wavelength.\n" +
        "- **Speed in a medium:** \\(v = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}}\\), always less than c, so it depends on the medium's electric and magnetic properties.\n" +
        "- **Amplitudes:** \\(B_0 = \\dfrac{E_0}{c}\\).\n" +
        "- **They carry energy:** sunlight brings energy to the earth; radio and TV signals carry energy too.\n" +
        "- For \"write any two characteristics\", give two of these as full sentences, each with its key word (transverse, no medium, speed c).",
      formula: {
        label: "Speed in vacuum and the field ratio",
        latex: "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}, \\qquad E_0 = c\\,B_0",
        symbols: [
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space, 4π × 10⁻⁷ T m A⁻¹" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space, 8.85 × 10⁻¹² C² N⁻¹ m⁻²" },
          { symbol: "\\(E_0, B_0\\)", meaning: "peak values of the electric and magnetic fields" },
        ],
      },
      authoredExample: {
        prompt:
          "Using \\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m A⁻¹ and \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻², show that electromagnetic waves travel through vacuum at about \\(3 \\times 10^8\\) m/s.",
        steps: [
          "Given: \\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m A⁻¹, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻².",
          "Formula: \\(c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\).",
          "Substitution: \\(\\mu_0\\varepsilon_0 = 4\\pi \\times 10^{-7} \\times 8.85 \\times 10^{-12} = 1.112 \\times 10^{-17}\\), and \\(\\sqrt{1.112 \\times 10^{-17}} = 3.335 \\times 10^{-9}\\).",
          "Answer: \\(c = \\dfrac{1}{3.335 \\times 10^{-9}} \\approx 3.0 \\times 10^8\\) m/s, the speed of light.",
        ],
        answer: "About 3 × 10⁸ m/s",
      },
      selfCheckExample: {
        prompt:
          "The magnetic field of an electromagnetic wave in vacuum has a peak value of \\(2.4 \\times 10^{-8}\\) T. Find the peak value of its electric field.",
        steps: [
          "\\(E_0 = cB_0 = 3 \\times 10^8 \\times 2.4 \\times 10^{-8}\\).",
          "\\(E_0 = 7.2\\) V/m.",
        ],
        answer: "7.2 V/m",
      },
      practiceSet: [
        {
          prompt: "A non-magnetic plastic has relative permittivity 4. Find the speed of electromagnetic waves in it.",
          answer: "\\(v = \\dfrac{c}{\\sqrt{\\varepsilon_r}} = \\dfrac{3 \\times 10^8}{2} = 1.5 \\times 10^8\\) m/s.",
        },
        {
          prompt: "Does a charge resting on a table send out electromagnetic waves?",
          answer: "No. Only an accelerated charge radiates.",
        },
        {
          prompt: "A charge oscillates 10⁶ times a second. What is the frequency of the waves it sends out?",
          answer: "\\(10^6\\) Hz, the same as the frequency of the oscillating charge.",
        },
      ],
      pyqExampleId: "91c0ec85-c9bf-4ec5-bde7-f9b4a3556332",
      traps: [
        {
          title: "Calling them longitudinal",
          body: "A sound wave in air pushes and pulls along its own path. The electric and magnetic fields of light swing across the path instead, which makes an electromagnetic wave transverse.",
        },
        {
          title: "Saying they need a medium",
          body: "Electromagnetic waves cross empty space, which is how sunlight reaches us. They can also pass through matter, so \"they travel only in vacuum\" is wrong too.",
        },
        {
          title: "Turning the field ratio upside down",
          body: "The electric field is the bigger number: \\(E_0 = cB_0\\), so \\(E_0/B_0 = c\\). Writing \\(B_0 = cE_0\\) gives a magnetic field of absurd size.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpew-polarised-sketch",
      name: "Sketching a linearly polarised wave",
      intuition:
        "Picture a rope stretched along the z-axis. One person shakes it up and down along x, another shakes a second rope side to side along y, both in step. The two ropes together look like an electromagnetic wave: two sine curves in planes at right angles, with crests in the same places.",
      definition:
        "- **Axes first:** draw x, y and z at right angles and label them. The wave travels along z.\n" +
        "- **Electric field:** a sine curve in the x-z plane, \\(E_x = E_0\\sin(kz - \\omega t)\\).\n" +
        "- **Magnetic field:** a sine curve in the y-z plane, \\(B_y = B_0\\sin(kz - \\omega t)\\), **in phase** with \\(E_x\\): both are zero at the same points and peak at the same points.\n" +
        "- **Label:** \\(\\vec{E}\\), \\(\\vec{B}\\), the direction of propagation and one wavelength \\(\\lambda\\).\n" +
        "- **Linearly polarised** means \\(\\vec{E}\\) always stays along one fixed line (here the x-axis).\n" +
        "- **The wave numbers:** \\(k = \\dfrac{2\\pi}{\\lambda}\\), \\(\\omega = 2\\pi\\nu\\), and the speed is \\(c = \\dfrac{\\omega}{k} = \\nu\\lambda\\).",
      formula: {
        label: "Fields of a wave moving along z",
        latex: "E_x = E_0 \\sin(kz - \\omega t), \\quad B_y = B_0 \\sin(kz - \\omega t), \\quad c = \\frac{\\omega}{k}",
        symbols: [
          { symbol: "\\(k\\)", meaning: "wave number, 2π/λ, in rad per metre" },
          { symbol: "\\(\\omega\\)", meaning: "angular frequency, 2πν, in rad per second" },
          { symbol: "\\(E_0, B_0\\)", meaning: "amplitudes of the two fields" },
        ],
      },
      authoredExample: {
        prompt:
          "The electric field of a wave in vacuum is \\(E_x = 12\\sin(4\\pi z - \\omega t)\\) V/m, with z in metres. Find its wavelength, frequency, angular frequency and the amplitude of its magnetic field.",
        steps: [
          "Given: \\(E_0 = 12\\) V/m, \\(k = 4\\pi\\) rad m⁻¹, \\(c = 3 \\times 10^8\\) m/s.",
          "Wavelength: \\(\\lambda = \\dfrac{2\\pi}{k} = \\dfrac{2\\pi}{4\\pi} = 0.5\\) m.",
          "Frequency: \\(\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^8}{0.5} = 6 \\times 10^8\\) Hz; so \\(\\omega = ck = 3 \\times 10^8 \\times 4\\pi \\approx 3.77 \\times 10^9\\) rad s⁻¹.",
          "Magnetic field: \\(B_0 = \\dfrac{E_0}{c} = \\dfrac{12}{3 \\times 10^8} = 4 \\times 10^{-8}\\) T, along y.",
        ],
        answer: "λ = 0.5 m, ν = 6 × 10⁸ Hz, ω ≈ 3.77 × 10⁹ rad/s, B₀ = 4 × 10⁻⁸ T",
      },
      selfCheckExample: {
        prompt:
          "An electromagnetic wave travels along the +x axis and its electric field points along the +y axis. Along which axis does its magnetic field point?",
        steps: [
          "The wave travels along \\(\\vec{E} \\times \\vec{B}\\), so \\(\\hat{j} \\times \\hat{B}\\) must be \\(\\hat{i}\\).",
          "\\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), so \\(\\vec{B}\\) is along +z.",
        ],
        answer: "Along the +z axis",
      },
      practiceSet: [
        {
          prompt: "Find the wave number k of an electromagnetic wave of frequency \\(1.5 \\times 10^8\\) Hz in vacuum.",
          answer: "\\(\\lambda = 2\\) m, so \\(k = \\dfrac{2\\pi}{\\lambda} = \\pi\\) rad m⁻¹.",
        },
        {
          prompt: "In an electromagnetic wave, does the magnetic field reach its peak before, after or at the same time as the electric field?",
          answer: "At the same time: the two fields are in phase.",
        },
        {
          prompt: "What does \"linearly polarised\" tell you about the electric field of a wave?",
          answer: "It always oscillates along one fixed line.",
        },
      ],
      pyqExampleId: "532b02a5-aca8-4e34-8d44-9cd3ed9a6cab",
      traps: [
        {
          title: "Drawing B a quarter wave behind E",
          body: "The two curves must cross the axis together and peak together. Shifting the magnetic curve by a quarter wavelength shows the fields out of phase, which is wrong.",
        },
        {
          title: "Both curves in one plane",
          body: "The electric curve goes in the x-z plane and the magnetic curve in the y-z plane. Two curves drawn on the same flat page with no third axis do not show that they are at right angles.",
        },
        {
          title: "An unlabelled sketch",
          body: "The diagram carries the mark. Label the three axes, \\(\\vec{E}\\), \\(\\vec{B}\\) and the direction of propagation; an unlabelled pair of waves earns little.",
        },
      ],
    },
  ],
};
