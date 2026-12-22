import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EP_CAPACITORS_NOTE: SubtopicNote = {
  subtopicName: "Capacitors, Capacitance and their Combinations",
  title: "Capacitors, the Parallel Plate Capacitor and Combinations",
  oneLineDefinition:
    "A capacitor is two conductors separated by an insulator, with capacitance C = Q/V in farad; a parallel plate capacitor has C = ε₀KA/d, capacitors in parallel add directly and in series add as reciprocals.",
  whyItMatters:
    "4 questions, all written. Both 2026 papers asked for two factors on which the capacitance of a parallel plate capacitor depends (a 2-mark answer in Exam 2, and a 3-mark one in Exam 1 that also asks what a capacitor is). The other two are derivations: the capacitance of a parallel plate capacitor, with polar and non-polar molecules (5 marks, 2024), and the equivalent capacitance of two capacitors in parallel (3 marks, 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapep-capacitor",
      name: "A capacitor and its capacitance",
      intuition:
        "Charge a pair of facing conductors and the voltage between them rises in proportion to the charge. A good capacitor takes a lot of charge for each volt. That ratio is set by how the capacitor is built, not by how much charge it happens to hold.",
      definition:
        "- **Capacitor:** a system of two conductors separated by an insulator (a dielectric). In practice they carry \\(+Q\\) and \\(-Q\\) with a potential difference V between them. It stores charge and electrical energy.\n" +
        "- **Capacitance:** \\(C = \\dfrac{Q}{V}\\), the charge needed to raise the potential difference between the conductors by one volt.\n" +
        "- **Unit:** farad, 1 F = 1 C V⁻¹. The farad is very large; 1 μF = \\(10^{-6}\\) F, 1 nF = \\(10^{-9}\\) F, 1 pF = \\(10^{-12}\\) F.\n" +
        "- **Factors for a parallel plate capacitor** (\\(C = \\dfrac{\\varepsilon_0 K A}{d}\\)): the area A of each plate, the distance d between the plates, and the dielectric constant K of the medium between them.\n" +
        "- C does not depend on Q or V: double the charge and V doubles too.",
      formula: {
        label: "Capacitance",
        latex: "C = \\frac{Q}{V}, \\qquad 1\\ \\text{F} = 1\\ \\text{C V}^{-1}",
      },
      authoredExample: {
        prompt: "A capacitor holds a charge of 45 μC when it is joined to a 150 V supply. Find its capacitance, and the charge it holds on a 400 V supply.",
        steps: [
          "Given: \\(Q = 45 \\times 10^{-6}\\) C, \\(V = 150\\) V.",
          "Formula: \\(C = \\dfrac{Q}{V}\\).",
          "Substitution: \\(C = \\dfrac{45 \\times 10^{-6}}{150} = 3 \\times 10^{-7}\\) F = 0.3 μF.",
          "On 400 V, C is unchanged: \\(Q' = CV' = 3 \\times 10^{-7} \\times 400 = 1.2 \\times 10^{-4}\\) C = 120 μC.",
        ],
        answer: "C = 0.3 μF; Q′ = 120 μC",
      },
      selfCheckExample: {
        prompt: "What potential difference puts a charge of 10 μC on a 2.5 nF capacitor?",
        steps: ["\\(V = \\dfrac{Q}{C} = \\dfrac{10 \\times 10^{-6}}{2.5 \\times 10^{-9}} = 4000\\) V."],
        answer: "4000 V",
      },
      practiceSet: [
        { prompt: "Express 0.47 μF in picofarad.", answer: "4.7 × 10⁵ pF" },
        { prompt: "The voltage across a capacitor is tripled. What happens to its capacitance?", answer: "Nothing; C stays the same and the charge triples" },
      ],
      pyqExampleId: "d53478cc-f17b-402a-9b95-fbb4da705bea",
      traps: [
        {
          title: "Charge or voltage given as a factor",
          body: "Q and V are not factors of capacitance. The two factors the board wants are from A, d and K: plate area, plate separation, dielectric constant of the medium.",
        },
        {
          title: "Capacitor defined by its use only",
          body: "\"A device that stores charge\" is half a definition. Say what it is made of: two conductors separated by an insulator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapep-plate",
      name: "Capacitance of a parallel plate capacitor, and polar molecules",
      intuition:
        "Between two oppositely charged plates the fields of the plates add; outside they cancel. Bigger plates spread the same charge more thinly, so the field and the voltage are smaller for each coulomb. Closer plates mean less distance to build up voltage. Both give more charge per volt.",
      definition:
        "**Derivation** (one step a line):\n" +
        "- Two plates, each of area A, a distance d apart in vacuum, with d small compared with the plate size. Plate 1 has charge Q, plate 2 has \\(-Q\\).\n" +
        "- Surface charge densities: \\(\\sigma = \\dfrac{Q}{A}\\) and \\(-\\sigma\\).\n" +
        "- Outside the plates the fields of the two plates cancel: E = 0.\n" +
        "- Between the plates they add: \\(E = \\dfrac{\\sigma}{2\\varepsilon_0} + \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{Q}{\\varepsilon_0 A}\\), uniform.\n" +
        "- Potential difference: \\(V = Ed = \\dfrac{Qd}{\\varepsilon_0 A}\\).\n" +
        "- Capacitance: \\(C = \\dfrac{Q}{V} = \\dfrac{\\varepsilon_0 A}{d}\\). With a dielectric of constant K filling the gap, \\(C = \\dfrac{\\varepsilon_0 K A}{d}\\).\n" +
        "**Polar and non-polar molecules** (asked with this derivation in 2024):\n" +
        "- **Non-polar molecule:** the centres of positive and negative charge coincide, so there is no permanent dipole moment (O₂, H₂).\n" +
        "- **Polar molecule:** the centres of positive and negative charge are separated even with no outside field, so it has a permanent dipole moment (H₂O, HCl).",
      formula: {
        label: "Parallel plate capacitor",
        latex: "C = \\frac{\\varepsilon_0 A}{d}, \\qquad C = \\frac{\\varepsilon_0 K A}{d}",
        symbols: [
          { symbol: "\\(A\\)", meaning: "area of one plate" },
          { symbol: "\\(d\\)", meaning: "distance between the plates" },
          { symbol: "\\(K\\)", meaning: "dielectric constant of the medium filling the gap" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "8.85 × 10⁻¹² C² N⁻¹ m⁻²" },
        ],
      },
      authoredExample: {
        prompt: "A parallel plate capacitor has plates of area 0.03 m² with an air gap of 0.25 mm. Find its capacitance. What is it when mica of dielectric constant 6 fills the gap?",
        steps: [
          "Given: \\(A = 0.03\\) m², \\(d = 2.5 \\times 10^{-4}\\) m, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻².",
          "Formula: \\(C = \\dfrac{\\varepsilon_0 A}{d}\\).",
          "Substitution: \\(C = \\dfrac{8.85 \\times 10^{-12} \\times 0.03}{2.5 \\times 10^{-4}} = 1.062 \\times 10^{-9}\\) F, about 1.06 nF.",
          "With mica: \\(C' = KC = 6 \\times 1.062 \\times 10^{-9} = 6.37 \\times 10^{-9}\\) F, about 6.37 nF.",
        ],
        answer: "About 1.06 nF in air; about 6.37 nF with mica",
      },
      selfCheckExample: {
        prompt: "An air capacitor has C = 40 pF. Its plate area is halved and a dielectric of K = 4 fills the gap. Find the new capacitance.",
        steps: ["\\(C' = K \\times \\dfrac{A}{2} \\times \\dfrac{\\varepsilon_0}{d} = 4 \\times \\dfrac{1}{2} \\times 40 = 80\\) pF."],
        answer: "80 pF",
      },
      practiceSet: [
        { prompt: "The separation between the plates of a parallel plate capacitor is tripled. What happens to C?", answer: "It becomes one third" },
        { prompt: "What plate area would an air capacitor with plates 1 mm apart need for a capacitance of 1 F?", answer: "\\(A = \\dfrac{Cd}{\\varepsilon_0} = \\dfrac{10^{-3}}{8.85 \\times 10^{-12}} \\approx 1.13 \\times 10^8\\) m², which shows how big a farad is" },
      ],
      pyqExampleId: "0e2659da-132c-4cea-94e4-711a31443b1f",
      traps: [
        {
          title: "One plate's field used between the plates",
          body: "\\(\\dfrac{\\sigma}{2\\varepsilon_0}\\) is the field of a single plate. Between the plates the two fields add to \\(\\dfrac{\\sigma}{\\varepsilon_0}\\). Using the half value makes C twice too small.",
        },
        {
          title: "Millimetre left unconverted",
          body: "d must be in metre and A in m² before substituting. A gap of 0.25 mm is \\(2.5 \\times 10^{-4}\\) m; putting 0.25 makes the answer a thousand times too small.",
        },
        {
          title: "Polar defined by charge, not dipole moment",
          body: "A polar molecule is not a charged molecule: its total charge is zero. What it has is a PERMANENT dipole moment, because the centres of positive and negative charge do not coincide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapep-combination",
      name: "Capacitors in series and in parallel",
      intuition:
        "Joined side by side across one supply, every capacitor feels the full voltage and each adds its own charge, so together they hold more. Joined in a chain, every capacitor carries the same charge and they share the voltage, so the chain holds less than any one of them.",
      definition:
        "**Parallel** (derivation):\n" +
        "- \\(C_1\\) and \\(C_2\\) are joined between the same two points, across a supply V. Each has the same potential difference V.\n" +
        "- Charges: \\(Q_1 = C_1V\\) and \\(Q_2 = C_2V\\). Total charge \\(Q = Q_1 + Q_2 = (C_1 + C_2)V\\).\n" +
        "- One equivalent capacitor holding Q at V has \\(Q = CV\\), so \\(C = C_1 + C_2\\). For n capacitors, \\(C = C_1 + C_2 + \\dots + C_n\\).\n" +
        "**Series** (derivation):\n" +
        "- \\(C_1\\) and \\(C_2\\) end to end across V. Each carries the same charge Q.\n" +
        "- \\(V = V_1 + V_2 = \\dfrac{Q}{C_1} + \\dfrac{Q}{C_2}\\).\n" +
        "- With \\(V = \\dfrac{Q}{C}\\): \\(\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}\\).\n" +
        "- The parallel value is more than the largest capacitor; the series value is less than the smallest.",
      formula: {
        label: "Equivalent capacitance",
        latex: "C_p = C_1 + C_2 + \\dots, \\qquad \\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots",
      },
      authoredExample: {
        prompt: "Capacitors of 5 μF, 10 μF and 15 μF are joined in parallel across an 8 V battery. Find the equivalent capacitance, the charge on each and the total charge. What would the equivalent capacitance be in series?",
        steps: [
          "Parallel: \\(C_p = 5 + 10 + 15 = 30\\ \\mu\\)F.",
          "Each has 8 V across it: \\(Q_1 = 5 \\times 8 = 40\\ \\mu\\)C, \\(Q_2 = 10 \\times 8 = 80\\ \\mu\\)C, \\(Q_3 = 15 \\times 8 = 120\\ \\mu\\)C.",
          "Total: \\(Q = 40 + 80 + 120 = 240\\ \\mu\\)C, which equals \\(C_pV = 30 \\times 8\\).",
          "Series: \\(\\dfrac{1}{C_s} = \\dfrac{1}{5} + \\dfrac{1}{10} + \\dfrac{1}{15} = \\dfrac{6 + 3 + 2}{30} = \\dfrac{11}{30}\\), so \\(C_s = \\dfrac{30}{11} \\approx 2.73\\ \\mu\\)F.",
        ],
        answer: "Parallel 30 μF with 40, 80 and 120 μC (240 μC in all); series about 2.73 μF",
      },
      selfCheckExample: {
        prompt: "Capacitors of 10 μF and 40 μF are joined in series across 25 V. Find the charge on each and the voltage across each.",
        steps: [
          "\\(C_s = \\dfrac{10 \\times 40}{10 + 40} = 8\\ \\mu\\)F, so \\(Q = 8 \\times 25 = 200\\ \\mu\\)C on each.",
          "\\(V_1 = \\dfrac{200}{10} = 20\\) V and \\(V_2 = \\dfrac{200}{40} = 5\\) V.",
        ],
        answer: "200 μC on each; 20 V and 5 V",
      },
      practiceSet: [
        { prompt: "Two equal capacitors are joined first in series and then in parallel. What is the ratio of the series value to the parallel value?", answer: "1 : 4" },
        { prompt: "How would you join three 2 μF capacitors to get 3 μF?", answer: "Two in series (1 μF), with the third in parallel with that pair: 1 + 2 = 3 μF" },
      ],
      pyqExampleId: "49151f64-7ef9-457c-82c8-4f52d0c83825",
      traps: [
        {
          title: "Same charge assumed in parallel",
          body: "In parallel the VOLTAGE is common and each capacitor takes its own charge, Q = CV. In series the CHARGE is common. Start the derivation by stating which one is common.",
        },
        {
          title: "Reciprocal not turned over",
          body: "Adding reciprocals gives \\(\\dfrac{1}{C_s}\\). Invert at the end; a series answer larger than the smallest capacitor shows the slip.",
        },
      ],
    },
  ],
};
