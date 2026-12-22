import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SI_FRACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Fractions and Decimals",
  title: "Fractions and Decimals",
  oneLineDefinition:
    "Fractions and decimals are the same numbers written two ways, so the quick path is to turn the whole expression into one form, whole numbers or simple fractions, before you calculate.",
  whyItMatters:
    "Ten questions in the bank, all EASY. Five divide, multiply or add decimals, three mix fractions, mixed numbers and the word 'of', and two turn a recurring decimal into a fraction. None needs long multiplication: the decimal ones are fastest when you pair a top factor with a bottom factor before multiplying anything.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbsifr-decimal",
      name: "Dividing decimals by shifting the point",
      intuition:
        "Dividing by 0.3 feels hard, but dividing by 3 does not. Moving the decimal point the same number of places in the top and in the bottom does not change a fraction, so every decimal division can be turned into a whole-number one.",
      definition:
        "- **Shift both points together:** multiply the top and the bottom by the same power of 10. \\(\\frac{1.5}{0.05} = \\frac{150}{5} = 30\\).\n" +
        "- **Multiplying decimals:** multiply as whole numbers, then give the answer as many decimal places as the two factors have together. \\(0.4 \\times 0.03\\): \\(4 \\times 3 = 12\\), three places, so \\(0.012\\).\n" +
        "- **Fast route (pairing):** in a product over a product, pair each top factor with a bottom factor that divides it neatly. \\(\\frac{6.4 \\times 0.45}{0.16 \\times 0.09} = \\frac{6.4}{0.16} \\times \\frac{0.45}{0.09} = 40 \\times 5 = 200\\). This is safe only when everything is multiplied or divided; a plus or minus inside the fraction stops it.\n" +
        "- **Easy fractions as decimals:** \\(\\frac{1}{4} = 0.25\\), \\(\\frac{3}{5} = 0.6\\), \\(\\frac{1}{8} = 0.125\\), \\(\\frac{4}{5} = 0.8\\). Use them when the rest of the line is decimal.\n" +
        "- BODMAS still holds: \\(\\times\\) and \\(\\div\\) before \\(+\\) and \\(-\\).",
      formula: {
        label: "Shifting the decimal point",
        latex: "\\frac{a}{b} = \\frac{a \\times 10^{n}}{b \\times 10^{n}}",
      },
      authoredExample: {
        prompt: "Simplify \\(\\frac{7.2 \\times 0.25 \\times 0.6}{0.09 \\times 0.5}\\).",
        steps: [
          "Everything is multiplied or divided, so pairing is safe.",
          "\\(\\frac{7.2}{0.09} = \\frac{720}{9} = 80\\) and \\(\\frac{0.25}{0.5} = 0.5\\).",
          "What is left: \\(80 \\times 0.5 \\times 0.6 = 40 \\times 0.6 = 24\\).",
          "Check the long way: top \\(7.2 \\times 0.25 \\times 0.6 = 1.08\\), bottom \\(0.045\\), and \\(\\frac{1.08}{0.045} = \\frac{1080}{45} = 24\\).",
        ],
        answer: "24",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\frac{3.5}{0.07} - \\frac{1.8}{0.6}\\).",
        steps: [
          "\\(\\frac{3.5}{0.07} = \\frac{350}{7} = 50\\) and \\(\\frac{1.8}{0.6} = \\frac{18}{6} = 3\\).",
          "\\(50 - 3 = 47\\).",
        ],
        answer: "47",
      },
      practiceSet: [
        { prompt: "What is \\(\\frac{0.84}{0.4}\\)?", answer: "2.1", method: "\\(\\frac{8.4}{4} = 2.1\\)." },
        { prompt: "What is \\(0.6 \\times 0.05\\)?", answer: "0.03", method: "\\(6 \\times 5 = 30\\) with three decimal places: \\(0.030\\)." },
        { prompt: "What is \\(2.5 + 1.2 \\times 0.5\\)?", answer: "3.1", method: "\\(1.2 \\times 0.5 = 0.6\\), then \\(2.5 + 0.6 = 3.1\\)." },
        { prompt: "What is \\(\\left[4.2 - \\frac{3}{5}\\right] + 0.4\\)?", answer: "4", method: "\\(\\frac{3}{5} = 0.6\\), so \\(4.2 - 0.6 + 0.4 = 4\\)." },
      ],
      pyqExampleId: "cb9936ec-15eb-427b-802d-d7cfdc0975eb",
      traps: [
        {
          title: "Shifting the point in only one place",
          body:
            "\\(\\frac{1.2}{0.04}\\) is \\(\\frac{120}{4} = 30\\). Moving the point in the bottom alone gives \\(\\frac{1.2}{4} = 0.3\\), a hundred times too small.",
        },
        {
          title: "Losing a decimal place in a product",
          body:
            "\\(0.3 \\times 0.2\\) is \\(0.06\\), not \\(0.6\\). Each factor has one decimal place, so the product has two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsifr-mixed",
      name: "Fractions, mixed numbers and 'of'",
      intuition:
        "A mixed number such as 2½ is a whole and a part stuck together. Before you divide or multiply with it, turn it into one improper fraction; then dividing by a fraction is just multiplying by that fraction turned upside down.",
      definition:
        "- **Mixed to improper:** \\(a\\frac{b}{c} = \\frac{ac + b}{c}\\), so \\(3\\frac{2}{5} = \\frac{17}{5}\\).\n" +
        "- **Dividing by a fraction** is multiplying by its reciprocal: \\(\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}\\).\n" +
        "- **'Of' means multiply:** \\(\\frac{2}{3} \\text{ of } 4.5 = 3\\).\n" +
        "- **Decimals as fractions** when the rest of the line is fractions: \\(0.75 = \\frac{3}{4}\\), \\(1.5 = \\frac{3}{2}\\), \\(6.2 = \\frac{31}{5}\\).\n" +
        "- **Adding fractions:** bring them to one denominator first. \\(\\frac{5}{6} + \\frac{7}{6} = 2\\).\n" +
        "- **Fast route:** put a whole run of \\(\\times\\) and \\(\\div\\) on one fraction line (each divisor flipped) and strike common factors before multiplying. Keep the left-to-right order when you flip.",
      formula: {
        label: "Mixed numbers and division",
        latex: "a\\frac{b}{c} = \\frac{ac + b}{c} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{ad}{bc}",
      },
      authoredExample: {
        prompt: "Simplify \\(4\\frac{1}{2} \\div 1.5 \\times \\frac{2}{3} + \\frac{3}{4} \\text{ of } 2.4\\).",
        steps: [
          "Write the mixed number and the decimal as fractions: \\(4\\frac{1}{2} = \\frac{9}{2}\\) and \\(1.5 = \\frac{3}{2}\\).",
          "Left to right: \\(\\frac{9}{2} \\div \\frac{3}{2} = \\frac{9}{2} \\times \\frac{2}{3} = 3\\), then \\(3 \\times \\frac{2}{3} = 2\\).",
          "The 'of' term: \\(\\frac{3}{4} \\times 2.4 = 1.8\\).",
          "Add: \\(2 + 1.8 = 3.8\\).",
        ],
        answer: "3.8",
      },
      selfCheckExample: {
        prompt: "Simplify \\(2\\frac{2}{3} \\div 0.8 \\times 0.6 - \\frac{1}{4}\\).",
        steps: [
          "\\(2\\frac{2}{3} = \\frac{8}{3}\\) and \\(0.8 = \\frac{4}{5}\\), so \\(\\frac{8}{3} \\div \\frac{4}{5} = \\frac{8}{3} \\times \\frac{5}{4} = \\frac{10}{3}\\).",
          "\\(\\frac{10}{3} \\times 0.6 = \\frac{10}{3} \\times \\frac{3}{5} = 2\\).",
          "\\(2 - \\frac{1}{4} = \\frac{7}{4}\\).",
        ],
        answer: "\\(\\frac{7}{4}\\)",
      },
      practiceSet: [
        { prompt: "Write \\(1\\frac{3}{4}\\) as an improper fraction.", answer: "\\(\\frac{7}{4}\\)" },
        { prompt: "What is \\(\\frac{5}{6} \\div \\frac{5}{12}\\)?", answer: "2", method: "\\(\\frac{5}{6} \\times \\frac{12}{5} = 2\\)." },
        { prompt: "What is \\(\\frac{2}{5} \\text{ of } 3.5\\)?", answer: "1.4" },
        {
          prompt: "What is \\(\\frac{7}{10} + \\frac{9}{15}\\)?",
          answer: "\\(\\frac{13}{10}\\)",
          method: "\\(\\frac{9}{15} = \\frac{3}{5} = \\frac{6}{10}\\), so the sum is \\(\\frac{13}{10}\\).",
        },
      ],
      pyqExampleId: "5e3ac656-1790-41de-a99a-1318963e9135",
      traps: [
        {
          title: "Flipping the wrong fraction",
          body:
            "In \\(\\frac{3}{4} \\div \\frac{3}{8}\\) only the divisor is flipped: \\(\\frac{3}{4} \\times \\frac{8}{3} = 2\\). Flipping the first fraction instead gives \\(\\frac{4}{3} \\times \\frac{3}{8} = \\frac{1}{2}\\).",
        },
        {
          title: "Turning a mixed number into a product",
          body:
            "\\(2\\frac{1}{3}\\) means \\(2 + \\frac{1}{3} = \\frac{7}{3}\\). Reading it as \\(2 \\times \\frac{1}{3} = \\frac{2}{3}\\) changes the value completely.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsifr-recur",
      name: "Recurring decimals as fractions",
      intuition:
        "A decimal that repeats forever is still an exact fraction. The repeating block sets the denominator: one repeating digit gives a 9, two give 99, and each digit after the point that does not repeat adds a 0.",
      definition:
        "- **Pure recurring:** \\(0.\\overline{a} = \\frac{a}{9}\\) and \\(0.\\overline{ab} = \\frac{ab}{99}\\). So \\(0.\\overline{4} = \\frac{4}{9}\\) and \\(0.\\overline{27} = \\frac{27}{99} = \\frac{3}{11}\\).\n" +
        "- **Mixed recurring:** the top is all the digits after the point minus the digits that do not repeat; the bottom has one 9 for each repeating digit, then one 0 for each digit that does not repeat. \\(0.3\\overline{8} = \\frac{38 - 3}{90} = \\frac{35}{90} = \\frac{7}{18}\\).\n" +
        "- To add a recurring decimal and an ordinary one, change both to fractions first, then add over one denominator.\n" +
        "- **Fast check:** divide your fraction back for two or three digits. \\(7 \\div 18 = 0.388\\ldots\\) confirms the example above.",
      formula: {
        label: "Recurring decimals",
        latex: "0.\\overline{ab} = \\frac{ab}{99} \\qquad 0.a\\overline{b} = \\frac{ab - a}{90}",
        symbols: [
          { symbol: "\\(ab\\)", meaning: "the two-digit number made of the digits a and b, not a times b" },
        ],
      },
      authoredExample: {
        prompt: "Write \\(0.4\\overline{5}\\) as a fraction in lowest terms.",
        steps: [
          "One digit (the 5) repeats and one digit (the 4) does not, so the bottom is 90.",
          "The top is \\(45 - 4 = 41\\).",
          "\\(\\frac{41}{90}\\) has no common factor, so it is already in lowest terms.",
          "Check: \\(41 \\div 90 = 0.4555\\ldots\\)",
        ],
        answer: "\\(\\frac{41}{90}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(0.\\overline{36} + 0.2\\) as a fraction in lowest terms.",
        steps: [
          "\\(0.\\overline{36} = \\frac{36}{99} = \\frac{4}{11}\\) and \\(0.2 = \\frac{1}{5}\\).",
          "\\(\\frac{4}{11} + \\frac{1}{5} = \\frac{20}{55} + \\frac{11}{55} = \\frac{31}{55}\\).",
        ],
        answer: "\\(\\frac{31}{55}\\)",
      },
      practiceSet: [
        { prompt: "Write \\(0.\\overline{7}\\) as a fraction.", answer: "\\(\\frac{7}{9}\\)" },
        { prompt: "Write \\(0.\\overline{45}\\) as a fraction in lowest terms.", answer: "\\(\\frac{5}{11}\\)", method: "\\(\\frac{45}{99} = \\frac{5}{11}\\)." },
        { prompt: "Write \\(0.1\\overline{6}\\) as a fraction in lowest terms.", answer: "\\(\\frac{1}{6}\\)", method: "\\(\\frac{16 - 1}{90} = \\frac{15}{90} = \\frac{1}{6}\\)." },
      ],
      pyqExampleId: "5adda4ec-ecb5-4b8c-af61-91e81bf815fb",
      traps: [
        {
          title: "Using only 9s when one digit does not repeat",
          body:
            "\\(0.1\\overline{2}\\) is \\(\\frac{12 - 1}{90} = \\frac{11}{90}\\). Writing \\(\\frac{12}{99}\\) treats both digits as repeating, which describes \\(0.\\overline{12}\\), a different number.",
        },
      ],
    },
  ],
};
