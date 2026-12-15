import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MR_VIEWS_NOTE: SubtopicNote = {
  subtopicName: "Views and Viewpoints",
  title: "Views and Viewpoints",
  oneLineDefinition:
    "Top, front and side views of solids, which shapes pass through which openings, and what a scene looks like from someone else's position.",
  whyItMatters:
    "This page has 29 questions, from 2015 to 2026, 21 of them HARD, the largest page in the chapter. Each view keeps two dimensions and loses the third; knowing which one is lost is the whole skill.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmr-three-views",
      name: "Top, front and side views",
      intuition:
        "A top view is what you see looking straight down: it shows width and depth but not height. A front view shows width and height; a side view shows depth and height. Each edge you would see becomes a line.",
      definition:
        "- **What each view keeps:** top view keeps width and depth; front view keeps width and height; side view keeps depth and height.\n" +
        "- **Taller parts on top:** in a top view, the edge of a taller part runs unbroken over a lower one.\n" +
        "- **Lines in a view:** every edge, and every change of surface direction, draws a line; a smooth curved surface draws only its outline.\n" +
        "- **Hidden lines:** edges behind the visible surface do not show in a plain view.\n" +
        "- **Several objects, same views:** different solids can share a top and front view; check the side view or the question's options.\n" +
        "- **Perspective views:** near parts look larger; allow for this when turning a perspective drawing into a true top view.\n" +
        "- **Shadows:** light at 45 degrees casts a shadow as long as the object is tall, in the direction the light travels.",
      table: {
        columns: ["View", "Shows", "Loses"],
        rows: [
          { cells: ["Top", "Width and depth", "Height"] },
          { cells: ["Front", "Width and height", "Depth"] },
          { cells: ["Side", "Depth and height", "Width"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cylinder stands upright on a table. What are its top view and front view?",
        steps: ["Looking down, you see the circular top.", "From the front, you see width and height: a rectangle."],
        answer: "Top: a circle. Front: a rectangle",
      },
      practiceSet: [
        { prompt: "Top view of a cone standing on its base?", answer: "A circle with a dot at the centre" },
        { prompt: "Front view of a square pyramid, a face towards you?", answer: "A triangle" },
        { prompt: "Which view shows an object's height?", answer: "Front and side views" },
      ],
      pyqExampleId: "c198de4c-2e19-43e4-a8cd-dd275b94d36c",
      traps: [
        {
          title: "Mixing up views",
          body: "Front and side views look alike for many solids. Use the arrow or label to fix which way you are looking.",
        },
        {
          title: "Perspective distortion",
          body: "In a perspective drawing, near parts look longer. True lengths in a top view are not what the drawing shows.",
        },
        {
          title: "Missing lines",
          body: "An option missing a line where two surfaces meet is wrong. Every visible edge must appear.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmr-passing-through",
      name: "Passing through openings and fitting parts",
      intuition:
        "A solid passes through an opening if one of its views, in some direction, fits inside the opening's shape. A plug fits a socket only as the socket's mirror image, since you face them from opposite sides.",
      definition:
        "- **Pass through:** the solid passes if, turned the right way, its outline in the direction of travel fits the hole.\n" +
        "- **One view is enough:** a cylinder passes a circle end on, and a rectangle side on.\n" +
        "- **Plugs and sockets:** seen from its pin side, a plug is the mirror image of the socket it fits; it may also be turned.\n" +
        "- **Moulds:** a mould is the inside-out shape of what it makes; every bump on the object is a hollow in the mould.\n" +
        "- **Missing parts:** to find an erased part (a mug's handle), match where it joins the body and how it curves in both views.",
      table: {
        columns: ["Solid", "Openings it can pass"],
        rows: [
          { cells: ["Cylinder", "Circle (end on), rectangle (side on)"] },
          { cells: ["Cone", "Circle (point first), triangle (side on)"] },
          { cells: ["Cube", "Square"] },
        ],
      },
      selfCheckExample: {
        prompt: "A triangular prism (triangle ends, rectangular sides) is pushed through a wall. Which hole shapes can it pass?",
        steps: ["End on, its outline is the triangle.", "Side on, its outline is a rectangle."],
        answer: "A triangle and a rectangle of the right sizes",
      },
      practiceSet: [
        { prompt: "Can a sphere pass through a square hole of side equal to its diameter?", answer: "Yes" },
        { prompt: "Seen from the pin side, how does a plug relate to its socket?", answer: "Mirror image" },
        { prompt: "What does a bump on a cake become in its mould?", answer: "A hollow" },
      ],
      pyqExampleId: "7e4680a0-9765-4511-9a17-bf1769ed37ca",
      traps: [
        {
          title: "Forgetting the mirror",
          body: "A plug faces the socket from the other side. Compare the socket with the plug's mirror image.",
        },
        {
          title: "One direction only",
          body: "A solid may fail one way and pass another. Try every direction it could travel.",
        },
        {
          title: "Size as well as shape",
          body: "The outline must fit inside the hole, not just have the same shape.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmr-viewpoints",
      name: "Seeing from someone else's position",
      intuition:
        "Put yourself where the viewer stands: their height, their position and the way they face. Near things look large and cover far things; things to their left are on the left of their picture.",
      definition:
        "- **Height of the eye:** a low viewer (an ant) sees objects from below their edges; a tall one (a giant) looks down on rooftops.\n" +
        "- **Facing direction:** what is on the viewer's right appears on the right of their view, even if it is on your left.\n" +
        "- **Near and far:** nearer objects look larger and overlap those behind them.\n" +
        "- **Same camera, different places:** with no zoom, a building looks bigger from closer and shows the sides that face the camera.\n" +
        "- **Profiles:** a person seen from the side shows the depth of their pose, not its width.\n" +
        "- **On a curve:** a passenger sees other coaches of their own train only from a window on the inside of the curve.",
      table: {
        columns: ["Viewer", "What changes"],
        rows: [
          { cells: ["Low (ant)", "Sees undersides, near things very large"] },
          { cells: ["High (giant, drone)", "Sees tops, little of the sides"] },
          { cells: ["Behind someone", "Their left and right match yours"] },
          { cells: ["Facing someone", "Their left is on your right"] },
        ],
      },
      selfCheckExample: {
        prompt: "You face a friend. They raise their right hand. On which side of your view is it?",
        steps: ["Facing each other, left and right are swapped."],
        answer: "On your left",
      },
      practiceSet: [
        { prompt: "You stand behind a player. They kick with their left foot. Which side of your view?", answer: "Left" },
        { prompt: "From a drone directly above, what do you see of a house?", answer: "Mainly its roof" },
        { prompt: "Two equal boxes, one nearer the viewer. Which looks larger?", answer: "The nearer one" },
      ],
      pyqExampleId: "8f114086-e142-4054-a469-0f7f75221a91",
      traps: [
        {
          title: "Your view, not theirs",
          body: "It is easy to describe the scene as you see it. Turn to face the viewer's way before choosing.",
        },
        {
          title: "Overlap order",
          body: "What is nearer to the viewer covers what is behind. Check which object is in front in each option.",
        },
        {
          title: "Eye height",
          body: "A low viewpoint changes which surfaces show. An option showing the top of a low object is from too high.",
        },
      ],
    },
  ],
};
