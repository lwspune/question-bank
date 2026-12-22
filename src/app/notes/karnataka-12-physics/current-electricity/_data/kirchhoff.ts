import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_CE_KIRCHHOFF_NOTE: SubtopicNote = {
  subtopicName: "Kirchhoff's Rules and Wheatstone Bridge",
  title: "Kirchhoff's Rules and Wheatstone Bridge",
  oneLineDefinition:
    "Kirchhoff's junction rule (current in equals current out) and loop rule (the changes of potential round a closed loop add to zero) solve any network; applied to the Wheatstone bridge with no galvanometer current they give the balance condition R₁/R₂ = R₃/R₄.",
  whyItMatters:
    "4 questions. 2024 set a 5-mark numerical: the galvanometer current in an unbalanced bridge network, solved with Kirchhoff's rules. 2025 asked the balance condition of the Wheatstone bridge from Kirchhoff's rules (5 marks). Both 2026 papers had an MCQ on the balanced bridge: two statements to judge in March, and when a bridge is balanced in April.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapce-kirchhoff-network",
      name: "Kirchhoff's rules for a network",
      intuition:
        "With steady currents, charge never piles up at a junction, so what flows in must flow out. And potential depends only on the point, so a walk round any closed loop that ends where it began adds up to no change at all. Those two facts give enough equations for every current.",
      definition:
        "- **Junction rule:** at any junction, the sum of the currents entering equals the sum of the currents leaving. It follows from conservation of charge.\n" +
        "- **Loop rule:** the algebraic sum of the changes in potential round any closed loop of resistors and cells is zero. It follows from conservation of energy.\n" +
        "- **Signs:** going through a resistor along the current, the potential falls by IR; going through a cell from its negative to its positive terminal, it rises by ε.\n" +
        "- **Method:** mark a current with an arrow in every branch, use the junction rule to cut down the unknowns, write one loop equation for each independent loop, and solve.\n" +
        "- A current that comes out negative flows opposite to its arrow; keep the arrow and report the true direction.\n" +
        "- In an unbalanced bridge, the galvanometer current is the difference of the potentials of its two ends divided by its resistance.",
      formula: {
        label: "Kirchhoff's rules",
        latex: "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\qquad \\sum \\Delta V = 0\\ \\text{round a closed loop}",
      },
      authoredExample: {
        prompt: "Two cells, 12 V in series with 2 Ω and 4 V in series with 1 Ω (both cells with negligible internal resistance), are joined in parallel between two points X and Y, positive terminals towards X. A 2 Ω resistor is also joined between X and Y. Find the current in each branch.",
        steps: [
          "Let \\(I_1\\) flow out of the 12 V cell towards X, \\(I_2\\) out of the 4 V cell towards X, and \\(I_3\\) from X to Y through the 2 Ω resistor.",
          "Junction rule at X: \\(I_3 = I_1 + I_2\\).",
          "Loop through the 12 V branch and the resistor XY: \\(12 - 2I_1 - 2I_3 = 0\\), so \\(I_1 = 6 - I_3\\).",
          "Loop through the 4 V branch and the resistor XY: \\(4 - 1 \\cdot I_2 - 2I_3 = 0\\), so \\(I_2 = 4 - 2I_3\\).",
          "Then \\(I_3 = (6 - I_3) + (4 - 2I_3)\\), so \\(4I_3 = 10\\) and \\(I_3 = 2.5\\) A.",
          "\\(I_1 = 6 - 2.5 = 3.5\\) A and \\(I_2 = 4 - 5 = -1\\) A.",
          "\\(I_2\\) is negative: 1 A flows into the 4 V cell at its positive terminal, so the 12 V cell is charging it.",
        ],
        answer: "3.5 A from the 12 V cell, 1 A into the 4 V cell, 2.5 A through the resistor",
      },
      selfCheckExample: {
        prompt: "A single loop has a 9 V cell and a 3 V cell joined so that they oppose each other, with resistors of 2 Ω and 4 Ω (cells of negligible internal resistance). Use the loop rule to find the current.",
        steps: [
          "Going round in the direction the 9 V cell drives: \\(+9 - 3 - 2I - 4I = 0\\).",
          "\\(6I = 6\\), so \\(I = 1\\) A.",
        ],
        answer: "1 A",
      },
      practiceSet: [
        { prompt: "Kirchhoff's junction rule follows from which conservation law?", answer: "Conservation of charge" },
        { prompt: "Kirchhoff's loop rule follows from which conservation law?", answer: "Conservation of energy" },
        { prompt: "Currents of 2.4 A and 1.1 A flow into a junction and one wire carries 1.5 A out. Find the current in the only other wire, and its direction.", answer: "2 A, flowing out" },
      ],
      pyqExampleId: "72fe868e-504a-4e93-b819-8eb7f0871625",
      traps: [
        {
          title: "Charge and energy swapped",
          body: "The junction rule comes from conservation of CHARGE, the loop rule from conservation of ENERGY. The reasons are asked as often as the rules.",
        },
        {
          title: "Signs mixed round a loop",
          body: "Choose one direction round each loop and keep to it: minus IR through a resistor along the current, plus ε through a cell from − to +. One flipped sign spoils every current.",
        },
        {
          title: "A negative current 'corrected'",
          body: "A negative answer is not a mistake: it means the current flows against the arrow. Say so in words; do not redraw and re-solve.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapce-wheatstone-balance",
      name: "Wheatstone bridge: balance condition from Kirchhoff's rules",
      intuition:
        "The bridge gives the current two paths from A to C. If B on one path and D on the other sit at the same potential, nothing flows across the galvanometer between them. That happens only when both paths split the voltage in the same ratio.",
      definition:
        "- **Circuit:** four resistances \\(R_1\\) (AB), \\(R_2\\) (BC), \\(R_3\\) (AD) and \\(R_4\\) (DC); a cell across A and C; a galvanometer G across B and D.\n" +
        "**Derivation** (board long answer, asked in 2025):\n" +
        "- At balance \\(I_g = 0\\). By the junction rule at B and D, the current \\(I_1\\) in AB flows on through BC, and \\(I_2\\) in AD flows on through DC.\n" +
        "- Loop ABDA: \\(-I_1R_1 + 0 + I_2R_3 = 0\\), so \\(I_1R_1 = I_2R_3\\).\n" +
        "- Loop BCDB: \\(-I_1R_2 + I_2R_4 + 0 = 0\\), so \\(I_1R_2 = I_2R_4\\).\n" +
        "- Dividing the two: \\(\\dfrac{R_1}{R_2} = \\dfrac{R_3}{R_4}\\), which is the same as NCERT's \\(\\dfrac{R_2}{R_1} = \\dfrac{R_4}{R_3}\\).\n" +
        "- **Use:** finding an unknown resistance from three known ones, \\(R_4 = \\dfrac{R_2R_3}{R_1}\\).",
      formula: {
        label: "Balanced Wheatstone bridge",
        latex: "\\frac{R_1}{R_2} = \\frac{R_3}{R_4}, \\qquad R_4 = \\frac{R_2 R_3}{R_1}",
      },
      authoredExample: {
        prompt: "In a Wheatstone bridge \\(R_1 = 12\\ \\Omega\\) (AB), \\(R_2 = 8\\ \\Omega\\) (BC) and \\(R_3 = 9\\ \\Omega\\) (AD). Find \\(R_4\\) (DC) for which the galvanometer shows no deflection.",
        steps: [
          "At balance \\(\\dfrac{R_1}{R_2} = \\dfrac{R_3}{R_4}\\), so \\(R_4 = \\dfrac{R_2R_3}{R_1}\\).",
          "\\(R_4 = \\dfrac{8 \\times 9}{12} = 6\\ \\Omega\\).",
        ],
        answer: "6 Ω",
      },
      selfCheckExample: {
        prompt: "A Wheatstone bridge has \\(R_1 = 4\\ \\Omega\\), \\(R_2 = 10\\ \\Omega\\), \\(R_3 = 6\\ \\Omega\\) and \\(R_4 = 15\\ \\Omega\\). Is it balanced?",
        steps: ["\\(\\dfrac{R_1}{R_2} = 0.4\\) and \\(\\dfrac{R_3}{R_4} = 0.4\\). The ratios are equal, so it is balanced."],
        answer: "Yes, balanced",
      },
      practiceSet: [
        { prompt: "In a balanced bridge, what can you say about the potentials of B and D?", answer: "They are equal" },
        { prompt: "Give one use of the Wheatstone bridge.", answer: "Measuring an unknown resistance" },
      ],
      pyqExampleId: "afcb909f-5a96-4a31-8542-bd7f0459764e",
      traps: [
        {
          title: "No labelled figure",
          body: "Draw the bridge ABCD with the four resistances, the cell across A and C, G across B and D, and \\(I_1\\), \\(I_2\\) marked. The loop equations only make sense on that figure.",
        },
        {
          title: "Balance line skipped",
          body: "Start with \\(I_g = 0\\) and say why the same \\(I_1\\) and \\(I_2\\) flow on. Without that line the two loop equations have no reason.",
        },
        {
          title: "Arms paired wrongly",
          body: "The condition pairs the arms that meet at B (R₁ with R₂) against those that meet at D (R₃ with R₄). Writing R₁/R₄ = R₂/R₃ pairs them wrongly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapce-bridge-statements",
      name: "True and false about a balanced bridge",
      intuition:
        "The balance condition is a ratio of four resistances and nothing else. Anything that leaves those ratios alone, such as a different cell or swapping the cell and the galvanometer, leaves the bridge balanced.",
      definition:
        "- **Balanced** means the two ends of the galvanometer are at the same potential, so **no current** flows through it.\n" +
        "- The condition \\(\\dfrac{R_1}{R_2} = \\dfrac{R_3}{R_4}\\) is the same as \\(R_1R_4 = R_2R_3\\). Swapping the cell and the galvanometer gives the same product condition, so the bridge stays balanced.\n" +
        "- The condition has no emf in it, so changing the cell does not upset the balance.\n" +
        "- The four resistances need **not** be equal; only the ratios must match.",
      table: {
        columns: ["Statement about a balanced bridge", "True or false", "Reason"],
        rows: [
          {
            cells: ["The galvanometer current is zero", "True", "Its two ends are at the same potential"],
            noteAmber: "Board 2026 (April) asked when a Wheatstone bridge is balanced: when the galvanometer current is zero.",
            pyqExampleId: "b271b261-ec07-48f3-ba67-15fc30a8be9c",
          },
          {
            cells: ["It stays balanced when the cell and galvanometer are swapped", "True", "The condition R₁R₄ = R₂R₃ is unchanged"],
            noteAmber: "Board 2026 (March) set two statements on a balanced bridge to judge.",
            pyqExampleId: "097cee76-ac53-45b2-acdd-c0db36e2039e",
          },
          { cells: ["All four resistances must be equal", "False", "Only the ratios must be equal"] },
          { cells: ["The p.d. across the galvanometer is zero", "True", "No current, no drop across it"] },
          { cells: ["A cell of larger emf upsets the balance", "False", "The condition has no emf in it"] },
        ],
      },
      practiceSet: [
        { prompt: "A balanced bridge has R₁ = R₂. What must be true of R₃ and R₄?", answer: "R₃ = R₄" },
        { prompt: "The cell of a balanced bridge is replaced by one of twice the emf. Does the galvanometer now deflect?", answer: "No. The balance condition does not depend on the emf." },
      ],
      pyqExampleId: "097cee76-ac53-45b2-acdd-c0db36e2039e",
      traps: [
        {
          title: "'All four equal' picked",
          body: "Equal resistances do balance a bridge, but they are not needed: 12, 8, 9 and 6 Ω balance it too. Balance means only that the ratios match.",
        },
        {
          title: "Swapping taken to spoil the balance",
          body: "Interchanging the cell and the galvanometer leaves R₁R₄ = R₂R₃ as it was, so the galvanometer still reads zero. The statement that says so is true.",
        },
      ],
    },
  ],
};
