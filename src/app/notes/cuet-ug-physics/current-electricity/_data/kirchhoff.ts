import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_CE_KIRCHHOFF_NOTE: SubtopicNote = {
  subtopicName: "Kirchhoff's Rules and Wheatstone Bridge",
  title: "Kirchhoff's Rules and the Wheatstone Bridge",
  oneLineDefinition:
    "The junction and loop rules for any network, symmetry that tells you which resistors carry no current, and the balanced Wheatstone bridge.",
  whyItMatters:
    "This page has 4 questions. In 2023 a symmetric network drawn in a figure had two resistors carrying no current, and a match-the-list paired the metre bridge with finding an unknown resistance. In 2024 a shunt had to balance a bridge, and in 2026 swapping two arms gave two balancing values whose geometric mean was the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpce-kirchhoff",
      name: "Kirchhoff's junction rule and loop rule",
      intuition:
        "Charge cannot pile up at a junction, so whatever current flows in must flow out. And potential is like height: walk round any closed loop and you come back to where you started, so the rises and falls add to zero. These two rules solve any network. Before using them, look for symmetry: two points that are mirror images in the circuit sit at the same potential, so a resistor joining them carries no current and can be removed.",
      definition:
        "- **Junction rule** (conservation of charge): the sum of currents entering a junction equals the sum leaving.\n" +
        "- **Loop rule** (conservation of energy): around any closed loop, the algebraic sum of emfs equals the sum of the IR drops, \\(\\sum \\varepsilon = \\sum IR\\).\n" +
        "- Signs: going through a resistor along the current, the potential falls by IR; going from the negative to the positive terminal of a cell, it rises by ε.\n" +
        "- Symmetry: a resistor joining two points at the same potential carries no current; drop it and reduce what remains.",
      formula: {
        label: "Kirchhoff's rules",
        latex: "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\qquad \\sum \\varepsilon = \\sum IR \\ \\text{(round a closed loop)}",
      },
      authoredExample: {
        prompt:
          "A 6 V cell in series with 2 Ω and a 4 V cell in series with 2 Ω are joined in parallel (positive terminals on the same side) across a 1 Ω resistor. The cells have no internal resistance. Find the current from each cell and through the 1 Ω.",
        steps: [
          "Let the 6 V branch carry \\(I_1\\) and the 4 V branch \\(I_2\\); the 1 Ω carries \\(I_1 + I_2\\) (junction rule).",
          "Loop through the 6 V branch and the 1 Ω: \\(6 = 2I_1 + 1(I_1 + I_2)\\), so \\(3I_1 + I_2 = 6\\).",
          "Loop through the 4 V branch and the 1 Ω: \\(4 = 2I_2 + 1(I_1 + I_2)\\), so \\(I_1 + 3I_2 = 4\\).",
          "From the first, \\(I_2 = 6 - 3I_1\\); then \\(I_1 + 18 - 9I_1 = 4\\), so \\(I_1 = 1.75\\ \\text{A}\\) and \\(I_2 = 0.75\\ \\text{A}\\).",
          "Through the 1 Ω: \\(1.75 + 0.75 = 2.5\\ \\text{A}\\).",
        ],
        answer: "1.75 A from the 6 V cell, 0.75 A from the 4 V cell, 2.5 A through the 1 Ω",
      },
      selfCheckExample: {
        prompt:
          "Four 4 Ω resistors form a square ABCD, and a fifth 4 Ω resistor joins B and D. Find the resistance between A and C.",
        steps: [
          "By symmetry B and D are at the same potential, so the 4 Ω along BD carries no current: remove it.",
          "Path ABC is 8 Ω and path ADC is 8 Ω, in parallel: \\(\\dfrac{8}{2} = 4\\ \\Omega\\).",
        ],
        answer: "4 Ω",
      },
      practiceSet: [
        { prompt: "Currents of 3 A and 2 A enter a junction and one wire leaves it. What current does that wire carry?", answer: "5 A" },
        { prompt: "Kirchhoff's loop rule follows from the conservation of which quantity?", answer: "Energy" },
        { prompt: "Kirchhoff's junction rule follows from the conservation of which quantity?", answer: "Charge" },
        { prompt: "What is the sum of the potential changes around any closed loop of a circuit?", answer: "Zero" },
      ],
      pyqExampleId: "5bc62e9e-e2d0-423a-aa4a-dd8c44afc5da",
      traps: [
        {
          title: "Look for symmetry before writing equations",
          body: "If a circuit is the same above and below a line, matching points are at the same potential, and resistors joining them carry no current. Removing them often turns a hard network into series and parallel.",
        },
        {
          title: "Keep one sign rule for the whole loop",
          body: "A resistor crossed against your assumed current gives +IR, not −IR. Mixing directions halfway round a loop is the usual source of a wrong answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpce-wheatstone",
      name: "The Wheatstone bridge and its balance condition",
      intuition:
        "A Wheatstone bridge is four resistors in a diamond with a galvanometer across the middle. When the ratio of the two left arms equals the ratio of the two right arms, the two middle points are at the same potential and the galvanometer reads zero. Then one unknown resistance follows from the other three.",
      definition:
        "- Balance: \\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\), and the galvanometer carries no current.\n" +
        "- Balance does not depend on the cell's emf, and stays if the cell and the galvanometer are interchanged.\n" +
        "- To bring an arm S down to a needed value S', shunt it with x: \\(\\dfrac{Sx}{S + x} = S'\\).\n" +
        "- If P and Q are swapped and R is re-balanced: \\(\\dfrac{P}{Q} = \\dfrac{R_1}{S}\\) and \\(\\dfrac{Q}{P} = \\dfrac{R_2}{S}\\). Multiplying gives \\(S = \\sqrt{R_1R_2}\\).\n" +
        "- The metre bridge is a Wheatstone bridge with a 100 cm wire as two arms: \\(X = R\\dfrac{100 - l}{l}\\) for the unknown in the right gap, with balance at l cm from the left end. It is no longer in the present NCERT book, but CUET named it in a 2023 match-the-list.",
      formula: {
        label: "Balanced bridge",
        latex: "\\frac{P}{Q} = \\frac{R}{S}, \\qquad S = \\sqrt{R_1 R_2} \\ \\text{(arms P and Q swapped)}",
      },
      authoredExample: {
        prompt: "In a Wheatstone bridge P = 10 Ω, Q = 20 Ω and R = 15 Ω. What value of S balances it?",
        steps: ["\\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\), so \\(S = \\dfrac{RQ}{P} = \\dfrac{15 \\times 20}{10} = 30\\ \\Omega\\)."],
        answer: "30 Ω",
      },
      selfCheckExample: {
        prompt:
          "In a metre bridge a 6 Ω resistor is in the left gap and an unknown in the right gap. The balance point is 40 cm from the left end. Find the unknown.",
        steps: [
          "\\(\\dfrac{6}{X} = \\dfrac{40}{100 - 40} = \\dfrac{40}{60}\\).",
          "\\(X = 6 \\times \\dfrac{60}{40} = 9\\ \\Omega\\).",
        ],
        answer: "9 Ω",
      },
      practiceSet: [
        { prompt: "What current flows through the galvanometer of a balanced Wheatstone bridge?", answer: "Zero" },
        { prompt: "A 6 Ω arm must act as 3 Ω to balance a bridge. What shunt is needed across it?", answer: "6 Ω" },
        { prompt: "Does the balance of a Wheatstone bridge change if the cell's emf is doubled?", answer: "No" },
        { prompt: "The cell and galvanometer of a balanced bridge are interchanged. Is it still balanced?", answer: "Yes" },
      ],
      pyqExampleId: "0515a236-3cab-4d74-8099-6e3ac670e699",
      traps: [
        {
          title: "A shunt lowers resistance",
          body: "A resistor across an arm is in parallel with it, so it can only make that arm smaller. If the arm is too small for balance, a shunt cannot help; it needs a resistor in series.",
        },
        {
          title: "Swapped arms give a geometric mean",
          body: "When interchanging P and Q gives two balancing values, the fixed arm is the geometric mean \\(\\sqrt{R_1R_2}\\), slightly less than their average.",
        },
      ],
    },
  ],
};
