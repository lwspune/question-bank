import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AT_SPECTRA_NOTE: SubtopicNote = {
  subtopicName: "Atomic Spectra",
  title: "Line Spectra and Energy Levels",
  oneLineDefinition:
    "An atom can hold only definite energies, so it emits or absorbs only photons with hν equal to the gap between two levels; energies of jumps add, so their 1/λ values add too.",
  whyItMatters:
    "3 questions, from 2023 and 2026: why atoms absorb or emit only definite frequencies (2026), the wavelength of a third line from two known ones on an energy level diagram (2023), and all the lines from a figure of an atom raised to a higher level, with two of their wavelengths (2026). Each is a short question that rests on the single rule hν = E₂ − E₁.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppat-line-spectrum",
      name: "Photons from jumps between levels",
      intuition:
        "Think of energy levels as the rungs of a ladder with no places between them. An electron can only jump from rung to rung, and the photon it gives out or takes in must carry exactly the height of the jump. So every element shows only its own set of colours.",
      definition:
        "- **Emission:** an electron falling from level E₂ to E₁ gives a photon with \\(h\\nu = \\dfrac{hc}{\\lambda} = E_2 - E_1\\). **Absorption** is the reverse.\n" +
        "- Levels are discrete, so only definite frequencies appear: a **line spectrum**, different for each element.\n" +
        "- **Three levels A < B < C:** \\(E_{CA} = E_{CB} + E_{BA}\\), so \\(\\dfrac{1}{\\lambda_{CA}} = \\dfrac{1}{\\lambda_{CB}} + \\dfrac{1}{\\lambda_{BA}}\\).\n" +
        "- From level n down to the ground state, every downward jump is possible: \\(\\dfrac{n(n - 1)}{2}\\) lines.\n" +
        "- Handy form: \\(\\lambda(\\text{Å}) = \\dfrac{12400}{\\Delta E(\\text{eV})}\\).",
      formula: {
        label: "Transition rule",
        latex: "h\\nu = E_2 - E_1, \\qquad \\lambda = \\frac{hc}{E_2 - E_1}, \\qquad \\frac{1}{\\lambda_{CA}} = \\frac{1}{\\lambda_{CB}} + \\frac{1}{\\lambda_{BA}}",
      },
      authoredExample: {
        prompt: "An atom has levels at 0, 3.1 eV and 4.96 eV. Find the wavelengths of the lines it emits when it falls from the top level.",
        steps: [
          "4.96 → 0: \\(\\lambda = \\dfrac{12400}{4.96} = 2500\\) Å.",
          "4.96 → 3.1: \\(\\Delta E = 1.86\\) eV, \\(\\lambda = 6667\\) Å.",
          "3.1 → 0: \\(\\lambda = 4000\\) Å.",
        ],
        answer: "2500 Å, 6667 Å and 4000 Å",
      },
      selfCheckExample: {
        prompt: "An atom is raised to its fifth level. How many emission lines can it give on returning to the ground state?",
        steps: ["n(n − 1)/2 with n = 5."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Why does an atom emit only definite frequencies?", answer: "Its energy levels are discrete, and each photon carries the energy difference of two levels" },
        { prompt: "Two jumps give 2000 Å and 4000 Å and together make a third jump. Find its wavelength.", answer: "About 1333 Å" },
      ],
      pyqExampleId: "b145d02d-e1ec-40b2-ac74-4ab922881c07",
      traps: [
        {
          title: "Adding wavelengths",
          body: "Energies add, so 1/λ values add. The wavelength of the combined jump is SHORTER than either, never their sum.",
        },
      ],
    },
  ],
};
