import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_QR_VOLUME_NOTE: SubtopicNote = {
  subtopicName: "Volume and Capacity",
  title: "Volume and Capacity",
  oneLineDefinition:
    "Volumes of boxes, cylinders, cones and spheres, how many pieces fit in a container, and what happens to a water level when things are put in or poured out.",
  whyItMatters:
    "This page has 14 questions, from 2016 to 2026, 13 of them MODERATE. They mix a formula with one practical twist: a piece that does not fit, a block that floats, a jug that can only measure so much.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucaqr-volume-fit",
      name: "Volumes and fitting pieces",
      intuition:
        "Volume tells you an upper limit on how many pieces fit; the shape tells you whether that limit is reachable. Check both: divide volumes, then try an actual layout.",
      definition:
        "- **Formulas:** cuboid l times b times h; cylinder πr²h; cone one third πr²h; sphere four thirds πr³; hemisphere two thirds πr³.\n" +
        "- **Cube facts:** edge a, face diagonal a√2, space diagonal a√3.\n" +
        "- **Fitting:** the number of pieces is at most total volume divided by piece volume, and only reaches it if the sides divide evenly. Otherwise count along each edge and multiply.\n" +
        "- **Cutting into equal parts:** the number of parts and each part's volume multiply to the whole.\n" +
        "- **Stacks of cups:** a stack is the height of one cup plus the rim step for each extra cup.\n" +
        "- **A box under a dome:** the corner farthest from the centre touches the dome; its distance from the centre is the radius.",
      table: {
        columns: ["Solid", "Volume"],
        rows: [
          { cells: ["Cuboid", "l times b times h"] },
          { cells: ["Cylinder", "πr²h"] },
          { cells: ["Cone", "One third πr²h"] },
          { cells: ["Sphere", "Four thirds πr³"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many 2 by 2 by 2 cm cubes fit in a box 6 by 4 by 5 cm?",
        steps: ["Along each edge: 6/2 = 3, 4/2 = 2, 5/2 = 2 whole.", "3 times 2 times 2."],
        answer: "12 (not 15, which the volumes alone suggest)",
      },
      practiceSet: [
        { prompt: "Space diagonal of a cube of edge 2?", answer: "2√3, about 3.46" },
        { prompt: "A cone and a cylinder share a base and height. Ratio of their volumes?", answer: "1 : 3" },
        { prompt: "Volume of a sphere of radius 3 (in terms of π)?", answer: "36π" },
      ],
      pyqExampleId: "de577e8d-da17-4bfb-9767-033200457a9c",
      traps: [
        {
          title: "Volume is only a ceiling",
          body: "Dividing volumes gives the most that could fit. If the lengths do not divide evenly, fewer actually fit.",
        },
        {
          title: "Diameter or radius",
          body: "A sphere or cylinder is often given by its diameter. Halve it before using the formula.",
        },
        {
          title: "Which diagonal",
          body: "A cube's face diagonal is a√2 and its space diagonal a√3. Use the one that matches the contact.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucaqr-liquids",
      name: "Water levels and measuring",
      intuition:
        "Water in a container only cares about how much space is free. Anything sunk into it takes up its own volume and pushes the level up; tilting or turning the container moves the water but keeps its volume.",
      definition:
        "- **Rise in level:** the volume sunk below the surface divided by the container's base area.\n" +
        "- **Floating and sinking:** a fully sunk object adds its whole volume; an object that soaks up water adds less.\n" +
        "- **Turning a container:** the water's volume stays the same; find its new height from the new base.\n" +
        "- **Moulds:** the same liquid fills any mould of equal volume.\n" +
        "- **Measuring with jugs:** with no marks, pour from one jug to another until one is full or the other empty; list the contents after each pour.\n" +
        "- **Lathe and blade profiles:** a turned solid's volume comes from the area cut away times the circle it sweeps.",
      table: {
        columns: ["Situation", "Rule"],
        rows: [
          { cells: ["Object sunk in water", "Level rises by volume over base area"] },
          { cells: ["Container turned", "Volume same, height from new base"] },
          { cells: ["Unmarked jugs", "Pour until full or empty, list each state"] },
          { cells: ["Same liquid, new mould", "Same volume"] },
        ],
      },
      selfCheckExample: {
        prompt: "A tank with base 20 by 10 cm holds water. A 10 cm cube is sunk fully. How much does the level rise?",
        steps: ["Cube volume 1000 cubic cm.", "Base area 200 square cm: 1000 / 200."],
        answer: "5 cm",
      },
      practiceSet: [
        { prompt: "With an 8 L jug full and empty 5 L and 3 L jugs, what is the first pour?", answer: "Fill the 5 L from the 8 L" },
        { prompt: "A 2 by 2 by 3 container holds water 1 deep standing on a 2 by 2 base. How deep when it lies on a 2 by 3 face?", answer: "About 0.67" },
        { prompt: "Does turning a sealed bottle change the volume of water in it?", answer: "No" },
      ],
      pyqExampleId: "d1150376-ddba-43c0-8466-e14aee74f64b",
      traps: [
        {
          title: "Only the sunk part counts",
          body: "A floating object raises the level only by the volume below the surface.",
        },
        {
          title: "Overflow",
          body: "The level cannot rise above the rim. Check whether water spills before using the full rise.",
        },
        {
          title: "Lists for jug puzzles",
          body: "Writing the three jug contents after each pour stops you repeating a state or skipping a step.",
        },
      ],
    },
  ],
};
