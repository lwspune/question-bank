import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SI_INDICES_NOTE: SubtopicNote = {
  subtopicName: "Laws of Indices",
  title: "Laws of Indices",
  oneLineDefinition:
    "Powers of the same base multiply by adding their indices and divide by subtracting them, so write every number as a power of one base first.",
  whyItMatters:
    "Eleven questions in the bank, six EASY and five MODERATE. Six of them turn on one step: writing 0.125, 27 or 256 as a power of 2 or 3. After that only the indices need adding, which is far quicker than multiplying the numbers out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusiin-laws",
      name: "The laws of indices",
      intuition:
        "An index counts how many times a base is multiplied by itself. Multiplying two powers of the same base just joins the two counts, which is why the indices add.",
      definition:
        "- \\(a^m \\times a^n = a^{m+n}\\), \\(a^m \\div a^n = a^{m-n}\\) and \\((a^m)^n = a^{mn}\\).\n" +
        "- \\(a^0 = 1\\), \\(a^{-n} = \\frac{1}{a^n}\\), \\(a^{\\frac{1}{n}} = \\sqrt[n]{a}\\) and \\(a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m\\).\n" +
        "- \\((ab)^n = a^n b^n\\), and \\(\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n\\).\n" +
        "- With letters in the index, the same laws act on the expressions: \\(2^{3x} \\times 2^{x+1} = 2^{4x+1}\\).\n" +
        "- **Fast route:** to test an option with letters, put in an easy value such as \\(x = 1\\). This rules out wrong options quickly; if two options agree at that value, try a second one.",
      formula: {
        label: "Laws of indices",
        latex:
          "a^m a^n = a^{m+n} \\quad \\frac{a^m}{a^n} = a^{m-n} \\quad (a^m)^n = a^{mn} \\quad a^{-n} = \\frac{1}{a^n} \\quad a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m",
      },
      authoredExample: {
        prompt: "Simplify: \\(\\frac{7^{2x} \\times (7^3)^{(x+1)}}{7^{4x+2}}\\)",
        steps: [
          "Power of a power: \\((7^3)^{x+1} = 7^{3x+3}\\).",
          "Numerator: \\(7^{2x + 3x + 3} = 7^{5x+3}\\).",
          "Divide: \\(7^{5x + 3 - (4x + 2)} = 7^{x+1}\\).",
          "Check with \\(x = 0\\): \\(\\frac{1 \\times 343}{49} = 7 = 7^1\\).",
        ],
        answer: "\\(7^{x+1}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(a^4 \\times a^2 = a^p\\) and \\(\\frac{a^7}{a^q} = a^3\\), find \\(p - q\\).",
        steps: ["\\(a^{4+2} = a^6\\), so \\(p = 6\\).", "\\(7 - q = 3\\), so \\(q = 4\\), and \\(p - q = 2\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "What is \\(5^0 + 2^{-1}\\)?", answer: "\\(\\frac{3}{2}\\)" },
        { prompt: "What is \\(64^{\\frac{2}{3}}\\)?", answer: "16" },
        { prompt: "Simplify: \\(\\frac{2^6 \\times 3^4}{2^4 \\times 3^2}\\)", answer: "36" },
        { prompt: "If \\(13^{0.4} = p\\), \\(13^{0.6} = q\\) and \\(p^k = q^2\\), find \\(k\\).", answer: "3" },
      ],
      pyqExampleId: "f9045f43-9f86-4f0a-b603-d45c0339548a",
      traps: [
        {
          title: "Multiplying the indices of a product",
          body:
            "\\(a^3 \\times a^4 = a^7\\), not \\(a^{12}\\). Indices multiply only for a power of a power: \\((a^3)^4 = a^{12}\\).",
        },
        {
          title: "Subtracting indices of different bases",
          body:
            "\\(\\frac{6^5}{2^3}\\) is not \\(3^2\\): the law needs one base. Write \\(6^5 = 2^5 \\times 3^5\\), so the value is \\(2^2 \\times 3^5 = 972\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusiin-base",
      name: "One base for everything",
      intuition:
        "A product like \\(0.25 \\times 8 \\times 32\\) looks messy only until each number is written as a power of 2. Then the whole product is a single power, found by adding the indices.",
      definition:
        "- Powers of 2: \\(0.5 = 2^{-1}\\), \\(0.25 = 2^{-2}\\), \\(0.125 = 2^{-3}\\), \\(0.0625 = 2^{-4}\\), \\(16 = 2^4\\), \\(64 = 2^6\\), \\(256 = 2^8\\), \\(1024 = 2^{10}\\).\n" +
        "- Powers of 3: \\(9 = 3^2\\), \\(27 = 3^3\\), \\(81 = 3^4\\), \\(243 = 3^5\\), \\(729 = 3^6\\).\n" +
        "- When several bases appear, split each number into primes: \\(36 = 2^2 \\times 3^2\\), \\(100 = 2^2 \\times 5^2\\), \\(216 = 2^3 \\times 3^3\\).\n" +
        "- Add the indices of each prime on top, subtract those below, and multiply what is left.\n" +
        "- **Fast route:** pair each 2 with a 5 to make a 10: \\(2^3 \\times 5^4 = 10^3 \\times 5 = 5000\\). The leftover factor still has to be multiplied in.",
      formula: {
        label: "Decimals as powers of 2",
        latex: "0.5 = 2^{-1} \\quad 0.25 = 2^{-2} \\quad 0.125 = 2^{-3} \\quad 0.0625 = 2^{-4}",
      },
      authoredExample: {
        prompt: "Find the value of \\(0.5 \\times 16^2 \\times 4^{-3} \\times 0.0625 \\times 64\\).",
        steps: [
          "As powers of 2: \\(0.5 = 2^{-1}\\), \\(16^2 = 2^8\\), \\(4^{-3} = 2^{-6}\\), \\(0.0625 = 2^{-4}\\), \\(64 = 2^6\\).",
          "Add the indices: \\(-1 + 8 - 6 - 4 + 6 = 3\\).",
          "The value is \\(2^3 = 8\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(\\frac{81^{\\frac{3}{4}} \\times 3^{-2}}{9^{\\frac{1}{2}}}\\)",
        steps: [
          "\\(81^{\\frac{3}{4}} = 3^3\\) and \\(9^{\\frac{1}{2}} = 3^1\\).",
          "\\(3^{3 - 2 - 1} = 3^0 = 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Write 0.0625 as a power of 2.", answer: "\\(2^{-4}\\)" },
        { prompt: "What is \\(2^5 \\times 5^5\\)?", answer: "100000" },
        { prompt: "Find \\(32 \\times 0.125 \\div 2^{-2}\\).", answer: "16" },
        { prompt: "Simplify: \\(\\frac{(2^3 \\times 4)^2}{16^2}\\)", answer: "4" },
      ],
      pyqExampleId: "a67a3e78-4a18-43a3-8c2f-407929eae820",
      traps: [
        {
          title: "Reading a decimal as a positive power",
          body: "\\(0.125 = \\frac{1}{8} = 2^{-3}\\). Writing it as \\(2^3\\) adds 6 to the total index and the answer comes out 64 times too big.",
        },
        {
          title: "Dividing by a negative power",
          body: "\\(1 \\div 2^{-3} = 2^3 = 8\\), not \\(\\frac{1}{8}\\). Dividing by a power changes the sign of its index.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusiin-factor",
      name: "Taking out the smallest power",
      intuition:
        "When powers of one base are added rather than multiplied, no law joins them. Take out the smallest power as a common factor, and what is left is a sum of small whole numbers.",
      definition:
        "- \\(a^{m} + a^{n} = a^{m}\\left(1 + a^{n-m}\\right)\\) when \\(m\\) is the smaller index.\n" +
        "- With negative indices, the smallest is the most negative one.\n" +
        "- If a sum of powers equals \\(k \\times a^p\\), divide every term by \\(a^p\\): this subtracts \\(p\\) from each index.",
      formula: {
        label: "Common factor of powers",
        latex: "a^{m} + a^{n} = a^{m}\\left(1 + a^{n-m}\\right)",
      },
      authoredExample: {
        prompt: "If \\(2^{-10} + 2^{-8} + 2^{-7} = k \\times 2^{-12}\\), find \\(k\\).",
        steps: [
          "Divide every term by \\(2^{-12}\\): the indices become \\(2\\), \\(4\\) and \\(5\\).",
          "\\(k = 2^2 + 2^4 + 2^5 = 4 + 16 + 32 = 52\\).",
        ],
        answer: "52",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\frac{5^8 - 5^6}{5^6}\\).",
        steps: ["Take out \\(5^6\\): \\(5^6(5^2 - 1)\\).", "Dividing by \\(5^6\\) leaves \\(25 - 1 = 24\\)."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Simplify: \\(3^5 + 3^5 + 3^5\\)", answer: "\\(3^6 = 729\\)" },
        { prompt: "What is \\(2^{12} - 2^{10}\\)?", answer: "\\(3 \\times 2^{10} = 3072\\)" },
        { prompt: "If \\(10^{-3} + 10^{-2} = k \\times 10^{-3}\\), find \\(k\\).", answer: "11" },
      ],
      pyqExampleId: "cb92c785-cecb-4f2a-acf4-991ba1211396",
      traps: [
        {
          title: "Adding indices across a plus sign",
          body: "\\(2^3 + 2^4\\) is \\(8 + 16 = 24\\), not \\(2^7 = 128\\). Indices add only when the powers are multiplied.",
        },
      ],
    },
  ],
};
