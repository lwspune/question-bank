import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_SC_BANDS_NOTE: SubtopicNote = {
  subtopicName: "Energy Bands and Doping",
  title: "Energy Bands and Doping",
  oneLineDefinition:
    "Metals, insulators and semiconductors, counting states, and n-type and p-type material.",
  whyItMatters:
    "21 questions: 5 from KEAM Pharmacy and 16 from KEAM Engineering (6 from 2025). Know the gaps, the dopants and the majority carriers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepsc-bands",
      name: "Energy bands in solids",
      intuition:
        "In a crystal the levels of all atoms spread into bands. Electrons can carry a current only if there are empty states close above them.",
      definition:
        "- Metal: conduction and valence bands overlap. Semiconductor: gap below 3 eV. Insulator: gap above 3 eV.\n" +
        "- Gap: germanium about 0.7 eV, silicon about 1.1 eV.\n" +
        "- Conductivity in \\(S\\,m^{-1}\\): metals \\(10^2\\) to \\(10^8\\), semiconductors \\(10^{-6}\\) to \\(10^5\\), insulators below \\(10^{-8}\\).\n" +
        "- Si or Ge crystal of \\(N\\) atoms: \\(4N\\) outer electrons and \\(8N\\) states, \\(4N\\) in each band.\n" +
        "- At 0 K the valence band is full and the conduction band empty, so the crystal is an insulator.",
      formula: {
        label: "States in a Si or Ge crystal",
        latex: "8N=4N\\ (\\text{valence})+4N\\ (\\text{conduction})",
      },
      authoredExample: {
        prompt: "A silicon crystal has \\(2\\times10^4\\) atoms. How many outer electrons and how many outer states has it?",
        steps: [
          "\\(4N\\) and \\(8N\\).",
        ],
        answer: "\\(8\\times10^4\\) and \\(1.6\\times10^5\\)",
      },
      selfCheckExample: {
        prompt: "A solid has a gap of 5.4 eV. What kind of solid is it?",
        steps: [
          "The gap is above 3 eV.",
        ],
        answer: "An insulator (diamond has this gap)",
      },
      practiceSet: [
        { prompt: "Bands overlap?", answer: "metal" },
        { prompt: "Gap of silicon?", answer: "about 1.1 eV" },
        { prompt: "Pure germanium at 0 K?", answer: "insulator" },
        { prompt: "Outer electrons of one Ge atom?", answer: "4" },
      ],
      pyqExampleId: "73db8290-94dc-4c83-9fe4-5480e62aa169",
      traps: [
        {
          title: "Electrons or states",
          body: "\\(4N\\) is the number of electrons, \\(8N\\) the number of states. Read which one is asked.",
        },
        {
          title: "Silicon or germanium",
          body: "1.1 eV is printed beside 0.72 eV. The smaller gap belongs to germanium.",
        },
        {
          title: "Ranges overlap",
          body: "The ranges of conductivity of metals and semiconductors overlap a little. The upper limit of \\(10^8\\) marks a metal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepsc-doping",
      name: "Intrinsic and doped semiconductors",
      intuition:
        "Pure silicon has few carriers. A few foreign atoms with one electron more or one less raise the number greatly.",
      definition:
        "- Carriers are electrons and holes. Pure: \\(n_e=n_h=n_i\\). Always: \\(n_en_h=n_i^2\\).\n" +
        "- n-type: pentavalent P, As, Sb. \\(n_e\\gg n_h\\). Donor level just below the conduction band.\n" +
        "- p-type: trivalent B, Al, In. \\(n_h\\gg n_e\\). Acceptor level just above the valence band.\n" +
        "- Heating lowers the resistance: negative temperature coefficient.\n" +
        "- \\(\\sigma=e(n_e\\mu_e+n_h\\mu_h)\\). Doped crystals are still neutral.\n" +
        "- Sb and As are dopants. The semiconductors themselves are Si and Ge, and compounds such as GaAs and CdS.",
      formula: {
        label: "Conductivity of a pure semiconductor",
        latex: "\\sigma=n_ie(\\mu_e+\\mu_h)",
      },
      authoredExample: {
        prompt: "A pure semiconductor has \\(n_i=2\\times10^{13}\\) per \\(cm^3\\), \\(\\mu_e=3000\\) and \\(\\mu_h=2000\\) in \\(cm^2V^{-1}s^{-1}\\). Find \\(\\sigma\\).",
        steps: [
          "\\(2\\times10^{13}\\times1.6\\times10^{-19}\\times5000\\).",
        ],
        answer: "\\(0.016\\) mho \\(cm^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "Silicon with \\(n_i=1.5\\times10^{16}\\text{ m}^{-3}\\) is doped to \\(n_e=5\\times10^{22}\\text{ m}^{-3}\\). Find \\(n_h\\).",
        steps: [
          "\\(\\dfrac{2.25\\times10^{32}}{5\\times10^{22}}\\).",
        ],
        answer: "\\(4.5\\times10^9\\text{ m}^{-3}\\)",
      },
      practiceSet: [
        { prompt: "Dopant arsenic: type?", answer: "n-type" },
        { prompt: "Dopant boron: type?", answer: "p-type" },
        { prompt: "Majority carriers in p-type?", answer: "holes" },
        { prompt: "Charge of an n-type crystal?", answer: "neutral" },
      ],
      pyqExampleId: "de3d0f40-4559-4e91-9770-27bc2075dbbc",
      traps: [
        {
          title: "Product, not sum",
          body: "\\(n_en_h=n_i^2\\). The forms with a plus sign are printed.",
        },
        {
          title: "Below the conduction band",
          body: "The donor level lies inside the gap, so it is below \\(E_c\\) and above \\(E_v\\).",
        },
        {
          title: "Micro",
          body: "A result of \\(3.5\\times10^{-6}\\) is 3.5 in micro units. Check the prefix in the stem.",
        },
      ],
    },
  ],
};
