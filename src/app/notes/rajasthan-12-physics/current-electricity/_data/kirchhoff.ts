import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_CE_KIRCHHOFF_NOTE: SubtopicNote = {
  subtopicName: "Kirchhoff's Rules and Wheatstone Bridge",
  title: "Kirchhoff's Rules and Wheatstone Bridge",
  oneLineDefinition:
    "Kirchhoff's junction rule (the currents into a junction equal those out of it) rests on conservation of charge, his loop rule (the potential changes round a closed loop add to zero) on conservation of energy; together they give the Wheatstone bridge's balance condition R₂/R₁ = R₄/R₃.",
  whyItMatters:
    "4 questions, from 2023, 2025 and 2026. The Wheatstone bridge's labelled circuit and the balance condition for zero deflection, worked out with Kirchhoff's rules, were asked twice as long answers (2023, and 2025 as Q14). 2025 also set a multiple choice whose circuit hides a balanced bridge, and 2026 a blank on the junction rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpce-junction-and-loop",
      name: "Kirchhoff's junction and loop rules",
      intuition:
        "Charge cannot pile up at a point in a steady circuit, so whatever arrives at a junction each second must leave it. And potential is like height: walk round any closed path and you come back to the height you started from, so the rises and falls cancel.",
      definition:
        "- **Junction rule (first law):** at any junction, the sum of the currents entering equals the sum of the currents leaving. It follows from **conservation of charge**.\n" +
        "- **Loop rule (second law):** the algebraic sum of the changes in potential round any closed loop of resistors and cells is zero, \\(\\sum \\varepsilon = \\sum IR\\). It follows from **conservation of energy**.\n" +
        "- **Signs:** crossing a resistor in the direction of the current, the potential falls by IR; crossing a cell from − to +, it rises by ε.\n" +
        "- Draw an arrow for each unknown current. One that comes out negative flows the other way.",
      formula: {
        label: "Kirchhoff's rules",
        latex: "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\qquad \\sum \\Delta V = 0\\ \\text{round a loop}",
      },
      authoredExample: {
        prompt: "A single loop holds a 6 V cell and a 2 V cell joined to oppose each other, with resistors of 1 Ω and 3 Ω. The cells have negligible internal resistance. Use the loop rule to find the current.",
        steps: [
          "Take the current I in the direction the 6 V cell drives it.",
          "Going round the loop that way: \\(+6 - 2 - 1 \\times I - 3 \\times I = 0\\).",
          "\\(4I = 4\\), so \\(I = 1\\) A, in the direction driven by the 6 V cell.",
        ],
        answer: "1 A",
      },
      selfCheckExample: {
        prompt: "A 10 V cell of negligible internal resistance is joined in a loop with resistors of 3 Ω and 2 Ω. Find the current and the fall of potential across the 3 Ω resistor.",
        steps: [
          "Loop rule: \\(10 - 3I - 2I = 0\\), so \\(I = 2\\) A.",
          "Fall across 3 Ω: \\(2 \\times 3 = 6\\) V.",
        ],
        answer: "2 A; 6 V",
      },
      practiceSet: [
        { prompt: "Kirchhoff's junction rule follows from which conservation law?", answer: "Conservation of charge" },
        { prompt: "Kirchhoff's loop rule follows from which conservation law?", answer: "Conservation of energy" },
        { prompt: "Crossing a resistor R in the direction of a current I, what is the change in potential?", answer: "A fall of IR, written −IR" },
      ],
      pyqExampleId: "ab00fd2c-c617-490c-8a3f-9ef53e17bdb5",
      traps: [
        {
          title: "Charge and energy swapped",
          body: "Junction rule: charge is conserved. Loop rule: energy is conserved. Say the right one with each law.",
        },
        {
          title: "Arrows counted the wrong way",
          body: "On a junction figure, sort the currents by their arrows first: those pointing in go on one side, those pointing out on the other. Only then solve for the unknown.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpce-bridge-null-condition",
      name: "Wheatstone bridge: circuit and balance condition",
      intuition:
        "The bridge splits the current into two paths from A to C. If B on one path and D on the other sit at the same potential, nothing flows across the galvanometer between them. That needs both paths to share out the voltage in the same ratio.",
      definition:
        "- **Circuit (draw and label it):** four resistors R₁, R₂, R₃ and R₄ form a quadrilateral ABCD: R₁ from A to D, R₂ from A to B, R₃ from D to C and R₄ from B to C. A cell is joined across A and C (the **battery arm**), a galvanometer G across B and D (the **galvanometer arm**).\n" +
        "**Balance condition** (board long answer):\n" +
        "- At balance no current flows through G: \\(I_g = 0\\).\n" +
        "- Junction rule at D and B: the current \\(I_1\\) in R₁ flows on through R₃, and \\(I_2\\) in R₂ flows on through R₄.\n" +
        "- Loop rule, loop ADBA: \\(-I_1R_1 + 0 + I_2R_2 = 0\\).\n" +
        "- Loop CBDC: \\(I_2R_4 + 0 - I_1R_3 = 0\\).\n" +
        "- From these, \\(I_1 = \\dfrac{R_2}{R_1}I_2\\) and \\(I_1 = \\dfrac{R_4}{R_3}I_2\\), so \\(\\dfrac{R_2}{R_1} = \\dfrac{R_4}{R_3}\\).\n" +
        "- **Use:** an unknown R₄ is found from \\(R_4 = R_3\\dfrac{R_2}{R_1}\\). The meter bridge works on this principle.\n" +
        "- Any labelling earns the marks if the ratio matches your own figure.",
      formula: {
        label: "Balanced Wheatstone bridge",
        latex: "\\frac{R_2}{R_1} = \\frac{R_4}{R_3}, \\qquad R_4 = R_3\\frac{R_2}{R_1}",
      },
      authoredExample: {
        prompt: "In a Wheatstone bridge R₁ = 4 Ω, R₂ = 10 Ω and R₃ = 6 Ω. Find R₄ for which the galvanometer shows no deflection.",
        steps: [
          "Given: R₁ = 4 Ω, R₂ = 10 Ω, R₃ = 6 Ω.",
          "Formula: \\(R_4 = R_3\\dfrac{R_2}{R_1}\\).",
          "\\(R_4 = 6 \\times \\dfrac{10}{4} = 15\\ \\Omega\\).",
        ],
        answer: "15 Ω",
      },
      selfCheckExample: {
        prompt: "A Wheatstone bridge has R₁ = 3 Ω, R₂ = 9 Ω, R₃ = 5 Ω and R₄ = 15 Ω. Is it balanced?",
        steps: ["\\(\\dfrac{R_2}{R_1} = \\dfrac{9}{3} = 3\\) and \\(\\dfrac{R_4}{R_3} = \\dfrac{15}{5} = 3\\). The ratios are equal, so the bridge is balanced."],
        answer: "Yes, balanced",
      },
      practiceSet: [
        { prompt: "How much current flows through the galvanometer of a balanced Wheatstone bridge?", answer: "None" },
        { prompt: "Name the practical device that uses the Wheatstone bridge principle.", answer: "The meter bridge" },
        { prompt: "Does the balance condition of a Wheatstone bridge depend on the emf of its cell?", answer: "No. It depends only on the four resistances." },
      ],
      pyqExampleId: "1798a9b0-0236-4ced-9b7b-de0ec1d86929",
      traps: [
        {
          title: "Circuit not labelled",
          body: "Both board questions say 'draw' or 'drawing a labelled circuit diagram'. Mark A, B, C, D, the four resistors, the cell with its key, G, and the currents \\(I_1\\) and \\(I_2\\); the loop equations are read off that figure.",
        },
        {
          title: "No line saying the galvanometer current is zero",
          body: "Write \\(I_g = 0\\) before the loop equations. Without it the 0 in each loop has no reason, and the condition has no meaning.",
        },
        {
          title: "Arms paired wrongly",
          body: "Each ratio takes the two resistors that meet at the battery end A, or the two that meet at C. Mixing an arm of one path with the wrong arm of the other gives a false condition.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpce-hidden-balanced-bridge",
      name: "A balanced bridge inside a network",
      intuition:
        "When a circuit looks like a square with a resistor across the middle, check the bridge ratio first. If it balances, the middle resistor carries nothing and can be lifted out, and what is left is two simple paths in parallel.",
      definition:
        "- Spot the shape: two paths from one point to another, with a resistor joining their midpoints.\n" +
        "- Check the ratio of the two resistors on one path against the two on the other, taken in the same order.\n" +
        "- If they match, the middle resistor carries **no current**. Remove it: each path is now a series pair, and the two paths are in parallel.\n" +
        "- If they do not match, the middle resistor carries current and you need Kirchhoff's rules.",
      formula: {
        label: "Balanced bridge in a network",
        latex: "\\frac{P}{Q} = \\frac{R}{S} \\Rightarrow I_{\\text{middle}} = 0, \\qquad R_{eq} = \\frac{(P + Q)(R + S)}{P + Q + R + S}",
      },
      authoredExample: {
        prompt: "One path from A to C has 2 Ω then 4 Ω; the other has 3 Ω then 6 Ω; a 7 Ω resistor joins the two midpoints. A 4.5 V cell of negligible internal resistance is joined across A and C. Find the current from the cell.",
        steps: [
          "Ratio check: \\(\\dfrac{2}{4} = \\dfrac{3}{6} = \\dfrac{1}{2}\\). Balanced, so the 7 Ω resistor carries no current.",
          "Paths: \\(2 + 4 = 6\\ \\Omega\\) and \\(3 + 6 = 9\\ \\Omega\\).",
          "In parallel: \\(R_{eq} = \\dfrac{6 \\times 9}{6 + 9} = 3.6\\ \\Omega\\).",
          "\\(I = \\dfrac{4.5}{3.6} = 1.25\\) A.",
        ],
        answer: "1.25 A",
      },
      selfCheckExample: {
        prompt: "One path from A to C has 1 Ω then 2 Ω; the other has 2 Ω then 4 Ω; a 5 Ω resistor joins the midpoints. Find the resistance between A and C.",
        steps: [
          "\\(\\dfrac{1}{2} = \\dfrac{2}{4}\\): balanced, so the 5 Ω resistor drops out.",
          "Paths of 3 Ω and 6 Ω in parallel: \\(\\dfrac{3 \\times 6}{3 + 6} = 2\\ \\Omega\\).",
        ],
        answer: "2 Ω",
      },
      practiceSet: [
        { prompt: "What current flows through the middle resistor of a balanced bridge network?", answer: "Zero" },
        { prompt: "A bridge network has 6 Ω and 3 Ω on one path and 4 Ω and 2 Ω on the other, in the same order. Is it balanced?", answer: "Yes, since 6/3 = 4/2" },
        { prompt: "In a balanced bridge network, does removing the middle resistor change the total resistance?", answer: "No. It carries no current, so nothing changes." },
      ],
      pyqExampleId: "f8ab305f-6095-4f06-a591-d00fdd47ae34",
      traps: [
        {
          title: "Middle resistor kept in the sum",
          body: "Adding the middle resistor in parallel or series with the others gives a wrong total. Check balance first, then drop it.",
        },
        {
          title: "Parallel paths added",
          body: "After removing the middle resistor, the two paths are in PARALLEL. Adding the path resistances gives a total far too large.",
        },
      ],
    },
  ],
};
