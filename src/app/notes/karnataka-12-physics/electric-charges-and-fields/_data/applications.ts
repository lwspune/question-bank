import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Gauss's Law",
  title: "Applications of Gauss's Law: Long Charged Wire and Spherical Shell",
  oneLineDefinition:
    "With a Gaussian surface that matches the symmetry, Gauss's law gives the field of an infinitely long charged wire, E = λ/(2πε₀r), and of a thin charged shell: q/(4πε₀r²) outside it and zero inside.",
  whyItMatters:
    "3 questions, all long answers of 5 marks. Both 2026 papers asked the field of an infinitely long charged wire by Gauss's law (Exam 2 with the statement of the law first), and the 2025 paper asked a numerical on a charged spherical shell, at a point outside it and a point inside.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapef-wire",
      name: "Field of an infinitely long charged wire",
      intuition:
        "A long straight wire looks the same from every side and all along its length. So its field must point straight out from the wire and have the same size at the same distance. A cylinder wrapped round the wire matches that shape, which makes the flux simple to write.",
      definition:
        "**Derivation using Gauss's law:**\n" +
        "- The wire carries a uniform linear charge density λ. By symmetry the field is radial (at right angles to the wire) and its size depends only on the distance r from the wire.\n" +
        "- Gaussian surface: a cylinder of radius r and length l with the wire along its axis.\n" +
        "- Flat ends: the field lies along them (their normal is at right angles to E), so their flux is zero.\n" +
        "- Curved surface: E is along the normal at every point and has the same size, so its flux is \\(E \\times 2\\pi r l\\).\n" +
        "- Charge enclosed: \\(\\lambda l\\).\n" +
        "- Gauss's law: \\(E \\times 2\\pi r l = \\dfrac{\\lambda l}{\\varepsilon_0}\\).\n" +
        "- \\(E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}\\); in vector form \\(\\vec{E} = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}\\hat{n}\\), with \\(\\hat{n}\\) the radial unit vector, outward for positive λ.\n" +
        "**Using the result:**\n" +
        "- The field falls as 1/r, not as 1/r².\n" +
        "- For numericals, \\(\\dfrac{1}{2\\pi\\varepsilon_0} = 2 \\times 9 \\times 10^9 = 1.8 \\times 10^{10}\\) N m² C⁻².",
      formula: {
        label: "Field of a long straight charged wire",
        latex: "E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "charge per unit length of the wire, in C/m" },
          { symbol: "\\(r\\)", meaning: "distance of the point from the wire, in metre" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space" },
        ],
      },
      authoredExample: {
        prompt: "A long straight wire carries a uniform charge of \\(4 \\times 10^{-7}\\) C per metre. Find the electric field 6 cm from the wire.",
        steps: [
          "Given: \\(\\lambda = 4 \\times 10^{-7}\\) C/m, \\(r = 0.06\\) m.",
          "Formula: \\(E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} = \\dfrac{2 \\times 9 \\times 10^9 \\times \\lambda}{r}\\).",
          "Substitution: \\(E = \\dfrac{1.8 \\times 10^{10} \\times 4 \\times 10^{-7}}{0.06} = \\dfrac{7200}{0.06}\\).",
          "\\(E = 1.2 \\times 10^5\\) N/C, radially outward from the wire.",
        ],
        answer: "1.2 × 10⁵ N/C, radially outward",
      },
      selfCheckExample: {
        prompt: "The field 5 cm from a long charged wire is \\(9 \\times 10^4\\) N/C. What is the field 15 cm from the wire?",
        steps: ["E is proportional to 1/r. The distance is 3 times larger, so the field is one third: \\(3 \\times 10^4\\) N/C."],
        answer: "3 × 10⁴ N/C",
      },
      practiceSet: [
        { prompt: "A long charged wire makes a field of \\(3.6 \\times 10^4\\) N/C at 0.25 m from it. Find its linear charge density.", answer: "5 × 10⁻⁷ C/m" },
        { prompt: "Through which part of the Gaussian cylinder round a charged wire does all the flux pass?", answer: "The curved surface; the flat ends carry none" },
        { prompt: "Write the SI unit of linear charge density.", answer: "C m⁻¹ (coulomb per metre)" },
      ],
      pyqExampleId: "221d8ba4-c4c8-4309-8c66-4f8afa8296df",
      traps: [
        {
          title: "Wire field written with r squared",
          body: "A point charge's field falls as 1/r², a long wire's as 1/r. Writing r² in the wire's result is a common slip, and it costs the final mark.",
        },
        {
          title: "Flat ends not explained",
          body: "Say why the flat ends add no flux: the field runs along them. Skipping this line leaves the flux statement without its reason.",
        },
        {
          title: "Charge enclosed written as λ",
          body: "The charge inside a cylinder of length l is λl. The l then cancels on both sides; if it does not cancel in your working, check the enclosed charge.",
        },
        {
          title: "No Gaussian surface drawn",
          body: "A 5-mark derivation expects the figure: the wire along the axis of a cylinder of radius r and length l, with E radial on the curved surface. Name the surface in words as well.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapef-shell",
      name: "Field of a uniformly charged thin spherical shell",
      intuition:
        "A shell has its charge spread evenly over every part of its surface. From outside it pushes and pulls as if all that charge sat at its centre. Inside, a Gaussian sphere holds no charge at all, so the field there is zero.",
      definition:
        "- A thin shell of radius R with surface charge density σ carries a total charge \\(q = 4\\pi R^2 \\sigma\\).\n" +
        "- Gaussian surface: a sphere of radius r with the same centre as the shell. By symmetry E is radial and the same size all over it.\n" +
        "- **Outside (r > R):** \\(E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\), so \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\), as if all the charge were at the centre. In terms of σ, \\(E = \\dfrac{\\sigma R^2}{\\varepsilon_0 r^2}\\).\n" +
        "- **Inside (r < R):** the Gaussian sphere encloses no charge, so E = 0 at every point inside.\n" +
        "- **Convert σ first:** 1 μC cm⁻² = 10⁻⁶ C ÷ 10⁻⁴ m² = 10⁻² C m⁻².",
      formula: {
        label: "Field of a thin charged shell",
        latex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{q}{r^2}\\ \\ (r > R), \\qquad E = 0\\ \\ (r < R)",
        symbols: [
          { symbol: "\\(q\\)", meaning: "total charge on the shell, 4πR²σ" },
          { symbol: "\\(r\\)", meaning: "distance of the point from the centre" },
          { symbol: "\\(R\\)", meaning: "radius of the shell" },
        ],
      },
      authoredExample: {
        prompt: "A thin spherical shell of radius 15 cm carries a charge of \\(3 \\times 10^{-8}\\) C spread evenly over it. Find the electric field (a) 30 cm from its centre, (b) 6 cm from its centre.",
        steps: [
          "Given: \\(R = 0.15\\) m, \\(q = 3 \\times 10^{-8}\\) C.",
          "(a) \\(r = 0.3\\) m is outside the shell: \\(E = \\dfrac{9 \\times 10^9 \\times 3 \\times 10^{-8}}{(0.3)^2} = \\dfrac{270}{0.09} = 3 \\times 10^3\\) N/C, radially outward.",
          "(b) \\(r = 0.06\\) m is inside the shell: a Gaussian sphere of that radius encloses no charge, so E = 0.",
        ],
        answer: "(a) 3 × 10³ N/C outward; (b) zero",
      },
      selfCheckExample: {
        prompt: "A thin shell of radius 25 cm has a surface charge density of \\(8.85 \\times 10^{-9}\\) C m⁻². Find the field just outside its surface. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Just outside, r = R, so \\(E = \\dfrac{\\sigma R^2}{\\varepsilon_0 R^2} = \\dfrac{\\sigma}{\\varepsilon_0}\\).",
          "\\(E = \\dfrac{8.85 \\times 10^{-9}}{8.85 \\times 10^{-12}} = 1 \\times 10^3\\) N/C.",
        ],
        answer: "1 × 10³ N/C",
      },
      practiceSet: [
        { prompt: "Convert a surface charge density of \\(4\\ \\mu\\)C cm⁻² into C m⁻².", answer: "0.04 C m⁻²" },
        { prompt: "What is the electric field at the centre of a uniformly charged thin shell?", answer: "Zero" },
        { prompt: "Outside a charged shell the field at a distance 2R from the centre is E. What is it at 4R?", answer: "E/4" },
      ],
      pyqExampleId: "f577320a-0167-45de-84a2-739ad3574d00",
      traps: [
        {
          title: "Per square centimetre converted the wrong way",
          body: "μC cm⁻² to C m⁻² multiplies by 10⁻⁶ and DIVIDES by 10⁻⁴, because a square metre holds 10⁴ square centimetres. Multiplying by 10⁻⁴ instead makes σ 10⁸ times too small.",
        },
        {
          title: "R put in place of r",
          body: "Outside the shell, r is the distance from the centre to the point, not the radius of the shell. Use R only to find the total charge from σ.",
        },
        {
          title: "Inside answered without a reason",
          body: "Inside the shell the field is exactly zero because a Gaussian sphere drawn there encloses no charge. Give that reason; a bare \"E = 0\" is thin for a 5-mark question.",
        },
      ],
    },
  ],
};
