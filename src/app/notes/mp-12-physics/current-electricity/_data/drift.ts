import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_CE_DRIFT_NOTE: SubtopicNote = {
  subtopicName: "Drift of Electrons and Resistivity",
  title: "Drift of Electrons and Resistivity",
  oneLineDefinition:
    "In an electric field the free electrons of a metal drift slowly against the field with an average velocity v_d = eEτ/m; this drift gives the current I = neAv_d and the current density J = nev_d = σE, while a wire's resistance R = ρl/A depends on its size and its resistivity ρ belongs to the material.",
  whyItMatters:
    "7 questions, four from 2023, one from 2024 and two from 2026. MP asked the SI unit of current density (2023 MCQ), how temperature changes the drift velocity (2023, one sentence), the new resistance of a wire made half as long with twice the area (2023), three differences between resistance and specific resistance (2023), what specific resistance depends on (2024 MCQ), Ohm's law as J = σE (2026), and drift velocity with the relation between current density and drift velocity (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppce-drift-velocity",
      name: "Drift velocity and the relation J = nev_d",
      intuition:
        "The free electrons in a metal already dart about in random directions, so with no field they get nowhere on average. A field gives each electron a small push between one collision and the next. Averaged over the whole crowd, the electrons creep along the wire against the field: that slow average is the drift velocity.",
      definition:
        "- **Drift velocity** \\(v_d\\): the average velocity with which the free electrons of a conductor move under an applied electric field, opposite to the field.\n" +
        "- \\(v_d = \\dfrac{eE\\tau}{m}\\), where τ is the **relaxation time**, the average time between successive collisions.\n" +
        "- **Effect of temperature:** on heating, the electrons collide more often, so τ falls and, for the same field, \\(v_d\\) falls.\n" +
        "- **Mobility:** the drift velocity per unit field, \\(\\mu = \\dfrac{|v_d|}{E} = \\dfrac{e\\tau}{m}\\). SI unit m²/V s.\n" +
        "**Relation between current density and drift velocity** (board written answer):\n" +
        "- Take a conductor of cross-section A with n free electrons per unit volume, each of charge e, drifting with speed \\(v_d\\).\n" +
        "- In time \\(\\Delta t\\) each electron moves \\(v_d\\Delta t\\), so every electron within a length \\(v_d\\Delta t\\) of the section crosses it.\n" +
        "- Their number is \\(nAv_d\\Delta t\\), so the charge crossing is \\(\\Delta Q = neAv_d\\Delta t\\).\n" +
        "- Current \\(I = \\dfrac{\\Delta Q}{\\Delta t} = neAv_d\\).\n" +
        "- Current density \\(J = \\dfrac{I}{A} = nev_d\\).",
      formula: {
        label: "Drift velocity and current",
        latex: "v_d = \\frac{eE\\tau}{m}, \\qquad I = neAv_d, \\qquad J = nev_d",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of free electrons per unit volume" },
          { symbol: "\\(\\tau\\)", meaning: "relaxation time, the average time between collisions" },
          { symbol: "\\(A\\)", meaning: "area of cross-section" },
        ],
      },
      authoredExample: {
        prompt: "A metal wire of cross-section \\(4 \\times 10^{-6}\\) m² carries a current of 12 A. The metal has \\(6 \\times 10^{28}\\) free electrons per m³. Find the drift velocity of the electrons and the current density.",
        steps: [
          "Given: I = 12 A, A = \\(4 \\times 10^{-6}\\) m², n = \\(6 \\times 10^{28}\\) m⁻³, e = \\(1.6 \\times 10^{-19}\\) C.",
          "Formula: \\(I = neAv_d\\), so \\(v_d = \\dfrac{I}{neA}\\).",
          "\\(neA = 6 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 4 \\times 10^{-6} = 3.84 \\times 10^{4}\\) C/m.",
          "\\(v_d = \\dfrac{12}{3.84 \\times 10^{4}} = 3.125 \\times 10^{-4}\\) m/s.",
          "\\(J = \\dfrac{I}{A} = \\dfrac{12}{4 \\times 10^{-6}} = 3 \\times 10^{6}\\) A/m².",
        ],
        answer: "\\(v_d = 3.125 \\times 10^{-4}\\) m/s; \\(J = 3 \\times 10^{6}\\) A/m²",
      },
      selfCheckExample: {
        prompt: "Electrons in a wire drift at \\(7.5 \\times 10^{-4}\\) m/s when the field is 2.5 V/m. Find their mobility.",
        steps: ["\\(\\mu = \\dfrac{v_d}{E} = \\dfrac{7.5 \\times 10^{-4}}{2.5} = 3 \\times 10^{-4}\\) m²/V s."],
        answer: "\\(3 \\times 10^{-4}\\) m²/V s",
      },
      practiceSet: [
        { prompt: "The field in a wire is doubled, its temperature staying the same. What happens to the drift velocity?", answer: "It doubles, since \\(v_d \\propto E\\)" },
        { prompt: "In which direction do the free electrons of a wire drift compared with the field?", answer: "Opposite to the field" },
        { prompt: "Write the SI unit of mobility.", answer: "m²/V s" },
      ],
      pyqExampleId: "d8c95649-806f-4da2-a600-8d325fe08e46",
      traps: [
        {
          title: "Drift velocity taken as the electrons' speed",
          body: "The random speeds of the electrons are large; the drift velocity is a small average on top of them. The definition must say 'average velocity'.",
        },
        {
          title: "Heating read as faster drift",
          body: "Heating makes the electrons move about faster, but they collide more often, so τ and the drift velocity both FALL. The one-sentence answer is 'it decreases'.",
        },
        {
          title: "Derivation without the counting step",
          body: "The marks are in the line that all electrons within a length \\(v_d\\Delta t\\) cross the section in time \\(\\Delta t\\). Jumping straight to \\(I = neAv_d\\) loses them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppce-current-density",
      name: "Current density and Ohm's law as J = σE",
      intuition:
        "Two wires may carry the same current, yet in the thinner one the charge is squeezed through a smaller window. Current density measures that crowding: amperes through each square metre held at right angles to the flow.",
      definition:
        "- **Current density** J: the current per unit area of cross-section taken normal to the current, \\(J = \\dfrac{I}{A}\\). SI unit A/m² (A m⁻²).\n" +
        "- It is a **vector**, in the direction of the field \\(\\vec{E}\\).\n" +
        "- **Ohm's law in terms of current density:** \\(\\vec{J} = \\sigma\\vec{E}\\). The current density equals the specific conductance (conductivity) σ times the electric field intensity.\n" +
        "- \\(\\sigma = \\dfrac{1}{\\rho}\\), SI unit S/m (Ω⁻¹ m⁻¹).\n" +
        "- Where it comes from: V = IR with \\(R = \\dfrac{\\rho l}{A}\\) and V = El gives \\(El = \\dfrac{I\\rho l}{A}\\), so \\(E = J\\rho\\), that is \\(J = \\sigma E\\).",
      formula: {
        label: "Current density",
        latex: "J = \\frac{I}{A}, \\qquad \\vec{J} = \\sigma\\vec{E}, \\qquad \\sigma = \\frac{1}{\\rho}",
      },
      authoredExample: {
        prompt: "A metal strip of cross-section 2.5 mm² carries a current of 5 A, and the field inside it is 0.08 V/m. Find the current density and the conductivity of the metal.",
        steps: [
          "Given: I = 5 A, A = 2.5 mm² = \\(2.5 \\times 10^{-6}\\) m², E = 0.08 V/m.",
          "\\(J = \\dfrac{I}{A} = \\dfrac{5}{2.5 \\times 10^{-6}} = 2 \\times 10^{6}\\) A/m².",
          "\\(J = \\sigma E\\), so \\(\\sigma = \\dfrac{J}{E} = \\dfrac{2 \\times 10^{6}}{0.08} = 2.5 \\times 10^{7}\\) S/m.",
        ],
        answer: "\\(2 \\times 10^{6}\\) A/m²; \\(2.5 \\times 10^{7}\\) S/m",
      },
      selfCheckExample: {
        prompt: "A wire of cross-section \\(1.5 \\times 10^{-6}\\) m² carries a current density of \\(4 \\times 10^{5}\\) A/m². Find the current.",
        steps: ["\\(I = JA = 4 \\times 10^{5} \\times 1.5 \\times 10^{-6} = 0.6\\) A."],
        answer: "0.6 A",
      },
      practiceSet: [
        { prompt: "Write the SI unit of current density.", answer: "A/m²" },
        { prompt: "Is current density a scalar or a vector?", answer: "A vector, along the field" },
        { prompt: "Write the relation between conductivity and resistivity.", answer: "\\(\\sigma = \\dfrac{1}{\\rho}\\)" },
      ],
      pyqExampleId: "8018573f-bea4-4906-b33c-5c6d2c5bfbf6",
      traps: [
        {
          title: "Charge per area picked",
          body: "Current density is CURRENT per area, so its unit is A/m². The MCQ also offers C/m² (charge per area) and A/m (current per length) for a hurried reader.",
        },
        {
          title: "σ and ρ swapped",
          body: "Ohm's law in this form is \\(\\vec{J} = \\sigma\\vec{E}\\), conductivity times field. With resistivity it goes the other way: \\(\\vec{E} = \\rho\\vec{J}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppce-wire-resistance",
      name: "Resistance of a wire from its length and area",
      intuition:
        "Think of a crowd walking down a corridor. A longer corridor means more bumping on the way; a wider one lets more people through side by side. A wire is the same: its resistance grows with its length and falls as its area of cross-section grows.",
      definition:
        "- \\(R = \\rho\\dfrac{l}{A}\\): R is directly proportional to the length l and inversely proportional to the area of cross-section A.\n" +
        "- ρ, the **resistivity** (specific resistance), depends on the material and its temperature, not on the size of the wire.\n" +
        "- **When both l and A change:** \\(\\dfrac{R'}{R} = \\dfrac{l'}{l} \\times \\dfrac{A}{A'}\\). Put in the two factors and multiply.\n" +
        "- **Stretching** a wire to k times its length keeps its volume, so its area becomes 1/k times and \\(R' = k^2R\\).\n" +
        "- For a round wire \\(A = \\pi r^2\\), so tripling the radius makes R one ninth.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho\\frac{l}{A}, \\qquad \\frac{R'}{R} = \\frac{l'}{l} \\cdot \\frac{A}{A'}",
      },
      authoredExample: {
        prompt: "A wire has resistance 18 Ω. Find the resistance of a wire of the same material that is three times as long and has one and a half times the area of cross-section.",
        steps: [
          "Given: R = 18 Ω, l' = 3l, A' = 1.5A.",
          "Formula: \\(R' = \\rho\\dfrac{l'}{A'} = \\rho\\dfrac{3l}{1.5A} = 2\\rho\\dfrac{l}{A}\\).",
          "\\(R' = 2 \\times 18 = 36\\ \\Omega\\).",
        ],
        answer: "36 Ω",
      },
      selfCheckExample: {
        prompt: "A wire of resistance 5 Ω is stretched until it is three times its original length, its volume staying the same. Find its new resistance.",
        steps: ["Length 3 times, area one third, so \\(R' = 3^2 \\times 5 = 45\\ \\Omega\\)."],
        answer: "45 Ω",
      },
      practiceSet: [
        { prompt: "A wire 1 m long has a resistance of 6 Ω. Find the resistance of 25 cm of the same wire.", answer: "1.5 Ω" },
        { prompt: "Find the resistivity of a wire 3 m long, of cross-section \\(2 \\times 10^{-7}\\) m², whose resistance is 15 Ω.", answer: "\\(1 \\times 10^{-6}\\ \\Omega\\) m" },
        { prompt: "Two wires of the same material and length have radii in the ratio 1 : 3. Find the ratio of their resistances.", answer: "9 : 1" },
      ],
      pyqExampleId: "10351a76-1866-489c-b14a-86e15468c172",
      traps: [
        {
          title: "Area factor used the wrong way",
          body: "R falls when the area grows: tripling A makes R one third. Multiplying by the area factor instead of dividing turns the answer upside down.",
        },
        {
          title: "Stretching taken as a length change only",
          body: "A stretched wire also gets thinner. Stretched k times, its R becomes \\(k^2\\) times, not k times.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppce-specific-resistance",
      name: "Resistance and specific resistance compared",
      intuition:
        "Resistance belongs to one particular piece of wire; specific resistance belongs to the stuff it is made of. Cut a copper wire in two and each half has half the resistance, but the resistivity of copper has not changed at all.",
      definition:
        "- **Specific resistance (resistivity)** ρ: from \\(R = \\rho\\dfrac{l}{A}\\), \\(\\rho = \\dfrac{RA}{l}\\). Put l = 1 m and A = 1 m²: ρ is the resistance of a piece of the material 1 m long with 1 m² cross-section. SI unit Ω m.\n" +
        "- It depends only on the **material** and its **temperature**, not on the length, diameter, area or mass of the wire.\n" +
        "- From the electron picture \\(\\rho = \\dfrac{m}{ne^2\\tau}\\): it depends on n and τ, which are properties of the material at a given temperature.\n" +
        "- In a 'differences' answer, write each point for BOTH quantities.",
      table: {
        columns: ["Point", "Resistance R", "Specific resistance ρ"],
        rows: [
          {
            cells: ["Depends on", "Length, area of cross-section, material and temperature", "Material and temperature only"],
            noteAmber: "Board 2024 asked which factor specific resistance depends on: the material.",
            pyqExampleId: "412216e2-3efb-4fcc-8c6b-6d13f67ccb2d",
          },
          { cells: ["Formula", "R = ρl/A, or V/I", "ρ = RA/l"] },
          {
            cells: ["SI unit", "ohm (Ω)", "ohm metre (Ω m)"],
            noteAmber: "Board 2023 asked three differences between resistance and specific resistance.",
            pyqExampleId: "f988aed5-9f41-4209-8dbf-48a00e7750c6",
          },
          { cells: ["A property of", "One particular conductor", "The material it is made of"] },
          { cells: ["Wire cut in half", "Becomes half", "Stays the same"] },
        ],
      },
      practiceSet: [
        { prompt: "Does the specific resistance of a wire change when it is stretched to a greater length?", answer: "No. It depends only on the material and its temperature." },
        { prompt: "Write the SI unit of specific resistance.", answer: "Ω m (ohm metre)" },
        { prompt: "On which two things does resistivity depend?", answer: "The material and its temperature" },
      ],
      pyqExampleId: "f988aed5-9f41-4209-8dbf-48a00e7750c6",
      traps: [
        {
          title: "Diameter picked for resistivity",
          body: "Diameter, length and mass change a wire's RESISTANCE, not its resistivity. The 2024 MCQ lists all three beside 'material' to catch this.",
        },
        {
          title: "Units mixed up",
          body: "Resistance is in Ω; resistivity is in Ω m (ohm metre), not Ω/m. Write the unit in each difference.",
        },
      ],
    },
  ],
};
