import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EI_INDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Inductance",
  title: "Inductance",
  oneLineDefinition:
    "Self-inductance L ties a coil's flux linkage to its own current (NΦ = LI, ε = −L dI/dt) and mutual inductance M ties one coil's flux linkage to the current in another (N₁Φ₁ = MI₂); both are in henry and depend only on the coils' shape, size, placing and core.",
  whyItMatters:
    "4 questions. The 2023 paper gave the fall of current in a circuit and the average emf, and asked for its self-inductance. The 2025 paper asked you to obtain the mutual inductance of two concentric circular coils placed co-axially. The 2026 paper set an MCQ on what self-inductance is also called (electrical inertia) and a short numerical on the change of flux linkage in a coil when the current in its neighbour changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpei-self",
      name: "Self-inductance and electrical inertia",
      intuition:
        "Every coil carrying a current threads its own field through its own turns. Try to change that current and the coil's own flux changes, so the coil induces an emf in itself that fights the change. A heavy trolley resists being started and stopped; a coil resists its current being started and stopped. That is why self-inductance is called electrical inertia.",
      definition:
        "- **Self-induction:** an emf is induced in a coil when the current in the SAME coil changes.\n" +
        "- Flux linkage is proportional to the current: \\(N\\Phi_B = LI\\), where L is the **self-inductance**. Then \\(\\varepsilon = -L\\dfrac{dI}{dt}\\); for a steady change, \\(|\\varepsilon| = L\\dfrac{\\Delta I}{\\Delta t}\\).\n" +
        "- This emf opposes any change of current, growth or decay, and is called the **back emf**.\n" +
        "- SI unit: the **henry** (H). 1 H = 1 Wb A⁻¹ = 1 V s A⁻¹.\n" +
        "- L is the electromagnetic analogue of mass, so it is called **electrical inertia**. The work done against the back emf is stored as magnetic energy \\(U = \\dfrac{1}{2}LI^2\\), like \\(\\dfrac{1}{2}mv^2\\).\n" +
        "- **Long solenoid** (length l, area A, n turns per metre, core of relative permeability \\(\\mu_r\\)): \\(L = \\mu_r\\mu_0 n^2 A l\\). With N total turns, \\(L = \\dfrac{\\mu_r\\mu_0 N^2 A}{l}\\).\n" +
        "- L depends on the number of turns, the area, the length and the core, never on the current.",
      formula: {
        label: "Self-induced emf and the inductance of a long solenoid",
        latex: "\\varepsilon = -L\\frac{dI}{dt}, \\qquad L = \\mu_r\\mu_0 n^2 A l",
        symbols: [
          { symbol: "\\(L\\)", meaning: "self-inductance, in henry" },
          { symbol: "\\(n\\)", meaning: "turns per metre of the solenoid" },
          { symbol: "\\(\\mu_r\\)", meaning: "relative permeability of the core (1 for air)" },
        ],
      },
      authoredExample: {
        prompt:
          "A coil wound on a hollow plastic tube forms a long solenoid of length 40 cm with 800 turns. Its cross-section is 5 cm². What is its self-inductance?",
        steps: [
          "Given: \\(l = 0.4\\ \\text{m}\\), \\(N = 800\\), \\(A = 5 \\times 10^{-4}\\ \\text{m}^2\\), \\(\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T m A}^{-1}\\) (air core).",
          "Formula: \\(L = \\dfrac{\\mu_0 N^2 A}{l}\\).",
          "Substitution: \\(L = \\dfrac{4\\pi \\times 10^{-7} \\times 6.4 \\times 10^{5} \\times 5 \\times 10^{-4}}{0.4}\\).",
          "Answer: \\(L \\approx 1.0 \\times 10^{-3}\\ \\text{H} = 1.0\\ \\text{mH}\\).",
        ],
        answer: "About 1.0 mH",
      },
      selfCheckExample: {
        prompt: "A coil of self-inductance 0.4 H carries a steady current of 3 A. Find the magnetic energy stored in it.",
        steps: ["\\(U = \\dfrac{1}{2}LI^2 = \\dfrac{1}{2} \\times 0.4 \\times 3^2 = 1.8\\ \\text{J}\\)."],
        answer: "1.8 J",
      },
      practiceSet: [
        { prompt: "Write 1 henry in terms of volt, second and ampere.", answer: "1 H = 1 V s A⁻¹" },
        { prompt: "The number of turns of a solenoid is tripled, keeping its length and area the same. What happens to its self-inductance?", answer: "It becomes nine times, since L ∝ N²" },
        { prompt: "Does the self-inductance of a coil change when the current in it is doubled?", answer: "No. L depends only on the coil and its core" },
      ],
      pyqExampleId: "07a560e5-84c6-4467-82ba-bcfce8803e65",
      traps: [
        {
          title: "Final current used as ΔI",
          body: "In \\(L = \\dfrac{|\\varepsilon|\\,\\Delta t}{\\Delta I}\\), ΔI is the CHANGE of current, final minus initial. When a current falls to a value that is not zero, subtract; do not divide by the starting or the final current alone.",
        },
        {
          title: "L taken as proportional to N",
          body: "More turns give more field AND more turns to link it, so L goes as \\(N^2\\). Doubling the turns makes L four times, not two.",
        },
        {
          title: "Inertia called force or pressure",
          body: "In the one-mark MCQ, self-inductance is electrical INERTIA, because it opposes a change of current as mass opposes a change of velocity. It is not a force, a pressure or an energy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpei-mutual",
      name: "Mutual inductance of two coils",
      intuition:
        "Two coils with no wire between them can still talk through their shared field. A changing current in one sends a changing flux through the other, and that flux induces an emf in it. Mutual inductance is the number that says how much flux linkage the second coil gets for each ampere in the first.",
      definition:
        "- **Mutual induction:** a changing current in one coil induces an emf in a SECOND coil placed near it.\n" +
        "- \\(N_1\\Phi_1 = M_{12}I_2\\) and \\(\\varepsilon_1 = -M_{12}\\dfrac{dI_2}{dt}\\). Also \\(M_{12} = M_{21} = M\\). Unit: the henry.\n" +
        "- A change of current \\(\\Delta I_2\\) changes the flux linkage of the other coil by \\(\\Delta(N_1\\Phi_1) = M\\,\\Delta I_2\\), in weber (weber-turns).\n" +
        "**Two concentric coaxial circular coils** (radii \\(r_1 \\ll r_2\\)):\n" +
        "- Pass a current \\(I_2\\) through the large outer coil. The field at its centre is \\(B_2 = \\dfrac{\\mu_0 I_2}{2r_2}\\).\n" +
        "- The inner coil is so small that \\(B_2\\) is nearly uniform over its area \\(\\pi r_1^2\\).\n" +
        "- Flux through the inner coil: \\(\\Phi_1 = B_2\\,\\pi r_1^2 = \\dfrac{\\mu_0 \\pi r_1^2}{2r_2}I_2\\).\n" +
        "- Comparing with \\(\\Phi_1 = MI_2\\): \\(M = \\dfrac{\\mu_0 \\pi r_1^2}{2r_2}\\). For \\(N_1\\) and \\(N_2\\) turns, multiply by \\(N_1N_2\\).\n" +
        "**Two long coaxial solenoids** (inner radius \\(r_1\\), turns per metre \\(n_1\\) and \\(n_2\\), common length l): \\(M = \\mu_0 n_1 n_2 \\pi r_1^2 l\\), and \\(\\mu_r\\) times this with a core.\n" +
        "- What sets M: how many turns each coil has, how big they are, how far apart and at what angle they sit, and what fills the space (air or iron).",
      formula: {
        label: "Mutual inductance",
        latex: "M = \\frac{\\mu_0 \\pi r_1^2}{2r_2}\\ \\text{(concentric coils)}, \\qquad M = \\mu_0 n_1 n_2 \\pi r_1^2 l\\ \\text{(coaxial solenoids)}",
        symbols: [
          { symbol: "\\(r_1\\)", meaning: "radius of the smaller (inner) coil" },
          { symbol: "\\(r_2\\)", meaning: "radius of the larger (outer) coil" },
          { symbol: "\\(n_1, n_2\\)", meaning: "turns per metre of the two solenoids" },
        ],
      },
      authoredExample: {
        prompt:
          "Two long air-cored solenoids, each 0.6 m long, are wound on a common axis. The inner one has a radius of 2 cm and 1500 turns per metre; the outer one has 800 turns per metre. Find their mutual inductance.",
        steps: [
          "Given: \\(l = 0.6\\ \\text{m}\\), \\(r_1 = 0.02\\ \\text{m}\\), \\(n_1 = 1500\\ \\text{m}^{-1}\\), \\(n_2 = 800\\ \\text{m}^{-1}\\).",
          "Formula: \\(M = \\mu_0 n_1 n_2 \\pi r_1^2 l\\).",
          "Substitution: \\(M = 4\\pi \\times 10^{-7} \\times 1500 \\times 800 \\times \\pi \\times (0.02)^2 \\times 0.6\\).",
          "Answer: \\(M \\approx 1.1 \\times 10^{-3}\\ \\text{H} = 1.1\\ \\text{mH}\\).",
        ],
        answer: "About 1.1 mH",
      },
      selfCheckExample: {
        prompt:
          "Two coils placed near each other have a mutual inductance of 0.6 H. The current in the first falls from 9 A to 3 A in 0.03 s. Find the change in flux linkage of the second coil and the average emf induced in it.",
        steps: [
          "\\(\\Delta(N\\Phi) = M\\,\\Delta I = 0.6 \\times (9 - 3) = 3.6\\ \\text{Wb}\\).",
          "\\(|\\varepsilon| = \\dfrac{\\Delta(N\\Phi)}{\\Delta t} = \\dfrac{3.6}{0.03} = 120\\ \\text{V}\\).",
        ],
        answer: "3.6 Wb (weber-turns) and 120 V",
      },
      practiceSet: [
        { prompt: "A soft iron rod is pushed through two coils that share an axis. What happens to their mutual inductance?", answer: "It increases, because the core's relative permeability multiplies M" },
        { prompt: "Two coils are turned so that their axes are at right angles. Does their mutual inductance stay the same?", answer: "No. M depends on the relative orientation, and it becomes very small" },
        { prompt: "Name the SI unit of mutual inductance.", answer: "The henry (H)" },
      ],
      pyqExampleId: "fba4be97-b600-49a0-a6a4-480c7fe3b91a",
      traps: [
        {
          title: "Radii in the wrong places",
          body: "The FIELD comes from the large coil, so \\(2r_2\\) goes in the denominator. The AREA is the small coil's, so \\(\\pi r_1^2\\) goes on top. Swapping them gives a dimensionally right but wrong answer.",
        },
        {
          title: "Uniform field not stated",
          body: "The step 'the field of the large coil is nearly uniform over the small coil because \\(r_1 \\ll r_2\\)' carries a mark. Without it, \\(B_2 \\pi r_1^2\\) has no reason.",
        },
        {
          title: "Flux linkage given in henry",
          body: "M is in henry, but a change of flux linkage \\(M\\,\\Delta I\\) is in weber (weber-turns). Write the unit that belongs to the quantity asked.",
        },
      ],
    },
  ],
};
