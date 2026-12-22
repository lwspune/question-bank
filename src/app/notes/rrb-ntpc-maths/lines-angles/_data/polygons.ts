import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_LA_POLYGONS_NOTE: SubtopicNote = {
  subtopicName: "Polygon Angle Sums and Regular Polygons",
  title: "Polygon Angle Sums and Regular Polygons",
  oneLineDefinition:
    "The interior angles of an n-sided polygon add to (n − 2) × 180°, the exterior angles always add to 360°, and a regular polygon shares both sums equally among its n corners.",
  whyItMatters:
    "Six questions in the bank, five EASY and one MODERATE. Each is two short steps: find the number of sides from the angle sum, then share 360° or the interior sum among the corners. One asks for the area of a regular hexagon, which is six equilateral triangles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrblapo-sums",
      name: "Interior and exterior angle sums",
      intuition:
        "Stand at one corner of a polygon with n sides and draw every diagonal you can from there. The shape breaks into n − 2 triangles, each holding 180°, so that is the interior sum. Now walk round the outside: at each corner you turn by the exterior angle, and after one lap you have turned exactly once, 360°, however many corners there were.",
      definition:
        "- **Interior sum** of any polygon with \\(n\\) sides \\(= (n - 2) \\times 180^\\circ\\): a triangle 180°, a quadrilateral (square, trapezium, any four-sided shape) 360°, a pentagon 540°, a hexagon 720°.\n" +
        "- **Exterior sum** of any convex polygon \\(= 360^\\circ\\), whatever the number of sides.\n" +
        "- At each corner the interior and exterior angles make a straight line, so the two sums together are \\(n \\times 180^\\circ\\).\n" +
        "- **Sides from a sum:** \\(n = \\frac{\\text{interior sum}}{180} + 2\\).\n" +
        "- These sums hold for every polygon, regular or not.",
      formula: {
        label: "Angle sums of an n-sided polygon",
        latex:
          "\\text{Interior sum} = (n - 2) \\times 180^\\circ \\qquad \\text{Exterior sum} = 360^\\circ \\qquad n = \\frac{\\text{Interior sum}}{180^\\circ} + 2",
      },
      authoredExample: {
        prompt: "Find the sum of the interior angles of a polygon with 9 sides.",
        steps: [
          "Interior sum \\(= (9 - 2) \\times 180^\\circ = 7 \\times 180^\\circ = 1260^\\circ\\).",
          "Check with the other route: interior and exterior together are \\(9 \\times 180^\\circ = 1620^\\circ\\); take away the exterior sum \\(360^\\circ\\) to get \\(1260^\\circ\\).",
        ],
        answer: "\\(1260^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "What is the sum of the interior angles of an octagon?",
        steps: ["\\((8 - 2) \\times 180^\\circ = 1080^\\circ\\)."],
        answer: "\\(1080^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "The interior angles of a polygon add up to \\(1980^\\circ\\). How many sides does it have?",
          answer: "\\(1980 \\div 180 = 11\\), plus 2: 13 sides",
        },
        {
          prompt: "Four angles of a pentagon are \\(100^\\circ\\), \\(110^\\circ\\), \\(95^\\circ\\) and \\(120^\\circ\\). Find the fifth angle.",
          answer: "\\(540^\\circ - 425^\\circ = 115^\\circ\\)",
        },
        { prompt: "What is the sum of the exterior angles of a polygon with 20 sides?", answer: "\\(360^\\circ\\)" },
        {
          prompt: "The interior angles of a polygon add to three times its exterior angles. How many sides does it have?",
          answer: "Interior sum \\(1080^\\circ\\), so 8 sides",
        },
      ],
      pyqExampleId: "a0f31fc0-169f-40c4-894a-44e6eb4c5124",
      traps: [
        {
          title: "Forgetting to take away two",
          body:
            "The interior sum is (n − 2) × 180°, not n × 180°. For a hexagon that is 720°, while 6 × 180° = 1080° is the interior and exterior sums together.",
        },
        {
          title: "Making the exterior sum depend on n",
          body:
            "The exterior angles of a triangle, a pentagon and a 20-sided polygon all add to the same 360°. Only each single exterior angle changes with n.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblapo-regular",
      name: "Each angle of a regular polygon",
      intuition:
        "A regular polygon has all sides equal and all angles equal, so its sums are shared out evenly. Work through the exterior angle: it is 360° shared among the corners, a small and easy division. The interior angle is then whatever is left of 180°.",
      definition:
        "- Each **exterior angle** \\(= \\frac{360^\\circ}{n}\\), and so \\(n = \\frac{360^\\circ}{\\text{exterior angle}}\\).\n" +
        "- Each **interior angle** \\(= 180^\\circ -\\) exterior angle.\n" +
        "- Given only an interior angle, first take it from 180° to get the exterior angle, then divide 360° by that.\n" +
        "- Given the interior sum, find \\(n\\) from the sum first, then each exterior angle.\n" +
        "- **Speed move:** interior minus exterior \\(= 180^\\circ - \\frac{720^\\circ}{n}\\).\n" +
        "- **When it breaks:** these hold only for a REGULAR polygon. A regular polygon must also have a whole number of sides, so an exterior angle that does not divide 360° exactly means no such polygon exists.",
      formula: {
        label: "Each angle of a regular n-sided polygon",
        latex:
          "\\text{Exterior} = \\frac{360^\\circ}{n} \\qquad \\text{Interior} = 180^\\circ - \\frac{360^\\circ}{n} \\qquad \\text{Interior} - \\text{Exterior} = 180^\\circ - \\frac{720^\\circ}{n}",
      },
      authoredExample: {
        prompt:
          "Each interior angle of a regular polygon is \\(156^\\circ\\). Find the number of sides and the sum of its interior angles.",
        steps: [
          "Each exterior angle \\(= 180^\\circ - 156^\\circ = 24^\\circ\\).",
          "Number of sides \\(= 360^\\circ \\div 24^\\circ = 15\\).",
          "Interior sum \\(= 15 \\times 156^\\circ = 2340^\\circ\\). Check: \\((15 - 2) \\times 180^\\circ = 13 \\times 180^\\circ = 2340^\\circ\\).",
        ],
        answer: "15 sides, interior sum \\(2340^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Each exterior angle of a regular polygon is \\(40^\\circ\\). How many sides does it have?",
        steps: ["\\(360^\\circ \\div 40^\\circ = 9\\)."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Find each interior angle of a regular polygon with 12 sides.", answer: "\\(180^\\circ - 30^\\circ = 150^\\circ\\)" },
        {
          prompt: "The interior angles of a regular polygon add to \\(1800^\\circ\\). Find each exterior angle.",
          answer: "\\(n = 12\\), so each exterior angle is \\(30^\\circ\\)",
        },
        {
          prompt: "Each interior angle of a regular polygon is four times each exterior angle. How many sides does it have?",
          answer: "Exterior \\(= 180^\\circ \\div 5 = 36^\\circ\\), so 10 sides",
        },
        {
          prompt: "Can a regular polygon have each exterior angle equal to \\(50^\\circ\\)?",
          answer: "No. \\(360 \\div 50 = 7.2\\) is not a whole number of sides.",
        },
      ],
      pyqExampleId: "39dcd078-4a92-499a-bc60-dbd3eb1b9696",
      traps: [
        {
          title: "Sharing 360° by the interior angle",
          body:
            "The number of sides is 360° divided by the EXTERIOR angle. Dividing 360° by an interior angle of 150° gives 2.4, which cannot be a side count; the exterior angle is 30°, giving 12 sides.",
        },
        {
          title: "Using the regular formulas on any polygon",
          body:
            "360°/n is each exterior angle only when every angle is equal. For a polygon that is not regular, only the two sums can be used.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblapo-hexagon",
      name: "The regular hexagon",
      intuition:
        "Join the centre of a regular hexagon to its six corners. The angle at the centre is shared six ways, 60° each, and each piece turns out to be an equilateral triangle with the hexagon's side. So almost every hexagon question becomes a question about six equilateral triangles.",
      definition:
        "- A regular hexagon splits into **six equilateral triangles** of side \\(a\\) meeting at the centre.\n" +
        "- So the distance from the centre to each corner equals the side \\(a\\).\n" +
        "- Each interior angle is \\(120^\\circ\\) (two triangle corners of \\(60^\\circ\\)).\n" +
        "- Area of one equilateral triangle \\(= \\frac{\\sqrt{3}}{4}a^2\\), so the hexagon's area is six of them: \\(\\frac{3\\sqrt{3}}{2}a^2\\).\n" +
        "- **Speed move:** when the side carries a \\(\\sqrt{3}\\), square it first (\\((k\\sqrt{3})^2 = 3k^2\\)) and only then multiply.",
      formula: {
        label: "Regular hexagon of side a",
        latex:
          "\\text{Area} = 6 \\times \\frac{\\sqrt{3}}{4}a^2 = \\frac{3\\sqrt{3}}{2}a^2 \\qquad \\text{Perimeter} = 6a",
      },
      authoredExample: {
        prompt: "Find the area of a regular hexagon whose side is 8 cm.",
        steps: [
          "One equilateral triangle: \\(\\frac{\\sqrt{3}}{4} \\times 64 = 16\\sqrt{3}\\ \\text{cm}^2\\).",
          "Six of them: \\(6 \\times 16\\sqrt{3} = 96\\sqrt{3}\\ \\text{cm}^2\\).",
          "Check with the formula: \\(\\frac{3\\sqrt{3}}{2} \\times 64 = 96\\sqrt{3}\\).",
        ],
        answer: "\\(96\\sqrt{3}\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "Find the area of a regular hexagon of side \\(2\\sqrt{3}\\) cm.",
        steps: ["\\(a^2 = 12\\), so the area is \\(\\frac{3\\sqrt{3}}{2} \\times 12 = 18\\sqrt{3}\\ \\text{cm}^2\\)."],
        answer: "\\(18\\sqrt{3}\\ \\text{cm}^2\\)",
      },
      practiceSet: [
        {
          prompt: "A regular hexagon has side 10 cm. What is the area of one of the six equilateral triangles it splits into?",
          answer: "\\(25\\sqrt{3}\\ \\text{cm}^2\\)",
        },
        { prompt: "Find the perimeter of a regular hexagon of side 7.5 cm.", answer: "45 cm" },
        {
          prompt: "A regular hexagon has area \\(54\\sqrt{3}\\ \\text{cm}^2\\). Find its side.",
          answer: "\\(a^2 = 36\\), so the side is 6 cm",
        },
        {
          prompt: "A regular hexagon has side 9 cm. How far is each corner from its centre?",
          answer: "9 cm, the same as the side",
        },
      ],
      pyqExampleId: "905bb004-d314-4492-8a9d-8aeb78ab6ce5",
      traps: [
        {
          title: "Stopping at one triangle",
          body:
            "The area of a regular hexagon is six equilateral triangles, not one. The single-triangle value, one sixth of the answer, is a common printed option.",
        },
      ],
    },
  ],
};
