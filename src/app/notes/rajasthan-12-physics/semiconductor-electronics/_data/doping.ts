import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_DOPING_NOTE: SubtopicNote = {
  subtopicName: "Intrinsic and Extrinsic Semiconductors",
  title: "Intrinsic and Extrinsic Semiconductors, Donors and Acceptors",
  oneLineDefinition:
    "A pure (intrinsic) semiconductor has equal numbers of free electrons and holes, ne = nh = ni, and does not conduct at 0 K; an extrinsic one is doped with a pentavalent donor (n-type, electrons in majority) or a trivalent acceptor (p-type, holes in majority), which adds an energy level inside the gap.",
  whyItMatters:
    "5 questions, the largest page of this chapter, asked in 2020, 2023, 2025 and 2026. The written ones asked for the definitions of intrinsic and extrinsic semiconductors, with an example of each (2020) and with the energy band diagram of an n-type semiconductor showing the donor level (2026). The objective parts asked the majority and minority carriers of p-type (2023), the majority carriers of n-type (2025 MCQ) and the conductivity of an intrinsic semiconductor at absolute zero (2025 MCQ).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpse-pure",
      name: "Pure semiconductor: electron-hole pairs",
      intuition:
        "In a pure silicon crystal every electron is locked in a bond. Heat now and then shakes one loose. That one event makes two carriers: the freed electron, and the empty seat it leaves in the bond, called a hole. Since they are always born together, a pure crystal always has just as many of one as the other.",
      definition:
        "- **Intrinsic semiconductor:** pure Si or Ge with no impurity. Each atom shares its four valence electrons with four neighbours in covalent bonds.\n" +
        "- **At 0 K:** every bond is whole, there are no free carriers and the crystal is an insulator: its conductivity is **zero**.\n" +
        "- **Above 0 K:** heat breaks a few bonds. Each broken bond gives one free electron and one **hole**, an empty place that acts as a positive charge.\n" +
        "- So in a pure crystal \\(n_e = n_h = n_i\\), the intrinsic carrier concentration. Both carry current: \\(I = I_e + I_h\\).\n" +
        "- Pairs are also lost when an electron drops into a hole (**recombination**). At equilibrium pairs are made and lost at the same rate.\n" +
        "- In equilibrium, pure or doped, \\(n_e n_h = n_i^2\\).",
      formula: {
        label: "Carrier numbers in a semiconductor",
        latex: "n_e = n_h = n_i \\ \\text{(pure)}, \\qquad n_e\\, n_h = n_i^2 \\ \\text{(in equilibrium)}",
        symbols: [
          { symbol: "\\(n_e\\)", meaning: "number of free electrons per cubic metre" },
          { symbol: "\\(n_h\\)", meaning: "number of holes per cubic metre" },
          { symbol: "\\(n_i\\)", meaning: "carrier number per cubic metre of the pure crystal" },
        ],
      },
      authoredExample: {
        prompt: "A pure silicon sample at room temperature has \\(1.2 \\times 10^{16}\\) free electrons per cubic metre. (a) How many holes does it have? (b) It is then doped until the electrons number \\(4 \\times 10^{21}\\ \\text{m}^{-3}\\). Find the new hole concentration.",
        steps: [
          "Given: \\(n_i = 1.2 \\times 10^{16}\\ \\text{m}^{-3}\\), doped \\(n_e = 4 \\times 10^{21}\\ \\text{m}^{-3}\\).",
          "(a) In a pure crystal \\(n_h = n_e = 1.2 \\times 10^{16}\\ \\text{m}^{-3}\\).",
          "(b) Formula: \\(n_e n_h = n_i^2\\), so \\(n_h = \\dfrac{n_i^2}{n_e}\\).",
          "Substitution: \\(n_h = \\dfrac{(1.2 \\times 10^{16})^2}{4 \\times 10^{21}} = \\dfrac{1.44 \\times 10^{32}}{4 \\times 10^{21}}\\).",
          "\\(n_h = 3.6 \\times 10^{10}\\ \\text{m}^{-3}\\).",
        ],
        answer: "(a) 1.2 × 10¹⁶ m⁻³; (b) 3.6 × 10¹⁰ m⁻³",
      },
      selfCheckExample: {
        prompt: "A pure germanium crystal has \\(3 \\times 10^{18}\\) holes per cubic metre. How many free electrons per cubic metre does it have?",
        steps: ["In a pure crystal each broken bond gives one electron and one hole, so the numbers are equal."],
        answer: "3 × 10¹⁸ per cubic metre",
      },
      practiceSet: [
        { prompt: "Give one example of an intrinsic semiconductor.", answer: "Pure silicon (or pure germanium)" },
        { prompt: "What happens to the number of electron-hole pairs in pure silicon as it is warmed?", answer: "It increases, so the conductivity rises" },
        { prompt: "What is the name of the process in which a free electron falls into a hole?", answer: "Recombination" },
      ],
      pyqExampleId: "53f2c46c-8005-4041-87ff-04c9107196ef",
      traps: [
        {
          title: "A small conductivity at absolute zero",
          body: "At 0 K no bond is broken, so a pure semiconductor has no carriers and its conductivity is exactly zero. It is not \"very small\" and not infinite.",
        },
        {
          title: "A doped crystal given as an example of intrinsic",
          body: "\"Silicon doped with boron\" is extrinsic. The example of an intrinsic semiconductor must be PURE: pure Si or pure Ge.",
        },
        {
          title: "Equal numbers in a doped crystal",
          body: "\\(n_e = n_h\\) holds only in a pure crystal. Doping makes one carrier far more common than the other; only the product \\(n_e n_h\\) stays equal to \\(n_i^2\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpse-ntype-ptype",
      name: "Doping: n-type and p-type semiconductors",
      intuition:
        "A pinch of the right impurity decides who is in charge. An atom with five outer electrons fits into the silicon bonds with one electron spare, and that spare electron roams free. An atom with only three outer electrons leaves one bond short, and that gap is a hole.",
      definition:
        "- **Extrinsic semiconductor:** Si or Ge whose conductivity is raised by adding a tiny, controlled amount of impurity (**doping**, a few parts per million).\n" +
        "- **n-type:** doped with a **pentavalent** atom (As, Sb, P). Four of its electrons form bonds; the fifth is set free with very little energy. The impurity gives an electron, so it is a **donor**. Electrons are the majority carriers and holes the minority.\n" +
        "- **p-type:** doped with a **trivalent** atom (B, Al, In). One of the four bonds lacks an electron, which is a hole. The impurity can take an electron, so it is an **acceptor**. Holes are the majority carriers and electrons the minority.\n" +
        "- Both kinds are **neutral** overall: every extra carrier is matched by the charge of its ionised impurity atom.",
      table: {
        columns: ["Point", "n-type", "p-type"],
        rows: [
          { cells: ["Impurity added", "Pentavalent: As, Sb, P", "Trivalent: B, Al, In"] },
          { cells: ["Name of the impurity", "Donor (gives an electron)", "Acceptor (takes an electron)"] },
          {
            cells: ["Majority carriers", "Electrons", "Holes"],
            noteAmber: "Board 2025 MCQ asked the majority carriers of n-type: electrons.",
          },
          {
            cells: ["Minority carriers", "Holes", "Electrons"],
            noteAmber: "Board 2023 asked both for p-type: holes in majority, electrons in minority.",
          },
          { cells: ["Carrier numbers", "\\(n_e \\gg n_h\\)", "\\(n_h \\gg n_e\\)"] },
          { cells: ["Charge of the crystal", "Neutral", "Neutral"] },
        ],
      },
      practiceSet: [
        { prompt: "Phosphorus is added to pure silicon. Which type of semiconductor is formed?", answer: "n-type" },
        { prompt: "Indium is added to pure germanium. What are the majority carriers?", answer: "Holes" },
        { prompt: "From antimony, aluminium and arsenic, pick the acceptor.", answer: "Aluminium" },
      ],
      pyqExampleId: "4489bca9-a3d5-4b82-8085-54091df09210",
      traps: [
        {
          title: "Minority and majority swapped in p-type",
          body: "In p-type the HOLES are in majority and the electrons in minority. A hurried answer copies the n-type order. Name the impurity first (trivalent, so holes) and the answer follows.",
        },
        {
          title: "The p in p-type read as the charge",
          body: "p-type means the majority carriers are positive holes. The crystal itself is neutral, because each hole is balanced by a negative acceptor ion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpse-donor-level",
      name: "Energy band diagram of n-type and p-type",
      intuition:
        "The extra electron of a donor is only loosely held, so its energy sits just under the doorway to the conduction band: a tiny nudge sends it through. An acceptor's empty place sits just above the valence band, so an electron from a bond can hop into it easily and leave a hole below.",
      definition:
        "- Draw the **valence band** \\(E_V\\) at the bottom, the **conduction band** \\(E_C\\) at the top and mark the gap \\(E_g\\) between them.\n" +
        "- **n-type:** draw the **donor level** \\(E_D\\) as a short dashed line just BELOW the bottom of the conduction band. Freeing the donor electron needs only about 0.01 eV in Ge and 0.05 eV in Si.\n" +
        "- At \\(T > 0\\) K most donor atoms are ionised: show many electrons in the conduction band and only a few holes in the valence band.\n" +
        "- **p-type:** draw the **acceptor level** \\(E_A\\) just ABOVE the top of the valence band. At \\(T > 0\\) K electrons from the valence band fill it, leaving many holes in the valence band and a few electrons in the conduction band.\n" +
        "- Label \\(E_C\\), \\(E_V\\), \\(E_g\\) and \\(E_D\\) or \\(E_A\\); the labels carry the marks.",
      formula: {
        label: "Energy to free a donor electron",
        latex: "E_C - E_D \\approx 0.01\\ \\text{eV (Ge)}, \\qquad 0.05\\ \\text{eV (Si)}",
        symbols: [
          { symbol: "\\(E_C\\)", meaning: "bottom of the conduction band" },
          { symbol: "\\(E_D\\)", meaning: "donor energy level" },
        ],
      },
      authoredExample: {
        prompt: "The band gap of germanium is about 0.72 eV, and the fifth electron of an arsenic atom in germanium is set free by about 0.01 eV. Explain, using these values, why at room temperature nearly every arsenic atom is ionised though very few covalent bonds of germanium are broken.",
        steps: [
          "Breaking a covalent bond means lifting an electron across the whole gap: about 0.72 eV.",
          "Freeing a donor electron means lifting it from \\(E_D\\) to \\(E_C\\): only about 0.01 eV.",
          "Ratio: \\(\\dfrac{0.72}{0.01} = 72\\). Freeing a donor electron needs about one seventy-second of the energy of breaking a bond.",
          "So the small thermal energy at room temperature frees almost every donor electron but breaks only a few bonds.",
        ],
        answer: "The donor level lies only about 0.01 eV below the conduction band, about 72 times less than the gap, so heat frees the donor electrons easily.",
      },
      selfCheckExample: {
        prompt: "In the energy band diagram of an n-type crystal at room temperature, which band holds most of the electrons given by the donors?",
        steps: ["The donor level is just below the conduction band, and almost all donor atoms are ionised."],
        answer: "The conduction band",
      },
      practiceSet: [
        { prompt: "Where is the acceptor level drawn in the band diagram of a p-type semiconductor?", answer: "Just above the top of the valence band" },
        { prompt: "In the band diagram of p-type silicon at room temperature, where are the majority carriers shown?", answer: "As holes in the valence band" },
        { prompt: "About how much energy frees the fifth electron of a donor atom in silicon?", answer: "About 0.05 eV" },
      ],
      pyqExampleId: "6e882dce-0dd1-4c04-b293-dee84dc6311e",
      traps: [
        {
          title: "Donor level drawn near the valence band",
          body: "The DONOR level is just below the conduction band; the ACCEPTOR level is just above the valence band. Swapping them swaps n-type and p-type, and the diagram earns nothing.",
        },
        {
          title: "Drawing the 0 K picture when T > 0 K is asked",
          body: "At \\(T > 0\\) K the diagram must show carriers: many electrons in the conduction band for n-type (many holes in the valence band for p-type). A diagram with empty bands is the 0 K picture.",
        },
      ],
    },
  ],
};
