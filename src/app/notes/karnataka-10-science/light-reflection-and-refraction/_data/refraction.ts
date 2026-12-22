import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LR_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction of Light",
  title: "Refraction of Light and its Laws",
  oneLineDefinition:
    "Light changes direction when it passes from one medium into another because its speed changes: it slows down and bends towards the normal on entering a denser medium, and speeds up and bends away from the normal on entering a rarer one.",
  whyItMatters:
    "2 questions. A 2023 MCQ asked what happens to the speed and direction of light going from a denser to a rarer medium. In 2026 the paper asked the laws of refraction, with two differences between a convex mirror and a convex lens.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktslr-refraction-laws",
      name: "The two laws of refraction",
      intuition:
        "A ray crossing into glass is like a car whose front wheel hits sand first: that side slows, and the car turns. The two laws tell you which way it turns and by how much.",
      definition:
        "- **Refraction:** the change in direction of light when it goes from one transparent medium into another.\n" +
        "- **First law:** the incident ray, the refracted ray and the normal to the interface at the point of incidence all lie in the **same plane**.\n" +
        "- **Second law (Snell's law):** for a given pair of media and a given colour of light, the ratio of the sine of the angle of incidence to the sine of the angle of refraction is a **constant**.\n" +
        "- That constant is the **refractive index** of the second medium with respect to the first.\n" +
        "- In a rectangular glass slab, the emergent ray is **parallel** to the incident ray but shifted sideways.\n" +
        "- Refraction makes a pencil in water look bent and a pool look shallower than it is.",
      table: {
        columns: ["Law", "What it says"],
        rows: [
          { cells: ["First law", "Incident ray, refracted ray and normal lie in one plane"] },
          { cells: ["Second law (Snell's law)", "sin i / sin r = constant, for a given pair of media and colour of light"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the name of the constant in sin i / sin r = constant?", answer: "The refractive index of the second medium with respect to the first" },
        { prompt: "State the first law of refraction.", answer: "The incident ray, the refracted ray and the normal at the point of incidence all lie in the same plane" },
        { prompt: "Why does a pencil partly dipped in water look bent at the surface?", answer: "Light from the dipped part refracts as it leaves the water" },
      ],
      pyqExampleId: "ccec4aae-5ca6-4e34-8871-6d939df19cb3",
      traps: [
        {
          title: "Snell's law written without its condition",
          body: "The ratio is constant only for a given pair of media and a given colour of light. Leave that out and the law is incomplete.",
        },
        {
          title: "A mirror difference that says 'one is curved'",
          body: "A convex mirror and a convex lens are both curved. Real differences: the mirror reflects light and the lens refracts it; the mirror diverges a parallel beam, the lens converges it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslr-bending",
      name: "Towards or away from the normal",
      intuition:
        "Slower means bend towards the normal; faster means bend away. Remember which medium is denser and the direction follows.",
      definition:
        "- **Optically denser** medium: the one with the higher refractive index. Light travels **slower** in it.\n" +
        "- **Rarer to denser** (air into glass): light **slows down** and bends **towards** the normal.\n" +
        "- **Denser to rarer** (water into air): light **speeds up** and bends **away from** the normal.\n" +
        "- A ray that falls **along the normal** (at 0°) goes straight through without bending.\n" +
        "- Optical density is not mass density: kerosene is optically denser than water though it is lighter.",
      table: {
        columns: ["Light goes from", "Speed", "Bends"],
        rows: [
          { cells: ["Rarer to denser (air to glass)", "Decreases", "Towards the normal"] },
          { cells: ["Denser to rarer (glass to air)", "Increases", "Away from the normal"] },
          { cells: ["Along the normal", "Changes", "Does not bend"] },
        ],
      },
      practiceSet: [
        { prompt: "A ray passes from air into water. Does it bend towards or away from the normal?", answer: "Towards the normal" },
        { prompt: "In which medium is light faster: kerosene or water?", answer: "Water (it has the lower refractive index)" },
        { prompt: "What happens to a ray that strikes a glass slab along the normal?", answer: "It passes straight through without bending" },
      ],
      pyqExampleId: "b508dd30-4b5e-4782-af83-6bf46c73a691",
      traps: [
        {
          title: "Denser taken to mean heavier",
          body: "In light, denser means optically denser: a higher refractive index. Kerosene floats on water, yet light is slower in kerosene.",
        },
        {
          title: "Speed and bending paired the wrong way",
          body: "Speeding up always goes with bending away from the normal, slowing down with bending towards it. An MCQ mixes the two halves to trap you.",
        },
      ],
    },
  ],
};
