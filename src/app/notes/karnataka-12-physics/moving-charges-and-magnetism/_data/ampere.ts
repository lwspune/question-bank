import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MC_AMPERE_NOTE: SubtopicNote = {
  subtopicName: "Ampere's Circuital Law and the Solenoid",
  title: "Ampere's Circuital Law and the Solenoid",
  oneLineDefinition:
    "Ampere's circuital law says the line integral of B round any closed loop equals μ₀ times the current the loop encloses; with symmetry it gives B = μ₀I/2πr for a long straight wire, zero inside a hollow pipe of current, and B = μ₀nI inside a long solenoid.",
  whyItMatters:
    "2 questions. A 2024 MCQ asked the field inside a long thin walled pipe carrying current along its length (zero everywhere inside), and a 2026 Exam 1 short answer (2 marks) asked a numerical on the field near a long straight wire. The solenoid itself was not asked on its own, but μ₀nI turned up in the 2025 matching MCQ on the Biot-Savart page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmc-circuital-law",
      name: "Ampere's circuital law and the Amperian loop",
      intuition:
        "Walk round any closed path in a magnetic field and keep adding up the part of B along each step. Ampere's law says the total depends only on how much current threads through your path, not on its shape. Pick a path where B is the same all round, and the field drops straight out.",
      definition:
        "- **Statement:** \\(\\displaystyle\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e\\), where \\(I_e\\) is the net current enclosed by the closed loop.\n" +
        "- **Sign of the current:** curl the fingers of the right hand along the direction you go round the loop; current along the thumb counts positive, current the other way negative.\n" +
        "- **Amperian loop:** choose a loop on which B is either tangential with a constant size, or at right angles to the loop, or zero. Then \\(BL = \\mu_0 I_e\\), L being the length of the useful part.\n" +
        "- **Long straight wire:** a circle of radius r round it gives \\(B \\cdot 2\\pi r = \\mu_0 I\\).\n" +
        "- **Inside a long solid wire** of radius a with current spread evenly, at r less than a: \\(I_e = I\\dfrac{r^2}{a^2}\\), so \\(B = \\dfrac{\\mu_0 I r}{2\\pi a^2}\\), growing in step with r.\n" +
        "- **Inside a hollow pipe** with current along its wall: a coaxial loop inside encloses no current, and B is the same all round it, so B = 0.\n" +
        "- Ampere's law says nothing new beyond the Biot-Savart law; it is the easier tool when the current has symmetry.",
      formula: {
        label: "Ampere's circuital law",
        latex: "\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e",
        symbols: [
          { symbol: "\\(I_e\\)", meaning: "net current enclosed by the closed loop" },
          { symbol: "\\(d\\vec{l}\\)", meaning: "a small step along the closed loop" },
        ],
      },
      authoredExample: {
        prompt: "A long solid wire of radius 2 cm carries 8 A spread evenly over its cross-section. Find the field at 1 cm from its axis.",
        steps: [
          "Given: \\(a = 0.02\\) m, \\(I = 8\\) A, \\(r = 0.01\\) m (inside the wire).",
          "Current enclosed by a circle of radius r: \\(I_e = I\\dfrac{r^2}{a^2} = 8 \\times \\dfrac{10^{-4}}{4 \\times 10^{-4}} = 2\\) A.",
          "Ampere's law: \\(B \\cdot 2\\pi r = \\mu_0 I_e\\), so \\(B = \\dfrac{\\mu_0 I_e}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times 2}{0.01}\\).",
          "\\(B = 4 \\times 10^{-5}\\) T.",
        ],
        answer: "4 × 10⁻⁵ T",
      },
      selfCheckExample: {
        prompt: "A closed loop encloses two wires: one carries 6 A upward through the loop and the other 2 A downward. Find the line integral of B round the loop, the upward current counting positive.",
        steps: [
          "Net enclosed current \\(I_e = 6 - 2 = 4\\) A.",
          "\\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_e = 4\\pi \\times 10^{-7} \\times 4 = 5.03 \\times 10^{-6}\\) T m.",
        ],
        answer: "about 5.0 × 10⁻⁶ T m",
      },
      practiceSet: [
        { prompt: "State Ampere's circuital law in words.", answer: "The line integral of the magnetic field round any closed loop equals μ₀ times the net current enclosed by the loop" },
        { prompt: "For a long straight wire, why is Ampere's law easier to use than the Biot-Savart law?", answer: "The field has cylindrical symmetry: B has the same size all round a circle centred on the wire, so B comes straight out of B × 2πr = μ₀I" },
        { prompt: "Inside a long solid wire with current spread evenly, how does B change as you move out from the axis to the surface?", answer: "It grows in proportion to r, from zero on the axis to μ₀I/2πa at the surface" },
      ],
      pyqExampleId: "5b6ac711-0593-453c-b533-58cd45905557",
      traps: [
        {
          title: "Zero integral read as zero field",
          body: "A zero line integral means zero field only when symmetry makes B the same size all round the loop. Inside a pipe it does; for a lopsided loop it need not.",
        },
        {
          title: "Pipe field taken as a non-zero constant",
          body: "All the current runs in the wall, so a loop inside encloses none. The field is zero at every point inside, not a constant value and not zero on the axis only.",
        },
        {
          title: "Total current instead of the enclosed current",
          body: "\\(I_e\\) is only the current threading the loop, with signs. Inside a solid wire it is a fraction of the whole current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapmc-straight-wire",
      name: "Field near a long straight wire",
      intuition:
        "Round a long straight wire the field lines are circles, like ripples round a stick pushed into water. The nearer you are, the stronger the field: halve the distance and the field doubles.",
      definition:
        "- **Field:** \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\) at a distance r from a long straight wire carrying current I.\n" +
        "- **Shortcut:** \\(\\dfrac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}\\) T m/A, so \\(B = \\dfrac{2 \\times 10^{-7} I}{r}\\).\n" +
        "- **Field lines:** circles centred on the wire, in planes at right angles to it.\n" +
        "- **Direction:** right-hand thumb rule: grasp the wire with the thumb along the current; the curled fingers show the direction of B.\n" +
        "- **Unit check:** I in ampere and r in metre give B in tesla. Change centimetres to metres first.",
      formula: {
        label: "Long straight wire",
        latex: "B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{2 \\times 10^{-7}\\, I}{r}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "distance of the point from the wire, in metre" },
        ],
      },
      authoredExample: {
        prompt: "A long straight wire carries 15 A. Find the magnetic field at a point 3 cm from it.",
        steps: [
          "Given: \\(I = 15\\) A, \\(r = 3\\) cm \\(= 0.03\\) m.",
          "Formula: \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\).",
          "\\(B = \\dfrac{4\\pi \\times 10^{-7} \\times 15}{2\\pi \\times 0.03} = \\dfrac{2 \\times 10^{-7} \\times 15}{0.03}\\).",
          "\\(B = 1 \\times 10^{-4}\\) T.",
        ],
        answer: "1 × 10⁻⁴ T",
      },
      selfCheckExample: {
        prompt: "At what distance from a long straight wire carrying 20 A is the magnetic field \\(8 \\times 10^{-6}\\) T?",
        steps: [
          "\\(r = \\dfrac{\\mu_0 I}{2\\pi B} = \\dfrac{2 \\times 10^{-7} \\times 20}{8 \\times 10^{-6}}\\).",
          "\\(r = \\dfrac{4 \\times 10^{-6}}{8 \\times 10^{-6}} = 0.5\\) m.",
        ],
        answer: "0.5 m",
      },
      practiceSet: [
        { prompt: "The distance from a long straight wire is tripled. What happens to the magnetic field?", answer: "It becomes one third, since B ∝ 1/r" },
        { prompt: "What shape are the magnetic field lines round a long straight wire?", answer: "Concentric circles centred on the wire, in planes at right angles to it" },
        { prompt: "A long vertical wire carries current upward. Seen from above, which way do the field lines circle?", answer: "Anticlockwise (right-hand thumb rule with the thumb pointing up, towards you)" },
      ],
      pyqExampleId: "97fc5c3a-194e-415e-a380-c6ed1f10c6a7",
      traps: [
        {
          title: "4π left in the bottom",
          body: "The straight wire formula has 2πr below μ₀I. Using 4πr (from μ₀/4π in the Biot-Savart law) halves the answer.",
        },
        {
          title: "Distance left in centimetres",
          body: "Put r in metres before you divide. A distance in cm makes the field 100 times too small.",
        },
        {
          title: "Answer without a unit",
          body: "End the 2-mark numerical with the field in tesla. A correct number with no unit loses the last mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapmc-solenoid-inside",
      name: "Field inside a long solenoid",
      intuition:
        "A solenoid is a long spring of wire. Inside, the fields of all its turns line up and add into one strong, even field along the axis; outside, they nearly cancel. Pack more turns into each metre, or send more current, and the inside field grows.",
      definition:
        "- **Solenoid:** a long wire wound in a tight helix; its length is large compared with its radius.\n" +
        "- **Field inside:** uniform and along the axis; just outside, close to zero.\n" +
        "- **Amperian loop:** a rectangle abcd with side ab of length h inside along the axis and cd outside. Only ab contributes, so \\(Bh = \\mu_0 (nh) I\\).\n" +
        "- **Result:** \\(B = \\mu_0 n I\\), n being the number of turns per unit length. It does not depend on the radius or on the position inside.\n" +
        "- **Direction:** right-hand rule: curl the fingers with the current in the turns; the thumb gives B inside.",
      formula: {
        label: "Long solenoid",
        latex: "B = \\mu_0 n I, \\qquad n = \\frac{N}{L}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "turns per unit length" },
          { symbol: "\\(N,\\ L\\)", meaning: "total turns and length of the solenoid" },
        ],
      },
      authoredExample: {
        prompt: "A solenoid 50 cm long has 400 turns and carries 2 A. Find the magnetic field inside it.",
        steps: [
          "Given: \\(N = 400\\), \\(L = 0.5\\) m, \\(I = 2\\) A, so \\(n = \\dfrac{400}{0.5} = 800\\) per metre.",
          "Formula: \\(B = \\mu_0 n I\\).",
          "\\(B = 4\\pi \\times 10^{-7} \\times 800 \\times 2\\).",
          "\\(B = 2.01 \\times 10^{-3}\\) T, along the axis.",
        ],
        answer: "about 2.0 × 10⁻³ T",
      },
      selfCheckExample: {
        prompt: "A long solenoid has 1500 turns per metre. What current gives a field of \\(3.77 \\times 10^{-3}\\) T inside it?",
        steps: [
          "\\(I = \\dfrac{B}{\\mu_0 n} = \\dfrac{3.77 \\times 10^{-3}}{4\\pi \\times 10^{-7} \\times 1500}\\).",
          "\\(I = \\dfrac{3.77 \\times 10^{-3}}{1.885 \\times 10^{-3}} = 2.0\\) A.",
        ],
        answer: "2.0 A",
      },
      practiceSet: [
        { prompt: "Does the field inside a long solenoid depend on the radius of its turns?", answer: "No. B = μ₀nI has only the turns per metre and the current in it." },
        { prompt: "What is the magnetic field just outside the middle of a long solenoid, nearly?", answer: "Close to zero" },
      ],
      traps: [
        {
          title: "Total turns used for n",
          body: "Divide the total turns by the length in metres first. Using 400 turns as n in a 50 cm solenoid gives a field half the true one.",
        },
        {
          title: "Solenoid formula with 2πr",
          body: "B = μ₀nI has no distance in it at all. A 2πr or 2R below it belongs to a wire or a loop.",
        },
      ],
    },
  ],
};
