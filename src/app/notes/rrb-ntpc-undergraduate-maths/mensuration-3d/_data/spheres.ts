import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_M3_SPHERES_NOTE: SubtopicNote = {
  subtopicName: "Spheres, Hemispheres and Shells",
  title: "Spheres, Hemispheres and Shells",
  oneLineDefinition:
    "A sphere's surface is 4πr² and its volume (4/3)πr³; a hemisphere is half of each plus its flat face, and a shell is the outer sphere less the inner one.",
  whyItMatters:
    "Fifteen questions in the bank, nine EASY and six MODERATE. Eight ask for a plain sphere's surface or volume, two for a hemisphere or a sphere fitted in a cube, two for the weight of a hollow shell, and three for what happens when a radius grows. One idea saves time across all of them: area goes with the square of the radius and volume with the cube.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrum3sp-sphere",
      name: "Sphere: surface area and volume",
      intuition:
        "The surface of a ball is exactly four times the area of the circle through its middle, which is why it is \\(4\\pi r^2\\). The volume grows with the cube of the radius, so a ball twice as wide holds eight times as much.",
      definition:
        "- Surface area \\(4\\pi r^2\\). With the diameter \\(d\\), the same area is \\(\\pi d^2\\): use that when \\(d\\) is given.\n" +
        "- Volume \\(\\frac{4}{3}\\pi r^3\\).\n" +
        "- **Volume from the surface:** \\(V = \\frac{S \\times r}{3}\\), because \\(\\frac{4}{3}\\pi r^3 = 4\\pi r^2 \\times \\frac{r}{3}\\).\n" +
        "- Several spheres together: total surface \\(= 4\\pi(r_1^2 + r_2^2 + \\dots)\\). Add the squares, then multiply once.\n" +
        "- A share of a surface or volume (painted part, filled part) is that percentage of the whole: find the whole first.\n" +
        "- **Fast route with 22/7:** for \\(r = 7\\), \\(4\\pi r^2 = 616\\); for \\(r = 14\\), four times that, 2464. With radius a multiple of 3.5, cancel the 7 before multiplying.",
      formula: {
        label: "Sphere",
        latex: "S = 4\\pi r^2 = \\pi d^2, \\quad V = \\frac{4}{3}\\pi r^3 = \\frac{S \\times r}{3}",
      },
      authoredExample: {
        prompt:
          "Find the surface area and the volume of a sphere of radius 10.5 cm. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(r^2 = 110.25\\), and \\(110.25 \\div 7 = 15.75\\).",
          "Surface \\(= 4 \\times 22 \\times 15.75 = 1386\\ \\text{cm}^2\\).",
          "Volume \\(= \\frac{S \\times r}{3} = \\frac{1386 \\times 10.5}{3} = 462 \\times 10.5 = 4851\\ \\text{cm}^3\\).",
        ],
        answer: "\\(1386\\ \\text{cm}^2\\) and \\(4851\\ \\text{cm}^3\\)",
      },
      selfCheckExample: {
        prompt: "Find the volume of a sphere of diameter 6 cm, in terms of \\(\\pi\\).",
        steps: ["Radius \\(= 3\\) cm.", "\\(V = \\frac{4}{3}\\pi \\times 27 = 36\\pi\\ \\text{cm}^3\\)."],
        answer: "\\(36\\pi\\ \\text{cm}^3\\)",
      },
      practiceSet: [
        {
          prompt: "Find the surface area of a sphere of radius 5 cm, in terms of \\(\\pi\\).",
          answer: "\\(4\\pi \\times 25 = 100\\pi\\ \\text{cm}^2\\)",
        },
        {
          prompt: "A sphere has surface area \\(324\\pi\\ \\text{cm}^2\\). Find its radius.",
          answer: "\\(r^2 = 81\\), so \\(r = 9\\) cm",
        },
        {
          prompt: "Find the volume of a sphere of radius 3 cm, using \\(\\pi = 3.14\\).",
          answer: "\\(36 \\times 3.14 = 113.04\\ \\text{cm}^3\\)",
        },
        {
          prompt:
            "Three quarters of the surface of a ball of radius 6 cm is painted. Find the painted area, in terms of \\(\\pi\\).",
          answer: "\\(0.75 \\times 144\\pi = 108\\pi\\ \\text{cm}^2\\)",
        },
      ],
      pyqExampleId: "b1a27bb3-65a4-4f9f-81fd-105581b2715a",
      traps: [
        {
          title: "Using the diameter as the radius",
          body:
            "A tank 30 cm across has radius 15 cm. Putting 30 into \\(4\\pi r^2\\) gives four times the area; either halve first or use \\(\\pi d^2\\).",
        },
        {
          title: "Swapping the square and the cube",
          body:
            "Surface uses \\(r^2\\) with the factor 4; volume uses \\(r^3\\) with the factor \\(\\frac{4}{3}\\). Writing \\(4\\pi r^3\\) or \\(\\frac{4}{3}\\pi r^2\\) mixes the two.",
        },
        {
          title: "Squaring the sum of the radii",
          body:
            "The total surface of spheres of radii 1, 2 and 4 is \\(4\\pi(1 + 4 + 16) = 84\\pi\\), not \\(4\\pi(1 + 2 + 4)^2 = 196\\pi\\). Square each radius, then add.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3sp-hemi",
      name: "Hemispheres and a sphere inside a cube",
      intuition:
        "Cut a ball in half and each half keeps half the curved skin, \\(2\\pi r^2\\), but gains a new flat circle, \\(\\pi r^2\\). Put a ball snugly in a box and it touches all six faces, so its diameter is the box's edge.",
      definition:
        "- Hemisphere: curved surface \\(2\\pi r^2\\), volume \\(\\frac{2}{3}\\pi r^3\\).\n" +
        "- A **solid** hemisphere also has its flat face: total surface \\(2\\pi r^2 + \\pi r^2 = 3\\pi r^2\\). A hollow **bowl** has no flat face: \\(2\\pi r^2\\).\n" +
        "- Cutting a sphere into two hemispheres adds two flat circles, \\(2\\pi r^2\\). Joining two solid hemispheres into a sphere hides them: \\(6\\pi r^2\\) becomes \\(4\\pi r^2\\).\n" +
        "- The largest sphere inside a cube of edge \\(a\\) has diameter \\(a\\), so radius \\(\\frac{a}{2}\\).\n" +
        "- A ratio of a sphere to a cube leaves \\(\\pi\\) in the answer: the cube has none.",
      formula: {
        label: "Hemisphere and the sphere in a cube",
        latex:
          "\\text{CSA} = 2\\pi r^2, \\quad \\text{TSA} = 3\\pi r^2, \\quad V = \\frac{2}{3}\\pi r^3, \\quad r_{\\text{in cube}} = \\frac{a}{2}",
      },
      authoredExample: {
        prompt:
          "A solid hemisphere has radius 7 cm. Find its curved surface area and its total surface area. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(\\pi r^2 = 154\\).",
          "Curved surface \\(= 2 \\times 154 = 308\\ \\text{cm}^2\\).",
          "Total surface \\(= 3 \\times 154 = 462\\ \\text{cm}^2\\) (the flat circle adds 154).",
        ],
        answer: "\\(308\\ \\text{cm}^2\\) and \\(462\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "The largest possible sphere is cut from a cube of edge 12 cm. Find its volume, in terms of \\(\\pi\\).",
        steps: ["Diameter \\(= 12\\) cm, so the radius is 6 cm.", "\\(V = \\frac{4}{3}\\pi \\times 216 = 288\\pi\\ \\text{cm}^3\\)."],
        answer: "\\(288\\pi\\ \\text{cm}^3\\)",
      },
      practiceSet: [
        {
          prompt: "Find the volume of a hemisphere of radius 3 cm, in terms of \\(\\pi\\).",
          answer: "\\(\\frac{2}{3}\\pi \\times 27 = 18\\pi\\ \\text{cm}^3\\)",
        },
        { prompt: "A sphere just fits inside a cube of edge 8 cm. What is the radius of the sphere?", answer: "4 cm" },
        {
          prompt: "Find the total surface area of a solid hemisphere of radius 2 cm, in terms of \\(\\pi\\).",
          answer: "\\(3\\pi \\times 4 = 12\\pi\\ \\text{cm}^2\\)",
        },
        {
          prompt:
            "A solid sphere of radius 4 cm is cut into two equal hemispheres. By how much does the total surface area increase, in terms of \\(\\pi\\)?",
          answer: "Two new circles: \\(2\\pi \\times 16 = 32\\pi\\ \\text{cm}^2\\)",
        },
      ],
      pyqExampleId: "647ba6f2-f513-406c-be1a-d415b72ba50b",
      traps: [
        {
          title: "Giving a solid hemisphere a bowl's surface",
          body:
            "A solid hemisphere has a flat face, so its total surface is \\(3\\pi r^2\\). Only an open bowl stops at \\(2\\pi r^2\\).",
        },
        {
          title: "Taking the cube's edge as the radius",
          body:
            "A sphere inside a cube of edge 10 touches opposite faces, so its DIAMETER is 10 and its radius 5.",
        },
        {
          title: "A percentage of the wrong total",
          body:
            "When two solid hemispheres become one sphere, the lost \\(2\\pi r^2\\) is a share of what they had, \\(6\\pi r^2\\): one third. Dividing by the sphere's \\(4\\pi r^2\\) gives 50%, which answers a different question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3sp-shell",
      name: "Hollow spheres and the weight of a shell",
      intuition:
        "A shell is a ball with a smaller ball scooped out of its centre. The metal is the big volume minus the small one, and its weight is that volume times how heavy each cubic centimetre is.",
      definition:
        "- Outer radius \\(R\\), inner radius \\(r\\): metal \\(= \\frac{4}{3}\\pi(R^3 - r^3)\\).\n" +
        "- Mass \\(=\\) density \\(\\times\\) volume. Density in \\(\\text{g/cm}^3\\) with volume in \\(\\text{cm}^3\\) gives grams; divide by 1000 for kg.\n" +
        "- **Fast route with 22/7:** \\(\\frac{4}{3} \\times \\frac{22}{7} = \\frac{88}{21}\\). When \\(R^3 - r^3\\) divides by 21 (or by 7 and 3 separately), cancel before multiplying.\n" +
        "- Learn the cubes 1 to 15 (\\(1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728, 2197, 2744, 3375\\)): every shell question needs two of them.",
      formula: {
        label: "Spherical shell",
        latex: "V_{\\text{metal}} = \\frac{4}{3}\\pi(R^3 - r^3), \\quad \\text{mass} = \\text{density} \\times V",
      },
      authoredExample: {
        prompt:
          "A hollow metal ball has outer radius 6 cm and inner radius 3 cm. The metal has density 5 g per \\(\\text{cm}^3\\). Find its mass in kg. (Take \\(\\pi = \\frac{22}{7}\\).)",
        steps: [
          "\\(R^3 - r^3 = 216 - 27 = 189 = 21 \\times 9\\).",
          "Metal \\(= \\frac{88}{21} \\times 189 = 88 \\times 9 = 792\\ \\text{cm}^3\\).",
          "Mass \\(= 792 \\times 5 = 3960\\) g \\(= 3.96\\) kg.",
        ],
        answer: "3.96 kg",
      },
      selfCheckExample: {
        prompt:
          "Find the volume of metal in a hollow sphere of outer radius 3 cm and inner radius 2 cm, in terms of \\(\\pi\\).",
        steps: ["\\(R^3 - r^3 = 27 - 8 = 19\\).", "Metal \\(= \\frac{4}{3}\\pi \\times 19 = \\frac{76\\pi}{3}\\ \\text{cm}^3\\)."],
        answer: "\\(\\frac{76\\pi}{3}\\ \\text{cm}^3\\)",
      },
      practiceSet: [
        {
          prompt:
            "A hollow ball has outer radius 5 cm and inner radius 4 cm. Find the volume of its material, in terms of \\(\\pi\\).",
          answer: "\\(\\frac{4}{3}\\pi \\times 61 = \\frac{244\\pi}{3}\\ \\text{cm}^3\\)",
        },
        {
          prompt: "A metal piece has volume 200 \\(\\text{cm}^3\\) and density 8 g per \\(\\text{cm}^3\\). Find its mass in kg.",
          answer: "1600 g \\(= 1.6\\) kg",
        },
        {
          prompt:
            "A hollow sphere has inner diameter 6 cm and outer diameter 10 cm. Find the volume of metal, in terms of \\(\\pi\\).",
          answer: "Radii 3 and 5: \\(\\frac{4}{3}\\pi \\times 98 = \\frac{392\\pi}{3}\\ \\text{cm}^3\\)",
        },
      ],
      pyqExampleId: "ad964104-0ddc-452d-847c-f4f91b38c3ef",
      traps: [
        {
          title: "Cubing the thickness",
          body:
            "The metal uses \\(R^3 - r^3\\), not \\((R - r)^3\\). For radii 7 and 6 the first is \\(343 - 216 = 127\\) and the second is 1.",
        },
        {
          title: "Leaving the mass in grams",
          body:
            "Density in grams per cubic cm gives grams. When the options are in kg, divide by 1000: 3150 g is 3.15 kg.",
        },
        {
          title: "Using diameters in the cubes",
          body:
            "Shell sizes are sometimes given as diameters. Halve both before cubing; cubing the diameters makes the volume eight times too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum3sp-scale",
      name: "Changing the radius: area as the square, volume as the cube",
      intuition:
        "Make a ball \\(k\\) times wider and every length on it is \\(k\\) times longer. Area is length times length, so it grows \\(k^2\\) times; volume is three lengths, so it grows \\(k^3\\) times. You never need the formula's \\(\\pi\\) or \\(\\frac{4}{3}\\): they cancel.",
      definition:
        "- Radius multiplied by \\(k\\): surface multiplied by \\(k^2\\), volume by \\(k^3\\).\n" +
        "- A ratio of radii \\(a : b\\) gives surfaces \\(a^2 : b^2\\) and volumes \\(a^3 : b^3\\). Going back, take square roots of a surface ratio and cube roots of a volume ratio.\n" +
        "- **Percentage change of area:** a radius change of \\(x\\%\\) changes the area by \\(x + x + \\frac{x^2}{100}\\) percent (20% gives 44%).\n" +
        "- When two spheres change by different percentages, apply each change to its own radius first, then square or cube the new ratio.\n" +
        "- The same rule holds for a cube scaled in every edge. A cylinder whose radius alone changes, height fixed, has volume going with \\(r^2\\), not \\(r^3\\).",
      formula: {
        label: "Scaling a sphere",
        latex: "\\frac{S_2}{S_1} = \\left(\\frac{r_2}{r_1}\\right)^2, \\quad \\frac{V_2}{V_1} = \\left(\\frac{r_2}{r_1}\\right)^3",
      },
      authoredExample: {
        prompt:
          "The radius of a sphere is increased by 10%. Find the percentage increase in its surface area and in its volume.",
        steps: [
          "The radius becomes 1.1 times as long.",
          "Surface: \\(1.1^2 = 1.21\\) times, an increase of 21%. Check: \\(10 + 10 + \\frac{100}{100} = 21\\).",
          "Volume: \\(1.1^3 = 1.331\\) times, an increase of 33.1%.",
        ],
        answer: "Surface 21%, volume 33.1%",
      },
      selfCheckExample: {
        prompt: "Two spheres have radii in the ratio 3 : 5. Find the ratio of their volumes.",
        steps: ["\\(3^3 : 5^3 = 27 : 125\\)."],
        answer: "27 : 125",
      },
      practiceSet: [
        { prompt: "The radius of a sphere is doubled. By what factor does its volume grow?", answer: "\\(2^3 = 8\\)" },
        {
          prompt: "The radius of a sphere is increased by 30%. Find the percentage increase in its surface area.",
          answer: "\\(1.3^2 = 1.69\\): 69%",
        },
        {
          prompt: "Two spheres have surface areas in the ratio 4 : 9. What is the ratio of their radii?",
          answer: "\\(\\sqrt{4} : \\sqrt{9} = 2 : 3\\)",
        },
        {
          prompt: "The radius of a sphere is halved. What fraction of the volume is left?",
          answer: "\\(\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}\\)",
        },
      ],
      pyqExampleId: "748be28c-1dc6-4fa5-b315-24f477742b1b",
      traps: [
        {
          title: "Doubling the percentage",
          body:
            "A 20% longer radius does not give a 40% bigger area. The area is \\(1.2^2 = 1.44\\) times as big, a 44% increase.",
        },
        {
          title: "Cubing the old ratio after uneven changes",
          body:
            "If one radius grows 10% and the other 25%, the old ratio no longer holds. Work out both new radii, reduce their ratio, and only then cube it.",
        },
        {
          title: "Using a cube for a cylinder's radius change",
          body:
            "With the height fixed, a cylinder of twice the radius holds four times as much, not eight. The cube rule needs every length scaled.",
        },
      ],
    },
  ],
};
