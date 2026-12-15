import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PA_ASSEMBLY_NOTE: SubtopicNote = {
  subtopicName: "Assembling Flat Pieces",
  title: "Assembling Flat Pieces",
  oneLineDefinition:
    "Which shapes a set of flat pieces can make, which pieces rebuild a shape, and which jigsaw pieces lock together.",
  whyItMatters:
    "This page has 23 questions, from 2015 to 2026, 11 of them HARD. Most options fail a quick count of pieces or area before any fitting is needed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpa-tangrams",
      name: "Tangrams and sets of pieces",
      intuition:
        "A set of pieces can make only shapes with the same total area, using every piece exactly once. Count the pieces each option needs before trying to fit them.",
      definition:
        "- **The tangram:** a square cut into seven pieces: two large triangles, one medium triangle, two small triangles, one square and one parallelogram.\n" +
        "- **Use every piece once:** a silhouette that needs three small triangles, or leaves one piece out, is impossible.\n" +
        "- **Area first:** the pieces' areas must add up to the target's area. Use a unit square grid to count.\n" +
        "- **Flipping:** if flipping is not allowed, the parallelogram can appear only one way round, since its mirror image is different.\n" +
        "- **Grid pieces:** with pieces drawn on squares, count squares; if a board needs 30 and the pieces give 25, the missing piece has 5.\n" +
        "- **Regular polygons:** an n-sided regular polygon splits into n − 2 triangles from one corner.",
      table: {
        columns: ["Tangram piece", "Area (square = 1)"],
        rows: [
          { cells: ["Large triangle (2)", "2 each"] },
          { cells: ["Medium triangle", "1"] },
          { cells: ["Small triangle (2)", "1/2 each"] },
          { cells: ["Square", "1"] },
          { cells: ["Parallelogram", "1"] },
        ],
      },
      selfCheckExample: {
        prompt: "A shape made of tangram pieces needs one square, two large triangles and three small triangles. Can one tangram set make it?",
        steps: ["A set has only two small triangles."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "What is the total area of a tangram set, with the small square as 1?", answer: "8" },
        { prompt: "Pieces have areas 4, 3, 5 and 4 squares. Can they make a 4 by 4 square?", answer: "Yes by area (16), if the shapes fit" },
        { prompt: "Flipping is not allowed. Which tangram piece's facing matters?", answer: "The parallelogram" },
      ],
      pyqExampleId: "2eddf199-316e-4556-9612-2f05f37c1103",
      traps: [
        {
          title: "Counting by look",
          body: "Silhouettes hide piece edges. Split the outline into pieces and count each kind against the set.",
        },
        {
          title: "Leaving a piece out",
          body: "\"Using all the pieces\" means none left over. A shape that fits with one spare piece is wrong.",
        },
        {
          title: "Mirror pieces",
          body: "When flipping is not allowed, a parallelogram or an L can only face one way. Check its direction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpa-jigsaw-edges",
      name: "Jigsaw edges and fitting pieces",
      intuition:
        "Jigsaw pieces lock only where a knob meets a socket of the same size, at the same place along the edge. Follow the edges round, and a piece that cannot meet its neighbour is out.",
      definition:
        "- **Knobs and sockets:** every knob must meet a socket of the same shape at the same distance along the edge.\n" +
        "- **Rings of four:** four pieces meeting at a centre, each turned 90 degrees, must lock one into the next all the way round.\n" +
        "- **Straight edges:** pieces with a straight edge sit on the border; corner pieces have two.\n" +
        "- **Profiles:** a shape that fits against another, with no gaps, has every bulge matching a hollow.\n" +
        "- **Polygons from pieces:** the turn at each corner of a regular polygon is 360 degrees divided by its number of sides.",
      table: {
        columns: ["Check", "What rules a piece out"],
        rows: [
          { cells: ["Knob and socket", "A knob with no matching socket"] },
          { cells: ["Position along the edge", "Knob and socket at different distances"] },
          { cells: ["Count", "More knobs than sockets in a closed ring"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a ring of four pieces, each has one knob on its left edge and one socket on its right edge, at the same spot. Do four copies lock into a ring?",
        steps: ["Each piece's left knob meets the next piece's right socket.", "Going round, every knob meets a socket."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "A closed ring has 3 knobs and 2 sockets on the joining edges. Can it close?", answer: "No" },
        { prompt: "How many straight edges does a corner piece have?", answer: "2" },
        { prompt: "Each corner of a regular polygon turns the edge by 60 degrees. How many sides?", answer: "6" },
      ],
      pyqExampleId: "b6469a78-0a61-44e0-b385-d1946ed6d963",
      traps: [
        {
          title: "Size of the knob",
          body: "A knob and a socket in the same place still fail if one is bigger. Compare shape as well as position.",
        },
        {
          title: "Turning pieces",
          body: "Turning a piece moves its knobs to other edges. Follow which edge each knob lands on.",
        },
        {
          title: "Questions asking what does NOT fit",
          body: "Read the question twice: several ask which piece will not fit. Mark the options that do, then pick the rest.",
        },
      ],
    },
  ],
};
