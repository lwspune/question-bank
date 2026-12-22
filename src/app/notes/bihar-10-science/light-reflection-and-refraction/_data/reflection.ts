import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LR_REFLECTION_NOTE: SubtopicNote = {
  subtopicName: "Reflection of Light",
  title: "Light in Straight Lines and the Laws of Reflection",
  oneLineDefinition:
    "Light travels in straight lines in one medium, and when it bounces off a mirror the angle of reflection equals the angle of incidence, with the incident ray, the normal and the reflected ray in one plane.",
  whyItMatters:
    "6 questions, all MCQs. In 2025 the paper asked how light rays travel and what a group of rays is called. In 2026 it set four: the nature of a plane mirror's image, what a pin hole camera makes, the angle of reflection for a ray falling at 45°, and the law that makes the two angles equal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslr-ray-path",
      name: "Rays, beams and the straight path of light",
      intuition:
        "Watch sunlight come through a small gap in a curtain on a dusty morning. The bright streak is perfectly straight. That straight streak is what a ray means, and it explains why shadows have sharp edges and why a pin hole camera works.",
      definition:
        "- In one uniform medium (air, water, glass) light travels in a **straight line**.\n" +
        "- A **ray** is the straight line along which light travels, drawn with an arrow to show its direction.\n" +
        "- A group (bundle) of rays is a **beam of light**. A beam may be **parallel**, **converging** (rays coming together) or **diverging** (rays spreading out).\n" +
        "- Because light goes straight, a small source of light gives an opaque object a **sharp shadow**.\n" +
        "- **Pin hole camera:** light from each point of an object passes straight through a tiny hole and lands on a screen behind it. It forms an **image** (not a shadow) that is **real and inverted**.\n" +
        "- An **image** shows the object's own shape and colours; a **shadow** is only a dark patch where light is blocked.",
      authoredExample: {
        prompt: "A small torch bulb shines on a cricket ball held in front of a wall. A dark patch with sharp edges forms on the wall. What does this show about light? Give the reason.",
        steps: [
          "The ball is opaque: it does not let light pass through it.",
          "Light from the bulb that misses the ball goes straight on to the wall.",
          "Light cannot curve round the ball to fill the space behind it, so that patch stays dark with sharp edges.",
        ],
        answer: "Light travels in a straight line; that is why an opaque object casts a sharp shadow",
      },
      selfCheckExample: {
        prompt: "A pin hole camera is pointed at a candle whose flame points upwards. Which way does the flame point on the screen of the camera, and why?",
        steps: [
          "Light from the top of the flame goes straight through the hole and carries on downwards to the bottom of the screen.",
          "Light from the bottom of the candle goes straight through the hole to the top of the screen.",
          "So top and bottom swap.",
        ],
        answer: "Downwards: the image is inverted, because light travels in straight lines through the hole",
      },
      practiceSet: [
        { prompt: "What is a beam of light?", answer: "A group (bundle) of rays of light" },
        { prompt: "Name the three kinds of beam of light.", answer: "Parallel, converging and diverging" },
        { prompt: "Is the image on the screen of a pin hole camera real or virtual?", answer: "Real, because it can be caught on the screen; it is also inverted" },
      ],
      pyqExampleId: "6c6ea815-0f50-44cc-b639-a216d9aabd6b",
      traps: [
        {
          title: "Calling the pin hole picture a shadow",
          body: "A shadow is only dark; the pin hole camera shows the object's shape and colours upside down. It forms an image, and that image is real and inverted.",
        },
        {
          title: "One ray called a beam",
          body: "A ray is a single straight path. A beam is many rays together. When an MCQ offers both names for a group of rays, a group is a beam.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btslr-bounce-laws",
      name: "The two laws of reflection and the plane mirror image",
      intuition:
        "Throw a ball at a smooth wall at a slant and it comes off at the same slant on the other side. Light does the same at a mirror. The line standing straight up from the mirror, the normal, is the referee: both angles are measured from it.",
      definition:
        "- **Reflection:** light falling on a smooth, shiny surface is sent back into the same medium.\n" +
        "- **Normal:** the line at 90° to the mirror at the point of incidence. The **angle of incidence (i)** is between the incident ray and the normal; the **angle of reflection (r)** is between the reflected ray and the normal.\n" +
        "- **Law (i):** the angle of incidence **is equal to** the angle of reflection.\n" +
        "- **Law (ii):** the incident ray, the normal at the point of incidence and the reflected ray **all lie in the same plane**.\n" +
        "- Both laws hold for **every** reflecting surface, plane or spherical.\n" +
        "- **Plane mirror image:** **virtual** (it cannot be caught on a screen) and **erect**, the **same size** as the object, as far **behind** the mirror as the object is in front, and **laterally inverted**.",
      formula: {
        label: "Law of reflection",
        latex: "\\angle i = \\angle r",
      },
      authoredExample: {
        prompt: "A ray of light falls on a plane mirror making an angle of 25° with the mirror's surface. Find the angle of reflection and the angle between the incident ray and the reflected ray.",
        steps: [
          "Angles are measured from the normal, which is at 90° to the mirror.",
          "Angle of incidence \\(i = 90^\\circ - 25^\\circ = 65^\\circ\\).",
          "By the law of reflection, \\(r = i = 65^\\circ\\).",
          "Angle between the two rays \\(= i + r = 65^\\circ + 65^\\circ = 130^\\circ\\).",
        ],
        answer: "Angle of reflection 65°; angle between the rays 130°",
      },
      selfCheckExample: {
        prompt: "The incident ray and the reflected ray at a plane mirror are 110° apart. Find the angle of reflection.",
        steps: [
          "Since \\(i = r\\), the normal cuts the 110° exactly in half.",
          "\\(r = \\dfrac{110^\\circ}{2} = 55^\\circ\\).",
        ],
        answer: "55°",
      },
      practiceSet: [
        { prompt: "A girl stands 3 m in front of a plane mirror. How far is her image from her?", answer: "6 m (the image is 3 m behind the mirror)" },
        { prompt: "Can the image formed by a plane mirror be taken on a screen? Why?", answer: "No: it is a virtual image, the reflected rays only seem to come from behind the mirror" },
        { prompt: "Write the law of reflection about the plane of the rays.", answer: "The incident ray, the normal at the point of incidence and the reflected ray all lie in the same plane" },
      ],
      pyqExampleId: "5285a651-ec62-44b2-b02a-739937e55be7",
      traps: [
        {
          title: "Taking the angle from the mirror's surface",
          body: "The angle of incidence is measured from the normal. If the question gives the angle with the surface, subtract it from 90° first.",
        },
        {
          title: "Arguing about which law is first",
          body: "NCERT lists the equal angles as law (i) and the one-plane rule as law (ii); some books number them the other way. In a written answer, write each law out in full words and the numbering cannot cost you a mark.",
        },
        {
          title: "Snell's law in a reflection MCQ",
          body: "Snell's law is about refraction (bending into a new medium). The rule that the angle of incidence equals the angle of reflection is the law of reflection.",
        },
      ],
    },
  ],
};
