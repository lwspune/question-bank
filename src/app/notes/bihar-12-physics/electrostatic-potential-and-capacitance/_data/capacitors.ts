import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EP_CAPACITORS_NOTE: SubtopicNote = {
  subtopicName: "Capacitors, Capacitance and their Combinations",
  title: "Capacitors, Capacitance and their Combinations",
  oneLineDefinition:
    "Capacitance C = Q/V is the charge a conductor or capacitor holds per volt, measured in farad; it depends on size, shape, spacing and medium but not on the charge, and capacitors add directly in parallel.",
  whyItMatters:
    "12 questions, all MCQs, from every paper: four from 2022, three each from 2024 and 2025 and two from 2026, the biggest page of this chapter. Most test what capacitance is: C = q/V (2022), its unit (2025) and the picofarad (2024), what it does not depend on (2024, 2025, the same question twice), the charge on 1 μF at 1 V (2026), and the dimensions of RC (2022). The rest are formulas: the spherical capacitor (2022), the radius of a 1 μF sphere (2024), halving the plate area (2026), and n capacitors or the common quantity in parallel (2022, 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpep-capacitance",
      name: "Capacitance and its unit",
      intuition:
        "Pour charge onto a conductor and its potential rises in step. Some conductors can take a lot of charge for each volt, others only a little. That charge per volt is the capacitance, a property of the body itself, like the size of a bucket.",
      definition:
        "- **Capacitance:** the charge on a conductor is proportional to its potential, \\(Q \\propto V\\), so \\(Q = CV\\) and \\(C = \\dfrac{Q}{V}\\).\n" +
        "- **Unit:** coulomb per volt = farad (F). 1 μF = \\(10^{-6}\\) F, 1 pF = \\(10^{-12}\\) F. The farad is a very large unit.\n" +
        "- C depends on the **size and shape** of the conductor, the **distance** between plates and the **medium**. It does NOT depend on the charge or the potential: double Q and V doubles too.\n" +
        "- A **capacitor** is two conductors close together, given equal and opposite charges.\n" +
        "- **Time constant:** RC has the dimensions of time, \\([\\text{M}^0\\text{L}^0\\text{T}]\\), since \\(RC = \\dfrac{V}{I}\\cdot\\dfrac{Q}{V} = \\dfrac{Q}{I}\\).",
      formula: {
        label: "Capacitance",
        latex: "C = \\frac{Q}{V}, \\qquad 1\\ \\text{F} = 1\\ \\text{C V}^{-1}",
      },
      authoredExample: {
        prompt: "A capacitor holds \\(60\\ \\mu\\)C when connected to a 12 V battery. Find its capacitance. What charge will it hold on a 20 V battery?",
        steps: [
          "\\(C = \\dfrac{Q}{V} = \\dfrac{60 \\times 10^{-6}}{12} = 5 \\times 10^{-6}\\) F = 5 μF.",
          "C does not change, so on 20 V: \\(Q = CV = 5 \\times 10^{-6} \\times 20 = 100\\ \\mu\\)C.",
        ],
        answer: "5 μF; 100 μC",
      },
      selfCheckExample: {
        prompt: "A 2 pF capacitor is charged to 50 V. Find the charge on it.",
        steps: ["\\(Q = CV = 2 \\times 10^{-12} \\times 50 = 1 \\times 10^{-10}\\) C."],
        answer: "1 × 10⁻¹⁰ C",
      },
      practiceSet: [
        { prompt: "How many farad make one picofarad?", answer: "10⁻¹² F" },
        { prompt: "The charge on a capacitor is doubled. What happens to its capacitance?", answer: "Nothing; it stays the same (V doubles)" },
        { prompt: "What physical quantity has the dimensions of RC?", answer: "Time" },
      ],
      pyqExampleId: "09f2fecd-e40e-4317-bcf2-e6eee89d670a",
      traps: [
        {
          title: "C = qV or V/q",
          body: "Capacitance is charge DIVIDED by potential. The options C = qV, V/q and qV/2 are built to catch a slip; qV/2 is the energy.",
        },
        {
          title: "Thinking more charge means more capacitance",
          body: "Capacitance depends on the shape, size, spacing and medium only. Adding charge raises V in the same ratio and leaves C unchanged.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpep-plate-sphere",
      name: "Parallel plate, isolated sphere and spherical capacitor",
      intuition:
        "Bigger plates hold more charge for the same voltage, and bringing them closer makes the attraction between the opposite charges stronger, so they hold more too. A dielectric between them raises it again, K times.",
      definition:
        "- **Parallel plate capacitor:** \\(C = \\dfrac{\\varepsilon_0 A}{d}\\); with a dielectric filling the gap, \\(C = \\dfrac{K\\varepsilon_0 A}{d}\\). So \\(C \\propto A\\) and \\(C \\propto \\dfrac{1}{d}\\).\n" +
        "- **Isolated sphere** of radius R: \\(C = 4\\pi\\varepsilon_0 R\\), so \\(R = \\dfrac{C}{4\\pi\\varepsilon_0} = 9 \\times 10^9 C\\).\n" +
        "- **Spherical capacitor** (inner radius R, outer radius r, inner sphere charged): \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0}\\left(\\dfrac{1}{R} - \\dfrac{1}{r}\\right)\\), so \\(C = 4\\pi\\varepsilon_0\\dfrac{rR}{r - R}\\).",
      formula: {
        label: "Capacitance of common capacitors",
        latex: "C = \\frac{K\\varepsilon_0 A}{d}, \\qquad C_{sphere} = 4\\pi\\varepsilon_0 R, \\qquad C = 4\\pi\\varepsilon_0\\frac{rR}{r - R}",
      },
      authoredExample: {
        prompt: "A parallel plate capacitor has plates of area 0.02 m², 1 mm apart, in air. Find its capacitance. What will it be with mica (K = 6) filling the gap?",
        steps: [
          "\\(C = \\dfrac{\\varepsilon_0 A}{d} = \\dfrac{8.85 \\times 10^{-12} \\times 0.02}{1 \\times 10^{-3}} = 1.77 \\times 10^{-10}\\) F = 177 pF.",
          "With mica: \\(C' = KC = 6 \\times 177 = 1062\\) pF.",
        ],
        answer: "177 pF in air; 1062 pF with mica",
      },
      selfCheckExample: {
        prompt: "What is the capacitance of an isolated sphere of radius 9 cm?",
        steps: ["\\(C = 4\\pi\\varepsilon_0 R = \\dfrac{0.09}{9 \\times 10^9} = 1 \\times 10^{-11}\\) F = 10 pF."],
        answer: "10 pF",
      },
      practiceSet: [
        { prompt: "The distance between the plates of a capacitor is doubled. What happens to C?", answer: "It is halved" },
        { prompt: "Why is the farad called a very large unit?", answer: "An isolated sphere of 1 F would need a radius of about 9 × 10⁹ m" },
        { prompt: "Write the capacitance of a spherical capacitor with radii a (inner) and b (outer).", answer: "4πε₀ab/(b − a)" },
      ],
      pyqExampleId: "f6125afa-d3ba-4033-8dc4-49ee8ec769d5",
      traps: [
        {
          title: "Plus sign in the spherical capacitor",
          body: "The denominator is the DIFFERENCE of the radii, r − R (outer minus inner). The option with r + R is the trap.",
        },
        {
          title: "Unit slip in R = C/(4πε₀)",
          body: "Convert μF to farad first. A sphere of a few microfarad has a radius of kilometres, which is why the options mix metres and kilometres.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpep-combination",
      name: "Capacitors in series and in parallel",
      intuition:
        "In parallel the capacitors sit side by side across the same battery, like putting more buckets out: the total charge they hold adds. In series the same charge has to pass from plate to plate, and the battery's voltage is shared out among them.",
      definition:
        "- **Parallel:** same potential difference V across each; charges add, \\(Q = Q_1 + Q_2 + \\dots\\); \\(C_p = C_1 + C_2 + C_3 + \\dots\\). n equal capacitors C: \\(C_p = nC\\).\n" +
        "- **Series:** same charge Q on each; voltages add; \\(\\dfrac{1}{C_s} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dots\\). n equal capacitors C: \\(C_s = \\dfrac{C}{n}\\).\n" +
        "- The series total is smaller than the smallest capacitor; the parallel total is larger than the largest.\n" +
        "- Capacitors combine the OPPOSITE way to resistors.",
      formula: {
        label: "Series and parallel",
        latex: "C_p = C_1 + C_2 + \\dots, \\qquad \\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots",
      },
      authoredExample: {
        prompt: "Capacitors of 3 μF and 6 μF are joined first in series and then in parallel across 18 V. Find the total capacitance and the total charge each time.",
        steps: [
          "Series: \\(C_s = \\dfrac{3 \\times 6}{3 + 6} = 2\\ \\mu\\)F; \\(Q = C_sV = 2 \\times 18 = 36\\ \\mu\\)C (the same on each).",
          "Parallel: \\(C_p = 3 + 6 = 9\\ \\mu\\)F; \\(Q = 9 \\times 18 = 162\\ \\mu\\)C, shared as 54 μC and 108 μC.",
        ],
        answer: "2 μF and 36 μC in series; 9 μF and 162 μC in parallel",
      },
      selfCheckExample: {
        prompt: "Four capacitors of 8 μF each are joined in series. Find the total capacitance.",
        steps: ["\\(C_s = \\dfrac{C}{n} = \\dfrac{8}{4} = 2\\ \\mu\\)F."],
        answer: "2 μF",
      },
      practiceSet: [
        { prompt: "Which quantity is the same for every capacitor in series?", answer: "The charge" },
        { prompt: "Five equal capacitors of C each are joined in parallel. What is the total?", answer: "5C" },
      ],
      pyqExampleId: "a903449a-2250-4e32-9b6a-2b95ef2cd781",
      traps: [
        {
          title: "Combining capacitors like resistors",
          body: "Capacitors ADD in parallel and add as reciprocals in series, the reverse of resistors. n equal capacitors in parallel give nC, not C/n.",
        },
        {
          title: "Same charge or same voltage",
          body: "Parallel: same POTENTIAL DIFFERENCE, charges differ. Series: same CHARGE, voltages differ. The MCQ swaps the two.",
        },
      ],
    },
  ],
};
