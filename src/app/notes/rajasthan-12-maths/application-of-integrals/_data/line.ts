import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_AI_LINE_NOTE: SubtopicNote = {
  subtopicName: "Area Bounded by a Curve and a Line",
  title: "Area Bounded by a Curve and a Line",
  oneLineDefinition:
    "Where a curve and a line cross twice they shut in a piece of the plane: integrate the top edge less the bottom edge across it, and split the integral wherever an edge changes.",
  whyItMatters:
    "2 questions: a 1-mark MCQ in 2023 on the parabola y = x² cut by a horizontal line, and a 3-mark question in 2020 on the first-quadrant region between the x-axis, the line y = x and a circle. Today's NCERT book does not treat a curve and a line as a section of its own, and the 2020 paper was set on the old RBSE syllabus, so revise this with the strip method you already know rather than spend long hours on it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmai-chord",
      name: "A parabola and a line",
      intuition:
        "Inside the region, each thin vertical slice starts on the bottom edge and ends on the top edge. Its length is the top edge's y less the bottom edge's y. Summing those slices from the left crossing to the right crossing is exactly the integral.",
      definition:
        "- Put the line's y into the curve's equation and solve. The roots are the limits of integration.\n" +
        "- Pick any x between the roots and compare the two y values: the larger one is the top edge.\n" +
        "- Area \\(= \\displaystyle\\int_{x_1}^{x_2} (\\text{upper} - \\text{lower})\\,dx\\).\n" +
        "- When the line is horizontal, such as \\(y = c\\), the line is on top and the parabola \\(y = x^2\\) underneath; the meeting points are \\(x = \\pm\\sqrt{c}\\).\n" +
        "- Horizontal strips also work: area \\(= \\displaystyle\\int_{y_1}^{y_2} (\\text{right} - \\text{left})\\,dy\\). They suit a curve that is simpler when solved for x.",
      formula: {
        label: "Top edge less bottom edge",
        latex: "A = \\int_{x_1}^{x_2} \\{f(x) - g(x)\\}\\,dx",
        symbols: [
          { symbol: "\\(f(x)\\)", meaning: "the top edge between the two roots" },
          { symbol: "\\(g(x)\\)", meaning: "the bottom edge" },
          { symbol: "\\(x_1, x_2\\)", meaning: "the two roots found by solving curve and line together" },
        ],
      },
      authoredExample: {
        prompt: "Using integration, find the area enclosed by the parabola \\(y = 6x - x^2\\) and the line \\(y = x\\).",
        steps: [
          "Meeting points: \\(6x - x^2 = x\\), so \\(x^2 - 5x = 0\\), \\(x = 0\\) or \\(x = 5\\).",
          "At \\(x = 1\\) the parabola gives 5 and the line gives 1, so the parabola is on top.",
          "Area \\(= \\displaystyle\\int_0^5 (5x - x^2)\\,dx = \\left[\\dfrac{5x^2}{2} - \\dfrac{x^3}{3}\\right]_0^5\\).",
          "\\(= \\dfrac{125}{2} - \\dfrac{125}{3} = \\dfrac{125}{6}\\).",
        ],
        answer: "\\(\\dfrac{125}{6}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find the area enclosed between the curve \\(y = 3x - x^2\\) and the x-axis.",
        steps: ["The curve meets the x-axis at \\(x = 0\\) and \\(x = 3\\): \\(\\displaystyle\\int_0^3 (3x - x^2)\\,dx = \\dfrac{27}{2} - 9\\)."],
        answer: "\\(\\dfrac{9}{2}\\) square units",
      },
      practiceSet: [
        {
          prompt: "Find the area enclosed between \\(y = x^2\\) and the line \\(y = 5x - 6\\).",
          answer:
            "The roots are \\(x = 2\\) and \\(x = 3\\); there the line lies above the parabola: \\(\\displaystyle\\int_2^3 (5x - 6 - x^2)\\,dx = \\dfrac{1}{6}\\) square unit.",
        },
        {
          prompt: "Using horizontal strips, find the area of the region bounded by the parabola \\(y^2 = 2x\\) and the line \\(y = x - 4\\).",
          answer:
            "With \\(x = \\dfrac{y^2}{2}\\) and \\(x = y + 4\\), they meet at \\(y = -2\\) and \\(y = 4\\). \\(\\displaystyle\\int_{-2}^{4} \\left(y + 4 - \\dfrac{y^2}{2}\\right)dy = 18\\) square units.",
        },
      ],
      pyqExampleId: "a94f9864-a6fc-410d-ad06-b8da675a4774",
      traps: [
        {
          title: "Limits guessed, not solved",
          body: "Never read limits off the sketch. Equate the two y values and solve; a horizontal line crosses \\(y = x^2\\) at a negative x as well as a positive one.",
        },
        {
          title: "The area under the parabola instead of the region",
          body: "The integral of \\(x^2\\) alone measures the strip between the parabola and the x-axis, a region that sits OUTSIDE the one asked. MCQ setters like to print that value as a wrong option.",
        },
        {
          title: "Top and bottom reversed",
          body: "If the result is negative, the top and bottom edges were reversed. Compare the two y values at one interior x before you integrate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmai-sector",
      name: "A circle and a line",
      intuition:
        "When a line cuts a circle, the region's lower or upper edge changes from the line to the arc at the meeting point. So the area is two integrals: one under the line up to the meeting point, one under the circle after it. When the line passes through the centre, the region is a sector, which gives a quick check.",
      definition:
        "- Find where the line meets the circle, and where the circle meets the axis that closes the region.\n" +
        "- Split at the meeting point: under the line from the start to that point, under the arc \\(y = \\sqrt{a^2 - x^2}\\) from there to the end.\n" +
        "- The arc integral uses \\(\\displaystyle\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C\\).\n" +
        "- Check: a region between two lines through the centre and the arc is a sector of area \\(\\dfrac{1}{2}r^2\\theta\\), with \\(\\theta\\) in radians.\n" +
        "- Asked by the 2020 paper, set on the old RBSE syllabus. Today's NCERT book does not teach it as its own section, so give it less time than the circle itself.",
      formula: {
        label: "Split at the meeting point",
        latex: "\\text{Area} = \\int_0^{x_1} (\\text{line})\\,dx + \\int_{x_1}^{a} \\sqrt{a^2 - x^2}\\,dx",
        symbols: [
          { symbol: "\\(x_1\\)", meaning: "x value where the line meets the circle" },
          { symbol: "\\(a\\)", meaning: "radius, where the circle meets the x-axis" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the area of the smaller region cut off from the circle \\(x^2 + y^2 = 25\\) by the line \\(x + y = 5\\).",
        steps: [
          "The line meets the circle at \\((5, 0)\\) and \\((0, 5)\\). Between them the arc \\(y = \\sqrt{25 - x^2}\\) is above the line \\(y = 5 - x\\).",
          "Area \\(= \\displaystyle\\int_0^5 \\sqrt{25 - x^2}\\,dx - \\int_0^5 (5 - x)\\,dx\\).",
          "The first integral is a quarter of the circle, \\(\\dfrac{25}{2} \\cdot \\dfrac{\\pi}{2} = \\dfrac{25\\pi}{4}\\); the second is \\(\\left[5x - \\dfrac{x^2}{2}\\right]_0^5 = \\dfrac{25}{2}\\).",
          "Area \\(= \\dfrac{25\\pi}{4} - \\dfrac{25}{2} = \\dfrac{25}{4}(\\pi - 2)\\).",
        ],
        answer: "\\(\\dfrac{25}{4}(\\pi - 2)\\) square units",
      },
      selfCheckExample: {
        prompt: "Where does the line \\(y = \\dfrac{x}{\\sqrt{3}}\\) meet the circle \\(x^2 + y^2 = 12\\) in the first quadrant?",
        steps: ["\\(x^2 + \\dfrac{x^2}{3} = 12\\) gives \\(x^2 = 9\\), so \\(x = 3\\) and \\(y = \\sqrt{3}\\)."],
        answer: "\\((3, \\sqrt{3})\\)",
      },
      practiceSet: [
        {
          prompt: "Find the area of the smaller part of the circle \\(x^2 + y^2 = 9\\) cut off by the line \\(x = \\dfrac{3}{2}\\).",
          answer:
            "By symmetry about the x-axis, \\(2\\displaystyle\\int_{3/2}^{3} \\sqrt{9 - x^2}\\,dx = 2\\left[\\dfrac{9\\pi}{4} - \\dfrac{9\\sqrt{3}}{8} - \\dfrac{3\\pi}{4}\\right] = 3\\pi - \\dfrac{9\\sqrt{3}}{4}\\) square units.",
        },
        {
          prompt:
            "Find the area of the region in the first quadrant between the y-axis, the line \\(y = \\sqrt{3}x\\) and the circle \\(x^2 + y^2 = 36\\).",
          answer:
            "The line makes \\(60^\\circ\\) with the x-axis, so the region is a sector of angle \\(30^\\circ = \\dfrac{\\pi}{6}\\): \\(\\dfrac{1}{2} \\cdot 36 \\cdot \\dfrac{\\pi}{6} = 3\\pi\\) square units.",
        },
      ],
      pyqExampleId: "a17dd315-a52d-4ebb-9f9a-656d91a77edd",
      traps: [
        {
          title: "One integral across the meeting point",
          body: "Past the meeting point the arc, not the line, is the boundary. A single integral of the line over the whole interval counts a triangle that sticks out of the circle.",
        },
        {
          title: "The circle's end point",
          body: "The arc integral stops where the circle meets the x-axis, at \\(x = a\\), the radius. Stopping at the meeting point with the line leaves out the curved part.",
        },
        {
          title: "Degrees inside the sector check",
          body: "In \\(\\dfrac{1}{2}r^2\\theta\\) the angle must be in radians. Putting in 45 or 60 gives an answer dozens of times too large.",
        },
      ],
    },
  ],
};
