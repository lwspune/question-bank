import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_NU_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Force",
  title: "The Nuclear Force and Its Properties",
  oneLineDefinition:
    "The nuclear force is the strong attraction that holds protons and neutrons together in a nucleus: much stronger than the Coulomb force, short-ranged (it falls to zero beyond a few femtometres), repulsive below about 0.8 fm, and the same between any two nucleons whatever their charge.",
  whyItMatters:
    "2 questions, both written OR choices: two features of the nuclear force (2024), and what the nuclear force is with any two of its properties (2026). Learn a one-line definition and three properties; each property needs its reason or its number to earn the mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppnu-force",
      name: "What the nuclear force is and how it behaves",
      intuition:
        "The protons in a nucleus push each other apart, yet the nucleus holds. So something much stronger than the electric push must pull every nucleon towards its neighbours. That pull is huge at close range and dies away almost at once, so a nucleon feels only the nucleons right next to it.",
      definition:
        "- **Definition:** the nuclear force is the strong attractive force that binds the protons and neutrons (nucleons) together inside a nucleus.\n" +
        "- It is needed because the binding energy per nucleon, about 8 MeV, is far larger than the binding energy in atoms, and the Coulomb repulsion between protons must be overcome.\n" +
        "- The potential energy of a pair of nucleons is least at a separation \\(r_0 \\approx 0.8\\) fm: beyond \\(r_0\\) the force attracts, closer than \\(r_0\\) it repels strongly.\n" +
        "- Because it is short-ranged, a nucleon deep inside a large nucleus feels only its near neighbours (**saturation**). That is why the binding energy per nucleon is nearly constant for \\(30 < A < 170\\).\n" +
        "- Unlike Coulomb's law or Newton's law of gravitation, the nuclear force has **no simple mathematical form**.",
      table: {
        columns: ["Property", "What to write"],
        rows: [
          {
            cells: ["Strongest", "Much stronger than the Coulomb force between charges and the gravitational force between masses"],
            noteAmber: "Board 2024 asked two features of the nuclear force; 2026 asked its definition and two properties.",
          },
          { cells: ["Short range", "Falls rapidly to zero when the nucleons are more than a few femtometres apart"] },
          { cells: ["Attractive and repulsive", "Attractive beyond about 0.8 fm, strongly repulsive closer than 0.8 fm"] },
          { cells: ["Charge independent", "About the same between neutron and neutron, proton and neutron, and proton and proton"] },
          { cells: ["Saturation", "A nucleon interacts only with its near neighbours, so the binding energy per nucleon stays nearly constant"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two neutrons in a nucleus are 0.5 fm apart. Is the nuclear force between them attractive or repulsive?",
        steps: ["0.5 fm is closer than \\(r_0 \\approx 0.8\\) fm, where the potential energy is least, so the force is repulsive."],
        answer: "Repulsive",
      },
      practiceSet: [
        { prompt: "Put the nuclear, Coulomb and gravitational forces between two protons in a nucleus in order, strongest first.", answer: "Nuclear force, then the Coulomb force, then gravity" },
        { prompt: "Why can the Coulomb force not hold a nucleus together?", answer: "Between protons it is a repulsion, and it does not act on neutrons at all" },
        { prompt: "What is meant by the saturation of the nuclear force?", answer: "A nucleon is attracted only by the few nucleons within the short range of the force, not by every nucleon in the nucleus" },
      ],
      pyqExampleId: "529615ef-5d55-48c3-b01b-ed6026deadde",
      traps: [
        {
          title: "Always attractive",
          body: "Below about 0.8 fm the nuclear force is strongly REPULSIVE; that keeps nucleons from collapsing into each other.",
        },
        {
          title: "Only between protons and neutrons",
          body: "It acts between ANY two nucleons: n and n, p and p, p and n, with about the same strength. That is what charge independent means.",
        },
        {
          title: "An inverse-square law",
          body: "The nuclear force has no simple formula like Coulomb's law. Do not write \\(F \\propto 1/r^2\\) for it.",
        },
        {
          title: "Long range",
          body: "Its range is a few femtometres (\\(10^{-15}\\) m), about the size of a nucleus, not the size of an atom.",
        },
      ],
    },
  ],
};
