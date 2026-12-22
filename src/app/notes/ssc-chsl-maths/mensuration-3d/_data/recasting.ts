import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_M3_RECASTING_NOTE: SubtopicNote = {
  subtopicName: "Melting, Recasting and Displaced Water",
  title: "Melting, Recasting and Displaced Water",
  oneLineDefinition:
    "Metal poured into new moulds keeps every cubic centimetre it had, and a solid dropped into a jar lifts exactly its own volume of water, so each question is one equation between two volumes.",
  whyItMatters:
    "Nine questions in the bank, four EASY, four MODERATE and the chapter's only HARD question, five of them from the 2025 shifts. Every one is a single equation, volume before equals volume after, so the skill is writing the right two volumes and cancelling π and the fractions before you multiply anything out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslm3re-recast",
      name: "Counting the pieces a melted solid makes",
      intuition:
        "Melt a lump of metal and pour it into moulds: no metal is gained or lost, so the moulds hold exactly what the lump held. Only the shape and the surface change.",
      definition:
        "- **Number of pieces** \\(= \\frac{\\text{volume of the big solid}}{\\text{volume of one piece}}\\). Write both volumes and cancel before you multiply.\n" +
        "- **Same shape, big into small** (sphere into spheres, cube into cubes): the count is \\(\\left(\\frac{R}{r}\\right)^3\\). A diameter ratio gives the same answer.\n" +
        "- A hemisphere is half a sphere, so a sphere makes \\(2\\left(\\frac{R}{r}\\right)^3\\) hemispheres of radius \\(r\\).\n" +
        "- **Several melted into one**: add the volumes. Cubes of edges \\(a\\), \\(b\\), \\(c\\) make one cube of edge \\(\\sqrt[3]{a^3 + b^3 + c^3}\\).\n" +
        "- **Into a different shape** (sphere into a cylinder or a wire): set the two volumes equal and solve for the unknown length.\n" +
        "- A **hollow bowl** of outer radius \\(R\\) and inner radius \\(r\\) uses \\(\\frac{2}{3}\\pi(R^3 - r^3)\\) of metal.\n" +
        "- Volume is kept; **surface is not**. Many small pieces have more surface between them than the one big solid.",
      formula: {
        label: "Recasting",
        latex:
          "n = \\frac{V_{\\text{big}}}{V_{\\text{piece}}} \\qquad n_{\\text{same shape}} = \\left(\\frac{R}{r}\\right)^3 \\qquad a_{\\text{new}} = \\sqrt[3]{a^3 + b^3 + c^3} \\qquad V_{\\text{bowl}} = \\frac{2}{3}\\pi(R^3 - r^3)",
      },
      authoredExample: {
        prompt: "A metal cube of edge 10 cm is melted and recast into small cubes of edge 2 cm. How many small cubes are made?",
        steps: [
          "Same shape, so the count is the cube of the edge ratio.",
          "\\(\\left(\\frac{10}{2}\\right)^3 = 5^3 = 125\\).",
          "Check: \\(\\frac{1000}{8} = 125\\).",
        ],
        answer: "125",
      },
      selfCheckExample: {
        prompt: "Three metal cubes of edges 1 cm, 6 cm and 8 cm are melted into one cube. Find the edge of the new cube.",
        steps: ["Total volume \\(= 1 + 216 + 512 = 729\\ \\text{cm}^3\\).", "Edge \\(= \\sqrt[3]{729} = 9\\) cm."],
        answer: "9 cm",
      },
      practiceSet: [
        { prompt: "A metal sphere of radius 9 cm is recast into spheres of radius 3 cm. How many are made?", answer: "27" },
        {
          prompt: "A metal sphere of radius 6 cm is recast into a cylinder of radius 4 cm. Find the height of the cylinder.",
          answer: "18 cm",
          method: "\\(\\frac{4}{3} \\times 216 = 16h\\), so \\(h = 18\\).",
        },
        {
          prompt: "A cone of radius 6 cm and height 10 cm is melted into a cylinder of the same radius. Find the height of the cylinder.",
          answer: "10/3 cm, about 3.33 cm",
          method: "The cone is one third of the cylinder on its base with its height.",
        },
        {
          prompt: "A metal sphere of radius 4 cm is recast into hemispheres of radius 2 cm. How many hemispheres are made?",
          answer: "16",
          method: "\\(2 \\times 2^3\\).",
        },
      ],
      pyqExampleId: "20574b8a-0159-46ef-a2f1-c39c1831d0bb",
      traps: [
        {
          title: "Dividing the radii",
          body:
            "A sphere of radius 9 recast into spheres of radius 3 gives 27 spheres, not 3. Volume follows the cube of the radius.",
        },
        {
          title: "Counting hemispheres as spheres",
          body: "A hemisphere holds half a sphere's metal, so the same lump makes twice as many hemispheres as spheres of that radius.",
        },
        {
          title: "Shell metal is not the cube of the thickness",
          body:
            "A bowl 1 cm thick with outer radius 8 cm uses \\(\\frac{2}{3}\\pi(8^3 - 7^3)\\), not \\(\\frac{2}{3}\\pi \\times 1^3\\). Subtract the two cubes.",
        },
        {
          title: "Expecting the surface to stay the same",
          body:
            "Only the volume is kept when metal is recast. The pieces together have a larger surface than the solid they came from.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3re-water",
      name: "How far the water climbs",
      intuition:
        "Drop a stone into a glass and the water climbs, because the stone takes up room the water had. The extra water height across the glass's floor is exactly the stone's volume.",
      definition:
        "- A solid fully under water pushes up a volume of water equal to its own volume.\n" +
        "- **Rise in level** \\(= \\frac{\\text{volume of the solid}}{\\text{floor area of the container}}\\). For a cylindrical jar the floor is \\(\\pi R^2\\); for a tank it is length \\(\\times\\) breadth.\n" +
        "- Going back, the solid's volume is floor area \\(\\times\\) rise, so a sphere's radius comes from \\(\\frac{4}{3}\\pi r^3 = \\pi R^2 \\times \\text{rise}\\).\n" +
        "- Several equal objects: their total volume makes the rise, so one object's volume is the total divided by how many.\n" +
        "- **Filling a tank**: time \\(=\\) volume \\(\\div\\) rate; change \\(\\text{m}^3\\) to litres (\\(\\times 1000\\)) and hours to minutes (\\(\\times 60\\)) first.\n" +
        "- **Fast route**: with a sphere in a cylinder, \\(\\pi\\) cancels at once: rise \\(= \\frac{4r^3}{3R^2}\\).",
      formula: {
        label: "Displacement",
        latex: "\\text{rise} = \\frac{V_{\\text{solid}}}{A_{\\text{floor}}} \\qquad \\text{sphere in a cylinder: } \\text{rise} = \\frac{4r^3}{3R^2}",
      },
      authoredExample: {
        prompt: "A rectangular tank with a floor 20 cm by 15 cm holds water. A stone of volume 900 cm³ sinks to the bottom and is fully covered. By how much does the water rise?",
        steps: [
          "Floor area \\(= 20 \\times 15 = 300\\ \\text{cm}^2\\).",
          "Rise \\(= \\frac{900}{300} = 3\\) cm.",
        ],
        answer: "3 cm",
      },
      selfCheckExample: {
        prompt: "An iron ball of radius 2 cm is dropped into a cylindrical jar of radius 4 cm and is fully covered by the water. By how much does the level rise?",
        steps: ["Rise \\(= \\frac{4 \\times 2^3}{3 \\times 4^2} = \\frac{32}{48}\\).", "\\(= \\frac{2}{3}\\) cm."],
        answer: "2/3 cm, about 0.67 cm",
      },
      practiceSet: [
        {
          prompt: "Water in a cylindrical jar of radius 10 cm rises by 2 cm when a stone sinks in it. Find the stone's volume, in terms of π.",
          answer: "200π cm³",
        },
        {
          prompt: "A tank 1.2 m long, 1 m wide and 0.5 m deep fills at 10 litres a minute. How long does it take to fill?",
          answer: "60 minutes",
          method: "\\(0.6\\ \\text{m}^3 = 600\\) litres.",
        },
        {
          prompt: "Fifty equal balls dropped into a cylindrical jar of radius 5 cm raise the water by 2 cm. Find the volume of one ball, in terms of π.",
          answer: "π cm³",
          method: "\\(\\frac{25\\pi \\times 2}{50}\\).",
        },
      ],
      pyqExampleId: "5f643a0a-b2b6-40fb-93e0-f9c458dff614",
      traps: [
        {
          title: "Dividing by the solid's own base",
          body:
            "The rise spreads over the container's floor, so divide by the container's floor area, not by any area of the solid.",
        },
        {
          title: "Giving the new level instead of the rise",
          body:
            "If the water stood at 10 cm and rises 2 cm, the rise is 2 cm and the new level is 12 cm. Read which one the question asks for.",
        },
      ],
    },
  ],
};
