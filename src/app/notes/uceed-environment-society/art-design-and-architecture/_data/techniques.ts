import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_AD_TECHNIQUES_NOTE: SubtopicNote = {
  subtopicName: "Visual Principles, Techniques and Film",
  title: "Visual Principles, Techniques and Film",
  oneLineDefinition:
    "How paints and prints look, the principles behind patterns and perception (symmetry, tessellation, Gestalt), and the basics of animation and film.",
  whyItMatters:
    "This page has 10 questions, from 2015 to 2026, 4 of them EASY and 6 MODERATE. They show an image and ask what medium, pattern or principle it uses, so learn to read the image, not only the term.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucead-media-printmaking",
      name: "Painting media and printmaking",
      intuition:
        "Every medium leaves its own marks: how transparent the colour is, whether the paper shows through, how thick the paint sits. Printmaking terms name how a print is made.",
      definition:
        "- **Watercolour:** transparent washes; colours bleed into each other at wet edges; the white of the paper is the lightest tone.\n" +
        "- **Crayon** (wax): waxy strokes with grainy gaps where the paper's texture shows through.\n" +
        "- **Pastel:** soft, chalky powder colour that smudges and blends.\n" +
        "- **Acrylic:** quick-drying, flat, bright, opaque layers.\n" +
        "- **Oil paint:** slow-drying, thick and blended, with visible brush texture and a rich shine.\n" +
        "- **Tempera:** egg-based paint, matt, fine and precise strokes; the medium of early icons.\n" +
        "- **Printmaking:** **serigraphy** = screen printing through a mesh stencil; **lithography** = printing from a flat stone or plate, since grease and water repel each other; **etching** = acid bites lines into a metal plate; **woodcut** and **linocut** = the parts left uncut print. **Cartography** is map-making, not a print method.",
      table: {
        columns: ["Medium or method", "Tell-tale sign"],
        rows: [
          { cells: ["Watercolour", "Transparent washes, colours bleed"] },
          { cells: ["Crayon", "Waxy strokes, paper grain shows"] },
          { cells: ["Acrylic", "Flat, bright, opaque layers"] },
          { cells: ["Oil paint", "Thick, blended, visible brush texture"] },
          { cells: ["Serigraphy", "Screen printing through a mesh"] },
          { cells: ["Etching", "Acid-bitten lines in a metal plate"] },
        ],
      },
      selfCheckExample: {
        prompt: "A picture has soft, chalky colour that has been smudged with a finger at the edges. Which medium is it most likely?",
        steps: ["Chalky powder colour that smudges and blends is pastel."],
        answer: "Pastel",
      },
      practiceSet: [
        { prompt: "Which print method uses acid on a metal plate?", answer: "Etching" },
        { prompt: "What is serigraphy?", answer: "Screen printing" },
        { prompt: "Which paint is egg-based?", answer: "Tempera" },
      ],
      pyqExampleId: "49ed73bf-3b95-474f-a38e-1c8fe9d036f9",
      traps: [
        {
          title: "Cartography is maps",
          body: "Cartography sounds technical, but it is map-making. It is not a printmaking term like lithography or etching.",
        },
        {
          title: "Acrylic is flat, oil is thick",
          body: "Both are opaque. Acrylic dries fast into flat, even colour; oil stays wet longer and keeps thick, blended strokes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucead-visual-principles",
      name: "Pattern, perception and Gestalt",
      intuition:
        "Designers name the order they see in a pattern (symmetry, repetition, tessellation, fractal) and the way the eye groups shapes (the Gestalt principles). A question shows the picture and asks which one is at work, often more than one.",
      definition:
        "- **Symmetry:** **reflective** (mirror halves), **radial** (parts repeating around a centre, like petals), **rotational** (a shape turned around a centre), **translational** (a shape slid along a line).\n" +
        "- **Tessellation:** identical tiles fitting together with **no gaps and no overlaps**. M. C. Escher made birds, fish and lizards tessellate.\n" +
        "- **Fractal:** a shape made of smaller copies of itself, like the **Sierpinski triangle** or a fern.\n" +
        "- **Fibonacci series:** 1, 1, 2, 3, 5, 8, ...; it appears in sunflower seed spirals and the golden spiral.\n" +
        "- **Gestalt principles:** **figure and ground** (a shape and its background can swap roles, as in the vase-or-two-faces picture); **closure** (the eye completes a shape whose outline has gaps); **proximity** (things close together are read as a group); **similarity** (alike things group); **continuity** (the eye follows a smooth line or curve).\n" +
        "- **Perspective:** far things look smaller; parallel lines meet at a vanishing point.",
      table: {
        columns: ["Principle", "What you see"],
        rows: [
          { cells: ["Radial symmetry", "Parts repeat around a centre"] },
          { cells: ["Tessellation", "Tiles with no gaps, no overlaps"] },
          { cells: ["Fractal", "Smaller copies of the whole"] },
          { cells: ["Figure and ground", "Shape and background swap roles"] },
          { cells: ["Closure", "The eye fills in a broken outline"] },
          { cells: ["Proximity", "Close things read as one group"] },
        ],
      },
      selfCheckExample: {
        prompt: "A logo shows a circle drawn as a ring of separate short dashes, yet everyone reads it as one circle. Name two Gestalt principles at work.",
        steps: [
          "The eye completes the gaps between the dashes into a whole outline: closure.",
          "The dashes sit close together in one ring and are read as one group: proximity.",
        ],
        answer: "Closure and proximity",
      },
      practiceSet: [
        { prompt: "What is a tessellation?", answer: "Tiles that fit together with no gaps and no overlaps" },
        { prompt: "The Sierpinski triangle is an example of what?", answer: "A fractal" },
        { prompt: "Which Gestalt principle explains the vase-or-two-faces picture?", answer: "Figure and ground" },
      ],
      pyqExampleId: "ae73ddc1-c06b-45fd-a71a-e48c5a7a9158",
      traps: [
        {
          title: "Escher does both",
          body: "Escher's interlocking birds are a tessellation and, where light and dark birds swap roles, figure and ground too. In a multiple-select, mark both.",
        },
        {
          title: "Radial is not rotational",
          body: "Radial symmetry has parts spreading out from a centre like petals; rotational repetition turns one shape around a centre. Read the picture before the word.",
        },
        {
          title: "More than one principle",
          body: "A single illusion often uses closure, proximity and continuity together. Check each option against the picture instead of stopping at the first that fits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucead-film-animation",
      name: "Animation principles and film",
      intuition:
        "Animators follow a set of principles that make drawn movement feel alive, and film is sorted into genres by its look and story. A few names from Indian film history are asked as facts.",
      definition:
        "- **Disney's twelve principles of animation** include **squash and stretch** (a ball flattens on impact and stretches as it speeds), **anticipation** (a small wind-up before an action), **follow-through**, **slow in and slow out**, **arcs**, **exaggeration** and **timing**.\n" +
        "- **Posing:** a good pose reads clearly as a **silhouette** (arms and hands outside the body outline) and avoids **mirroring** (left and right sides doing the same thing), which looks stiff.\n" +
        "- **Genres:** animation, adventure, documentary (real people and events), science fiction, **film noir** (black and white, hard shadows, crime and mystery), war, comedy, drama, thriller.\n" +
        "- **Indian film firsts:** **Raja Harishchandra** (1913, Dadasaheb Phalke) was the first Indian feature film; **Alam Ara** (1931) the first Indian talkie; **Bhanu Athaiya** won India's first Oscar (costume design, *Gandhi*, 1983); **Satyajit Ray** received an honorary Oscar in 1992; **A. R. Rahman** and **Resul Pookutty** won in 2009.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Squash and stretch", "Shape flattens on impact, stretches with speed"] },
          { cells: ["Anticipation", "A small wind-up before the action"] },
          { cells: ["Silhouette", "A pose that reads from its outline"] },
          { cells: ["Mirroring", "Left and right doing the same, looks stiff"] },
          { cells: ["Film noir", "Black and white, hard shadows, crime"] },
        ],
      },
      selfCheckExample: {
        prompt: "Before a cartoon character jumps, the animator draws it crouching low for a moment. Which principle is this?",
        steps: ["A small preparatory movement before the main action is anticipation."],
        answer: "Anticipation",
      },
      practiceSet: [
        { prompt: "Who won India's first Academy Award?", answer: "Bhanu Athaiya, for costume design in Gandhi (1983)" },
        { prompt: "Which animation principle makes a bouncing ball flatten at impact?", answer: "Squash and stretch" },
        { prompt: "Which was the first Indian talkie?", answer: "Alam Ara (1931)" },
      ],
      pyqExampleId: "7929c81d-13bd-4fac-bc3d-aede5c9272e8",
      traps: [
        {
          title: "Honorary is later",
          body: "Satyajit Ray's Oscar was an honorary award in 1992, nine years after Bhanu Athaiya's. She was the first Indian to win one.",
        },
        {
          title: "Mirrored poses look stiff",
          body: "A symmetrical pose with hands tucked inside the body is the weakest. Animators break the symmetry and push the hands out where the outline shows them.",
        },
        {
          title: "The full name",
          body: "The principle is squash and stretch. An option saying only stretching or distortion is not the named principle.",
        },
      ],
    },
  ],
};
