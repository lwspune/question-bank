import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_NU_RADIOACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Radioactivity",
  title: "Radioactivity",
  oneLineDefinition:
    "Radioactivity is the spontaneous break-up of unstable nuclei, giving out α, β or γ radiation; the radiation comes from the nucleus, and each decay conserves mass number and charge.",
  whyItMatters:
    "5 questions, four of them in 2026: what radioactivity is (three times, once with how many kinds of decay there are) and from which part of the atom the radiation comes. A 2023 MCQ asked for the particle X in ¹⁴N + n → ¹⁴C + X. All are short answers, so learn the definition, the three decays and the balancing rule.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppnu-radioactivity",
      name: "Radioactivity and the three decays",
      intuition:
        "Some nuclei have too many neutrons, too many protons or simply too much energy. They settle down on their own, without any push from outside, by throwing out a particle or a burst of energy. Heat, pressure or chemistry cannot speed this up, because it happens deep inside the nucleus.",
      definition:
        "**Radioactivity**, discovered by **Henri Becquerel** in 1896, is the spontaneous disintegration of unstable nuclei with the emission of α, β or γ radiation. The radiation comes from the **nucleus**, not from the electron cloud, and the process is unaffected by temperature, pressure or chemical combination. There are three kinds of decay, and in each the mass number and the charge are both conserved, as the table shows.",
      table: {
        columns: ["Decay", "What is emitted", "Change in the nucleus"],
        rows: [
          { cells: ["α-decay", "α-particle, a helium nucleus (2 protons, 2 neutrons)", "A falls by 4, Z falls by 2"], pyqExampleId: "cfc4b154-70d7-4528-a06b-cba3592bb9b4" },
          { cells: ["β⁻-decay", "Electron and antineutrino (a neutron turns into a proton)", "A unchanged, Z rises by 1"] },
          { cells: ["β⁺-decay", "Positron and neutrino (a proton turns into a neutron)", "A unchanged, Z falls by 1"] },
          { cells: ["γ-decay", "A high-energy photon from an excited nucleus", "A and Z unchanged"] },
          { cells: ["Source of the radiation", "The nucleus of the atom", "Not the orbiting electrons"], pyqExampleId: "848d70ff-ca6d-4ff6-a3d1-3c24bab3176e" },
          { cells: ["Balancing a reaction", "Total A and total Z equal on both sides", "In ²⁷Al + n → ²⁴Na + X, X has A = 4 and Z = 2: an α-particle"], pyqExampleId: "d8f78607-cd8a-4aa7-a29f-629d9d7d2596" },
        ],
      },
      practiceSet: [
        { prompt: "²³⁸U emits an α-particle. Give the mass number and atomic number of the new nucleus (Z of U = 92).", answer: "A = 234, Z = 90 (thorium)" },
        { prompt: "From which part of the atom do β-particles come?", answer: "The nucleus" },
      ],
      pyqExampleId: "cfc4b154-70d7-4528-a06b-cba3592bb9b4",
      traps: [
        {
          title: "β-particles are orbital electrons",
          body: "A β⁻ electron is made in the nucleus when a neutron turns into a proton; it is not one of the atom's orbiting electrons.",
        },
      ],
    },
  ],
};
