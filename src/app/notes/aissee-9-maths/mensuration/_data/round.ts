import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_ME_ROUND_NOTE: SubtopicNote = {
  subtopicName: "Cylinders, Cones and Spheres",
  title: "Cylinders, Cones and Spheres",
  oneLineDefinition:
    "A cylinder holds πr²h, a cone with the same base and height holds one third of that, and a sphere holds four thirds of πr³.",
  whyItMatters:
    "Eight of the chapter's 39 questions are on round solids. Four use the volume of a cylinder (a tank's depth, earth from a well spread into a platform or an embankment, coins melted into a cylinder), two the volume of a cone (doubling its radius and height, and a cylinder against a cone), and two spheres (spheres melted into a cuboid, and a hemisphere's surface area from its volume).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9mero-cylinder",
      name: "Volume of a cylinder",
      intuition:
        "A cylinder is a stack of equal circles, like a pile of coins. Each circle covers πr², and the stack is h tall, so the volume is πr²h. Earth dug out of a round well is a cylinder of earth; spread it flat over a plot and it becomes a thin cuboid with the same volume.",
      definition:
        "- **Volume of a cylinder** = πr²h. A coin is a very short cylinder.\n" +
        "- **Earth from a well spread over a rectangular plot**: height of the layer = volume of earth ÷ area of the plot.\n" +
        "- **Earth spread in a ring round a well** (an embankment): the ring's volume is π(R² − r²) × height, where r is the well's radius and R the outer radius.\n" +
        "- **Number of coins or discs** = volume of the big solid ÷ volume of one coin.\n" +
        "- **Units**: 1 m³ = 1000 litres.",
      formula: {
        label: "Cylinder and ring",
        latex: "V = \\pi r^2 h \\qquad \\text{ring: } V = \\pi(R^2 - r^2)h",
        symbols: [
          { symbol: "r", meaning: "radius of the cylinder, or inner radius of the ring" },
          { symbol: "R", meaning: "outer radius of the ring" },
          { symbol: "h", meaning: "height or depth" },
        ],
      },
      authoredExample: {
        prompt: "A well of diameter 7 m is dug 10 m deep. The earth taken out is spread evenly over a plot 22 m by 14 m. Find the height of the raised earth. (Use π = 22/7.)",
        steps: [
          "Radius \\(= 3.5\\) m. Earth \\(= \\frac{22}{7} \\times 3.5 \\times 3.5 \\times 10 = 385\\ \\text{m}^3\\).",
          "Plot area \\(= 22 \\times 14 = 308\\ \\text{m}^2\\).",
          "Height \\(= 385 \\div 308 = 1.25\\) m.",
        ],
        answer: "1.25 m",
      },
      selfCheckExample: {
        prompt: "A cylindrical tank of radius 7 m holds 1540 m³. Find its depth. (Use π = 22/7.)",
        steps: ["Base area \\(= \\frac{22}{7} \\times 49 = 154\\ \\text{m}^2\\), and \\(1540 \\div 154\\)."],
        answer: "10 m",
      },
      practiceSet: [
        { prompt: "Find the volume of a cylinder of radius 7 cm and height 5 cm. (Use π = 22/7.)", answer: "770 cm³" },
        { prompt: "How many litres does a cylindrical tank of radius 1 m and height 7 m hold? (Use π = 22/7.)", answer: "22 m³ = 22,000 litres" },
        { prompt: "How many discs of radius 1 cm and thickness 0.5 cm can be made by melting a metal cylinder of radius 2 cm and height 5 cm?", answer: "20π ÷ 0.5π = 40" },
        { prompt: "A metal pipe has outer radius 5 cm, inner radius 4 cm and length 10 cm. Find the volume of metal, leaving π in the answer.", answer: "π(25 − 16) × 10 = 90π cm³" },
      ],
      pyqExampleId: "91e73008-29d0-4b44-9a3a-7efda6083d2e",
      traps: [
        {
          title: "Using the diameter as the radius",
          body: "A well 10 m across has radius 5 m. Using 10 in πr²h makes the volume four times too big.",
        },
        {
          title: "Taking the ring as π(R − r)²",
          body: "The area of a ring is πR² − πr² = π(R² − r²). Square each radius first, then subtract.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mero-cone",
      name: "Volume of a cone",
      intuition:
        "Fill a cone with water and pour it into a cylinder with the same base and height. It takes exactly three cones to fill the cylinder. So a cone holds one third of πr²h.",
      definition:
        "- **Volume of a cone** = ⅓πr²h.\n" +
        "- A cylinder and a cone on the **same base and of the same height**: volumes in the ratio **3 : 1**.\n" +
        "- **Scaling**: the volume goes with r² × h. Multiply r by k and h by m, and the volume is multiplied by **k² × m**. Doubling both multiplies it by 4 × 2 = 8.",
      formula: {
        label: "Cone",
        latex: "V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h \\qquad V_{\\text{cylinder}} : V_{\\text{cone}} = 3 : 1",
        symbols: [
          { symbol: "r", meaning: "radius of the base" },
          { symbol: "h", meaning: "height of the cone" },
        ],
      },
      authoredExample: {
        prompt: "A cone has radius 3 cm and height 7 cm. Find its volume. What is the volume if the radius is tripled and the height kept? (Use π = 22/7.)",
        steps: [
          "\\(V = \\frac{1}{3} \\times \\frac{22}{7} \\times 9 \\times 7 = 66\\ \\text{cm}^3\\).",
          "Tripling r multiplies \\(r^2\\) by 9, so the new volume is \\(9 \\times 66 = 594\\ \\text{cm}^3\\).",
        ],
        answer: "66 cm³, then 594 cm³",
      },
      selfCheckExample: {
        prompt: "A cylinder and a cone have the same base and the same height. The cylinder holds 90 cm³. How much does the cone hold?",
        steps: ["The cone holds one third of the cylinder."],
        answer: "30 cm³",
      },
      practiceSet: [
        { prompt: "Find the volume of a cone with radius 7 cm and height 6 cm. (Use π = 22/7.)", answer: "⅓ × 22/7 × 49 × 6 = 308 cm³" },
        { prompt: "The radius of a cone is halved and its height doubled. What happens to its volume?", answer: "¼ × 2 = ½: it is halved" },
        { prompt: "A cone has the same base and height as a cylinder. How many such cones of water fill the cylinder?", answer: "3" },
        { prompt: "The height of a cone is tripled and its radius kept. By what factor does its volume change?", answer: "3 times" },
      ],
      pyqExampleId: "462832b1-90a9-4c4e-9069-1c55c38e8c4e",
      traps: [
        {
          title: "Forgetting the one third",
          body: "πr²h is the cylinder. A cone with the same base and height is ⅓πr²h.",
        },
        {
          title: "Thinking a doubled radius doubles the volume",
          body: "The radius is squared, so doubling it alone makes the volume 4 times as big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mero-sphere",
      name: "Spheres and hemispheres",
      intuition:
        "A sphere is a perfectly round ball, and a hemisphere is half of one, with a flat circular face where it was cut. A solid hemisphere has two surfaces: the curved dome and that flat circle.",
      definition:
        "- **Sphere**: volume = **(4/3)πr³**, surface area = **4πr²**.\n" +
        "- **Hemisphere**: volume = **(2/3)πr³**, curved surface area = **2πr²**, total surface area of a solid hemisphere = 2πr² + πr² = **3πr²**.\n" +
        "- **Melting spheres into another solid**: the total volume stays the same. Set the two volumes equal and solve.\n" +
        "- Doubling the radius multiplies the volume by 8 and the surface area by 4.",
      formula: {
        label: "Sphere and hemisphere",
        latex: "V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3 \\qquad S_{\\text{sphere}} = 4\\pi r^2 \\qquad V_{\\text{hemi}} = \\frac{2}{3}\\pi r^3 \\qquad \\text{TSA}_{\\text{hemi}} = 3\\pi r^2",
        symbols: [
          { symbol: "r", meaning: "radius of the sphere or hemisphere" },
        ],
      },
      authoredExample: {
        prompt: "A metal sphere of radius 3 cm is melted and made into a cylinder of radius 2 cm. Find the height of the cylinder.",
        steps: [
          "Sphere: \\(\\frac{4}{3}\\pi \\times 27 = 36\\pi\\ \\text{cm}^3\\).",
          "Cylinder: \\(\\pi \\times 2^2 \\times h = 4\\pi h\\).",
          "\\(4\\pi h = 36\\pi\\), so \\(h = 9\\) cm.",
        ],
        answer: "9 cm",
      },
      selfCheckExample: {
        prompt: "Find the total surface area of a solid hemisphere of radius 7 cm. (Use π = 22/7.)",
        steps: ["\\(3 \\times \\frac{22}{7} \\times 49\\)."],
        answer: "462 cm²",
      },
      practiceSet: [
        { prompt: "Find the surface area of a sphere of radius 7 cm. (Use π = 22/7.)", answer: "4 × 22/7 × 49 = 616 cm²" },
        { prompt: "Find the volume of a sphere of radius 3 cm, leaving π in the answer.", answer: "36π cm³" },
        { prompt: "Find the curved surface area of a hemisphere of radius 10 cm, leaving π in the answer.", answer: "2π × 100 = 200π cm²" },
        { prompt: "How many lead balls of radius 1 cm can be made from a lead sphere of radius 4 cm?", answer: "4³ ÷ 1³ = 64" },
      ],
      pyqExampleId: "5284af1e-987d-41d5-b6fa-6863b8327c61",
      traps: [
        {
          title: "Leaving out the flat face of a solid hemisphere",
          body: "The total surface area of a solid hemisphere is 3πr²: the curved 2πr² plus the flat circle πr².",
        },
        {
          title: "Squaring instead of cubing in a volume",
          body: "Volume uses r³. A sphere of radius 2 cm holds 8 times, not 4 times, as much as a sphere of radius 1 cm.",
        },
      ],
    },
  ],
};
