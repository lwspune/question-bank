import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_LC_SHADOWS_NOTE: SubtopicNote = {
  subtopicName: "Light and Shadow",
  title: "Light and Shadow",
  oneLineDefinition:
    "Where a shadow falls, how big and what shape it is, and which faces of an object or scene are lit for a given light source.",
  whyItMatters:
    "This page has 16 questions, from 2015 to 2026, 13 of them MODERATE. Nearly every one falls to a quick sketch of a few rays, so practise drawing them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucklc-shadow-geometry",
      name: "Shadow size and shape",
      intuition:
        "A shadow is where light does not reach. Draw straight rays from the light past the edges of the object; where they hit the ground or wall marks the edge of the shadow.",
      definition:
        "- **Sunlight:** rays are parallel. Objects of equal height throw shadows of equal length, all pointing the same way. A flat shape parallel to the ground throws a shadow of the same size and shape.\n" +
        "- **A lamp (point source):** rays spread out. The closer an object is to the lamp (and the farther from the screen), the bigger its shadow.\n" +
        "- **Similar triangles:** for a lamp at height H, an object of height h at distance d throws a shadow whose tip is at d times H divided by (H minus h) from the lamp's foot.\n" +
        "- **Solids:** a cylinder's flat top throws a long rounded shadow; a cone or pyramid narrows to its apex's shadow; a sphere throws an ellipse stretched along the rays when light is slanted.\n" +
        "- **Sun angle:** at 45 degrees, a shadow is as long as the object is tall.",
      table: {
        columns: ["Light", "Rays", "Shadow size"],
        rows: [
          { cells: ["Sun", "Parallel", "Fixed by height and sun angle"] },
          { cells: ["Lamp", "Spreading from a point", "Grows as object nears the lamp"] },
          { cells: ["Sun at 45 degrees", "Parallel", "Length equals height"] },
        ],
      },
      selfCheckExample: {
        prompt: "A puppet 10 cm from a lamp throws a shadow on a screen 40 cm from the lamp. How many times taller than the puppet is the shadow?",
        steps: ["Rays spread from the lamp, so size grows with distance from it.", "Shadow distance over puppet distance: 40 / 10."],
        answer: "4 times",
      },
      practiceSet: [
        { prompt: "A cube and a pyramid of equal height stand in sunlight. Which shadow reaches farther?", answer: "They reach equally far" },
        { prompt: "A puppet moves toward the screen. What happens to its shadow?", answer: "It gets smaller and sharper" },
        { prompt: "At a 45 degree sun, how long is a 2 m pole's shadow?", answer: "2 m" },
      ],
      pyqExampleId: "99b0ef4b-7515-4fc4-8680-10e0b84e915f",
      traps: [
        {
          title: "Sun or lamp",
          body: "Parallel sunlight and a spreading lamp give different shadows. Decide which source the question has before sketching.",
        },
        {
          title: "Order along an edge",
          body: "A shadow may be stretched or squashed, but features along an edge keep their order and relative size.",
        },
        {
          title: "The top casts the tip",
          body: "The tip of a shadow comes from the highest point of the object along the rays, such as a pyramid's apex.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucklc-light-direction",
      name: "Lighting a scene",
      intuition:
        "A surface is lit only if it faces the light. Find where the light is, then for every face ask: does it point toward the light or away? The faces pointing away are dark, and shadows fall on the far side.",
      definition:
        "- **Light from below (a torch under the chin):** lights downward-facing surfaces (under the nose, chin, brows) and throws shadows upward: an eerie look.\n" +
        "- **Light from above:** lights tops of heads, shoulders and upper surfaces; short shadows fall close underneath.\n" +
        "- **Backlight:** the faces toward the viewer are dark against a bright sky.\n" +
        "- **The Sun's path in India:** east in the morning, high near noon, west in the evening; shadows point away from it and are longest when it is low.\n" +
        "- **Eclipses:** a lunar eclipse is Sun, Earth, Moon in a line (Earth's shadow on the Moon); a solar eclipse is Sun, Moon, Earth.\n" +
        "- **A tilted beam:** a beam aimed down at a fixed angle lands lower on a wall the farther the wall is.",
      table: {
        columns: ["Light position", "Lit surfaces", "Shadows"],
        rows: [
          { cells: ["Below", "Undersides", "Upward"] },
          { cells: ["Above", "Tops", "Short, underneath"] },
          { cells: ["Behind", "Edges only", "Toward the viewer"] },
          { cells: ["Low morning sun in the east", "East faces", "Long, pointing west"] },
        ],
      },
      selfCheckExample: {
        prompt: "At 7 am in India you stand facing north. On which side of you does your shadow fall?",
        steps: ["At 7 am the Sun is low in the east.", "The shadow points away from it, to the west.", "Facing north, west is on your left."],
        answer: "To your left, long",
      },
      practiceSet: [
        { prompt: "In a lunar eclipse, which body is in the middle?", answer: "The Earth" },
        { prompt: "A torch held below a face lights which surfaces?", answer: "The undersides: chin, nose, below the eyes" },
        { prompt: "When are shadows longest?", answer: "When the Sun is low, morning or evening" },
      ],
      pyqExampleId: "cea4ce3f-1bf3-4b31-87bf-ed840dd63b8e",
      traps: [
        {
          title: "One light, one direction",
          body: "With a single source, every shadow in the scene points the same way. An option with shadows in two directions is wrong.",
        },
        {
          title: "Faces away are dark",
          body: "A building front lit while the light is behind it is a common wrong option. Check each face against the light.",
        },
        {
          title: "Closer looks thicker",
          body: "Equal rings or objects look bigger and thicker the nearer they are to the viewer; use that to rank distance.",
        },
      ],
    },
  ],
};
