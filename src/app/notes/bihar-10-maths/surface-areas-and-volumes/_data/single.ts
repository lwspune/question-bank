import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_SV_SINGLE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area and Volume of a Single Solid",
  title: "One Solid at a Time: Boxes, Cylinders, Cones and Spheres",
  oneLineDefinition:
    "The area and volume formulas of the cuboid, cube, cylinder, cone, sphere and hemisphere, used forwards and backwards, and the ratios they give when two solids are compared.",
  whyItMatters:
    "26 questions: 21 one-mark MCQs and five 2-mark short answers. The short answers were a cuboid's lateral surface, a cylinder found from its curved surface and volume, and a cone's volume (all 2024), then a cube's total surface from its diagonal and a cone's curved surface (2025). The MCQs ask one formula at a time, often worked backwards from an area or a volume, or as a ratio of two solids.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmsv-boxes",
      name: "Cuboid and cube: four walls, whole surface, diagonal and volume",
      intuition:
        "A cuboid is a box with six rectangular faces in three matching pairs. The four side faces are the walls of a room; adding the top and the bottom gives the whole surface. The longest straight line inside the box runs from one corner to the opposite corner.",
      definition:
        "- **Lateral surface (four walls) of a cuboid:** \\(2(l + b)h\\). **Total surface:** \\(2(lb + bh + hl)\\). **Volume:** \\(lbh\\).\n" +
        "- **Cube of edge \\(a\\):** lateral surface \\(4a^2\\), total surface \\(6a^2\\), volume \\(a^3\\).\n" +
        "- **Diagonal:** cuboid \\(\\sqrt{l^2 + b^2 + h^2}\\); cube \\(a\\sqrt{3}\\).\n" +
        "- **Working back:** from \\(6a^2\\) take a square root to get \\(a\\); from \\(a^3\\) take a cube root.\n" +
        "- If three faces that meet at a corner have areas \\(x\\), \\(y\\), \\(z\\), then \\(xyz = (lbh)^2\\), so the volume is \\(\\sqrt{xyz}\\).",
      formula: {
        label: "Four walls of a cuboid",
        latex: "S_{\\text{lateral}} = 2(l + b)h",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length" },
          { symbol: "\\(b\\)", meaning: "breadth" },
          { symbol: "\\(h\\)", meaning: "height" },
        ],
      },
      authoredExample: {
        prompt: "A box is 12 cm long, 4 cm wide and 6 cm high. Find the area of its four side faces, its volume and the length of its longest diagonal.",
        steps: [
          "Four side faces \\(= 2(l + b)h = 2(12 + 4) \\times 6 = 192\\) cm².",
          "Volume \\(= lbh = 12 \\times 4 \\times 6 = 288\\) cm³.",
          "Diagonal \\(= \\sqrt{12^2 + 4^2 + 6^2} = \\sqrt{144 + 16 + 36} = \\sqrt{196} = 14\\) cm.",
        ],
        answer: "192 cm², 288 cm³ and 14 cm",
      },
      selfCheckExample: {
        prompt: "A cube needs 384 cm² of paper to cover all six faces. How long is each edge, and how much space does the cube take up?",
        steps: [
          "\\(6a^2 = 384\\), so \\(a^2 = 64\\) and \\(a = 8\\) cm.",
          "Volume \\(= 8^3\\).",
        ],
        answer: "Edge 8 cm, volume 512 cm³",
      },
      practiceSet: [
        { prompt: "Three faces of a cuboid that meet at one corner have areas 6 cm², 10 cm² and 15 cm². Find the volume of the cuboid.", answer: "\\(\\sqrt{6 \\times 10 \\times 15} = \\sqrt{900} = 30\\) cm³" },
        { prompt: "Find the area of the four walls of a room 8 m long, 6 m wide and 4 m high.", answer: "\\(2(8 + 6) \\times 4 = 112\\) m²" },
        { prompt: "Find the length of the longest rod that fits inside a box 2 cm by 10 cm by 11 cm.", answer: "\\(\\sqrt{4 + 100 + 121} = \\sqrt{225} = 15\\) cm" },
      ],
      pyqExampleId: "8f7d8e9a-0594-49c6-9832-bdf3d17fbedd",
      traps: [
        {
          title: "Lateral is not total",
          body: "The lateral surface \\(2(l + b)h\\) leaves out the top and the bottom, like the walls of a room without its floor and ceiling. The MCQ options put the total surface beside it, so read which one is asked.",
        },
        {
          title: "Face diagonal for the cube diagonal",
          body: "\\(a\\sqrt{2}\\) runs across one square face. The diagonal through the inside of the cube is \\(a\\sqrt{3}\\).",
        },
        {
          title: "Square root or cube root",
          body: "An area \\(6a^2\\) gives the edge by a square root; a volume \\(a^3\\) gives it by a cube root. Mixing them gives a wrong edge and every later step is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmsv-round-surfaces",
      name: "Curved and total surfaces of cylinder, cone, sphere and hemisphere",
      intuition:
        "Peel the label off a tin and lay it flat: it is a rectangle as wide as the tin is tall and as long as the rim, \\(2\\pi r\\). For a cone, what matters is the slant height, the sloping line from its tip down to the rim.",
      definition:
        "- **Cylinder:** curved surface \\(2\\pi rh\\), total surface \\(2\\pi r(r + h)\\).\n" +
        "- **Cone:** slant height \\(l = \\sqrt{r^2 + h^2}\\); curved surface \\(\\pi rl\\), total surface \\(\\pi r(l + r)\\).\n" +
        "- **Sphere:** \\(4\\pi r^2\\).\n" +
        "- **Hemisphere:** curved surface \\(2\\pi r^2\\); a solid hemisphere adds its flat round face, giving \\(3\\pi r^2\\) in all.\n" +
        "- **Working back:** put the given area equal to the formula and solve for the one length you do not know.",
      formula: {
        label: "Curved surface of a cone",
        latex: "S = \\pi r l, \\quad l = \\sqrt{r^2 + h^2}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the base" },
          { symbol: "\\(h\\)", meaning: "vertical height" },
          { symbol: "\\(l\\)", meaning: "slant height" },
        ],
      },
      authoredExample: {
        prompt: "A solid cone stands 8 cm tall on a base of radius 15 cm. Work out the area of its sloping side and of its whole outside, leaving \\(\\pi\\) in the answer.",
        steps: [
          "\\(l = \\sqrt{15^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289} = 17\\) cm.",
          "Curved surface \\(= \\pi rl = \\pi \\times 15 \\times 17 = 255\\pi\\) cm².",
          "Total surface \\(= \\pi rl + \\pi r^2 = 255\\pi + 225\\pi = 480\\pi\\) cm².",
        ],
        answer: "\\(255\\pi\\) cm² and \\(480\\pi\\) cm²",
      },
      selfCheckExample: {
        prompt: "The curved surface area of a hemisphere is 77 cm². Find its radius and its total surface area. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "\\(2 \\times \\tfrac{22}{7} \\times r^2 = 77\\), so \\(r^2 = 12.25\\) and \\(r = 3.5\\) cm.",
          "Total surface \\(= 3\\pi r^2 = 3 \\times \\tfrac{22}{7} \\times 12.25\\).",
        ],
        answer: "\\(r = 3.5\\) cm, total surface 115.5 cm²",
      },
      practiceSet: [
        { prompt: "A closed tin is 9.5 cm tall and its base has radius 10.5 cm. How much sheet covers the whole tin, lid and bottom included? (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(2 \\times \\tfrac{22}{7} \\times 10.5 \\times (10.5 + 9.5) = 66 \\times 20 = 1320\\) cm²" },
        { prompt: "The curved surface area of a cone is 132 cm² and its radius is 3 cm. Find its slant height. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(\\tfrac{22}{7} \\times 3 \\times l = 132\\), so \\(l = 14\\) cm" },
        { prompt: "Find the surface area of a sphere of diameter 21 cm. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(r = 10.5\\) cm: \\(4 \\times \\tfrac{22}{7} \\times 110.25 = 1386\\) cm²" },
      ],
      pyqExampleId: "99b060fd-5f0d-4057-beb0-fc213dca474f",
      traps: [
        {
          title: "Curved surface for a solid hemisphere",
          body: "\\(2\\pi r^2\\) is only the dome. A solid hemisphere's total surface adds the flat circle: \\(3\\pi r^2\\). The 2025 MCQ put both among its options.",
        },
        {
          title: "Diameter used as the radius",
          body: "When a paper gives the diameter, halve it on your first line. A radius twice too big makes \\(r^2\\) four times too big.",
        },
        {
          title: "Height in place of slant height",
          body: "The curved surface of a cone uses the slant height \\(l\\), not the vertical height \\(h\\). If only \\(h\\) is given, find \\(l = \\sqrt{r^2 + h^2}\\) first.",
        },
        {
          title: "Sphere against hemisphere",
          body: "Comparing a sphere with a hemisphere of the same radius, use the hemisphere's total \\(3\\pi r^2\\), not \\(2\\pi r^2\\). The ratio is then 4 to 3, not 2 to 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmsv-round-volumes",
      name: "Volumes of cylinder, cone, sphere and a hollow pipe",
      intuition:
        "Pile up equal round coins and you get a cylinder: its space is the area of one coin times how high the pile is. A cone with that base and that height fills only a third of it. A pipe is a wide cylinder with a narrower one removed from its centre.",
      definition:
        "- **Cylinder:** \\(\\pi r^2 h\\). **Cone:** \\(\\tfrac{1}{3}\\pi r^2 h\\), that is one third of base area times height.\n" +
        "- **Sphere:** \\(\\tfrac{4}{3}\\pi r^3\\). **Hemisphere:** \\(\\tfrac{2}{3}\\pi r^3\\).\n" +
        "- **Hollow pipe** of outer radius \\(R\\), inner radius \\(r\\) and length \\(h\\): metal \\(= \\pi(R^2 - r^2)h\\).\n" +
        "- **Cylinder from its curved surface and volume:** \\(\\dfrac{\\pi r^2 h}{2\\pi rh} = \\dfrac{r}{2}\\), so divide the volume by the curved surface and double it to get \\(r\\).",
      formula: {
        label: "Volume of a cylinder and of a cone",
        latex: "V_{\\text{cylinder}} = \\pi r^2 h, \\quad V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h",
      },
      authoredExample: {
        prompt: "The curved surface area of a cylinder is 440 cm² and its volume is 1540 cm³. Find its radius and height. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "\\(\\dfrac{\\text{Volume}}{\\text{Curved surface}} = \\dfrac{r}{2} = \\dfrac{1540}{440} = 3.5\\), so \\(r = 7\\) cm.",
          "\\(2\\pi rh = 440\\): \\(2 \\times \\tfrac{22}{7} \\times 7 \\times h = 44h = 440\\).",
          "So \\(h = 10\\) cm.",
        ],
        answer: "Radius 7 cm, height 10 cm",
      },
      selfCheckExample: {
        prompt: "A metal pipe is 21 cm long. Its outer radius is 5 cm and its inner radius is 4 cm. Find the volume of metal in it. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "\\(\\pi(R^2 - r^2)h = \\tfrac{22}{7} \\times (25 - 16) \\times 21\\).",
          "\\(= 22 \\times 9 \\times 3\\).",
        ],
        answer: "594 cm³",
      },
      practiceSet: [
        { prompt: "A cone has base area 154 cm² and height 12 cm. Find its volume.", answer: "\\(\\tfrac{1}{3} \\times 154 \\times 12 = 616\\) cm³" },
        { prompt: "Find the volume of a sphere of radius 2.1 cm. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(\\tfrac{4}{3} \\times \\tfrac{22}{7} \\times 9.261 = 38.808\\) cm³" },
        { prompt: "Find the volume of a solid hemisphere of radius 21 cm. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(\\tfrac{2}{3} \\times \\tfrac{22}{7} \\times 9261 = 19404\\) cm³" },
      ],
      pyqExampleId: "ba9a5d5c-45d9-444e-a3e9-4f94d6d5e4c5",
      traps: [
        {
          title: "Putting \\(\\pi\\) in twice",
          body: "When the base area of a cone is given, it already holds \\(\\pi\\). Use \\(V = \\tfrac{1}{3} \\times \\text{base area} \\times h\\) and do not multiply by \\(\\pi\\) again.",
        },
        {
          title: "Squaring only part of the radius",
          body: "For a radius like \\(7\\sqrt{7}\\) cm, square both parts: \\(r^2 = 49 \\times 7 = 343\\). Squaring the 7 and leaving the root gives a wrong volume.",
        },
        {
          title: "Subtracting radii in a pipe",
          body: "The metal in a pipe is \\(\\pi(R^2 - r^2)h\\). Writing \\(\\pi(R - r)^2 h\\) is a different and much smaller number.",
        },
        {
          title: "Doubling the radius of a sphere",
          body: "A sphere of radius \\(2r\\) has volume \\(\\tfrac{4}{3}\\pi(2r)^3\\). Cube the 2 as well: it gives \\(8r^3\\), not \\(2r^3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmsv-ratios",
      name: "Ratios and scaling: radius, area and volume",
      intuition:
        "Areas grow with the square of a length and volumes with its cube. Make every length twice as long and the area becomes four times, the volume eight times. Comparing two solids is the same idea in a ratio.",
      definition:
        "- **Two cylinders:** \\(\\dfrac{V_1}{V_2} = \\dfrac{r_1^2 h_1}{r_2^2 h_2}\\). Square the radius ratio, keep the height ratio as it is, then multiply.\n" +
        "- **Two spheres:** surfaces are in the ratio \\(r_1^2 : r_2^2\\), volumes in the ratio \\(r_1^3 : r_2^3\\).\n" +
        "- **From areas to volumes:** take the square root to get the radius ratio, then cube it. **From volumes to areas:** take the cube root, then square it.\n" +
        "- **Scaling:** if every length is multiplied by \\(k\\), each area is multiplied by \\(k^2\\) and each volume by \\(k^3\\).\n" +
        "- Keep the first solid first in every ratio.",
      formula: {
        label: "Ratio of the volumes of two cylinders",
        latex: "\\dfrac{V_1}{V_2} = \\dfrac{r_1^2 h_1}{r_2^2 h_2}",
      },
      authoredExample: {
        prompt: "The radii of two cylinders are in the ratio 5 : 2 and their heights are in the ratio 6 : 5. Find the ratio of their volumes.",
        steps: [
          "\\(\\dfrac{V_1}{V_2} = \\dfrac{r_1^2 h_1}{r_2^2 h_2} = \\dfrac{25}{4} \\times \\dfrac{6}{5}\\).",
          "\\(= \\dfrac{150}{20} = \\dfrac{15}{2}\\).",
        ],
        answer: "15 : 2",
      },
      selfCheckExample: {
        prompt: "The radius of a cone is halved and its height is doubled. What happens to its volume?",
        steps: [
          "New volume \\(= \\tfrac{1}{3}\\pi \\left(\\tfrac{r}{2}\\right)^2 (2h) = \\tfrac{1}{2} \\times \\tfrac{1}{3}\\pi r^2 h\\).",
        ],
        answer: "The volume becomes half of what it was.",
      },
      practiceSet: [
        { prompt: "The volumes of two spheres are in the ratio 1 : 125. Find the ratio of their radii and of their surface areas.", answer: "Radii 1 : 5; surface areas 1 : 25" },
        { prompt: "The edge of a cube is halved. What fraction of the old total surface area is the new total surface area?", answer: "One quarter, since \\(6\\left(\\tfrac{a}{2}\\right)^2 = \\tfrac{1}{4} \\times 6a^2\\)" },
        { prompt: "Two cylinders have equal volumes and their radii are in the ratio 5 : 1. Find the ratio of their heights.", answer: "\\(25h_1 = h_2\\), so \\(h_1 : h_2 = 1 : 25\\)" },
      ],
      pyqExampleId: "00d4fd0e-2339-4eeb-87c6-dc0288bd1cd9",
      traps: [
        {
          title: "Area ratio used as the volume ratio",
          body: "Two spheres with areas in one ratio do not have volumes in that same ratio. Go back to the radius ratio first (square root of the area ratio), then cube it.",
        },
        {
          title: "The ratio turned round",
          body: "MCQ options often give the right numbers the wrong way round. Keep the first solid first from your first line to your answer.",
        },
        {
          title: "Squaring the height too",
          body: "In \\(\\pi r^2 h\\) only the radius is squared. Square the radius ratio but use the height ratio as it is.",
        },
      ],
    },
  ],
};
