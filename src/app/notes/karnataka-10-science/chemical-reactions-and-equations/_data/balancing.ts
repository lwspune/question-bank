import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CR_BALANCING_NOTE: SubtopicNote = {
  subtopicName: "Writing and Balancing Chemical Equations",
  title: "Writing and Balancing Chemical Equations",
  oneLineDefinition:
    "A balanced equation has the same number of atoms of each element on both sides, because mass is neither created nor destroyed; it is balanced by changing the numbers in front of formulas, never the formulas.",
  whyItMatters:
    "2 questions: in 2025 the paper gave three skeletal equations to balance (hydrogen with oxygen, sodium carbonate with hydrochloric acid, nitrogen with hydrogen), and in 2026 it asked the four numbers that balance the heating of lead nitrate. Both are pure atom counting.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktscr-atom-tally",
      name: "Balancing by counting atoms",
      intuition:
        "Think of atoms as beads. A reaction only rearranges the beads into new necklaces; it never adds or loses one. So you count each kind of bead on the left and on the right, and add whole necklaces (coefficients) until the counts match.",
      definition:
        "- **Law of conservation of mass:** mass is neither created nor destroyed in a chemical reaction, so the number of atoms of each element must be the same on both sides.\n" +
        "- An equation whose atoms do not match is a **skeletal** equation.\n" +
        "- **Steps:** write the formulas; count the atoms of each element on each side; start with the compound that has the most atoms; balance one element at a time with **coefficients**; leave hydrogen and oxygen (or a free element) to the end; check every element again.\n" +
        "- **Never change a formula** to balance: H₂O cannot be written as H₂O₂.\n" +
        "- Add **state symbols** (s), (l), (g), (aq), and write a condition such as heat over the arrow, when asked.",
      formula: {
        label: "Atoms of each element on the left equal those on the right",
        latex: "\\text{atoms of an element (reactants)} = \\text{atoms of that element (products)}",
      },
      authoredExample: {
        prompt: "Balance the burning of phosphorus: \\(\\text{P} + \\text{O}_2 \\rightarrow \\text{P}_2\\text{O}_5\\).",
        steps: [
          "Count: left P 1, O 2; right P 2, O 5.",
          "Oxygen goes 2 on the left and 5 on the right. The smallest number both divide is 10: take \\(5\\text{O}_2\\) and \\(2\\text{P}_2\\text{O}_5\\).",
          "Now P on the right is 4, so take 4 P on the left.",
          "\\(4\\text{P} + 5\\text{O}_2 \\rightarrow 2\\text{P}_2\\text{O}_5\\). Check: P 4 = 4, O 10 = 10.",
        ],
        answer: "4P + 5O₂ → 2P₂O₅",
      },
      selfCheckExample: {
        prompt: "Balance the burning of methane: \\(\\text{CH}_4 + \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O}\\).",
        steps: [
          "Carbon: 1 on each side. Hydrogen: 4 on the left, so take \\(2\\text{H}_2\\text{O}\\).",
          "Oxygen on the right is now 2 + 2 = 4, so take \\(2\\text{O}_2\\).",
          "\\(\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}\\). Check: C 1 = 1, H 4 = 4, O 4 = 4.",
        ],
        answer: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      },
      practiceSet: [
        { prompt: "Balance: \\(\\text{Mg} + \\text{O}_2 \\rightarrow \\text{MgO}\\).", answer: "\\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\)" },
        { prompt: "Which law makes it necessary to balance a chemical equation?", answer: "The law of conservation of mass" },
        { prompt: "What does the state symbol (aq) mean?", answer: "The substance is dissolved in water (an aqueous solution)" },
      ],
      pyqExampleId: "3c3b4bbb-5576-4251-988d-fb1dd9c278d9",
      traps: [
        {
          title: "Changing a subscript",
          body: "Writing H₂O₂ or NaCl₂ to make atoms match changes the substance. Only the big numbers in front of the formulas may change.",
        },
        {
          title: "Stopping before the last check",
          body: "Fixing one element often unbalances another. After the last coefficient, count EVERY element on both sides once more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktscr-coefficient-slots",
      name: "Finding the coefficients of a given equation",
      intuition:
        "Some questions print the equation with empty boxes in front of each formula and ask what goes in them. It is the same atom counting, but the answer is the list of numbers in order, with 1 written out where a box takes no other number.",
      definition:
        "- Balance as usual, then **read the coefficients in the order of the boxes**.\n" +
        "- A coefficient of **1** is not written in an equation, but it **is** the answer for that box.\n" +
        "- Check that the numbers have **no common factor**: the smallest whole numbers are wanted.\n" +
        "- For heating reactions that give off several gases, balance the **metal** first, then the element in the gases, and **oxygen last**.",
      formula: {
        label: "Each box takes the smallest whole number that balances, 1 included",
        latex: "\\boxed{a}\\,\\text{X} + \\boxed{b}\\,\\text{Y} \\rightarrow \\boxed{c}\\,\\text{Z}",
      },
      authoredExample: {
        prompt: "Fill the boxes: \\(\\boxed{a}\\,\\text{NH}_3 + \\boxed{b}\\,\\text{O}_2 \\rightarrow \\boxed{c}\\,\\text{NO} + \\boxed{d}\\,\\text{H}_2\\text{O}\\).",
        steps: [
          "Hydrogen: 3 in NH₃ and 2 in H₂O. The smallest number both divide is 6: take \\(2\\text{NH}_3\\) and \\(3\\text{H}_2\\text{O}\\).",
          "Nitrogen: 2 on the left, so take \\(2\\text{NO}\\).",
          "Oxygen on the right is 2 + 3 = 5, an odd number, so double everything: \\(4\\text{NH}_3\\), \\(4\\text{NO}\\), \\(6\\text{H}_2\\text{O}\\), and oxygen on the right is now 4 + 6 = 10, so \\(5\\text{O}_2\\).",
          "Check: N 4 = 4, H 12 = 12, O 10 = 10.",
        ],
        answer: "a = 4, b = 5, c = 4, d = 6",
      },
      selfCheckExample: {
        prompt: "Ethane burns in air. Fill the boxes: \\(\\boxed{p}\\,\\text{C}_2\\text{H}_6 + \\boxed{q}\\,\\text{O}_2 \\rightarrow \\boxed{r}\\,\\text{CO}_2 + \\boxed{s}\\,\\text{H}_2\\text{O}\\).",
        steps: [
          "Carbon: 2 on the left, so take \\(2\\text{CO}_2\\). Hydrogen: 6 on the left, so take \\(3\\text{H}_2\\text{O}\\).",
          "Oxygen on the right is 4 + 3 = 7, an odd number, so double everything: \\(2\\text{C}_2\\text{H}_6\\), \\(4\\text{CO}_2\\), \\(6\\text{H}_2\\text{O}\\).",
          "Oxygen on the right is now 8 + 6 = 14, so take \\(7\\text{O}_2\\).",
          "Check: C 4 = 4, H 12 = 12, O 14 = 14.",
        ],
        answer: "p = 2, q = 7, r = 4, s = 6",
      },
      practiceSet: [
        { prompt: "Give the coefficients that balance \\(\\text{Na} + \\text{Cl}_2 \\rightarrow \\text{NaCl}\\).", answer: "2, 1, 2: \\(2\\text{Na} + \\text{Cl}_2 \\rightarrow 2\\text{NaCl}\\)" },
        { prompt: "Give the coefficients that balance \\(\\text{H}_2\\text{O} \\rightarrow \\text{H}_2 + \\text{O}_2\\).", answer: "2, 2, 1: \\(2\\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2 + \\text{O}_2\\)" },
        { prompt: "Is 4, 2, 4 an acceptable set of coefficients for \\(\\text{CO} + \\text{O}_2 \\rightarrow \\text{CO}_2\\)?", answer: "No. The numbers share a factor of 2; the smallest whole numbers are 2, 1, 2" },
      ],
      pyqExampleId: "c608946d-ba84-4c91-8edb-d0abd134411a",
      traps: [
        {
          title: "Leaving a box empty",
          body: "When a formula needs no other number, its box still takes 1. An answer with a blank or 0 in a box is wrong.",
        },
        {
          title: "Doubled answers",
          body: "Doubling every coefficient still balances the atoms, but the paper wants the smallest whole numbers. Divide out any common factor.",
        },
      ],
    },
  ],
};
