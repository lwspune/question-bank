import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MC_BIOT_NOTE: SubtopicNote = {
  subtopicName: "Biot-Savart Law and Field of a Circular Loop",
  title: "Biot-Savart Law and Field of a Circular Loop",
  oneLineDefinition:
    "The Biot-Savart law gives the field of a small piece of current; adding the pieces gives the field of a long straight wire, μ₀I/2πr, and at the centre of a circular coil, μ₀NI/2R.",
  whyItMatters:
    "16 questions, from every year from 2023 to 2026. The field at the centre of a circular coil, derived from the Biot-Savart law, was asked four times in the 2023 papers alone, and numericals on it came in 2024 and 2026. The field of a long straight wire from the Biot-Savart law came in 2025 and twice in 2026, and the field on the axis of a loop in 2024. Smaller questions ask the unit of μ₀ (2023), what field a current or a moving charge makes (2023, 2024), a straight wire with a semicircle (2025, 2026), and one loop against three loops of the same wire (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppmc-biot-law",
      name: "The Biot-Savart law and the field of a straight wire",
      intuition:
        "Break a current into tiny pieces. Each piece makes a small magnetic field that circles round it, strongest at right angles to the piece and weakening as the inverse square of the distance, like Coulomb's law. Adding the pieces of a long straight wire gives circles of field round the wire that weaken as 1/r.",
      definition:
        "- **Biot-Savart law:** \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\); in vector form \\(d\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}\\). θ is the angle between \\(d\\vec{l}\\) and \\(\\vec{r}\\).\n" +
        "- \\(\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\) T m A⁻¹; μ₀ = 4π × 10⁻⁷ T m A⁻¹ (= N A⁻² = Wb A⁻¹ m⁻¹).\n" +
        "- A current makes only a magnetic field around it (the wire is neutral); a moving charge makes both an electric and a magnetic field.\n" +
        "- **Long straight wire:** adding \\(dB\\) along the wire gives \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\). A **finite** wire: \\(B = \\dfrac{\\mu_0 I}{4\\pi r}(\\sin\\phi_1 + \\sin\\phi_2)\\); a semi-infinite wire ending opposite the point gives half the infinite value.\n" +
        "- **Direction:** right-hand thumb rule: thumb along the current, fingers curl the way the field goes.\n" +
        "- No field at points along the line of the wire itself (θ = 0°).",
      formula: {
        label: "Biot-Savart law and a long straight wire",
        latex: "dB = \\frac{\\mu_0}{4\\pi}\\,\\frac{I\\,dl\\sin\\theta}{r^{2}}, \\qquad B = \\frac{\\mu_0 I}{2\\pi r}",
      },
      authoredExample: {
        prompt: "A long straight wire carries 8 A. Find the field 4 cm from it.",
        steps: [
          "\\(B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times 8}{0.04}\\).",
          "\\(B = 4 \\times 10^{-5}\\) T, in circles round the wire (right-hand thumb rule).",
        ],
        answer: "4 × 10⁻⁵ T",
      },
      selfCheckExample: {
        prompt: "Find the unit of μ₀ from the Biot-Savart law.",
        steps: ["\\(\\mu_0 = \\dfrac{4\\pi\\,dB\\,r^2}{I\\,dl\\sin\\theta}\\), so T m²/(A m) = T m A⁻¹."],
        answer: "T m A⁻¹ (= N A⁻²)",
      },
      practiceSet: [
        { prompt: "What field does a steady current in a neutral wire produce around it?", answer: "Only a magnetic field" },
        { prompt: "What fields does a moving charge produce?", answer: "Both electric and magnetic" },
        { prompt: "How does the field of a long straight wire change with distance?", answer: "As 1/r" },
      ],
      pyqExampleId: "f340dadc-566e-4903-91db-957e181503ae",
      traps: [
        {
          title: "1/r² for the whole wire",
          body: "Each small piece gives 1/r², but the whole long wire gives 1/r. Keep the two apart.",
        },
        {
          title: "Field along the wire's own line",
          body: "At a point in line with a current element, θ = 0° and the element gives no field. A straight segment pointing at the point adds nothing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-loop-centre",
      name: "Field at the centre of a circular coil and of an arc",
      intuition:
        "At the centre of a loop every piece of wire is at the same distance R and at right angles to the line joining it to the centre. So every piece adds field in the same direction, along the axis, and the sum is easy: the circumference 2πR times the field of each unit length.",
      definition:
        "- **Derivation:** each element dl is at distance R with θ = 90°: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl}{R^2}\\). All point along the axis, so \\(B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I}{R^2}(2\\pi R) = \\dfrac{\\mu_0 I}{2R}\\).\n" +
        "- **N turns:** \\(B = \\dfrac{\\mu_0 NI}{2R}\\).\n" +
        "- **Arc** subtending angle φ (radians) at the centre: \\(B = \\dfrac{\\mu_0 I}{4\\pi R}\\phi\\). A semicircle (φ = π) gives \\(\\dfrac{\\mu_0 I}{4R}\\).\n" +
        "- **Direction:** right-hand rule: curl the fingers with the current, the thumb gives B. Anticlockwise current as seen gives a field towards the viewer.\n" +
        "- **One wire made into N turns:** the radius becomes R/N, so B becomes N² times.",
      formula: {
        label: "Field at the centre of a coil and of an arc",
        latex: "B = \\frac{\\mu_0 NI}{2R}, \\qquad B_{\\text{arc}} = \\frac{\\mu_0 I}{4\\pi R}\\,\\phi",
      },
      authoredExample: {
        prompt: "A coil of 50 turns and radius 5 cm carries 0.5 A. Find the field at its centre.",
        steps: [
          "\\(B = \\dfrac{\\mu_0 NI}{2R} = \\dfrac{4\\pi \\times 10^{-7} \\times 50 \\times 0.5}{2 \\times 0.05}\\).",
          "\\(B = \\pi \\times 10^{-4} = 3.14 \\times 10^{-4}\\) T, along the axis of the coil.",
        ],
        answer: "3.14 × 10⁻⁴ T",
      },
      selfCheckExample: {
        prompt: "A wire is bent into one loop, then the same wire into two loops, with the same current. Find the ratio of the fields at the centre.",
        steps: ["Two loops: radius R/2 and N = 2, so \\(B \\propto \\dfrac{N}{R}\\) becomes \\(\\dfrac{2}{R/2} = \\dfrac{4}{R}\\)."],
        answer: "1 : 4",
      },
      practiceSet: [
        { prompt: "What is the field at the centre of a semicircular wire of radius R carrying I?", answer: "μ₀I/(4R)" },
        { prompt: "Which rule gives the direction of the field at the centre of a loop?", answer: "The right-hand thumb rule" },
      ],
      pyqExampleId: "dc939460-a004-4714-bc16-493f620297b6",
      traps: [
        {
          title: "Forgetting N",
          body: "For a coil of N turns, B = μ₀NI/(2R). One turn's formula on a 100-turn coil is a hundred times too small.",
        },
        {
          title: "Radius left in centimetres",
          body: "5 cm is 0.05 m. The 2 in the denominator is separate from the radius.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-loop-axis",
      name: "Field on the axis of a circular loop",
      intuition:
        "Off the centre but on the axis, each piece of the loop still gives a field of the same size, but now tilted. The tilts cancel in pairs from opposite sides of the loop, and only the parts along the axis add up.",
      definition:
        "- Point P on the axis at distance x from the centre; every element is at distance \\(\\sqrt{R^2 + x^2}\\), with θ = 90°.\n" +
        "- The components perpendicular to the axis cancel in pairs; the axial components \\(dB\\sin\\alpha\\), with \\(\\sin\\alpha = \\dfrac{R}{\\sqrt{R^2 + x^2}}\\), add.\n" +
        "- \\(B = \\dfrac{\\mu_0 NIR^2}{2(R^2 + x^2)^{3/2}}\\), along the axis.\n" +
        "- At x = 0 this gives \\(\\dfrac{\\mu_0 NI}{2R}\\); far away (x ≫ R), \\(B = \\dfrac{\\mu_0 NIR^2}{2x^3}\\), like a magnetic dipole.",
      formula: {
        label: "Field on the axis of a loop",
        latex: "B = \\frac{\\mu_0 N I R^{2}}{2\\,(R^{2} + x^{2})^{3/2}}",
      },
      authoredExample: {
        prompt: "A single loop of radius 3 cm carries 2 A. Find the field on its axis 4 cm from the centre.",
        steps: [
          "\\(R^2 + x^2 = 9 + 16 = 25\\) cm², so \\((R^2 + x^2)^{3/2} = 125\\) cm³ \\(= 1.25 \\times 10^{-4}\\) m³.",
          "\\(B = \\dfrac{4\\pi \\times 10^{-7} \\times 2 \\times (0.03)^2}{2 \\times 1.25 \\times 10^{-4}} = 9.05 \\times 10^{-6}\\) T.",
        ],
        answer: "About 9.0 × 10⁻⁶ T",
      },
      selfCheckExample: {
        prompt: "Far from a loop on its axis, how does the field fall with distance?",
        steps: ["For x ≫ R, \\(B \\propto \\dfrac{1}{x^3}\\)."],
        answer: "As 1/x³",
      },
      practiceSet: [
        { prompt: "Where on its axis is the field of a loop greatest?", answer: "At the centre" },
        { prompt: "Which components cancel when adding the fields of the loop's elements at an axial point?", answer: "Those perpendicular to the axis" },
      ],
      pyqExampleId: "5e66ec5f-e8a5-43c7-b77c-c93388d79486",
      traps: [
        {
          title: "Power 3/2 dropped",
          body: "The denominator is (R² + x²) raised to 3/2, not squared. Check: at x = 0 the formula must give μ₀I/(2R).",
        },
        {
          title: "R² missing in the numerator",
          body: "The numerator carries R², which comes from sin α times the circumference. Without it the units do not work.",
        },
      ],
    },
  ],
};
