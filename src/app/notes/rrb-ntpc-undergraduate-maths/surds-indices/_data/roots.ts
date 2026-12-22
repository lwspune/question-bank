import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SI_ROOTS_NOTE: SubtopicNote = {
  subtopicName: "Square Roots and Surds",
  title: "Square Roots and Surds",
  oneLineDefinition:
    "Know the common squares and cubes, take nested roots from the inside out, and simplify a surd by pulling out its largest square factor.",
  whyItMatters:
    "Thirteen questions in the bank, eight EASY and five MODERATE. Most need only a square or cube you already know; the MODERATE ones hide it inside a fraction of decimals, a nested root or a surd expression that factorises.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusiro-perfect",
      name: "Squares, cubes and their roots",
      intuition:
        "Roots are fast only when the squares are already in your head. A two-digit square root takes one look if you know the squares, and a minute of trial if you do not.",
      definition:
        "- Learn the squares from \\(11^2 = 121\\) to \\(30^2 = 900\\), and the cubes from \\(2^3 = 8\\) to \\(15^3 = 3375\\).\n" +
        "- **Units-digit rule:** a perfect square ending in 1 has a root ending in 1 or 9; ending in 4, in 2 or 8; ending in 9, in 3 or 7; ending in 6, in 4 or 6; ending in 5, in 5.\n" +
        "- **Bracket the root:** for \\(\\sqrt{2209}\\), \\(40^2 = 1600\\) and \\(50^2 = 2500\\), so the root is in the forties; the last digit 9 means 43 or 47; \\(45^2 = 2025\\) is below 2209, so the root is 47.\n" +
        "- For a positive number, \\(\\sqrt{a^2} = a\\) and \\((\\sqrt{a})^2 = a\\).\n" +
        "- Higher roots work the same way: \\(\\sqrt[3]{1331} = 11\\) because \\(11^3 = 1331\\), and \\(\\sqrt[4]{625} = 5\\).\n" +
        "- '\\(\\sqrt{x}\\) of \\(y\\)' means \\(\\sqrt{x} \\times y\\).",
      formula: {
        label: "Root of a power",
        latex: "\\sqrt{a^2} = a \\qquad (\\sqrt{a})^2 = a \\qquad \\sqrt[3]{a^3} = a",
      },
      authoredExample: {
        prompt: "Find \\(\\sqrt{3364}\\).",
        steps: [
          "\\(50^2 = 2500\\) and \\(60^2 = 3600\\), so the root is in the fifties.",
          "The last digit is 4, so the root ends in 2 or 8: it is 52 or 58.",
          "\\(55^2 = 3025\\) is below 3364, so the root is above 55. It is 58.",
          "Check: \\(58^2 = 3364\\).",
        ],
        answer: "58",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(\\sqrt[3]{2744} + \\sqrt{625}\\)",
        steps: ["\\(14^3 = 2744\\), so the cube root is 14.", "\\(\\sqrt{625} = 25\\), and \\(14 + 25 = 39\\)."],
        answer: "39",
      },
      practiceSet: [
        { prompt: "What is \\(\\sqrt{1764}\\)?", answer: "42" },
        { prompt: "What is \\(\\sqrt[3]{3375}\\)?", answer: "15" },
        { prompt: "Simplify: \\((\\sqrt{12})^2 + \\sqrt{7^2}\\)", answer: "19" },
        { prompt: "If \\(\\sqrt{x} \\times 14 = 98\\), find \\(x\\).", answer: "49" },
      ],
      pyqExampleId: "22dab04f-b81b-4838-9b7e-ac05aa0024c2",
      traps: [
        {
          title: "Squaring only part of a sum",
          body: "\\((\\sqrt{9} + \\sqrt{16})^2 = 7^2 = 49\\), not \\(9 + 16 = 25\\).",
        },
        {
          title: "Picking the wrong root from the units digit",
          body:
            "A square ending in 6 can come from a root ending in 4 or 6. \\(\\sqrt{1296}\\) is 36, not 34: \\(35^2 = 1225\\) is below 1296, so the root is above 35.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusiro-pairs",
      name: "Roots of products and quotients",
      intuition:
        "A big root over a fraction full of decimals looks like heavy work. It is usually a pairing puzzle: match each number on top with one below that divides it neatly.",
      definition:
        "- \\(\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b}\\) and \\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\).\n" +
        "- Pair each top factor with a bottom factor whose digits match, and move the point in both: \\(\\frac{3.6}{0.012} = \\frac{3600}{12} = 300\\).\n" +
        "- Cancel powers that appear on both sides: \\(49^2 = 7^4\\), so \\(\\frac{49^2}{7^4} = 1\\).\n" +
        "- A decimal with an even number of decimal places has an easy root: \\(\\sqrt{0.0049} = 0.07\\).\n" +
        "- **Fast route:** the number under a root in these questions is almost always a perfect square. If yours is not, recheck a pairing before going on. The exception is a question that asks for decimal places: its answer may be a surd such as \\(\\sqrt{2}\\), about 1.414.",
      formula: {
        label: "Roots of a product and a quotient",
        latex: "\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b} \\qquad \\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\sqrt{\\frac{6.4 \\times 0.27 \\times 1.2}{0.016 \\times 0.03 \\times 0.3}}\\).",
        steps: [
          "Pair the factors: \\(\\frac{6.4}{0.016} = 400\\), \\(\\frac{0.27}{0.03} = 9\\) and \\(\\frac{1.2}{0.3} = 4\\).",
          "The fraction is \\(400 \\times 9 \\times 4 = 14400\\).",
          "\\(\\sqrt{14400} = 120\\).",
        ],
        answer: "120",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sqrt{\\frac{0.0081 \\times 64}{0.25}}\\).",
        steps: [
          "Take each root: \\(\\sqrt{0.0081} = 0.09\\), \\(\\sqrt{64} = 8\\) and \\(\\sqrt{0.25} = 0.5\\).",
          "\\(\\frac{0.09 \\times 8}{0.5} = \\frac{0.72}{0.5} = 1.44\\).",
        ],
        answer: "1.44",
      },
      practiceSet: [
        { prompt: "What is \\(\\sqrt{0.0064}\\)?", answer: "0.08" },
        { prompt: "What is \\(\\sqrt{\\frac{196}{49}}\\)?", answer: "2" },
        { prompt: "What is \\(\\sqrt{2.25}\\)?", answer: "1.5" },
        { prompt: "What is \\(\\frac{0.056}{0.0007}\\)?", answer: "80" },
      ],
      pyqExampleId: "6061e457-75d7-410d-82c5-223d9c898325",
      traps: [
        {
          title: "Losing a zero when pairing decimals",
          body: "\\(\\frac{0.48}{0.0016}\\) is 300, not 30: move the point four places in both, \\(\\frac{4800}{16} = 300\\).",
        },
        {
          title: "Taking the root of an odd number of decimal places",
          body:
            "\\(\\sqrt{0.09} = 0.3\\), but \\(\\sqrt{0.9}\\) is about 0.949, not 0.3. A decimal has an easy root only when it has an even number of decimal places.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusiro-nested",
      name: "Nested roots, inside out",
      intuition:
        "A root inside a root inside a root is a set of brackets drawn as root signs. Start at the deepest one, and each layer turns into a perfect square for the next.",
      definition:
        "- Find the innermost root first, add it to the number beside it, then take the next root.\n" +
        "- Each layer usually lands on a perfect square. If one does not, an earlier step is wrong.\n" +
        "- Work any power inside a layer as you reach it: \\((3\\sqrt{2})^2 = 9 \\times 2 = 18\\).\n" +
        "- The answer may be printed in another form: \\(18 = (3\\sqrt{2})^2\\), so compare values, not looks.",
      authoredExample: {
        prompt: "Simplify: \\(\\sqrt{40 + \\sqrt{70 + \\sqrt{121}}}\\)",
        steps: [
          "Innermost: \\(\\sqrt{121} = 11\\), and \\(70 + 11 = 81\\).",
          "Next: \\(\\sqrt{81} = 9\\), and \\(40 + 9 = 49\\).",
          "Outer: \\(\\sqrt{49} = 7\\).",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(\\sqrt{58 + \\sqrt{30 + \\sqrt{36}}}\\)",
        steps: ["\\(\\sqrt{36} = 6\\), so \\(30 + 6 = 36\\) and \\(\\sqrt{36} = 6\\).", "\\(58 + 6 = 64\\), and \\(\\sqrt{64} = 8\\)."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Simplify: \\(\\sqrt{7 + \\sqrt{4}}\\)", answer: "3" },
        { prompt: "Simplify: \\(\\sqrt{20 + \\sqrt{256}}\\)", answer: "6" },
        { prompt: "What is \\((2\\sqrt{3})^2\\)?", answer: "12" },
      ],
      pyqExampleId: "4012babc-9e69-4a9d-bd2d-5aac1cf827de",
      traps: [
        {
          title: "Splitting a root over a sum",
          body: "\\(\\sqrt{16 + 9} = \\sqrt{25} = 5\\), not \\(4 + 3 = 7\\). Add first, then take the root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusiro-surds",
      name: "Simplifying surds",
      intuition:
        "A surd is a root that does not come out whole, such as \\(\\sqrt{2}\\). Surds behave like letters: only like ones add, and you make them alike by pulling squares out.",
      definition:
        "- Pull out the largest square factor: \\(\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}\\).\n" +
        "- Only like surds add: \\(3\\sqrt{5} + 2\\sqrt{5} = 5\\sqrt{5}\\), but \\(\\sqrt{2} + \\sqrt{3}\\) stays as it is.\n" +
        "- \\((\\sqrt{a} + \\sqrt{b})^2 = a + b + 2\\sqrt{ab}\\).\n" +
        "- In a fraction, look for the bottom inside the top: \\(5 + \\sqrt{10} = \\sqrt{5}(\\sqrt{5} + \\sqrt{2})\\).\n" +
        "- **Fast route:** in \\((\\sqrt{a} + \\sqrt{b})^2\\), make the surds alike first when you can: \\(\\sqrt{3} + \\sqrt{12} = 3\\sqrt{3}\\), whose square is 27. This works only when a and b leave the same number under the root.",
      formula: {
        label: "Surd rules",
        latex: "\\sqrt{m^2 n} = m\\sqrt{n} \\qquad (\\sqrt{a} + \\sqrt{b})^2 = a + b + 2\\sqrt{ab}",
      },
      authoredExample: {
        prompt: "Simplify: \\(\\sqrt{98} + \\sqrt{8} - \\sqrt{72}\\)",
        steps: [
          "\\(\\sqrt{98} = 7\\sqrt{2}\\), \\(\\sqrt{8} = 2\\sqrt{2}\\) and \\(\\sqrt{72} = 6\\sqrt{2}\\).",
          "All are like surds: \\(7\\sqrt{2} + 2\\sqrt{2} - 6\\sqrt{2} = 3\\sqrt{2}\\).",
        ],
        answer: "\\(3\\sqrt{2}\\)",
      },
      selfCheckExample: {
        prompt: "Simplify: \\((\\sqrt{6} + \\sqrt{24})^2\\)",
        steps: [
          "\\(\\sqrt{24} = 2\\sqrt{6}\\), so the bracket is \\(3\\sqrt{6}\\).",
          "\\((3\\sqrt{6})^2 = 9 \\times 6 = 54\\).",
          "Check: \\(6 + 24 + 2\\sqrt{144} = 30 + 24 = 54\\).",
        ],
        answer: "54",
      },
      practiceSet: [
        { prompt: "Write \\(\\sqrt{75}\\) in simplest form.", answer: "\\(5\\sqrt{3}\\)" },
        { prompt: "If \\(\\sqrt{y} = 4\\), what is \\(\\sqrt{y + 32}\\)?", answer: "\\(4\\sqrt{3}\\)" },
        { prompt: "Simplify: \\(\\frac{7 + \\sqrt{14}}{\\sqrt{7} + \\sqrt{2}}\\)", answer: "\\(\\sqrt{7}\\)" },
        { prompt: "Simplify: \\(4\\sqrt{3} + \\sqrt{27}\\)", answer: "\\(7\\sqrt{3}\\)" },
      ],
      pyqExampleId: "e6bf1146-fdcd-4527-b7ca-bb9ab6d7fab1",
      traps: [
        {
          title: "Adding unlike-looking surds by adding the numbers",
          body: "\\(\\sqrt{2} + \\sqrt{8}\\) is \\(\\sqrt{2} + 2\\sqrt{2} = 3\\sqrt{2}\\), not \\(\\sqrt{10}\\).",
        },
        {
          title: "Forgetting the middle term",
          body: "\\((\\sqrt{3} + \\sqrt{5})^2 = 8 + 2\\sqrt{15}\\), not 8. The square of a sum always has the cross term.",
        },
      ],
    },
  ],
};
