import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_ME_FRUSTUM_NOTE: SubtopicNote = {
  subtopicName: "Combination of Solids and Frustum",
  title: "Joined Solids and the Frustum of a Cone",
  oneLineDefinition:
    "A toy or a tent is simple solids joined together, so add their volumes and the surfaces that show; a frustum is the part of a cone left when it is cut parallel to its base.",
  whyItMatters:
    "18 questions, six of them from board papers. The board asked for the surface of a toy made of a cone, a cylinder and a hemisphere (2017), the curved surface area of a frustum (2023), a frustum's curved surface area, total surface area and volume in one question (2025), and the capacity of a frustum-shaped bucket in litres (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgme-joined-solids",
      name: "Solids joined together",
      intuition:
        "A toy or a tent is two or three simple solids stuck together. Add the volumes of all the parts. For the surface, add only the faces you can see: the flat faces that are glued together are hidden inside.",
      definition:
        "- **Volume** of a joined solid \\(=\\) the sum of the volumes of its parts.\n" +
        "- **Surface area** \\(=\\) the sum of the surfaces that show; the flat circles where two parts meet are not counted.\n" +
        "- The height of a **hemisphere** is its radius.\n" +
        "- Find each part's height from the total: cylinder height \\(=\\) total height \\(-\\) cone height \\(-\\) hemisphere radius.\n" +
        "- **Tent** (cylinder of height \\(H\\) with a cone of height \\(h\\) on top): canvas \\(= 2\\pi rH + \\pi rl = \\pi r(2H + l)\\); air inside \\(= \\pi r^2 H + \\dfrac{1}{3}\\pi r^2 h\\).",
      formula: {
        label: "Tent: cylinder with a cone on top",
        latex: "\\text{canvas} = \\pi r(2H + l), \\qquad V = \\pi r^2\\left(H + \\dfrac{h}{3}\\right)",
        symbols: [
          { symbol: "\\(H\\)", meaning: "height of the cylindrical part" },
          { symbol: "\\(h\\)", meaning: "height of the conical part" },
          { symbol: "\\(l\\)", meaning: "slant height of the cone" },
        ],
      },
      authoredExample: {
        prompt:
          "A toy is a cone of radius 9 cm and height 12 cm standing on a hemisphere of the same radius. Find the volume and the surface area of the toy. \\((\\pi = 3.14)\\)",
        steps: [
          "Volume of the cone \\(= \\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3} \\times 3.14 \\times 81 \\times 12 = 1017.36\\ \\text{cm}^3\\)",
          "Volume of the hemisphere \\(= \\dfrac{2}{3}\\pi r^3 = \\dfrac{2}{3} \\times 3.14 \\times 729 = 1526.04\\ \\text{cm}^3\\)",
          "Volume of the toy \\(= 1017.36 + 1526.04 = 2543.4\\ \\text{cm}^3\\)",
          "Slant height \\(l = \\sqrt{9^2 + 12^2} = \\sqrt{225} = 15\\) cm",
          "Curved surface of the cone \\(= \\pi rl = 3.14 \\times 9 \\times 15 = 423.9\\) sq.cm",
          "Curved surface of the hemisphere \\(= 2\\pi r^2 = 2 \\times 3.14 \\times 81 = 508.68\\) sq.cm",
          "Surface area of the toy \\(= 423.9 + 508.68 = 932.58\\) sq.cm",
        ],
        answer: "Volume 2543.4 cm³; surface area 932.58 sq.cm",
      },
      selfCheckExample: {
        prompt:
          "A tent is a cylinder of radius 12 m and height 4 m with a cone of height 5 m on top. Find the area of canvas needed. \\((\\pi = 3.14)\\)",
        steps: [
          "Slant height of the cone \\(l = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\) m",
          "Canvas \\(= \\pi r(2H + l) = 3.14 \\times 12 \\times (8 + 13)\\)",
          "\\(= 3.14 \\times 12 \\times 21 = 791.28\\ \\text{m}^2\\)",
        ],
        answer: "791.28 m²",
      },
      practiceSet: [
        { prompt: "A cylinder and a cone stand on equal bases of area 50 sq.cm. The cylinder is 4 cm high, the cone sits on top, and the whole solid has volume \\(300\\ \\text{cm}^3\\). Find the height of the cone.", answer: "Cylinder \\(200\\ \\text{cm}^3\\), cone \\(100 = \\dfrac{1}{3} \\times 50 \\times h\\), so \\(h = 6\\) cm" },
        { prompt: "Find the volume of a solid made of a cylinder of radius 3 cm and height 5 cm with a hemisphere of radius 3 cm on top. \\((\\pi = 3.14)\\)", answer: "\\(141.3 + 56.52 = 197.82\\ \\text{cm}^3\\)" },
        { prompt: "A capsule is a cylinder 8 cm long with a hemisphere of radius 1.5 cm on each end. Find its total length.", answer: "\\(8 + 1.5 + 1.5 = 11\\) cm" },
      ],
      pyqExampleId: "a4311988-97d9-4f43-8ff8-58a4cc1600f2",
      traps: [
        {
          title: "Counting the hidden circles",
          body: "Where a cone sits on a cylinder, the circle between them is inside the toy. The toy's surface area adds the curved surfaces only, not \\(\\pi r^2\\) for each joint (board 2017 toy).",
        },
        {
          title: "Total height is not the cylinder's height",
          body: "Take away the cone's height and the hemisphere's radius from the total height before using \\(2\\pi rh\\) for the cylinder.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-frustum-surface",
      name: "Frustum: slant height and surface area",
      intuition:
        "Cut a cone parallel to its base and the bottom piece is a frustum, like a bucket or a drinking glass. It has two circular faces of different radii, a height and a slant height.",
      definition:
        "- When a cone is cut **parallel to its base**, we get two figures: a smaller cone and a **frustum**.\n" +
        "- \\(r_1\\) and \\(r_2\\) are the radii of the circular faces \\((r_1 > r_2)\\), \\(h\\) is the height and \\(l\\) the slant height.\n" +
        "- Slant height \\(l = \\sqrt{h^2 + (r_1 - r_2)^2}\\).\n" +
        "- Curved surface area \\(= \\pi l(r_1 + r_2)\\).\n" +
        "- Total surface area \\(= \\pi l(r_1 + r_2) + \\pi r_1^2 + \\pi r_2^2\\).\n" +
        "- If the **circumferences** of the faces are given, find each radius from \\(2\\pi r = C\\) first.",
      formula: {
        label: "Frustum surfaces",
        latex: "l = \\sqrt{h^2 + (r_1 - r_2)^2}, \\qquad \\text{curved surface area} = \\pi l(r_1 + r_2)",
        symbols: [
          { symbol: "\\(r_1, r_2\\)", meaning: "radii of the two circular faces, the larger first" },
          { symbol: "\\(h\\)", meaning: "height of the frustum" },
          { symbol: "\\(l\\)", meaning: "slant height of the frustum" },
        ],
      },
      authoredExample: {
        prompt:
          "The radii of the ends of a frustum are 17 cm and 8 cm and its height is 12 cm. Find its curved surface area and total surface area. \\((\\pi = 3.14)\\)",
        steps: [
          "\\(l = \\sqrt{h^2 + (r_1 - r_2)^2} = \\sqrt{12^2 + 9^2} = \\sqrt{144 + 81} = \\sqrt{225} = 15\\) cm",
          "Curved surface area \\(= \\pi l(r_1 + r_2) = 3.14 \\times 15 \\times 25 = 1177.5\\) sq.cm",
          "Areas of the two faces: \\(3.14 \\times 17^2 = 907.46\\) and \\(3.14 \\times 8^2 = 200.96\\)",
          "Total surface area \\(= 1177.5 + 907.46 + 200.96 = 2285.92\\) sq.cm",
        ],
        answer: "1177.5 sq.cm and 2285.92 sq.cm",
      },
      selfCheckExample: {
        prompt:
          "The circumferences of the circular faces of a frustum are 132 cm and 44 cm and its height is 48 cm. Find its curved surface area. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "\\(r_1 = \\dfrac{132}{2\\pi} = \\dfrac{132 \\times 7}{44} = 21\\) cm and \\(r_2 = \\dfrac{44 \\times 7}{44} = 7\\) cm",
          "\\(l = \\sqrt{48^2 + 14^2} = \\sqrt{2304 + 196} = \\sqrt{2500} = 50\\) cm",
          "Curved surface area \\(= \\dfrac{22}{7} \\times (21 + 7) \\times 50 = 22 \\times 4 \\times 50 = 4400\\) sq.cm",
        ],
        answer: "4400 sq.cm",
      },
      practiceSet: [
        { prompt: "Find the slant height of a frustum whose radii are 9 cm and 4 cm and whose height is 12 cm.", answer: "\\(\\sqrt{144 + 25} = 13\\) cm" },
        { prompt: "A frustum has radii 11 cm and 5 cm and slant height 9 cm. Find its curved surface area. \\((\\pi = 3.14)\\)", answer: "\\(3.14 \\times 9 \\times 16 = 452.16\\) sq.cm" },
        { prompt: "A frustum has radii 5 cm and 2 cm and slant height 5 cm. Find its total surface area. \\((\\pi = 3.14)\\)", answer: "\\(109.9 + 78.5 + 12.56 = 200.96\\) sq.cm" },
      ],
      pyqExampleId: "c00d1a5a-7253-4f25-8210-9733345c20d9",
      traps: [
        {
          title: "Height in place of slant height",
          body: "The curved surface area uses the slant height \\(l\\), never the height \\(h\\). Find \\(l\\) from \\(h\\) and the difference of the radii first (board 2023 and 2025).",
        },
        {
          title: "Sum of radii inside the root",
          body: "The slant height uses the difference \\(r_1 - r_2\\) inside the square root; the curved surface area uses the sum \\(r_1 + r_2\\). Mixing the two is the commonest slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-frustum-volume",
      name: "Frustum: volume and capacity",
      intuition:
        "A bucket, a washing tub and a glass are frustums. How much they hold is the frustum's volume, and the question usually wants it in litres.",
      definition:
        "- Volume of a frustum \\(= \\dfrac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1 r_2)\\).\n" +
        "- The bracket is a **sum** of three terms: the two squares and the product of the radii.\n" +
        "- The **capacity** of a bucket or tub is its volume.\n" +
        "- \\(1000\\ \\text{cm}^3 = 1\\) litre, so divide by 1000 for litres.",
      formula: {
        label: "Volume of a frustum",
        latex: "V = \\dfrac{1}{3}\\pi h\\left(r_1^2 + r_2^2 + r_1 r_2\\right)",
      },
      authoredExample: {
        prompt:
          "A bucket has radii 20 cm and 10 cm at its ends and height 21 cm. Find its capacity in litres. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "\\(r_1^2 + r_2^2 + r_1 r_2 = 400 + 100 + 200 = 700\\)",
          "\\(V = \\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 21 \\times 700 = 22 \\times 700 = 15400\\ \\text{cm}^3\\)",
          "\\(= \\dfrac{15400}{1000} = 15.4\\) litre",
        ],
        answer: "15.4 litre",
      },
      selfCheckExample: {
        prompt:
          "Find the volume of a frustum whose radii are 6 cm and 3 cm and whose height is 7 cm. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "\\(r_1^2 + r_2^2 + r_1 r_2 = 36 + 9 + 18 = 63\\)",
          "\\(V = \\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 7 \\times 63 = 22 \\times 21 = 462\\ \\text{cm}^3\\)",
        ],
        answer: "462 cm³",
      },
      practiceSet: [
        { prompt: "Find the volume of a frustum with radii 4 cm and 2 cm and height 3 cm, in terms of \\(\\pi\\).", answer: "\\(\\dfrac{1}{3}\\pi \\times 3 \\times (16 + 4 + 8) = 28\\pi\\ \\text{cm}^3\\)" },
        { prompt: "How many litres is \\(24500\\ \\text{cm}^3\\)?", answer: "24.5 litre" },
        { prompt: "A tub has radii 10 cm and 5 cm and height 42 cm. Find its capacity in litres. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "\\(\\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 42 \\times 175 = 7700\\ \\text{cm}^3 = 7.7\\) litre" },
      ],
      pyqExampleId: "fe9c00e1-52df-4f3b-a7e3-893985fa6324",
      traps: [
        {
          title: "A product slipped into the bracket",
          body: "Write \\(r_1^2 + r_2^2 + r_1 r_2\\) with plus signs between all three terms. Multiplying the two squares together gives a huge, wrong volume.",
        },
        {
          title: "Capacity left in cubic centimetres",
          body: "When the question asks for litres, divide the volume in \\(\\text{cm}^3\\) by 1000 and write the unit litre (board 2026).",
        },
      ],
    },
  ],
};
