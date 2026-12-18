import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EI_INDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Inductance",
  title: "Inductance",
  oneLineDefinition:
    "A coil opposes changes in its own current with emf −L dI/dt (self-inductance) and induces emf −M dI₁/dt in a neighbour (mutual inductance); both are measured in henry.",
  whyItMatters:
    "16 questions, from every year from 2023 to 2026, the biggest page of the chapter. Self-inductance is defined, with 1 henry, its unit or its dimensions, in 2023 (twice), 2024, 2025 and 2026, and its emf is worked out from L and the rate of change of current in 2023 (5 H), 2025 (0.4 mH and 6 mH) and 2026 (1 V at 1 A/s). Mutual inductance is defined in 2024 (with henry/metre shown equal to newton/ampere²), 2025 and 2026, and found from the emf in 2024 (a sine current) and 2025 (a transformer, 40 kV), with the primary current found in 2026. The difference between self and mutual induction came in 2025 and 2026, and the currents in a circuit with an inductor just after and long after the switch is closed in 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppei-self",
      name: "Self-inductance",
      intuition:
        "A coil's current makes flux through the coil itself. Try to change that current and the changing flux induces an emf in the same coil that fights you: speeding the current up is resisted, cutting it off is resisted too. A coil is electrical inertia, and its self-inductance measures how much.",
      definition:
        "- Flux linkage is proportional to current: \\(N\\Phi = LI\\). **Self-induced emf:** \\(e = -L\\dfrac{dI}{dt}\\) (a back emf).\n" +
        "- **Coefficient of self-induction L:** the flux linkage per unit current, or the emf induced when the current changes at 1 A/s.\n" +
        "- **1 henry:** the self-inductance of a coil in which a current changing at 1 A/s induces 1 V. H = Wb/A = V s/A = J/A² = Ω s.\n" +
        "- **Dimensions:** \\([\\text{M L}^2 \\text{T}^{-2} \\text{A}^{-2}]\\).\n" +
        "- **Long solenoid:** \\(L = \\mu_0 n^2 A l = \\dfrac{\\mu_0 N^2 A}{l}\\); with a core, multiply by μᵣ.\n" +
        "- Self-inductance depends on the coil's turns, area, length and core, not on the current.",
      formula: {
        label: "Self-inductance",
        latex: "N\\Phi = LI, \\qquad e = -L\\frac{dI}{dt}, \\qquad L_{\\text{solenoid}} = \\mu_0 n^{2} A l",
      },
      authoredExample: {
        prompt: "The current in a coil of self-inductance 25 mH rises from 2 A to 6 A in 0.02 s. Find the emf induced in it.",
        steps: [
          "\\(\\dfrac{dI}{dt} = \\dfrac{6 - 2}{0.02} = 200\\) A/s.",
          "\\(|e| = L\\dfrac{dI}{dt} = 25 \\times 10^{-3} \\times 200 = 5\\) V, opposing the rise.",
        ],
        answer: "5 V",
      },
      selfCheckExample: {
        prompt: "Write three units equal to the henry.",
        steps: ["From \\(N\\Phi = LI\\): Wb/A. From \\(e = L\\,dI/dt\\): V s/A. From energy \\(\\tfrac{1}{2}LI^2\\): J/A²."],
        answer: "Wb/A, V s/A, J/A²",
      },
      practiceSet: [
        { prompt: "An emf of 2 V is induced when the current in a coil changes at 4 A/s. Find L.", answer: "0.5 H" },
        { prompt: "Write the dimensions of self-inductance.", answer: "[M L² T⁻² A⁻²]" },
      ],
      pyqExampleId: "d47edaa9-f5a5-4d3d-9385-1e02ddbaaf4d",
      traps: [
        {
          title: "mH left as H",
          body: "0.4 mH is 0.4 × 10⁻³ H. Missing the milli makes the emf a thousand times too big.",
        },
        {
          title: "Change of current for its rate",
          body: "Divide the change in current by the time it takes. A change of 1 A in 0.1 s is a rate of 10 A/s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppei-mutual",
      name: "Mutual inductance",
      intuition:
        "Put two coils side by side. Change the current in the first and its changing flux threads the second, inducing an emf there although nothing touches it. How strongly the pair are linked is their mutual inductance, the principle behind every transformer.",
      definition:
        "- Flux through coil 2 from current in coil 1: \\(N_2\\Phi_2 = MI_1\\). **Mutually induced emf:** \\(e_2 = -M\\dfrac{dI_1}{dt}\\).\n" +
        "- **Coefficient of mutual induction M:** the flux linked with the secondary per unit current in the primary, or the emf in the secondary when the primary current changes at 1 A/s. **1 henry:** 1 V induced for 1 A/s.\n" +
        "- **Two long coaxial solenoids:** \\(M = \\mu_0 n_1 n_2 A l\\). M is the same either way round.\n" +
        "- Units: since μ₀ is in H/m and also in N/A², **H/m = N/A²**.\n" +
        "- **Self vs mutual:** self-induction needs one coil and opposes changes in its own current; mutual induction needs two coils, the emf appearing in the second.\n" +
        "- For a primary current \\(I_0\\sin\\omega t\\), the largest rate is \\(I_0\\omega\\), so \\(e_{\\max} = MI_0\\omega\\).",
      formula: {
        label: "Mutual inductance",
        latex: "N_2\\Phi_2 = MI_1, \\qquad e_2 = -M\\frac{dI_1}{dt}, \\qquad M = \\mu_0 n_1 n_2 A l",
      },
      authoredExample: {
        prompt: "Two coils have mutual inductance 0.2 H. The current in the primary falls from 3 A to zero in 5 ms. Find the emf in the secondary.",
        steps: [
          "\\(\\dfrac{dI_1}{dt} = \\dfrac{3}{5 \\times 10^{-3}} = 600\\) A/s.",
          "\\(|e_2| = M\\dfrac{dI_1}{dt} = 0.2 \\times 600 = 120\\) V.",
        ],
        answer: "120 V",
      },
      selfCheckExample: {
        prompt: "The primary current is \\(2\\sin(50\\pi t)\\) A and M = 10 mH. Find the largest emf in the secondary.",
        steps: ["Largest \\(\\dfrac{dI}{dt} = 2 \\times 50\\pi = 100\\pi\\) A/s; \\(e_{\\max} = 0.01 \\times 100\\pi = \\pi\\) V."],
        answer: "π V ≈ 3.14 V",
      },
      practiceSet: [
        { prompt: "Give one difference between self-induction and mutual induction.", answer: "Self: emf in the same coil whose current changes; mutual: emf in a neighbouring coil" },
        { prompt: "Write the SI unit of mutual inductance.", answer: "Henry" },
      ],
      pyqExampleId: "d04c4087-48f8-4740-b396-e6c7f05ccb47",
      traps: [
        {
          title: "Microseconds as seconds",
          body: "10 μs is 10⁻⁵ s. A rate of change over microseconds is huge, which is why the emf runs to kilovolts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppei-inductor-circuit",
      name: "An inductor at switch-on, at steady state, and its stored energy",
      intuition:
        "An inductor cannot let its current jump. At the instant a switch closes, a branch with an inductor carries no current at all, as if it were cut. Wait long enough and the current stops changing, the back emf vanishes, and the inductor is just a piece of wire, holding energy in its field.",
      definition:
        "- **Just after closing** (no current before): the inductor branch carries zero current; treat it as an open break.\n" +
        "- **Long after:** the current is steady, \\(\\dfrac{dI}{dt} = 0\\), so the inductor has no emf and acts as a plain wire (only its resistance counts).\n" +
        "- **Growth** in an L-R series circuit: \\(I = I_0(1 - e^{-Rt/L})\\), with \\(I_0 = \\dfrac{E}{R}\\) and time constant \\(\\tau = \\dfrac{L}{R}\\).\n" +
        "- **Energy stored:** \\(U = \\dfrac{1}{2}LI^2\\), in the magnetic field.",
      formula: {
        label: "Inductor in a dc circuit",
        latex: "I = I_0\\left(1 - e^{-Rt/L}\\right), \\qquad \\tau = \\frac{L}{R}, \\qquad U = \\frac{1}{2}LI^{2}",
      },
      authoredExample: {
        prompt: "A 12 V cell is joined in series with a 4 Ω resistor and a 2 H inductor. Find the current just after closing the switch, the final current, the time constant and the final stored energy.",
        steps: [
          "Just after closing: I = 0.",
          "Final: \\(I_0 = \\dfrac{12}{4} = 3\\) A; \\(\\tau = \\dfrac{2}{4} = 0.5\\) s.",
          "\\(U = \\dfrac{1}{2} \\times 2 \\times 3^2 = 9\\) J.",
        ],
        answer: "0; 3 A; 0.5 s; 9 J",
      },
      selfCheckExample: {
        prompt: "Long after a switch is closed, how does an ideal inductor behave in the circuit?",
        steps: ["The current is steady, so no emf is induced."],
        answer: "Like a plain wire",
      },
      practiceSet: [
        { prompt: "Write the energy stored in an inductor carrying current I.", answer: "½LI²" },
      ],
      pyqExampleId: "32782c4a-a495-4bae-83f6-caf780547b23",
      traps: [
        {
          title: "Inductor current at once equal to E/R",
          body: "At the instant of closing, the inductor branch carries ZERO current. E/R is reached only after several time constants.",
        },
      ],
    },
  ],
};
