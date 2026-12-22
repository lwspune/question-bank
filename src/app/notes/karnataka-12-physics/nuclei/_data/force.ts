import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_NU_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Force",
  title: "The Nuclear Force: Range, Repulsion and Properties",
  oneLineDefinition:
    "The nuclear force binds protons and neutrons in a nucleus: it is much stronger than the Coulomb force, falls to zero beyond a few femtometres, attracts beyond about 0.8 fm and repels strongly closer than that, and is nearly the same between any two nucleons whatever their charge.",
  whyItMatters:
    "3 questions, one each year. 2024 set a one-mark MCQ on the separation at which the nuclear force is repulsive. 2025 asked for any three properties of the nuclear force and 2026 (Exam 2) for three of its features, each for 3 marks. The same short list answers both written questions, so learn four or five properties, each with its number or its reason.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kapnu-force-distance",
      name: "How the nuclear force changes with distance",
      intuition:
        "Think of two nucleons as joined by a very short, very stiff spring. Pull them a little apart and it tugs them back hard; push them too close and it shoves them apart even harder; take them a few femtometres apart and the spring is simply gone. That is why nucleons settle at a fixed spacing and a nucleus neither collapses nor flies apart.",
      definition:
        "- The potential energy of a pair of nucleons is least at a separation \\(r_0\\) of about **0.8 fm** (\\(1\\ \\text{fm} = 10^{-15}\\) m).\n" +
        "- For separations **greater than** \\(r_0\\) the force is **attractive**; for separations **less than** \\(r_0\\) it is **strongly repulsive**.\n" +
        "- Beyond a few femtometres it falls rapidly to zero: it is a **short-range** force, acting over about the size of a nucleus.\n" +
        "- The Coulomb repulsion between two protons still acts, but inside the nucleus the nuclear attraction is far stronger.",
      table: {
        columns: ["Separation of two nucleons", "Nature of the nuclear force", "What it does"],
        rows: [
          {
            cells: ["Less than about 0.8 fm", "Strongly repulsive", "Keeps nucleons from collapsing into one another"],
            noteAmber: "Board 2024 asked an MCQ on this: the separations at which the force attracts or repels.",
          },
          { cells: ["About 0.8 fm", "The potential energy is least", "The spacing nucleons settle at"] },
          { cells: ["From about 0.8 fm to a few fm", "Strongly attractive", "Holds the nucleus together against the Coulomb repulsion"] },
          { cells: ["More than a few fm", "Falls rapidly to zero", "A nucleon feels only its near neighbours"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two protons in a nucleus are 1.5 fm apart. Is the nuclear force between them attractive or repulsive, and which force wins?",
        steps: [
          "1.5 fm is more than \\(r_0\\), so the nuclear force is attractive.",
          "The Coulomb force between them repels, but the nuclear attraction is much stronger at this distance.",
        ],
        answer: "Attractive; the nuclear attraction wins over the Coulomb repulsion",
      },
      practiceSet: [
        { prompt: "Express 1 femtometre in metre.", answer: "\\(10^{-15}\\) m" },
        { prompt: "Two neutrons are 0.4 fm apart. Is the nuclear force between them attractive or repulsive?", answer: "Repulsive, since they are closer than \\(r_0\\)" },
        { prompt: "Two nucleons are 20 fm apart. What is the nuclear force between them?", answer: "Practically zero, since the force has a range of only a few femtometres" },
      ],
      pyqExampleId: "b094227a-6e2f-4b48-b927-1fb15358ed53",
      traps: [
        {
          title: "Attraction and repulsion swapped",
          body: "The force repels at SHORT separations (closer than \\(r_0\\)) and attracts at longer ones. An MCQ option that calls it attractive at a very small separation is the hurried pick.",
        },
        {
          title: "Always attractive",
          body: "The nuclear force is not only a pull. Without its strong repulsion at very small separations a nucleus would collapse.",
        },
        {
          title: "A range the size of an atom",
          body: "The range is a few femtometres, about the size of a nucleus. An atom is some ten thousand times larger, and the nuclear force does not reach that far.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapnu-force-features",
      name: "Properties of the nuclear force",
      intuition:
        "Protons in a nucleus push each other apart through the Coulomb force, and neutrons feel no electric force at all, yet the nucleus holds. So there must be a much stronger pull that acts on every nucleon alike and only over a tiny distance. Each property in the list follows from that picture.",
      definition:
        "Write any three in a 3-mark answer, each with its number or its reason:\n" +
        "- **Very strong:** much stronger than the Coulomb force between charges and the gravitational force between masses. It must win over the Coulomb repulsion between protons.\n" +
        "- **Short range:** it falls rapidly to zero beyond a few femtometres. So a nucleon in a medium or large nucleus feels only its near neighbours (**saturation**), which keeps the binding energy per nucleon nearly constant.\n" +
        "- **Attractive and repulsive:** attractive beyond about 0.8 fm, strongly repulsive closer than that.\n" +
        "- **Charge independent:** nearly the same between neutron and neutron, proton and neutron, and proton and proton.\n" +
        "- **No simple formula:** unlike Coulomb's law or Newton's law of gravitation, it has no simple mathematical form.",
      table: {
        columns: ["Property", "What to write in the answer"],
        rows: [
          {
            cells: ["Very strong", "Much stronger than the Coulomb force and gravity, so it holds protons together"],
            noteAmber: "Board 2025 asked any three properties; 2026 (Exam 2) asked three features. The same list answers both.",
          },
          { cells: ["Short range", "Falls rapidly to zero beyond a few femtometres; this gives saturation"] },
          { cells: ["Attractive and repulsive", "Attractive beyond about 0.8 fm, strongly repulsive at smaller separations"] },
          { cells: ["Charge independent", "Nearly the same for n and n, p and n, and p and p"] },
          { cells: ["No simple formula", "No inverse-square law or any simple mathematical form, unlike Coulomb's law"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student writes: \"The nuclear force between two protons is weaker than between two neutrons, because protons repel each other.\" Correct the statement.",
        steps: [
          "The nuclear force is charge independent: it is nearly the same for p and p, n and n, and p and n.",
          "The repulsion between protons is the separate Coulomb force, not a change in the nuclear force.",
        ],
        answer: "The nuclear force is nearly the same for both pairs; only the Coulomb repulsion is extra between protons",
      },
      practiceSet: [
        { prompt: "Why must the nuclear force be stronger than the Coulomb force inside a nucleus?", answer: "It has to overcome the Coulomb repulsion between the protons to hold them together" },
        { prompt: "What is meant by the saturation of the nuclear force?", answer: "A nucleon is held only by the few nucleons within the short range of the force, not by every nucleon in the nucleus" },
        { prompt: "Does the nuclear force depend on the electric charge of the nucleons?", answer: "No. It is nearly the same between any two nucleons, charged or not" },
      ],
      pyqExampleId: "844ba605-303f-4ed4-bc7c-dd3d5f431e8a",
      traps: [
        {
          title: "A property with no detail",
          body: "\"It is short range\" alone is thin for a 3-mark answer. Add what it means: it falls to zero beyond a few femtometres, so nucleons feel only their neighbours.",
        },
        {
          title: "An inverse-square law written for it",
          body: "Do not write \\(F \\propto \\dfrac{1}{r^2}\\) for the nuclear force. It has no simple mathematical form; that absence is itself one of its properties.",
        },
        {
          title: "Charge independent read as acting on neutrons only",
          body: "Charge independent means the force is nearly the same for every pair of nucleons, protons included. It acts between protons too, alongside their Coulomb repulsion.",
        },
      ],
    },
  ],
};
