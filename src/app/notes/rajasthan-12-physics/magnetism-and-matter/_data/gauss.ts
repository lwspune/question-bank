import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MM_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Magnetism and Gauss's Law",
  title: "Magnetism and Gauss's Law",
  oneLineDefinition:
    "Gauss's law for magnetism: the net magnetic flux through any closed surface is zero, because no isolated magnetic pole is known; if a magnetic monopole of charge qₘ did exist, the flux would be μ₀qₘ.",
  whyItMatters:
    "1 question, from the 2026 Rajasthan Board paper: write Gauss's law for magnetism as it would be if magnetic monopoles existed, a one-line answer. Learn the law as it stands, the reason for its zero, and how the right side changes for a monopole, side by side with the electric law.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmm-net-flux",
      name: "Net magnetic flux through a closed surface",
      intuition:
        "Think of field lines as threads that never have a loose end. Draw any closed balloon in the field. Every thread that goes out through the balloon has to come back in somewhere, because it is a loop. So the outward count and the inward count always cancel.",
      definition:
        "- **Magnetic flux** through a small area \\(\\Delta\\vec{S}\\): \\(\\Delta\\phi_B = \\vec{B} \\cdot \\Delta\\vec{S}\\). Outward flux is counted positive, inward negative. Unit weber, 1 Wb = 1 T m².\n" +
        "- **Gauss's law for magnetism:** the net magnetic flux through any closed surface is zero, \\(\\oint \\vec{B} \\cdot d\\vec{S} = 0\\).\n" +
        "- **Reason:** isolated magnetic poles (monopoles) are not known; there are no sources or sinks of B. The simplest magnetic element is a dipole or a current loop.\n" +
        "- **Compare the electric law:** \\(\\oint \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\), not zero, because isolated charges exist.\n" +
        "- **If monopoles existed**, the magnetic law would gain a right side \\(\\mu_0 q_m\\), with \\(q_m\\) the magnetic charge enclosed, just as the electric law has \\(q/\\varepsilon_0\\).",
      formula: {
        label: "Gauss's law for magnetism",
        latex: "\\oint \\vec{B} \\cdot d\\vec{S} = 0",
        symbols: [
          { symbol: "\\(\\vec{B}\\)", meaning: "magnetic field on the surface" },
          { symbol: "\\(d\\vec{S}\\)", meaning: "small area element of the closed surface, pointing outward" },
        ],
      },
      authoredExample: {
        prompt:
          "A closed tin can of radius 4 cm is placed with its axis parallel to a uniform magnetic field of 0.5 T. Work out the flux through the lid, the base, the curved wall and the can as a whole.",
        steps: [
          "Area of the lid (and of the base): \\(S = \\pi r^2 = 3.142 \\times (0.04)^2 = 5.03 \\times 10^{-3}\\) m².",
          "Base, where B goes in: \\(\\phi = -BS = -0.5 \\times 5.03 \\times 10^{-3} = -2.51 \\times 10^{-3}\\) Wb.",
          "Lid, where B comes out: \\(\\phi = +2.51 \\times 10^{-3}\\) Wb.",
          "Curved wall: B is parallel to it, so \\(\\vec{B} \\cdot d\\vec{S} = 0\\) everywhere on it.",
          "Whole can: \\(-2.51 \\times 10^{-3} + 2.51 \\times 10^{-3} + 0 = 0\\).",
        ],
        answer: "−2.51 × 10⁻³ Wb through the base, +2.51 × 10⁻³ Wb through the lid, zero through the wall, zero for the whole can",
      },
      selfCheckExample: {
        prompt:
          "A closed surface near a magnet has three parts. Flux of 6.0 × 10⁻⁵ Wb goes out through the first part and 2.5 × 10⁻⁵ Wb goes out through the second. Find the flux through the third part.",
        steps: [
          "Net flux must be zero: \\(6.0 \\times 10^{-5} + 2.5 \\times 10^{-5} + \\phi_3 = 0\\).",
          "\\(\\phi_3 = -8.5 \\times 10^{-5}\\) Wb, that is, 8.5 × 10⁻⁵ Wb goes in.",
        ],
        answer: "8.5 × 10⁻⁵ Wb inward",
      },
      practiceSet: [
        { prompt: "State Gauss's law for magnetism in words.", answer: "The net magnetic flux through any closed surface is zero." },
        { prompt: "A closed surface wraps a whole bar magnet. What is the net magnetic flux through it?", answer: "Zero: the lines leaving the surface all come back into it." },
        { prompt: "Why is the right side of the electric Gauss's law not zero, while the magnetic one is?", answer: "Isolated electric charges exist, but isolated magnetic poles are not known." },
      ],
      pyqExampleId: "bbd936d6-02b2-4f77-b4b3-f67db38a6605",
      traps: [
        {
          title: "Putting ε₀ in the monopole form",
          body: "The magnetic constant is \\(\\mu_0\\), and it MULTIPLIES the pole: \\(\\mu_0 q_m\\). Writing \\(q_m/\\varepsilon_0\\) mixes the electric law into the magnetic one.",
        },
        {
          title: "Any surface in place of a closed surface",
          body: "The law is about a CLOSED surface. The flux through an open surface, such as one face of a box, need not be zero.",
        },
        {
          title: "Confusing it with Ampere's law",
          body: "\\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I\\) is taken round a closed PATH. Gauss's law is a sum over a closed SURFACE and has zero on the right.",
        },
      ],
    },
  ],
};
