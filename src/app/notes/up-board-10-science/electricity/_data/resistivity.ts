import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EL_RESISTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance, Resistivity and Why Heaters Use Alloys",
  oneLineDefinition:
    "A wire's resistance grows with its length and falls with its area of cross-section, R = ρl/A, where the resistivity ρ depends only on the material and its temperature.",
  whyItMatters:
    "12 questions. The long answers ask for the factors that decide resistance, the definition and unit of resistivity, and why heating coils are made of alloys. The MCQs match units and ask what resistivity depends on or how a stretched, thinner wire's resistance changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsel-resistivity",
      name: "Factors affecting resistance, and resistivity",
      intuition:
        "Pushing a crowd through a corridor is harder if the corridor is long and easier if it is wide. Charge in a wire is the same: a longer wire resists more, a thicker one less. The material decides how hard each metre is.",
      definition:
        "- Resistance depends on: (1) **length**, \\(R \\propto l\\); (2) **area of cross-section**, \\(R \\propto \\frac{1}{A}\\); (3) the **nature of the material**; (4) the **temperature** (it rises as a metal gets hotter).\n" +
        "- Combining (1) and (2): \\(R = \\rho \\frac{l}{A}\\). The constant **ρ (rho)** is the **resistivity** of the material.\n" +
        "- **Resistivity:** the resistance of a conductor of that material of **unit length and unit area of cross-section**. SI unit: **ohm metre (Ω m)**.\n" +
        "- Resistivity depends only on the **material** and the **temperature**, not on the length or thickness of the wire.\n" +
        "- For a wire of diameter d, \\(A = \\frac{\\pi d^2}{4}\\), so \\(R = \\frac{4\\rho l}{\\pi d^2}\\) and \\(\\rho = \\frac{\\pi d^2 R}{4l}\\).\n" +
        "- Folding a wire in half and twisting the halves together halves its length and doubles its area, so its resistance becomes one-fourth.",
      formula: {
        label: "Resistance and resistivity",
        latex: "R = \\rho \\frac{l}{A} \\qquad \\rho = \\frac{RA}{l}",
      },
      authoredExample: {
        prompt: "A wire of resistance 6 Ω is stretched to twice its length, its volume staying the same. Find its new resistance.",
        steps: [
          "Same volume: if the length doubles, the area of cross-section halves.",
          "\\(R' = \\rho \\frac{2l}{A/2} = 4\\rho \\frac{l}{A} = 4R\\).",
          "\\(R' = 4 \\times 6 = 24\\) Ω.",
        ],
        answer: "24 Ω",
      },
      practiceSet: [
        { prompt: "What is the SI unit of resistivity?", answer: "Ohm metre (Ω m)" },
        { prompt: "Does the resistivity of copper change if the wire is made thicker?", answer: "No; only its resistance changes" },
        { prompt: "Two wires of the same material and thickness have lengths 1 m and 3 m. Compare their resistances.", answer: "1 : 3" },
      ],
      pyqExampleId: "f1789e67-7a2d-4a84-a65e-645344723953",
      traps: [
        {
          title: "Resistivity depends on length",
          body: "Length and thickness change the resistance, not the resistivity. Resistivity is fixed by the material and the temperature.",
        },
        {
          title: "Halving the diameter halves the area",
          body: "Area goes as the square of the diameter. Half the diameter gives a quarter of the area, so four times the resistance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsel-units",
      name: "Electrical quantities and their units",
      intuition:
        "Most unit-matching questions use the same handful of quantities. One table, learnt once, answers all of them.",
      definition:
        "- Match each quantity to its unit, and know the unit written another way: **volt = joule per coulomb**, **watt = joule per second**, **ohm = volt per ampere**.\n" +
        "- Electrical **energy** has two units: the **joule** (SI) and the **kilowatt hour** (commercial). The **watt-hour** is a smaller version of the second.",
      table: {
        columns: ["Quantity", "SI unit", "Also written as"],
        rows: [
          { cells: ["Charge", "Coulomb (C)", "Ampere second"] },
          { cells: ["Current", "Ampere (A)", "Coulomb per second"] },
          { cells: ["Potential difference", "Volt (V)", "Joule per coulomb"] },
          { cells: ["Resistance", "Ohm (Ω)", "Volt per ampere"] },
          { cells: ["Resistivity", "Ohm metre (Ω m)", "Feature of the material"] },
          { cells: ["Power", "Watt (W)", "Joule per second"] },
          { cells: ["Energy", "Joule (J)", "Kilowatt hour (commercial)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which quantity is measured in ohm metre?", answer: "Resistivity" },
        { prompt: "Joule per second is the unit of which quantity?", answer: "Power (watt)" },
        { prompt: "Name the commercial unit of electrical energy.", answer: "The kilowatt hour" },
      ],
      pyqExampleId: "6d43c132-8a8b-48ca-aaf7-559bc15b9360",
      traps: [
        {
          title: "Ohm for resistivity",
          body: "Ohm is the unit of resistance. Resistivity is in ohm metre. The matching questions set the two side by side.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsel-alloys",
      name: "Why heating elements are made of alloys",
      intuition:
        "A heater coil has two jobs: get very hot, and survive being very hot. A pure metal like copper does neither well. Nichrome resists current strongly, so it heats up, and it does not burn away in air.",
      definition:
        "- **Conductors** (silver, copper, aluminium) have **low** resistivity; they are used for wires.\n" +
        "- **Alloys** (nichrome, manganin, constantan) have a resistivity **much higher** than their pure metals.\n" +
        "- Heating devices (irons, toasters, heaters) use alloys because: (1) high resistivity gives **more heat**; (2) alloys **do not oxidise (burn)** readily at high temperature.\n" +
        "- **Insulators** (glass, rubber) have very high resistivity.",
      table: {
        columns: ["Material", "Resistivity (Ω m)", "Use"],
        rows: [
          { cells: ["Silver", "1.60 × 10⁻⁸", "Best conductor"] },
          { cells: ["Copper", "1.62 × 10⁻⁸", "Connecting wires"] },
          { cells: ["Aluminium", "2.63 × 10⁻⁸", "Power lines"] },
          { cells: ["Tungsten", "5.20 × 10⁻⁸", "Bulb filaments"] },
          { cells: ["Nichrome (alloy)", "100 × 10⁻⁸", "Heating coils"] },
          { cells: ["Glass", "10¹⁰ to 10¹⁴", "Insulator"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the alloy used in heater coils.", answer: "Nichrome" },
        { prompt: "Why is copper used for connecting wires?", answer: "Its resistivity is very low, so little energy is wasted as heat" },
        { prompt: "Give two reasons for using an alloy in an electric iron.", answer: "High resistivity (more heat) and it does not oxidise at high temperature" },
      ],
      pyqExampleId: "c6844580-6e1f-4130-9d15-05771367566b",
      traps: [
        {
          title: "One reason for two marks",
          body: "The question asks for two reasons. Give both: higher resistivity, and no oxidation (burning) at high temperature.",
        },
      ],
    },
  ],
};
