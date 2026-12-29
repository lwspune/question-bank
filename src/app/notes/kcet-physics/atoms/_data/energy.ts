import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_AT_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Energy Levels and Hydrogen Lines",
  title: "Energy Levels and Hydrogen Lines",
  oneLineDefinition:
    "Kinetic, potential and total energy of the electron, and how wavelengths add.",
  whyItMatters:
    "3 questions, 2 from 2026. Two signs and one factor of 2 decide them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpat-levels",
      name: "Energies of the electron",
      intuition:
        "The electron is bound to the nucleus, so its total energy is negative. When it falls to a lower orbit it moves faster, like a skater who goes down into a bowl. But it loses more potential energy than it gains in speed.",
      definition:
        "- \\(E_n=-\\dfrac{13.6\\,Z^2}{n^2}\\) eV.\n" +
        "- \\(K=-E\\) and \\(U=2E\\).\n" +
        "- Falling to a lower \\(n\\): \\(K\\) rises, \\(U\\) and \\(E\\) fall.\n" +
        "- Ionisation from level \\(n\\) needs \\(\\dfrac{13.6}{n^2}\\) eV.\n" +
        "- Photon: \\(h\\nu=E_2-E_1\\).",
      visualizationSlug: "mp-bohr-energy-levels",
      formula: {
        label: "The three energies",
        latex: "K=-E,\\qquad U=2E",
      },
      authoredExample: {
        prompt: "Find \\(K\\), \\(U\\) and \\(E\\) of the electron in hydrogen for \\(n=2\\).",
        steps: [
          "\\(E=-\\dfrac{13.6}4=-3.4\\) eV.",
        ],
        answer: "K = 3.4 eV, U = −6.8 eV, E = −3.4 eV",
      },
      selfCheckExample: {
        prompt: "How much energy lifts an electron in hydrogen from \\(n=1\\) to \\(n=2\\)?",
        steps: [
          "\\(-3.4-(-13.6)\\).",
        ],
        answer: "10.2 eV",
      },
      practiceSet: [
        { prompt: "E = −1.51 eV: K?", answer: "1.51 eV" },
        { prompt: "E for n = 1 in He⁺?", answer: "−54.4 eV" },
        { prompt: "Largest possible total energy of a bound electron?", answer: "Just below 0" },
        { prompt: "Can K be negative?", answer: "Never" },
      ],
      pyqExampleId: "4df1c206-eb3c-4af7-ae08-324977eb0180",
      traps: [
        {
          title: "Kinetic energy is positive",
          body: "Two options gave \\(E_K\\) with a minus sign. They are out before you calculate anything.",
        },
        {
          title: "Check the sum",
          body: "\\(13.6-27.2=-13.6\\). In the option with \\(-6.8\\) the three numbers do not add up.",
        },
        {
          title: "Decrease means more negative",
          body: "From \\(-3.4\\) to \\(-13.6\\) is a decrease. Potential and total energy both become more negative, and kinetic energy grows.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpat-lines",
      name: "Wavelengths of hydrogen",
      intuition:
        "One big jump down gives the same energy as two smaller jumps between the same levels. Energies add. Because energy goes with \\(\\dfrac1\\lambda\\), it is the inverse wavelengths that add.",
      definition:
        "- \\(\\dfrac1\\lambda=RZ^2\\left(\\dfrac1{n_1^2}-\\dfrac1{n_2^2}\\right)\\).\n" +
        "- Big jump \\(=\\) sum of the small jumps: \\(\\dfrac1{\\lambda}=\\dfrac1{\\lambda_a}+\\dfrac1{\\lambda_b}\\).\n" +
        "- Lyman \\(n_1=1\\) (ultraviolet), Balmer 2 (visible), Paschen 3 (infrared).\n" +
        "- Lines possible from level \\(n\\): \\(\\dfrac{n(n-1)}2\\).\n" +
        "- The largest jump has the shortest wavelength.",
      visualizationSlug: "cet-hydrogen-series",
      formula: {
        label: "Adding two jumps",
        latex: "\\dfrac1\\lambda=\\dfrac1{\\lambda_a}+\\dfrac1{\\lambda_b}",
      },
      authoredExample: {
        prompt: "An atom falls from C to B with 600 nm and from B to A with 300 nm. Find the wavelength for the jump from C to A.",
        steps: [
          "\\(\\dfrac{600\\times300}{900}\\).",
        ],
        answer: "200 nm",
      },
      selfCheckExample: {
        prompt: "How many different lines can come from hydrogen atoms in the level \\(n=4\\)?",
        steps: [
          "\\(\\dfrac{4\\times3}2\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Series of visible light?", answer: "Balmer" },
        { prompt: "Shortest wavelength of the Lyman series?", answer: "\\(\\dfrac1R\\)" },
        { prompt: "Lines from n = 3?", answer: "3" },
        { prompt: "Jump 5 → 2 belongs to which series?", answer: "Balmer" },
      ],
      pyqExampleId: "00d3577c-af50-4fd0-9978-f3f2b4d849be",
      traps: [
        {
          title: "Which jump is the big one",
          body: "In the figure of 2023, \\(\\lambda_2\\) belongs to the full jump. So \\(\\lambda_2\\) is alone on the left side. The other options put \\(\\lambda_1\\) or \\(\\lambda_3\\) there.",
        },
        {
          title: "Wavelengths do not add",
          body: "\\(\\lambda_2=\\lambda_1+\\lambda_3\\) was printed. The biggest jump must have the shortest wavelength, so a sum cannot be right.",
        },
      ],
    },
  ],
};
