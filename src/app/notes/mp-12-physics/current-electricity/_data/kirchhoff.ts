import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_CE_KIRCHHOFF_NOTE: SubtopicNote = {
  subtopicName: "Kirchhoff's Rules and Wheatstone Bridge",
  title: "Kirchhoff's Rules and Wheatstone Bridge",
  oneLineDefinition:
    "Kirchhoff's junction rule (current in equals current out) comes from conservation of charge and his loop rule (the changes of potential round a closed loop add to zero) from conservation of energy; applied to the Wheatstone bridge they give the balance condition P/Q = R/S.",
  whyItMatters:
    "3 questions, from 2024 and 2025. MP asked which conservation law Kirchhoff's first law follows (2025 MCQ: charge) and the Wheatstone bridge twice: the labelled diagram with the condition for balance (2024, OR), and its principle, circuit, condition and one use (2025, OR).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppce-kirchhoff-laws",
      name: "Kirchhoff's junction and loop rules",
      intuition:
        "In a steady current, charge does not pile up anywhere. So at a junction, whatever flows in each second must flow out. And potential depends only on where you are, so a trip round a closed loop that ends where it began must add up to zero change in potential.",
      definition:
        "- **First law, the junction rule:** at any junction, the sum of the currents entering equals the sum of the currents leaving. It follows from **conservation of charge**: with steady currents, no charge collects at a junction.\n" +
        "- **Second law, the loop rule:** the algebraic sum of the changes in potential around any closed loop of resistors and cells is zero. It follows from **conservation of energy**: a charge carried round the loop comes back to the same potential.\n" +
        "- **Signs:** going through a resistor along the current, the potential falls by IR; going through a cell from its negative to its positive terminal, it rises by ε.\n" +
        "- Mark each current with an arrow. A current that comes out negative flows opposite to its arrow.",
      formula: {
        label: "Kirchhoff's rules",
        latex: "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\qquad \\sum \\Delta V = 0\\ \\text{round a closed loop}",
      },
      authoredExample: {
        prompt: "At a junction, currents of 5 A and 1.5 A flow in along two wires and 4 A flows out along a third. A fourth wire is joined at the same point. Find the current in it and its direction.",
        steps: [
          "Junction rule: current in = current out.",
          "\\(5 + 1.5 = 4 + I\\), so \\(I = 2.5\\) A.",
          "I is positive, so 2.5 A flows OUT of the junction along the fourth wire.",
        ],
        answer: "2.5 A, flowing out",
      },
      selfCheckExample: {
        prompt: "A single loop has a cell of emf 12 V with negligible internal resistance in series with resistors of 2 Ω and 4 Ω. Use the loop rule to find the current.",
        steps: [
          "Going round with the current: \\(+12 - 2I - 4I = 0\\).",
          "\\(6I = 12\\), so \\(I = 2\\) A.",
        ],
        answer: "2 A",
      },
      practiceSet: [
        { prompt: "Kirchhoff's second law follows from which conservation law?", answer: "Conservation of energy" },
        { prompt: "Currents of 2 A, 3 A and 1 A flow into a junction and nothing else flows in. How much current flows out?", answer: "6 A" },
        { prompt: "In a Kirchhoff problem a current comes out as −0.5 A. What does the minus sign mean?", answer: "The current flows opposite to the arrow drawn for it" },
      ],
      pyqExampleId: "48bd6c26-4a61-4251-a9d2-667b94d691bf",
      traps: [
        {
          title: "Charge and energy swapped",
          body: "Junction rule: conservation of CHARGE. Loop rule: conservation of ENERGY. The MCQ on the first law puts 'energy conservation' first to catch the swap.",
        },
        {
          title: "Signs mixed round a loop",
          body: "Pick one direction round the loop and keep to it: \\(-IR\\) across a resistor along the current, \\(+\\varepsilon\\) across a cell from − to +. Mixing the signs gives a wrong current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppce-wheatstone",
      name: "Wheatstone bridge: principle, circuit and balance condition",
      intuition:
        "The bridge has two paths from A to C, side by side. If the points B and D on the two paths are at the same potential, no current crosses the galvanometer between them. That happens only when both paths divide the voltage in the same ratio.",
      definition:
        "- **Circuit (describe it and draw it):** four resistances P (AB), Q (BC), R (AD) and S (DC) form a closed quadrilateral ABCD. A cell with a key is joined across A and C (the battery arm); a galvanometer G is joined across B and D (the galvanometer arm).\n" +
        "- **Principle:** the bridge is balanced, and G shows no deflection, when \\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\).\n" +
        "**Balance condition** (board written answer):\n" +
        "- Let \\(I_1\\) flow through P and \\(I_2\\) through R. At balance \\(I_g = 0\\), so by the junction rule \\(I_1\\) flows on through Q and \\(I_2\\) through S.\n" +
        "- B and D are now at the same potential. Loop ABDA: \\(-I_1P + 0 + I_2R = 0\\), so \\(I_1P = I_2R\\).\n" +
        "- Loop BCDB: \\(-I_1Q + I_2S + 0 = 0\\), so \\(I_1Q = I_2S\\).\n" +
        "- Dividing the two: \\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\).\n" +
        "- **Use:** finding an unknown resistance S, \\(S = \\dfrac{Q}{P}R\\). The metre bridge works on this principle.\n" +
        "- NCERT names the arms R₁, R₂, R₃, R₄ and writes the condition as R₂/R₁ = R₄/R₃. Either labelling is right if it matches your figure.",
      formula: {
        label: "Balanced Wheatstone bridge",
        latex: "\\frac{P}{Q} = \\frac{R}{S}, \\qquad S = \\frac{Q}{P}R",
      },
      authoredExample: {
        prompt: "In a Wheatstone bridge P = 15 Ω, Q = 5 Ω and R = 12 Ω. Find the resistance S of the fourth arm for which the galvanometer shows no deflection.",
        steps: [
          "At balance \\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\), so \\(S = \\dfrac{QR}{P}\\).",
          "\\(S = \\dfrac{5 \\times 12}{15} = 4\\ \\Omega\\).",
        ],
        answer: "4 Ω",
      },
      selfCheckExample: {
        prompt: "A Wheatstone bridge has P = 2 Ω, Q = 6 Ω, R = 3 Ω and S = 9 Ω. Is it balanced?",
        steps: ["\\(\\dfrac{P}{Q} = \\dfrac{2}{6} = \\dfrac{1}{3}\\) and \\(\\dfrac{R}{S} = \\dfrac{3}{9} = \\dfrac{1}{3}\\). The ratios are equal, so it is balanced."],
        answer: "Yes, balanced",
      },
      practiceSet: [
        { prompt: "What current flows through the galvanometer of a balanced Wheatstone bridge?", answer: "None (zero)" },
        { prompt: "Which two points of a balanced bridge are at the same potential?", answer: "The two ends of the galvanometer arm, B and D" },
        { prompt: "Give one use of the Wheatstone bridge.", answer: "Measuring an unknown resistance accurately" },
      ],
      pyqExampleId: "a400e6ee-fdea-48d3-ad9a-05a4d2b4985d",
      traps: [
        {
          title: "No labelled figure",
          body: "Both MP questions ask for a labelled diagram. Draw the quadrilateral with P, Q, R and S, the cell and key across one diagonal, G across the other, and mark \\(I_1\\) and \\(I_2\\). The loop equations make sense only on that figure.",
        },
        {
          title: "Arms paired wrongly",
          body: "The condition is P/Q = R/S, which is the same as P/R = Q/S. Writing P/S = Q/R pairs the arms wrongly.",
        },
        {
          title: "Condition without 'no current in G'",
          body: "Balance means the galvanometer shows no deflection. Write that line before the ratio, or the condition has no meaning.",
        },
      ],
    },
  ],
};
