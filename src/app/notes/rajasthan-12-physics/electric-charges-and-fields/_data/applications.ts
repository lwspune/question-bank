import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Gauss's Law",
  title: "Applications of Gauss's Law",
  oneLineDefinition:
    "With a Gaussian surface that matches the symmetry, Gauss's law gives E = λ/(2πε₀r) for an infinitely long line charge, E = σ/(2ε₀) for an infinite plane sheet at any distance, and for a thin spherical shell E = q/(4πε₀r²) outside and zero inside.",
  whyItMatters:
    "5 questions, from 2020, 2023, 2025 and 2026, the busiest page of the chapter. The line charge came three times: an electron circling a line charge (2020), the charge density from a given field (2025) and the unit of linear charge density (2026 MCQ). The 2026 paper's long answer offered the plane sheet proof as its OR, and 2023 asked, as a blank, the field inside a charged shell.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpef-long-wire",
      name: "Field of an infinitely long line charge",
      intuition:
        "Seen from the side, a very long charged wire looks the same from every angle round it and from every point along it. So its field must point straight out from the wire and have one size at a given distance. A cylinder wrapped round the wire catches all that field on its curved side, and Gauss's law does the rest.",
      definition:
        "- **Charge densities:** linear \\(\\lambda = \\dfrac{\\Delta Q}{\\Delta l}\\) in C/m; surface \\(\\sigma = \\dfrac{\\Delta Q}{\\Delta S}\\) in C/m²; volume \\(\\rho = \\dfrac{\\Delta Q}{\\Delta V}\\) in C/m³.\n" +
        "**Derivation** (cylindrical Gaussian surface of radius r and length l, coaxial with the wire):\n" +
        "- By symmetry E is radial and has the same size at every point at distance r.\n" +
        "- Flat ends: E lies along them, so the flux through them is zero.\n" +
        "- Curved surface: E is along the normal everywhere, so flux \\(= E \\times 2\\pi r l\\).\n" +
        "- Charge enclosed \\(= \\lambda l\\). Gauss's law: \\(E \\times 2\\pi r l = \\dfrac{\\lambda l}{\\varepsilon_0}\\).\n" +
        "- So \\(E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} = \\dfrac{2k\\lambda}{r}\\), outward for positive λ, inward for negative λ.\n" +
        "- The field falls as \\(\\dfrac{1}{r}\\). The wire must be infinitely long (in practice, the point must be near the middle of a long wire).\n" +
        "- **A charge circling the wire:** for a charge e of mass m in a circle of radius r, \\(\\dfrac{mv^2}{r} = eE = \\dfrac{2k\\lambda e}{r}\\), so \\(v = \\sqrt{\\dfrac{2k\\lambda e}{m}}\\), the same for every radius.",
      formula: {
        label: "Infinitely long line charge",
        latex: "E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r}",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "linear charge density, charge per unit length, in C/m" },
          { symbol: "\\(r\\)", meaning: "perpendicular distance from the wire, in metre" },
          { symbol: "\\(k\\)", meaning: "9 × 10⁹ N m² C⁻²" },
        ],
      },
      authoredExample: {
        prompt: "A long straight wire carries a uniform charge of \\(3 \\times 10^{-8}\\) C/m. Find the electric field 6 cm from the wire.",
        steps: [
          "Given: \\(\\lambda = 3 \\times 10^{-8}\\) C/m, \\(r = 0.06\\) m, \\(k = 9 \\times 10^9\\) N m² C⁻².",
          "Formula: \\(E = \\dfrac{2k\\lambda}{r}\\).",
          "Substitution: \\(E = \\dfrac{2 \\times 9 \\times 10^9 \\times 3 \\times 10^{-8}}{0.06} = \\dfrac{540}{0.06}\\).",
          "\\(E = 9000\\) N/C, radially outward from the wire.",
        ],
        answer: "9 × 10³ N/C, radially outward",
      },
      selfCheckExample: {
        prompt: "The field 5 cm from a long charged wire is \\(1.2 \\times 10^4\\) N/C. Find the field 15 cm from the same wire.",
        steps: ["\\(E \\propto \\dfrac{1}{r}\\). Three times the distance gives one third of the field: \\(\\dfrac{1.2 \\times 10^4}{3} = 4000\\) N/C."],
        answer: "4000 N/C",
      },
      practiceSet: [
        { prompt: "Write the SI unit of surface charge density.", answer: "C/m² (coulomb per square metre)" },
        { prompt: "Why is there no flux through the flat ends of the Gaussian cylinder round a line charge?", answer: "The field is radial, so it runs along the flat ends and makes 90° with their normals" },
        { prompt: "How does the field of an infinitely long line charge change with the distance r from it?", answer: "It falls as \\(\\dfrac{1}{r}\\)" },
      ],
      pyqExampleId: "caaa1a61-8360-4910-83c1-7a25a358fdd5",
      traps: [
        {
          title: "Using the point-charge formula",
          body: "A line charge gives \\(\\dfrac{2k\\lambda}{r}\\), falling as \\(\\dfrac{1}{r}\\), not \\(\\dfrac{kq}{r^2}\\). Mixing them up changes both the power of r and the factor 2.",
        },
        {
          title: "Diameter taken as the radius",
          body: "When a question gives the diameter of a circular path round the wire, halve it before using it as r. (For a charge circling a line charge the speed does not depend on r at all, so check whether r is even needed.)",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpef-flat-sheet",
      name: "Field of a uniformly charged infinite plane sheet",
      intuition:
        "An endless flat sheet looks the same from every point above it, however high you are, because there is always endless charge spread out below you. So its field is straight out from the sheet on both sides and has the same size at every distance.",
      definition:
        "**Derivation** (draw the sheet with a cylinder piercing it, field arrows outward on both sides):\n" +
        "- Let the sheet have uniform surface charge density σ. By symmetry E is normal to the sheet, away from it on both sides.\n" +
        "- Gaussian surface: a cylinder (or a rectangular box) of cross-section A, its two flat faces parallel to the sheet and on opposite sides of it.\n" +
        "- Curved side: E runs along it, so its flux is zero.\n" +
        "- Each flat face: E is along the outward normal, flux EA. Total flux \\(= 2EA\\).\n" +
        "- Charge enclosed \\(= \\sigma A\\). Gauss's law: \\(2EA = \\dfrac{\\sigma A}{\\varepsilon_0}\\).\n" +
        "- So \\(E = \\dfrac{\\sigma}{2\\varepsilon_0}\\), and as a vector \\(\\vec{E} = \\dfrac{\\sigma}{2\\varepsilon_0}\\hat{n}\\), \\(\\hat{n}\\) pointing away from the sheet.\n" +
        "- No distance appears in the result: E is the same at every distance from the sheet.\n" +
        "- For a negative σ the field points towards the sheet. For a large but finite sheet the result holds near its middle, away from the edges.",
      formula: {
        label: "Infinite plane sheet",
        latex: "E = \\frac{\\sigma}{2\\varepsilon_0}",
        symbols: [
          { symbol: "\\(\\sigma\\)", meaning: "surface charge density, charge per unit area, in C/m²" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "8.854 × 10⁻¹² C² N⁻¹ m⁻²" },
        ],
      },
      authoredExample: {
        prompt: "A large flat sheet carries a uniform surface charge density of \\(8.854 \\times 10^{-8}\\) C/m². Find the electric field near it.",
        steps: [
          "Given: \\(\\sigma = 8.854 \\times 10^{-8}\\) C/m², \\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻².",
          "Formula: \\(E = \\dfrac{\\sigma}{2\\varepsilon_0}\\).",
          "Substitution: \\(E = \\dfrac{8.854 \\times 10^{-8}}{2 \\times 8.854 \\times 10^{-12}} = \\dfrac{10^4}{2}\\).",
          "\\(E = 5000\\) N/C, normal to the sheet and away from it.",
        ],
        answer: "5 × 10³ N/C",
      },
      selfCheckExample: {
        prompt: "An infinite plane sheet gives a field of \\(3 \\times 10^4\\) N/C. Find its surface charge density. (\\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: ["\\(\\sigma = 2\\varepsilon_0 E = 2 \\times 8.854 \\times 10^{-12} \\times 3 \\times 10^4 = 5.31 \\times 10^{-7}\\) C/m²."],
        answer: "5.31 × 10⁻⁷ C/m²",
      },
      practiceSet: [
        { prompt: "Which way does the field of a negatively charged infinite sheet point?", answer: "Normal to the sheet, towards it, on both sides" },
        { prompt: "Which faces of the Gaussian cylinder through a charged plane sheet carry flux?", answer: "Only the two flat faces parallel to the sheet" },
        { prompt: "Is \\(E = \\dfrac{\\sigma}{2\\varepsilon_0}\\) exact for a finite sheet?", answer: "No. It holds approximately near the middle of a large sheet, away from its edges" },
      ],
      pyqExampleId: "1722018b-9efb-4621-a887-53629656f475",
      traps: [
        {
          title: "Counting only one flat face",
          body: "Field lines leave the sheet on BOTH sides, so both flat faces carry flux EA. Writing EA alone gives \\(\\dfrac{\\sigma}{\\varepsilon_0}\\), twice the right field.",
        },
        {
          title: "Proof without the last sentence",
          body: "A \"prove that\" answer ends by saying it: no distance appears in \\(\\dfrac{\\sigma}{2\\varepsilon_0}\\), so the field is the same at every distance. The labelled diagram carries marks too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpef-hollow-shell",
      name: "Field of a uniformly charged thin spherical shell",
      intuition:
        "From outside, a charged shell looks like all its charge sits at its centre. Step inside and there is no charge in front of you at all: a Gaussian sphere drawn inside the shell holds nothing, so the field there is zero.",
      definition:
        "- Let a thin shell of radius R carry uniform surface charge density σ, so its total charge is \\(q = 4\\pi R^2\\sigma\\). By symmetry E is radial and depends only on r.\n" +
        "- **Outside** (\\(r > R\\)): Gaussian sphere of radius r: \\(E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\), so \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\), as if all the charge were at the centre.\n" +
        "- **Inside** (\\(r < R\\)): the Gaussian sphere encloses no charge, so \\(E \\times 4\\pi r^2 = 0\\) and \\(E = 0\\) at every point inside.\n" +
        "- **Just outside the surface** (\\(r = R\\)): \\(E = \\dfrac{q}{4\\pi\\varepsilon_0 R^2} = \\dfrac{\\sigma}{\\varepsilon_0}\\).",
      formula: {
        label: "Thin spherical shell",
        latex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\ \\ (r > R), \\qquad E = 0\\ \\ (r < R)",
        symbols: [
          { symbol: "\\(q\\)", meaning: "total charge on the shell, in coulomb" },
          { symbol: "\\(R\\)", meaning: "radius of the shell" },
          { symbol: "\\(r\\)", meaning: "distance of the point from the centre" },
        ],
      },
      authoredExample: {
        prompt: "A thin spherical shell of radius 20 cm carries a charge of 8 nC spread evenly over it. Find the electric field 40 cm from its centre, and just outside its surface.",
        steps: [
          "Given: \\(q = 8 \\times 10^{-9}\\) C, \\(R = 0.2\\) m.",
          "At r = 0.4 m: \\(E = \\dfrac{9 \\times 10^9 \\times 8 \\times 10^{-9}}{(0.4)^2} = \\dfrac{72}{0.16} = 450\\) N/C.",
          "Just outside, r = 0.2 m: \\(E = \\dfrac{72}{(0.2)^2} = \\dfrac{72}{0.04} = 1800\\) N/C.",
          "Both fields point radially outward.",
        ],
        answer: "450 N/C at 40 cm; 1800 N/C just outside",
      },
      selfCheckExample: {
        prompt: "A charged thin shell of radius 10 cm gives a field of 900 N/C at a point 30 cm from its centre. Find the charge on the shell.",
        steps: ["\\(q = \\dfrac{Er^2}{k} = \\dfrac{900 \\times (0.3)^2}{9 \\times 10^9} = \\dfrac{81}{9 \\times 10^9} = 9 \\times 10^{-9}\\) C."],
        answer: "9 nC",
      },
      practiceSet: [
        { prompt: "For a point outside a charged thin shell, where does the shell's charge seem to be?", answer: "At the centre of the shell" },
        { prompt: "Write the total charge of a thin shell of radius R and surface charge density σ.", answer: "\\(q = 4\\pi R^2\\sigma\\)" },
        { prompt: "Outside a charged shell, the field at distance r is E. What is it at distance 2r?", answer: "\\(\\dfrac{E}{4}\\)" },
      ],
      pyqExampleId: "a87f1d24-983f-40e3-93f3-893cfd105cc2",
      traps: [
        {
          title: "Measuring r from the surface",
          body: "In \\(\\dfrac{kq}{r^2}\\) for a shell, r is measured from the CENTRE. A point 20 cm outside a shell of radius 10 cm is at r = 30 cm.",
        },
      ],
    },
  ],
};
