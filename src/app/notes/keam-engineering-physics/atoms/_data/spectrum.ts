import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_AT_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "Energy Levels and Hydrogen Spectrum",
  title: "Energy Levels and Hydrogen Spectrum",
  oneLineDefinition:
    "Energy of a level, ionisation, and the wavelengths of the series.",
  whyItMatters:
    "11 questions: 4 from KEAM Pharmacy and 7 from KEAM Engineering (4 from 2025). Name the lower level first, because it fixes the series.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepat-energy",
      name: "Energy levels and ionisation",
      intuition:
        "The electron is bound, so its energy is negative. Energy must be given to lift it to a higher level or to free it.",
      definition:
        "- \\(E_n=-\\dfrac{13.6}{n^2}Z^2\\) eV: −13.6, −3.40, −1.51, −0.85 eV for hydrogen.\n" +
        "- Ground state \\(n=1\\), first excited state \\(n=2\\), second excited state \\(n=3\\).\n" +
        "- \\(K=-E\\) and \\(U=2E\\).\n" +
        "- Greatest wavelength that ionises: \\(\\lambda=\\dfrac{hc}{E}\\), with \\(hc\\approx12400\\) eV Å.",
      visualizationSlug: "mp-bohr-energy-levels",
      formula: {
        label: "Energy of a level",
        latex: "E_n=-\\dfrac{13.6}{n^2}\\text{ eV}",
      },
      authoredExample: {
        prompt: "How much energy lifts hydrogen from the second to the third excited state?",
        steps: [
          "\\(n=3\\) to \\(n=4\\): \\(-0.85+1.51\\).",
        ],
        answer: "0.66 eV",
      },
      selfCheckExample: {
        prompt: "Find the greatest wavelength that ionises \\(He^+\\) in its ground state.",
        steps: [
          "\\(E=4\\times13.6=54.4\\) eV.",
          "\\(\\dfrac{12400}{54.4}\\).",
        ],
        answer: "About 228 Å",
      },
      practiceSet: [
        { prompt: "Energy to free an electron from n = 2 of hydrogen?", answer: "3.40 eV" },
        { prompt: "Kinetic energy in the ground state?", answer: "13.6 eV" },
        { prompt: "Potential energy in the ground state?", answer: "−27.2 eV" },
        { prompt: "Energy of the level n = ∞?", answer: "0" },
      ],
      pyqExampleId: "c680539a-7aab-4f4c-a2a0-aa6bf8106d59",
      traps: [
        {
          title: "Excited state number",
          body: "The first excited state is \\(n=2\\), not \\(n=1\\). A shift by one gives 10.2 eV, which is printed.",
        },
        {
          title: "Greatest wavelength, least energy",
          body: "For ionisation the energy must be at least 13.6 eV. So the wavelength must be at most \\(\\dfrac{hc}{13.6\\text{ eV}}\\).",
        },
        {
          title: "Level value or difference",
          body: "3.40 and 1.51 are the levels. The answer is their difference.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepat-series",
      name: "Spectral series",
      intuition:
        "Each series is a family of jumps that end on the same level. The smallest jump gives the longest wavelength and the jump from infinity the shortest.",
      definition:
        "- \\(\\dfrac1\\lambda=R\\left(\\dfrac{1}{n_1^2}-\\dfrac{1}{n_2^2}\\right)\\).\n" +
        "- Lyman \\(n_1=1\\) (ultraviolet), Balmer 2 (visible), Paschen 3, Brackett 4, Pfund 5 (infrared).\n" +
        "- Longest wavelength: \\(n_2=n_1+1\\). Shortest (series limit): \\(n_2=\\infty\\), \\(\\lambda=\\dfrac{n_1^2}{R}\\).\n" +
        "- First lines: Lyman \\(\\dfrac{4}{3R}\\), Balmer \\(\\dfrac{36}{5R}\\), Paschen \\(\\dfrac{144}{7R}\\).",
      visualizationSlug: "cet-hydrogen-series",
      formula: {
        label: "Rydberg formula",
        latex: "\\dfrac1\\lambda=R\\left(\\dfrac{1}{n_1^2}-\\dfrac{1}{n_2^2}\\right)",
      },
      authoredExample: {
        prompt: "Hydrogen emits light with \\(\\lambda=\\dfrac{16}{3R}\\). Find the transition.",
        steps: [
          "\\(\\dfrac{3}{16}=\\dfrac14-\\dfrac{1}{16}\\).",
        ],
        answer: "\\(n=4\\) to \\(n=2\\)",
      },
      selfCheckExample: {
        prompt: "Find the ratio of the longest wavelengths of the Lyman and Paschen series.",
        steps: [
          "\\(\\dfrac{4}{3}\\times\\dfrac{7}{144}\\).",
        ],
        answer: "\\(7:108\\)",
      },
      practiceSet: [
        { prompt: "Series in the visible region?", answer: "Balmer" },
        { prompt: "Shortest wavelength of the Lyman series?", answer: "\\(\\dfrac1R\\)" },
        { prompt: "Shortest wavelength of the Balmer series?", answer: "\\(\\dfrac4R\\)" },
        { prompt: "Lines possible from n = 4?", answer: "6" },
      ],
      pyqExampleId: "17119ba7-b6e6-4e3c-874f-10b26c662a1c",
      traps: [
        {
          title: "Wave number or wavelength",
          body: "The ratio of wave numbers is the inverse of the ratio of wavelengths. Both \\(5:27\\) and \\(27:5\\) are correct answers to different questions.",
        },
        {
          title: "Shortest is from infinity",
          body: "The jump from the next level is the longest wavelength of a series, not the shortest.",
        },
        {
          title: "Emission goes down",
          body: "Light is emitted when the electron falls. The first number in the pair is then the larger one.",
        },
      ],
    },
  ],
};
