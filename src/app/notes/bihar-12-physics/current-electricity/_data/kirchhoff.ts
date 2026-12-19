import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_KIRCHHOFF_NOTE: SubtopicNote = {
  subtopicName: "Kirchhoff's Rules and Wheatstone Bridge",
  title: "Kirchhoff's Rules and Wheatstone Bridge",
  oneLineDefinition:
    "Kirchhoff's junction rule (currents in = currents out) comes from conservation of charge and his loop rule (ΣIR = ΣE round any loop) from conservation of energy; applied to a Wheatstone bridge they give the balance condition P/Q = R/S.",
  whyItMatters:
    "2 questions, one from 2024 and one from 2025. The 2024 MCQ asked which conservation law Kirchhoff's second law expresses (energy); the 2025 long answer asked both laws stated and used to obtain the balance condition of the Wheatstone bridge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-kirchhoff-bridge",
      name: "Kirchhoff's laws and the balanced Wheatstone bridge",
      intuition:
        "Charge cannot pile up at a junction, so whatever flows in must flow out. And a charge carried round a closed loop comes back to the same potential, so the voltage gained in the cells must all be spent in the resistors. Those two facts solve any network.",
      definition:
        "- **First law (junction rule):** the algebraic sum of currents at a junction is zero, \\(\\sum I = 0\\). Conservation of **charge**.\n" +
        "- **Second law (loop rule):** round any closed loop, \\(\\sum IR = \\sum E\\). Conservation of **energy**.\n" +
        "**Wheatstone bridge balance** (board long answer):\n" +
        "- Arms AB = P, BC = Q, AD = R, DC = S; cell across AC; galvanometer G across BD.\n" +
        "- Currents: \\(I_1\\) in P, \\(I_2\\) in R, \\(I_g\\) in G from B to D; so \\(I_1 - I_g\\) in Q and \\(I_2 + I_g\\) in S (junction rule).\n" +
        "- Loop ABDA: \\(I_1P + I_gG - I_2R = 0\\). Loop BCDB: \\((I_1 - I_g)Q - (I_2 + I_g)S - I_gG = 0\\).\n" +
        "- At balance \\(I_g = 0\\): \\(I_1P = I_2R\\) and \\(I_1Q = I_2S\\).\n" +
        "- Dividing: \\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\).",
      formula: {
        label: "Kirchhoff's laws and bridge balance",
        latex: "\\sum I = 0, \\qquad \\sum IR = \\sum E, \\qquad \\frac{P}{Q} = \\frac{R}{S}",
      },
      authoredExample: {
        prompt: "In a Wheatstone bridge P = 4 Ω, Q = 8 Ω and R = 5 Ω. Find S for no deflection in the galvanometer.",
        steps: [
          "At balance \\(\\dfrac{P}{Q} = \\dfrac{R}{S}\\), so \\(S = \\dfrac{QR}{P}\\).",
          "\\(S = \\dfrac{8 \\times 5}{4} = 10\\ \\Omega\\).",
        ],
        answer: "10 Ω",
      },
      selfCheckExample: {
        prompt: "Currents of 3 A and 2 A flow into a junction and one current of 4 A flows out along a third wire. What current flows in the fourth wire, and which way?",
        steps: ["In = out: \\(3 + 2 = 4 + I\\), so I = 1 A, flowing OUT of the junction."],
        answer: "1 A, outward",
      },
      practiceSet: [
        { prompt: "Kirchhoff's first law is based on which conservation law?", answer: "Conservation of charge" },
        { prompt: "What is the current through the galvanometer of a balanced bridge?", answer: "Zero" },
        { prompt: "A bridge has P = Q. What must be true of R and S at balance?", answer: "R = S" },
      ],
      pyqExampleId: "71510aed-8807-4ca2-9b28-5af1d1675b1f",
      traps: [
        {
          title: "Charge and energy swapped",
          body: "Junction rule: conservation of CHARGE. Loop rule: conservation of ENERGY. The MCQ on the second law offers \"charge\" to catch the swap.",
        },
        {
          title: "Bridge without a figure",
          body: "The balance derivation needs a labelled figure with the four arms, the galvanometer and the current in each branch. The loop equations earn marks only when the reader can follow them on it.",
        },
      ],
    },
  ],
};
