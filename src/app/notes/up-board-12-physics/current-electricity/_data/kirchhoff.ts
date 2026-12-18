import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_CE_KIRCHHOFF_NOTE: SubtopicNote = {
  subtopicName: "Kirchhoff's Rules and Wheatstone Bridge",
  title: "Kirchhoff's Rules and Wheatstone Bridge",
  oneLineDefinition:
    "Kirchhoff's junction and loop rules solve any network; the Wheatstone bridge balances when P/Q = R/S, and the metre bridge and potentiometer measure with it.",
  whyItMatters:
    "24 questions, from every paper from 2023 to 2026, half of them in 2023. Kirchhoff's two laws are stated almost every year (2023 twice, 2025 twice, 2026), and seven questions give a network in a figure to solve for currents or a potential difference. The balance condition of the Wheatstone bridge is derived or used seven times (2023 three times, 2024, 2025 three times), including a bridge with a galvanometer of 15 Ω (2023). The metre bridge came in 2023 and 2025, and the potentiometer three times in 2023: its principle, comparing emfs, and the internal resistance of a cell.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppce-kirchhoff-rules",
      name: "Kirchhoff's junction rule and loop rule",
      intuition:
        "Charge does not pile up at a junction, so whatever current flows in must flow out. And going round any closed loop you return to where you started, so the rises and falls of potential on the way must cancel. These two facts are all that is needed to solve any circuit.",
      definition:
        "- **First law (junction rule, current law):** the algebraic sum of the currents meeting at a junction is zero, \\(\\sum I = 0\\): current in = current out. It follows from **conservation of charge**.\n" +
        "- **Second law (loop rule, voltage law):** round any closed loop, the algebraic sum of the emfs equals the algebraic sum of the IR drops, \\(\\sum E = \\sum IR\\). It follows from **conservation of energy**.\n" +
        "- **Signs for the loop rule:** going through a resistor in the direction of the current, the drop is −IR; against it, +IR. Going through a cell from − to +, +E; from + to −, −E.\n" +
        "- A current that comes out negative simply flows the other way.",
      formula: {
        label: "Kirchhoff's laws",
        latex: "\\sum I = 0 \\ \\text{(junction)}, \\qquad \\sum E = \\sum IR \\ \\text{(loop)}",
      },
      authoredExample: {
        prompt: "At a junction, currents of 3 A and 2 A flow in, and a current of 4 A flows out along one wire. Find the current in the only other wire and its direction.",
        steps: [
          "Junction rule: current in = current out.",
          "\\(3 + 2 = 4 + I\\), so \\(I = 1\\) A, flowing out of the junction.",
        ],
        answer: "1 A, out of the junction",
      },
      selfCheckExample: {
        prompt: "Kirchhoff's loop rule follows from the conservation of which quantity?",
        steps: ["Round a closed loop the net change of potential, so of energy per unit charge, is zero."],
        answer: "Energy",
      },
      practiceSet: [
        { prompt: "On which conservation law is Kirchhoff's first law based?", answer: "Conservation of charge" },
        { prompt: "What is the sign of the IR term when you go through a resistor along the current?", answer: "Negative (a fall of potential)" },
      ],
      pyqExampleId: "8575dbd7-9d25-4b6a-ae6f-02a02d9d131f",
      traps: [
        {
          title: "Swapping the conservation laws",
          body: "Junction rule: conservation of CHARGE. Loop rule: conservation of ENERGY. The board asks the basis of each.",
        },
        {
          title: "Changing sign conventions half-way",
          body: "Pick a direction round the loop and keep to it for every resistor and cell in that loop.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-networks",
      name: "Solving a network for branch currents",
      intuition:
        "Give each branch its own unknown current, using the junction rule to keep the number of unknowns small. Then write one loop equation for each independent loop and solve them together.",
      definition:
        "- Mark a current in each branch with an arrow; use the junction rule at once so that a branch shared by two currents carries their sum.\n" +
        "- Write the loop rule for as many independent loops as there are unknowns.\n" +
        "- Solve the simultaneous equations. A negative answer means the current flows opposite to the arrow.\n" +
        "- **Potential difference** between two points: walk from one to the other adding +E or −IR at each element.\n" +
        "- **Capacitor in a d.c. circuit:** in the steady state no current flows through its branch; its charge is CV, with V the potential difference across it.",
      formula: {
        label: "Two loops with a shared branch",
        latex: "E_1 = I_1 r_1 + (I_1 + I_2)R, \\qquad E_2 = I_2 r_2 + (I_1 + I_2)R",
      },
      authoredExample: {
        prompt:
          "Cells of 6 V and 4 V (internal resistance 1 Ω each) are joined in parallel, like terminals together, across a 4 Ω resistor. Find the current in the 4 Ω resistor.",
        steps: [
          "Let \\(I_1\\), \\(I_2\\) come out of the two cells; the 4 Ω carries \\(I_1 + I_2\\).",
          "Loop 1: \\(6 = 1 \\cdot I_1 + 4(I_1 + I_2)\\), so \\(5I_1 + 4I_2 = 6\\).",
          "Loop 2: \\(4 = 1 \\cdot I_2 + 4(I_1 + I_2)\\), so \\(4I_1 + 5I_2 = 4\\).",
          "Solving: \\(I_1 = \\dfrac{14}{9}\\) A, \\(I_2 = -\\dfrac{4}{9}\\) A (the 4 V cell is being charged).",
          "Current in 4 Ω: \\(I_1 + I_2 = \\dfrac{10}{9} = 1.11\\) A.",
        ],
        answer: "1.11 A",
      },
      selfCheckExample: {
        prompt: "In the example above, find the potential difference across the 4 Ω resistor.",
        steps: ["\\(V = 4 \\times \\dfrac{10}{9} = 4.44\\) V."],
        answer: "4.44 V",
      },
      practiceSet: [
        { prompt: "What does a negative value of a branch current mean?", answer: "The current flows opposite to the arrow drawn" },
        { prompt: "How much steady current flows through a capacitor's branch in a d.c. circuit?", answer: "None" },
      ],
      pyqExampleId: "fb215a4c-1d67-4db2-98fd-d8378ed535fb",
      traps: [
        {
          title: "Too many unknowns",
          body: "Apply the junction rule first, so the shared branch carries I₁ + I₂. Giving it a third unknown needs a third equation you may not have.",
        },
        {
          title: "Current through a capacitor",
          body: "In the steady state a capacitor's branch carries no current. Leave it out when finding currents, then use the voltage across it for Q = CV.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-wheatstone",
      name: "The Wheatstone bridge and its balance condition",
      intuition:
        "Four resistors in a diamond, a cell across one diagonal and a galvanometer across the other. When the two middle points are at the same potential no current crosses the galvanometer, and that happens only when the resistances are in proportion.",
      definition:
        "- **Arms:** P (AB), Q (BC), R (AD), S (DC); cell between A and C, galvanometer between B and D. The cell arm and the galvanometer arm are the **conjugate arms**.\n" +
        "- **Balance:** no current in the galvanometer, so B and D are at the same potential.\n" +
        "- **Derivation:** loop ABDA gives \\(I_1P = I_2R\\); loop BCDB gives \\(I_1Q = I_2S\\). Dividing: \\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\).\n" +
        "- At balance the galvanometer arm can be removed, which makes the circuit easy to reduce: (P + Q) in parallel with (R + S).\n" +
        "- The bridge is most sensitive when all four resistances are of the same order.",
      formula: {
        label: "Balance condition",
        latex: "\\frac{P}{Q} = \\frac{R}{S}",
      },
      authoredExample: {
        prompt: "A Wheatstone bridge has P = 4 Ω, Q = 8 Ω and R = 6 Ω. Find S for balance, and the current drawn from a 6 V cell of negligible internal resistance at balance.",
        steps: [
          "\\(S = \\dfrac{QR}{P} = \\dfrac{8 \\times 6}{4} = 12\\ \\Omega\\).",
          "At balance the galvanometer carries nothing: (4 + 8) = 12 Ω in parallel with (6 + 12) = 18 Ω.",
          "\\(R_{eq} = \\dfrac{12 \\times 18}{30} = 7.2\\ \\Omega\\), so \\(I = \\dfrac{6}{7.2} = 0.83\\) A.",
        ],
        answer: "S = 12 Ω; 0.83 A",
      },
      selfCheckExample: {
        prompt: "In a balanced bridge, what is the potential difference across the galvanometer?",
        steps: ["Both its ends are at the same potential."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Which are the conjugate arms of a Wheatstone bridge?", answer: "The cell arm and the galvanometer arm" },
        { prompt: "Does the balance condition change if the cell and galvanometer are interchanged?", answer: "No" },
      ],
      pyqExampleId: "0a3e6c1d-784e-47dc-af55-48248a1a1bf0",
      traps: [
        {
          title: "Pairing the wrong arms",
          body: "Write the ratio with arms that meet at the same end of the galvanometer: P/Q = R/S with P and R both joined at A. Label the figure first.",
        },
        {
          title: "Keeping the galvanometer when it carries nothing",
          body: "At balance the galvanometer arm carries no current, so remove it and reduce the rest as two parallel branches.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-bridge-potentiometer",
      name: "Metre bridge and potentiometer",
      intuition:
        "Both instruments turn length into a measurement. A metre bridge is a Wheatstone bridge with a uniform wire for two of its arms, so the ratio of resistances is the ratio of lengths. A potentiometer balances a cell against a steady fall of potential along a wire, drawing no current from the cell at balance.",
      definition:
        "- **Metre bridge:** balance at length l from end A: \\(\\dfrac{R}{S} = \\dfrac{l}{100 - l}\\) (l in cm).\n" +
        "- **Potentiometer principle:** a steady current through a uniform wire gives a fall of potential proportional to length, \\(V = kl\\), where k is the **potential gradient**.\n" +
        "- At balance no current flows through the cell, so the potentiometer measures the true EMF; a voltmeter draws current and reads less. This makes the potentiometer better.\n" +
        "- **Comparing emfs:** \\(\\dfrac{E_1}{E_2} = \\dfrac{l_1}{l_2}\\).\n" +
        "- **Internal resistance:** balance l₁ with the cell open, l₂ with a resistance R across it: \\(r = R\\left(\\dfrac{l_1}{l_2} - 1\\right)\\).\n" +
        "- A smaller potential gradient makes the balancing length LONGER, so the potentiometer more sensitive.",
      formula: {
        label: "Metre bridge and potentiometer",
        latex: "\\frac{R}{S} = \\frac{l}{100 - l}, \\qquad \\frac{E_1}{E_2} = \\frac{l_1}{l_2}, \\qquad r = R\\left(\\frac{l_1}{l_2} - 1\\right)",
      },
      authoredExample: {
        prompt: "A cell balances at 72 cm on a potentiometer wire. With a 10 Ω resistor across it, the balance moves to 60 cm. Find the internal resistance of the cell.",
        steps: [
          "\\(r = R\\left(\\dfrac{l_1}{l_2} - 1\\right) = 10\\left(\\dfrac{72}{60} - 1\\right)\\).",
          "\\(r = 10 \\times 0.2 = 2\\ \\Omega\\).",
        ],
        answer: "2 Ω",
      },
      selfCheckExample: {
        prompt: "In a metre bridge with 5 Ω in the left gap, the balance point is at 40 cm. Find the resistance in the right gap.",
        steps: ["\\(S = R\\dfrac{100 - l}{l} = 5 \\times \\dfrac{60}{40} = 7.5\\ \\Omega\\)."],
        answer: "7.5 Ω",
      },
      practiceSet: [
        { prompt: "Why is a potentiometer better than a voltmeter for measuring emf?", answer: "At balance it draws no current from the cell" },
        { prompt: "What happens to the balancing length if the potential gradient is decreased?", answer: "It increases" },
      ],
      pyqExampleId: "e317b604-09c2-4afb-9991-2a66fe1b9aa2",
      traps: [
        {
          title: "Shorter length for a smaller gradient",
          body: "V = kl. A smaller k needs a LONGER length to balance the same emf.",
        },
        {
          title: "Measuring l from the wrong end",
          body: "In the metre bridge formula, l is measured from the end next to R. Taking it from the other end swaps the ratio.",
        },
      ],
    },
  ],
};
