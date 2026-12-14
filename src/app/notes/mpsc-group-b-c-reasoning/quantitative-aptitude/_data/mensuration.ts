import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_QA_MENSURATION_NOTE: SubtopicNote = {
  subtopicName: "Mensuration and Geometry",
  title: "Mensuration and Geometry",
  oneLineDefinition:
    "Find areas and perimeters of plane figures with right triangles doing most of the work, and handle volume, surface and recasting for solids.",
  whyItMatters:
    "Twenty-two questions in the bank: fifteen on plane figures, polygons and angles, and seven on solids, their volume and surface.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgqame-plane",
      name: "Plane figures",
      intuition:
        "Most plane-figure questions hide a right triangle. Find it, use Pythagoras or a known triple (3, 4, 5; 5, 12, 13; 7, 24, 25; 8, 15, 17), and the area follows.",
      definition:
        "- **Rectangle:** area lb, perimeter 2(l + b), diagonal √(l² + b²).\n" +
        "- **Square:** area = side², and also diagonal² ÷ 2.\n" +
        "- **Right triangle:** area = half the product of the two short sides. With perimeter and hypotenuse known: (a + b)² − (a² + b²) = 2ab.\n" +
        "- **Regular polygon with n sides:** each outer angle is 360° ÷ n, each inner angle 180° minus that.\n" +
        "- **Regular hexagon in a circle of radius r:** six equilateral triangles of side r, area (3√3 ÷ 2) r².\n" +
        "- **Similar figures:** areas are in the ratio of the squares of matching sides.\n" +
        "- **Wire bent into shapes:** the perimeter stays the same.",
      authoredExample: {
        prompt: "A right triangle has perimeter 30 cm and hypotenuse 13 cm. Find its area.",
        steps: [
          "The two short sides add to 30 − 13 = 17.",
          "2ab = 17² − 13² = 289 − 169 = 120, so ab = 60.",
          "Area = ab ÷ 2 = 30 cm².",
        ],
        answer: "30 cm²",
      },
      selfCheckExample: {
        prompt: "Each inner angle of a regular polygon is 140°. How many sides does it have?",
        steps: ["Each outer angle is 180° − 140° = 40°.", "360° ÷ 40° = 9."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "A wire bent into a square encloses 121 cm². What area does it enclose when bent into a circle?", answer: "154 cm²", method: "Perimeter 44 = 2πr gives r = 7." },
        { prompt: "A rectangle's length is three times its breadth and its perimeter is 48 cm. Find its area.", answer: "108 cm²", method: "8b = 48, b = 6, l = 18." },
        { prompt: "One square has side 8 cm, another has diagonal 8 cm. How much larger is the first?", answer: "32 cm²", method: "64 against 64 ÷ 2." },
      ],
      pyqExampleId: "079ba474-f595-4294-bdfd-7960afaff64e",
      traps: [
        {
          title: "Increase or new size",
          body: "Sides up 20% make the area 1.44 times as big, which is an increase of 0.44 times, or 44%. Options carry both; read which the question asks.",
        },
        {
          title: "Diagonal used as a side",
          body: "A square with diagonal d has area d² ÷ 2, not d². Halve before comparing with another square.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgqame-solid",
      name: "Solids: volume, surface and recasting",
      intuition:
        "Melting, pouring and stacking never change the volume. Set the old volume equal to the new and solve for what is missing.",
      definition:
        "- **Cuboid:** volume lbh. **Cube:** side³.\n" +
        "- **Cylinder:** volume πr²h, curved surface 2πrh. Their ratio is r ÷ 2, which gives r straight away.\n" +
        "- **Cone:** volume (1/3)πr²h. **Sphere:** volume (4/3)πr³, surface 4πr².\n" +
        "- **Ratios:** surfaces go as the square of the scale, volumes as the cube.\n" +
        "- **Water through a pipe:** volume per second = area of the pipe's mouth × speed of flow. Time = volume of the tank ÷ that.\n" +
        "- **Painted cube cut into n × n × n:** 8 corner cubes have three painted faces, 12(n − 2) have two, 6(n − 2)² have one.",
      authoredExample: {
        prompt: "A cylinder's curved surface is 440 cm² and its volume is 1,540 cm³. Find its height.",
        steps: [
          "Volume ÷ curved surface = πr²h ÷ 2πrh = r ÷ 2.",
          "1,540 ÷ 440 = 3.5, so r = 7 cm.",
          "2πrh = 440 gives 2 × 22/7 × 7 × h = 44h = 440, so h = 10 cm.",
        ],
        answer: "10 cm",
      },
      selfCheckExample: {
        prompt: "A painted cube is cut into 4 × 4 × 4 small cubes. How many have exactly two painted faces?",
        steps: ["Two-face cubes sit on the edges, not the corners.", "12 edges × (4 − 2) = 24."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Two cones have equal volume and their heights are in the ratio 1 : 9. What is the ratio of their radii?", answer: "3 : 1", method: "r²h is the same, so r² goes as 9 : 1." },
        { prompt: "How many bricks 20 cm × 10 cm × 5 cm make a wall 4 m × 1 m × 0.5 m?", answer: "2,000", method: "2 m³ ÷ 0.001 m³." },
      ],
      pyqExampleId: "21974908-ccb2-45a2-926e-411c756f9d92",
      traps: [
        {
          title: "Mixed units in a volume",
          body: "A wall in metres and a brick in centimetres must be put in one unit. 1 m³ is 1,000,000 cm³.",
        },
        {
          title: "Squaring a volume ratio",
          body: "Volumes scale with the cube of the size. Radii 1 : 2 give surfaces 1 : 4 but volumes 1 : 8.",
        },
      ],
    },
  ],
};
