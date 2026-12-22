import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_AD_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of Change of Quantities",
  title: "Rate of Change of Quantities",
  oneLineDefinition:
    "To find how fast y changes as x changes, differentiate y with respect to x, then put in the value the question gives.",
  whyItMatters:
    "8 questions, the most in this chapter, and seven of them are one-mark objective parts. The rate of change of a circle's area with its radius came in 2025 (at r = 2.5 cm) and 2026 (at r = 5 cm, an MCQ). Marginal revenue came in 2023, 2025 and 2026, and the 2023 and 2026 papers printed the very same NCERT exercise. Rates with time came in 2026: a cube whose edge grows at 3 cm/s and an air bubble whose radius grows at half a cm per second. The one written answer, in 2023, asked for the approximate change in a cube's volume, from a section the present NCERT book no longer has.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmad-wrt",
      name: "Rate of change with respect to a length",
      intuition:
        "When the radius of a circle grows a little, its area grows too. The derivative dA/dr says how many square units of area you gain for each unit of radius, at that radius. So find the derivative as a formula first, and put the number in last.",
      definition:
        "- The rate of change of y with respect to x at \\(x = x_0\\) is \\(\\left.\\dfrac{dy}{dx}\\right|_{x = x_0}\\).\n" +
        "- **Circle:** \\(A = \\pi r^2\\) gives \\(\\dfrac{dA}{dr} = 2\\pi r\\), and \\(C = 2\\pi r\\) gives \\(\\dfrac{dC}{dr} = 2\\pi\\).\n" +
        "- **Sphere:** \\(V = \\dfrac{4}{3}\\pi r^3\\) gives \\(\\dfrac{dV}{dr} = 4\\pi r^2\\).\n" +
        "- **Square and cube:** \\(\\dfrac{d}{da}(a^2) = 2a\\) and \\(\\dfrac{d}{da}(a^3) = 3a^2\\).\n" +
        "- The unit is the unit of y per unit of x: an area with a radius in cm is in cm²/cm.",
      formula: {
        label: "Rate of change of y with respect to x at a point",
        latex: "\\left.\\frac{dy}{dx}\\right|_{x = x_0}",
        symbols: [
          { symbol: "\\(y\\)", meaning: "the quantity whose change is asked" },
          { symbol: "\\(x_0\\)", meaning: "the value of x given in the question" },
        ],
      },
      authoredExample: {
        prompt: "A sphere has radius 3 cm. How fast is its volume changing with the radius at that size?",
        steps: [
          "Volume \\(V = \\dfrac{4}{3}\\pi r^3\\).",
          "\\(\\dfrac{dV}{dr} = \\dfrac{4}{3}\\pi \\times 3r^2 = 4\\pi r^2\\).",
          "At \\(r = 3\\) cm: \\(\\dfrac{dV}{dr} = 4\\pi \\times 9 = 36\\pi\\).",
        ],
        answer: "\\(36\\pi\\) cm³/cm",
      },
      selfCheckExample: {
        prompt: "Find the rate of change of the area of a square with respect to its side when the side is 7 cm.",
        steps: ["\\(A = a^2\\), so \\(\\dfrac{dA}{da} = 2a\\).", "At \\(a = 7\\): \\(2 \\times 7 = 14\\)."],
        answer: "14 cm²/cm",
      },
      practiceSet: [
        {
          prompt: "How fast does the circumference of a circle change as its radius changes?",
          answer: "\\(\\dfrac{dC}{dr} = 2\\pi\\), the same at every radius",
        },
        {
          prompt: "A cube has an edge of 6 cm. At what rate does its total surface area change with the edge?",
          answer: "\\(S = 6a^2\\), \\(\\dfrac{dS}{da} = 12a = 72\\) cm²/cm",
        },
      ],
      pyqExampleId: "4c50784b-36df-490b-adf7-119d038d8f9e",
      traps: [
        {
          title: "The area in place of the rate",
          body: "At \\(r = 6\\) cm the area is \\(36\\pi\\), but the rate is \\(\\dfrac{dA}{dr} = 2\\pi \\times 6 = 12\\pi\\). An MCQ often prints the area as an option to catch this.",
        },
        {
          title: "Substituting before differentiating",
          body: "Putting \\(r = 4\\) into \\(\\pi r^2\\) first gives the number \\(16\\pi\\), whose derivative is 0. Differentiate the formula, then put the value in.",
        },
        {
          title: "No unit on a very short answer",
          body: "A rate of area with radius is in cm²/cm. Writing the number alone, or cm², can cost the half of a one-mark answer that goes on the unit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmad-marginal",
      name: "Marginal revenue and marginal cost",
      intuition:
        "Marginal revenue answers one question: if one more unit is sold at this level, about how much extra money comes in? That is the rate of change of total revenue with the number of units, so it is the derivative R′(x), not R(x).",
      definition:
        "- **Marginal revenue** is the rate of change of total revenue with respect to the number of units sold: \\(MR = \\dfrac{dR}{dx}\\).\n" +
        "- **Marginal cost** is the rate of change of total cost with respect to the number of units made: \\(MC = \\dfrac{dC}{dx}\\).\n" +
        "- Differentiate term by term; a constant term (a fixed cost or a fixed income) drops out.\n" +
        "- Put in the number of units asked, and write the answer in rupees.",
      formula: {
        label: "Marginal revenue",
        latex: "MR = \\frac{dR}{dx} = R'(x)",
        symbols: [
          { symbol: "\\(R(x)\\)", meaning: "total revenue in rupees from selling x units" },
          { symbol: "\\(x\\)", meaning: "the number of units sold" },
        ],
      },
      authoredExample: {
        prompt: "The total revenue in rupees from the sale of x units of a product is \\(R(x) = 4x^2 + 15x + 9\\). Find the marginal revenue when \\(x = 6\\).",
        steps: [
          "Marginal revenue \\(= R'(x) = 8x + 15\\).",
          "At \\(x = 6\\): \\(8 \\times 6 + 15 = 48 + 15 = 63\\).",
        ],
        answer: "Rs 63",
      },
      selfCheckExample: {
        prompt: "The total cost in rupees of making x units of an item is \\(C(x) = 0.01x^3 - 0.3x^2 + 20x + 500\\). Find the marginal cost when 10 units are made.",
        steps: [
          "Marginal cost \\(= C'(x) = 0.03x^2 - 0.6x + 20\\).",
          "At \\(x = 10\\): \\(3 - 6 + 20 = 17\\).",
        ],
        answer: "Rs 17",
      },
      practiceSet: [
        { prompt: "The total revenue in rupees from selling x units is \\(R(x) = 5x^2 + 12x\\). Find the marginal revenue when \\(x = 3\\).", answer: "\\(R'(x) = 10x + 12\\), so Rs 42" },
        { prompt: "The total cost in rupees of making x units is \\(C(x) = 3x^2 + 40x + 250\\). Find the marginal cost when \\(x = 12\\).", answer: "\\(C'(x) = 6x + 40\\), so Rs 112" },
      ],
      pyqExampleId: "7624c8b2-e943-4511-af58-aa9c069836ee",
      traps: [
        {
          title: "Total revenue for marginal revenue",
          body: "For \\(R(x) = x^2 + 30x\\) at \\(x = 5\\), \\(R(5) = 175\\) is the total. The marginal revenue is \\(R'(5) = 2 \\times 5 + 30 = 40\\).",
        },
        {
          title: "Keeping the constant term",
          body: "In \\(R(x) = 6x^2 + 18x + 40\\) the 40 has derivative 0, so \\(R'(x) = 12x + 18\\). Carrying the 40 into the answer adds money that does not change with x.",
        },
        {
          title: "Leaving out the rupee sign",
          body: "The question gives revenue in rupees, so the answer is Rs 63, not just 63. In a fill in the blank write the unit with the number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmad-time",
      name: "Rates with respect to time",
      intuition:
        "If the radius grows with time, the area grows with time too. Two speeds are linked by the chain rule: how fast the area moves with the radius, times how fast the radius moves with time.",
      definition:
        "- If y depends on x and x depends on time t, then \\(\\dfrac{dy}{dt} = \\dfrac{dy}{dx} \\cdot \\dfrac{dx}{dt}\\).\n" +
        "- Circle: \\(\\dfrac{dA}{dt} = 2\\pi r\\dfrac{dr}{dt}\\). Sphere: \\(\\dfrac{dV}{dt} = 4\\pi r^2\\dfrac{dr}{dt}\\). Cube of edge a: \\(\\dfrac{dV}{dt} = 3a^2\\dfrac{da}{dt}\\).\n" +
        "- **Board answer:** write the formula, differentiate both sides with respect to t, list the given values, substitute, and end with the unit (cm²/s, cm³/s).\n" +
        "- An air bubble or a balloon is a sphere; a ripple on water is a circle.",
      formula: {
        label: "Chain rule for a rate with time",
        latex: "\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}",
      },
      authoredExample: {
        prompt: "The radius of a circular metal plate is increasing at 0.2 cm/s as it is heated. How fast is its area increasing when the radius is 15 cm?",
        steps: [
          "Area \\(A = \\pi r^2\\), so \\(\\dfrac{dA}{dt} = 2\\pi r\\dfrac{dr}{dt}\\).",
          "Given \\(r = 15\\) cm and \\(\\dfrac{dr}{dt} = 0.2\\) cm/s.",
          "\\(\\dfrac{dA}{dt} = 2\\pi \\times 15 \\times 0.2 = 6\\pi\\).",
        ],
        answer: "\\(6\\pi\\) cm²/s",
      },
      selfCheckExample: {
        prompt: "An edge of a cube is increasing at 0.25 cm/s. How fast is the total surface area of the cube increasing when the edge is 8 cm?",
        steps: [
          "\\(S = 6a^2\\), so \\(\\dfrac{dS}{dt} = 12a\\dfrac{da}{dt}\\).",
          "\\(12 \\times 8 \\times 0.25 = 24\\).",
        ],
        answer: "24 cm²/s",
      },
      practiceSet: [
        {
          prompt: "A stone dropped in a still pond makes a circular ripple whose radius grows at 4 cm/s. How fast is the area inside the ripple growing when the radius is 10 cm?",
          answer: "\\(2\\pi \\times 10 \\times 4 = 80\\pi\\) cm²/s",
        },
        { prompt: "The side of a square is increasing at 4 cm/min. How fast is its perimeter increasing?", answer: "\\(P = 4a\\), so \\(\\dfrac{dP}{dt} = 4 \\times 4 = 16\\) cm/min at every size" },
      ],
      pyqExampleId: "9ee6ea27-7500-4782-9736-675579f08fc5",
      traps: [
        {
          title: "Dropping the rate of the radius",
          body: "\\(\\dfrac{dV}{dt}\\) for a sphere is \\(4\\pi r^2\\dfrac{dr}{dt}\\), not \\(4\\pi r^2\\). Without \\(\\dfrac{dr}{dt}\\) the answer is a rate with radius, not with time.",
        },
        {
          title: "Diameter in place of radius",
          body: "A bubble of diameter 6 cm has radius 3 cm. Read the question again: if it gives the diameter, halve it before you substitute.",
        },
        {
          title: "Unit of a volume rate",
          body: "Volume per second is cm³/s and area per second is cm²/s. A cube's volume rate written in cm/s loses the unit mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmad-approx",
      name: "Approximate change by differentials (old syllabus)",
      intuition:
        "For a small change Δx, the curve is almost a straight line, so the change in y is about the slope times Δx. A small percentage change in a side then turns into a predictable percentage change in an area or a volume.",
      definition:
        "- For a small change \\(\\Delta x\\) in x, \\(\\Delta y \\approx \\dfrac{dy}{dx}\\,\\Delta x\\) (written \\(dy = f'(x)\\,dx\\)).\n" +
        "- A change of k% in x means \\(\\Delta x = \\dfrac{k}{100}x\\).\n" +
        "- For \\(y = x^n\\), a small k% change in x gives about an nk% change in y: double for an area \\(x^2\\), triple for a volume \\(x^3\\).\n" +
        "- The present NCERT book has dropped this section (Approximations). The 2023 paper still asked it, so learn the one rule above and give it less time than the rest of the chapter.",
      formula: {
        label: "Approximate change",
        latex: "\\Delta y \\approx \\frac{dy}{dx}\\,\\Delta x",
      },
      authoredExample: {
        prompt: "Find the approximate change in the area of a circle of radius r when the radius is increased by 4%.",
        steps: [
          "\\(A = \\pi r^2\\), so \\(\\dfrac{dA}{dr} = 2\\pi r\\).",
          "\\(\\Delta r = \\dfrac{4}{100}r = 0.04r\\).",
          "\\(\\Delta A \\approx 2\\pi r \\times 0.04r = 0.08\\pi r^2\\), which is 8% of the area.",
        ],
        answer: "About \\(0.08\\pi r^2\\), an 8% increase",
      },
      selfCheckExample: {
        prompt: "Find the approximate change in the volume of a sphere of radius r when the radius increases by 1%.",
        steps: [
          "\\(\\dfrac{dV}{dr} = 4\\pi r^2\\) and \\(\\Delta r = 0.01r\\).",
          "\\(\\Delta V \\approx 4\\pi r^2 \\times 0.01r = 0.04\\pi r^3\\).",
          "\\(0.04\\pi r^3\\) is 3% of \\(\\dfrac{4}{3}\\pi r^3\\).",
        ],
        answer: "About \\(0.04\\pi r^3\\), a 3% increase",
      },
      practiceSet: [
        { prompt: "Use differentials to find the approximate value of \\(\\sqrt{25.3}\\).", answer: "\\(5 + \\dfrac{0.3}{2 \\times 5} = 5.03\\)" },
        { prompt: "The side of a square increases by 5%. By about what percent does its area increase?", answer: "About 10%" },
      ],
      pyqExampleId: "b8cda127-f2a0-4b1f-bcfd-d560434db369",
      traps: [
        {
          title: "A percent of x, not a bare number",
          body: "A 4% increase in r means \\(\\Delta r = 0.04r\\), not \\(\\Delta r = 0.04\\) and not 4. Keep the r, or the answer has the wrong unit.",
        },
        {
          title: "The same percent for the volume",
          body: "A small k% change in an edge changes a cube's volume by about 3k%, not k%, because \\(\\dfrac{dV}{dx} = 3x^2\\) brings in the power 3.",
        },
      ],
    },
  ],
};
