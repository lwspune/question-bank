import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_M3_PRISMS_NOTE: SubtopicNote = {
  subtopicName: "Prisms and Pyramids",
  title: "Prisms and Pyramids",
  oneLineDefinition:
    "Find the area of the flat shape at the bottom first: an upright solid multiplies it by the height, and a solid that rises to a point keeps only a third of that product.",
  whyItMatters:
    "Fourteen questions in the bank, ten EASY and four MODERATE, every one of them from the 2025 shifts; none came up in the nine shifts of 2024. The base is a triangle, a square, a trapezium or a hexagon, so the real work is a 2D area, then one multiplication. The pyramid rows add the slant-height triangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslm3pr-prism",
      name: "Right prisms: base area times height",
      intuition:
        "Slice a right prism anywhere parallel to its base and every slice is the same shape. So its volume is one slice's area stacked through the height, exactly like a cuboid, whose base just happens to be a rectangle.",
      definition:
        "- **Volume** \\(=\\) area of the base \\(\\times\\) height, whatever the shape of the base.\n" +
        "- **Lateral surface** \\(=\\) perimeter of the base \\(\\times\\) height: the side faces are rectangles, one for each edge of the base.\n" +
        "- **Total surface** \\(=\\) lateral surface \\(+ 2 \\times\\) base area.\n" +
        "- Base areas you need: right triangle \\(\\frac{1}{2} \\times\\) the two legs; equilateral triangle \\(\\frac{\\sqrt{3}}{4}a^2\\); trapezium \\(\\frac{1}{2}(a + b) \\times\\) the distance between them; regular hexagon \\(\\frac{3\\sqrt{3}}{2}a^2\\), six equilateral triangles.\n" +
        "- **Fast route**: sides like 6, 8, 10 or 5, 12, 13 mean a right triangle, so its area is half the product of the two shorter sides. No Heron needed.\n" +
        "- A hole cut straight through (a cavity) is a smaller prism: subtract its volume.",
      formula: {
        label: "Right prism",
        latex:
          "V = A_{\\text{base}} \\times h \\qquad S_{\\text{lateral}} = P_{\\text{base}} \\times h \\qquad S = S_{\\text{lateral}} + 2A_{\\text{base}} \\qquad A_{\\triangle,\\text{equi}} = \\frac{\\sqrt{3}}{4}a^2 \\qquad A_{\\text{hex}} = \\frac{3\\sqrt{3}}{2}a^2",
      },
      authoredExample: {
        prompt:
          "A right prism has a base that is a triangle with sides 5 cm, 12 cm and 13 cm, and its height is 10 cm. Find its volume and its total surface area.",
        steps: [
          "\\(5^2 + 12^2 = 169 = 13^2\\), so the base is a right triangle with area \\(\\frac{1}{2} \\times 5 \\times 12 = 30\\ \\text{cm}^2\\).",
          "Volume \\(= 30 \\times 10 = 300\\ \\text{cm}^3\\).",
          "Lateral surface \\(= (5 + 12 + 13) \\times 10 = 300\\ \\text{cm}^2\\).",
          "Total surface \\(= 300 + 2 \\times 30 = 360\\ \\text{cm}^2\\).",
        ],
        answer: "300 cm³ and 360 cm²",
      },
      selfCheckExample: {
        prompt: "A right prism has an equilateral triangle of side 4 cm as its base and is 10 cm high. Find its volume.",
        steps: [
          "Base area \\(= \\frac{\\sqrt{3}}{4} \\times 16 = 4\\sqrt{3}\\ \\text{cm}^2\\).",
          "Volume \\(= 4\\sqrt{3} \\times 10 = 40\\sqrt{3} \\approx 69.28\\ \\text{cm}^3\\).",
        ],
        answer: "40√3 cm³, about 69.28 cm³",
      },
      practiceSet: [
        {
          prompt: "A right prism has a trapezium base with parallel sides 4 cm and 8 cm, 5 cm apart, and its height is 7 cm. Find its volume.",
          answer: "210 cm³",
          method: "Base \\(\\frac{1}{2}(4 + 8) \\times 5 = 30\\), then \\(\\times 7\\).",
        },
        {
          prompt: "A right hexagonal prism has a base edge of 4 cm and a height of 9 cm. Find its lateral surface area.",
          answer: "216 cm²",
          method: "\\(6 \\times 4 \\times 9\\).",
        },
        { prompt: "A prism has volume 600 cm³ and base area 40 cm². Find its height.", answer: "15 cm" },
        {
          prompt: "Find the area of a regular hexagon of side 2 cm.",
          answer: "6√3 cm², about 10.39 cm²",
          method: "\\(\\frac{3\\sqrt{3}}{2} \\times 4\\).",
        },
      ],
      pyqExampleId: "559bbb35-9e8b-47d7-adcd-7c57ca102c68",
      traps: [
        {
          title: "Reaching for √3 on the side faces",
          body:
            "The side faces of a right prism are rectangles, so the lateral surface is perimeter × height with no √3. Only a triangular or hexagonal base area needs √3.",
        },
        {
          title: "Multiplying the base sides together",
          body:
            "A triangular prism with base sides 6, 8, 10 and height 15 is not 6 × 8 × 10 × 15 of anything. Find the base area first (24), then multiply by the height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3pr-pyramid",
      name: "Pyramids: one third of the prism",
      intuition:
        "A pyramid narrows from its base to a single point, so it holds less than the prism on the same base and height. It holds exactly one third of it: the prism's contents fill three such pyramids.",
      definition:
        "- **Volume** \\(= \\frac{1}{3} \\times\\) base area \\(\\times\\) vertical height.\n" +
        "- The side faces are triangles. Their height is the **slant height** \\(l\\), measured along the face from the apex to the middle of a base edge. It is longer than the vertical height.\n" +
        "- **Lateral surface** \\(= \\frac{1}{2} \\times\\) perimeter of the base \\(\\times l\\), when every face has the same slant height (a regular base). You can also add the triangles one by one.\n" +
        "- **Total surface** \\(=\\) lateral surface \\(+\\) base area. A tent with a covered floor counts the base; \"only the sides\" means the lateral surface.\n" +
        "- When a question gives one slant height for a base that is not regular (a rectangle, an isosceles triangle), SSC uses it on every face, so \\(\\frac{1}{2} \\times\\) perimeter \\(\\times l\\) still gives the printed answer.",
      formula: {
        label: "Pyramid",
        latex:
          "V = \\frac{1}{3} A_{\\text{base}} \\times h \\qquad S_{\\text{lateral}} = \\frac{1}{2} P_{\\text{base}} \\times l \\qquad S = S_{\\text{lateral}} + A_{\\text{base}}",
      },
      authoredExample: {
        prompt: "A pyramid stands on a rectangular base 8 cm by 6 cm and is 10 cm high. Find its volume.",
        steps: [
          "Base area \\(= 8 \\times 6 = 48\\ \\text{cm}^2\\).",
          "Volume \\(= \\frac{1}{3} \\times 48 \\times 10 = 160\\ \\text{cm}^3\\).",
          "Check: the cuboid on that base is \\(480\\ \\text{cm}^3\\), and one third of it is 160.",
        ],
        answer: "160 cm³",
      },
      selfCheckExample: {
        prompt: "A square pyramid has a base side of 12 cm and a slant height of 10 cm. Find its total surface area.",
        steps: [
          "Lateral surface \\(= \\frac{1}{2} \\times 48 \\times 10 = 240\\ \\text{cm}^2\\).",
          "Base \\(= 12^2 = 144\\ \\text{cm}^2\\).",
          "Total \\(= 240 + 144 = 384\\ \\text{cm}^2\\).",
        ],
        answer: "384 cm²",
      },
      practiceSet: [
        { prompt: "A triangular pyramid has a base area of 27 cm² and a height of 8 cm. Find its volume.", answer: "72 cm³" },
        {
          prompt: "A square pyramid tent has a base side of 4 m and a slant height of 7 m. How much canvas covers its four sides?",
          answer: "56 m²",
          method: "\\(\\frac{1}{2} \\times 16 \\times 7\\).",
        },
        {
          prompt: "A cube and a pyramid have the same square base and the same height. Find the ratio of the cube's volume to the pyramid's.",
          answer: "3 : 1",
        },
        { prompt: "A pyramid has volume 200 cm³ and base area 50 cm². Find its height.", answer: "12 cm", method: "\\(\\frac{3 \\times 200}{50}\\)." },
      ],
      pyqExampleId: "2b3faa2d-1738-4c8e-95a4-6d5130350065",
      traps: [
        {
          title: "Leaving out the one third",
          body:
            "Base area × height is the prism. A pyramid on the same base and height is one third of it, and the full product is usually a printed wrong option.",
        },
        {
          title: "Vertical height on the faces",
          body:
            "The area of a triangular face uses the slant height, not the vertical height. The vertical height goes only into the volume.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3pr-slant",
      name: "The slant-height triangle",
      intuition:
        "Stand inside a square pyramid at the centre of the floor. Straight up is the vertical height; straight out to the middle of a wall is half the base side; the line joining their ends runs up the face. That is a right triangle, and its long side is the slant height.",
      definition:
        "- For a square base of side \\(a\\): vertical height \\(h\\), half side \\(\\frac{a}{2}\\) and slant height \\(l\\) form a right triangle, so \\(l^2 = h^2 + \\left(\\frac{a}{2}\\right)^2\\).\n" +
        "- Going back, \\(h^2 = l^2 - \\left(\\frac{a}{2}\\right)^2\\): subtract, never add.\n" +
        "- The **edge** from the apex to a corner is a different line. It reaches half the base diagonal, \\(\\frac{a}{\\sqrt{2}}\\), so \\(e^2 = h^2 + \\frac{a^2}{2}\\).\n" +
        "- **Fast route**: look for a Pythagorean triple before squaring. 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25; 20, 21, 29 and their multiples cover most printed numbers.\n" +
        "- Once \\(l\\) is known, the lateral surface is \\(\\frac{1}{2} \\times 4a \\times l = 2al\\).",
      formula: {
        label: "Square pyramid",
        latex: "l^2 = h^2 + \\left(\\frac{a}{2}\\right)^2 \\qquad e^2 = h^2 + \\frac{a^2}{2} \\qquad S_{\\text{lateral}} = 2al",
      },
      authoredExample: {
        prompt: "A square pyramid has a base side of 14 cm and a vertical height of 24 cm. Find its slant height.",
        steps: [
          "Half the base side is 7 cm.",
          "\\(l = \\sqrt{24^2 + 7^2} = \\sqrt{576 + 49} = \\sqrt{625} = 25\\) cm.",
          "Check: 7, 24, 25 is a triple.",
        ],
        answer: "25 cm",
      },
      selfCheckExample: {
        prompt: "A square pyramid has a slant height of 10 cm and a base side of 12 cm. Find its vertical height.",
        steps: ["Half the base side is 6 cm.", "\\(h = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\) cm."],
        answer: "8 cm",
      },
      practiceSet: [
        {
          prompt: "A square pyramid has a base side of 10 cm and a vertical height of 12 cm. Find its slant height.",
          answer: "13 cm",
          method: "5, 12, 13.",
        },
        {
          prompt: "A square pyramid has a base side of 18 cm and a slant height of 15 cm. Find its vertical height.",
          answer: "12 cm",
          method: "\\(\\sqrt{225 - 81}\\).",
        },
        {
          prompt: "A square pyramid has a base side of 8 cm and a vertical height of 3 cm. Find its lateral surface area.",
          answer: "80 cm²",
          method: "Slant height 5 (3, 4, 5), then \\(2 \\times 8 \\times 5\\).",
        },
        {
          prompt: "A square pyramid has a base side of 40 cm and a slant height of 29 cm. Find its vertical height.",
          answer: "21 cm",
          method: "\\(\\sqrt{841 - 400}\\).",
        },
      ],
      pyqExampleId: "bbf0ff98-f592-4741-ac9a-72e5fab77067",
      traps: [
        {
          title: "Using the whole base side",
          body:
            "The slant height meets the base at the middle of an edge, which is half the side from the centre. With base side 16 and height 15 the slant height is 17, not \\(\\sqrt{481}\\).",
        },
        {
          title: "Slant height and edge are different lines",
          body:
            "The slant height runs to the middle of a base edge; the edge runs to a corner. The edge uses half the diagonal, \\(\\frac{a}{\\sqrt{2}}\\), and is always the longer of the two.",
        },
      ],
    },
  ],
};
