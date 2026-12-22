import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EP_CONDUCTORS_NOTE: SubtopicNote = {
  subtopicName: "Electrostatics of Conductors and Dielectrics",
  title: "Dielectrics, Dielectric Strength and Dielectric Constant",
  oneLineDefinition:
    "A dielectric is a non-conducting substance with almost no free charges; a field only polarises it, its dielectric strength is the largest field it can bear without breaking down, and its dielectric constant is K = ε/ε₀.",
  whyItMatters:
    "3 questions, one from 2020 and two from 2026, all about dielectrics. The 2020 paper asked for the definition of dielectric constant. The 2026 paper had an MCQ on what kind of material a dielectric is (a non-conductor) and a fill in the blank on the largest field a dielectric can bear (its dielectric strength).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpep-insulating-medium",
      name: "Dielectrics, polarisation and dielectric strength",
      intuition:
        "In a metal, free electrons rush about until any field inside is wiped out. A dielectric has no such free charges. Its molecules can only stretch or turn a little in a field, becoming tiny dipoles. Their combined charge on the faces weakens the field inside but never cancels it. Push the field too high and the material gives way and starts to conduct.",
      definition:
        "- **Dielectric:** a non-conducting substance with no, or very few, free charge carriers. Glass, mica, paper and air are examples.\n" +
        "- **Conductor compared:** in a conductor the induced charges cancel an outside field completely, so the field inside is zero. In a dielectric the field from the induced charges only reduces the outside field.\n" +
        "- **Polar and non-polar molecules:** in a non-polar molecule (O₂, H₂) the centres of positive and negative charge coincide; a polar molecule (HCl, H₂O) has a permanent dipole moment. A field gives both kinds a net dipole moment.\n" +
        "- **Polarisation P:** the dipole moment per unit volume of the dielectric, unit C m⁻².\n" +
        "- **Dielectric strength:** the maximum electric field that a dielectric can withstand without break-down of its insulating property. For air it is about 3 × 10⁶ V m⁻¹. Above it, the medium is ionised and a capacitor's charge leaks away.",
      table: {
        columns: ["Term", "Meaning", "Example or value"],
        rows: [
          { cells: ["Dielectric", "A non-conducting substance, with almost no free charges", "Glass, mica, paper, air"], noteAmber: "Board 2026 asked which class dielectric materials belong to: non-conductors (not semiconductors).", pyqExampleId: "678e6f72-19f6-4d9b-99c2-f85b47f2a209" },
          { cells: ["Non-polar molecule", "Centres of positive and negative charge coincide", "O₂, H₂"] },
          { cells: ["Polar molecule", "Has a permanent dipole moment", "HCl, H₂O"] },
          { cells: ["Polarisation", "Dipole moment per unit volume", "Unit C m⁻²"] },
          { cells: ["Dielectric strength", "Largest field the medium bears without break-down", "Air: about 3 × 10⁶ V m⁻¹"], noteAmber: "Board 2026 asked this name in a fill in the blank." },
        ],
      },
      practiceSet: [
        { prompt: "Which of the two, copper or mica, is a dielectric?", answer: "Mica" },
        { prompt: "Name one polar molecule and one non-polar molecule.", answer: "Polar: H₂O (or HCl). Non-polar: O₂ (or H₂)" },
        { prompt: "What happens when the field in the air between two charged plates goes above about \\(3 \\times 10^6\\) V/m?", answer: "The air breaks down (is ionised) and the charge on the plates leaks away" },
      ],
      pyqExampleId: "772d47ec-b6d6-407b-92d9-22ddebba8054",
      traps: [
        {
          title: "Dielectric strength written as dielectric constant",
          body: "The blank about the largest field before break-down wants DIELECTRIC STRENGTH, in V m⁻¹. Dielectric constant K is a pure number that tells how much capacitance rises.",
        },
        {
          title: "Semiconductor chosen for a dielectric",
          body: "A dielectric is an insulator: it has no free charges to carry a current. Semiconductors and superconductors conduct, so neither is a dielectric.",
        },
        {
          title: "Zero field inside a dielectric",
          body: "Only a conductor has zero field inside. In a dielectric the field is reduced, not removed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpep-permittivity-ratio",
      name: "Dielectric constant (relative permittivity)",
      intuition:
        "Slide a slab of dielectric between the plates of a capacitor and it holds more charge for the same voltage, because the slab weakens the field. The number of times the capacitance goes up is a fixed property of the material. The same weakening makes two charges in that medium push each other less.",
      definition:
        "- **Definition:** the dielectric constant K of a medium is the ratio of its permittivity ε to the permittivity of free space ε₀: \\(K = \\dfrac{\\varepsilon}{\\varepsilon_0}\\).\n" +
        "- **Through capacitance:** \\(K = \\dfrac{C}{C_0}\\), the factor by which the capacitance of a capacitor grows when the dielectric fully fills the space between its plates. This holds for any shape of capacitor.\n" +
        "- **Through force:** two charges at a fixed distance repel or attract with a force smaller in the medium by the same factor, \\(K = \\dfrac{F_0}{F_m}\\).\n" +
        "- \\(\\varepsilon = \\varepsilon_0 K\\) is the permittivity of the medium. For vacuum K = 1; for a dielectric K > 1.\n" +
        "- K is a ratio, so it has no unit and no dimensions.",
      formula: {
        label: "Dielectric constant",
        latex: "K = \\frac{\\varepsilon}{\\varepsilon_0} = \\frac{C}{C_0} = \\frac{F_0}{F_m}",
        symbols: [
          { symbol: "\\(C_0\\)", meaning: "capacitance with vacuum between the plates" },
          { symbol: "\\(C\\)", meaning: "capacitance with the dielectric filling the gap" },
          { symbol: "\\(F_0, F_m\\)", meaning: "force between two charges in vacuum and in the medium, same separation" },
        ],
      },
      authoredExample: {
        prompt: "A capacitor of 15 pF in vacuum becomes 105 pF when a liquid fills the gap between its plates. Find the dielectric constant and the permittivity of the liquid.",
        steps: [
          "Given: \\(C_0 = 15\\) pF, \\(C = 105\\) pF, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻².",
          "Formula: \\(K = \\dfrac{C}{C_0}\\) and \\(\\varepsilon = \\varepsilon_0 K\\).",
          "Substitution: \\(K = \\dfrac{105}{15} = 7\\); \\(\\varepsilon = 7 \\times 8.85 \\times 10^{-12} = 6.195 \\times 10^{-11}\\) C² N⁻¹ m⁻².",
        ],
        answer: "K = 7; ε = 6.195 × 10⁻¹¹ C² N⁻¹ m⁻²",
      },
      selfCheckExample: {
        prompt: "Two charges repel with a force of 0.36 N in vacuum. They are put, at the same separation, in an oil of dielectric constant 4. Find the new force.",
        steps: ["\\(F_m = \\dfrac{F_0}{K} = \\dfrac{0.36}{4} = 0.09\\) N."],
        answer: "0.09 N",
      },
      practiceSet: [
        { prompt: "What is the dielectric constant of vacuum?", answer: "1" },
        { prompt: "Find the permittivity of a medium of dielectric constant 2.5.", answer: "\\(2.5 \\times 8.85 \\times 10^{-12} = 2.2125 \\times 10^{-11}\\) C² N⁻¹ m⁻²" },
        { prompt: "What is the unit of dielectric constant?", answer: "It has no unit; it is a ratio of two permittivities" },
      ],
      pyqExampleId: "12d97869-01b5-4ea9-bbf2-5572f7d7dbf8",
      traps: [
        {
          title: "A unit given to K",
          body: "K is a ratio of two permittivities (or two capacitances, or two forces), so it has no unit. ε and ε₀ carry C² N⁻¹ m⁻²; K does not.",
        },
        {
          title: "Force ratio without its condition",
          body: "\\(K = \\dfrac{F_0}{F_m}\\) compares the SAME two charges at the SAME separation. Leave out that condition and the definition is incomplete.",
        },
      ],
    },
  ],
};
