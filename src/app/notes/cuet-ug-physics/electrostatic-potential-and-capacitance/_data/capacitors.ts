import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EP_CAPACITORS_NOTE: SubtopicNote = {
  subtopicName: "Capacitors, Dielectrics and Stored Energy",
  title: "Capacitors, Dielectrics and Stored Energy",
  oneLineDefinition:
    "Capacitance of a parallel plate capacitor, capacitors in series and parallel, what a dielectric slab does, and the energy a capacitor stores and loses when it shares charge.",
  whyItMatters:
    "This page has 7 questions, at least one every year. Four are on combinations: series and parallel of equal capacitors, the charge and voltage on capacitors in series, and two capacitors switched from parallel to series. Two find a dielectric constant, from a slab that moves the plates or from charge and voltage. One finds the energy lost when a charged capacitor is joined to an uncharged one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpep-combinations",
      name: "Capacitors in series and parallel",
      intuition:
        "Capacitors in parallel share one voltage and add their plate area, so capacitances add. In series the same charge flows onto every plate, so the voltages add and the total capacitance is smaller than the smallest one. The rules are the reverse of resistors.",
      definition:
        "- Capacitance: \\(C = \\dfrac{Q}{V}\\); a parallel plate capacitor in air has \\(C = \\dfrac{\\varepsilon_0 A}{d}\\).\n" +
        "- **Parallel**: \\(C = C_1 + C_2 + \\dots\\); each has the same V, and charge divides in proportion to C.\n" +
        "- **Series**: \\(\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dots\\); each carries the same Q, and voltage divides in INVERSE proportion to C.\n" +
        "- n equal capacitors C: parallel nC, series \\(\\dfrac{C}{n}\\), so series over parallel is \\(\\dfrac{1}{n^{2}}\\).\n" +
        "- Two in series: \\(C = \\dfrac{C_1C_2}{C_1 + C_2}\\).",
      formula: {
        label: "Combinations",
        latex: "C_{\\text{par}} = C_1 + C_2, \\qquad \\frac{1}{C_{\\text{ser}}} = \\frac{1}{C_1} + \\frac{1}{C_2}",
      },
      authoredExample: {
        prompt: "A 6 µF and a 12 µF capacitor are joined in series across 90 V. Find the charge on each and the voltage across each.",
        steps: [
          "\\(C = \\dfrac{6 \\times 12}{6 + 12} = 4\\ \\mu\\text{F}\\).",
          "\\(Q = CV = 4 \\times 90 = 360\\ \\mu\\text{C}\\), the same on both.",
          "\\(V_6 = \\dfrac{360}{6} = 60\\ \\text{V}\\) and \\(V_{12} = \\dfrac{360}{12} = 30\\ \\text{V}\\); they add to 90 V.",
        ],
        answer: "360 µC each; 60 V and 30 V",
      },
      selfCheckExample: {
        prompt: "Four equal capacitors are joined first in parallel, then in series. What is the ratio of the parallel capacitance to the series one?",
        steps: ["Parallel 4C, series C/4, ratio \\(\\dfrac{4C}{C/4} = 16\\)."],
        answer: "16 : 1",
      },
      practiceSet: [
        { prompt: "Two capacitors in series: which one has the larger voltage across it?", answer: "The smaller capacitance" },
        { prompt: "What is common to capacitors in parallel?", answer: "The voltage across them" },
        { prompt: "Find the total capacitance of 5 µF and 20 µF in series.", answer: "4 µF" },
        { prompt: "A 10 µF and a 30 µF capacitor are in parallel across 20 V. Find the charge on the 30 µF one.", answer: "600 µC" },
      ],
      pyqExampleId: "c15a905a-01aa-4abe-9699-36a9598e2e06",
      traps: [
        {
          title: "Capacitor rules are the reverse of resistors",
          body: "Capacitances ADD in parallel and add as reciprocals in series. Using the resistor rule swaps the answer for its inverse.",
        },
        {
          title: "Series voltage goes to the smaller capacitor",
          body: "In series the charge is equal, so \\(V = Q/C\\) is LARGER across the smaller capacitor. The voltage ratio is the inverse of the capacitance ratio.",
        },
        {
          title: "The ratio of n equal capacitors is n², not n",
          body: "Series gives C/n and parallel nC, so the ratio is \\(1/n^{2}\\): for three equal capacitors, 1/9, not 1/3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpep-dielectric",
      name: "Dielectrics in a capacitor",
      intuition:
        "An insulating slab between the plates is polarised by the field, and its surface charges cancel part of that field. A weaker field means a smaller voltage for the same charge, so the capacitance rises by the dielectric constant K.",
      definition:
        "- Plates filled with a dielectric: \\(C = \\dfrac{K\\varepsilon_0 A}{d}\\), K times the air value.\n" +
        "- Slab of thickness t (less than d): \\(C = \\dfrac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}}\\). The slab acts like a gap of only \\(\\dfrac{t}{K}\\).\n" +
        "- To keep C the same when a slab of thickness t goes in, the plates must move apart by \\(t\\left(1 - \\dfrac{1}{K}\\right)\\).\n" +
        "- From measurements: \\(K = \\dfrac{C}{C_0}\\), with \\(C = \\dfrac{Q}{V}\\).\n" +
        "- Battery still connected: V fixed, so Q rises K times. Battery removed: Q fixed, so V falls K times.",
      formula: {
        label: "Dielectric",
        latex: "C = \\frac{K\\varepsilon_0 A}{d}, \\qquad C_{\\text{slab}} = \\frac{\\varepsilon_0 A}{d - t + t/K}",
      },
      authoredExample: {
        prompt: "A slab 6 mm thick with K = 3 is put between the plates of a capacitor. How far must the plates be moved apart to keep the capacitance the same?",
        steps: [
          "The slab acts like a gap of \\(\\dfrac{t}{K} = 2\\ \\text{mm}\\) in place of 6 mm, a saving of 4 mm.",
          "So the plates must move apart by \\(t\\left(1 - \\dfrac{1}{K}\\right) = 6 \\times \\dfrac{2}{3} = 4\\ \\text{mm}\\).",
        ],
        answer: "4 mm",
      },
      selfCheckExample: {
        prompt: "A charged capacitor is disconnected from its battery and a dielectric of K = 4 is slid in. What happens to its voltage?",
        steps: ["Disconnected, so Q is fixed. C rises 4 times, so \\(V = Q/C\\) falls to a quarter."],
        answer: "It falls to one quarter",
      },
      practiceSet: [
        { prompt: "A capacitor of 5 µF in air becomes 30 µF when filled with a dielectric. Find K.", answer: "6" },
        { prompt: "With the battery kept connected, a dielectric is inserted. Does the charge rise or fall?", answer: "It rises K times" },
        { prompt: "Does a dielectric slab increase or decrease the field between the plates for a fixed charge?", answer: "It decreases it" },
        { prompt: "A metal slab fills a capacitor gap completely. What is its effective K?", answer: "Infinite: the capacitor is shorted" },
      ],
      pyqExampleId: "ada1fae5-1a1d-42fb-b9a7-5c5f219475af",
      traps: [
        {
          title: "Convert cm² and mm before using ε₀",
          body: "200 cm² is \\(2 \\times 10^{-2}\\ \\text{m}^{2}\\) and 2 mm is \\(2 \\times 10^{-3}\\) m. A slip of a factor of 100 in area is the commonest wrong option.",
        },
        {
          title: "Connected or disconnected decides what stays fixed",
          body: "Battery connected: V stays fixed. Battery removed: Q stays fixed. Read which one the question says before changing anything.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpep-stored-energy",
      name: "Energy stored and energy lost on sharing",
      intuition:
        "Charging a capacitor means pushing each new bit of charge against the charge already there, so the work done is stored in the field between the plates. When a charged capacitor is joined to an uncharged one, charge flows until both reach one voltage, and some energy is always lost as heat in the wires.",
      definition:
        "- Stored energy: \\(U = \\dfrac{1}{2}CV^{2} = \\dfrac{Q^{2}}{2C} = \\dfrac{1}{2}QV\\).\n" +
        "- Energy density in the field: \\(u = \\dfrac{1}{2}\\varepsilon_0 E^{2}\\).\n" +
        "- Two capacitors joined (plus to plus): charge is conserved, common voltage \\(V = \\dfrac{C_1V_1 + C_2V_2}{C_1 + C_2}\\).\n" +
        "- Energy lost: \\(\\Delta U = \\dfrac{C_1C_2}{2(C_1 + C_2)}(V_1 - V_2)^{2}\\).\n" +
        "- Equal capacitors, one charged to V and one empty: the voltage halves and HALF the energy is lost.",
      formula: {
        label: "Stored energy",
        latex: "U = \\frac{1}{2}CV^{2} = \\frac{Q^{2}}{2C}, \\qquad \\Delta U = \\frac{C_1C_2}{2(C_1 + C_2)}(V_1 - V_2)^{2}",
      },
      authoredExample: {
        prompt: "A 4 µF capacitor charged to 50 V is joined to an uncharged 1 µF capacitor. Find the common voltage and the energy lost.",
        steps: [
          "Charge \\(Q = 4 \\times 50 = 200\\ \\mu\\text{C}\\), shared over 5 µF: \\(V = 40\\ \\text{V}\\).",
          "Before: \\(\\tfrac{1}{2} \\times 4 \\times 10^{-6} \\times 50^{2} = 5 \\times 10^{-3}\\ \\text{J}\\). After: \\(\\tfrac{1}{2} \\times 5 \\times 10^{-6} \\times 40^{2} = 4 \\times 10^{-3}\\ \\text{J}\\).",
          "Lost: \\(1 \\times 10^{-3}\\ \\text{J}\\).",
        ],
        answer: "40 V; \\(10^{-3}\\) J lost",
      },
      selfCheckExample: {
        prompt: "The voltage across a capacitor is doubled. By what factor does its stored energy change?",
        steps: ["\\(U = \\tfrac{1}{2}CV^{2}\\), so doubling V multiplies U by 4."],
        answer: "4 times",
      },
      practiceSet: [
        { prompt: "Find the energy stored in a 10 µF capacitor at 200 V.", answer: "0.2 J" },
        { prompt: "With its charge fixed, a capacitor's capacitance is doubled. What happens to its energy?", answer: "It halves" },
        { prompt: "When two capacitors share charge, which quantity is conserved: charge or energy?", answer: "Charge" },
        { prompt: "Where is the energy of a charged capacitor stored?", answer: "In the electric field between its plates" },
      ],
      pyqExampleId: "e6118877-6b7d-4688-9154-dea445c5a77f",
      traps: [
        {
          title: "Charge is conserved, energy is not",
          body: "When two capacitors are joined, find the common voltage from total charge. Assuming energy is conserved gives a wrong voltage, and the difference really is lost as heat.",
        },
        {
          title: "pF is 10⁻¹² F",
          body: "800 pF is \\(8 \\times 10^{-10}\\) F, not \\(8 \\times 10^{-9}\\). Each wrong power of ten in C moves the energy by the same factor.",
        },
        {
          title: "Pick the form of U that matches what is fixed",
          body: "With V fixed use \\(\\tfrac{1}{2}CV^{2}\\) (energy rises with C); with Q fixed use \\(Q^{2}/2C\\) (energy falls with C). Using the wrong one reverses the answer.",
        },
      ],
    },
  ],
};
