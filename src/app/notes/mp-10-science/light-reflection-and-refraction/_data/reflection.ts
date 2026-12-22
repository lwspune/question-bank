import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LR_REFLECTION_NOTE: SubtopicNote = {
  subtopicName: "Reflection of Light",
  title: "Reflection of Light and Its Two Laws",
  oneLineDefinition:
    "We see an object when the light it reflects reaches our eyes; a mirror reflects light so that the angle of reflection equals the angle of incidence, with both rays and the normal in one plane.",
  whyItMatters:
    "4 questions, in every year but 2025. The board asked for the laws of reflection twice (2024 and 2026), the angle of reflection for a ray at 30° on a plane mirror (2023), and a one-word blank on what lets us see objects (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslr-reflection-laws",
      name: "Seeing by reflected light, and the laws of reflection",
      intuition:
        "In a dark room you see nothing. Switch on a lamp and the light falls on things, bounces off them and enters your eyes. A mirror is a surface so smooth and shiny that it sends the light back in one neat direction, and that bounce follows two simple rules.",
      definition:
        "- We can see an object only in the presence of **light**: the object **reflects** the light falling on it, and that light reaching our eyes lets us see it.\n" +
        "- **Normal:** the line drawn at 90° to the mirror at the point where the ray strikes it. Both angles are measured from the normal.\n" +
        "- **First law:** the **angle of incidence is equal to the angle of reflection**.\n" +
        "- **Second law:** the **incident ray, the normal** at the point of incidence **and the reflected ray all lie in the same plane**.\n" +
        "- These laws hold for **every** reflecting surface, plane or curved.\n" +
        "- A **plane mirror** gives an image that is **virtual and erect**, the **same size** as the object, as far **behind** the mirror as the object is in front, and **laterally inverted** (left and right swapped).",
      formula: {
        label: "First law of reflection",
        latex: "\\angle i = \\angle r",
      },
      authoredExample: {
        prompt: "A ray of light strikes a plane mirror making an angle of 35° with the surface of the mirror. Find the angle of incidence and the angle of reflection.",
        steps: [
          "Angles are measured from the normal, and the normal is at 90° to the mirror.",
          "Angle of incidence \\(= 90^\\circ - 35^\\circ = 55^\\circ\\).",
          "By the first law, angle of reflection = angle of incidence \\(= 55^\\circ\\).",
        ],
        answer: "Angle of incidence 55°, angle of reflection 55°",
      },
      selfCheckExample: {
        prompt: "The angle between the incident ray and the reflected ray at a plane mirror is 80°. Find the angle of incidence.",
        steps: [
          "The normal sits exactly between the two rays, because \\(\\angle i = \\angle r\\).",
          "So \\(\\angle i + \\angle r = 80^\\circ\\) and \\(2\\angle i = 80^\\circ\\).",
          "\\(\\angle i = 40^\\circ\\).",
        ],
        answer: "40°",
      },
      practiceSet: [
        { prompt: "A ray falls on a plane mirror with an angle of incidence of 45°. What is the angle of reflection?", answer: "45°" },
        { prompt: "A ray falls on a mirror along the normal. What is the angle of reflection?", answer: "0°; the ray goes straight back along its own path" },
        { prompt: "Why can we not see anything in a completely dark room?", answer: "No light falls on the objects, so no reflected light reaches our eyes" },
        { prompt: "Write two properties of the image formed by a plane mirror.", answer: "Virtual and erect, and the same size as the object (also laterally inverted, as far behind as the object is in front)" },
      ],
      pyqExampleId: "e43a7826-db6e-45df-b7f1-e25af9a47b24",
      traps: [
        {
          title: "Measuring the angle from the mirror",
          body: "The angle of incidence is between the ray and the normal, not the ray and the mirror. If a question gives the angle with the surface, subtract it from 90° first.",
        },
        {
          title: "Writing only one law",
          body: "When the paper says \"write the laws\", give both: the two angles are equal, and the incident ray, normal and reflected ray lie in one plane. One law alone earns half the marks.",
        },
      ],
    },
  ],
};
