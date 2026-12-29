import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SA_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Dual Nature and Uncertainty",
  title: "Dual Nature and Uncertainty",
  oneLineDefinition:
    "Matter as a wave, light as a particle, and the limit on what can be measured.",
  whyItMatters:
    "3 questions. Each one is a single formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccsa-debroglie",
      name: "de Broglie equation and photon momentum",
      intuition:
        "One relation joins the wave side and the particle side. The larger the momentum, the shorter the wavelength.",
      definition:
        "- \\(\\lambda=\\dfrac hp=\\dfrac h{mv}\\), with \\(h=6.626\\times10^{-34}\\) J s.\n" +
        "- For a photon: \\(p=\\dfrac h\\lambda\\) and \\(E=\\dfrac{hc}\\lambda\\). A photon has momentum but no rest mass.\n" +
        "- With kinetic energy: \\(\\lambda=\\dfrac h{\\sqrt{2mK}}\\).\n" +
        "- For an electron through \\(V\\) volts: \\(\\lambda=\\dfrac{12.27}{\\sqrt V}\\) Å.\n" +
        "- 1 J s = 1 kg m² s⁻¹, so \\(\\dfrac h\\lambda\\) comes out in kg m s⁻¹.",
      formula: {
        label: "de Broglie",
        latex: "\\lambda=\\dfrac hp=\\dfrac h{mv}",
      },
      authoredExample: {
        prompt: "Find the wavelength of a ball of mass 0.1 kg moving at 10 m/s.",
        steps: [
          "\\(p=0.1\\times10=1\\) kg m/s.",
          "\\(\\lambda=\\dfrac{6.6\\times10^{-34}}1\\).",
        ],
        answer: "\\(6.6\\times10^{-34}\\) m",
      },
      selfCheckExample: {
        prompt: "A photon has momentum \\(1.1\\times10^{-27}\\) kg m/s. Find its wavelength. \\(h=6.6\\times10^{-34}\\) J s.",
        steps: [
          "\\(\\dfrac{6.6\\times10^{-34}}{1.1\\times10^{-27}}\\).",
        ],
        answer: "\\(6\\times10^{-7}\\) m",
      },
      practiceSet: [
        { prompt: "Momentum doubled: wavelength?", answer: "halved" },
        { prompt: "Same speed, proton or electron: longer wavelength?", answer: "electron" },
        { prompt: "Electron through 100 V: wavelength in Å?", answer: "1.227 Å" },
        { prompt: "Unit of h divided by wavelength?", answer: "kg m s⁻¹" },
      ],
      pyqExampleId: "83dbcea8-d0d7-424f-8f27-b9a5a6320bf0",
      traps: [
        {
          title: "Multiplying h and the wavelength",
          body: "\\(6.6\\times10^{-34}\\times2.2\\times10^{-11}=1.452\\times10^{-44}\\) was an option. Momentum needs a division.",
        },
        {
          title: "Dividing upside down",
          body: "\\(\\dfrac{2.2\\times10^{-11}}{6.6\\times10^{-34}}\\) gives a huge number, \\(10^{22}\\). A photon's momentum is always tiny.",
        },
        {
          title: "mp in the bottom",
          body: "\\(\\dfrac h{mp}\\) looks close to the right equation. Since \\(p=mv\\) already contains the mass, do not write it twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsa-uncertainty",
      name: "Heisenberg uncertainty principle",
      intuition:
        "You cannot know the exact place and the exact momentum of a small particle together. For heavy objects the limit is far too small to notice.",
      definition:
        "- \\(\\Delta x\\cdot\\Delta p\\ge\\dfrac h{4\\pi}\\), and \\(\\Delta p=m\\,\\Delta v\\).\n" +
        "- So \\(\\Delta x\\cdot\\Delta v\\ge\\dfrac h{4\\pi m}\\).\n" +
        "- \\(\\dfrac h{4\\pi}=5.27\\times10^{-35}\\) J s. Learn this number.\n" +
        "- The principle rules out fixed orbits, so it is one reason why the Bohr model fails.",
      formula: {
        label: "In terms of velocity",
        latex: "\\Delta x\\cdot\\Delta v=\\dfrac h{4\\pi m}",
      },
      authoredExample: {
        prompt: "An electron (\\(m=9.1\\times10^{-31}\\) kg) is located within \\(10^{-10}\\) m. Find the least \\(\\Delta v\\).",
        steps: [
          "\\(\\dfrac{5.27\\times10^{-35}}{9.1\\times10^{-31}\\times10^{-10}}\\).",
        ],
        answer: "\\(5.8\\times10^5\\) m/s",
      },
      selfCheckExample: {
        prompt: "Find \\(\\Delta x\\cdot\\Delta v\\) for a mass of \\(10^{-3}\\) kg.",
        steps: [
          "\\(\\dfrac{5.27\\times10^{-35}}{10^{-3}}\\).",
        ],
        answer: "\\(5.3\\times10^{-32}\\) m² s⁻¹",
      },
      practiceSet: [
        { prompt: "Place known exactly: uncertainty in momentum?", answer: "infinite" },
        { prompt: "Mass 10 times larger: the product of the two uncertainties?", answer: "10 times smaller" },
        { prompt: "Value of \\(\\dfrac h{4\\pi}\\)?", answer: "\\(5.27\\times10^{-35}\\) J s" },
        { prompt: "Does the principle matter for a cricket ball?", answer: "no" },
      ],
      pyqExampleId: "14dc3a36-52c6-40ff-bc3c-4b8a64865bac",
      traps: [
        {
          title: "Mass left out",
          body: "The question asks for \\(\\Delta v\\cdot\\Delta x\\), not \\(\\Delta p\\cdot\\Delta x\\). Divide by the mass \\(10^{-6}\\) kg.",
        },
        {
          title: "Direction of the power",
          body: "Dividing by \\(10^{-6}\\) makes the number larger: \\(10^{-35}\\) becomes \\(10^{-29}\\). The unit m² s⁻¹ tells you that the mass has been divided out.",
        },
        {
          title: "h over 2 pi",
          body: "The limit has \\(4\\pi\\). With \\(2\\pi\\) the answer is twice as big.",
        },
      ],
    },
  ],
};
