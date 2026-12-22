import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_M3_ROUND_NOTE: SubtopicNote = {
  subtopicName: "Cylinders, Cones and Spheres",
  title: "Cylinders, Cones and Spheres",
  oneLineDefinition:
    "Round solids need π and a radius: a tin uses the radius and its height, a cone adds its sloping side and keeps a third of the tin, and a ball needs the radius alone.",
  whyItMatters:
    "Twenty-two questions in the bank, the biggest page of the chapter: seventeen EASY and five MODERATE, fifteen of them from the 2025 shifts. Nearly all are one formula with π, so the time goes on arithmetic. With π as 22/7 and a radius that is a multiple of 7, cancel the 7 first and the numbers stay small.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslm3ro-cylinder",
      name: "Cylinders, solid and hollow",
      intuition:
        "Unroll the curved side of a tin and you get a rectangle: one side is the rim, \\(2\\pi r\\), the other is the height. The tin holds its circular floor carried up through the height, like any prism.",
      definition:
        "- **Volume** \\(= \\pi r^2 h\\).\n" +
        "- **Curved surface** \\(= 2\\pi r h\\). **Total surface** adds the two circular ends: \\(2\\pi r h + 2\\pi r^2 = 2\\pi r(r + h)\\).\n" +
        "- An open tank or a cup has one end; a pipe has none. Read which surface the question wants.\n" +
        "- A **hollow cylinder** (pipe, rod with a hole) with outer radius \\(R\\) and inner radius \\(r\\): metal \\(= \\pi(R^2 - r^2)h = \\pi(R - r)(R + r)h\\). The thickness is \\(R - r\\).\n" +
        "- **Fast route** with \\(\\pi = \\frac{22}{7}\\): for \\(r = 7\\), \\(2\\pi r = 44\\) and \\(\\pi r^2 = 154\\); for \\(r = 3.5\\), \\(\\pi r^2 = 38.5\\); for \\(r = 14\\), \\(\\pi r^2 = 616\\); for \\(r = 21\\), \\(\\pi r^2 = 1386\\). Learn these and most cylinder questions are one multiplication.\n" +
        "- When the question equates two formulas (\"curved surface equals twice the base\"), write both and cancel \\(\\pi r\\) before anything else.",
      formula: {
        label: "Cylinder",
        latex:
          "V = \\pi r^2 h \\qquad S_{\\text{curved}} = 2\\pi r h \\qquad S = 2\\pi r(r + h) \\qquad V_{\\text{hollow}} = \\pi(R^2 - r^2)h",
      },
      authoredExample: {
        prompt: "A cylinder has radius 14 cm and height 10 cm. Find its volume, curved surface and total surface. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(\\pi r^2 = \\frac{22}{7} \\times 14 \\times 14 = 616\\), so the volume is \\(616 \\times 10 = 6160\\ \\text{cm}^3\\).",
          "Curved surface \\(= 2 \\times \\frac{22}{7} \\times 14 \\times 10 = 88 \\times 10 = 880\\ \\text{cm}^2\\).",
          "Total surface \\(= 880 + 2 \\times 616 = 2112\\ \\text{cm}^2\\).",
          "Check: \\(2\\pi r(r + h) = 88 \\times 24 = 2112\\).",
        ],
        answer: "6160 cm³, 880 cm² and 2112 cm²",
      },
      selfCheckExample: {
        prompt: "A metal pipe is 21 cm long, with outer radius 5 cm and inner radius 3 cm. Find the volume of metal. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(R^2 - r^2 = 25 - 9 = 16\\).",
          "Metal \\(= \\frac{22}{7} \\times 16 \\times 21 = 22 \\times 16 \\times 3 = 1056\\ \\text{cm}^3\\).",
        ],
        answer: "1056 cm³",
      },
      practiceSet: [
        {
          prompt: "A cylinder of radius 7 cm has a volume of 1540 cm³. Find its height. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "10 cm",
          method: "\\(\\frac{1540}{154}\\).",
        },
        {
          prompt: "Find the curved surface area of a cylinder of radius 3.5 cm and height 6 cm. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "132 cm²",
          method: "\\(2\\pi r = 22\\), then \\(\\times 6\\).",
        },
        {
          prompt: "The curved surface of a cylinder is four times the area of one of its ends. Write its height in terms of its radius.",
          answer: "h = 2r",
          method: "\\(2\\pi r h = 4\\pi r^2\\).",
        },
        {
          prompt: "How many litres does a cylindrical drum of radius 70 cm and height 1 m hold? (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "1540 litres",
          method: "\\(15400 \\times 100 = 1540000\\ \\text{cm}^3\\).",
        },
      ],
      pyqExampleId: "59a8c10e-2269-46c5-90e6-d6d9af5bde4a",
      traps: [
        {
          title: "Using the diameter as the radius",
          body: "Most cylinder questions print the diameter. Halve it before you square it: a diameter of 14 cm is a radius of 7 cm.",
        },
        {
          title: "Subtracting the radii, then squaring",
          body:
            "The metal in a pipe is \\(\\pi(R^2 - r^2)h\\), not \\(\\pi(R - r)^2 h\\). With \\(R = 5\\) and \\(r = 3\\) that is 16 against 4.",
        },
        {
          title: "Mixing millimetres and centimetres",
          body: "A thickness printed in mm must be turned into cm (divide by 10) before you subtract it from a radius in cm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3ro-cone",
      name: "Cones and the one-third rule",
      intuition:
        "A cone is to a cylinder what a pyramid is to a prism: same base, same height, one third of the volume. Its slanting side is the long side of a right triangle whose other two sides are the radius and the height.",
      definition:
        "- **Slant height** \\(l = \\sqrt{r^2 + h^2}\\). Going back, \\(h = \\sqrt{l^2 - r^2}\\).\n" +
        "- **Volume** \\(= \\frac{1}{3}\\pi r^2 h\\): one third of the cylinder on the same base with the same height, so cylinder : cone \\(= 3 : 1\\).\n" +
        "- **Curved surface** \\(= \\pi r l\\), using the slant height. **Total surface** adds the base: \\(\\pi r(l + r)\\).\n" +
        "- An ice-cream cone or a party hat has no base: only the curved surface.\n" +
        "- **Fast route**: look for a triple in \\(r\\), \\(h\\), \\(l\\) (5, 12, 13 or 7, 24, 25) before squaring, and let \\(\\frac{1}{3}\\) cancel against the height or the 21 in \\(r^2\\).",
      formula: {
        label: "Cone",
        latex: "l = \\sqrt{r^2 + h^2} \\qquad V = \\frac{1}{3}\\pi r^2 h \\qquad S_{\\text{curved}} = \\pi r l \\qquad S = \\pi r(l + r)",
      },
      authoredExample: {
        prompt: "A cone has radius 9 cm and height 12 cm. Find its slant height, curved surface and volume, in terms of π.",
        steps: [
          "\\(l = \\sqrt{81 + 144} = \\sqrt{225} = 15\\) cm.",
          "Curved surface \\(= \\pi \\times 9 \\times 15 = 135\\pi\\ \\text{cm}^2\\).",
          "Volume \\(= \\frac{1}{3}\\pi \\times 81 \\times 12 = 324\\pi\\ \\text{cm}^3\\).",
        ],
        answer: "15 cm, 135π cm² and 324π cm³",
      },
      selfCheckExample: {
        prompt: "A cone has slant height 25 cm and radius 7 cm. Find its volume. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(h = \\sqrt{625 - 49} = \\sqrt{576} = 24\\) cm.",
          "Volume \\(= \\frac{1}{3} \\times \\frac{22}{7} \\times 49 \\times 24 = 22 \\times 7 \\times 8 = 1232\\ \\text{cm}^3\\).",
        ],
        answer: "1232 cm³",
      },
      practiceSet: [
        {
          prompt: "Find the curved surface area of a cone with radius 7 cm and slant height 10 cm. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "220 cm²",
        },
        {
          prompt: "A cone and a cylinder have the same base and the same height. The cylinder holds 600 cm³. How much does the cone hold?",
          answer: "200 cm³",
        },
        { prompt: "Find the total surface area of a cone with radius 3 cm and height 4 cm, in terms of π.", answer: "24π cm²", method: "\\(l = 5\\), then \\(\\pi \\times 3 \\times 8\\)." },
        {
          prompt: "A cone of height 6 cm has a volume of 50π cm³. Find its radius.",
          answer: "5 cm",
          method: "\\(\\frac{1}{3}r^2 \\times 6 = 50\\), so \\(r^2 = 25\\).",
        },
      ],
      pyqExampleId: "56d93c8b-c595-4006-ac1b-2e51bbbcf2d7",
      traps: [
        {
          title: "The vertical height in the curved surface",
          body:
            "The curved surface is \\(\\pi r l\\) with the slant height. If the question gives the vertical height, find \\(l\\) first.",
        },
        {
          title: "Dropping the one third",
          body:
            "\\(\\pi r^2 h\\) is the cylinder. A cone with the same base and height is one third of it, and the cylinder's figure is often a printed wrong option.",
        },
        {
          title: "Three to one needs both the same",
          body:
            "Cylinder : cone \\(= 3 : 1\\) only when the radius and the height are both equal. If either differs, compare \\(r^2 h\\) for each.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3ro-sphere",
      name: "Spheres and hemispheres",
      intuition:
        "A ball's surface is exactly four times the flat circle through its middle. Cut it in half and each half keeps half that curved skin, but gains a new flat circle where the cut was.",
      definition:
        "- **Sphere**: volume \\(\\frac{4}{3}\\pi r^3\\), surface \\(4\\pi r^2\\).\n" +
        "- **Hemisphere**: volume \\(\\frac{2}{3}\\pi r^3\\), curved surface \\(2\\pi r^2\\), total surface \\(3\\pi r^2\\) (the curved part plus the flat circle).\n" +
        "- A dome, a bowl's outside or a hemisphere to be painted on the curved part uses \\(2\\pi r^2\\); a solid hemisphere's whole surface is \\(3\\pi r^2\\).\n" +
        "- **Fast route** with \\(\\pi = \\frac{22}{7}\\): for \\(r = 7\\), \\(4\\pi r^2 = 616\\) and \\(\\frac{4}{3}\\pi r^3 = 1437\\frac{1}{3}\\); for \\(r = 3.5\\), \\(4\\pi r^2 = 154\\).\n" +
        "- If the options are decimals that do not match \\(\\frac{22}{7}\\), try \\(\\pi = 3.14\\): SSC uses both.",
      formula: {
        label: "Sphere and hemisphere",
        latex:
          "V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3 \\qquad S_{\\text{sphere}} = 4\\pi r^2 \\qquad V_{\\text{hemi}} = \\frac{2}{3}\\pi r^3 \\qquad S_{\\text{hemi, curved}} = 2\\pi r^2 \\qquad S_{\\text{hemi, total}} = 3\\pi r^2",
      },
      authoredExample: {
        prompt: "A solid hemisphere has radius 7 cm. Find its curved surface, its total surface and its volume. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "Curved surface \\(= 2 \\times \\frac{22}{7} \\times 49 = 308\\ \\text{cm}^2\\).",
          "Total surface \\(= 3 \\times \\frac{22}{7} \\times 49 = 462\\ \\text{cm}^2\\).",
          "Volume \\(= \\frac{2}{3} \\times \\frac{22}{7} \\times 343 = \\frac{2}{3} \\times 22 \\times 49 = \\frac{2156}{3} = 718\\frac{2}{3}\\ \\text{cm}^3\\).",
        ],
        answer: "308 cm², 462 cm² and 718⅔ cm³",
      },
      selfCheckExample: {
        prompt: "Find the surface area of a sphere of diameter 14 cm. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: ["The radius is 7 cm.", "Surface \\(= 4 \\times \\frac{22}{7} \\times 49 = 616\\ \\text{cm}^2\\)."],
        answer: "616 cm²",
      },
      practiceSet: [
        { prompt: "Find the volume of a sphere of radius 3 cm, in terms of π.", answer: "36π cm³" },
        { prompt: "Find the total surface area of a solid hemisphere of radius 10 cm, in terms of π.", answer: "300π cm²" },
        {
          prompt: "The surface area of a sphere is 1256 cm². Find its radius. (Take \\(\\pi = 3.14\\).)",
          answer: "10 cm",
          method: "\\(12.56r^2 = 1256\\).",
        },
        {
          prompt: "How many litres does a hemispherical bowl of inner radius 21 cm hold? (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "19.404 litres",
          method: "\\(\\frac{2}{3} \\times \\frac{22}{7} \\times 9261 = 19404\\ \\text{cm}^3\\).",
        },
      ],
      pyqExampleId: "7f5e9d39-873a-4137-8ef2-363c26b9911c",
      traps: [
        {
          title: "Curved or total for a hemisphere",
          body:
            "A dome to be painted is the curved part only, \\(2\\pi r^2\\). A solid hemisphere's whole surface adds the flat circle: \\(3\\pi r^2\\).",
        },
        {
          title: "Cubing the diameter",
          body: "\\(\\frac{4}{3}\\pi r^3\\) needs the radius. Cubing the diameter makes the volume 8 times too big.",
        },
        {
          title: "The wrong value of π",
          body:
            "If your answer with \\(\\frac{22}{7}\\) is not printed, work it again with 3.14 before you suspect the key: 22/7 is about 3.143, so the two answers differ slightly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3ro-fitted",
      name: "One solid fitted inside another",
      intuition:
        "When one solid fits snugly inside another, they share a measurement. Find which length they share, and the second solid's size follows from the first.",
      definition:
        "- **Largest sphere inside a cube** of edge \\(a\\): it touches all six faces, so its diameter is \\(a\\) and \\(r = \\frac{a}{2}\\).\n" +
        "- **Sphere around a cube** (through all eight corners): its diameter is the cube's space diagonal \\(a\\sqrt{3}\\), so \\(r = \\frac{a\\sqrt{3}}{2}\\).\n" +
        "- **Largest cylinder or cone inside a cube**: \\(r = \\frac{a}{2}\\) and \\(h = a\\).\n" +
        "- **Cone inside a cylinder** with the same base and height: cone : cylinder \\(= 1 : 3\\).\n" +
        "- **Sphere inside a cylinder** touching the sides, top and bottom: \\(h = 2r\\), and sphere : cylinder \\(= 2 : 3\\).\n" +
        "- **Fast route**: for two spheres, the volume ratio is the cube of the radius ratio, so find the two radii and cube their ratio.",
      formula: {
        label: "Fitted solids",
        latex:
          "r_{\\text{in cube}} = \\frac{a}{2} \\qquad r_{\\text{around cube}} = \\frac{a\\sqrt{3}}{2} \\qquad V_{\\text{cone}} : V_{\\text{cyl}} = 1 : 3 \\qquad V_{\\text{sphere}} : V_{\\text{cyl}} = 2 : 3",
      },
      authoredExample: {
        prompt: "The largest possible sphere is carved from a cube of edge 6 cm. Find its volume and the fraction of the cube it fills.",
        steps: [
          "The sphere's diameter is the edge, so \\(r = 3\\) cm.",
          "Volume \\(= \\frac{4}{3}\\pi \\times 27 = 36\\pi\\ \\text{cm}^3\\).",
          "Fraction \\(= \\frac{36\\pi}{216} = \\frac{\\pi}{6}\\), a little over half.",
        ],
        answer: "36π cm³, which is π/6 of the cube",
      },
      selfCheckExample: {
        prompt: "A cube of edge 4 cm has all eight corners on a sphere. Find the sphere's radius.",
        steps: ["The sphere's diameter is the space diagonal \\(4\\sqrt{3}\\) cm.", "Radius \\(= 2\\sqrt{3}\\) cm."],
        answer: "2√3 cm",
      },
      practiceSet: [
        { prompt: "Find the volume of the largest cone that can be carved from a cube of edge 12 cm, in terms of π.", answer: "144π cm³", method: "\\(r = 6\\), \\(h = 12\\)." },
        {
          prompt: "A sphere fits exactly inside a cylinder, touching its curved side, top and bottom. Find the ratio of the sphere's volume to the cylinder's.",
          answer: "2 : 3",
          method: "\\(\\frac{4}{3}\\pi r^3 : \\pi r^2 \\times 2r\\).",
        },
        {
          prompt: "Find the volume of the largest cylinder that fits inside a cube of edge 14 cm. (Take \\(\\pi = \\frac{22}{7}\\).)",
          answer: "2156 cm³",
          method: "\\(r = 7\\), \\(h = 14\\): \\(154 \\times 14\\).",
        },
      ],
      pyqExampleId: "1c3f2fdf-f101-4258-a9f6-4ae9616203fb",
      traps: [
        {
          title: "The face diagonal instead of the space diagonal",
          body:
            "A sphere through the corners of a cube spans the space diagonal \\(a\\sqrt{3}\\), not the face diagonal \\(a\\sqrt{2}\\).",
        },
        {
          title: "Taking the edge as the radius",
          body: "A sphere carved from a cube of edge 10 cm has diameter 10 cm, so its radius is 5 cm, not 10 cm.",
        },
      ],
    },
  ],
};
