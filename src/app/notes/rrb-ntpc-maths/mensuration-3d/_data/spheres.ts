import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_M3_SPHERES_NOTE: SubtopicNote = {
  subtopicName: "Spheres, Hemispheres and Shells",
  title: "Spheres, Hemispheres and Shells",
  oneLineDefinition:
    "A sphere has one measure, its radius: its surface is four circles of that radius, and its volume is four thirds of pi times the radius cubed.",
  whyItMatters:
    "Nine questions in the bank. Four work back from a surface area to the radius (three of them solid hemispheres), two ask a volume, and three fit a sphere with another solid: a sphere inside a cone, a cone inside a sphere, and hemispheres carved into a cube. One of those three is among the chapter's two HARD rows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbm3sp-surface",
      name: "Surface area of a sphere and a hemisphere",
      intuition:
        "Wrap a ball tightly with string and the string covers exactly as much as four flat circles of the same radius. Cut the ball in half and each half keeps two of those circles as its curved skin, plus one new flat circle where the cut was made.",
      definition:
        "- **Sphere:** surface \\(4\\pi r^2\\).\n" +
        "- **Hemisphere:** curved surface \\(2\\pi r^2\\); a **solid** hemisphere adds its flat face, so its total surface is \\(3\\pi r^2\\). An open bowl has only the curved part.\n" +
        "- **Working back to the radius:** \\(r^2 = \\frac{S}{4\\pi}\\) for a sphere, \\(\\frac{S}{3\\pi}\\) for a solid hemisphere. With \\(\\pi = \\frac{22}{7}\\), \\(3\\pi = \\frac{66}{7}\\) and \\(4\\pi = \\frac{88}{7}\\), so \\(r^2 = \\frac{7S}{66}\\) or \\(\\frac{7S}{88}\\).\n" +
        "- **Speed move:** when the options are all square roots of fractions with one denominator, work out \\(7S\\), cut the fraction down to that denominator, and match the top number. There is no need to take a square root.",
      formula: {
        label: "Sphere and hemisphere surfaces",
        latex:
          "S_{\\text{sphere}} = 4\\pi r^2 \\qquad \\text{CSA}_{\\text{hemisphere}} = 2\\pi r^2 \\qquad \\text{TSA}_{\\text{solid hemisphere}} = 3\\pi r^2",
      },
      authoredExample: {
        prompt:
          "A solid hemisphere has a total surface area of 1386 square cm. Find its radius. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "Solid hemisphere: \\(3\\pi r^2 = \\frac{66}{7} r^2 = 1386\\).",
          "\\(r^2 = \\frac{1386 \\times 7}{66} = 21 \\times 7 = 147\\).",
          "\\(r = \\sqrt{147} = 7\\sqrt{3}\\) cm, about 12.12 cm.",
        ],
        answer: "\\(7\\sqrt{3}\\) cm",
      },
      selfCheckExample: {
        prompt: "Find the surface area of a sphere of radius 7 cm. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: ["\\(4 \\times \\frac{22}{7} \\times 49 = 4 \\times 154 = 616\\ \\text{cm}^2\\)."],
        answer: "616 square cm",
      },
      practiceSet: [
        {
          prompt: "Find the curved surface area of a hemisphere of radius 14 cm. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(2 \\times \\frac{22}{7} \\times 196 = 1232\\) square cm",
        },
        {
          prompt: "A sphere has a surface area of 2464 square cm. Find its radius. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(r^2 = \\frac{2464 \\times 7}{88} = 196\\), so 14 cm",
        },
        {
          prompt: "Find the total surface area of a solid hemisphere of radius 3.5 cm. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(3 \\times 38.5 = 115.5\\) square cm",
        },
        {
          prompt:
            "A solid hemisphere has a total surface area of 99 square cm. Find \\(r^2\\). (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(\\frac{99 \\times 7}{66} = \\frac{21}{2}\\)",
        },
      ],
      pyqExampleId: "0007c4d7-fe0c-48d9-9e5b-3989281463cd",
      traps: [
        {
          title: "Leaving out the flat face of a solid hemisphere",
          body:
            "A solid hemisphere has a curved part \\(2\\pi r^2\\) and a flat circle \\(\\pi r^2\\), so \\(3\\pi r^2\\) in all. Using \\(2\\pi r^2\\) gives a radius too large by a factor \\(\\sqrt{1.5}\\).",
        },
        {
          title: "Using the full sphere's surface for half a sphere",
          body:
            "Half a sphere has half the curved skin, \\(2\\pi r^2\\). The \\(4\\pi r^2\\) belongs only to the whole ball.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm3sp-volume",
      name: "Volume of a sphere, a hemisphere and a shell",
      intuition:
        "A sphere fits snugly inside a cylinder whose height equals the sphere's width. The cone, the sphere and the cylinder of that same size hold amounts in the ratio 1 : 2 : 3, which is the quickest way to remember that a sphere holds two thirds of that cylinder.",
      definition:
        "- **Sphere** \\(\\frac{4}{3}\\pi r^3\\); **hemisphere** \\(\\frac{2}{3}\\pi r^3\\).\n" +
        "- **Hollow sphere (shell)** with outer radius \\(R\\) and inner radius \\(r\\): material \\(= \\frac{4}{3}\\pi(R^3 - r^3)\\). A hemispherical bowl of some thickness: \\(\\frac{2}{3}\\pi(R^3 - r^3)\\).\n" +
        "- **Halve the diameter first**, then cube the radius.\n" +
        "- **Cone : sphere : cylinder \\(= 1 : 2 : 3\\)** when all three have radius \\(r\\) and the cone and cylinder have height \\(2r\\).\n" +
        "- **Speed move with \\(\\pi = \\frac{22}{7}\\):** a radius that is a multiple of 7 lets you cancel the 7 at once: \\(\\frac{2}{3} \\times \\frac{22}{7} \\times 7^3 = \\frac{2}{3} \\times 22 \\times 49\\).",
      formula: {
        label: "Sphere, hemisphere and shell volumes",
        latex:
          "V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3 \\qquad V_{\\text{hemisphere}} = \\frac{2}{3}\\pi r^3 \\qquad V_{\\text{shell}} = \\frac{4}{3}\\pi(R^3 - r^3)",
      },
      authoredExample: {
        prompt:
          "A hollow metal ball has outer radius 5 cm and inner radius 4 cm. Find the volume of metal in it, in terms of \\(\\pi\\).",
        steps: [
          "Cube each radius first: \\(5^3 = 125\\) and \\(4^3 = 64\\).",
          "Metal \\(= \\frac{4}{3}\\pi(125 - 64) = \\frac{4}{3}\\pi \\times 61 = \\frac{244}{3}\\pi\\).",
          "Check against the wrong shortcut: \\(\\frac{4}{3}\\pi(5 - 4)^3 = \\frac{4}{3}\\pi\\), far too small.",
        ],
        answer: "\\(\\frac{244}{3}\\pi\\) cubic cm, about \\(81.33\\pi\\)",
      },
      selfCheckExample: {
        prompt: "Find the volume of a sphere of diameter 6 cm, in terms of \\(\\pi\\).",
        steps: ["Radius 3 cm.", "\\(\\frac{4}{3}\\pi \\times 27 = 36\\pi\\)."],
        answer: "\\(36\\pi\\) cubic cm",
      },
      practiceSet: [
        {
          prompt: "Find the volume of a hemisphere of radius 21 cm. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(\\frac{2}{3} \\times 22 \\times 1323 = 19404\\) cubic cm",
        },
        {
          prompt:
            "A cone and a hemisphere have the same radius, and the cone's height equals that radius. Find the ratio of the cone's volume to the hemisphere's.",
          answer: "\\(\\frac{1}{3}\\pi r^3 : \\frac{2}{3}\\pi r^3 = 1 : 2\\)",
        },
        { prompt: "A sphere has a volume of \\(288\\pi\\) cubic cm. Find its radius.", answer: "\\(r^3 = 216\\), so 6 cm" },
        {
          prompt:
            "A spherical shell has outer radius 3 cm and inner radius 2 cm. Find the volume of its material, in terms of \\(\\pi\\).",
          answer: "\\(\\frac{4}{3}\\pi(27 - 8) = \\frac{76}{3}\\pi\\) cubic cm",
        },
      ],
      pyqExampleId: "d365bfb1-61c8-47ea-b032-773e2401e395",
      traps: [
        {
          title: "Cubing the diameter",
          body:
            "The volume formulas use the radius. Cubing a diameter of 14 instead of a radius of 7 makes the answer 8 times too big.",
        },
        {
          title: "Subtracting the radii before cubing",
          body:
            "The material in a shell is \\(\\frac{4}{3}\\pi(R^3 - r^3)\\). \\((R - r)^3\\) is a different and much smaller number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm3sp-inside",
      name: "A sphere fitted in or around another solid",
      intuition:
        "When a ball sits inside a cone or a cone sits inside a ball, slice the whole thing through the middle. The 3D picture turns into a flat one: a circle and a triangle. Then a plane geometry fact you already know, a circle inside a triangle or a triangle inside a circle, gives the radius.",
      definition:
        "- **Largest sphere in a cube** of edge \\(a\\): radius \\(\\frac{a}{2}\\). In a cuboid: half the shortest edge. In a cylinder: the smaller of its radius and half its height.\n" +
        "- **Largest sphere in a cone** (base radius \\(R\\), height \\(h\\), slant \\(L\\)): it is the circle inside the triangle you see in the middle slice, so its radius is the triangle's area over its half-perimeter, \\(\\frac{Rh}{R + L}\\). When the slant height equals the base diameter, that triangle is equilateral and the radius is simply \\(\\frac{h}{3}\\).\n" +
        "- **Cone inside a sphere** (vertex and base rim on the sphere): sphere radius \\(= \\frac{h^2 + r^2}{2h}\\), from the right triangle joining the centre, the base centre and the rim.\n" +
        "- **Hemisphere carved into a flat face:** a circle \\(\\pi r^2\\) is lost and a bowl \\(2\\pi r^2\\) appears, so the surface grows by \\(\\pi r^2\\) for each hollow. The volume falls by \\(\\frac{2}{3}\\pi r^3\\) each.",
      formula: {
        label: "Spheres with cones",
        latex: "r_{\\text{in cone}} = \\frac{R h}{R + L} \\qquad R_{\\text{around cone}} = \\frac{h^2 + r^2}{2h}",
      },
      authoredExample: {
        prompt:
          "Find the volume of the largest sphere that fits inside a cone of base radius 6 cm and height 8 cm, in terms of \\(\\pi\\).",
        steps: [
          "Slant height \\(L = 10\\) from the triple \\(6, 8, 10\\).",
          "Radius \\(= \\frac{Rh}{R + L} = \\frac{6 \\times 8}{6 + 10} = 3\\) cm.",
          "Volume \\(= \\frac{4}{3}\\pi \\times 27 = 36\\pi\\).",
        ],
        answer: "\\(36\\pi\\) cubic cm",
      },
      selfCheckExample: {
        prompt:
          "A cone of height 8 cm and base radius 4 cm has its vertex and its base rim on a sphere. Find the radius of the sphere.",
        steps: ["\\(\\frac{h^2 + r^2}{2h} = \\frac{64 + 16}{16} = 5\\)."],
        answer: "5 cm",
      },
      practiceSet: [
        { prompt: "Find the radius of the largest sphere that fits in a cube of edge 10 cm.", answer: "5 cm" },
        {
          prompt: "Find the radius of the largest sphere that fits in a box 8 cm by 6 cm by 12 cm.",
          answer: "Half the shortest edge: 3 cm",
        },
        {
          prompt:
            "One hemisphere of radius 3 cm is hollowed out of one face of a cube of edge 10 cm. By how much does the surface area grow, in terms of \\(\\pi\\)?",
          answer: "\\(\\pi \\times 3^2 = 9\\pi\\) square cm",
        },
        {
          prompt:
            "A cone's slant height equals the diameter of its base, and its height is 15 cm. Find the radius of the largest sphere inside it.",
          answer: "\\(\\frac{15}{3} = 5\\) cm",
        },
      ],
      pyqExampleId: "449b37d0-31ce-4c79-9540-bd36979d6db5",
      traps: [
        {
          title: "Using the longest edge for a sphere in a box",
          body:
            "A ball in a box touches the two closest faces first, so its diameter is the shortest edge. The longest edge or the diagonal gives a ball that does not fit.",
        },
        {
          title: "Thinking a hollow lowers the surface area",
          body:
            "Carving a hemisphere removes material, but the bowl it leaves has area \\(2\\pi r^2\\) where only \\(\\pi r^2\\) was lost. The surface grows by \\(\\pi r^2\\).",
        },
        {
          title: "Taking half the cone's height as the sphere's radius",
          body:
            "For a cone inside a sphere the radius is \\(\\frac{h^2 + r^2}{2h}\\), which is always more than \\(\\frac{h}{2}\\). A cone of height 8 and radius 4 needs a sphere of radius 5, not 4.",
        },
      ],
    },
  ],
};
