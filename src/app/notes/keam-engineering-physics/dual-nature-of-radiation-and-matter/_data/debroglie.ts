import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_DN_DEBROGLIE_NOTE: SubtopicNote = {
  subtopicName: "De Broglie Wavelength",
  title: "De Broglie Wavelength",
  oneLineDefinition:
    "Wavelength of a moving particle from its momentum, energy or accelerating voltage.",
  whyItMatters:
    "16 questions: 3 from KEAM Pharmacy and 13 from KEAM Engineering (5 from 2026). Choose the form that contains what is equal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepdn-momentum",
      name: "Wavelength and momentum",
      intuition:
        "Every moving particle has a wave with it. A large momentum means a short wave, so we never notice it for a cricket ball.",
      definition:
        "- \\(\\lambda=\\dfrac hp=\\dfrac{h}{mv}\\).\n" +
        "- Photon: \\(p=\\dfrac Ec=\\dfrac h\\lambda\\), so its de Broglie wavelength equals its own wavelength.\n" +
        "- Equal wavelengths mean equal momenta.\n" +
        "- Photon \\(\\lambda_0=\\dfrac{hc}{E}\\), particle \\(\\lambda_p=\\dfrac{h}{\\sqrt{2mE}}\\). For equal energies \\(\\lambda_0\\propto\\lambda_p^2\\).",
      formula: {
        label: "De Broglie relation",
        latex: "\\lambda=\\dfrac hp=\\dfrac{h}{mv}",
      },
      authoredExample: {
        prompt: "Three particles have de Broglie wavelengths in the ratio \\(2:3:4\\). Find the ratio of their momenta.",
        steps: [
          "\\(\\dfrac12:\\dfrac13:\\dfrac14\\). Multiply by 12.",
        ],
        answer: "\\(6:4:3\\)",
      },
      selfCheckExample: {
        prompt: "A particle has 100 times the mass of another and half its speed. Find the ratio of its wavelength to that of the other.",
        steps: [
          "\\(\\dfrac{1}{100\\times\\dfrac12}\\).",
        ],
        answer: "\\(1:50\\)",
      },
      practiceSet: [
        { prompt: "Momentum doubled: wavelength?", answer: "halved" },
        { prompt: "Electron and proton with equal speed: longer wave?", answer: "electron" },
        { prompt: "Mass and speed both doubled: wavelength?", answer: "\\(\\dfrac14\\)" },
        { prompt: "Wavelength of a particle at rest?", answer: "infinite" },
      ],
      pyqExampleId: "99eb19ca-e479-4502-8052-4cda4d597def",
      traps: [
        {
          title: "Inverse of three numbers",
          body: "\\(1:2:3\\) becomes \\(6:3:2\\), not \\(3:2:1\\). Turn each number over, then clear the fractions.",
        },
        {
          title: "Photon has no mass",
          body: "For a photon use \\(E=pc\\). The form with \\(\\sqrt{2mE}\\) is for a particle with mass.",
        },
        {
          title: "Both factors divide",
          body: "With 2000 times the mass and 3 times the speed, the wavelength is smaller by the product of the two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepdn-kinetic",
      name: "Wavelength and kinetic energy",
      intuition:
        "Momentum is the root of twice the mass times the kinetic energy. So both mass and energy come in with a square root.",
      definition:
        "- \\(\\lambda=\\dfrac{h}{\\sqrt{2mK}}\\).\n" +
        "- Same \\(K\\): \\(\\lambda\\propto\\dfrac{1}{\\sqrt m}\\), so the lighter particle has the longer wave.\n" +
        "- Same mass: \\(\\lambda\\propto\\dfrac{1}{\\sqrt K}\\).\n" +
        "- Proton to electron at the same \\(K\\): \\(1:\\sqrt{1836}\\).",
      formula: {
        label: "From kinetic energy",
        latex: "\\lambda=\\dfrac{h}{\\sqrt{2mK}}",
      },
      authoredExample: {
        prompt: "Two electrons have kinetic energies of 0.5 eV and 8 eV. Find the ratio of their wavelengths.",
        steps: [
          "\\(\\sqrt{\\dfrac{8}{0.5}}\\).",
        ],
        answer: "\\(4:1\\)",
      },
      selfCheckExample: {
        prompt: "A proton and an alpha particle have equal kinetic energy. Find \\(\\lambda_p:\\lambda_\\alpha\\).",
        steps: [
          "\\(\\sqrt{\\dfrac41}\\).",
        ],
        answer: "\\(2:1\\)",
      },
      practiceSet: [
        { prompt: "K made 9 times: wavelength?", answer: "\\(\\dfrac13\\)" },
        { prompt: "Same K, masses 1:16: ratio of the wavelengths?", answer: "\\(4:1\\)" },
        { prompt: "Wavelength doubled: kinetic energy?", answer: "\\(\\dfrac14\\)" },
        { prompt: "Same K, deuteron or proton: longer wave?", answer: "proton" },
      ],
      pyqExampleId: "67df3c27-495d-405d-a136-08d9af811068",
      traps: [
        {
          title: "Root of the ratio",
          body: "A hundredfold ratio of energies gives only a tenfold ratio of wavelengths.",
        },
        {
          title: "Put K in as given",
          body: "If the kinetic energy is named \\(2E\\), the root holds \\(4mE\\), so a 2 comes out. \\(\\dfrac{h}{\\sqrt{2mE}}\\) belongs to energy \\(E\\).",
        },
        {
          title: "Which one is first",
          body: "\\(\\lambda_p:\\lambda_e\\) is less than 1. The option with the large number first is for the opposite order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepdn-voltage",
      name: "Electron accelerated by a voltage",
      intuition:
        "A voltage gives an electron the energy \\(eV\\). Put this in place of the kinetic energy and only \\(V\\) is left to change.",
      definition:
        "- \\(\\lambda=\\dfrac{h}{\\sqrt{2meV}}=\\dfrac{1.227}{\\sqrt V}\\) nm for an electron.\n" +
        "- \\(\\lambda\\propto\\dfrac{1}{\\sqrt V}\\).\n" +
        "- 100 V gives about 0.12 nm, in the X-ray region and near the spacing of atoms in a crystal.\n" +
        "- For other particles use their own \\(m\\) and \\(q\\): \\(\\lambda=\\dfrac{h}{\\sqrt{2mqV}}\\).",
      formula: {
        label: "Electron",
        latex: "\\lambda=\\dfrac{1.227}{\\sqrt V}\\text{ nm}",
      },
      authoredExample: {
        prompt: "An electron has a wavelength \\(\\lambda\\) at 50 V. What is its wavelength at 450 V?",
        steps: [
          "\\(\\sqrt{\\dfrac{50}{450}}\\).",
        ],
        answer: "\\(\\dfrac\\lambda3\\)",
      },
      selfCheckExample: {
        prompt: "What voltage gives an electron a wavelength of 0.2454 nm?",
        steps: [
          "\\(\\sqrt V=\\dfrac{1.227}{0.2454}=5\\).",
        ],
        answer: "25 V",
      },
      practiceSet: [
        { prompt: "V made 4 times: wavelength?", answer: "halved" },
        { prompt: "Electron through 100 V: wavelength?", answer: "0.1227 nm" },
        { prompt: "V = 36 V: energy of the electron?", answer: "36 eV" },
        { prompt: "Same V, proton or electron: longer wave?", answer: "electron" },
      ],
      pyqExampleId: "ce74d4da-7276-402e-a940-e3106d3cc988",
      traps: [
        {
          title: "Lower voltage, longer wave",
          body: "A fall of the voltage makes the wave longer, so the factor is above 1.",
        },
        {
          title: "Nanometre and ångström",
          body: "\\(\\dfrac{1.227}{\\sqrt V}\\) is in nm. In Å the number is 12.27.",
        },
      ],
    },
  ],
};
