import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LR_REFLECTION_NOTE: SubtopicNote = {
  subtopicName: "Reflection of Light",
  title: "Reflection of Light: The Two Laws",
  oneLineDefinition:
    "A smooth, polished surface such as a mirror sends light back so that the angle of incidence equals the angle of reflection, with the incident ray, the normal and the reflected ray in one plane.",
  whyItMatters:
    "2 questions, both from the 2026 board paper: state the laws of reflection and read the two angles off a ray diagram, and say what the plane mirror does inside a reflecting telescope. The same laws hold for every mirror on the next page, plane or curved.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslr-reflection-laws",
      name: "The laws of reflection and the plane mirror",
      intuition:
        "A ball thrown at a wall bounces off at the same slant it came in with. Light does the same at a mirror, as long as you measure both slants from the normal, the line standing straight up from the surface.",
      definition:
        "- **First law:** the **angle of incidence equals the angle of reflection**, \\(\\angle i = \\angle r\\).\n" +
        "- **Second law:** the **incident ray, the normal** to the mirror at the point of incidence **and the reflected ray all lie in the same plane**.\n" +
        "- Both angles are measured **from the normal**, not from the mirror. A ray making \\(40^\\circ\\) with the mirror makes \\(90^\\circ - 40^\\circ = 50^\\circ\\) with the normal.\n" +
        "- The laws hold for **all reflecting surfaces**, plane or spherical.\n" +
        "- A **plane mirror** forms an image that is **virtual and erect**, the **same size** as the object, as far **behind** the mirror as the object is in front, and **laterally inverted** (left and right swapped).\n" +
        "- A plane mirror can simply turn a beam aside: in a reflecting telescope it sends the light from the big curved mirror sideways to the eye-piece.",
      formula: {
        label: "First law of reflection",
        latex: "\\angle i = \\angle r",
      },
      authoredExample: {
        prompt: "A ray strikes a plane mirror making an angle of 30° with the mirror surface. Find the angle of incidence and the angle of reflection.",
        steps: [
          "Angles are measured from the normal, which is at 90° to the mirror.",
          "Angle of incidence \\(= 90^\\circ - 30^\\circ = 60^\\circ\\).",
          "By the first law, angle of reflection = angle of incidence.",
        ],
        answer: "Angle of incidence 60°, angle of reflection 60°",
      },
      selfCheckExample: {
        prompt: "A ray falls on a plane mirror along the normal. What are the angles of incidence and reflection, and which way does the ray go back?",
        steps: [
          "Along the normal, the angle with the normal is 0°.",
          "So the angle of reflection is also 0°.",
        ],
        answer: "Both 0°; the ray goes straight back along its own path",
      },
      practiceSet: [
        { prompt: "State the two laws of reflection.", answer: "Angle of incidence equals angle of reflection; the incident ray, the normal and the reflected ray lie in one plane" },
        { prompt: "A ray makes 25° with a plane mirror. What is the angle of reflection?", answer: "65°" },
        { prompt: "Give two properties of the image formed by a plane mirror.", answer: "Virtual and erect, same size as the object (also laterally inverted, as far behind as the object is in front)" },
        { prompt: "What is the magnification produced by a plane mirror?", answer: "+1" },
      ],
      pyqExampleId: "1b3c6ed8-c7b3-4504-b136-8b3ec58e6de2",
      traps: [
        {
          title: "Measuring the angle from the mirror",
          body: "The angle of incidence is between the ray and the normal. A ray at 40° to the mirror has an angle of incidence of 50° (board 2026).",
        },
        {
          title: "Leaving out the second law",
          body: "When asked for the laws, write both: equal angles, and the three lines in one plane.",
        },
      ],
    },
  ],
};
