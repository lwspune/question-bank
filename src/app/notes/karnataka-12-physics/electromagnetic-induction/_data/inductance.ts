import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EI_INDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Inductance",
  title: "Inductance",
  oneLineDefinition:
    "Self-inductance L links a coil's own flux to its own current (NΦ = LI, ε = −L dI/dt), mutual inductance M links one coil's flux to another coil's current; both are in henry, depend only on geometry and the core, and an inductor stores energy ½LI².",
  whyItMatters:
    "5 questions, the most of any page in this chapter. The 2024 paper set a blank on how to decrease the mutual inductance of two solenoids and an MCQ finding L from a changing current; the 2025 paper a blank on the rod that raises self-inductance; the 2026 papers asked you to derive the energy stored in an inductor (3 marks, Exam 1) and how the self-inductance of a solenoid changes with an iron rod and with more current (2 marks, Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapei-solenoidl",
      name: "Self-inductance of a solenoid and what changes it",
      intuition:
        "A coil's field passes through its own turns, so its own flux follows its own current. Self-inductance is the flux linkage the coil gets for each ampere. It is fixed by how the coil is built and what fills it, just as the capacity of a bucket is fixed by its shape, not by how much water is in it.",
      definition:
        "- **Self-induction:** an emf is induced in a coil when the current in the SAME coil changes.\n" +
        "- Flux linkage is proportional to current: \\(N\\Phi_B = LI\\); L is the **self-inductance**. SI unit **henry** (H), 1 H = 1 Wb A⁻¹.\n" +
        "**Long solenoid** (length l, area A, n turns per unit length):\n" +
        "- Field inside: \\(B = \\mu_0 nI\\).\n" +
        "- Flux linkage: \\(N\\Phi_B = (nl)(\\mu_0 nI)(A)\\).\n" +
        "- So \\(L = \\mu_0 n^2 Al\\).\n" +
        "- With a core of relative permeability \\(\\mu_r\\): \\(L = \\mu_r\\mu_0 n^2 Al\\). Soft iron has a very large \\(\\mu_r\\), so an iron rod **increases** L greatly.\n" +
        "**L depends only on** the turns per unit length, the area, the length and the core material. It does **not** depend on the current: more current gives more flux, but the ratio \\(N\\Phi_B/I\\) stays the same.",
      formula: {
        label: "Self-inductance of a long solenoid",
        latex: "L = \\mu_r\\mu_0 n^2 A l",
        symbols: [
          { symbol: "\\(n\\)", meaning: "turns per unit length" },
          { symbol: "\\(A\\)", meaning: "area of cross-section" },
          { symbol: "\\(l\\)", meaning: "length of the solenoid" },
          { symbol: "\\(\\mu_r\\)", meaning: "relative permeability of the core (1 for air)" },
        ],
      },
      authoredExample: {
        prompt:
          "A solenoid 50 cm long has 1000 turns and a cross-sectional area of 4 cm². Find its self-inductance in air, and with a core of relative permeability 200.",
        steps: [
          "Given: \\(l = 0.5\\ \\text{m}\\), \\(n = \\dfrac{1000}{0.5} = 2000\\ \\text{m}^{-1}\\), \\(A = 4 \\times 10^{-4}\\ \\text{m}^2\\), \\(\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T m A}^{-1}\\).",
          "Formula: \\(L = \\mu_0 n^2 Al\\).",
          "Substitution: \\(L = 4\\pi \\times 10^{-7} \\times (2000)^2 \\times 4 \\times 10^{-4} \\times 0.5 \\approx 1.0 \\times 10^{-3}\\ \\text{H}\\).",
          "With the core: \\(L' = \\mu_r L = 200 \\times 1.0 \\times 10^{-3} \\approx 0.20\\ \\text{H}\\).",
        ],
        answer: "About 1.0 mH in air; about 0.20 H with the core",
      },
      selfCheckExample: {
        prompt:
          "The turns per unit length of a solenoid are made three times as many, with its area and length unchanged. By what factor does its self-inductance change?",
        steps: ["\\(L \\propto n^2\\), so L becomes \\(3^2 = 9\\) times as large."],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Write the SI unit of self-inductance in terms of weber and ampere.", answer: "Henry; 1 H = 1 Wb A⁻¹" },
        { prompt: "Name two factors on which the self-inductance of a solenoid depends.", answer: "Any two of: turns per unit length, area of cross-section, length, permeability of the core" },
        { prompt: "The current through a solenoid is halved. What happens to its self-inductance?", answer: "Nothing; L depends only on the solenoid's geometry and core" },
      ],
      pyqExampleId: "e15bed4e-401a-4671-aec4-48ba9fdb00a1",
      traps: [
        {
          title: "L rises with current",
          body: "More current gives more flux, but L is the RATIO of flux linkage to current, so it stays the same. Only the geometry and the core change L.",
        },
        {
          title: "Diamagnetic rod chosen",
          body: "A blank about the rod that raises self-inductance wants 'ferromagnetic' (soft iron): its relative permeability is very large. A diamagnetic material has \\(\\mu_r\\) slightly less than 1 and would not raise L.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapei-selfemf",
      name: "Self-induced emf, ε = −L dI/dt",
      intuition:
        "A coil resists any change in its own current, the way a heavy trolley resists being started or stopped. The faster you try to change the current, the harder the coil pushes back with its own emf. That is why self-inductance is called electrical inertia.",
      definition:
        "- Differentiating \\(N\\Phi_B = LI\\) gives the self-induced emf \\(\\varepsilon = -L\\dfrac{dI}{dt}\\).\n" +
        "- It opposes any change, growth or decay, of the current, so it is called the **back emf**.\n" +
        "- For a steady change, use \\(|\\varepsilon| = L\\dfrac{\\Delta I}{\\Delta t}\\), with \\(\\Delta I\\) the final current minus the initial current.\n" +
        "- 1 H is the self-inductance of a coil in which a current changing at 1 A/s induces an emf of 1 V, so 1 H = 1 V s A⁻¹.\n" +
        "- L plays the role of inertia: it is the electromagnetic analogue of mass in mechanics.",
      formula: {
        label: "Self-induced emf",
        latex: "\\varepsilon = -L\\frac{dI}{dt}, \\qquad L = \\frac{|\\varepsilon|}{\\Delta I/\\Delta t}",
      },
      authoredExample: {
        prompt:
          "The current through a coil of self-inductance 0.25 H falls steadily from 7 A to 1 A in 0.05 s. Find the average self-induced emf.",
        steps: [
          "Given: \\(L = 0.25\\ \\text{H}\\), \\(\\Delta I = 1 - 7 = -6\\ \\text{A}\\), \\(\\Delta t = 0.05\\ \\text{s}\\).",
          "Formula: \\(\\varepsilon = -L\\dfrac{\\Delta I}{\\Delta t}\\).",
          "Substitution: \\(\\varepsilon = -0.25 \\times \\dfrac{-6}{0.05} = 30\\ \\text{V}\\).",
          "The emf is positive: it acts to keep the falling current going.",
        ],
        answer: "30 V",
      },
      selfCheckExample: {
        prompt:
          "A self-induced emf of 9 V appears across a coil when the current in it changes at 30 A/s. Find the self-inductance of the coil.",
        steps: ["\\(L = \\dfrac{|\\varepsilon|}{dI/dt} = \\dfrac{9}{30} = 0.3\\ \\text{H}\\)."],
        answer: "0.3 H",
      },
      practiceSet: [
        { prompt: "The current in a coil of self-inductance 0.6 H changes at 20 A/s. Find the size of the back emf.", answer: "ε = 0.6 × 20 = 12 V" },
        { prompt: "Does the back emf in a coil oppose the current or the change in the current?", answer: "The change in the current" },
        { prompt: "Why is self-inductance called the electrical inertia of a coil?", answer: "It opposes both the growth and the decay of current, as mass opposes a change of motion" },
      ],
      pyqExampleId: "eb733477-df08-403e-a34f-4c93c854b89b",
      traps: [
        {
          title: "One current used instead of the change",
          body: "\\(\\Delta I\\) is the final current minus the initial current. Dividing the emf by the starting or the final current alone gives a wrong option.",
        },
        {
          title: "Time left out",
          body: "The emf depends on the RATE of change, \\(\\Delta I/\\Delta t\\). Work out the change per second first, then divide the emf by it to get L.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapei-storedu",
      name: "Energy stored in an inductor",
      intuition:
        "To build up a current in a coil you must keep pushing against its back emf. That work is not lost: it sits in the coil's magnetic field, like the kinetic energy of a moving body. Switch the current off and the coil gives the energy back.",
      definition:
        "**Derivation** (ignore resistive losses):\n" +
        "- As the current grows, the back emf \\(\\varepsilon = -L\\dfrac{dI}{dt}\\) opposes it, so work must be done against it.\n" +
        "- Work done in a small time dt: \\(dW = |\\varepsilon|\\,I\\,dt\\).\n" +
        "- Using \\(|\\varepsilon| = L\\dfrac{dI}{dt}\\): \\(dW = L\\,I\\,dI\\).\n" +
        "- Total work to raise the current from 0 to I: \\(W = \\displaystyle\\int_0^I L\\,I\\,dI = \\dfrac{1}{2}LI^2\\).\n" +
        "- This work is stored as **magnetic potential energy**: \\(U = \\dfrac{1}{2}LI^2\\).\n" +
        "- It is like \\(\\dfrac{1}{2}mv^2\\) in mechanics: L takes the place of mass m, and I the place of speed v.",
      formula: {
        label: "Magnetic energy stored in an inductor",
        latex: "U = \\frac{1}{2}LI^2",
        symbols: [
          { symbol: "\\(L\\)", meaning: "self-inductance, in henry" },
          { symbol: "\\(I\\)", meaning: "current through the inductor, in ampere" },
          { symbol: "\\(U\\)", meaning: "energy stored, in joule" },
        ],
      },
      authoredExample: {
        prompt: "Find the energy stored in a coil of self-inductance 40 mH carrying a steady current of 2.5 A.",
        steps: [
          "Given: \\(L = 40 \\times 10^{-3}\\ \\text{H} = 0.04\\ \\text{H}\\), \\(I = 2.5\\ \\text{A}\\).",
          "Formula: \\(U = \\dfrac{1}{2}LI^2\\).",
          "Substitution: \\(U = \\dfrac{1}{2} \\times 0.04 \\times (2.5)^2 = 0.02 \\times 6.25 = 0.125\\ \\text{J}\\).",
        ],
        answer: "0.125 J",
      },
      selfCheckExample: {
        prompt: "An inductor carrying a current of 3 A stores 0.9 J of energy. Find its self-inductance.",
        steps: ["\\(L = \\dfrac{2U}{I^2} = \\dfrac{2 \\times 0.9}{9} = 0.2\\ \\text{H}\\)."],
        answer: "0.2 H",
      },
      practiceSet: [
        { prompt: "The current through an inductor is made three times as large. How many times the energy does it store?", answer: "9 times, since U ∝ I²" },
        { prompt: "Which mechanical quantity is ½LI² the analogue of, and what plays the part of mass?", answer: "Kinetic energy ½mv²; the self-inductance L plays the part of mass" },
      ],
      pyqExampleId: "008c1611-a103-4ed3-b3e3-03808fd5e0c9",
      traps: [
        {
          title: "Skipping dW = L I dI",
          body: "A 3-mark derivation is marked by its steps. Write the work in time dt, change it to \\(L\\,I\\,dI\\), integrate from 0 to I, and say the work is stored as magnetic energy.",
        },
        {
          title: "The half left out",
          body: "The integral of \\(I\\,dI\\) is \\(I^2/2\\). Writing \\(U = LI^2\\) doubles the energy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapei-coaxialm",
      name: "Mutual inductance of two coaxial solenoids",
      intuition:
        "Slip a thin solenoid inside a wider one. A current in the outer one fills the inner one with field, so a change in the outer current changes the inner one's flux and induces an emf in it, with no wire joining them. The more turns each has, the more flux they share.",
      definition:
        "- **Mutual induction:** an emf is induced in a coil when the current in a NEIGHBOURING coil changes. \\(N_1\\Phi_1 = M_{12}I_2\\) and \\(\\varepsilon_1 = -M_{12}\\dfrac{dI_2}{dt}\\). Unit henry.\n" +
        "**Derivation** (inner solenoid \\(S_1\\): radius \\(r_1\\), \\(n_1\\) turns per unit length; outer \\(S_2\\): \\(n_2\\) turns per unit length; common length l):\n" +
        "- A current \\(I_2\\) in \\(S_2\\) gives a field \\(B_2 = \\mu_0 n_2 I_2\\) inside it.\n" +
        "- Flux linkage of \\(S_1\\): \\(N_1\\Phi_1 = (n_1 l)(\\pi r_1^2)(\\mu_0 n_2 I_2)\\).\n" +
        "- So \\(M_{12} = \\mu_0 n_1 n_2 \\pi r_1^2 l\\), and \\(M_{12} = M_{21} = M\\).\n" +
        "- With a medium of relative permeability \\(\\mu_r\\): \\(M = \\mu_r\\mu_0 n_1 n_2 \\pi r_1^2 l\\).\n" +
        "- M grows with \\(n_1\\), \\(n_2\\), the inner area and the length, and depends on the separation and relative orientation of the coils. **Decreasing** the turns per unit length of either solenoid decreases M.",
      formula: {
        label: "Mutual inductance of two long coaxial solenoids",
        latex: "M = \\mu_0 n_1 n_2 \\pi r_1^2 l, \\qquad \\varepsilon_1 = -M\\frac{dI_2}{dt}",
        symbols: [
          { symbol: "\\(n_1, n_2\\)", meaning: "turns per unit length of the inner and outer solenoids" },
          { symbol: "\\(r_1\\)", meaning: "radius of the inner solenoid" },
          { symbol: "\\(l\\)", meaning: "common length of the solenoids" },
        ],
      },
      authoredExample: {
        prompt:
          "Two long coaxial solenoids are each 60 cm long. The inner one has a radius of 1.5 cm and 800 turns per metre; the outer one has 1200 turns per metre. Find their mutual inductance.",
        steps: [
          "Given: \\(n_1 = 800\\ \\text{m}^{-1}\\), \\(n_2 = 1200\\ \\text{m}^{-1}\\), \\(r_1 = 0.015\\ \\text{m}\\), \\(l = 0.6\\ \\text{m}\\).",
          "Formula: \\(M = \\mu_0 n_1 n_2 \\pi r_1^2 l\\).",
          "Substitution: \\(M = 4\\pi \\times 10^{-7} \\times 800 \\times 1200 \\times \\pi \\times (0.015)^2 \\times 0.6 \\approx 5.1 \\times 10^{-4}\\ \\text{H}\\).",
        ],
        answer: "About 0.51 mH",
      },
      selfCheckExample: {
        prompt:
          "The current in one coil rises from 0 to 3 A in 0.02 s, and an emf of 7.5 V is induced in a neighbouring coil. Find their mutual inductance.",
        steps: ["\\(M = \\dfrac{|\\varepsilon|}{\\Delta I/\\Delta t} = \\dfrac{7.5}{3/0.02} = \\dfrac{7.5}{150} = 0.05\\ \\text{H}\\)."],
        answer: "0.05 H",
      },
      practiceSet: [
        { prompt: "The turns per unit length of the outer solenoid of a coaxial pair are halved. What happens to their mutual inductance?", answer: "It is halved" },
        { prompt: "Besides the turns and sizes of two coils, name two things their mutual inductance depends on.", answer: "Their separation and relative orientation (also the medium between them)" },
      ],
      pyqExampleId: "352e7454-bd35-4f15-bb1b-0a454cf540b3",
      traps: [
        {
          title: "Outer radius used for the area",
          body: "The field of the outer solenoid threads only the INNER one's cross-section, so the area in M is \\(\\pi r_1^2\\), the inner solenoid's.",
        },
        {
          title: "Increasing picked for a decrease",
          body: "M is proportional to \\(n_1 n_2\\). To DECREASE the mutual inductance, decrease the turns per unit length of either solenoid. A hurried student copies the other word in the bracket.",
        },
      ],
    },
  ],
};
