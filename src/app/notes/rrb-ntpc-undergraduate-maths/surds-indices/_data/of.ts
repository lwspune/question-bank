import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SI_OF_NOTE: SubtopicNote = {
  subtopicName: "Fraction Chains with Of",
  title: "Fraction Chains with Of",
  oneLineDefinition:
    "Work a long fraction expression one operation at a time: brackets, then 'of', then division and multiplication, then addition.",
  whyItMatters:
    "Sixteen questions in the bank, fourteen of them MODERATE: the hardest simplification work in the Undergraduate shifts. Thirteen follow one template, two fraction parts joined by a plus sign, and in twelve of those the two parts come out equal. At about 54 seconds a question, a fixed order of work is what keeps these inside the time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusiof-steps",
      name: "Fraction BODMAS step by step",
      intuition:
        "Fractions follow the same order as whole numbers. The only extra work is keeping each step as a fraction in lowest terms, so the next step stays small.",
      definition:
        "- Brackets first, then multiply and divide, then add and subtract, exactly as with whole numbers.\n" +
        "- To divide by a fraction, multiply by its reciprocal (the fraction turned upside down).\n" +
        "- Cancel common factors before you multiply.\n" +
        "- Change a mixed number to an improper fraction first: \\(2\\frac{1}{3} = \\frac{7}{3}\\).\n" +
        "- To add or subtract, rewrite both fractions over the LCM of the denominators.\n" +
        "- A stacked fraction \\(\\dfrac{\\left(\\frac{a}{b}\\right)}{\\left(\\frac{c}{d}\\right)}\\) is just \\(\\frac{a}{b} \\div \\frac{c}{d}\\).",
      formula: {
        label: "Dividing by a fraction",
        latex: "\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} = \\frac{ad}{bc}",
      },
      authoredExample: {
        prompt: "Simplify: \\(\\frac{5}{6} - \\left(\\frac{4}{9} \\times \\frac{3}{8}\\right) + \\frac{1}{4}\\)",
        steps: [
          "Bracket first: \\(\\frac{4}{9} \\times \\frac{3}{8} = \\frac{12}{72} = \\frac{1}{6}\\).",
          "\\(\\frac{5}{6} - \\frac{1}{6} = \\frac{4}{6} = \\frac{2}{3}\\).",
          "\\(\\frac{2}{3} + \\frac{1}{4} = \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}\\).",
        ],
        answer: "\\(\\frac{11}{12}\\)",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(\\left(1 + \\frac{1}{3}\\right)^2 - \\frac{2}{9} \\div \\frac{1}{3}\\)",
        steps: [
          "Bracket and power: \\(\\left(\\frac{4}{3}\\right)^2 = \\frac{16}{9}\\).",
          "Division: \\(\\frac{2}{9} \\times 3 = \\frac{2}{3} = \\frac{6}{9}\\).",
          "\\(\\frac{16}{9} - \\frac{6}{9} = \\frac{10}{9}\\).",
        ],
        answer: "\\(\\frac{10}{9}\\)",
      },
      practiceSet: [
        { prompt: "What is \\(\\frac{3}{5} \\div \\frac{9}{10}\\)?", answer: "\\(\\frac{2}{3}\\)" },
        { prompt: "Write \\(3\\frac{2}{5}\\) as an improper fraction.", answer: "\\(\\frac{17}{5}\\)" },
        { prompt: "Simplify: \\(\\frac{1}{2} + \\frac{2}{3} \\times \\frac{3}{4}\\)", answer: "1" },
        {
          prompt: "Simplify: \\(\\dfrac{\\left(\\frac{3}{7}\\right)}{\\left(\\frac{6}{7}\\right)}\\)",
          answer: "\\(\\frac{1}{2}\\)",
        },
      ],
      pyqExampleId: "3e371232-d7d3-4dd0-a42c-30e3dcb92a1c",
      traps: [
        {
          title: "Dividing by a fraction without turning it over",
          body:
            "\\(\\frac{2}{3} \\div \\frac{4}{5}\\) is \\(\\frac{2}{3} \\times \\frac{5}{4} = \\frac{5}{6}\\). Multiplying straight across gives \\(\\frac{8}{15}\\), which is wrong.",
        },
        {
          title: "Dividing more than the bracket next to the sign",
          body:
            "In \\(\\frac{9}{4} - \\left[1 - \\frac{1}{2}\\right] \\div \\frac{1}{4}\\), only the square bracket is divided: \\(\\frac{1}{2} \\div \\frac{1}{4} = 2\\), so the value is \\(\\frac{9}{4} - 2 = \\frac{1}{4}\\). Dividing the whole difference by \\(\\frac{1}{4}\\) gives 7.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusiof-of",
      name: "Of before division",
      intuition:
        "'Of' is a multiplication glued tightly to its two neighbours. It is done before any division beside it, and doing it later changes the answer completely.",
      definition:
        "- \\(\\frac{a}{b} \\text{ of } \\frac{c}{d}\\) means \\(\\frac{a}{b} \\times \\frac{c}{d}\\).\n" +
        "- In \\(x \\div y \\text{ of } z\\), find \\(y \\text{ of } z\\) first, then divide: the value is \\(x \\div (y \\times z)\\).\n" +
        "- A plain \\(\\times\\) does not get this priority: \\(x \\div y \\times z = (x \\div y) \\times z\\).\n" +
        "- The 'of' part is usually built to cancel to a whole number or a simple fraction: \\(\\frac{15}{8} \\text{ of } \\frac{8}{5} = 3\\).\n" +
        "- **Check:** if your answer matches no option, first see whether you divided before doing 'of'.",
      formula: {
        label: "Of before division",
        latex: "x \\div y \\text{ of } z = \\frac{x}{y \\times z}",
      },
      authoredExample: {
        prompt: "Find the value of \\(6 - \\frac{9}{2} \\div \\frac{3}{4} \\text{ of } 1\\frac{1}{2}\\).",
        steps: [
          "'of' first: \\(\\frac{3}{4} \\text{ of } \\frac{3}{2} = \\frac{9}{8}\\).",
          "Then divide: \\(\\frac{9}{2} \\div \\frac{9}{8} = \\frac{9}{2} \\times \\frac{8}{9} = 4\\).",
          "Finally \\(6 - 4 = 2\\).",
          "Dividing before 'of' would give \\(6 \\times \\frac{3}{2} = 9\\) and then \\(6 - 9 = -3\\), a wrong answer.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(\\frac{5}{3} \\div \\frac{10}{7} \\text{ of } \\frac{7}{6}\\)",
        steps: [
          "'of' first: \\(\\frac{10}{7} \\times \\frac{7}{6} = \\frac{10}{6} = \\frac{5}{3}\\).",
          "\\(\\frac{5}{3} \\div \\frac{5}{3} = 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "What is \\(\\frac{2}{3} \\text{ of } 45\\)?", answer: "30" },
        { prompt: "Simplify: \\(12 \\div \\frac{1}{2} \\text{ of } 8\\)", answer: "3" },
        { prompt: "Simplify: \\(12 \\div \\frac{1}{2} \\times 8\\)", answer: "192" },
        { prompt: "Simplify: \\(\\frac{7}{10} \\text{ of } \\frac{20}{21}\\)", answer: "\\(\\frac{2}{3}\\)" },
      ],
      pyqExampleId: "91e50848-7fd4-418f-a1d2-fdbeb071ec50",
      traps: [
        {
          title: "Dividing before 'of' in a fraction chain",
          body:
            "\\(\\frac{1}{2} \\div \\frac{5}{4} \\text{ of } \\frac{4}{5}\\) is \\(\\frac{1}{2} \\div 1 = \\frac{1}{2}\\). Dividing first gives \\(\\frac{2}{5} \\times \\frac{4}{5} = \\frac{8}{25}\\).",
        },
        {
          title: "Reading 'of' as a division",
          body: "'of' always multiplies: \\(\\frac{2}{5} \\text{ of } 30 = 12\\), never \\(30 \\div \\frac{2}{5} = 75\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusiof-chain",
      name: "The two-part fraction chain",
      intuition:
        "RRB set this long shape again and again. Once you see its pieces, you can work it in the same order every time and check yourself as you go.",
      definition:
        "- The template: \\(\\{A \\div B\\} \\div (C \\times D + E) + F \\div G \\text{ of } H\\), where each letter is a fraction.\n" +
        "- **Part 1:** work the curly bracket \\(A \\div B\\); then the round bracket (multiply \\(C \\times D\\) first, then add \\(E\\) over the LCM); then divide the two results.\n" +
        "- **Part 2:** find \\(G \\text{ of } H\\) first (it usually cancels to a simple number), then divide \\(F\\) by it.\n" +
        "- **Last:** add the two parts and reduce.\n" +
        "- **Fast route:** work part 2 first, since it is shorter. In twelve of the thirteen such questions in the bank the two parts are equal, so twice part 2 is a strong lead. It is only a lead: the parts are not always equal, so finish part 1 before you mark an option.",
      authoredExample: {
        prompt:
          "Simplify: \\(\\left\\{\\frac{9}{20} \\div \\frac{9}{4}\\right\\} \\div \\left(\\frac{2}{5} \\times \\frac{15}{8} + \\frac{1}{4}\\right) + \\frac{3}{5} \\div \\frac{12}{7} \\text{ of } \\frac{7}{4}\\)",
        steps: [
          "Curly bracket: \\(\\frac{9}{20} \\times \\frac{4}{9} = \\frac{1}{5}\\).",
          "Round bracket: \\(\\frac{2}{5} \\times \\frac{15}{8} = \\frac{3}{4}\\), and \\(\\frac{3}{4} + \\frac{1}{4} = 1\\). So part 1 is \\(\\frac{1}{5} \\div 1 = \\frac{1}{5}\\).",
          "Part 2: \\(\\frac{12}{7} \\text{ of } \\frac{7}{4} = 3\\), so \\(\\frac{3}{5} \\div 3 = \\frac{1}{5}\\).",
          "Total: \\(\\frac{1}{5} + \\frac{1}{5} = \\frac{2}{5}\\).",
        ],
        answer: "\\(\\frac{2}{5}\\)",
      },
      selfCheckExample: {
        prompt:
          "Simplify: \\(\\left\\{\\frac{8}{15} \\div \\frac{8}{3}\\right\\} \\div \\left(\\frac{1}{2} \\times \\frac{4}{3} + \\frac{1}{3}\\right) + \\frac{5}{6} \\div \\frac{10}{9} \\text{ of } \\frac{3}{2}\\)",
        steps: [
          "Part 1: \\(\\frac{8}{15} \\times \\frac{3}{8} = \\frac{1}{5}\\); the round bracket is \\(\\frac{2}{3} + \\frac{1}{3} = 1\\); so part 1 is \\(\\frac{1}{5}\\).",
          "Part 2: \\(\\frac{10}{9} \\text{ of } \\frac{3}{2} = \\frac{5}{3}\\), so \\(\\frac{5}{6} \\div \\frac{5}{3} = \\frac{1}{2}\\).",
          "The parts are not equal here: \\(\\frac{1}{5} + \\frac{1}{2} = \\frac{7}{10}\\).",
        ],
        answer: "\\(\\frac{7}{10}\\)",
      },
      practiceSet: [
        { prompt: "Simplify: \\(\\frac{3}{8} \\div \\frac{3}{2}\\)", answer: "\\(\\frac{1}{4}\\)" },
        { prompt: "Simplify: \\(\\frac{3}{4} \\times \\frac{8}{9} + \\frac{1}{6}\\)", answer: "\\(\\frac{5}{6}\\)" },
        { prompt: "Simplify: \\(\\frac{2}{3} \\div \\frac{8}{5} \\text{ of } \\frac{5}{4}\\)", answer: "\\(\\frac{1}{3}\\)" },
        { prompt: "Simplify: \\(\\frac{1}{6} \\div \\frac{5}{6} + \\frac{4}{5} \\div 4\\)", answer: "\\(\\frac{2}{5}\\)" },
      ],
      pyqExampleId: "d6949a3e-b688-4e7c-af05-52af9b77eca1",
      traps: [
        {
          title: "Doubling part 2 without checking part 1",
          body:
            "The two parts are often equal, but not always. When part 1 is \\(\\frac{2}{7}\\) and part 2 is \\(\\frac{1}{3}\\), the sum is \\(\\frac{13}{21}\\), not \\(\\frac{2}{3}\\).",
        },
        {
          title: "Adding inside the round bracket before multiplying",
          body:
            "In \\(\\left(\\frac{3}{5} \\times \\frac{10}{3} + \\frac{1}{2}\\right)\\), multiply first: \\(2 + \\frac{1}{2} = \\frac{5}{2}\\). Adding \\(\\frac{10}{3} + \\frac{1}{2}\\) first and then multiplying by \\(\\frac{3}{5}\\) gives \\(\\frac{23}{10}\\).",
        },
        {
          title: "Leaving a step unreduced",
          body:
            "\\(\\frac{18}{84}\\) is \\(\\frac{3}{14}\\). The options are printed in lowest terms, so an unreduced answer can look as if it matches none of them.",
        },
      ],
    },
  ],
};
