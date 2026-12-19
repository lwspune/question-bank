import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_SE_DOPING_NOTE: SubtopicNote = {
  subtopicName: "Intrinsic and Extrinsic Semiconductors",
  title: "Intrinsic and Extrinsic Semiconductors",
  oneLineDefinition:
    "A pure (intrinsic) semiconductor has equal numbers of free electrons and holes, which grow with temperature; adding a pentavalent donor makes an n-type semiconductor with electrons as majority carriers, and a trivalent acceptor such as boron makes a p-type one with holes as majority carriers.",
  whyItMatters:
    "6 questions: one from 2024, two from 2025 and three from 2026. Short answers ask p-type against n-type (2024) and donor and acceptor impurities (2026). The MCQs ask the minority carrier in n-type (2025), what boron in silicon makes (2025), the valency of the impurity for p-type (2026) and why a strong current damages a semiconductor (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpse-intrinsic",
      name: "Intrinsic semiconductors and temperature",
      intuition:
        "In pure silicon every electron is locked in a bond. Heat shakes a few loose; each one that leaves behind a gap, a hole, which acts like a positive charge. The hotter it gets, the more pairs, and the better it conducts.",
      definition:
        "- **Intrinsic semiconductor:** pure Si or Ge. Each atom forms four covalent bonds.\n" +
        "- Heat breaks some bonds, making electron-hole pairs: \\(n_e = n_h = n_i\\).\n" +
        "- Holes behave as positive carriers; current is carried by both.\n" +
        "- As temperature rises, more bonds break, so **resistance falls** (negative temperature coefficient). A large current heats the crystal, frees still more electrons, and can run away until the crystal is damaged.\n" +
        "- In any semiconductor at equilibrium, \\(n_e n_h = n_i^2\\).",
      formula: { label: "Carrier concentrations", latex: "n_e n_h = n_i^2" },
      authoredExample: {
        prompt: "Pure silicon has \\(n_i = 1.5 \\times 10^{16}\\) m⁻³. It is doped so that \\(n_e = 4.5 \\times 10^{22}\\) m⁻³. Find the hole concentration.",
        steps: ["\\(n_h = \\dfrac{n_i^2}{n_e} = \\dfrac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5 \\times 10^9\\) m⁻³."],
        answer: "5 × 10⁹ m⁻³",
      },
      selfCheckExample: {
        prompt: "What happens to the resistance of a pure semiconductor when it is heated?",
        steps: ["More bonds break and more carriers appear, so the resistance falls."],
        answer: "It decreases",
      },
      practiceSet: [
        { prompt: "In an intrinsic semiconductor, how do n_e and n_h compare?", answer: "They are equal" },
        { prompt: "Is the temperature coefficient of resistance of a semiconductor positive or negative?", answer: "Negative" },
      ],
      pyqExampleId: "490d1fad-55af-45ad-b438-7d5d30e90d40",
      traps: [
        {
          title: "Semiconductors resist more when hot",
          body: "That is how METALS behave. A semiconductor's resistance FALLS as temperature rises.",
        },
        {
          title: "Holes are protons",
          body: "A hole is a missing electron in a bond. It behaves as a positive charge, but no proton moves.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpse-doping",
      name: "n-type and p-type semiconductors",
      intuition:
        "Swap a few silicon atoms for atoms with one electron too many, and each brings a spare free electron. Swap them for atoms with one too few, and each leaves a hole. A tiny amount of impurity changes the conduction enormously.",
      definition:
        "- **Donor (n-type):** pentavalent impurity (phosphorus, arsenic, antimony). Four electrons bond, the fifth is donated free. Majority carriers **electrons**, minority **holes**.\n" +
        "- **Acceptor (p-type):** trivalent impurity (boron, aluminium, indium, gallium). Three bonds, one **hole** left to accept an electron. Majority carriers **holes**, minority **electrons**.\n" +
        "- n-type: \\(n_e \\gg n_h\\); p-type: \\(n_h \\gg n_e\\). Both crystals stay electrically neutral.\n" +
        "- Donor level just below the conduction band; acceptor level just above the valence band.",
      formula: { label: "Majority carriers", latex: "\\text{n-type: } n_e \\gg n_h, \\qquad \\text{p-type: } n_h \\gg n_e" },
      authoredExample: {
        prompt: "Germanium is doped with arsenic. What type of semiconductor results, and what are its majority and minority carriers?",
        steps: [
          "Arsenic is pentavalent, a donor: the crystal is n-type.",
          "Majority carriers electrons, minority carriers holes.",
        ],
        answer: "n-type; electrons majority, holes minority",
      },
      selfCheckExample: {
        prompt: "Silicon is doped with indium. What type results?",
        steps: ["Indium is trivalent, an acceptor: p-type."],
        answer: "p-type",
      },
      practiceSet: [
        { prompt: "What is the valency of an acceptor impurity?", answer: "3" },
        { prompt: "What are the minority carriers in an n-type semiconductor?", answer: "Holes" },
        { prompt: "Is an n-type semiconductor negatively charged?", answer: "No. It is electrically neutral." },
      ],
      pyqExampleId: "0db10ccc-7692-43a3-8a28-9ec2fc6ea801",
      traps: [
        {
          title: "Boron makes n-type",
          body: "Boron is trivalent, so it leaves holes: p-type. Pentavalent phosphorus or arsenic makes n-type.",
        },
        {
          title: "n-type carries a negative charge",
          body: "The extra electrons are balanced by the donor ions' positive charge. Both types are neutral overall.",
        },
        {
          title: "Valency 5 for p-type",
          body: "p-type needs a valency-3 impurity. Valency 5 gives n-type.",
        },
      ],
    },
  ],
};
