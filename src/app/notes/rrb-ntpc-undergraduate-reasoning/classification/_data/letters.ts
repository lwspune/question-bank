import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RCL_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Classification",
  title: "Letter Classification",
  oneLineDefinition:
    "Three of four letter clusters are built with the same steps between their letters. Write each letter as its place in the alphabet, and the cluster whose steps differ is the odd one.",
  whyItMatters:
    "Fifty questions in the bank, 46 EASY and 4 MODERATE. Forty-eight are clusters of three letters and two are clusters of four, and in twenty of them at least one option counts round past Z or back before A. The note under each stem rules out vowels and consonants, so the steps decide every answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurclle-positions",
      name: "Letter positions and the reverse count",
      intuition:
        "An odd-one-out on letters is really a question about numbers. Once each letter is a number, a step is just one number taken from the next, and the pattern is easy to see.",
      definition:
        "- **Forward position:** A is 1, B is 2, and so on up to Z at 26.\n" +
        "- **EJOTY:** E is 5, J is 10, O is 15, T is 20, Y is 25. Every letter is at most two places from one of these five, so you never count from A.\n" +
        "- **Reverse position:** count from the Z end, so Z is 1 and A is 26. The reverse position is 27 minus the forward one.\n" +
        "- **Opposite letters:** a letter and its partner from the other end add up to 27: A and Z, F and U, M and N.\n" +
        "- A **step** is the next letter's position minus this letter's: + means forward in the alphabet, a minus sign means back.",
      formula: {
        label: "Reverse position and opposite letters",
        latex: "\\text{reverse}(X) = 27 - \\text{forward}(X)",
      },
      authoredExample: {
        prompt: "Give the forward position and the reverse position of S, and name its opposite letter.",
        steps: [
          "T is 20 (EJOTY), and S is one place before it, so S is 19.",
          "Reverse position: \\(27 - 19 = 8\\).",
          "The opposite letter sits at forward position 8, which is H. Check: \\(19 + 8 = 27\\).",
        ],
        answer: "Forward 19, reverse 8, opposite letter H",
      },
      selfCheckExample: {
        prompt: "Write the two steps inside the letter cluster DIK.",
        steps: ["D is 4, I is 9, K is 11.", "\\(9 - 4 = +5\\) and \\(11 - 9 = +2\\)."],
        answer: "+5, then +2",
      },
      practiceSet: [
        { prompt: "What is the position of Q in the English alphabet?", answer: "17" },
        { prompt: "Which letter of the English alphabet is at position 22?", answer: "V" },
        { prompt: "What is the reverse position of F, counting Z as 1?", answer: "21" },
        { prompt: "Which letter is the opposite of K, so that their positions add up to 27?", answer: "P" },
        { prompt: "What are the two steps inside the letter cluster RUW?", answer: "+3, then +2" },
      ],
      traps: [
        {
          title: "Counting the starting letter as a step",
          body:
            "From C to G is 4 steps (D, E, F, G), not 5. Take the difference of the positions, \\(7 - 3 = 4\\), instead of counting letters on your fingers from the first one.",
        },
        {
          title: "Using 26 for opposite letters",
          body: "Opposite letters add up to 27, not 26: D is 4 and its opposite W is 23. With 26 every answer lands one letter early.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurclle-steps",
      name: "The step pattern three clusters share",
      intuition:
        "Each cluster is built by a small rule such as forward 3, then back 1. Three options follow one rule. The fourth changes the size of one step or turns its direction round.",
      definition:
        "1. Write the positions of every option (or count the steps straight from EJOTY).\n" +
        "2. Write the steps of each cluster with their signs, in order: +3, \\(-1\\).\n" +
        "3. Three options show the same steps in the same order. The fourth is the answer.\n\n" +
        "- **Speed move:** work out two options first. If their steps match, that is the rule, and each of the other two needs only a quick test against it. If they do not match, one of those two is the odd one, and a third option tells you which.\n" +
        "- Check every step, not only the first: the odd cluster often keeps the first step and changes the second (+4, +3 against +4, +2).\n" +
        "- Equal steps (+3, +3) and a repeated letter (a step of 0) are patterns too.\n" +
        "- Read every cluster from left to right. Its direction is part of the rule.",
      authoredExample: {
        prompt: "Three of FIK, MPR, CFI and TWY are alike in a certain way. Which is the odd one?",
        steps: [
          "FIK: 6, 9, 11, so +3, +2.",
          "MPR: 13, 16, 18, so +3, +2. Two options agree, so the rule is +3, +2.",
          "CFI: 3, 6, 9, so +3, +3. This breaks the rule.",
          "TWY: 20, 23, 25, so +3, +2, which fits.",
        ],
        answer: "CFI",
      },
      selfCheckExample: {
        prompt: "Three of HDF, QMO, LHK and WSU are alike in a certain way. Which is the odd one?",
        steps: [
          "HDF: 8, 4, 6, so \\(-4\\), +2. QMO: 17, 13, 15, so \\(-4\\), +2.",
          "LHK: 12, 8, 11, so \\(-4\\), +3.",
          "WSU: 23, 19, 21, so \\(-4\\), +2.",
        ],
        answer: "LHK",
      },
      practiceSet: [
        { prompt: "Three of BEF, KNO, RUV and GJL are alike in a certain way. Which is the odd one?", answer: "GJL (+3, +2; the others are +3, +1)" },
        { prompt: "Three of PNQ, JHK, USV and ECG are alike in a certain way. Which is the odd one?", answer: "ECG (\\(-2\\), +4; the others are \\(-2\\), +3)" },
        { prompt: "Three of DHL, KOS, NRU and BFJ are alike in a certain way. Which is the odd one?", answer: "NRU (+4, +3; the others are +4, +4)" },
        { prompt: "Three of MMO, SSU, GGI and KLN are alike in a certain way. Which is the odd one?", answer: "KLN (+1, +2; the others are 0, +2)" },
        { prompt: "What are the two steps inside the letter cluster VSQ?", answer: "\\(-3\\), then \\(-2\\)" },
      ],
      pyqExampleId: "5d359a18-62ab-46c7-8c59-dc3b7cb51db2",
      traps: [
        {
          title: "Checking only the first step",
          body:
            "All four options often share the first step. The odd cluster usually differs in the second one, so write both steps of every option before you choose.",
        },
        {
          title: "Reading a cluster from right to left",
          body:
            "TQM read from left to right is \\(-3\\), \\(-4\\). Read backwards it becomes +4, +3, and it can look like a group built on +4, +3. The rule always runs left to right.",
        },
        {
          title: "Choosing the only cluster with a vowel",
          body:
            "The note under every RRB stem says the odd one is not about vowels, consonants or their places. A cluster that alone holds a vowel is not the answer for that reason; only the steps count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurclle-wrap",
      name: "Steps that count round past Z",
      intuition:
        "Treat the alphabet as a circle: after Z comes A again, and before A comes Z. A step that crosses the join is still an ordinary step of the same size, so the rule does not change.",
      definition:
        "- **Forward past Z:** add the step, then take away 26. Y + 4 gives 29, and \\(29 - 26 = 3\\), which is C.\n" +
        "- **Back before A:** take away the step, then add 26. C moved back 5 gives \\(-2\\), and \\(-2 + 26 = 24\\), which is X.\n" +
        "- **The step from a late letter to an early one:** add 26 to the early letter first. From X (24) to C (3) is \\(3 + 26 - 24 = 5\\), so +5.\n" +
        "- A crossing step can be read two ways (+5 forward is 21 back). Use the size and direction the other options show.\n" +
        "- **Speed move:** near the join, count across it by name: from X forward, Y, Z, A, B, C is 5 steps.",
      formula: {
        label: "Counting round the alphabet",
        latex: "\\text{above } 26: \\; p - 26, \\qquad \\text{below } 1: \\; p + 26",
        symbols: [{ symbol: "\\(p\\)", meaning: "the position you reach after adding or taking away the step" }],
      },
      authoredExample: {
        prompt: "Three of WAC, RVX, XBE and MQS are alike in a certain way. Which is the odd one?",
        steps: [
          "RVX: 18, 22, 24, so +4, +2. MQS: 13, 17, 19, so +4, +2. The rule is +4, +2.",
          "WAC: W is 23 and A counts as \\(1 + 26 = 27\\), so +4. A to C is +2. It fits.",
          "XBE: X is 24 and B counts as \\(2 + 26 = 28\\), so +4. B to E is +3. It breaks the rule.",
        ],
        answer: "XBE",
      },
      selfCheckExample: {
        prompt: "Three of CZX, JGE, BYV and NKI are alike in a certain way. Which is the odd one?",
        steps: [
          "JGE: 10, 7, 5, so \\(-3\\), \\(-2\\). NKI: 14, 11, 9, so \\(-3\\), \\(-2\\).",
          "CZX: \\(3 - 3 = 0\\), and \\(0 + 26 = 26\\) is Z, so \\(-3\\). Z to X is \\(-2\\). It fits.",
          "BYV: \\(2 - 3 = -1\\), and \\(-1 + 26 = 25\\) is Y, so \\(-3\\). Y to V is \\(-3\\). It breaks the rule.",
        ],
        answer: "BYV",
      },
      practiceSet: [
        { prompt: "Which letter is 5 steps forward from W, counting round the alphabet?", answer: "B" },
        { prompt: "Which letter is 4 steps back from B, counting round the alphabet?", answer: "X" },
        { prompt: "How many steps forward is it from Y to D, counting round the alphabet?", answer: "5" },
        { prompt: "Three of ZBD, TVX, YAC and XAC are alike in a certain way. Which is the odd one?", answer: "XAC (+3, +2; the others are +2, +2)" },
        { prompt: "Three of AXV, DAY, GDB and KHE are alike in a certain way. Which is the odd one?", answer: "KHE (\\(-3\\), \\(-3\\); the others are \\(-3\\), \\(-2\\))" },
      ],
      pyqExampleId: "3020edb9-38fd-46d8-af1e-f38eded3fb19",
      traps: [
        {
          title: "Stopping at Z",
          body:
            "A step does not end at Z. Four steps forward from X are Y, Z, A, B, so the letter is B. Running out of alphabet means you carry on from A.",
        },
        {
          title: "Reading a crossing step as a long jump the other way",
          body:
            "From X to C is 5 steps forward. It is also 21 steps back, but no cluster is built on a step of 21. Read a crossing step at the size the other options use.",
        },
        {
          title: "Adding 26 on the wrong side",
          body:
            "Past Z you take 26 away (Y + 4 is 29, then 3, so C). Before A you add 26 (C back 5 is \\(-2\\), then 24, so X). Mixing these up lands far from the right letter.",
        },
      ],
    },
  ],
};
