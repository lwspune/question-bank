import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SI_BODMAS_NOTE: SubtopicNote = {
  subtopicName: "BODMAS, Fractions and Decimals",
  title: "BODMAS, Fractions and Decimals",
  oneLineDefinition:
    "Simplifying means doing the operations in a fixed order: brackets, then of, then division and multiplication from left to right, then addition and subtraction from left to right, with fractions brought to one denominator before they are added.",
  whyItMatters:
    "Ten questions in the bank, eight EASY and two MODERATE. Six come from the 2024 shifts and four from the 2025 shifts. The 2024 rows are long strings of signs, brackets and the word of; the 2025 rows add, subtract and share out fractions and mixed numbers, or turn a recurring decimal into a fraction. Every one is pure order of work, so a slip in the order is the only way to lose the mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslsibo-order",
      name: "BODMAS order and the word of",
      intuition:
        "A long sum is like a recipe: the steps only give the right dish when they are done in the right order. BODMAS is that order, and the one rule people forget is that division and multiplication are equals, done in the order they are written.",
      definition:
        "- **B**rackets first, then **O**f, then **D**ivision and **M**ultiplication, then **A**ddition and **S**ubtraction.\n" +
        "- **Of** means multiply, but it is done before any \\(\\div\\) or \\(\\times\\) in the same line: \\(30 \\div 5 \\text{ of } 3 = 30 \\div 15 = 2\\).\n" +
        "- **D and M are equals.** Work them from left to right, whichever comes first. The same holds for A and S.\n" +
        "- **Fast route**: write a run of \\(\\div\\) and \\(\\times\\) as one fraction. A number just after a \\(\\div\\) goes below the line; a number after a \\(\\times\\) goes on top. So \\(18 \\div 9 \\times 5 = \\frac{18 \\times 5}{9}\\), and you can cancel before you multiply.\n" +
        "- The fraction route is safe only for a plain run of \\(\\div\\) and \\(\\times\\). A number after \\(\\div\\) joined by \"of\" or a bracket goes below the line with it; a \\(+\\) or \\(-\\) ends the run.",
      formula: {
        label: "A run of division and multiplication, and the word of",
        latex: "a \\div b \\times c = \\frac{a \\times c}{b} \\qquad a \\div b \\text{ of } c = \\frac{a}{b \\times c}",
        symbols: [
          { symbol: "a, b, c", meaning: "the numbers in the run, in the order they are written" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\(36 \\div 3 \\text{ of } 4 \\times 5 + 14 - 48 \\div 6 \\times 2\\).",
        steps: [
          "Of first: \\(3 \\text{ of } 4 = 12\\), so the first term is \\(36 \\div 12 \\times 5\\).",
          "Left to right: \\(36 \\div 12 = 3\\), then \\(3 \\times 5 = 15\\).",
          "Last term, left to right: \\(48 \\div 6 = 8\\), then \\(8 \\times 2 = 16\\).",
          "Now add and subtract from the left: \\(15 + 14 - 16 = 13\\).",
        ],
        answer: "13",
      },
      selfCheckExample: {
        prompt: "Simplify \\(45 \\div 5 \\times 3 - 2 \\times 6 + 4\\).",
        steps: [
          "\\(45 \\div 5 \\times 3 = 9 \\times 3 = 27\\), and \\(2 \\times 6 = 12\\).",
          "\\(27 - 12 + 4 = 19\\).",
        ],
        answer: "19",
      },
      practiceSet: [
        { prompt: "Simplify \\(60 \\div 4 \\times 2 - 7\\).", answer: "23 (\\(15 \\times 2 - 7\\))" },
        { prompt: "Simplify \\(72 \\div 2 \\text{ of } 6 + 5 \\times 3\\).", answer: "21 (\\(72 \\div 12 + 15\\))" },
        { prompt: "Simplify \\(7 + 40 \\div 8 \\times 6 - 9\\).", answer: "28 (\\(7 + 30 - 9\\))" },
        { prompt: "Is \\(90 \\div 3 \\times 5\\) equal to 6 or to 150?", answer: "150 (\\(30 \\times 5\\), left to right)" },
      ],
      pyqExampleId: "193e95d0-bcab-44f1-8b4e-0fc9e4ccad03",
      traps: [
        {
          title: "Doing every multiplication before any division",
          body:
            "Division and multiplication have the same rank, so they go from left to right. \\(24 \\div 4 \\times 2\\) is \\(6 \\times 2 = 12\\), not \\(24 \\div 8 = 3\\).",
        },
        {
          title: "Reading of as an ordinary times sign",
          body:
            "Of is done before \\(\\div\\) and \\(\\times\\). \\(30 \\div 5 \\text{ of } 2\\) is \\(30 \\div 10 = 3\\). Read as \\(30 \\div 5 \\times 2\\) it would wrongly give 12.",
        },
        {
          title: "Doing all the additions before the subtractions",
          body:
            "Addition and subtraction also go from left to right. \\(20 - 6 + 4\\) is \\(14 + 4 = 18\\), not \\(20 - 10 = 10\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslsibo-brackets",
      name: "Nested brackets and signs",
      intuition:
        "Nested brackets are like boxes inside boxes: you cannot open the big box until the small one inside it is unpacked. Turn the innermost bracket into one number, then the next one out, and the outside takes care of itself.",
      definition:
        "- Work the **innermost** bracket first: round \\(( )\\), then curly \\(\\{ \\}\\), then square \\([ ]\\). A bar drawn over numbers counts as a bracket and goes before all of them.\n" +
        "- Inside every bracket, BODMAS still applies: \\(\\{14 - 2 \\times 3\\} = 8\\).\n" +
        "- **A minus sign before a bracket** flips every sign inside when the bracket is removed: \\(a - (b - c) = a - b + c\\).\n" +
        "- **Minus a negative is plus**: \\(9 - (-4) = 13\\).\n" +
        "- **Fast route**: shrink each bracket to a single number before you touch anything outside it, and write that number down. The rest is then a short line of BODMAS, and the options are usually far enough apart that a rough size check catches a slip.",
      formula: {
        label: "Removing a bracket after a minus sign",
        latex: "a - (b - c) = a - b + c \\qquad a - (-b) = a + b",
      },
      authoredExample: {
        prompt: "Simplify \\(80 - [6 \\times \\{15 - (4 + 2) \\times 2\\} + 5]\\).",
        steps: [
          "Innermost bracket: \\(4 + 2 = 6\\).",
          "Curly bracket: \\(15 - 6 \\times 2 = 15 - 12 = 3\\).",
          "Square bracket: \\(6 \\times 3 + 5 = 23\\).",
          "Outside: \\(80 - 23 = 57\\).",
        ],
        answer: "57",
      },
      selfCheckExample: {
        prompt: "Simplify \\(50 - \\{12 - (-3) + 8 \\div 4\\}\\).",
        steps: [
          "Inside the curly bracket: \\(12 + 3 + 2 = 17\\).",
          "\\(50 - 17 = 33\\).",
        ],
        answer: "33",
      },
      practiceSet: [
        { prompt: "Simplify \\(3 \\times \\{20 - (5 + 7)\\}\\).", answer: "24 (\\(3 \\times 8\\))" },
        { prompt: "Simplify \\(40 - [10 - \\{6 - (8 - 5)\\}]\\).", answer: "33 (\\(40 - 7\\))" },
        { prompt: "Simplify \\(100 - (-6) - \\{9 - 15\\}\\).", answer: "112 (\\(100 + 6 + 6\\))" },
        { prompt: "Simplify \\(5 \\times [18 \\div (2 \\times 3) + 4]\\).", answer: "35 (\\(5 \\times 7\\))" },
      ],
      pyqExampleId: "bc445e4f-df98-4a92-b505-f151b831ec13",
      traps: [
        {
          title: "Dropping a bracket after a minus without flipping its signs",
          body:
            "\\(30 - (12 - 5)\\) is \\(30 - 7 = 23\\). Removing the bracket gives \\(30 - 12 + 5\\), with the 5 turned to plus, not \\(30 - 12 - 5 = 13\\).",
        },
        {
          title: "Treating minus a negative as minus",
          body: "Taking away a negative number adds it: \\(9 - (-4) = 13\\), not 5.",
        },
        {
          title: "Forgetting BODMAS inside a bracket",
          body:
            "The order of operations holds inside a bracket too. \\(\\{14 - 2 \\times 3\\}\\) is \\(14 - 6 = 8\\), not \\(12 \\times 3 = 36\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslsibo-fractions",
      name: "Fractions, mixed numbers and recurring decimals",
      intuition:
        "Halves and thirds cannot be added as they stand, just as rupees and dollars cannot. Change both into the same small unit first (twelfths, say), and then the counting is ordinary adding.",
      definition:
        "- **A mixed number** \\(a\\frac{b}{c}\\) is \\(a + \\frac{b}{c} = \\frac{ac + b}{c}\\). So \\(2\\frac{1}{3} = \\frac{7}{3}\\).\n" +
        "- **To add or subtract**, put the fractions over the LCM of their denominators, then add the tops.\n" +
        "- **Fast route for mixed numbers**: add the whole parts and the fraction parts separately. If the fraction part of a subtraction goes below zero, borrow 1 from the whole part.\n" +
        "- **To divide by a fraction**, multiply by it turned upside down. Dividing by a whole number \\(n\\) multiplies the denominator by \\(n\\).\n" +
        "- **Decimals to know**: \\(\\frac{1}{2} = 0.5\\), \\(\\frac{1}{4} = 0.25\\), \\(\\frac{1}{5} = 0.2\\), \\(\\frac{1}{8} = 0.125\\), \\(\\frac{3}{8} = 0.375\\), \\(\\frac{5}{8} = 0.625\\).\n" +
        "- **A recurring decimal**: a block of \\(k\\) repeating digits right after the point is that block over \\(k\\) nines: \\(0.777\\ldots = \\frac{7}{9}\\), \\(0.4545\\ldots = \\frac{45}{99} = \\frac{5}{11}\\). If one digit comes before the repeat, take (all the digits minus the digit that does not repeat) over 90: \\(0.8333\\ldots = \\frac{83 - 8}{90} = \\frac{5}{6}\\).\n" +
        "- **Option check**: when a question asks which option makes a given total, turn each option into a decimal and drop the ones clearly off.",
      formula: {
        label: "A mixed number, and recurring decimals",
        latex: "a\\frac{b}{c} = \\frac{ac + b}{c} \\qquad 0.\\overline{p} = \\frac{p}{9} \\qquad 0.\\overline{pq} = \\frac{pq}{99} \\qquad 0.p\\overline{q} = \\frac{pq - p}{90}",
        symbols: [
          { symbol: "p, q", meaning: "digits; pq is the two-digit number they make" },
        ],
      },
      authoredExample: {
        prompt:
          "A tailor has \\(6\\frac{1}{4}\\) m of cloth. He uses \\(2\\frac{2}{3}\\) m for a coat and cuts what is left into 2 equal pieces. How long is each piece?",
        steps: [
          "Over twelfths: \\(6\\frac{1}{4} = \\frac{25}{4} = \\frac{75}{12}\\) and \\(2\\frac{2}{3} = \\frac{8}{3} = \\frac{32}{12}\\).",
          "Left over: \\(\\frac{75 - 32}{12} = \\frac{43}{12}\\) m.",
          "Each piece: \\(\\frac{43}{12} \\div 2 = \\frac{43}{24} = 1\\frac{19}{24}\\) m.",
          "Check in decimals: \\(6.25 - 2.667 = 3.583\\), and \\(3.583 \\div 2 = 1.792\\), which is \\(\\frac{43}{24}\\).",
        ],
        answer: "\\(1\\frac{19}{24}\\) m",
      },
      selfCheckExample: {
        prompt: "Write \\(0.272727\\ldots\\) as a fraction in its lowest terms.",
        steps: [
          "Two digits repeat, so the fraction is \\(\\frac{27}{99}\\).",
          "Divide top and bottom by 9: \\(\\frac{3}{11}\\).",
        ],
        answer: "\\(\\frac{3}{11}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(3\\frac{1}{2} + 2\\frac{3}{4}\\).", answer: "\\(6\\frac{1}{4}\\) (wholes 5, fractions \\(1\\frac{1}{4}\\))" },
        { prompt: "Find \\(5\\frac{1}{3} - 1\\frac{5}{6}\\).", answer: "\\(3\\frac{1}{2}\\) (\\(\\frac{32}{6} - \\frac{11}{6} = \\frac{21}{6}\\))" },
        { prompt: "Write \\(0.8333\\ldots\\) as a fraction in its lowest terms.", answer: "\\(\\frac{5}{6}\\) (\\(\\frac{75}{90}\\))" },
        { prompt: "Find \\(\\frac{2}{5} \\div 4\\).", answer: "\\(\\frac{1}{10}\\)" },
        { prompt: "Which is larger, \\(\\frac{5}{8}\\) or 0.6?", answer: "\\(\\frac{5}{8}\\) (it is 0.625)" },
      ],
      pyqExampleId: "15ede181-2ad5-4436-9ee7-da364881dde6",
      traps: [
        {
          title: "Adding the tops and the bottoms",
          body:
            "\\(\\frac{1}{3} + \\frac{1}{4}\\) is \\(\\frac{4 + 3}{12} = \\frac{7}{12}\\), not \\(\\frac{2}{7}\\). Fractions are added over a common denominator.",
        },
        {
          title: "Putting a recurring block over a power of ten",
          body:
            "A repeating block goes over nines: \\(0.3636\\ldots = \\frac{36}{99} = \\frac{4}{11}\\). Over 100 gives \\(0.36\\), which stops.",
        },
        {
          title: "Reading a mixed number as a product",
          body: "\\(2\\frac{1}{3}\\) means \\(2 + \\frac{1}{3} = \\frac{7}{3}\\), not \\(2 \\times \\frac{1}{3} = \\frac{2}{3}\\).",
        },
      ],
    },
  ],
};
