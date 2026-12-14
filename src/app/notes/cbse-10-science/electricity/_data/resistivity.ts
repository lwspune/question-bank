import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EL_RESISTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance and Resistivity",
  oneLineDefinition:
    "The resistance of a uniform wire is directly proportional to its length and inversely proportional to its area of cross-section, R = ρl/A; the resistivity ρ belongs to the material alone and does not change with the wire's shape.",
  whyItMatters:
    "33 questions, twenty-three of them from the board papers. How resistance depends on length and area was asked every year from 2022 to 2026: find R or ρ with the units converted, say what stretching or cutting a wire does, and explain why alloys go into heaters and copper into transmission lines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsel-resistance-factors",
      name: "How resistance depends on length and area",
      intuition:
        "A long, thin pipe lets less water through than a short, wide one. A long, thin wire likewise resists current more than a short, thick one of the same metal.",
      definition:
        "- Resistance of a conductor depends on (1) its **length** l, (2) its **area of cross-section** A, and (3) the **nature of its material** (and its temperature).\n" +
        "- \\(R \\propto l\\) and \\(R \\propto \\dfrac{1}{A}\\), so \\(R = \\rho \\dfrac{l}{A}\\), where ρ is the **resistivity**.\n" +
        "- For a round wire, \\(A = \\pi r^2 = \\dfrac{\\pi d^2}{4}\\). **Halve the diameter** and the area becomes a quarter, so R becomes **four times**.\n" +
        "- Current flows **more easily through a thick wire**: its larger area means less resistance.\n" +
        "- **Stretching** a wire to n times its length makes its area 1/n (the volume stays the same), so R becomes **n² times**: stretched to 3l, R becomes 9R.\n" +
        "- **Cutting** a wire into n equal parts gives n pieces of R/n each.\n" +
        "- Convert first: 1 mm² = \\(10^{-6}\\) m², 1 mm = \\(10^{-3}\\) m, 1 cm = \\(10^{-2}\\) m.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho \\dfrac{l}{A}, \\qquad A = \\pi r^2",
      },
      authoredExample: {
        prompt: "A copper wire has diameter 0.4 mm and resistivity 1.6 × 10⁻⁸ Ω m. What length of it has a resistance of 5 Ω?",
        steps: [
          "\\(r = 0.2\\) mm \\(= 2 \\times 10^{-4}\\) m, so \\(A = \\pi r^2 = 3.14 \\times 4 \\times 10^{-8} \\approx 1.26 \\times 10^{-7}\\) m².",
          "\\(l = \\dfrac{RA}{\\rho} = \\dfrac{5 \\times 1.26 \\times 10^{-7}}{1.6 \\times 10^{-8}}\\).",
          "\\(l \\approx 39\\) m.",
        ],
        answer: "About 39 m",
      },
      selfCheckExample: {
        prompt: "A wire of resistance 4 Ω is drawn out to twice its length. Find its new resistance.",
        steps: [
          "Length doubles and, with the volume fixed, area halves.",
          "\\(R' = \\rho \\dfrac{2l}{A/2} = 4R\\).",
        ],
        answer: "16 Ω",
      },
      practiceSet: [
        { prompt: "On what factors does the resistance of a conductor depend?", answer: "Length, area of cross-section, material (and temperature)" },
        { prompt: "Find the resistance of 1000 m of copper wire of area 2 mm² (ρ = 1.6 × 10⁻⁸ Ω m).", answer: "8 Ω" },
        { prompt: "A wire is stretched to three times its length. What happens to its resistance?", answer: "It becomes nine times" },
        { prompt: "Will current flow more easily through a thick or a thin wire of the same material?", answer: "Through the thick wire, which has less resistance" },
      ],
      pyqExampleId: "e01ffc6f-6189-427f-ad05-51bd5fdc72b7",
      traps: [
        {
          title: "Stretching a wire to 3l gives 3R",
          body: "The area falls to a third as the length triples, so R becomes 9R (board 2025).",
        },
        {
          title: "Using the diameter as the radius",
          body: "A = πr² with r = d/2. For the least resistance among wires of one material, pick the largest diameter for its length: 4D and 2L beats the others (board 2024).",
        },
        {
          title: "Forgetting mm² to m²",
          body: "2 mm² is 2 × 10⁻⁶ m², not 2 × 10⁻³ m².",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsel-resistivity",
      name: "Resistivity: conductors, alloys and insulators",
      intuition:
        "Resistance is a property of a particular wire; resistivity is a property of the metal it is made of. Cut the wire, stretch it or coil it, and the resistance changes, but the resistivity stays the same.",
      definition:
        "- **Resistivity** ρ is the resistance of a wire of the material of **unit length and unit area of cross-section**. SI unit: **ohm metre (Ω m)**.\n" +
        "- It depends only on the **material** and its **temperature**, not on the length, area or shape. Double both the length and the area and the resistance stays the same; the resistivity never changed.\n" +
        "- Coiling a wire does not change its resistance either.\n" +
        "- **Metals and alloys** have very low resistivity, \\(10^{-8}\\) to \\(10^{-6}\\) Ω m: good conductors. **Insulators** such as rubber and glass have \\(10^{12}\\) to \\(10^{17}\\) Ω m.\n" +
        "- An **alloy** generally has a **higher resistivity** than its constituent metals and does **not oxidise (burn) readily** at high temperature, so **nichrome** is used in heaters, irons and toasters.\n" +
        "- **Copper and aluminium** have very low resistivity, so they are used for **transmission wires**. Silver is the best conductor of all.",
      table: {
        columns: ["Material", "Resistivity (Ω m) at 20°C", "Type"],
        rows: [
          { cells: ["Silver", "1.60 × 10⁻⁸", "Conductor (best)"] },
          { cells: ["Copper", "1.62 × 10⁻⁸", "Conductor"] },
          { cells: ["Aluminium", "2.63 × 10⁻⁸", "Conductor"] },
          { cells: ["Iron", "10.0 × 10⁻⁸", "Conductor"] },
          { cells: ["Mercury", "94.0 × 10⁻⁸", "Conductor"] },
          {
            cells: ["Nichrome", "100 × 10⁻⁶", "Alloy"],
            noteAmber: "Board 2025: nichrome's resistivity is high, but its resistance does not fall as it heats.",
          },
          { cells: ["Glass", "10¹⁰ to 10¹⁴", "Insulator"] },
          { cells: ["Rubber", "10¹³ to 10¹⁶", "Insulator"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the SI unit of resistivity?", answer: "Ohm metre (Ω m)" },
        { prompt: "Why are the coils of toasters and irons made of an alloy?", answer: "An alloy has high resistivity and does not oxidise readily at high temperature" },
        { prompt: "Which is the better conductor: iron or mercury?", answer: "Iron (lower resistivity)" },
        { prompt: "Why are copper and aluminium used for transmission wires?", answer: "They have very low resistivity" },
      ],
      pyqExampleId: "bb7700f1-19c7-41ec-928d-9518de797f53",
      traps: [
        {
          title: "Resistivity changes when the wire is stretched",
          body: "Stretching or cutting changes resistance, never resistivity; only the material and temperature set ρ (board 2026).",
        },
        {
          title: "Alloys have lower resistivity",
          body: "An alloy's resistivity is generally higher than that of its constituent metals (board 2025).",
        },
      ],
    },
  ],
};
