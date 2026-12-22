import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MC_AMPERE_NOTE: SubtopicNote = {
  subtopicName: "Ampere's Circuital Law and the Solenoid",
  title: "Ampere's Circuital Law and the Solenoid",
  oneLineDefinition:
    "Ampere's circuital law says the line integral of B round any closed loop equals μ₀ times the current threading the loop; applied to a long solenoid it gives a uniform field B = μ₀nI inside, parallel to the axis, and almost none outside.",
  whyItMatters:
    "4 questions, all written answers. MP asked the statement of Ampere's circuital law twice, with its mathematical form in 2024 and as a plain statement in 2026, a numerical on the field 30 cm from a long straight wire carrying 30 A (2024, an OR, B = μ₀I/2πr) and a numerical on the field inside a solenoid (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppmc-circuital",
      name: "Ampere's circuital law",
      intuition:
        "Walk once round any closed path near some currents, adding up the part of B along each step. The total does not care about the shape of your path or how far it wanders; it depends only on how much current passes through the path.",
      definition:
        "- **Statement:** the line integral of the magnetic field B round any closed loop is equal to \\(\\mu_0\\) times the total current passing through the surface bounded by the loop.\n" +
        "- **Mathematical form:** \\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e\\), \\(I_e\\) being the net current enclosed by the loop.\n" +
        "- **Sign of the current:** curl the fingers of the right hand along the direction you go round the loop; a current along the thumb counts as positive.\n" +
        "- It holds for **steady currents**. It is not a new law apart from Biot-Savart: Ampere's law is to the Biot-Savart law what Gauss's law is to Coulomb's law.\n" +
        "- **Use:** where there is symmetry. Round a long straight wire take a circle of radius r: \\(B \\times 2\\pi r = \\mu_0 I\\), so \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\).",
      formula: {
        label: "Ampere's circuital law",
        latex: "\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e, \\qquad B = \\frac{\\mu_0 I}{2\\pi r}",
        symbols: [
          { symbol: "\\(I_e\\)", meaning: "net current passing through the surface bounded by the loop" },
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space, 4π × 10⁻⁷ T m/A" },
        ],
      },
      authoredExample: {
        prompt: "Use Ampere's circuital law to find the field 6 cm from a long straight wire carrying 15 A.",
        steps: [
          "Take a circle of radius r = 0.06 m round the wire. B is tangential and the same all round it, so \\(\\oint \\vec{B} \\cdot d\\vec{l} = B \\times 2\\pi r\\).",
          "Ampere's law: \\(B \\times 2\\pi r = \\mu_0 I\\), so \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\).",
          "\\(B = \\dfrac{2 \\times 10^{-7} \\times 15}{0.06} = 5 \\times 10^{-5}\\) T.",
        ],
        answer: "5 × 10⁻⁵ T",
      },
      selfCheckExample: {
        prompt: "A closed loop encloses two long wires, one carrying 5 A upward and the other 3 A downward. Find the line integral of B round the loop.",
        steps: [
          "The net enclosed current is \\(I_e = 5 - 3 = 2\\) A.",
          "\\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e = 4\\pi \\times 10^{-7} \\times 2 = 2.51 \\times 10^{-6}\\) T m.",
        ],
        answer: "2.51 × 10⁻⁶ T m",
      },
      practiceSet: [
        { prompt: "What is the line integral of B round a closed loop that encloses no current?", answer: "Zero" },
        { prompt: "Ampere's circuital law is to the Biot-Savart law as Gauss's law is to which law?", answer: "Coulomb's law" },
        { prompt: "For what kind of currents does Ampere's circuital law hold?", answer: "Steady currents, which do not change with time" },
      ],
      pyqExampleId: "9434a46e-71e8-4617-9f5d-5fa2598ded94",
      traps: [
        {
          title: "Every nearby current counted",
          body: "Only the current passing THROUGH the loop counts. A wire outside the loop adds nothing to the line integral, and opposite currents inside are subtracted.",
        },
        {
          title: "ε₀ in place of μ₀",
          body: "Gauss's law carries ε₀. Ampere's circuital law carries μ₀, the permeability of free space.",
        },
        {
          title: "Statement without the closed loop",
          body: "Say line integral round a CLOSED loop, and write the circle on the integral sign. Leaving out closed, or the meaning of I, costs the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppmc-solenoid",
      name: "Field inside a long solenoid",
      intuition:
        "A solenoid is a long row of circular turns packed close. Inside, the field of every turn points the same way along the axis, so they add to a strong, even field. Outside, the fields of the turns nearly cancel, so the field there is close to zero.",
      definition:
        "- **Long solenoid:** a wire wound as a close helix, its length large compared with its radius. Each turn acts as a circular loop.\n" +
        "- **Field:** inside it is uniform and parallel to the axis; outside it is taken as zero.\n" +
        "**Derivation with a rectangular Amperian loop abcd** (side ab of length h inside, along the axis; cd outside):\n" +
        "- Along cd the field is zero. Along bc and ad the field has no component along the path. Only ab counts: \\(\\oint \\vec{B} \\cdot d\\vec{l} = Bh\\).\n" +
        "- With n turns per unit length, the loop encloses nh turns, so \\(I_e = nhI\\).\n" +
        "- Ampere's law: \\(Bh = \\mu_0 nhI\\), so \\(B = \\mu_0 nI\\).\n" +
        "- **Direction:** given by the right-hand rule. A soft iron core inside makes the field much larger.",
      formula: {
        label: "Field inside a long solenoid",
        latex: "B = \\mu_0 n I, \\qquad n = \\frac{N}{L}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of turns per unit length" },
          { symbol: "\\(N\\)", meaning: "total number of turns" },
          { symbol: "\\(L\\)", meaning: "length of the solenoid, in metres" },
        ],
      },
      authoredExample: {
        prompt: "A solenoid 40 cm long has 800 turns and carries 1.5 A. Find the field inside it. (\\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m/A)",
        steps: [
          "Given: \\(N = 800\\), \\(L = 0.40\\) m, \\(I = 1.5\\) A.",
          "\\(n = \\dfrac{N}{L} = \\dfrac{800}{0.40} = 2000\\) turns per metre.",
          "\\(B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times 2000 \\times 1.5\\).",
          "\\(B = 1.2\\pi \\times 10^{-3} = 3.77 \\times 10^{-3}\\) T, along the axis.",
        ],
        answer: "3.77 × 10⁻³ T",
      },
      selfCheckExample: {
        prompt: "A long solenoid has 5000 turns per metre. What current gives a field of \\(1.0 \\times 10^{-2}\\) T inside it?",
        steps: [
          "\\(I = \\dfrac{B}{\\mu_0 n} = \\dfrac{1.0 \\times 10^{-2}}{4\\pi \\times 10^{-7} \\times 5000}\\).",
          "\\(I = \\dfrac{10^{-2}}{6.28 \\times 10^{-3}} = 1.59\\) A.",
        ],
        answer: "about 1.6 A",
      },
      practiceSet: [
        { prompt: "A solenoid has 600 turns over 30 cm. Find its number of turns per metre.", answer: "600 / 0.30 = 2000 per metre" },
        { prompt: "Both the turns per metre and the current of a solenoid are doubled. How does the field inside change?", answer: "It becomes four times, since B = μ₀nI" },
        { prompt: "What is the field outside an ideal long solenoid?", answer: "Zero" },
      ],
      pyqExampleId: "fb69cf4b-fcd8-4be3-8632-57e2577b961e",
      traps: [
        {
          title: "Total turns put in for n",
          body: "n is turns PER METRE. Divide the total number of turns by the length before you use B = μ₀nI.",
        },
        {
          title: "Length left in centimetres",
          body: "A length given in cm must be turned into metres first, or n comes out 100 times too small.",
        },
        {
          title: "Field strongest near the wire inside",
          body: "Inside a long solenoid the field is the same everywhere and parallel to the axis. The field lines run straight, not in circles.",
        },
      ],
    },
  ],
};
