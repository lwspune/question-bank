import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_HS_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Patterns of Settlements",
  title: "Patterns of Settlements: Linear, Radial, Circular and More",
  oneLineDefinition:
    "The six settlement patterns in the book, linear, rectangular, patternless, radial, circular and triangular, how to draw each and what shapes them.",
  whyItMatters:
    "Nine questions, five from board papers: draw a linear (2024, 2026), circular or triangular (2025) settlement, and distinguish triangular from circular (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscghs-pattern-shapes",
      name: "The six patterns and how to draw them",
      intuition:
        "Houses line up along whatever they depend on: a road, a lake, a temple or the meeting point of two rivers. That line or centre gives the pattern its shape.",
      definition:
        "- **Linear:** along a **road, railway, canal or river**, in a straight line or following its shape.\n" +
        "- **Rectangular:** houses in **parallel straight lines**; planned cities may take this shape.\n" +
        "- **Patternless:** **haphazard** growth as population increases; houses built where space allows.\n" +
        "- **Radial:** around a **central object** (a temple, a market, a road junction) that drives the growth around it.\n" +
        "- **Circular:** around a **lake**; houses closely spaced because water is available.\n" +
        "- **Triangular:** at the **confluence of two rivers or roads**, or along a sea coast; can grow on all three sides.",
      table: {
        columns: ["Pattern", "Grows along or around", "Draw"],
        rows: [
          { cells: ["Linear", "Road, railway, canal or river", "A line with houses in a row on both sides"], pyqExampleId: "41c21a8b-7b0e-4ec1-89b2-c51e613c25a4" },
          { cells: ["Rectangular", "Parallel streets", "Houses in parallel rows"] },
          { cells: ["Patternless", "Wherever space is free", "Houses scattered without order"] },
          { cells: ["Radial", "A central object", "A centre with roads and houses spreading outward"] },
          { cells: ["Circular", "A lake", "A lake with houses in a ring around it"], pyqExampleId: "b42daa69-9285-442b-9460-289110c14966" },
          { cells: ["Triangular", "Confluence of two rivers or roads", "Two lines meeting, houses filling the angle"], pyqExampleId: "b89a0ae4-1b74-4052-b358-ae1d7013aebc" },
        ],
      },
      pyqExampleId: "ccd2f315-1542-4f02-a238-347fc27f37f5",
      selfCheckExample: {
        prompt: "Houses have grown in a ring around a village tank. Name the pattern and the reason.",
        steps: ["The houses surround a water body.", "Water availability draws houses close to it."],
        answer: "A circular pattern, because of the water in the tank.",
      },
      practiceSet: [
        { prompt: "Which pattern do planned cities often take?", answer: "Rectangular (or linear)" },
        { prompt: "Where is a triangular settlement found?", answer: "At the confluence of two rivers or roads, or along a sea coast" },
        { prompt: "What is the difference between radial and circular patterns?", answer: "Radial grows around a central object; circular grows around a lake" },
      ],
      traps: [
        {
          title: "Radial is not circular",
          body: "**Radial** spreads outward from a **central object** like a temple or junction. **Circular** rings a **lake**. Name the centre to show which one you mean.",
        },
        {
          title: "Label the feature, not just the houses",
          body: "A pattern diagram must label the **road, river, lake or centre** that shapes it, plus a title and a key. Houses alone do not show the pattern.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscghs-pattern-factors",
      name: "What shapes a pattern",
      intuition:
        "A pattern is decided by the land and by what the village depends on: water, routes, defence and the space left to build.",
      definition:
        "A **settlement pattern** is the **spatial arrangement** of settlements within an area. Patterns develop because of:\n\n" +
        "- **Water sources:** a lake gives a circular pattern; a river or canal a linear one.\n" +
        "- **Transport routes:** a road or railway gives a linear pattern; a junction a radial or triangular one.\n" +
        "- **Relief:** a river confluence or a coast gives a triangular pattern.\n" +
        "- **A central object:** a temple or market gives a radial pattern.\n" +
        "- **Planning:** gives rectangular shapes; unplanned growth of population gives a patternless one.",
      table: {
        columns: ["Factor", "Pattern it produces"],
        rows: [
          { cells: ["Road, railway, river", "Linear"] },
          { cells: ["Lake", "Circular"] },
          { cells: ["Central temple or market", "Radial"] },
          { cells: ["Confluence of rivers or roads", "Triangular"] },
          { cells: ["Town planning", "Rectangular"] },
        ],
      },
      pyqExampleId: "5801b9b9-607c-49f7-8b38-d215b7baf2d2",
      selfCheckExample: {
        prompt: "A town grows where two highways meet and spreads into the angle between them. Which pattern is this?",
        steps: ["Two routes meet at a point.", "Houses fill the space between them on three sides."],
        answer: "A triangular pattern.",
      },
      practiceSet: [
        { prompt: "What is meant by settlement pattern?", answer: "The spatial arrangement of settlements within an area" },
      ],
      traps: [
        {
          title: "Each pattern needs its example factor",
          body: "In 'factors responsible for patterns', pair each factor with the pattern it creates. A list of factors with no patterns is half an answer.",
        },
      ],
    },
  ],
};
