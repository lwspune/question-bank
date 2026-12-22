import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LR_REFLECTION_NOTE: SubtopicNote = {
  subtopicName: "Reflection of Light",
  title: "Reflection of Light and the Plane Mirror",
  oneLineDefinition:
    "A shiny surface sends light back so that the angle of reflection equals the angle of incidence, both measured from the normal, and a plane mirror forms an erect image as far behind it as the object is in front.",
  whyItMatters:
    "2 questions, both one-mark MCQs: an angle of reflection read from a figure (2023) and the distance between a man and his image in a plane mirror (2024). Both turn on one rule, so learn the two laws and where a plane mirror puts the image.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtslr-reflect-laws",
      name: "The two laws of reflection",
      intuition:
        "Throw a ball straight at a wall and it comes straight back; throw it at a slant and it leaves at the same slant on the other side. Light bouncing off a mirror behaves the same way, as long as you measure the slant from the normal.",
      definition:
        "- The **normal** is the line drawn at right angles to the mirror at the point where the ray strikes it.\n" +
        "- **Angle of incidence (i):** the angle the incoming ray makes with the normal. **Angle of reflection (r):** the angle the outgoing ray makes with the normal.\n" +
        "- **First law:** the angle of incidence is equal to the angle of reflection.\n" +
        "- **Second law:** the incident ray, the normal at the point of incidence and the reflected ray all lie in the **same plane**.\n" +
        "- These laws hold for every reflecting surface, plane or curved.\n" +
        "- If a figure gives the angle with the MIRROR surface, first take it away from a right angle to get the angle with the normal.",
      formula: {
        label: "First law of reflection",
        latex: "\\angle i = \\angle r",
        symbols: [
          { symbol: "\\(i\\)", meaning: "angle between the incident ray and the normal" },
          { symbol: "\\(r\\)", meaning: "angle between the reflected ray and the normal" },
        ],
      },
      authoredExample: {
        prompt: "The incident ray and the reflected ray at a plane mirror make an angle of \\(110^\\circ\\) with each other. Find the angle of incidence and the angle of reflection.",
        steps: [
          "Given: angle between the two rays \\(= 110^\\circ\\).",
          "The normal bisects this angle, because \\(\\angle i = \\angle r\\).",
          "\\(\\angle i + \\angle r = 110^\\circ\\), so \\(2\\angle i = 110^\\circ\\).",
          "\\(\\angle i = 55^\\circ\\) and \\(\\angle r = 55^\\circ\\).",
        ],
        answer: "Angle of incidence 55°, angle of reflection 55°",
      },
      selfCheckExample: {
        prompt: "A ray falls on a plane mirror with an angle of incidence of \\(35^\\circ\\). What is the angle between the incident ray and the reflected ray?",
        steps: [
          "\\(\\angle r = \\angle i = 35^\\circ\\).",
          "Angle between the rays \\(= \\angle i + \\angle r = 35^\\circ + 35^\\circ = 70^\\circ\\).",
        ],
        answer: "70°",
      },
      practiceSet: [
        { prompt: "A ray strikes a mirror along the normal. What is its angle of reflection?", answer: "Zero: the ray goes straight back along the normal" },
        { prompt: "Write the second law of reflection.", answer: "The incident ray, the normal at the point of incidence and the reflected ray all lie in the same plane" },
        { prompt: "From which line are the angles of incidence and reflection measured?", answer: "From the normal to the surface at the point of incidence" },
      ],
      pyqExampleId: "2fe927eb-5927-4b6e-9ac6-ec3063bc6d9e",
      traps: [
        {
          title: "Angle measured from the mirror",
          body: "Both angles are taken from the NORMAL, not from the mirror surface. An angle given with the surface must first be taken away from a right angle.",
        },
        {
          title: "Only one law written",
          body: "\"Write both the laws of reflection\" wants the equal angles AND the same plane. Writing one of them earns half.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslr-plane-mirror",
      name: "The image in a plane mirror",
      intuition:
        "Your image in a dressing mirror seems to stand behind the glass. It stands exactly as far behind as you stand in front, so stepping back one step moves it one step back too.",
      definition:
        "- A plane mirror forms an image that is **virtual** and **erect**.\n" +
        "- The image is the **same size** as the object.\n" +
        "- The image is **as far behind** the mirror as the object is **in front** of it.\n" +
        "- So the distance between the object and its image is **twice** the distance of the object from the mirror.\n" +
        "- The image is **laterally inverted**: your right hand appears as the left hand of the image.\n" +
        "- The magnification of a plane mirror is **+1**.",
      table: {
        columns: ["Property", "Image in a plane mirror"],
        rows: [
          { cells: ["Real or virtual", "Virtual, cannot be caught on a screen"] },
          { cells: ["Erect or inverted", "Erect, laterally inverted"] },
          { cells: ["Size", "Same as the object"] },
          { cells: ["Position", "As far behind the mirror as the object is in front"] },
        ],
      },
      practiceSet: [
        { prompt: "A girl stands 2.5 m in front of a plane mirror. How far is her image from her?", answer: "5 m (2.5 m in front plus 2.5 m behind)" },
        { prompt: "A lamp is 80 cm from a plane mirror. How far behind the mirror is its image?", answer: "80 cm" },
        { prompt: "Can the image in a plane mirror be caught on a screen?", answer: "No, it is virtual" },
      ],
      pyqExampleId: "99121d11-dfb9-4b96-8b23-d67267d04e5b",
      traps: [
        {
          title: "Mirror distance given as the answer",
          body: "\"Distance between the man and his image\" is the object's distance PLUS the image's distance, twice the distance to the mirror, not once.",
        },
        {
          title: "Half the distance",
          body: "The image is not halfway to the mirror. It is as far BEHIND the mirror as the object is in front.",
        },
      ],
    },
  ],
};
