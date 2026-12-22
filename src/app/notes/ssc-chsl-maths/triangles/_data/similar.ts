import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TR_SIMILAR_NOTE: SubtopicNote = {
  subtopicName: "Similar Triangles",
  title: "Similar Triangles",
  oneLineDefinition:
    "Similar triangles have equal angles and sides in one fixed ratio, so every length scales by that ratio and every area by its square.",
  whyItMatters:
    "Nineteen questions in the bank, ten from the 2025 shifts and nine from 2024, and fifteen of them EASY. Almost every one uses a single scale factor once, or squares it once, so the marks go to the student who knows when to square.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltrsi-tests",
      name: "Similarity tests and the scale factor for lengths",
      intuition:
        "A photo and its enlargement show the same shape at two sizes. Every angle stays the same and every length grows by the same factor, whether it is a side, a height or the whole way round.",
      definition:
        "- Two triangles are **similar** when their matching angles are equal; then all three pairs of matching sides are in one ratio \\(k\\), the **scale factor**.\n" +
        "- Tests: **AA** (two equal angles are enough, since the third follows; AAA says the same), **SSS** (all three side ratios equal) and **SAS** (two side ratios equal and the angles between them equal).\n" +
        "- Every length scales by \\(k\\): sides, perimeters, heights, medians.\n" +
        "- In \\(\\triangle ABC \\sim \\triangle DEF\\) the letter order gives the match: AB with DE, BC with EF, AC with DF.\n" +
        "- **Shadows and mirrors** make similar right triangles. A pole and its shadow match a tower and its shadow at the same time of day. With a mirror on the ground, the angle in equals the angle out, so a person's height over their distance from the mirror equals the object's height over its distance.\n" +
        "- **Fast route**: write the scale factor once as small : big, then multiply each length you need by it.",
      formula: {
        label: "One scale factor for every length",
        latex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2} = \\frac{P_1}{P_2} = \\frac{h_1}{h_2} = k",
      },
      authoredExample: {
        prompt:
          "A pole 3 m tall casts a shadow 4.5 m long. At the same moment a tower casts a shadow 27 m long. Find the height of the tower.",
        steps: [
          "The sun's rays meet the ground at the same angle, so the two right triangles are similar.",
          "\\(\\frac{h}{27} = \\frac{3}{4.5}\\), so \\(h = 27 \\times \\frac{2}{3} = 18\\) m.",
        ],
        answer: "18 m",
      },
      selfCheckExample: {
        prompt:
          "Triangle ABC is similar to triangle PQR, with AB = 6 cm, BC = 8 cm and PQ = 9 cm. Find QR.",
        steps: [
          "AB matches PQ, so the scale factor is \\(\\frac{9}{6} = 1.5\\).",
          "QR matches BC: \\(QR = 1.5 \\times 8 = 12\\) cm.",
        ],
        answer: "12 cm",
      },
      practiceSet: [
        {
          prompt: "Two similar triangles have perimeters 30 cm and 45 cm. A side of the smaller one is 8 cm. Find the matching side of the larger one.",
          answer: "12 cm",
        },
        {
          prompt: "Which similarity test applies when all three pairs of sides of two triangles are in the same ratio?",
          answer: "SSS similarity",
        },
        {
          prompt:
            "A girl 1.5 m tall stands 3 m from a mirror lying flat on the ground and sees in it the top of a tree 12 m from the mirror, on the same line. Find the height of the tree.",
          answer: "6 m",
          method: "\\(\\frac{h}{12} = \\frac{1.5}{3}\\).",
        },
      ],
      pyqExampleId: "18b9a8d9-d1c7-4a48-afcd-029bb7efa652",
      traps: [
        {
          title: "Pairing a side with the wrong partner",
          body:
            "In \\(\\triangle ABC \\sim \\triangle DEF\\), DE matches AB, not AC. Read the letters in order before you pick which given side to scale.",
        },
        {
          title: "Crossing the mirror distances",
          body:
            "Each height goes with its OWN distance from the mirror: the person's height over the person's distance equals the object's height over the object's distance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltrsi-parallel",
      name: "A line parallel to one side",
      intuition:
        "Draw a line across a triangle parallel to its base and you cut off a smaller copy of the triangle at the top. The line also splits the two slanting sides in the same ratio.",
      definition:
        "- **Basic proportionality theorem**: if DE is parallel to BC, with D on AB and E on AC, then \\(\\frac{AD}{DB} = \\frac{AE}{EC}\\).\n" +
        "- The top triangle ADE is similar to ABC, so \\(\\frac{DE}{BC} = \\frac{AD}{AB}\\), using the WHOLE side AB.\n" +
        "- **Midpoint theorem**: the line joining the midpoints of two sides is parallel to the third side and half as long.\n" +
        "- The converse holds: if the two sides are split in the same ratio, the line is parallel to the third side.\n" +
        "- **Fast route**: when AD : DB is \\(m : n\\), AE is \\(\\frac{m}{m + n}\\) of AC and DE is \\(\\frac{m}{m + n}\\) of BC.",
      formula: {
        label: "Basic proportionality",
        latex: "\\frac{AD}{DB} = \\frac{AE}{EC} \\qquad \\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{AE}{AC}",
      },
      authoredExample: {
        prompt:
          "In triangle ABC, D is on AB and E on AC with DE parallel to BC. AD = 4 cm, AB = 10 cm and BC = 15 cm. Find DE and the ratio AE : EC.",
        steps: [
          "\\(\\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{4}{10}\\), so \\(DE = 0.4 \\times 15 = 6\\) cm.",
          "\\(DB = 10 - 4 = 6\\) cm, so AE : EC = AD : DB = 4 : 6 = 2 : 3.",
        ],
        answer: "DE = 6 cm, AE : EC = 2 : 3",
      },
      selfCheckExample: {
        prompt:
          "In triangle PQR, S is on PQ and T on PR with ST parallel to QR. PS : SQ = 2 : 5 and PR = 9.8 cm. Find PT.",
        steps: [
          "PT : TR = 2 : 5, so PT is \\(\\frac{2}{7}\\) of PR.",
          "\\(PT = \\frac{2}{7} \\times 9.8 = 2.8\\) cm.",
        ],
        answer: "2.8 cm",
      },
      practiceSet: [
        {
          prompt:
            "In triangle ABC, D is on AB and E on AC with DE parallel to BC. AD = 4 cm, DB = 10 cm and AE = 6 cm. Find EC.",
          answer: "15 cm",
        },
        {
          prompt: "D and E are the midpoints of sides AB and AC of triangle ABC, and BC = 13 cm. Find DE.",
          answer: "6.5 cm",
        },
        {
          prompt:
            "In triangle XYZ, a line parallel to YZ meets XY at M and XZ at N. XM = 3 cm, MY = 9 cm and YZ = 16 cm. Find MN.",
          answer: "4 cm",
          method: "\\(\\frac{MN}{16} = \\frac{3}{12}\\).",
        },
      ],
      pyqExampleId: "096fbad8-a9da-4b38-902f-30aca2212149",
      traps: [
        {
          title: "Using the lower part for the third side",
          body:
            "The cross line compares with the base through the WHOLE side: \\(\\frac{DE}{BC} = \\frac{AD}{AB}\\). If AD : DB is 1 : 2, DE is one third of BC, not one half.",
        },
        {
          title: "Forgetting to subtract first",
          body:
            "When the question gives the part next to the base, such as BX, find the top part \\(AX = AB - BX\\) before you set up the ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltrsi-area",
      name: "Areas of similar triangles: the square of the scale",
      intuition:
        "Double every side of a triangle and it covers four copies of the old one, not two. Area grows in two directions at once, so it grows by the scale factor times itself.",
      definition:
        "- For similar triangles, the ratio of areas is the **square** of the ratio of any matching lengths: sides, perimeters, heights or medians.\n" +
        "- Going from areas back to lengths, take the **square root**.\n" +
        "- When the question gives a total or an average of the two areas, share it in the ratio of the squares of the lengths; find one part and multiply.\n" +
        "- **Fast route**: know the squares up to \\(25^2\\), so a ratio like \\(25 : 64\\) turns into \\(5 : 8\\) at a glance. With decimals, move the decimal point two places at a time (0.49 is the square of 0.7).\n" +
        "- A length the question gives but the ratio does not need is a decoy. When both perimeters are given, a side length adds nothing.",
      formula: {
        label: "Areas of similar triangles",
        latex:
          "\\frac{\\text{Area}_1}{\\text{Area}_2} = \\left(\\frac{a_1}{a_2}\\right)^2 = \\left(\\frac{P_1}{P_2}\\right)^2 = \\left(\\frac{h_1}{h_2}\\right)^2",
      },
      authoredExample: {
        prompt:
          "Two similar triangles have matching sides 6 cm and 10 cm. The area of the smaller one is 54 \\(\\text{cm}^2\\). Find the area of the larger one.",
        steps: [
          "The side ratio is \\(10 : 6 = 5 : 3\\), so the area ratio is \\(25 : 9\\).",
          "Larger area \\(= 54 \\times \\frac{25}{9} = 150\\ \\text{cm}^2\\).",
        ],
        answer: "150 \\(\\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt:
          "The areas of two similar triangles are 49 \\(\\text{cm}^2\\) and 121 \\(\\text{cm}^2\\). Find the ratio of their matching medians.",
        steps: ["Medians are lengths, so take square roots: \\(\\sqrt{49} : \\sqrt{121} = 7 : 11\\)."],
        answer: "\\(7 : 11\\)",
      },
      practiceSet: [
        {
          prompt:
            "Two similar triangles have areas 36 \\(\\text{cm}^2\\) and 81 \\(\\text{cm}^2\\). A side of the larger one is 12 cm. Find the matching side of the smaller one.",
          answer: "8 cm",
          method: "Side ratio \\(6 : 9 = 2 : 3\\).",
        },
        {
          prompt: "Every side of a triangle is halved to make a similar triangle. What fraction of the old area does the new triangle cover?",
          answer: "\\(\\frac{1}{4}\\)",
        },
        {
          prompt:
            "Two similar triangles have perimeters in the ratio \\(2 : 5\\), and their areas add up to 116 \\(\\text{cm}^2\\). Find the smaller area.",
          answer: "16 \\(\\text{cm}^2\\)",
          method: "Areas \\(4 : 25\\), so one part is \\(\\frac{116}{29} = 4\\).",
        },
        {
          prompt: "The area of one triangle is 9 times the area of a similar triangle. Find the ratio of their perimeters.",
          answer: "\\(3 : 1\\)",
        },
      ],
      pyqExampleId: "3813dde9-ab5f-4878-8a42-05d8a9c37596",
      traps: [
        {
          title: "Scaling an area by the side ratio",
          body:
            "If every side is one third as long, the area is one ninth, not one third. Square the side ratio before you touch an area.",
        },
        {
          title: "Squaring when you should take the root",
          body:
            "From lengths to areas you square; from areas to lengths you take the square root. Say which way you are going before you calculate.",
        },
        {
          title: "Picking the side ratio from the options",
          body:
            "SSC prints the side ratio, and the side ratio unreduced, beside the area ratio. If the question asks for areas, the answer is the square.",
        },
        {
          title: "Doubling the average and forgetting it",
          body:
            "When the AVERAGE of two areas is given, the total is twice it. Share the total, not the average, in the ratio of the squares.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltrsi-cut",
      name: "A parallel cut: half the area and the strip below",
      intuition:
        "A line parallel to the base cuts a triangle into a small triangle on top and a strip (a trapezium) underneath. The small triangle is a scaled copy, so its share of the area is the square of the scale, and the strip has the rest.",
      definition:
        "- With DE parallel to BC, triangle ADE is similar to ABC with scale factor \\(k = \\frac{AD}{AB}\\).\n" +
        "- Area of ADE \\(= k^2 \\times\\) area of ABC; the strip DBCE has \\((1 - k^2)\\) of the area.\n" +
        "- The cut makes **equal areas** when \\(k^2 = \\frac{1}{2}\\), so \\(\\frac{AD}{AB} = \\frac{1}{\\sqrt{2}}\\). Then \\(\\frac{DB}{AB} = \\frac{\\sqrt{2} - 1}{\\sqrt{2}}\\) and \\(AD : DB = 1 : (\\sqrt{2} - 1)\\).\n" +
        "- The same works with heights: a small triangle with \\(\\frac{1}{n}\\) of the height has \\(\\frac{1}{n^2}\\) of the area.\n" +
        "- **Fast route**: always compare the small triangle with the WHOLE triangle first, then subtract for the strip.",
      formula: {
        label: "The small triangle and the strip",
        latex:
          "\\frac{[ADE]}{[ABC]} = \\left(\\frac{AD}{AB}\\right)^2 \\qquad [DBCE] = [ABC] - [ADE] \\qquad \\text{equal halves: } \\frac{AD}{AB} = \\frac{1}{\\sqrt{2}}",
      },
      authoredExample: {
        prompt:
          "A line DE parallel to BC cuts AB at D and AC at E, with AD : DB = 2 : 3. Find the ratio of the area of triangle ADE to the area of the strip DBCE.",
        steps: [
          "\\(k = \\frac{AD}{AB} = \\frac{2}{5}\\), so triangle ADE has \\(\\frac{4}{25}\\) of the area of ABC.",
          "The strip has \\(1 - \\frac{4}{25} = \\frac{21}{25}\\).",
          "Ratio \\(= 4 : 21\\).",
        ],
        answer: "\\(4 : 21\\)",
      },
      selfCheckExample: {
        prompt:
          "In triangle ABC, AB = 10 cm. A line parallel to BC meets AB at D and splits the triangle into two parts of equal area. Find AD.",
        steps: [
          "\\(\\left(\\frac{AD}{AB}\\right)^2 = \\frac{1}{2}\\), so \\(AD = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}\\) cm.",
          "(About 7.07 cm, well past the midpoint.)",
        ],
        answer: "\\(5\\sqrt{2}\\) cm",
      },
      practiceSet: [
        {
          prompt:
            "A triangle is cut by the line joining the midpoints of two of its sides. What fraction of its area lies on the side of the line away from the corner?",
          answer: "\\(\\frac{3}{4}\\)",
        },
        {
          prompt:
            "In triangle ABC a line DE parallel to BC, with D on AB, cuts off triangle ADE with \\(\\frac{9}{25}\\) of the area of ABC. Find AD : DB.",
          answer: "\\(3 : 2\\)",
          method: "\\(\\frac{AD}{AB} = \\frac{3}{5}\\).",
        },
        {
          prompt:
            "In triangle ABC a line parallel to BC meets AB at D and splits the triangle into two parts of equal area. Find AD : AB.",
          answer: "\\(1 : \\sqrt{2}\\)",
        },
      ],
      pyqExampleId: "0831a909-6b3e-4692-99bb-a0879c0c0f6e",
      traps: [
        {
          title: "Comparing the small triangle with the strip directly",
          body:
            "The square of the scale compares the small triangle with the WHOLE triangle. Subtract from 1 to get the strip, then form the ratio the question asks for.",
        },
        {
          title: "Halving the area at the midpoint",
          body:
            "A cut through the midpoints leaves a small triangle with one quarter of the area. Halving the area needs \\(\\frac{AD}{AB} = \\frac{1}{\\sqrt{2}}\\), about 0.71.",
        },
      ],
    },
  ],
};
