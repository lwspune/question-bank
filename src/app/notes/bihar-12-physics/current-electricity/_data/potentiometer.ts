import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_POTENTIOMETER_NOTE: SubtopicNote = {
  subtopicName: "Meter Bridge and Potentiometer",
  title: "Meter Bridge and Potentiometer",
  oneLineDefinition:
    "A potentiometer is a long uniform wire carrying a steady current, so the voltage across any length is proportional to that length; at balance it draws no current from the cell being tested, so it compares emfs exactly: E₁/E₂ = l₁/l₂.",
  whyItMatters:
    "3 questions, one each from 2022, 2024 and 2026. Bihar asked two uses of a potentiometer (2022), how to make one more sensitive (2024 MCQ) and the comparison of the emfs of two cells as a written answer (2026). The present NCERT book has dropped the potentiometer and the metre bridge, but the Bihar paper still asks them, so learn this one derivation and the uses.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-potentiometer",
      name: "Potentiometer: principle, comparing emfs and sensitivity",
      intuition:
        "A steady current down a uniform wire drops the same voltage on every centimetre. Slide a contact along until a cell's emf exactly matches the drop: then no current flows through the cell at all, so you read its true emf, not the smaller terminal voltage.",
      definition:
        "- **Principle:** with a steady current through a uniform wire, the p.d. across length l is \\(V = kl\\); k (volt per metre) is the **potential gradient**.\n" +
        "**Comparing two emfs** (board written answer):\n" +
        "- A battery, key and rheostat send a steady current through the wire AB.\n" +
        "- The + terminals of cells E₁ and E₂ go to A; their − terminals go through a two-way key, a galvanometer and a jockey to the wire.\n" +
        "- With E₁ in circuit, find the null point at length l₁: \\(E_1 = kl_1\\). With E₂: \\(E_2 = kl_2\\).\n" +
        "- Dividing: \\(\\dfrac{E_1}{E_2} = \\dfrac{l_1}{l_2}\\).\n" +
        "- **Uses:** comparing emfs; finding a cell's internal resistance, \\(r = R\\left(\\dfrac{l_1}{l_2} - 1\\right)\\); measuring small p.d.s accurately.\n" +
        "- **Sensitivity** rises as k falls: use a longer wire, or a smaller current in it.\n" +
        "- **Metre bridge:** a Wheatstone bridge on a 1 m wire; at balance \\(\\dfrac{R}{S} = \\dfrac{l}{100 - l}\\) (l in cm).",
      formula: {
        label: "Potentiometer",
        latex: "V = kl, \\qquad \\frac{E_1}{E_2} = \\frac{l_1}{l_2}, \\qquad r = R\\left(\\frac{l_1}{l_2} - 1\\right)",
      },
      authoredExample: {
        prompt: "On a potentiometer a cell of emf 1.5 V balances at 300 cm. Another cell balances at 240 cm. Find its emf and the potential gradient.",
        steps: [
          "\\(E_2 = E_1\\dfrac{l_2}{l_1} = 1.5 \\times \\dfrac{240}{300} = 1.2\\) V.",
          "\\(k = \\dfrac{E_1}{l_1} = \\dfrac{1.5}{3} = 0.5\\) V/m.",
        ],
        answer: "1.2 V; 0.5 V/m",
      },
      selfCheckExample: {
        prompt: "In a metre bridge the null point is at 40 cm with R = 6 Ω in the left gap. Find the resistance S in the right gap.",
        steps: ["\\(\\dfrac{R}{S} = \\dfrac{40}{60}\\), so \\(S = 6 \\times \\dfrac{60}{40} = 9\\ \\Omega\\)."],
        answer: "9 Ω",
      },
      practiceSet: [
        { prompt: "Why is a potentiometer better than a voltmeter for measuring emf?", answer: "At balance it draws no current from the cell, so it reads the true emf" },
        { prompt: "Give two uses of a potentiometer.", answer: "Comparing the emfs of two cells; finding the internal resistance of a cell" },
        { prompt: "How can the sensitivity of a potentiometer be increased?", answer: "Use a longer wire (or a smaller current), so the potential gradient is smaller" },
      ],
      pyqExampleId: "2ca38e50-a4bf-4c8f-a709-3c30ba5856e3",
      traps: [
        {
          title: "Sensitivity read as a bigger gradient",
          body: "A potentiometer is MORE sensitive when its potential gradient is SMALLER: a small emf change then moves the null point a long way.",
        },
        {
          title: "Wrong terminals together",
          body: "The positive terminals of the driving battery and of the test cells must meet at the same end A. Otherwise no null point can be found, and the circuit diagram loses its marks.",
        },
      ],
    },
  ],
};
