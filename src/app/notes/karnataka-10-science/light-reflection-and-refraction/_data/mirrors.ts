import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LR_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Spherical Mirrors and Image Formation",
  title: "Laws of Reflection and Images in Spherical Mirrors",
  oneLineDefinition:
    "Light obeys the two laws of reflection at every mirror; a concave mirror converges light and can form real or virtual images depending on where the object stands, while a convex mirror diverges light and always forms a small, erect, virtual image.",
  whyItMatters:
    "3 questions. In 2024 the paper asked the two laws of reflection with two differences between concave and convex mirrors. A 2025 MCQ asked where convex mirrors are used, and in 2026 a ray diagram asked the image of an object placed at C of a concave mirror.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktslr-reflection-laws",
      name: "Laws of reflection; concave and convex mirrors",
      intuition:
        "A mirror sends light back like a ball bouncing off a wall: it leaves at the same angle it came in. A curved mirror is just a lot of tiny flat mirrors, each obeying that rule.",
      definition:
        "- **First law:** the angle of incidence is equal to the angle of reflection.\n" +
        "- **Second law:** the incident ray, the normal to the mirror at the point of incidence and the reflected ray all lie in the same plane.\n" +
        "- The laws hold for every reflecting surface, flat or curved.\n" +
        "- **Concave mirror:** reflecting surface curved **inwards** (towards the centre of the sphere). **Convex mirror:** reflecting surface curved **outwards**.\n" +
        "- **Terms:** pole P (centre of the mirror's surface), centre of curvature C, radius of curvature R, principal axis, principal focus F, focal length f. For small mirrors, \\(R = 2f\\).",
      table: {
        columns: ["Point", "Concave mirror", "Convex mirror"],
        rows: [
          { cells: ["Reflecting surface", "Curved inwards", "Curved outwards"] },
          { cells: ["Parallel rays after reflection", "Converge at F, in front", "Appear to diverge from F, behind"] },
          { cells: ["Images", "Real and inverted, or virtual and erect (object between P and F)", "Always virtual, erect and diminished"] },
          { cells: ["Focus", "Real, in front of the mirror", "Virtual, behind the mirror"] },
        ],
      },
      practiceSet: [
        { prompt: "A ray strikes a plane mirror at an angle of incidence of 35°. What is the angle of reflection?", answer: "35°" },
        { prompt: "How is the radius of curvature of a small spherical mirror related to its focal length?", answer: "R = 2f" },
        { prompt: "Which mirror has its principal focus behind it?", answer: "The convex mirror" },
      ],
      pyqExampleId: "696fe619-00d7-4536-b3e9-4953a08de660",
      traps: [
        {
          title: "Only one law written",
          body: "When the paper asks the laws of reflection, write both. The second law, that the three lines lie in one plane, is the one most often left out.",
        },
        {
          title: "Angles measured from the mirror",
          body: "The angles of incidence and reflection are measured from the normal, not from the mirror surface.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslr-concave-images",
      name: "Where a concave mirror forms its image",
      intuition:
        "Walk an object towards a concave mirror from far away. The image starts as a tiny dot at F and grows as it moves out to C, then past C to infinity. Once the object crosses F, the image jumps behind the mirror and turns upright.",
      definition:
        "- Use any **two** of these rays from the top of the object; the image is where they meet:\n" +
        "- (1) A ray **parallel** to the principal axis passes **through F** after reflection.\n" +
        "- (2) A ray **through F** comes back **parallel** to the principal axis.\n" +
        "- (3) A ray **through C** returns along the **same path**.\n" +
        "- (4) A ray hitting the **pole** obliquely reflects at an equal angle on the other side of the axis.\n" +
        "- Draw arrows on every ray, and show the virtual parts of rays as dotted lines.",
      table: {
        columns: ["Object at", "Image at", "Size", "Nature"],
        rows: [
          { cells: ["Infinity", "F", "Highly diminished, point-sized", "Real, inverted"] },
          { cells: ["Beyond C", "Between F and C", "Diminished", "Real, inverted"] },
          { cells: ["C", "C", "Same size", "Real, inverted"] },
          { cells: ["Between C and F", "Beyond C", "Enlarged", "Real, inverted"] },
          { cells: ["F", "Infinity", "Highly enlarged", "Real, inverted"] },
          { cells: ["Between P and F", "Behind the mirror", "Enlarged", "Virtual, erect"] },
        ],
      },
      practiceSet: [
        { prompt: "Where must an object stand in front of a concave mirror to get an enlarged, erect image?", answer: "Between the pole P and the focus F" },
        { prompt: "An object is placed beyond C of a concave mirror. Where is the image formed?", answer: "Between F and C, real, inverted and diminished" },
        { prompt: "How does a ray through the centre of curvature come back after reflection?", answer: "Along the same path" },
      ],
      pyqExampleId: "68cb7896-3dc7-47cb-9a1d-308002302517",
      traps: [
        {
          title: "A ray diagram with no arrows",
          body: "Marks go to arrows showing the direction of light, labels P, F and C, and the image drawn with its head where the rays meet. A bare sketch loses most of them.",
        },
        {
          title: "Object at C confused with object at F",
          body: "At C the image is also at C, real, inverted and of the same size. At F the reflected rays are parallel and the image is at infinity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslr-mirror-uses",
      name: "Uses of concave and convex mirrors",
      intuition:
        "Pick the mirror by the image you need. Want a strong parallel beam or a large face? Concave. Want to see a wide area behind you, the right way up? Convex.",
      definition:
        "- **Concave mirrors:** torches, search-lights and vehicle headlights (a strong parallel beam), shaving mirrors (a larger image of the face), dentists' mirrors (large images of teeth), and large mirrors in solar furnaces (to concentrate sunlight).\n" +
        "- **Convex mirrors:** rear-view (wing) mirrors of vehicles. They always give an erect, though diminished, image and have a **wider field of view** because they curve outwards.",
      table: {
        columns: ["Use", "Mirror", "Why"],
        rows: [
          { cells: ["Headlights, torches, search-lights", "Concave", "Bulb at F gives a powerful parallel beam"] },
          { cells: ["Shaving and dentists' mirrors", "Concave", "Object between P and F gives an enlarged, erect image"] },
          { cells: ["Solar furnaces", "Concave", "Concentrates sunlight to produce heat"] },
          { cells: ["Rear-view mirrors of vehicles", "Convex", "Erect image and a wide field of view"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do dentists use concave mirrors?", answer: "To see large images of the teeth" },
        { prompt: "Where is the bulb placed in a vehicle headlight with a concave mirror?", answer: "At the principal focus, to give a parallel beam" },
        { prompt: "Which mirror is used to concentrate sunlight in a solar furnace?", answer: "A large concave mirror" },
      ],
      pyqExampleId: "7b236029-a759-490c-89cd-c726db7a5750",
      traps: [
        {
          title: "Shaving mirror taken as convex",
          body: "A shaving mirror makes the face look bigger, which only a concave mirror can do (face between P and F). A convex mirror always makes things look smaller.",
        },
        {
          title: "Only 'it makes things small' given for the rear-view mirror",
          body: "Give both reasons: the image is always erect, and the mirror has a wide field of view, so the driver sees a large area behind.",
        },
      ],
    },
  ],
};
