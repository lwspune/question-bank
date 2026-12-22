import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_M3_FLAT_NOTE: SubtopicNote = {
  subtopicName: "Cubes, Cuboids and Cylinders",
  title: "Cubes, Cuboids and Cylinders",
  oneLineDefinition:
    "A cube, a cuboid and a cylinder all have a flat top equal to a flat bottom, so the volume is the area of the base times the height.",
  whyItMatters:
    "Eleven questions in the bank, eight of them EASY. Five are cubes and cuboids (two cube surfaces, an open box, a room's walls and ceiling, a cube with a cuboid on top), three ask a cylinder's volume or curved surface, and three cut, slice or pack a block. These are the formulas every later page in the chapter leans on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbm3fl-box",
      name: "Volume and faces of a cube and a cuboid",
      intuition:
        "A cuboid is a box with six rectangular faces in three matching pairs: top and bottom, front and back, left and right. Add the three different face areas and double them, and you have the whole outside. Fill it with unit cubes layer by layer, and you have its volume: length times breadth gives one layer, and the height says how many layers.",
      definition:
        "- **Cuboid** with length \\(l\\), breadth \\(b\\), height \\(h\\): volume \\(lbh\\), total surface \\(2(lb + bh + hl)\\).\n" +
        "- **Four walls** of a room (no floor, no ceiling): \\(2(l + b)h\\), the perimeter of the floor times the height.\n" +
        "- **Box open at the top:** one base plus four walls, \\(lb + 2h(l + b)\\). Walls and ceiling of a room is the same sum.\n" +
        "- **Cube** with edge \\(a\\): volume \\(a^3\\), total surface \\(6a^2\\), four walls \\(4a^2\\).\n" +
        "- **Longest diagonal:** \\(\\sqrt{l^2 + b^2 + h^2}\\) for a cuboid, \\(a\\sqrt{3}\\) for a cube. It is the longest rod that fits inside.\n" +
        "- **Speed move (last digit):** when the options differ only in their last digits, square just the last digit of the edge and multiply by 6. An edge ending in 4 gives a square ending in 6, and \\(6 \\times 6\\) ends in 6, so \\(6a^2\\) ends in 6. **When it breaks:** if two options end in the same digit, work the full product.",
      formula: {
        label: "Cuboid and cube",
        latex:
          "V = lbh \\qquad S = 2(lb + bh + hl) \\qquad \\text{Walls} = 2(l + b)h \\qquad d = \\sqrt{l^2 + b^2 + h^2} \\qquad V_{\\text{cube}} = a^3 \\qquad S_{\\text{cube}} = 6a^2 \\qquad d_{\\text{cube}} = a\\sqrt{3}",
      },
      authoredExample: {
        prompt:
          "A water tank open at the top is 12 m long, 9 m wide and 4 m deep inside. Its inside (floor and walls) is tiled at ₹50 per square metre. Find the cost.",
        steps: [
          "Open at the top, so the tiled area is one floor plus four walls.",
          "Floor \\(= 12 \\times 9 = 108\\) square metres. Walls \\(= 2(12 + 9) \\times 4 = 168\\) square metres.",
          "Tiled area \\(= 108 + 168 = 276\\) square metres, and the cost is \\(276 \\times 50 = 13800\\).",
        ],
        answer: "₹13,800",
      },
      selfCheckExample: {
        prompt: "Find the total surface area of a cube of edge 15 cm.",
        steps: ["\\(6a^2 = 6 \\times 225 = 1350\\ \\text{cm}^2\\).", "Last-digit check: 5 squared ends in 5, and \\(6 \\times 5\\) ends in 0."],
        answer: "1350 square cm",
      },
      practiceSet: [
        {
          prompt: "A cuboid is 10 cm long, 6 cm wide and 4 cm high. Find its total surface area.",
          answer: "\\(2(60 + 24 + 40) = 248\\) square cm",
        },
        {
          prompt: "The total surface area of a cube is 486 square cm. Find its volume.",
          answer: "\\(a^2 = 81\\), so \\(a = 9\\) and the volume is 729 cubic cm",
        },
        {
          prompt:
            "A box open at the top has inner length 10 cm, breadth 8 cm and height 5 cm. Find its inner surface area.",
          answer: "\\(80 + 2 \\times 5 \\times 18 = 260\\) square cm",
        },
        {
          prompt: "Find the length of the longest rod that fits inside a box 12 cm by 4 cm by 3 cm.",
          answer: "\\(\\sqrt{144 + 16 + 9} = \\sqrt{169} = 13\\) cm",
        },
        {
          prompt:
            "A cuboid with a 6 cm by 6 cm base and height 3 cm sits on top of a cube of edge 6 cm. What fraction of the cube's volume is the cuboid's volume?",
          answer: "\\(108 \\div 216 = \\frac{1}{2}\\)",
        },
      ],
      pyqExampleId: "f1042614-d086-4c57-a187-92b2ebd1c56f",
      traps: [
        {
          title: "Taking the four walls as the whole surface",
          body:
            "The four walls of a room are \\(2(l + b)h\\). They leave out the floor and the ceiling. Read what is being painted or tiled and add only those faces.",
        },
        {
          title: "Counting two bases for an open box",
          body:
            "A box open at the top has one base, not two. Its surface is \\(lb + 2h(l + b)\\), which is the full total surface minus one \\(lb\\).",
        },
        {
          title: "Multiplying metres by centimetres",
          body:
            "Bring every length to one unit before you multiply. A tank 2 m long and 50 cm wide has a base of \\(2 \\times 0.5 = 1\\) square metre, not 100.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm3fl-cylinder",
      name: "Volume and surfaces of a cylinder",
      intuition:
        "A cylinder is a stack of identical circles. One circle has area \\(\\pi r^2\\), and stacking it up to height \\(h\\) gives the volume. Peel off the curved side and lay it flat: it becomes a rectangle whose length is the circle's rim, \\(2\\pi r\\), and whose width is the height.",
      definition:
        "- Radius \\(r\\), height \\(h\\): **volume** \\(\\pi r^2 h\\), **curved surface** \\(2\\pi r h\\), **total surface** \\(2\\pi r h + 2\\pi r^2 = 2\\pi r(r + h)\\).\n" +
        "- **Working back:** from the volume, \\(r^2 = \\frac{V}{\\pi h}\\); from the curved surface, \\(r = \\frac{\\text{CSA}}{2\\pi h}\\). If the question asks for the diameter, double the radius at the end.\n" +
        "- **Space left in a vessel** that holds solid rods of the same height: \\(\\pi h(R^2 - n r^2)\\). Take \\(\\pi h\\) out as a common factor first.\n" +
        "- **Speed move with \\(\\pi = \\frac{22}{7}\\):** cancel the 7 against the radius or the height straight away. \\(\\frac{22}{7} \\times 14 = 44\\), so with height 14 the volume is \\(44 r^2\\). When nothing has a factor 7, keep the fraction whole and divide once at the end.\n" +
        "- **Rounding:** keep the exact fraction until the last line. Options that differ in the second decimal place punish an early rounding.",
      formula: {
        label: "Cylinder",
        latex: "V = \\pi r^2 h \\qquad \\text{CSA} = 2\\pi r h \\qquad \\text{TSA} = 2\\pi r(r + h)",
      },
      authoredExample: {
        prompt:
          "A cylindrical tank of diameter 28 m holds 3080 cubic metres of water when full. Find its height and its curved surface area. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "Radius \\(= 14\\) m, so the base area is \\(\\frac{22}{7} \\times 14 \\times 14 = 616\\) square metres.",
          "Height \\(= \\frac{3080}{616} = 5\\) m.",
          "Curved surface \\(= 2 \\times \\frac{22}{7} \\times 14 \\times 5 = 88 \\times 5 = 440\\) square metres.",
        ],
        answer: "Height 5 m, curved surface 440 square metres",
      },
      selfCheckExample: {
        prompt: "A solid cylinder has radius 3.5 cm and height 10 cm. Find its total surface area. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "\\(2\\pi r = 2 \\times \\frac{22}{7} \\times 3.5 = 22\\).",
          "Total surface \\(= 2\\pi r(r + h) = 22 \\times 13.5 = 297\\ \\text{cm}^2\\).",
        ],
        answer: "297 square cm",
      },
      practiceSet: [
        {
          prompt: "Find the volume of a cylinder of radius 7 cm and height 5 cm. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(154 \\times 5 = 770\\) cubic cm",
        },
        {
          prompt:
            "The curved surface area of a cylinder is 880 square cm and its radius is 7 cm. Find its height. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(2\\pi r = 44\\), so \\(h = 880 \\div 44 = 20\\) cm",
        },
        {
          prompt:
            "A cylinder of height 9 cm has a volume of 1386 cubic cm. Find its radius. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(r^2 = \\frac{1386 \\times 7}{22 \\times 9} = 49\\), so \\(r = 7\\) cm",
        },
        {
          prompt:
            "A cylindrical can of radius 10 cm and height 20 cm has two solid rods inside, each of radius 2 cm and height 20 cm. Find the empty space in the can, in terms of \\(\\pi\\).",
          answer: "\\(\\pi \\times 20 \\times (100 - 8) = 1840\\pi\\) cubic cm",
        },
      ],
      pyqExampleId: "7b6b9f13-cc90-4eb8-8b9a-b919963d7c88",
      traps: [
        {
          title: "Giving the radius when the diameter is asked",
          body:
            "Solving \\(\\pi r^2 h = V\\) gives the radius. If the question asks for the diameter, double it; the radius is usually printed as a wrong option.",
        },
        {
          title: "Leaving out a flat end",
          body:
            "A solid cylinder's total surface has two circles, \\(2\\pi r^2\\), on top of the curved part. A pipe open at both ends has only the curved part.",
        },
        {
          title: "Rounding the radius too early",
          body:
            "Keep \\(r\\) as an exact fraction until the last step. Rounding a radius of 3.447 to 3.4 before the next step can land between two printed options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm3fl-cut",
      name: "Cutting, slicing and packing a block",
      intuition:
        "Cutting a solid does not change how much material there is, but every cut opens up two new faces. Packing works the other way round: the pieces must fit along each edge of the block in whole numbers, so count edge by edge rather than dividing one volume by another.",
      definition:
        "- **Cuts parallel to the ends of a cylinder:** \\(n\\) pieces need \\(n - 1\\) cuts, and each cut adds two circles of area \\(\\pi r^2\\). So the pieces together have \\(2n\\) flat circles, and their curved area adds up to the original curved area.\n" +
        "- **A slice of angle \\(\\theta\\)** taken along the full height removes \\(\\frac{\\theta}{360^\\circ}\\) of the volume; the larger piece keeps \\(\\frac{360^\\circ - \\theta}{360^\\circ}\\) of it.\n" +
        "- **Packing:** pieces along the length \\(=\\) length \\(\\div\\) piece length, rounded down; the same for breadth and height; multiply the three counts. An upright cylinder of diameter \\(d\\) takes up a \\(d\\) by \\(d\\) square of the floor.\n" +
        "- **Paint for many identical pieces:** the surface of one piece times the number of pieces, then times the rate.\n" +
        "- **When dividing volumes is safe:** only when every edge divides exactly. Otherwise the volume ratio counts pieces that cannot be cut.",
      formula: {
        label: "Slices and packing",
        latex:
          "V_{\\text{slice}} = \\frac{\\theta}{360^\\circ}\\pi r^2 h \\qquad n = \\left\\lfloor \\frac{L}{l} \\right\\rfloor \\times \\left\\lfloor \\frac{B}{b} \\right\\rfloor \\times \\left\\lfloor \\frac{H}{h} \\right\\rfloor",
      },
      authoredExample: {
        prompt:
          "A solid cylinder of radius 5 cm and height 24 cm is cut into 4 equal pieces by cuts parallel to its ends. Find the total surface area of the 4 pieces together, in terms of \\(\\pi\\).",
        steps: [
          "The curved area is unchanged: \\(2\\pi \\times 5 \\times 24 = 240\\pi\\).",
          "4 pieces have 8 flat circles, each \\(25\\pi\\): \\(200\\pi\\).",
          "Total \\(= 240\\pi + 200\\pi = 440\\pi\\ \\text{cm}^2\\). Check: the uncut cylinder had \\(290\\pi\\), and 3 cuts add 6 circles, \\(150\\pi\\).",
        ],
        answer: "\\(440\\pi\\) square cm",
      },
      selfCheckExample: {
        prompt:
          "A \\(60^\\circ\\) slice is cut along the full height of a cylinder whose volume is \\(1800\\pi\\) cubic cm. Find the volume of the larger piece.",
        steps: ["The slice is \\(\\frac{60}{360} = \\frac{1}{6}\\) of the cylinder.", "Larger piece \\(= \\frac{5}{6} \\times 1800\\pi = 1500\\pi\\)."],
        answer: "\\(1500\\pi\\) cubic cm",
      },
      practiceSet: [
        {
          prompt: "How many cubes of edge 3 cm can be cut from a cuboid 12 cm by 9 cm by 6 cm?",
          answer: "\\(4 \\times 3 \\times 2 = 24\\)",
        },
        {
          prompt:
            "How many upright cylinders of diameter 2 cm and height 5 cm can be cut from a cube of edge 10 cm?",
          answer: "\\(5 \\times 5\\) on the floor, 2 layers: 50",
        },
        {
          prompt: "A solid cylinder is cut into 3 pieces by cuts parallel to its ends. How many flat circular faces do the pieces have in all?",
          answer: "6",
        },
        {
          prompt:
            "A \\(90^\\circ\\) slice along the full height is removed from a cylinder of radius 4 cm and height 7 cm. Find the volume removed, in terms of \\(\\pi\\).",
          answer: "\\(\\frac{1}{4} \\times 112\\pi = 28\\pi\\) cubic cm",
        },
      ],
      pyqExampleId: "01b7395a-be15-4659-93a5-e8adb35d78cc",
      traps: [
        {
          title: "Thinking a cut leaves the surface unchanged",
          body:
            "A cut keeps the volume but adds two new faces. Each cut across a cylinder adds \\(2\\pi r^2\\) to the total surface of the pieces.",
        },
        {
          title: "Packing by dividing volumes",
          body:
            "Cubes of edge 4 cm from a cube of edge 10 cm: the volumes give 15.6, but only 2 fit along each edge, so the true count is \\(2 \\times 2 \\times 2 = 8\\).",
        },
      ],
    },
  ],
};
