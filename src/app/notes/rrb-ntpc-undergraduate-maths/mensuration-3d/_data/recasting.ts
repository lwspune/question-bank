import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_M3_RECASTING_NOTE: SubtopicNote = {
  subtopicName: "Melting, Recasting and Water",
  title: "Melting, Recasting and Water",
  oneLineDefinition:
    "Melting a solid and casting it again keeps its volume, and a solid sunk in water pushes the water up by its own volume.",
  whyItMatters:
    "Ten questions in the bank, four EASY and six MODERATE, the hardest page of the chapter. Five turn on a number of equal pieces (how many can be cast, what they make, or what is left unused), four need a side, radius or height found from the kept volume, and one finds how far water rises. Every one is a single equation, volume before equals volume after, so the work is writing both volumes and cancelling π.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrum3rc-count",
      name: "Counting pieces: big volume over small volume",
      intuition:
        "Melting changes the shape, never the amount of metal. So the number of small pieces is simply how many times the small volume fits into the big one. Surface area is a different story: cutting a lump into many small pieces makes far more outside.",
      definition:
        "- Number of pieces \\(= \\frac{\\text{volume melted}}{\\text{volume of one piece}}\\). Write both with their \\(\\pi\\) and cancel.\n" +
        "- If some metal is lost, take the loss off first: 10% lost leaves 90%.\n" +
        "- \"Complete\" pieces means round DOWN: 75.8 gives 75.\n" +
        "- **Fast route by ratios:** spheres of radius \\(R\\) into radius \\(r\\) give \\(\\left(\\frac{R}{r}\\right)^3\\) pieces; cylinders give \\(\\left(\\frac{R}{r}\\right)^2 \\times \\frac{H}{h}\\).\n" +
        "- Unused share \\(= 1 - \\frac{\\text{volume used}}{\\text{volume melted}}\\).\n" +
        "- A sphere recast into \\(n\\) equal spheres: each radius is \\(\\frac{R}{\\sqrt[3]{n}}\\), and the total surface grows \\(\\sqrt[3]{n}\\) times.",
      formula: {
        label: "Pieces from a melted solid",
        latex:
          "n = \\frac{V_{\\text{big}}}{V_{\\text{small}}}, \\quad n_{\\text{spheres}} = \\left(\\frac{R}{r}\\right)^3, \\quad n_{\\text{cylinders}} = \\left(\\frac{R}{r}\\right)^2 \\frac{H}{h}",
      },
      authoredExample: {
        prompt:
          "A metal sphere of radius 8 cm is melted and cast into small balls of radius 2 cm. How many balls are made, and how many times the old surface area is their total surface area?",
        steps: [
          "Balls \\(= \\left(\\frac{8}{2}\\right)^3 = 64\\).",
          "Big ball's surface \\(= 4\\pi \\times 64 = 256\\pi\\). The 64 small balls: \\(64 \\times 4\\pi \\times 4 = 1024\\pi\\).",
          "\\(1024\\pi \\div 256\\pi = 4\\), which is \\(\\sqrt[3]{64}\\).",
        ],
        answer: "64 balls, with 4 times the surface area",
      },
      selfCheckExample: {
        prompt:
          "A cuboid 18 cm by 12 cm by 9 cm is melted and cast into cubes of edge 3 cm. How many cubes are made?",
        steps: ["Cuboid volume \\(= 18 \\times 12 \\times 9 = 1944\\ \\text{cm}^3\\); one cube \\(= 27\\ \\text{cm}^3\\).", "\\(1944 \\div 27 = 72\\)."],
        answer: "72",
      },
      practiceSet: [
        {
          prompt:
            "A cylinder of radius 10 cm and height 12 cm is melted and cast into cylinders of radius 2 cm and height 3 cm. How many are made?",
          answer: "\\(5^2 \\times 4 = 100\\)",
        },
        {
          prompt:
            "A metal block of volume 1500 \\(\\text{cm}^3\\) loses 20% of its metal in melting. The rest is cast into cubes of edge 2 cm. How many complete cubes are made?",
          answer: "\\(1200 \\div 8 = 150\\)",
        },
        {
          prompt:
            "A cylinder of radius R and height H is recast into cylinders of radius R/3 and height H. How many such cylinders can be made?",
          answer: "\\(3^2 = 9\\)",
        },
        {
          prompt:
            "A sphere is melted and recast into 8 equal smaller spheres. What is the ratio of a small sphere's radius to the big sphere's radius?",
          answer: "\\(1 : \\sqrt[3]{8} = 1 : 2\\)",
        },
      ],
      pyqExampleId: "c04db88e-7d85-446a-afdd-6bd947d65826",
      traps: [
        {
          title: "Rounding up for complete pieces",
          body:
            "If the division gives 47.9, only 47 whole pieces can be cast; the leftover metal is not enough for a 48th.",
        },
        {
          title: "Treating surface area as kept",
          body:
            "Melting keeps volume only. Many small pieces have more total surface than the one big lump: \\(n\\) equal spheres have \\(\\sqrt[3]{n}\\) times the surface.",
        },
        {
          title: "Dividing before taking the loss off",
          body:
            "With 15% lost, multiply the volume by 0.85 first and then divide by the small volume. Taking 15% off the count instead can change the rounded answer.",
        },
        {
          title: "Answering the used share for the unused one",
          body:
            "Four small cylinders that use \\(\\frac{2}{3}\\) of the metal leave \\(\\frac{1}{3}\\) unused. Read whether the question asks for the part used or the part left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3rc-dimension",
      name: "Finding a new dimension: set the two volumes equal",
      intuition:
        "When the question asks for a length of the new solid, write the old volume, write the new volume with the unknown in it, and put an equals sign between them. A shared radius or a shared \\(\\pi\\) cancels at once and the unknown comes out in one line.",
      definition:
        "- Volumes you need: cuboid \\(lbh\\), cube \\(a^3\\), cylinder \\(\\pi r^2 h\\), hollow cylinder \\(\\pi(R^2 - r^2)h\\), sphere \\(\\frac{4}{3}\\pi r^3\\), and the cone, \\(\\frac{1}{3}\\pi r^2 h\\) (one third of the cylinder on the same base and height).\n" +
        "- Sides in a ratio such as \\(2 : 3 : 4\\): write them \\(2k, 3k, 4k\\). Length, breadth and height come in that order, so the height is the last term.\n" +
        "- **Same radius, sphere into cone:** \\(\\frac{4}{3}\\pi r^3 = \\frac{1}{3}\\pi r^2 h\\) gives \\(h = 4r\\).\n" +
        "- **Same radius, sphere into cylinder:** \\(h = \\frac{4r}{3}\\). **Same radius, cylinder into cone:** the cone is 3 times as tall.\n" +
        "- A cube root that is not whole: bracket it between two cubes and test the options (\\(8^3 = 512\\), \\(9^3 = 729\\)).",
      formula: {
        label: "Volume kept",
        latex:
          "V_{\\text{old}} = V_{\\text{new}}, \\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h, \\quad \\text{sphere to cone, same } r: h = 4r",
      },
      authoredExample: {
        prompt:
          "A solid cone of radius 6 cm and height 24 cm is melted and made into a sphere. Find the radius of the sphere.",
        steps: [
          "Cone: \\(\\frac{1}{3}\\pi \\times 36 \\times 24 = 288\\pi\\).",
          "Sphere: \\(\\frac{4}{3}\\pi r^3 = 288\\pi\\), so \\(r^3 = 216\\).",
          "\\(r = 6\\) cm. Check with the shortcut: a cone of height \\(4 \\times 6\\) and radius 6 matches a sphere of radius 6.",
        ],
        answer: "6 cm",
      },
      selfCheckExample: {
        prompt:
          "A cube of edge 6 cm is melted and cast into a cuboid with a base 9 cm by 4 cm. Find the height of the cuboid.",
        steps: ["Volume \\(= 6^3 = 216\\ \\text{cm}^3\\).", "Height \\(= \\frac{216}{9 \\times 4} = 6\\) cm."],
        answer: "6 cm",
      },
      practiceSet: [
        {
          prompt:
            "A solid sphere of radius 3 cm is melted and cast into a cylinder of radius 3 cm. Find the height of the cylinder.",
          answer: "\\(\\frac{4 \\times 3}{3} = 4\\) cm",
        },
        {
          prompt: "A cuboid 16 cm by 2 cm by 2 cm is melted and cast into a cube. Find the edge of the cube.",
          answer: "\\(\\sqrt[3]{64} = 4\\) cm",
        },
        {
          prompt:
            "A cylinder of radius 4 cm and height 9 cm is melted and cast into a cone of radius 4 cm. Find the height of the cone.",
          answer: "\\(3 \\times 9 = 27\\) cm",
        },
        {
          prompt: "A cuboid has sides 2k, 3k and 4k and volume 192 \\(\\text{cm}^3\\). Find k.",
          answer: "\\(24k^3 = 192\\), so \\(k^3 = 8\\) and \\(k = 2\\) cm",
        },
      ],
      pyqExampleId: "aa4b07d3-5bbe-4c5a-89de-dfed55a00885",
      traps: [
        {
          title: "Forgetting the cone's one third",
          body:
            "A cone holds a third of the cylinder on the same base. Writing \\(\\pi r^2 h\\) for it makes its height come out three times too small.",
        },
        {
          title: "Using the h = 4r shortcut with different radii",
          body:
            "The shortcut holds only when the cone and the sphere have the SAME radius. With different radii, write both volumes in full.",
        },
        {
          title: "Taking the wrong term as the height",
          body:
            "Sides in the ratio 3 : 4 : 6 with height 18 cm means \\(6k = 18\\), so \\(k = 3\\). Setting the first term equal to the height gives a cuboid twice as big in every side.",
        },
        {
          title: "Giving a hollow cylinder a solid volume",
          body:
            "A hollow cylinder's metal is \\(\\pi(R^2 - r^2)h\\). Using \\(\\pi R^2 h\\) counts the empty middle as metal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3rc-water",
      name: "Water level rise when solids are dropped in",
      intuition:
        "A stone sunk in a tank takes up room, and the water has nowhere to go but up. The water pushed up is a slab with the tank's base and the rise as its height, and its volume equals the stone's.",
      definition:
        "- Rise in level \\(= \\frac{\\text{volume of the solids sunk}}{\\text{base area of the tank}}\\).\n" +
        "- For a cylindrical tank of radius \\(R\\), the base area is \\(\\pi R^2\\); when the solids are spheres, \\(\\pi\\) is on both sides and cancels, so the value of \\(\\pi\\) given does not matter.\n" +
        "- The water already in the tank does not enter the sum (unless it overflows).\n" +
        "- **Rainfall** works the same way: water \\(=\\) area of the ground \\(\\times\\) depth of rain. Put the depth in metres when the area is in square metres, then \\(1\\ \\text{m}^3 = 1000\\) litres.",
      formula: {
        label: "Rise in the water level",
        latex: "\\text{rise} = \\frac{V_{\\text{solids}}}{A_{\\text{base}}}, \\quad V_{\\text{rain}} = A \\times \\text{depth}",
      },
      authoredExample: {
        prompt:
          "A cylindrical jar of radius 3 cm holds some water. Twenty-seven marbles, each a sphere of radius 1 cm, are dropped in and sink. By how much does the water rise?",
        steps: [
          "Marbles: \\(27 \\times \\frac{4}{3}\\pi \\times 1^3 = 36\\pi\\ \\text{cm}^3\\).",
          "Base of the jar: \\(\\pi \\times 3^2 = 9\\pi\\ \\text{cm}^2\\).",
          "Rise \\(= \\frac{36\\pi}{9\\pi} = 4\\) cm.",
        ],
        answer: "4 cm",
      },
      selfCheckExample: {
        prompt:
          "A cube of edge 10 cm is dropped into a rectangular tank whose base is 50 cm by 20 cm, and it sinks fully. By how much does the water rise?",
        steps: ["Cube \\(= 1000\\ \\text{cm}^3\\); base \\(= 1000\\ \\text{cm}^2\\).", "Rise \\(= 1\\) cm."],
        answer: "1 cm",
      },
      practiceSet: [
        {
          prompt:
            "A cylindrical tank of radius 7 cm holds water. A solid of volume 308 \\(\\text{cm}^3\\) is dropped in and sinks. Find the rise in the water level. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "\\(308 \\div 154 = 2\\) cm",
        },
        {
          prompt: "Rain 2 cm deep falls on a flat roof 10 m by 6 m. How many litres of water fall on the roof?",
          answer: "\\(60 \\times 0.02 = 1.2\\ \\text{m}^3 = 1200\\) litres",
        },
        {
          prompt:
            "Water in a tank of base area 250 \\(\\text{cm}^2\\) rises by 3 cm when a stone is dropped in. Find the volume of the stone.",
          answer: "\\(750\\ \\text{cm}^3\\)",
        },
      ],
      pyqExampleId: "8ebc983d-479a-4042-8c9c-18466fe569c6",
      traps: [
        {
          title: "Dividing by the solid's own area",
          body:
            "The rise is the solids' volume over the TANK's base area. The size of a marble's cross-section plays no part.",
        },
        {
          title: "Adding the water already there",
          body:
            "A stem may tell you the water stood at some height before. The rise does not depend on it; add it only when asked for the new level.",
        },
        {
          title: "Rain depth left in centimetres",
          body:
            "Multiplying square metres by a depth in cm mixes units. Change 2 cm to 0.02 m first, or the answer is a hundred times too big.",
        },
      ],
    },
  ],
};
