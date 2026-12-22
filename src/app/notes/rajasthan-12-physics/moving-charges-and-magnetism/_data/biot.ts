import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MC_BIOT_NOTE: SubtopicNote = {
  subtopicName: "Biot-Savart Law and Field of a Circular Loop",
  title: "Biot-Savart Law and Field of a Circular Loop",
  oneLineDefinition:
    "The Biot-Savart law gives the field of a tiny piece of current, dB = (μ₀/4π) I dl sin θ / r²; summed round a ring of radius R it gives μ₀IR²/2(R² + x²)^(3/2) on the axis and μ₀I/2R at the centre, and its direction comes from a right-hand rule.",
  whyItMatters:
    "4 questions, the busiest page of the chapter. Rajasthan asked the Biot-Savart law and the derivation of the field on the axis of a circular loop in two years running (2025, an OR, and 2026, with the law in vector form and a diagram). The 2020 paper, on the old syllabus, asked the names of two rules for the direction of the field and the Helmholtz coils.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmc-element",
      name: "Biot-Savart law for a small piece of current",
      intuition:
        "Break any current path into very short pieces. Each piece makes a small field at a point near it: stronger for a bigger current or a longer piece, weaker as the square of the distance grows, and nothing at all at points lying on the piece's own line. Add the pieces and you have the field of the whole wire.",
      definition:
        "- **Statement:** a current element of length dl carrying current I sets up, at a point P at distance r from it, a field \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\), θ being the angle between dl and the line r.\n" +
        "- **Vector form:** \\(d\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}\\). The vector r on top already carries one power of r, so the bottom is r³.\n" +
        "- **Constant:** \\(\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\) T m/A, where \\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m/A is the permeability of free space.\n" +
        "- **Direction:** at right angles to the plane of dl and r, given by the right-hand screw rule for \\(d\\vec{l} \\times \\vec{r}\\).\n" +
        "- **Special points:** dB = 0 along the line of the element (θ = 0° or 180°); dB is largest at θ = 90°.\n" +
        "- **Like Coulomb's law:** both fall as 1/r² and both are long range. But the source here is a vector (I dl), and the field is at right angles to the line joining source and point.",
      formula: {
        label: "Biot-Savart law",
        latex: "dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}, \\qquad d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}",
        symbols: [
          { symbol: "\\(I\\,d\\vec{l}\\)", meaning: "the current element, pointing along the current" },
          { symbol: "\\(\\vec{r}\\)", meaning: "vector from the element to the point P" },
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space, 4π × 10⁻⁷ T m/A" },
        ],
      },
      authoredExample: {
        prompt: "A short piece of wire 3 mm long carries 5 A. Find the magnetic field it sets up at a point 0.15 m away, on a line at right angles to the piece.",
        steps: [
          "Given: \\(dl = 3 \\times 10^{-3}\\) m, \\(I = 5\\) A, \\(r = 0.15\\) m, \\(\\theta = 90^\\circ\\).",
          "Formula: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\).",
          "Substitution: \\(dB = 10^{-7} \\times \\dfrac{5 \\times 3 \\times 10^{-3} \\times 1}{0.0225}\\).",
          "\\(dB = 6.7 \\times 10^{-8}\\) T, at right angles to the plane of the piece and the line r.",
        ],
        answer: "about 6.7 × 10⁻⁸ T",
      },
      selfCheckExample: {
        prompt: "A current element 1 cm long carries 6 A. Find the field it makes at a point 0.3 m away, on a line making 150° with the element.",
        steps: [
          "\\(\\sin 150^\\circ = 0.5\\).",
          "\\(dB = 10^{-7} \\times \\dfrac{6 \\times 0.01 \\times 0.5}{0.09} = 3.3 \\times 10^{-8}\\) T.",
        ],
        answer: "about 3.3 × 10⁻⁸ T",
      },
      practiceSet: [
        { prompt: "Write the value of μ₀, the permeability of free space.", answer: "4π × 10⁻⁷ T m/A" },
        { prompt: "The distance of a point from a current element is made three times. How does the field of the element there change?", answer: "It becomes one ninth, since dB ∝ 1/r²" },
        { prompt: "At which points does a current element give no field at all?", answer: "At points on the line of the element itself, where θ = 0° or 180°" },
      ],
      pyqExampleId: "1fa558d5-b5e4-4287-8047-c17debe94701",
      traps: [
        {
          title: "r² written under the vector form",
          body: "With the vector \\(d\\vec{l} \\times \\vec{r}\\) on top, the bottom is r³. With dl sin θ on top, it is r². The 2026 paper asked the vector form, so write r³ there.",
        },
        {
          title: "The law without its symbols",
          body: "Name I, dl, r, θ and μ₀ and give the direction rule. A bare formula is too thin when the paper says write the law.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpmc-rules",
      name: "Rules for the direction of the magnetic field",
      intuition:
        "Every rule here is the same idea in a different hand position: a current and its magnetic field are linked like a turning screw and its forward motion. Pick the rule that suits the shape of the wire.",
      definition:
        "- **Right-hand thumb rule (straight wire):** hold the wire in the right hand with the thumb along the current; the curled fingers give the direction of the field lines, which are circles round the wire.\n" +
        "- **Right-hand thumb rule (loop):** curl the fingers of the right hand round the loop along the current; the thumb gives the field on the axis.\n" +
        "- **Right-hand screw rule:** turn a right-handed screw so that it moves forward along the current; the direction of turning gives the field. Many books call this Maxwell's corkscrew rule.\n" +
        "- These rules give the direction of the field. Fleming's left-hand rule gives the direction of the FORCE on a current, not of the field.",
      table: {
        columns: ["Rule", "What you do", "What it gives"],
        rows: [
          { cells: ["Right-hand thumb rule", "Grasp a straight wire with the thumb along the current", "The curl of the fingers is the field round the wire"], pyqExampleId: "9b64bb3a-b079-4836-976a-0ee74064560b", noteAmber: "Board 2020 asked for the names of any two rules." },
          { cells: ["Right-hand thumb rule for a loop", "Curl the fingers along the current in the loop", "The thumb is the field on the axis"] },
          { cells: ["Right-hand screw rule (Maxwell's corkscrew rule)", "Turn a screw so that it advances along the current", "The sense of turning is the field"] },
          { cells: ["Fleming's left-hand rule", "Forefinger along the field, middle finger along the current", "The thumb is the force on the wire, not the field"] },
        ],
      },
      practiceSet: [
        { prompt: "A long wire carries current vertically upward. Seen from above, do its field lines go clockwise or anticlockwise?", answer: "Anticlockwise, by the right-hand thumb rule" },
        { prompt: "A loop in the plane of the page carries current clockwise. Which way does the field at its centre point?", answer: "Into the page" },
      ],
      pyqExampleId: "9b64bb3a-b079-4836-976a-0ee74064560b",
      traps: [
        {
          title: "Fleming's rule named for the field",
          body: "Fleming's left-hand rule finds the force on a current in a field. When the paper asks rules for the direction of the magnetic field, name the right-hand thumb rule and the right-hand screw rule.",
        },
        {
          title: "Thumb and fingers swapped",
          body: "For a straight wire the thumb is the current and the fingers are the field. For a loop it is the other way: fingers along the current, thumb along the field.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmc-ring",
      name: "Field on the axis of a circular loop",
      intuition:
        "From a point on the axis, every piece of the ring is at the same distance and at right angles to the line joining it to the point, so every piece gives a field of the same size. The sideways parts point outward all round and cancel; the parts along the axis all point one way and add.",
      definition:
        "**Derivation** (ring of radius R with centre O, current I, point P on the axis with OP = x):\n" +
        "- Take an element dl. Its distance from P is \\(r = \\sqrt{x^2 + R^2}\\), and dl is perpendicular to r, so θ = 90°.\n" +
        "- Biot-Savart law: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl}{x^2 + R^2}\\).\n" +
        "- Resolve dB: \\(dB_x = dB\\cos\\theta\\) along the axis and \\(dB_{\\perp}\\) across it, where \\(\\cos\\theta = \\dfrac{R}{\\sqrt{x^2 + R^2}}\\).\n" +
        "- The element at the other end of the same diameter gives an equal and opposite \\(dB_{\\perp}\\), so the perpendicular parts cancel in pairs.\n" +
        "- Add the axial parts: \\(B = \\dfrac{\\mu_0 I R}{4\\pi(x^2 + R^2)^{3/2}}\\oint dl\\), and \\(\\oint dl = 2\\pi R\\).\n" +
        "- Result: \\(B = \\dfrac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}\\), along the axis. For N turns, multiply by N.\n" +
        "- **At the centre** (x = 0): \\(B = \\dfrac{\\mu_0 I}{2R}\\).\n" +
        "- **Diagram:** the ring with O and P, an element dl at the top, the line r to P, and dB at P split into its two parts.",
      formula: {
        label: "Field on the axis of a circular loop",
        latex: "B = \\frac{\\mu_0 N I R^2}{2(x^2 + R^2)^{3/2}}, \\qquad B_0 = \\frac{\\mu_0 N I}{2R}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of the loop" },
          { symbol: "\\(x\\)", meaning: "distance of P from the centre, along the axis" },
          { symbol: "\\(N\\)", meaning: "number of turns" },
        ],
      },
      authoredExample: {
        prompt: "A coil of 25 turns and radius 9 cm carries 0.4 A. Find the field on its axis at 12 cm from the centre. (\\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m/A)",
        steps: [
          "Given: \\(N = 25\\), \\(R = 0.09\\) m, \\(I = 0.4\\) A, \\(x = 0.12\\) m.",
          "\\(x^2 + R^2 = 0.0144 + 0.0081 = 0.0225\\), so \\((x^2 + R^2)^{3/2} = 0.15^3 = 3.375 \\times 10^{-3}\\).",
          "Substitution: \\(B = \\dfrac{4\\pi \\times 10^{-7} \\times 25 \\times 0.4 \\times 0.0081}{2 \\times 3.375 \\times 10^{-3}}\\).",
          "\\(B = \\dfrac{1.02 \\times 10^{-7}}{6.75 \\times 10^{-3}} = 1.51 \\times 10^{-5}\\) T, along the axis.",
        ],
        answer: "about 1.5 × 10⁻⁵ T",
      },
      selfCheckExample: {
        prompt: "At what distance from the centre of a circular loop of radius R, on its axis, is the field one eighth of its value at the centre?",
        steps: [
          "\\(\\dfrac{B}{B_0} = \\dfrac{R^3}{(x^2 + R^2)^{3/2}} = \\dfrac{1}{8}\\), so \\((x^2 + R^2)^{1/2} = 2R\\).",
          "\\(x^2 + R^2 = 4R^2\\), so \\(x = \\sqrt{3}R\\).",
        ],
        answer: "x = √3 R, about 1.73 R",
      },
      practiceSet: [
        { prompt: "Find the field at the centre of a coil of 40 turns and radius 0.2 m carrying 1 A.", answer: "B = μ₀NI/2R = 4π × 10⁻⁷ × 40 / 0.4 = 1.26 × 10⁻⁴ T" },
        { prompt: "In the derivation for a circular loop, why do the components of dB at right angles to the axis add up to zero?", answer: "For every element there is one diametrically opposite whose sideways part is the same size but points the other way, so the two wipe each other out" },
        { prompt: "How does the field at the centre of a loop change if the current is tripled?", answer: "It becomes three times, since B₀ ∝ I" },
      ],
      pyqExampleId: "0204cb67-0213-4e9a-8df8-8290515c5315",
      traps: [
        {
          title: "Every dB added as it stands",
          body: "Each element's dB points in a different direction. Write that the perpendicular parts cancel in pairs and only the axial parts add; skipping this line costs a step mark.",
        },
        {
          title: "The power 3/2 lost",
          body: "1/r² from the law gives one power of (x² + R²), and cos θ adds a half power. The bottom is (x² + R²)^(3/2), not (x² + R²).",
        },
        {
          title: "No diagram drawn",
          body: "The 2026 question said draw the necessary diagram. Show the ring, P on the axis, dl, r and the two parts of dB, all labelled.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmc-helmholtz",
      name: "Helmholtz coils (old syllabus)",
      intuition:
        "One coil's field is strongest at its centre and falls away along the axis. Put a second, identical coil one radius away with current the same way: just where one coil's field is falling, the other's is rising, and between them the total stays almost flat.",
      definition:
        "Asked on the 2020 paper, set on the old RBSE syllabus; the present NCERT book does not teach Helmholtz coils, so give it less time.\n" +
        "- **What they are:** two identical coaxial circular coils, each of radius R and N turns, placed a distance R apart and carrying equal currents in the SAME direction.\n" +
        "- **Use:** a nearly uniform magnetic field in the region midway between them.\n" +
        "- **Field midway:** each coil is at x = R/2, so \\(B = 2 \\times \\dfrac{\\mu_0 N I R^2}{2(R^2 + R^2/4)^{3/2}} = \\left(\\dfrac{4}{5}\\right)^{3/2}\\dfrac{\\mu_0 N I}{R} = 0.716\\,\\dfrac{\\mu_0 N I}{R}\\).\n" +
        "- **Compared with one coil at its own centre**, \\(B_0 = \\dfrac{\\mu_0 N I}{2R}\\): \\(\\dfrac{B}{B_0} = 2 \\times 0.716 = 1.432\\).\n" +
        "- **Why uniform:** with spacing R, both \\(\\dfrac{dB}{dx}\\) and \\(\\dfrac{d^2B}{dx^2}\\) are zero midway.\n" +
        "- **Graph:** B against distance along the axis. Each coil alone gives a hump; their sum is flat between the coils and falls outside.",
      formula: {
        label: "Field midway between Helmholtz coils",
        latex: "B = \\left(\\frac{4}{5}\\right)^{3/2}\\frac{\\mu_0 N I}{R} = 0.716\\,\\frac{\\mu_0 N I}{R}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of each coil, which is also the distance between them" },
          { symbol: "\\(N\\)", meaning: "number of turns in each coil" },
        ],
      },
      authoredExample: {
        prompt: "A pair of Helmholtz coils has radius 10 cm and 50 turns in each coil, with 2 A in each. Find the field midway between them.",
        steps: [
          "Given: \\(R = 0.1\\) m, \\(N = 50\\), \\(I = 2\\) A.",
          "Formula: \\(B = 0.716\\,\\dfrac{\\mu_0 N I}{R}\\).",
          "Substitution: \\(B = 0.716 \\times \\dfrac{4\\pi \\times 10^{-7} \\times 50 \\times 2}{0.1} = 0.716 \\times 1.257 \\times 10^{-3}\\).",
          "\\(B = 9.0 \\times 10^{-4}\\) T, along the common axis.",
        ],
        answer: "about 9.0 × 10⁻⁴ T",
      },
      selfCheckExample: {
        prompt: "Helmholtz coils of radius 0.2 m have 100 turns each. What current gives a field of \\(4.5 \\times 10^{-4}\\) T midway between them?",
        steps: [
          "\\(I = \\dfrac{BR}{0.716\\,\\mu_0 N} = \\dfrac{4.5 \\times 10^{-4} \\times 0.2}{0.716 \\times 4\\pi \\times 10^{-7} \\times 100}\\).",
          "\\(I = \\dfrac{9 \\times 10^{-5}}{9.0 \\times 10^{-5}} = 1.0\\) A.",
        ],
        answer: "about 1.0 A",
      },
      practiceSet: [
        { prompt: "How far apart are the two coils of a Helmholtz pair placed?", answer: "A distance equal to the radius of each coil" },
        { prompt: "Must the currents in Helmholtz coils flow the same way or opposite ways?", answer: "The same way, so that their fields add between the coils" },
      ],
      pyqExampleId: "481e9e08-fba1-4b87-b3fe-2a74134c5f14",
      traps: [
        {
          title: "Coils one diameter apart",
          body: "The spacing is the RADIUS R, not the diameter. Only at spacing R does the second derivative of B vanish midway.",
        },
        {
          title: "Currents in opposite directions",
          body: "Opposite currents make the two fields cancel midway, giving zero there. Helmholtz coils carry equal currents in the same direction.",
        },
      ],
    },
  ],
};
