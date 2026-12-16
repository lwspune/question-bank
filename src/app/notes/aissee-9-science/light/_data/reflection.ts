import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_LI_REFLECTION_NOTE: SubtopicNote = {
  subtopicName: "Mirrors, Lenses and the Eye",
  title: "Mirrors, Lenses and the Eye",
  oneLineDefinition:
    "A plane mirror makes a virtual, same-size image as far behind it as the object is in front, a concave mirror can make an enlarged image, and the eye sees with its iris, lens and retina.",
  whyItMatters:
    "All eleven questions of the chapter are on this page: 6 EASY, 4 MODERATE and 1 HARD. Five are on reflection and the plane mirror (two distances to the image, the kind of image, a ray on a mirror and seeing a hole by reflection), three on concave mirrors and lenses, and three on the eye and on opaque, transparent and translucent objects.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9lire-plane",
      name: "Reflection and the plane mirror",
      intuition:
        "Stand in front of a bathroom mirror and step back: your image steps back too, by the same amount. The image seems to stand behind the glass exactly as far as you stand in front of it. So the gap between you and your image is always twice your distance from the mirror.",
      definition:
        "- **Laws of reflection:** the **angle of incidence equals the angle of reflection**, both measured from the **normal** (the line at 90° to the mirror). The incident ray, the reflected ray and the normal lie in one plane.\n" +
        "- A ray that falls **along the normal** (at 90° to the mirror) has an angle of incidence of **0°** and goes **straight back**.\n" +
        "- A **plane mirror** forms an image that is **virtual** (cannot be caught on a screen), **upright**, the **same size** as the object, and as far **behind** the mirror as the object is in front.\n" +
        "- The image is **laterally inverted**: your right hand looks like a left hand.\n" +
        "- **Distance from you to your image = 2 × your distance from the mirror.**",
      formula: {
        label: "Distance to the image in a plane mirror",
        latex: "\\text{object to image} = 2 \\times \\text{object to mirror}",
        symbols: [
          { symbol: "object to mirror", meaning: "how far the object stands in front of the mirror" },
          { symbol: "object to image", meaning: "how far the object is from its own image" },
        ],
      },
      authoredExample: {
        prompt: "A girl stands 6 m in front of a plane mirror and then walks 2 m towards it. How far is she now from her image?",
        steps: [
          "After walking she is \\(6 - 2 = 4\\) m from the mirror.",
          "Her image is 4 m behind the mirror.",
          "Distance to the image \\(= 4 + 4 = 8\\) m.",
        ],
        answer: "8 m",
      },
      selfCheckExample: {
        prompt: "A ray of light falls on a plane mirror with an angle of incidence of 35°. What is the angle of reflection?",
        steps: ["The angle of reflection always equals the angle of incidence."],
        answer: "35°",
      },
      practiceSet: [
        { prompt: "A boy stands 3 m in front of a plane mirror. How far behind the mirror is his image?", answer: "3 m" },
        { prompt: "A man stands 8 m in front of a plane mirror. How far must he walk towards it to be 6 m from his image?", answer: "He must be 3 m from the mirror, so he walks 8 − 3 = 5 m" },
        { prompt: "A ray falls on a plane mirror along the normal. What is its angle of reflection?", answer: "0°; it goes straight back" },
        { prompt: "Can the image in a plane mirror be caught on a screen?", answer: "No, it is a virtual image" },
      ],
      pyqExampleId: "a98d7679-a659-4050-b0ca-1a800e1da4d9",
      traps: [
        {
          title: "Distance to the mirror is not distance to the image",
          body: "The image is behind the mirror, so the gap between a person and the image is twice the gap between the person and the mirror.",
        },
        {
          title: "Angles are measured from the normal",
          body: "The angle of incidence is the angle between the ray and the normal, not between the ray and the mirror. A ray along the normal has an angle of 0°, not 90°.",
        },
        {
          title: "A plane mirror image is virtual and same size",
          body: "It is not real and not enlarged. It is virtual, upright, the same size as the object and as far behind the mirror as the object is in front.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9lire-curved",
      name: "Concave and convex mirrors and lenses",
      intuition:
        "The inside of a shiny steel spoon is a concave mirror: hold it very close to your nose and the nose looks huge. The back of the spoon is a convex mirror: your face looks small, but you see more around it. Lenses bend light in the same two ways.",
      definition:
        "- A **concave mirror** curves inwards. With the object **very close** to it, it forms an **enlarged, upright, virtual** image. Farther away, it forms a real, upside-down image.\n" +
        "- A **convex mirror** bulges outwards. It always forms a **smaller, upright, virtual** image and shows a **wide area**.\n" +
        "- A **convex lens** is thicker in the middle. Held close to a small object, it gives an **enlarged** image, so it is used as a **magnifying glass**.\n" +
        "- A **concave lens** is thinner in the middle. It always forms a **smaller, upright, virtual** image on the same side as the object. As the object comes **closer** to the lens, the image also moves **closer to the lens** and grows.",
      table: {
        columns: ["Mirror or lens", "Image", "Used in"],
        rows: [
          { cells: ["Concave mirror", "enlarged when the object is very close", "dentist's mirror, shaving mirror, torch and headlight reflectors"] },
          { cells: ["Convex mirror", "always smaller and upright, wide view", "rear-view mirror of vehicles"] },
          { cells: ["Plane mirror", "same size, upright, virtual", "looking glass at home"] },
          { cells: ["Convex lens", "enlarged when the object is close", "magnifying glass"] },
          { cells: ["Concave lens", "always smaller, upright, virtual", "spectacles for people who cannot see far objects clearly"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which mirror is fitted on the side of a car so that the driver can see a wide area behind?",
        steps: ["Only a convex mirror shows a wide area, with small upright images."],
        answer: "A convex mirror",
      },
      practiceSet: [
        { prompt: "Which mirror can form an enlarged image of a face held close to it?", answer: "A concave mirror" },
        { prompt: "Which lens is used as a magnifying glass?", answer: "A convex lens" },
        { prompt: "Does a convex mirror ever form an image larger than the object?", answer: "No, its image is always smaller" },
        { prompt: "An object moves closer to a concave lens. Does its image move towards the lens or away from it?", answer: "Towards the lens" },
      ],
      pyqExampleId: "f2ef3ab5-473e-4a3a-8635-16ee924ad065",
      traps: [
        {
          title: "Concave enlarges, convex shrinks",
          body: "Only a concave mirror can show a larger image of a person standing close. A convex mirror always shows a smaller image and a plane mirror a same-size one.",
        },
        {
          title: "A dentist's tool is a mirror",
          body: "The dentist sees an enlarged image of a tooth in a small concave mirror, not in a lens.",
        },
        {
          title: "Concave lens image moves with the object",
          body: "A concave lens keeps its image between the lens and its focus. As the object comes closer, the image comes closer to the lens too.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9lire-eye",
      name: "The eye, and objects that let light through",
      intuition:
        "Look at a friend's eye: the coloured ring is the iris and the black dot in its middle is the pupil, a hole that lets light in. Behind it a lens throws the picture onto the retina at the back. Things around us differ too: glass lets light through, a wall stops it, and butter paper lets a little through.",
      definition:
        "- **Cornea:** the clear front window of the eye.\n" +
        "- **Iris:** the coloured part behind the cornea. It **gives the eye its colour** and controls the size of the pupil.\n" +
        "- **Pupil:** the opening in the iris that lets light in. It becomes small in bright light and large in dim light.\n" +
        "- **Lens:** focuses light onto the **retina**, the screen at the back of the eye.\n" +
        "- **Persistence of vision:** an image stays on the retina for about **1/16 of a second** after the object is gone. This is why a film of still pictures looks like smooth motion.\n" +
        "- **Opaque** objects do not let light pass. **Transparent** objects let light pass and we see clearly through them. **Translucent** objects let light pass only partly.",
      table: {
        columns: ["Word", "Meaning", "Example"],
        rows: [
          { cells: ["Iris", "coloured part, controls the pupil", "gives brown, black or blue eyes"] },
          { cells: ["Retina", "screen at the back of the eye", "the image forms here"] },
          { cells: ["Opaque", "lets no light through", "wood, a brick wall"] },
          { cells: ["Transparent", "lets light through, see clearly", "clear glass, clean water"] },
          { cells: ["Translucent", "lets light through partly", "butter paper, frosted glass"] },
        ],
      },
      selfCheckExample: {
        prompt: "Frosted glass lets some light through but we cannot see clearly through it. What kind of object is it?",
        steps: ["Light passes only partly, so it is translucent."],
        answer: "Translucent",
      },
      practiceSet: [
        { prompt: "For how long does an image stay on the retina after the object is removed?", answer: "About 1/16 of a second" },
        { prompt: "Which part of the eye controls the size of the pupil?", answer: "The iris" },
        { prompt: "On which part of the eye is the image formed?", answer: "The retina" },
        { prompt: "Is a wooden door opaque, transparent or translucent?", answer: "Opaque" },
      ],
      pyqExampleId: "4123451a-cbb0-495d-a770-8356854deef3",
      traps: [
        {
          title: "Iris and pupil",
          body: "The iris is the coloured ring. The pupil is the dark hole in its middle and has no colour of its own.",
        },
        {
          title: "Translucent is not transparent",
          body: "Transparent objects let us see clearly through them. Translucent objects let only some light through, so things behind them look blurred.",
        },
        {
          title: "One sixteenth, not one sixtieth",
          body: "Persistence of vision lasts about 1/16 of a second. Fractions like 1/60 or 1/6 are wrong.",
        },
      ],
    },
  ],
};
