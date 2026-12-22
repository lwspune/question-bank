import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MC_BIOT_NOTE: SubtopicNote = {
  subtopicName: "Biot-Savart Law and Field of a Circular Loop",
  title: "Biot-Savart Law and Field of a Circular Loop",
  oneLineDefinition:
    "The Biot-Savart law gives the field of a tiny current element, dB = (μ₀/4π) I dl sin θ / r², at right angles to both dl and r; summing it round a circular loop gives B = μ₀IR²/2(x² + R²)^(3/2) on the axis, which becomes μ₀I/2R at the centre.",
  whyItMatters:
    "4 questions, the heaviest page of the chapter. The 5-mark derivation of the field on the axis of a circular current loop came twice (2024 and 2026 Exam 1). The Biot-Savart law, stated and explained with a diagram, was a 3-mark answer in 2026 Exam 2, and a 2025 MCQ asked you to match three current shapes with their field formulas.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmc-current-element",
      name: "The Biot-Savart law for a small current element",
      intuition:
        "Think of a wire as a chain of tiny pieces, each carrying the current. Every piece adds a small field at a point nearby. The piece adds more when the current is larger or the piece longer, much less as you move away, and nothing at all to a point that lies straight along its own line.",
      definition:
        "- **Statement:** the magnetic field \\(dB\\) at a point P due to a small element \\(dl\\) of a conductor carrying current I is proportional to I, to \\(dl\\) and to \\(\\sin\\theta\\), and inversely proportional to \\(r^2\\), where r is the distance of P from the element and θ the angle between \\(d\\vec{l}\\) and \\(\\vec{r}\\).\n" +
        "- **Scalar form:** \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\).\n" +
        "- **Vector form:** \\(d\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}\\).\n" +
        "- **Constant:** \\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m/A is the permeability of free space, so \\(\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\) T m/A.\n" +
        "- **Direction:** at right angles to the plane holding \\(d\\vec{l}\\) and \\(\\vec{r}\\), given by the right-hand screw rule for \\(d\\vec{l} \\times \\vec{r}\\).\n" +
        "- **Zero** at points on the line of the element (θ = 0° or 180°); **largest** at points at right angles to it (θ = 90°).\n" +
        "- **The diagram:** a wire with current I, a small element dl marked on it, the vector r drawn from the element to P, and the angle θ between them. Describe it in words if you cannot draw it, but in the exam the drawing carries marks.",
      formula: {
        label: "Biot-Savart law",
        latex: "dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}, \\qquad d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}",
        symbols: [
          { symbol: "\\(I\\,d\\vec{l}\\)", meaning: "the current element, pointing along the current" },
          { symbol: "\\(\\vec{r}\\)", meaning: "the vector from the element to the point P" },
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space" },
        ],
      },
      authoredExample: {
        prompt: "A 1 cm long piece of a wire carries 10 A. Find the field it produces at a point 0.5 m away, on a line at right angles to the piece.",
        steps: [
          "Given: \\(dl = 0.01\\) m, \\(I = 10\\) A, \\(r = 0.5\\) m, \\(\\theta = 90^\\circ\\).",
          "Formula: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\).",
          "\\(dB = 10^{-7} \\times \\dfrac{10 \\times 0.01 \\times 1}{0.25}\\).",
          "\\(dB = 4 \\times 10^{-8}\\) T, at right angles to the plane of the piece and the line to the point.",
        ],
        answer: "4 × 10⁻⁸ T",
      },
      selfCheckExample: {
        prompt: "A current element gives a field of \\(8 \\times 10^{-9}\\) T at a point 1 m away, at right angles to it. What field does it give at a point 2 m away in the same direction?",
        steps: [
          "\\(dB \\propto \\dfrac{1}{r^2}\\), and r doubles, so dB falls to one quarter.",
          "\\(dB = \\dfrac{8 \\times 10^{-9}}{4} = 2 \\times 10^{-9}\\) T.",
        ],
        answer: "2 × 10⁻⁹ T",
      },
      practiceSet: [
        { prompt: "At which points does a current element produce no magnetic field?", answer: "At points on the line of the element itself, where θ = 0° or 180°" },
        { prompt: "Write the value of μ₀ with its unit.", answer: "\\(4\\pi \\times 10^{-7}\\) T m/A" },
        { prompt: "How does the field of a current element at a fixed point change if the current is tripled?", answer: "It triples, since dB is proportional to I" },
      ],
      pyqExampleId: "f5389101-e208-4c7b-af5a-1d299e299a79",
      traps: [
        {
          title: "r² in the vector form",
          body: "With \\(\\vec{r}\\) in the cross product on top, the bottom is \\(r^3\\). With sin θ written out, it is \\(r^2\\). Writing \\(r^2\\) under \\(d\\vec{l} \\times \\vec{r}\\) gets the power of distance wrong.",
        },
        {
          title: "Statement without the diagram",
          body: "When the paper says with relevant diagram, the figure of dl, r, θ and P is part of the 3 marks. A correct formula with no figure and no explanation of θ loses marks.",
        },
        {
          title: "Direction along the wire",
          body: "dB is never along the element. It is at right angles to the plane of dl and r; name the right-hand screw rule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapmc-field-shapes",
      name: "Field formulas for a wire, a loop and a solenoid",
      intuition:
        "Three current shapes come up again and again, and each has one formula worth knowing by heart. Look at what sits under μ₀I: 2πr for a straight wire, 2R for the centre of a loop, and nothing at all for a solenoid, where the turns per metre take its place.",
      definition:
        "- **Long straight wire,** at distance r: \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\), along circles round the wire.\n" +
        "- **Centre of a circular loop** of radius R: \\(B = \\dfrac{\\mu_0 I}{2R}\\); for a coil of N turns, \\(\\dfrac{\\mu_0 N I}{2R}\\).\n" +
        "- **Axis of a circular loop,** at distance x from the centre: \\(B = \\dfrac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}\\).\n" +
        "- **Inside a long solenoid** with n turns per unit length: \\(B = \\mu_0 n I\\).",
      table: {
        columns: ["Current shape", "Field", "Direction"],
        rows: [
          { cells: ["Infinitely long straight wire, distance r", "B = μ₀I / 2πr", "Circles round the wire (right-hand thumb rule)"] },
          { cells: ["Centre of a circular loop, radius r", "B = μ₀I / 2r", "Along the axis of the loop"], pyqExampleId: "3b636176-80ac-46d9-b8fc-0407eea830b8", noteAmber: "Board 2025 asked you to match these three shapes with their formulas as an MCQ." },
          { cells: ["Centre of a coil of N turns, radius R", "B = μ₀NI / 2R", "Along the axis of the coil"] },
          { cells: ["Axis of a loop, distance x from the centre", "B = μ₀IR² / 2(x² + R²)^(3/2)", "Along the axis"] },
          { cells: ["Inside a long solenoid, n turns per metre", "B = μ₀nI", "Along the axis of the solenoid"] },
        ],
      },
      practiceSet: [
        { prompt: "Which current shape has a field that does not depend on any distance?", answer: "The inside of a long solenoid, B = μ₀nI" },
        { prompt: "A wire bent into a circle of radius r carries current I. Is the field at its centre larger or smaller than at distance r from a straight wire with the same current?", answer: "Larger, by a factor π: μ₀I/2r against μ₀I/2πr" },
      ],
      pyqExampleId: "3b636176-80ac-46d9-b8fc-0407eea830b8",
      traps: [
        {
          title: "2πr and 2r swapped",
          body: "The straight wire has 2πr below μ₀I; the centre of a loop has 2r. A matching MCQ usually offers an option that swaps the two, and a hurried student takes it.",
        },
        {
          title: "n read as the total number of turns",
          body: "In B = μ₀nI, n is the number of turns per unit length (total turns divided by length), not the total count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapmc-loop-axis",
      name: "Deriving the field on the axis of a circular loop",
      intuition:
        "Every small piece of a ring is the same distance from a point on its axis, so every piece gives a field of the same size there. Pair each piece with the one exactly opposite: their sideways parts point opposite ways and cancel, while their parts along the axis point the same way and add.",
      definition:
        "**Derivation (5 marks), one step a line:**\n" +
        "- **Figure:** a loop of radius R in the y-z plane, centre O, current I; P on the axis (the x-axis) at distance x from O; an element \\(d\\vec{l}\\) on the loop and the vector \\(\\vec{r}\\) from it to P.\n" +
        "- \\(r^2 = x^2 + R^2\\), and \\(d\\vec{l}\\) is at right angles to \\(\\vec{r}\\) for every element.\n" +
        "- Biot-Savart law: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl}{x^2 + R^2}\\), at right angles to the plane of \\(d\\vec{l}\\) and \\(\\vec{r}\\).\n" +
        "- Resolve \\(d\\vec{B}\\): a part \\(dB\\cos\\theta\\) along the axis and a part \\(dB\\sin\\theta\\) at right angles to it, with \\(\\cos\\theta = \\dfrac{R}{\\sqrt{x^2 + R^2}}\\).\n" +
        "- The parts at right angles to the axis from opposite elements cancel. Only the axial parts add.\n" +
        "- \\(B = \\displaystyle\\oint dB\\cos\\theta = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{R}{(x^2 + R^2)^{3/2}}\\oint dl\\), and \\(\\oint dl = 2\\pi R\\).\n" +
        "- **Result:** \\(B = \\dfrac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}\\), along the axis (right-hand thumb rule: curl the fingers with the current, the thumb gives B).\n" +
        "- **At the centre** (x = 0): \\(B = \\dfrac{\\mu_0 I}{2R}\\). For N turns, multiply by N.",
      formula: {
        label: "Field on the axis of a circular loop",
        latex: "B = \\frac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}, \\qquad B_{\\text{centre}} = \\frac{\\mu_0 I}{2R}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of the loop" },
          { symbol: "\\(x\\)", meaning: "distance of the point from the centre, along the axis" },
        ],
      },
      authoredExample: {
        prompt: "A single circular loop of radius 6 cm carries 5 A. Find the magnetic field at a point on its axis 8 cm from the centre.",
        steps: [
          "Given: \\(R = 0.06\\) m, \\(x = 0.08\\) m, \\(I = 5\\) A.",
          "\\(x^2 + R^2 = 0.0064 + 0.0036 = 0.01\\) m², so \\((x^2 + R^2)^{3/2} = 10^{-3}\\) m³.",
          "\\(B = \\dfrac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}} = \\dfrac{4\\pi \\times 10^{-7} \\times 5 \\times 0.0036}{2 \\times 10^{-3}}\\).",
          "\\(B = 1.13 \\times 10^{-5}\\) T, along the axis.",
        ],
        answer: "about 1.13 × 10⁻⁵ T",
      },
      selfCheckExample: {
        prompt: "Find the magnetic field at the centre of a single circular loop of radius 6 cm carrying 5 A.",
        steps: [
          "At the centre \\(B = \\dfrac{\\mu_0 I}{2R} = \\dfrac{4\\pi \\times 10^{-7} \\times 5}{2 \\times 0.06}\\).",
          "\\(B = 5.24 \\times 10^{-5}\\) T.",
        ],
        answer: "about 5.24 × 10⁻⁵ T",
      },
      practiceSet: [
        { prompt: "Far out along the axis of a current loop (x much larger than R), how does the field depend on x?", answer: "\\(B \\approx \\dfrac{\\mu_0 I R^2}{2x^3}\\), so it falls as \\(1/x^3\\)" },
        { prompt: "Why do the components of dB at right angles to the axis add up to zero?", answer: "Each element has a partner directly opposite on the loop whose perpendicular component points the other way, so they cancel in pairs" },
        { prompt: "How does the axial field formula change for a coil of N closely wound turns?", answer: "Multiply it by N: \\(B = \\dfrac{\\mu_0 N I R^2}{2(x^2 + R^2)^{3/2}}\\)" },
      ],
      pyqExampleId: "45e99833-cfd1-4c7c-9f20-81e210f43518",
      traps: [
        {
          title: "Power 3/2 dropped",
          body: "The bottom is \\((x^2 + R^2)^{3/2}\\): one power from \\(r^2\\) in the law and a half power from \\(\\cos\\theta = R/r\\). Writing \\((x^2 + R^2)\\) alone is the commonest slip in this derivation.",
        },
        {
          title: "Cancellation not stated",
          body: "Say in words that the components at right angles to the axis cancel in pairs. Adding all of dB without that line skips the step the marks are given for.",
        },
        {
          title: "No figure in a 5-mark derivation",
          body: "The loop, the point P, the element dl, the vector r and the two components of dB should be in a labelled figure. Without it the symbols in your steps have nothing to refer to.",
        },
      ],
    },
  ],
};
