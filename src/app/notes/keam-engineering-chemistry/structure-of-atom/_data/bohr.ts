import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_SA_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model and Matter Waves",
  title: "Bohr Model and Matter Waves",
  oneLineDefinition:
    "Radius of orbits, what the model can and cannot explain, de Broglie wavelength and uncertainty.",
  whyItMatters:
    "14 questions: 6 from KEAM Pharmacy and 8 from KEAM Engineering (7 of them EASY). Two of them ask only for the limits of Bohr's model.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecsa-model",
      name: "Bohr radius and limits of the model",
      intuition:
        "Bohr allowed only orbits with fixed angular momentum. This works for one electron. With two or more electrons the model fails.",
      definition:
        "- \\(r_n=\\dfrac{52.9\\,n^2}{Z}\\) pm.\n" +
        "- \\(E_n=-2.18\\times10^{-18}\\dfrac{Z^2}{n^2}\\) J.\n" +
        "- Angular momentum \\(mvr=\\dfrac{nh}{2\\pi}\\).\n" +
        "- Rydberg: \\(\\bar\\nu=R_H\\left(\\dfrac{1}{n_1^2}-\\dfrac{1}{n_2^2}\\right)\\), with \\(R_H\\) in \\(\\text{cm}^{-1}\\).\n" +
        "- Works for H, \\(\\mathrm{He^+}\\), \\(\\mathrm{Li^{2+}}\\).\n" +
        "- Fails for: fine details of the hydrogen spectrum, two-electron atoms, splitting in a magnetic field (Zeeman) or an electric field (Stark), and why atoms form molecules.\n" +
        "- Series of hydrogen lines: Lyman (to \\(n=1\\)) ultraviolet, Balmer (to \\(n=2\\)) visible, Paschen, Brackett and Pfund infrared.",
      visualizationSlug: "atom-bohr-shells",
      formula: {
        label: "Radius of an orbit",
        latex: "r_n=\\dfrac{52.9\\,n^2}{Z}\\text{ pm}",
      },
      authoredExample: {
        prompt: "Find the radius of the third orbit of \\(\\mathrm{Li^{2+}}\\).",
        steps: [
          "\\(n=3\\) and \\(Z=3\\): \\(\\dfrac{52.9\\times9}{3}\\).",
        ],
        answer: "158.7 pm",
      },
      selfCheckExample: {
        prompt: "In which orbit of hydrogen is the radius 25 times that of the first?",
        steps: [
          "\\(n^2=25\\).",
        ],
        answer: "The fifth",
      },
      practiceSet: [
        { prompt: "Ratio of first radii of H and \\(\\mathrm{He^+}\\)?", answer: "2 : 1" },
        { prompt: "Unit of the Rydberg constant?", answer: "\\(\\text{cm}^{-1}\\)" },
        { prompt: "Splitting of lines in an electric field?", answer: "Stark effect" },
        { prompt: "Radius of the first orbit of hydrogen?", answer: "52.9 pm" },
      ],
      pyqExampleId: "f55ac017-89a2-4677-aee7-f800b8c23e3b",
      traps: [
        {
          title: "\\(n\\) without the square",
          body: "The radius grows with \\(n^2\\). The value for \\(n\\) alone, twice the first radius, is printed for the second orbit.",
        },
        {
          title: "Explains or fails to explain",
          body: "Statements about splitting are true only when they say that the model fails. \"It explains the splitting\" is false.",
        },
        {
          title: "Forgetting \\(Z\\)",
          body: "For \\(\\mathrm{He^+}\\) divide by 2. The hydrogen value is among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsa-wave",
      name: "de Broglie wavelength and uncertainty principle",
      intuition:
        "A moving particle also behaves as a wave. This is why its position and momentum cannot both be known exactly.",
      definition:
        "- \\(\\lambda=\\dfrac hp=\\dfrac{h}{mv}\\).\n" +
        "- From kinetic energy: \\(p=\\sqrt{2mK}\\), so \\(\\lambda=\\dfrac{h}{\\sqrt{2mK}}\\) and \\(K=\\dfrac{h^2}{2m\\lambda^2}\\).\n" +
        "- Heisenberg: \\(\\Delta x\\,\\Delta p\\ge\\dfrac{h}{4\\pi}\\).\n" +
        "- If one uncertainty is zero, the other is infinite.",
      formula: {
        label: "de Broglie",
        latex: "\\lambda=\\dfrac{h}{mv}",
      },
      authoredExample: {
        prompt: "A particle of mass \\(3.3\\times10^{-30}\\) kg moves at \\(2\\times10^5\\) m/s. Find \\(\\lambda\\). Take \\(h=6.6\\times10^{-34}\\) J s.",
        steps: [
          "\\(mv=6.6\\times10^{-25}\\).",
          "\\(\\dfrac{6.6\\times10^{-34}}{6.6\\times10^{-25}}=10^{-9}\\) m.",
        ],
        answer: "1 nm",
      },
      selfCheckExample: {
        prompt: "A particle of mass \\(2\\times10^{-30}\\) kg has momentum \\(2\\times10^{-25}\\) kg m/s. Find its kinetic energy.",
        steps: [
          "\\(\\dfrac{p^2}{2m}=\\dfrac{4\\times10^{-50}}{4\\times10^{-30}}\\).",
        ],
        answer: "\\(10^{-20}\\) J",
      },
      practiceSet: [
        { prompt: "Speed doubled: de Broglie wavelength?", answer: "halved" },
        { prompt: "Kinetic energy 4 times: wavelength?", answer: "half" },
        { prompt: "Position known exactly: uncertainty of momentum?", answer: "infinite" },
        { prompt: "Same speed: electron or proton with the longer wave?", answer: "electron" },
      ],
      pyqExampleId: "e5d39236-d2bf-4ece-a31f-2058b8cf8a23",
      traps: [
        {
          title: "Factor 2 in kinetic energy",
          body: "\\(K=\\dfrac{p^2}{2m}\\). Leaving out the 2 gives twice the value, and it is printed.",
        },
        {
          title: "\\(\\dfrac{h}{4\\pi}\\) is not the answer",
          body: "That is the smallest product of the two uncertainties. If one is zero, the other has no limit.",
        },
        {
          title: "nm at the end",
          body: "\\(10^{-9}\\) m is 1 nm. Read the unit asked in the stem.",
        },
      ],
    },
  ],
};
