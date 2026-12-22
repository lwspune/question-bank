import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_M3_SCALING_NOTE: SubtopicNote = {
  subtopicName: "Scaling and Comparing Solids",
  title: "Scaling and Comparing Solids",
  oneLineDefinition:
    "A bigger or smaller copy of a solid is settled by one number, the length factor: square it for any surface, cube it for the space inside, and treat radius and height apart when they change by different amounts.",
  whyItMatters:
    "Eleven questions in the bank, nine EASY and two MODERATE, seven of them from the 2025 shifts. The answer is always a comparison (a multiple, a percentage change or a ratio), never a size in cm³, so the actual measurements never need working out. These are the quickest marks in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslm3sc-same",
      name: "Every length scaled by the same factor",
      intuition:
        "Make a ball twice as wide and every patch of its skin is twice as long and twice as wide, so four times the area. Its inside is twice as long, wide and deep, so eight times the volume. That holds for any solid whose every length grows together.",
      definition:
        "- If every length is multiplied by \\(k\\), every area is multiplied by \\(k^2\\) and every volume by \\(k^3\\).\n" +
        "- A percentage change is a factor: up 20% is \\(\\times 1.2\\), down 10% is \\(\\times 0.9\\). Square or cube the factor, then turn it back into a percentage.\n" +
        "- **Fast route** for a square: an \\(x\\%\\) rise in length gives an area rise of \\(x + x + \\frac{x \\times x}{100}\\) percent. For a cube apply the same step again: 10% gives 21%, then \\(21 + 10 + 2.1 = 33.1\\%\\).\n" +
        "- **Backwards**: an area factor of 1.44 means a length factor of \\(\\sqrt{1.44} = 1.2\\); a volume factor of 64 means a length factor of 4.\n" +
        "- A cone cut parallel to its base leaves a small cone at the tip that is the same shape. If its height is a fraction \\(f\\) of the whole height, its volume is \\(f^3\\) of the whole cone.\n" +
        "- \"Becomes 4 times\" is an increase of 3 times, that is 300%.",
      formula: {
        label: "Same factor on every length",
        latex: "\\frac{S_2}{S_1} = k^2 \\qquad \\frac{V_2}{V_1} = k^3 \\qquad x\\% \\text{ then } y\\% = x + y + \\frac{xy}{100}",
      },
      authoredExample: {
        prompt: "The radius of a sphere is increased by 40%. By what percentage do its surface area and its volume increase?",
        steps: [
          "The length factor is 1.4.",
          "Surface: \\(1.4^2 = 1.96\\), a rise of 96%.",
          "Volume: \\(1.4^3 = 2.744\\), a rise of 174.4%.",
        ],
        answer: "96% and 174.4%",
      },
      selfCheckExample: {
        prompt: "The volume of a sphere becomes 27 times what it was. How many times its old surface area is the new surface area?",
        steps: ["\\(k^3 = 27\\), so \\(k = 3\\).", "Surface factor \\(= k^2 = 9\\)."],
        answer: "9 times",
      },
      practiceSet: [
        {
          prompt: "The radius of a sphere is reduced by 10%. By what percentage does its volume decrease?",
          answer: "27.1%",
          method: "\\(0.9^3 = 0.729\\).",
        },
        { prompt: "Every edge of a cube is halved. What fraction of the old volume is the new volume?", answer: "1/8" },
        {
          prompt: "A cone 15 cm high is cut parallel to its base 5 cm below the apex. What fraction of the cone's volume is the small cone at the top?",
          answer: "1/27",
          method: "\\(\\left(\\frac{5}{15}\\right)^3\\).",
        },
        {
          prompt: "The surface area of a sphere increases by 21%. By what percentage does its radius increase?",
          answer: "10%",
          method: "\\(\\sqrt{1.21} = 1.1\\).",
        },
      ],
      pyqExampleId: "dc1aba45-eb45-4170-9876-61bf3deb6287",
      traps: [
        {
          title: "Multiplying the percentage by three",
          body:
            "A 10% rise in radius is not a 30% rise in volume. Cube the factor: \\(1.1^3 = 1.331\\), a 33.1% rise.",
        },
        {
          title: "Halving the length does not halve the volume",
          body:
            "Half the diameter gives \\(\\frac{1}{8}\\) of the volume, a fall of 87.5%. The options print 50% for the student who forgets to cube.",
        },
        {
          title: "Times or increase",
          body:
            "If a surface becomes 4 times as large, it has increased by 3 times its old value, which is 300%, not 400%.",
        },
        {
          title: "Cutting at a fraction from the wrong end",
          body:
            "The small cone's fraction is its height over the whole height, measured from the apex. A cut 5 cm above the base of a 15 cm cone leaves a tip 10 cm high, so \\(\\left(\\frac{2}{3}\\right)^3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3sc-mixed",
      name: "Radius and height changed by different factors",
      intuition:
        "A cylinder's or a cone's volume follows radius × radius × height, so the radius counts twice and the height once. Change them by different amounts and you multiply the factors the same way.",
      definition:
        "- Cylinder and cone volumes go with \\(r^2 h\\): radius \\(\\times p\\) and height \\(\\times q\\) give volume \\(\\times p^2 q\\).\n" +
        "- A cylinder's curved surface goes with \\(r h\\) (radius once), and a cone's curved surface with \\(r l\\).\n" +
        "- **Comparing two solids**: write both formulas, cancel what they share (\\(\\pi\\), \\(\\frac{1}{3}\\)), and put in the ratios. Two cones give \\(V_1 : V_2 = r_1^2 h_1 : r_2^2 h_2\\).\n" +
        "- \"Twice the diameter\" is twice the radius.\n" +
        "- **Fast route**: turn percentages into factors before multiplying, and keep fractions as fractions: \\(\\left(\\frac{3}{4}\\right)^2 \\times \\frac{5}{4} = \\frac{45}{64}\\) is quicker than decimals.\n" +
        "- If two solids have equal volumes, \\(r^2 h\\) is equal, so the heights are in the inverse ratio of the squared radii.",
      formula: {
        label: "Different factors",
        latex: "V \\propto r^2 h \\qquad S_{\\text{curved, cyl}} \\propto r h \\qquad \\frac{V_1}{V_2} = \\frac{r_1^2 h_1}{r_2^2 h_2}",
      },
      authoredExample: {
        prompt: "Two cylinders have radii in the ratio 2 : 3 and heights in the ratio 5 : 4. Find the ratio of their volumes.",
        steps: [
          "Volume goes with \\(r^2 h\\).",
          "\\(2^2 \\times 5 : 3^2 \\times 4 = 20 : 36\\).",
          "Simplify: \\(5 : 9\\).",
        ],
        answer: "5 : 9",
      },
      selfCheckExample: {
        prompt: "The radius of a cone is halved and its height is tripled. By what percentage does its volume change?",
        steps: ["Factor \\(= \\left(\\frac{1}{2}\\right)^2 \\times 3 = \\frac{3}{4}\\).", "\\(\\frac{3}{4}\\) of the old volume is a fall of 25%."],
        answer: "A 25% decrease",
      },
      practiceSet: [
        {
          prompt: "The radius of a cylinder is increased by 20% and its height is decreased by 20%. Find the percentage change in its volume.",
          answer: "A 15.2% increase",
          method: "\\(1.44 \\times 0.8 = 1.152\\).",
        },
        {
          prompt: "Two cones have equal volumes and their radii are in the ratio 2 : 1. Find the ratio of their heights.",
          answer: "1 : 4",
        },
        {
          prompt: "Two cylinders have radii in the ratio 1 : 2 and heights in the ratio 3 : 1. Find the ratio of their curved surface areas.",
          answer: "3 : 2",
          method: "\\(1 \\times 3 : 2 \\times 1\\).",
        },
        {
          prompt: "The radius of a cylinder is doubled and its height is halved. How many times its old volume is the new volume?",
          answer: "2",
        },
      ],
      pyqExampleId: "6de1ff6d-4cc4-4c1c-93b7-e29aa9b709b6",
      traps: [
        {
          title: "Squaring the height",
          body:
            "Only the radius is squared in \\(\\pi r^2 h\\). Height up 10% with the radius unchanged multiplies the volume by 1.1, not by \\(1.1^2 = 1.21\\).",
        },
        {
          title: "Using r²h for the curved surface",
          body:
            "A cylinder's curved surface is \\(2\\pi r h\\), with the radius once. A ratio of curved surfaces is a ratio of \\(r h\\), not of \\(r^2 h\\).",
        },
        {
          title: "Turning the ratio round",
          body:
            "Keep the solids in the order the question names them. If it asks for the smaller one as a percentage of the larger, put the smaller on top.",
        },
      ],
    },
  ],
};
