import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_CE_DRIFT_NOTE: SubtopicNote = {
  subtopicName: "Drift of Electrons and Resistivity",
  title: "Drift of Electrons and Resistivity",
  oneLineDefinition:
    "Under an electric field the free electrons of a metal drift slowly against the field, giving I = neAv_d and the current density j = I/A, a vector in A/m²; the resistivity ρ = m/(ne²τ) belongs to the material, not to the wire's size.",
  whyItMatters:
    "3 questions, one a year. A 2024 MCQ asked whether current density is a scalar or a vector and its SI unit, a 2025 MCQ asked what the resistivity of a wire depends on (its material), and the April 2026 paper set a 5-mark numerical: the drift velocity of the electrons and the current density in a copper wire.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapce-current-density",
      name: "Current density, a vector",
      intuition:
        "A thick cable and a thin wire can carry the same current, but in the thin wire the charge is pushed through a much smaller window. Current density measures that crowding: the amperes through each square metre held at right angles to the flow.",
      definition:
        "- **Current density j:** the current per unit area of cross-section taken normal to the current, \\(j = \\dfrac{I}{A}\\).\n" +
        "- It is a **vector**: its direction is the direction of flow of positive charge, along the field \\(\\vec{E}\\) in a conductor. Current I itself is a scalar.\n" +
        "- **SI unit:** ampere per square metre, A/m².\n" +
        "- **Ohm's law in vector form:** \\(\\vec{j} = \\sigma\\vec{E}\\), where \\(\\sigma = \\dfrac{1}{\\rho}\\) is the conductivity (SI unit S/m).",
      formula: {
        label: "Current density",
        latex: "j = \\frac{I}{A}, \\qquad \\vec{j} = \\sigma\\vec{E}, \\qquad \\sigma = \\frac{1}{\\rho}",
      },
      authoredExample: {
        prompt: "A metal strip of cross-section 0.4 mm² carries a current of 1.2 A. Its conductivity is \\(6 \\times 10^{7}\\) S/m. Find the current density and the electric field inside the strip.",
        steps: [
          "Given: I = 1.2 A, A = 0.4 mm² = \\(0.4 \\times 10^{-6}\\) m², \\(\\sigma = 6 \\times 10^{7}\\) S/m.",
          "Formula: \\(j = \\dfrac{I}{A}\\) and \\(j = \\sigma E\\).",
          "\\(j = \\dfrac{1.2}{0.4 \\times 10^{-6}} = 3 \\times 10^{6}\\) A/m².",
          "\\(E = \\dfrac{j}{\\sigma} = \\dfrac{3 \\times 10^{6}}{6 \\times 10^{7}} = 0.05\\) V/m.",
        ],
        answer: "\\(3 \\times 10^{6}\\) A/m²; 0.05 V/m",
      },
      selfCheckExample: {
        prompt: "The current density in a wire of cross-section 0.8 mm² is \\(2.5 \\times 10^{6}\\) A/m². Find the current in the wire.",
        steps: ["\\(I = jA = 2.5 \\times 10^{6} \\times 0.8 \\times 10^{-6} = 2\\) A."],
        answer: "2 A",
      },
      practiceSet: [
        { prompt: "In a metal wire, does the current density point along the motion of the electrons or opposite to it?", answer: "Opposite to it, along the electric field" },
        { prompt: "The same current is sent through a wire of half the cross-section. What happens to the current density?", answer: "It doubles" },
        { prompt: "Write Ohm's law in terms of current density and electric field.", answer: "\\(\\vec{j} = \\sigma\\vec{E}\\)" },
      ],
      pyqExampleId: "f54887e3-e341-4dfb-a56f-0a01feadf3f2",
      traps: [
        {
          title: "Unit A m² picked",
          body: "Current density is current DIVIDED by area, so the unit is A/m². The options A m², A/m³ and A/m are there for a student who has not thought about the division.",
        },
        {
          title: "Current density called a scalar",
          body: "Current I is a scalar, but current density has a direction (along \\(\\vec{E}\\)), so it is a vector. Mixing the two up picks the wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapce-drift-velocity",
      name: "Drift velocity and I = neAv_d",
      intuition:
        "The free electrons already rush about in random directions, so on their own they get nowhere. A field gives each one a small push between collisions, and the whole crowd creeps slowly along the wire against the field. That slow average velocity carries the current.",
      definition:
        "- **Drift velocity** \\(v_d\\): the average velocity of the free electrons in a conductor under an applied field, opposite to the field. \\(v_d = \\dfrac{eE\\tau}{m}\\), where τ is the relaxation time, the average time between collisions.\n" +
        "- **Mobility:** \\(\\mu = \\dfrac{|v_d|}{E} = \\dfrac{e\\tau}{m}\\), SI unit m²/V s.\n" +
        "**Relation I = neAv_d** (board written answer):\n" +
        "- Take a conductor of cross-section A with n free electrons per unit volume, each of charge e, drifting with speed \\(v_d\\).\n" +
        "- In time \\(\\Delta t\\) every electron within a length \\(v_d\\Delta t\\) of the section crosses it.\n" +
        "- Their number is \\(nAv_d\\Delta t\\), so the charge crossing is \\(\\Delta Q = neAv_d\\Delta t\\).\n" +
        "- \\(I = \\dfrac{\\Delta Q}{\\Delta t} = neAv_d\\), and so \\(j = \\dfrac{I}{A} = nev_d\\).\n" +
        "- For a numerical: \\(v_d = \\dfrac{I}{neA}\\). The length of the wire does not enter.",
      formula: {
        label: "Drift velocity",
        latex: "v_d = \\frac{eE\\tau}{m}, \\qquad I = neAv_d, \\qquad v_d = \\frac{I}{neA}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of free electrons per unit volume" },
          { symbol: "\\(A\\)", meaning: "area of cross-section of the conductor" },
          { symbol: "\\(\\tau\\)", meaning: "relaxation time, the average time between collisions" },
        ],
      },
      authoredExample: {
        prompt: "A metal wire of cross-section 2.0 mm² carries a current of 4 A. The metal has \\(1.0 \\times 10^{29}\\) free electrons per m³. Find the drift velocity of the electrons and the current density. Take \\(e = 1.6 \\times 10^{-19}\\) C.",
        steps: [
          "Given: I = 4 A, A = 2.0 mm² = \\(2.0 \\times 10^{-6}\\) m², n = \\(1.0 \\times 10^{29}\\) m⁻³.",
          "Formula: \\(v_d = \\dfrac{I}{neA}\\).",
          "\\(neA = 1.0 \\times 10^{29} \\times 1.6 \\times 10^{-19} \\times 2.0 \\times 10^{-6} = 3.2 \\times 10^{4}\\) C/m.",
          "\\(v_d = \\dfrac{4}{3.2 \\times 10^{4}} = 1.25 \\times 10^{-4}\\) m/s.",
          "\\(j = \\dfrac{I}{A} = \\dfrac{4}{2.0 \\times 10^{-6}} = 2 \\times 10^{6}\\) A/m².",
        ],
        answer: "\\(v_d = 1.25 \\times 10^{-4}\\) m/s; \\(j = 2 \\times 10^{6}\\) A/m²",
      },
      selfCheckExample: {
        prompt: "Electrons drift along a wire 0.5 m long at \\(2.5 \\times 10^{-4}\\) m/s. How long does an electron take to drift from one end to the other?",
        steps: ["\\(t = \\dfrac{l}{v_d} = \\dfrac{0.5}{2.5 \\times 10^{-4}} = 2000\\) s, more than half an hour."],
        answer: "2000 s",
      },
      practiceSet: [
        { prompt: "The current in a wire is doubled. What happens to the drift velocity of its electrons?", answer: "It doubles, since \\(v_d = I/(neA)\\)" },
        { prompt: "Are the random speeds of the free electrons larger or smaller than their drift speed?", answer: "Much larger" },
        { prompt: "Write mobility in terms of the relaxation time.", answer: "\\(\\mu = \\dfrac{e\\tau}{m}\\)" },
      ],
      pyqExampleId: "2aec2bf4-34eb-43cd-8911-d559003b6568",
      traps: [
        {
          title: "mm² turned into 10⁻³ m²",
          body: "1 mm = \\(10^{-3}\\) m, so 1 mm² = \\(10^{-6}\\) m². Using \\(10^{-3}\\) makes the drift velocity a thousand times too small.",
        },
        {
          title: "Length put into the formula",
          body: "\\(v_d = I/(neA)\\) and \\(j = I/A\\) have no length in them. A numerical may give the length only to test whether you know this.",
        },
        {
          title: "Derivation without the counting step",
          body: "The marks sit in the line that all electrons within \\(v_d\\Delta t\\) of the section cross it in time \\(\\Delta t\\). Writing \\(I = neAv_d\\) straight away loses them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapce-resistivity",
      name: "Resistance and resistivity",
      intuition:
        "Resistance belongs to one piece of wire; resistivity belongs to the metal it is made of. Cut a copper wire in half and each half has half the resistance, yet the copper is the same copper, so its resistivity has not changed.",
      definition:
        "- \\(R = \\dfrac{\\rho l}{A}\\): resistance grows with the length l and falls as the area A grows.\n" +
        "- **Resistivity ρ** (specific resistance): \\(\\rho = \\dfrac{RA}{l}\\). SI unit Ω m.\n" +
        "- From the electron picture, \\(\\rho = \\dfrac{m}{ne^2\\tau}\\): it depends on n and τ, which are fixed by the **material** and its **temperature**.\n" +
        "- So ρ does not depend on the length, area, volume or shape of the wire.\n" +
        "- Metals have resistivities of about \\(10^{-8}\\) to \\(10^{-6}\\) Ω m; insulators are far higher.",
      formula: {
        label: "Resistance and resistivity",
        latex: "R = \\frac{\\rho l}{A}, \\qquad \\rho = \\frac{m}{ne^2\\tau}",
      },
      authoredExample: {
        prompt: "A copper wire is 20 m long with a cross-section of 0.85 mm². The resistivity of copper is \\(1.7 \\times 10^{-8}\\) Ω m. Find the resistance of the wire.",
        steps: [
          "Given: l = 20 m, A = 0.85 mm² = \\(0.85 \\times 10^{-6}\\) m², \\(\\rho = 1.7 \\times 10^{-8}\\) Ω m.",
          "Formula: \\(R = \\dfrac{\\rho l}{A}\\).",
          "\\(R = \\dfrac{1.7 \\times 10^{-8} \\times 20}{0.85 \\times 10^{-6}} = 0.4\\ \\Omega\\).",
        ],
        answer: "0.4 Ω",
      },
      selfCheckExample: {
        prompt: "A wire 4 m long with a cross-section of \\(2 \\times 10^{-7}\\) m² has a resistance of 30 Ω. Find the resistivity of its material.",
        steps: ["\\(\\rho = \\dfrac{RA}{l} = \\dfrac{30 \\times 2 \\times 10^{-7}}{4} = 1.5 \\times 10^{-6}\\) Ω m."],
        answer: "\\(1.5 \\times 10^{-6}\\) Ω m",
      },
      practiceSet: [
        { prompt: "A wire is cut into two equal halves. What is the resistivity of each half compared with the whole wire?", answer: "The same; only the resistance halves" },
        { prompt: "Write the SI unit of resistivity.", answer: "Ω m (ohm metre)" },
        { prompt: "Two wires of the same metal at the same temperature have different thicknesses. Compare their resistivities.", answer: "Equal, since resistivity depends only on the material and temperature" },
      ],
      pyqExampleId: "0b4f87c4-d0f6-4d0c-906c-02be3e66c166",
      traps: [
        {
          title: "Size picked for resistivity",
          body: "Length, area and volume change a wire's RESISTANCE, not its resistivity. The MCQ puts all three beside 'material' for a student who mixes R and ρ.",
        },
        {
          title: "Unit written as Ω/m",
          body: "From \\(\\rho = RA/l\\), the unit is Ω × m² / m = Ω m. Ω/m is wrong.",
        },
      ],
    },
  ],
};
