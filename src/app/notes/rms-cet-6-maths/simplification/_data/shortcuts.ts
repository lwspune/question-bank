import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SI_SHORTCUTS_NOTE: SubtopicNote = {
  subtopicName: "Large Numbers and Shortcuts",
  title: "Large Numbers and Shortcuts",
  oneLineDefinition:
    "Large-number questions turn on the opposite operations (a missing part of a sum by subtracting, of a product by dividing) and on taking a common factor out to make the arithmetic short.",
  whyItMatters:
    "Eight of the thirteen questions are on this page, seven EASY and one MODERATE. Four find a missing number from a sum or a product, two are everyday multiplying and dividing (apples in bags, students in classrooms), and three need a shortcut: a common factor of 1925, 12345 × 15 − 2469 × 25, and the square root of 1 9/16.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6sish-missing",
      name: "A missing number from a sum or a product",
      intuition:
        "If two numbers add to 11009 and one is 9999, the other is what is left when you take 9999 away. If two numbers multiply to 10800 and one is 90, the other is how many 90s make 10800. Each operation is undone by its opposite.",
      definition:
        "- **Sum known**: other number = **sum − known number**.\n" +
        "- **Product known**: other number = **product ÷ known number**.\n" +
        "- **Equal groups** (bags of 5, classrooms of 35): total = groups × size; groups = total ÷ size.\n" +
        "- Check by putting the answer back: 120 × 90 = 10800.",
      formula: {
        label: "Undoing",
        latex: "a + b = S \\Rightarrow b = S - a \\qquad a \\times b = P \\Rightarrow b = \\frac{P}{a}",
        symbols: [
          { symbol: "S, P", meaning: "the sum or product given" },
        ],
      },
      authoredExample: {
        prompt: "The product of two numbers is 2700. One of them is 36. Find the other.",
        steps: [
          "\\(2700 \\div 36 = 75\\).",
          "Check: \\(75 \\times 36 = 2700\\).",
        ],
        answer: "75",
      },
      selfCheckExample: {
        prompt: "The sum of two numbers is 5000. One is 2875. Find the other.",
        steps: ["5000 − 2875."],
        answer: "2125",
      },
      practiceSet: [
        { prompt: "Find the missing number: ? × 25 = 2000.", answer: "80" },
        { prompt: "A box holds 24 pencils. How many boxes are needed for 1200 pencils?", answer: "50" },
        { prompt: "A bus seats 52 people. How many people can 15 such buses seat?", answer: "780" },
        { prompt: "The sum of two numbers is 10000 and one is 7777. Find the other.", answer: "2223" },
      ],
      pyqExampleId: "d22b7a2a-bb13-409c-9fc7-198c89377b72",
      traps: [
        {
          title: "Multiplying when you should divide",
          body: "If the product is 44100 and one number is 12, the other is 44100 ÷ 12 = 3675, not 44100 × 12.",
        },
        {
          title: "Borrowing wrongly in a big subtraction",
          body: "11009 − 9999 is easiest as 11009 − 10000 + 1 = 1010.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6sish-common",
      name: "Taking a common factor out",
      intuition:
        "1925 × 383 + 413 × 1925 + 204 × 1925 looks like three hard multiplications. But 1925 is in every term, so it can be taken out once: 1925 × (383 + 413 + 204) = 1925 × 1000. The hard work disappears.",
      definition:
        "- **a × b + a × c = a × (b + c)** and **a × b − a × c = a × (b − c)**.\n" +
        "- Look for the **same number in every term**, even when the order is swapped (413 × 1925 is 1925 × 413).\n" +
        "- Sometimes the common factor is hidden: 2469 × 25 = 2469 × 5 × 5 = 12345 × 5, so it shares 12345 with 12345 × 15.\n" +
        "- The bracket often adds to a round number (1000, 100, 10).",
      formula: {
        label: "Common factor",
        latex: "a \\times b + a \\times c = a(b + c)",
        symbols: [
          { symbol: "a", meaning: "the number found in every term" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(437 \\times 68 + 437 \\times 32\\).",
        steps: [
          "437 is in both terms: \\(437 \\times (68 + 32) = 437 \\times 100\\).",
        ],
        answer: "43700",
      },
      selfCheckExample: {
        prompt: "Find \\(99 \\times 25 + 25\\).",
        steps: ["\\(25 = 25 \\times 1\\), so \\(25 \\times (99 + 1) = 2500\\)."],
        answer: "2500",
      },
      practiceSet: [
        { prompt: "Find \\(56 \\times 73 + 56 \\times 27\\).", answer: "5600" },
        { prompt: "Find \\(125 \\times 64 - 125 \\times 24\\).", answer: "5000" },
        { prompt: "Find \\(48 \\times 250 + 52 \\times 250\\).", answer: "25000" },
        { prompt: "Find \\(1111 \\times 9 - 3333 \\times 3\\).", answer: "0, since 3333 × 3 = 1111 × 9" },
      ],
      pyqExampleId: "6b9415fd-87ec-4446-a1bf-fb88b501302c",
      traps: [
        {
          title: "Multiplying every term out",
          body: "Spotting the common factor turns three long multiplications into one easy one. Always look for it first.",
        },
        {
          title: "Missing a hidden common factor",
          body: "2469 × 25 does not look like 12345 × something, but 2469 × 5 = 12345, so 2469 × 25 = 12345 × 5.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6sish-root",
      name: "Square root of a mixed number",
      intuition:
        "You cannot take the square root of 1 and of 9/16 separately and add them. Turn the mixed number into one fraction first: 1 9/16 = 25/16. Now the top and bottom are both perfect squares, so the root is 5/4.",
      definition:
        "- Change a **mixed number to an improper fraction** first.\n" +
        "- **√(a/b) = √a ÷ √b**: take the root of the top and the bottom.\n" +
        "- Learn the squares 1 to 20 (11² = 121, 12² = 144, 15² = 225, 20² = 400).",
      formula: {
        label: "Root of a fraction",
        latex: "\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}",
        symbols: [
          { symbol: "a, b", meaning: "perfect squares" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(\\sqrt{2\\frac{7}{9}}\\).",
        steps: [
          "\\(2\\frac{7}{9} = \\frac{25}{9}\\).",
          "\\(\\sqrt{\\frac{25}{9}} = \\frac{5}{3} = 1\\frac{2}{3}\\).",
        ],
        answer: "\\(1\\frac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sqrt{\\frac{49}{64}}\\).",
        steps: ["\\(\\frac{\\sqrt{49}}{\\sqrt{64}} = \\frac{7}{8}\\)."],
        answer: "\\(\\frac{7}{8}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\sqrt{1\\frac{11}{25}}\\).", answer: "\\(\\frac{6}{5} = 1\\frac{1}{5}\\)" },
        { prompt: "Find \\(\\sqrt{\\frac{81}{100}}\\).", answer: "\\(\\frac{9}{10}\\)" },
        { prompt: "Find \\(\\sqrt{6\\frac{1}{4}}\\).", answer: "\\(\\frac{5}{2} = 2\\frac{1}{2}\\)" },
        { prompt: "Find \\(\\sqrt{144}\\).", answer: "12" },
      ],
      pyqExampleId: "9fc27230-7ab7-45d8-99c5-6d402ddabcc9",
      traps: [
        {
          title: "Rooting the parts of a mixed number separately",
          body: "√(1 9/16) is not 1 + 3/4. Make it 25/16 first; the root is 5/4 = 1 1/4.",
        },
      ],
    },
  ],
};
