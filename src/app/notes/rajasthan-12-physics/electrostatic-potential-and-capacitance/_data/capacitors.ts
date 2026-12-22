import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EP_CAPACITORS_NOTE: SubtopicNote = {
  subtopicName: "Capacitors, Capacitance and their Combinations",
  title: "Capacitors, the Spherical Capacitor and Combinations",
  oneLineDefinition:
    "A capacitor is two conductors separated by an insulator, with capacitance C = Q/V in farad; capacitors in parallel add directly, in series their reciprocals add.",
  whyItMatters:
    "3 questions, one each from 2020, 2025 and 2026, all written. The 2020 long answer (an OR) asked what a capacitor is and the capacitance of a spherical capacitor, with a diagram. The 2025 and 2026 papers each had a short numerical on a small network drawn in a figure: the equivalent capacitance (2025) and an unknown capacitor from a given equivalent (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpep-charge-per-volt",
      name: "Capacitor and capacitance",
      intuition:
        "Charge two facing conductors, one plus and one minus, and a voltage builds up between them. The more charge, the more voltage, always in the same proportion. That proportion, the charge held for every volt, is the capacitance. It belongs to the shapes and the gap, not to the charge you put on.",
      definition:
        "- **Capacitor:** a system of two conductors separated by an insulator (dielectric), carrying charges \\(+Q\\) and \\(-Q\\).\n" +
        "- **Capacitance:** \\(C = \\dfrac{Q}{V}\\), where V is the potential difference between the conductors. It depends only on the sizes, shapes and separation of the conductors and the medium between them.\n" +
        "- **Unit:** farad, 1 F = 1 C V⁻¹. A farad is very large; in practice 1 μF = \\(10^{-6}\\) F, 1 nF = \\(10^{-9}\\) F, 1 pF = \\(10^{-12}\\) F.\n" +
        "- **Parallel plate capacitor:** plates of area A, separation d, \\(C = \\dfrac{\\varepsilon_0 A}{d}\\); with a dielectric of constant K filling the gap, \\(C = \\dfrac{K\\varepsilon_0 A}{d}\\).",
      formula: {
        label: "Capacitance",
        latex: "C = \\frac{Q}{V}, \\qquad C_{\\text{plates}} = \\frac{K\\varepsilon_0 A}{d}",
        symbols: [
          { symbol: "\\(Q\\)", meaning: "charge on either conductor" },
          { symbol: "\\(V\\)", meaning: "potential difference between the conductors" },
          { symbol: "\\(A, d\\)", meaning: "plate area and plate separation" },
        ],
      },
      authoredExample: {
        prompt: "A parallel plate capacitor has plates of area 0.06 m², 1.5 mm apart in air. Find its capacitance and the charge it holds across 50 V.",
        steps: [
          "Given: \\(A = 0.06\\) m², \\(d = 1.5 \\times 10^{-3}\\) m, \\(V = 50\\) V, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) F m⁻¹.",
          "Formula: \\(C = \\dfrac{\\varepsilon_0 A}{d}\\), \\(Q = CV\\).",
          "Substitution: \\(C = \\dfrac{8.85 \\times 10^{-12} \\times 0.06}{1.5 \\times 10^{-3}} = 3.54 \\times 10^{-10}\\) F = 354 pF.",
          "\\(Q = 3.54 \\times 10^{-10} \\times 50 = 1.77 \\times 10^{-8}\\) C.",
        ],
        answer: "C = 354 pF; Q = 1.77 × 10⁻⁸ C",
      },
      selfCheckExample: {
        prompt: "A capacitor stores \\(36\\ \\mu\\)C when connected across 9 V. Find its capacitance.",
        steps: ["\\(C = \\dfrac{Q}{V} = \\dfrac{36 \\times 10^{-6}}{9} = 4 \\times 10^{-6}\\) F = 4 μF."],
        answer: "4 μF",
      },
      practiceSet: [
        { prompt: "Write 220 nF in farad.", answer: "2.2 × 10⁻⁷ F" },
        { prompt: "The plate separation of a parallel plate capacitor is halved. What happens to its capacitance?", answer: "It doubles, since C is inversely proportional to d" },
      ],
      traps: [
        {
          title: "Capacitance said to depend on the charge",
          body: "Doubling Q doubles V, so \\(C = \\dfrac{Q}{V}\\) stays the same. C is set by size, shape, separation and the medium only.",
        },
        {
          title: "pF and μF left unconverted",
          body: "Convert pF (\\(10^{-12}\\)) and μF (\\(10^{-6}\\)) to farad before multiplying with a voltage; in a network where every value is in the same unit, the unit can be carried through.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpep-concentric-spheres",
      name: "Capacitance of a spherical capacitor",
      intuition:
        "Put a small metal ball inside a bigger hollow metal shell, both centred together. Charge the ball and an equal and opposite charge gathers on the inside of the shell. The field lives only in the gap, and it is just the field of a point charge at the centre. Find the voltage across the gap and the capacitance follows.",
      definition:
        "This derivation was asked in the 2020 paper, set on the old RBSE syllabus; the present NCERT book does not derive it, so give it less time than the parallel plate capacitor.\n" +
        "**Derivation** (diagram in words: two concentric conducting spheres, inner radius a with charge \\(+Q\\), outer radius b, its inner surface carrying \\(-Q\\), the outer sphere earthed, air or vacuum in between):\n" +
        "- Between the spheres the field is that of a point charge Q at the centre, \\(E = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}\\), for a < r < b.\n" +
        "- Potential of the inner sphere \\(\\dfrac{Q}{4\\pi\\varepsilon_0 a}\\); the earthed outer sphere is at zero. The \\(-Q\\) on the outer sphere adds \\(-\\dfrac{Q}{4\\pi\\varepsilon_0 b}\\) to the inner sphere's potential.\n" +
        "- So \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0}\\left(\\dfrac{1}{a} - \\dfrac{1}{b}\\right) = \\dfrac{Q}{4\\pi\\varepsilon_0}\\cdot\\dfrac{b - a}{ab}\\).\n" +
        "- \\(C = \\dfrac{Q}{V} = 4\\pi\\varepsilon_0\\dfrac{ab}{b - a}\\). With a dielectric of constant K in the gap, \\(C = 4\\pi\\varepsilon_0 K\\dfrac{ab}{b - a}\\).\n" +
        "- **Isolated sphere:** when b becomes very large, \\(C = 4\\pi\\varepsilon_0 a\\).",
      formula: {
        label: "Spherical capacitor",
        latex: "C = 4\\pi\\varepsilon_0\\,\\frac{ab}{b - a}, \\qquad C_{\\text{isolated sphere}} = 4\\pi\\varepsilon_0 a",
        symbols: [
          { symbol: "\\(a\\)", meaning: "radius of the inner sphere" },
          { symbol: "\\(b\\)", meaning: "radius of the outer sphere" },
        ],
      },
      authoredExample: {
        prompt: "A spherical capacitor has an inner sphere of radius 9 cm and an outer sphere of radius 10 cm, with air between. Find its capacitance, and its capacitance when the gap is filled with a liquid of dielectric constant 3.",
        steps: [
          "Given: \\(a = 0.09\\) m, \\(b = 0.10\\) m, \\(b - a = 0.01\\) m, \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².",
          "Formula: \\(C = \\dfrac{ab}{9 \\times 10^9\\,(b - a)}\\).",
          "Substitution: \\(C = \\dfrac{0.09 \\times 0.10}{9 \\times 10^9 \\times 0.01} = \\dfrac{0.009}{9 \\times 10^7} = 1 \\times 10^{-10}\\) F = 100 pF.",
          "With the liquid: \\(C' = KC = 3 \\times 100 = 300\\) pF.",
        ],
        answer: "100 pF in air; 300 pF with the liquid",
      },
      selfCheckExample: {
        prompt: "Find the capacitance of an isolated metal sphere of radius 18 cm.",
        steps: ["\\(C = 4\\pi\\varepsilon_0 a = \\dfrac{0.18}{9 \\times 10^9} = 2 \\times 10^{-11}\\) F = 20 pF."],
        answer: "20 pF",
      },
      practiceSet: [
        { prompt: "Find the capacitance of a spherical capacitor with radii 12 cm and 18 cm, air in between.", answer: "\\(\\dfrac{0.12 \\times 0.18}{9 \\times 10^9 \\times 0.06} = 4 \\times 10^{-11}\\) F = 40 pF" },
        { prompt: "The gap between the two spheres of a spherical capacitor is made smaller, the inner radius staying the same. Does the capacitance rise or fall?", answer: "It rises, since b − a in the denominator gets smaller" },
      ],
      pyqExampleId: "24728699-0841-46da-8915-52b9c1eff895",
      traps: [
        {
          title: "(b − a) put on top",
          body: "The gap goes in the DENOMINATOR: \\(C = 4\\pi\\varepsilon_0\\dfrac{ab}{b - a}\\). A narrower gap gives a larger capacitance, just as closer plates do.",
        },
        {
          title: "Outer charge forgotten",
          body: "The inner sphere's potential is NOT just \\(\\dfrac{Q}{4\\pi\\varepsilon_0 a}\\). The \\(-Q\\) on the outer sphere lowers it by \\(\\dfrac{Q}{4\\pi\\varepsilon_0 b}\\); without that term you get the isolated sphere, not the capacitor.",
        },
        {
          title: "No diagram",
          body: "The question asks for a diagram. Draw the two concentric spheres, mark a and b, \\(+Q\\) on the inner sphere, \\(-Q\\) on the inside of the outer sphere and the earth connection.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpep-network-reduce",
      name: "Series and parallel combinations of capacitors",
      intuition:
        "Capacitors joined across the same two points all see the same voltage, and their charges add, so the group holds more: parallel capacitances add. Capacitors joined one after another all carry the same charge, and the voltage is shared, so the chain holds less: series capacitances add as reciprocals.",
      definition:
        "**Series** (derivation):\n" +
        "- \\(C_1, C_2, C_3\\) joined end to end across V carry the same charge Q.\n" +
        "- \\(V = V_1 + V_2 + V_3 = Q\\left(\\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dfrac{1}{C_3}\\right)\\).\n" +
        "- For the equivalent capacitor \\(V = \\dfrac{Q}{C}\\), so \\(\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dfrac{1}{C_3}\\).\n" +
        "**Parallel** (derivation):\n" +
        "- \\(C_1, C_2, C_3\\) joined between the same two points all have the same potential difference V.\n" +
        "- \\(Q = Q_1 + Q_2 + Q_3 = (C_1 + C_2 + C_3)V\\).\n" +
        "- For the equivalent capacitor \\(Q = CV\\), so \\(C = C_1 + C_2 + C_3\\).\n" +
        "**Reducing a network drawn in a figure:** first find groups whose ends are joined to the same two points (parallel), replace each by its sum, then combine the chain left over in series. The series result is always less than the smallest capacitor in the chain.",
      formula: {
        label: "Equivalent capacitance",
        latex: "\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots, \\qquad C_p = C_1 + C_2 + \\dots",
      },
      authoredExample: {
        prompt: "Capacitors of 4 μF and 8 μF are joined in parallel, and this pair is joined in series with a 6 μF capacitor across 18 V. Find the equivalent capacitance, the charge drawn from the supply and the charge on the 4 μF capacitor.",
        steps: [
          "Parallel pair: \\(4 + 8 = 12\\ \\mu\\)F.",
          "In series with 6 μF: \\(C = \\dfrac{12 \\times 6}{12 + 6} = 4\\ \\mu\\)F.",
          "Charge from the supply: \\(Q = CV = 4 \\times 18 = 72\\ \\mu\\)C. This charge sits on the 6 μF capacitor and on the pair as a whole.",
          "Voltage across the pair: \\(\\dfrac{72}{12} = 6\\) V, so the 4 μF capacitor holds \\(4 \\times 6 = 24\\ \\mu\\)C (and the 8 μF holds 48 μC).",
        ],
        answer: "4 μF; 72 μC from the supply; 24 μC on the 4 μF capacitor",
      },
      selfCheckExample: {
        prompt: "Two capacitors give 2 μF when joined in series and 9 μF when joined in parallel. Find the two capacitances.",
        steps: [
          "\\(C_1 + C_2 = 9\\) and \\(\\dfrac{C_1C_2}{C_1 + C_2} = 2\\), so \\(C_1C_2 = 18\\).",
          "Two numbers with sum 9 and product 18 are 3 and 6.",
        ],
        answer: "3 μF and 6 μF",
      },
      practiceSet: [
        { prompt: "Five capacitors of 30 pF each are joined first in series and then in parallel. Find the equivalent capacitance each time.", answer: "6 pF in series; 150 pF in parallel" },
        { prompt: "Find the equivalent of 2 μF and 3 μF in series.", answer: "\\(\\dfrac{2 \\times 3}{2 + 3} = 1.2\\ \\mu\\)F" },
        { prompt: "In a series chain, which capacitor has the largest voltage across it?", answer: "The smallest one, since each carries the same Q and V = Q/C" },
      ],
      pyqExampleId: "7d48102d-c4ff-4224-8c47-a369c8e0bf58",
      traps: [
        {
          title: "Resistor rules used",
          body: "Capacitors combine the opposite way to resistors: they ADD in parallel and add as RECIPROCALS in series.",
        },
        {
          title: "Reciprocal not turned over",
          body: "The sum of reciprocals is \\(\\dfrac{1}{C_s}\\). Invert it at the end; a series answer larger than the smallest capacitor means the step was missed.",
        },
        {
          title: "Unknown capacitor found from the wrong rule",
          body: "When the equivalent of a chain is given and one member is unknown, write \\(\\dfrac{1}{C_{\\text{eq}}} = \\dfrac{1}{C_{\\text{known}}} + \\dfrac{1}{X}\\) and solve for X. Subtracting the capacitances directly is a series slip.",
        },
      ],
    },
  ],
};
