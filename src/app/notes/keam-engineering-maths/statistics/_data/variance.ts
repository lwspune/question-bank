import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_ST_VARIANCE_NOTE: SubtopicNote = {
  subtopicName: "Variance and Standard Deviation",
  title: "Variance and Standard Deviation",
  oneLineDefinition:
    "Average squared deviation, its short formula, and what happens when the data are changed.",
  whyItMatters:
    "14 questions, 6 from 2026. Two formulas and one rule about scaling cover all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemst-compute",
      name: "Variance from the data",
      intuition:
        "Squaring removes the signs and gives more weight to values far from the mean. The square root brings the unit back.",
      definition:
        "- Variance \\(\\sigma^2=\\dfrac{\\sum(x_i-\\bar x)^2}{n }\\).\n" +
        "- Standard deviation \\(\\sigma=\\sqrt{\\sigma^2}\\).\n" +
        "- For large numbers subtract a common number first. The variance does not change.\n" +
        "- Variance is never negative, and it is 0 only when all values are equal.",
      visualizationSlug: "variance-squared-deviations",
      formula: {
        label: "Variance",
        latex: "\\sigma^2=\\dfrac{\\sum(x_i-\\bar x)^2}{n }",
      },
      authoredExample: {
        prompt: "Find the variance of 2, 5, 6, 11.",
        steps: [
          "Mean 6. Squares: \\(16,1,0,25\\), total 42.",
          "\\(\\dfrac{42}{4}\\).",
        ],
        answer: "\\(\\dfrac{21}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the standard deviation of 1, 4, 4, 7.",
        steps: [
          "Mean 4. Squares: \\(9,0,0,9\\).",
          "\\(\\sigma^2=\\dfrac{18}{4}\\).",
        ],
        answer: "\\(\\dfrac{3}{\\sqrt2}\\)",
      },
      practiceSet: [
        { prompt: "Variance of 3, 5?", answer: "1" },
        { prompt: "Variance of 8, 8, 8, 8?", answer: "0" },
        { prompt: "Variance 49. Standard deviation?", answer: "7" },
        { prompt: "Variance of 101, 103, 105?", answer: "\\(\\dfrac83\\)" },
      ],
      pyqExampleId: "f9388eac-7933-4fe1-827c-8f072d9aa8c3",
      traps: [
        {
          title: "Divide by n",
          body: "The divisor is the number of values, not one less. For 65, 70, 75 it is 3, so the variance is \\(\\dfrac{50}{3}\\). \\(\\dfrac{50}{2}\\) is printed.",
        },
        {
          title: "Shift large numbers",
          body: "For 240, 260, 270, 280 subtract 260: \\(-20,0,10,20\\). The variance is the same and the squares are easy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemst-natural",
      name: "First n natural numbers",
      intuition:
        "For the numbers from 1 up to a last number the variance has a closed formula. It also works for any equally spaced list after scaling.",
      definition:
        "- Mean \\(=\\dfrac{n+1}{2}\\).\n" +
        "- Variance \\(=\\dfrac{n^2-1}{12}\\).\n" +
        "- For a common difference \\(d\\): variance \\(=\\dfrac{d^2(n^2-1)}{12}\\).",
      formula: {
        label: "Equally spaced numbers",
        latex: "\\sigma^2=\\dfrac{d^2(n^2-1)}{12}",
      },
      authoredExample: {
        prompt: "Find the variance of 2, 4, 6, ..., 20.",
        steps: [
          "\\(n=10\\), \\(d=2\\).",
          "\\(\\dfrac{4\\cdot99}{12}\\).",
        ],
        answer: "33",
      },
      selfCheckExample: {
        prompt: "The variance of \\(1,2,\\dots,n\\) is 14. Find \\(n\\).",
        steps: [
          "\\(n^2=169\\).",
        ],
        answer: "13",
      },
      practiceSet: [
        { prompt: "Variance of 1 to 7?", answer: "4" },
        { prompt: "Mean of 1 to 60?", answer: "30.5" },
        { prompt: "Variance of 11 to 17?", answer: "4" },
        { prompt: "Variance of 5, 10, 15?", answer: "\\(\\dfrac{50}{3}\\)" },
      ],
      pyqExampleId: "71c8a0ba-ffcb-453f-a671-82d0c4aec69d",
      traps: [
        {
          title: "Root of the denominator",
          body: "\\(\\sqrt{\\dfrac0{12}}=\\sqrt{\\dfrac0{4}}=\\dfrac12\\sqrt0\\). Reduce the fraction before you take the root.",
        },
        {
          title: "Start does not matter",
          body: "11 to 17 has the same variance as 1 to 7. Only the number of values and the step count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemst-squares",
      name: "Using the sum of squares",
      intuition:
        "The variance is the mean of the squares minus the square of the mean. This links four quantities, so any three give the fourth.",
      definition:
        "- \\(\\sigma^2=\\dfrac{\\sum x_i^2}{n }-\\bar x^2\\).\n" +
        "- \\(\\sum x_i^2=n(\\sigma^2+\\bar x^2)\\).\n" +
        "- Joining two groups: add the sums of squares and the totals, then use the formula again.",
      formula: {
        label: "Short formula",
        latex: "\\sigma^2=\\dfrac{\\sum x_i^2}{n }-\\bar x^2",
      },
      authoredExample: {
        prompt: "Two groups of 4 values have means 3 and 7 and variances 2 and 6. Find the variance of all 8 values.",
        steps: [
          "Squares: \\(4(2+9)=44\\) and \\(4(6+49)=220\\).",
          "Mean 5: \\(\\dfrac{264}{8}-25\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "Eight values have mean 5 and standard deviation 3. Find the sum of their squares.",
        steps: [
          "\\(8(9+25)\\).",
        ],
        answer: "272",
      },
      practiceSet: [
        { prompt: "\\(\\sum x^2=200\\), \\(n=10\\), \\(\\bar x=4\\). Variance?", answer: "4" },
        { prompt: "\\(\\sum x^2=90\\), \\(n=10\\), variance 0. \\(|\\bar x|\\)?", answer: "3" },
        { prompt: "\\(\\bar x=0\\), \\(\\sum x^2=75\\), \\(n=3\\). \\(\\sigma\\)?", answer: "5" },
        { prompt: "Can \\(\\sum x^2=50\\), \\(n=2\\), \\(\\bar x=6\\) be true?", answer: "No" },
      ],
      pyqExampleId: "27da04f7-900c-4a77-a06d-cb5641d5b5e3",
      traps: [
        {
          title: "Square the standard deviation",
          body: "If \\(\\sigma=4\\), the formula needs 16. Using 4 gives \\(10(4+576)=5800\\) in place of 5920.",
        },
        {
          title: "Variances do not average",
          body: "Variances 4 and 5 with different means give a combined variance above both, \\(\\dfrac{11}{2}\\). The distance between the means adds to the spread.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemst-scale",
      name: "Change of scale and origin",
      intuition:
        "Moving all values together does not change their spread. Stretching them does.",
      definition:
        "- \\(y=ax+b\\): \\(\\bar y=a\\bar x+b\\).\n" +
        "- \\(\\sigma_y=|a|\\sigma_x\\) and \\(\\sigma_y^2=a^2\\sigma_x^2\\).\n" +
        "- The added number \\(b\\) never appears in the variance.",
      formula: {
        label: "Linear change",
        latex: "\\mathrm{Var}(ax+b)=a^2\\,\\mathrm{Var}(x)",
      },
      authoredExample: {
        prompt: "The variance of a data set is 9. Each value \\(x\\) is replaced by \\(5-4x\\). Find the new variance.",
        steps: [
          "\\((-4)^2\\cdot9\\).",
        ],
        answer: "144",
      },
      selfCheckExample: {
        prompt: "The standard deviation of \\(x\\) is 6. Find the standard deviation of \\(\\dfrac{x}{3}+10\\).",
        steps: [
          "\\(\\dfrac13\\cdot6\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Every value is raised by 12. The variance changes by?", answer: "0" },
        { prompt: "\\(\\sigma=5\\). \\(\\sigma\\) of \\(-2x\\)?", answer: "10" },
        { prompt: "Variance 3. Variance of \\(10x\\)?", answer: "300" },
        { prompt: "Variance of \\(x\\) is 8. Variance of \\(\\dfrac x2\\)?", answer: "2" },
      ],
      pyqExampleId: "7bd5753b-333b-4537-bdc4-453e82cf1537",
      traps: [
        {
          title: "Variance or standard deviation",
          body: "Given \\(\\sigma=4\\) and \\(2x+3\\): \\(\\sigma\\) becomes 8, and the variance becomes 64. KEAM printed both numbers.",
        },
        {
          title: "Do not add the constant",
          body: "\\(64+3=67\\) is another option. The constant 3 moves the data and leaves the spread as it was.",
        },
      ],
    },
  ],
};
