import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_MC_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field of Currents: Biot-Savart and Ampere's Laws",
  title: "Magnetic Field of Currents: Biot-Savart and Ampere's Laws",
  oneLineDefinition:
    "The field of a small current element, a long straight wire, a circular loop or part of one, and a long solenoid.",
  whyItMatters:
    "This page has 5 questions, all from 2024 on. Three use the Biot-Savart law: the field of a small element, and the field at the centre of a loop made of arcs (two semicircles carrying different currents, and three quarters of a circle). Two find the field inside a solenoid or the current that gives a field.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpmc-biot-savart",
      name: "Biot-Savart law: wires, loops and arcs",
      intuition:
        "Each small piece of current makes a little field that is strongest at right angles to the piece and zero straight ahead of it. Adding up the pieces gives the field of a whole wire or loop. At the centre of a loop every piece is at the same distance and adds in the same direction, so an arc gives just its fraction of the full loop.",
      definition:
        "- Element: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\,\\sin\\theta}{r^{2}}\\), with \\(\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\) T m/A. Zero along the line of the element (θ = 0).\n" +
        "- Long straight wire, distance d: \\(B = \\dfrac{\\mu_0 I}{2\\pi d}\\); field lines are circles round the wire (**right-hand thumb rule**).\n" +
        "- Centre of a circular loop of radius R: \\(B = \\dfrac{\\mu_0 I}{2R}\\); N turns multiply it by N.\n" +
        "- An arc subtending angle φ at the centre: \\(B = \\dfrac{\\mu_0 I}{2R}\\cdot\\dfrac{\\varphi}{2\\pi}\\). A semicircle gives \\(\\dfrac{\\mu_0 I}{4R}\\).\n" +
        "- A straight lead pointing at the centre adds nothing there.\n" +
        "- Direction at the centre: anticlockwise current gives a field out of the page, clockwise into it.",
      formula: {
        label: "Field of currents",
        latex: "dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^{2}}, \\qquad B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi d}, \\qquad B_{\\text{loop}} = \\frac{\\mu_0 I}{2R}",
      },
      authoredExample: {
        prompt: "A long straight wire carries 5 A. Find the field 0.2 m from it.",
        steps: ["\\(B = \\dfrac{\\mu_0 I}{2\\pi d} = \\dfrac{2 \\times 10^{-7} \\times 5}{0.2} = 5 \\times 10^{-6}\\ \\text{T}\\)."],
        answer: "\\(5 \\times 10^{-6}\\) T",
      },
      selfCheckExample: {
        prompt: "A wire bent into a semicircle of radius 0.05 m carries 2 A. Find the field at its centre (take π = 3.14).",
        steps: ["\\(B = \\dfrac{\\mu_0 I}{4R} = \\dfrac{4\\pi \\times 10^{-7} \\times 2}{0.2} = 1.26 \\times 10^{-5}\\ \\text{T}\\)."],
        answer: "\\(1.26 \\times 10^{-5}\\) T",
      },
      practiceSet: [
        { prompt: "What is the field of a current element at a point on its own line?", answer: "Zero" },
        { prompt: "The current in a circular loop is doubled and its radius halved. By what factor does the field at the centre change?", answer: "4 times" },
        { prompt: "What fraction of a full loop's centre field does a quarter circle give?", answer: "One quarter" },
        { prompt: "What is the shape of the field lines round a long straight wire?", answer: "Circles centred on the wire" },
      ],
      pyqExampleId: "1b8aa950-18fc-4941-96b9-039efac0e4d7",
      traps: [
        {
          title: "Wire field has 2π, loop field does not",
          body: "A straight wire gives \\(\\mu_0 I/2\\pi d\\), the centre of a loop \\(\\mu_0 I/2R\\). Writing π into the loop formula, or leaving it out of the wire, is a frequent wrong option.",
        },
        {
          title: "Arcs at one centre can cancel",
          body: "When two arcs meet at a centre, find each one's direction first. Currents that circle opposite ways give opposite fields, so subtract them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpmc-solenoid",
      name: "Ampere's law and the solenoid",
      intuition:
        "Ampere's law says that adding up B along a closed loop gives μ₀ times the current threading it. For a long solenoid the field inside is uniform along the axis and almost zero outside, so it depends only on how tightly the turns are packed, not on the solenoid's radius.",
      definition:
        "- **Ampere's circuital law**: \\(\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{\\text{enclosed}}\\).\n" +
        "- Long solenoid: \\(B = \\mu_0 n I\\), where \\(n = \\dfrac{N}{L}\\) is turns per METRE.\n" +
        "- At either end of a long solenoid the field is half the middle value.\n" +
        "- Toroid of mean radius r: \\(B = \\dfrac{\\mu_0 N I}{2\\pi r}\\) inside, zero outside.\n" +
        "- A soft-iron core multiplies the field by its relative permeability.",
      formula: {
        label: "Solenoid",
        latex: "B = \\mu_0 n I, \\qquad n = \\frac{N}{L}",
      },
      authoredExample: {
        prompt: "A solenoid 0.4 m long has 1000 turns and carries 2 A. Find the field inside it.",
        steps: [
          "\\(n = \\dfrac{1000}{0.4} = 2500\\ \\text{m}^{-1}\\).",
          "\\(B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times 2500 \\times 2 = 6.28 \\times 10^{-3}\\ \\text{T}\\).",
        ],
        answer: "\\(6.28 \\times 10^{-3}\\) T",
      },
      selfCheckExample: {
        prompt: "A solenoid is stretched to twice its length with the same number of turns and current. What happens to the field inside?",
        steps: ["n = N/L halves, so \\(B = \\mu_0 nI\\) halves."],
        answer: "It halves",
      },
      practiceSet: [
        { prompt: "Does the field inside a long solenoid depend on its radius?", answer: "No" },
        { prompt: "How does the field at the end of a long solenoid compare with the middle?", answer: "It is half" },
        { prompt: "What is the field outside an ideal toroid?", answer: "Zero" },
        { prompt: "In B = μ₀nI, what is n?", answer: "Number of turns per metre" },
      ],
      pyqExampleId: "e9609704-0de6-4864-af2f-bc89713587e9",
      traps: [
        {
          title: "n is per metre, not the total",
          body: "Divide the turns by the length in METRES first. Using N itself, or a length in cm, gives an answer off by a large factor.",
        },
        {
          title: "μ₀ = 4π × 10⁻⁷, not 10⁻⁷",
          body: "\\(10^{-7}\\) is \\(\\mu_0/4\\pi\\), used in Biot-Savart. In \\(\\mu_0 nI\\) the full \\(4\\pi \\times 10^{-7}\\) goes in.",
        },
      ],
    },
  ],
};
