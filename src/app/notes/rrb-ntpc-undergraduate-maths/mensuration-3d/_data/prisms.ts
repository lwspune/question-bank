import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_M3_PRISMS_NOTE: SubtopicNote = {
  subtopicName: "Cubes, Cuboids and Cylinders",
  title: "Cubes, Cuboids and Cylinders",
  oneLineDefinition:
    "A box and a cylinder both hold base area times height, and their side walls are the base's rim times the height.",
  whyItMatters:
    "Seventeen questions in the bank, eleven EASY and six MODERATE. Five are about a cube or a cuboid and twelve about a cylinder: nine solid ones and three pipes. Eight of them tell you to take π as 22/7, so the speed comes from cancelling the 7 against the radius before you multiply anything else.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrum3pr-box",
      name: "Cubes and cuboids: volume, surface and stacking",
      intuition:
        "A cuboid has three pairs of equal faces: top and bottom, front and back, left and right. Add one face from each pair and double it, and you have the whole outside. A cube is the special box where all three lengths are the same, so all six faces are the same square.",
      definition:
        "- Cuboid of length \\(l\\), breadth \\(b\\), height \\(h\\): volume \\(lbh\\), total surface \\(2(lb + bh + hl)\\), the four walls alone \\(2h(l + b)\\).\n" +
        "- Cube of edge \\(a\\): volume \\(a^3\\), total surface \\(6a^2\\).\n" +
        "- The longest rod that fits inside is the diagonal \\(\\sqrt{l^2 + b^2 + h^2}\\) (for a cube, \\(a\\sqrt{3}\\)).\n" +
        "- **Stacking or joining** solids adds their volumes. It does not add their surfaces: the faces pressed together are hidden.\n" +
        "- **Fast check for 6a²:** the answer must divide by 6, so it is even and its digit sum is a multiple of 3. Strike out the options that fail before you square anything.\n" +
        "- **Fast square of a two-digit side:** \\((a + b)^2 = a^2 + 2ab + b^2\\), for example \\(73^2 = 4900 + 420 + 9 = 5329\\).",
      formula: {
        label: "Cuboid and cube",
        latex:
          "V = lbh, \\quad S = 2(lb + bh + hl), \\quad V_{\\text{cube}} = a^3, \\quad S_{\\text{cube}} = 6a^2, \\quad d = \\sqrt{l^2 + b^2 + h^2}",
      },
      authoredExample: {
        prompt: "A closed box is 12 cm long, 8 cm broad and 5 cm high. Find its volume and its total surface area.",
        steps: [
          "Volume \\(= 12 \\times 8 \\times 5 = 480\\ \\text{cm}^3\\).",
          "One face from each pair: \\(lb = 96\\), \\(bh = 40\\), \\(hl = 60\\), which add to 196.",
          "Total surface \\(= 2 \\times 196 = 392\\ \\text{cm}^2\\).",
        ],
        answer: "\\(480\\ \\text{cm}^3\\) and \\(392\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "Find the total surface area of a cube of edge 45 cm.",
        steps: [
          "\\(45^2 = 2025\\) (a number ending in 5 squares to the tens digit times the next digit, then 25: \\(4 \\times 5 = 20\\), so 2025).",
          "\\(6 \\times 2025 = 12150\\ \\text{cm}^2\\).",
        ],
        answer: "\\(12150\\ \\text{cm}^2\\)",
      },
      practiceSet: [
        { prompt: "Find the volume of a cube of edge 15 cm.", answer: "\\(15^3 = 3375\\ \\text{cm}^3\\)" },
        {
          prompt: "Five identical cubes are placed in a row to make a cuboid 60 cm long. Find the volume of one cube.",
          answer: "Edge \\(= 12\\) cm, volume \\(= 1728\\ \\text{cm}^3\\)",
        },
        {
          prompt: "Find the total surface area of a cuboid 10 cm by 6 cm by 4 cm.",
          answer: "\\(2(60 + 24 + 40) = 248\\ \\text{cm}^2\\)",
        },
        {
          prompt:
            "Two cuboids, each 9 cm by 5 cm by 3 cm, are stacked with their 9 cm by 5 cm faces together. Find the volume of the new cuboid.",
          answer: "\\(9 \\times 5 \\times 6 = 270\\ \\text{cm}^3\\)",
        },
      ],
      pyqExampleId: "51a3742d-efa8-40da-b010-fcbb807921a8",
      traps: [
        {
          title: "Adding the surfaces of joined cubes",
          body:
            "Two cubes of edge 6 cm joined face to face make a 12 by 6 by 6 cuboid with surface \\(2(72 + 36 + 72) = 360\\ \\text{cm}^2\\), not \\(2 \\times 216 = 432\\). The two faces pressed together (72 square cm) are no longer outside.",
        },
        {
          title: "Trusting the divisibility check alone",
          body:
            "Divisibility by 6 only removes options. When two options both divide by 6, square the side and multiply: the check narrows the field, it does not pick the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3pr-cylinder",
      name: "Cylinder: volume, curved surface and total surface",
      intuition:
        "Roll a sheet of paper into a tube: the sheet's width is the circle's rim \\(2\\pi r\\) and its height is \\(h\\), so the curved surface is \\(2\\pi r h\\). Pile up circles of area \\(\\pi r^2\\) to a height \\(h\\) and you get the volume. Closing the ends adds two circles.",
      definition:
        "- Volume \\(\\pi r^2 h\\). Curved surface \\(2\\pi r h\\). Closed cylinder: total surface \\(2\\pi r h + 2\\pi r^2 = 2\\pi r(r + h)\\).\n" +
        "- Open at the top (a tank or a glass): curved surface plus ONE circle, \\(2\\pi r h + \\pi r^2\\).\n" +
        "- A diameter is given more often than you expect: halve it before you square it.\n" +
        "- **Units:** \\(1\\ \\text{m}^3 = 1000\\) litres and \\(1\\) litre \\(= 1000\\ \\text{cm}^3\\).\n" +
        "- **Fast route with 22/7:** when \\(r\\) is a multiple of 7, cancel first. For \\(r = 7\\), \\(\\pi r^2 = 154\\) and \\(2\\pi r = 44\\); learn these two.\n" +
        "- **Volume from the curved surface:** \\(V = \\frac{\\text{CSA} \\times r}{2}\\), because \\(\\pi r^2 h = 2\\pi r h \\times \\frac{r}{2}\\). It skips finding \\(h\\).",
      formula: {
        label: "Solid cylinder",
        latex:
          "V = \\pi r^2 h, \\quad \\text{CSA} = 2\\pi r h, \\quad \\text{TSA} = 2\\pi r(r + h), \\quad V = \\frac{\\text{CSA} \\times r}{2}",
      },
      authoredExample: {
        prompt:
          "A closed cylinder has radius 7 cm and height 15 cm. Find its volume, curved surface area and total surface area. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(\\pi r^2 = \\frac{22}{7} \\times 49 = 154\\), so the volume is \\(154 \\times 15 = 2310\\ \\text{cm}^3\\).",
          "\\(2\\pi r = 44\\), so the curved surface is \\(44 \\times 15 = 660\\ \\text{cm}^2\\).",
          "Total surface \\(= 44 \\times (7 + 15) = 968\\ \\text{cm}^2\\). Check: \\(660 + 2 \\times 154 = 968\\).",
          "Check the volume too: \\(\\frac{660 \\times 7}{2} = 2310\\).",
        ],
        answer: "\\(2310\\ \\text{cm}^3\\), \\(660\\ \\text{cm}^2\\), \\(968\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt:
          "A cylindrical drum has radius 0.7 m and height 2 m. How many litres does it hold? (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(\\pi r^2 = \\frac{22}{7} \\times 0.49 = 1.54\\ \\text{m}^2\\).",
          "Volume \\(= 1.54 \\times 2 = 3.08\\ \\text{m}^3\\), which is \\(3.08 \\times 1000 = 3080\\) litres.",
        ],
        answer: "3080 litres",
      },
      practiceSet: [
        {
          prompt: "Find the volume of a cylinder of radius 14 cm and height 10 cm. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "\\(616 \\times 10 = 6160\\ \\text{cm}^3\\)",
        },
        {
          prompt:
            "Find the total surface area of a closed cylinder of radius 7 cm and height 3 cm. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "\\(44 \\times 10 = 440\\ \\text{cm}^2\\)",
        },
        {
          prompt:
            "A cylinder has radius 7 cm and curved surface area 880 \\(\\text{cm}^2\\). Find its height. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "\\(44h = 880\\), so \\(h = 20\\) cm",
        },
        { prompt: "How many litres does a tank of volume 2.5 \\(\\text{m}^3\\) hold?", answer: "2500 litres" },
      ],
      pyqExampleId: "8c9c4e52-fe94-47ad-9e76-513b326de7bf",
      traps: [
        {
          title: "Closing an open tank",
          body:
            "A tank or glass open at the top has one circular end, not two. Its outside is \\(2\\pi r h + \\pi r^2\\); the formula \\(2\\pi r(r + h)\\) is for a cylinder closed at both ends.",
        },
        {
          title: "Squaring the diameter",
          body:
            "A tank 16 m across has radius 8 m. Putting 16 into \\(\\pi r^2\\) makes the area four times too big.",
        },
        {
          title: "100 litres to a cubic metre",
          body:
            "A cubic metre is \\(100 \\times 100 \\times 100\\) cubic cm, which is 1000 litres. Using 100 gives an answer ten times too small, and an option often carries it.",
        },
        {
          title: "Taking a share of the wrong surface",
          body:
            "When part of a closed tank is painted, the share is of the TOTAL surface, ends included. Taking 80% of the curved surface alone leaves out the two circles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3pr-compare",
      name: "Ratios inside one cylinder and between two",
      intuition:
        "A ratio question never needs π: it cancels. Inside one cylinder, the curved surface and the total surface share the factor \\(2\\pi r\\), so their ratio is just \\(h\\) to \\(h + r\\). Between two cylinders, write each measure in terms of \\(r\\) and \\(h\\) and divide.",
      definition:
        "- Volumes of two cylinders: \\(r_1^2 h_1 : r_2^2 h_2\\). The radius is SQUARED, the height is not.\n" +
        "- Curved surfaces of two cylinders: \\(r_1 h_1 : r_2 h_2\\).\n" +
        "- Inside one closed cylinder: \\(\\text{CSA} : \\text{TSA} = 2\\pi r h : 2\\pi r(r + h) = h : (h + r)\\).\n" +
        "- Volume and curved surface of one cylinder: \\(V = \\text{CSA} \\times \\frac{r}{2}\\), so \\(\\text{CSA} = \\frac{2V}{r}\\).\n" +
        "- When one cylinder's radius is a fraction of another's, scale: radius \\(\\times k\\) multiplies the volume by \\(k^2\\) for the same height.",
      formula: {
        label: "Comparing cylinders",
        latex:
          "\\frac{V_1}{V_2} = \\frac{r_1^2 h_1}{r_2^2 h_2}, \\quad \\frac{\\text{CSA}_1}{\\text{CSA}_2} = \\frac{r_1 h_1}{r_2 h_2}, \\quad \\text{CSA} : \\text{TSA} = h : (h + r)",
      },
      authoredExample: {
        prompt:
          "Two cylinders have radii in the ratio 2 : 3 and heights in the ratio 5 : 4. Find the ratio of their volumes and the ratio of their curved surface areas.",
        steps: [
          "Volumes: \\(2^2 \\times 5 : 3^2 \\times 4 = 20 : 36 = 5 : 9\\).",
          "Curved surfaces: \\(2 \\times 5 : 3 \\times 4 = 10 : 12 = 5 : 6\\).",
        ],
        answer: "Volumes 5 : 9, curved surfaces 5 : 6",
      },
      selfCheckExample: {
        prompt:
          "A closed cylinder has radius 5 cm and height 20 cm. Find the ratio of its curved surface area to its total surface area.",
        steps: ["\\(\\text{CSA} : \\text{TSA} = h : (h + r) = 20 : 25 = 4 : 5\\)."],
        answer: "4 : 5",
      },
      practiceSet: [
        {
          prompt: "Two cylinders have the same height and radii 3 cm and 6 cm. What is the ratio of their volumes?",
          answer: "\\(9 : 36 = 1 : 4\\)",
        },
        {
          prompt:
            "Two cylinders have the same radius and heights 8 cm and 12 cm. What is the ratio of their curved surface areas?",
          answer: "2 : 3",
        },
        {
          prompt:
            "A closed cylinder has radius 3 cm and height 9 cm. What is the ratio of its curved surface area to its total surface area?",
          answer: "\\(9 : 12 = 3 : 4\\)",
        },
        {
          prompt:
            "A cylinder has volume 924 \\(\\text{cm}^3\\) and radius 7 cm. Find its curved surface area. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "\\(\\frac{2 \\times 924}{7} = 264\\ \\text{cm}^2\\)",
        },
      ],
      pyqExampleId: "00806e66-7dc6-4880-ac06-1c25ee09a075",
      traps: [
        {
          title: "Not squaring the radius in a volume ratio",
          body:
            "Radii 1 : 2 at the same height give volumes 1 : 4, not 1 : 2. Only the curved surface goes with the radius itself.",
        },
        {
          title: "Writing CSA : TSA as h : r",
          body:
            "The total surface is \\(2\\pi r(h + r)\\), so the ratio is \\(h : (h + r)\\). The ratio \\(h : r\\) compares the curved surface with the two ends alone.",
        },
        {
          title: "Equal curved surfaces do not mean equal volumes",
          body:
            "A cylinder of radius 2 and height 6 and one of radius 3 and height 4 both have curved surface \\(24\\pi\\), but their volumes are \\(24\\pi\\) and \\(36\\pi\\). The wider one holds more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3pr-hollow",
      name: "Hollow cylinders and pipes",
      intuition:
        "A pipe is a big cylinder with a smaller one taken out of its middle. The metal is the big volume minus the small one, and the outside of the metal has four parts: the outer wall, the inner wall and two flat rings at the ends.",
      definition:
        "- Outer radius \\(R\\), inner radius \\(r\\), length \\(h\\). Thickness \\(= R - r\\).\n" +
        "- Metal \\(= \\pi R^2 h - \\pi r^2 h = \\pi(R^2 - r^2)h\\).\n" +
        "- **Fast route:** \\(R^2 - r^2 = (R + r)(R - r)\\). For \\(R = 8\\), \\(r = 7\\) that is \\(15 \\times 1\\), with no squaring.\n" +
        "- Inner volume (what the pipe can hold) \\(= \\pi r^2 h\\).\n" +
        "- Whole surface of a pipe \\(= 2\\pi R h + 2\\pi r h + 2\\pi(R^2 - r^2)\\): outer wall, inner wall, two rings.\n" +
        "- Change every length to one unit first: a pipe 2 m long is 200 cm.",
      formula: {
        label: "Hollow cylinder",
        latex:
          "V_{\\text{metal}} = \\pi(R^2 - r^2)h = \\pi(R + r)(R - r)h, \\quad S = 2\\pi R h + 2\\pi r h + 2\\pi(R^2 - r^2)",
      },
      authoredExample: {
        prompt:
          "A pipe has outer radius 5 cm, inner radius 3 cm and length 21 cm. Find the volume of metal in it. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(R^2 - r^2 = (5 + 3)(5 - 3) = 16\\).",
          "Metal \\(= \\frac{22}{7} \\times 16 \\times 21 = 22 \\times 16 \\times 3 = 1056\\ \\text{cm}^3\\).",
        ],
        answer: "\\(1056\\ \\text{cm}^3\\)",
      },
      selfCheckExample: {
        prompt:
          "A pipe has outer radius 9 cm, inner radius 5 cm and length 7 cm. Find the volume of metal. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(R^2 - r^2 = 14 \\times 4 = 56\\).",
          "Metal \\(= \\frac{22}{7} \\times 56 \\times 7 = 22 \\times 56 = 1232\\ \\text{cm}^3\\).",
        ],
        answer: "\\(1232\\ \\text{cm}^3\\)",
      },
      practiceSet: [
        {
          prompt:
            "A pipe has outer radius 6 cm, inner radius 4 cm and length 10 cm. Find the volume of metal, in terms of \\(\\pi\\).",
          answer: "\\(\\pi \\times 20 \\times 10 = 200\\pi\\ \\text{cm}^3\\)",
        },
        {
          prompt:
            "A hollow cylinder has outer radius 3 cm and inner radius 2 cm. Find the total area of its two ring-shaped ends, in terms of \\(\\pi\\).",
          answer: "\\(2\\pi(9 - 4) = 10\\pi\\ \\text{cm}^2\\)",
        },
        {
          prompt:
            "Find the inner curved surface area of a pipe of inner radius 5 cm and length 30 cm, in terms of \\(\\pi\\).",
          answer: "\\(2\\pi \\times 5 \\times 30 = 300\\pi\\ \\text{cm}^2\\)",
        },
        { prompt: "A pipe has inner radius 9 cm and walls 2 cm thick. What is its outer radius?", answer: "11 cm" },
      ],
      pyqExampleId: "d67c64d4-958b-4558-8604-952929f08391",
      traps: [
        {
          title: "Squaring the thickness",
          body:
            "The metal uses \\(R^2 - r^2\\), not \\((R - r)^2\\). For radii 8 and 7, \\(R^2 - r^2 = 15\\) while \\((R - r)^2 = 1\\), fifteen times too small.",
        },
        {
          title: "Leaving out the rings or the inner wall",
          body:
            "The whole surface of a pipe is outer wall plus inner wall plus two rings. Each part left out gives one of the printed wrong options.",
        },
        {
          title: "Mixing metres and centimetres",
          body:
            "When the radii are in cm and the length in m, change the length to cm before multiplying. A 2 m pipe is 200 cm long, not 2.",
        },
      ],
    },
  ],
};
