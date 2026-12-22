import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_M3_RECAST_NOTE: SubtopicNote = {
  subtopicName: "Melting, Recasting and Flow",
  title: "Melting, Recasting and Flow",
  oneLineDefinition:
    "When a solid is melted into a new shape, or water moves from a pipe into a tank, the volume does not change, so the two volumes are set equal.",
  whyItMatters:
    "Nine questions in the bank, all one idea. Four melt one solid into another (a sphere into wire, coins into a block, three cubes into one, a cylinder into a cone), and five move water: a tank filled at a given rate, two pipes pouring into round tanks, a hemispherical tank half drained, and a cube dropped into a container. Most of the work is in the units.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbm3re-melt",
      name: "Melting and recasting",
      intuition:
        "Melt a lump of wax and pour it into a new mould: the shape changes, but every drop is still there. So whatever the old solid held, the new solid, or all the new solids together, hold exactly the same.",
      definition:
        "- **Volume before \\(=\\) volume after**, unless the question says some metal is lost.\n" +
        "- **Number of small solids** \\(=\\) big volume \\(\\div\\) volume of one small solid. Write both as products and cancel \\(\\pi\\), \\(\\frac{4}{3}\\) and common factors before you multiply anything out.\n" +
        "- **A wire is a long, thin cylinder:** length \\(= \\frac{\\text{volume}}{\\pi r^2}\\). Put the wire's radius in the same unit as the solid's before you divide.\n" +
        "- **Several cubes into one:** the new edge is the cube root of the sum of the cubes. For example, edges 6, 8 and 10 give \\(216 + 512 + 1000 = 1728 = 12^3\\).\n" +
        "- **The surface area does change.** Many small spheres have far more surface than the one big sphere they came from.\n" +
        "- **Same shape, same proportions:** the number of pieces is \\(\\left(\\frac{R}{r}\\right)^3\\). For two different shapes, work out both volumes.",
      formula: {
        label: "Recasting",
        latex: "V_{\\text{before}} = V_{\\text{after}} \\qquad n = \\frac{V_{\\text{big}}}{V_{\\text{small}}} \\qquad L_{\\text{wire}} = \\frac{V}{\\pi r^2}",
      },
      authoredExample: {
        prompt:
          "A solid metal cylinder of radius 6 cm and height 15 cm is melted and made into solid spheres of radius 3 cm. How many spheres are made?",
        steps: [
          "Cylinder: \\(\\pi \\times 36 \\times 15 = 540\\pi\\).",
          "One sphere: \\(\\frac{4}{3}\\pi \\times 27 = 36\\pi\\).",
          "Number \\(= \\frac{540\\pi}{36\\pi} = 15\\). The \\(\\pi\\) cancels, so it never needed a value.",
        ],
        answer: "15 spheres",
      },
      selfCheckExample: {
        prompt: "Three solid cubes of edges 3 cm, 4 cm and 5 cm are melted into one cube. Find the edge of the new cube.",
        steps: ["\\(27 + 64 + 125 = 216\\).", "\\(\\sqrt[3]{216} = 6\\) cm."],
        answer: "6 cm",
      },
      practiceSet: [
        {
          prompt:
            "A cone of radius 7 cm and height 12 cm is melted and recast into a cylinder of the same radius. Find the height of the cylinder.",
          answer: "\\(\\frac{1}{3} \\times 12 = 4\\) cm",
        },
        { prompt: "A metal cube of edge 12 cm is melted into small cubes of edge 3 cm. How many small cubes are made?", answer: "\\(4^3 = 64\\)" },
        {
          prompt:
            "A lead sphere of radius 3 cm is drawn into a wire of radius 1 mm. Find the length of the wire in metres.",
          answer: "\\(36\\pi = \\pi \\times 0.01 \\times L\\), so \\(L = 3600\\) cm \\(= 36\\) m",
        },
      ],
      pyqExampleId: "beddb5cd-dfa4-464e-93ea-ce1b337db76d",
      traps: [
        {
          title: "Mixing millimetres and centimetres",
          body:
            "A wire of radius 1 mm has radius 0.1 cm, and its cross-section is \\(0.01\\pi\\) square cm. Using 1 for the radius makes the wire 100 times too short.",
        },
        {
          title: "Adding the edges instead of the volumes",
          body:
            "Cubes of edges 6, 8 and 10 melt into a cube of edge 12, not 24. Add the cubes of the edges, then take the cube root.",
        },
        {
          title: "Using the ratio of radii for two different shapes",
          body:
            "The count \\(\\left(\\frac{R}{r}\\right)^3\\) holds only when big and small solids have the same shape. A cylinder melted into spheres needs both volumes written out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm3re-flow",
      name: "Filling, draining and the rise in water level",
      intuition:
        "Water leaving a pipe in one second fills a short cylinder: the pipe's opening is its base and the distance the water travels in that second is its length. Pour that water into a tank and it spreads over the tank's floor, so the level rises by the volume divided by the floor area.",
      definition:
        "- **Water through a pipe** in time \\(t\\) at speed \\(v\\): volume \\(= \\pi r^2 \\times v \\times t\\). Put the speed in cm per second when the sizes are in cm.\n" +
        "- **Rise in level** of a tank \\(= \\frac{\\text{volume poured in}}{\\text{tank's base area}}\\): \\(\\pi R^2\\) for a round tank, side squared for a square one.\n" +
        "- **A solid dropped in and fully under water** pushes the level up by its own volume over the base area, as long as nothing overflows.\n" +
        "- **Time to fill or drain** \\(=\\) volume \\(\\div\\) rate. Half the tank means half the volume.\n" +
        "- **Units:** \\(1\\ \\text{m}^3 = 1000\\) litres and \\(1\\) litre \\(= 1000\\ \\text{cm}^3\\).\n" +
        "- **Speed move:** with a round pipe into a round tank, the \\(\\pi\\) cancels and the rise is \\(v \\times t \\times \\left(\\frac{r}{R}\\right)^2\\).",
      formula: {
        label: "Flow and level",
        latex:
          "V = \\pi r^2 v t \\qquad \\text{Rise} = \\frac{V}{A_{\\text{base}}} = v t\\left(\\frac{r}{R}\\right)^2 \\qquad 1\\ \\text{m}^3 = 1000\\ \\text{L}",
      },
      authoredExample: {
        prompt:
          "Water flows through a pipe of inner radius 2 cm at 3 m per second into a cylindrical tank of base radius 60 cm. By how much does the water level rise in 10 minutes?",
        steps: [
          "Speed \\(= 300\\) cm per second; time \\(= 600\\) seconds; so the water travels \\(180000\\) cm along the pipe.",
          "Rise \\(= 180000 \\times \\left(\\frac{2}{60}\\right)^2 = \\frac{180000}{900} = 200\\) cm.",
          "Check: volume \\(\\pi \\times 4 \\times 180000 = 720000\\pi\\), and \\(\\frac{720000\\pi}{3600\\pi} = 200\\).",
        ],
        answer: "200 cm, that is 2 m",
      },
      selfCheckExample: {
        prompt: "A tank of 54 cubic metres is filled at 300 litres per minute. How many hours does it take to fill?",
        steps: ["\\(54\\ \\text{m}^3 = 54000\\) litres.", "\\(\\frac{54000}{300} = 180\\) minutes \\(= 3\\) hours."],
        answer: "3 hours",
      },
      practiceSet: [
        {
          prompt:
            "A solid cube of edge 6 cm is dropped into a rectangular container with a base 12 cm by 9 cm, partly filled with water. By how much does the level rise?",
          answer: "\\(\\frac{216}{108} = 2\\) cm",
        },
        { prompt: "How many litres are there in 2.5 cubic metres?", answer: "2500 litres" },
        {
          prompt:
            "A cylindrical tank of radius 70 cm holds water 1 m deep. It is emptied at 7 litres per second. How many seconds does it take? (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(\\frac{22}{7} \\times 4900 \\times 100 = 1540000\\) cubic cm \\(= 1540\\) litres, so 220 seconds",
        },
        {
          prompt:
            "Water flows at 2 m per second through a pipe whose opening has an area of 5 square cm. How many litres flow out in one minute?",
          answer: "\\(5 \\times 200 \\times 60 = 60000\\) cubic cm \\(= 60\\) litres",
        },
      ],
      pyqExampleId: "82e5a020-70f2-488b-bf36-d02432455dcf",
      traps: [
        {
          title: "Speed in metres, sizes in centimetres",
          body:
            "A flow of 6 m per second through a pipe measured in cm is 600 cm per second. Leaving it as 6 makes the answer 100 times too small.",
        },
        {
          title: "Dividing by the pipe's area",
          body:
            "The rise in level is the volume over the TANK's floor area. The pipe's opening only decides how much water arrives.",
        },
        {
          title: "Taking a cubic metre as 100 litres",
          body:
            "\\(1\\ \\text{m}^3 = 100 \\times 100 \\times 100\\ \\text{cm}^3 = 1000000\\ \\text{cm}^3\\), which is 1000 litres.",
        },
        {
          title: "Halving the radius for half the water",
          body:
            "Draining half a tank means half its volume. Halving the radius of a hemisphere leaves only one eighth of the water.",
        },
      ],
    },
  ],
};
