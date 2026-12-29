import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_UM_DIGITS_NOTE: SubtopicNote = {
  subtopicName: "Significant Figures and Errors",
  title: "Significant Figures and Errors",
  oneLineDefinition:
    "How many digits a measured value holds, how many a result may keep, and the error of a reading.",
  whyItMatters:
    "11 questions: 1 from KEAM Pharmacy and 10 from KEAM Engineering (3 from 2026). Two rounding rules decide most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepum-count",
      name: "Counting significant figures",
      intuition:
        "Significant figures are the digits that were really measured. Zeros need care, because some of them only fix the place of the decimal point.",
      definition:
        "- Every non-zero digit counts, and so does a zero between two of them.\n" +
        "- Zeros at the left, as in \\(0.004\\), never count.\n" +
        "- Zeros at the right count when there is a decimal point: \\(3.10\\) has three.\n" +
        "- With no decimal point, zeros at the right do not count: \\(4100\\) has two.\n" +
        "- A power of ten does not change the count.",
      formula: {
        label: "Scientific form",
        latex: "N=a\\times10^{b},\\quad 1\\le a<10",
      },
      authoredExample: {
        prompt: "How many significant figures are in \\(0.0306\\) and in \\(30.600\\)?",
        steps: [
          "\\(0.0306\\): the left zeros do not count. The digits 3, 0, 6 do.",
          "\\(30.600\\): every digit counts, because the last zeros come after a decimal point.",
        ],
        answer: "3 and 5",
      },
      selfCheckExample: {
        prompt: "How many significant figures are in \\(8.010\\times10^{5}\\)?",
        steps: [
          "Ignore the power of ten. The digits are 8, 0, 1, 0.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "\\(0.009\\)?", answer: "1" },
        { prompt: "\\(6.02\\)?", answer: "3" },
        { prompt: "\\(17000\\)?", answer: "2" },
        { prompt: "\\(1.7000\\)?", answer: "5" },
      ],
      pyqExampleId: "d91786e2-0400-4e34-a9e6-220b294f588a",
      traps: [
        {
          title: "Zeros before the first digit",
          body: "In \\(0.0520\\) the zeros before 5 only fix the decimal point. The last zero is measured, so the count is 3.",
        },
        {
          title: "Large round numbers",
          body: "\\(48200\\) has 3 significant figures, not 5. To show five, write \\(4.8200\\times10^4\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepum-round",
      name: "Rounding a result",
      intuition:
        "A result cannot be more exact than the data. In a product the number of digits is limited. In a sum the decimal place is limited.",
      definition:
        "- Multiply, divide or take a power: keep as many significant figures as the value with the fewest.\n" +
        "- Add or subtract: keep as many decimal places as the value with the fewest.\n" +
        "- To add powers of ten, first write both with the same power.\n" +
        "- Conversion factors such as 3600 are exact, so they do not limit the digits.\n" +
        "- Round once, at the end.",
      authoredExample: {
        prompt: "Add \\(3.6\\times10^{-3}\\) and \\(5.2\\times10^{-2}\\) with the right number of figures.",
        steps: [
          "Same power: \\(0.36\\times10^{-2}+5.2\\times10^{-2}=5.56\\times10^{-2}\\).",
          "\\(5.2\\) has one decimal place, so round to one place.",
        ],
        answer: "\\(5.6\\times10^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "The side of a square is \\(2.3\\) cm. Give its area with the right number of figures.",
        steps: [
          "\\(2.3^2=5.29\\). The side has 2 significant figures.",
        ],
        answer: "\\(5.3\\text{ cm}^2\\)",
      },
      practiceSet: [
        { prompt: "\\(4.0\\times1.25\\)?", answer: "5.0" },
        { prompt: "\\(12.1+0.36\\)?", answer: "12.5", method: "One decimal place: 12.45 rounds up." },
        { prompt: "\\(9.81\\times2.0\\)?", answer: "20", method: "\\(19.62\\) to two figures." },
        { prompt: "\\(300\\text{ m}+40\\text{ cm}\\), with 300 read to the metre?", answer: "300 m" },
      ],
      pyqExampleId: "cbf4225e-7ee8-4d91-9555-0cb92ed40d73",
      traps: [
        {
          title: "Using the product rule in a sum",
          body: "In a sum, count decimal places after both numbers have the same power of ten. Counting digits first can give the wrong place.",
        },
        {
          title: "The unrounded value is also an option",
          body: "KEAM prints the full calculator value beside the rounded one: \\(1.33\\times10^{-6}\\) beside \\(1.3\\times10^{-6}\\), and \\(2.592\\times10^4\\) beside \\(2.6\\times10^4\\).",
        },
        {
          title: "Wrong power after adding",
          body: "The answer of a sum has the larger power of ten. An option with the right digits and the smaller power is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepum-error",
      name: "Least count, percentage error and order",
      intuition:
        "One reading can be wrong by about one smallest division. Dividing this error by the reading shows how good the measurement is.",
      definition:
        "- Percentage error \\(=\\dfrac{\\Delta x}{x}\\times100\\), with both in the same unit.\n" +
        "- For \\(x=\\dfrac{a^pb^q}{c^s}\\): \\(\\dfrac{\\Delta x}{x}=p\\dfrac{\\Delta a}{a}+q\\dfrac{\\Delta b}{b}+s\\dfrac{\\Delta c}{c}\\). Errors always add.\n" +
        "- Order of magnitude: the nearest power of ten. A factor above \\(\\sqrt{10}\\approx3.16\\) goes up to the next power.",
      visualizationSlug: "umd-least-count-ruler",
      formula: {
        label: "Percentage error",
        latex: "\\text{percentage error}=\\dfrac{\\Delta x}{x}\\times100",
      },
      authoredExample: {
        prompt: "A rod of length 20 cm is measured with a scale whose smallest division is 0.5 mm. Find the percentage error.",
        steps: [
          "\\(0.5\\text{ mm}=0.05\\text{ cm}\\).",
          "\\(\\dfrac{0.05}{20}\\times100=0.25\\).",
        ],
        answer: "\\(0.25\\%\\)",
      },
      selfCheckExample: {
        prompt: "The side of a cube has an error of \\(2\\%\\). Find the error in its volume.",
        steps: [
          "\\(V=a^3\\), so the error is multiplied by 3.",
        ],
        answer: "\\(6\\%\\)",
      },
      practiceSet: [
        { prompt: "Error in \\(\\dfrac{a}{b}\\) if \\(a\\) has \\(1\\%\\) and \\(b\\) has \\(2\\%\\)?", answer: "\\(3\\%\\)" },
        { prompt: "Order of \\(6\\times10^4\\)?", answer: "\\(10^5\\)" },
        { prompt: "Order of \\(2\\times10^4\\)?", answer: "\\(10^4\\)" },
        { prompt: "Error in \\(\\sqrt x\\) if \\(x\\) has \\(4\\%\\)?", answer: "\\(2\\%\\)" },
      ],
      pyqExampleId: "3f4af76b-b51e-4fa1-bb62-bf29a3e0fea2",
      traps: [
        {
          title: "Unit of the least count",
          body: "Change millimetres to centimetres before dividing. Forgetting this makes the answer ten times too large.",
        },
        {
          title: "Order is not the first digit",
          body: "A ratio near 390 is \\(3.9\\times10^2\\). Since 3.9 is above 3.16, its order is \\(10^3\\).",
        },
      ],
    },
  ],
};
