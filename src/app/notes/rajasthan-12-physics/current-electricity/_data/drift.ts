import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_CE_DRIFT_NOTE: SubtopicNote = {
  subtopicName: "Drift of Electrons and Resistivity",
  title: "Drift of Electrons and Resistivity",
  oneLineDefinition:
    "In a field the free electrons of a metal gain a small average velocity, the drift velocity, opposite to the field; the current per unit normal area is the current density j, and the drift velocity per unit field is the mobility μ.",
  whyItMatters:
    "2 questions, both one-line Section A parts. 2025 set a blank whose answer is the word mobility (drift velocity per unit electric field), and 2026 asked for the definition of current density. Both reward an exact definition with its symbol and SI unit.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpce-current-density",
      name: "Current density",
      intuition:
        "The same current squeezed through a thinner wire crowds more charge through each square metre. Current density measures that crowding: how much current passes through one square metre of area held across the flow.",
      definition:
        "- **Current density** at a point is the current flowing per unit area of cross-section held normal to the current: \\(j = \\dfrac{I}{A}\\).\n" +
        "- It is a **vector**, pointing along the flow of positive charge (the direction of E in a conductor).\n" +
        "- SI unit **ampere per square metre**, A m⁻².\n" +
        "- With n free electrons per unit volume drifting at speed \\(v_d\\): \\(I = neAv_d\\), so \\(j = nev_d\\).\n" +
        "- **Ohm's law in vector form:** \\(\\mathbf{j} = \\sigma \\mathbf{E}\\), where \\(\\sigma = 1/\\rho\\) is the conductivity.",
      formula: {
        label: "Current density",
        latex: "j = \\frac{I}{A} = nev_d, \\qquad \\mathbf{j} = \\sigma \\mathbf{E}",
      },
      authoredExample: {
        prompt: "A current of 6 A flows through a wire of cross-section 3 mm². Find the current density in the wire.",
        steps: [
          "Given: I = 6 A, \\(A = 3\\ \\text{mm}^2 = 3 \\times 10^{-6}\\ \\text{m}^2\\).",
          "Formula: \\(j = \\dfrac{I}{A}\\).",
          "\\(j = \\dfrac{6}{3 \\times 10^{-6}} = 2 \\times 10^{6}\\ \\text{A m}^{-2}\\).",
        ],
        answer: "\\(2 \\times 10^{6}\\ \\text{A m}^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "The current density in a strip of metal is \\(4 \\times 10^{5}\\ \\text{A m}^{-2}\\) and its cross-section is \\(2.5 \\times 10^{-6}\\ \\text{m}^2\\). Find the current.",
        steps: ["\\(I = jA = 4 \\times 10^{5} \\times 2.5 \\times 10^{-6} = 1\\) A."],
        answer: "1 A",
      },
      practiceSet: [
        { prompt: "Write the SI unit of current density.", answer: "Ampere per square metre (A m⁻²)" },
        { prompt: "Is current density a scalar or a vector?", answer: "A vector, along the flow of positive charge" },
        { prompt: "Write Ohm's law in terms of current density and electric field.", answer: "\\(\\mathbf{j} = \\sigma \\mathbf{E}\\)" },
      ],
      pyqExampleId: "9ce7feb5-3ad1-482a-a602-48d923fb6bfd",
      traps: [
        {
          title: "Any area put in the formula",
          body: "The area must be held at right angles to the current. Say 'normal to the flow' in the definition, or the mark for the definition is lost.",
        },
        {
          title: "Unit written as A m",
          body: "Current density is current per AREA, so its unit is A m⁻², not A m or A m⁻¹.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpce-electron-mobility",
      name: "Drift velocity and mobility",
      intuition:
        "Free electrons rush about at random, so on average they go nowhere. A field gives each a tiny push between collisions, and the crowd as a whole creeps slowly against the field. A carrier that drifts faster in the same field is more mobile.",
      definition:
        "- **Drift velocity:** the average velocity the free electrons gain in a field E. Between collisions, a time τ apart on average, each gains \\(-\\dfrac{eE}{m}\\tau\\), so \\(\\mathbf{v}_d = -\\dfrac{e\\mathbf{E}}{m}\\tau\\), opposite to E.\n" +
        "- **Mobility:** the magnitude of the drift velocity per unit electric field, \\(\\mu = \\dfrac{|v_d|}{E}\\).\n" +
        "- For electrons \\(\\mu = \\dfrac{e\\tau}{m}\\). Mobility is always **positive**.\n" +
        "- SI unit m² V⁻¹ s⁻¹ (m²/V s).\n" +
        "- The resistivity follows from the same picture: \\(\\rho = \\dfrac{m}{ne^2\\tau}\\).",
      formula: {
        label: "Drift velocity and mobility",
        latex: "v_d = \\frac{eE\\tau}{m}, \\qquad \\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}",
      },
      authoredExample: {
        prompt: "In a metal wire the electrons drift at \\(2 \\times 10^{-4}\\) m/s when the electric field is 0.05 V/m. Find their mobility.",
        steps: [
          "Given: \\(v_d = 2 \\times 10^{-4}\\) m/s, E = 0.05 V/m.",
          "Formula: \\(\\mu = \\dfrac{|v_d|}{E}\\).",
          "\\(\\mu = \\dfrac{2 \\times 10^{-4}}{0.05} = 4 \\times 10^{-3}\\ \\text{m}^2\\,\\text{V}^{-1}\\text{s}^{-1}\\).",
        ],
        answer: "\\(4 \\times 10^{-3}\\ \\text{m}^2\\,\\text{V}^{-1}\\text{s}^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "The average time between collisions of the free electrons in a metal is \\(2.5 \\times 10^{-14}\\) s. Taking \\(e = 1.6 \\times 10^{-19}\\) C and \\(m = 9.1 \\times 10^{-31}\\) kg, find the mobility of the electrons.",
        steps: [
          "\\(\\mu = \\dfrac{e\\tau}{m} = \\dfrac{1.6 \\times 10^{-19} \\times 2.5 \\times 10^{-14}}{9.1 \\times 10^{-31}}\\).",
          "\\(\\mu = \\dfrac{4.0 \\times 10^{-33}}{9.1 \\times 10^{-31}} \\approx 4.4 \\times 10^{-3}\\ \\text{m}^2\\,\\text{V}^{-1}\\text{s}^{-1}\\).",
        ],
        answer: "about \\(4.4 \\times 10^{-3}\\ \\text{m}^2\\,\\text{V}^{-1}\\text{s}^{-1}\\)",
      },
      practiceSet: [
        { prompt: "Write the SI unit of mobility.", answer: "m² V⁻¹ s⁻¹" },
        { prompt: "Can mobility be negative?", answer: "No. It is defined with the magnitude of the drift velocity, so it is always positive." },
        { prompt: "In which direction do free electrons drift in a metal: along the field or against it?", answer: "Against the field" },
      ],
      pyqExampleId: "0f52ef69-1803-4bb5-bc4a-cb8853de0e62",
      traps: [
        {
          title: "Mobility given the unit of speed",
          body: "Mobility is a speed DIVIDED by a field, so its unit is m² V⁻¹ s⁻¹. Writing m/s gives the unit of drift velocity.",
        },
        {
          title: "Drift taken as the electrons' real speed",
          body: "The drift velocity is only the small average over a huge crowd moving at random with much larger speeds. It is not how fast any one electron moves.",
        },
      ],
    },
  ],
};
