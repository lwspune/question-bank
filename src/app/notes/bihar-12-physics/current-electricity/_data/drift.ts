import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_DRIFT_NOTE: SubtopicNote = {
  subtopicName: "Drift of Electrons and Resistivity",
  title: "Drift of Electrons and Resistivity",
  oneLineDefinition:
    "In a field the free electrons of a metal pick up a slow average drift velocity v_d = eEτ/m; from it come current density J = I/A = σE, mobility μ = v_d/E, and resistance R = ρl/A, which a colour code prints on carbon resistors.",
  whyItMatters:
    "14 questions, the biggest page of the chapter: four from 2022, one from 2024, four from 2025 and five from 2026. Most are one-mark recall: current density as I/A, its unit and its definition (2022, 2025, 2026), J = σE (2026), mobility as v_d/E (2022), who carries current in a metal (2026), R = ρl/A and what R does not depend on (2025, 2026), the conductance of a 500 Ω wire (2024), and the colour code for blue, yellow, and orange with yellow (2022, 2026). Two 2025 MCQs ask how the drift velocity changes with V and with length.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-drift-velocity",
      name: "Drift velocity and mobility",
      intuition:
        "Free electrons in a metal already rush about at great speed in random directions, so on average they go nowhere. A field gives each one a small push between collisions, and the whole crowd creeps along the wire at a slow average speed: the drift velocity.",
      definition:
        "- In a metal the current is carried by **free electrons**; the positive ions stay fixed in the lattice.\n" +
        "- **Drift velocity:** the average velocity of the free electrons in an applied field, \\(v_d = \\dfrac{eE\\tau}{m}\\), τ being the relaxation time (mean time between collisions).\n" +
        "- With \\(E = \\dfrac{V}{l}\\): \\(v_d = \\dfrac{eV\\tau}{ml}\\). So for a given wire \\(v_d \\propto V\\), and at fixed V a longer wire gives a smaller v_d.\n" +
        "- **Current and drift velocity:** \\(I = neAv_d\\), n being the number of free electrons per m³.\n" +
        "- **Mobility:** drift velocity per unit field, \\(\\mu = \\dfrac{v_d}{E} = \\dfrac{e\\tau}{m}\\). Unit m² V⁻¹ s⁻¹.",
      formula: {
        label: "Drift velocity, current and mobility",
        latex: "v_d = \\frac{eE\\tau}{m}, \\qquad I = neAv_d, \\qquad \\mu = \\frac{v_d}{E}",
      },
      authoredExample: {
        prompt: "A copper wire of cross-section \\(2 \\times 10^{-6}\\) m² carries 3.2 A. Copper has \\(8 \\times 10^{28}\\) free electrons per m³. Find the drift velocity.",
        steps: [
          "\\(v_d = \\dfrac{I}{neA} = \\dfrac{3.2}{8 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 2 \\times 10^{-6}}\\).",
          "Denominator \\(= 25.6 \\times 10^{3}\\), so \\(v_d = \\dfrac{3.2}{2.56 \\times 10^4} = 1.25 \\times 10^{-4}\\) m/s.",
        ],
        answer: "1.25 × 10⁻⁴ m/s",
      },
      selfCheckExample: {
        prompt: "Electrons drift at \\(6 \\times 10^{-4}\\) m/s in a field of 3 V/m. Find their mobility.",
        steps: ["\\(\\mu = \\dfrac{v_d}{E} = \\dfrac{6 \\times 10^{-4}}{3} = 2 \\times 10^{-4}\\) m² V⁻¹ s⁻¹."],
        answer: "2 × 10⁻⁴ m² V⁻¹ s⁻¹",
      },
      practiceSet: [
        { prompt: "The voltage across a wire is tripled. What happens to the drift velocity?", answer: "It triples" },
        { prompt: "Which particles carry the current in a metal?", answer: "Free electrons" },
        { prompt: "Write the SI unit of mobility.", answer: "m² V⁻¹ s⁻¹" },
      ],
      pyqExampleId: "f47c18f0-ff4f-4d82-98a4-df42263d4695",
      traps: [
        {
          title: "Length changed at fixed voltage",
          body: "At fixed V, E = V/l falls when l grows, so v_d falls in the same ratio. Do not keep E fixed when the question keeps V fixed.",
        },
        {
          title: "μ = E/v_d",
          body: "Mobility is drift velocity per unit field, v_d/E. The inverted option is the trap.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpce-current-density",
      name: "Current density and J = σE",
      intuition:
        "Two wires can carry the same current, but in the thin one the charge is squeezed through a smaller area. Current density says how crowded the flow is: amperes through each square metre.",
      definition:
        "- **Current density:** the current per unit area of cross-section taken at right angles to the current, \\(J = \\dfrac{I}{A}\\).\n" +
        "- It is a **vector**, along the current. SI unit A m⁻².\n" +
        "- \\(J = nev_d\\), from \\(I = neAv_d\\).\n" +
        "- **Ohm's law in vector form:** \\(\\vec{J} = \\sigma\\vec{E}\\), σ being the conductivity (specific conductance), \\(\\sigma = \\dfrac{1}{\\rho}\\).",
      formula: {
        label: "Current density",
        latex: "J = \\frac{I}{A} = nev_d, \\qquad \\vec{J} = \\sigma\\vec{E}",
      },
      authoredExample: {
        prompt: "A wire of cross-section 0.5 mm² carries 2 A. Find the current density. If the conductivity is \\(4 \\times 10^7\\) S/m, find the field in the wire.",
        steps: [
          "\\(J = \\dfrac{I}{A} = \\dfrac{2}{0.5 \\times 10^{-6}} = 4 \\times 10^6\\) A m⁻².",
          "\\(E = \\dfrac{J}{\\sigma} = \\dfrac{4 \\times 10^6}{4 \\times 10^7} = 0.1\\) V/m.",
        ],
        answer: "4 × 10⁶ A/m²; 0.1 V/m",
      },
      selfCheckExample: {
        prompt: "A current density of \\(3 \\times 10^5\\) A/m² flows through a wire of cross-section \\(1 \\times 10^{-6}\\) m². Find the current.",
        steps: ["\\(I = JA = 3 \\times 10^5 \\times 1 \\times 10^{-6} = 0.3\\) A."],
        answer: "0.3 A",
      },
      practiceSet: [
        { prompt: "Is current density a scalar or a vector?", answer: "A vector" },
        { prompt: "Write the SI unit of current density.", answer: "A m⁻²" },
      ],
      pyqExampleId: "00d758c5-5f93-434a-8aef-a65f71bced40",
      traps: [
        {
          title: "Current density called a scalar",
          body: "Current is a scalar, but current density is a VECTOR along the flow. The definition should say so.",
        },
        {
          title: "E = σJ",
          body: "The vector form of Ohm's law is J = σE. Writing E = σJ or J = E/σ swaps conductivity with resistivity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpce-resistivity",
      name: "Resistance, resistivity and conductance",
      intuition:
        "A longer wire makes electrons travel further through the crowd of ions, so it resists more. A thicker wire gives them more lanes side by side, so it resists less. Resistivity is the part that belongs to the material itself.",
      definition:
        "- **Resistance:** \\(R = \\rho\\dfrac{l}{A}\\). It depends on length, area, material and temperature, NOT on the voltage applied or the current.\n" +
        "- **Resistivity** ρ (unit Ω m) depends only on the material and its temperature: \\(\\rho = \\dfrac{m}{ne^2\\tau}\\).\n" +
        "- **Conductance** \\(G = \\dfrac{1}{R}\\), unit ohm⁻¹ = siemens (S). **Conductivity** \\(\\sigma = \\dfrac{1}{\\rho}\\), unit S m⁻¹.\n" +
        "- **Stretching a wire** to n times its length (volume fixed): area falls n times, so R rises n² times.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho\\frac{l}{A}, \\qquad G = \\frac{1}{R}, \\qquad \\sigma = \\frac{1}{\\rho}",
      },
      authoredExample: {
        prompt: "A wire 2 m long with cross-section \\(1 \\times 10^{-7}\\) m² has resistance 34 Ω. Find the resistivity of its material and its conductance.",
        steps: [
          "\\(\\rho = \\dfrac{RA}{l} = \\dfrac{34 \\times 1 \\times 10^{-7}}{2} = 1.7 \\times 10^{-6}\\) Ω m.",
          "\\(G = \\dfrac{1}{R} = \\dfrac{1}{34} = 0.029\\) S.",
        ],
        answer: "1.7 × 10⁻⁶ Ω m; 0.029 S",
      },
      selfCheckExample: {
        prompt: "A wire of 4 Ω is stretched to twice its length. Find its new resistance.",
        steps: ["Length 2 times, area half, so \\(R' = 2^2 \\times 4 = 16\\ \\Omega\\)."],
        answer: "16 Ω",
      },
      practiceSet: [
        { prompt: "Name two factors on which the resistance of a wire depends.", answer: "Length and area of cross-section (also material and temperature)" },
        { prompt: "What is the conductance of a 250 Ω resistor?", answer: "0.004 S" },
        { prompt: "Does the resistivity of a wire change when it is cut in half?", answer: "No. Resistivity depends only on the material and temperature." },
      ],
      pyqExampleId: "0c57d065-b466-4dc7-ac9d-bb2c6f63e18f",
      traps: [
        {
          title: "Resistance changing with voltage",
          body: "Raising V raises I in the same ratio; R = ρl/A does not change. \"Voltage applied\" is the factor that does NOT affect R.",
        },
        {
          title: "Stretching taken as R × n",
          body: "A wire stretched n times also gets n times thinner, so R goes up n² times, not n times.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpce-colour-code",
      name: "Colour code of carbon resistors",
      intuition:
        "Carbon resistors are too small to print numbers on, so their value is painted as coloured bands. The first two bands are digits, the third is the power of ten, and a gold or silver band gives the tolerance.",
      definition:
        "- **Bands:** 1st and 2nd = the first two digits; 3rd = the multiplier (power of 10); 4th = tolerance.\n" +
        "- **Memory line:** B B ROY of Great Britain had a Very Good Wife: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.\n" +
        "- **Tolerance:** gold 5%, silver 10%, no band 20%.\n" +
        "- Example: yellow, violet, red, gold = 47 × 10² Ω = 4.7 kΩ ± 5%.",
      table: {
        columns: ["Colour", "Digit", "Multiplier"],
        rows: [
          { cells: ["Black", "0", "10⁰"] },
          { cells: ["Brown", "1", "10¹"] },
          { cells: ["Red", "2", "10²"] },
          { cells: ["Orange", "3", "10³"], noteAmber: "Board 2022 asked the code for orange and yellow.", pyqExampleId: "2cd9e214-aa3b-4804-b560-b00ea12a2440" },
          { cells: ["Yellow", "4", "10⁴"] },
          { cells: ["Green", "5", "10⁵"] },
          { cells: ["Blue", "6", "10⁶"] },
          { cells: ["Violet", "7", "10⁷"] },
          { cells: ["Grey", "8", "10⁸"] },
          { cells: ["White", "9", "10⁹"] },
        ],
      },
      practiceSet: [
        { prompt: "What value do the bands brown, black, orange give?", answer: "10 × 10³ Ω = 10 kΩ" },
        { prompt: "What tolerance does a silver band show?", answer: "10%" },
        { prompt: "Which colour stands for 7?", answer: "Violet" },
      ],
      pyqExampleId: "2cd9e214-aa3b-4804-b560-b00ea12a2440",
      traps: [
        {
          title: "Off-by-one in the colour list",
          body: "The list starts at black = 0, so blue is 6 and yellow is 4. Counting from 1 gives a wrong digit for every colour.",
        },
        {
          title: "Third band read as a digit",
          body: "The third band is the power of ten, not a third digit, on a four-band resistor.",
        },
      ],
    },
  ],
};
