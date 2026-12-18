import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Gauss's Law",
  title: "Applications of Gauss's Law",
  oneLineDefinition:
    "Gauss's law used to find fields: a point charge (and Coulomb's law from it), a long charged wire, a plane sheet, and a thin spherical shell outside, on and inside it.",
  whyItMatters:
    "14 questions, every one a derivation, from every paper from 2023 to 2026: this is the most asked long answer of the chapter. The charged spherical shell came six times (2024 twice, 2025, 2026 twice, plus the zero field inside a hollow sphere in 2024), the infinitely long wire four times (2023 twice, 2025 twice), Coulomb's law from Gauss's law twice (2023, 2024), and the plane sheet in 2025 with two parallel plates in 2023. Each one starts by stating Gauss's law.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppef-point-charge",
      name: "Field of a point charge and Coulomb's law from Gauss's law",
      intuition:
        "Round a single charge, every direction looks the same. So on a sphere centred on it the field has the same size everywhere and points straight out. Gauss's law then gives the field in one line, and the force on a second charge is Coulomb's law.",
      definition:
        "- **Gaussian surface:** a sphere of radius r centred on the charge q.\n" +
        "- By symmetry \\(\\vec{E}\\) is radial and the same in size at every point of the sphere, so \\(\\oint \\vec{E}\\cdot d\\vec{A} = E \\times 4\\pi r^2\\).\n" +
        "- Gauss's law: \\(E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\), so \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\).\n" +
        "- **Coulomb's law:** a test charge q₀ at that point feels \\(F = q_0E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{qq_0}{r^2}\\).",
      formula: {
        label: "Field of a point charge from Gauss's law",
        latex: "E \\times 4\\pi r^{2} = \\frac{q}{\\varepsilon_0} \\;\\Rightarrow\\; E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^{2}}, \\qquad F = q_0E",
      },
      authoredExample: {
        prompt: "Using Gauss's law, find the field 3 m from a point charge of \\(+1\\ \\mu\\text{C}\\).",
        steps: [
          "Gaussian sphere of radius 3 m: \\(E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\).",
          "\\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2} = 9 \\times 10^9 \\times \\dfrac{10^{-6}}{9} = 1000\\) N/C, directed outward.",
        ],
        answer: "1000 N/C, radially outward",
      },
      selfCheckExample: {
        prompt: "Why is a sphere centred on the charge chosen as the Gaussian surface?",
        steps: ["On it the field is the same in size everywhere and along the normal, so E comes out of the integral."],
        answer: "E is constant on it and normal to it",
      },
      practiceSet: [
        { prompt: "What Gaussian surface is used for a point charge?", answer: "A sphere centred on the charge" },
        { prompt: "What is the flux through that sphere?", answer: "q/ε₀" },
      ],
      pyqExampleId: "24895eb7-1a16-4dcd-b412-4629ac283c68",
      traps: [
        {
          title: "Skipping the symmetry argument",
          body: "The step \\(\\oint E\\,dA = E \\times 4\\pi r^2\\) is allowed only because E is the same everywhere on the sphere and along the normal. Say so in the answer.",
        },
        {
          title: "Stopping at the field",
          body: "When the question asks for Coulomb's law, go one step further: put a test charge q₀ in the field and write F = q₀E.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-wire",
      name: "Field of an infinitely long charged wire",
      intuition:
        "A long straight wire looks the same from every side and from every point along it. So its field points straight out from the wire and depends only on the distance from it. A cylinder round the wire is the natural Gaussian surface.",
      definition:
        "- Wire with uniform **linear charge density** λ (C/m).\n" +
        "- **Gaussian surface:** a cylinder of radius r and length l, with the wire along its axis.\n" +
        "- Flat ends: \\(\\vec{E}\\) lies along the surface, so no flux. Curved surface: \\(\\vec{E}\\) is along the normal and constant, so \\(\\phi = E \\times 2\\pi rl\\).\n" +
        "- Charge enclosed: \\(\\lambda l\\). Gauss's law: \\(E \\times 2\\pi rl = \\dfrac{\\lambda l}{\\varepsilon_0}\\), so \\(E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}\\).\n" +
        "- The field falls as 1/r, more slowly than a point charge's.",
      formula: {
        label: "Field of a long charged wire",
        latex: "E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2\\lambda}{4\\pi\\varepsilon_0 r}",
      },
      authoredExample: {
        prompt: "A long straight wire carries \\(3 \\times 10^{-8}\\) C/m. Find the field 9 cm from it.",
        steps: [
          "\\(E = \\dfrac{2\\lambda}{4\\pi\\varepsilon_0 r} = 9 \\times 10^9 \\times \\dfrac{2 \\times 3 \\times 10^{-8}}{0.09}\\).",
          "\\(E = 9 \\times 10^9 \\times 6.67 \\times 10^{-7} = 6000\\) N/C, pointing away from the wire.",
        ],
        answer: "6000 N/C",
      },
      selfCheckExample: {
        prompt: "The distance from a long charged wire is doubled. What happens to the field?",
        steps: ["\\(E \\propto \\dfrac{1}{r}\\), so it halves."],
        answer: "It becomes half",
      },
      practiceSet: [
        { prompt: "Why do the flat ends of the Gaussian cylinder carry no flux?", answer: "The field is parallel to them" },
        { prompt: "How does the field of a long charged wire vary with distance?", answer: "As 1/r" },
      ],
      pyqExampleId: "c34b25c8-ea09-4590-83c4-e1e3c927a0a5",
      traps: [
        {
          title: "Counting flux through the flat ends",
          body: "The field is radial, so it runs along the flat ends of the cylinder. Only the curved surface 2πrl carries flux.",
        },
        {
          title: "Using 1/r² for a wire",
          body: "A wire's field goes as 1/r; 1/r² belongs to a point charge and a shell outside it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-sheet",
      name: "Field of an infinite plane sheet",
      intuition:
        "An infinite flat sheet looks the same from any distance, so its field does not weaken as you move away. It points straight out of the sheet on both sides. A small cylinder piercing the sheet catches flux only at its two flat ends.",
      definition:
        "- Sheet with uniform **surface charge density** σ (C/m²).\n" +
        "- **Gaussian surface:** a cylinder of cross-section A crossing the sheet at right angles, with ends on both sides.\n" +
        "- Curved side: no flux. Each end: EA. Total flux 2EA. Charge enclosed σA.\n" +
        "- Gauss's law: \\(2EA = \\dfrac{\\sigma A}{\\varepsilon_0}\\), so \\(E = \\dfrac{\\sigma}{2\\varepsilon_0}\\), the same at every distance.\n" +
        "- **Two parallel sheets** with +σ and −σ: the fields add between them, \\(E = \\dfrac{\\sigma}{\\varepsilon_0}\\), and cancel outside.\n" +
        "- **Two sheets with the SAME charge density σ:** the fields cancel between them and add outside, \\(E = \\dfrac{\\sigma}{\\varepsilon_0}\\).",
      formula: {
        label: "Field of a plane sheet, and of two sheets",
        latex: "E = \\frac{\\sigma}{2\\varepsilon_0}\\ (\\text{one sheet}), \\qquad E = \\frac{\\sigma}{\\varepsilon_0}\\ (\\text{between } +\\sigma \\text{ and } -\\sigma)",
      },
      authoredExample: {
        prompt:
          "A large sheet carries \\(1.77 \\times 10^{-7}\\) C/m². Find the field near it. What is the field between two such sheets carrying +σ and −σ?",
        steps: [
          "One sheet: \\(E = \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{1.77 \\times 10^{-7}}{2 \\times 8.85 \\times 10^{-12}} = 10^4\\) N/C.",
          "Between +σ and −σ the two fields point the same way and add: \\(E = \\dfrac{\\sigma}{\\varepsilon_0} = 2 \\times 10^4\\) N/C.",
        ],
        answer: "10⁴ N/C; 2 × 10⁴ N/C between the sheets",
      },
      selfCheckExample: {
        prompt: "Two parallel sheets carry equal charge densities of the same sign. What is the field between them?",
        steps: ["Each gives σ/(2ε₀), pointing in opposite directions between the sheets, so they cancel."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Does the field of an infinite charged sheet depend on the distance from it?", answer: "No" },
        { prompt: "What is the field outside two sheets with +σ and −σ?", answer: "Zero" },
      ],
      pyqExampleId: "866a0ef5-b624-41ec-8e73-c593a1f9a0a6",
      traps: [
        {
          title: "σ/ε₀ for one sheet",
          body: "A single sheet gives σ/(2ε₀): the flux leaves through BOTH ends of the cylinder. σ/ε₀ is for the region between two opposite sheets, or just outside a conductor.",
        },
        {
          title: "Adding fields in the wrong region",
          body: "Draw both fields at each point. With equal like charges the fields cancel BETWEEN the sheets; with opposite charges they cancel OUTSIDE.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-shell",
      name: "Field of a thin spherical shell",
      intuition:
        "Outside a charged shell, the field is as if all the charge sat at the centre. Inside, a Gaussian sphere holds no charge at all, so the field there is zero: a hollow charged sphere shields its inside completely.",
      definition:
        "- Thin shell of radius R carrying charge q spread evenly (σ = q/4πR²).\n" +
        "- **Outside (r > R):** Gaussian sphere of radius r holds q, so \\(E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\) and \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\).\n" +
        "- **On the surface (r = R):** \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{R^2} = \\dfrac{\\sigma}{\\varepsilon_0}\\), the largest value.\n" +
        "- **Inside (r < R):** the Gaussian sphere encloses no charge, so E = 0 at every inside point.\n" +
        "- The same holds for a charged hollow metal sphere, whatever its charge or size.",
      formula: {
        label: "Field of a thin charged shell",
        latex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^{2}}\\ (r > R), \\qquad E = \\frac{q}{4\\pi\\varepsilon_0 R^{2}}\\ (r = R), \\qquad E = 0\\ (r < R)",
      },
      authoredExample: {
        prompt:
          "A thin shell of radius 10 cm carries \\(+2\\ \\text{nC}\\). Find the field at 5 cm, 10 cm and 30 cm from its centre.",
        steps: [
          "At 5 cm (inside): no charge enclosed, E = 0.",
          "At 10 cm (on the surface): \\(E = 9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-9}}{(0.1)^2} = 1800\\) N/C.",
          "At 30 cm (outside): \\(E = 9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-9}}{(0.3)^2} = 200\\) N/C.",
        ],
        answer: "0, 1800 N/C and 200 N/C",
      },
      selfCheckExample: {
        prompt: "A hollow metal sphere of radius 8 cm carries 5 C. What is the field at its centre?",
        steps: ["The centre is inside the shell, where no charge is enclosed."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What is the field inside a uniformly charged thin shell?", answer: "Zero" },
        { prompt: "For a point outside a shell, where does the charge seem to sit?", answer: "At the centre" },
        { prompt: "Where is the field of a charged shell largest?", answer: "On its surface" },
      ],
      pyqExampleId: "d3849c3e-f88d-42ec-94fb-11fc41d55624",
      traps: [
        {
          title: "Using the radius of the shell outside it",
          body: "Outside, r is the distance from the CENTRE to the point, not the shell's radius. Use R only for a point on the surface.",
        },
        {
          title: "A large charge giving a field inside",
          body: "However big the charge, the field inside a charged shell is zero. The options often tempt with a number worked out from q and R.",
        },
      ],
    },
  ],
};
