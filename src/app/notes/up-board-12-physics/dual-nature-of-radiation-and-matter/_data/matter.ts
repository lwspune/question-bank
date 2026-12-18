import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_DN_MATTER_NOTE: SubtopicNote = {
  subtopicName: "Wave Nature of Matter",
  title: "Matter Waves: the de Broglie Wavelength",
  oneLineDefinition:
    "Every moving particle has a wave of wavelength λ = h/p = h/√(2mK); for a charge accelerated through V it is h/√(2mqV), and for electrons about 1.227/√V nm.",
  whyItMatters:
    "24 questions, from every year from 2023 to 2026, five to seven each year. What matter waves are, the formula λ = h/mv and its form in kinetic energy, derived or written, came in every year: four times in 2023, twice in 2024, four times in 2025 and once in 2026; two of these were MCQs on what λ does not depend on (2023, 2026). Particles accelerated through the same voltage (a proton and an α-particle, an electron and a proton) came in 2023, three times in 2025 and in 2026. Comparisons at the same energy or wavelength were asked three times in 2024 and twice in 2026. Wavelength sums for a thermal neutron (2024), a 12.8 MeV neutron (2026) and an electron freed by light (2026) complete the set.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppdn-de-broglie",
      name: "de Broglie's hypothesis and the wavelength",
      intuition:
        "If light, a wave, can act like particles, de Broglie asked whether particles might act like waves. He gave every moving body a wavelength h/p. For a cricket ball it is far too small ever to notice; for an electron it is about the spacing of atoms, so electrons diffract from crystals.",
      definition:
        "- **Matter waves:** waves associated with every moving material particle.\n" +
        "- \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2mK}}\\): λ is the wave property, p the particle property, joined by h.\n" +
        "- **Properties:** not electromagnetic and not mechanical; exist for charged and neutral particles alike; λ does not depend on charge; a particle at rest has no matter wave; their phase speed can exceed c, so they are not physical waves you can see.\n" +
        "- Lighter or slower particles have longer λ; λ–p graph is a rectangular hyperbola.\n" +
        "- **Evidence:** Davisson and Germer's electron diffraction experiment (1927).\n" +
        "- Wave and particle natures are never seen in the same experiment (Bohr's complementarity).",
      formula: {
        label: "de Broglie wavelength",
        latex: "\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}",
      },
      authoredExample: {
        prompt: "Find the de Broglie wavelength of an electron (m = 9.1 × 10⁻³¹ kg) moving at 2 × 10⁶ m/s.",
        steps: [
          "\\(p = 9.1 \\times 10^{-31} \\times 2 \\times 10^6 = 1.82 \\times 10^{-24}\\) kg m/s.",
          "\\(\\lambda = \\dfrac{6.63 \\times 10^{-34}}{1.82 \\times 10^{-24}} \\approx 3.6 \\times 10^{-10}\\) m = 3.6 Å.",
        ],
        answer: "About 3.6 Å",
      },
      selfCheckExample: {
        prompt: "Which experiment showed that electrons behave as waves?",
        steps: ["Electrons scattered from a nickel crystal gave a diffraction peak."],
        answer: "The Davisson and Germer experiment",
      },
      practiceSet: [
        { prompt: "On which of mass, speed and charge does the de Broglie wavelength not depend?", answer: "Charge" },
        { prompt: "The speed of a particle is doubled. What happens to λ?", answer: "It is halved" },
      ],
      pyqExampleId: "c31e2414-50b3-4584-8a71-86c978e6f064",
      traps: [
        {
          title: "Matter waves are electromagnetic",
          body: "A neutron has a matter wave though it has no charge. Matter waves are neither electromagnetic nor mechanical.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppdn-accelerated",
      name: "Charged particles accelerated through a voltage",
      intuition:
        "A charge q falling through V gains kinetic energy qV. Put that into λ = h/√(2mK): heavier particles and bigger charges both end up with shorter waves, and raising the voltage four times only halves λ.",
      definition:
        "- Kinetic energy K = qV, so \\(\\lambda = \\dfrac{h}{\\sqrt{2mqV}}\\), and \\(\\lambda \\propto \\dfrac{1}{\\sqrt{V}}\\).\n" +
        "- **Electron:** \\(\\lambda = \\dfrac{1.227}{\\sqrt{V}}\\) nm.\n" +
        "- **Same V, different particles:** \\(\\dfrac{\\lambda_1}{\\lambda_2} = \\sqrt{\\dfrac{m_2 q_2}{m_1 q_1}}\\).\n" +
        "- Proton and α-particle (mass 4m, charge 2e): \\(\\dfrac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{8} = 2\\sqrt{2}\\).\n" +
        "- Electron and proton (same charge): \\(\\dfrac{\\lambda_e}{\\lambda_p} = \\sqrt{\\dfrac{m_p}{m_e}}\\).",
      formula: {
        label: "Accelerated through V",
        latex: "\\lambda = \\frac{h}{\\sqrt{2mqV}}, \\qquad \\lambda_e = \\frac{1.227}{\\sqrt{V}}\\ \\text{nm}",
      },
      authoredExample: {
        prompt: "Find the de Broglie wavelength of an electron accelerated through 100 V. What will it be at 400 V?",
        steps: [
          "\\(\\lambda = \\dfrac{1.227}{\\sqrt{100}} = 0.1227\\) nm.",
          "Four times the voltage halves λ: about 0.061 nm.",
        ],
        answer: "0.123 nm; 0.061 nm",
      },
      selfCheckExample: {
        prompt: "A deuteron (mass 2m, charge e) and a proton are accelerated through the same voltage. Which has the longer wavelength?",
        steps: ["λ ∝ 1/√(mq); the proton has the smaller mq."],
        answer: "The proton, by √2",
      },
      practiceSet: [
        { prompt: "The accelerating voltage is made nine times. What happens to λ?", answer: "It becomes one third" },
      ],
      pyqExampleId: "eef2a826-983a-4ac2-80b9-267f3eac670f",
      traps: [
        {
          title: "Forgetting the α-particle's charge",
          body: "An α-particle has charge 2e as well as mass 4m, so for the same V the ratio is √8, not √4.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppdn-compare",
      name: "Comparing wavelengths and energies",
      intuition:
        "Same wavelength means same momentum, since λ = h/p. Then the energy depends on what the thing is: a particle's K = p²/2m, a photon's E = pc. Same energy, on the other hand, gives the lighter particle the longer wave.",
      definition:
        "- **Same kinetic energy:** \\(\\lambda \\propto \\dfrac{1}{\\sqrt{m}}\\), so the lightest particle has the longest λ (electron > proton > α).\n" +
        "- **Same wavelength** (same p): particle \\(K = \\dfrac{p^2}{2m}\\), so the lighter particle has more energy; a photon (E = pc) has much more energy than an electron of the same λ.\n" +
        "- **Photon and particle of the same energy E:** \\(\\lambda_{ph} = \\dfrac{hc}{E}\\), \\(\\lambda_{particle} = \\dfrac{h}{\\sqrt{2mE}}\\), ratio \\(c\\sqrt{\\dfrac{2m}{E}}\\).",
      formula: {
        label: "Comparisons",
        latex: "\\text{same } K: \\lambda \\propto \\frac{1}{\\sqrt{m}}, \\qquad \\text{same } \\lambda: K = \\frac{p^2}{2m}, \\quad E_{ph} = pc",
      },
      authoredExample: {
        prompt: "An electron and a deuteron (mass 3670 times the electron's) have the same kinetic energy. Find the ratio of their de Broglie wavelengths.",
        steps: ["\\(\\dfrac{\\lambda_e}{\\lambda_d} = \\sqrt{\\dfrac{m_d}{m_e}} = \\sqrt{3670} \\approx 61\\)."],
        answer: "About 61 : 1",
      },
      selfCheckExample: {
        prompt: "An electron and a proton have the same de Broglie wavelength. Which has more kinetic energy?",
        steps: ["Same p, and K = p²/2m is larger for the lighter particle."],
        answer: "The electron",
      },
      practiceSet: [
        { prompt: "An electron, a proton and an α-particle have the same kinetic energy. Which has the longest de Broglie wavelength?", answer: "The electron" },
      ],
      pyqExampleId: "c675bc4c-3f97-461d-9d59-e2f0cd9f5a8b",
      traps: [
        {
          title: "Same λ means same energy",
          body: "Same λ means same MOMENTUM. The energies differ: the photon's is pc, much larger than an electron's p²/2m.",
        },
      ],
    },
  ],
};
