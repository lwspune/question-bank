import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_CE_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "Resistor Networks, Kirchhoff's Laws and the Bridge",
  title: "Resistor Networks, Kirchhoff's Laws and the Bridge",
  oneLineDefinition:
    "Series and parallel resistors, conservation laws, and the balanced Wheatstone bridge.",
  whyItMatters:
    "12 questions: 3 from KEAM Pharmacy and 9 from KEAM Engineering (all EASY). Redraw the circuit before calculating.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepce-combine",
      name: "Series and parallel resistors",
      intuition:
        "In series the same current passes every resistor. In parallel the voltage is common, and the current prefers the smaller resistance.",
      definition:
        "- Series: \\(R=R_1+R_2+\\dots\\) Parallel: \\(\\dfrac1R=\\dfrac{1}{R_1}+\\dfrac{1}{R_2}+\\dots\\)\n" +
        "- \\(n\\) equal resistors: greatest \\(nR\\), least \\(\\dfrac Rn\\), ratio \\(n^2:1\\).\n" +
        "- Wire cut into \\(n\\) parts and all joined in parallel: \\(\\dfrac{R}{n^2}\\).\n" +
        "- Parallel: \\(I\\propto\\dfrac1R\\).\n" +
        "- Triangle of three equal sides \\(r\\), between two corners: \\(\\dfrac{2r}{3}\\).",
      visualizationSlug: "resistors-series-parallel",
      formula: {
        label: "Two in parallel",
        latex: "R=\\dfrac{R_1R_2}{R_1+R_2}",
      },
      authoredExample: {
        prompt: "A wire of resistance \\(R\\) is bent into a square. Find the resistance between the ends of one side.",
        steps: [
          "One side \\(\\dfrac R4\\) is in parallel with three sides \\(\\dfrac{3R}{4}\\).",
          "\\(\\dfrac{\\dfrac R4\\times\\dfrac{3R}{4}}{R}\\).",
        ],
        answer: "\\(\\dfrac{3R}{16}\\)",
      },
      selfCheckExample: {
        prompt: "A wire of \\(36\\ \\Omega\\) is cut into equal pieces that give \\(4\\ \\Omega\\) in parallel. Find the number of pieces.",
        steps: [
          "\\(\\dfrac{36}{n^2}=4\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "4 equal resistors: ratio of greatest to least?", answer: "\\(16:1\\)" },
        { prompt: "\\(6\\ \\Omega\\) and \\(3\\ \\Omega\\) in parallel?", answer: "\\(2\\ \\Omega\\)" },
        { prompt: "Currents 2:1 in parallel: resistances?", answer: "\\(1:2\\)" },
        { prompt: "Three \\(9\\ \\Omega\\) in parallel?", answer: "\\(3\\ \\Omega\\)" },
      ],
      pyqExampleId: "b9b149f0-8970-4af4-9899-9178ef7d4d25",
      traps: [
        {
          title: "R of the wire or of a side",
          body: "If \\(R\\) is the whole wire, one side of the triangle is \\(\\dfrac R3\\). If each resistor is \\(R\\), the answer is 3 times as large. Both are printed.",
        },
        {
          title: "Inverse of three numbers",
          body: "Turn each number over, then multiply by a common number. \\(3:2:1\\) becomes \\(2:3:6\\), not \\(1:2:3\\).",
        },
        {
          title: "Two paths in a triangle",
          body: "The direct side has half the resistance of the other path, so it carries twice the current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepce-bridge",
      name: "Kirchhoff's laws and Wheatstone bridge",
      intuition:
        "If the ends of the galvanometer are at one potential, no current passes through it. Then three known resistances give the fourth.",
      definition:
        "- First law (junction): the sum of currents is zero. Conservation of charge.\n" +
        "- Second law (loop): the sum of potential changes is zero. Conservation of energy.\n" +
        "- Balance, galvanometer across BD: \\(\\dfrac{AB}{BC}=\\dfrac{AD}{DC}\\).\n" +
        "- A Wheatstone bridge measures an unknown resistance. The metre bridge is one form of it.",
      visualizationSlug: "jee-wheatstone-bridge",
      formula: {
        label: "Balance",
        latex: "\\dfrac PQ=\\dfrac RS",
      },
      authoredExample: {
        prompt: "In a bridge ABCD, \\(AB=15\\ \\Omega\\), \\(BC=5\\ \\Omega\\) and \\(CD=8\\ \\Omega\\). The galvanometer across BD shows zero. Find AD.",
        steps: [
          "\\(\\dfrac{15}{5}=\\dfrac{AD}{8}\\).",
        ],
        answer: "\\(24\\ \\Omega\\)",
      },
      selfCheckExample: {
        prompt: "A metre bridge balances at 40 cm with an unknown \\(X\\) in the left gap and \\(30\\ \\Omega\\) in the right. Find \\(X\\).",
        steps: [
          "\\(\\dfrac{X}{30}=\\dfrac{40}{60}\\).",
        ],
        answer: "\\(20\\ \\Omega\\)",
      },
      practiceSet: [
        { prompt: "Current in the galvanometer at balance?", answer: "zero" },
        { prompt: "Law from conservation of energy?", answer: "second (loop) law" },
        { prompt: "Law from conservation of charge?", answer: "first (junction) law" },
        { prompt: "Battery and galvanometer exchanged: balance?", answer: "still balanced" },
      ],
      pyqExampleId: "07078c34-7685-411d-b11e-becf751bfe81",
      traps: [
        {
          title: "Order of the two laws",
          body: "The first law is charge and the second is energy. The reversed pair is an option.",
        },
        {
          title: "Walk around the bridge",
          body: "Draw A, B, C, D in order. Compare the arms from A with the arms to C. A wrong pairing gives \\(24\\ \\Omega\\) in place of \\(6\\ \\Omega\\) in such numbers.",
        },
      ],
    },
  ],
};
