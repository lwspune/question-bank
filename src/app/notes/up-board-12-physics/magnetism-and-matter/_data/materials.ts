import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MM_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Properties of Materials",
  title: "Magnetic Properties of Materials",
  oneLineDefinition:
    "Diamagnetic substances are weakly pushed out of a field, paramagnetic ones weakly pulled in, ferromagnetic ones strongly pulled in; the paramagnetic pull weakens as the temperature rises, by Curie's law.",
  whyItMatters:
    "12 questions, from the 2024, 2025 and 2026 papers. Ten ask for the difference between diamagnetic, paramagnetic and ferromagnetic substances with an example of each: four times in 2024 (once on the atomic model of magnetism), twice in 2025 and four times in 2026 (once with why a solenoid acts as a bar magnet). The other two, both in 2025, are MCQs on how the susceptibility of a paramagnetic substance changes with temperature.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppmm-classes",
      name: "Diamagnetic, paramagnetic and ferromagnetic substances",
      intuition:
        "Every atom is a tiny magnet made by its spinning, orbiting electrons. Whether those tiny magnets cancel inside the atom, point every which way, or line up in whole blocks decides how the material answers a magnet: a faint push, a faint pull, or a strong grip.",
      definition:
        "**Atomic model:** the magnetic moment of an atom is the sum of the orbital and spin moments of its electrons. Paired electrons cancel each other; unpaired ones leave the atom a permanent moment.\n" +
        "- **Diamagnetic:** no permanent atomic moment. A field induces a small moment against itself, so the substance is weakly repelled and moves from a strong field to a weak one.\n" +
        "- **Paramagnetic:** each atom has a permanent moment, but the moments point at random. A field lines them up a little, so the substance is weakly attracted.\n" +
        "- **Ferromagnetic:** neighbouring atomic moments line up by themselves in regions called **domains**. A field grows the domains along it, so the substance is strongly attracted and can stay magnetised.\n" +
        "- A current-carrying solenoid behaves like a bar magnet: its field outside matches a bar magnet's, one end acts as N and the other as S, and it lines up in a field and attracts iron.",
      table: {
        columns: ["Property", "Diamagnetic", "Paramagnetic", "Ferromagnetic"],
        rows: [
          { cells: ["Atomic moment", "None (electrons paired)", "Permanent, random directions", "Permanent, aligned in domains"], pyqExampleId: "7cb2ecd1-8f71-4db8-bb9f-fa966bb4af69" },
          { cells: ["In a magnetic field", "Weakly repelled", "Weakly attracted", "Strongly attracted"] },
          { cells: ["Moves towards", "The weaker field", "The stronger field", "The stronger field"] },
          { cells: ["Susceptibility χ", "Small, negative", "Small, positive", "Very large, positive"] },
          { cells: ["Relative permeability μᵣ", "A little less than 1", "A little more than 1", "Very much more than 1"] },
          { cells: ["Field lines inside", "Pushed out, thinned", "Drawn in a little", "Crowded in strongly"] },
          { cells: ["Effect of temperature", "Almost none", "χ falls as T rises", "Becomes paramagnetic above the Curie temperature"], noteAmber: "Two 2025 MCQs asked how a paramagnet's susceptibility changes with temperature: it is inversely proportional to the absolute temperature." },
          { cells: ["Examples", "Bismuth, copper, water, gold", "Aluminium, platinum, oxygen, sodium", "Iron, nickel, cobalt, gadolinium"] },
        ],
      },
      practiceSet: [
        { prompt: "Give one example each of a diamagnetic and a paramagnetic substance.", answer: "Bismuth (or copper); aluminium (or platinum)" },
        { prompt: "What is the main difference between paramagnetic and ferromagnetic substances?", answer: "Paramagnetic: weak attraction, random atomic moments; ferromagnetic: strong attraction, moments aligned in domains" },
        { prompt: "What is the sign of the susceptibility of a diamagnetic substance?", answer: "Negative" },
      ],
      pyqExampleId: "7cb2ecd1-8f71-4db8-bb9f-fa966bb4af69",
      traps: [
        {
          title: "Superconductor left out",
          body: "A superconductor is a perfect diamagnet: it pushes the field out completely (the Meissner effect).",
        },
        {
          title: "Every metal is magnetic",
          body: "Copper, gold and silver are diamagnetic and aluminium is paramagnetic. Only iron, nickel, cobalt and a few others are ferromagnetic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmm-curie",
      name: "Curie's law and the Curie temperature",
      intuition:
        "Heat makes atoms jiggle, and jiggling knocks the little atomic magnets out of line. So a paramagnet magnetises less the hotter it is, and a ferromagnet heated far enough loses its domains and drops to being a mere paramagnet.",
      definition:
        "- **Curie's law** (paramagnetic): \\(\\chi = \\dfrac{C}{T}\\), with T the absolute temperature and C the Curie constant. So \\(\\chi \\propto T^{-1}\\).\n" +
        "- **Curie temperature** \\(T_C\\): above it a ferromagnetic substance becomes paramagnetic, with \\(\\chi = \\dfrac{C}{T - T_C}\\). Iron's is about 1043 K.\n" +
        "- Diamagnetic susceptibility hardly depends on temperature.\n" +
        "- Related quantities: \\(M = \\chi H\\), \\(\\mu_r = 1 + \\chi\\).",
      formula: {
        label: "Curie's law",
        latex: "\\chi = \\frac{C}{T}, \\qquad \\chi_{\\text{ferro}} = \\frac{C}{T - T_C}\\ (T > T_C)",
      },
      authoredExample: {
        prompt: "A paramagnetic salt has susceptibility \\(2.4 \\times 10^{-4}\\) at 300 K. Find it at 200 K.",
        steps: [
          "\\(\\chi \\propto \\dfrac{1}{T}\\), so \\(\\chi_2 = \\chi_1 \\dfrac{T_1}{T_2} = 2.4 \\times 10^{-4} \\times \\dfrac{300}{200}\\).",
          "\\(\\chi_2 = 3.6 \\times 10^{-4}\\).",
        ],
        answer: "3.6 × 10⁻⁴",
      },
      selfCheckExample: {
        prompt: "What happens to a ferromagnetic substance heated above its Curie temperature?",
        steps: ["The thermal motion breaks up the domains."],
        answer: "It becomes paramagnetic",
      },
      practiceSet: [
        { prompt: "The absolute temperature of a paramagnet is doubled. What happens to its susceptibility?", answer: "It halves" },
        { prompt: "Write the relation between relative permeability and susceptibility.", answer: "μᵣ = 1 + χ" },
      ],
      pyqExampleId: "b1d377e3-1747-4fc2-95b1-e5842cc90bbf",
      traps: [
        {
          title: "Temperature in °C",
          body: "Curie's law uses the ABSOLUTE temperature. 27 °C is 300 K.",
        },
      ],
    },
  ],
};
