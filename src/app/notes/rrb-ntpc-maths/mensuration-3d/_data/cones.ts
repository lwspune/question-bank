import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_M3_CONES_NOTE: SubtopicNote = {
  subtopicName: "Cones",
  title: "Cones",
  oneLineDefinition:
    "A cone is a circle drawn to a point; its height, radius and slant height form a right triangle, and its volume is one third of the cylinder on the same base.",
  whyItMatters:
    "Ten questions in the bank: four on slant height and surface (a tent, paper cups, a total surface, a change in curved area), three on volume (a ratio of sides, water spilled while filling, a triangle turned about a side), and three on a cone cut parallel to its base, one of them among the chapter's two HARD rows. Nearly every one starts with the right triangle inside the cone.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbm3co-slant",
      name: "Slant height and the surfaces of a cone",
      intuition:
        "Stand a cone up and slice it through the middle. You see a triangle, and half of it is a right triangle: the height goes straight up, the radius runs along the floor, and the slant height is the sloping side joining them. The curved surface unrolls into a fan, and its area is \\(\\pi\\) times the radius times that slant side.",
      definition:
        "- **Slant height:** \\(l = \\sqrt{r^2 + h^2}\\). The slant height is always the longest side of the triangle.\n" +
        "- **Curved surface** \\(\\pi r l\\); **total surface** \\(\\pi r l + \\pi r^2 = \\pi r(l + r)\\).\n" +
        "- **Speed move (triples):** know \\(3, 4, 5\\); \\(5, 12, 13\\); \\(8, 15, 17\\); \\(7, 24, 25\\); \\(20, 21, 29\\) and their multiples. If radius and height are two smaller numbers of a triple, the slant height is the largest, with no square root. **When it breaks:** the largest number of a triple is always \\(l\\); if the height and slant are given, the radius is the missing smaller number.\n" +
        "- **Percentage change in curved surface** when \\(r\\) and \\(l\\) change: multiply the two factors, \\((1 + \\frac{a}{100})(1 + \\frac{b}{100})\\), or use \\(a + b + \\frac{ab}{100}\\) with a decrease written as a negative number. This works because \\(\\pi r l\\) is a plain product of \\(r\\) and \\(l\\). If the height changes instead, find the new slant height first.\n" +
        "- **Paper, cloth or canvas** for a cup, cap or tent is the curved surface only: there is no base.",
      formula: {
        label: "Cone surfaces",
        latex: "l = \\sqrt{r^2 + h^2} \\qquad \\text{CSA} = \\pi r l \\qquad \\text{TSA} = \\pi r(l + r)",
      },
      authoredExample: {
        prompt:
          "A conical party cap has base radius 8 cm and height 15 cm. How much paper, in square metres, is needed for 50 caps? (Use \\(\\pi = 3.14\\))",
        steps: [
          "8 and 15 belong to the triple \\(8, 15, 17\\), so \\(l = 17\\) cm.",
          "One cap: \\(\\pi r l = 3.14 \\times 8 \\times 17 = 3.14 \\times 136 = 427.04\\ \\text{cm}^2\\).",
          "50 caps: \\(21352\\ \\text{cm}^2\\). Since \\(1\\ \\text{m}^2 = 10000\\ \\text{cm}^2\\), that is \\(2.1352\\ \\text{m}^2\\).",
        ],
        answer: "About 2.14 square metres",
      },
      selfCheckExample: {
        prompt: "A cone has radius 5 cm and height 12 cm. Find its total surface area, in terms of \\(\\pi\\).",
        steps: ["\\(l = 13\\) from the triple \\(5, 12, 13\\).", "\\(\\pi r(l + r) = \\pi \\times 5 \\times 18 = 90\\pi\\)."],
        answer: "\\(90\\pi\\) square cm",
      },
      practiceSet: [
        { prompt: "Find the slant height of a cone of radius 9 cm and height 12 cm.", answer: "15 cm" },
        {
          prompt: "A cone has radius 14 cm and slant height 20 cm. Find its curved surface area. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(\\frac{22}{7} \\times 14 \\times 20 = 880\\) square cm",
        },
        {
          prompt:
            "The radius of a cone is increased by 10% and its slant height by 20%. By what percentage does its curved surface area increase?",
          answer: "\\(1.1 \\times 1.2 = 1.32\\), an increase of 32%",
        },
        {
          prompt:
            "A cone has curved surface area 550 square cm and radius 7 cm. Find its slant height. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(22 l = 550\\), so \\(l = 25\\) cm",
        },
      ],
      pyqExampleId: "7737af33-21ba-4829-b48b-1992b3be7bb3",
      traps: [
        {
          title: "Putting the height into the curved surface",
          body:
            "The curved surface is \\(\\pi r l\\) with the slant height, not \\(\\pi r h\\). When only the height is given, find \\(l = \\sqrt{r^2 + h^2}\\) first.",
        },
        {
          title: "Adding a base to a tent or a cup",
          body:
            "Canvas for a tent and paper for a cup cover only the curved surface. Adding \\(\\pi r^2\\) gives a larger number that is often printed as an option.",
        },
        {
          title: "Adding the two percentage changes",
          body:
            "If the radius goes up 10% and the slant height down 20%, the curved surface does not fall by 10%. It falls by 12%, because \\(1.1 \\times 0.8 = 0.88\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm3co-volume",
      name: "Volume of a cone",
      intuition:
        "Fill a cone with sand and pour it into a cylinder with the same base and height. It takes exactly three cones to fill the cylinder. So a cone holds one third of \\(\\pi r^2 h\\).",
      definition:
        "- **Volume** \\(= \\frac{1}{3}\\pi r^2 h\\).\n" +
        "- **Sides given as a ratio:** if \\(l : r = a : b\\), write \\(l = ak\\) and \\(r = bk\\), find \\(h\\) in terms of \\(k\\) from the right triangle, then solve the volume equation for \\(k^3\\).\n" +
        "- **A right triangle turned about one of its two shorter sides** makes a cone: the side it turns about is the height, the other short side is the radius, and the longest side is the slant height. Turned about the longest side, it makes two cones joined at their bases, which is a different problem.\n" +
        "- **Water lost while pouring:** first say how much of each pour stays in. If \\(k\\) litres stay in out of every \\(p\\) poured, the amount to pour is \\(V \\times \\frac{p}{k}\\).",
      formula: {
        label: "Cone volume",
        latex: "V = \\frac{1}{3}\\pi r^2 h",
      },
      authoredExample: {
        prompt:
          "The slant height and radius of a cone are in the ratio 5 : 3, and its volume is \\(96\\pi\\) cubic cm. Find its curved surface area.",
        steps: [
          "Let \\(l = 5k\\) and \\(r = 3k\\). Then \\(h = \\sqrt{25k^2 - 9k^2} = 4k\\).",
          "Volume \\(= \\frac{1}{3}\\pi (3k)^2 (4k) = 12\\pi k^3 = 96\\pi\\), so \\(k^3 = 8\\) and \\(k = 2\\).",
          "So \\(r = 6\\) and \\(l = 10\\), and the curved surface is \\(\\pi \\times 6 \\times 10 = 60\\pi\\).",
        ],
        answer: "\\(60\\pi\\) square cm",
      },
      selfCheckExample: {
        prompt:
          "A right triangle with shorter sides 6 cm and 8 cm is turned about the 6 cm side. Find the volume of the cone it makes, in terms of \\(\\pi\\).",
        steps: ["Height 6 cm, radius 8 cm.", "\\(\\frac{1}{3}\\pi \\times 64 \\times 6 = 128\\pi\\)."],
        answer: "\\(128\\pi\\) cubic cm",
      },
      practiceSet: [
        {
          prompt: "Find the volume of a cone of radius 7 cm and height 9 cm. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(\\frac{1}{3} \\times 154 \\times 9 = 462\\) cubic cm",
        },
        {
          prompt:
            "A cone and a cylinder have the same base and the same height. The cylinder holds 600 cubic cm. How much does the cone hold?",
          answer: "200 cubic cm",
        },
        {
          prompt: "A cone has volume \\(100\\pi\\) cubic cm and radius 5 cm. Find its height.",
          answer: "\\(\\frac{25}{3}h = 100\\), so \\(h = 12\\) cm",
        },
        {
          prompt:
            "While a jug is filled, 1 litre of every 5 litres poured is spilled. How many litres must be poured to put 12 litres into the jug?",
          answer: "4 of every 5 stay in, so \\(12 \\times \\frac{5}{4} = 15\\) litres",
        },
      ],
      pyqExampleId: "f0e051fa-be03-45a5-b254-e18ec4abf6f0",
      traps: [
        {
          title: "Forgetting the one third",
          body:
            "\\(\\pi r^2 h\\) is the cylinder. A cone on the same base and height holds a third of it, and the cylinder's figure is usually among the options.",
        },
        {
          title: "Turning about the wrong side",
          body:
            "The side the triangle turns about stays still and becomes the height. Turning a 3, 4, 5 triangle about the 3 cm side gives radius 4, not radius 3.",
        },
        {
          title: "Using the poured fraction the wrong way up",
          body:
            "If only part of each pour stays in, you must pour MORE than the cone holds. Multiply the volume by poured over kept, which is larger than 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm3co-cut",
      name: "A cone cut parallel to its base",
      intuition:
        "Slice the top off a cone with a cut parallel to the floor. The piece you lift off is a small cone with exactly the same shape as the whole, only smaller. Everything about it shrinks by one scale factor: its lengths once, its areas twice and its volume three times.",
      definition:
        "- The top piece is **similar** to the whole cone. Its radius, height and slant height are all the same fraction \\(k\\) of the big cone's, where \\(k\\) is the small height over the big height, both measured from the vertex.\n" +
        "- **Areas** (curved, base) scale by \\(k^2\\); **volumes** scale by \\(k^3\\).\n" +
        "- So half the volume means \\(k^3 = \\frac{1}{2}\\) and \\(k = \\frac{1}{\\sqrt[3]{2}}\\); half the curved area means \\(k^2 = \\frac{1}{2}\\) and \\(k = \\frac{1}{\\sqrt{2}}\\).\n" +
        "- **The bottom piece (frustum)** is the big cone minus the small cone. With end radii \\(R\\) and \\(r\\) and height \\(h\\), its volume is also \\(\\frac{\\pi h}{3}(R^2 + Rr + r^2)\\).\n" +
        "- **Speed move:** work only in ratios. If the small cone and the frustum are in volume ratio \\(1 : 7\\), the small cone is \\(\\frac{1}{8}\\) of the whole, so \\(k = \\frac{1}{2}\\): the cut is halfway up.",
      formula: {
        label: "Similar cones and the frustum",
        latex:
          "\\frac{r}{R} = \\frac{h}{H} = \\frac{l}{L} = k \\qquad \\frac{\\text{small area}}{\\text{big area}} = k^2 \\qquad \\frac{\\text{small volume}}{\\text{big volume}} = k^3 \\qquad V_{\\text{frustum}} = \\frac{\\pi h}{3}(R^2 + Rr + r^2)",
      },
      authoredExample: {
        prompt:
          "A cone of height 30 cm is cut parallel to its base so that the small cone on top has \\(\\frac{1}{27}\\) of the whole volume. How high above the base is the cut, and how many times the small cone's volume is the frustum's?",
        steps: [
          "\\(k^3 = \\frac{1}{27}\\), so \\(k = \\frac{1}{3}\\) and the small cone is \\(30 \\times \\frac{1}{3} = 10\\) cm tall.",
          "That height is measured from the vertex, so the cut is \\(30 - 10 = 20\\) cm above the base.",
          "The frustum holds \\(\\frac{26}{27}\\) of the whole, which is 26 times the small cone's \\(\\frac{1}{27}\\).",
        ],
        answer: "20 cm above the base; 26 times",
      },
      selfCheckExample: {
        prompt:
          "A cone is cut parallel to its base halfway up its height. What fraction of the whole cone's curved surface area does the small top cone have?",
        steps: ["\\(k = \\frac{1}{2}\\), and areas scale by \\(k^2\\).", "\\(\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}\\)."],
        answer: "\\(\\frac{1}{4}\\)",
      },
      practiceSet: [
        {
          prompt:
            "A cone of radius 12 cm and height 16 cm is cut parallel to its base 8 cm below the vertex. Find the radius of the small cone.",
          answer: "\\(k = \\frac{8}{16} = \\frac{1}{2}\\), so 6 cm",
        },
        {
          prompt:
            "The small cone cut from the top of a cone has one eighth of the original volume. Find the ratio of its height to the original height.",
          answer: "\\(k^3 = \\frac{1}{8}\\), so 1 : 2",
        },
        {
          prompt: "A cone of volume 640 cubic cm is cut parallel to its base halfway up its height. Find the volume of the frustum.",
          answer: "Small cone \\(640 \\times \\frac{1}{8} = 80\\), frustum \\(560\\) cubic cm",
        },
        {
          prompt:
            "Find the volume of a frustum with end radii 4 cm and 2 cm and height 6 cm, in terms of \\(\\pi\\).",
          answer: "\\(\\frac{6\\pi}{3}(16 + 8 + 4) = 56\\pi\\) cubic cm",
        },
      ],
      pyqExampleId: "4e358612-e5f3-4a48-825c-66f7597d18d1",
      traps: [
        {
          title: "Halving the height halves the volume",
          body:
            "A cut halfway up leaves a small cone with \\(\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}\\) of the volume, not half. The frustum below holds the other \\(\\frac{7}{8}\\).",
        },
        {
          title: "Measuring the small height from the base",
          body:
            "The scale factor uses heights measured from the vertex. A cut 10 cm above the base of a 30 cm cone gives \\(k = \\frac{20}{30}\\), not \\(\\frac{10}{30}\\).",
        },
        {
          title: "Treating a frustum as a cylinder of average radius",
          body:
            "End radii 4 and 2 with height 6 give \\(56\\pi\\) by the frustum formula. A cylinder of radius 3 gives \\(54\\pi\\), which is wrong and often close to an option.",
        },
      ],
    },
  ],
};
