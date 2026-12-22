import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_NS_FRACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Fractions and Decimals",
  title: "Fractions and Decimals",
  oneLineDefinition:
    "Fractions, decimals and integers are all rational numbers; the papers test which operations keep them rational, how to compare and order them, how to divide and use reciprocals and negative powers, and how to turn recurring decimals into fractions.",
  whyItMatters:
    "16 questions: two from August 2023, eight from the 2024 papers and six from the 2026 papers. They ask about the properties of rational numbers (closure, zero and integers as rationals), the largest and smallest of a set of fractions and which fractions lie between two others, the other number when a product is given, expressions with negative powers, long sums in fractions and decimals, and recurring decimals such as 0.4 recurring.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2mnsfr-rational",
      name: "Rational numbers and closure",
      intuition:
        "A rational number is anything you can write as one integer over another, so integers, zero and every fraction are all inside the family.",
      definition:
        "- A **rational number** is a number that can be written as \\(\\frac{p}{q}\\), where \\(p\\) and \\(q\\) are integers and \\(q \\neq 0\\).\n" +
        "- Every integer is rational (\\(-4 = \\frac{-4}{1}\\)), **zero is rational** (\\(0 = \\frac{0}{1}\\)), and every fraction is rational.\n" +
        "- A set of numbers is **closed** under an operation when the operation on any two numbers of the set always gives a number of the same set.\n" +
        "- Rational numbers are closed under **addition, subtraction and multiplication**, but **not under division**, because division by zero is not defined.\n" +
        "- Between any two rational numbers there are countless other rational numbers.\n" +
        "- The **reciprocal** of \\(\\frac{a}{b}\\) is \\(\\frac{b}{a}\\); a number times its reciprocal is 1. Zero has no reciprocal.",
      table: {
        columns: ["Operation", "Whole numbers", "Integers", "Rational numbers"],
        rows: [
          { cells: ["Addition", "Closed", "Closed", "Closed"] },
          { cells: ["Subtraction", "Not closed: 5 − 7 = −2", "Closed", "Closed"] },
          { cells: ["Multiplication", "Closed", "Closed", "Closed"] },
          {
            cells: ["Division", "Not closed: 5 ÷ 8 = 5/8", "Not closed: 5 ÷ 8 = 5/8", "Not closed: a number ÷ 0 is not defined"],
            noteAmber: "1 March 2026: 'closed under division' is the statement that is not true for rational numbers.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which of these are rational numbers: \\(-5\\), \\(0\\), \\(\\frac{2}{3}\\), \\(1.25\\)?",
        steps: [
          "\\(-5 = \\frac{-5}{1}\\) and \\(0 = \\frac{0}{1}\\).",
          "\\(\\frac{2}{3}\\) is already a fraction of integers, and \\(1.25 = \\frac{125}{100} = \\frac{5}{4}\\).",
        ],
        answer: "All four are rational",
      },
      practiceSet: [
        { prompt: "Write \\(-4\\) in the form \\(\\frac{p}{q}\\).", answer: "\\(\\frac{-4}{1}\\) (or \\(\\frac{-8}{2}\\))" },
        { prompt: "Are integers closed under division? Give an example.", answer: "No: \\(3 \\div 4 = \\frac{3}{4}\\) is not an integer." },
        { prompt: "Is the sum of \\(\\frac{2}{3}\\) and \\(-\\frac{5}{6}\\) a rational number?", answer: "Yes: \\(\\frac{4}{6} - \\frac{5}{6} = -\\frac{1}{6}\\)." },
        { prompt: "What is the reciprocal of \\(-\\frac{7}{9}\\), and which rational number has no reciprocal?", answer: "\\(-\\frac{9}{7}\\); 0 has no reciprocal." },
      ],
      pyqExampleId: "83116755-fb6c-48f8-a61c-90759695e209",
      traps: [
        {
          title: "Zero is a rational number",
          body: "\\(0 = \\frac{0}{1}\\), so a statement such as '0 is not a rational number' is false (January 2024).",
        },
        {
          title: "Division fails only because of zero",
          body: "Dividing one non-zero rational number by another always gives a rational number. Closure under division fails because of the single case of dividing by 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnsfr-compare",
      name: "Comparing and ordering fractions",
      intuition:
        "Fractions are easy to compare once they speak the same language: the same denominator, or decimals.",
      definition:
        "- To compare fractions, give them a **common denominator** (the LCM of the denominators), or change each to a **decimal**, or **cross multiply**.\n" +
        "- Change a mixed number to an improper fraction first: \\(1\\frac{2}{7} = \\frac{9}{7}\\). A mixed number is greater than every proper fraction.\n" +
        "- Move a minus sign to the numerator: \\(\\frac{5}{-8} = \\frac{-5}{8}\\).\n" +
        "- For **negative** fractions, the one with the bigger size is the smaller number: \\(-\\frac{3}{4} < -\\frac{2}{3}\\).\n" +
        "- A number lies **between** two others when it is greater than the smaller one and less than the bigger one. Check both ends.\n" +
        "- The mean of two fractions always lies between them, which gives a quick fraction in between.",
      formula: {
        label: "Cross multiplication",
        latex: "\\frac{a}{b} > \\frac{c}{d} \\text{ exactly when } a \\times d > b \\times c \\quad (b > 0,\\ d > 0)",
      },
      authoredExample: {
        prompt: "Arrange \\(-\\frac{2}{3}\\), \\(\\frac{5}{-6}\\) and \\(-\\frac{3}{4}\\) in ascending order.",
        steps: [
          "Move the minus sign to the top: \\(\\frac{5}{-6} = -\\frac{5}{6}\\).",
          "The LCM of 3, 6 and 4 is 12: \\(-\\frac{2}{3} = -\\frac{8}{12}\\), \\(-\\frac{5}{6} = -\\frac{10}{12}\\), \\(-\\frac{3}{4} = -\\frac{9}{12}\\).",
          "For negative numbers, the bigger top is the smaller number: \\(-\\frac{10}{12} < -\\frac{9}{12} < -\\frac{8}{12}\\).",
        ],
        answer: "\\(\\frac{5}{-6} < -\\frac{3}{4} < -\\frac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Which is larger: \\(\\frac{7}{9}\\) or \\(\\frac{4}{5}\\)?",
        steps: [
          "Cross multiply: \\(7 \\times 5 = 35\\) and \\(9 \\times 4 = 36\\).",
          "\\(35 < 36\\), so \\(\\frac{7}{9} < \\frac{4}{5}\\).",
        ],
        answer: "\\(\\frac{4}{5}\\)",
      },
      practiceSet: [
        { prompt: "Find the largest of \\(\\frac{2}{3}\\), \\(\\frac{5}{8}\\) and \\(\\frac{7}{11}\\).", answer: "\\(\\frac{2}{3}\\)", method: "As decimals: about 0.667, 0.625 and 0.636." },
        { prompt: "Does \\(-0.4\\) lie between \\(-\\frac{1}{2}\\) and \\(-\\frac{1}{3}\\)?", answer: "Yes: \\(-0.5 < -0.4 < -0.333\\ldots\\)" },
        { prompt: "Find the difference between \\(1\\frac{1}{2}\\) and \\(\\frac{5}{6}\\).", answer: "\\(\\frac{9}{6} - \\frac{5}{6} = \\frac{4}{6} = \\frac{2}{3}\\)" },
        { prompt: "Write one rational number between \\(\\frac{1}{4}\\) and \\(\\frac{1}{3}\\).", answer: "\\(\\frac{7}{24}\\), the mean of the two", method: "\\(\\left(\\frac{3}{12} + \\frac{4}{12}\\right) \\div 2 = \\frac{7}{24}\\)." },
      ],
      pyqExampleId: "b14faabc-73b8-4c57-9840-74130a6d975e",
      traps: [
        {
          title: "A bigger denominator is not a bigger fraction",
          body: "\\(\\frac{9}{16}\\) has a bigger denominator than \\(\\frac{4}{7}\\) but is smaller (0.5625 against about 0.571). Compare the values, not the parts.",
        },
        {
          title: "Negatives turn the order round",
          body: "\\(\\frac{3}{4} > \\frac{2}{3}\\), but \\(-\\frac{3}{4} < -\\frac{2}{3}\\). And \\(-\\frac{3}{4} = -0.75\\) does not lie between \\(-0.7\\) and \\(-0.25\\) (December 2024).",
        },
        {
          title: "Watch the sign in the denominator",
          body: "\\(\\frac{5}{-8}\\) is negative, \\(-0.625\\). Do not read it as \\(\\frac{5}{8}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnsfr-operations",
      name: "Dividing fractions, reciprocals and negative powers",
      intuition:
        "Dividing by a fraction is multiplying by it turned upside down, and a negative power is just an instruction to turn the base upside down.",
      definition:
        "- To **divide** by a fraction, multiply by its reciprocal: \\(\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}\\).\n" +
        "- If the product of two numbers is \\(P\\) and one of them is \\(a\\), the other is \\(P \\div a\\).\n" +
        "- A **negative power** means the reciprocal: \\(a^{-n} = \\frac{1}{a^{n}}\\) and \\(\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{n}\\). So \\(x^{-1}\\) is just the reciprocal of \\(x\\).\n" +
        "- The sign: a negative base with an **odd** power stays negative, \\(\\left(-\\frac{1}{3}\\right)^{-3} = (-3)^3 = -27\\); with an **even** power it becomes positive.\n" +
        "- In a long expression, **'of' means multiply** and is done first, then division and multiplication from left to right, then addition and subtraction.",
      formula: {
        label: "Negative powers of a fraction",
        latex: "\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{n}, \\qquad a \\neq 0,\\ b \\neq 0",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\left(-\\frac{2}{5}\\right)^{-2} \\div \\left(\\frac{1}{2}\\right)^{-3}\\).",
        steps: [
          "Turn each base upside down: \\(\\left(-\\frac{2}{5}\\right)^{-2} = \\left(-\\frac{5}{2}\\right)^{2} = \\frac{25}{4}\\). The even power makes it positive.",
          "\\(\\left(\\frac{1}{2}\\right)^{-3} = 2^{3} = 8\\).",
          "Divide: \\(\\frac{25}{4} \\div 8 = \\frac{25}{4} \\times \\frac{1}{8} = \\frac{25}{32}\\).",
        ],
        answer: "\\(\\frac{25}{32}\\)",
      },
      selfCheckExample: {
        prompt: "By which number should \\(\\frac{2}{3}\\) be multiplied to get \\(-\\frac{8}{9}\\)?",
        steps: [
          "The number is \\(-\\frac{8}{9} \\div \\frac{2}{3} = -\\frac{8}{9} \\times \\frac{3}{2}\\).",
          "\\(= -\\frac{24}{18} = -\\frac{4}{3}\\).",
        ],
        answer: "\\(-\\frac{4}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find the reciprocal of \\(\\left(-\\frac{3}{5}\\right)^{-1}\\).", answer: "\\(-\\frac{3}{5}\\)", method: "\\(\\left(-\\frac{3}{5}\\right)^{-1} = -\\frac{5}{3}\\), and its reciprocal is \\(-\\frac{3}{5}\\)." },
        { prompt: "Simplify \\(\\left(\\frac{2}{3}\\right)^{-2}\\).", answer: "\\(\\frac{9}{4}\\)" },
        { prompt: "Find \\(\\frac{3}{4}\\) of \\(\\frac{8}{9} \\div \\frac{2}{3}\\).", answer: "1", method: "'Of' first: \\(\\frac{3}{4} \\times \\frac{8}{9} = \\frac{2}{3}\\), then \\(\\frac{2}{3} \\div \\frac{2}{3} = 1\\)." },
        { prompt: "The product of two numbers is \\(\\frac{6}{5}\\) and one of them is \\(-\\frac{3}{10}\\). Find the other.", answer: "\\(-4\\)", method: "\\(\\frac{6}{5} \\times \\left(-\\frac{10}{3}\\right) = -4\\)." },
      ],
      pyqExampleId: "7f7801b5-ce3e-4fcf-a6ba-8525d627d4e1",
      traps: [
        {
          title: "A negative power does not make a number negative",
          body: "\\(2^{-3} = \\frac{1}{8}\\), a positive number. Only the sign of the base and an odd power make the result negative.",
        },
        {
          title: "Reciprocal of a reciprocal",
          body: "\\(x^{-1}\\) is the reciprocal of \\(x\\), so the reciprocal of \\(x^{-1}\\) is \\(x\\) itself. Read the question twice: 'the reciprocal of \\(\\left(-\\frac{7}{4}\\right)^{-1}\\)' is \\(-\\frac{7}{4}\\) (August 2023).",
        },
        {
          title: "'Of' before division",
          body: "In '\\(\\frac{5}{7}\\) of \\(\\frac{35}{12} \\div \\frac{28}{9}\\)', multiply \\(\\frac{5}{7} \\times \\frac{35}{12}\\) first and divide after (1 March 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnsfr-decimals",
      name: "Decimals and recurring decimals",
      intuition:
        "A digit that repeats for ever is a fraction in disguise: one repeating digit hides a denominator of 9, two repeating digits hide 99.",
      definition:
        "- To **add or subtract** decimals, line up the decimal points and fill empty places with zeros.\n" +
        "- Multiplying the top and the bottom of a division by the same power of 10 does not change its value: \\(\\frac{0.84}{0.007} = \\frac{840}{7} = 120\\). In a long fraction, pair each top number with a bottom number that divides it neatly.\n" +
        "- A **recurring** decimal has a digit or a block of digits that repeats for ever, shown with a bar: \\(0.\\overline{6} = 0.666\\ldots\\)\n" +
        "- One repeating digit right after the point: \\(0.\\overline{a} = \\frac{a}{9}\\). Two: \\(0.\\overline{ab} = \\frac{ab}{99}\\).\n" +
        "- When one digit comes before the repeat: \\(0.a\\overline{b} = \\frac{ab - a}{90}\\). So \\(0.0\\overline{3} = \\frac{3}{90} = \\frac{1}{30}\\).",
      formula: {
        label: "Recurring decimals as fractions",
        latex: "0.\\overline{a} = \\frac{a}{9}, \\qquad 0.\\overline{ab} = \\frac{ab}{99}, \\qquad 0.a\\overline{b} = \\frac{ab - a}{90}",
        symbols: [
          { symbol: "ab", meaning: "the two-digit number made of the digits a and b" },
        ],
      },
      authoredExample: {
        prompt: "Write \\(0.1\\overline{6}\\) as a fraction in its lowest terms.",
        steps: [
          "One digit (1) comes before the repeating digit (6), so use \\(\\frac{ab - a}{90}\\).",
          "\\(ab = 16\\) and \\(a = 1\\): \\(\\frac{16 - 1}{90} = \\frac{15}{90}\\).",
          "Divide top and bottom by 15: \\(\\frac{15}{90} = \\frac{1}{6}\\). Check: \\(1 \\div 6 = 0.1666\\ldots\\)",
        ],
        answer: "\\(\\frac{1}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(0.\\overline{36}\\) as a fraction in its lowest terms.",
        steps: [
          "Two digits repeat, so \\(0.\\overline{36} = \\frac{36}{99}\\).",
          "Divide top and bottom by 9: \\(\\frac{4}{11}\\).",
        ],
        answer: "\\(\\frac{4}{11}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(1.25 + 0.075 - 0.3\\).", answer: "1.025" },
        { prompt: "Find \\(0.84 \\div 0.007\\).", answer: "120", method: "\\(\\frac{840}{7} = 120\\)." },
        { prompt: "Write \\(0.\\overline{7}\\) as a fraction.", answer: "\\(\\frac{7}{9}\\)" },
        { prompt: "What must be added to 0.68 to get 2?", answer: "1.32" },
      ],
      pyqExampleId: "9b4fa1d1-5bd6-4294-ab8b-6bb4034103d4",
      traps: [
        {
          title: "0.3 recurring is not three tenths",
          body: "\\(0.\\overline{3} = \\frac{3}{9} = \\frac{1}{3}\\), but \\(0.3 = \\frac{3}{10}\\). The bar changes the denominator from 10 to 9.",
        },
        {
          title: "Where the bar starts matters",
          body: "\\(0.0\\overline{3} = \\frac{1}{30}\\), while \\(0.\\overline{03} = \\frac{3}{99} = \\frac{1}{33}\\) and \\(0.\\overline{33} = \\frac{1}{3}\\). Read the bar before you choose (August 2023).",
        },
        {
          title: "Keep track of the sign in a decimal sum",
          body: "\\(1.011 + 10.11 - 12.101\\) is negative: \\(-0.98\\). Finding what to add to a negative number to reach 1.1 means adding its size to 1.1 (January 2024).",
        },
      ],
    },
  ],
};
