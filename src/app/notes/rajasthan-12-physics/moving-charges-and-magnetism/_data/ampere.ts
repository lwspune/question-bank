import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MC_AMPERE_NOTE: SubtopicNote = {
  subtopicName: "Ampere's Circuital Law and the Solenoid",
  title: "Ampere's Circuital Law and the Solenoid",
  oneLineDefinition:
    "By Ampere's circuital law, going once round a closed path and adding B along it gives μ₀ times the current that pierces the path; with a circle round a long wire it gives B = μ₀I/2πr, and with a rectangle through a long solenoid it gives a uniform B = μ₀nI inside.",
  whyItMatters:
    "3 questions, all written answers with a diagram. Rajasthan asked the statement of Ampere's circuital law and the field of a long straight wire twice: an infinite thin wire in 2025, and a thick wire of radius a at a point outside it in 2026 (an OR). In 2023 it asked the field of a very long solenoid by the same law.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmc-circuital",
      name: "Ampere's circuital law and the long straight wire",
      intuition:
        "Go once round a closed path, multiplying the part of B along each little step by the step's length, and add them all. The total ignores the shape and size of your path. It cares only about how much current pierces the path.",
      definition:
        "- **Statement:** the line integral of the magnetic field round any closed loop equals \\(\\mu_0\\) times the total current passing through the surface bounded by the loop.\n" +
        "- **Mathematical form:** \\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e\\), \\(I_e\\) being the net current enclosed.\n" +
        "- **Sign of a current:** curl the fingers of the right hand in the sense you go round the loop; a current along the thumb counts plus, one against it counts minus. A current outside the loop counts zero.\n" +
        "- Valid for **steady currents**. It is to the Biot-Savart law what Gauss's law is to Coulomb's law, and it is handy only where there is symmetry.\n" +
        "**Long straight wire, point at distance r** (the wire thin, or a thick wire of radius a with r > a):\n" +
        "- By symmetry B has the same size at every point of a circle of radius r centred on the wire, and is tangential to it. Take this circle as the Amperian loop.\n" +
        "- \\(\\oint \\vec{B} \\cdot d\\vec{l} = B \\times 2\\pi r\\), and the whole current I passes through the circle.\n" +
        "- \\(B \\times 2\\pi r = \\mu_0 I\\), so \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\). Outside a thick wire the field is as if all the current flowed along its axis.\n" +
        "- **Diagram:** the cross-section of the wire, the circular loop of radius r round it, and B drawn along the circle.",
      formula: {
        label: "Ampere's circuital law and the straight wire",
        latex: "\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e, \\qquad B = \\frac{\\mu_0 I}{2\\pi r}",
        symbols: [
          { symbol: "\\(I_e\\)", meaning: "net current through the surface bounded by the loop" },
          { symbol: "\\(r\\)", meaning: "distance of the point from the axis of the wire" },
        ],
      },
      authoredExample: {
        prompt: "Use Ampere's circuital law to find the magnetic field 9 cm from a long straight wire carrying 18 A.",
        steps: [
          "Given: \\(I = 18\\) A, \\(r = 0.09\\) m.",
          "Amperian loop: a circle of radius r round the wire; B is tangential and constant on it, so \\(\\oint \\vec{B} \\cdot d\\vec{l} = B \\times 2\\pi r = \\mu_0 I\\).",
          "Formula: \\(B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times 18}{0.09}\\).",
          "\\(B = 4 \\times 10^{-5}\\) T, along circles round the wire.",
        ],
        answer: "4 × 10⁻⁵ T",
      },
      selfCheckExample: {
        prompt: "A closed loop encloses a wire carrying 7 A upward and another carrying 4 A downward. A third wire carrying 10 A runs just outside the loop. Find the line integral of B round the loop.",
        steps: [
          "Only enclosed currents count: \\(I_e = 7 - 4 = 3\\) A. The 10 A wire is outside and adds nothing.",
          "\\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e = 4\\pi \\times 10^{-7} \\times 3 = 3.77 \\times 10^{-6}\\) T m.",
        ],
        answer: "about 3.8 × 10⁻⁶ T m",
      },
      practiceSet: [
        { prompt: "At what distance from a long straight wire carrying 30 A is the magnetic field \\(2 \\times 10^{-5}\\) T?", answer: "r = μ₀I/2πB = 2 × 10⁻⁷ × 30 / (2 × 10⁻⁵) = 0.3 m" },
        { prompt: "What shape are the magnetic field lines round a long straight wire carrying current?", answer: "Concentric circles centred on the wire, in planes at right angles to it" },
        { prompt: "A long hollow metal pipe carries a steady current along its length. What is the magnetic field inside the hollow?", answer: "Zero, because a circular loop inside the hollow encloses no current" },
      ],
      pyqExampleId: "38e47507-5d26-441a-aa63-ec960f85dbc4",
      traps: [
        {
          title: "Current outside the loop counted",
          body: "Only current passing THROUGH the loop enters Ampere's law. A wire outside adds nothing, and opposite currents inside are subtracted.",
        },
        {
          title: "The radius of the wire put in for r",
          body: "Outside a thick wire, r is the distance of the point from the axis, and the field is μ₀I/2πr whatever the wire's radius a. Using a in place of r is the usual slip.",
        },
        {
          title: "Closed loop left out of the statement",
          body: "Say the line integral round a CLOSED loop, put the circle on the integral sign, and say what I stands for. A statement missing these loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmc-solenoid",
      name: "Field of a long solenoid by Ampere's law",
      intuition:
        "A solenoid is many circular turns packed side by side. Inside, every turn's field points the same way along the axis, so they add into one strong, even field. Outside, the turns' fields almost cancel, so the field there is close to nothing.",
      definition:
        "- **Long solenoid:** a wire wound in a close helix whose length is much more than its radius. Its field inside is uniform and along the axis; outside it is nearly zero.\n" +
        "**Derivation with a rectangular Amperian loop abcd** (n turns per unit length, current I; side ab of length h inside along the axis, side cd outside):\n" +
        "- On cd the field is zero. On bc and da the field is either zero or at right angles to the path, so they add nothing.\n" +
        "- Only ab counts: \\(\\oint \\vec{B} \\cdot d\\vec{l} = Bh\\).\n" +
        "- The loop encloses nh turns, so the current through it is \\(I_e = nhI\\).\n" +
        "- Ampere's law: \\(Bh = \\mu_0 nhI\\), so \\(B = \\mu_0 nI\\), along the axis, its sense from the right-hand rule.\n" +
        "- **Diagram:** the solenoid cut lengthwise with the turns as dots and crosses, the rectangle abcd with ab inside, and the field lines straight inside.",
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
        prompt: "A solenoid 35 cm long is wound with 1050 turns and carries 0.5 A. Find the magnetic field inside it. (\\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m/A)",
        steps: [
          "Given: \\(N = 1050\\), \\(L = 0.35\\) m, \\(I = 0.5\\) A.",
          "\\(n = \\dfrac{N}{L} = \\dfrac{1050}{0.35} = 3000\\) turns per metre.",
          "Substitution: \\(B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times 3000 \\times 0.5\\).",
          "\\(B = 6\\pi \\times 10^{-4} = 1.88 \\times 10^{-3}\\) T, along the axis.",
        ],
        answer: "about 1.9 × 10⁻³ T",
      },
      selfCheckExample: {
        prompt: "A long solenoid has 2500 turns per metre. What current makes a field of \\(6.28 \\times 10^{-3}\\) T inside it?",
        steps: [
          "\\(I = \\dfrac{B}{\\mu_0 n} = \\dfrac{6.28 \\times 10^{-3}}{4\\pi \\times 10^{-7} \\times 2500}\\).",
          "\\(I = \\dfrac{6.28 \\times 10^{-3}}{3.14 \\times 10^{-3}} = 2.0\\) A.",
        ],
        answer: "2.0 A",
      },
      practiceSet: [
        { prompt: "A solenoid of length 45 cm has 900 turns. Find its turns per metre.", answer: "n = 900 / 0.45 = 2000 per metre" },
        { prompt: "The turns per metre of a solenoid are doubled and its current halved. What happens to the field inside?", answer: "It stays the same, since B = μ₀nI" },
        { prompt: "What is the field just outside the middle of an ideal long solenoid?", answer: "Zero" },
      ],
      pyqExampleId: "80df439e-2ae8-4ad2-82c9-a4b9a9d8f8fc",
      traps: [
        {
          title: "Total turns used as n",
          body: "n is turns PER METRE. Divide the total turns by the length in metres first, or the answer is wrong by that factor.",
        },
        {
          title: "Sides bc and da given a share",
          body: "On the short sides the field is zero outside and perpendicular to the path inside, so they add nothing. Say so in the answer: it is the step that leaves only Bh.",
        },
      ],
    },
  ],
};
