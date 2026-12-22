import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EP_CAPACITORS_NOTE: SubtopicNote = {
  subtopicName: "Capacitors, Capacitance and their Combinations",
  title: "Capacitors, Capacitance and their Combinations",
  oneLineDefinition:
    "Capacitance C = Q/V is the charge held per volt, measured in farad; a parallel plate capacitor has C = Kε₀A/d, capacitors in parallel add directly and in series add as reciprocals.",
  whyItMatters:
    "5 questions, all written, from every paper: one each from 2023, 2024 and 2026 and two from 2025. Two ask for a definition: the capacity of a conductor with the factors it depends on (2023) and the capacity of a capacitor with its SI unit (2025). Two are derivations: the parallel plate capacitor with two factors (2025) and the series and parallel combinations (2026). One is a numerical on three capacitors in parallel across a battery (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppep-capacity",
      name: "Capacity of a conductor and of a capacitor",
      intuition:
        "Give a conductor charge and its potential rises in step with it. A large conductor rises slowly, so it takes a lot of charge for each volt; a small one rises fast. That charge per volt is its capacity, fixed by the body and its surroundings, not by how much charge it happens to carry.",
      definition:
        "- **Capacitor:** two conductors with charges \\(+Q\\) and \\(-Q\\), separated by an insulator. Q is proportional to the potential difference V between them.\n" +
        "- **Capacity (capacitance):** \\(C = \\dfrac{Q}{V}\\), the charge needed to raise the potential difference by one volt.\n" +
        "- **SI unit:** farad, 1 F = 1 C V⁻¹. The farad is a very big unit; 1 μF = \\(10^{-6}\\) F, 1 pF = \\(10^{-12}\\) F.\n" +
        "- **Factors:** C depends only on the shape and size of the conductors, the separation between them and the medium (dielectric) between them. It does not depend on Q or V.\n" +
        "- **A single conductor** (asked in 2023): its capacity is also \\(C = \\dfrac{Q}{V}\\). For a sphere of radius R, \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0 R}\\), so \\(C = 4\\pi\\varepsilon_0 R\\): it grows with size, and a medium of dielectric constant K raises it K times. The present book defines capacitance for a pair of conductors.",
      formula: {
        label: "Capacitance",
        latex: "C = \\frac{Q}{V}, \\qquad 1\\ \\text{F} = 1\\ \\text{C V}^{-1}, \\qquad C_{\\text{sphere}} = 4\\pi\\varepsilon_0 R",
      },
      authoredExample: {
        prompt: "A capacitor stores 0.5 mC when charged to 250 V. Find its capacitance, and the potential difference needed to make it store 0.8 mC.",
        steps: [
          "Given: \\(Q = 0.5 \\times 10^{-3}\\) C, \\(V = 250\\) V.",
          "Formula: \\(C = \\dfrac{Q}{V} = \\dfrac{0.5 \\times 10^{-3}}{250} = 2 \\times 10^{-6}\\) F = 2 μF.",
          "C stays the same, so \\(V' = \\dfrac{Q'}{C} = \\dfrac{0.8 \\times 10^{-3}}{2 \\times 10^{-6}} = 400\\) V.",
        ],
        answer: "C = 2 μF; V′ = 400 V",
      },
      selfCheckExample: {
        prompt: "What is the radius of an isolated metal sphere whose capacity is 3 pF?",
        steps: ["\\(R = \\dfrac{C}{4\\pi\\varepsilon_0} = 9 \\times 10^9 \\times 3 \\times 10^{-12} = 2.7 \\times 10^{-2}\\) m = 2.7 cm."],
        answer: "2.7 cm",
      },
      practiceSet: [
        { prompt: "Express 47 μF in farad.", answer: "4.7 × 10⁻⁵ F" },
        { prompt: "The potential difference across a 4 μF capacitor is halved. What is its capacitance now?", answer: "Still 4 μF; only the charge halves" },
      ],
      pyqExampleId: "5a7f431e-fa6e-479c-b91e-eef1bf352218",
      traps: [
        {
          title: "Definition without \"one volt\"",
          body: "Say what the ratio means: capacity is the charge needed to raise the potential (difference) by ONE volt. \"Charge stored in a capacitor\" alone is not the definition.",
        },
        {
          title: "Charge listed as a factor",
          body: "Q and V are not factors: doubling the charge doubles V and leaves C the same. The factors are size and shape, separation and the medium.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppep-plate-formula",
      name: "Capacitance of a parallel plate capacitor",
      intuition:
        "Two flat plates face each other, one positive, one negative. Between them their fields add; outside they cancel. A bigger plate spreads the charge thinner for the same field, and a smaller gap means less voltage for the same field, so both raise the charge held per volt.",
      definition:
        "**Derivation** (board answer, one step a line):\n" +
        "- Two large plates, each of area A, a small distance d apart (d much smaller than the plate size), carry \\(+Q\\) and \\(-Q\\). Surface charge density \\(\\sigma = \\dfrac{Q}{A}\\).\n" +
        "- Each plate alone gives a field \\(\\dfrac{\\sigma}{2\\varepsilon_0}\\). Outside the plates the two fields cancel.\n" +
        "- Between the plates they add: \\(E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{Q}{\\varepsilon_0 A}\\), uniform.\n" +
        "- Potential difference: \\(V = Ed = \\dfrac{Qd}{\\varepsilon_0 A}\\).\n" +
        "- So \\(C = \\dfrac{Q}{V} = \\dfrac{\\varepsilon_0 A}{d}\\).\n" +
        "- With a dielectric of constant K filling the gap: \\(C = \\dfrac{K\\varepsilon_0 A}{d}\\).\n" +
        "**Factors:** C rises with plate area A, falls as the separation d grows, and rises K times with a dielectric.",
      formula: {
        label: "Parallel plate capacitor",
        latex: "C = \\frac{\\varepsilon_0 A}{d}, \\qquad C = \\frac{K\\varepsilon_0 A}{d}\\ \\text{(dielectric filling the gap)}",
        symbols: [
          { symbol: "\\(A\\)", meaning: "area of each plate" },
          { symbol: "\\(d\\)", meaning: "separation of the plates" },
          { symbol: "\\(K\\)", meaning: "dielectric constant of the medium between them" },
        ],
      },
      authoredExample: {
        prompt: "A parallel plate capacitor has plates of area 0.04 m² separated by 0.5 mm of air. Find its capacitance. What does it become with glass of dielectric constant 5 filling the gap?",
        steps: [
          "Given: \\(A = 0.04\\) m², \\(d = 5 \\times 10^{-4}\\) m, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) F m⁻¹.",
          "Formula: \\(C = \\dfrac{\\varepsilon_0 A}{d}\\).",
          "Substitution: \\(C = \\dfrac{8.85 \\times 10^{-12} \\times 0.04}{5 \\times 10^{-4}} = 7.08 \\times 10^{-10}\\) F = 708 pF.",
          "With glass: \\(C' = KC = 5 \\times 708 = 3540\\) pF.",
        ],
        answer: "708 pF in air; 3540 pF with glass",
      },
      selfCheckExample: {
        prompt: "The separation of a parallel plate capacitor is made three times larger, and a dielectric of constant 3 then fills the gap. How does the new capacitance compare with the old?",
        steps: ["\\(C' = \\dfrac{3\\varepsilon_0 A}{3d} = \\dfrac{\\varepsilon_0 A}{d}\\): the two changes cancel."],
        answer: "The same as before",
      },
      practiceSet: [
        { prompt: "The plate area of a parallel plate capacitor is doubled and the separation halved. By what factor does C change?", answer: "It becomes 4 times" },
        { prompt: "Why is the field outside the plates of a parallel plate capacitor zero?", answer: "The fields of the two oppositely charged plates are equal and opposite there, so they cancel" },
      ],
      pyqExampleId: "d14e4511-dd84-4bea-8980-5a600c7ca277",
      traps: [
        {
          title: "Field of one plate used between the plates",
          body: "\\(\\dfrac{\\sigma}{2\\varepsilon_0}\\) is the field of ONE plate. Between the plates the two fields add to \\(\\dfrac{\\sigma}{\\varepsilon_0}\\); using the half value gives C twice too small.",
        },
        {
          title: "Distance in the numerator",
          body: "C is proportional to A and INVERSELY proportional to d. Closer plates mean a larger capacitance. Convert mm to m before substituting.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppep-series-parallel",
      name: "Series and parallel combination of capacitors",
      intuition:
        "Side by side across one battery, every capacitor sees the full voltage, and together they hold more charge, like more tanks on one tap. In a chain, the same charge sits on every plate pair, and the battery's voltage is shared among them, so the chain holds less.",
      definition:
        "**Series** (derivation):\n" +
        "- Capacitors \\(C_1, C_2, C_3\\) end to end across V. Each carries the same charge Q.\n" +
        "- \\(V = V_1 + V_2 + V_3 = \\dfrac{Q}{C_1} + \\dfrac{Q}{C_2} + \\dfrac{Q}{C_3}\\).\n" +
        "- For one equivalent capacitor \\(V = \\dfrac{Q}{C}\\), so \\(\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dfrac{1}{C_3}\\).\n" +
        "**Parallel** (derivation):\n" +
        "- Capacitors joined between the same two points: each has the same potential difference V.\n" +
        "- \\(Q = Q_1 + Q_2 + Q_3 = C_1V + C_2V + C_3V\\).\n" +
        "- For one equivalent capacitor \\(Q = CV\\), so \\(C = C_1 + C_2 + C_3\\).\n" +
        "- The series value is less than the smallest capacitor; the parallel value is more than the largest.",
      formula: {
        label: "Equivalent capacitance",
        latex: "\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}, \\qquad C_p = C_1 + C_2 + C_3",
      },
      authoredExample: {
        prompt: "Capacitors of 2 μF, 3 μF and 6 μF are joined in series across a 12 V battery. Find the equivalent capacitance, the charge on each and the voltage across each. What would the equivalent capacitance be in parallel?",
        steps: [
          "Series: \\(\\dfrac{1}{C_s} = \\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{3 + 2 + 1}{6} = 1\\), so \\(C_s = 1\\ \\mu\\)F.",
          "Charge (the same on each): \\(Q = C_sV = 1 \\times 12 = 12\\ \\mu\\)C.",
          "Voltages: \\(V_1 = \\dfrac{12}{2} = 6\\) V, \\(V_2 = \\dfrac{12}{3} = 4\\) V, \\(V_3 = \\dfrac{12}{6} = 2\\) V; they add to 12 V.",
          "Parallel: \\(C_p = 2 + 3 + 6 = 11\\ \\mu\\)F.",
        ],
        answer: "Series: 1 μF, 12 μC on each, 6 V, 4 V and 2 V; parallel: 11 μF",
      },
      selfCheckExample: {
        prompt: "Capacitors of 4 μF and 12 μF are joined in series across 20 V. Find the charge on each and the voltage across the 4 μF capacitor.",
        steps: [
          "\\(C_s = \\dfrac{4 \\times 12}{4 + 12} = 3\\ \\mu\\)F, so \\(Q = 3 \\times 20 = 60\\ \\mu\\)C on each.",
          "\\(V_1 = \\dfrac{60}{4} = 15\\) V across the 4 μF capacitor.",
        ],
        answer: "60 μC on each; 15 V",
      },
      practiceSet: [
        { prompt: "Three capacitors of 9 μF each are joined first in series and then in parallel. Find the equivalent capacitance each time.", answer: "3 μF in series; 27 μF in parallel" },
        { prompt: "In a series combination, does the smaller or the larger capacitor have the larger voltage across it?", answer: "The smaller one, since V = Q/C with the same Q" },
      ],
      pyqExampleId: "2d065b8c-778a-4d71-8eaa-beaf8db4c3bc",
      traps: [
        {
          title: "Forgetting to invert in series",
          body: "The sum of reciprocals gives \\(\\dfrac{1}{C_s}\\), not \\(C_s\\). Turn it over at the end; a series answer bigger than the smallest capacitor is a sure sign of the slip.",
        },
        {
          title: "Same charge in parallel",
          body: "In parallel each capacitor has the SAME VOLTAGE and its own charge Q = CV; in series each has the SAME CHARGE. Give the charge on each capacitor separately when the question asks for it.",
        },
        {
          title: "Resistor rules for capacitors",
          body: "Capacitors combine the opposite way to resistors: they add directly in parallel and as reciprocals in series.",
        },
      ],
    },
  ],
};
