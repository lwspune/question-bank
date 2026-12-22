import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SI_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Exponential Equations",
  title: "Exponential Equations",
  oneLineDefinition:
    "When two powers of the same base are equal, their indices are equal, so an exponential equation becomes an ordinary equation in the index.",
  whyItMatters:
    "Fifteen questions in the bank, nine of them MODERATE, from fourteen different shifts. Two templates make up fourteen of the fifteen: a fraction and its reciprocal raised to powers, and a power minus the power one below it set equal to a number. Learn both and each is a 30-second question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusieq-reciprocal",
      name: "Reciprocal bases",
      intuition:
        "A fraction and its upside-down version are the same base with opposite signs on the index. Turn every factor into one of the two, and the whole left side collapses to a single power.",
      definition:
        "- \\(\\left(\\frac{b}{a}\\right)^n = \\left(\\frac{a}{b}\\right)^{-n}\\).\n" +
        "- Choose one base, say \\(\\frac{a}{b}\\). A factor already in that base keeps its index; a factor in \\(\\frac{b}{a}\\) has the sign of its index changed.\n" +
        "- Add the indices to get \\(\\left(\\frac{a}{b}\\right)^{N}\\).\n" +
        "- If the right side is \\(\\left(\\frac{b}{a}\\right)^{E}\\), it equals \\(\\left(\\frac{a}{b}\\right)^{-E}\\), so set \\(-E = N\\) and solve.\n" +
        "- If the indices on the left add to 0, the left side is 1, and the index on the right must be 0.\n" +
        "- **Fast route:** write only the signs and numbers, such as \\(+7 - 2 + 4 = 9\\), then 'right index \\(= -9\\)' when the right side uses the flipped base. Safe as long as you mark which factors are flipped before you add.",
      formula: {
        label: "Reciprocal base and equal indices",
        latex: "\\left(\\frac{b}{a}\\right)^n = \\left(\\frac{a}{b}\\right)^{-n} \\qquad a^x = a^y \\Rightarrow x = y",
        symbols: [{ symbol: "\\(a\\)", meaning: "a positive base other than 1" }],
      },
      authoredExample: {
        prompt:
          "Find \\(m\\) if \\(\\left(\\frac{9}{4}\\right)^{6} \\times \\left(\\frac{4}{9}\\right)^{13} \\times \\left(\\frac{9}{4}\\right)^{12} = \\left(\\frac{4}{9}\\right)^{5m + 1}\\).",
        steps: [
          "Use base \\(\\frac{9}{4}\\): the middle factor is \\(\\left(\\frac{9}{4}\\right)^{-13}\\).",
          "Left side: \\(\\left(\\frac{9}{4}\\right)^{6 - 13 + 12} = \\left(\\frac{9}{4}\\right)^{5} = \\left(\\frac{4}{9}\\right)^{-5}\\).",
          "So \\(5m + 1 = -5\\), \\(5m = -6\\) and \\(m = -\\frac{6}{5}\\).",
          "Check: \\(5 \\times \\left(-\\frac{6}{5}\\right) + 1 = -5\\).",
        ],
        answer: "\\(-\\frac{6}{5}\\)",
      },
      selfCheckExample: {
        prompt:
          "Find \\(m\\) if \\(\\left(\\frac{3}{7}\\right)^{4} \\times \\left(\\frac{7}{3}\\right)^{9} \\times \\left(\\frac{3}{7}\\right)^{5} = \\left(\\frac{7}{3}\\right)^{2m - 6}\\).",
        steps: [
          "Use base \\(\\frac{7}{3}\\): the indices are \\(-4 + 9 - 5 = 0\\), so the left side is 1.",
          "Then \\(2m - 6 = 0\\), so \\(m = 3\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Write \\(\\left(\\frac{5}{2}\\right)^{-3}\\) with a positive index.", answer: "\\(\\left(\\frac{2}{5}\\right)^{3}\\)" },
        { prompt: "If \\(\\left(\\frac{2}{3}\\right)^{x} = \\left(\\frac{3}{2}\\right)^{4}\\), find \\(x\\).", answer: "\\(-4\\)" },
        { prompt: "If \\(\\left(\\frac{6}{11}\\right)^{3k} = 1\\), find \\(k\\).", answer: "0" },
        {
          prompt: "Find \\(m\\) if \\(\\left(\\frac{5}{8}\\right)^{7} \\times \\left(\\frac{8}{5}\\right)^{2} = \\left(\\frac{5}{8}\\right)^{m}\\).",
          answer: "5",
        },
      ],
      pyqExampleId: "69104fb2-8bce-4f33-b888-81b744e07e7c",
      traps: [
        {
          title: "Forgetting the sign change on the right side",
          body:
            "If the left side is \\(\\left(\\frac{a}{b}\\right)^{8}\\) and the right side is \\(\\left(\\frac{b}{a}\\right)^{2m}\\), then \\(2m = -8\\), not 8. The flipped base carries a minus sign.",
        },
        {
          title: "Adding all the indices without their signs",
          body:
            "In \\(\\left(\\frac{5}{3}\\right)^{4} \\times \\left(\\frac{3}{5}\\right)^{6}\\), the index in base \\(\\frac{5}{3}\\) is \\(4 - 6 = -2\\), not \\(4 + 6 = 10\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusieq-difference",
      name: "A power minus the power below it",
      intuition:
        "\\(a^x\\) and \\(a^{x-1}\\) differ by one factor of \\(a\\). Take the smaller one out, and the difference becomes that smaller power times a whole number you can see at once.",
      definition:
        "- \\(a^x - a^{x-1} = a^{x-1}(a - 1)\\).\n" +
        "- Divide the given number by \\(a - 1\\). What is left is \\(a^{x-1}\\), a power you can read off.\n" +
        "- Then \\(x\\) is that index plus 1. Put \\(x\\) into whatever expression the question asks for.\n" +
        "- A sum works the same way: \\(a^x + a^{x-1} = a^{x-1}(a + 1)\\).\n" +
        "- **Check:** put \\(x\\) back into the left side; it must give the printed number.",
      formula: {
        label: "Difference of consecutive powers",
        latex: "a^x - a^{x-1} = a^{x-1}(a - 1)",
      },
      authoredExample: {
        prompt: "If \\(5^x - 5^{x-1} = 500\\), find the value of \\(\\frac{x + 2}{x - 1}\\).",
        steps: [
          "\\(5^x - 5^{x-1} = 5^{x-1}(5 - 1) = 4 \\times 5^{x-1}\\).",
          "\\(4 \\times 5^{x-1} = 500\\), so \\(5^{x-1} = 125 = 5^3\\) and \\(x = 4\\).",
          "\\(\\frac{x + 2}{x - 1} = \\frac{6}{3} = 2\\).",
          "Check: \\(625 - 125 = 500\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "If \\(3^x + 3^{x-1} = 108\\), find \\(x\\).",
        steps: [
          "\\(3^{x-1}(3 + 1) = 108\\), so \\(3^{x-1} = 27 = 3^3\\).",
          "\\(x - 1 = 3\\), so \\(x = 4\\). Check: \\(81 + 27 = 108\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "If \\(7^x - 7^{x-1} = 42\\), find \\(x\\).", answer: "2" },
        { prompt: "If \\(10^x - 10^{x-1} = 9000\\), find \\(x\\).", answer: "4" },
        { prompt: "Write \\(4^x - 4^{x-1}\\) as a single product.", answer: "\\(3 \\times 4^{x-1}\\)" },
      ],
      pyqExampleId: "828f68ce-1cd1-4461-bc80-39363175807a",
      traps: [
        {
          title: "Dividing by a instead of a minus 1",
          body:
            "In \\(6^x - 6^{x-1} = 1080\\), divide by 5, not by 6: \\(6^{x-1} = 216 = 6^3\\), so \\(x = 4\\).",
        },
        {
          title: "Stopping at x minus 1",
          body: "When \\(a^{x-1} = a^3\\), the answer is \\(x = 4\\), not 3. Read the index off, then add 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusieq-two",
      name: "Two unknowns in the index",
      intuition:
        "When both sides are powers of one prime, the equation in the indices is a simple line in the two unknowns. A second fact about them then gives both values.",
      definition:
        "- Write every base as a power of one prime: \\(4^{y} = 2^{2y}\\), \\(8^{y} = 2^{3y}\\), \\(9^{y} = 3^{2y}\\).\n" +
        "- Add the indices on each side and set them equal.\n" +
        "- Use the second equation given (such as \\(x = 2y\\)) and substitute.",
      authoredExample: {
        prompt: "If \\(3^{(x-2)} \\times 9^{(y+1)} = 243\\) and \\(x = 2y\\), find \\(y\\).",
        steps: [
          "\\(9^{y+1} = 3^{2y+2}\\) and \\(243 = 3^5\\).",
          "Indices: \\(x - 2 + 2y + 2 = 5\\), so \\(x + 2y = 5\\).",
          "With \\(x = 2y\\): \\(4y = 5\\), so \\(y = 1.25\\).",
        ],
        answer: "1.25",
      },
      selfCheckExample: {
        prompt: "If \\(2^{a} \\times 8^{b} = 2^{10}\\) and \\(a = b + 2\\), find \\(b\\).",
        steps: ["\\(8^b = 2^{3b}\\), so \\(a + 3b = 10\\).", "\\(b + 2 + 3b = 10\\), so \\(4b = 8\\) and \\(b = 2\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Write \\(27^{k}\\) as a power of 3.", answer: "\\(3^{3k}\\)" },
        { prompt: "If \\(5^{2x} = 625\\), find \\(x\\).", answer: "2" },
        { prompt: "If \\(2^{m} \\times 2^{n} = 64\\) and \\(m = n\\), find \\(m\\).", answer: "3" },
      ],
      pyqExampleId: "1fd5c413-b009-473e-bbfa-26015e9fc9ed",
      traps: [
        {
          title: "Multiplying only part of the index",
          body: "\\(4^{y-1}\\) is \\(2^{2(y-1)} = 2^{2y-2}\\), not \\(2^{2y-1}\\). The 2 multiplies the whole index.",
        },
      ],
    },
  ],
};
