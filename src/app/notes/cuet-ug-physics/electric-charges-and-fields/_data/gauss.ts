import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EF_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Electric Flux and Gauss's Law",
  title: "Electric Flux and Gauss's Law",
  oneLineDefinition:
    "Electric flux, Gauss's law for any closed surface, and the fields of a line charge, a plane sheet and two oppositely charged sheets that follow from it.",
  whyItMatters:
    "This page has 5 questions, two of them in 2026. Two are about the law itself: the charge inside a cube from its flux (2025) and a set of statements on what Gauss's law covers (2026). Three use its results: a line charge's density from its field (2023), the force at three points near two charged sheets (2024) and a match of how each field falls with distance (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpef-flux",
      name: "Electric flux and Gauss's law",
      intuition:
        "Flux counts how much field passes through a surface. Gauss's law says that for any closed surface the total outward flux depends only on the charge inside it. Field lines from a charge outside enter the surface and leave again, so they add nothing. The shape and size of the surface do not matter.",
      definition:
        "- Flux through a flat area: \\(\\Phi = EA\\cos\\theta\\), in N m\\(^{2}\\) C\\(^{-1}\\).\n" +
        "- **Gauss's law**: \\(\\oint \\vec{E} \\cdot d\\vec{A} = \\dfrac{q_{\\text{enc}}}{\\varepsilon_0}\\). It holds for a closed surface of any shape and any charge distribution.\n" +
        "- A charge outside the surface gives zero net flux.\n" +
        "- A charge at the centre of a cube sends \\(\\dfrac{1}{6}\\) of its flux through each face.\n" +
        "- Gauss's law follows from the inverse square law, so it holds for any inverse-square field, gravity included.",
      formula: {
        label: "Gauss's law",
        latex: "\\Phi = \\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}, \\qquad \\frac{1}{\\varepsilon_0} = 4\\pi k",
      },
      authoredExample: {
        prompt: "A charge of 1 µC sits at the centre of a cube. Find the flux through the whole cube and through one face.",
        steps: [
          "\\(\\Phi = \\dfrac{q}{\\varepsilon_0} = 4\\pi k q = 4\\pi \\times 9 \\times 10^{9} \\times 10^{-6} \\approx 1.13 \\times 10^{5}\\ \\text{N m}^{2}\\ \\text{C}^{-1}\\).",
          "By symmetry each of the six faces takes a sixth: \\(\\dfrac{1.13 \\times 10^{5}}{6} \\approx 1.9 \\times 10^{4}\\ \\text{N m}^{2}\\ \\text{C}^{-1}\\).",
        ],
        answer: "About \\(1.13 \\times 10^{5}\\) for the cube and \\(1.9 \\times 10^{4}\\) N m² C⁻¹ per face",
      },
      selfCheckExample: {
        prompt: "A closed surface encloses no charge, but a large charge sits just outside it. What is the net flux through the surface?",
        steps: ["Every field line from the outside charge that enters the surface also leaves it, so the outward and inward flux cancel."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "A closed surface encloses +2q and −2q. What is the net flux through it?", answer: "Zero" },
        { prompt: "A sphere around a point charge is made twice as large. What happens to the flux through it?", answer: "It stays the same" },
        { prompt: "Does Gauss's law hold only for spherical surfaces?", answer: "No; it holds for any closed surface" },
        { prompt: "What is the SI unit of electric flux?", answer: "N m² C⁻¹ (equivalently V m)" },
      ],
      pyqExampleId: "5625514e-ad26-4eb4-9c1d-b683eb82bfc5",
      traps: [
        {
          title: "Only the enclosed charge sets the flux",
          body: "A charge outside the surface changes the field at every point of it, but not the net flux. Do not add outside charges into \\(q_{\\text{enc}}\\).",
        },
        {
          title: "Multiply by ε₀ to get the charge",
          body: "From \\(\\Phi = q/\\varepsilon_0\\), the enclosed charge is \\(q = \\varepsilon_0\\Phi\\), a tiny number for an ordinary flux. Dividing by ε₀ instead gives an absurdly large charge.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpef-gauss-applications",
      name: "Fields of a line charge, a plane sheet and two sheets",
      intuition:
        "Gauss's law turns symmetric problems into one line of working. Around a long line charge the field spreads over a cylinder, so it falls as 1/r. An infinite flat sheet has nowhere to spread, so its field does not change with distance at all. Two oppositely charged sheets add their fields between them and cancel outside, which is how a parallel plate capacitor works.",
      definition:
        "- Infinite line charge (density λ): \\(E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} = \\dfrac{2k\\lambda}{r}\\), so \\(E \\propto \\dfrac{1}{r}\\).\n" +
        "- Infinite plane sheet (density σ): \\(E = \\dfrac{\\sigma}{2\\varepsilon_0}\\), independent of r.\n" +
        "- Two sheets with \\(+\\sigma\\) and \\(-\\sigma\\): \\(E = \\dfrac{\\sigma}{\\varepsilon_0}\\) between them, zero outside.\n" +
        "- Thin spherical shell of charge q: \\(E = \\dfrac{kq}{r^{2}}\\) outside, as if all the charge were at the centre; zero inside.\n" +
        "- How fields fall: sheet, no change; line, \\(\\dfrac{1}{r}\\); point charge, \\(\\dfrac{1}{r^{2}}\\); dipole, \\(\\dfrac{1}{r^{3}}\\).",
      formula: {
        label: "Fields from Gauss's law",
        latex: "E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\qquad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\qquad E_{\\text{between two sheets}} = \\frac{\\sigma}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A long straight wire carries a uniform charge of 2 µC per metre. Find the electric field 3 m from it.",
        steps: [
          "\\(E = \\dfrac{2k\\lambda}{r} = \\dfrac{2 \\times 9 \\times 10^{9} \\times 2 \\times 10^{-6}}{3}\\).",
          "\\(E = \\dfrac{3.6 \\times 10^{4}}{3} = 1.2 \\times 10^{4}\\ \\text{N/C}\\).",
        ],
        answer: "\\(1.2 \\times 10^{4}\\) N/C",
      },
      selfCheckExample: {
        prompt:
          "One large charged sheet produces a field of \\(3 \\times 10^{4}\\) N/C. A second sheet with equal and opposite charge is placed parallel to it. What is the field between the sheets, and outside them?",
        steps: [
          "Between the sheets the two fields point the same way and add: \\(6 \\times 10^{4}\\) N/C.",
          "Outside they point opposite ways and cancel: zero.",
        ],
        answer: "\\(6 \\times 10^{4}\\) N/C between, zero outside",
      },
      practiceSet: [
        { prompt: "What is the electric field inside a uniformly charged thin spherical shell?", answer: "Zero" },
        { prompt: "How does the field of an infinite line charge change when the distance is doubled?", answer: "It halves" },
        { prompt: "Which charge distribution gives a field that does not depend on distance?", answer: "An infinite plane sheet" },
        { prompt: "Outside a charged spherical shell, the field is the same as that of what?", answer: "A point charge at its centre" },
      ],
      pyqExampleId: "9850e675-a49d-4d23-97b7-813699f9a4b5",
      traps: [
        {
          title: "A sheet's field does not fall with distance",
          body: "Near an infinite plane sheet the field is \\(\\sigma/2\\varepsilon_0\\) at every distance. Treating it like a point charge's \\(1/r^{2}\\) field is the usual slip in match-the-list items.",
        },
        {
          title: "Line charge: 2πε₀r, not 4πε₀r²",
          body: "The line charge field has \\(2\\pi\\varepsilon_0 r\\) below, so \\(E \\propto 1/r\\). Using the point charge formula gives the wrong power of r and the wrong number.",
        },
      ],
    },
  ],
};
